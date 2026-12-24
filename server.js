const express = require("express");
const mongoose = require("mongoose");

// Audit date fields (InsertDate, LastUpdateDate, SoftDeleteDate) on every
// model, matching the C# API. Must be registered before any model is required.
mongoose.plugin(require("./models/plugins/auditDates"));
const morgan = require("morgan");
const cors = require("cors");

const app = express();

/**
 * @openapi
 * components:
 *   parameters:
 *     FusionUsername:
 *       in: path
 *       name: apiusername
 *       required: true
 *       schema: { type: string }
 *       description: FusionAuth-secured route credential (see middleware/fusionAuth.js)
 *     FusionPassword:
 *       in: path
 *       name: apipassword
 *       required: true
 *       schema: { type: string }
 *       description: FusionAuth-secured route credential (see middleware/fusionAuth.js)
 *     FusionToken:
 *       in: path
 *       name: token
 *       required: true
 *       schema: { type: string }
 *       description: FusionAuth-secured route credential (see middleware/fusionAuth.js)
 *     MongoId:
 *       in: path
 *       name: id
 *       required: true
 *       schema: { type: string }
 *       description: MongoDB ObjectId
 *   responses:
 *     FusionUnauthorized:
 *       description: FusionIdentity credential check failed (see middleware/fusionAuth.js)
 */

// Middleware
app.use(express.json());
app.use(morgan("dev"));

// THE API IS PROTECTED USING CORS. SINCE IT IS HOSTED PUBLICALLY IT HAD TO HAVE RESTRICTIONS TO BLOCK IT FROM PUBLIC USE.
// SWAGGER IS LOADED AND RUNS ON THE PLATFORM TO ALLOW REMOTE ADMINISTRATION IT IS PASSWORD PROTECTED BY BASIC AUTH CAPABILITIES. THIS IS PROBABLY NOT SUFFICIENT IN PRODUCTION.
// THE INLINE CALLS TO THE API DELIVER CORS ERRORS TO EVERY URL ACCESSING THEM EXCEPT THE EXACT ORIGINS BELOW. ALL OTHER ACCESS IS BLOCKED.
// FIGMA WAS USED IN CSCE242 TO MODEL UI INTERFACES
// NOTE RENDER IS NOT NEEDED AS CTS HAS A MUCH MORE SECURE HOSTING ENVIRONMENT, BUT WE WERE REQUIRED TO USE IT FOR CLASS PROJECT, AND IT PERFORMS BEAUTIFULLY. IT TIES TO GITHUB AND AUTOMATICALLY
// UPDATES VIA GITHUB ACTIONS WHEN CHANGES POST. THIS ALLOWS FOR API MODIFICATIONS WITHOUT ANY NEED FOR ANY MICROSOFT TOOLS AT ALL. YOU CAN MAKE TEXT MODIFICATIONS TO GITHUB DIRECTLY AND THEY GO RIGHT INTO
// PRODUCTION... ITS VERY NICE.. THUS GITHUB CAN ACT AS AN IDE IN FACT. IT DOES BASICS LIKE CHECK GRAMMAR BY FILE TYPE.

const allowedOrigins = [
  "https://jssg33.github.io",
   "https://api242.onrender.com",
  "https://react242-ho2o.onrender.com",
  "http://react242-ho2o.onrender.com",
  "http://figmamanagerui.onrender.com",
  "https://figmamanagerui.onrender.com",
  "https://licenses.greenvilleassociates.com",
  "https://ordermanagementsystem-50i2.onrender.com",
  "https://spline-dew-76774247.figma.site",
  "https://figma.site",
  "https://figma.com",
  "https://www.figma.com",
  "https://gliops.glocation.info",
  "capacitor://localhost",
  "https://analytics.capitoltechnology.net",
  "https://g4.capitoltechnology.net",
  "https://luna.capitoltechnology.net",
  "http://localhost"
];

// USC: 129.0.0.0/8
const uscIpRange = /^129\.\d{1,3}\.\d{1,3}\.\d{1,3}$/;

// AT&T: 99.0.0.0/8
const attIpRange = /^99\.\d{1,3}\.\d{1,3}\.\d{1,3}$/;

// CTS: 107.0.0.0/8 VIA ATT ASSIGNED RANGE
const attCustIpRange = /^107\.\d{1,3}\.\d{1,3}\.\d{1,3}$/;

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin) return callback(null, true); // allow curl/Postman

      // Allow listed domains
      if (allowedOrigins.includes(origin)) {
        return callback(null, true);
      }

      // Extract hostname from origin
      let hostname = "";
      try {
        hostname = new URL(origin).hostname;
      } catch (e) {
        return callback(new Error("Invalid origin"));
      }

      // Allow USC 129.0.0.0/8
      if (uscIpRange.test(hostname)) {
        return callback(null, true);
      }

      // Allow AT&T 99.0.0.0/8
      if (attIpRange.test(hostname)) {
        return callback(null, true);
      }

      // Allow AT&T Customer Ranges 107.0.0.0/8
      if (attCustIpRange.test(hostname)) {
        return callback(null, true);
      }
      
      return callback(new Error("Not allowed by CORS"));
    },
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
    credentials: true
  })
);

// Preflight handler
app.use((req, res, next) => {
  if (req.method === "OPTIONS") {
    res.header("Access-Control-Allow-Origin", req.headers.origin || "*");
    res.header("Access-Control-Allow-Methods", "GET,POST,PUT,DELETE");
    res.header("Access-Control-Allow-Headers", "Content-Type, Authorization");
    return res.sendStatus(200);
  }
  next();
});


// Swagger
const swaggerUi = require("swagger-ui-express"); 
const swaggerSpec = require("./swagger"); 
const basicAuth = require("express-basic-auth"); 
//PASSWORD PROTECT SWAGGER AND SORT IT
app.use(
  "/swagger",
  basicAuth({ users: { admin: "spirit" }, challenge: true }),
  swaggerUi.serve,
  swaggerUi.setup(swaggerSpec, {
    swaggerOptions: {
      operationsSorter: "alpha",
      tagsSorter: "alpha"
    }
  })
);
app.get("/swagger.json", (req, res) => {res.json(swaggerSpec);});
// -------------------------
// ROUTES
// -------------------------

// Users & Accounts (6)
app.use("/users", require("./routes/userRoutes"));
app.use("/api/notices", require("./routes/userNoticeRoutes"));
app.use("/usercontacts", require("./routes/userContactRoutes"));
app.use("/userhelp", require("./routes/userHelpRoutes"));
app.use("/userprojects", require("./routes/UserProjectRoutes"));
app.use("/usergroups", require("./routes/userGroupRoutes"));

// Companies & Branches (6)
app.use("/companies", require("./routes/companyRoutes"));
app.use("/branches", require("./routes/branchRoutes"));
app.use("/instances", require("./routes/instanceRoutes"));
app.use("/employees", require("./routes/employeeRoutes"));
app.use("/managers", require("./routes/managerRoutes"));
app.use("/api/analysts", require("./routes/analystRoutes"));

// Logging & Security (5)
app.use("/api/apilogs", require("./routes/apiLogRoutes"));
app.use("/api/adminlogs", require("./routes/adminLogRoutes"));
app.use("/downloadlogs", require("./routes/downloadLogRoutes"));
app.use("/licenselogs", require("./routes/licenseLogRoutes"));
const userlogRoutes = require("./routes/userlogRoutes");
app.use("/api/userlog", userlogRoutes);

// Licensing (2)
app.use("/licenses", require("./routes/licenseRoutes"));
app.use("/api/licensetypes", require("./routes/LicenseTypesRouter"));

// Parks (1)
app.use("/parks", require("./routes/parkRoutes"));

// DTOs (4)
app.use("/api/GCPARKS", require("./routes/gcParksRoutes"));
app.use("/api/gcparks", require("./routes/gcParksRoutes"));
app.use("/api/CGCART", require("./routes/cgCartRoutes"));
app.use("/", require("./routes/northbound"));
app.use("/", require("./routes/southbound"));

// Batch Processing (1)
app.use("/api/batches", require("./routes/batchRoutes"));

// Commerce / Sales (11)
app.use("/products", require("./routes/productRoutes"));
app.use("/reviews", require("./routes/reviewRoutes"));
app.use("/salescatalogue", require("./routes/salesCatalogueRoutes"));
app.use("/invoices", require("./routes/invoiceRoutes"));
app.use("/invoicelineitems", require("./routes/invoiceLineItemRoutes"));
app.use("/payments", require("./routes/paymentRoutes"));
app.use("/refunds", require("./routes/refundRoutes"));
app.use("/api/testimonials", require("./routes/testimonialsRoutes"));
app.use("/", require("./routes/ProductReviewRoutes"));
app.use("/quotation", require("./routes/quotation.routes.js"));
app.use("/quotationlines", require("./routes/quotationlines.routes.js"));
app.use("/api/specialpricing", require("./routes/specialPricingRoutes"));
app.use('/api/salespeople', require('./routes/salespersonRoutes'));
app.use('/api/salesmanagers', require('./routes/salesManagerRoutes'));
app.use('/api/homes', require('./routes/homeResellerRoutes'));

// 5.20.2026 OPS ADDS SIGNIFICANT BUILD
//01 Provisioning
app.use("/api/provisioners", require("./routes/provisionerRoutes"));
app.use("/api/provisioningmanagers", require("./routes/provisioningManagerRoutes"));
//02 Quality Assurance
app.use("/api/qualityanalysts", require("./routes/qualityAnalystRoutes"));
app.use("/api/qualitymanagers", require("./routes/qualityManagerRoutes"));
//03 Care Analysts
app.use("/api/careanalysts", require("./routes/careAnalystRoutes"));
app.use("/api/caremanagers", require("./routes/careManagerRoutes"));
//04 NOC Tech
app.use("/api/noctechs", require("./routes/nocTechRoutes"));
app.use("/api/nocmanagers", require("./routes/nocManagerRoutes"));
//05 Field Tech
app.use("/api/fieldtechs", require("./routes/fieldTechRoutes"));
app.use("/api/fieldtechmanagers", require("./routes/fieldTechManagerRoutes"));
//06GOOD TO HERE
// Business Analysts / Directors
app.use("/api/businessanalysts", require("./routes/businessAnalystRoutes"));
app.use("/api/businessdirectors", require("./routes/businessDirectorRoutes"));
// Directors / Managing Directors
app.use("/api/directors", require("./routes/directorRoutes"));
app.use("/api/managingdirectors", require("./routes/managingDirectorRoutes"));
// Business Executives
app.use("/api/buexecutives", require("./routes/buExecutiveRoutes"));
// Organizational Structure
app.use("/api/organizationunits", require("./routes/organizationUnitRoutes"));
app.use("/api/businessunits", require("./routes/businessUnitRoutes"));
// Installers & Vehicles
app.use("/api/trucks", require("./routes/truckRoutes"));
app.use("/api/installers", require("./routes/installerRoutes"));
app.use("/api/installermanagers", require("./routes/installerManagerRoutes"));

// Cart System (3)
app.use("/cart", require("./routes/cartRoutes"));
app.use("/cartmaster", require("./routes/cartMasterRoutes"));
app.use("/cartitems", require("./routes/cartItemRoutes"));

// Reservations (1)
app.use("/reservations", require("./routes/reservationRoutes"));

// Cards (1)
app.use("/cards", require("./routes/cardsRoutes"));

// Releases, Scopes & Project Tasks (5)
app.use("/scopes", require("./routes/scopeRoutes"));
app.use("/projecttasks", require("./routes/projectTaskRoutes"));
app.use("/api/releases", require("./routes/releaseRoutes"));
app.use("/api/projects", require("./routes/projects"));
app.use("/projectmilestones", require("./routes/projectMilestoneRoutes"));

// SSO (2)
app.use("/usersessions", require("./routes/UserSessionRoutes"));
app.use("/api/Usersession", require("./routes/UserSessionSecureRoutes"));
app.use("/auth", require("./routes/authRoutes"));

// OTHER (1)
app.use("/api/songs", require("./routes/songs"));

//SUMMERCSCE546 ADDS 06/21/2026
// server.js (only the new lines you need)
const songReviewRoutes = require("./routes/songReviewRoutes");
app.use("/api/songreviews", songReviewRoutes);
// server.js (only the new lines you need)
const albumReviewRoutes = require("./routes/albumReviewRoutes");
app.use("/api/albumreviews", albumReviewRoutes);
//Album Routes
const albumRoutes = require("./routes/albumRoutes");
app.use("/api/albums", albumRoutes);


// Add Building API routes - Building GEOFENCING
const buildingRoutes = require("./routes/buildingRoutes");
app.use("/api/buildings", buildingRoutes);
// Add Campuses for Companies or Universities
const campusRoutes = require("./routes/campusRoutes");
app.use("/api/campuses", campusRoutes);
//Add Building History
const buildingHistoryRoutes = require('./routes/buildingHistoryRoutes');
app.use('/api/building-history', buildingHistoryRoutes);
const beaconRoutes = require('./routes/beaconRoutes');
// Routes
app.use('/api/beacons', beaconRoutes);
//Bootstrap Parameters
const bootstrapMobileRoutes = require('./routes/bootstrapMobileRoutes.js');
app.use("/api/bootstrapmobile", bootstrapMobileRoutes);

// Delete Twitter User Details
const twitterRoutes = require('./routes/twitterDelete');   // ← Adjust path if needed
app.use('/api/twitterdelete', twitterRoutes);

// Take Requests from Users to Delete Stuff
const twitterRequestRoutes = require('./routes/twitterRoutes');
app.use('/api/twitterrequests', twitterRequestRoutes);
//User location posts.
const userLocationHistoryRoutes = require('./routes/userLocationHistoryRoutes');
app.use('/api/userlocation', userLocationHistoryRoutes);
//Mobile Version Responder.
const mobileStatusRoutes = require("./routes/mobileStatusRoutes");
app.use("/api/mobilestatus", mobileStatusRoutes);

//07/15 MAJOR SECURITY UPDATE - ADD pki-lite, pki-lite-crypto-extended
//THIS RENDER API CAN NOW RETURN KEYS TO ANY CLIENT IN THE WORLD!!!!
const keyRoutes = require("./routes/keyRoutes");
app.use("/api/keyserver", keyRoutes);

//07/30 Social Media Extensions for Friends
const userFriendsRoutes = require('./routes/userFriendsRoutes');
app.use('/api/userfriends', userFriendsRoutes);
const userFriendRequestsRoutes = require('./routes/userFriendRequestsRoutes');
app.use('/api/userfriendrequests', userFriendRequestsRoutes);

//08/15/2026 - Added UserDevices & Updated location controller to V3.
const userDeviceRoutes = require('./routes/userDeviceRoutes');
app.use('/api/userdevice', userDeviceRoutes);

//08/16/2026
const featureHistoryRoutes = require('./routes/featureHistoryRoutes');
app.use('/api/featurehistory', featureHistoryRoutes);
const musicHistoryRoutes = require('./routes/musicHistoryRoutes');
app.use('/api/musichistory', musicHistoryRoutes);

//09/20/2026 -- Added support for Cases so that VMS can be referenced
app.use("/api/cases", require("./routes/caseRoutes"));

//10/17/2026
//Added CTSSNMPv5
// Superseded below by Business/routes/ctssnmpv5.controller.js (mounted at /api/Ctssnmpv5): this older port
// used a 2-segment /:apiusername/:apipassword path with no token, which both doesn't match the real C#
// source (Ctssnmpv5Endpoints requires .../{apiusername}/{apipassword}/{token}) and silently shadowed the
// new port's 3-segment GET route for any 3-segment request. Left unmounted rather than deleted.
// const ctssnmpv5Routes = require("./routes/Ctssnmpv5Routes");
// app.use(ctssnmpv5Routes);
// --------------------------------------------------------------------------------------------------------------------------------------------------------
// TOTAL ROUTES:51 x 5 +(User, Region, SalesId)= 255 ENPOINTS + LICENSE & LICENSELOGS & ANALYSTS, QUOTES AND SPECIALPRICING (ADD GET BY USER, BY GROUP, BY COMPANY) = 265 TOTAL API ENDPOINTS ALL BUILT OR PORTED IN SPRING OF 2026.
// NOTES ON PORT VS NEW || NEW->(SONGS(1), PROJECT TASKS(5), SALES (4 OF 8), DTOS (2 OF 4), LICENSES(2) -> 14/47 TABLES NEW -> 33 TABLES PORTED FROM C#.
// GEN3 -> PORTED APIS WERE C# FORMED MODELS WHICH WERE TRANSLATED INTO NODEJS MODELS USING MONGOOSE DRIVERS TO MONGO DB.
// GEN2 -> AN UPDATED C# API WAS BUILT IN CSCE547 FALL OF 25 AT THE UNIVERSITY OF SOUTH CAROLINA - C# CLIENT SIDE DEVELOPMENT FOR THE BIKES CLASS PROJECT WHICH WAS LOOSELY BASED ON GEN1.
// GEN1 -> THE ORIGINAL MODEL WAS BUILT IN CSCE590 IN THE SPRING OF 25 BY JOHN S. STRITZINGER AT THE UNIVERSITY OF SOUTH CAROLINA - C# CLIENT SIDE DEVELOPMENT FOR THE BIKES CLASS PROJECT.
// -----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------

//09/30/2026
//Added Greenville Project Manager Missing APIs which was causing locally rendered data...
// Releases, Scopes & Project Tasks (5)
app.use("/scopes", require("./routes/scopeRoutes"));
app.use("/projecttasks", require("./routes/projectTaskRoutes"));
app.use("/api/releases", require("./routes/releaseRoutes"));
app.use("/api/projects", require("./routes/projects"));
app.use("/projectmilestones", require("./routes/projectMilestoneRoutes"));
app.use("/homecontent", require("./routes/homeContentRoutes"));
app.use("/projectteam", require("./routes/projectTeamRoutes"));
app.use("/personalpages", require("./routes/personalPageContentRoutes"));
app.use("/trophies", require("./routes/trophiesRoutes"));
app.use("/matransactions", require("./routes/mandATransactionsRoutes"));
app.use("/projectstorage", require("./routes/projectStorageRoutes"));

// =====================================================================
// AUDIT (ported from analyticsgen4rev2/Audit — see Audit/{models,controllers,routes})
// Mount paths match the original C# MapGroup(...) prefixes for parity; most are
// FusionAuth-secured (.../{apiusername}/{apipassword}/{token}), same as the C# source.
// =====================================================================
app.use("/api/databasetables", require("./Audit/routes/databasetables.controller"));
app.use("/api/databasefields", require("./Audit/routes/databasefields.controller"));
app.use("/api/structureingest", require("./Audit/routes/structureingest.controller"));
app.use("/api/ApiauditRunHistory", require("./Audit/routes/apiauditrunhistorycontroller"));
app.use("/api/AuditTicketSnapshot", require("./Audit/routes/auditticketsnapshotcontroller"));
app.use("/api/webfarmservers", require("./Audit/routes/webfarmserver.controller"));
app.use("/api/apiaccesspermissions", require("./Audit/routes/apiaccesspermissions.controller"));
app.use("/api/Apiaudit", require("./Audit/routes/apiauditcontroller"));
app.use("/api/aiagents", require("./Audit/routes/aiagents.controller"));
app.use("/api/Application", require("./Audit/routes/apiapplication.controller"));
app.use("/api/ApiHostException", require("./Audit/routes/apihostexception.controller"));
app.use("/api/apiserviceendpoints", require("./Audit/routes/apiServiceEndpointsController-6.3"));
app.use("/AuditApplicationVersions", require("./Audit/routes/auditapplication.version.controller"));
app.use("/api/AuditBatchApi", require("./Audit/routes/auditbatchapicontroller"));
app.use("/api/databases", require("./Audit/routes/databases.controller"));
app.use("/api/databaseservers", require("./Audit/routes/databaseservers.controllers"));
app.use("/api/sites", require("./Audit/routes/site.controller"));
app.use("/api/siteaccesspermissions", require("./Audit/routes/siteaccesspermissions.controller"));
app.use("/api/webfarms", require("./Audit/routes/webfarm.controller"));
app.use("/api/webservers", require("./Audit/routes/webserver.controller"));
app.use("/api/ApplicationApi", require("./Audit/routes/apiapplicationapi.controller"));
app.use("/api/applicationaccess", require("./Audit/routes/apiapplicationuser.controller"));
app.use("/api/AuditExceptions", require("./Audit/routes/apiauditexceptionscontroller"));
app.use("/api/ApiInterfacesAudit", require("./Audit/routes/apiauditinterfaces.controller"));
app.use("/api/auditorinstances", require("./Audit/routes/auditorinstance.controller"));
app.use("/api/ApiAuditResults", require("./Audit/routes/auditresultscontroller"));
app.use("/api/Apihosts", require("./Audit/routes/apihost.controller"));
app.use("/api/apiservices", require("./Audit/routes/apiservices.controller"));
app.use("/api/WorkerTroubleTickets", require("./Audit/routes/apitrouble.controller"));
app.use("/AuditApplicationReplicas", require("./Audit/routes/auditapplication.replicas.controller"));
app.use("/api/auditcatalogue", require("./Audit/routes/auditcatalogue.controller"));
app.use("/api/auditschedule", require("./Audit/routes/AuditScheduleEndpoints-110"));
app.use("/api/trafficrouters", require("./Audit/routes/trafficrouters.controller"));
app.use("/api/enterprise9", require("./Audit/routes/apienterprisenine.controller"));
app.use("/api/UserDataAccess", require("./Audit/routes/UserDataAccess.controller"));
app.use("/api/apipricing", require("./Audit/routes/apipricing.controller"));
app.use("/api/auditconfig", require("./Audit/routes/AuditConfigEndpoints-110"));
app.use("/api/app/directory", require("./Audit/routes/apidirectory.controller"));
app.use("/api/AuditSql", require("./Audit/routes/auditsql.controller"));
app.use("/api/websites", require("./Audit/routes/auditwebsite.controller"));
app.use("/auditendpointgrowth", require("./Audit/routes/auditendpointgrowth.controller"));
app.use("/api/TableAuditRun", require("./Audit/routes/tableauditrun.controller"));
app.use("/api/inventorypollinghistory", require("./Audit/routes/inventorypollinghistory.controller"));
app.use("/api/AuditorConfiguration", require("./Audit/routes/auditorconfiguration.controller"));
app.use("/api/AuditorConfigurationHost", require("./Audit/routes/auditorconfigurationhost.controller"));
app.use("/audit/azurenetworking", require("./Audit/routes/auditazurenetworking.controller"));

// Business (port of analyticsgen4v5/BusinessControllers + Models - wave 1: foundational, no file uploads)
app.use("/api/chartofaccount", require("./Business/routes/chartofaccount.controller"));
app.use("/api/creditanalyst", require("./Business/routes/creditanalyst.controller"));
app.use("/api/customerbankaccount", require("./Business/routes/customerbankaccount.controller"));
app.use("/api/servicecatalog", require("./Business/routes/servicecatalog.controller"));
app.use("/api/userservices", require("./Business/routes/userservice.controller"));

// Business wave 2 (plain CRUD, no file uploads)
app.use("/api/glsummary", require("./Business/routes/glsummary.controller"));
app.use("/api/gltransactions", require("./Business/routes/gltransaction.controller"));
app.use("/api/shareholder", require("./Business/routes/shareholder.controller"));
app.use("/api/shareholderdetail", require("./Business/routes/shareholderdetail.controller"));
app.use("/api/taxtablestate", require("./Business/routes/taxtablestate.controller"));
app.use("/api/taxtableu", require("./Business/routes/taxtableu.controller"));
app.use("/api/fixedasset", require("./Business/routes/fixedasset.controller"));
app.use("/api/purchaseorder", require("./Business/routes/purchaseorder.controller"));
app.use("/api/purchaseorderline", require("./Business/routes/purchaseorderline.controller"));
app.use("/api/salesorder", require("./Business/routes/salesorder.controller"));
app.use("/api/salesorderline", require("./Business/routes/salesorderline.controller"));
app.use("/api/salesinvoice", require("./Business/routes/salesinvoice.controller"));
app.use("/api/salesinvoiceline", require("./Business/routes/salesinvoiceline.controller"));

// Business wave 3 (file uploads - needs AZURE_BLOB_STORAGE_CONNECTION_STRING env var)
app.use("/api/arcustomer", require("./Business/routes/arcustomer.controller"));
app.use("/api/accountsreceivable", require("./Business/routes/accountsreceivable.controller"));
app.use("/api/accountspayable", require("./Business/routes/accountspayable.controller"));
app.use("/api/bankdeposit", require("./Business/routes/bankdeposit.controller"));
app.use("/api/bankdepositcheck", require("./Business/routes/bankdepositcheck.controller"));
app.use("/api/bankstatement", require("./Business/routes/bankstatement.controller"));
app.use("/api/companyregistration", require("./Business/routes/companyregistration.controller"));
app.use("/api/companyregistrationevent", require("./Business/routes/companyregistrationevent.controller"));
app.use("/api/invoice", require("./Business/routes/invoice.controller"));

// Business wave 4 (stock-trading + HR/payroll cluster - in progress)
app.use("/api/Allstock", require("./Business/routes/allstock.controller"));
app.use("/api/SystemStocks", require("./Business/routes/systemstock.controller"));
app.use("/api/analyst", require("./Business/routes/analyst.controller"));
app.use("/api/trader", require("./Business/routes/trader.controller"));
app.use("/api/CustomerHoldings", require("./Business/routes/customerholdings.controller"));
app.use("/api/CustomerAssets", require("./Business/routes/customerasset.controller"));
app.use("/api/Portfolios", require("./Business/routes/portfolio.controller"));
app.use("/api/PortfolioStocks", require("./Business/routes/portfoliostock.controller"));
app.use("/api/TradeOrders", require("./Business/routes/tradeorder.controller"));
app.use("/api/InvestmentProposals", require("./Business/routes/investmentproposal.controller"));
app.use("/api/InvestmentProposalStocks", require("./Business/routes/investmentproposalstock.controller"));
app.use("/api/Sectorsummaries", require("./Business/routes/sectorssummary.controller"));
app.use("/api/sectorselections", require("./Business/routes/sectorselection.controller"));
app.use("/api/UserWatchlist", require("./Business/routes/userwatchlist.controller"));
app.use("/api/Ctssnmpv5", require("./Business/routes/ctssnmpv5.controller"));
app.use("/api/Customers", require("./Business/routes/customer.controller"));
app.use("/api/Employees", require("./Business/routes/employee.controller"));
app.use("/api/EmpAuth", require("./Business/routes/empauth.controller"));
app.use("/api/hr", require("./Business/routes/hr.controller"));

// GemControllers (port of analyticsgen4v5/GemControllers - telecom/network-inventory domain, 77 of 84
// source files; 6 fully-commented-out dead files and WordpressRepost.cs skipped - see Gem/_report.json)
app.use("/api/Gaccount", require("./Gem/routes/gaccount.controller"));
app.use("/api/Gapp", require("./Gem/routes/gapp.controller"));
app.use("/api/Gapptype", require("./Gem/routes/gapptype.controller"));
app.use("/api/Gbranch", require("./Gem/routes/gbranch.controller"));
app.use("/api/Gbregion", require("./Gem/routes/gbregion.controller"));
app.use("/api/Gchange", require("./Gem/routes/gchange.controller"));
app.use("/api/Gchannel", require("./Gem/routes/gchannel.controller"));
app.use("/api/Gchanneltype", require("./Gem/routes/gchanneltype.controller"));
app.use("/api/Gcircuittype", require("./Gem/routes/gcircuittype.controller"));
app.use("/api/Gcompany", require("./Gem/routes/gcompany.controller"));
app.use("/api/Gcomputer", require("./Gem/routes/gcomputer.controller"));
app.use("/api/Gconduit", require("./Gem/routes/gconduit.controller"));
app.use("/api/Gcountry", require("./Gem/routes/gcountry.controller"));
app.use("/api/Gcpeother", require("./Gem/routes/gcpeother.controller"));
app.use("/api/Gcpetype", require("./Gem/routes/gcpetype.controller"));
app.use("/api/Gcustomer", require("./Gem/routes/gcustomer.controller"));
app.use("/api/Gdatabases", require("./Gem/routes/gdatabase.controller"));
app.use("/api/Gdataservices", require("./Gem/routes/gdataservice.controller"));
app.use("/api/Gdbms", require("./Gem/routes/gdbmsinstance.controller"));
app.use("/api/Gdbmsrelease", require("./Gem/routes/gdbmsrelease.controller"));
app.use("/api/Gdisk", require("./Gem/routes/gdisk.controller"));
app.use("/api/Gdisktype", require("./Gem/routes/gdisktype.controller"));
app.use("/api/Gdservicetype", require("./Gem/routes/gdservicetype.controller"));
app.use("/api/Gemployee", require("./Gem/routes/gemployee.controller"));
app.use("/api/Gengineregion", require("./Gem/routes/gengineregion.controller"));
app.use("/api/Gfirewall", require("./Gem/routes/gfirewall.controller"));
app.use("/api/Gfirewallcontext", require("./Gem/routes/gfirewallcontext.controller"));
app.use("/api/Ggateway", require("./Gem/routes/ggateway.controller"));
app.use("/api/Ggatewaytype", require("./Gem/routes/ggatewaytype.controller"));
app.use("/api/Ggrid", require("./Gem/routes/ggrid.controller"));
app.use("/api/Ggridnode", require("./Gem/routes/ggridnode.controller"));
app.use("/api/Ggridtopology", require("./Gem/routes/ggridtopology.controller"));
app.use("/api/Ghdvideo", require("./Gem/routes/ghdvideo.controller"));
app.use("/api/Ghost", require("./Gem/routes/ghost.controller"));
app.use("/api/Ghostimage", require("./Gem/routes/ghostimage.controller"));
app.use("/api/Ghostlpar", require("./Gem/routes/ghostlpar.controller"));
app.use("/api/Ghostvm", require("./Gem/routes/ghostvm.controller"));
app.use("/api/Ghregion", require("./Gem/routes/ghregion.controller"));
app.use("/api/Ginstance", require("./Gem/routes/ginstance.controller"));
app.use("/api/Ginventory", require("./Gem/routes/ginventory.controller"));
app.use("/api/Ginventorytype", require("./Gem/routes/ginventorytype.controller"));
app.use("/api/Gitsm", require("./Gem/routes/gitsm.controller"));
app.use("/api/Gmanager", require("./Gem/routes/gmanager.controller"));
app.use("/api/Gnetwork", require("./Gem/routes/gnetwork.controller"));
app.use("/api/Gnetworktype", require("./Gem/routes/gnetworktype.controller"));
app.use("/api/Gopticalring", require("./Gem/routes/gopticalring.controller"));
app.use("/api/Gopticalsegment", require("./Gem/routes/gopticalsegment.controller"));
app.use("/api/Gopttype", require("./Gem/routes/gopttype.controller"));
app.use("/api/Gphone", require("./Gem/routes/gphone.controller"));
app.use("/api/Gphysicalpar", require("./Gem/routes/gphysicalpar.controller"));
app.use("/api/Gproduct", require("./Gem/routes/gproduct.controller"));
app.use("/api/Grack", require("./Gem/routes/grack.controller"));
app.use("/api/Grouter", require("./Gem/routes/grouter.controller"));
app.use("/api/Gsecvideo", require("./Gem/routes/gsecvideo.controller"));
app.use("/api/Gserver", require("./Gem/routes/gserver.controller"));
app.use("/api/Gserviceorder", require("./Gem/routes/gserviceorder.controller"));
app.use("/api/Gserviceordertype", require("./Gem/routes/gserviceordertype.controller"));
app.use("/api/Gsite", require("./Gem/routes/gsite.controller"));
app.use("/api/Gsitetype", require("./Gem/routes/gsitetype.controller"));
app.use("/api/Gswitch", require("./Gem/routes/gswitch.controller"));
app.use("/api/Gtelephonenumber", require("./Gem/routes/gtelephonenumber.controller"));
app.use("/api/Gtrunktype", require("./Gem/routes/gtrunktype.controller"));
app.use("/api/Guser", require("./Gem/routes/guser.controller"));
app.use("/api/Gusergroup", require("./Gem/routes/gusergroup.controller"));
app.use("/api/Gvendor", require("./Gem/routes/gvendor.controller"));
app.use("/api/Gvoicegateway", require("./Gem/routes/gvoicegateway.controller"));
app.use("/api/Gvoiceplatform", require("./Gem/routes/gvoiceplatform.controller"));
app.use("/api/Gvoiceplatformtype", require("./Gem/routes/gvoiceplatformtype.controller"));
app.use("/api/Gvoiceservice", require("./Gem/routes/gvoiceservice.controller"));
app.use("/api/Gvoicetrunk", require("./Gem/routes/gvoicetrunk.controller"));
app.use("/api/Gvoicetrunktype", require("./Gem/routes/gvoicetrunktype.controller"));
app.use("/api/Gvolume", require("./Gem/routes/gvolume.controller"));
app.use("/api/Gvpn", require("./Gem/routes/gvpn.controller"));
app.use("/api/Gvpntype", require("./Gem/routes/gvpntype.controller"));
app.use("/api/Gvservicetype", require("./Gem/routes/gvservicetype.controller"));
app.use("/api/Gwholesaler", require("./Gem/routes/gwholesaler.controller"));
app.use("/api/Gworkorder", require("./Gem/routes/gworkorder.controller"));
app.use("/WordPressGrid", require("./Gem/routes/gwordpressgrid.controller"));

// EISControllers (port of analyticsgen4v5/EISControllers - HR/employee-compliance domain, all 40
// source files via the same Gen5 FusionAuth.Filter/MapCredentialHints template; Cart and Emailfailurelog
// reuse pre-existing Node models rather than duplicating them - see EIS/_report.json)
app.use("/api/capaction", require("./EIS/routes/capaction.controller"));
app.use("/api/capcontroller", require("./EIS/routes/capcontroller.controller"));
app.use("/api/cart", require("./EIS/routes/cart.controller"));
app.use("/api/certcalogue", require("./EIS/routes/certcalogue.controller"));
app.use("/api/certcompliance", require("./EIS/routes/certcompliance.controller"));
app.use("/api/certification", require("./EIS/routes/certification.controller"));
app.use("/api/certrequirement", require("./EIS/routes/certrequirement.controller"));
app.use("/api/certtype", require("./EIS/routes/certtype.controller"));
app.use("/api/cloudaction", require("./EIS/routes/cloudaction.controller"));
app.use("/api/cloudcontroller", require("./EIS/routes/cloudcontroller.controller"));
app.use("/api/emailfailurelog", require("./EIS/routes/emailfailurelog.controller"));
app.use("/api/empdependent", require("./EIS/routes/empdependent.controller"));
app.use("/api/empdirectdepositinfo", require("./EIS/routes/empdirectdepositinfo.controller"));
app.use("/api/empdocument", require("./EIS/routes/empdocument.controller"));
app.use("/api/empemergencycontact", require("./EIS/routes/empemergencycontact.controller"));
app.use("/api/empjobdetail", require("./EIS/routes/empjobdetail.controller"));
app.use("/api/employeepayrate", require("./EIS/routes/employeepayrate.controller"));
app.use("/api/employeevacination", require("./EIS/routes/employeevacination.controller"));
app.use("/api/employeereview", require("./EIS/routes/employee_review.controller"));
app.use("/api/emppayrolldeduction", require("./EIS/routes/emppayrolldeduction.controller"));
app.use("/api/emppayrolltaxcategory", require("./EIS/routes/emppayrolltaxcategory.controller"));
app.use("/api/empprofile", require("./EIS/routes/empprofile.controller"));
app.use("/api/emptransfer", require("./EIS/routes/emptransfer.controller"));
app.use("/api/gagridconfig", require("./EIS/routes/gagridconfig.controller"));
app.use("/api/geocodebase", require("./EIS/routes/geocodebase.controller"));
app.use("/api/hrapplication", require("./EIS/routes/hrapplication.controller"));
app.use("/api/hrinterview", require("./EIS/routes/hrinterview.controller"));
app.use("/api/hronboarding", require("./EIS/routes/hronboarding.controller"));
app.use("/api/hrpto", require("./EIS/routes/hr_pto.controller"));
app.use("/api/hrptotransaction", require("./EIS/routes/hr_pto_transaction.controller"));
app.use("/api/ilecaction", require("./EIS/routes/ilecaction.controller"));
app.use("/api/ileccontroller", require("./EIS/routes/ileccontroller.controller"));
app.use("/api/imagequery", require("./EIS/routes/imagequery.controller"));
app.use("/api/proclassesdetail", require("./EIS/routes/proclassesdetail.controller"));
app.use("/api/resdetail", require("./EIS/routes/resdetail.controller"));
app.use("/api/role", require("./EIS/routes/role.controller"));
app.use("/api/shippingaddr", require("./EIS/routes/shippingaddr.controller"));
app.use("/api/skillsdetail", require("./EIS/routes/skillsdetail.controller"));
app.use("/api/timesheet", require("./EIS/routes/timesheet.controller"));
app.use("/api/voicecommand", require("./EIS/routes/voicecommand.controller"));



// Security (port of analyticsgen4v5/SecurityModels + SecurityControllers)
app.use("/api/syslog", require("./Security/routes/syslog.controller"));
app.use("/api/Sessionlog", require("./Security/routes/sessionlog.controller"));
app.use("/api/Superuserlog", require("./Security/routes/superuserlog.controller"));
app.use("/api/Useraction", require("./Security/routes/useraction.controller"));
app.use("/api/LearnLog", require("./Security/routes/learnlog.controller"));
app.use("/api/lunalog", require("./Security/routes/lunalog.controller"));
app.use("/api/userprofilelog", require("./Security/routes/userprofilelog.controller"));
app.use("/api/UserDownloadLogs", require("./Security/routes/userdownloadlog.controller"));

// URL-parity aliases: the C# routes for these are /api/Usernotices, /api/Apilog and /api/Usersession,
// but the existing Node ports were mounted under different paths. Same router, added path - the old
// mounts above (userNoticeRoutes, apiLogRoutes, and UserSessionRoutes below) are untouched so nothing
// already calling them breaks.
app.use("/api/Usernotices", require("./routes/userNoticeRoutes"));
app.use("/api/Apilog", require("./routes/apiLogRoutes"));

// -------------------------
// ERROR HANDLING SAFETY NET
// -------------------------
// Last-resort JSON error handler for anything passed to next(err) or thrown
// synchronously in a route (bad JSON bodies, CORS rejections, etc.).
app.use((err, req, res, next) => {
  if (res.headersSent) return next(err);
  const status =
    err.name === "CastError" ? 400 : err.status || err.statusCode || 500;
  res.status(status).json({ error: err.message || "Internal server error" });
});

// On Node 15+ an unhandled promise rejection terminates the process, which
// takes every endpoint down until Render restarts the service. Log instead.
process.on("unhandledRejection", (reason) => {
  console.error("Unhandled promise rejection:", reason);
});

// -------------------------
// DATABASE + SERVER START
// -------------------------

const PORT = process.env.PORT || 3000;
const MONGODB_URI =
  "mongodb+srv://242sa:wavecrest100@cluster0.dqnu2ja.mongodb.net/?appName=Cluster0";

async function connectDB() {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log("MongoDB connected");
  } catch (err) {
    console.error("MongoDB connection error:", err.message);
    process.exit(1);
  }
}

connectDB().then(() => {
  app.listen(PORT, () =>
    console.log(`API running on http://localhost:${PORT}`)
  );
});
