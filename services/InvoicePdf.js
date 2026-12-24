// services/InvoicePdf.js
// Node port of analyticsgen4v5/BusinessControllers/Invoice.controller.cs's InvoicePdf static class (PdfSharpCore
// there; pdfkit here - MIT licensed, no revenue-based tier, same reasoning the C# comment gives for PdfSharpCore).
// Same layout: a header block, a line-item table, and a totals row, with simple page-break pagination when a
// customer has more lines than fit on one page.
const PDFDocument = require("pdfkit");

const PAGE_WIDTH = 595; // A4 at 72 dpi
const PAGE_HEIGHT = 842;
const MARGIN = 40;
const ROW_HEIGHT = 18;

const COLUMNS = [
  { header: "Group", width: 110 },
  { header: "APIs", width: 95 },
  { header: "Calls", width: 45 },
  { header: "Free", width: 40 },
  { header: "Billable", width: 50 },
  { header: "Unit price", width: 75 },
  { header: "Amount", width: 65 }
];

function truncate(s, max) {
  if (!s) return "";
  return s.length > max ? s.slice(0, max - 1) + "…" : s;
}

function money(value, currency) {
  const v = (Number(value) || 0).toFixed(2);
  return (currency === "USD" ? "$" : `${currency} `) + Number(v).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

// input: { customerKey, customerId, customerName, billTo: string[], periodStart, periodEnd, currency,
//          totalAmount, lines: [{ group, apis, calls, free, billable, unitPrice, amount, currency }] }
function render(input) {
  return new Promise((resolve, reject) => {
    const doc = new PDFDocument({ size: [PAGE_WIDTH, PAGE_HEIGHT], margin: MARGIN });
    const chunks = [];
    doc.on("data", (c) => chunks.push(c));
    doc.on("end", () => resolve(Buffer.concat(chunks)));
    doc.on("error", reject);

    let y = MARGIN;

    function newPage(withHeader) {
      if (doc.y !== MARGIN || withHeader === false) doc.addPage({ size: [PAGE_WIDTH, PAGE_HEIGHT], margin: MARGIN });
      y = MARGIN;

      if (withHeader) {
        doc.font("Helvetica-Bold").fontSize(16).text("API Usage Invoice (draft)", MARGIN, y);
        y += 30;

        doc.font("Helvetica-Bold").fontSize(9).text(input.customerName || input.customerKey, MARGIN, y);
        y += 18;
        if (input.customerId != null) {
          doc.font("Helvetica").fontSize(9).fillColor("gray").text(`Customer #${input.customerId}`, MARGIN, y);
          doc.fillColor("black");
          y += 14;
        }

        if (Array.isArray(input.billTo) && input.billTo.length > 0) {
          doc.font("Helvetica").fontSize(8).fillColor("gray").text("Bill to:", MARGIN, y);
          doc.fillColor("black");
          y += 12;
          for (const line of input.billTo) {
            doc.font("Helvetica").fontSize(8).text(line, MARGIN, y);
            y += 12;
          }
        }

        const rightX = PAGE_WIDTH - MARGIN - 180;
        doc.font("Helvetica").fontSize(9).text(
          `Period: ${formatDate(input.periodStart)} - ${formatDate(input.periodEnd)}`,
          rightX, MARGIN + 4
        );
        doc.text(`Prepared: ${formatDate(new Date())}`, rightX, MARGIN + 20);

        y += 16;
        doc.moveTo(MARGIN, y).lineTo(PAGE_WIDTH - MARGIN, y).strokeColor("gray").stroke();
        y += 10;

        let hx = MARGIN;
        for (const col of COLUMNS) {
          doc.font("Helvetica-Bold").fontSize(9).text(col.header, hx, y);
          hx += col.width;
        }
        y += 14;
        doc.moveTo(MARGIN, y).lineTo(PAGE_WIDTH - MARGIN, y).strokeColor("lightgray").stroke();
        y += 6;
      }
    }

    function cell(text, x, width, { bold = false, right = false } = {}) {
      doc.font(bold ? "Helvetica-Bold" : "Helvetica").fontSize(9);
      const w = doc.widthOfString(text);
      const drawX = right ? x + width - w : x;
      doc.fillColor("black").text(text, drawX, y, { lineBreak: false });
    }

    newPage(true);

    for (const l of input.lines || []) {
      if (y > PAGE_HEIGHT - MARGIN - ROW_HEIGHT * 3) newPage(false);

      let x = MARGIN;
      cell(l.group || "Unpriced", x, COLUMNS[0].width); x += COLUMNS[0].width;
      cell(truncate(l.apis, 24), x, COLUMNS[1].width); x += COLUMNS[1].width;
      cell(Number(l.calls || 0).toLocaleString("en-US"), x, COLUMNS[2].width, { right: true }); x += COLUMNS[2].width;
      cell(Number(l.free || 0).toLocaleString("en-US"), x, COLUMNS[3].width, { right: true }); x += COLUMNS[3].width;
      cell(Number(l.billable || 0).toLocaleString("en-US"), x, COLUMNS[4].width, { right: true }); x += COLUMNS[4].width;
      cell(l.unitPrice || "-", x, COLUMNS[5].width, { right: true }); x += COLUMNS[5].width;
      cell(money(l.amount, l.currency || input.currency), x, COLUMNS[6].width, { right: true });

      y += ROW_HEIGHT;
    }

    y += 10;
    doc.moveTo(MARGIN, y).lineTo(PAGE_WIDTH - MARGIN, y).strokeColor("gray").stroke();
    y += 14;
    const totalText = `Total: ${money(input.totalAmount, input.currency)}`;
    doc.font("Helvetica-Bold").fontSize(9);
    const totalWidth = doc.widthOfString(totalText);
    doc.text(totalText, PAGE_WIDTH - MARGIN - totalWidth, y);

    doc.end();
  });
}

function formatDate(d) {
  const date = d instanceof Date ? d : new Date(d);
  return date.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
}

module.exports = { render };
