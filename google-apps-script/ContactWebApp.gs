/**
 * Google Apps Script — ربط نموذج الموقع بجدول Google Sheet
 *
 * الخطوات:
 * 1. أنشئ جدولاً جديداً في Google Sheets (أو افتح جدولاً موجوداً).
 * 2. من القائمة: Extensions → Apps Script — الصق هذا الملف بالكامل.
 * 3. احفظ المشروع، ثم Deploy → New deployment → نوع: Web app.
 *    - Execute as: Me
 *    - Who has access: Anyone (أو Anyone with Google account حسب حاجتك)
 * 4. انسخ رابط Web App (ينتهي بـ /exec) وضعه في .env.local:
 *    GOOGLE_SHEETS_WEB_APP_URL=https://script.google.com/macros/s/.../exec
 * 5. نفّذ مرة واحدة من المحرر: setupHeaders() (Run) لإنشاء صف العناوين.
 */

function setupHeaders() {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
  var headers = [
    'الوقت',
    'الاسم',
    'البريد',
    'الدولة',
    'مفتاح الهاتف',
    'واتساب',
    'رابط المتجر',
    'الفئة',
    'عمر المتجر',
    'الطلبات الشهرية',
    'AOV',
    'حملات سابقة',
    'المنصات',
    'المشكلة',
    'الميزانية',
    'هدف 90 يوم',
    'لماذا نحن',
    'إضافي',
  ];
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(headers);
  } else {
    var first = sheet.getRange(1, 1, 1, headers.length).getValues()[0];
    var empty = first.every(function (c) { return c === '' || c === null; });
    if (empty) {
      sheet.getRange(1, 1, 1, headers.length).setValues([headers]);
    }
  }
}

function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.waitLock(30000);
  try {
    var body = JSON.parse(e.postData.contents);
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
    var platforms = body.platforms;
    var platformsStr = '';
    if (platforms && platforms.join) {
      platformsStr = platforms.join(', ');
    }
    var row = [
      new Date(),
      body.fullname || '',
      body.email || '',
      body.country || '',
      body.phone_code || '',
      body.whatsapp || '',
      body.store_url || '',
      body.product_category || '',
      body.store_age || '',
      body.orders_monthly || '',
      body.aov || '',
      body.has_campaigns || '',
      platformsStr,
      body.main_problem || '',
      body.budget || '',
      body.goal_90 || '',
      body.why_us || '',
      body.extra_info || '',
    ];
    sheet.appendRow(row);
    return ContentService.createTextOutput(JSON.stringify({ ok: true })).setMimeType(
      ContentService.MimeType.JSON
    );
  } catch (err) {
    return ContentService.createTextOutput(
      JSON.stringify({ ok: false, error: String(err) })
    ).setMimeType(ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock();
  }
}

function doGet() {
  return ContentService.createTextOutput('Contact webhook active');
}
