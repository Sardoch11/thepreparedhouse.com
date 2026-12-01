/* ===== Pilot price test form (2026-11-30) =====
   Creates the form that records holds and declines from the three pilot
   landing pages (/pilot-a/ $500, /pilot-b/ $750, /pilot-c/ $1,000).
   Responses go to a new tab in "The Prepared House - Research Responses".
   Logs the formResponse URL and entry IDs for the pages' CONFIG. */
var PT_SHEET_ID = '19bFIs0NKr760D7l9BcvS9uwICbskN1iFHzTvLNono48';
var PT_FIELDS = [
  { id: 'price', title: 'Price shown', type: 'mc', options: ['$500', '$750', '$1,000'] },
  { id: 'page', title: 'Page', type: 'text' },
  { id: 'outcome', title: 'Outcome', type: 'mc', options: ['Held spot', 'Declined'] },
  { id: 'name', title: 'First name', type: 'text' },
  { id: 'email', title: 'Email', type: 'text' },
  { id: 'zip', title: 'ZIP code', type: 'text' },
  { id: 'kids', title: 'Children under 18 at home', type: 'mc', options: ['Yes', 'No', 'Not answered'] },
  { id: 'consent', title: 'OK to email about the visit', type: 'mc', options: ['Yes', 'No'] },
  { id: 'reason', title: 'Decline reason', type: 'text' },
  { id: 'fair', title: 'Fair price (decline)', type: 'text' },
  { id: 'visitor', title: 'Visitor ID', type: 'text' },
  { id: 'source', title: 'Source', type: 'text' }
];
function createPriceTestForm() {
  var form = FormApp.create('Pilot price test: holds and declines');
  form.setDescription('Responses from the pilot price-test pages on thepreparedhouse.com. One row per hold or decline. Count only neutral sources (ads, community groups) when analyzing.');
  form.setCollectEmail(false);
  try { form.setRequireLogin(false); } catch (e) { }
  var items = {};
  PT_FIELDS.forEach(function (f) {
    var it = f.type === 'mc' ? form.addMultipleChoiceItem() : form.addTextItem();
    it.setTitle(f.title).setRequired(false);
    if (f.type === 'mc') it.setChoiceValues(f.options);
    items[f.id] = it;
  });
  form.setDestination(FormApp.DestinationType.SPREADSHEET, PT_SHEET_ID);
  var entries = {};
  PT_FIELDS.forEach(function (f) {
    var it = items[f.id];
    var resp = it.createResponse(f.type === 'mc' ? f.options[0] : 'x');
    var url = form.createResponse().withItemResponse(resp).toPrefilledUrl();
    var m = url.match(/entry\.(\d+)=/); entries[f.id] = m ? m[1] : null;
  });
  Logger.log('PT_RESULT ' + JSON.stringify({ formId: form.getId(), action: form.getPublishedUrl().replace(/viewform.*$/, 'formResponse'), edit: form.getEditUrl(), entries: entries }));
}
