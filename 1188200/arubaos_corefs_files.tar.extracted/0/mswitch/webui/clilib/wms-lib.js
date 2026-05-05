function CliTable() {
this.name = null;
this.th = new Array();
this.thixs = new Array();
this.rows = new Array();
}
function FQLN(fqln) {
this.fqln = fqln;
this.apName = null;
this.floorName = null;
this.buildingName = null;
this.campusName = null;
this.escapePart = function(s) {
var out = "";
for (var i = 0, l = s ? s.length : 0; i < l; i++) {
var c = s.charAt(i);
if (c == '\\') out += "\\\\";
else if (c == '.') out += "\\.";
else out += c;
}
return out;
}
this.build = function(apName, floorName, buildingName, campusName) {
return this.escapePart(apName) + "." +
this.escapePart(floorName) + "." +
this.escapePart(buildingName) + "." +
this.escapePart(campusName);
}
this.crack = function(fqln) {
var which = 0, bq = false, out = "";
for (var i = 0, l = fqln ? fqln.length : 0; i < l; i++) {
var c = fqln.charAt(i);
if (bq) {
out += c;
bq = false;
}
else if (c == '\\')
bq = true;
else if (c == '.') {
switch (which++) {
case 0: this.apName = out; break;
case 1: this.floorName = out; break;
case 2: this.buildingName = out; break;
case 3: this.campusName = out; break;
default:
}
out = "";
}
else
out += c;
}
switch (which++) {
case 0: this.apName = out; break;
case 1: this.floorName = out; break;
case 2: this.buildingName = out; break;
case 3: this.campusName = out; break;
default:
}
out = "";
}
this.crack(fqln);
}
function WmsHelper() {
this.bSwitch = null;
this.bOffSwitch = null;
this.bEaqt = null;
this.dialogHtml = "/clilib/wms-lib.dialog.html";
this.dialogiiHtml = "/clilib/wms-lib.dialog.ii.html";
this.wmsCgi = "/cgi-bin/wms.cgi";
this.wmsCgiPost = "/cgi-bin/wms.cgi";
this.wmsCgiUpload = "/cgi-bin/wms.cgi";
this.wmsCgiImport = "/cgi-bin/wms.cgi";
this.wmsCgiExport = "/cgi-bin/wms.cgi";
this.isSwitch = function() {
if (typeof(this.bSwitch) == "boolean") return this.bSwitch;
this.bSwitch = window.location.pathname.indexOf("/screens/") == 0;
return this.bSwitch;
}
this.isOffSwitch = function() {
if (typeof(this.bOffSwitch) == "boolean") return this.bOffSwitch;
this.bOffSwitch = window.location.pathname.indexOf("/wmsi/") == 0;
return this.bOffSwitch;
}
this.isEaqt = function() {
if (typeof(this.bEaqt) == "boolean") return this.bEaqt;
this.bEaqt = window.location.pathname.indexOf("/eaqt/") == 0;
return this.bEaqt;
}
if (this.isSwitch()) {
this.wmsCgi = "/screens/wms/wms.cgi";
this.wmsCgiPost = "/screens/wms/wms.cgi";
this.wmsCgiUpload = "/screens/wms/rf-plan.xml";
this.wmsCgiImport = "/screens/wms/rf-plan.xml";
this.wmsCgiExport = "/screens/wms/rf-plan.xml";
this.wmsCgiExportAcf = "/screens/wms/aruba.acf";
this.extCgi = "/screens/wms/rf-plan.xml";
}
else if (this.isEaqt()) {
this.wmsCgi = "/cgi-bin/eaqt.cgi";
this.wmsCgiPost = "/cgi-bin/eaqt.cgi";
this.wmsCgiUpload = "/cgi-bin/eaqt.cgi";
this.wmsCgiImport = "/cgi-bin/eaqt.cgi";
this.wmsCgiExport = "/cgi-bin/eaqt.cgi";
}
else {
this.wmsCgi = "/cgi-bin/wms.cgi";
this.wmsCgiPost = "/cgi-bin/wms.cgi";
this.wmsCgiUpload = "/cgi-bin/wms.cgi";
this.wmsCgiImport = "/cgi-bin/wms.cgi";
this.wmsCgiExport = "/cgi-bin/wms.cgi";
}
this.queryLastTime = 0;
this.queryLimit = 60000;
this.LID_Building_Id = function(l) {
return (l >> 24) & 0x0FF;
}
this.LID_Floor_Id = function(l) {
return (l >> 16) & 0x0FF;
}
this.LID_Location_Id = function(l) {
return l & 0x0FFFF;
}
this.LID_Make = function(bid, fid, lid) {
return ((bid & 0x0FF) << 24) | ((fid & 0x0FF) << 16) |
(lid & 0x0FFFF);
}
this.formatLocation = function(location) {
var bid = this.LID_Building_Id(location);
var fid = this.LID_Floor_Id(location);
var lid = this.LID_Location_Id(location);
if (bid == 255 && fid == 255 && lid == 65535) {
return "Not set";
}
return bid + "." + fid + "." + lid;
}
this.parseLocation = function(location) {
var a = location.split(".");
var bid = 0, fid = 0, lid = 0;
if (a.length >= 1) bid = parseInt(a[0]);
if (a.length >= 2) fid = parseInt(a[1]);
if (a.length >= 3) lid = parseInt(a[2]);
return this.LID_Make(bid, fid, lid);
}
this.formatTime = function(t) {
var d = new Date(t * 1000);
var ds = "";
ds += d.getHours() < 10 ? "0" + d.getHours() : d.getHours();
ds += ":";
ds += d.getMinutes() < 10 ? "0" + d.getMinutes() : d.getMinutes();
ds += ":";
ds += d.getSeconds() < 10 ? "0" + d.getSeconds() : d.getSeconds();
ds += " ";
ds += (d.getMonth() + 1) + "/" + d.getDate() + "/";
ds += d.getFullYear();
return ds;
}
this.fmtIntlDate = function(t, offset) {
if (parseInt(t) == 0 || offset == null) {
return "";
}
var month = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug',
'Sep', 'Oct', 'Nov', 'Dec'];
var cl_offset = (-1) * (new Date()).getTimezoneOffset() * 60 * 1000;
var d = new Date((t * 1000) + (offset - cl_offset));
var ds = "";
ds += month[d.getMonth()] + " " + d.getDate() + ", ";
ds += d.getFullYear();
return ds;
}
this.fmtIntlTime = function(t, offset, for_trend) {
if(parseInt(t) == 0 || offset == null) {
return "";
}
var month = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug',
'Sep', 'Oct', 'Nov', 'Dec'];
var cl_offset = (-1) * (new Date()).getTimezoneOffset() * 60 * 1000;
var d = new Date((t * 1000) + (offset - cl_offset));
var ds = "", __trend = (for_trend == null) ? false : true;
ds += d.getHours() < 10 ? "0" + d.getHours() : d.getHours();
ds += ":";
ds += d.getMinutes() < 10 ? "0" + d.getMinutes() : d.getMinutes();
if(__trend == false) {
ds += ":";
ds += d.getSeconds() < 10 ? "0" + d.getSeconds() : d.getSeconds();
ds += " ";
ds += month[d.getMonth()]  + " " + d.getDate() + ", ";
ds += d.getFullYear();
}
return ds;
}
this.fmtTrendQueryTime = function(t, adjust) {
if(parseInt(t) == 0) {
return "";
}
var ds = "", d = new Date((t * 1000) + adjust);
ds += d.getHours() < 10 ? "0" + d.getHours() : d.getHours();
ds += ":";
ds += d.getMinutes() < 10 ? "0" + d.getMinutes() : d.getMinutes();
return ds;
}
this.getStartIndex = function(start, pageSize) {
return Math.floor(start / pageSize) * pageSize;
}
try {
this.xmlRpc = JsxwXmlRpc.createXMLHttpRequest();
}
catch (e) {
this.xmlRpc = null;
alert("can't create XMLHttpRequest object: " +
(e.message ? e.message : ""));
}
this.nodeToString = function(x) {
var s = "";
if (x.nodeValue != null) s += x.nodeValue;
for (var i = x.firstChild; i != null; i = i.nextSibling) {
s += this.nodeToString(i);
}
return s;
}
this.nodeToInt = function(x, def) {
if (def == null) def = 0;
var s = this.nodeToString(x);
if (s == null || s.length <= 0) return def;
s = JsspCore.trim(s);
var v = parseInt(s);
if (!isFinite(v)) v = def;
return v;
}
this.nodeToFloat = function(x, def) {
if (def == null) def = 0;
var s = this.nodeToString(x);
if (s == null || s.length <= 0) return def;
s = JsspCore.trim(s);
var v = parseFloat(s);
if (!isFinite(v)) v = def;
return v;
}
this.nodeToBoolean = function(x, def) {
if (def == null) def = false;
var s = this.nodeToString(x);
if (s == null || s.length <= 0) return def;
s = JsspCore.trim(s).toLowerCase();
return s == "true";
}
this.isOk = function(x) {
if (x == null) return false;
if (JsxwUserAgent.isIE() && !window.XMLHttpRequest && x.parseError.errorCode != 0) {
alert(JsxwXmlRpc.ieParseError(x.parseError));
return false;
}
var status = x.getElementsByTagName("status");
if (status == null || status.length <= 0) return false;
return this.nodeToString(status[0]).toLowerCase() == "ok";
}
this.strerror = function(x) {
if (x == null) return "";
var reason = x.getElementsByTagName("reason");
if (reason == null || reason.length <= 0) return "";
return this.nodeToString(reason[0]);
}
this.httpRequest = function(args, isPost) {
var r = new Object();
r.status = -1;
r.ok = false;
r.dom = null;
r.text = null;
r.reason = null;
if (this.xmlRpc == null) {
r.reason = "XmlHttpRequest object is not available!";
return r;
}
var t = (new Date()).getTime();
if ((t - this.queryLastTime) < this.queryLimit) {
r.reason = "Previous request is still in progress.";
return r;
}
this.queryLastTime = t;
if (!isPost) {
var retry = 3;
while(retry-- > 0 ) {
try {
var url = this.wmsCgi + "?" + args;
this.xmlRpc.open("GET", url, false);
this.xmlRpc.send(null);
break;
}
catch (e) {
if(retry <= 0) {
r.reason = "error while httping: " +
(e.message ? e.message : e);
this.queryLastTime = 0;
return r;
}
}
}
}
else {
var ntries = 3;
while (ntries-- > 0) {
try {
this.xmlRpc.open("POST", this.wmsCgiPost, false);
this.xmlRpc.send(args);
break;
}
catch (e) {
if (ntries <= 0) {
r.reason = "error while httping: " +
(e.message ? e.message : e);
this.queryLastTime = 0;
return r;
}
}
}
}
if ((r.status = this.xmlRpc.status) != 200) {
r.reason = "failed to query: " + this.xmlRpc.status;
this.queryLastTime = 0;
return r;
}
r.status = this.xmlRpc.status;
r.dom = this.xmlRpc.responseXML;
r.ok = this.isOk(r.dom);
r.reason = r.ok ? null : this.strerror(r.dom);
r.text = this.xmlRpc.responseText;
if(r.reason && r.reason == "not logged on") {
window.location.reload(true);
}
this.queryLastTime = 0;
return r;
}
this.httpGet = function(args) {
return this.httpRequest(args, false);
}
this.httpPost = function(args) {
return this.httpRequest(args, true);
}
this.httpRequestII = function(url, args, isPost) {
var ourl = this.wmsCgi;
this.wmsCgi = url;
this.wmsCgiPost = url;
var r = this.httpRequest(args, isPost);
this.wmsCgi = ourl;
this.wmsCgiPost = ourl;
return r;
}
this.doCli = function(cmds, bPost) {
if (!this.isSwitch())
return null;
if (bPost == null && !this.isSwitch())
bPost = true;
var s = "" +
"<?xml version='1.0'?>\n" +
"<aruba>\n";
for (var i = 0; i < cmds.length; i++) {
s += "<cli>\n" +
"<id>" + i + "</id>\n" +
"<command>" + JsspCore.sgmlEsc(cmds[i]) +
"</command>\n" +
"</cli>\n";
}
s += "</aruba>\n";
if (!bPost) {
try {
s = "opcode=cli&operand=" + escape(s);
var url = this.wmsCgi + "?" + s;
this.xmlRpc.open("GET", url, false);
this.xmlRpc.send(null);
}
catch (e) {
alert("can't do cli: " + (e.message ? e.message : e));
return null;
}
}
else {
var ntries = 3;
while (ntries-- > 0) {
try {
s = "opcode=cli&operand=" + escape(s);
this.xmlRpc.open("POST", this.wmsCgiPost, false);
this.xmlRpc.send(s);
break;
}
catch (e) {
if (ntries <= 0) {
alert("can't do cli: " +
(e.message ? e.message : e));
return null;
}
}
}
}
if (this.xmlRpc.status != 200) {
alert("can't do cli");
return null;
}
if (!this.isOk(this.xmlRpc.responseXML)) {
var err_str = this.strerror(this.xmlRpc.responseXML);
alert("can't do cli: " + err_str);
if(err_str == "not logged on")
window.location.reload(true);
return null;
}
var res = new Array();
var x = this.xmlRpc.responseXML.getElementsByTagName("aruba");
if (x == null || x.length <= 0) return null;
x = x[0];
function CliResult(id, cmd, status, result) {
this.id = id;
this.cmd = cmd;
this.status = status;
this.result = result;
}
for (var i = x.firstChild; i != null; i = i.nextSibling) {
var id = -1, cmd = "", status = "ok", result = null;
if (i.nodeName.toLowerCase() == "upgrade") {
upgrade = this.nodeToString(i);
}
if (i.nodeName.toLowerCase() == "centralizedlicwarn") {
centralizedlicwarn = this.nodeToString(i);
}
if (i.nodeName.toLowerCase() == "tpmcertinitstatus") {
tpmCertInitStatus = this.nodeToString(i);
}
if (i.nodeName.toLowerCase() == "wmsdbcorruptionwarn") {
wmsdbcorruptionwarn = this.nodeToString(i);
}
if (i.nodeName.toLowerCase() != "cli")
continue;
for (var j = i.firstChild; j != null; j = j.nextSibling) {
switch(j.nodeName.toLowerCase()) {
case "id":     id = this.nodeToInt(j); break;
case "cmd":    cmd = this.nodeToString(j); break;
case "status": status = this.nodeToString(j); break;
case "result": result = this.nodeToString(j); break;
}
}
if (0 <= id && id < cmds.length) {
res[id] = new CliResult(id, cmd, status, result);
}
}
if (centralizedlicwarn) {
res.push( new CliResult("", "centralizedlicwarn", "", centralizedlicwarn));
}
return res;
}
this.doCliII = function(cmd, bPost) {
var cmds = new Array();
cmds[0] = cmd;
var res = this.doCli(cmds, bPost);
return res == null || res.length <= 0 ? null : res[0];
}
this.parseCliData = function(data) {
var rs = new Array();
var dom = JsxwXmlRpc.parseXML(data);
if (!dom) return null;
for (var i = dom.firstChild; i != null; i = i.nextSibling) {
if (i.nodeName.toLowerCase() != "re") continue;
for (var j = i.firstChild; j != null; j = j.nextSibling) {
switch (j.nodeName.toLowerCase()) {
case "data":
var dn = j.getAttribute("name");
rs[dn] = this.nodeToString(j);
break;
case "d":
var dn = j.getAttribute("n");
rs[dn] = this.nodeToString(j);
break;
}
}
}
return rs;
}
this.parseDumbCliData = function(data) {
var rs = new Array();
var dom = JsxwXmlRpc.parseXML(data);
if (!dom) return null;
for (var i = dom.firstChild; i != null; i = i.nextSibling) {
if (i.nodeName.toLowerCase() != "re") continue;
for (var j = i.firstChild; j != null; j = j.nextSibling) {
switch (j.nodeName.toLowerCase()) {
case "data": case "d":
rs[rs.length] = this.nodeToString(j);
break;
}
}
}
return rs;
}
this.parseCliTable = function(data) {
var ts = new Array();
var dom = JsxwXmlRpc.parseXML(data);
if (!dom) return null;
for (var i = dom.firstChild; i != null; i = i.nextSibling) {
if (i.nodeName.toLowerCase() != "re") continue;
for (var j = i.firstChild; j != null; j = j.nextSibling) {
if (j.nodeName.toLowerCase() != "t") continue;
var tn = j.getAttribute("tn");
var t = ts[ts.length] = new CliTable();
t.name = tn;
for (var k = j.firstChild; k != null; k = k.nextSibling) {
var kn = k.nodeName.toLowerCase();
if (kn == "th") {
for (var l = k.firstChild; l != null; l = l.nextSibling) {
if (l.nodeName.toLowerCase() != "h") continue;
t.th[t.th.length] =
JsspCore.trim(this.nodeToString(l));
}
}
else if (kn == "r") {
var r = t.rows[t.rows.length] = new Array();
for (var l = k.firstChild; l != null; l = l.nextSibling) {
if (l.nodeName.toLowerCase() != "c") continue;
r[r.length] = this.nodeToString(l);
}
}
}
for (var k = 0; k < t.th.length; k++) {
var n = !t.th[k] ? " " :
JsspCore.trim(t.th[k].toLowerCase());
if (n == null) n = " ";
t.thixs[n] = k;
}
}
}
return ts;
}
this.doesBuildingExist = function(campusName, buildingName) {
var args = "opcode=ss-search-building" +
"&start=0&page-size=1&campus-name=" + escape(campusName) +
"&building-name=" + escape(buildingName);
var r = WmsHelper.httpGet(args);
if (r.status != 200 || !r.ok) {
alert("Can't query building : " + buildingName + ", Reason:" + r.reason);
return false;
}
var x = r.dom.getElementsByTagName("aruba");
if (x == null || x.length <= 0) return false;
x = x[0];
var l = 0;
for (var i = x.firstChild; i != null; i = i.nextSibling) {
switch (i.nodeName.toLowerCase()) {
case "length": l = WmsHelper.nodeToInt(i); break;
}
}
return l == 1;
}
this.aqtLaunch = function(campusName, buildingName, mac) {
if (!this.doesBuildingExist(campusName, buildingName, mac)) {
alert("Building plan doesn't exist!");
return;
}
var url = "/screens/wmsi/plan.html?locator=true" +
"&campus-name=" + escape(campusName) +
"&building-name=" + escape(buildingName) +
"&mac=" + mac;
window.location = url;
}
this.wProgress = null;
this.showProgress = function(desc) {
if (!JsxwUserAgent.isIE()) return;
var da = new Array();
da[0] = window;
da[1] = desc;
var sf = "dialogWidth: 30 em; dialogHeight: 8 em;";
this.wProgress = showModelessDialog(this.dialogiiHtml, da, sf);
}
this.hideProgress = function() {
if (!JsxwUserAgent.isIE()) return;
if (this.wProgress) this.wProgress.close();
this.wProgress = null;
}
this.setProgressDesc = function(desc) {
if (this.wProgress == null) return;
if (typeof(this.wProgress.WmsHelperII) != "undefined" &&
typeof(this.wProgress.WmsHelperII.setDesc) != "undefined") {
this.wProgress.WmsHelperII.setDesc(desc);
}
}
}
var WmsHelper = new WmsHelper();
