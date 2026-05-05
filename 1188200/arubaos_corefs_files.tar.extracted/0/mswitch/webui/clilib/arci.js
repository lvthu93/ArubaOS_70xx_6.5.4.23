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
