/**
 * Google Apps Script that appends website leads to this spreadsheet.
 *
 * Setup:
 * 1. Create a Google Sheet. Extensions > Apps Script. Paste this file.
 * 2. Set SECRET below to a long random string, and the same value as LEADS_SHEET_SECRET in Vercel.
 * 3. Deploy > New deployment > Web app. Execute as: Me. Who has access: Anyone.
 * 4. Copy the web app URL into LEADS_SHEET_WEBHOOK_URL in Vercel.
 */
const SECRET = "change-me";
const COLUMNS = ["date", "time", "name", "phone", "email", "package", "travellers", "form", "page", "bestTime", "interest", "utmSource", "utmMedium", "utmCampaign"];

function doPost(e) {
  const data = JSON.parse(e.postData.contents);
  if (data.secret !== SECRET) return ContentService.createTextOutput("forbidden");
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
  if (sheet.getLastRow() === 0) sheet.appendRow(COLUMNS);
  sheet.appendRow(COLUMNS.map((c) => data[c] || ""));
  return ContentService.createTextOutput("ok");
}
