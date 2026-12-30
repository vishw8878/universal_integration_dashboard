// Demo storage: data stays in this browser only. A real app must generate and store codes on the server.
var KEY = 'integrationDemo.v2';
// All sample values are made up.
function seed(){
  var t = '2026-12-01 10:00:00';
  function org(id,name,code,direction,login,timing,status){ return {orgId:id,name:name,code:code,direction:direction,login:login,timing:timing,status:status}; }
  function dev(id,deviceId,name,serial,loc,orgId,code,type){ return {Id:id,DeviceId:deviceId,Device_Name:name,Serial_Number:serial,Location:loc,OrganizationId:orgId,config_mailsts:1,AssignSts:2,CreatedDate:t,LastModifiedDate:t,LastModifiedById:0,SyncCode:code,DeviceType:type}; }
  return {
    companies:[
      org(900101,'Acme Logistics','ACMX','Push out','API key','Instant','Live'),
      org(900102,'Bluefield Foods','BLFD','Bring in','Bearer token','Every 15 min','Live'),
      org(900103,'Cedar Health','CDHL','Push out','OAuth 2.0','End of day','Testing'),
      // Already registered in your app, but integration not set up yet
      org(900104,'Delta Schools','','','','','Not set up')
    ],
    devices:[
      dev(1,101,'Acme main gate','DEMO-SN-0001','Delhi',900101,'ACMX','Hikvision'),
      dev(2,102,'Bluefield plant','DEMO-SN-0002','Pune',900102,'BLFD','ESSL')
    ],
    mappings:{}
  };
}
var memory = null;
function load(){
  if (memory) return memory;
  try { memory = JSON.parse(localStorage.getItem(KEY)); } catch (e) {}
  if (!memory || !Array.isArray(memory.companies) || !Array.isArray(memory.devices)) memory = seed();
  return memory;
}
function save(){ try { localStorage.setItem(KEY, JSON.stringify(memory)); return true; } catch (e) { return false; } }
function reload(){ memory = null; return load(); }
function findCompany(code){ return code ? load().companies.filter(function(o){ return o.code === code; })[0] : undefined; }
function newCode(){
  var chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ', code;
  do {
    var r = crypto.getRandomValues(new Uint8Array(4));
    code = Array.from(r, function(n){ return chars[n % chars.length]; }).join('');
  } while (findCompany(code));
  return code;
}
function el(tag, text, cls){
  var e = document.createElement(tag);
  if (text != null) e.textContent = text;
  if (cls) e.className = cls;
  return e;
}
function byId(id){ return document.getElementById(id); }
function chip(text){
  var cls = {Live:'good',Assigned:'good',Sent:'good',Testing:'warn',Retrying:'warn',Failed:'bad'}[text] || '';
  return el('span', text, 'chip ' + cls);
}
function copyText(text, button){
  var done = function(ok){ button.textContent = ok ? 'Copied' : 'Select and copy'; };
  if (navigator.clipboard) navigator.clipboard.writeText(text).then(function(){ done(true); }, function(){ done(false); });
  else done(false);
}
