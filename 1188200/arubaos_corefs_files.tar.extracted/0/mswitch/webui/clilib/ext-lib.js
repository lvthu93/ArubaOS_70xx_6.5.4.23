function JsxwUserAgent() {
this.platform = "unknown";
this.appName = "unknown";
this.appVersionString = "0.0.0";
this.appVersion = 0.0;
this.geckoVersion = null;
this.isNetscape = function() { return this.appName == "netscape"; }
this.isIE = function() { return this.appName == "ie"; }
this.isIE5 = function() {
return this.appName == "ie" && this.appVersion >= 5.0;
}
this.isOpera = function() { return this.appName == "opera"; }
this.isSafari = function() { return this.appName == "safari"; }
this.isGecko = function(version) {
if (this.geckoVersion == null) return false;
else if (version == null)
return this.geckoVersion != null;
else
return this.geckoVersion >= version;
}
this.isMacOSX = function() { return this.platform == "MacOSX"; }
this.isSupportedGecko = function() {
return this.isGecko(20020101);
}
this.isSupportedIE = function() {
return this.appName == "ie" && this.appVersion >= 6.0;
}
this.isSupportedFirefox = function() {
return this.appName == "firefox" && this.appVersion >= 2.0;
}
this.isSupportedSafari = function() {
return this.appName == "safari" && this.appVersion >= 522.11;
}
this.isSupportedSafariWithFlash = function() {
return this.appName == "safari" && this.appVersion >= 523.1;
}
if (typeof(window.navigator) == "object" &&
typeof(RegExp) == "function") {
var ua = window.navigator.userAgent.toLowerCase();
if (ua.indexOf("linux") >= 0)
this.platform = "Linux";
else if (ua.indexOf("windows") >= 0)
this.platform = "Win32";
else if (ua.indexOf("sunos") >= 0)
this.platform = "SunOS";
else if (ua.indexOf("mac os x") >= 0)
this.platform = "MacOSX";
else
this.platform = "unknown";
if (ua.indexOf("opera") >= 0) {
this.appName = "opera";
var re = new RegExp("^.*opera.([0-9]+(\\.[0-9]+)*).*$", "i");
var r = re.exec(ua);
this.appVersionString = RegExp.$1;
}
else if (ua.indexOf("mozilla/") == 0) {
if (ua.indexOf("(compatible; msie") >= 0) {
this.appName = "ie";
var re = new RegExp("^.*msie ([0-9]+(\\.[0-9]+)*).*$", "i");
var r = re.exec(ua);
this.appVersionString = RegExp.$1;
}
else if (ua.indexOf("safari") >= 0) {
this.appName = "safari";
var re = new RegExp("^.*Safari/([0-9]+(\\.[0-9]+)*).*$", "i");
var r = re.exec(ua);
this.appVersionString = RegExp.$1;
}
else if (ua.indexOf("Navigator") >= 0 || ua.indexOf("navigator") >= 0 || ua.indexOf("Netscape") >= 0 || ua.indexOf("netscape") >= 0  ) {
this.appName = "netscape";
var re = new RegExp("^.*[etscape|avigator]/([0-9]+(\\.[0-9]+)*).*$", "i");
var r = re.exec(ua);
this.appVersionString = RegExp.$1;
}
else if (ua.indexOf("firefox") >= 0 || ua.indexOf("Firefox") >= 0 ) {
this.appName = "firefox";
var re = new RegExp("^.*[f|F]irefox/([0-9]+(\\.[0-9]+)*).*$", "i");
var r = re.exec(ua);
this.appVersionString = RegExp.$1;
}
else if (navigator.userAgent.indexOf("Trident")>=0 && ua.indexOf("gecko") >= 0)
{	this.appName = "ie";
var ua = navigator.userAgent;
var re  = new RegExp("Trident/.*rv:([0-9]{1,}[\.0-9]{0,})");
if (re.exec(ua) != null)
this.appVersionString = parseFloat( RegExp.$1 );
}
else if (ua.indexOf("gecko") >= 0) {
this.appName = "netscape";
var re = new RegExp("^.*netscape[0-9]/([0-9]+(\\.[0-9]+)*).*$", "i");
var r = re.exec(ua);
this.appVersionString = RegExp.$1;
}
else {
this.appName = "netscape";
var re = new RegExp("^mozilla/([0-9]+(\\.[0-9]+)*).*$", "i");
var r = re.exec(ua);
this.appVersionString = RegExp.$1;
}
}
this.appVersion = parseFloat(this.appVersionString);
if (ua.indexOf("gecko") >= 0) {
var re = new RegExp("^.*gecko/([0-9]+).*$", "i");
var r = re.exec(ua);
this.geckoVersion = parseInt(RegExp.$1);
}
}
this.adaptCss = function() {
if (this.isGecko()) {
for (var i = 0; i < document.styleSheets.length; i++) {
var ss = document.styleSheets[i];
for (var j = 0; j < ss.cssRules.length; j++) {
var r = ss.cssRules[j];
if (r.selectorText == "#jsxw-mozilla-no-bold")
r.style.fontWeight = "normal";
if (r.selectorText == "#jsxw-pointer-cursor")
r.style.cursor = "pointer";
}
}
}
}
this.getMozillaCss = function() {
if (this.isGecko() && !this.isSafari()) {
for (var i = 0; i < document.styleSheets.length; i++) {
var ss = document.styleSheets[i], ix;
if (ss.href && (ix = ss.href.indexOf("jsxw-widgets.css")) >= 0) {
var sn = ss.href.substring(0, ix) +
"jsxw-widgets.mozilla.css";
document.write(
"<LINK href='" + sn + "' rel='stylesheet' " +
"type='text/css'>");
}
}
}
}
this.checkBrowser = function() {
if (!this.isSupportedIE() && !this.isSupportedFirefox() && !this.isSupportedSafari()) {
alert("Current browser version is unsupported.\n" +
"Please upgrade to one of supported browsers: IE 6+, Firefox 2+ or Safari 3+.");
}
}
}
JsxwUserAgent = new JsxwUserAgent();
JsxwUserAgent.getMozillaCss();
function JsxwStdLib() {
this.Coord = function(x, y) {
this.x = x; this.y = y;
}
this.getAbsPos = function(x) {
var o = x, ox = x.offsetLeft, oy = x.offsetTop;
while ((o = o.offsetParent) != null) {
if (typeof(o.offsetLeft) != "undefined")
ox += o.offsetLeft;
if (typeof(o.offsetLeft) != "undefined")
oy += o.offsetTop;
}
return new this.Coord(ox, oy);
}
}
JsxwStdLib = new JsxwStdLib();
function JsxwQuery() {
this.nvs = new Array();
this.isPresent = function(name) {
for (var i = 0; i < this.nvs.length; i += 2) {
if (this.nvs[i] == name) {
return true;
}
}
return false;
}
this.getValues = function(name) {
var a = new Array();
for (var i = 0; i < this.nvs.length; i += 2) {
if (this.nvs[i] == name) {
a[a.length] = this.nvs[i+1];
}
}
return a;
}
this.getValue = function(name) {
for (var i = 0; i < this.nvs.length; i += 2) {
if (this.nvs[i] == name) {
return this.nvs[i+1];
}
}
return null;
}
this.getInt = function(name, defaultValue) {
if (defaultValue == null) defaultValue = -1;
var v = this.getValue(name);
if (v && isFinite(v = parseInt(v)))
return v;
else
return defaultValue;
}
this.getInt = function(name, defaultValue) {
if (defaultValue == null) defaultValue = -1;
var v = this.getValue(name);
if (v && isFinite(v = parseFloat(v)))
return v;
else
return defaultValue;
}
var s = window.location.search;
if (JsxwUserAgent.isIE() && window.location.protocol == "file:") {
s = unescape(s);
}
if (s != null && s.length > 1) {
var six = 1, eix;
while (six < s.length) {
if ((eix = s.indexOf("&", six)) < 0)
eix = s.length;
var ss = s.substring(six, eix);
if ((vix = ss.indexOf("=")) < 0) {
this.nvs[this.nvs.length] = unescape(ss);
this.nvs[this.nvs.length] = null;
}
else {
var n = ss.substring(0, vix);
var v = ss.substring(vix + 1);
if (n == null || n.length > 0) {
this.nvs[this.nvs.length] = unescape(n);
if (v != null && v.length <= 0)
v = null;
else
v = unescape(v);
this.nvs[this.nvs.length] = v;
}
}
six = eix + 1;
}
}
}
function JsxwCookie() {
return;
}
function JsspCore() {
this.sgmlEsc = function(s) {
return s == null ? "" : s.replace(/\&/g, "&amp;").replace(/\</g, "&lt;").replace(/\>/g, "&gt;").replace(/\"/g, "&quot;").replace(/\'/g, "&#39;");
}
this.sgmlEntityEncode = this.sgmlEntityEncode2 = this.sgmlEntityEncode3 = this.sgmlEsc;
this.jsEsc = function(s) {
return s == null ? "" : s.replace(/\\/g, "\\\\").replace(/\"/g, "\\\"").replace(/\r/g, "\\r").replace(/\n/g, "\\n");
}
this.trim = function(s) {
s = (s && s.length > 0) ? s.replace("&#32;", " ") : null;
return s == null || s.length <= 0 ? null : s.replace(/^[ \t\r\n]+/, "").replace(/[ \t\r\n]+$/, "");
}
}
JsspCore = new JsspCore();
function HtmlH() {
this._s = null;
this.depth = 0;
this.stack = null;
this.trim = function(x) {
return JsspCore.trim(x, null);
}
this.esc = function(x) {
return JsspCore.sgmlEsc(x, false);
}
this.C = function() {
this._s = "";
this.depth = 0;
this.stack = new Array();
}
this.toString = function() {
return this._s;
}
this.procAttrs = function(args, six) {
for (var i = six; i < args.length; i++) {
var n = args[i];
if ((n instanceof Array) ||
(n && typeof(n) == "object" &&
typeof(n.length) == "number")) {
this.procAttrs(n, 0);
}
else {
var v = i + 1 < args.length ? args[i + 1] : null;
i++;
if (!n) continue;
if (v) {
this._s += " " + n + "=\"" + this.esc(v.toString()) +
"\"";
}
else {
this._s += " " + n;
}
}
}
}
this.B = function() {
if (arguments.length <= 0) return;
this._s += "<" + arguments[0];
this.procAttrs(arguments, 1);
this._s += ">";
this.stack[this.depth++] = arguments[0];
}
this.E = function() {
if (this.depth <= 0) return;
var v = this.stack[--this.depth];
this._s += "</" + v + ">";
}
this.T = function(t) {
this._s += t;
}
this.TE = function(t) {
this._s += this.esc(t);
}
this.TII = function(t) {
if (t == null) t = "&nbsp;";
else if (typeof(t) == "string") {
if (t.length <= 0) t = "&nbsp;";
}
this._s += t;
}
this.TEII = function(t) {
if (t == null) t = "&nbsp;";
else if (typeof(t) == "string") {
if (t.length <= 0) t = "&nbsp;";
else t = this.esc(t);
}
else {
t = this.esc(t);
}
this._s += t;
}
this.TABLE = function() {
this.B("table", arguments);
}
this.TR = function() {
this.B("tr", arguments);
}
this.TH = function() {
this.B("th", arguments);
}
this.TD = function() {
this.B("td", arguments);
}
this.C();
}
var HtmlHS = new HtmlH();
function JsxwXmlRpc() {
this.msXmlCodeBase = "msxml4.cab#version=4,20,9818,0";
this.checkInstallation = function(dir) {
if (!JsxwUserAgent.isIE()) return "";
try {
var x = new ActiveXObject("MsXML2.XMLHTTP");
var y = new ActiveXObject("MsXml2.DOMDocument");
if (x && y) {
return "";
}
}
catch (e) {}
if (dir) {
if (dir.lastIndexOf("/") != dir.length - 1) {
dir += "/";
}
dir += this.msXmlCodeBase;
}
else {
dir = this.msXmlCodeBase;
}
var out = "<object id='MSXML4' " +
"classid='clsid: 88d969c0-f192-11d4-a65f-0040963251e5' " +
"codebase='" + dir + "' " +
"type='application/x-oleobject' " +
"style='display: none'></object>";
return out;
}
this.createXMLHttpRequest = function() {
try {
if (window.XMLHttpRequest){
return new XMLHttpRequest();
}
else if (window.ActiveXObject) {
return new ActiveXObject("MsXML2.XMLHTTP");
}
}
catch (e) { return null; }
}
this.abort = function(x) {
if (!JsxwUserAgent.isIE()) return;
if (x) x.abort();
}
this.ieParseError = function(e) {
var s = "";
for (var i=1; i < e.linepos; i++) {
s += " ";
}
s += "^";
var r = e.reason;
if (e.line > 0) {
r += "at line " + e.line + ", character " + e.linepos + "\n" +
e.srcText + "\n" +
s;
}
return r;
}
this.parseXML = function(xml) {
if (xml.length == 0)
return null;
if (JsxwUserAgent.isIE()) {
var x = new ActiveXObject("MsXml2.DOMDocument");
x.async = false;
x.loadXML(xml);
if (x.parseError.errorCode != 0) {
alert(this.ieParseError(x.parseError));
return null;
}
return x;
}
else {
var x = new DOMParser();
return x.parseFromString(xml, "text/xml");
}
}
this.xsltTransform = function(xml, xsl, args) {
return null;
}
}
var JsxwXmlRpc = new JsxwXmlRpc();
var __site_survey_js_included__;
function objInfo(x) {
var s = "";
for (var i in x) {
if (typeof (x[i]) == "function")
s += "function " + i + "()\n";
else
s += i + ": " + x[i] + "\n";
}
alert(s);
}
function assignTableRowClasses(t) {
for (var i = 0; i < t.rows.length; i++) {
if ((i & 1) == 0) {
t.rows[i].className = "row-odd";
} else {
t.rows[i].className = "row-even";
}
}
}
var upgrade;
var tpmCertInitStatus;
var wmsdbcorruptionwarn;
var centralizedlicwarn;
function isItMaintanceTab() {
var href = window.location.href;
if (href.search("/screens/switch/switch_action.html") == -1) {
return false;
} else {
return true;
}
}
function ArciHelper() {
this.imgDir = "/images";
this.setBasicInfo = function (sbi, sks, scr, ses, spe, slw, salw, sec, si, clic) {
var t = this;
t.sbi = sbi;
t.sks = sks;
t.scr = scr;
t.ses = ses;
t.spe = spe;
t.slw = slw;
t.salw = salw;
t.clic = clic;
t.sec = sec;
t.wlnum = 0;
t.cpsec = "";
var cd, ct;
if (sbi && (cd = WmsHelper.parseCliData(sbi))) {
t.user = cd["user"];
t.role = cd["role"];
t.swrole = cd["swrole"];
t.bMaster = cd["mst"] == "true";
t.mstip = cd["mstip"];
t.bMux = cd["mux"] == "true";
t.muxip = cd["muxip"];
t.isEms = cd["ems"] == "true";
t.licwarn = cd["licwarn"];
t.hostname = cd["hostname"];
t.model = cd["model"];
tt = this.perm = new Object();
window.WmsPermissions = this.perm;
tt.user = t.user;
tt.role = t.role;
tt.RO = 1;
tt.RW = 2;
tt.roles = new Array("root", "read-only", "guest-provisioning",
"network-operations", "location-api-mgmt","standard","no-access");
var p = tt.pms = new Array();
switch (this.role) {
case "root":
case "standard":
p["All"] = 2;
break;
case "guest-provisioning":
p["Guest Provisioning"] = 2;
break;
case "network-operations":
p["Monitoring"] = p["Plan"] = p["Dashboard"] = 2;
break;
case "read-only":
default:
p["All"] = 1;
break;
}
tt.canDo = function (module, op) {
var p = this.pms;
if (p["All"]) return p["All"] == op;
else if (p[module]) return p[module] == op;
else return false;
}
tt.canRead = function (module) {
return this.canDo(module, this.RO) || this.canDo(module, this.RW);
}
tt.canWrite = tt.canRW = function (module) {
return this.canDo(module, this.RW);
}
}
if (scr && (ct = WmsHelper.parseCliTable(scr)) && (ct = ct[0])) {
this.crs = new Array();
for (var i = 0, l = ct.rows.length; i < l; i++) {
var r = ct.rows[i];
var c = this.crs[this.crs.length] = new Object();
c.name = r[0];
c.type = r[1];
c.url = r[2];
}
}
if (spe && (ct = WmsHelper.parseCliTable(spe)) && (ct = ct[0])) {
this.alerts = new Array();
if (this.licwarn != null && this.role != "guest-provisioning" && this.licwarn != "No licenses expiring") {
this.alerts.push(this.licwarn);
}
for (var i = 0; i < ct.rows.length; i++) {
if (ct.rows[i][1] && ct.rows[i][1].length > 0) {
this.alerts.push(ct.rows[i]);
}
}
}
if (this.clic) {
this.alerts.push(this.clic);
}
if (this.role != "guest-provisioning") {
if (slw && slw.length > 0 && slw.match("<re></re>") == null) {
this.alerts.push(slw);
} else if (salw && salw.length > 0 && salw.match("<re></re>") == null) {
this.alerts.push(salw);
}
}
if (sec && (this.role == "root" || this.role == "read-only") && (ct = WmsHelper.parseCliTable(sec))) {
if (ct != null && ct[0] != undefined) {
var autoProv = ct[0].rows[2][1];
var cpSec = ct[0].rows[1][1];
t.cpsec = cpSec;
if (autoProv == "Enabled" && cpSec == "Enabled") {
this.alerts.push("AutoCertProv is on. Unauthorized APs may register.");
}
var myDoc = WebUtil.execXml(WebUtil.execCommandContextXml + "?" + "show whitelist-db cpsec-status");
var tableNode = null;
if (myDoc != null) {
tableNode = WebUtil.getResult(myDoc);
for (n = 0; n < tableNode.childNodes.length; n++) {
var str = tableNode.childNodes[n].firstChild.nodeValue;
var num = 0;
if (str.match("Total entries")) {
num = parseInt(str.split(":")[1]);
t.wlnum = num;
}
if (str.match("Unapproved entries")) {
num = parseInt(str.split(":")[1]);
if (num > 0)
this.alerts.push("Number of Unapproved APs : " + num);
break;
}
}
}
var myDoc = WebUtil.execXml(WebUtil.execCommandContextXml + "?" + "show license-usage ap");
var tableNode = null;
if (myDoc != null) {
tableNode = WebUtil.getResult(myDoc);
for (var n = 0; n < tableNode.childNodes.length; n++) {
var attr = tableNode.childNodes[n].getAttribute("tn");
if (attr == "AP Usage") {
for (var i = 0; i < tableNode.childNodes[n].childNodes.length; i++) {
var str = tableNode.childNodes[n].childNodes[i].firstChild.firstChild.nodeValue;
if (str == "Total APs") {
var count = Number(tableNode.childNodes[n].childNodes[i].lastChild.lastChild.nodeValue);
if (count > 2000) {
this.alerts.push("APs exceeded 2K");
}
break;
}
}
break;
}
}
}
}
}
if (si && (WebUtil.getBuildType(WebUtil.getSwitchModel()) == "porfidio")) {
if (si.match("You do not have permission to execute") == null) {
var siXMLDoc = JsxwXmlRpc.parseXML(si);
var showInventoryOutput = siXMLDoc.getElementsByTagName("data");
for (var i = 0; i < showInventoryOutput.length; i++) {
var currLine = showInventoryOutput[i].firstChild.nodeValue;
if (currLine.match(/^Power Supply/)) {
var currData = currLine.split(":");
var powerSupplyUnitNo = currData[0].split(' ')[2];
var powerSupplyState = currData[2];
if (powerSupplyState && powerSupplyState.match(/Non-Supported/)) {
this.alerts.push("Power Supply " + powerSupplyUnitNo + " is not supported - Please remove");
}
}
}
}
}
if (this.role != "guest-provisioning" && ses && (ct = WmsHelper.parseCliTable(ses)) && (ct = ct[0])) {
e = this.essids = new Array();
for (var i = 0, l = ct.rows.length; i < l; i++)
e[e.length] = ct.rows[i][0];
}
}
this.buildAlertLink = function (istr, _no_link) {
var url_mapping = {
"license": "/screens/switch/config_controller.html?mode=license",
"vmap": "/screens/switch/config_switch_vlan.html?page=vlan_pools",
"vlan": "/screens/switch/config_switch_vlan.html?page=vlan",
"apcfg": "/screens/switch/config_apgroup.html",
"general": "/screens/switch/config_switch_general.html",
"autocert": "/screens/switch/control_plane_security.html",
"unapproved": "/screens/switch/config_cpwhitelist.html",
"alertimg": "/images/alerts-flag.gif",
"clic": "/screens/switch/config_controller.html?mode=centralizedlicense",
"lic": "/screens/switch/config_controller.html?mode=license"
};
var key = "";
if (istr.match("Licenses will expire")) {
key = "license";
} else if (istr.match("Named VLAN (.*)")) {
key = "vmap";
} else if (istr.match("VLAN (.*) does not exist")) {
key = "vlan";
} else if (istr.toLowerCase().match("profile") ||
istr.toLowerCase().match("opmode") ||
istr.toLowerCase().match("wepkey")) {
key = "apcfg";
} else if (istr.match("AutoCertProv is on.")) {
key = "autocert";
} else if (istr.match("Number of Unapproved APs")) {
key = "unapproved";
} else if (centralizedlicwarn == istr) {
key = "clic";
} else if (istr == "APs exceeded 2K") {
key = "lic";
} else {
key = "general";
}
var str = "<img src='" + url_mapping["alertimg"] + "' border='0' align='absmiddle' height='20px' />";
str += "&nbsp;";
if (_no_link == true) {
str += istr;
} else {
str += "<a href='javascript:void(0)' onClick='location.replace(\"";
str += url_mapping[key];
str += "\")'>" + istr + "</a>";
}
return str;
}
this.highlightAlert = function (ix) {
var tbl = document.getElementById("alert-table");
var row = tbl.getElementsByTagName("tr");
for (var i = 0; i < row.length; i++) {
row[i].className = (i == ix) ? "alert-on" : "alert-off";
}
}
this.showAlerts = function (divId) {
var str = "",
_tmpstr = "",
vm = document.getElementById(divId),
pvm = document.getElementById("alerts"),
pvm_l = pvm.offsetLeft,
pvm_t = pvm.offsetHeight,
_tmpArr = [];
str = "<table id='alert-table' cellpadding='0' cellspacing='0'><tbody>";
for (var i = 0; i < this.alerts.length; i++) {
switch (typeof (this.alerts[i])) {
case "string":
var no_link = false;
if (this.alerts[i].match(/An SC-256-C2 controller running ArubaOS 5.X supports 128 APs/) || this.alerts[i].match(/Power Supply/))
no_link = true;
_tmpArr.push(this.buildAlertLink(this.alerts[i], no_link));
break;
case "object":
_tmpArr.push(this.buildAlertLink(this.alerts[i][1]));
break;
}
}
if (_tmpArr.length > 0) {
var uniqueNames = [],
arrElement;
for (var i = 0; i < _tmpArr.length; i++) {
arrElement = _tmpArr[i];
if (uniqueNames.indexOf(arrElement) === -1) {
uniqueNames.push(arrElement);
str += "<tr><td>" + arrElement + "</td></tr>";
}
}
}
str += "<tr><td align='center' style='height:20px'><a href='javascript:void(ArciHelper.hideAlerts(\"alert_area\"))'><b>Close</b></a></td></tr>";
str += "</tbody></table>";
if (vm) {
vm.innerHTML = str;
vm.style.left = (pvm_l + 3) + "px";
vm.style.top = (pvm_t + 27 + 23) + "px";
vm.style.display = "block";
vm.style.height = "auto";
vm.style.maxHeight = "300px";
vm.style.overflow = "auto";
}
}
this.hideAlerts = function (divId) {
if (!divId) return;
var vm = document.getElementById(divId);
if (vm) {
vm.style.display = "none";
}
}
this.isShowAlert = function () {
if (this.alerts.length == 0) {
return false;
} else {
return true;
}
}
this.getBasicInfo = function (blic, bcr, bes) {
if (typeof (this.bMaster) == "boolean") return;
var cmds = new Array("arci basic-info", "show keys all",
"arci custom-reports", "arci localip-warnings", "arci ap-limit-warnings",
"show ap essid", "show profile-errors", "show control-plane-security");
if (WebUtil.getBuildType(WebUtil.getSwitchModel()) == "porfidio")
cmds.push("show inventory");
var crs = WmsHelper.doCli(cmds, true),
cd, ct;
var sbi, sks, scr, ses, spe, slw, sec, si, clic;
sbi = sks = scr = ses = spe = slw = clic = null;
for (var i = 0, l = crs.length; i < l; i++) {
switch (crs[i].cmd) {
case "arci basic-info":
sbi = crs[i].result;
break;
case "show keys all":
sks = crs[i].result;
break;
case "arci custom-reports":
scr = crs[i].result;
break;
case "arci localip-warnings":
slw = crs[i].result;
break;
case "arci ap-limit-warnings":
salw = crs[i].result;
break;
case "show ap essid":
ses = crs[i].result;
break;
case "show control-plane-security":
sec = crs[i].result;
break;
case "show profile-errors":
spe = (crs[i].status == "Error") ? null : crs[i].result;
break;
case "show inventory":
si = crs[i].result;
break;
case "centralizedlicwarn":
clic = crs[i].result;
break;
}
}
this.setBasicInfo(sbi, sks, scr, ses, spe, slw, salw, sec, si, clic);
}
this.genDownArrow = function (bActive) {
var out = "<SPAN class='" + (bActive ? "active-" : "");
out += "sortable-arrow-link'";
if (JsxwUserAgent.isIE()) {
out += " style='font-family: marlett'>6</SPAN>";
} else {
out += ">&#9660;</SPAN>";
}
return out;
}
this.genUpArrow = function (bActive) {
var out = "<SPAN class='" + (bActive ? "active-" : "");
out += "sortable-arrow-link'";
if (JsxwUserAgent.isIE()) {
out += " style='font-family: marlett'>5</SPAN>";
} else {
out += ">&#9650;</SPAN>";
}
return out;
}
this.genLeftArrow = function (bActive) {
var out = "<SPAN class='" + (bActive ? "active-" : "");
out += "sortable-arrow-link'>&laquo;</SPAN>";
}
this.genRightArrow = function (bActive) {
var out = "<SPAN class='" + (bActive ? "active-" : "");
out += "sortable-arrow-link'>&raquo;</SPAN>";
}
this.genZoomIcon = function (strDirection) {
var out = "<IMG src='" + this.imgDir +
"/zoom_" + strDirection + ".gif' " + "height='19' width='19' " +
"align='absmiddle' alt='Zoom' title='Zoom'/>";
return out;
}
this.genApTypeIcon = function (type) {
var img = "",
alt = "";
switch (type) {
case "valid":
img = "valid";
alt = "Valid AP";
break;
case "interfering":
img = "interfering";
alt = "Interfering AP";
break;
case "known-interfering":
img = "known-interfering";
alt = "Known Interfering AP";
break;
case "unsecure":
img = "rogue";
alt = "Rogue AP";
break;
case "suspect-unsecure":
img = "suspect-unsecure";
alt = "Suspected Rogue AP";
break;
case "dos":
img = "rogue-disable";
alt = "Disabled Rogue AP";
break;
}
var out = "<IMG align='absmiddle' src='" + this.imgDir +
"/" + img + ".gif' alt='" + alt + "' title='" + alt + "'/>";
return out;
}
this.genStaTypeIcon = function (type) {
var img = "",
alt = "";
switch (type) {
case "valid":
img = "valid";
alt = "Valid STA";
break;
case "interfering":
img = "interfering";
alt = "Interfering STA";
break;
case "dos":
img = "rogue-disable";
alt = "Disabled Rogue STA";
break;
}
var out = "<IMG align='absmiddle' src='" + this.imgDir +
"/" + img + ".gif' alt='" + alt + "' title='" + alt + "'/>";
return out;
}
this.getApType = function (type) {
switch (type) {
case "soft-ap":
return "Access Point";
case "air-monitor":
return "Air Monitor";
case "sap-monitor":
return "Access Point / Air Monitor";
case "cisco-ap":
return "Cisco AP";
case "generic-ap":
return "Generic AP";
default:
return type;
}
}
this.getRowClass = function (rix) {
return (rix & 1) == 0 ? "row-odd" : "row-even";
}
this.setTitle = function (title) {
document.title = title;
var x = document.getElementById("title-name");
if (x) x.innerHTML = title;
}
this.setTitleII = function () {
var oi = "",
oj = "";
for (var i = 0; i < arguments.length; i++) {
if (i == 0 && arguments.length > 1)
oj = "<em>";
oi += arguments[i];
oj += JsspCore.sgmlEsc(arguments[i]);
if (i != arguments.length - 1) {
oi += " > ";
oj += " &gt; ";
}
if (arguments.length > 1 && i == arguments.length - 2)
oj += "</em>";
}
document.title = oi;
var x = document.getElementById("title-name");
if (x) x.innerHTML = oj;
}
this.setTitlePath = function () {
var x = document.getElementById("title-path");
if (!x) return;
var out = "You are here :: ";
for (var i = 0; i < arguments.length; i += 2) {
if (i != 0) out += "&raquo; ";
var n = arguments[i];
var u = arguments[i + 1];
if (!u) {
out += n + " ";
} else {
out += "<a href='" + u + "'>" + n + "</a> ";
}
}
x.innerHTML = out;
}
this.buildFullUrl = function (host, path) {
var l = window.location;
var url = l.protocol + "//" + host;
if (l.port && l.port != 80)
url += ":" + l.port;
url += path;
return url;
}
this.isMaster = function () {
if (this.bMaster != null)
return this.bMaster ? "" : this.mstip;
this.getBasicInfo(true, true, true);
return this.bMaster ? "" : this.mstip;
}
this.isMux = function () {
if (this.bMux != null)
return this.bMux ? this.muxip : "0.0.0.0";
this.getBasicInfo(true, true, true);
return this.bMux ? this.muxip : "0.0.0.0";
}
this.isReadOnlyUser = function () {
if (typeof (this.bReadonlyUser) == "boolean")
return this.bReadonlyUser;
this.bReadonlyUser = (!this.perm.canWrite("Monitoring"));
return this.bReadonlyUser;
}
this.setGlobalLinks = function () {
var x = document.getElementById("globallinks");
var out = "Sections: " +
"<select name='globaljump' id='globaljump' " +
"onchange='var u = this.options[this.selectedIndex].value; if (u && u.length > 0) { location.href = u; }'>";
for (var i = 0; i < arguments.length; i += 3) {
if (i != 0) out += "&raquo; ";
var n = arguments[i];
var u = arguments[i + 1];
var a = arguments[i + 2];
if (!u) u = "";
out += "<option value='" + u + "'" +
(a ? " selected" : "") + ">" + n + "</option>";
}
out += "</select>";
x.innerHTML = out;
}
this.setGlobalLinksII = function (crnt, root) {
if (root == null) root = "/screens";
this.setGlobalLinks(
"Go &raquo", "", false,
"RF Director", root + "/wms/wms.html", crnt == "RF Director",
"RF Lock", root + "/wms/wms.wlan-monitor.ng.html?gmode=rf-lock",
crnt == "RF Lock",
"RF Analyze",
root + "/wms/wms.wlan-monitor.ng.html?gmode=rf-monitor",
crnt == "RF Analyze",
"RF Plan", root + "/wms/site-survey.ng.html",
crnt == "RF Plan",
"Switch Config", root + "/switch/config_switch_general.html",
crnt == "Switch Config",
"Switch Monitor", root + "/switch/switch_mon.html",
crnt == "Switch Monitor",
"Global Events", root + "/wms/wms.events.html",
crnt == "Global Events");
}
this.hideGlobalLinks = function () {
var x = document.getElementById("globallinks");
if (x) x.style.display = "none";
}
this.updateCommitChanges = function () {
var btn = document.getElementById("btn_commitchanges");
if (!btn) return;
var bChanges = false;
btn.className = bChanges ? "todo" : "";
}
this.commitChanges = function (callback) {
if((this.swrole == 'master')&&((WebUtil.getBuildType(WebUtil.getSwitchModel()) == "porfidio")||(WebUtil.getBuildType(WebUtil.getSwitchModel()) == "amarula"))){
var rnpResult = WebUtil.execXml(WebUtil.execCommandContextXml + "?show branch-config-group");
var dataNode = null;
if (rnpResult != null) {
dataNode = WebUtil.getResult(rnpResult);
}
if (WebUtil.isError(dataNode) || dataNode == null) {
return;
}
var tableNode = dataNode.childNodes[0];
var p = [];
var rebootSts = true;
var errStr = [];
var nv = false;
var rr = false;
var tabNodeLen = tableNode.childNodes.length;
for (var n = 1; n < tabNodeLen; n++) {
var isValidateProf  = tableNode.childNodes[n].childNodes[1].firstChild.nodeValue;
var isRebootReq     = tableNode.childNodes[n].childNodes[2].firstChild.nodeValue;
if(isValidateProf.toLowerCase() == "not validated" && !nv){
errStr.push("A Branch Config Group is not validated.");
nv = true;
}
if(isRebootReq.toLowerCase() == "yes" && !rr){
errStr.push("Changes in Branch Config Group will reboot Branch Controllers associated with it.");
rr = true;
}
if (errStr.length == 2){
break;
}
}
if(errStr.length > 0){
if (confirm(errStr.join(" ") +" Do you want to continue?")) {
this.doCommitChanges(callback);
}else{
return;
}
}else{
this.doCommitChanges(callback);
}
}else{
this.doCommitChanges(callback);
}
}
this.doCommitChanges = function(callback){
document.body.style.cursor = "wait";
var viewportwidth;
var viewportheight;
if (typeof window.innerWidth != 'undefined') {
viewportwidth = window.innerWidth;
viewportheight = window.innerHeight;
} else if (typeof document.documentElement != 'undefined' && typeof document.documentElement.clientWidth !=
'undefined' && document.documentElement.clientWidth != 0) {
viewportwidth = document.documentElement.clientWidth;
viewportheight = document.documentElement.clientHeight;
} else {
viewportwidth = document.getElementsByTagName('body')[0].clientWidth;
viewportheight = document.getElementsByTagName('body')[0].clientHeight;
}
if (!document.getElementById("wholebodymask")) {
var divEle = document.createElement("div");
divEle.setAttribute("id", "wholebodymask");
var styleAttr = "position:absolute;z-index:9000;background-color:#000;width:" + viewportwidth + "px;height:" + viewportheight + "px;opacity:0.3;filter:alpha(opacity=30);";
divEle.setAttribute("style", styleAttr);
document.body.insertBefore(divEle, document.body.firstChild);
}
document.getElementById("wholebodymask").style.display = "block";
var url = "/screens/cmnutil/execCommandReturnResult.xml?write memory";
if (callback != null) {
WebUtil.getXml(url, callback, false);
} else {
WebUtil.getXml(url, ArciHelper.commitChangeResp, true);
}
}
this.commitChangeResp = function (respdom) {
document.body.style.cursor = 'default';
if (document.getElementById("wholebodymask"))
document.getElementById("wholebodymask").style.display = "none";
var resp = null;
if (respdom != null) {
var x = respdom.getElementsByTagName("data");
if (x && x.length > 0)
resp = x[0].firstChild.data.match("Configuration Saved.");
}
if (!resp)
alert("Error while saving configuration!");
else
alert("Changes were written to flash successfully.");
ArciHelper.updateCommitChanges();
}
this.getLogoutStr = function () {
var disp_str = (oem_shortname.toLowerCase().match("dell")) ? "Log Out" : "Log out " + this.user;
var high_str = (oem_shortname.toLowerCase().match("dell")) ? "Log Out" : "Log out";
var y = document.getElementById("pageheader");
var yout = "<div id=\"logout\"><a href='/logout.html' title='Log out'>Log out " + this.user + "</a></div>";
y.innerHTML += yout;
return "";
}
this.setGlobalNavList = function () {
WebUtil.getHeader();
var x = document.getElementById("globalnavcontainer");
var out = "<ul id='globalnavlist'>";
var crnt = arguments[0];
var bSaveConfig = arguments[1];
var lipw = null,
bLogout = arguments[2];
for (var i = 3; i < arguments.length - 1; i += 2) {
var n = arguments[i];
var u = arguments[i + 1];
if (!this.perm.canRead(n))
continue;
if (!u || n == crnt)
u = "javascript:void(0)";
out += "<li" + (n == crnt ? " id='glnav-current'" : "") + ">" +
"<a href='" + u + "' title='" + n + "'>" + n + "</a></li>";
}
out += "</ul><div id=\"globalactionslist\">";
var leftInPx, topInPx, innerWidth, innerHeight;
innerWidth = document.body.offsetWidth;
innerHeight = 700;
leftInPx = innerWidth / 2 - 350;
topInPx = innerHeight / 2 - 80;
if (upgrade && upgrade.length > 0 && !isItMaintanceTab()) {
out += "<div id='transparentdiv' style='position:absolute;top:0px;left:0px;width:" + innerWidth + "px;height:" + innerHeight + "px;z-index:1000'>";
out += "<div id='popwarn' style='background: none repeat scroll 0 0 rgb(255,255,255);position:absolute;border:2px solid rgb(255,0,0);padding-left:20px;padding-right:20px;border-width:3px;padding-top:20px;left:" + leftInPx + "px;right:0px;width:600px;height:200px;font-size:14px;top:" + topInPx + "px;'>";
out += "<pre>" + upgrade + "</pre>";
out += "<div style=''>";
out += "<table width='100%'>";
out += "<tbody>";
out += "<tr>";
out += "<td align='center'>";
out += "     <input type='button' value='Upgrade Later' class='button' onclick='javascript: var popup = document.getElementById(\"transparentdiv\"); popup.style.visibility=\"hidden\";' >";
out += "</td>";
out += "<td align='center'>";
out += "     <input type='button' value='Upgrade Now' class='button' onclick='javascript: window.location.href=\"/screens/switch/switch_action.html\";'>";
out += "</td>";
out += "</tr>";
out += "</tbody>";
out += "</table>";
out += "</div>";
out += "</div>";
out += "</div>";
}
if (tpmCertInitStatus == "failed") {
out += "<div id='tpmcertinitstausdiv' style='position:absolute;top:0px;left:0px;width:" + innerWidth + "px;height:" + innerHeight + "px;z-index:1000'>";
out += "<div id='popwarn' style='background: none repeat scroll 0 0 rgb(255,255,255);position:absolute;border:2px solid rgb(255,0,0);padding-left:20px;padding-right:20px;border-width:3px;padding-top:20px;left:" + leftInPx + "px;right:0px;width:600px;height:200px;font-size:14px;top:" + topInPx + "px;'>";
out += "====================== E R R O R =======================<br>";
out += "TPM Initialization or Certificate Initialization failed.<br>";
out += "For debug information use command 'show tpm errorlog'.<br>";
out += "If this message appears even after rebooting the device<br>";
out += "couple of times, please contact Aruba Networks.<br>";
out += "=====================================================<br><br>";
out += "<div style=''>";
out += "<table width='100%'>";
out += "<tbody>";
out += "<tr>";
out += "<td align='center'>";
out += "     <input type='button' value=' Ok ' class='button' onclick='javascript: var popup = document.getElementById(\"tpmcertinitstausdiv\"); popup.style.visibility=\"hidden\";' >";
out += "</td>";
out += "</tr>";
out += "</tbody>";
out += "</table>";
out += "</div>";
out += "</div>";
out += "</div>";
}
if (wmsdbcorruptionwarn == "failed") {
out += "<div id='wmsdbcorruptionwarndiv' style='position:absolute;top:0px;left:0px;width:" + innerWidth + "px;height:" + innerHeight + "px;z-index:1000'>";
out += "<div id='popwarn' style='background: none repeat scroll 0 0 rgb(255,255,255);position:absolute;border:2px solid rgb(255,0,0);padding-left:20px;padding-right:20px;border-width:3px;padding-top:20px;left:" + leftInPx + "px;right:0px;width:600px;height:230px;font-size:14px;top:" + topInPx + "px;'>";
out += "====================== E R R O R =======================<br>";
out += "CRITICAL WARNING: WMS database corruption is suspected.<br>";
out += "All processes's connection to database may have been lost due to db process crash.<br>";
out += "To recover, please reinitialize the WMS database and reboot controller as soon as possible.<br>";
out += "Note that the data in WMS db will be deleted and will then repopulate.<br>";
out += "If you wish to save the current data, a flash backup is recommended before WMS reinitialization.<br>";
out += "=====================================================<br><br>";
out += "<div style=''>";
out += "<table width='100%'>";
out += "<tbody>";
out += "<tr>";
out += "<td align='center'>";
out += "     <input type='button' value=' Ok ' class='button' onclick='javascript: var popup = document.getElementById(\"wmsdbcorruptionwarndiv\"); popup.style.visibility=\"hidden\";' >";
out += "</td>";
out += "</tr>";
out += "</tbody>";
out += "</table>";
out += "</div>";
out += "</div>";
out += "</div>";
}
if (bSaveConfig && !this.isReadOnlyUser() && (ArciHelper.swrole.toLowerCase()!=="branch")){
out += "<div id=\"config\"> <input type='button' class='button' value='Save Configuration' onClick=\"javascript:void(" + "ArciHelper.commitChanges())\" style='cursor:pointer;padding:1px 6px;' /></div>";
}
if ((crnt != "Guest Provisioning" && this.alerts) && this.isShowAlert()) {
out += "<div id='alerts'><img title='Alerts' src='/images/alerts-flag.gif'" + " onmouseover='src=\"/images/alerts-flag-highlighted.gif\"'" + " onmouseout='src=\"/images/alerts-flag.gif\"'" + " onClick='javascript:void(ArciHelper.showAlerts(\"alert_area\"))' style='cursor:pointer'" + " align='absmiddle' /><div id='alert_area' style='display:none' ></div></div>";
}
if (bLogout && !oem_shortname.match("Dell")) {
out += this.getLogoutStr();
}
out += "<div id=\"global_help\"></div>";
out += "<div id=\"refresh_bar\"></div>";
out += "</div>";
if (bLogout && oem_shortname.match("Dell")) {
out += "<div id='support' style = 'right:110px;'><a href='javascript:void(0)' ";
out += "<a href='javascript:void(0)' onclick='window.open(\"" + oem_supportemail + "\",\"oem_supportemail\")'>";
out += "Support</a></div>";
out += this.getLogoutStr();
}
x.innerHTML = out;
}
this.hideGlobalNavList = function () {
var x = document.getElementById("globalnavcontainer");
if (x) x.style.display = "none";
}
this.getDefaultPageDashboard = function () {
var _model = WebUtil.getSwitchModel();
if (_model.match(/S3500/)) {
return getCorvinaSummaryPage();
}
return this.isBoc(_model) || "nwpf";
}
this.isBoc = function(model) {
var controller_type = WebUtil.controllerType().toLowerCase();
var uplink_status   = WebUtil.uplinkStatus();
if ( (controller_type === "branch" || controller_type==="local") && uplink_status===true ){
return "wan_uplink1";
} else {
return null;
}
}
this.setGlobalNavListII = function (crnt, masterip) {
var bSaveConfig = (crnt == "Configuration" || crnt == "QuickStart");
var masterip = this.isMaster();
var muxip = this.isMux();
var re = /^\s*$/ig
var root = "";
if (window.location.pathname.indexOf("/screens/") == 0)
root = "/screens";
if (WmsHelper.isEaqt()) {
this.setGlobalNavList(
crnt, bSaveConfig, true);
} else if (this.isEms) {
this.setGlobalNavList(
crnt, bSaveConfig, true,
"Dashboard", root + "/wmsi/monitoring.html",
"Monitoring", root + "/wmsi/monitor.summary.html",
"Configuration", root + "/switch/config_switch_general.html",
"Diagnostics", root + "/switch/switch_diags.html",
"Maintenance", root + "/switch/switch_action.html");
} else if (this.bMaster) {
this.setGlobalNavList(
crnt, bSaveConfig, true,
"Dashboard", root + "/wmsi/monitoring.html",
"Monitoring", root + "/wmsi/monitor.summary.html",
"Configuration", root + "/switch/config_switch_general.html",
"Diagnostics", root + "/switch/switch_diags.html",
"Maintenance", root + "/switch/switch_action.html");
} else {
if (this.bMux) {
this.setGlobalNavList(
crnt, bSaveConfig, true,
"Monitoring", root + "/wmsi/monitor.summary.html",
"Configuration", root + "/switch/config_switch_general.html",
"Diagnostics", root + "/switch/switch_diags.html",
"Maintenance", root + "/switch/switch_action.html",
"Master Switch", this.buildFullUrl(
this.mstip, "/screens/wmsi/monitor.summary.html"),
"Mux Server", this.buildFullUrl(
this.muxip, "/screens/wmsi/monitor.summary.html"));
} else {
var sw_keyword = oem_shortname.match("Alcatel") ? "Switch" : "Controller";
var alertUrl = "javascript:alert(\"Master " + sw_keyword + " IP address is not available for standby " + sw_keyword.toLowerCase() + "\")";
var fullMstUrl = (!this.bMaster && this.mstip == "0.0.0.0") ? alertUrl : this.buildFullUrl(this.mstip, "/screens/wmsi/monitor.summary.html")
this.setGlobalNavList(
crnt, bSaveConfig, true,
"Dashboard", root + "/wmsi/monitoring.html",
"Monitoring", root + "/wmsi/monitor.summary.html",
"Configuration", root + "/switch/config_switch_general.html",
"Diagnostics", root + "/switch/switch_diags.html",
"Maintenance", root + "/switch/switch_action.html",
"Master Switch", fullMstUrl);
}
}
}
this.setGlobalNavListII_Offline = function (crnt) {
this.setGlobalNavList(
crnt, false, false);
}
this.setGuestProvisioningGlobalNavList = function () {
this.setGlobalNavList(
"Guest Provisioning", false, true,
"Guest Provisioning", "/screens/wms/guest-provisioning.html");
}
this.disableGlobalNavListII = function (crnt) {
var bSaveConfig = crnt == "Configuration";
this.setGlobalNavList(
crnt, bSaveConfig, true,
"Monitoring", null,
"Configuration", null,
"Maintenance", null,
"Events", null,
"Reports", null);
}
this.genOverlibHelp = function (title, text) {
var out = "<img src='" + this.imgDir + "/help.trans.gif' " +
"height='15' width='15' align='absmiddle' " +
"ol-title=\"" + JsspCore.sgmlEsc(title) + "\" " +
"ol-text=\"" + JsspCore.sgmlEsc(text) + "\" " +
"onmouseover=\"ArciHelper.showOverlibHelp(this)\" " +
"onmouseout=\"nd()\"/>";
return out;
}
this.showOverlibHelp = function (x) {
var txt = x.getAttribute("ol-text");
var title = x.getAttribute("ol-title");
overlib(txt, CAPTION, title);
}
this.setTopPageButtons = function () {
var x = document.getElementById("toppagebuttons");
if (!x) return;
var out = "";
for (var i = 0; i < arguments.length; i += 2) {
var n = arguments[i];
var u = arguments[i + 1];
out += "<input type='button' class='button' " +
"value='" + n + "' " +
(!u ? "disabled" : "onclick=\"" + u + "\"") +
"> ";
}
x.innerHTML = out;
}
this.toggleSearch = function (bShow) {
var x = document.getElementById("search-container");
if (bShow != null) v = bShow ? true : false;
else v = x ? x.style.display != "none" : true;
if (x) x.style.display = v ? "none" : "";
v = v ? "Search" : "Hide Search";
var xs = document.getElementsByName("toggle-search-link");
for (var i = 0; xs && i < xs.length; i++)
xs[i].innerHTML = v;
}
this.genCopyrightFooter = function (showSupport, bWizard) {
var out = "";
return out;
}
this.getOemEmailSupport = function () {
return oem_supportemail;
}
this.nscHead = "<table class='nsc' cellpadding='0' cellspacing='0'><tr><td class='nsc'>";
this.nscTail = "</td></tr></table>";
this.includeCss = function (name) {
document.write("<" + "link href='" + name + "' rel='stylesheet' type='text/css'/" + ">");
}
this.includeJs = function (name) {
document.write("<" + "script src='" + name + "'><" + "/script" + ">");
}
}
var ArciHelper = new ArciHelper();
function ArciNavList() {
this._s = null;
this.depth = 0;
this.C = function () {
this._s = "";
this.depth = 0;
}
this.toString = function () {
var tail = "";
for (var i = 0; i < this.depth; i++)
tail += "</ul>";
return "<ul id='sidenavlist'>" + this._s + tail + "</ul>";
}
this.set = function () {
var out = this.toString();
var x = document.getElementById("sidenavcontainer");
if (x) x.innerHTML = out;
}
this.setActive = function (name) {
var x = document.getElementById("sidenavcurrent");
var y = document.getElementsByName(name);
if (x) x.id = null;
if (y && y.length > 0) {
y = y[0];
y.id = "sidenavcurrent";
}
}
this.T = function (name, namelist, urllist) {
this.depth++;
var out = "<div class='sidenavtabcontainer'><table width=100%><tr>";
for (var i = 0; i < namelist.length; i++) {
if (i > 0)
out += "<td align=center>|</td>";
if (namelist[i] == name)
out += "<td align=center>" + namelist[i] + "</td>";
else {
out += "<td align=center><a href=" + urllist[i] + " style={text-decoration:underline}>" + namelist[i] + "</a></td>";
}
}
out += "</tr></table></div>";
out += "<ul class='sidesubnavlist'>";
this._s += out;
}
this.N = function (name, url, crnt) {
this.depth++;
var bCrnt = name == crnt;
var out = "<li class='sidenavsection'>";
if (url)
out += "<a href=\"" + url + "\"" +
(bCrnt ? " id='sidenavcurrent'" : "") + ">" +
name + "</a>";
else
out += name;
out += "<ul class='sidesubnavlist'>";
this._s += out;
}
this.NI = function (name, title, url, crnt) {
this.depth++;
var bCrnt = name == crnt;
var out = "<li class='sidenavsection'>";
if (url)
out += "<a href=\"" + url + "\"" + "name='" + name + "'" +
(bCrnt ? " id='sidenavcurrent'" : "") + ">" +
title + "</a>";
else
out += title;
out += "<ul class='sidesubnavlist'>";
this._s += out;
}
this.E = function () {
this.depth--;
this._s += "</ul></li>";
}
this.L = function (name, url, crnt) {
var bCrnt = name == crnt;
var out = "<li>";
if (url)
out += "<a href=\"" + url + "\"" +
(bCrnt ? " id='sidenavcurrent'" : "") + ">" +
name + "</a>";
else
out += name;
out += "</li>";
this._s += out;
}
this.LI = function (name, title, url, crnt) {
var bCrnt = name == crnt;
var out = "<li>";
if (url)
out += "<a href=\"" + url + "\"" + "name='" + name + "'" +
(bCrnt ? " id='sidenavcurrent'" : "") + ">" +
title + "</a>";
else
out += title;
out += "</li>";
this._s += out;
}
}
var ArciNavList = new ArciNavList();
var WmsPermissions = null;
window.onload = function () {
if (document.getElementById("bodycontainer")) {
var viewportwidth;
var viewportheight;
if (typeof window.innerWidth != 'undefined') {
viewportheight = window.innerHeight
}
else if (typeof document.documentElement != 'undefined' && typeof document.documentElement.clientWidth !=
'undefined' && document.documentElement.clientWidth != 0) {
viewportheight = document.documentElement.clientHeight
}
else {
viewportheight = document.getElementsByTagName('body')[0].clientHeight
}
if (document.getElementById("bodycontainer"))
document.getElementById("bodycontainer").style.minHeight = (viewportheight - 80) + "px";
if (document.getElementById("sidenavcontainer"))
document.getElementById("sidenavcontainer").style.minHeight = (viewportheight - 128) + "px";
}
}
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
var oem_name = "Aruba Networks";
var oem_shortname = "Aruba";
var oem_buildprefix = "A";
var oem_legal = "(c) Copyright 2022 Hewlett Packard Enterprise Development LP.";
var oem_website = "http://www.arubanetworks.com";
var oem_supportsite = "http://www.arubanetworks.com/support";
var oem_supportemail = "support@arubanetworks.com";
var oem_licensesite = "https://h10145.www1.hpe.com/";
var oem_rapconsoledomain = "arubanetworks.com";
var oem_instantfactoryname = "SetMeUp";
var oem_master_switch = "aruba-master";
var oem_trademark = "Aruba Networks&#174";
var oem_lcd_string = "     Aruba;    Networks";
!function(open){
XMLHttpRequest.prototype.open = function (method,url,sync) {
if(method.toUpperCase() == 'GET')
url = WebUtil.appendSessionId(url);
WebUtil.cmd = url;
open.call(this,method,url,sync);
}
}(XMLHttpRequest.prototype.open);
!function(send){
XMLHttpRequest.prototype.send = function (data) {
if(data!= null && WebUtil.checkCmd(WebUtil.cmd)){
if(typeof isfactoryDefault === 'undefined' || isfactoryDefault === false) {
data = WebUtil.appendSessionId(data,'data');
}
}
send.apply(this,arguments);
}
}(XMLHttpRequest.prototype.send);
function newsubmit(event) {
var target = event ? event.target : this;
var url = (typeof target.action == 'string')?target.action:target.getAttribute('action')
if(WebUtil.checkCmd(url)){
var input = document.createElement("input");
input.type = "hidden";
input.name = "UIDARUBA";
input.value = WebUtil.getCookie("SESSION");
if(target.tagName.toUpperCase()  == 'FORM')target.appendChild(input);
}
if(this._submit != undefined)this._submit();
}
window.addEventListener('submit', newsubmit, true);
HTMLFormElement.prototype._submit = HTMLFormElement.prototype.submit;
HTMLFormElement.prototype.submit = newsubmit;
function WebUtil ()
{
this.cmd = "";
this.cmdList = ['/screens/auth/execAddUser.html','/screens/cmnutil/execCommandPostReturnResult.xml','/screens/cmnutil/execCommandReturnResult.xml',
'/screens/cmnutil/execCommandsReturnResult.xml','/screens/cmnutil/execFPCliCommand.xml','/screens/cmnutil/execMultipleCommands.xml',
'/screens/cmnutil/execSimple.xml','/screens/cmnutil/execUiQuery.xml','copyFileFromTftpServerWeb.xml','/screens/wms/wms.cgi','saveBocReboot.html',
'captiveportal_customize.html','captiveportal_import.html','config_mgmt_certificate.html','gc_config.html','wizard-cp.html','importFile.html',
'geninstrpdf.html','via_upload.html','ncftp.html','wms-os-upload.html','guestprovisioning_customize.html','saveReboot.html','copyCrashTftpServerWeb.xml','copyFileLocalWeb.xml','copyLocalFileToTftpServerWeb.xml',
'copyLogFileLocalWeb.xml','copyLogLocalFileToTftpServerWeb.xml','copyLogTftpServerWeb.xml','copyStartupConfigToTftpServerWeb.xml','copyStartupToLocalWeb.xml','removeFileWeb.xml','upgradeImageReboot.xml'];
this.execCommandContextXml =
"/screens/cmnutil/execCommandReturnResult.xml";
this.execCommandsContextXml =
"/screens/cmnutil/execCommandsReturnResult.xml";
this.execFPCliCommandXml = "/screens/cmnutil/execFPCliCommand.xml";
this.execMultipleCommandsXML =
"/screens/cmnutil/execMultipleCommands.xml";
this.execSimpleCommandXml = "/screens/cmnutil/execSimple.xml";
this.getRunningConfigXml = "/screens/cmnutil/getRunningConfig.xml";
this.execUpgradeImageXml = "/screens/cmnutil/upgradeImage.xml";
this.pageSize = 1000;
this.disabledColor = '#f0f0f0';
this.enabledColor = '#ffffff';
this.selectedColor = '#fff2e5';
this.noChangeMsg = "NO CHANGES MADE.";
this.applyBtnName = "pageApply";
this.exportFilename = "ApWorkorder.csv";
this.switchKeyword  = (oem_shortname.match("Alcatel") != null) ? "Switch" : "Controller";
this.switchKeywords  = (oem_shortname.match("Alcatel") != null) ? "Switches" : "Controllers";
this.airWaveName = "";
if(oem_shortname.match("Alcatel") != null)
this.airWaveName = "OV3600";
else if(oem_shortname.match("Dell") != null)
this.airWaveName = "W-AirWave";
else
this.airWaveName = "AirWave";
this.softwareVersion = null;
this.maxWebSession = 15;
this.logImage= (oem_shortname.match("Aruba") != null) ? "\"/images/logo-mobility-controller.gif\"" : "\"/images/logo-mobility-switch.gif\"" ;
this.switchRole=null;
this.mmsObj=null;
this.licenseKeys=null;
this.initData=new Array(5);
this.init=function() {
ArciHelper.getBasicInfo();
}
this.getHeader=function(appname)
{
var tCon;
var hName=ArciHelper.hostname;
var ems=ArciHelper.isEms;
var role=ArciHelper.role;
var model_logo=ArciHelper.model;
if((model_logo=="Aruba7005"||model_logo=="Aruba7008"||model_logo=="Aruba7010"||model_logo=="Aruba7030"||model_logo=="Aruba7024")&&(!oem_shortname.toLowerCase().match("dell")))
this.logImage= (oem_shortname.match("Aruba") != null) ? "\"/images/logo-cloudServices-controller.gif\"" : "\"/images/logo-mobility-switch.gif\"" ;
if(oem_shortname.toLowerCase().match("dell")) {
hNameImg = "<img src='/images/img_title.png' />";
tCon = "<div id='oem_hdr'>";
tCon += "<div id=\"logoimg\"><img src="+this.logImage+"/></div>" +
"<div class='title_divider1'></div>" +
"<img class='divide_title' src='/images/om_title.png'>" +
"<div class='title_divider1'></div>" +
"<div id='b_hostname'>"+hNameImg+"</div>";
tCon += "<img class='divide_title_pow' src='/images/poweredByAruba.png'>";
tCon += "</div>";
tCon += "<div id='dell_wave_title'><img src='/images/dell-wave.png' /></div>";
} else {
tCon = "<div id=\"logoimg\"><img src="+this.logImage+"/></div>";
tCon += "<div id=\"b_hostname\">"+JsspCore.sgmlEntityEncode(hName);
if (appname!=null) {
tCon+=" > "+appname;
}
tCon+="</div>";
}
if(ems!=false && role!="guest-provisioning")
{
tCon+="<div id=\"nms\"";
if(oem_shortname.toLowerCase().match("dell"))
tCon+="style='color:#ffffff'";
tCon+=">NMS Enable</div>";
}
var e=document.getElementById("pageheader");
e.innerHTML=tCon;
}
this.ellipsis = function (value, maxLength,elementId,elementName) {
if(elementId && elementName){
var idGroup = document.getElementsByName(elementName);
var elementId = document.getElementById(elementId);
for(var j=0;j<idGroup.length;j++) {
var ellipsisValue = value;
if (value!= undefined) {
if (value.length > maxLength) {
ellipsisValue = value.substr(0, maxLength - 3) + '...';
if (elementId) {
elementId.title = value;
}
}
elementId.innerHTML = ellipsisValue;
};
}
}else {
var ellipsisValue = value;
if (value.length > maxLength) {
ellipsisValue = value.substr(0, maxLength - 3) + '...';
}
return ellipsisValue;
}
}
this.getData=function (key) {
if (this.initData[key]==null) {
this.init();
}
return this.initData[key];
}
this.printDebug = function (str)
{
}
this.getValuePair = function(tableNode, keyInput)
{
var keyPair = "";
var valuePair = "";
var myTemp = 0;
for ( myTemp = 1; myTemp < tableNode.childNodes.length; myTemp++ )
{
keyPair = tableNode.childNodes[myTemp].firstChild.firstChild.nodeValue;
if(keyPair == keyInput) {
valuePair = tableNode.childNodes[myTemp].childNodes[1].firstChild.nodeValue;
break;
}
}
return valuePair;
}
this.validateEmailID = function (emailID) {
var count = 0;
var i;
var tempStr = null;
var domain = null;
var RFC822_SPECIALS = "()<>@,;:\\\"'[]";
for (i = 0, tempStr = emailID; i < tempStr.length;  i++) {
if (tempStr.charAt(i) == '\"' && (tempStr.substring(i) == emailID || tempStr.charAt(i - 1) == '.' || tempStr.charAt(i - 1) == '\"')) {
while (++i < tempStr.length) {
if (tempStr.charAt(i) == '\"') {
break;
}
if (tempStr.charAt(i) == '\\' && (tempStr.charAt(++i) == ' ')) {
continue;
}
if (tempStr.charAt(i) < ' ' || tempStr.charCodeAt(i) >= 127) {
return false;
}
}
if (i++ >= tempStr.length) {
return false;
}
if (tempStr.charAt(i) == '@') {
break;
}
if (tempStr.charAt(i) != '.') {
return false;
}
continue;
}
if (tempStr.charAt(i) == '@') {
break;
}
if (tempStr.charAt(i) <= ' ' || tempStr.charCodeAt(i) >= 127) {
return false;
}
if (RFC822_SPECIALS.indexOf(tempStr.charAt(i)) > -1) {
return false;
}
}
if (tempStr.substring(i) == emailID || tempStr.charAt(i - 1) == '.') {
return false;
}
domain = tempStr.substring(++i);
if (i >= tempStr.length) {
return false;
}
for (; i < tempStr.length; i++) {
if (tempStr.charAt(i) == '.') {
if (tempStr.substring(i) == domain || tempStr.charAt(i - 1) == '.') {
return false;
}
count++;
}
if (tempStr.charAt(i) <= ' ' || tempStr.charCodeAt(i) >= 127) {
return false;
}
if (RFC822_SPECIALS.indexOf(tempStr.charAt(i)) > -1) {
return false;
}
}
return count > 0;
}
this.validateNetMask = function (mask) {
var flag = '';
var correct_range = {128:1,192:1,224:1,240:1,248:1,252:1,254:1,255:1,0:1};
var m = mask.split('.');
for (var i = 0; i <= 3; i ++) {
if (!(m[i] in correct_range)) {
flag = 'Mask is not valid';
break;
}
}
if ((m[0] == 0) || (m[0] != 255 && m[1] != 0) || (m[1] != 255 && m[2] != 0) || (m[2] != 255 && m[3] != 0)) {
flag = 'Mask is not valid';
}
return flag;
}
this.bocConfigDetail = function(){
var xDoc = WebUtil.execXml(WebUtil.execCommandContextXml + "?show branch master-l3redundancy status");
var dataNode = (xDoc) ? WebUtil.getResult(xDoc) : null;
var arr = [];
arr = WebUtil.parseCliTable(dataNode);
var secondarymasterIp = (arr[0])?(arr[0].rows[1][1]):"";
return secondarymasterIp;
}
this.validateIP = function (IP, vers, allow_zeroip) {
var ipver = (vers==null)?"v4":vers;
var flag = "";
switch (ipver) {
case "v4":
return this.validateIPv4(IP, allow_zeroip);
case "v6":
return this.validateIPv6(IP);
default:
flag=this.validateIPv4(IP);
if (flag.length>0) {
flag=this.validateIPv6(IP);
if (flag.length>0)
return "Please enter valid IPv4/v6 address";
}
return "";
}
return "";
}
this.validateHost = function(ipAddrVal,netMaskVal){
if ((~(netMaskVal) != 0) &&
((
((ipAddrVal) & ~(netMaskVal)) == 0) ||
((~(ipAddrVal) & ~(netMaskVal)) == 0)
)){
return "Illegal host portion.";
}
else if((ipAddrVal & 0xff000000) == 0x0)
{
return "Illegal host portion.";
}
else{
return "";
}
}
this.validateNetwork = function(ipAddrVal){
if ((ipAddrVal & 0x7f000000) == 0x7f000000)
{
return "Illegal network portion.";
}
else{
return "";
}
}
this.validateIpv6Prefix = function (ipv6fld){
var splitipv6 = (ipv6fld.value == undefined)?ipv6fld.split("/"):ipv6fld.value.split("/");
var flagipv6 = "Enter a valid IPv6 Address/Prefix-length";
if(splitipv6.length == 2){
var prefixval = splitipv6[0];
flagipv6 = (WebUtil.validateIP(prefixval,"v6").length ==0)?"":flagipv6;
var prefixlen = splitipv6[1];
flagipv6 = ((!prefixlen.match(new RegExp(/^[0-9]+$/)) || (prefixlen < 0 || prefixlen > 128)) && flagipv6.length == 0)?"Enter a valid IPv6 Address/Prefix-length":flagipv6;
}
return flagipv6;
}
this.validateHostName = function (string) {
if (/^((2[0-4]|1[0-9]|[1-9])?[0-9]|25[0-5])(\.((2[0-4]|1[0-9]|[1-9])?[0-9]|25[0-5])){3}$/.test(string)) {
return true;
} else if (!/^(([a-zA-Z0-9\-])+\.)+([a-zA-Z0-9]{1,3})+$/.test(string)) {
return false;
}
return true;
}
this.validateMacAddress = function (strAddr){
var macAddrRegex1 = /^[0-9A-Fa-f]{1,2}:[0-9A-Fa-f]{1,2}:[0-9A-Fa-f]{1,2}:[0-9A-Fa-f]{1,2}:[0-9A-Fa-f]{1,2}:[0-9A-Fa-f]{1,2}$/;
if(strAddr=="00:00:00:00:00:00"){
return false;
} else {
if (strAddr.length == 17 && strAddr.match(macAddrRegex1)) {
return true;
} else {
return false;
}
}
}
this.validateIPv6 = function (IP) {
if (!IP) {
flag = "Enter a Valid IPV6 Address";
} else {
var firstIndex = IP.indexOf("::");
var lastIndex = IP.lastIndexOf("::");
var v6RegExp = new RegExp("^([0-9abcdefABCDEF]{0,4})$");
var flag = "";
var isOctetBlank = false;
var splitIp = IP.split(":");
if(firstIndex != lastIndex){
flag = "Enter a Valid IPV6 Address";
return flag;
} else if((splitIp.length < 8 && firstIndex == -1)) {
flag = "Enter a Valid IPV6 Address";
return flag;
} else {
if(splitIp.length > 8) {
flag = "Enter a Valid IPV6 Address";
return flag;
} else {
var count = 0;
for(var i=0;i<splitIp.length;i++) {
splitIp[i] = JsspCore.trim(splitIp[i]);
if(splitIp[i]){
count++;
if(!splitIp[i].match(v6RegExp)){
flag = "Enter a Valid IPV6 Address";
return flag;
}
} else {
isOctetBlank = true;
}
}
if(count == 7 && !isOctetBlank){
flag = "Enter a Valid IPV6 Address";
return flag;
}
}
}
}
if ((IP.match(new RegExp (/:$/)) != null && IP.match(new RegExp (/:{2}$/)) == null)){
flag = "Enter a Valid IPV6 Address";
return flag;
}
return flag;
}
this.validateIPv4 = function (IP, allow_zeroip) {
var arrayIP = new Array;
var flag = "Enter a Valid IPv4 Address";
var counter = 0;
if (!IP) {
flag = "Enter a Valid IPv4 Address";
} else {
arrayIP = IP.split (".");
if (arrayIP.length == 4) {
if(!allow_zeroip &&
parseInt(arrayIP[0])==0 && parseInt(arrayIP[1])==0
&& parseInt(arrayIP[2])==0 && parseInt(arrayIP[3])==0) {
flag = "Enter a Valid IP Address";
} else {
for (temp = 0; temp <= 3; temp++) {
var num=parseInt (arrayIP[temp]);
if (num > -1 && num < 256) {
var buf="" + num;
if (buf == arrayIP[temp])
counter++;
}
}
if (counter == 4) {
flag = "";
}
}
}
}
return flag;
}
this.validateReservedIP = function (ip, vers) {
var ipver = (vers==null) ? "v4" : vers;
var flag = "";
switch (ipver)
{
case "v4":
return this.validateReservedIPv4(ip);
case "v6":
return this.validateReservedIPv6(ip);
default:
flag = this.validateReservedIPv4(ip);
if (flag.length > 0)
{
flag = this.validateReservedIPv6(ip);
if (flag.length > 0)
{
return "Please enter valid non-reserved IPv4/v6 address";
}
}
return "";
}
return "";
}
this.validateReservedIPv6 = function (ip) {
var flag = "";
return flag;
}
this.validateReservedIPv4 = function (ip) {
var flag = "";
var octet1 = parseInt(ip.split(".")[0]);
if (octet1 == 0) {
flag = "Enter a valid non-reserved IP Address";
} else if (octet1 == 127) {
flag = "Reserved (Loopback) IP address. Enter a valid non-reserved IP Address.";
} else if (octet1 >= 224) {
flag = "Reserved IP address. Enter a valid non-reserved IP Address.";
} else {
flag = "";
}
return flag;
}
this.isInNetwork = function(subnet, netmask, iptocheck) {
if(this.validateIPv4(subnet) != '' || this.validateIPv4(netmask) != '' || this.validateIPv4(iptocheck) != '') {
return false;
}
var dsub = subnet.split('.');
var dnetmask = netmask.split('.');
var diptocheck = iptocheck.split('.');
var nOctA1=parseInt(dsub[0]) & parseInt(dnetmask[0]);
var nOctA2=parseInt(dsub[1]) & parseInt(dnetmask[1]);
var nOctA3=parseInt(dsub[2]) & parseInt(dnetmask[2]);
var nOctA4=parseInt(dsub[3]) & parseInt(dnetmask[3]);
var nOctB1=parseInt(diptocheck[0]) & parseInt(dnetmask[0]);
var nOctB2=parseInt(diptocheck[1]) & parseInt(dnetmask[1]);
var nOctB3=parseInt(diptocheck[2]) & parseInt(dnetmask[2]);
var nOctB4=parseInt(diptocheck[3]) & parseInt(dnetmask[3]);
if ((nOctA1==nOctB1) && (nOctA2==nOctB2) && (nOctA3==nOctB3) && (nOctA4==nOctB4)) {
return true;
} else {
return false;
}
}
this.validateMask = function (mask)
{
var arrayMask = new Array;
var flag = "Enter a Valid Net Mask";
var counter = 0;
arrayMask = mask.split (".");
if (arrayMask.length == 4)
{
if(parseInt(arrayMask[0])==0 && parseInt(arrayMask[1])==0
&& parseInt(arrayMask[2])==0 && parseInt(arrayMask[3])==0)
{
flag = "Enter a Valid Net Mask";
}
else
{
for (temp = 0; temp <= 3; temp++)
{
var num=parseInt (arrayMask[temp]);
if (num > -1 && num < 256)
{
var buf="" + num;
if (buf == arrayMask[temp])
counter++;
}
}
if (counter == 4)
{
flag = "";
}
}
}
return flag;
}
this.executeCommand = function (cmd)
{
if (this.xmlRpc == null)
{
alert ("XmlHttpRequest object is not available!");
return null;
}
var url = this.execCommandContextXml + "?" + cmd;
try
{
this.xmlRpc.open ("GET", url, false);
this.xmlRpc.send (null);
}
catch (e)
{
alert ("Can't query: \nReason: " + (e.message ? e.message : e));
return null;
}
if ((this.xmlRpc.responseXML != null) &&
(this.xmlRpc.responseXML.childNodes.length > 0))
{
var node = this.xmlRpc.responseXML.childNodes[0];
if (node.nodeName == 'aruba')
{
var statusNode=this.xmlRpc.responseXML.getElementsByTagName ("status")[0];
var reasonNode=this.xmlRpc.responseXML.getElementsByTagName ("reason")[0];
if (statusNode && reasonNode && reasonNode.firstChild.nodeValue == 'not logged on' )
{
window.location.reload(true);
return this.xmlRpc.responseXML;
}
}
}
return this.xmlRpc.responseXML;
}
this.getXml = function(url,callback,timeout) {
var xmlRpc = JsxwXmlRpc.createXMLHttpRequest();
if (xmlRpc == null) {
alert ("XmlHttpRequest object is not available!");
return null;
}
if(url.indexOf(WebUtil.execCommandContextXml)!=-1)
url+="@@"+new Date().getTime();
try{
url=WebUtil.encodeUrlXtra(url);
xmlRpc.open ("GET", url, true);
xmlRpc.send (null);
xmlRpc.onreadystatechange = function() {
if(xmlRpc.readyState  == 4) {
if ((xmlRpc.responseXML != null) &&
(xmlRpc.responseXML.childNodes.length > 0))
{
var node = xmlRpc.responseXML.childNodes[0];
if (node.nodeName == 'aruba') {
var statusNode=xmlRpc.responseXML.getElementsByTagName ("status")[0];
var reasonNode=xmlRpc.responseXML.getElementsByTagName ("reason")[0];
if (statusNode && reasonNode && reasonNode.firstChild.nodeValue == 'not logged on' ) {
window.location.reload(true);
return xmlRpc.responseXML;
}
}
}
callback(xmlRpc.responseXML);
}
}
if(timeout)
setTimeout(function() {
xmlRpc.abort();
},90000);
}
catch (e)
{
var errMsg = e.message ? e.message : e;
if(!errMsg.match("The download of the specified resource has failed"))
alert ("can't query: " + errMsg);
return null;
}
}
this.execXmlNoCheck = function (url)
{
if (this.xmlRpc == null)
{
alert ("XmlHttpRequest object is not available!");
return null;
}
if(url.indexOf(WebUtil.execCommandContextXml)!=-1)
url+="@@"+new Date().getTime();
try
{
this.xmlRpc.open ("GET", url, false);
this.xmlRpc.send (null);
}
catch (e)
{
window.location = '/login.html';
return;
}
if ((this.xmlRpc.responseXML != null) &&
(this.xmlRpc.responseXML.childNodes.length > 0))
{
var node = this.xmlRpc.responseXML.childNodes[0];
if (node.nodeName == 'aruba')
{
var statusNode=this.xmlRpc.responseXML.getElementsByTagName ("status")[0];
var reasonNode=this.xmlRpc.responseXML.getElementsByTagName ("reason")[0];
if (statusNode && reasonNode && reasonNode.firstChild.nodeValue == 'not logged on' )
{
window.location.reload(true);
return this.xmlRpc.responseXML;
}
}
}
return this.xmlRpc.responseXML;
}
this.encodeUrlXtra = function (s)
{
return s.replace(/\#/g,"%23");
}
this.getXml = function(url,callback) {
var xmlRpc = JsxwXmlRpc.createXMLHttpRequest();
var retValue = '';
if (xmlRpc == null) {
alert ("XmlHttpRequest object is not available!");
return null;
}
try
{
url=this.encodeUrlXtra(url);
xmlRpc.open ("GET", url, true);
xmlRpc.send (null);
xmlRpc.onreadystatechange = function() {
if(xmlRpc.readyState  == 4) {
if ((xmlRpc.responseXML != null) &&
(xmlRpc.responseXML.childNodes.length > 0))
{
var node = xmlRpc.responseXML.childNodes[0];
if (node.nodeName == 'aruba') {
var statusNode=xmlRpc.responseXML.getElementsByTagName ("status")[0];
var reasonNode=xmlRpc.responseXML.getElementsByTagName ("reason")[0];
if (statusNode && reasonNode && reasonNode.firstChild.nodeValue == 'not logged on' ) {
retValue =  xmlRpc.responseXML;
}
}
}
callback(xmlRpc.responseXML);
}
}
}
catch (e)
{
var errMsg = e.message ? e.message : e;
if(!errMsg.match("The download of the specified resource has failed"))
alert ("Can't query: \nReason: " + errMsg);
retValue = null;
}
}
this.getCookie = function(cname)
{
var name = cname + "=";
var ca = document.cookie.split(';');
for(var i=0; i<ca.length; i++)
{
var c = ca[i].trim();
if (c.indexOf(name)==0) return c.substring(name.length,c.length);
}
return "";
}
this.checkCmd = function(url){
var cmdList = this.cmdList;
var cmdListLen = cmdList.length;
for(var i=0;i<cmdListLen;i++){
if(url.indexOf(cmdList[i]) > -1)return true;
}
return false;
}
this.appendSessionId = function(url,format){
var sid = this.getCookie("SESSION");
if(format == 'data' || (this.checkCmd(url) && url.indexOf(sid) == -1)){
if(url.indexOf('?')> -1 || format == 'data')
url = url+'&UIDARUBA='+sid;
else
url = url+'?UIDARUBA='+sid;
}
return url;
}
this.checkUID = function() {
var q = new JsxwQuery();
var UIDARUBA=q.getValue("UIDARUBA") || "";
return UIDARUBA == WebUtil.getCookie("SESSION")
}
this.loadLandingPage = function() {
window.location = "/";
}
this.execXmlAsync = function(url) {
return new Promise(function(resolve, reject) {
var xmlRpc = JsxwXmlRpc.createXMLHttpRequest(),
node, statusNode, reasonNode, errMsg;
if (url.indexOf(WebUtil.execCommandContextXml) !== -1) {
url += "@@" + new Date().getTime();
}
url = url.replace(/\#/g, "%23");
xmlRpc.open("GET", url, true);
xmlRpc.onload = function() {
if (this.status >= 200 && this.status < 300) {
if ((xmlRpc.responseXML != null) &&
(xmlRpc.responseXML.childNodes.length > 0)) {
node = xmlRpc.responseXML.childNodes[0];
if (node.nodeName == 'aruba') {
statusNode = xmlRpc.responseXML.getElementsByTagName("status")[0];
reasonNode = xmlRpc.responseXML.getElementsByTagName("reason")[0];
if (statusNode && reasonNode &&
reasonNode.firstChild.nodeValue == 'not logged on') {
window.location.reload(true);
reject('not logged on');
}
}
}
resolve(xmlRpc.responseXML);
} else {
reject({
status: this.status,
statusText: xmlRpc.statusText
});
}
};
xmlRpc.onerror = function() {
reject({
status: this.status,
statusText: xmlRpc.statusText
});
};
xmlRpc.send();
});
};
this.execXml = function (url)
{
if (this.xmlRpc == null)
{
alert ("XmlHttpRequest object is not available!");
return null;
}
if(url.indexOf(WebUtil.execCommandContextXml)!=-1)
url+="@@"+new Date().getTime();
try
{
url=this.encodeUrlXtra(url);
this.xmlRpc.open ("GET", url, false);
this.xmlRpc.send (null);
}
catch (e)
{
var errMsg = e.message ? e.message : e;
if(!errMsg.match("The download of the specified resource has failed"))
alert ("Can't query: \nReason: " + errMsg);
return null;
}
if ((this.xmlRpc.responseXML != null) &&
(this.xmlRpc.responseXML.childNodes.length > 0))
{
var node = this.xmlRpc.responseXML.childNodes[0];
if (node.nodeName == 'aruba')
{
var statusNode=this.xmlRpc.responseXML.getElementsByTagName ("status")[0];
var reasonNode=this.xmlRpc.responseXML.getElementsByTagName ("reason")[0];
if (statusNode && reasonNode && reasonNode.firstChild.nodeValue == 'not logged on' )
{
window.location.reload(true);
return this.xmlRpc.responseXML;
}
}
}
return this.xmlRpc.responseXML;
}
function createFunc (operator, operand, operand2)
{
if (operand == undefined)
return operator;
if (operand2 == undefined)
return operator   (operand);
return operator   (operand, operand2);
}
this.loadXmlDocument = function (xmlFile)
{
if (document.implementation
&& document.implementation.createDocument)
{
var xmldoc =
document.implementation.createDocument ("", "", null);
xmldoc.onload = function ()
{
createFunc (functionName, xmldoc, auxData);
}
xmldoc.load (xmlFile);
}
else if (window.ActiveXObject)
{
var xmlDoc = new ActiveXObject ("Microsoft.XMLDOM");
xmldoc.onreadystatechange = function ()
{
if (xmldoc.readyState == 4)
this.createFunc (functionName, xmlFile, auxData);
}
xmldoc.load (xmlFile);
}
}
this.nonConfigShow = function (id, bShow)
{
var x = document.getElementById (id);
if (x) {
x.style.display = bShow ? "" : "none";
}
return x;
}
this.show = function (id, bShow)
{
var x = document.getElementById (id);
if (x) {
x.style.display = bShow ? "" : "none";
}
return x;
}
this.trimString = function (s)
{
var t=null;
if ((t=JsspCore.trim(s))==null) {
t="";
}
return t;
}
this.getResult = function (xDoc)
{
var resultNode = xDoc.getElementsByTagName ("re")[0];
if (resultNode != null)
return resultNode;
if(xDoc.childNodes.length!=0) {
var node = xDoc.childNodes[0];
if (node.nodeName == 'aruba')
{
var statusNode=xDoc.getElementsByTagName ("status")[0];
var reasonNode=xDoc.getElementsByTagName ("reason")[0];
if (statusNode && reasonNode )
return xDoc;
}
}
return null;
}
this.getResults = function (xDoc)
{
var resultNode = xDoc.getElementsByTagName ("re");
if (resultNode != null)
return resultNode;
if(xDoc.childNodes.length!=0) {
var node = xDoc.childNodes[0];
if (node.nodeName == 'aruba')
{
var statusNode=xDoc.getElementsByTagName ("status")[0];
var reasonNode=xDoc.getElementsByTagName ("reason")[0];
if (statusNode && reasonNode )
return xDoc;
}
}
return null;
}
this.anyError = function (xDoc)
{
if (xDoc == null) return null;
for (var i=0; i<xDoc.length; i++) {
var err = this.isError(xDoc[i]);
if (err != null) {
return err;
}
}
}
this.isError = function (xDoc)
{
if (xDoc == null)
{
return null;
}
if(xDoc.childNodes.length!=0) {
var node = xDoc.childNodes[0];
if (node.nodeName == 'aruba')
{
var statusNode=xDoc.getElementsByTagName ("status")[0];
var reasonNode=xDoc.getElementsByTagName ("reason")[0];
if (statusNode && reasonNode )
return reasonNode.firstChild.nodeValue;
}
}
var resultNodes = xDoc.getElementsByTagName ("ERROR");
if ((resultNodes == null) || (resultNodes.length == 0))
resultNodes = xDoc.getElementsByTagName ("error");
if ((resultNodes == null) || (resultNodes.length == 0))
return null;
else
{
if (resultNodes[0].firstChild == null)
return "Syntax Error";
else
return resultNodes[0].firstChild.nodeValue;
}
return null;
}
this.getCDataHTML = function (rNode, delimiter)
{
if (null == rNode || null == rNode.childNodes[0])
{
alert ("Error getting arp entries");
return null;
}
var i = rNode.childNodes[0].nodeValue;
var lines = i.split ('\n');
var tableHTML = "<table class=\"gold-grid\" CELLSPACING=0>";
tableHTML += "<tbody>";
rowOdd = false;
for (i = 0; i < lines.length; i++)
{
var prefix = "";
var rowClass = "";
var isTab = false;
if (!rowOdd)
rowClass = "row-even";
else
rowClass = "row-odd";
rowOdd = !rowOdd;
tableHTML += "<tr>";
if (delimiter.length == 0)
{
tableHTML += "<td>" + lines[i] + "</td></tr>";
}
else
{
var cols = lines[i].split (delimiter);
for (n = 0; n < cols.length; n++)
{
if (cols[n].length > 0)
{
if (i == 0)
tableHTML += "<td class=\"gold-box\"><b>";
else
tableHTML += "<td>";
tableHTML += cols[n];
if (i == 0)
tableHTML += "</b>";
tableHTML += "</td>";
}
}
}
tableHTML += "</tr>";
}
tableHTML += "</tbody></table>";
return tableHTML;
}
this.getInternalDataHTML =
function (rNode, breakup, spacing, bDisplayName)
{
if (null == rNode || null == rNode.childNodes)
{
alert ("Error getting arp entries");
return null;
}
var tableHTML = "<table class=\"gold-grid\" CELLSPACING=0>";
tableHTML += "<tbody>";
rowOdd = false;
for (i = 0; i < rNode.childNodes.length; i++)
{
var prefix = "";
var rowClass = "";
var isTab = false;
if (!rowOdd)
rowClass = "row-even";
else
rowClass = "row-odd";
rowOdd = !rowOdd;
tableHTML += "<tr class=\"" + rowClass + "\">";
var nameNode =
rNode.childNodes[i].attributes.getNamedItem ("name");
var name = "";
if (nameNode != null)
name = nameNode.nodeValue;
var valNode = rNode.childNodes[i].firstChild;
if ((valNode != null) && (valNode.nodeValue.charCodeAt (0) == 9))
isTab = true;
var value = "NOT SET";
var valNode = rNode.childNodes[i].firstChild;
if (valNode != null)
value = valNode.nodeValue;
if (breakup)
{
if (valNode != null)
{
var ind = valNode.nodeValue.indexOf (':');
if (ind != -1)
{
name = valNode.nodeValue.substring (0, ind);
value = valNode.nodeValue.substring (ind + 1);
}
else
value = valNode.nodeValue;
}
}
if (bDisplayName)
{
if (spacing && isTab)
tableHTML +=
"<td colspan=\"2\" style='text-align: right;'>";
else if (spacing && !isTab)
tableHTML += "<td colspan=\"2\">";
else
{
tableHTML += "<td>";
}
tableHTML += name + "</td><td>" + value + "</td></tr>";
}
else
{
if (valNode != null)
tableHTML += "<td>" + valNode.nodeValue + "</td></tr>";
else
tableHTML += "<td>NOT SET</td></tr>";
}
}
tableHTML += "</tbody></table>";
return tableHTML;
}
this.displayTable =
function (tableName, resultNode, detailFunc, deleteFunc, addFunc,
selectFunc, index)
{
var tableHTML =
"<div id=\"" + tableName + "\"><table name=\"" + tableName +
"\" class=\"gold-grid\" CELLSPACING=0 onClick=\"sortColumn(event)\"><thead><tr>";
var tableNode = resultNode;
if (resultNode.nodeName != 't')
tableNode = resultNode.childNodes[0];
var tableHeaderNode = tableNode.childNodes[0];
for (i = 0; i < tableHeaderNode.childNodes.length; i++)
{
tableHTML +=
"<td class=\"gold-box\">" +
tableHeaderNode.childNodes[i].firstChild.nodeValue + "</td>";
}
if (selectFunc != null)
tableHTML += "<td class=\"gold-box\">Action</td>";
if (deleteFunc != null)
tableHTML += "<td class=\"gold-box\">Action</td>";
tableHTML += "</tr></thead><tbody>";
rowOdd = false;
for (i = 1; i < tableNode.childNodes.length; i++)
{
var tableRow = tableNode.childNodes[i];
var prefix = "";
var rowClass = "";
if (!rowOdd)
rowClass = "row-even";
else
rowClass = "row-odd";
rowOdd = !rowOdd;
if (i > this.pageSize)
prefix =
"<tr class=\"" + rowClass + "\" style=\"display:none\">";
else
prefix = "<tr class=\"" + rowClass + "\">";
tableHTML += prefix;
for (n = 0; n < tableRow.childNodes.length; n++)
{
var valNode = tableRow.childNodes[n].firstChild;
var detailValueNode = tableRow.childNodes[index].firstChild;
var detailValue = "N/A";
if (detailValueNode != undefined)
detailValue = detailValueNode.nodeValue;
var val = "N/A";
if (valNode != undefined)
val = valNode.nodeValue;
if (val.charAt (0) == ' ')
val = "N/A";
if ((n != 0) || (detailFunc == undefined))
{
tableHTML += "<td>" + val + "</td>";
}
else
{
tableHTML +=
"<td nowrap>" + "<a href=\"javascript:void(" +
detailFunc + "(" + i + ",'" + detailValue + "','" +
detailFunc + "'))\" class=\'jumpLink\'>" + val +
genDownArrow (false) + "</a></td>";
}
}
if (deleteFunc != null)
{
valNode = tableRow.childNodes[0].firstChild;
if (valNode != null)
{
val = valNode.nodeValue;
tableHTML +=
"<td>" + "<a href=\"javascript:void(" + deleteFunc +
"(" + i + ",'" + val + "'))\" class=\'jumpLink\'>" +
"<img src=\"../../images/minus.gif\" alt=\"Click to delete\" border=0>Delete</a></td>";
}
}
if (selectFunc != null)
{
valNode = tableRow.childNodes[index].firstChild;
if (valNode != null)
{
val = valNode.nodeValue;
tableHTML +=
"<td>" + "<a href=\"javascript:void(" + selectFunc +
"(" + i + ",'" + val + "'))\" class=\'jumpLink\'>" +
"<img src=\"../../images/edit.gif\" alt=\"Click to show association\" border=0>Map</a></td>";
}
}
tableHTML += "</tr>";
}
tableHTML += "</tbody></table></div>";
if (addFunc != null)
{
tableHTML +=
"<a href=\"javascript:void(" + addFunc +
"())\" class=\'jumpLink\'>" +
"<img src=\"../../images/plus.gif\" alt=\"Click to Add\" border=0>Add New</a><div id=\"addarea\"> </div>";
}
return tableHTML;
}
this.nodeToString = function (x)
{
return WmsHelper.nodeToString(x);
}
this.getChildNodes = function (x)
{
var childNodes=new Array();
for (var i=0; i<x.childNodes.length; i++) {
if (x.childNodes[i].nodeType==1) {
childNodes.push(x.childNodes[i]);
}
}
return childNodes;
}
this.doChildNodes = function (x, fptr)
{
for (var i=0; i<x.childNodes.length; i++) {
if (x.childNodes[i].nodeType==1) {
if (!fptr(x.childNodes[i])) return x.childNodes[i];
}
}
return null;
}
this.genPageLinks = function (tableName, x)
{
var nNumPages = Math.ceil (totalNumRows / WebUtil.pageSize);
var pageLinkHtml = "";
for (n = 1; n <= nNumPages; n++)
{
if (x == n)
pageLinkHtml += n + "&nbsp&nbsp";
else
pageLinkHtml +=
"<a href=\"javascript:void(WebUtil.gotoPage('" + tableName +
"'," + n + "))\" class=\'jumpLink\'>" + n + "</a>&nbsp&nbsp";
}
return pageLinkHtml;
}
this.generateOpenDetails =
function (row, tableName, text, detailFunc)
{
var newHTML =
"<a href=\"javascript:void(" + detailFunc + "(" + row + ",'" +
text + "','" + detailFunc + "'))\" class=\'jumpLink\'>" + text +
genDownArrow (false) + "</a>";
var tablediv = document.getElementById (tableName);
var table = tablediv.childNodes[0];
var tableRow = table.rows[row];
var firstCell = tableRow.cells[0];
firstCell.innerHTML = newHTML;
}
this.generateCloseDetails =
function (row, tableName, text, detailFunc, auxText)
{
var newHTML =
"<a href=\"javascript:void(" + "WebUtil.closeDetail(" + row +
",'" + tableName + "','" + text + "','" + detailFunc +
"'))\" class=\'jumpLink\'>";
newHTML += text;
newHTML += genUpArrow (false) + "</a>";
var tablediv = document.getElementById (tableName);
var table = tablediv.childNodes[0];
var tableRow = table.rows[row];
var firstCell = tableRow.cells[0];
firstCell.innerHTML = newHTML;
}
this.gotoPage = function (tableName, n)
{
var startRow = (n - 1) * this.pageSize + 1;
var endRow = startRow;
endRow += 1 * this.pageSize;
var tableDiv = document.getElementById (tableName);
var tableBody = tableDiv.getElementsByTagName ("tbody")[0];
for (n = 0; n < tableBody.childNodes.length; n++)
{
var tableRow = tableBody.childNodes[n];
if ((n < startRow - 1) || (n >= endRow - 1))
{
tableRow.style.display = "none";
}
else
{
tableRow.style.display = '';
}
}
var pageLinks = "";
pageLinks = document.getElementById (tableName + "_pagelinks");
pageLinks.innerHTML =
this.genPageLinks (tableName, n) + this.genPageSize (tableName,
this.
pageSize);
}
this.insertDetailRow = function (row, tableName, rowData)
{
var tablediv = document.getElementById (tableName);
var table = tablediv.childNodes[0];
var tableRow = table.rows[0];
var numCols = tableRow.cells.length;
tableRow = table.insertRow (++row);
var tableCell = tableRow.insertCell (0);
tableCell.colSpan = numCols;
tableCell.innerHTML = rowData;
tableCell = tableRow.insertCell (1);
tableCell.colSpan = numCols - 1;
}
this.closeDetail = function (row, tableName, text, detailFunc)
{
var tablediv = document.getElementById (tableName);
var table = tablediv.childNodes[0];
var tableRow = table.rows[row + 1];
table.deleteRow (row + 1);
WebUtil.generateOpenDetails (row, tableName, text, detailFunc);
}
this.isOdd = function (num)
{
var dnum = ((eval (num)) / 2);
var inum = (Math.round (dnum));
if (inum != dnum)
return true;
return false;
}
this.sleep = function (duration) {
var time = new Date();
var curTime = null;
do {
curTime = new Date();
} while (curTime - time < duration);
}
this.stopWait = function ()
{
document.body.style.cursor = "default";
var vm = WebUtil.show("result", true );
if(vm) {
var area=vm.getElementsByTagName("img")[0];
if (area && area.src.match("busy.gif")) {
vm.innerHTML = "<font color='red'>&nbsp;</font>";
}
}
}
this.startWait = function(exStr, async)
{
if (exStr) {
document.body.style.cursor = "wait";
var vm = WebUtil.show("result", true );
var str = "";
str = "<table class='datatable' class='busycontainer'><tbody>";
str += "<tr><td><img src='/images/busy.gif' border='0'></td>";
str += "<td>Please Wait...</td></tr>";
str += "</tbody></table>";
if(vm) vm.innerHTML = str;
if (!async)
setTimeout(exStr+";WebUtil.stopWait()", 500 );
else
setTimeout(exStr, 500 );
} else {
}
}
this.getKeyValue = function (tableNode, keyInput)
{
var keyPair = "";
var valuePair = "";
var myTemp = 0;
for (myTemp = 1; myTemp < tableNode.childNodes.length; myTemp++)
{
keyPair =
tableNode.childNodes[myTemp].firstChild.firstChild.nodeValue;
if (keyPair == keyInput)
{
valuePair =
tableNode.childNodes[myTemp].childNodes[1].firstChild.
nodeValue;
return valuePair;
}
}
return valuePair;
}
this.getSpaceChar = function()
{
return "&nbsp;";
}
this.getDataElementIndex = function(xDoc,name)
{
for(n=0;n<xDoc.childNodes.length;n++) {
var val=JsspCore.trim(xDoc.childNodes[n].firstChild.nodeValue);
var index=val.indexOf(name);
if(index==0)
return n;
}
return -1;
}
this.isMaster = function( retType ) {
if(this.switchRole == null) {
this.switchRole = ArciHelper.isMaster() == "" ? 2 : 1;
this.mip = ArciHelper.mstip;
}
if( retType == null ) {
if(this.switchRole==1)
return ' disabled style.color=\'#666666\' ';
return ' ';
} else if( retType.toLowerCase() == 'boolean' ) {
if( this.switchRole == 1 )
return false;
return true;
} else if( retType.toLowerCase() == 'string' ) {
if( this.switchRole == 1 )
return 'Local';
return 'Master';
} else if( retType.toLowerCase() == 'struct' ) {
var roleinfo = new Array();
roleinfo["switchrole"]=this.switchRole == 2 ? "master" : "local";
roleinfo["masterip"]=this.mip;
return roleinfo;
}
}
this.emsip="0.0.0.0";
this.isEMSEnabled = function(isMore) {
if (!isMore) return ArciHelper.isEms;
if (!this.isLicenseKeyInstalled(this.WLAN_SW)) {
return false;
}
if (this.mmsObj==null) {
var v = WmsHelper.doCliII("show mobility-managers");
var dataNode = this.getResult(JsxwXmlRpc.parseXML(v.result));
if (WebUtil.isError (dataNode))
{
alert ("Error getting EMS information:" +
WebUtil.isError (dataNode));
return '';
}
var row = dataNode.getElementsByTagName("data");
var data = new Object();
data.cfgUpdate = "disabled";
data.syncTimestamp = "";
data.flag = true;
for(var i=0; i<row.length; i++) {
var nodeStr = (row[i].hasChildNodes())? row[i].firstChild.nodeValue : "";
if(nodeStr.match("No MMS Servers are configured") != null)
data.flag = false;
var lines = nodeStr.split("\n");
var dsyncFlag = false;
if(lines.length > 1) {
for(var j=0; j<lines.length; j++) {
var lineStr = lines[j];
if(lineStr.match(new RegExp(/MMS config sync state:[\ \t]+(.*)/))) {
data.cfgSyncState = RegExp.$1;
} else if(lineStr.match(new RegExp(/Last Cfg sync result:[\ \t]+(.*)/))) {
data.lastSyncResult = RegExp.$1;
dsyncFlag = true;
} else if(dsyncFlag) {
data.syncTimestamp = JsspCore.trim(lineStr);
dsyncFlag = false;
}
}
} else {
if(nodeStr.match(new RegExp(/Automatic config update:[\ \t]+(.*)/))) {
data.cfgUpdate = RegExp.$1;
} else if(nodeStr.match(new RegExp(/MMS config ID:[\ \t]+(.*)/))) {
data.cfgId = RegExp.$1;
} else if(nodeStr.match(new RegExp(/Controller config ID:[\ \t]+(.*)/))) {
data.controllerCfgId = RegExp.$1;
} else if(nodeStr.match(new RegExp(/Config update success:[\ \t]+(.*)/))) {
data.successCfgUpdate = RegExp.$1;
} else if(nodeStr.match(new RegExp(/Config update failures:[\ \t]+(.*)/))) {
data.failedCfgUpdate = RegExp.$1;
}
}
}
this.mmsObj=data;
}
if(isMore) return new Array(this.mmsObj.flag, this.mmsObj);
else  return this.mmsObj.flag;
}
this.isNonEMSMaster= function()
{
if (!this.isEMSEnabled())
return this.isMaster();
return ' disabled style.color=\'#666666\' ';
}
this.deprecatedLicKeys = [
'WLAN_REMOTE_AP',
'WLAN_MESH_AP'
]
this.WLAN_SW="WLAN_SWITCH";
this.WLAN_IDS="WLAN_IDS";
this.WLAN_RFD="WLAN_RFDIRECTOR";
this.WLAN_SGW="WLAN_SECURITY_GW";
this.WLAN_REMOTE_AP="WLAN_REMOTE_AP";
this.ESI="WLAN_ESI";
this.REMEDIATION="WLAN_REMEDIATION";
this.ADV_AAA="WLAN_ADV_AAA";
this.AUTO_RRA="WLAN_AUTO_RRA";
this.ARM="WLAN_ARM";
this.VPN="WLAN_VPN";
this.WIRED_1X="WLAN_WIRED_1X";
this.SEC_JACK="WLAN_SEC_JACK";
this.E_SERIES="WLAN_E_SERIES";
this.WLAN_XSEC="WLAN_XSEC";
this.WLAN_MMC_AP="WLAN_MMC_AP";
this.WLAN_NETGEAR_AP="WLAN_NETGEAR_AP";
this.WLAN_ORTRONICS_AP="WLAN_ORTRONICS_AP";
this.WLAN_VOICE="WLAN_VOICE";
this.RUK_VPN="RUK_VPN";
this.WLAN_MESH_AP="WLAN_MESH_AP";
this.WLAN_APDEV="WLAN_APDEV";
this.WLAN_POE="WLAN_POE";
this.WLAN_INTERNAL="WLAN_INTERNAL";
this.WLAN_PWA="WLAN_PWA";
this.WLAN_SECURITY_VPN="WLAN_SECURITY_VPN";
this.WLAN_CEN="WLAN_CEN";
this.WLAN_CSEC="WLAN_CSEC";
this.WLAN_BSEC = "WLAN_BSEC";
this.SERVICE_PROVIDER_ACCESS_POINT = "SERVICE_PROVIDER_ACCESS_POINT";
this.L2_L3_SWITCHING = "L2_L3_SWITCHING";
this.WLAN_MARITIME_REGULATORY = 'WLAN_MARITIME_REGULATORY';
this.WLAN_CC = 'WLAN_CC';
this.isLicenseKeyInstalled = function(key, isStrict)
{
if(this.licenseKeys==null)
{
var dataNode = this.getResult(JsxwXmlRpc.parseXML(ArciHelper.sks));
if (WebUtil.isError (dataNode))
{
alert ("Error getting license key information:" +
WebUtil.isError (dataNode));
return '';
}
var mr = WebUtil.parseCliTable(dataNode);
this.licenseKeys=new Array();
for(var n=0;n<mr[0].rows.length; n++)
{
var val=mr[0].rows[n][1];
if (!val.match("ENABLED")) {
continue;
}
var oval=mr[0].rows[n][0];
if(oval.match("WLAN Switch")) val=this.WLAN_SW;
else if(oval.match("RF Protect")) val=this.WLAN_IDS;
else if(oval.match("RF Director")) val=this.WLAN_RFD;
else if(oval.match("Policy Enforcement Firewall for VPN users")) val=this.WLAN_SECURITY_VPN;
else if(oval.match("Enforcement Firewall")) val=this.WLAN_SGW;
else if(oval.match("Internal Test")) val=this.WLAN_INTERNAL;
else if(oval.match("Public Access")) val=this.WLAN_PWA;
else if(oval.match("Centralized Encryption")) val=this.WLAN_CEN;
else if(oval.match("Content Security")) val=this.WLAN_CSEC;
else if(oval.match("Remote APs")) val=this.WLAN_REMOTE_AP;
else if (oval.match("Advanced AAA")
|| oval.match("External Services Interface")) {
val = this.ADV_AAA;
this.licenseKeys[this.licenseKeys.length] = val;
val = this.ESI;
}
else if(oval.match("Client Integrity")) val=this.REMEDIATION;
else if(oval.match("Auto Radio")) val=this.AUTO_RRA;
else if(oval.match("Adaptive Radio")) val=this.ARM;
else if(oval.match("VPN Server")) val=this.VPN;
else if(oval.match("Wired 802.1X")) val=this.WIRED_1X;
else if(oval.match("Secure Access")) val=this.SEC_JACK;
else if(oval.match("Wired Grid")) val=this.E_SERIES;
else if(oval.match("xSec Module")) val=this.WLAN_XSEC;
else if(oval.match("MMC AP")) val=this.WLAN_MMC_AP;
else if(oval.match("Netgear AP")) val=this.WLAN_NETGEAR_AP;
else if(oval.match("Ortronics AP")) val=this.WLAN_ORTRONICS_AP;
else if(oval.match("Voice Services Module")) val=this.WLAN_VOICE;
else if(oval.match("Remote AP VPN Termination")) val=this.RUK_VPN;
else if(oval.match("Mesh Point APs")) val=this.WLAN_MESH_AP;
else if(oval.match("AP Developers Module")) val=this.WLAN_APDEV;
else if(oval.match("Power Over Ethernet")) val=this.WLAN_POE;
else if(oval.match("Advanced Cryptography")) val=this.WLAN_BSEC;
else if(oval.match("Service Provider Access Point")) val=this.SERVICE_PROVIDER_ACCESS_POINT;
else if(oval.match("L2/L3 Switching")) val=this.L2_L3_SWITCHING;
else if(oval.match("Maritime Regulatory Domain")) val = this.WLAN_MARITIME_REGULATORY;
else if(oval.match("WebCC")) val=this.WLAN_CC;
this.licenseKeys[this.licenseKeys.length]=val;
}
}
for(var n=0;n<this.licenseKeys.length;n++) {
if (this.deprecatedLicKeys.indexOf(key) != -1) {
return true;
} else if(this.licenseKeys[n]==key) {
return true;
} else if (key ==this.WLAN_SGW && !isStrict && this.licenseKeys[n]==this.WLAN_SECURITY_VPN) {
return true;
}
}
return false;
}
this.isLicenseKeysInstalled = function (keys) {
var keylist = keys.split(",");
for (var i=0; i<keylist.length; i++) {
if (this.isLicenseKeyInstalled(JsspCore.trim(keylist[i])))
return true;
}
return false;
}
this.isFeatureEnabled = function(featureList) {
var checkFeatures;
if(featureList != null)
checkFeatures = featureList.split(',');
for(var i=0;i<checkFeatures.length;i++) {
var currFeature = checkFeatures[i];
var hasNotOperator = false;
if (currFeature.substr(0,1) == "!") {
hasNotOperator = true;
currFeature = currFeature.substr(1);
}
if(currFeature == 'pef' && WebUtil.getSwitchModel() != "Aruba650"){
var retDoc = WebUtil.execXml(WebUtil.execCommandContextXml+"?show firewall-visibility status");
var currState = "disabled";
var dataNode = (retDoc) ? WebUtil.getResult(retDoc) : null;
if (dataNode === null) {
return false;
}
var nodes = dataNode.getElementsByTagName("data");
if(nodes[0].hasChildNodes)
currState = nodes[0].firstChild.nodeValue;
if(hasNotOperator && currState != "disabled") {
return false;
}
if(!hasNotOperator && currState != "enabled") {
return false;
}
}
var switchModel = WebUtil.getSwitchModel();
if (currFeature == 'dpi' && !(/^Aruba(?:62|65|32|34|36|60)/.test(switchModel))) {
var retDoc = WebUtil.execXml(WebUtil.execCommandContextXml + "?show firewall");
var currState = "disabled";
var dataNode = (retDoc) ? WebUtil.getResult(retDoc) : null;
if (dataNode === null) {
return false;
}
var firewall_policy_nodes = dataNode.getElementsByTagName("r");
for (r=0; r < firewall_policy_nodes.length; r++) {
var policy = firewall_policy_nodes[r].childNodes[0].firstChild.nodeValue;
var status = firewall_policy_nodes[r].childNodes[1].firstChild.nodeValue;
if (policy==="DPI Classification") {
var position = status.search(/disabled/i);
currState = (position===0)?"disabled":"enabled";
break;
}
}
if(hasNotOperator && currState != "disabled") {
return false;
}
if(!hasNotOperator && currState != "enabled") {
return false;
}
}
if (currFeature == 'webcc' && !(/^Aruba(?:62|65|32|34|36|60)/.test(switchModel))) {
var retDoc = WebUtil.execXml(WebUtil.execCommandContextXml + "?show firewall");
var currState = "disabled";
var dataNode = (retDoc) ? WebUtil.getResult(retDoc) : null;
if (dataNode === null) {
return false;
}
var firewall_policy_nodes = dataNode.getElementsByTagName("r");
for (r=0; r < firewall_policy_nodes.length; r++) {
var policy = firewall_policy_nodes[r].childNodes[0].firstChild.nodeValue;
var status = firewall_policy_nodes[r].childNodes[1].firstChild.nodeValue;
if (policy==="Web Content Classification") {
var position = status.search(/disabled/i);
currState = (position===0)?"disabled":"enabled";
break;
}
}
if(hasNotOperator && currState != "disabled") {
return false;
}
if(!hasNotOperator && currState != "enabled") {
return false;
}
}
if (currFeature == 'ipclass' && !(/^Aruba(?:62|65|32|34|36|60)/.test(switchModel))) {
var retDoc = WebUtil.execXml(WebUtil.execCommandContextXml + "?show firewall");
var currState = "disabled";
var dataNode = (retDoc) ? WebUtil.getResult(retDoc) : null;
if (dataNode === null) {
return false;
}
var firewall_policy_nodes = dataNode.getElementsByTagName("r");
for (r=0; r < firewall_policy_nodes.length; r++) {
var policy = firewall_policy_nodes[r].childNodes[0].firstChild.nodeValue;
var status = firewall_policy_nodes[r].childNodes[1].firstChild.nodeValue;
if (policy==="IP classification") {
var position = status.search(/disabled/i);
currState = (position===0)?"disabled":"enabled";
break;
}
}
if(hasNotOperator && currState != "disabled") {
return false;
}
if(!hasNotOperator && currState != "enabled") {
return false;
}
}
if(currFeature == 'airgroup' &&  switchModel != "Aruba650" &&  switchModel != "Aruba651" &&  switchModel != "Aruba652"&&  switchModel != "Aruba653"&&  switchModel != "Aruba620") {
var retDoc = WebUtil.execXml(WebUtil.execCommandContextXml+"?show airgroup status");
var currState = "disabled";
var dataNode = (retDoc) ? WebUtil.getResult(retDoc) : null;
if (dataNode === null)
return false;
for (var count =0 ; count < dataNode.childNodes.length ; count++ ){
var nodes = dataNode.childNodes[count];
if (nodes.getAttribute("tn") == "AirGroup Feature" && nodes.childNodes[1].textContent == "Disabled"){
return false;
}
}
}
}
return true;
}
this.controllerType = function () {
var retDoc      = WebUtil.execXml(WebUtil.execCommandContextXml + "?show switches");
var dataNode    = (retDoc) ? WebUtil.getResult(retDoc) : null;
if (dataNode === null) {
return false;
}
var nodes   = dataNode.getElementsByTagName("r");
var type    = nodes[0].childNodes[3].firstChild.nodeValue;
return type;
}
this.uplinkStatus = function () {
var retDoc      = WebUtil.execXml(WebUtil.execCommandContextXml + "?show uplink");
var dataNode    = (retDoc) ? WebUtil.getResult(retDoc) : null;
if (dataNode === null) {
return false;
}
var nodes   = dataNode.getElementsByTagName("data");
if (nodes.length==0) return false;
var status  = nodes[0].childNodes[0].nodeValue.search(/enabled/i);
if (status===-1)
return false;
else
return true;
}
this.sgmlEntityEncode = function(s, bNewLine) {
return JsspCore.sgmlEsc(s);
}
this.sgmlEntityEncodeII = function(s, bNewLine) {
if (s == null || s.length <= 0) return "";
var l = s.length, out = "";
for (var i = 0; i < l; i++) {
var c = s.charAt(i);
switch (c) {
case '+': out += "&plus;"; break;
case '%': out += "&pct;"; break;
case '#': out += "&pound;"; break;
case '\'': out += "&#39;"; break;
case '\"': out += "&quot;"; break;
default:
out += c; break;
}
}
return out;
}
this.isInvalidStr = function (s)  {
for (var i=0; i<s.length; i++) {
if (s.charCodeAt(i) > 255)
return true;
}
return false;
}
this.htmlText = function (s) {
return s.replace(/\"/g,"&quot;").replace(/\</g,"&lt;").replace(/\>/g,"&gt;").replace(/\'/g,"&apos;");
}
this.genResultTable = function(srt, os, title, id, listener, start, pageSizes, pageSize, length, total) {
var out;
with (srt) {
clear();
out = "" +
titleRow(title)+
header(id) +
headerRow();
if (os == null || os.length <= 0) {
out += emptyRow();
}
else {
out += dataRows(os) +
pageLinksRow(start, pageSizes, pageSize,
length, total, 4);
}
out += footer();
}
return out;
}
this.checkForDataElement = function(xDoc,name,startindex)
{
if(startindex==null) startindex=0;
for(n=startindex;n<xDoc.childNodes.length;n++) {
var val=JsspCore.trim(xDoc.childNodes[n].firstChild.nodeValue);
var index=val.indexOf(name);
if(index==0) {
var val=val.substring(name.length+1);
if((val==null)||(val.length==0)) val='  ';
return val;
}
}
return null;
}
this.getFipsMode = function() {
this.fipsBuild = false;
this.fips_mode = "disabled";
this.softwareVersion = null;
if(this.softwareVersion == null) {
this.softwareVersion = this.getShowVersion();
}
if(this.softwareVersion.version && this.softwareVersion.version.match("FIPS")) {
this.fipsBuild = true;
}
if(!this.fipsBuild) {
return this.fips_mode;
}
var cmd  = "show fips", flag = false;
var xDoc = WebUtil.execXml(WebUtil.execCommandContextXml+"?"+cmd);
var dataNode = (xDoc) ? WebUtil.getResult(xDoc) : null;
if(dataNode != null) {
var node = dataNode.getElementsByTagName("data");
for(var i=0; i<node.length; i++) {
var node_val = node[i].firstChild.nodeValue;
if(node_val.match("FIPS Settings:")) {
flag = true;
} else if(flag == true && node_val.match(new RegExp(/Mode  (.*)/))) {
this.fips_mode = RegExp.$1.toLowerCase();
}
}
}
return this.fips_mode;
}
this.getSwitchModel = function()
{
var model = ArciHelper.model;
if(model == null) {
model='Aruba800';
var xDocss = WebUtil.execXml ("/screens/cmnutil/execFPCliCommand.xml?show model-switch-internal");
var dataNodeSs = null;
if (xDocss != null)
dataNodeSs = WebUtil.getResult (xDocss);
if (WebUtil.isError (dataNodeSs))
{
model = "Aruba800";
return model;
}
if (dataNodeSs.childNodes.length > 1)
{
var tabNodeSs = WebUtil.getResult(dataNodeSs);
model = tabNodeSs.firstChild.nodeValue;
}
}
return model;
}
this.isUSBCapable = function (model)
{
if (model==null) {
model=this.getSwitchModel();
}
switch(model) {
case "Aruba650":
case "Aruba651":
case "Aruba652":
case "Aruba653":
case "Aruba620":
case "Aruba7210":
case "Aruba7220":
case "Aruba7240":
case "Aruba7280":
case "Aruba7240XM":
case "Aruba7010":
case "Aruba7030":
case "Aruba7005":
case "Aruba7008":
case "Aruba7024":
case "Aruba7205":
return true;
default:
return false;
}
}
this.isFlashToUsbCapable=function (model){
if (model==null) {
model=this.getSwitchModel();
}
switch(model) {
case "Aruba7210":
case "Aruba7220":
case "Aruba7240":
case "Aruba7280":
case "Aruba7240XM":
case "Aruba7010":
case "Aruba7030":
case "Aruba7005":
case "Aruba7008":
case "Aruba7024":
case "Aruba7205":
return true;
default:
return false;
}
}
this.isValidFileName=function(pFileName){
var nlen=pFileName.length;
if(nlen==0) return false;
var pattern=new RegExp(/^[a-z0-9]+$/i);
if(!pattern.test(pFileName[0]))return false;
for(var n=0;n<nlen;n++) {
if((!pattern.test(pFileName[n]))&&(pFileName[n]!='_') &&
(pFileName[n]!='-') &&(pFileName[n]!='.')&&
(pFileName[n]!='\n') && (pFileName[n]!='/') &&
(pFileName[n]!=' ') && (pFileName[n]!='~'))
return false;
}
return true;
}
this.isIntegerValue=function(value){
if((parseFloat(value) == parseInt(value)) && !isNaN(value)){
return true;
} else {
return false;
}
}
this.getBuildType = function(model) {
switch(model) {
case "Aruba5000":
return "mswitch"; break;
case "Aruba800":
case "Aruba800-E":
case "Aruba800-4":
return "cabernet"; break;
case "Aruba2400":
case "Aruba2450":
case "Aruba2400-E":
case "Aruba2400-F":
case "Aruba2400-24":
return "syrah"; break;
case "Aruba200":
return "malbec"; break;
case "Aruba6000":
case "Aruba3200":
case "Aruba3200-8":
case "Aruba3400":
case "Aruba3400-32":
case "Aruba3600":
case "Aruba3600-64":
return "nebbiolo"; break;
case "Aruba650":
case "Aruba651":
case "Aruba652":
case "Aruba653":
case "Aruba620":
return "grenache"; break;
case "Aruba7210":
case "Aruba7220":
case "Aruba7240":
case "Aruba7280":
case "Aruba7240XM":
return "porfidio"; break;
case "Aruba7030":
return "grozdova"; break;
case "Aruba7010":
return "grappa"; break;
case "Aruba7005":
case "Aruba7008":
return "ouzo"; break;
case "Aruba7024":
return "palinka"; break;
case "Aruba7205":
return "amarula"; break;
default:
return null; break;
}
}
this.getApInternal = function(a)
{
var model='AP-70';
var xDocss = WebUtil.execXml ("/screens/cmnutil/execFPCliCommand.xml?show model-ap-internal " + a);
var dataNodeSs = null;
if (xDocss != null)
dataNodeSs = WebUtil.getResult (xDocss);
if (WebUtil.isError (dataNodeSs))
{
model = 'AP-70';
return model;
}
if (dataNodeSs.childNodes.length > 1)
{
var tabNodeSs = dataNodeSs.childNodes[1];
model = JsspCore.trim(tabNodeSs.nodeValue);
}
return model;
}
this.checkRange = function(val,low,high)
{
if(isNaN(parseInt(val)))
return false;
if(val<low) return false;
if(val>high) return false;
return true;
}
this.fixpasswdCMD = function(s)
{
s=s.replace(/^[^\\]*\"/g,"\\\"");
s=escape(s);
s=s.replace(/\+/g,"%2B");
return s;
}
this.checkInvalidPasswd = function (vm, isWz) {
if (vm.value.match(new RegExp(/[^\\]+\"/)) ) {
if(isWz) {
SetupWizard.errmsg("Please prefix double quote with backslash.", vm);
} else {
alert("Please prefix double quote with backslash.");
vm.select();
}
return true;
}
if (vm.value.match(new RegExp(/\\$/))) {
if(isWz) {
SetupWizard.errmsg("Trailing backslash is not allowed", vm);
} else {
alert("Trailing backslash is not allowed");
vm.select();
}
return true;
}
return false;
}
this.checkInvalidPasswd_escquote = function (vm, isWz) {
if (vm.value.match(new RegExp(/\"/))
&& vm.value.match(new RegExp(/\'/))) {
if(isWz) {
SetupWizard.errmsg("Both double quote and single quote is not allowed", vm);
} else {
alert("Both double quote and single quote is not allowed");
vm.select();
}
return true;
}
if (vm.value.match(new RegExp(/\\$/))) {
if(isWz) {
SetupWizard.errmsg("Trailing backslash is not allowed", vm);
} else {
alert("Trailing backslash is not allowed");
vm.select();
}
return true;
}
return false;
}
this.parseCliTable = function(data) {
var ts = new Array();
var dom = data;
if (!dom) return null;
for (var i = dom.firstChild; i != null; i = i.nextSibling) {
var resultNode=null;
if (dom.parentNode==null) {
if (i.nodeName.toLowerCase() != "re") continue;
resultNode=i.firstChild;
} else {
resultNode=i;
}
for (var j = resultNode; j != null; j = j.nextSibling) {
if (j.nodeName.toLowerCase() != "t") continue;
var tn = j.getAttribute("tn");
var t = ts[ts.length] = new CliTable();
t.name = tn;
for (var k = j.firstChild; k != null; k = k.nextSibling) {
if (k.nodeName.toLowerCase() == "th") {
for (var l = k.firstChild; l != null; l = l.nextSibling) {
if (l.nodeName.toLowerCase() != "h") continue;
t.th[t.th.length] =
JsspCore.trim(this.nodeToString(l));
}
}
else if (k.nodeName.toLowerCase() == "r") {
var r = t.rows[t.rows.length] = new Array();
for (var l = k.firstChild; l != null; l = l.nextSibling) {
if (l.nodeName.toLowerCase() != "c") continue;
r[r.length] = this.nodeToString(l);
}
}
}
for (var k = 0; k < t.th.length; k++) {
if (t.th[k]==null)
continue;
t.thixs[t.th[k]] = k;
}
}
}
return ts;
}
this.ap_user_visible_model = function(s) {
var i;
for (i = 0; i < APInfo.apinfo.length; i++) {
if (s == APInfo.apinfo[i].ap_int_name) {
return APInfo.apinfo[i].ap_user_name;
}
}
return s;
}
this.ap_internal_model = function(s) {
var i;
for (i = 0; i < APInfo.apinfo.length; i++) {
if (s == APInfo.apinfo[i].ap_user_name) {
return APInfo.apinfo[i].ap_int_name;
}
}
return s;
}
this.ap_num_radios = function(s) {
var i;
var n = this.ap_internal_model(s);
for (i = 0; i < APCfg.apcfg.length; i++) {
if (n == APCfg.apcfg[i].ap_int_name) {
return APCfg.apcfg[i].ap_num_radios;
}
}
return 0;
}
this.ap_num_enets = function(s) {
var i;
var n = this.ap_internal_model(s);
for (i = 0; i < APCfg.apcfg.length; i++) {
if (n == APCfg.apcfg[i].ap_int_name) {
return APCfg.apcfg[i].ap_num_enets;
}
}
return 0;
}
this.ap_num_usbs = function(s) {
var i;
var n = this.ap_internal_model(s);
for (i = 0; i < APCfg.apcfg.length; i++) {
if (n == APCfg.apcfg[i].ap_int_name) {
return APCfg.apcfg[i].ap_num_usbs;
}
}
return 0;
}
this.ap_environment = function(s) {
var apobj = APCfg.apcfg;
var int_model = this.ap_internal_model(s);
for(var i=0; i<apobj.length; i++) {
if(int_model == apobj[i].ap_int_name)
return apobj[i].environment;
}
return "unknown";
}
this.ap_local_image = function(s) {
var i;
var n = this.ap_internal_model(s);
for (i = 0; i < APCfg.apcfg.length; i++) {
if (n == APCfg.apcfg[i].ap_int_name) {
return APCfg.apcfg[i].local_image;
}
}
return false;
}
this.ap_optional_external_antenna = function(s, b) {
var i;
var j;
var n = this.ap_internal_model(s);
for (i = 0; i < APCfg.apcfg.length; i++) {
if ((n == APCfg.apcfg[i].ap_int_name) &&
(APCfg.apcfg[i].ap_num_radios > 0)) {
for (j = 0; j < APCfg.apcfg[i].radio.length; j++) {
if (((b == "") ||
(APCfg.apcfg[i].radio[j].band == b) ||
(APCfg.apcfg[i].radio[j].band == "AG")) &&
(APCfg.apcfg[i].radio[j].ant == "int/ext")) {
return true;
}
}
return false;
}
}
return false;
}
this.ap_external_antenna_only = function(s, b) {
var i;
var j;
var ret=false;
var n = this.ap_internal_model(s);
for (i = 0; i < APCfg.apcfg.length; i++) {
if ((n == APCfg.apcfg[i].ap_int_name) &&
(APCfg.apcfg[i].ap_num_radios > 0)) {
for (j = 0; j < APCfg.apcfg[i].radio.length; j++) {
if (b == "")
{
if (APCfg.apcfg[i].radio[j].ant == "ext") {
ret=true;
} else {
return false;
}
} else if ((APCfg.apcfg[i].radio[j].band == b ||
APCfg.apcfg[i].radio[j].band == "AG") &&
APCfg.apcfg[i].radio[j].ant == "ext") {
return true;
}
}
return ret;
}
}
return false;
}
this.ap_external_antenna = function(s, b) {
var i;
var j;
var n = this.ap_internal_model(s);
for (i = 0; i < APCfg.apcfg.length; i++) {
if ((n == APCfg.apcfg[i].ap_int_name) &&
(APCfg.apcfg[i].ap_num_radios > 0)) {
for (j = 0; j < APCfg.apcfg[i].radio.length; j++) {
if (((b == "") ||
(APCfg.apcfg[i].radio[j].band == b) ||
(APCfg.apcfg[i].radio[j].band == "AG")) &&
((APCfg.apcfg[i].radio[j].ant == "ext") ||
(APCfg.apcfg[i].radio[j].ant == "int/ext"))) {
return true;
}
}
return false;
}
}
return false;
}
this.ap_diversity = function(s, b) {
var i;
var j;
var n = this.ap_internal_model(s);
for (i = 0; i < APCfg.apcfg.length; i++) {
if ((n == APCfg.apcfg[i].ap_int_name) &&
(APCfg.apcfg[i].ap_num_radios > 0)) {
for (j = 0; j < APCfg.apcfg[i].radio.length; j++) {
if ((b == "") ||
(APCfg.apcfg[i].radio[j].band == b) ||
(APCfg.apcfg[i].radio[j].band == "AG")) {
if (APCfg.apcfg[i].radio[j].no_diversity == "true") {
return false;
}
if (APCfg.apcfg[i].radio[j].num_antennas > 1) {
return true;
} else {
return false;
}
}
}
return false;
}
}
return false;
}
this.ap_built_in = function(s) {
var __ap_list__ = {"AP-651":true, "AP-653":true};
var int_model = this.ap_internal_model(s);
if(__ap_list__[int_model]) {
return true;
}
return false;
}
this.displayCommands = function(cmds, modeCmds) {
var text="";
var oneTab = "&nbsp;&nbsp;";
var cmdArray;
var level=0;
if (cmds==null)
return text;
for (var i=0; i<cmds.length; i++)
{
var prevCmd;
cmdArray=cmds[i].split("$");
for (var j=0; j<cmdArray.length; j++)
{
if (j>=1)
{
var index=cmdArray[j-1].length;
var newCmd=cmdArray[j].substring(index);
text += oneTab + newCmd + "<br>";
if (level==0)
level++;
if (modeCmds!=null)
{
for (var k=0; k<modeCmds.length; k++)
{
var array = modeCmds[k].exec(newCmd);
}
}
}
else
{
if (cmdArray[0]!=prevCmd)
{
prevCmd = cmdArray[0];
if (level>0) {
for (var k=0; k<level; k++)
{
text += oneTab;
}
text += "!<br>";
level--;
}
text += cmdArray[0] + "<br>";
}
}
}
}
if (level>0)
{
for (var k=0; k<level; k++)
{
text += oneTab;
}
text += "!<br>";
}
if (text.length>0)
text+="!<br>";
return text;
}
this.disableTextField = function(tf) {
tf.disabled=true;
tf.style.backgroundColor=this.disabledColor;
}
this.enableTextField = function(tf, val) {
if (val==null || val) {
tf.disabled=false;
tf.style.backgroundColor=this.enabledColor;
tf.onfocus=function ()
{
this.style.backgroundColor=WebUtil.selectedColor;
}
tf.onblur=function ()
{
this.style.backgroundColor=WebUtil.enabledColor;
}
} else {
this.disableTextField(tf);
}
}
this.clearPassword = function( passwd, repasswd ) {
var passwd  = document.getElementsByName(passwd)[0];
var rpasswd = document.getElementsByName(repasswd)[0];
if(passwd) passwd.value  = "";
if(rpasswd) rpasswd.value = "";
}
this.showApplyCommandBar = function (msg, togglemsg, event, mstr)
{
if (mstr==null) {
mstr="";
}
var buf="<div id='applystatusarea'>";
buf += "<div align='right'><input type='button' name=\'"+this.applyBtnName+"\' value='Apply' class='button' "+mstr+" onClick='"+event+"'>&nbsp;&nbsp;&nbsp;</div>";
if (msg!=null && msg!="" ) {
try {
msg = JSON.parse(msg);
var color = JsspCore.sgmlEntityEncode(msg.color);
var encodedMsg = JsspCore.sgmlEntityEncode(msg.txt);
buf += "<div id='result'><font color='"+color+"'>"+encodedMsg+"</font></div>";
} catch(err) {
if (msg.match(/font/i) || msg.match(/&nbsp;?/i)) {
buf += "<div id='result'>"+msg+"</div>";
} else {
buf += "<div id='result'>"+JsspCore.sgmlEntityEncode(msg)+"</div>";
}
}
}
else
buf +="<div id='result'>&nbsp;</div>";
buf += "<div id='commands-container' class='genericcontainer'>";
buf += "<div class='containerheader'><h3>Commands</h3>";
buf += "<a href=\"javascript:void(0);\" onClick=\""+togglemsg;
buf += "\" >View Commands</a></div>";
buf += "<div id='commands'></div></div></div>";
return buf;
}
this.showApplyCancelCommandBar = function (msg, togglemsg, aevent, cevent, mstr)
{
var buttonNames=new Array("Apply", "Cancel");
var eventStrings=new Array(aevent, cevent);
return this.showCommandBar(msg, togglemsg, buttonNames, eventStrings, mstr);
}
this.disableApplyButton = function (disable) {
var vm=document.getElementsByName(WebUtil.applyBtnName);
for (var i=0; i<vm.length; i++) {
if (vm[i].type=="button") {
vm[i].disabled=disable;
}
}
}
this.showCommandBar = function (msg, togglemsg, buttonNames, eventStrings, mstr) {
if (mstr==null) {
mstr="";
}
var buf="<div>";
buf+="<div align='right'>"
for (var i=0; i<buttonNames.length; i++) {
buf += "<input type='button' ";
if (buttonNames[i]=="Apply") {
buf += "name=\'"+this.applyBtnName+"\'";
}
buf += " value='"+buttonNames[i]+"' class='button' "+mstr+" onClick='"+eventStrings[i]+"'>&nbsp;";
}
buf += "&nbsp;&nbsp;</div>";
if (msg!=null && msg!="" )
buf += "<div id='result'>"+msg+"</div>";
else
buf +="<div id='result'>&nbsp;</div>";
buf += "<div id='commands-container' class='genericcontainer'>";
buf += "<div class='containerheader'><h3>Commands</h3>";
buf += "<a href=\"javascript:void(0);\" onClick=\""+togglemsg;
buf += "\" >View Commands</a></div>";
buf += "<div id='commands'></div></div></div>";
return buf;
}
this.disableButton = function (name, toDisable)
{
var vm=document.getElementsByName(name)[0];
if (vm==null) return;
vm.disabled=toDisable;
}
this.headerWithHelp = function (header, helpfile)
{
var tableHTML = "<table width=100%><tr><td>" + header + "</td>";
tableHTML += "</tr></table>";
return tableHTML;
}
this.rSpace = function( inputStr ) {
var tempStr = WebUtil.trimString( inputStr );
var tempStrArray = tempStr.split( ' ' );
var retStr = '';
for( var index = 0; index < tempStrArray.length; index++ ) {
retStr += tempStrArray[index];
if( (index+1) < tempStrArray.length ) retStr += "_";
}
return retStr;
}
this.getSwitchIpNetmask = function() {
data = new Object();
data.ipaddr  = '';
data.netmask = '';
var yDoc = WebUtil.execXml( WebUtil.execCommandContextXml + "?show switch ip" );
var yNode = null;
if( yDoc != null )
yNode = WebUtil.getResult( yDoc );
if( WebUtil.isError( yNode ) ) {
alert( "Error getting information: " + WebUtil.isError( yNode ) );
return;
}
var result = yNode.childNodes;
var switchIpArr = JsspCore.trim( result[0].childNodes[0].nodeValue ).split(':');
var ipSrcStatus = ( result[1].childNodes[0].nodeValue.toLowerCase().search('vlan') == -1 ) ? 'loopback' : 'vlan';
var searchStr   = ipSrcStatus;
if( ipSrcStatus == 'vlan' ) {
var vlanNoArr   = JsspCore.trim( result[1].childNodes[0].nodeValue ).split(':');
searchStr = ipSrcStatus + vlanNoArr[1];
}
var xDoc = WebUtil.execXml( WebUtil.execCommandContextXml + "?show interface " + searchStr );
var dataNode = null;
if( xDoc != null )
dataNode = WebUtil.getResult( xDoc );
if( WebUtil.isError( dataNode ) ) {
alert( "Error getting information: " + WebUtil.isError( dataNode ) );
return;
}
var rowNode = dataNode.getElementsByTagName( 'data' );
var keyword = "Internet address is ";
for( var index = 0; index < rowNode.length; index++ ) {
var nodeStr = rowNode[index].childNodes[0].nodeValue;
if( nodeStr.search( keyword ) != -1 ) {
var data = JsspCore.trim( nodeStr.substring( keyword.length, nodeStr.length ) ).split( '  ' );
data.ipaddr  = data[0];
data.netmask = data[1];
}
}
return data;
}
if (typeof("".localeCompare) == "function") {
this.compareText = function (a, b) {
return a.text.localeCompare(b.text);
}
}
else {
this.compareText = function (a, b) {
if (a.text < b.text) return -1;
else if (a.text > b.text) return -1;
else return 0;
}
}
this.compareInt = function(a, b) {
if(a > b) return 1;
else if(a == b) return 0;
else return -1;
}
this.sortOptions = function (vm) {
olist=new Array();
var obj = new Object();
obj.value = (vm.selectedIndex >= 0) ? vm.options[vm.selectedIndex].value : "";
for (var i=0; i<vm.options.length; i++) {
olist.push(vm.options[i]);
}
olist.sort(this.compareText);
vm.options.length=0;
for (var i=0; i<olist.length; i++) {
vm.options[i] = new Option(olist[i].text, olist[i].value, false, (olist[i].value == obj.value));
if(olist[i].value == obj.value)
vm.selectedIndex = i;
}
}
this.getConfiguredVlan = function(IpaddressedVlan) {
var vlanIdArr = new Array();
var dr = WebUtil.executeCommand("show vlan status");
if (null != dr) {
var mr = WebUtil.getResult(dr);
var rowv = mr.childNodes[0].getElementsByTagName('r');
for (var r = 0; r < rowv.length; r++) {
vlanIdArr.push(rowv[r].childNodes[0].firstChild.nodeValue);
if(IpaddressedVlan && (rowv[r].childNodes[1].firstChild.nodeValue =="N/A" || rowv[r].childNodes[1].firstChild.nodeValue =="unassigned/unassigned"))
vlanIdArr.pop();
}
}
return vlanIdArr;
}
this.escquote = function (s) {
var _xs = WebUtil.decodeUiValue(s);
if (_xs.match(/\s/g) || _xs.match(/\?/g) || _xs.match(/\$/g) ||
_xs.match(/\"/)) {
if (_xs.match(/\"/))
_xs='\''+_xs+ '\'';
else
_xs="\""+_xs+ "\"";
}
return _xs;
}
this.encodeText=function(s) {
return encodeURIComponent(s).replace(/\'/g,"%27");
}
this.getShowVersion = function() {
var dr = WmsHelper.doCliII("softwareVersion");
var obj = new Object();
obj.name    = "";
obj.legal    = "";
obj.model   = "";
obj.version = "";
obj.website = "";
obj.compiled = "";
obj.rom     = "";
obj.uptime  = "";
obj.rebootcause = "";
obj.proc    = "";
obj.memsize = "";
obj.systemflash = "";
if(null == dr) {
return obj;
}
var lines = dr.result.split("\n");
for(var i=0; i<lines.length; i++) {
if(lines[i].match(new RegExp(/(.*) \(MODEL: (.*)\), Version (.*)/))) {
obj.model = RegExp.$2;
obj.version = RegExp.$3;
} else if(lines[i].match(new RegExp(/Website: (.*)/))) {
obj.website = RegExp.$1;
} else if(lines[i].match(new RegExp(/Compiled on (.*)/))) {
obj.compiled = RegExp.$1;
} else if(lines[i].match(new RegExp(/ROM\: (.*)/))) {
obj.rom = RegExp.$1;
} else if(lines[i].match(new RegExp(/Built: (.*)/))) {
obj.rom += RegExp.$1;
} else if(lines[i].match(new RegExp(/uptime is (.*)/))) {
obj.uptime = RegExp.$1;
} else if(lines[i].match(new RegExp(/Reboot Cause: (.*)/))) {
obj.rebootcause = RegExp.$1;
} else if(lines[i].match(new RegExp(/Processor[\ ]+(.*)/))) {
obj.proc = RegExp.$1;
} else if(lines[i].match("of non-volatile configuration memory")) {
obj.memsize = lines[i];
} else if(lines[i].match("Supervisor Card System flash")) {
obj.systemflash = lines[i];
} else if(lines[i].match("Operating System")) {
obj.name = lines[i];
} else if(lines[i].match("Copyright") || lines[i].match("All Rights Reserved")) {
obj.legal = lines[i];
}
}
return obj;
}
this.getWiredLanApModel = function() {
var aps={}, o=null, ix=0;
var excluded_list = {"OR-AP-61":true, "AP-Samsung":true, "AP-MW1700":true,
"AP-60":true, "AP-61":true, "AP-65":true,
"AP-52":true, "AP-1200":true, "AP-1200-E":true,
"AP-DUOWJ":true, "AP-DUO":true, "AP-WAG102":true,
"AP-1250":true, "AP-40":true, "AP-41":true,
"AP-WG102":true, "AP-UNKNOWN":true, "AP-SIM":true,
"AP-SIMSR":true};
for(ix=0; ix<APCfg.apcfg.length; ix++) {
o = APCfg.apcfg[ix];
if(o.environment == "indoor") {
if(excluded_list[o.ap_int_name]) continue;
if(!aps[o.ap_int_name]) {
aps[o.ap_int_name] = {"name":o.ap_int_name, "num_enets":o.ap_num_enets};
}
}
}
return aps;
}
this.in_array = function(needle, haystack, h_delimiter) {
if(needle == null || haystack == null) return false;
var hd = (h_delimiter == null) ? "," : h_delimiter;
var harr = haystack.split(hd);
for(var i=0; i<harr.length; i++) {
if(needle == (WebUtil.trimString(harr[i]))) {
return true;
}
}
return false;
}
this.getSelectIx = function(__vm, val) {
var ix=0;
for(ix=0; ix<__vm.options.length; ix++) {
if(__vm.options[ix].value == val) {
return ix;
}
}
return -1;
}
this.tokenizeCLIcmd = function(icmd) {
var ix=0, res=new Array(), tmp=null, cmd_a = icmd.split("#");
for(ix=0; ix<cmd_a.length; ix++) {
tmp = this.extractCmds(cmd_a[ix]);
if(tmp.length > 0) {
res = res.concat(tmp);
}
}
return res;
}
this.extractCmds = function(icmd) {
var cmd = new Array();
var __opt_ix = icmd.indexOf("["), __opt_lix = icmd.lastIndexOf("]");
var __opt_cmds = icmd.substr((__opt_ix + 1), (__opt_lix - (__opt_ix + 1)));
var ix=0, __opt_o={};
cmd.push(this.trimString(icmd.substr(0, __opt_ix)));
if(__opt_cmds.length > 0) {
__opt_o = __opt_cmds.split("@");
for(ix=0; ix<__opt_o.length; ix++) {
var __opt_ocmd = WebUtil.trimString(__opt_o[ix].replace("[", "").replace("]", ""));
if(__opt_ocmd.length > 0) {
cmd.push(__opt_ocmd);
}
}
}
return cmd;
}
this.getPattern = function(instr) {
var i=0, p_arr = new Array(), ins_a = instr.split(" ");
for(i=0; i<ins_a.length; i++) {
if(ins_a[i].match(new RegExp(/<(.*)>/))) {
p_arr.push(ins_a[i]);
}
}
return p_arr;
}
this.generateCmd = function(cmd_o, data_o, is_no_cmd) {
var tcmd="", ix=0, iy=0, patterns={}, rpat="";
var cmd = (is_no_cmd) ? "no" : "";
for(ix=0; ix<cmd_o.length; ix++) {
patterns = this.getPattern(cmd_o[ix]);
tcmd = cmd_o[ix];
for(iy=0; iy<patterns.length; iy++) {
rpat = patterns[iy].replace("<", "").replace(">", "").replace(/\"/g, "");
patterns[iy] = patterns[iy].replace(/\"/g, "");
if(data_o[rpat] == null) continue;
tcmd = tcmd.replace(new RegExp(patterns[iy], "g"), data_o[rpat]);
}
if(tcmd.length && tcmd.indexOf("<") == -1 && tcmd.indexOf(">") == -1) {
if(cmd.length > 0 && cmd[cmd.length-1] != " ") cmd += " ";
cmd += this.trimString(tcmd);
}
}
return cmd;
}
this.isSwitch = function(modelnum) {
if(typeof(modelnum) == "undefined")
return false;
if((modelnum.indexOf("ArubaS2500") != -1) || (modelnum.indexOf("ArubaS3500") != -1) || (modelnum == "Aruba650")) {
return true;
} else
return false;
}
this.getAAARadiusAttribute = function(){
var xDoc = WebUtil.execXml( WebUtil.execCommandContextXml + "?show aaa radius-attribute");
dataNode = null,
data = [""];
if( xDoc != null ){
dataNode = WebUtil.getResult( xDoc );
}
if( WebUtil.isError( dataNode ) ) {
alert( "Error getting information: " + WebUtil.isError( dataNode ) );
return data;
}
var rowNode = dataNode?dataNode.getElementsByTagName("r"):[];
for( var index = 0; index < rowNode.length; index++ ) {
var nodeStr = rowNode[index].childNodes[0].textContent;
if(nodeStr) {
data.push(nodeStr);
}
}
return data.sort();
}
this.getIfsIpaddr = function() {
var cmd = {"vlans":"show vlan status", "loopbk":"show interface loopback"};
var xDoc=null, node=null, ix=0, tmpdata={}, data={}, errstr="", key="";
for(key in cmd) {
xDoc = WebUtil.execXml(WebUtil.execCommandContextXml+"?"+cmd[key]);
if(xDoc) {
tmpdata = {};
node = WebUtil.getResult(xDoc);
if(key == 'loopbk') {
errstr = WebUtil.isError(node);
data[0].rows[key] = {0:"", 1:""};
if(errstr && errstr.match(/Loopback interface is not created/)) {
data[0].rows[key] = {0:"", 1:""};
} else {
tmpdata = node.getElementsByTagName("data");
for(ix=0; ix<tmpdata.length; ix++) {
if(tmpdata[ix].firstChild.nodeValue.match("Internet address is (.*)\s*(255.255.255.255)")) {
data[0].rows[key] = {0:RegExp.$1, 1:RegExp.$2};
}
}
}
} else {
data = WebUtil.parseCliTable(xDoc);
}
}
}
return data[0];
}
this.getRoutableIpaddr = function(ipaddr, lmsipaddr, iplists) {
if(iplists == null) return null;
var ix=0;
if(WebUtil.validateIP(ipaddr) == "") {
if(lmsipaddr == ipaddr) {
return ipaddr;
} else {
if(lmsipaddr == WebUtil.trimString(iplists.rows["loopbk"][0])) {
return ipaddr;
} else {
for(ix=0; ix<iplists.rows.length; ix++) {
var vlan_ip = iplists.rows[ix][1].split("/");
if(vlan_ip[0] == lmsipaddr) {
return ipaddr;
}
}
return lmsipaddr;
}
}
}
return ipaddr;
}
this.parseESSIDwithSpaces = function(ssid, b_onlySSID) {
if(ssid == null || ssid.length == 0) return "";
var pattern = '"';
if(b_onlySSID)
return ssid.replace(new RegExp(pattern, "g"), "");
var val = ssid.replace(new RegExp(" ", "g"), "&nbsp;");
val = val.replace(new RegExp(pattern, "g"), "");
var str = "";
if(val!=ssid) {
str += "<span style='background-color:#C1C1C1'>" + val + "</span>";
} else {
str += "<span>" + val + "</span>";
}
return str;
}
this.parseAPNamewithSpaces = function(apName, bDisplay) {
var pattern = '&quot;';
if(bDisplay)
return apName.replace(new RegExp(pattern, "g"), "");
}
this.padTextPrefix = function(InString, PadChar, DefLength)  {
if (InString.length >= DefLength)
return (InString);
OutString = InString
for (Count = InString.length; Count < DefLength; Count++)  {
OutString = PadChar + OutString;
}
return (OutString);
}
this.toBin = function(inVal) {
base = 2 ;
num = parseInt(inVal);
binNum = num.toString(base);
binNum = this.padTextPrefix(binNum, "0", 8) ;
return binNum
}
this.Ip2Num = function (ipval) {
var ip2num;
ip2num = this.toBin(ipval[0]) + this.toBin(ipval[1]) + this.toBin(ipval[2]) + this.toBin(ipval[3]) ;
while (ip2num.substring(0,1) == "0") {
ip2num = ip2num.substring(1,ip2num.length)
}
return parseInt(ip2num, 2) ;
}
this.displayheader = function (tbl){
var out = "<tr>";
var width = Math.round(100/tbl[0].th.length)+"\%";
for(var i= 0 ; i < tbl[0].th.length ; i++ ){
out += "<th width='"+width+"'>"+tbl[0].th[i]+"</th>";
}
out += "</tr>";
return out;
}
this.displayrows = function(tbl){
var width = Math.round(100/tbl[0].th.length)+"\%";
var out ="";
for (var i = 0 ; i < tbl[0].rows.length; i ++){
out +="<tr valign='top'>";
for(var j =0 ; j <tbl[0].rows[i].length; j++){
out +="<td width='"+width+"'>"+tbl[0].rows[i][j]+"</td>"
}
out +="</tr>";
}
return out;
}
this.decodeUiValue = function(obj, is_encode) {
var _encode = (is_encode != null && is_encode == false) ? true : false;
if(obj == null || typeof obj != "string") {
return obj;
}
var _enc_special_chars = {
"<":"&lt;",
">":"&gt;"
};
var _idx, _dec_special_chars = {
"lt":"<",
"gt":">",
"quot":"\"",
"#39":"'",
"#x27":"'",
"#32":" ",
"amp":"&"
};
var _special_chars = _dec_special_chars;
if(_encode == true) {
_special_chars = _enc_special_chars;
}
for(_idx in _special_chars) {
var _value = "", _pattern = "&"+_idx+";";
if(_encode == true) _pattern = _idx;
if(obj.match(_pattern)) {
_value = obj.replace(new RegExp(_pattern, "g"), _special_chars[_idx])
obj = _value;
}
}
return obj;
}
this.is_valid_restricted_filename = function(filename) {
var rslt = {"flag":false, "message":"Invalid filename"};
if(filename == null || filename.length == 0) {
return rslt;
}
filename = filename.substr(filename.lastIndexOf("\\")+1, filename.len);
var idx = 0, matches = filename.match(/^[a-zA-Z0-9\_\-\.\ ]+$/);
if(matches == null) {
rslt["message"] = "Incorrect filename; it can only contains alphanumeric, '_', '-', ' ', and '.'";
return rslt;
}
while(idx < matches.length) {
if(matches[idx++] == filename) {
rslt["flag"] = true;
rslt["message"] = "";
break;
}
}
rslt["message"] = "Internal error";
return rslt;
}
this.showToolTipHelp = function(e,message,heading)
{
var curX = (window.Event) ? e.pageX : event.clientX + (document.documentElement.scrollLeft ? document.documentElement.scrollLeft : document.body.scrollLeft);
var curY = (window.Event) ? e.pageY : event.clientY + (document.documentElement.scrollTop ? document.documentElement.scrollTop : document.body.scrollTop);
var str = "<table width='300' id='helpTbl' cellspacing='0' cellpadding='1' border='0' class='olbg'>";
str +="<tbody><tr><td><table width='100%' cellspacing='0' cellpadding='2' border='0' class='olcg'>";
str +="<tbody><tr><td class='olcg'><div class='olcaptionfont'>"+heading+"</div></td></tr></tbody></table>";
str +="<table width='100%' cellspacing='0' cellpadding='2' border='0' class='olfg'><tbody><tr>";
str +="<td valign='top' class='olfg'><div class='oltextfont'>"+message+"</div></td></tr></tbody></table>";
str +="</td></tr></tbody></table>";
var left_pos = curX;
var top_pos  = curY;
if(!document.getElementById("helpTextDiv")){
var div = document.createElement("div");
div.setAttribute("id", "helpTextDiv");
div.style.display = "block";
div.style.position = "absolute";
div.style.zIndex  = "1000";
var body = document.getElementsByTagName('body') [0];
body.appendChild(div);
}
var vm=document.getElementById("helpTextDiv");
vm.innerHTML=str;
document.getElementById("helpTextDiv").style.display="block";
document.getElementById("helpTextDiv").style.left=left_pos+"px";
document.getElementById("helpTextDiv").style.top=top_pos+"px";
var tableWidth = document.getElementById("helpTextDiv").clientWidth;
var tableHeight = document.getElementById("helpTextDiv").clientHeight;
var divTopPosition = (curY-(posTop()))+tableHeight;
if(divTopPosition > pageHeight()){
var diffTop = divTopPosition - pageHeight();
document.getElementById("helpTextDiv").style.top=((top_pos-diffTop)-10)+"px";
}
var divLeftPosition = (curX-(posLeft()))+tableWidth;
if(divLeftPosition > pageWidth()){
var diffLeft = divLeftPosition - pageWidth();
document.getElementById("helpTextDiv").style.left=((left_pos-diffLeft)-30)+"px";
}
if(e.stopPropagation){
e.stopPropagation();
} else {
e.cancelBubble = true;
}
}
this.hideToolTipHelp = function(e) {
var vm=document.getElementById("helpTextDiv");
if(vm) {
vm.innerHTML="";
}
}
function pageWidth() {
if(window.innerWidth != null){
return window.innerWidth
}
else if(document.documentElement && document.documentElement.clientWidth){
return document.documentElement.clientWidth;
}
else if(document.body != null){
return document.body.clientWidth;
}
else{
return null;
}
}
function pageHeight() {
if(window.innerHeight != null){
return window.innerHeight
}
else if(document.documentElement && document.documentElement.clientHeight){
return document.documentElement.clientHeight;
}
else if(document.body != null){
return document.body.clientHeight;
}
else{
return null;
}
}
function posLeft() {
if(typeof window.pageXOffset != 'undefined'){
return window.pageXOffset;
}
else if(document.documentElement && document.documentElement.scrollLeft){
return document.documentElement.scrollLeft;
}
else if(document.body.scrollLeft){
return document.body.scrollLeft;
}
else{
return 0;
}
}
function posTop() {
if(typeof window.pageYOffset != 'undefined'){
return window.pageYOffset;
}
else if(document.documentElement && document.documentElement.scrollTop){
return document.documentElement.scrollTop;
}
else if(document.body.scrollTop){
return document.body.scrollTop;
}
else{
return 0;
}
}
this.getAutoCompleteVlan = function(vlanFieldName,profileName,wizardVlan,mode){
if(wizardVlan && wizardVlan.length>0 && mode != 'split-tunnel'){
var vlanArrNodeFD = new Array();
for(var nv=0;nv<wizardVlan.length;nv++){
var vlanLValue = wizardVlan[nv].label;
vlanArrNodeFD.push(vlanLValue);
}
WebUtil.autoComplete(vlanFieldName,vlanArrNodeFD,'allowMultiple','singlestrAllowOnly');
}
else if(wizardVlan && wizardVlan.length>0 && mode == 'split-tunnel'){
var vlanArrNodeFDsplitTunnel = new Array();
for(var nv=0;nv<wizardVlan.length;nv++){
var vlanLValue_split = wizardVlan[nv];
vlanArrNodeFDsplitTunnel.push(vlanLValue_split);
}
WebUtil.autoComplete(vlanFieldName,vlanArrNodeFDsplitTunnel,'allowSingle','');
}
else{
var vlanArrNode = new Array();
if(profileName =='' || profileName =='ServerGroup'){
var dr1 = WebUtil.executeCommand("show vlan mapping");
if(null != dr1) {
var mr1 = WebUtil.getResult(dr1);
var rowNv = mr1.childNodes[0].getElementsByTagName('r');
for(var t = 0; t< rowNv.length;t++){
var namedVlan = WebUtil.trimString(rowNv[t].childNodes[0].firstChild.nodeValue);
var namedVlanWithIds = WebUtil.trimString(rowNv[t].childNodes[2].firstChild.nodeValue);
var tlabel = namedVlan+" (";
tlabel += namedVlanWithIds+")";
var newStr=JsspCore.sgmlEsc(namedVlan);
var tval  = namedVlan;
if(namedVlanWithIds!="")
vlanArrNode.push(tlabel);
else
vlanArrNode.push(namedVlan);
}
}
}
var dr = WebUtil.executeCommand("show vlan status");
if(null != dr) {
var mr = WebUtil.getResult(dr);
var rowv = mr.childNodes[0].getElementsByTagName('r');
for(var r = 0; r< rowv.length;r++){
vlanArrNode.push(rowv[r].childNodes[0].firstChild.nodeValue);
}
}
if(profileName == 'onlyVlan' || profileName =='ServerGroup')
WebUtil.autoComplete(vlanFieldName,vlanArrNode,'allowSingle','');
else
WebUtil.autoComplete(vlanFieldName,vlanArrNode,'allowMultiple','singlestrAllowOnly');
}
}
this.getAutoCompleteHtml = function(sval,isLable,helpMsg,helpMsgHeading,name,isListOnly){
var out = "";
if(!sval)
sval = "";
if (isLable==null) {
isLable="";
}
if (helpMsg=="v6" || helpMsg=="") {
if (helpMsg=="v6") {
var helpContent = "Vlan ID can be selected from the list of suggested vlans.";
}
if (helpMsg=="") {
var helpContent = "Vlan IDs will be suggested from the list of Vlans configured.You can select one or more Vlans separated by comma.";
}
}
else{
var helpContent = helpMsg;
}
if (helpMsgHeading=="") {
var helpHeading = "Suggested Vlans";
}
else{
var helpHeading = helpMsgHeading;
}
if(isListOnly)
name = name+"_sel";
var lable = isLable == "" ? "" : "VLAN:&nbsp;";
out +=lable+"<input type='text' name='"+name+"' value='"+sval+"'>";
out +="&nbsp;<img width='15' height='15' align='top' src='/images/help.trans.gif' onmouseover='WebUtil.showToolTipHelp(event,\""+helpContent+"\",\""+helpHeading+"\")' onMouseout='WebUtil.hideToolTipHelp(event)'>";
return out;
}
this.autoComplete = function(obj1,ca,allowVal,singleString){
var obj = document.getElementsByName(obj1)[0];
this.autoComplete_timeOut = -1;
this.autoComplete_lim = -1;
this.autoComplete_firstText = false;
this.autoComplete_mouse = true;
this.autoComplete_delimiter = new Array(',');
this.autoComplete_startcheck = 0;
this.autoComplete_bgColor = '#ffffff';
this.autoComplete_textColor = '#000000';
this.autoComplete_hColor = '#cccccc';
this.autoComplete_fFamily = 'Verdana';
this.borderColor = '1px solid #999999';
this.autoComplete_fSize = '11px';
this.autoComplete_hStyle = 'text-decoration:underline;font-weight="bold"';
var autoComplete_delimwords = new Array();
var autoComplete_cdelimword = 0;
var autoComplete_delimchar = new Array();
var autoComplete_display = false;
var autoComplete_pos = 0;
var autoComplete_total = 0;
var autoComplete_curr = null;
var autoComplete_rangeu = 0;
var autoComplete_ranged = 0;
var autoComplete_bool = new Array();
var autoComplete_pre = 0;
var autoComplete_toid;
var autoComplete_tomake = false;
var autoComplete_getpre = "";
var autoComplete_mouse_on_list = 1;
var autoComplete_kwcount = 0;
var autoComplete_caretmove = false;
this.autoComplete_keywords = new Array();
this.autoComplete_keywords = ca.sort();
var autoComplete_self = this;
autoComplete_curr = obj;
addEvent(autoComplete_curr,"focus",autoComplete_setup);
function autoComplete_setup(){
addEvent(document,"keydown",autoComplete_checkkey);
addEvent(autoComplete_curr,"blur",autoComplete_clear);
addEvent(document,"keypress",autoComplete_keypress);
autoComplete_tocomplete(999);
}
function autoComplete_clear(evt){
if (!evt) evt = event;
removeEvent(document,"keydown",autoComplete_checkkey);
removeEvent(autoComplete_curr,"blur",autoComplete_clear);
removeEvent(document,"keypress",autoComplete_keypress);
autoComplete_removedisp();
}
function autoComplete_parse(n){
if(n.length>15){
n=n.substring(0, 15)+"...";
}
if (autoComplete_self.autoComplete_delimiter.length > 0){
var t = autoComplete_delimwords[autoComplete_cdelimword].trim().addslashes();
var plen = autoComplete_delimwords[autoComplete_cdelimword].trim().length;
}else{
var t = autoComplete_curr.value.addslashes();
var plen = autoComplete_curr.value.length;
}
var tobuild = '';
var i;
if (autoComplete_self.autoComplete_firstText){
var re = new RegExp("^" + t, "i");
}else{
var re = new RegExp(t, "i");
}
var p = n.search(re);
for (i=0;i<p;i++){
tobuild += n.substr(i,1);
}
tobuild += "<font style='"+(autoComplete_self.autoComplete_hStyle)+"'>"
for (i=p;i<plen+p;i++){
tobuild += n.substr(i,1);
}
tobuild += "</font>";
for (i=plen+p;i<n.length;i++){
tobuild += n.substr(i,1);
}
return tobuild;
}
function autoComplete_generate(){
var clickComponentOffsetTop = curTop(obj);
var clickComponentOffsetLeft = curLeft(obj);
var positionOfComp = clickComponentOffsetTop+(obj.offsetHeight);
if (document.getElementById('tat_table')){ autoComplete_display = false;document.body.removeChild(document.getElementById('tat_table')); }
if (autoComplete_kwcount == 0){
autoComplete_display = false;
return;
}
a = document.createElement('div');
a.style.position='absolute';
a.style.width = obj.clientWidth+2+"px";
a.style.left = clickComponentOffsetLeft+"px";
a.style.top  = positionOfComp+"px";
a.style.backgroundColor=autoComplete_self.autoComplete_bgColor;
a.style.borderBottom=autoComplete_self.borderColor;
a.style.borderLeft=autoComplete_self.borderColor;
a.style.borderRight=autoComplete_self.borderColor;
a.id = 'tat_table';
document.body.appendChild(a);
var i;
var first = true;
var j = 1;
if (autoComplete_self.autoComplete_mouse){
a.onmouseout = autoComplete_table_unfocus;
a.onmouseover = autoComplete_table_focus;
}
var counter = 0;
var oFrag = document.createDocumentFragment();
for (i=0;i<autoComplete_self.autoComplete_keywords.length;i++){
if (autoComplete_bool[i]){
counter++;
var r = document.createElement('div');
r.style.width = obj.clientWidth+2+"px";
oFrag.appendChild(r)
if (first && !autoComplete_tomake){
r.style.backgroundColor = autoComplete_self.autoComplete_hColor;
first = false;
autoComplete_pos = counter;
}else if(autoComplete_pre == i){
r.style.backgroundColor = autoComplete_self.autoComplete_hColor;
first = false;
autoComplete_pos = counter;
}else{
r.style.backgroundColor = autoComplete_self.autoComplete_bgColor;
}
r.id = 'tat_tr'+(j);
var c = document.createElement('div');
c.style.height = "15px";
c.style.width = obj.clientWidth+2+"px";
r.appendChild(c);
c.style.color = autoComplete_self.autoComplete_textColor;
c.style.fontFamily = autoComplete_self.autoComplete_fFamily;
c.style.fontSize = autoComplete_self.autoComplete_fSize;
c.innerHTML = autoComplete_parse(autoComplete_self.autoComplete_keywords[i]);
c.id = 'tat_td'+(j);
c.setAttribute('pos',j);
var autoElement =  autoComplete_parse(autoComplete_self.autoComplete_keywords[i]);
var actualAutoElement = autoElement.split("</font")[1];
if(actualAutoElement.length>15){
c.setAttribute('title',autoComplete_self.autoComplete_keywords[i]);
}
if (autoComplete_self.autoComplete_mouse){
c.onclick=autoComplete_mouseclick;
c.onmouseover = autoComplete_table_highlight;
}
j++;
}
}
a.appendChild(oFrag);
autoComplete_rangeu = 1;
autoComplete_ranged = j-1;
autoComplete_display = true;
if (autoComplete_pos <= 0) autoComplete_pos = 1;
if(document.getElementById('tat_table').offsetHeight > 150){
document.getElementById('tat_table').style.height='150px';
document.getElementById('tat_table').style.overflowY='auto';
document.getElementById('tat_table').style.overflowX='hidden';
}
}
function getInternetExplorerVersion() {
var rv = -1;
if (navigator.appName == 'Microsoft Internet Explorer') {
var ua = navigator.userAgent;
var re = new RegExp("MSIE ([0-9]{1,}[\.0-9]{0,})");
if (re.exec(ua) != null)
rv = parseFloat(RegExp.$1);
}
return rv;
}
function autoComplete_goup(){
if (!autoComplete_display) return;
if (autoComplete_pos == 1) return;
document.getElementById('tat_tr'+autoComplete_pos).style.backgroundColor = autoComplete_self.autoComplete_bgColor;
autoComplete_pos--;
if (autoComplete_pos < autoComplete_rangeu) autoComplete_moveup();
document.getElementById('tat_tr'+autoComplete_pos).style.backgroundColor = autoComplete_self.autoComplete_hColor;
if (autoComplete_toid) clearTimeout(autoComplete_toid);
if (autoComplete_self.autoComplete_timeOut > 0) autoComplete_toid = setTimeout(function(){autoComplete_mouse_on_list=0;autoComplete_removedisp();},autoComplete_self.autoComplete_timeOut);
}
function autoComplete_godown(){
if (!autoComplete_display) return;
if (autoComplete_pos == autoComplete_total) return;
document.getElementById('tat_tr'+autoComplete_pos).style.backgroundColor = autoComplete_self.autoComplete_bgColor;
autoComplete_pos++;
if (autoComplete_pos > autoComplete_ranged) autoComplete_movedown();
document.getElementById('tat_tr'+autoComplete_pos).style.backgroundColor = autoComplete_self.autoComplete_hColor;
if (autoComplete_toid) clearTimeout(autoComplete_toid);
if (autoComplete_self.autoComplete_timeOut > 0) autoComplete_toid = setTimeout(function(){autoComplete_mouse_on_list=0;autoComplete_removedisp();},autoComplete_self.autoComplete_timeOut);
}
function autoComplete_mouse_down(){
document.getElementById('tat_tr'+autoComplete_pos).style.backgroundColor = autoComplete_self.autoComplete_bgColor;
autoComplete_pos++;
autoComplete_movedown();
document.getElementById('tat_tr'+autoComplete_pos).style.backgroundColor = autoComplete_self.autoComplete_hColor;
autoComplete_curr.focus();
autoComplete_mouse_on_list = 0;
if (autoComplete_toid) clearTimeout(autoComplete_toid);
if (autoComplete_self.autoComplete_timeOut > 0) autoComplete_toid = setTimeout(function(){autoComplete_mouse_on_list=0;autoComplete_removedisp();},autoComplete_self.autoComplete_timeOut);
}
function autoComplete_mouse_up(evt){
if (!evt) evt = event;
if (evt.stopPropagation){
evt.stopPropagation();
}else{
evt.cancelBubble = true;
}
document.getElementById('tat_tr'+autoComplete_pos).style.backgroundColor = autoComplete_self.autoComplete_bgColor;
autoComplete_pos--;
autoComplete_moveup();
document.getElementById('tat_tr'+autoComplete_pos).style.backgroundColor = autoComplete_self.autoComplete_hColor;
autoComplete_curr.focus();
autoComplete_mouse_on_list = 0;
if (autoComplete_toid) clearTimeout(autoComplete_toid);
if (autoComplete_self.autoComplete_timeOut > 0) autoComplete_toid = setTimeout(function(){autoComplete_mouse_on_list=0;autoComplete_removedisp();},autoComplete_self.autoComplete_timeOut);
}
function autoComplete_mouseclick(evt){
if (!evt) evt = event;
if (!autoComplete_display) return;
autoComplete_mouse_on_list = 0;
autoComplete_pos = this.getAttribute('pos');
autoComplete_penter();
}
function autoComplete_table_focus(){
autoComplete_mouse_on_list = 1;
}
function autoComplete_table_unfocus(){
autoComplete_mouse_on_list = 0;
if (autoComplete_toid) clearTimeout(autoComplete_toid);
if (autoComplete_self.autoComplete_timeOut > 0) autoComplete_toid = setTimeout(function(){autoComplete_mouse_on_list = 0;autoComplete_removedisp();},autoComplete_self.autoComplete_timeOut);
}
function autoComplete_table_highlight(){
autoComplete_mouse_on_list = 1;
document.getElementById('tat_tr'+autoComplete_pos).style.backgroundColor = autoComplete_self.autoComplete_bgColor;
autoComplete_pos = this.getAttribute('pos');
while (autoComplete_pos < autoComplete_rangeu) autoComplete_moveup();
while (autoComplete_pos > autoComplete_ranged) autoComplete_movedown();
document.getElementById('tat_tr'+autoComplete_pos).style.backgroundColor = autoComplete_self.autoComplete_hColor;
if (autoComplete_toid) clearTimeout(autoComplete_toid);
if (autoComplete_self.autoComplete_timeOut > 0) autoComplete_toid = setTimeout(function(){autoComplete_mouse_on_list = 0;autoComplete_removedisp();},autoComplete_self.autoComplete_timeOut);
}
function autoComplete_insertword(a){
if (autoComplete_self.autoComplete_delimiter.length > 0){
str = '';
l=0;
for (i=0;i<autoComplete_delimwords.length;i++){
if (autoComplete_cdelimword == i){
prespace = postspace = '';
gotbreak = false;
for (j=0;j<autoComplete_delimwords[i].length;++j){
if (autoComplete_delimwords[i].charAt(j) != ' '){
gotbreak = true;
break;
}
prespace += ' ';
}
for (j=autoComplete_delimwords[i].length-1;j>=0;--j){
if (autoComplete_delimwords[i].charAt(j) != ' ') break;
postspace += ' ';
}
str += prespace;
str += a;
l = str.length;
if (gotbreak) str += postspace;
}else{
str += autoComplete_delimwords[i];
}
if (i != autoComplete_delimwords.length - 1){
str += autoComplete_delimchar[i];
}
}
if(allowVal == 'allowSingle'){
if(isNaN(a) == true){
var selectedStr = a.split(' ')[0];
autoComplete_curr.value = selectedStr;
obj.focus();
}else{
autoComplete_curr.value = a;
obj.focus();
}
} else if (singleString == 'allStrAllow') {
var removeDuplicate = str.split(",");
removeDuplicate.sort(function(a, b) {
return a - b
});
var finalStr = [removeDuplicate[0]];
for (var i = 1; i < removeDuplicate.length; i++) {
if (removeDuplicate[i - 1] !== removeDuplicate[i])
finalStr.push(removeDuplicate[i]);
}
autoComplete_curr.value = finalStr.toString();
setCaret(autoComplete_curr, l);
} else if(singleString !='' && singleString != 'allStrAllow'){
if(isNaN(a) == true){
var selectedStr = a.split(' ')[0];
autoComplete_curr.value = selectedStr;
obj.focus();
}
else
{
var removeDuplicate = str.split(",");
removeDuplicate.sort(function(a, b) { return a - b });
var finalStr = [removeDuplicate[0]];
for (var i = 1; i < removeDuplicate.length; i++) {
if (removeDuplicate[i - 1] !== removeDuplicate[i])
finalStr.push(removeDuplicate[i]);
}
if(isNaN(autoComplete_curr.value) == true)
autoComplete_curr.value = "";
for(var t=0;t<finalStr.length;t++){
if(isNaN(finalStr[t]) == true){
finalStr.splice(t,1);
}
}
autoComplete_curr.value = finalStr;
setCaret(autoComplete_curr,l);
}
}
}else{
autoComplete_curr.value = a;
}
autoComplete_mouse_on_list = 0;
autoComplete_removedisp();
}
function arr_diff(a1, a2)
{
var a=[], diff=[];
for(var i=0;i<a1.length;i++){
for(var j=0;j<a2.length;j++){
if(a1[i] != a2[j])
diff.push(a2[j]);
}
}
return diff;
}
function autoComplete_penter(){
if (!autoComplete_display) return;
autoComplete_display = false;
var word = '';
var c = 0;
for (var i=0;i<=autoComplete_self.autoComplete_keywords.length;i++){
if (autoComplete_bool[i]) c++;
if (c == autoComplete_pos){
word = autoComplete_self.autoComplete_keywords[i];
break;
}
}
autoComplete_insertword(word);
l = getCaretStart(autoComplete_curr);
}
function autoComplete_removedisp(){
if (autoComplete_mouse_on_list==0){
autoComplete_display = 0;
if (document.getElementById('tat_table')){ document.body.removeChild(document.getElementById('tat_table')); }
if (autoComplete_toid) clearTimeout(autoComplete_toid);
}
}
function autoComplete_keypress(e){
if (autoComplete_caretmove) stopEvent(e);
return !autoComplete_caretmove;
}
function autoComplete_checkkey(evt){
if (!evt) evt = event;
a = evt.keyCode;
caret_pos_start = getCaretStart(autoComplete_curr);
autoComplete_caretmove = 0;
switch (a){
case 38:
autoComplete_goup();
autoComplete_caretmove = 1;
return false;
break;
case 40:
autoComplete_godown();
autoComplete_caretmove = 1;
return false;
break;
case 13: case 9:
if (autoComplete_display){
autoComplete_caretmove = 1;
autoComplete_penter();
return false;
}else{
return true;
}
break;
default:
setTimeout(function(){autoComplete_tocomplete(a)},50);
break;
}
}
function autoComplete_tocomplete(kc){
if((kc==999)&&(autoComplete_curr.value !=""))
return;
if (kc == 38 || kc == 40 || kc == 13) return;
var i;
if (autoComplete_display){
var word = 0;
var c = 0;
for (var i=0;i<=autoComplete_self.autoComplete_keywords.length;i++){
if (autoComplete_bool[i]) c++;
if (c == autoComplete_pos){
word = i;
break;
}
}
autoComplete_pre = word;
}else{ autoComplete_pre = -1};
if (autoComplete_self.autoComplete_delimiter.length > 0){
caret_pos_start = getCaretStart(autoComplete_curr);
caret_pos_end = getCaretEnd(autoComplete_curr);
delim_split = '';
for (i=0;i<autoComplete_self.autoComplete_delimiter.length;i++){
delim_split += autoComplete_self.autoComplete_delimiter[i];
}
delim_split = delim_split.addslashes();
delim_split_rx = new RegExp("(["+delim_split+"])");
c = 0;
autoComplete_delimwords = new Array();
autoComplete_delimwords[0] = '';
for (i=0,j=autoComplete_curr.value.length;i<autoComplete_curr.value.length;i++,j--){
if (autoComplete_curr.value.substr(i,j).search(delim_split_rx) == 0){
ma = autoComplete_curr.value.substr(i,j).match(delim_split_rx);
autoComplete_delimchar[c] = ma[1];
c++;
autoComplete_delimwords[c] = '';
}else{
autoComplete_delimwords[c] += autoComplete_curr.value.charAt(i);
}
}
var l = 0;
autoComplete_cdelimword = -1;
for (i=0;i<autoComplete_delimwords.length;i++){
if (caret_pos_end >= l && caret_pos_end <= l + autoComplete_delimwords[i].length){
autoComplete_cdelimword = i;
}
l+=autoComplete_delimwords[i].length + 1;
}
var ot = autoComplete_delimwords[autoComplete_cdelimword].trim();
var t = autoComplete_delimwords[autoComplete_cdelimword].addslashes().trim();
}else{
var ot = autoComplete_curr.value;
var t = autoComplete_curr.value.addslashes();
}
if (ot.length == 0){
autoComplete_mouse_on_list = 0;
autoComplete_removedisp();
}
if (ot.length < autoComplete_self.autoComplete_startcheck) return this;
if (autoComplete_self.autoComplete_firstText){
var re = new RegExp("^" + t, "i");
}else{
var re = new RegExp(t, "i");
}
autoComplete_total = 0;
autoComplete_tomake = false;
autoComplete_kwcount = 0;
for (i=0;i<autoComplete_self.autoComplete_keywords.length;i++){
autoComplete_bool[i] = false;
if (re.test(autoComplete_self.autoComplete_keywords[i])){
autoComplete_total++;
autoComplete_bool[i] = true;
autoComplete_kwcount++;
if (autoComplete_pre == i) autoComplete_tomake = true;
}
}
if (autoComplete_toid) clearTimeout(autoComplete_toid);
if (autoComplete_self.autoComplete_timeOut > 0) autoComplete_toid = setTimeout(function(){autoComplete_mouse_on_list = 0;autoComplete_removedisp();},autoComplete_self.autoComplete_timeOut);
autoComplete_generate();
}
return this;
}
function addEvent(obj,event_name,func_name){
if (obj.attachEvent){
obj.attachEvent("on"+event_name, func_name);
}else if(obj.addEventListener){
obj.addEventListener(event_name,func_name,true);
}else{
obj["on"+event_name] = func_name;
}
}
function removeEvent(obj,event_name,func_name){
if (obj.detachEvent){
obj.detachEvent("on"+event_name,func_name);
}else if(obj.removeEventListener){
obj.removeEventListener(event_name,func_name,true);
}else{
obj["on"+event_name] = null;
}
}
function stopEvent(evt){
evt || window.event;
if (evt.stopPropagation){
evt.stopPropagation();
evt.preventDefault();
}else if(typeof evt.cancelBubble != "undefined"){
evt.cancelBubble = true;
evt.returnValue = false;
}
return false;
}
function getElement(evt){
if (window.event){
return window.event.srcElement;
}else{
return evt.currentTarget;
}
}
function getTargetElement(evt){
if (window.event){
return window.event.srcElement;
}else{
return evt.target;
}
}
function stopSelect(obj){
if (typeof obj.onselectstart != 'undefined'){
addEvent(obj,"selectstart",function(){ return false;});
}
}
function getCaretEnd(obj){
if(typeof obj.selectionEnd != "undefined"){
return obj.selectionEnd;
}else if(document.selection&&document.selection.createRange){
var M=document.selection.createRange();
try{
var Lp = M.duplicate();
Lp.moveToElementText(obj);
}catch(e){
var Lp=obj.createTextRange();
}
Lp.setEndPoint("EndToEnd",M);
var rb=Lp.text.length;
if(rb>obj.value.length){
return -1;
}
return rb;
}
}
function getCaretStart(obj){
if(typeof obj.selectionStart != "undefined"){
return obj.selectionStart;
}else if(document.selection&&document.selection.createRange){
var M=document.selection.createRange();
try{
var Lp = M.duplicate();
Lp.moveToElementText(obj);
}catch(e){
var Lp=obj.createTextRange();
}
Lp.setEndPoint("EndToStart",M);
var rb=Lp.text.length;
if(rb>obj.value.length){
return -1;
}
return rb;
}
}
function setCaret(obj,l){
obj.focus();
if (obj.setSelectionRange){
obj.setSelectionRange(l,l);
}else if(obj.createTextRange){
m = obj.createTextRange();
m.moveStart('character',l);
m.collapse();
m.select();
}
}
function setSelection(obj,s,e){
obj.focus();
if (obj.setSelectionRange){
obj.setSelectionRange(s,e);
}else if(obj.createTextRange){
m = obj.createTextRange();
m.moveStart('character',s);
m.moveEnd('character',e);
m.select();
}
}
String.prototype.addslashes = function(){
return this.replace(/(["\\\.\|\[\]\^\*\+\?\$\(\)])/g, '\\$1');
}
String.prototype.trim = function () {
return this.replace(/^\s*(\S*(\s+\S+)*)\s*$/, "$1");
};
function curTop(obj){
toreturn = 0;
while(obj){
toreturn += obj.offsetTop;
obj = obj.offsetParent;
}
return toreturn;
}
function curLeft(obj){
toreturn = 0;
while(obj){
toreturn += obj.offsetLeft;
obj = obj.offsetParent;
}
return toreturn;
}
function isNumber(a) {
return typeof a == 'number' && isFinite(a);
}
function replaceHTML(obj,text){
while(el = obj.childNodes[0]){
obj.removeChild(el);
};
obj.appendChild(document.createTextNode(text));
}
this.clickTriggerHandler = function(element) {
if (document.createEvent) {
var evt = document.createEvent("MouseEvents");
evt.initEvent("click", true, true );
return !element.dispatchEvent(evt);
} else {
element.click();
}
}
this.getSingleArrDiff = function(fromArr,toArr) {
var retArray = new Array();
if(!(fromArr instanceof Array) || !(toArr instanceof Array))
return null;
if(fromArr == null)
return null;
for(var i=0;i<fromArr.length;i++) {
if(this.getArrayElePosition(toArr,fromArr[i]) == -1) {
retArray.push(fromArr[i]);
}
}
return retArray;
}
this.getArrayElePosition = function(arr,elem) {
for(var i=0;i<arr.length;i++) {
if(arr[i] == elem)
return i;
}
return -1;
}
this.arrayIndexOf = function(elt) {
var len = this.length >>> 0;
var from = Number(arguments[1]) || 0;
from = (from < 0) ? Math.ceil(from) : Math.floor(from);
if (from < 0)
from += len;
for (; from < len; from++) {
if (from in this &&
this[from] === elt)
return from;
}
return -1;
}
this.findSelectedIndexValue = function(dropdownId) {
var selectId = document.getElementById(dropdownId);
return selectId.options[selectId.selectedIndex].attributes['value'].nodeValue;
}
this.htmlDecode = function(value) {
if (value) {
return $('<p />').html(value).text();
} else {
return '';
}
}
this.compareIPv6Addr_IPv6Gateway = function(ipaddr,gateway) {
var sarray = ipaddr.split("/");
str_ip = sarray[0].toUpperCase();
str_pref = sarray[1];
var str_gatewayip = gateway;
var num_pref = parseInt(str_pref);
var errorMsg = "";
var val_ip = this.expandIPv6Address(str_ip);
if (val_ip == "") {
errorMsg = "Cannot Parse IP Address :"+str_ip;
}
var val_gatewayip = this.expandIPv6Address(str_gatewayip);
if (val_gatewayip.toLowerCase() == val_ip.toLowerCase()) {
errorMsg = "IP address "+str_ip.toLowerCase()+" and Gateway "+gateway.toLowerCase()+" cannot be same";
}
var str_bits_gateway = this.getbits(val_gatewayip);
var have_host = false;
for (var i = num_pref; i < 129; i++){
if (str_bits_gateway.charAt(i) != "0")
have_host = true;
}
if (have_host == false) {
errorMsg = "Invalid Gateway: Does not have host part";
}
return errorMsg;
}
this.validateIPv6WithLinkLocal = function(ipaddress){
var sarray = ipaddress.split("/");
var str_ip = sarray[0].toUpperCase();
var expandIpaddress = this.expandIPv6Address(str_ip);
var str_bits_ipAdd = this.getbits(expandIpaddress);
var local_range = this.expandIPv6Address("fe80::");
var npref=10;
var str_bits_local = this.getbits(local_range);
for (var i = 0; i < npref; i++) {
if (str_bits_ipAdd.charAt(i) != str_bits_local.charAt(i)){
var isLinkLocal = "";
break;
}else{
var isLinkLocal = "IP Address is part of Link local address";
}
}
return isLinkLocal;
}
this.getbits = function(expanded_address) {
var bits_t = "";
var bits="";
var words_array = expanded_address.split(":");
for (var i = 0; i < 8; i++){
bits_t = parseInt(words_array[i], 16).toString(2);
for (var j = 0; j < 16 - bits_t.length; j++)
bits += "0";
bits += bits_t;
}
return bits;
}
this.expandIPv6Address = function(address) {
var fullAddress = "";
var expandedAddress = "";
var validGroupCount = 8;
var validGroupSize = 4;
if (address.indexOf("::") == -1)
fullAddress = address;
else
{
var sides = address.split("::");
var groupsPresent = 0;
for (var i = 0; i < sides.length; i++) {
groupsPresent += sides[i].split(":").length;
}
fullAddress += sides[0] + ":";
for (var i = 0; i < validGroupCount - groupsPresent; i++) {
fullAddress += "0000:";
}
fullAddress += sides[1];
}
var groups = fullAddress.split(":");
for (var i = 0; i < validGroupCount; i++) {
while (groups[i].length < validGroupSize) {
groups[i] = "0" + groups[i];
}
expandedAddress += (i != validGroupCount - 1) ? groups[i] + ":" : groups[i];
}
return expandedAddress;
}
}
WebUtil = new WebUtil ();
try
{
WebUtil.xmlRpc = JsxwXmlRpc.createXMLHttpRequest ();
}
catch (e)
{
WebUtil.xmlRpc = null;
alert ("Can't create XMLHttpRequest object: \nReason: " +
(e.message ? e.message : ""));
}
function refreshSession(instObj) {
function sessionException(obj) {
this.id       = obj["caller"];
this.message  = obj["msg"];
this.callerFn = obj["caller"];
this.where    = obj["where"] ? obj["where"] : "dont_know";
}
sessionException.prototype.toString = function() {
var _err = "Exception at "+this.callerFn+"(): "+this.message;
return _err;
}
this.instObj = instObj;
this.init = function(isInfinite, maxLoop, refreshRate) {
this.timer = {"id":null, "value":30000};
if(refreshRate != null && !isNaN(parseInt(refreshRate)) && isFinite(refreshRate)) {
this.timer["value"] = refreshRate;
}
this._MAX_LOOP = maxLoop ? maxLoop : 15;
this._INFINITE = (isInfinite == null) ? false : isInfinite;
this.xmlHttp = JsxwXmlRpc.createXMLHttpRequest();
this.counter = 1;
}
this.isTimerStarted = function() {
return (this.timer["id"] == null && this.counter == 1 ? false : true);
}
this.startTimer = function(cont) {
var _fnPtr = this.instObj+".go()";
if(this.timer["id"] == null) {
this.timer["id"] = window.setTimeout(_fnPtr, this.timer["value"]);
} else if(this.timer["id"] != null && cont) {
this.timer["id"] = window.setTimeout(_fnPtr, this.timer["value"]);
} else {
throw new sessionException({"msg":"Cannot start timer",
"caller":"startTimer",
"where":{"id":"wizard", "url":""}
}
);
}
}
this.handler = function() {
this.counter += 1;
this.refreshUiSession();
if(this.counter == -1 || this.counter > this._MAX_LOOP) {
this.stopTimer();
} else {
this.startTimer(true);
this.recycleTimerCounter();
}
}
this.stopTimer = function(isForce) {
if(isForce) {
this.counter = -1;
}
if(this.timer["id"] != null) {
window.clearTimeout(this.timer["id"]);
this.timer["id"] = null;
this.counter = 1;
} else {
throw new sessionException({"msg":"Cannot stop timer",
"caller":"stopTimer",
"where":{"id":"wizard", "url":""}
}
);
}
}
this.recycleTimerCounter = function() {
if(this._INFINITE == false) {
return;
} else {
if(this.counter >= (this._MAX_LOOP - 1)) {
this.counter = 0;
}
}
return;
}
this.refreshUiSession = function() {
var _msg = "", _url = "/screens/wms/wms.cgi?opcode=heart-beat";
try {
this.xmlHttp.open("GET", _url, false);
this.xmlHttp.send(null);
} catch(e) {
this.setErrorHandler(e);
}
try {
if(this.xmlHttp.responseXML == null) {
throw new sessionException({"msg":"Network resource is not available",
"caller":"refreshUiSession",
"where":{"id":"wizard", "url":""}
}
);
} else {
if((_msg = WebUtil.isError(this.xmlHttp.responseXML)) == "not logged on") {
throw new sessionException({"msg":"The current session is invalid",
"caller":"refreshUiSession",
"where":{"id":"wizard", "url":""}
}
);
}
}
} catch(e) {
this.setErrorHandler(e);
}
}
this.setErrorHandler = function(e) {
this.stopTimer(true);
switch(e.where["id"]) {
case "wizard":
if(SetupWizard instanceof Object) {
SetupWizard.errmsg(e);
}
break;
default:
;
break;
}
}
this.go = function() {
try {
if(this.timer === 0) {
throw new sessionException({"msg":"Internal error",
"caller":"go",
"where":{"id":"wizard", "url":""}
}
);
} else {
this.handler();
}
} catch(e) {
this.setErrorHandler(e);
}
}
}
function dynamicList(parentObj, objName, listId, inputId, initObj) {
this.DynamicList = new Array();
this.pobj = parentObj+"."+objName;
this.inputId = (inputId) ? inputId : "myInput";
this.listId  = (listId) ? listId : "myList";
this.initObj = initObj;
this.buildList = function() {
var str = "";
str = "<table class='datatable'><tbody>";
str += "<tr><td><select name='"+this.listId+"' size='5' multiple>";
for(key in this.DynamicList)
str += "<option value='"+this.DynamicList[key].value+"'>"+this.DynamicList[key].label+"</option>";
str += "</select>";
str += "</tbody></table>";
return str;
}
this.returnList = function(debugOn) {
if(debugOn) {
var str = "";
var dlist = this.DynamicList;
var counter = 0;
for(key in dlist) {
str += "\n["+ counter++ +"] Label: "+dlist[key].label +" [value: "+dlist[key].value+"]\n";
str += "Flags: .justAdded: "+dlist[key].justAdded+" ::: .deleted: "+dlist[key].deleted;
str += "\n=== === === === === === === === === ===";
}
return str;
}
return this.DynamicList;
}
this.buildInput = function(id) {
var str = "";
str = "<select name='"+this.inputId+"'>";
str += "<option value='cert1'>Cert 1</option>";
str += "<option value='cert2'>Cert 2</option>";
str += "<option value='cert3'>Cert 3</option>";
str += "<option value='cert4'>Cert 4</option>";
str += "<option value='cert5'>Cert 5</option>";
str += "<option value='cert6'>Cert 6</option>";
str += "<option value='cert7'>Cert 7</option>";
str += "<option value='cert8'>Cert 8</option>";
str += "<option value='cert9'>Cert 9</option>";
str += "<option value='cert10'>cert10</option>";
str += "</select>";
return str;
}
this.getDataToInsert = function() {
var vm = document.getElementsByName(this.inputId)[0];
return new Array(vm.options[vm.selectedIndex].text, vm.options[vm.selectedIndex].value);
}
this.addToList = function(mode, datastr) {
var label = "";
var value = "";
if(!mode) {
var iArray = this.getDataToInsert();
label = iArray[0];
value = iArray[1];
} else {
label = datastr;
value = datastr;
}
if(!this.DynamicList[value] || this.DynamicList[value].deleted) {
this.DynamicList[value] = new Object();
this.DynamicList[value].value = value;
this.DynamicList[value].label = (label) ? label : value;
this.DynamicList[value].justAdded = (!mode) ? true : false;
this.DynamicList[value].deleted = false;
if(!mode) {
var vm = document.getElementsByName(this.listId)[0];
vm[vm.options.length] = new Option(this.DynamicList[value].label, this.DynamicList[value].value);
}
} else {
alert("Entry "+((label)?label:value)+" is already in the list!");
}
}
this.delFromList = function() {
var vm = document.getElementsByName(this.listId)[0];
var dList = this.DynamicList;
for(var a=vm.selectedIndex; a<vm.options.length; a++) {
if(vm.options[a].selected) {
var selValue = vm.options[a].value;
if(dList[selValue]) {
dList[selValue].deleted = true;
dList[selValue].justAdded = (dList[selValue].justAdded) ? dList[selValue].justAdded : false;
}
}
}
vm.options.length = 0;
for(key in this.DynamicList) {
if(!this.DynamicList[key].deleted) {
vm[vm.options.length] = new Option(this.DynamicList[key].label, this.DynamicList[key].value);
}
}
}
this.show = function() {
var str = "";
str = "<table class='datatable' style='width:160px'><tbody>";
str += "<tr><td rowspan='3'>"+this.buildList()+"</td>";
str += "<td><input type='button' class='button' name='delbutton' style='width:100px' value=' >> Delete ' name='delInput' onClick='"+this.pobj+".delFromList()' /></td>";
str += "<td rowspan='2'>&nbsp;</td></tr>";
str += "<tr><td>&nbsp;</td></tr>";
str += "<tr><td><input type='button' name='addbutton' class='button' style='width:100px' value=' << Add ' name='addInput' onClick='"+this.pobj+".addToList()' /></td>";
str += "<td>"+this.buildInput()+"</td></tr>";
str += "</tbody></table>";
return str;
}
this.init = function() {
if(this.initObj) {
for(var i=0; i<this.initObj.length; i++) {
this.addToList(true, this.initObj[i]);
}
}
}
this.init();
}
function Expandable( id, clickstr, labelstr, isExpanded)
{
this.id = id;
this.clickstr = clickstr;
this.labelstr = labelstr;
this.images = new Array("/images/expand.gif", "/images/contract.gif");
this.helps = new Array("Click to show profile detail", "Click to hide profile detail");
this.display = new Array("none","inline");
this.state = (isExpanded)?1:0;
this.show = function(vm) {
var buf = "";
buf += "<table width=100% class='datatable'>";
buf += "<tr align=left><td width='20' height='13'>";
buf += "<img id='"+this.id+"-img' ";
buf += "src='"+this.images[this.state]+"'";
buf += " width=13 height=13 border=0";
buf += " onClick=\""+this.clickstr+"; return false;\"";
buf += " onkeypress=\""+this.clickstr+"; return false;\"";
buf += ">";
buf += "</td>";
buf += "<td>"+this.labelstr+"</td>";
buf += "</tr>";
buf += "</table>";
buf += "<div id="+this.id+" style='display:none'></div>";
if (vm) {
vm.innerHTML = buf;
}
else
return buf;
}
this.update = function(content) {
var img = document.getElementById(this.id + "-img");
if(img) img.src = this.images[this.state];
var exparea = document.getElementById(this.id);
if (content)
exparea.innerHTML=content;
else
exparea.innerHTML="";
exparea.style.display=this.display[this.state];
}
this.expand = function(content) {
this.state = 1;
this.update(content);
}
this.collapse = function() {
this.state = 0;
this.update();
}
}
function TreeExpandable( id, clickstr, labelstr, isExpanded, isImage ) {
this.id = id;
this.clickstr = clickstr;
this.labelstr = labelstr;
this.images = new Array("/images/t_collapse.gif", "/images/t_open.gif",
"/images/menu_corner.gif", "/images/menu_tee.gif", "/images/menu_bar.gif", "/images/t_single.gif");
this.display = new Array("none", "inline");
this.state = (isExpanded) ? 1 : 0;
this.isImg = (isImage == null ) ? true : isImage;
this.detailstate = 0;
this.subItem = new Array();
this.show = function( vm ) {
var buf = "";
buf += "<table width=97% border='0' cellspacing='0' cellpadding='0'>";
buf += "<tr><td align='center' style='border-bottom:0px;width:10%'>";
if( this.isImg ) {
buf += "<img id='"+this.id+"-img' ";
buf += "src='"+this.images[this.state]+"'";
buf += " border=0";
buf += " onClick=\""+this.clickstr+"; return false;\"";
buf += " onkeypress=\""+this.clickstr+"; return false;\"";
buf += ">";
} else {
buf += "<img id='"+this.id+"-img' ";
buf += "src='"+this.images[5]+"'";
buf += " border=0";
buf += " onClick=\""+this.clickstr+"; return false;\"";
buf += " onkeypress=\""+this.clickstr+"; return false;\"";
buf += ">";
}
buf += "</td>";
buf += "<td align='left' style='border-bottom:0px'>";
buf += "<a onClick=\""+this.clickstr+"\" style='cursor:pointer'>"+this.labelstr+"</a></td>";
buf += "</tr>";
buf += "<tr><td colspan='2' style='border-bottom:0px'><div id="+this.id+" style='display:none'></div></td></tr>";
buf += "</table>";
if (vm) {
vm.innerHTML = buf;
}
else
return buf;
}
this.addLeaf = function( labelstr, onclickstr ) {
var sLength = this.subItem.length;
this.subItem[sLength] = new Object();
this.subItem[sLength].labelstr = labelstr;
this.subItem[sLength].onclickstr = (onclickstr != null ) ? onclickstr : "";
}
this.constructTree = function() {
var str = "";
str = "<table border='0' rules='none' cellspacing='0' cellpadding='0' width='100%'><tbody>";
for( var i=0; i<this.subItem.length; i++ ) {
var imgId = (i==(this.subItem.length-1)) ? 2 : 3;
str += "<tr><td width='10%' align='left' valign='top' style='border-bottom:0px'>";
str += "<img src='"+this.images[imgId]+"'></td><td wrap style='border-bottom:0px'>";
str += "<a onClick=\""+this.subItem[i].onclickstr+"\" style='cursor:pointer'>"+this.subItem[i].labelstr+"</a>";
str += "</td></tr>";
}
str += "</tbody></table>";
return str;
}
this.update = function(content) {
var img = document.getElementById(this.id + "-img");
if( img ) img.src = this.images[this.state];
var exparea = document.getElementById(this.id);
if (content)
exparea.innerHTML=content;
else
exparea.innerHTML="";
exparea.style.display=this.display[this.state];
}
this.expand = function() {
this.state = 1;
var content = this.constructTree();
this.update(content);
}
this.collapse = function() {
this.state = 0;
this.update();
}
this.toggle = function() {
if( this.state == 0 )
this.expand();
else
this.collapse();
}
}
TreeExpandable.prototype = new Expandable;
function PopupHelper() {
this.oldborder = null;
this.oldeborderwidth = null;
this.flashtimes = null;
this.flashPopup = function() {
var vm=document.getElementById("popup");
if(!vm) {
return;
}
if(this.flashtimes <= 0) {
this.flashtimes = null;
if(this.oldborder) {
vm.style.borderColor = this.oldborder;
vm.style.borderWidth = this.oldborderwidth;
}
return;
}
if(this.oldborder == null) {
this.oldborder = vm.style.borderColor;
this.oldborderwidth = vm.style.borderWidth;
vm.style.borderWidth= "3px";
} else {
vm.style.borderColor = this.oldborder;
vm.style.borderWidth = this.oldborderwidth;
this.oldborder = null;
this.oldborderwidth = null;
}
this.flashtimes -= 1;
setTimeout("PopupHelper.flashPopup()", 250);
}
this.close = function() {
var popup = document.getElementById("popup");
if(!popup) {
return;
}
popup.close();
}
this.origtop = null;
this.origleft = null;
this.ensureVisibility = function() {
var popup = document.getElementById("popup");
var body = document.getElementsByTagName("body")[0];
if(!popup || !body) {
return;
}
var width = body.offsetLeft+body.offsetWidth;
var height = body.offsetTop+body.offsetHeight;
if(!this.origtop) {
this.origtop = popup.offsetTop;
this.origleft = popup.offsetLeft;
}
if(this.origleft + popup.offsetWidth > width) {
var left = width - popup.offsetWidth;
if(left < 0) {
left = 0;
}
popup.style.left = left;
} else {
popup.style.left = this.origleft;
}
if(height == 0) {
return;
}
if(this.origtop + popup.offsetHeight > height) {
var top = height - popup.offsetHeight;
if(top < 0) {
top = 0;
}
popup.style.top = top;
} else {
popup.style.top = this.origtop;
}
}
}
PopupHelper = new PopupHelper();
function PopupWin (name, modal) {
this.name="popup";
if (name) this.name=name;
this.modal = modal;
this.content="";
this.position = "absolute";
this.zIndex = "500";
this.backgroundColor = "#fff";
this.borderwidth="1px";
this.bordercolor="#fff #68a4cc #68a4cc #fff";
this.div = document.getElementById(this.name);
this.bg = document.getElementById(this.name+"-bg");
this.shim = document.getElementById(this.name+"-shim");
this.init = function () {
if (this.shim==null) {
this.shim = document.createElement("iframe");
this.shim.setAttribute("id", this.name+"-shim");
this.shim.setAttribute("scrolling", "no");
this.shim.setAttribute("src", "/screens/switch/dummy.html");
this.shim.setAttribute("frameborder", "0");
this.shim.style.position = this.position;
this.shim.style.zIndex = this.zIndex-2;
this.shim.style.left = 0;
this.shim.style.top = 0;
this.shim.style.width = "1px";
this.shim.style.height = "1px";
this.shim.style.display = "none";
this.shim.style.filter='alpha(style=0, opacity=0)';
this.shim.style.MozOpacity='0';
document.body.appendChild(this.shim);
}
if (this.div==null) {
this.div = document.createElement('span');
this.div.setAttribute("id", this.name);
this.div.style.position = this.position;
this.div.style.zIndex = this.zIndex;
this.div.style.backgroundColor = this.backgroundColor;
this.div.style.borderWidth= this.borderwidth;
this.div.style.borderColor=this.bordercolor;
this.div.style.display = "none";
document.body.appendChild(this.div);
}
if (this.modal && this.bg==null) {
this.bg = document.createElement('div');
this.bg.setAttribute("id", this.name+"-bg");
this.bg.style.position = this.position;
this.bg.style.zIndex = this.zIndex-1;
this.bg.style.display = "none";
this.bg.style.left = 0;
this.bg.style.top = 0;
this.bg.style.backgroundColor = "#779";
this.bg.style.width = document.body.clientWidth;
this.bg.style.height = '600px';
this.bg.style.filter='alpha(style=0, opacity=0)';
this.bg.style.MozOpacity='0';
this.bg.style.border= "0px";
this.bg.onclick = function(elt) {
if(PopupHelper.flashtimes) {
return;
}
PopupHelper.flashtimes = 6;
PopupHelper.flashPopup();
}
document.body.appendChild(this.bg);
}
}
this.showContent = function () {
return this.content;
}
this.show = function (x, y, z) {
if (this.div==null || this.shim==null || (this.modal && this.bg))
this.init();
var tableHTML = this.showContent();
this.div.style.display='none';
this.div.innerHTML = tableHTML;
this.div.style.position="absolute";
PopupHelper.origleft = null;
PopupHelper.origtop = null;
this.div.style.left = x;
this.div.style.top = y;
if (z) this.div.style.zIndex = z;
this.div.style.display='block';
if (this.modal && this.bg) {
if (document.height) {
this.bg.style.width = document.width;
this.bg.style.height = document.height;
} else if (document.body) {
this.bg.style.width = document.body.clientWidth;
this.bg.style.height = document.body.clientHeight;
}
}
if (this.shim) {
this.shim.style.display='block';
}
}
this.close = function () {
if (this.div)
this.div.parentNode.removeChild(this.div);
if (this.bg)
this.bg.parentNode.removeChild(this.bg);
if (this.shim)
this.shim.parentNode.removeChild(this.shim);
}
}
function TableAdapter (name, tblobj) {
this.name = name;
this.evtHandler = null;
this.tblObj=tblobj;
this.tid=tblobj.tableObj.id;
this.selectedRow = -1;
this.tbl=null;
this.ignoreheaderclick = true;
this.selectedColor="ccccee";
this.unselectedColor="ffffff";
this.popupdiv = new PopupWin();
this.popupdiv.modal=true;
this.isDisable = false;
this.newMode = false;
this.init = function () {
this.tbl=document.getElementById(this.tid);
this.isDisable = false;
this.selectedRow = -1;
var tbody=WebUtil.getChildNodes(this.tbl)[0];
var rows=WebUtil.getChildNodes(tbody);
for (var i=0; i<rows.length; i++) {
rows[i].onclick=new Function (this.name+".onclick(this)");
}
this.popupdiv.init();
if(this.tblObj.disableCompsOnEdit!=null && this.newMode==false) {
for(var i=0;i<this.tblObj.disableCompsOnEdit.length;i++) {
var comp = document.getElementById(this.tblObj.disableCompsOnEdit[i]);
if(comp) comp.disabled = false;
}
}
}
this.onclick = function (elt) {
if (this.isDisable)
return;
var prevRow = this.selectedRow;
var rows=WebUtil.getChildNodes(elt.parentNode);
if (elt.firstChild.tagName=="TH")
return;
for (var i=0; i<rows.length; i++) {
if (rows[i]==elt) {
if (this.selectedRow==i && !this.tblObj.evtHandler.inlineEdit)
this.selectedRow=-1;
else
this.selectedRow=i;
}
}
if (this.selectedRow>=0) {
elt.style.backgroundColor=this.selectedColor;
}
if(this.tblObj.disableCompsOnEdit!=null && this.newMode==false) {
for(var i=0;i<this.tblObj.disableCompsOnEdit.length;i++) {
var comp = document.getElementById(this.tblObj.disableCompsOnEdit[i]);
if(comp) comp.disabled = true;
}
}
if (this.tblObj.evtHandler.onSelectRow)
this.tblObj.evtHandler.onSelectRow(this.tid, this.selectedRow);
}
this.clearSelection = function () {
if (this.selectedRow<0)
return;
var tbody=WebUtil.getChildNodes(this.tbl)[0];
var rows=WebUtil.getChildNodes(tbody);
var elt=rows[this.selectedRow];
elt.style.backgroundColor=this.unselectedColor;
this.selectedRow=-1;
}
this.getSelectedIndex = function () {
return this.selectedRow;
}
this.setSelectedIndex = function (rindex) {
if (this.isDisable)
return;
var tbody=WebUtil.getChildNodes(this.tbl)[0];
var rows=WebUtil.getChildNodes(tbody);
if (rindex > rows.length)
this.selectedRow=-1;
else
this.selectedRow = rindex;
for (var i=0; i<rows.length; i++) {
var elt=rows[i];
elt.style.backgroundColor=this.unselectedColor;
}
if (this.selectedRow>=0 && this.selectedRow<rows.length) {
var elt=rows[this.selectedRow];
elt.style.backgroundColor=this.selectedColor;
}
}
}
function lightTableObj( id, switchRole, headerArr, flagArr, handlerArr, addableArr, dataArr, evtHandler, headerWidth ) {
this.tableObj         = new Object();
this.tableObj.header  = new Array();
this.tableObj.flags   = new Array();
this.tableObj.handler = new Array();
this.tableObj.deleted = new Array();
this.tableObj.inserted = new Array();
this.tableObj.showContent = null;
this.tableObj.id      = WebUtil.rSpace( id );
this.tableObj.header  = headerArr;
this.tableObj.flags   = flagArr;
this.tableObj.handler = handlerArr;
this.tableObj.addable = addableArr;
this.tableObj.switchRole = switchRole;
this.tableObj.btnArray = new Array( " Add ", " Cancel ", " Edit ", " View ", " Delete ", " New ", " &#9650 ", " &#9660 " );
this.tableObj.odataArr = dataArr;
this.tableObj.dataArr = new Array();
this.tableObj.dflags=new Array();
this.tableObj.headerWidth = headerWidth;
this.tableObj.tabletitle = null;
this.tableObj.iswizard = false;
this.tableObj.isfixedwidth = false;
this.disableCompsOnEdit = null;
for (var i=0; i<dataArr.length; i++) {
this.tableObj.dataArr[i]=new Array();
for (keys in dataArr[i]) {
this.tableObj.dataArr[i][keys] = dataArr[i][keys];
}
this.tableObj.dataArr[i].rowId = i;
this.tableObj.dflags[i]=0;
}
this.tableObj.colWidth = this.tableObj.header.length;
if( this.tableObj.switchRole || this.tableObj.flags['role'] || this.tableObj.flags['actions'] )
this.tableObj.colWidth += 1;
this.tableObj.actionCol = ( this.tableObj.colWidth > this.tableObj.header.length ) ? true : false;
this.tableObj.tableHeight = 0;
this.tableObj.tableWidth = 0;
this.evtHandler = (evtHandler)?evtHandler:tableEvtHandler;
this.colWidth = this.tableObj.colWidth;
this.spacerwidth=10;
this.evtHandler.init( WebUtil.rSpace( id ), headerArr, addableArr, handlerArr, this.tableObj.colWidth, this.tableObj.toSortList, this.tableObj.headerWidth );
this.evtHandler.handlerObj[WebUtil.rSpace(id)].parent = this.tableObj;
this.getData = function() {
return this.tableObj.dataArr;
}
this.getOldData = function() {
return this.tableObj.odataArr;
}
this.compareRow = function (row1, row2) {
for (i in row1) {
if (i=="rowId") continue;
if (row1[i]!=row2[i]) {
return false;
}
}
return true;
}
this.addRow = function (addAtTop) {
var rowData = new Array();
header = this.tableObj.header;
for (var i=0; i<header.length; i++) {
var cname = "txt_"+this.tableObj.id+"_"+WebUtil.rSpace(header[i]);
var vm = document.getElementsByName(cname)[0];
if (vm) {
if(vm.type == 'checkbox') {
var imgStr = "<img src='/images/checkmark.jpg' border='0' />"
rowData[header[i]]=vm.checked?imgStr:"";
} else {
rowData[header[i]]=vm.value;
}
} else {
rowData[header[i]]="";
}
}
this.tableObj.inserted[this.tableObj.inserted.length]=rowData;
rowData.rowId = this.tableObj.dflags.length;
this.tableObj.dflags[rowData.rowId] = 1;
if (addAtTop) {
this.tableObj.dataArr=(new Array(rowData)).concat(this.tableObj.dataArr);
} else {
this.tableObj.dataArr[this.tableObj.dataArr.length]=rowData;
}
}
this.updateRow = function (index) {
var rowData = new Array();
header = this.tableObj.header;
for (var i=0; i<header.length; i++) {
var cname = "txt_"+this.tableObj.id+"_"+WebUtil.rSpace(header[i]);
var vm = document.getElementsByName(cname)[0];
if (vm) {
var vmAttr = vm.getAttribute("type");
if(vmAttr && vmAttr == "checkbox") {
var imgStr = "<img src='/images/checkmark.jpg' border='0' />"
rowData[header[i]]=vm.checked?imgStr:"";
} else {
rowData[header[i]]=vm.value;
}
}
}
rowData.rowId = this.tableObj.dataArr[index].rowId;
if (this.tableObj.dflags[rowData.rowId]==0)
this.tableObj.dflags[rowData.rowId]=2;
this.tableObj.dataArr[index]=rowData;
}
this.delRow = function (index) {
var deleted = this.tableObj.dataArr.splice(index,1);
this.tableObj.deleted = this.tableObj.deleted.concat(deleted);
for (var i=0; i<deleted.length; i++) {
if (this.tableObj.dflags[deleted[i].rowId]==0)
this.tableObj.dflags[deleted[i].rowId]=3;
else if (this.tableObj.dflags[deleted[i].rowId]==1)
this.tableObj.dflags.splice(deleted[i].rowId, 1);
}
}
this.getFlags = function() {
return this.tableObj.dflags;
}
this.moveup = function (index) {
if (index<1)
return;
senior = this.tableObj.dataArr[index-1];
junior = this.tableObj.dataArr[index];
this.tableObj.dataArr.splice(index, 1, senior)
this.tableObj.dataArr.splice(index-1, 1, junior);
return;
}
this.movedn = function (index) {
if (index>=(this.tableObj.dataArr.length-1))
return;
senior = this.tableObj.dataArr[index];
junior = this.tableObj.dataArr[index+1];
this.tableObj.dataArr.splice(index, 1, junior)
this.tableObj.dataArr.splice(index+1, 1, senior);
return;
}
this.getDeleted = function () {
return this.tableObj.deleted;
}
this.getInserted = function () {
return this.tableObj.inserted;
}
this.rendercellData = function (wSize, str, cssText)
{
var junkFault = 5;
var textLabel = document.getElementById("uxTextLabel");
if(textLabel==null)
{
textLabel = document.createElement("<span>");
textLabel.id = "uxTextLabel";
document.body.appendChild(textLabel);
}
textLabel.innerHTML = str;
if (cssText) {
textLabel.style.cssText = cssText;
}
textLabel.style.visibility = "hidden";
textLabel.style.position = "absolute";
textLabel.style.whiteSpace = "nowrap";
if(textLabel.offsetWidth>=(wSize - junkFault))
{
textLabel.innerHTML = "..."+textLabel.innerHTML
while(textLabel.offsetWidth >=(wSize-junkFault))
{
textLabel.innerHTML = textLabel.innerHTML.substr(0,textLabel.innerHTML.length-1);
if (textLabel.innerHTML.length==0)
break;
}
var retString = textLabel.innerHTML.substr(3,textLabel.innerHTML.length-3)+"...";
return retString;
}else if (str == "")
return '--';
else
return str;
}
this.hideifempty = function(actionifempty) {
var tbl = document.getElementById(this.tableObj.id + "_tbldiv");
if(!tbl) {
return false;
}
if(this.tableObj.dataArr && this.tableObj.dataArr.length == 0) {
tbl.style.cssText = "visibility:hidden";
return true;
} else {
tbl.style.cssText = "visibility:visible";
return false;
}
}
this.show = function(div) {
var tableHTML = "";
tableHTML += "<div id='" + this.tableObj.id + "_tbldiv'><table ";
tableHTML += (this.tableObj.isfixedwidth?" ":" width=100% ") + " cellspacing=0 " + (this.tableObj.iswizard?"cellpadding=0":"") + "><tr><td>";
if(this.tableObj.tabletitle) {
tableHTML += "<table " + (this.tableObj.isfixedwidth?" ":" width=100% ") + " class='wizdatatable' cellspacing=0 cellpadding=0><th height='17px' style='background-color:#bbcfe7'>";
tableHTML += this.tableObj.tabletitle + "</th></table>";
}
tableHTML += "<table class='" + (this.tableObj.iswizard?"wizdatatable":"datatable") + "' width=100% " + (this.tableObj.iswizard?"cellpadding=0 cellspacing=0":"") + "><tbody>";
var dataLength = this.tableObj.dataArr.length;
var tblwidth = 0;
var wdth = 0;
for( var hIndex = 0; hIndex < this.tableObj.header.length; hIndex++ ) {
tableHTML += "<th id='" + this.tableObj.id + "_hdr_" + hIndex + "' width='";
if (this.tableObj.headerWidth) {
tableHTML += this.tableObj.headerWidth[hIndex]+"px'";
tblwidth += parseInt(this.tableObj.headerWidth[hIndex]);
} else {
tableHTML += (100/this.colWidth)+"%'";
}
tableHTML += ">";
tableHTML += this.tableObj.header[hIndex]+"</th>";
}
if( this.tableObj.actionCol )
tableHTML += "<th width='"+(100/this.colWidth)+"%'>Actions</th>";
if (this.tableObj.tableHeight > 0 && dataLength >= this.tableObj.tableHeight)
tableHTML += "<th width='"+this.spacerwidth+"px'></th>";
tableHTML += "</tr></table></td></tr><tr><td>";
if (tblwidth > 0)
this.tableObj.tableWidth = tblwidth;
if (this.tableObj.tableHeight > 0) {
tableHTML += "<div id='"+this.tableObj.id+"_tbldatadiv' style='height:"+(this.tableObj.tableHeight*16)+"px;";
tableHTML += "width:100%;";
tableHTML += "overflow:auto;'";
tableHTML += (this.tableObj.iswizard?"class='wizdatatable'":"") + ">";
}
if (div==null) {
tableHTML += this.showTableData();
}
if (this.tableObj.tableHeight > 0)
tableHTML += "</div>";
tableHTML += "</td></tr></table>";
if( this.tableObj.flags['add'] && this.tableObj.switchRole.toLowerCase() == 'master' ) {
tableHTML += "<div id='"+ this.tableObj.id +"_btndiv'>" + this.Btn( 5, "onAddNewRow(\""+this.tableObj.id+"\", \""+this.tableObj.header[0]+"\","+this.evtHandler.name+")" ) + "</div>";
} else {
tableHTML += "<div id='"+ this.tableObj.id +"_btndiv'></div>";
}
tableHTML += "<div id='"+ this.tableObj.id +"_div'></div>";
tableHTML += "</div>";
if (div) {
div.innerHTML=tableHTML;
div=document.getElementById(this.tableObj.id+"_tbldatadiv");
this.showTableData(div)
} else {
return tableHTML;
}
}
this.showTableData = function (div) {
var tableHTML  ="";
var zebraClass ="";
if ( this.tableObj && this.tableObj.id == "logServer" || this.tableObj.id == "Tracking_Interface" || this.tableObj.id == "Tracking_VLAN" || this.tableObj.id == "debugLog" || this.tableObj.id == "upgrade_target_tbl") {
zebraClass = "zebrastrip" ;
}
tableHTML += "<table id='"+this.tableObj.id+"' class='" + (this.tableObj.iswizard?"wizdatatable":"datatable "+ zebraClass) + "'";
tableHTML += (this.tableObj.isfixedwidth?" ":" width=100% ") + (this.tableObj.iswizard?"cellpadding=0 cellspacing=0":"") + "><tbody>";
var dataLength = this.tableObj.dataArr.length;
for( var index = 0; index < dataLength; index++ ) {
tableHTML += "<tr>";
for( var subIndex = 0; subIndex < this.tableObj.header.length; subIndex++ ) {
tableHTML += "<td width='";
var hdrWidth=0;
if (this.tableObj.headerWidth) {
hdrWidth=this.tableObj.headerWidth[subIndex];
if (div) {
var tblhdr= document.getElementById(this.tableObj.id + "_hdr_" + subIndex);
hdrWidth=tblhdr.offsetWidth;
}
tableHTML += hdrWidth+"px'";
} else {
tableHTML += (100/this.colWidth)+"%'";;
}
if(this.tableObj.showContent == null) {
var cellstr= this.tableObj.dataArr[index][this.tableObj.header[subIndex]];
if(this.evtHandler && this.evtHandler.coltype && this.evtHandler.coltype[subIndex] == 'Checkbox') {
if(cellstr && cellstr.length > 0 && cellstr != ' ' && cellstr != '&nbsp;') {
tableHTML += "><img src='/images/checkmark.jpg' border='0' /></td>";
} else {
tableHTML += ">&nbsp;</td>";
}
} else {
if (hdrWidth) {
cellstr= this.rendercellData(hdrWidth, this.tableObj.dataArr[index][this.tableObj.header[subIndex]]);
}
if (cellstr && cellstr.substring(cellstr.length-3)=="...") {
tableHTML += " onmouseover='Util.ShowToolTip(event, \""+this.tableObj.dataArr[index][this.tableObj.header[subIndex]]+"\")' onMouseout='Util.HideToolTip(event)'";
}
tableHTML += ">";
tableHTML += (cellstr+"</td>");
}
} else {
if (this.tableObj.headerWidth) {
tableHTML += "px'>";
} else {
tableHTML += "%'>";
}
var contentval = this.tableObj.showContent[subIndex] ? this.tableObj.dataArr[index][this.tableObj.header[subIndex]] : "******";
tableHTML += contentval+"</td>";
}
}
if( this.tableObj.actionCol ) {
tableHTML += "<td>";
var modifyHandler = ( this.tableObj.handler['modify'] != null ) ? this.tableObj.handler['modify'] : "";
var deleteHandler = ( this.tableObj.handler['delete'] != null ) ? this.tableObj.handler['delete'] : "";
var moveUpHandler = ( this.tableObj.handler['moveup'] != null ) ? this.tableObj.handler['moveup'] : "";
var moveDnHandler = ( this.tableObj.handler['movedn'] != null ) ? this.tableObj.handler['movedn'] : "";
if( this.tableObj.switchRole.toLowerCase() == 'master' ) {
if( this.tableObj.flags['modify'] ) {
tableHTML += this.Btn( 2, modifyHandler+"("+index+")" ) + "&nbsp;"
}
if( this.tableObj.flags['delete'] )
tableHTML += this.Btn( 4, deleteHandler+"("+index+")" ) + "&nbsp;";
if( this.tableObj.flags['moveup'] )
tableHTML += this.Btn( 6, moveUpHandler+"("+index+")" ) + "&nbsp;";
if( this.tableObj.flags['movedn'] )
tableHTML += this.Btn( 7, moveDnHandler+"("+index+")" ) + "&nbsp;";
} else {
if( this.tableObj.flags['modify'] )
tableHTML += this.Btn( 3, modifyHandler+"("+index+")" );
}
tableHTML += "</td>";
}
tableHTML += "</tr>";
}
tableHTML += "</tbody>";
tableHTML += "</table>";
if (div) {
div.innerHTML = tableHTML;
} else {
return tableHTML;
}
}
onAddNewRow = function( divId, txtName, evtHandler ) {
var txtFieldName = "txt_"+divId+"_"+WebUtil.rSpace( txtName );
if (evtHandler.inlineMode) {
evtHandler.addNewRow( divId );
} else  {
var vm = document.getElementById( (divId+"_div") );
vm.innerHTML = evtHandler.addNewRow( divId );
vm.style.display = 'block';
}
if(evtHandler.sortList) evtHandler.sortTblOptions(divId);
evtHandler.postAddNewRow(txtFieldName, divId, "add");
}
onModifyNewRow = function( divId, txtName, evtHandler, idx ) {
var txtFieldName = "txt_"+divId+"_"+WebUtil.rSpace( txtName );
evtHandler.modifyNewRow( divId, idx );
evtHandler.postAddNewRow(txtFieldName, divId, "modify");
}
onCancelNewRow = function( divId, evtHandler ) {
var vm = document.getElementById( (divId+"_btndiv") );
var val = evtHandler.cancelNewRow( divId );
if(val) {
vm.innerHTML = val;
vm.style.display = 'block';
} else {
vm.style.display = 'none';
}
var vm = document.getElementById( (divId+"_div") );
vm.innerHTML = "";
vm.style.display = 'none';
var tbladp = null;
if (SetupWizard.currPanelFunc.tbladps)
tbladp = SetupWizard.currPanelFunc.tbladps[divId];
if (tbladp==null) {
tbladp = SetupWizard.currPanelFunc.tbladp;
}
if (tbladp && !evtHandler.inlineEdit) {
var index = tbladp.getSelectedIndex();
if (evtHandler.onSelectRow)
evtHandler.onSelectRow(divId, index);
}
}
this.Btn = function( mode, handler ) {
var btnHTML  = "<input type='button' class='button' value='" + this.tableObj.btnArray[mode] + "' onClick='" + handler + "' />";
return btnHTML;
}
}
function tableEventHandler(name) {
this.name = name;
this.inlineMode = false;
this.handlerObj = new Array();
this.init = function( id, headerArr, addableArr, handlerArr, colWidth, sortlist, headerWidth) {
this.handlerObj[id] = new Object();
this.handlerObj[id].header   = new Array();
this.handlerObj[id].addable  = new Array();
this.handlerObj[id].handler  = new Array();
this.handlerObj[id].id       = id;
this.handlerObj[id].colWidth = colWidth;
this.handlerObj[id].headerWidth = headerWidth;
this.handlerObj[id].header   = headerArr;
this.handlerObj[id].addable  = addableArr;
this.handlerObj[id].handler  = handlerArr;
this.handlerObj[id].parent   = null;
}
this.addNewRow = function( id ) {
var vm = document.getElementById( (divId+"_div") );
var iHTML = "";
var iHandler = this.handlerObj[id];
iHTML += "<table class='datatable'><tbody><tr>";
for( var newIndex = 0; newIndex < iHandler.header.length; newIndex++ ) {
iHTML += "<td width='"+(100/iHandler.colWidth)+"%'>";
iHTML += ( iHandler.addable[newIndex] ) ? "<input type='text' name='txt_"+iHandler.id+"_"+WebUtil.rSpace( iHandler.header[newIndex] )+"' />" : '&nbsp;';
iHTML += "</td>";
}
iHTML += "<td width='"+(100/iHandler.colWidth)+"%'><input type='button' class='button' value=' Add ' ";
iHTML += "onClick='";
iHTML += ( iHandler.handler['add'] != null ) ? iHandler.handler['add']+"()" : "";
iHTML += "' /> &nbsp; ";
iHTML += "<input type='button' class='button' value=' Cancel ' onClick='onCancelNewRow(\""+iHandler.id+"\","+this.name+")' />";
iHTML += "</td></tr></tbody></table>";
vm.innerHTML = iHTML;
vm.style.display = 'block';
}
this.modifyNewRow = function( id, index ) {
var vm = document.getElementById( (divId+"_div") );
var iHTML = "";
var iHandler = this.handlerObj[id];
iHTML += "<table class='datatable'><tbody><tr>";
for( var newIndex = 0; newIndex < iHandler.header.length; newIndex++ ) {
iHTML += "<td width='"+(100/iHandler.colWidth)+"%'>";
iHTML += ( iHandler.addable[newIndex] ) ? "<input type='text' name='txt_"+iHandler.id+"_"+WebUtil.rSpace( iHandler.header[newIndex] )+"' />" : '&nbsp;';
iHTML += "</td>";
}
iHTML += "<td width='"+(100/iHandler.colWidth)+"%'><input type='button' class='button' value=' Update ' ";
iHTML += "onClick='";
iHTML += ( iHandler.handler['modify'] != null ) ? iHandler.handler['modify']+"()" : "";
iHTML += "' /> &nbsp; ";
iHTML += "<input type='button' class='button' value=' Cancel ' onClick='onCancelNewRow(\""+iHandler.id+"\","+this.name+")' />";
iHTML += "</td></tr></tbody></table>";
vm.innerHTML = iHTML;
vm.style.display = 'block';
}
this.postAddNewRow = function(txtFieldName, divId, op) {
document.getElementsByName(txtFieldName)[0].select();
}
this.cancelNewRow = function( id ) {
var iHTML = "";
if(this.handlerObj[id].handler['add'])
iHTML += "<input type='button' class='button' value=' New ' onClick='onAddNewRow(\""+this.handlerObj[id].id+"\",\""+this.handlerObj[id].header[0]+"\","+this.name+")' />";
return iHTML;
}
this.sortTblOptions = function(id) {
var selections = document.getElementsByTagName("select");
var availSel   = new Array();
for(var i=0; i<selections.length; i++) {
availSel[selections[i].name] = document.getElementsByName(selections[i].name)[0];
}
for(key in this.sortList) {
if(availSel[key]) {
WebUtil.sortOptions(availSel[key]);
}
}
}
}
tableEvtHandler = new tableEventHandler("tableEvtHandler");
function ApUtil() {
this.createCmd = function( filterObj ) {
var cmd = "show ap database long";
if( filterObj.fStatus != null )
cmd += " status " + filterObj.fStatus.toLowerCase();
if( filterObj.fGroup != null )
if( filterObj.fGroup != "any" )
cmd += " group \"" + filterObj.fGroup + "\"";
if( filterObj.fStart != null )
cmd += " start " + filterObj.fStart;
if( filterObj.fUnprov != null )
cmd += " " + filterObj.fUnprov.toLowerCase();
if( filterObj.fSortVal != null ) {
cmd += " sort-by " + filterObj.fSortVal.toLowerCase();
cmd += " sort-direction " + filterObj.fSortDir.toLowerCase();
}
if( filterObj.fPage != null )
cmd += " page " + filterObj.fPage;
return cmd;
}
this.getApActiveNode = function(type) {
if(!type) type = "access-point";
var cmd = "show ap active type "+type;
var xDoc = WebUtil.execXml(WebUtil.execCommandContextXml+"?"+cmd);
var dataNode = (xDoc) ? WebUtil.getResult(xDoc) : null;
var error = "";
if((error = WebUtil.isError(dataNode))) {
return null;
}
return dataNode;
}
this.getApGroup = function(id) {
var startId  = (!id) ? 0 : id;
var cmd      = "show profile-list ap-group start "+startId;
var xDoc     = WebUtil.execXml( WebUtil.execCommandContextXml + "?" + cmd );
var dataNode = null;
var apGroup  = new Array();
if( xDoc != null )
dataNode = WebUtil.getResult( xDoc );
if( WebUtil.isError( dataNode ) ) {
return apGroup;
}
var result = dataNode.getElementsByTagName('r');
var mcount = dataNode.getElementsByTagName("mdt")[0];
if(mcount)
apGroup = this.getApGroup(mcount.firstChild.nodeValue);
for( var i=1; i< result.length; i++ ) {
var aLength = apGroup.length;
apGroup[aLength] = new Object();
apGroup[aLength].name   = result[i].childNodes[0].childNodes[0].nodeValue;
apGroup[aLength].status = ( result[i].childNodes[1].hasChildNodes() ) ? result[i].childNodes[1].childNodes[0].nodeValue : "";
}
return apGroup;
}
this.getApTable = function( modeStatus ) {
var cmdFilter = new Object();
if( modeStatus != null )
cmdFilter.fStatus = modeStatus;
var cmd      = this.createCmd( cmdFilter );
var xDoc     = WebUtil.execXml( WebUtil.execCommandContextXml + "?" + cmd );
var dataNode = null;
var dataObj  = new Object();
if( xDoc != null )
dataNode = WebUtil.getResult( xDoc );
if( WebUtil.isError( dataNode ) ) {
return;
}
var dNode = dataNode.getElementsByTagName('data');
dataObj = this.getApObj( dataNode );
for( var x=0; x<dNode.length; x++ ) {
if( dNode[x].attributes[0].nodeValue.toLowerCase().match("total aps") != null )
dataObj.totalAPs = dNode[x].childNodes[0].nodeValue;
}
return dataObj;
}
this.getApObj = function( dataNode ) {
var apList   = new Array();
var resNode = dataNode.getElementsByTagName('r');
for( var i=1; i<resNode.length; i++ ) {
var aLength = apList.length;
apList[aLength] = new Object();
apList[aLength].name     = ( resNode[i].childNodes[0].hasChildNodes() ) ? resNode[i].childNodes[0].childNodes[0].nodeValue : "";
apList[aLength].apgroup  = ( resNode[i].childNodes[1].hasChildNodes() ) ? resNode[i].childNodes[1].childNodes[0].nodeValue : "";
apList[aLength].aptype   = ( resNode[i].childNodes[2].hasChildNodes() ) ? resNode[i].childNodes[2].childNodes[0].nodeValue : "";
apList[aLength].ipaddr   = ( resNode[i].childNodes[3].hasChildNodes() ) ? resNode[i].childNodes[3].childNodes[0].nodeValue : "";
apList[aLength].status   = ( resNode[i].childNodes[4].hasChildNodes() ) ? resNode[i].childNodes[4].childNodes[0].nodeValue : "";
apList[aLength].flags    = ( resNode[i].childNodes[5].hasChildNodes() ) ? resNode[i].childNodes[5].childNodes[0].nodeValue : "";
if( WebUtil.isMaster("boolean") ) {
apList[aLength].switchip = ( resNode[i].childNodes[6].hasChildNodes() ) ? resNode[i].childNodes[6].childNodes[0].nodeValue : "";
apList[aLength].standbyip = ( resNode[i].childNodes[7].hasChildNodes() ) ? resNode[i].childNodes[7].childNodes[0].nodeValue : "";
apList[aLength].macaddr  = ( resNode[i].childNodes[8].hasChildNodes() ) ? resNode[i].childNodes[8].childNodes[0].nodeValue : "";
apList[aLength].serialno = ( resNode[i].childNodes[9].hasChildNodes() ) ? resNode[i].childNodes[9].childNodes[0].nodeValue : "";
if(oem_shortname.toLowerCase() == 'dell') {
apList[aLength].servicetag = ( resNode[i].childNodes[10].hasChildNodes() ) ? resNode[i].childNodes[10].childNodes[0].nodeValue : "";
apList[aLength].portslot = ( resNode[i].childNodes[11].hasChildNodes() ) ? resNode[i].childNodes[11].childNodes[0].nodeValue : "";
apList[aLength].fqln     = ( resNode[i].childNodes[12].hasChildNodes() ) ? resNode[i].childNodes[12].childNodes[0].nodeValue : "";
}else{
apList[aLength].portslot = ( resNode[i].childNodes[10].hasChildNodes() ) ? resNode[i].childNodes[10].childNodes[0].nodeValue : "";
apList[aLength].fqln     = ( resNode[i].childNodes[11].hasChildNodes() ) ? resNode[i].childNodes[11].childNodes[0].nodeValue : "";
}
} else {
apList[aLength].macaddr  = ( resNode[i].childNodes[8].hasChildNodes() ) ? resNode[i].childNodes[8].childNodes[0].nodeValue : "";
apList[aLength].serialno = ( resNode[i].childNodes[9].hasChildNodes() ) ? resNode[i].childNodes[9].childNodes[0].nodeValue : "";
if(oem_shortname.toLowerCase() == 'dell') {
apList[aLength].servicetag = ( resNode[i].childNodes[10].hasChildNodes() ) ? resNode[i].childNodes[10].childNodes[0].nodeValue : "";
apList[aLength].portslot = ( resNode[i].childNodes[11].hasChildNodes() ) ? resNode[i].childNodes[11].childNodes[0].nodeValue : "";
apList[aLength].fqln     = ( resNode[i].childNodes[12].hasChildNodes() ) ? resNode[i].childNodes[12].childNodes[0].nodeValue : "";
}else{
apList[aLength].portslot = ( resNode[i].childNodes[10].hasChildNodes() ) ? resNode[i].childNodes[10].childNodes[0].nodeValue : "";
apList[aLength].fqln     = ( resNode[i].childNodes[11].hasChildNodes() ) ? resNode[i].childNodes[11].childNodes[0].nodeValue : "";
}
}
}
return apList;
}
this.getAll = function( modeStatus ) {
var apStatus = null;
if( modeStatus != null && ( modeStatus.toLowerCase() == "up" || modeStatus.toLowerCase() == "down" ) )
apStatus = modeStatus.toLowerCase();
var apList = this.getApTable( apStatus );
return apList;
}
this.toMacAddress=function(address)
{
var str0=address.substr(0,2);
var str1=address.substr(2,2);
var str2=address.substr(4,2);
var str3=address.substr(6,2);
var str4=address.substr(8,2);
var str5=address.substr(10,2);
return str0+":"+str1+":"+str2+":"+str3+":"+str4+":"+str5;
}
this.show = function( apList ) {
if( apList == null ) return "";
var strHtml = "";
strHtml = "<table><tbody>";
strHtml += "<th>Name</th><th>AP Group</th><th>AP Type</th><th>IP Address</th><th>Status</th>";
for( var i=0; i<apList.length; i++ ) {
strHtml += "<tr><td>"+apList[i].name+"</td>";
strHtml += "<td>"+apList[i].apgroup+"</td>";
strHtml += "<td>"+apList[i].aptype+"</td>";
strHtml += "<td>"+apList[i].ipaddr+"</td>";
strHtml += "<td>"+apList[i].status+"</td></tr>";
}
strHtml += "</tbody></table>";
return strHtml;
}
this.filterOutputBy = function( filterObj ) {
var cmd = this.createCmd( filterObj );
var xDoc     = WebUtil.execXml( WebUtil.execCommandContextXml + "?" + cmd );
var dataNode = null;
var dataObj  = new Object();
var isFlagNd = false;
if( xDoc != null )
dataNode = WebUtil.getResult( xDoc );
if( WebUtil.isError( dataNode ) ) {
return;
}
var dNode = dataNode.getElementsByTagName('data');
dataObj = this.getApObj( dataNode );
for( var x=0; x<dNode.length; x++ ) {
var dNodeStr = dNode[x].hasChildNodes() ? dNode[x].firstChild.nodeValue : "";
if( dNode[x].attributes[0].nodeValue.toLowerCase().match("total aps") != null )
dataObj.totalAPs = dNode[x].childNodes[0].nodeValue;
else if(dNodeStr.match(new RegExp("Flags: (.*)"))) {
dataObj.flagsLegend = RegExp.$1;
isFlagNd = true;
} else {
dataObj.flagsLegend += "; " + dNodeStr;
isFlagNd = false;
}
}
return dataObj;
}
this.searchListFor = function( keyword, keyvalue, apList ) {
var retList = new Array();
if( apList == null ) {
apList = this.getAll();
}
for( var i=0; i<apList.length; i++ ) {
var searchKey = apList[i][keyword];
if( searchKey.match( keyvalue ) != null || searchKey == keyvalue )
retList[retList.length] = apList[i];
}
return retList;
}
this.getBssTable = function(apIpaddr) {
var cmd = "show ap bss-table ip-addr "+apIpaddr;
var xDoc = WebUtil.execXml(WebUtil.execCommandContextXml+"?"+cmd);
var node = (xDoc) ? WebUtil.getResult(xDoc) : null;
var rows = node.getElementsByTagName("r");
var obj = new Array();
for(var i=0; i<rows.length; i++) {
var str = rows[i].childNodes;
var bssid   = str[0].hasChildNodes() ? str[0].firstChild.nodeValue : "";
var essid   = str[1].hasChildNodes() ? str[1].firstChild.nodeValue : "";
var sp      = str[2].hasChildNodes() ? str[2].firstChild.nodeValue : "";
var ipaddr  = str[3].hasChildNodes() ? str[3].firstChild.nodeValue : "";
var phytype = str[4].hasChildNodes() ? str[4].firstChild.nodeValue : "";
var aptype  = str[5].hasChildNodes() ? str[5].firstChild.nodeValue : "";
var chpwr   = str[6].hasChildNodes() ? str[6].firstChild.nodeValue : "";
var nocl    = str[7].hasChildNodes() ? str[7].firstChild.nodeValue : "";
var apname  = str[8].hasChildNodes() ? str[8].firstChild.nodeValue : "";
var intts   = str[9].hasChildNodes() ? str[9].firstChild.nodeValue : "";
var tott    = str[10].hasChildNodes() ? str[10].firstChild.nodeValue : "";
var mtu     = str[11].hasChildNodes() ? str[11].firstChild.nodeValue : "";
var aclst   = str[12].hasChildNodes() ? str[12].firstChild.nodeValue : "";
obj[obj.length] = new apBssTable(bssid, essid, sp, ipaddr, phytype, aptype, chpwr, nocl, apname, intts, tott, mtu, aclst);
}
return obj;
}
this.createMeshCmd = function(obj) {
var cmd = "show ap mesh";
if(obj.mActive) {
cmd += " active";
} else if(obj.mTopology) {
cmd += " topology";
}
if(obj.mDomain)
cmd += " "+obj.mDomain;
if(obj.mPage)
cmd += " page "+obj.mPage;
if(obj.mStart != null)
cmd += " start "+obj.mStart;
return cmd;
}
this.getApMesh = function(sObj, type, start, page, total) {
if(start == null)
start = 0;
var dataObj = new Array();
var fObj = new Object();
if(type == "active")
fObj.mActive = true;
else
fObj.mTopology = true;
var cmd = this.createMeshCmd(fObj);
var xDoc = WebUtil.execXml(WebUtil.execCommandContextXml+"?"+cmd);
var node = (xDoc) ? WebUtil.getResult(xDoc) : null;
var tableNode = node.getElementsByTagName("t");
var dataNode = node.getElementsByTagName("data");
for(var i=0; i<dataNode.length; i++) {
var str = dataNode[i].hasChildNodes() ? dataNode[i].firstChild.nodeValue : "";
if(JsspCore.trim(dataNode[i].attributes[0].nodeValue) == "Total APs")
var mTotal = parseInt(str);
}
if(fObj.mActive)
dataObj = this.extractMeshActiveData(tableNode, sObj);
else if(fObj.mTopology)
dataObj = this.extractMeshTopologyData(tableNode);
return dataObj;
}
this.extractMeshActiveData = function(tableNode, sObj) {
if(!sObj)
var sObj = new Object();
var obj = new Array();
for(var j=0; j<tableNode.length; j++) {
var rows = tableNode[j].getElementsByTagName("r");
for(var i=1; i<rows.length; i++) {
var str     = rows[i].childNodes;
var mName   = str[0].hasChildNodes() ? str[0].firstChild.nodeValue : "";
var mGroup  = str[1].hasChildNodes() ? str[1].firstChild.nodeValue : "";
var mIpAddr = str[2].hasChildNodes() ? str[2].firstChild.nodeValue : "";
var mBssid  = str[3].hasChildNodes() ? str[3].firstChild.nodeValue : "";
var mBandChPwr = str[4].hasChildNodes() ? str[4].firstChild.nodeValue : "";
var mMtu    = str[5].hasChildNodes() ? str[5].firstChild.nodeValue : "";
var mEnet01 = str[6].hasChildNodes() ? str[6].firstChild.nodeValue : "";
var mRole   = str[7].hasChildNodes() ? str[7].firstChild.nodeValue : "";
var mParent = str[8].hasChildNodes() ? str[8].firstChild.nodeValue : "";
var mChild  = str[9].hasChildNodes() ? str[9].firstChild.nodeValue : "";
var mApType = str[10].hasChildNodes() ? str[10].firstChild.nodeValue : "";
var mUptime = str[11].hasChildNodes() ? str[11].firstChild.nodeValue : "";
if(sObj.sName && sObj.sName.length > 0 && mName.match(sObj.sName) == null) continue;
if(sObj.sGroup && sObj.sGroup.toLowerCase() != "any" && sObj.sGroup!=mGroup) continue;
if(sObj.sIpaddr && sObj.sIpaddr.length > 0 && !sObj.sIpaddr.match(mIpAddr)) continue;
if(sObj.sRole && sObj.sRole.toLowerCase() != "any" && sObj.sRole!=mRole) continue;
obj[obj.length] = new apMesh(mName, mGroup, mIpAddr, mBssid, mBandChPwr, mMtu, mEnet01, mRole, mParent, mChild, mApType, mUptime);
}
}
return obj;
}
this.extractMeshTopologyData = function(tableNode) {
var obj = new Array();
for(var j=0; j<tableNode.length; j++) {
var mesh_dom_name = tableNode[j].getAttribute("tn").match(new RegExp("Mesh Cluster Name: (.*)"));
var rows = tableNode[j].getElementsByTagName("r");
for(var i=1; i<rows.length; i++) {
var str = rows[i].childNodes;
var name = str[0].hasChildNodes() ? str[0].firstChild.nodeValue : "";
var role = str[1].hasChildNodes() ? str[1].firstChild.nodeValue : "";
var parent = str[2].hasChildNodes() ? str[2].firstChild.nodeValue : "";
var pathcost = str[3].hasChildNodes() ? str[3].firstChild.nodeValue : "";
var nodecost = str[4].hasChildNodes() ? str[4].firstChild.nodeValue : "";
var linkcost = str[5].hasChildNodes() ? str[5].firstChild.nodeValue : "";
var hopcount = str[6].hasChildNodes() ? str[6].firstChild.nodeValue : "";
var linkquality = str[7].hasChildNodes() ? str[7].firstChild.nodeValue : "";
var txrx     = str[8].hasChildNodes() ? str[8].firstChild.nodeValue : "";
var lastupdate = str[9].hasChildNodes() ? str[9].firstChild.nodeValue : "";
var uplinkage  = str[10].hasChildNodes() ? str[10].firstChild.nodeValue : "";
var nochild = str[11].hasChildNodes() ? str[11].firstChild.nodeValue : "";
var key = name+"_"+role;
if(!obj[key])
obj[key] = new apMeshTopology(mesh_dom_name[1], name, role, parent, pathcost, nodecost, linkcost, hopcount, linkquality, txrx, lastupdate, uplinkage, nochild);
}
}
return obj;
}
this.getMeshDetail = function(needle, haystack) {
if(!haystack)
haystack = this.getApMesh(null, "active");
for(var i=0; i<haystack.length; i++) {
if(haystack[i].apname == needle)
return haystack[i];
}
return null;
}
this.collectApStatus = function(ip) {
var cmd = "show ap monitor debug status ip-addr "+ip;
var xDoc = WebUtil.execXml(WebUtil.execCommandContextXml+"?"+cmd);
var node = (xDoc) ? WebUtil.getResult(xDoc) : null;
var obj  = new Array();
var tableNode = node.getElementsByTagName("t");
for(var i=0; i<tableNode.length; i++) {
var tableAttr = JsspCore.trim(tableNode[i].getAttribute("tn"));
if(tableAttr == "WLAN Interface") {
obj.wlanInt = this.xWlanInterface(tableNode[i]);
} else if(tableAttr == "Wired Interface") {
obj.wiredInt = this.xWiredInterface(tableNode[i]);
} else if(tableAttr == "Global Counters") {
obj.globalCounter = this.xGlobalCounters(tableNode[i]);
} else if(tableAttr == "Data Structures") {
obj.dataStruct = this.xDataStruct(tableNode[i]);
} else if(tableAttr == "Other Parameters") {
obj.otherParam = this.xOtherParam(tableNode[i]);
}
}
return obj;
}
this.xWlanInterface = function(node) {
var obj  = new Array();
var rows = node.getElementsByTagName("r");
for(var i=0; i<rows.length; i++) {
var str = rows[i].childNodes;
var bssid = str[0] && str[0].hasChildNodes() ? str[0].firstChild.nodeValue : "";
var scan  = str[1] && str[1].hasChildNodes() ? str[1].firstChild.nodeValue : "";
var monitor = str[2] && str[2].hasChildNodes() ? str[2].firstChild.nodeValue : "";
var probeType = str[3] && str[3].hasChildNodes() ? str[3].firstChild.nodeValue : "";
var phyType = str[4] && str[4].hasChildNodes() ? str[4].firstChild.nodeValue : "";
var task    = str[5] && str[5].hasChildNodes() ? str[5].firstChild.nodeValue : "";
var channel = str[6] && str[6].hasChildNodes() ? str[6].firstChild.nodeValue : "";
var pkts    = str[7] && str[7].hasChildNodes() ? str[7].firstChild.nodeValue : "";
var pollreq = str[8] && str[8].hasChildNodes() ? str[8].firstChild.nodeValue : "";
obj[obj.length] = new wlanInterface(bssid, scan, monitor, probeType, phyType, task, channel, pkts, pollreq);
}
return obj;
}
this.xWiredInterface = function(node) {
var obj = new Array();
var rows = node.getElementsByTagName("r");
for(var i=0; i<rows.length; i++) {
var str = rows[i].childNodes;
var oLen = obj.length;
obj[oLen]        = new Object();
obj[oLen].mac    = str[0].hasChildNodes() ? str[0].firstChild.nodeValue : "";
obj[oLen].ipaddr = str[1].hasChildNodes() ? str[1].firstChild.nodeValue : "";
obj[oLen].gwIp  = str[2].hasChildNodes() ? str[2].firstChild.nodeValue : "";
obj[oLen].gwMac = str[3].hasChildNodes() ? str[3].firstChild.nodeValue : "";
obj[oLen].status = str[4].hasChildNodes() ? str[4].firstChild.nodeValue : "";
obj[oLen].pkts   = str[5].hasChildNodes() ? str[5].firstChild.nodeValue : "";
obj[oLen].macs   = str[6].hasChildNodes() ? str[6].firstChild.nodeValue : "";
}
return obj;
}
this.xGlobalCounters = function(node) {
var obj  = new Object();
var rows = node.getElementsByTagName("r");
for(var i=0; i<rows.length; i++) {
var str = rows[i].childNodes;
var key = str[0].hasChildNodes() ? str[0].firstChild.nodeValue : "";
var value = str[1].hasChildNodes() ? str[1].firstChild.nodeValue : "";
if(key == "Packets Read")
obj.packetsRead = value;
else if(key == "Bytes Read")
obj.bytesRead = value;
else if(key == "Num Interrupts")
obj.numInterrupts = value;
else if(key == "Num Buffer Overflows")
obj.numBufferOverflows = value;
else if(key == "Max PPS")
obj.maxPps = value;
else if(key == "Cur PPS")
obj.curPps = value;
else if(key == "Max PPI")
obj.maxPpi = value;
else if(key == "Cur PPI")
obj.curPpi = value;
else if(key == "Uptime")
obj.uptime = value;
else if(key == "AP Name")
obj.apname = value;
else if(key == "AP Type")
obj.aptype = value;
else if(key == "Country Code")
obj.countryCode = value;
}
return obj;
}
this.xDataStruct = function(node) {
var obj = new Array();
var rows = node.getElementsByTagName("r");
for(var i=0; i<rows.length; i++) {
var str = rows[i].childNodes;
var oLen = obj.length;
obj[oLen] = new Object();
obj[oLen].ap = str[0].hasChildNodes() ? str[0].firstChild.nodeValue : "";
obj[oLen].sta = str[1].hasChildNodes() ? str[1].firstChild.nodeValue : "";
obj[oLen].pap = str[2].hasChildNodes() ? str[2].firstChild.nodeValue : "";
obj[oLen].psta = str[3].hasChildNodes() ? str[3].firstChild.nodeValue : "";
obj[oLen].ch  = str[4].hasChildNodes() ? str[4].firstChild.nodeValue : "";
obj[oLen].msgHash = str[5].hasChildNodes() ? str[5].firstChild.nodeValue : "";
obj[oLen].apl = str[6].hasChildNodes() ? str[6].firstChild.nodeValue : "";
}
return obj;
}
this.xOtherParam = function(node) {
var obj = new Object();
var rows = node.getElementsByTagName("r");
for(var i=0; i<rows.length; i++) {
var str = rows[i].childNodes;
var key = str[0].hasChildNodes() ? str[0].firstChild.nodeValue : "";
var value = str[1].hasChildNodes() ? str[1].firstChild.nodeValue : "";
if(key == "WMS on Master")
obj.wmsOnMaster = value;
else if(key == "Stats Update Interval")
obj.statsUpdateInterval = value;
else if(key == "Poll Interval")
obj.pollInterval = value;
}
return obj;
}
this.getApLicenseUsage = function(node) {
if(!node) return new Array();
var dataNode = node.getElementsByTagName("data");
var licObj = new Array();
for(var i=0; i<dataNode.length; i++) {
var attr = JsspCore.trim(dataNode[i].attributes[0].nodeValue);
var str = dataNode[i].hasChildNodes() ? parseInt(dataNode[i].firstChild.nodeValue) : "";
licObj[attr] = str;
}
return licObj;
}
}
ApUtil = new ApUtil();
function apMesh(name, apgroup, ipaddr, bssid, bandchpwr, mtu, enet, role, parent, child, aptype, uptime) {
this.apname  = name;
this.apgroup = apgroup;
this.ipaddr  = ipaddr;
this.bssid   = bssid;
this.bandchpwr = bandchpwr;
this.mtu     = mtu;
this.enet    = enet;
this.role    = role;
this.parent  = parent;
this.child   = child;
this.aptype  = aptype;
this.uptime  = uptime;
}
function apMeshTopology(mesh_dom_name, name, role, parent, pathcost, nodecost, linkcost, hopcount, linkquality, txrx, lastupdate, uplinkage, nochild) {
this.meshdomain = mesh_dom_name;
this.apname = name;
this.role   = role;
this.parent = parent;
this.pathcost = pathcost;
this.nodecost = nodecost;
this.linkcost = linkcost;
this.hopcount = hopcount;
this.linkquality = linkquality;
this.txrx        = txrx;
this.lastupdate  = lastupdate;
this.uplinkage   = uplinkage;
this.nochild = nochild;
}
function wlanInterface(bssid, scan, monitor, probeType, phyType, task, channel, pkts, pollreq) {
this.bssid = bssid;
this.scan  = scan;
this.monitor = monitor;
this.probeType = probeType;
this.phyType = phyType;
this.task  = task;
this.channel = channel;
this.pkts  = pkts;
this.pollreq = pollreq;
}
function apBssTable(bssid, essid, sp, ipaddr, phytype, aptype, chpwr, curcl, apname, ints, tott, mtu, aclst) {
this.bssid = bssid;
this.essid = essid;
this.sp    = sp;
this.ipaddr = ipaddr;
this.phytype = phytype;
this.aptype = aptype;
this.chpwr  = chpwr;
this.curcl  = curcl;
this.apname = apname;
this.ints   = ints;
this.tott   = tott;
this.mtu    = mtu;
this.aclst  = aclst;
}
function scrollable( divArray, pid, isDispHeader ) {
this.noDiv  = divArray.length;
this.dArray = divArray;
this.isDispHeader = (isDispHeader != null ) ? isDispHeader : false;
this.pvm    = (pid == null) ? "tabcontentscontainer" : pid;
this.isVertical = true;
this.isHeader   = false;
this.show = function() {
var str = "";
str += "<table width='100%' class='datatable' style='white-space:normal'><tbody>";
if( this.isVertical ) {
for( var x=0; x<this.noDiv; x++ ) {
if( this.dArray[x].theader != null ) {
str += "<th>"+this.dArray[x].theader+"</th>";
this.isHeader = true;
}
}
str += "<tr>";
for( var i=0; i<this.noDiv; i++ ) {
str += "<td valign='top' id='t_"+this.dArray[i].id+"'";
if (this.dArray[i].width ) {
str += "width='"+this.dArray[i].width+"%'";
}
str += "><div id='"+this.dArray[i].id+"' width='100%'></div></td>";
}
str += "</tr>";
} else {
for( var j=0; j<this.noDiv; j++ )
str += "<tr><td><div id='"+this.dArray[j].id+"'></div></td></tr>";
}
str += "</tbody></table>";
return str;
}
this.setSize = function() {
var headerObj = new Object();
headerObj.ph = document.getElementById('pageheader');
headerObj.gn = document.getElementById('globalnavcontainer');
headerObj.hb = document.getElementById('headerbuttons');
headerObj.gl = document.getElementById('globallinks');
headerObj.height =headerObj.ph.offsetHeight + headerObj.gn.offsetHeight;
var sObj = new Object();
if( typeof( window.innerWidth ) == 'number' ) {
sObj.sWidth = window.innerWidth;
sObj.sHeight = window.innerHeight;
} else if( document.documentElement && ( document.documentElement.clientWidth || document.documentElement.clientHeight ) ) {
sObj.sWidth = document.documentElement.clientWidth;
sObj.sHeight = document.documentElement.clientHeight;
} else if( document.body && ( document.body.clientWidth || document.body.clientHeight ) ) {
sObj.sWidth = document.body.clientWidth;
sObj.sHeight = document.body.clientHeight;
}
var mSubPx = (this.isHeader) ? 250 : 260;
var lSubPx = (this.isHeader) ? 20 : 30;
var maxPx  = (this.isHeader) ? 35 : 25;
var sideVm   = document.getElementById('sidenavcontainer');
var parentVm = document.getElementById(this.pvm);
if( sObj.sHeight > sideVm.offsetHeight )
parentVm.style.height = (sObj.sHeight - headerObj.height - mSubPx) + "px";
else
parentVm.style.height = (sideVm.offsetHeight - lSubPx)+"px";
var maxAllowedHeight = (parentVm.offsetHeight-maxPx);
for( var i=0; i< this.noDiv; i++ ) {
var vm = document.getElementById(this.dArray[i].id);
vm.style.height = maxAllowedHeight+"px";
vm.style.width = "100%";
if( this.dArray[i].isBorder ) {
vm.style.border = "solid 1px #ccc";
if(JsxwUserAgent.isIE()) {
vm.style.overflow = 'auto';
vm.style.overflowX = 'auto';
} else
vm.style.overflow = 'auto';
} else
vm.style.overflow = 'auto';
if( this.dArray[i].content )
vm.innerHTML = this.dArray[i].content;
}
}
}
var selectionCache = new Array();
function BaseSelection()
{
this.name = "";
this.items = null;
this.scmd = "";
this.indexcol = "";
this.ccmd = "";
this.deflt = null;
this.isShown = true;
this.selCacheKey = this.scmd;
this.selDesc = "";
if (selectionCache[this.selCacheKey])
{
this.items = selectionCache[this.selCacheKey];
}
this.init = function ()
{
if (this.items != null)
{
return;
}
this.items = new Array();
var xDocs = WebUtil.execXml(WebUtil.execCommandContextXml + "?" + this.scmd);
var dataNode = WebUtil.getResult(xDocs);
var tbl = null;
if (dataNode != null)
{
if (err = WebUtil.isError(dataNode))
{
alert("Error retrieving " + this.selDesc + ". " + err);
return;
}
tbls = WebUtil.parseCliTable(xDocs);
if (tbls && tbls.length>0)
{
tbl = tbls[0];
}
else
{
alert("Unable to retrieve " + this.selDesc + ".");
return;
}
var index = 0;
if (tbl.th.length == 0 && tbl.rows.length > 0)
{
tbl.th = tbl.rows[0];
var deletedRow = tbl.rows.splice(0, 1);
}
for (var i = 0; i < tbl.th.length; i++)
{
if (tbl.th[i] == this.indexcol)
{
index = i;
break;
}
}
for (var i = 0; i < tbl.rows.length; i++)
{
this.items.push(JsspCore.trim(tbl.rows[i][index]));
}
}
selectionCache[this.selCacheKey] = this.items;
}
this.get = function()
{
return this.items;
}
this.show = function(sval, isdisabled, dtype, area)
{
this.init();
var out = "";
if (isdisabled == null)
{
isdisabled = "";
}
if (!this.isShown)
{
isdisabled += "style='display:none;'";
}
switch (dtype)
{
case "dropdown":
default:
this.items.sort();
out += "<select name='" + this.name + "' " + isdisabled + ">";
if (this.deflt == null)
{
out += "<option value=\"\" >--NONE--</option>";
}
for (var i = 0; i < this.items.length; i++) {
out += "<option value=\"" + WebUtil.htmlText(this.items[i]) + "\" ";
if (this.items[i] == sval)
{
out += "SELECTED";
}
out += ">" + this.items[i] + "</option>";
}
out += "</select>";
}
if (area)
{
var vm = document.getElementsByName(area)[0];
vm.innerHTML = out;
return;
}
return out;
}
this.buildCommand = function(viewonly)
{
var vm = document.getElementsByName(area)[0];
if (vm.selectedIndex > 0)
{
return this.ccmd + " " + vm.options[vm.selectedIndex].value;
}
else
{
if (vm.selectedIndex < 0 || this.deflt == null)
{
return "no " + this.ccmd;
}
else
{
return this.ccmd + " " + vm.options[vm.selectedIndex].value;
}
}
}
}
function RoleSelection(name, rtype)
{
this.name = name;
this.scmd = "show rights";
this.indexcol = "Name";
this.typecol = "Type";
this.rtype=rtype;
this.selCacheKey = this.scmd + ":" + rtype;
this.selDesc = "roles";
this.init = function()
{
if (this.items != null)
{
return;
}
this.items = new Array();
var xDocs = WebUtil.execXml(WebUtil.execCommandContextXml + "?" + this.scmd);
var dataNode = WebUtil.getResult(xDocs);
var tbl = null;
if (dataNode != null)
{
if (err = WebUtil.isError (dataNode))
{
alert("Error retrieving roles" + err);
return;
}
tbls = WebUtil.parseCliTable(xDocs);
if (tbls && tbls.length > 0)
{
tbl = tbls[0];
}
else
{
alert("Unable to retrieve roles");
return;
}
var index = 0;
var index1 = 0;
for (var i = 0; i < tbl.th.length; i++)
{
if (tbl.th[i] == this.indexcol)
{
index = i;
}
else if (tbl.th[i] == this.typecol)
{
index1 = i;
}
}
for (var i = 0; i < tbl.rows.length; i++)
{
if (this.rtype && tbl.rows[i][index1] != this.rtype)
continue;
if(tbl.rows[i][index1].match("not editable"))
continue;
this.items.push(JsspCore.trim(tbl.rows[i][index]));
}
}
selectionCache[this.selCacheKey] = this.items;
}
}
RoleSelection.prototype = new BaseSelection();
function APGroupSelection(name)
{
this.name = name;
this.scmd = "show ap-group";
this.indexcol = "Name";
this.selCacheKey = this.scmd;
this.selDesc = "AP authorization groups";
}
APGroupSelection.prototype = new BaseSelection();
function SelectionHandler() {
this.onClickButton = function (name) {
vm1 = document.getElementsByName(name+"_sel")[0];
vm = document.getElementsByName(name)[0];
if (vm && vm1) {
val = vm1.options[vm1.selectedIndex].value;
if (vm.value && vm.value.length>0 && val!="" && val!="all") {
pattern = vm.value;
if (pattern.toLowerCase()=="all") {
alert("Value "+val+" is already in the list");
return;
}
vlanstr = pattern.split(",");
if (vlanstr) {
for (var i=0; i<vlanstr.length; i++) {
vlanstr2 = vlanstr[i].match(new RegExp("(.*)-(.*)"));
if (vlanstr2) {
for (var j=0; j<vlanstr2.length; j++) {
min=parseInt(vlanstr2[1]);
max=parseInt(vlanstr2[2]);
if (val >= min && val <= max) {
alert("Value "+val+" is already in the list");
return;
}
}
} else {
if (vlanstr[i]==val) {
alert("Value "+val+" is already in the list");
return;
}
}
}
}
val = vm.value + "," + val;
}
vm.value = val;
}
}
this.onClickSingleButton = function (name) {
vm1 = document.getElementsByName(name+"_sel")[0];
vm = document.getElementsByName(name)[0];
if (vm && vm1) {
val = vm1.options[vm1.selectedIndex].value;
vm.value = val;
}
}
this.onClickNameOrIdButton = function(name) {
var vm1 = document.getElementsByName(name+"_sel")[0];
var vm  = document.getElementsByName(name)[0];
var tmp = vm1.options[vm1.selectedIndex].value;
if(tmp.match(/^(\d+)/)) {
if(vm.value.match(/\,/)) {
var ltmp = vm.value.split(",");
for(var xx=0; xx<ltmp.length; xx++) {
if(!ltmp[xx].match(/^\d+$/)) {
vm.value = "";
break;
}
}
} else if(!vm.value.match(/^\d+$/)) {
vm.value = "";
}
val = vm1.options[vm1.selectedIndex].value;
if (vm.value && vm.value.length>0 && val!="" && val!="all") {
pattern = vm.value;
if (pattern.toLowerCase()=="all") {
alert("Value "+val+" is already in the list");
return;
}
vlanstr = pattern.split(",");
if (vlanstr) {
for (var i=0; i<vlanstr.length; i++) {
vlanstr2 = vlanstr[i].match(new RegExp("(.*)-(.*)"));
if (vlanstr2) {
for (var j=0; j<vlanstr2.length; j++) {
min=parseInt(vlanstr2[1]);
max=parseInt(vlanstr2[2]);
if (val >= min && val <= max) {
alert("Value "+val+" is already in the list");
return;
}
}
} else {
if (vlanstr[i]==val) {
alert("Value "+val+" is already in the list");
return;
}
}
}
}
val = vm.value + "," + val;
}
vm.value = val;
} else {
if(vm && vm1) {
val = vm1.options[vm1.selectedIndex].value;
vm.value = val;
}
}
}
}
SelectionHandler = new SelectionHandler();
function VlanSelection (name, rtype) {
this.name = name;
this.items = null;
this.scmd = "show vlan status";
this.indexcol = "VLAN";
this.typecol = "Adminstate";
this.rtype=rtype;
this.ccmd = "";
this.single = false;
this.isAll  = true;
this.isTableMode = true;
this.isListOnly = false;
this.sortFunction = function (a, b) {
return (parseInt(a) - parseInt(b));
}
this.show = function (sval, isdisabled, area, dtype) {
this.init();
var out = "";
if(!sval)
sval = "";
if (isdisabled==null) {
isdisabled="";
}
switch (dtype) {
case "dropdown":
default:
this.items.sort(this.sortFunction);
out += (this.isTableMode) ? "<table cellspacing=0 cellpadding=0><tr><td>" : "";
out += (this.isListOnly) ? "": "<input type='text' "+isdisabled+" name='"+this.name+"' value='"+sval+"'>";
out += (this.isTableMode) ? "</td><td>" : "&nbsp;";
out += (this.isListOnly) ? "": "<input type='button' "+isdisabled+" name='"+this.name+"_but' value='&lt;--' ";
if (this.single) {
out += (this.isListOnly) ? "": "onclick='SelectionHandler.onClickSingleButton(\""+this.name+"\")'>";
} else {
out += (this.isListOnly) ? "": "onclick='SelectionHandler.onClickButton(\""+this.name+"\")'>";
}
out += (this.isTableMode) ? "</td><td>" : "&nbsp;";
out += "<select name='"+this.name+"_sel' "+isdisabled+">";
out += "<option value=\"\"></option>";
for (var i=0; i<this.items.length; i++) {
out += "<option value=\""+JsspCore.sgmlEsc(""+this.items[i])+"\" ";
if (this.items[i]==sval)
out += "SELECTED";
out += ">"+this.items[i]+"</option>";
}
if (!this.single && this.isAll)
out += "<option value=\"all\">ALL</option>";
out += "</select>";
out += (this.isTableMode) ? "</td></tr></table>" : "";
break;
case "VLANList":
this.items.sort(this.sortFunction);
return this;
break;
}
if (area) {
var vm = document.getElementsByName(area)[0];
vm.innerHTML = out;
return;
}
return out;
}
this.showAutoCompleteSection = function (sval,isLable,helpMsg,helpMsgHeading) {
this.init();
return WebUtil.getAutoCompleteHtml(sval,isLable,helpMsg,helpMsgHeading,this.name,this.isListOnly);
}
}
VlanSelection.prototype = new RoleSelection();
function TRangeSelection (name, rtype) {
this.name = name;
this.items = null;
this.scmd = "show time-range summary";
this.indexcol = "Name";
this.typecol = "Type";
this.rtype=rtype;
this.ccmd = "";
}
TRangeSelection.prototype = new RoleSelection();
function RuleSelection (name, rtype) {
this.name = name;
this.items = null;
this.scmd = "show aaa derivation-rules user";
this.indexcol = "Name";
this.typecol = "References";
this.rtype=rtype;
this.ccmd = "";
}
RuleSelection.prototype = new RoleSelection();
function VlanNameOrList(name, rtype) {
this.name = name;
this.items = null;
this.scmd = new Array("show vlan mapping", "show vlan status");
this.indexcol = "Name";
this.rtype = rtype;
this.deflt = null;
this.isShown = true;
this.init = function(isIdList) {
if(this.items != null) return;
var xmlout = new Array();
this.items = new Array();
for(var ix=0; ix<this.scmd.length; ix++) {
var xDoc = WebUtil.execXml(WebUtil.execCommandContextXml+"?"+this.scmd[ix]);
xmlout[ix] = (xDoc) ? WebUtil.getResult(xDoc) : null;
}
this.items = this.createItemList(xmlout, isIdList);
}
this.createItemList = function(o, isIdList) {
var tmp = new Array();
var rowNv = o[0].childNodes[0].getElementsByTagName('r');
var rowv = o[1].childNodes[0].getElementsByTagName('r');
for(var t = 0; t< rowNv.length;t++){
var namedVlan = WebUtil.trimString(rowNv[t].childNodes[0].firstChild.nodeValue);
var namedVlanWithIds = WebUtil.trimString(rowNv[t].childNodes[2].firstChild.nodeValue);
var tl = tmp.length;
var tlabel = namedVlan+" (";
tlabel += namedVlanWithIds+")";
var newStr=JsspCore.sgmlEsc(namedVlan);
var tval  = namedVlan;
if(isIdList) {
tmp.push(newStr);
}
else
tmp[tl] = {"label":tlabel, "value":tval};
}
for(var r = 0; r< rowv.length;r++){
if(isIdList)
tmp.push(rowv[r].childNodes[0].firstChild.nodeValue);
else
tmp.push({"label":rowv[r].childNodes[0].firstChild.nodeValue, "value":rowv[r].childNodes[0].firstChild.nodeValue});
}
return tmp;
}
this.show = function(sval, isdisabled, dtype, area) {
this.init();
var out = "";
if (isdisabled==null) {
isdisabled="";
}
if (!this.isShown) {
isdisabled += "style='display:none;'";
}
switch (dtype) {
case "dropdown":
default:
this.items.sort();
out += "<input type='text' name='" + this.name + "' value='" + sval + "' size='15' />&nbsp;";
out += "<input type='button' name='"+this.name+"_but' value='&lt;--' ";
if(this.single) {
out += "onclick='SelectionHandler.onClickSingleButton(\""+this.name+"\")'>";
} else {
out += "onclick='SelectionHandler.onClickNameOrIdButton(\""+this.name+"\")' />&nbsp;";
}
out += "<select name='"+this.name+"_sel' "+isdisabled+">";
if (this.deflt==null) {
out += "<option value=\"\" >--NONE--</option>";
}
for (var i=0; i<this.items.length; i++) {
out += "<option value=\"" + JsspCore.sgmlEsc(this.items[i]["value"]) + "\" ";
if (this.items[i]["value"]==sval)
out += "SELECTED";
out += ">"+this.items[i]["label"]+"</option>";
}
out += "</select>";
}
if (area) {
var vm = document.getElementsByName(area)[0];
vm.innerHTML = out;
return;
}
return out;
}
this.showAutoCompleteSection = function (sval,isLable,helpMsg,helpMsgHeading) {
this.init();
return WebUtil.getAutoCompleteHtml(sval,isLable,helpMsg,helpMsgHeading,this.name);
}
}
VlanNameOrList.prototype = new RoleSelection();
function VlanNameOrNum(name, rtype) {
this.name = name;
this.items = null;
this.scmd = new Array("show vlan mapping", "show vlan status");
this.indexcol = "Name";
this.rtype = rtype;
this.deflt = null;
this.isShown = true;
this.single = true;
this.vlanpool = false;
this.createItemList = function(o) {
var tmp = new Array();
var rowNv = o[0].childNodes[0].getElementsByTagName('r');
var rowv = o[1].childNodes[0].getElementsByTagName('r');
for(var t = 0; t< rowNv.length;t++){
var namedVlan = WebUtil.trimString(rowNv[t].childNodes[0].firstChild.nodeValue);
var namedVlanWithIds = WebUtil.trimString(rowNv[t].childNodes[2].firstChild.nodeValue);
if(WebUtil.trimString(rowNv[t].childNodes[1].firstChild.nodeValue).match("Enabled") && this.vlanpool  == false) continue;
var tl 		= tmp.length;
var tlabel 	= namedVlan+" (";
tlabel 		+= namedVlanWithIds+")";
var tval 	= namedVlan;
tmp[tl] 	= {"label":tlabel, "value":tval};
}
for(var r = 0; r< rowv.length;r++){
tmp.push({"label":rowv[r].childNodes[0].firstChild.nodeValue, "value":rowv[r].childNodes[0].firstChild.nodeValue});
}
return tmp;
}
this.show = function(sval, isdisabled, dtype, area) {
this.init();
var out = "";
if (isdisabled==null) {
isdisabled="";
}
if (!this.isShown) {
isdisabled += "style='display:none;'";
}
switch (dtype) {
case "aggregate":
out += "<input type='text' name='" + this.name + "' value='" + sval + "' size='15' />&nbsp;";
out += "<input type='button' name='" + this.name + "_but' value='&lt;--' ";
if (this.single) {
out += "onclick='SelectionHandler.onClickSingleButton(\"" + this.name + "\")'>";
} else {
out += "onclick='SelectionHandler.onClickNameOrIdButton(\"" + this.name + "\")' />&nbsp;";
}
case "dropdown":
default:
this.items.sort();
out += "<select name='" + this.name + "_sel' " + isdisabled + ">";
out += "<option value=\"\" ></option>";
for (var i=0; i<this.items.length; i++) {
out += "<option value=\"" + JsspCore.sgmlEsc(this.items[i]["value"]) + "\" ";
if (this.items[i]["value"]==sval)
out += "SELECTED";
out += ">"+this.items[i]["label"]+"</option>";
}
out += "</select>";
}
if (area) {
var vm = document.getElementsByName(area)[0];
vm.innerHTML = out;
return;
}
return out;
}
this.showAutoCompleteSection = function (sval,isLable,helpMsg,helpMsgHeading) {
this.init();
return WebUtil.getAutoCompleteHtml(sval,isLable,helpMsg,helpMsgHeading,this.name);
}
}
VlanNameOrNum.prototype = new VlanNameOrList();
var ImageMgmt = function() {
var initialized = false;
var custom = {"title":true};
var data = [];
function get_data(reinit) {
if(reinit == null && initialized == true) {
return;
}
var xDoc  = WmsHelper.doCliII("imageVersion");
if(xDoc) {
var rows = xDoc.result.split("\n");
try {
var arrKey = "";
for(var i=0; i<rows.length; i++) {
if(rows[i].match(new RegExp(/Partition[\ \t]+: ([0-9]+):([0-9]+) \((.*)\) (.*)/)) || rows[i].match(new RegExp(/Partition[\ \t]+: ([0-9]+):([0-9]+) \((.*)\)/))) {
var devpartition = RegExp.$1;
var partition = RegExp.$2;
var devStr    = RegExp.$3;
var defBoot   = !(RegExp.$4 == "");
arrKey = parseInt(partition);
data[arrKey] = {
devpartition:      devpartition
, partition:       partition
, devStr:          devStr
, defBoot:         defBoot
, softwareVersion: ''
, buildNo:         ''
, label:           ''
, builtDate:       ''
, majVer:          ''
, minVer:          ''
, maiRel:          ''
, patch:           ''
};
} else if(rows[i].match(new RegExp(/Software Version[\ \t]+: (.*)/))) {
data[arrKey].softwareVersion = RegExp.$1;
} else if(rows[i].match(new RegExp(/Build number[\ \t]+: (.*)/))) {
data[arrKey].buildNo = RegExp.$1;
} else if(rows[i].match(new RegExp(/Label[\ \t]+: (.*)/))) {
data[arrKey].label = RegExp.$1;
} else if(rows[i].match(new RegExp(/Built on[\ \t]+: (.*)/))) {
data[arrKey].builtDate = RegExp.$1;
}
}
} catch(e) { }
}
initialized = true;
}
function showImage(divId, custom_obj) {
if(custom_obj != null) {
set_custom(custom_obj);
}
var __Part0 = 0;
var __Part1 = 1;
var str = "";
str = "<div class='genericcontainer'>";
str += custom["title"] ? "<div class='containerheader'><h3>Current Partition Usage</h3></div>" : "";
str += "<table class='datatable zebrastrip'><tbody>";
str += "<th>&nbsp;</th><th>Partition "+data[__Part0].partition;
str += (data[__Part0].defBoot) ? " [**default boot**]" : "";
str += "</th><th>Partition "+data[__Part1].partition;
str += (data[__Part1].defBoot) ? " [**default boot**]" : "";
str += "</th>";
str += "<tr><td>Partition</td><td>"+data[__Part0].devpartition+":"+data[__Part0].partition;
str += " ("+data[__Part0].devStr+") </td>";
str += "<td>"+data[__Part1].devpartition+":"+data[__Part1].partition;
str += " ("+data[__Part1].devStr+") </td></tr>";
str += "<tr><td>Software Version</td><td>"+data[__Part0].softwareVersion+"</td><td>";
str += data[__Part1].softwareVersion+"</td></tr>";
str += "<tr><td>Build Number</td><td>"+data[__Part0].buildNo+"</td><td>";
str += data[__Part1].buildNo+"</td></tr>";
str += "<tr><td>Label</td><td>"+data[__Part0].label+"</td><td>";
str += data[__Part1].label+"</td></tr>";
str += "<tr><td>Built On</td><td>"+data[__Part0].builtDate+"</td><td>";
str += data[__Part1].builtDate+"</td></tr>";
str += "</tbody></table>";
str += "</div>";
if(divId != null) {
var vm = document.getElementById(divId);
vm.innerHTML = str;
} else {
return str;
}
}
function reset_initialized() {
if(initialized == true) {
initialized = false;
}
}
function set_custom(obj) {
for(key in obj) {
if(custom[key] != null) {
custom[key] = obj[key];
}
}
}
return {
init: function() {
get_data();
return initialized;
},
reinit: function() {
reset_initialized();
},
show: function(divId, customObj) {
if(initialized == false) {
get_data();
}
return showImage(divId, customObj);
},
get_value: function(partition, key) {
if(initialized == false) {
get_data();
}
if(data[partition] != null) {
if(key == null) {
return data[partition];
} else if(data[partition][key]) {
return data[partition][key];
}
}
return null;
},
is_ready: function() {
return initialized;
}
}
} ();
