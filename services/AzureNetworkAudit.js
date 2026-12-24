// services/AzureNetworkAudit.js
// Node port of analyticsgen4v5/Audit/AuditDumpAzureNetworkConfig.cs (AuditAzureNetworkingController /
// BuildNetworkReport). Azure-native networking audit: the App Service's own IP/firewall configuration read
// from Azure Resource Manager, plus the firewall of an Azure SQL server. Each run is stored as one AuditBlob
// (BlobType AZURENETWORKAUDIT, JSON in blobText) and a copy is written to ./IO (services/AuditIO.js).
//
// Real difference from the C# source: that app already had its own SQL Server connection (EnterpriseContext)
// to read the firewall rules from and derive the SQL server's hostname. This app talks only to MongoDB and
// has no SQL Server connection of its own, so the SQL section needs its own, separate connection string -
// AZURE_SQL_AUDIT_CONNECTION_STRING (an mssql-style connection string / ADO connection string). Without it,
// the "sql" section of the report is simply recorded as a failure in errors[], same graceful-degradation
// pattern the C# source already uses for every other section (Azure sign-in failing, ARM calls failing, etc.)
//
// Config (env vars; all optional except where noted - App Service sets WEBSITE_* itself):
//   AZURE_NETWORK_AUDIT_SUBSCRIPTION_ID          else WEBSITE_OWNER_NAME (split on '+'), else searched
//   AZURE_NETWORK_AUDIT_RESOURCE_GROUP           else WEBSITE_RESOURCE_GROUP - required to read the App Service
//   AZURE_NETWORK_AUDIT_APP_NAME                 else WEBSITE_SITE_NAME - required to read the App Service
//   AZURE_NETWORK_AUDIT_MANAGED_IDENTITY_CLIENT_ID   only for a user-assigned identity
//   AZURE_SQL_AUDIT_CONNECTION_STRING            required for the "sql" section only
// Azure sign-in: DefaultAzureCredential (@azure/identity) - on App Service that's the app's managed identity
// (Identity -> System assigned -> On, then Access control (IAM) -> Reader on the resource group(s) of the
// site and the SQL server); locally it falls back to `az login` / environment credentials.
// The report never holds the connection string, passwords or publishing credentials.

const dns = require("dns").promises;
const { DefaultAzureCredential } = require("@azure/identity");
const sql = require("mssql");
const AuditBlob = require("../models/AuditBlob");
const { writeReport } = require("./AuditIO");

const BLOB_TYPE = "AZURENETWORKAUDIT";
const ARM = "https://management.azure.com";
const WEB_API = "2023-12-01";
const SQL_API = "2021-11-01";

function siteId(subscriptionId, resourceGroup, appName) {
  return `/subscriptions/${subscriptionId}/resourceGroups/${resourceGroup}/providers/Microsoft.Web/sites/${appName}`;
}

async function armGet(token, pathAndQuery) {
  const res = await fetch(ARM + pathAndQuery, {
    headers: { Authorization: `Bearer ${token}`, Accept: "application/json" }
  });
  const text = await res.text();
  if (!res.ok) {
    let msg = text;
    try {
      const parsed = JSON.parse(text);
      msg = parsed?.error?.message || text;
    } catch {}
    const hint = res.status === 403 ? " (give the App Service's managed identity the Reader role)" : "";
    throw new Error(`${res.status} ${res.statusText}${hint}: ${msg.length > 300 ? msg.slice(0, 300) : msg}`);
  }
  return text ? JSON.parse(text) : null;
}

function splitList(s) {
  if (!s) return [];
  return [...new Set(String(s).split(",").map((x) => x.trim()).filter(Boolean))];
}

// Access restriction rules, the fields the page shows (no header values beyond what Azure returns for the rule)
function rules(list) {
  return (list || []).map((r) => ({
    name: r.name,
    priority: r.priority,
    action: r.action,
    tag: r.tag,
    ipAddress: r.ipAddress,
    vnetSubnetResourceId: r.vnetSubnetResourceId,
    description: r.description,
    headers: r.headers
  }));
}

// Parses the handful of fields this audit needs out of an mssql-style connection string
// ("Server=tcp:host,1433;Database=db;...") without pulling in a full connection-string parser.
function parseSqlConnectionString(cs) {
  const get = (name) => {
    const m = cs.match(new RegExp(`${name}\\s*=\\s*([^;]+)`, "i"));
    return m ? m[1].trim() : undefined;
  };
  const rawServer = get("Server") || get("Data Source") || "";
  const host = rawServer.replace(/^tcp:/i, "").split(",")[0].trim();
  const database = get("Database") || get("Initial Catalog");
  return { host, database, shortName: host.split(".")[0] };
}

async function buildNetworkReport() {
  const errors = [];
  const fail = (step, err) => errors.push({ step, message: err.message });

  const resourceGroup = process.env.AZURE_NETWORK_AUDIT_RESOURCE_GROUP || process.env.WEBSITE_RESOURCE_GROUP;
  const appName = process.env.AZURE_NETWORK_AUDIT_APP_NAME || process.env.WEBSITE_SITE_NAME;
  const ownerName = process.env.WEBSITE_OWNER_NAME || "";
  let subscriptionId = process.env.AZURE_NETWORK_AUDIT_SUBSCRIPTION_ID
    || (ownerName.includes("+") ? ownerName.split("+")[0] : "");

  const report = {
    generatedUtc: new Date().toISOString(),
    source: "Azure Resource Manager",
    runningOnAppService: !!process.env.WEBSITE_SITE_NAME,
    resourceGroup: resourceGroup || null,
    appService: appName || null
  };

  let armToken = null;
  try {
    const clientId = process.env.AZURE_NETWORK_AUDIT_MANAGED_IDENTITY_CLIENT_ID;
    const credential = new DefaultAzureCredential(clientId ? { managedIdentityClientId: clientId } : undefined);
    // DefaultAzureCredential probes several credential sources in turn (managed identity endpoint, Azure
    // CLI, ...); outside Azure/without az login some of those don't fail fast on their own, so this call is
    // capped here rather than risking the whole report (and the HTTP request behind it) hanging.
    const token = await Promise.race([
      credential.getToken(`${ARM}/.default`),
      new Promise((_, reject) => setTimeout(() => reject(new Error("timed out after 10s probing for a credential")), 10000))
    ]);
    armToken = token?.token || null;
  } catch (err) {
    fail(
      "azure sign-in",
      new Error(
        "No Azure credential: turn on the App Service's managed identity (Identity -> System assigned) and give it Reader on the resource group. " +
          err.message
      )
    );
  }

  if (armToken && !subscriptionId) {
    try {
      const subs = await armGet(armToken, "/subscriptions?api-version=2022-12-01");
      for (const s of subs?.value || []) {
        if (!s.subscriptionId || !resourceGroup || !appName) continue;
        try {
          await armGet(armToken, siteId(s.subscriptionId, resourceGroup, appName) + `?api-version=${WEB_API}`);
          subscriptionId = s.subscriptionId;
          break;
        } catch {}
      }
      if (!subscriptionId) throw new Error(`no subscription this identity can read holds ${resourceGroup}/${appName}`);
    } catch (err) {
      fail("subscription", err);
    }
  }
  report.subscriptionId = subscriptionId || null;

  // ---- the App Service
  if (armToken && subscriptionId && resourceGroup && appName) {
    const id = siteId(subscriptionId, resourceGroup, appName);
    try {
      const site = await armGet(armToken, id + `?api-version=${WEB_API}`);
      const p = site?.properties || {};
      let inbound = p.inboundIpAddress;
      if (!inbound && p.defaultHostName) {
        try {
          const addrs = await dns.resolve4(p.defaultHostName);
          inbound = addrs.join(",");
        } catch {}
      }
      report.site = {
        id,
        location: site?.location,
        kind: site?.kind,
        state: p.state,
        defaultHostName: p.defaultHostName,
        hostNames: p.hostNames,
        httpsOnly: p.httpsOnly,
        publicNetworkAccess: p.publicNetworkAccess,
        clientCertEnabled: p.clientCertEnabled,
        clientCertMode: p.clientCertMode,
        virtualNetworkSubnetId: p.virtualNetworkSubnetId,
        inboundIpAddress: inbound,
        outboundIpAddresses: splitList(p.outboundIpAddresses),
        possibleOutboundIpAddresses: splitList(p.possibleOutboundIpAddresses)
      };
    } catch (err) {
      fail("site", err);
    }

    try {
      const web = await armGet(armToken, id + `/config/web?api-version=${WEB_API}`);
      const p = web?.properties || {};
      report.config = {
        publicNetworkAccess: p.publicNetworkAccess,
        ipSecurityRestrictionsDefaultAction: p.ipSecurityRestrictionsDefaultAction,
        ipSecurityRestrictions: rules(p.ipSecurityRestrictions),
        scmIpSecurityRestrictionsUseMain: p.scmIpSecurityRestrictionsUseMain,
        scmIpSecurityRestrictionsDefaultAction: p.scmIpSecurityRestrictionsDefaultAction,
        scmIpSecurityRestrictions: rules(p.scmIpSecurityRestrictions),
        minTlsVersion: p.minTlsVersion,
        scmMinTlsVersion: p.scmMinTlsVersion,
        ftpsState: p.ftpsState,
        http20Enabled: p.http20Enabled,
        vnetRouteAllEnabled: p.vnetRouteAllEnabled,
        remoteDebuggingEnabled: p.remoteDebuggingEnabled,
        cors: p.cors
      };
    } catch (err) {
      fail("config/web", err);
    }

    try {
      const pe = await armGet(armToken, id + `/privateEndpointConnections?api-version=${WEB_API}`);
      report.privateEndpoints = (pe?.value || []).map((c) => ({
        name: c.name,
        privateEndpointId: c.properties?.privateEndpoint?.id,
        status: c.properties?.privateLinkServiceConnectionState?.status,
        ipAddresses: c.properties?.ipAddresses
      }));
    } catch (err) {
      fail("privateEndpointConnections", err);
    }
  }

  // ---- the Azure SQL server (only its host name is kept) - needs its own connection string, this app has
  // no SQL Server connection of its own (see file header)
  const sqlSection = {};
  report.sql = sqlSection;
  let sqlHost = null;
  const sqlConnectionString = process.env.AZURE_SQL_AUDIT_CONNECTION_STRING;
  if (!sqlConnectionString) {
    errors.push({ step: "sql database firewall rules", message: "AZURE_SQL_AUDIT_CONNECTION_STRING is not configured" });
  } else {
    try {
      const parsed = parseSqlConnectionString(sqlConnectionString);
      sqlHost = parsed.host;
      sqlSection.fqdn = parsed.host;
      sqlSection.database = parsed.database;
      sqlSection.server = parsed.shortName;

      const pool = await sql.connect(sqlConnectionString);
      try {
        const result = await pool
          .request()
          .query(
            "SELECT name, start_ip_address, end_ip_address, create_date, modify_date FROM sys.database_firewall_rules ORDER BY name"
          );
        sqlSection.databaseFirewallRules = result.recordset.map((r) => ({
          name: r.name,
          startIpAddress: r.start_ip_address,
          endIpAddress: r.end_ip_address,
          created: r.create_date?.toISOString?.() ?? r.create_date,
          modified: r.modify_date?.toISOString?.() ?? r.modify_date
        }));
      } finally {
        await pool.close();
      }
    } catch (err) {
      fail("sql database firewall rules", err);
    }
  }

  if (armToken && subscriptionId && sqlHost) {
    try {
      const shortName = sqlHost.split(".")[0];
      const servers = await armGet(armToken, `/subscriptions/${subscriptionId}/providers/Microsoft.Sql/servers?api-version=${SQL_API}`);
      const server = (servers?.value || []).find((s) => (s.name || "").toLowerCase() === shortName.toLowerCase());
      if (!server) throw new Error(`SQL server ${shortName} isn't in subscription ${subscriptionId}, or this identity can't read it`);

      const p = server.properties || {};
      sqlSection.id = server.id;
      sqlSection.location = server.location;
      sqlSection.publicNetworkAccess = p.publicNetworkAccess;
      sqlSection.minimalTlsVersion = p.minimalTlsVersion;
      sqlSection.restrictOutboundNetworkAccess = p.restrictOutboundNetworkAccess;

      const fw = await armGet(armToken, server.id + `/firewallRules?api-version=${SQL_API}`);
      sqlSection.firewallRules = (fw?.value || []).map((f) => ({
        name: f.name,
        startIpAddress: f.properties?.startIpAddress,
        endIpAddress: f.properties?.endIpAddress
      }));

      const vn = await armGet(armToken, server.id + `/virtualNetworkRules?api-version=${SQL_API}`);
      sqlSection.virtualNetworkRules = (vn?.value || []).map((v) => ({
        name: v.name,
        subnetId: v.properties?.virtualNetworkSubnetId,
        state: v.properties?.state
      }));
    } catch (err) {
      fail("sql server", err);
    }
  }

  report.errors = errors;
  return JSON.stringify(report, null, 2);
}

async function store(reportJson) {
  const { fileName, filePath } = writeReport("AzureNetworkAudit", reportJson);
  const blob = await AuditBlob.create({
    blobType: BLOB_TYPE,
    auditType: "Azure Network Restrictions Audit",
    fileName,
    filePath,
    blobText: reportJson,
    blobSize: reportJson.length,
    createdDate: new Date(),
    importedDate: new Date(),
    processed: false
  });
  return blob;
}

async function runAndStore() {
  const reportJson = await buildNetworkReport();
  return store(reportJson);
}

function blobResult(blob) {
  let report = null;
  try {
    report = JSON.parse(blob.blobText || "");
  } catch {}
  return {
    success: true,
    id: blob._id,
    createdDate: blob.createdDate,
    fileName: blob.fileName,
    blobSize: blob.blobSize,
    report,
    rawText: report === null ? blob.blobText : undefined
  };
}

module.exports = { BLOB_TYPE, buildNetworkReport, store, runAndStore, blobResult };
