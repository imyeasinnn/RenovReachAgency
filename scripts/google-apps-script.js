/**
 * Renov Reach contact form -> Gmail, with no API key and no third-party service.
 *
 * This is a Google Apps Script. It runs inside your own Google account and
 * sends the message with your own Gmail. You only need a free Google account.
 *
 * SETUP (about 3 minutes)
 * 1. Open https://script.google.com and click "New project".
 * 2. Delete the sample code and paste this whole file.
 * 3. Set the inbox: Project Settings (gear) -> Script properties ->
 *    Add script property:  TO_EMAIL = your inbox address
 *    The address is kept there, not in this file, so this public repo never
 *    shows it.
 * 4. Click Deploy -> New deployment -> gear icon -> "Web app".
 *      Description: RenovReach contact form
 *      Execute as: Me
 *      Who has access: Anyone
 *    Click Deploy and allow the permissions it asks for.
 * 5. Copy the "Web app" URL (it ends with /exec). The website posts to it
 *    straight from the browser, so no Vercel variable is needed.
 * 6. Make sure "Who has access" is "Anyone", not "Anyone with a Google
 *    account". A restricted web app answers 403 Access denied and the form
 *    then shows success while no email is sent.
 *
 * Every message is also added to a Google Sheet the first time it runs.
 *
 * To stop the emails, set Who has access back to "Only myself", or delete
 * the deployment. Nothing on the website shows your address.
 */

/** Read from Script properties, so the address is not stored in the repo. */
function inbox() {
  return PropertiesService.getScriptProperties().getProperty("TO_EMAIL") || "";
}

var SHEET_NAME = "RenovReach inquiries";

/**
 * The website sends a form body (multipart/form-data). It also accepts a JSON
 * body, so the form can be tested with curl.
 */
function readFields(e) {
  var p = (e && e.parameter) || {};
  if (p.name || p.email || p.message) return p;
  try {
    return JSON.parse((e && e.postData && e.postData.contents) || "{}");
  } catch (err) {
    return {};
  }
}

function doPost(e) {
  try {
    var data = readFields(e);

    var name = text(data.name);
    var email = text(data.email);
    var phone = text(data.phone);
    var business = text(data.business);
    var message = text(data.message);
    var page = text(data.page);
    var when = text(data.submittedAt) || new Date().toISOString();

    if (!name || !email || !message) {
      return reply({ ok: false, error: "Missing name, email or message." });
    }

    var to = inbox();
    if (!to) {
      return reply({ ok: false, error: "TO_EMAIL script property is not set." });
    }

    var subject = "New RenovReach inquiry from " + name + " — " + business;

    var body = [
      "Name: " + name,
      "Email: " + email,
      "Phone: " + phone,
      "Business name: " + business,
      "",
      "Message:",
      message,
      "",
      "Submitted: " + when,
      "Page: " + page,
    ].join("\n");

    MailApp.sendEmail({
      to: to,
      subject: subject,
      body: body,
      replyTo: email,
      name: "RenovReach website",
    });

    saveRow([when, name, email, phone, business, message, page]);

    return reply({ ok: true });
  } catch (err) {
    return reply({ ok: false, error: String(err) });
  }
}

/** A GET on the URL is only a health check. */
function doGet() {
  return reply({ ok: true, service: "RenovReach contact form" });
}

function text(value) {
  return value === null || value === undefined ? "" : String(value);
}

function reply(payload) {
  return ContentService.createTextOutput(JSON.stringify(payload)).setMimeType(
    ContentService.MimeType.JSON
  );
}

/** Best effort: a row per message in a Sheet, so you keep a backup. */
function saveRow(row) {
  try {
    var props = PropertiesService.getScriptProperties();
    var id = props.getProperty("SHEET_ID");
    var sheet;

    if (id) {
      sheet = SpreadsheetApp.openById(id).getSheets()[0];
    } else {
      var ss = SpreadsheetApp.create(SHEET_NAME);
      props.setProperty("SHEET_ID", ss.getId());
      sheet = ss.getSheets()[0];
      sheet.appendRow(["Submitted", "Name", "Email", "Phone", "Business", "Message", "Page"]);
    }

    sheet.appendRow(row);
  } catch (err) {
    // The email already went out, so a failed backup must not fail the form.
  }
}
