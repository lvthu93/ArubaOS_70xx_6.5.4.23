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
function Arci() {
var t = this;
t.logImage = (oem_shortname.match("Aruba") != null) ? "\"/images/logo-mobility-controller.gif\"" : "\"/images/logo-mobility-switch.gif\"";
t.lics = new Array();
t.slw = null;
t.salw = null;
t.alerts = new Array();
t.setInfo = function (cd) {
var t = this;
t.user = cd.namedVal("user");
t.role = cd.namedVal("role");
t.swrole = cd.namedVal("swrole");
t.isMaster = cd.namedVal("mst") == "true";
t.mstip = cd.namedVal("mstip");
t.isMux = cd.namedVal("mux") == "true";
t.muxip = cd.namedVal("muxip");
t.isEms = cd.namedVal("ems") == "true";
t.licwarn = cd.namedVal("licwarn");
t.hostName = cd.namedVal("hostname");
t.model = cd.namedVal("model");
if (t.model == "Aruba7005" || t.model == "Aruba7008" ||t.model == "Aruba7010" || t.model == "Aruba7030" || t.model == "Aruba7024")
t.logImage = (oem_shortname.match("Aruba") != null) ? "\"/images/logo-cloudServices-controller.gif\"" : "\"/images/logo-mobility-switch.gif\"";
t = this.perm = new Object();
t.RO = 1;
t.RW = 2;
var p = t.pms = new Array();
switch (this.role) {
case "root":
p["All"] = 2;
break;
case "guest-provisioning":
p["Guest Provisioning"] = 2;
break;
case "network-operations":
p["Monitoring"] = p["Dashboard"] = 2;
break;
case "read-only":
default:
p["All"] = 1;
break;
}
t.canDo = function (module, op) {
var p = this.pms;
if (p["All"]) return p["All"] == op;
else if (p[module]) return p[module] == op;
else return false;
}
t.canRead = function (module) {
return this.canDo(module, this.RO) || this.canDo(module, this.RW);
}
t.canWrite = t.canRW = function (module) {
return this.canDo(module, this.RW);
}
}
t.setKeys = function (cd) {
var ct = cd.namedTable("Licensed Features");
if (ct == null) return;
var lc = this.lics;
for (var i = 0, l = ct.rows.length; i < l; i++) {
var r = ct.rows[i],
v = r[1];
if (v == "ENABLED" || v == "DISABLED")
lc[r[0]] = v == "ENABLED";
}
}
t.isUSBCapable = function (model) {
if (model == null) {
return false;
}
switch (model) {
case "Aruba650":
case "Aruba651":
case "Aruba652":
case "Aruba653":
case "Aruba620":
case "Aruba7210":
case "Aruba7220":
case "Aruba7240":
case "Aruba7280":
return true;
default:
return false;
}
}
t.setAlerts = function (cd, isSingle, param) {
if (cd == "centralizedlicwarn") {
t.alerts.push(centralizedlicwarn);
} else {
var ct = cd.tables[0];
}
if (ct == null && isSingle == null) return;
if (this.licwarn != null && this.role != "guest-provisioning" && this.licwarn != "No licenses expiring" && t.alerts.join().indexOf(this.licwarn) == -1) {
t.alerts.push(t.licwarn);
}
if (isSingle) {
if (cd.error && cd.error.length > 0) {
t.alerts.push(cd.error);
}
return;
}
if (param == "autocert") {
if ((this.role == "root" || this.role == "read-only")) {
var autoProv = ct.rows[2][1];
var cpSec = ct.rows[1][1];
if (autoProv == "Enabled" && cpSec == "Enabled") {
this.alerts.push("AutoCertProv is on. Unauthorized APs may register.");
}
}
} else if (param == "unapproved") {
if ((this.role == "root" || this.role == "read-only")) {
var num = 0;
for (n = 0; n < cd.data.length; n++) {
var str = cd.data[n]["v"];
if (str) {
if (str.match("Unapproved entries")) {
num = parseInt(str.split(":")[1]);
if (num > 0)
this.alerts.push("Number of Unapproved APs : " + num);
break;
}
}
}
}
} else {
for (var i = 0; i < ct.rows.length; i++) {
if (ct.rows[i][1] && ct.rows[i][1].length > 0) {
t.alerts.push(ct.rows[i]);
}
}
}
}
t.showAlerts = function (divId) {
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
str += "<tr><td align='center' style='height:20px'><a href='javascript:void(Arci.hideAlerts(\"alert_area\"))'><b>Close</b></a></td></tr>";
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
this.buildAlertLink = function (istr, _no_link) {
var url_mapping = {
"license": "/screens/switch/config_controller.html?mode=license",
"vmap": "/screens/switch/config_switch_vlan.html?page=vlan_pools",
"vlan": "/screens/switch/config_switch_vlan.html?page=vlan",
"apcfg": "/screens/switch/config_apgroup.html",
"general": "/screens/switch/config_switch_general.html",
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
t.hideAlerts = function (divId) {
if (!divId) return;
var vm = document.getElementById(divId);
if (vm) {
vm.style.display = "none";
}
}
t.isShowAlert = function () {
if (t.alerts.length == 0) {
return false;
} else {
return true;
}
}
t.sgmlEsc = function (s) {
return s == null ? "" : s.replace(/\&/g, "&amp;").replace(/\</g, "&lt;").replace(/\>/g, "&gt;").replace(/\"/g, "&quot;").replace(/\'/g, "&#39;");
}
t.jsEsc = function (s) {
return s == null ? "" : s.replace(/\\/g, "\\\\").replace(/\"/g, "\\\"").replace(/\r/g, "\\r").replace(/\n/g, "\\n");
}
t.trim = function (s) {
return s == null ? "" : s.replace(/^[ \t\r\n]+/, "").replace(/[ \t\r\n]+$/, "");
}
t.buildUrl = function (host, path) {
var l = window.location;
var url = l.protocol + "//" + host;
if (l.port && l.port != 80) url += ":" + l.port;
url += path;
return url;
}
t.commitChanges = function () {
var cd = XmlReq.cli("write memory"),
msg;
if (cd && cd.getVal(0) == "Configuration Saved")
alert("Changes were written to flash successfully.");
else
msg = "Error while saving configuration!";
alert(msg);
}
t.setGlobalNavList = function (crnt) {
var tCon;
if (oem_shortname.toLowerCase().match("dell")) {
this.hostName = "<img src='/images/img_title.png' />";
tCon = "<div id='oem_hdr'>";
tCon += "<div id=\"logoimg\"><img src=" + t.logImage + "/></div>" +
"<div class='title_divider1'></div>" +
"<img class='divide_title' src='/images/om_title.png'>" +
"<div class='title_divider1'></div>" +
"<div id='b_hostname'>" + this.hostName + "</div>";
tCon += "<img class='divide_title_pow' src='/images/poweredByAruba.png'>";
tCon += "</div>";
tCon += "<div id='dell_wave_title'><img src='/images/dell-wave.png' /></div>";
} else {
tCon = "<div id=\"logoimg\"><img src=" + t.logImage + "/></div>";
tCon += "<div id=\"b_hostname\">" + JsspCore.sgmlEntityEncode(this.hostName) + "</div>";
}
if (this.isEms != false && this.role != "guest-provisioning") {
tCon = tCon + "<div id=\"nms\">NMS Enable</div>";
}
var e = document.getElementById("pageheader");
e.innerHTML = tCon;
var out = "<ul id='globalnavlist'>";
var s = "/screens/switch/",
w = "/screens/wmsi/";
var nMo = "Monitoring",
uMo = w + "monitor.summary.html",
nCo = "Configuration",
uCo = s + "config_switch_general.html",
nDi = "Diagnostics",
uDi = s + "switch_diags.html",
nMa = "Maintenance",
uMa = s + "switch_action.html",
nAdM = "Dashboard",
uAdM = w + "monitoring.html",
nMs = "Master Switch",
uMs = this.buildUrl(this.mstip, uMo),
nMx = "Mux Server",
uMx = this.buildUrl(this.muxip, uMo);
var args = null;
if (this.role == "guest-provisioning")
args = new Array("Guest Provisioning", "/screens/wms/guest-provisioning.html");
else if (this.isEms)
args = new Array(nAdM, uAdM, nMo, uMo, nCo, uCo, nDi, uDi, nMa, uMa);
else if (this.isMaster)
args = new Array(nAdM, uAdM, nMo, uMo, nCo, uCo, nDi, uDi, nMa, uMa);
else {
if (!this.isMux) {
if (!this.isMaster && this.mstip == "0.0.0.0") {
var sw_keyword = (oem_shortname.match("Alcatel") ? "Switch" : "Controller");
var alertUrl = "javascript:alert(\"Master " + sw_keyword + " IP address is not available for standby " + sw_keyword.toLowerCase() + "\")";
args = new Array(nAdM, uAdM, nMo, uMo, nCo, uCo, nDi, uDi, nMa, uMa, nMs, alertUrl);
} else {
args = new Array(nAdM, uAdM, nMo, uMo, nCo, uCo, nDi, uDi, nMa, uMa, nMs, uMs);
}
} else
args = new Array(nMo, uMo, nCo, uCo, nDi, uDi, nMa, uMa, nMs, uMs, nMx, uMx);
}
for (var i = 0; i < args.length - 1; i += 2) {
var n = args[i],
u = args[i + 1];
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
if ((crnt == "Configuration" || crnt == "QuickStart") && this.perm.canWrite("Monitoring"))
out += "<div  id=\"config\"><img src=\"/images/saveConfB.gif\" onClick=\"javascript:void(Arci.commitChanges())\" " +
"title='Save Configuration' /></div>";
if (t.isShowAlert()) {
out += "<div id='alerts'><img title='Alerts' src='/images/alerts-flag.gif' onmouseover='src=\"/images/alerts-flag-highlighted.gif\"' onmouseout='src=\"/images/alerts-flag.gif\"' onClick='javascript:void(Arci.showAlerts(\"alert_area\"))' style='cursor:pointer' align='absmiddle' /><div id='alert_area' style='display:none'></div></div>";
}
var disp_str = "Log out " + this.user;
var high_str = "Log out";
if (oem_shortname.toLowerCase().match("dell")) {
disp_str = "Log out " + this.user;
high_str = "Log Out";
out += "<div id='support' style = 'right:110px;'><a href='javascript:void(0)' ";
out += "onclick='window.open(\"<% oem_supportemail %>\", \"oem_supportemail\")'";
out += ">Support</a></div>";
}
out += "<div id=\"logout\"><a href='/logout.html' title='" + high_str + "'>" + disp_str;
out += "</a></div>";
document.getElementById("globalnavcontainer").innerHTML = out;
}
t.setNavList = function (crnt, args) {
var bin = false;
var out = "<ul id='sidenavlist'>";
for (var i = 0; i < args.length - 1; i += 2) {
var n = args[i],
u = args[i + 1];
if (u == null) {
if (bin) out += "</ul>";
out += "<li class='sidenavsection'>" + n + "<ul class='sidesubnavlist'>";
bin = true;
} else if ((p = u.match(/openwin\:(.*):(.*)/)) != null) {
out += "<li><a href='javascript:void(openwin(\"" + p[1] + "\",\"" + p[2] + "\"))'" + (crnt == n ? " id='sidenavcurrent'" : "") + ">" + n + "</a></li>";
} else {
out += "<li><a href='" + u + "'" + (crnt == n ? " id='sidenavcurrent'" : "") + ">" + n + "</a></li>";
}
}
if (bin) out += "</ul>";
out += "</ul>";
var x = document.getElementById("sidenavcontainer");
x.innerHTML = out;
}
t.setNavActive = function (name) {
var x = document.getElementById("sidenavcurrent");
var y = document.getElementsByName(name);
if (x) x.id = null;
if (y && y.length > 0) y[0].id = "sidenavcurrent";
}
t.copyright = function () {
var o = "";
if (typeof o != 'undefined') {
document.write(o);
}
}
}
Arci = new Arci();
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
document.getElementById("bodycontainer").style.minHeight = (viewportheight - 80) + "px";
document.getElementById("sidenavcontainer").style.minHeight = (viewportheight - 128) + "px";
}
}
