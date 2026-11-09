// Google Apps Script that saves newsletter signups from the website to the spreadsheet.
// This file doesn't run in the Next.js app: paste it into the spreadsheet's Apps Script
// editor. Setup steps are in lib/README-newsletter.md.

var SHEET_NAME = "Website Signups";
var HEADERS = ["Signed up", "Email", "Name", "Role"];

function doPost(e) {
  var lock = LockService.getScriptLock();
  try {
    var data = JSON.parse(e.postData.contents);
    var secret = PropertiesService.getScriptProperties().getProperty("NEWSLETTER_SECRET");
    if (!secret || data.secret !== secret) return respond({ ok: false, error: "unauthorized" });

    var email = String(data.email || "").trim().toLowerCase();
    if (!email) return respond({ ok: false, error: "missing_email" });

    // Two signups at once could otherwise both pass the duplicate check.
    lock.waitLock(10000);
    var sheet = getSignupSheet();
    if (!isSignedUp(sheet, email)) {
      sheet.appendRow([new Date(), plainText(email), plainText(data.name), plainText(data.role)]);
    }
    return respond({ ok: true });
  } catch (err) {
    console.error(err);
    return respond({ ok: false, error: "server_error" });
  } finally {
    if (lock.hasLock()) lock.releaseLock();
  }
}

function getSignupSheet() {
  var spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = spreadsheet.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = spreadsheet.insertSheet(SHEET_NAME);
    sheet.appendRow(HEADERS);
  }
  return sheet;
}

function isSignedUp(sheet, email) {
  var rowCount = sheet.getLastRow() - 1; // minus the header row
  if (rowCount < 1) return false;
  return sheet
    .getRange(2, 2, rowCount, 1)
    .getValues()
    .some(function (row) {
      return String(row[0]).trim().toLowerCase() === email;
    });
}

// Sheets runs any value starting with one of these characters as a formula. Visitors
// control these fields, so a leading apostrophe forces them to stay plain text.
function plainText(value) {
  var text = String(value || "").trim();
  return /^[=+\-@]/.test(text) ? "'" + text : text;
}

function respond(result) {
  return ContentService.createTextOutput(JSON.stringify(result)).setMimeType(ContentService.MimeType.JSON);
}
