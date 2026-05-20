/**
 * SoTL in Motion — Google Apps Script endpoint
 * ─────────────────────────────────────────────
 * Receives form submissions from the SoTL in Motion website and writes
 * each one as a new row in the active Google Sheet.
 *
 * SETUP (one-time, ~5 minutes):
 *
 *   1. Open the Google Sheet you want submissions to land in
 *      (or create a new one called "SoTL in Motion — Responses").
 *   2. Menu: Extensions → Apps Script.
 *   3. Delete any sample code, then paste this entire file in.
 *   4. Click the disk icon to save (name the project "SoTL Endpoint").
 *   5. Click Deploy → New deployment.
 *      - Select type: Web app
 *      - Description: "SoTL in Motion intake"
 *      - Execute as: Me
 *      - Who has access: Anyone
 *      - Click Deploy. Authorize when prompted.
 *   6. Copy the Web app URL (ends in /exec).
 *   7. In sotl-in-motion.html, paste that URL into the
 *      GOOGLE_SCRIPT_URL constant near the bottom of the file.
 *
 * NOTE — repeating fields:
 *   The form sends `artifacts` and `collaborators` as JSON arrays
 *   (one entry per project / collaborator). This script joins them
 *   into a single cell with one entry per line.
 */

// Column order written to the sheet. Edit if you rename or add fields.
const FIELDS = [
  'submittedAt',
  'name',
  'email',
  'role',
  'years',
  'working',
  'launched',
  'format',
  'defines',
  'artifacts',
  'collaborators',
  'join',
  'conference'
];

const HEADERS = [
  'Submitted at',
  'Name',
  'Email',
  'Role',
  'Years at RMIT Vietnam',
  'Working on a SoTL project?',
  'What launched your interest?',
  'Format for dissemination',
  'What defines SoTL for you?',
  'Links, citations, workshops & outreach',
  'Collaborators',
  'Join SoTL in Motion Group?',
  'Conference plans'
];

// Fields the form sends as arrays — these get joined into newline-separated text
const ARRAY_FIELDS = new Set(['artifacts', 'collaborators']);

function doPost(e) {
  try {
    const payload = JSON.parse(e.postData.contents);
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();

    // Write the header row on the first submission
    if (sheet.getLastRow() === 0) {
      sheet.appendRow(HEADERS);
      sheet.getRange(1, 1, 1, HEADERS.length)
           .setFontWeight('bold')
           .setBackground('#000054')   // RMIT navy
           .setFontColor('#f7f7fa');
      sheet.setFrozenRows(1);
    }

    // Build the row in the right order
    const row = FIELDS.map(key => {
      const value = payload[key];
      if (value == null) return '';
      // Arrays → one item per line
      if (ARRAY_FIELDS.has(key) && Array.isArray(value)) {
        return value.filter(Boolean).join('\n');
      }
      // Defensive: if a string arrives where an array was expected, return it as-is
      return value;
    });

    sheet.appendRow(row);

    // Wrap text in the long-form columns so multi-line content reads cleanly
    const lastRow = sheet.getLastRow();
    sheet.getRange(lastRow, 1, 1, FIELDS.length).setWrap(true);

    return ContentService
      .createTextOutput(JSON.stringify({ ok: true }))
      .setMimeType(ContentService.MimeType.JSON);

  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ ok: false, error: String(err) }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

// Visiting the deployed URL in a browser shows a friendly status line
function doGet() {
  return ContentService.createTextOutput(
    'SoTL in Motion endpoint is live. POST submissions to this URL.'
  );
}
