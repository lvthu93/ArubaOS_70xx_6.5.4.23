function CalDatum() {
this.srcBssid = null;
this.monBssid = null;
this.mRssi = 0;
this.radius = 0;
this.depth = 0;
this.cnt = 0;
this.duration = 0;
this.ps = null;
this.ss = null;
}
function CalDatumFmt() {
this.aqt = null;
this.fmtId = function(o) {
var ids = new Array();
ids[ids.length] = "bssid";
ids[ids.length] = o.monBssid;
return ids;
}
this.get = function(o, name) {
switch (name) {
case "-rssi": return o.mRssi;
case "-name":
try { return this.aqt.probes[o.monBssid].name; }
catch (e) { return null; }
}
return null;
}
this.fmt = function(o, name) {
var p = this.aqt.probes[o.monBssid], ad, ca, d;
if (!p) return "&nbsp;";
switch (name) {
case "name": return HtmlHS.esc(p.name);
case "rssi": return Math.round(o.mRssi * 100) / 100;
case "dist":
if (BldgLI.eaqt) {
return o.radius;
}
else {
ad = this.aqt.ads[o.srcBssid];
if (!ad) return "&nbsp;";
ca = p.phy == "802.11a" ? this.aqt.aca : this.aqt.gca;
d = this.aqt.rssi2dist(ca.k, ca.alpha, ad.pl, o.mRssi);
d = Math.round(d);
return d;
}
case "x": return p.x;
case "y": return p.y;
case "z": return p.z;
case "floor": return HtmlHS.esc(p.z + ": " + p.floorName);
case "ip": return p.ip;
case "phy": return p.phy;
case "type": return ArciHelper.getApType(p.type);
case "ap-type": return p.apType;
case "bssid": return p.bssid;
case "cnt": return o.cnt;
case "dur": return o.duration + " sec";
}
return "&nbsp;";
}
this.details = function(o) {
return "&nbsp;";
}
}
function CalProbe() {
this.name = null;
this.floorName = null;
this.bssid = null;
this.type = null;
this.apType = null;
this.phy = null;
this.x = 0;
this.y = 0;
this.z = 0;
this.pl = 1;
this.ip = null;
this.t = 0;
this.pts = null;
}
function Spot() {
this.mac = null;
this.campusName = null;
this.buildingName = null;
this.floorLevel = -1;
this.x = 0;
this.y = 0;
this.v = 0;
this.pts = new Array();
this.ds = new Array();
}
function AqtDevice() {
this.id = 0;
this.mac = null;
this.oui = null;
this.type = "Unknown";
this.apType = null;
this.staType = null;
this.phy = null;
this.channel = 0;
this.userName = null;
this.bssid = null;
this.apoui = null;
this.ssid = null;
this.status = null;
this.t = 0;
this.c = null;
this.spot = null;
this.ds = new Array();
this.bInactive = false;
}
function AqtDeviceFmt() {
this.aqt = null;
this.srti = null;
this.fmtId = function(o) {
var ids = new Array();
ids[ids.length] = "mac";
ids[ids.length] = o.mac;
ids[ids.length] = "type";
ids[ids.length] = o.type;
return ids;
}
this.get = function(o, name) {
switch (name) {
case "-mac": return o.mac;
case "-oui": return o.oui;
case "-type":
switch (o.type) {
case "ap": return "ap";
case "sta": return "sta";
default: return "unknown";
}
break;
case "-phy": return o.phy;
}
return null;
}
this.getColorInHex = function(c) {
var t = "#";
function toHex(v) {
v &= 0x0F;
switch (v) {
case 10: return "A";
case 11: return "B";
case 12: return "C";
case 13: return "D";
case 14: return "E";
case 15: return "F";
default: return v;
}
}
for (var i = 5; i >= 0; i--) {
var v = c >> (i * 4);
t += toHex(v);
}
return t;
}
this.fmt = function(o, name) {
var out;
switch (name) {
case "color":
return "<div style='background-color: " +
this.getColorInHex(o.c.c) + "'>&nbsp;</div>";
case "mac":
return o.mac + "&nbsp;" + SrchH.getDetailsButton(null, true);
case "oui": return JsspCore.sgmlEsc(o.oui);
case "x":
if (o.pts && o.pts.length >= 3) return o.pt.x;
else return "N/A";
case "y":
if (o.pts && o.pts.length >= 3) return o.pt.y;
else return "N/A";
case "z":
if (o.pts && o.pts.length >= 3) return o.pt.z;
else return "N/A";
case "coord":
if (o.pts && o.pts.length < 3) return "N/A";
else return o.pt.x + ", " + o.pt.y + ", " + o.pt.z;
case "type":
switch (o.type) {
case "ap": return "AP";
case "sta": return "STA";
default: return "Unknown";
}
break;
case "phy":
switch (o.type) {
case "ap": case "sta": return o.phy;
default: return "&nbsp;";
}
break;
case "ap-sta-type":
switch (o.type) {
case "ap":
return ArciHelper.genApTypeIcon(o.apType);
case "sta":
return ArciHelper.genStaTypeIcon(o.staType);
default:
return "&nbsp;";
}
break;
case "channel":
if (o.channel <= 0) return "&nbsp;";
return o.phy.substr(6) + " " + o.channel;
case "user": return o.userName;
case "ssid":
var strHTMLEssid = WebUtil.parseESSIDwithSpaces(o.ssid);
return strHTMLEssid;
case "bssid": return HtmlHS.esc(o.bssid);
case "status": return o.status;
case "active":
return o.ds.length > 0 ? "Active" : "Inactive";
}
return "&nbsp;";
}
this.details = function(o) {
var out = "";
SrchH.sort(o.ds, this.aqt.cdsSrt.sc, this.aqt.cdsSrt.formatter);
with (this.aqt.cdsSrt) {
clear();
out += titleRow("Listening Air Monitors / Access Points") +
header("listening-ams") +
headerRow();
if (o.ds <= 0)
out += emptyRow();
else
out += dataRows(o.ds);
out += footer();
}
return out;
}
}
function ArubaQuasiTriangulation() {
this.magic = 100;
this.duration = 600;
this.tcal = 0;
this.bWarned = false;
this.max_listeners = 8;
this.maDuration = 180;
this.alphaMin = 3;
this.alphaMax = 4;
this.alphaInc = 0.5;
this.relativePowerLevels = new Array(
0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1.0,
2.0, 3.0, 4.0, 5.0, 6.0, 7.0, 8.0, 9.0, 10.0);
this.alphaMin = 3.5;
this.alphaMax = 3.5;
this.relativePowerLevels = new Array();
this.relativePowerLevels[0] = 1.0;
this.probes = new Array();
this.cds = new Array();
this.colors = new Array();
{
var c;
c = this.colors[this.colors.length] = new Object();
c.c = 0xFF0000; c.c1 = 0xFF0000; c.c2 = 0xFF0000;
c = this.colors[this.colors.length] = new Object();
c.c = 0x0000FF; c.c1 = 0x0000FF; c.c2 = 0x0000FF;
c = this.colors[this.colors.length] = new Object();
c.c = 0x00CC00; c.c1 = 0x00FF00; c.c2 = 0x00FF00;
c = this.colors[this.colors.length] = new Object();
c.c = 0xCC00CC; c.c1 = 0xFF00FF; c.c2 = 0xFF00FF;
c = this.colors[this.colors.length] = new Object();
c.c = 0x00FFFF; c.c1 = 0x00FFFF; c.c2 = 0x00FFFF;
c = this.colors[this.colors.length] = new Object();
c.c = 0xCCCC00; c.c1 = 0xCCCC00; c.c2 = 0xCCCC00;
}
this.gca = null;
this.aca = null;
this.cas = new Array();
this.ads = new Array();
this.adsii = new Array();
this.adsSrt = new SrchRsltTblI();
this.adsSrt.sc = new Array(
"-type", "asc", "-phy", "asc", "-mac", "asc");
this.adsSrt.columns = new Array(
"color", "&nbsp;", "type", "DEV", "oui", "Manufacturer",
"mac", "MAC", "coord", "Coord.",
"channel", "CH","ssid", "SSID", "bssid", "BSSID",
"active", "Active");
this.adsSrt.groupBy = null;
this.adsSrt.groupBys = null;
this.adsSrt.listener = null;
this.adsSrt.formatter = new AqtDeviceFmt();
this.adsSrt.formatter.aqt = this;
this.adsSrt.bCheck = true;
this.cdsSrt = new SrchRsltTblI();
this.cdsSrt.sc = new Array(
"-rssi", "desc", "-loc", "asc");
this.cdsSrt.columns = new Array(
"name", "Name", "rssi", "RSSI", "dist", "Dist.",
"x", "X", "y", "Y", "floor", "Floor", "ip", "IP",
"ap-type", "AP Type", "phy", "Radio", "type", "Type",
"bssid", "BSSID", "cnt", "Count", "dur", "Duration");
this.cdsSrt.groupBy = null;
this.cdsSrt.groupBys = null;
this.cdsSrt.listener = null;
this.cdsSrt.formatter = new CalDatumFmt();
this.cdsSrt.formatter.aqt = this;
this.parseSpotData = function(dom) {
this.probes = new Array();
var l = dom.getElementsByTagName("probe");
for (var i = 0; i < l.length; i++) {
var p = new CalProbe();
for (var j = l[i].firstChild; j != null; j = j.nextSibling) {
switch (j.tagName) {
case "name": p.name = WmsHelper.nodeToString(j); break;
case "floor-name":
p.floorName = WmsHelper.nodeToString(j); break;
case "mac": p.bssid = WmsHelper.nodeToString(j); break;
case "ip": p.ip = WmsHelper.nodeToString(j); break;
case "type": p.type = WmsHelper.nodeToString(j); break;
case "ap_type": p.apType = WmsHelper.nodeToString(j); break;
case "phy": p.phy = WmsHelper.nodeToString(j); break;
case "t": p.t = WmsHelper.nodeToInt(j); break;
case "x": p.x = WmsHelper.nodeToInt(j); break;
case "y": p.y = WmsHelper.nodeToInt(j); break;
case "level": p.z = WmsHelper.nodeToInt(j); break;
}
}
this.probes[p.bssid] = p;
}
var l = dom.getElementsByTagName("ap");
for (var i = 0; i < l.length; i++) {
o = new AqtDevice();
o.type = "ap";
for (var j = l[i].firstChild; j != null; j = j.nextSibling) {
switch (j.tagName) {
case "mac": o.mac = WmsHelper.nodeToString(j); break;
case "oui": o.oui = WmsHelper.nodeToString(j); break;
case "type": o.apType = WmsHelper.nodeToString(j); break;
case "phy": o.phy = WmsHelper.nodeToString(j); break;
case "ch": o.channel = WmsHelper.nodeToInt(j); break;
case "ssid": o.ssid = WmsHelper.nodeToString(j); break;
case "st": o.status = WmsHelper.nodeToString(j); break;
case "t": o.t = WmsHelper.nodeToInt(j); break;
}
}
if (o.mac == null)
continue;
if ((oo = this.ads[o.mac]) == null)
this.ads[o.mac] = o;
else {
oo.mac = o.mac;
oo.oui = o.oui;
oo.type = o.type;
oo.apType = o.apType;
oo.phy = o.phy;
oo.channel = o.channel;
oo.ssid = o.ssid;
oo.status = o.status;
oo.t = o.t;
}
}
var l = dom.getElementsByTagName("sta");
for (var i = 0; i < l.length; i++) {
o = new AqtDevice();
o.type = "sta";
for (var j = l[i].firstChild; j != null; j = j.nextSibling) {
switch (j.tagName) {
case "mac": o.mac = WmsHelper.nodeToString(j); break;
case "oui": o.oui = WmsHelper.nodeToString(j); break;
case "type": o.staType = WmsHelper.nodeToString(j); break;
case "ssid": o.ssid = WmsHelper.nodeToString(j); break;
case "bss": o.bssid = WmsHelper.nodeToString(j); break;
case "apoui": o.apoui = WmsHelper.nodeToString(j); break;
case "ch": o.channel = WmsHelper.nodeToInt(j); break;
case "u": o.userName = WmsHelper.nodeToString(j); break;
case "phy": o.phy = WmsHelper.nodeToString(j); break;
case "st": o.status = WmsHelper.nodeToString(j); break;
case "t": o.t = WmsHelper.nodeToInt(j); break;
}
}
if (o.mac == null)
continue;
if ((oo = this.ads[o.mac]) == null)
this.ads[o.mac] = o;
else {
oo.mac = o.mac;
oo.oui = o.oui;
oo.type = o.type;
oo.staType = o.staType;
oo.ssid = o.ssid;
oo.bssid = o.bssid;
oo.apoui = o.apoui;
oo.channel = o.channel;
oo.userName = o.userName;
oo.phy = o.phy;
oo.status = o.status;
oo.t = o.t;
}
}
var l = dom.getElementsByTagName("spot");
for (var i = 0; i < l.length; i++) {
o = new Spot();
for (var j = l[i].firstChild; j != null; j = j.nextSibling) {
switch (j.tagName) {
case "mac": o.mac = WmsHelper.nodeToString(j); break;
case "campus-name":
o.campusName = WmsHelper.nodeToString(j); break;
case "building-name":
o.buildingName = WmsHelper.nodeToString(j); break;
case "floor-level": o.floorLevel = WmsHelper.nodeToInt(j); break;
case "x": o.x = WmsHelper.nodeToInt(j); break;
case "y": o.y = WmsHelper.nodeToInt(j); break;
case "v": o.v = WmsHelper.nodeToFloat(j); break;
case "contour":
o.pts = new Array();
var c = WmsHelper.nodeToString(j);
if (c) {
var cl = c.split(",");
for (var k = 0; k < cl.length - 1; k++)
o.pts[o.pts.length] = cl[k];
}
break;
case "stats":
var oo = new CalDatum();
oo.srcBssid = o.mac;
for (var k = j.firstChild; k != null; k = k.nextSibling) {
switch (k.tagName) {
case "monitor": oo.monBssid = WmsHelper.nodeToString(k); break;
case "rssi": oo.mRssi = WmsHelper.nodeToInt(k); break;
case "radius": oo.radius = WmsHelper.nodeToInt(k); break;
case "depth": oo.depth = WmsHelper.nodeToInt(k); break;
case "count": oo.cnt = WmsHelper.nodeToInt(k); break;
case "duration": oo.duration = WmsHelper.nodeToInt(k); break;
}
}
o.ds[o.ds.length] = oo;
break;
}
}
var a = this.ads[o.mac];
if (a != null) {
a.spot = o;
a.pt = new Object();
a.pt.x = a.spot.x;
a.pt.y = a.spot.y;
a.pt.z = a.spot.floorLevel;
a.floorLevel = a.spot.floorLevel;
a.ds = o.ds;
a.pts = a.ptsii = a.spot.pts;
}
}
return;
}
this.do_EAQT = function(campusName, buildingName, macs, themac) {
var tdur;
var x = document.getElementById("aqt-send-ping");
tdur = x.checked && (macs.length == 1 || themac != null) ? 60 : 0;
var args = "opcode=wlm-get-spot" +
"&campus-name=" + escape(campusName) +
"&building-name=" + escape(buildingName) +
"&duration=" + this.maDuration +
(BldgLI.lmml ? "&lmml=true" : "") +
"&track-duration=" + tdur + "&verbose=true&mac=";
this.ads = new Array();
for (var i = 0; i < macs.length; i++) {
if (i != 0)
args += ",";
args += macs[i];
this.ads[macs[i]] = o = new AqtDevice();
o.mac = macs[i];
}
var r = WmsHelper.httpGet(args);
if (r.status != 200 || !r.ok) {
alert(r.reason);
return false;
}
this.parseSpotData(r.dom);
for (var i in this.ads) {
var a = this.ads[i];
var desc = "";
switch (a.type) {
case "ap": desc += "AP "; break;
case "sta": desc += "STA "; break;
default: desc += "Unknown "; break;
}
desc += a.mac + " (" + a.pt.x + ", " + a.pt.y + ") ";
switch (a.type) {
case "ap": desc += a.ssid; break;
case "sta": desc += a.userName; break;
default: break;
}
a.desc = desc;
}
this.adsii = new Array();
for (var i in this.ads) {
this.adsii[this.adsii.length] = this.ads[i];
}
SrchH.sort(this.adsii, this.adsSrt.sc, this.adsSrt.formatter);
for (var i = 0; i < this.adsii.length; i++) {
var o = this.adsii[i];
o.id = 65536 + i + 1;
o.c = this.colors[i % this.colors.length];
}
return this.ads;
}
this.getAqtDevices = function(tid, listener) {
var out = "";
with (this.adsSrt) {
clear();
out += titleRow("Target Devices") +
header(tid) +
headerRow();
if (this.adsii.length <= 0)
out += emptyRow();
else
out += dataRows(this.adsii);
out += footer();
}
with (HtmlHS) {
C();
B("div", "class", "formoptions");
B("input", "type", "button", "class", "button",
"value", "Add Device",
"onClick", listener + ".addMac(this)"); E();
T("&nbsp;");
B("input", "type", "button", "class", "button",
"value", "Remove Device",
"onClick", listener + ".removeMac(this)"); E();
E();
out += toString();
C();
}
return out;
}
}
