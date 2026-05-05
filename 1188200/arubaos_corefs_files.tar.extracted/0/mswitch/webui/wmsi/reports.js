function WlmSummary() {
this.nProbes = 0;
this.nSoftAps = 0;
this.nAms = 0;
this.nAps = 0;
this.nValidAps = 0;
this.nInterferingAps = 0;
this.nKnownInterferingAps = 0;
this.nUnsecureAps = 0;
this.nDosAps = 0;
this.nStas = 0;
this.nValidStas = 0;
this.nInterferingStas = 0;
this.nDosStas = 0;
this.nUsers = 0;
this.neSecurity = 0;
this.neRogueAp = 0;
this.neApMisconfig = 0;
this.neStaImpersonation = 0;
this.neWepViolation = 0;
this.neMonitor = 0;
this.neErrorThreshold = 0;
this.neBandwidthThreshold = 0;
this.neInterference = 0;
this.neLoadBalancing = 0;
}
function WlmSearchResult() {
this.start = 0;
this.pageSize = 0;
this.length = 0;
this.total = 0;
this.summary = new WlmSummary();
this.aps = new Array();
this.ams = new Array();
this.stas = new Array();
}
function WlmAM() {
this.name = null;
this.fqln = null;
this.apgroup = null;
this.mac = null;
this.oui = null;
this.ip = null;
this.phyType = null;
this.type = null;
this.x = 0;
this.y = 0;
this.status = null;
this.memo = null;
this.firstSeenTime = 0;
this.modifiedTime = null;
this.signal = 0;
}
function WlmAmFormatter() {
this.fmtId = function(o) {
var ids = new Array();
ids[ids.length] = "name";
ids[ids.length] = o.name;
ids[ids.length] = "apgroup";
ids[ids.length] = o.apgroup;
ids[ids.length] = "mac";
ids[ids.length] = o.mac;
ids[ids.length] = "ip";
ids[ids.length] = o.ip;
return ids;
}
this.get = function(o, name) {
switch (name) {
case "name": return HtmlHS.esc(o.name);
case "apgroup": return HtmlHS.esc(o.apgroup);
case "oui": return o.oui;
case "mac": return o.mac;
case "ip": return o.ip;
case "phy-type": return o.phyType;
case "status": return o.status;
case "modified-time": return o.modifiedTime;
default: return null;
}
}
this.fmt = function(o, name) {
var out, url;
switch (name) {
case "name":
url = window.location.pathname +
"?gmode=" + WlmSearch.gmode +
"&mode=am-monitor&am-ip=" + o.ip;
out = "<A href=\"" + url + "\">" +
HtmlHS.esc(o.name) + "</A>";
return out;
case "apgroup": return o.apgroup;
case "oui": return JsspCore.sgmlEsc(o.oui);
case "mac":
url = window.location.pathname +
"?gmode=" + WlmSearch.gmode +
"&mode=am-monitor&am-ip=" + o.ip;
out = "<A href=\"" + url + "\">" + o.mac + "</A> " +
SrchH.getDetailsButton("WlmSearch", true);
return out;
case "ip": return o.ip;
case "phy-type": return o.phyType;
case "status": return o.status;
case "modified-time":
return WmsHelper.formatTime(o.modifiedTime);
default: return "&nbsp;";
}
}
this.details = function(o) {
with (HtmlHS) {
var type = ArciHelper.getApType(o.type);
var oui = o.oui;
var atl = new Array("class", "labelcell", "nowrap", "nowrap");
var atd = new Array("nowrap", "nowrap");
C();
TABLE("cellspacing", "0");
B("colgroup");
B("col", "width", "25%"); E();
B("col", "width", "25%"); E();
B("col", "width", "25%"); E();
B("col", "width", "25%"); E();
E();
TR();
TD(atl); T("Type"); E();
TD(atd); TII(type); E();
TD(atl); T("Name"); E();
TD(atd); TII(o.name); E();
E();
TR();
TD(atl); T("Manufacturer"); E();
TD(atd); TII(oui); E();
TD(atl); T("MAC Address"); E();
TD(atd); TII(o.mac); E();
E();
TR();
TD(atl); T("X"); E();
TD(atd); TII(o.x); E();
TD(atl); T("Y"); E();
TD(atd); TII(o.y); E();
E();
TR();
TD(atl); T("Memo"); E();
TD(atd, "colspan", "3"); TII(o.memo); E();
E();
E();
return toString();
}
}
}
function WlmAP() {
this.name = null;
this.apgroup = null;
this.ssid = null;
this.bssid = null;
this.oui = null;
this.ip = null;
this.phyType = null;
this.type = null;
this.rapType = null;
this.channel = 1;
this.hidden = false;
this.configChannel = 1;
this.status = "up";
this.wep = false;
this.dot1xEapType = null;
this.dot1xVpnType = null;
this.powerLevel = 0;
this.authAlgorithm = null;
this.pcf_dcf = null;
this.channelAgility = false;
this.rateSupported = null;
this.networkMode = null;
this.preambleMode = null;
this.x = 0;
this.y = 0;
this.memo = null;
this.nStas = 0;
this.bwidth = 0;
this.firstSeenTime = 0;
this.modifiedTime = 0;
this.matchConfLevel = 0;
}
function WlmApFormatter() {
this.bValid = true;
this.fmtId = function(o) {
var ids = new Array();
ids[ids.length] = "name";
ids[ids.length] = o.name;
ids[ids.length] = "apgroup";
ids[ids.length] = o.apgroup;
ids[ids.length] = "bssid";
ids[ids.length] = o.bssid;
ids[ids.length] = "rap-type";
ids[ids.length] = o.rapType;
ids[ids.length] = "phy-type";
ids[ids.length] = o.phyType;
return ids;
}
this.get = function(o, name) {
switch (name) {
case "name": return o.name;
case "apgroup": return o.apgroup;
case "oui": return o.oui;
case "bssid": return o.bssid;
case "ssid": return o.ssid;
case "ip": return o.ip;
case "channel": return o.channel;
case "type": return o.type;
case "rap-type": return o.rapType;
case "phy-type": return o.phyType;
case "nstas": return o.nStas;
case "wep": return o.wep;
case "status": return o.status;
case "bwidth": return o.bwidth;
case "modified-time": return o.modifiedTime;
case "match-conf-level": return o.matchConfLevel;
default: return null;
}
}
this.fmt = function(o, name) {
var out, url;
switch (name) {
case "name": return HtmlHS.esc(name);
case "oui": return JsspCore.sgmlEsc(o.oui);
case "bssid":
out = "<a href=\"" + window.location.pathname + "?mode=ap" +
"&bssid=" + o.bssid + "\">" + o.bssid + "</a>";
return out;
case "apgroup": return o.apgroup;
case "ssid": return o.ssid;
case "ip":
out = o.ip;
if (o.type == "cisco-ap" && o.ip && o.ip.length > 0) {
out = "<a href='http://" + o.ip + "'>" + o.ip + "</a>";
}
return out;
case "channel": return o.channel > 0 ? o.channel : "&nbsp;";
case "type": return ArciHelper.getApType(o.type);
case "rap-type":
out = "<span name='.panel.rap-type'>" +
ArciHelper.genApTypeIcon(o.rapType) + "</span>";
return out;
case "phy-type": return o.phyType;
case "nstas": return o.nStas;
case "wep": return o.wep ? "Y" : "N";
case "status": return o.status;
case "bwidth": return o.bwidth;
case "match-conf-level": return o.matchConfLevel;
case "modified-time":
return WmsHelper.formatTime(o.modifiedTime);
default: return "&nbsp;";
}
}
this.details = function(o) {
return "&nbsp;";
}
}
function WlmSTA() {
this.ssid = null;
this.bssid = null;
this.apoui = null;
this.mac = null;
this.oui = null;
this.ip = null;
this.user = null;
this.mx = null;
this.authMode = null;
this.phyType = null;
this.rstaType = null;
this.channel = 1;
this.status = "up";
this.wep = false;
this.dot1xEapType = null;
this.dot1xVpnType = null;
this.authAlgorithm = null;
this.pcf_dcf = null;
this.channelAgility = false;
this.rateSupported = null;
this.networkMode = null;
this.preambleMode = null;
this.bwdith = 0;
this.firstSeenTime = 0;
this.modifiedTime = 0;
}
function WlmStaFormatter() {
this.isUser = false;
this.fmtId = function(o) {
var ids = new Array();
ids[ids.length] = "mac";
ids[ids.length] = o.mac;
ids[ids.length] = "rsta-type";
ids[ids.length] = o.rstaType;
ids[ids.length] = "mx";
ids[ids.length] = o.mx;
ids[ids.length] = "phy-type";
ids[ids.length] = o.phyType;
return ids;
}
this.get = function(o, name) {
switch (name) {
case "oui": return o.oui;
case "mac": return o.mac;
case "ssid": return o.ssid;
case "bssid": return o.bssid;
case "ip": return o.ip;
case "user": return o.user;
case "mx": return o.mx;
case "channel": return o.channel;
case "phy-type": return o.phyType;
case "ht-type": return o.htType;
case "rsta-type": return o.rstaType;
case "status": return o.status;
case "bwidth": return o.bwidth;
case "modified-time": return o.modifiedTime;
default: return null;
}
}
this.fmt = function(o, name) {
var out, url;
switch (name) {
case "oui": return JsspCore.sgmlEsc(o.oui);
case "mac":
out = "<a href=\"" + window.location.pathname + "?mode=sta" +
"&mac=" + o.mac + "&phy-type=" + o.phyType + "\">" +
o.mac + "</a>";
return out;
case "ssid": return o.ssid;
case "bssid": return o.bssid;
case "ip": return o.ip;
case "user": return o.user;
case "mx":
if (o.mx == null)
out = "N/A";
else {
out = "<a href=\"" +
window.location.protocol + "//" + o.mx;
if (window.location.port && window.location.port != 80)
out += ":" + window.location.port;
out += "/screens/switch/switch_mon.html?" +
"mode=clients&class=all&mac=" + o.mac + "\">";
out += o.mx + "</a>";
}
return out;
case "channel": return o.channel > 0 ? o.channel : "&nbsp;";
case "phy-type": return o.phyType;
case "ht-type": return o.htType;
case "rsta-type":
out = "<span name='.panel.rsta-type'>" +
ArciHelper.genStaTypeIcon(o.rstaType) + "</span>";
return out;
case "status": return o.status;
case "bwidth": return o.bwidth;
case "modified-time":
return WmsHelper.formatTime(o.modifiedTime);
default: return "&nbsp;"
}
}
this.details = function(o) {
return "&nbsp;";
}
}
function WlmHelper() {
this.summaryParseDom = function(ws, x) {
var sapi = WmsHelper;
for (var i = x.firstChild; i != null; i = i.nextSibling) {
switch (i.tagName) {
case "probe": ws.nProbes = sapi.nodeToInt(i); break;
case "sap": ws.nSoftAps = sapi.nodeToInt(i); break;
case "am": ws.nAms = sapi.nodeToInt(i); break;
case "ap": ws.nAps = sapi.nodeToInt(i); break;
case "v-ap": ws.nValidAps = sapi.nodeToInt(i); break;
case "i-ap": ws.nInterferingAps = sapi.nodeToInt(i); break;
case "ii-ap": ws.nKnownInterferingAps = sapi.nodeToInt(i); break;
case "u-ap": ws.nUnsecureAps = sapi.nodeToInt(i); break;
case "d-ap": ws.nDosAps = sapi.nodeToInt(i); break;
case "sta": ws.nStas = sapi.nodeToInt(i); break;
case "v-sta": ws.nValidStas = sapi.nodeToInt(i); break;
case "i-sta": ws.nInterferingStas = sapi.nodeToInt(i); break;
case "d-sta": ws.nDosStas = sapi.nodeToInt(i); break;
case "user": ws.nUsers = sapi.nodeToInt(i); break;
case "e-s": ws.neSecurity = sapi.nodeToInt(i); break;
case "e-m": ws.neMonitor = sapi.nodeToInt(i); break;
case "e-rap": ws.neRogueAp = sapi.nodeToInt(i); break;
case "e-ap-mc": ws.neApMisconfig = sapi.nodeToInt(i); break;
case "e-sta-imp": ws.neStaImpersonation = sapi.nodeToInt(i); break;
case "e-wep": ws.neWepViolation = sapi.nodeToInt(i); break;
case "e-lb": ws.neLoadBalancing = sapi.nodeToInt(i); break;
case "e-int": ws.neInterference = sapi.nodeToInt(i); break;
case "e-bte": ws.neBandwidthThreshold = sapi.nodeToInt(i); break;
case "e-ete": ws.neErrorThreshold = sapi.nodeToInt(i); break;
}
}
return true;
}
this.summaryParseXml = function(ws, xml) {
var dom = JsxwXmlRpc.parseXML(xml);
var x = dom.getElementsByTagName("summary");
if (x == null || x.length <= 0) return false;
return this.summaryParseDom(b, x);
}
this.apParseDom = function(a, x) {
var sapi = WmsHelper;
for (var i = x.firstChild; i != null; i = i.nextSibling) {
switch (i.tagName) {
case "loc": a.location = sapi.nodeToInt(i); break;
case "name": a.name = sapi.nodeToString(i); break;
case "ssid": a.ssid = sapi.nodeToString(i); break;
case "bssid": a.bssid = sapi.nodeToString(i); break;
case "ip": a.ip = sapi.nodeToString(i); break;
case "phy": a.phyType = sapi.nodeToString(i); break;
case "type": a.type = sapi.nodeToString(i); break;
case "rap": a.rapType = sapi.nodeToString(i); break;
case "ch": a.channel = sapi.nodeToString(i); break;
case "hid": a.hidden = sapi.nodeToBoolean(i); break;
case "cch": a.configChannel = sapi.nodeToInt(i); break;
case "st": a.status = sapi.nodeToString(i); break;
case "conf": a.matchConfLevel = sapi.nodeToString(i); break;
case "wep": a.wep = sapi.nodeToBoolean(i); break;
case "pl": a.powerLevel = sapi.nodeToInt(i); break;
case "aa": a.authAlgorithm = sapi.nodeToString(i); break;
case "cf": a.pcf_dcf = sapi.nodeToString(i); break;
case "pre": a.preambleMode = sapi.nodeToString(i); break;
case "x": a.x = sapi.nodeToInt(i); break;
case "y": a.y = sapi.nodeToInt(i); break;
case "memo": a.memo = sapi.nodeToString(i); break;
case "sta": a.nStas = sapi.nodeToInt(i); break;
case "apgroup": a.apgroup = sapi.nodeToString(i); break;
case "bw": a.bwidth = sapi.nodeToInt(i); break;
case "fst": a.firstSeenTime = sapi.nodeToInt(i); break;
case "mt": a.modifiedTime = sapi.nodeToInt(i); break;
case "oui": a.oui = sapi.nodeToString(i); break;
}
}
return true;
}
this.apParseXml = function(a, xml) {
var dom = JsxwXmlRpc.parseXML(xml);
var x = dom.getElementsByTagName("ap");
if (x == null || x.length <= 0) return false;
return this.apParseDom(a, x);
}
this.amParseDom = function(a, x) {
var sapi = WmsHelper;
for (var i = x.firstChild; i != null; i = i.nextSibling) {
switch (i.tagName) {
case "name": a.name = sapi.nodeToString(i); break;
case "fqln": a.fqln = sapi.nodeToString(i); break;
case "mac": a.mac = sapi.nodeToString(i); break;
case "ip": a.ip = sapi.nodeToString(i); break;
case "phy": a.phyType = sapi.nodeToString(i); break;
case "type": a.type = sapi.nodeToString(i); break;
case "ap_type": a.apType = sapi.nodeToString(i); break;
case "apgroup": a.apgroup = sapi.nodeToString(i); break;
case "x": a.x = sapi.nodeToInt(i); break;
case "y": a.y = sapi.nodeToInt(i); break;
case "st": a.status = sapi.nodeToString(i); break;
case "memo": a.memo = sapi.nodeToString(i); break;
case "fst": a.firstSeenTime = sapi.nodeToInt(i); break;
case "mt": a.modifiedTime = sapi.nodeToInt(i); break;
case "signal": a.signal = sapi.nodeToInt(i); break;
case "oui": a.oui = sapi.nodeToString(i); break;
}
}
return true;
}
this.amParseXml = function(a, xml) {
var dom = JsxwXmlRpc.parseXML(xml);
var x = dom.getElementsByTagName("am");
if (x == null || x.length <= 0) return false;
return this.amParseDom(a, x);
}
this.staParseDom = function(a, x) {
var sapi = WmsHelper;
for (var i = x.firstChild; i != null; i = i.nextSibling) {
switch (i.tagName) {
case "ssid": a.ssid = sapi.nodeToString(i); break;
case "bssid": a.bssid = sapi.nodeToString(i); break;
case "mac": a.mac = sapi.nodeToString(i); break;
case "ip": a.ip = sapi.nodeToString(i); break;
case "user": a.user = sapi.nodeToString(i); break;
case "mx": a.mx = sapi.nodeToString(i); break;
case "auth": a.authMode = sapi.nodeToString(i); break;
case "phy": a.phyType = sapi.nodeToString(i); break;
case "httype": a.htType = sapi.nodeToString(i); break;
case "rsta": a.rstaType = sapi.nodeToString(i); break;
case "ch": a.channel = sapi.nodeToInt(i); break;
case "st": a.status = sapi.nodeToString(i); break;
case "wep": a.wep = sapi.nodeToBoolean(i); break;
case "st": a.status = sapi.nodeToString(i); break;
case "bw": a.bwidth = sapi.nodeToInt(i); break;
case "fst": a.firstSeenTime = sapi.nodeToInt(i); break;
case "mt": a.modifiedTime = sapi.nodeToInt(i); break;
case "oui": a.oui = sapi.nodeToString(i); break;
case "apoui": a.apoui = sapi.nodeToString(i); break;
}
}
return true;
}
this.staParseXml = function(a, xml) {
var dom = JsxwXmlRpc.parseXML(xml);
var x = dom.getElementsByTagName("sta");
if (x == null || x.length <= 0) return false;
return this.staParseDom(a, x);
}
}
var WlmHelper = new WlmHelper();
function ReportsHelper() {
this.mode = null;
this.modeTitle = "";
this.objType = "ap";
this.srtName = null;
this.srt = null;
this.disabledNVs = new Array();
this.bAqtSelector = false;
this.sc = new Array();
this.srtApValid = new SrchRsltTblI();
this.srtApValid.sc = new Array(
"modified-time", "desc", "ssid", "asc", "bssid", "asc",
"apgroup", "asc", "name", "asc", "ip", "asc", "channel", "asc",
"type", "asc", "phy-type", "asc", "wep", "asc", "status", "asc");
this.srtApValid.columns = new Array(
"rap-type", "AP Type", "apgroup", "AP Group",
"oui", "Manufacturer", "ip", "IP Address",
"phy-type", "Radio", "channel", "Channel", "ssid", "SSID",
"bssid", "BSSID", "nstas", "Up Clients", "status", "Status");
this.srtApValid.groupBy = null;
this.srtApValid.groupBys = new Array(
"", "-NONE-", "apgroup", "AP Group", "channel", "Channel",
"ip", "IP Address", "phy-type", "Radio", "ssid", "SSID",
"type", "Type");
this.srtApValid.listener = "RH";
this.srtApValid.formatter = new WlmApFormatter();
this.srtApValid.formatter.bValid = true;
this.srtApValid.bCheck = true;
this.srtAp = new SrchRsltTblI();
this.srtAp.sc = new Array(
"modified-time", "desc", "ssid", "asc", "bssid", "asc",
"ip", "asc", "channel", "asc", "rap-type", "asc",
"type", "asc", "phy-type", "asc", "wep", "asc", "status", "asc");
this.srtAp.columns = new Array(
"rap-type", "AP Type", "oui", "Manufacturer", "phy-type", "Radio",
"channel", "Channel", "ssid", "SSID", "bssid", "BSSID",
"nstas", "Up Clients",
"modified-time", "Last Seen", "status", "Status");
this.srtAp.groupBy = null;
this.srtAp.groupBys = new Array(
"", "-NONE-", "rap-type", "AP Type", "channel", "Channel",
"ip", "IP Address", "phy-type", "Radio", "ssid", "SSID",
"type", "Type");
this.srtAp.listener = "RH";
this.srtAp.formatter = new WlmApFormatter();
this.srtAp.bCheck = true;
this.srtSusAp = new SrchRsltTblI();
this.srtSusAp.sc = new Array(
"modified-time", "desc", "ssid", "asc", "bssid", "asc",
"ip", "asc", "channel", "asc", "rap-type", "asc",
"match-conf-level", "desc",
"type", "asc", "phy-type", "asc", "wep", "asc", "status", "asc");
this.srtSusAp.columns = new Array(
"rap-type", "AP Type", "oui", "Manufacturer", "phy-type", "Radio",
"channel", "Channel", "ssid", "SSID", "bssid", "BSSID",
"nstas", "Up Clients", "match-conf-level", "Confidence",
"modified-time", "Last Seen", "status", "Status");
this.srtSusAp.groupBy = null;
this.srtSusAp.groupBys = new Array(
"", "-NONE-", "rap-type", "AP Type", "channel", "Channel",
"ip", "IP Address", "phy-type", "Radio", "ssid", "SSID",
"type", "Type");
this.srtSusAp.listener = "RH";
this.srtSusAp.formatter = new WlmApFormatter();
this.srtSusAp.bCheck = true;
this.srtApNoType = new SrchRsltTblI();
this.srtApNoType.sc = new Array(
"modified-time", "desc", "ssid", "asc", "bssid", "asc",
"ip", "asc", "channel", "asc", "rap-type", "asc",
"type", "asc", "phy-type", "asc", "wep", "asc", "status", "asc");
this.srtApNoType.columns = new Array(
"rap-type", "AP Type", "oui", "Manufacturer", "phy-type", "Radio",
"channel", "Channel", "ssid", "SSID", "bssid", "BSSID",
"nstas", "Up Clients",
"modified-time", "Last Seen", "status", "Status");
this.srtApNoType.groupBy = null;
this.srtApNoType.groupBys = new Array(
"", "-NONE-", "rap-type", "AP Type", "channel", "Channel",
"ip", "IP Address", "phy-type", "Radio", "ssid", "SSID",
"type", "Type");
this.srtApNoType.listener = "RH";
this.srtApNoType.formatter = new WlmApFormatter();
this.srtApNoType.bCheck = true;
this.srtApPerf = new SrchRsltTblI();
this.srtApPerf.sc = new Array(
"bwidth", "desc", "modified-time", "desc", "ssid", "asc",
"bssid", "asc", "ip", "asc", "channel", "asc", "rap-type", "asc",
"type", "asc", "phy-type", "asc", "wep", "asc", "status", "asc");
this.srtApPerf.columns = new Array(
"rap-type", "AP Type", "oui", "Manufacturer", "phy-type", "Radio",
"channel", "Channel", "ssid", "SSID", "bssid", "BSSID",
"nstas", "Up Clients", "bwidth", "BWidth",
"modified-time", "Last Seen", "status", "Status");
this.srtApPerf.groupBy = null;
this.srtApPerf.groupBys = new Array(
"", "-NONE-", "rap-type", "AP Type", "channel", "Channel",
"ip", "IP Address", "phy-type", "Radio", "ssid", "SSID",
"type", "Type");
this.srtApPerf.listener = "RH";
this.srtApPerf.formatter = new WlmApFormatter();
this.srtApPerf.bCheck = true;
this.srtStaValid = new SrchRsltTblI();
this.srtStaValid.sc = new Array(
"modified-time", "desc", "mac", "asc", "ssid", "asc",
"bssid", "asc", "rsta-type", "asc",
"phy-type", "asc", "ht-type", "asc",
"channel", "asc", "wep", "asc", "status", "asc");
this.srtStaValid.columns = new Array(
"rsta-type", "Client Type",
"mac", "MAC Address", "ssid", "SSID", "bssid", "BSSID",
"channel", "Channel",
"phy-type", "Radio", "ht-type", "HT Type",
"modified-time", "Last Seen", "status", "Status");
this.srtStaValid.groupBy = null;
this.srtStaValid.groupBys = new Array(
"", "-NONE-", "channel", "Channel", "rsta-type", "Client Type",
"phy-type", "Radio", "ssid", "SSID");
this.srtStaValid.listener = "RH";
this.srtStaValid.formatter = new WlmStaFormatter();
this.srtStaValid.formatter.isUser = false;
this.srtStaValid.bCheck = true;
this.srtSta = new SrchRsltTblI();
this.srtSta.sc = new Array(
"modified-time", "desc", "mac", "asc", "ssid", "asc",
"bssid", "asc","rsta-type", "asc",
"phy-type", "asc", "ht-type", "asc",
"channel", "asc", "wep", "asc", "status", "asc");
this.srtSta.columns = new Array(
"rsta-type", "Client Type", "oui", "Manufacturer",
"mac", "MAC Address", "ssid", "SSID", "bssid", "BSSID",
"channel", "Channel", "phy-type", "Radio", "ht-type", "HT Type",
"modified-time", "Last Seen", "status", "Status");
this.srtSta.groupBy = null;
this.srtSta.groupBys = new Array(
"", "-NONE-", "channel", "Channel", "rsta-type", "Client Type",
"phy-type", "Radio", "ssid", "SSID");
this.srtSta.listener = "RH";
this.srtSta.formatter = new WlmStaFormatter();
this.srtSta.formatter.isUser = false;
this.srtSta.bCheck = true;
this.srtStaAp = new SrchRsltTblI();
this.srtStaAp.sc = new Array(
"modified-time", "desc", "mac", "asc", "ssid", "asc",
"bssid", "asc", "ip", "asc", "rsta-type", "asc",
"user", "asc", "phy-type", "asc", "ht-type", "asc",
"channel", "asc", "wep", "asc", "status", "asc");
this.srtStaAp.columns = new Array(
"rsta-type", "Client Type", "oui", "Manufacturer",
"mac", "MAC Address",
"ssid", "SSID", "bssid", "BSSID", "channel", "Channel",
"phy-type", "Radio", "ht-type", "HT Type", "modified-time", "Last Seen",
"status", "Status");
this.srtStaAp.groupBy = null;
this.srtStaAp.groupBys = new Array(
"", "-NONE-", "channel", "Channel", "rsta-type", "Client Type",
"phy-type", "Radio", "ssid", "SSID");
this.srtStaAp.listener = "RH.assocClientsHelper";
this.srtStaAp.formatter = new WlmStaFormatter();
this.srtStaAp.formatter.isUser = false;
this.srtStaNoType = new SrchRsltTblI();
this.srtStaNoType.sc = new Array(
"modified-time", "desc", "mac", "asc", "ssid", "asc",
"bssid", "asc", "ip", "asc", "rsta-type", "asc",
"user", "asc", "phy-type", "asc", "ht-type", "asc",
"channel", "asc", "wep", "asc", "status", "asc");
this.srtStaNoType.columns = new Array(
"rsta-type", "Client Type", "oui", "Manufacturer",
"mac", "MAC Address", "ssid", "SSID",
"bssid", "BSSID", "channel", "Channel", "phy-type", "Radio", "ht-type", "HT Type",
"modified-time", "Last Seen", "status", "Status");
this.srtStaNoType.groupBy = null;
this.srtStaNoType.groupBys = new Array(
"", "-NONE-", "channel", "Channel", "rsta-type", "Client Type",
"phy-type", "Radio", "ssid", "SSID");
this.srtStaNoType.listener = "RH";
this.srtStaNoType.formatter = new WlmStaFormatter();
this.srtStaNoType.formatter.isUser = false;
this.srtStaNoType.bCheck = true;
this.srtStaPerf = new SrchRsltTblI();
this.srtStaPerf.sc = new Array(
"bwidth", "desc", "modified-time", "desc", "mac", "asc",
"ssid", "asc", "bssid", "asc", "ip", "asc", "rsta-type", "asc",
"user", "asc", "phy-type", "asc", "ht-type", "asc",  "channel", "asc",
"wep", "asc", "status", "asc");
this.srtStaPerf.columns = new Array(
"rsta-type", "Client Type", "mac", "MAC Address", "ssid", "SSID",
"bssid", "BSSID", "channel", "Channel", "phy-type", "Radio", "ht-type", "HT Type",
"bwidth", "BWidth", "modified-time", "Last Seen",
"status", "Status");
this.srtStaPerf.groupBy = null;
this.srtStaPerf.groupBys = new Array(
"", "-NONE-", "channel", "Channel", "rsta-type", "Client Type",
"phy-type", "Radio", "ssid", "SSID");
this.srtStaPerf.listener = "RH";
this.srtStaPerf.formatter = new WlmStaFormatter();
this.srtStaPerf.formatter.isUser = false;
this.srtStaPerf.bCheck = true;
this.pageSizes = new Array(5, 10, 25, 50, 100, 1000, 2000);
this.allChannels = new Array(
1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14,
34, 36, 38, 40, 42, 44, 46, 48, 52, 56, 60, 64,
149, 153, 157, 161);
function AssocClientsHelper(srt) {
this.srt = srt;
this.bssid = null;
this.start = 0;
this.pageSize = 10;
this.search = function(bssid, start, pageSize) {
if (start == null || start < 0 || !isFinite(start)) start = 0;
if (pageSize <= 0 || !isFinite(pageSize)) pageSize = 10;
start = WmsHelper.getStartIndex(start, pageSize);
this.bssid = bssid;
this.start = start;
this.pageSize = pageSize;
var args = "opcode=wlm-search&class=sta&start=" + start +
"&page-size=" + pageSize + "&bssid=" + escape(bssid) +
"&sort-criteria=" + escape(SrchH.scToString(this.srt.sc));
var sr = RH.irealSearch(args);
var stas = sr.stas;
var out = "";
with (HtmlHS) {
C();
T(ArciHelper.nscHead);
B("div", "class", "containerheader");
T("<h3>Associated Clients</h3>");
E();
out += toString();
C();
}
with (this.srt) {
clear();
out += header("search-result-table") + headerRow();
if (stas == null || stas.length <= 0)
out += emptyRow();
else {
for (var i=0; i<stas.length; i++) {
stas[i].ssid = WebUtil.parseESSIDwithSpaces(stas[i].ssid);
}
out += dataRows(stas) +
pageLinksRow(start, RH.pageSizes, pageSize,
sr.length, sr.total, 4);
}
out += footer();
clear();
}
out += ArciHelper.nscTail;
var x = document.getElementById("assoc-clients-container");
x.innerHTML = out;
}
this.gotoPage = function(start) {
var t = RH.getSearchResultTable();
var pageSize = parseInt(t._o_iget("page-size"));
if (start == null || start < 0 || !isFinite(start)) {
start = parseInt(t._o_iget("start"));
if (!isFinite(start) || start < 0)
start = 0;
}
if (pageSize < 0 || !isFinite(pageSize)) pageSize = 10;
start = WmsHelper.getStartIndex(start, pageSize);
this.search(this.bssid, start, pageSize);
}
this.toggleSort = function(name) {
SrchH.scToggleII(this.srt.sc, this.srt.groupBy, name);
this.gotoPage();
}
this.toggleDetails = function(x) {
SrchH.toggleDetails(x);
}
this.toggleGroup = function(x) {
SrchH.toggleGroup(x);
}
this.onGroupByChange = function(x) {
var n = x.options[x.selectedIndex].value;
if (n.length <= 0) n = null;
this.srt.groupBy = n;
if (n) SrchH.scSetActive(this.srt.sc, n);
this.gotoPage();
}
}
this.assocClientsHelper = new AssocClientsHelper(this.srtStaAp);
this.setNavTree = function(crnt) {
var url = "./reports.html";
CustomReports.load();
var crs = CustomReports.crs;
var aqt = this.bAqtSelector ? "&aqt-selector=yes" : "";
if (crnt == null) crnt = "ap-active-rogue";
with (ArciNavList) {
C();
NI("ap-reports", "AP Reports", null, crnt);
LI("ap-active-rogue", "Active Rogue APs",
url + "?mode=ap-active-rogue" + aqt, crnt);
LI("ap-all-rogue", "All Rogue APs",
url + "?mode=ap-all-rogue" + aqt, crnt);
LI("ap-active-suspect-rogue", "Active Suspected Rogue APs",
url + "?mode=ap-active-suspect-rogue" + aqt, crnt);
LI("ap-all-suspect-rogue", "All Suspected Rogue APs",
url + "?mode=ap-all-suspect-rogue" + aqt, crnt);
LI("ap-active-valid", "Active Valid APs",
url + "?mode=ap-active-valid" + aqt, crnt);
LI("ap-inactive-valid", "Inactive Valid APs",
url + "?mode=ap-inactive-valid" + aqt, crnt);
LI("ap-all-valid", "All Valid APs",
url + "?mode=ap-all-valid" + aqt, crnt);
LI("ap-active-interfering", "Active Interfering APs",
url + "?mode=ap-active-interfering" + aqt, crnt);
LI("ap-all-interfering", "All Interfering APs",
url + "?mode=ap-all-interfering" + aqt, crnt);
LI("ap-active-known-interfering", "Active Known Interfering APs",
url + "?mode=ap-active-known-interfering" + aqt, crnt);
LI("ap-all-known-interfering", "All Known Interfering APs",
url + "?mode=ap-all-known-interfering" + aqt, crnt);
LI("ap-active-dos", "Active Disabled APs",
url + "?mode=ap-active-dos" + aqt, crnt);
LI("ap-all-dos", "All Disabled APs",
url + "?mode=ap-all-dos" + aqt, crnt);
LI("ap-top-congested", "Top Congested APs",
url + "?mode=ap-top-congested" + aqt, crnt);
E();
NI("sta-reports", "Client Reports", null, crnt);
LI("sta-active-interfering", "Active Interfering Clients",
url + "?mode=sta-active-interfering" + aqt, crnt);
LI("sta-active-valid", "Active Valid Clients",
url + "?mode=sta-active-valid" + aqt, crnt);
LI("sta-top-talker", "Top Talker Clients",
url + "?mode=sta-top-talker" + aqt, crnt);
E();
NI("custom-reports", "Custom Reports", null, crnt);
if (!ArciHelper.isReadOnlyUser()) {
LI("ap-create-report", "Create AP Report",
url + "?mode=ap-create-report" + aqt, crnt);
LI("sta-create-report", "Create Client Report",
url + "?mode=sta-create-report" + aqt, crnt);
}
if (!crs || crs.length <= 0) {
LI("none", "&lt;No Custom Report&gt;",
"javascript:void(0)", crnt);
}
else {
for (var i = 0; i < crs.length; i++) {
if(crs[i]) {
var id = "";
switch(crs[i].type) {
case "ap": id = "ap-custom-"; break;
case "sta": id = "sta-custom-"; break;
case "event": id = "event-custom-"; break;
case "plog": continue;
}
id += crs[i].name;
LI(HtmlHS.esc(id), HtmlHS.esc(crs[i].name),
HtmlHS.esc(crs[i].url) + aqt, crnt);
}
}
}
E();
set();
}
}
this.iresetForm = function(x) {
var f = x.form;
for (var i = 0; i < f.elements.length; i++) {
var e = f.elements[i];
if (e.disabled) continue;
switch (e.tagName.toUpperCase()) {
case "INPUT":
if (e.type.toUpperCase() == "TEXT")
e.value = e.defaultValue;
break;
case "SELECT": e.selectedIndex = 0; break;
}
}
}
this.igenApSearchTable = function(mode, objType, srtName, bCustom) {
var names = new Array(
"apgroup", "apname", "ssid", "bssid", "ip", "channel",
"phy-type", "rap-type", "status");
var titles = new Array(
"AP Group", "AP Name", "SSID", "BSSID", "IP Address", "Channel",
"Radio", "AP Type", "Status");
var out = null, bFirst = true;
with (HtmlHS) {
C();
B("form", "id", "search-form", "onsubmit",
"return RH.search();");
B("div", "class", "containerheader");
T("<h3>Search</h3>");
B("a", "class", "searchagain", "href",
"javascript:void(ArciHelper.toggleSearch())");
T("Hide Search");
E();
E();
TABLE("id", "search-table", "class", "datatable",
"cellspacing", "0");
B("colgroup");
B("col", "width", "25%"); E();
B("col", "width", "25%"); E();
B("col", "width", "25%"); E();
B("col", "width", "25%"); E();
E();
for (var i = 0, ix = 0; i < names.length; i++) {
if (ix % 2 == 0) TR();
TD("nowrap", "nowrap", "class", "labelcell");
T(titles[i]);
E();
TD("nowrap", "nowrap");
if (bFirst) {
bFirst = false;
T("<input type='hidden' name='mode' value='" +
mode + "'>");
T("<input type='hidden' name='obj-type' value='" +
objType + "'>");
T("<input type='hidden' name='srt-name' value='" +
srtName + "'>");
}
switch (names[i]) {
case "apgroup":
B( "select", "name", ".input.apgroup" );
var apArr = ApUtil.getApGroup();
T( "<option value='any'>Any</option>" );
for( var apId=0; apId<apArr.length; apId++ )
T( "<option value='"+apArr[apId].name+"'>"+apArr[apId].name+"</option>" );
E();
break;
case "apname":
B("input", "type", "text", "name", ".input.apname",
"title", "AP Name");
E();
break;
case "ssid":
B("input", "type", "text", "name", ".input.ssid",
"title", "SSID");
E();
break;
case "bssid":
B("input", "type", "text", "name", ".input.bssid",
"title",
"[0-9A-F]:[0-9A-F]:[0-9A-F]:[0-9A-F]:" +
"[0-9A-F]:[0-9A-F]");
E();
break;
case "ip":
B("input", "type", "text", "name", ".input.ip",
"title", "[1-254].[1-254].[1-254].[1-254]");
E();
break;
case "channel":
B("select", "name", ".input.channel");
T("<option value='-1' selected>Any</option>");
for (var j = 0; j < this.allChannels.length;
j++) {
var v = this.allChannels[j];
T("<option value='" + v + "'>" + v +
"</option>");
}
E();
break;
case "phy-type":
B("select", "name", ".input.phy-type");
T("<option value='' selected>Any</option>" +
"<option value='802.11a'>802.11a</option>" +
"<option value='802.11b'>802.11b</option>" +
"<option value='802.11g'>802.11g</option>");
E();
break;
case "rap-type":
B("select", "name", ".input.rap-type");
T("<option value='' selected>Any</option>" +
"<option value='dos'>Disabled Rogue</option>"+
"<option value='interfering'>Interfering</option>" +
"<option value='known-interfering'>Known Interfering</option>" +
"<option value='unsecure'>Rogue</option>" +
"<option value='suspect-unsecure'>Suspected Rogue</option>" +
"<option value='valid'>Valid</option>");
E();
break;
case "status":
B("select", "name", ".input.status");
T("<option value='' selected>Any</option>" +
"<option value='down'>Down</option>" +
"<option value='up'>Up</option>");
E();
break;
}
E();
if (ix % 2 == 1 || ix == names.length - 1)
E();
ix++;
}
E();
B("div", "class", "formoptions");
T("Number of results per page:&nbsp;");
B("select", "name", ".input.page-size");
T("<option value='5'>5</option>" +
"<option selected value='10'>10</option>" +
"<option value='25'>25</option>" +
"<option value='50'>50</option>" +
"<option value='100'>100</option>" +
"<option value='1000'>1000</option>" +
"<option value='2000'>2000</option>");
E();
T("&nbsp;");
B("input", "type", "submit", "class", "button",
"name", "Search", "value", "Search"); E();
T("&nbsp;");
B("input", "type", "button", "class", "button",
"name", "Reset", "value", "Reset",
"onclick", "RH.iresetForm(this)"); E();
T("&nbsp;");
if (!ArciHelper.isReadOnlyUser()) {
B("input", "type", "button", "class", "button",
"name", "Save As...", "value", "Save As...",
"onclick", "RH.cmdSaveReport()"); E();
if (CustomReports.has(RH.modeTitle)) {
T("&nbsp;");
B("input", "type", "button", "class", "button",
"name", "Delete Report", "value", "Delete Report",
"onclick", "RH.cmdDeleteReport()"); E();
}
}
E();
E();
out = toString();
C();
}
return out;
}
this.igenStaSearchTable = function(mode, objType, srtName, bCustom) {
var names = new Array(
"apname", "mac", "ssid", "bssid",
"phy-type", "channel", "rsta-type", "status", "ht_type");
var titles = new Array(
"AP Name", "MAC Address", "SSID", "BSSID",
"Radio", "Channel", "Client Type", "Status", "HT Type");
var out = null, bFirst = true;
with (HtmlHS) {
C();
B("form", "id", "search-form", "onsubmit",
"return RH.search();");
B("div", "class", "containerheader");
T("<h3>Search</h3>");
B("a", "class", "searchagain", "href",
"javascript:void(ArciHelper.toggleSearch())");
T("Hide Search");
E();
E();
TABLE("id", "search-table", "class", "datatable",
"cellspacing", "0");
B("colgroup");
B("col", "width", "25%"); E();
B("col", "width", "25%"); E();
B("col", "width", "25%"); E();
B("col", "width", "25%"); E();
E();
for (var i = 0, ix = 0; i < names.length; i++) {
if (ix % 2 == 0) TR();
TD("nowrap", "nowrap", "class", "labelcell");
T(titles[i]);
E();
TD("nowrap", "nowrap");
if (bFirst) {
bFirst = false;
T("<input type='hidden' name='mode' value='" +
mode + "'>");
T("<input type='hidden' name='obj-type' value='" +
objType + "'>");
T("<input type='hidden' name='srt-name' value='" +
srtName + "'>");
}
switch (names[i]) {
case "apname":
B("input", "type", "text", "name", ".input.apname",
"title", "AP Name");
E();
break;
case "mac":
B("input", "type", "text", "name", ".input.mac",
"title", "[0-9A-F]:[0-9A-F]:[0-9A-F]:[0-9A-F]:[0-9A-F]:[0-9A-F]");
E();
break;
case "ssid":
B("input", "type", "text", "name", ".input.ssid",
"title", "SSID");
E();
break;
case "bssid":
B("input", "type", "text", "name", ".input.bssid",
"title",
"[0-9A-F]:[0-9A-F]:[0-9A-F]:[0-9A-F]:" +
"[0-9A-F]:[0-9A-F]");
E();
break;
case "user":
B("input", "type", "text", "name", ".input.user",
"title", "User Name");
E();
break;
case "ip":
B("input", "type", "text", "name", ".input.ip",
"title", "[1-254].[1-254].[1-254].[1-254]");
E();
break;
case "channel":
B("select", "name", ".input.channel");
T("<option value='-1' selected>Any</option>");
for (var j = 0; j < this.allChannels.length;
j++) {
var v = this.allChannels[j];
T("<option value='" + v + "'>" + v +
"</option>");
}
E();
break;
case "phy-type":
B("select", "name", ".input.phy-type");
T("<option value='' selected>Any</option>" +
"<option value='802.11a'>802.11a</option>" +
"<option value='802.11b'>802.11b</option>" +
"<option value='802.11g'>802.11g</option>");
E();
break;
case "rsta-type":
B("select", "name", ".input.rsta-type");
T("<option value='' selected>Any</option>" +
"<option value='dos'>Disabled Rogue</option>"+
"<option value='interfering'>Interfering</option>" +
"<option value='valid'>Valid</option>");
E();
break;
case "status":
B("select", "name", ".input.status");
T("<option value='' selected>Any</option>" +
"<option value='down'>Down</option>" +
"<option value='failed'>Failed</option>"+
"<option value='up'>Up</option>");
E();
break;
case "ht_type":
B("select", "name", ".input.ht-type");
T("<option value='' selected>Any</option>" +
"<option value='none'>None</option>" +
"<option value='HT-20mhz'>HT-20mhz</option>" +
"<option value='HT-40mhz'>HT-40mhz</option>");
E();
break;
}
E();
if (ix % 2 == 1 || ix == names.length - 1)
E();
ix++;
}
E();
B("div", "class", "formoptions");
T("Number of results per page:&nbsp;");
B("select", "name", ".input.page-size");
T("<option value='5'>5</option>" +
"<option selected value='10'>10</option>" +
"<option value='25'>25</option>" +
"<option value='50'>50</option>" +
"<option value='100'>100</option>" +
"<option value='1000'>1000</option>" +
"<option value='2000'>2000</option>");
E();
T("&nbsp;");
B("input", "type", "submit", "class", "button",
"name", "Search", "value", "Search"); E();
T("&nbsp;");
B("input", "type", "button", "class", "button",
"name", "Reset", "value", "Reset",
"onclick", "RH.iresetForm(this)"); E();
T("&nbsp;");
if (!ArciHelper.isReadOnlyUser()) {
B("input", "type", "button", "class", "button",
"name", "Save As...", "value", "Save As...",
"onclick", "RH.cmdSaveReport()"); E();
if (CustomReports.has(RH.modeTitle)) {
T("&nbsp;");
B("input", "type", "button", "class", "button",
"name", "Delete Report", "value", "Delete Report",
"onclick", "RH.cmdDeleteReport()"); E();
}
}
E();
E();
out = toString();
C();
}
return out;
}
this.genSearchTable = function() {
var out = null, bCustom = false;
if (this.mode == "ap-custom" || this.mode == "sta-custom")
bCustom = true;
switch (this.objType) {
case "ap": default:
out = this.igenApSearchTable(this.mode, this.objType,
this.srtName, bCustom);
break;
case "sta":
out = this.igenStaSearchTable(this.mode, this.objType,
this.srtName, bCustom);
break;
}
out = ArciHelper.nscHead + out + ArciHelper.nscTail;
var x = document.getElementById("search-container");
if (x) x.innerHTML = out;
var t = this.getSearchTable();
var nvs = this.disabledNVs;
for (var i = 0; nvs && i < nvs.length; i++) {
var o = t._o_iretrieve(nvs[i]);
if (o && o.input)
o.input.disabled = true;
}
}
this.cvtloc = function(loc) {
var re = new RegExp("([0-9]+)\.([0-9]+)\.([0-9]+)");
loc = JsspCore.trim(loc);
if (loc == null || loc.length <= 0)
return 0;
var r;
if ((r = re.exec(loc)) == null || r[0].length != loc.length)
return NaN;
return WmsHelper.LID_Make(RegExp.$1, RegExp.$2, RegExp.$3);
}
this.search = function() {
var url = "./reports.html";
var t = this.getSearchTable();
var f = this.getSearchForm();
var x = null;
var args = "mode=" + this.mode;
if (this.bAqtSelector) args += "&aqt-selector=yes";
if (this.objType == "ap") {
var err = "";
if ((x = t._o_iget("apgroup")) && x.length > 0 )
args += "&apgroup=" + escape(x);
if ((x = t._o_iget("name")) && x.length > 0)
args += "&name=" + escape(x);
if ((x = t._o_iget("ssid")) && x.length > 0)
args += "&ssid=" + escape(x);
if ((x = t._o_iget("ip")) && x.length > 0)
args += "&ip=" + escape(x);
if ((x = t._o_iget("bssid")) && x.length > 0)
args += "&bssid=" + escape(x);
if (isFinite(x = parseInt(t._o_iget("channel"))) && x > 0)
args += "&channel=" + x;
args += "&phy-type=" + escape(t._o_iget("phy-type"));
args += "&rap-type=" + escape(t._o_iget("rap-type"));
args += "&status=" + escape(t._o_iget("status"));
if (this.srt.groupBy)
args += "&group-by=" + escape(this.srt.groupBy);
if (f.elements[".input.page-size"])
args += "&page-size=" +
f.elements[".input.page-size"].value;
args += "&sort-criteria=" +
escape(SrchH.scToString(this.srt.sc));
if (err.length > 0) {
alert(err);
return false;
}
}
else if (this.objType == "sta") {
var err = "";
if ((x = t._o_iget("apname")) && x.length > 0)
args += "&apname=" + escape(x);
if ((x = t._o_iget("mac")) && x.length > 0)
args += "&mac=" + escape(x);
if ((x = t._o_iget("ssid")) && x.length > 0)
args += "&ssid=" + escape(x);
if ((x = t._o_iget("bssid")) && x.length > 0)
args += "&bssid=" + escape(x);
if (isFinite(x = parseInt(t._o_iget("channel"))) && x > 0)
args += "&channel=" + x;
args += "&phy-type=" + escape(t._o_iget("phy-type"));
args += "&rsta-type=" + escape(t._o_iget("rsta-type"));
args += "&status=" + escape(t._o_iget("status"));
if ((x = t._o_iget("ht-type")) && x.length > 0)
args += "&ht-type=" + escape(x);
if (this.srt.groupBy)
args += "&group-by=" + escape(this.srt.groupBy);
if (f.elements[".input.page-size"])
args += "&page-size=" +
f.elements[".input.page-size"].value;
args += "&sort-criteria=" +
escape(SrchH.scToString(this.srt.sc));
if (err.length > 0) {
alert(err);
return false;
}
}
window.location = url + "?" + args;
return false;
}
this.gotoPage = function(start) {
var t = this.getSearchResultTable();
var pageSize = parseInt(t._o_iget("page-size"));
if (start == null || start < 0 || !isFinite(start)) {
start = this.start;
if (!isFinite(start) || start < 0)
start = 0;
}
if (pageSize < 0 || !isFinite(pageSize)) pageSize = 10;
start = WmsHelper.getStartIndex(start, pageSize);
var url = window.location.pathname + "?";
url += "mode=" + this.mode + "&start=" + start +
"&page-size=" + pageSize;
for (var i in this.sc) {
if (i != "start" && i != "page-size")
url += "&" + i + "=" + this.sc[i];
}
if (this.srt.groupBy)
url += "&group-by=" + escape(this.srt.groupBy);
url += "&sort-criteria=" + escape(SrchH.scToString(this.srt.sc));
window.location = url;
return true;
}
this.toggleSort = function(name) {
SrchH.scToggleII(this.srt.sc, this.srt.groupBy, name);
this.gotoPage();
}
this.toggleDetails = function(x) {
SrchH.toggleDetails(x);
}
this.toggleGroup = function(x) {
SrchH.toggleGroup(x);
}
this.onGroupByChange = function(x) {
var n = x.options[x.selectedIndex].value;
if (n.length <= 0) n = null;
this.srt.groupBy = n;
if (n) SrchH.scSetActive(this.srt.sc, n);
this.gotoPage();
}
this.ipopulateListeningAms = function(bAp, mac) {
var args = "opcode=wlm-listening-ams&mac=" + mac;
var r = WmsHelper.httpGet(args);
if (r.status != 200 || !r.ok) {
alert("can't query server: " + r.reason);
return "";
}
var ams = new Array();
var x = r.dom.getElementsByTagName("aruba");
if (x == null || x.length <= 0) return;
x = x[0];
var nra = 0;
for (var i = x.firstChild; i != null; i = i.nextSibling) {
var o;
switch (i.tagName) {
case "am":
o = new WlmAM();
WlmHelper.amParseDom(o, i);
ams[ams.length] = o;
var fqln = new FQLN(o.fqln);
if (o.signal > 0 && fqln &&
fqln.campusName && fqln.campusName.length > 0 &&
fqln.buildingName && fqln.buildingName.length > 0) {
nra++;
}
break;
}
}
function CMP(a, b) {
var v;
if ((v = a.signal - b.signal) != 0) return -v;
if (a.name < b.name) return -1;
if (a.name > b.name) return 1;
if (a.phyType < b.phyType) return -1;
if (a.phyType > b.phyType) return 1;
return 0;
}
ams.sort(CMP);
var lurl = null;
if (ams && ams.length > 0) {
var fqln = null;
for (var i = 0; i < ams.length; i++) {
var fqlnii = new FQLN(ams[i].fqln);
if (ams[i].signal > 0 && fqlnii &&
fqlnii.campusName && fqlnii.campusName.length > 0 &&
fqlnii.buildingName && fqlnii.buildingName.length > 0) {
fqln = fqlnii;
break;
}
}
if (fqln) {
lurl = "javascript:void(WmsHelper.aqtLaunch(" +
"\"" + JsspCore.jsEsc(fqln.campusName, true) + "\"," +
"\"" + JsspCore.jsEsc(fqln.buildingName, true) + "\"," +
"\"" + JsspCore.jsEsc(mac, true) + "\"))";
}
}
var out = null;
with (HtmlHS) {
C();
T(ArciHelper.nscHead);
B("div", "class", "containerheader");
T("<h3>Listening Air Monitors / APs</h3>");
if (nra > 0 && lurl)
T("<a href='" + lurl + "'>Locate</a>");
E();
TABLE("class", "datatable", "cellspacing", "0");
TR();
TH("nowrap", null); T("RSSI"); E();
TH("nowrap", null); T("Name"); E();
TH("nowrap", null); T("AP Group"); E();
TH("nowrap", null); T("IP Address"); E();
TH("nowrap", null); T("AP Type"); E();
TH("nowrap", null); T("Type"); E();
TH("nowrap", null); T("Radio"); E();
E();
if (ams.length <= 0) {
TR();
TD("colspan", "7");
T("No listening AM's found.");
E();
E();
}
else {
for (var i = 0; i < ams.length; i++) {
var a = ams[i], url;
if (bAp)
url = "./monitor.am.html?mode=am-ap" +
"&am-ip=" + a.ip +"&bssid=" + mac;
else
url = "./monitor.am.html?mode=am-sta" +
"&am-ip=" + a.ip +"&mac=" + mac;
TR("_o_rowType", "normal");
TD("nowrap", null);
TII(a.signal);
E();
TD("nowrap", null);
TII(a.name);
E();
TD("nowrap", null);
if (a.type == "soft-ap")
T(a.apgroup);
else {
B("A", "href", url);
T(a.apgroup);
E();
}
E();
TD("nowrap", null);
TII(a.ip);
E();
TD("nowrap", null);
TII(a.apType);
E();
TD("nowrap", null);
TII(ArciHelper.getApType(a.type));
E();
TD("nowrap", null);
TII(a.phyType);
E();
E();
}
}
E();
T(ArciHelper.nscTail);
out = toString();
C();
}
return out;
}
this.irealSearch = function(args) {
var r = WmsHelper.httpGet(args);
if (r.status != 200 || !r.ok) {
alert("can't query server: " + r.reason);
return;
}
var sr = new WlmSearchResult();
sr.pageSize = this.sc["page-size"];
var x = r.dom.getElementsByTagName("summary");
if (x != null && x.length > 0) {
WlmHelper.summaryParseDom(sr.summary, x[0]);
}
var x = r.dom.getElementsByTagName("aruba");
if (x == null || x.length <= 0) return;
x = x[0];
for (var i = x.firstChild; i != null; i = i.nextSibling) {
var o;
switch (i.tagName) {
case "start": sr.start = WmsHelper.nodeToInt(i); break;
case "length": sr.length = WmsHelper.nodeToInt(i); break;
case "total": sr.total = WmsHelper.nodeToInt(i); break;
case "ap":
sr.aps[sr.aps.length] = o = new WlmAP();
WlmHelper.apParseDom(o, i);
break;
case "am":
sr.ams[sr.ams.length] = o = new WlmAM();
WlmHelper.amParseDom(o, i);
break;
case "sta":
sr.stas[sr.stas.length] = o = new WlmSTA();
WlmHelper.staParseDom(o, i);
break;
}
}
sr.start = WmsHelper.getStartIndex(sr.start, sr.pageSize);
return sr;
}
this.genSearchResultTable = function(srt, id, title, sr, os, bCustom) {
var out = null;
with (HtmlHS) {
C();
B("div", "class", "containerheader");
if((this.objType == "ap" && (this.mode == "ap-active-valid" ||
this.mode == "ap-inactive-valid" ||
this.mode == "ap-all-valid")) ||
(this.mode == "ap-create-report") ||
this.objType == "sta") {
T("<h3>" + title + "</h3>" +
"<a class='searchagain' href=\"javascript:void(" +
"ArciHelper.toggleSearch())\">" +
"<span id='toggle-search-link' " +
"name='toggle-search-link'>" +
"Search</span></a>");
} else {
T("<h3>" + title + "</h3>");
}
E();
out = toString();
C();
}
if(this.mode == "ap-create-report") {
this.disabledNVs = ["rap-type"];
}
if (os && os.length > 0) {
for (var i=0; i<os.length; i++) {
os[i].ssid = WebUtil.parseESSIDwithSpaces(os[i].ssid);
}
}
with (srt) {
clear();
out += titleRow(null) +
header(id) +
headerRow();
if (os == null || os.length <= 0)
out += emptyRow();
else
out += dataRows(os) +
pageLinksRow(sr.start, this.pageSizes, sr.pageSize,
sr.length, sr.total, 4);
out += footer();
}
if (os && os.length > 0 && this.bAqtSelector) {
with (HtmlHS) {
C();
B("div", "class", "formoptions");
B("input", "type", "button", "class", "button",
"value", "Select",
"onclick", "RH.cmdAqtSelect(this)"); E();
T("&nbsp;");
B("input", "type", "button", "class", "button",
"value", "Cancel", "onclick",
"RH.cmdAqtCancel(this, 'valid')"); E();
E();
out += toString();
C();
}
}
else if (os && os.length > 0) {
with (HtmlHS) {
C();
B("div", "class", "formoptions");
B("input", "type", "button", "class", "button",
"value", "Status",
"onclick", "RH.cmdStatus(this)"); E();
T("&nbsp;");
if (!ArciHelper.isReadOnlyUser()) {
B("input", "type", "button", "class", "button",
"value", "Set as Valid", "onclick",
"RH.cmdSetType(this, 'valid')"); E();
T("&nbsp;");
B("input", "type", "button", "class", "button",
"value", "Set as Interfering", "onclick",
"RH.cmdSetType(this, 'interfering')"); E();
T("&nbsp;");
if (this.objType == "ap") {
B("input", "type", "button", "class", "button",
"value", "Set as Known Interfering", "onclick",
"RH.cmdSetType(this, 'known-interfering')"); E();
T("&nbsp;");
B("input", "type", "button", "class", "button",
"value", "Set as Rogue", "onclick",
"RH.cmdSetType(this, 'unsecure')"); E();
T("&nbsp;");
B("input", "type", "button", "class", "button",
"value", "Set as Suspected Rogue", "onclick",
"RH.cmdSetType(this, 'suspect-unsecure')"); E();
T("&nbsp;");
}
B("input", "type", "button", "class", "button",
"value", "Disable", "onclick",
"RH.cmdSetType(this, 'dos')"); E();
T("&nbsp;");
B("input", "type", "button", "class", "button",
"value", "Clear", "onclick",
"RH.cmdSetType(this, 'clear')"); E();
T("&nbsp;");
if (CustomReports.has(RH.modeTitle)) {
if (this.objType == "ap") {
B("input", "type", "button", "class", "button",
"name", "Delete Report",
"value", "Delete Report",
"onclick", "RH.cmdDeleteReport()"); E();
}
else {
B("input", "type", "button", "class", "button",
"name", "Delete Report",
"value", "Delete Report",
"onclick", "RH.cmdDeleteReport()"); E();
}
T("&nbsp;");
}
}
E();
out += toString();
C();
}
} else {
with (HtmlHS) {
C();
B("div", "class", "formoptions");
if (CustomReports.has(RH.modeTitle)) {
if (this.objType == "ap") {
B("input", "type", "button", "class", "button",
"name", "Delete Report",
"value", "Delete Report",
"onclick", "RH.cmdDeleteReport()"); E();
}
else {
B("input", "type", "button", "class", "button",
"name", "Delete Report",
"value", "Delete Report",
"onclick", "RH.cmdDeleteReport()"); E();
}
T("&nbsp;");
}
E();
out += toString();
C();
}
}
out = ArciHelper.nscHead + out + ArciHelper.nscTail;
return out;
}
this.apRealSearch = function(start, pageSize) {
var t = this.getSearchTable();
var f = this.getSearchForm();
var x = null;
var args = "opcode=wlm-search";
if (this.srt == this.srtApValid)
args += "&class=vap";
else if (this.srt == this.srtApPerf)
args += "&class=top-congested";
else
args += "&class=ap";
args += "&start=" + start + "&page-size=" + pageSize;
if ((x = t._o_iget("apgroup")) && x != "any" && x.length > 0)
args += "&apgroup=" + escape(x);
if ((x = t._o_iget("apname")) && x.length > 0)
args += "&apname=" + escape(x);
if ((x = t._o_iget("ssid")) && x.length > 0)
args += "&ssid=" + escape(x);
if ((x = t._o_iget("ip")) && x.length > 0)
args += "&ip=" + escape(x);
if ((x = t._o_iget("bssid")) && x.length > 0)
args += "&bssid=" + escape(x);
if (isFinite(x = parseInt(t._o_iget("channel"))) && x > 0)
args += "&channel=" + escape(x);
if ((x = t._o_iget("phy-type")) && x.length > 0)
args += "&phy-type=" + escape(x);
if ((x = t._o_iget("rap-type")) && x.length > 0)
args += "&rap-type=" + escape(x);
if ((x = t._o_iget("status")) && x.length > 0)
args += "&status=" + escape(x);
args += "&sort-criteria=" + escape(SrchH.scToString(this.srt.sc));
var sr = this.irealSearch(args);
var out = this.genSearchResultTable(
this.srt, "search-result-table", "Search Result",
sr, sr.aps, this.mode == "ap-custom");
var x = document.getElementById("search-result");
x.innerHTML = out;
this.getSearchResultTable();
return true;
}
this.staRealSearch = function(start, pageSize) {
var t = this.getSearchTable();
var f = this.getSearchForm();
var x = null;
var args = "opcode=wlm-search";
if (this.srt == this.srtStaPerf)
args += "&class=top-talker";
else
args += "&class=sta";
args += "&start=" + start + "&page-size=" + pageSize;
if ((x = t._o_iget("apname")) && x.length > 0)
args += "&apname=" + escape(x);
if ((x = t._o_iget("mac")) && x.length > 0)
args += "&mac=" + escape(x);
if ((x = t._o_iget("ssid")) && x.length > 0)
args += "&ssid=" + escape(x);
if ((x = t._o_iget("bssid")) && x.length > 0)
args += "&bssid=" + escape(x);
if ((x = t._o_iget("user")) && x.length > 0)
args += "&user=" + escape(x);
if ((x = t._o_iget("ip")) && x.length > 0)
args += "&ip=" + escape(x);
if ((x = t._o_iget("phy-type")) && x.length > 0)
args += "&phy-type=" + escape(x);
if (isFinite(x = parseInt(t._o_iget("channel"))) && x > 0)
args += "&channel=" + x;
if ((x = t._o_iget("rsta-type")) && x.length > 0)
args += "&rsta-type=" + escape(x);
if ((x = t._o_iget("status")) && x.length > 0)
args += "&status=" + escape(x);
if ((x = t._o_iget("ht-type")) && x.length > 0)
args += "&ht-type=" + escape(x);
args += "&sort-criteria=" + escape(SrchH.scToString(this.srt.sc));
var sr = this.irealSearch(args);
var out = this.genSearchResultTable(
this.srt, "search-result-table", "Search Result",
sr, sr.stas, this.mode == "sta-custom");
var x = document.getElementById("search-result");
x.innerHTML = out;
this.getSearchResultTable();
return true;
}
this.realSearch = function(start, pageSize) {
if (this.mode.indexOf("ap-") == 0)
return this.apRealSearch(start, pageSize);
else if (this.mode.indexOf("sta-") == 0)
return this.staRealSearch(start, pageSize);
return false;
}
this.apLoad = function(bssid, phy) {
var args = "opcode=wlm-search&class=ap&start=0&page-size=1" +
"&bssid=" + escape(bssid);
if (phy && phy.length > 0)
args += "&phy-type=" + phy;
var sr = this.irealSearch(args);
var ap = sr.aps.length > 0 ? sr.aps[0] : null;
if (ap == null) {
with (HtmlHS) {
C();
T(ArciHelper.nscHead);
B("div", "class", "containerheader");
T("<h3>AP Details</h3>");
E();
TABLE("class", "datatable", "cellspacing", "0");
TR();
TD();
T("AP with BSSID " + bssid + " Not Found!");
E();
E();
E();
T(ArciHelper.nscTail);
out = toString();
C();
}
var x = document.getElementById("search-result");
x.innerHTML = out;
return;
}
with (HtmlHS) {
var type = ArciHelper.getApType(ap.type);
var oui = ap.oui;
var atl = new Array("class", "labelcell", "nowrap", "nowrap");
var atd = new Array("nowrap", "nowrap");
C();
T(ArciHelper.nscHead);
B("div", "class", "containerheader");
T("<h3>AP Details</h3>");
E();
TABLE("cellspacing", "0");
B("colgroup");
B("col", "width", "25%"); E();
B("col", "width", "25%"); E();
B("col", "width", "25%"); E();
B("col", "width", "25%"); E();
E();
TR();
TD(atl); T("Manufacturer"); E();
TD(atd); TII(oui); E();
TD(atl); T("Name"); E();
TD(atd); TII(ap.name); E();
E();
TR();
TD(atl); T("Ap Group"); E();
TD(atd);T(ap.apgroup); E();
TD(atl); T("IP Address"); E();
TD(atd); TII((ap.ip == "255.255.255.255")?"N/A":ap.ip); E();
E();
TR();
TD(atl); T("SSID"); E();
var strHTMLEssid = WebUtil.parseESSIDwithSpaces(ap.ssid);
TD(atd); TII(strHTMLEssid); E();
TD(atl); T("BSSID"); E();
TD(atd); TII(ap.bssid); E();
E();
TR();
TD(atl); T("Radio"); E();
TD(atd); TII(ap.phyType); E();
TD(atl); T("Channel"); E();
TD(atd); TII(ap.channel); E();
E();
TR();
TD(atl); T("Type"); E();
TD(atd); T(ArciHelper.genApTypeIcon(ap.rapType)); E();
TD(atl); T("AP Type"); E();
TD(atd); TII(type); E();
E();
TR();
TD(atl); T("Status"); E();
TD(atd); TII(ap.status); E();
TD(atl); T("Up Clients"); E();
TD(atd); TII(ap.nStas); E();
E();
TR();
TD(atl); T("Last Seen"); E();
TD(atd); T(WmsHelper.formatTime(ap.modifiedTime)); E();
E();
if (!ArciHelper.isReadOnlyUser()) {
TR();
TD(atd, "colspan", "4");
B("input", "type", "button", "class", "button",
"value", "Set as Valid", "onclick",
"RH.cmdSetTypeII(\"" + bssid + "\", 'valid')"); E();
T("&nbsp;");
B("input", "type", "button", "class", "button",
"value", "Set as Interfering", "onclick",
"RH.cmdSetTypeII(\"" + bssid + "\", 'interfering')"); E();
T("&nbsp;");
if (this.objType == "ap") {
B("input", "type", "button", "class", "button",
"value", "Set as Known Interfering", "onclick",
"RH.cmdSetTypeII(\"" + bssid + "\", 'known-interfering')"); E();
T("&nbsp;");
B("input", "type", "button", "class", "button",
"value", "Set as Rogue", "onclick",
"RH.cmdSetTypeII(\"" + bssid + "\", 'unsecure')"); E();
T("&nbsp;");
B("input", "type", "button", "class", "button",
"value", "Set as Suspect Rogue", "onclick",
"RH.cmdSetTypeII(\"" + bssid + "\", 'suspect-unsecure')"); E();
T("&nbsp;");
}
B("input", "type", "button", "class", "button",
"value", "Disable", "onclick",
"RH.cmdSetTypeII(\"" + bssid + "\", 'dos')"); E();
E();
E();
}
E();
T(ArciHelper.nscTail);
out = toString();
C();
}
out += this.ipopulateListeningAms(true, bssid, false);
out += "<div id='assoc-clients-container'></div>";
var x = document.getElementById("search-result");
x.innerHTML = out;
this.assocClientsHelper.search(bssid, 0, 0);
}
this.staLoad = function(mac, phy) {
var args = "opcode=wlm-search&class=sta&start=0&page-size=1" +
"&mac=" + escape(mac);
if (phy && phy.length > 0)
args += "&phy-type=" + phy;
var sr = this.irealSearch(args);
var sta = sr.stas.length > 0 ? sr.stas[0] : null;
if (sta == null) {
with (HtmlHS) {
C();
T(ArciHelper.nscHead);
B("div", "class", "containerheader");
T("<h3>Client Details</h3>");
E();
TABLE("class", "datatable", "cellspacing", "0");
TR();
TD();
T("Client with MAC Address " + mac + " Not Found!");
E();
E();
E();
T(ArciHelper.nscTail);
out = toString();
C();
}
var x = document.getElementById("search-result");
x.innerHTML = out;
return;
}
with (HtmlHS) {
var macOui = sta.oui;
var bssidOui = sta.apoui;
var atl = new Array("class", "labelcell", "nowrap", "nowrap");
var atd = new Array("nowrap", "nowrap");
C();
T(ArciHelper.nscHead);
B("div", "class", "containerheader");
T("<h3>Client Details</h3>");
E();
TABLE("cellspacing", "0");
B("colgroup");
B("col", "width", "25%"); E();
B("col", "width", "25%"); E();
B("col", "width", "25%"); E();
B("col", "width", "25%"); E();
E();
TR();
TD(atl); T("MAC Manufacturer"); E();
TD(atd); TII(macOui); E();
TD(atl); T("MAC Address"); E();
TD(atd); TII(sta.mac); E();
E();
TR();
TD(atl); T("AP Manufacturer"); E();
TD(atd); TII(bssidOui); E();
TD(atl); T("BSSID"); E();
TD(atd); TII(sta.bssid); E();
E();
TR();
var strHTMLEssid = WebUtil.parseESSIDwithSpaces(sta.ssid);
TD(atl); T("SSID"); E();
TD(atd); TII(strHTMLEssid); E();
TD(atl); T("Client Type"); E();
TD(atd); T(ArciHelper.genStaTypeIcon(sta.rstaType)); E();
E();
TR();
TD(atl); T("Radio"); E();
TD(atd); TII(sta.phyType); E();
TD(atl); T("Channel"); E();
TD(atd); TII(sta.channel); E();
E();
TR();
TD(atl); T("Status"); E();
TD(atd); TII(sta.status); E();
TD(atl); T("Last Seen"); E();
TD(atd); T(WmsHelper.formatTime(sta.modifiedTime)); E();
E();
if (!ArciHelper.isReadOnlyUser()) {
TR();
TD(atd, "colspan", "4");
B("input", "type", "button", "class", "button",
"value", "Set as Valid", "onclick",
"RH.cmdSetTypeII(\"" + sta.mac + "\", 'valid')"); E();
T("&nbsp;");
B("input", "type", "button", "class", "button",
"value", "Set as Interfering", "onclick",
"RH.cmdSetTypeII(\"" + sta.mac + "\", 'interfering')"); E();
T("&nbsp;");
B("input", "type", "button", "class", "button",
"value", "Disable", "onclick",
"RH.cmdSetTypeII(\"" + sta.mac + "\", 'dos')"); E();
E();
E();
}
E();
T(ArciHelper.nscTail);
out = toString();
C();
}
out += this.ipopulateListeningAms(false, mac, false);
var x = document.getElementById("search-result");
x.innerHTML = out;
}
this.cmdStatus = function() {
var t = this.getSearchResultTable();
var xs = t._o_getSelected();
var name = this.objType == "ap" ? "bssid" : "mac";
var objs = new Array();
var phys = new Array();
for (var i = 0; xs && i < xs.length; i++) {
var v = t.rows[xs[i]].getAttribute(name);
var vv = t.rows[xs[i]].getAttribute("phy-type");
if (v && v.length > 0 && vv && vv.length > 0) {
objs[objs.length] = v;
phys[phys.length] = vv;
}
}
if (objs.length != 1) {
var name = this.objType == "ap" ? "AP" : "client";
alert("You should select a single " + name +
" to see status.");
return;
}
var url = window.location.pathname;
if (this.objType == "ap")
url += "?mode=ap&bssid=" + objs[0] + "&phy-type=" + phys[0];
else
url += "?mode=sta&mac=" + objs[0] + "&phy-type=" + phys[0];
window.location = url;
}
this.cmdSetType = function(x, type) {
var t = this.getSearchResultTable();
var xs = t._o_getSelected();
var name = this.objType == "ap" ? "bssid" : "mac";
var objs = new Array();
for (var i = 0; xs && i < xs.length; i++) {
var v = t.rows[xs[i]].getAttribute(name);
if (v && v.length > 0)
objs[objs.length] = v;
}
if (objs.length <= 0) {
var name = this.objType == "ap" ? "AP" : "client";
alert("Please select " + name + "s first!");
return;
}
var bsp = objs.length >= 30;
if (bsp) {
if (type != "clear")
WmsHelper.showProgress("setting types...");
else
WmsHelper.showProgress("clearing...");
}
var err = "";
var cmds = new Array();
for (var i = 0; i < objs.length; i++) {
if (cmds.length >= 7) {
if (bsp)
WmsHelper.setProgressDesc(
(type!="clear"?"setting types: ":"clearing: ") +
(i - cmds.length) + "-" + i + "...");
for( var j=0; j<cmds.length; j++ ) {
var xDoc = WebUtil.execXml( WebUtil.execCommandContextXml+"?"+cmds[j] );
var dataNode = (xDoc != null) ? WebUtil.getResult(xDoc) : null;
var result   = WebUtil.isError(dataNode);
if( result )
err += result + "\n";
}
cmds.length = 0;
}
if (type != "clear") {
if (this.objType == "ap")
cmds[cmds.length] = "exit $ wms ap \"" + objs[i] +
"\" mode " + type;
else
cmds[cmds.length] = "exit $ wms client \"" + objs[i] +
"\" mode " + type;
}
else {
cmds[cmds.length] = "exit $ clear wms " +
(this.objType == "ap" ? "ap" : "client") +
" \"" + objs[i] + "\"";
}
}
if (cmds.length > 0) {
if (bsp)
WmsHelper.setProgressDesc(
(type!="clear"?"setting types: ":"clearing: ") +
(i - cmds.length) + "-" + i + "...");
for( var i=0; i<cmds.length; i++ ) {
var xDoc = WebUtil.execXml( WebUtil.execCommandContextXml+"?"+cmds[i] );
var dataNode = (xDoc != null) ? WebUtil.getResult(xDoc) : null;
var dataErr  = "";
if( dataErr = WebUtil.isError(dataNode) ) {
err += dataErr + "\n";
}
}
cmds.length = 0;
}
if (bsp) WmsHelper.hideProgress();
if (err.length > 0)
alert(err);
var url = window.location.href;
if (this.objType == "sta") url += "&ntw=true";
window.location.href = url;
}
this.cmdSetTypeII = function(mac, type) {
var cmd = "exit $ wms " + (this.objType == "ap" ? "ap" : "client") +
" \"" + mac + "\" mode " + type;
var xDoc = WebUtil.execXml( WebUtil.execCommandContextXml+"?"+cmd );
var dataNode = (xDoc != null) ? WebUtil.getResult(xDoc) : null;
var result   = WebUtil.isError(dataNode);
if( result ) {
alert( result );
return;
}
window.location.href = window.location.href;
}
this.cmdSaveReport = function() {
var name = prompt("Please Enter Name", "");
if (name == null)
{
return false;
}
else if( (name = HtmlHS.trim(name)) == null || name.length <= 0)
{
alert ("Invalid name. Report cannot be saved.");
return false;
}
var id = escape(name);
var url = (WmsHelper.isSwitch() ? "/screens" : "") +
"/wmsi/reports.html";
var t = this.getSearchTable();
var f = this.getSearchForm();
var x = null;
var args = "mode=" + this.objType + "-custom" +
"&mode-title=" + escape(name) +
"&obj-type=" + this.objType + "&srt-name=" + this.srtName;
if (this.objType == "ap") {
var err = "";
if ((x = t._o_iget("apgroup")) && x != "any" && x.length > 0)
args += "&apgroup=" + escape(x);
if ((x = t._o_iget("name")) && x.length > 0)
args += "&name=" + escape(x);
if ((x = t._o_iget("ssid")) && x.length > 0)
args += "&ssid=" + escape(x);
if ((x = t._o_iget("ip")) && x.length > 0)
args += "&ip=" + escape(x);
if ((x = t._o_iget("bssid")) && x.length > 0)
args += "&bssid=" + escape(x);
if (isFinite(x = parseInt(t._o_iget("channel"))) && x > 0)
args += "&channel=" + x;
args += "&phy-type=" + escape(t._o_iget("phy-type"));
args += "&rap-type=" + escape(t._o_iget("rap-type"));
args += "&status=" + escape(t._o_iget("status"));
if (this.srt.groupBy)
args += "&group-by=" + escape(this.srt.groupBy);
if (f.elements[".input.page-size"])
args += "&page-size=" +
f.elements[".input.page-size"].value;
args += "&sort-criteria=" +
escape(SrchH.scToString(this.srt.sc));
if (err.length > 0) {
alert(err);
return false;
}
}
else if (this.objType == "sta") {
var err = "";
if ((x = t._o_iget("apgroup")) && x != "any" && x.length > 0)
args += "&apgroup=" + escape(x);
if ((x = t._o_iget("mac")) && x.length > 0)
args += "&mac=" + escape(x);
if ((x = t._o_iget("ssid")) && x.length > 0)
args += "&ssid=" + escape(x);
if ((x = t._o_iget("bssid")) && x.length > 0)
args += "&bssid=" + escape(x);
if ((x = t._o_iget("user")) && x.length > 0)
args += "&user=" + escape(x);
if ((x = t._o_iget("ip")) && x.length > 0)
args += "&ip=" + escape(x);
if (isFinite(x = parseInt(t._o_iget("channel"))) && x > 0)
args += "&channel=" + x;
args += "&phy-type=" + escape(t._o_iget("phy-type"));
args += "&rsta-type=" + escape(t._o_iget("rsta-type"));
args += "&status=" + escape(t._o_iget("status"));
if (this.srt.groupBy)
args += "&group-by=" + escape(this.srt.groupBy);
if (f.elements[".input.page-size"])
args += "&page-size=" +
f.elements[".input.page-size"].value;
args += "&sort-criteria=" +
escape(SrchH.scToString(this.srt.sc));
if (err.length > 0) {
alert(err);
return false;
}
}
url += "?" + args;
CustomReports.add(name, this.objType, url);
if (CustomReports.save())
alert("Custom report \"" + name + "\" is saved!");
this.setNavTree(this.mode);
}
this.cmdDeleteReport = function() {
var name = this.modeTitle;
CustomReports.del(name);
CustomReports.save();
alert("Custom report \"" + name + "\" is deleted!");
this.setNavTree(this.mode);
window.location.reload();
}
this.getSearchTable = function() {
var x = document.getElementById("search-table");
if (x) JsxwTableHelper.init(x);
return x;
}
this.getSearchForm = function() {
x = document.getElementById("search-form");
if (x) JsxwTableHelper.init(x);
return x;
}
this.getSearchResultTable = function() {
x = document.getElementById("search-result-table");
if (x) JsxwTableHelper.init(x, 1, ".check.");
return x;
}
this.initSearch = function(q) {
var x = null, t = null, f = null;
if ((x = q.getValue("mode")) == null)
x = "ap-active-rogue";
this.mode = x;
if ((x = q.getValue("mode-title")))
this.modeTitle = x;
if ((x = q.getValue("obj-type")))
this.objType = x;
if ((x = q.getValue("srt-name")))
this.srtName = x;
if (this.mode.indexOf("ap-") == 0) {
if (this.objType != "ap")
this.objType = "ap";
if (this.srtName && this.srtName.indexOf("ap") != 0)
this.srtName = "ap";
}
if (this.mode.indexOf("sta-") == 0) {
if (this.objType != "sta")
this.objType = "sta";
if (this.srtName && this.srtName.indexOf("sta") != 0)
this.srtName = "sta";
}
if (this.mode.indexOf("ap-create-report") == 0 ||
this.mode.indexOf("sta-create-report") == 0 ||
this.mode.indexOf("ap-top-congested") == 0 ||
this.mode.indexOf("sta-top-talker") == 0 ||
this.mode.indexOf("ap-custom") == 0 ||
this.mode.indexOf("sta-custom") == 0)
;
else if (this.mode.indexOf("ap-") == 0) {
if (this.mode.indexOf("-valid") >= 0)
this.disabledNVs = new Array("rap-type", "rsta-type",
"status");
else
this.disabledNVs = new Array("rap-type", "rsta-type",
"name", "status");
}
else
this.disabledNVs = new Array("rap-type", "rsta-type",
"status");
this.genSearchTable();
var f = this.getSearchForm();
var t = this.getSearchTable();
var x = null, rapType = "", rstaType = "", status = "";
switch (this.mode) {
case "ap-active-rogue":
rapType = "unsecure"; status = "up"; break;
case "ap-all-rogue":
rapType = "unsecure"; status = ""; break;
case "ap-active-suspect-rogue":
rapType = "suspect-unsecure"; status = "up"; break;
case "ap-all-suspect-rogue":
rapType = "suspect-unsecure"; status = ""; break;
case "ap-active-valid":
rapType = "valid"; status = "up"; break;
case "ap-inactive-valid":
rapType = "valid"; status = "down"; break;
case "ap-all-valid":
rapType = "valid"; status = ""; break;
case "ap-active-interfering":
rapType = "interfering"; status = "up"; break;
case "ap-all-interfering":
rapType = "interfering"; status = ""; break;
case "ap-active-known-interfering":
rapType = "known-interfering"; status = "up"; break;
case "ap-all-known-interfering":
rapType = "known-interfering"; status = ""; break;
case "ap-active-dos":
rapType = "dos"; status = "up"; break;
case "ap-all-dos":
rapType = "dos"; status = ""; break;
case "ap-top-congested":
rapType = ""; status = ""; break;
case "sta-active-interfering":
rstaType = "interfering"; status = "up"; break;
case "sta-all-interfering":
rstaType = "interfering"; status = ""; break;
case "sta-active-valid":
rstaType = "valid"; status = "up"; break;
case "sta-all-valid":
rstaType = "valid"; status = ""; break;
case "sta-top-talker":
rstaType = ""; status = ""; break;
}
t._o_iset("rap-type", rapType);
t._o_iset("rsta-type", rstaType);
t._o_iset("status", status);
for (var i = 0; i < q.nvs.length; i += 2) {
var n = q.nvs[i], v = q.nvs[i + 1];
if (n == "start" || n == "page-size" || n == "mode" ||
n == "group-by" || n == "sort-criteria")
;
else if (n == "location") {
if (v) {
t._o_iset(n, WmsHelper.formatLocation(v));
this.sc[n] = v;
}
}
else if (n == "phy-type" || n == "rap-type" ||
n == "rsta-type" || n == "status" || n == "ht-type") {
if (v == null) v = "";
t._o_iset(n, v);
this.sc[n] = v;
}
else if (n == "channel") {
if (isFinite(v = parseInt(v))) {
t._o_iset(n, v);
this.sc[n] = v;
}
}
else if (n == "ntw")
;
else {
t._o_iset(n, v);
this.sc[n] = v;
}
}
x = q.getInt("start", 0);
this.sc["start"] = x;
x = q.getInt("page-size", 10);
this.sc["page-size"] = x;
if (f.elements[".input.page-size"])
t._o_iset(null, f.elements[".input.page-size"], x);
if (!this.srtName) {
if (this.mode == "ap-top-congested")
this.srtName = "ap-perf";
else if (this.mode == "sta-top-talker")
this.srtName = "sta-perf";
else if (this.mode.indexOf("ap") == 0) {
var v = t._o_iget("rap-type");
if (v == "valid")
this.srtName = "ap-valid";
else if (this.mode.match("suspect-rogue"))
this.srtName = "ap-suspect";
else if (v == "")
this.srtName = "ap";
else
this.srtName = "ap-notype";
}
else if (this.mode.indexOf("sta") == 0) {
var v = t._o_iget("rsta-type");
if (v == "valid")
this.srtName = "sta-valid";
else if (v == "")
this.srtName = "sta";
else
this.srtName = "sta-notype";
}
}
switch (this.srtName) {
case "ap": this.srt = this.srtAp; break;
case "ap-notype": this.srt = this.srtApNoType; break;
case "ap-suspect": this.srt = this.srtSusAp; break;
case "ap-valid": this.srt = this.srtApValid; break;
case "ap-perf": this.srt = this.srtApPerf; break;
case "sta": this.srt = this.srtSta; break;
case "sta-valid": this.srt = this.srtStaValid; break;
case "sta-notype": this.srt = this.srtStaNoType; break;
case "sta-perf": this.srt = this.srtStaPerf; break;
default:
if (this.mode.indexOf("ap") == 0)
this.srt = this.srtAp;
else
this.srt = this.srtSta;
break;
}
if ((x = q.getValue("group-by")) != null)
this.srt.groupBy = x;
if (this.srt && (x = q.getValue("sort-criteria")) != null)
SrchH.scFromString(this.srt.sc, x);
var title = null;
switch (this.mode) {
case "ap-active-rogue": title = "Active Rogue APs"; break;
case "ap-all-rogue": title = "All Rogue APs"; break;
case "ap-active-suspect-rogue": title = "Active Suspected Rogue APs"; break;
case "ap-all-suspect-rogue": title = "All Suspected Rogue APs"; break;
case "ap-active-valid": title = "Active Valid APs"; break;
case "ap-inactive-valid": title = "Inactive Valid APs"; break;
case "ap-active-interfering": title = "Active Interfering APs"; break;
case "ap-all-interfering": title = "All Interfering APs"; break;
case "ap-active-known-interfering": title = "Active Known Interfering APs"; break;
case "ap-all-known-interfering": title = "All Known Interfering APs"; break;
case "ap-all-valid": title = "All Valid APs"; break;
case "ap-active-dos": title = "Active Disabled APs"; break;
case "ap-all-dos": title = "All Disabled APs"; break;
case "ap-top-congested": title = "Top Congested APs"; break;
case "sta-active-interfering": title = "Active Interfering Clients"; break;
case "sta-active-valid": title = "Active Valid Clients"; break;
case "sta-top-talker": title = "Top Talker Clients"; break;
case "ap-create-report": title = "Create AP Report"; break;
case "sta-create-report": title = "Create Client Report"; break;
case "ap-custom":
case "sta-custom":
if (this.modeTitle == null || this.modeTitle.length <= 0)
this.modeTitle = title = "Untitled";
else
title = this.modeTitle;
break;
}
ArciHelper.setTitleII("Reports", title);
ArciHelper.setGlobalNavListII("Reports", "");
if (this.mode == "ap-custom" || this.mode == "sta-custom")
this.setNavTree(this.mode + "-" + escape(this.modeTitle));
else
this.setNavTree(this.mode);
this.realSearch(this.sc["start"], this.sc["page-size"]);
if (this.mode.indexOf("ap-create-report") == 0 ||
this.mode.indexOf("sta-create-report") == 0) {
ArciHelper.toggleSearch();
var t = this.getSearchTable();
if(this.mode == "ap-create-report") {
t._o_iset("rap-type", "valid");
}
var nvs = this.disabledNVs;
for (var i = 0; nvs && i < nvs.length; i++) {
var o = t._o_iretrieve(nvs[i]);
if (o && o.input)
o.input.disabled = true;
}
}
if (q.getValue("ntw") == "true") {
var x = document.getElementById("warning-message");
var msg = "Changing the types of clients may take few moments.";
if (x) {
if (msg.length > 0) {
x.innerHTML = msg;
x.style.display = "";
}
else {
x.innerHTML = "&nbsp;";
x.style.display = "none";
}
}
}
}
this.initAp = function(bssid, phy) {
this.mode = "ap";
this.objType = "ap";
this.srtName = null;
this.apLoad(bssid, phy);
ArciHelper.setTitleII("Reports", "AP", bssid);
ArciHelper.setGlobalNavListII("Reports", "");
this.setNavTree(this.mode);
if (window.history.length > 1)
ArciHelper.setTopPageButtons(
"&laquo; Back", "javascript:void(window.history.back())");
}
this.initSta = function(mac, phy) {
this.mode = "sta";
this.objType = "sta";
this.srtName = null;
this.staLoad(mac, phy);
ArciHelper.setTitleII("Reports", "Client", mac);
ArciHelper.setGlobalNavListII("Reports", "");
this.setNavTree(this.mode);
if (window.history.length > 1)
ArciHelper.setTopPageButtons(
"&laquo; Back", "javascript:void(window.history.back())");
}
this.cmdAqtSelect = function(x) {
var t = this.getSearchResultTable();
var xs = t._o_getSelected();
var name = this.objType == "ap" ? "bssid" : "mac";
var objs = new Array();
for (var i = 0; xs && i < xs.length; i++) {
var v = t.rows[xs[i]].getAttribute(name);
if (v && v.length > 0)
objs[objs.length] = v;
}
if (objs.length <= 0) {
var name = this.objType == "ap" ? "AP" : "client";
alert("Please select " + name + "s first!");
return;
}
try {
window.opener.BldgLI.postAqtSelect(objs);
}
catch (e) {
alert("Can't set devices!" + "\n" + (e.message ? e.message : e));
}
window.close();
}
this.cmdAqtCancel = function(x) {
window.close();
}
this.init = function() {
var q = new JsxwQuery();
var mode = q.getValue("mode");
var v = q.getValue("aqt-selector");
if (v && (v == "yes" || v == "true"))
this.bAqtSelector = true;
ArciHelper.getBasicInfo();
if (mode == "ap")
this.initAp(q.getValue("bssid"), q.getValue("phy-type"));
else if (mode == "sta")
this.initSta(q.getValue("mac"), q.getValue("phy-type"));
else
this.initSearch(q);
}
}
var RH = new ReportsHelper();
