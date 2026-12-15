/**
 * Gurgaon Luxury Homes - Google Sheets backend
 * Deploy this file as a Google Apps Script Web App.
 *
 * Required Script Property:
 *   ADMIN_PIN = choose a private PIN (do not put it in the website source)
 *
 * The script creates two tabs automatically:
 *   Properties: property listings shown on the public website
 *   Enquiries: buyer enquiries (never exposed by the public list endpoint)
 */
const SHEET_ID = PropertiesService.getScriptProperties().getProperty('SHEET_ID');
const PROPERTY_HEADERS = ['id','name','type','location','configuration','price','crore','image','description','contact','active','updatedAt'];
const ENQUIRY_HEADERS = ['createdAt','name','phone','property','location','budget','kind','consent'];

function doPost(e) {
  try {
    const body = JSON.parse((e && e.postData && e.postData.contents) || '{}');
    const action = String(body.action || '');
    let result;
    if (action === 'list') result = { ok:true, properties: publicProperties_() };
    else if (action === 'lead') result = saveLead_(body);
    else if (action === 'adminLogin') result = adminLogin_(body);
    else if (action === 'adminList') { requireAdmin_(body.token); result = {ok:true, properties: allProperties_()}; }
    else if (action === 'saveProperty') { requireAdmin_(body.token); result = saveProperty_(body.property || {}); }
    else throw new Error('Unknown action');
    return json_(result);
  } catch (err) {
    return json_({ok:false,error:String(err && err.message || err)});
  }
}

function doGet(e) {
  // Optional health check; never returns private enquiries or admin data.
  return json_({ok:true,service:'Gurgaon Luxury Homes property database'});
}

function setupSheets() {
  if (!SHEET_ID || SHEET_ID.indexOf('PASTE_') === 0) throw new Error('Set SHEET_ID in Code.gs first.');
  const ss = SpreadsheetApp.openById(SHEET_ID);
  ensureSheet_(ss, 'Properties', PROPERTY_HEADERS);
  ensureSheet_(ss, 'Enquiries', ENQUIRY_HEADERS);
  return 'Sheets ready';
}

function ensureSheet_(ss, name, headers) {
  let sh = ss.getSheetByName(name);
  if (!sh) sh = ss.insertSheet(name);
  if (sh.getLastRow() === 0) sh.appendRow(headers);
  return sh;
}

function propertiesSheet_() {
  const ss = SpreadsheetApp.openById(SHEET_ID);
  return ensureSheet_(ss, 'Properties', PROPERTY_HEADERS);
}

function enquiriesSheet_() {
  const ss = SpreadsheetApp.openById(SHEET_ID);
  return ensureSheet_(ss, 'Enquiries', ENQUIRY_HEADERS);
}

function rowsAsObjects_(sheet, headers) {
  const values = sheet.getDataRange().getValues();
  if (values.length < 2) return [];
  return values.slice(1).filter(row => row.some(v => v !== '')).map(row => {
    const obj = {};
    headers.forEach((h, i) => obj[h] = row[i]);
    obj.active = obj.active === true || String(obj.active).toLowerCase() === 'true';
    obj.crore = Number(obj.crore || 0);
    return obj;
  });
}

function publicProperties_() {
  return allProperties_().filter(p => p.active);
}

function allProperties_() {
  return rowsAsObjects_(propertiesSheet_(), PROPERTY_HEADERS);
}

function saveLead_(body) {
  const d = body;
  if (d.consent !== true) throw new Error('Consent is required.');
  const name = clean_(d.name, 70);
  const phone = String(d.phone || '').replace(/\D/g, '');
  if (!name || !/^\d{10}$/.test(phone)) throw new Error('Enter a name and valid 10-digit mobile number.');
  enquiriesSheet_().appendRow([new Date(), name, phone, clean_(d.property,120), clean_(d.location,120), clean_(d.budget,60), clean_(d.kind,50), 'Yes']);
  return {ok:true};
}

function adminLogin_(body) {
  const expected = PropertiesService.getScriptProperties().getProperty('ADMIN_PIN');
  if (!expected) throw new Error('Admin PIN is not configured in Script Properties.');
  if (String(body.pin || '') !== expected) throw new Error('Incorrect admin PIN.');
  const token = Utilities.getUuid();
  CacheService.getScriptCache().put('ghl_admin_' + token, '1', 1800);
  return {ok:true, token:token};
}

function requireAdmin_(token) {
  if (!token || CacheService.getScriptCache().get('ghl_admin_' + token) !== '1') {
    throw new Error('Admin session expired. Sign in again.');
  }
}

function saveProperty_(p) {
  const name = clean_(p.name,100);
  const location = clean_(p.location,120);
  const price = clean_(p.price,60);
  if (!name || !location || !price) throw new Error('Property name, location and price are required.');
  const id = clean_(p.id,60) || Utilities.getUuid();
  const sh = propertiesSheet_();
  const all = sh.getDataRange().getValues();
  const record = [id,name,clean_(p.type,40),location,clean_(p.configuration,40),price,Number(p.crore||0),safeUrl_(p.image),clean_(p.description,500),String(p.contact||'').replace(/\D/g,'').slice(0,10),p.active === true,new Date()];
  let rowNo = -1;
  for (let i=1;i<all.length;i++) if (String(all[i][0]) === id) { rowNo=i+1; break; }
  if (rowNo > 0) sh.getRange(rowNo,1,1,PROPERTY_HEADERS.length).setValues([record]);
  else sh.appendRow(record);
  return {ok:true,id:id};
}

function clean_(value, max) {
  return String(value == null ? '' : value).replace(/[<>]/g,'').trim().slice(0,max);
}

function safeUrl_(value) {
  const s = clean_(value,500);
  return /^https:\/\//i.test(s) ? s : '';
}

function json_(data) {
  return ContentService.createTextOutput(JSON.stringify(data))
    .setMimeType(ContentService.MimeType.JSON);
}
