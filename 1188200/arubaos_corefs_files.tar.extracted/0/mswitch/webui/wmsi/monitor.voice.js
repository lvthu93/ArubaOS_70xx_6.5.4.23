function ChannelColors() {
this.channelColors = new Array();
this.AM_COLOR = 0xEB7C00;
this.getColor = function(ch) {
var c = this.channelColors["." + ch];
return c != null ? c : this.AM_COLOR;
}
this.getColorInHex = function(ch) {
var c = this.getColor(ch);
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
this.determineChannelColors = function() {
function hsl2rgb(h, s, l) {
this.r = this.g = this.b = 0;
function hue2rgb(m1, m2, h) {
if (h < 0) h += 1;
if (h > 1) h -= 1;
if (h * 6 < 1) return m1 + (m2 - m1) * h * 6;
if (h * 2 < 1) return m2;
if (h * 3 < 2) return m1 + (m2 - m1) * (2/3 - h) * 6;
return m1;
}
var m1, m2;
if (l <= 0.5) m2 = l * (s + 1);
else m2 = l + s - l * s;
m1 = l * 2 - m2;
this.r = hue2rgb(m1, m2, h + 1/3);
this.g = hue2rgb(m1, m2, h);
this.b = hue2rgb(m1, m2, h - 1/3);
}
var ll = 19
for (var i = 0; i < ll; i++) {
this.channelColors["." + i] = 0;
}
var n = 0;
for (var i in this.channelColors) {
n++;
}
var cs = new Array();
for (var i = 0; i < n; i++) {
var sv = 0.75, lv = 0.75;
var hv = i / n;
switch (i & 0x3) {
case 0: sv = 0.6; lv = 0.6; break;
case 1: sv = 0.7; lv = 0.7; break;
case 2: sv = 0.8; lv = 0.8; break;
}
var rgb = new hsl2rgb(hv, sv, lv);
rgb.r = Math.floor(rgb.r * 255);
rgb.g = Math.floor(rgb.g * 255);
rgb.b = Math.floor(rgb.b * 255);
cs[i] = ((rgb.r & 0xFF) << 16) |  ((rgb.g & 0xFF) << 8) |
(rgb.b & 0xFF);
}
for (var i = 0, j = 0; i < ll; i++) {
this.channelColors["." + i] = cs[j++];
}
}
this.determineChannelColors();
}
var ChannelColors = new ChannelColors();
function WlmRealtimeData() {
this.t = 0;
this.data = null;
this.importData = function (data) {
this.data = data;
}
this.diff = function(t, a, b) {
var td = a.t - b.t;
if (td <= 0) td = 1;
t.t = a.t;
t.data = new Array();
for (var i=0; i<a.data.length; i++) {
var delta = new Array();
if (a.data[2]!=null) {
for (var j=0; j<a.data[2].length; j++) {
delta[j]=b.data[2][j] - a.data[2][j];
}
}
t.data[i]=new Array(a.data[0], a.data[1], delta);
}
return t;
}
}
function WlmRealtimeDataQueue() {
this.m = 32;
this.n = 0;
this.ix = 0;
this.rd = new WlmRealtimeData();
this.rds = new Array();
this.rdsii = new Array();
this.phy = "a";
this.vsum = 0;
this.max = 0;
this.min = 0;
this.clear = function() {
this.n = 0;
this.ix = 0;
}
this.add = function(rd) {
this.rds[this.ix] = rd;
if (this.n >= 1) {
var prd = (this.ix + this.m - 1) % this.m;
prd = this.rds[prd];
this.rdsii[this.ix] = new WlmRealtimeData();
rd.diff(this.rdsii[this.ix], rd, prd);
}
this.ix = (this.ix + 1) % this.m;
this.n++;
if (this.n > this.m) this.n = this.m;
}
this.top = function(bRate) {
var ix = (this.ix + this.m - 1) % this.m;
if (this.n <= 0) return null;
else if (this.n <= 1) return this.rds[ix];
return !bRate ? this.rds[ix] : this.rdsii[ix];
}
this.icat = function(bRate) {
var out = "<categories>";
var n, rds;
if (this.n > 1 && bRate) {
n = this.n - 1; rds = this.rdsii;
}
else {
n = this.n; rds = this.rds;
}
if (n <= 1) {
var ix = (this.ix + this.m - n) % this.m;
var rd = rds[ix];
out += "<category name='" + rd.t + "' showName='0'/>";
}
for ( ; n > 0; n--) {
var ix = (this.ix + this.m - n) % this.m;
var rd = rds[ix];
out += "<category name='" + rd.t + "' showName='0'/>";
}
out += "</categories>";
return out;
}
this.ilgd = function(title, color, fn, bRate) {
var out = "<dataset seriesname='" + title + "' alpha='100'" +
" color='" + color + "' showValue='0' lineThickness='2'>";
var n, rds;
if (this.n > 1 && bRate) {
n = this.n - 1; rds = this.rdsii;
}
else {
n = this.n; rds = this.rds;
}
if (n <= 1) {
var ix = (this.ix + this.m - n) % this.m;
var rd = rds[ix];
var v = eval("rd." + fn);
if (v==null) {
out += "<set name='"+n+"' value='" + v + "' alpha='0'/>";
v=0;
} else {
if (isNaN(v)) {
v=0;
}
out += "<set name='"+n+"' value='" + v + "'/>";
}
this.vsum += v;
if (this.max < v)
this.max = v;
if (this.min > v)
this.min = v;
}
for ( ; n > 0; n--) {
var ix = (this.ix + this.m - n) % this.m;
var rd = rds[ix];
var v = eval("rd." + fn);
if (v==null) {
out += "<set name='"+n+"' value='" + v + "' alpha='0'/>";
v=0;
} else {
if (isNaN(v)) {
v=0;
}
out += "<set name='"+n+"' value='" + v + "'/>";
}
this.vsum += v;
if (this.max < v)
this.max = v;
if (this.min > v)
this.min = v;
}
out += "</dataset>";
return out;
}
this.ilgdii = function(title, color, bRate, fn1) {
var out = "<dataset seriesname='" + title + "' alpha='100'" +
" color='" + color + "' showValues='0' lineThickness='2'>";
var n, rds;
if (this.n > 1 && bRate) {
n = this.n - 1; rds = this.rdsii;
}
else {
n = this.n; rds = this.rds;
}
if (n <= 1) {
var ix = (this.ix + this.m - n) % this.m;
var rd = rds[ix];
var v = 0;
for (var j = 3; j < arguments.length; j++) {
v += eval("rd." + arguments[j]);
}
if (v==null)
out += "<set value='" + 0 + "' alpha=0/>";
else
out += "<set value='" + v + "'/>";
this.vsum += v;
}
for ( ; n > 0; n--) {
var ix = (this.ix + this.m - n) % this.m;
var rd = rds[ix];
var v = 0;
for (var j = 3; j < arguments.length; j++) {
v += eval("rd." + arguments[j]);
}
if (v==null)
out += "<set value='" + 0 + "' alpha=0/>";
else
out += "<set value='" + v + "'/>";
this.vsum += v;
}
out += "</dataset>";
return out;
}
this.icolor = function(ix) {
return ChannelColors.getColorInHex((ix % 14) + 1).substring(1);
}
this.getHistGraphData = function(mode) {
var xml = "";
var cix = 0;
var rd = this.rds[this.rds.length-1];
var ymax = 1;
var dataxml = "";
var numdiv = 5;
function genSetData (name, value, color) {
var out = "<set name='"+name+"' value='";
out += value +"' color='";
out += color +"' showName='0'/>";
return out;
}
if (mode!=null) {
for (var i=0; i<rd.data[mode][1].length; i++) {
if (ymax < rd.data[mode][2][i]) {
if (rd.data[mode][2][i]<1)
ymax=1;
else
ymax = rd.data[mode][2][i];
}
dataxml += genSetData(rd.data[mode][1][i], rd.data[mode][2][i], this.icolor(cix++));
}
} else {
rdata = rd.data[2].split("/");
if (rdata.length>1) {
if (ymax < parseFloat(rdata[1]))  {
if (parseFloat(rdata[1])<1)
ymax=1;
else
ymax = parseFloat(rdata[1]);
}
dataxml += genSetData(rd.data[1], rdata[1], this.icolor(cix++));
} else {
if (ymax < parseFloat(rdata[0]))  {
if (parseFloat(rdata[0])<1)
ymax=1;
else
ymax = parseFloat(rdata[0]);
}
dataxml += genSetData(rd.data[1], rdata[0], this.icolor(cix++));
}
}
var ymod=numdiv-parseInt(this.max)%numdiv;
ymax = Math.round(parseInt(this.max) + ymod);
var c = this.icolor(cix++);
xml = "<graph animation='0' bgcolor='FFFFFF'" +
" xaxisname='' yaxisname=''";
if (mode==null) {
xml += " caption='"+rd.data[1]+"'" ;
}
xml += " showhovercap='1' showgridbg='1' shownames='0' showvalues='1'" +
" numdivlines='"+(numdiv-1)+"' " +
(ymax != null ? " yaxismaxvalue='" + ymax + "'" : "") +
" divlinecolor='889E6D' showcanvas='1' baseFontSize='12'>";
xml += dataxml;
xml += "</graph>";
return xml;
}
this.getHistGraphLegend = function(mode) {
var out = "", cix = 0;
function ilc(title, color) {
var x = "";
for (var i = 0; i < title.length; i++) {
var c = title.charAt(i);
if (c == ' ') x += "&nbsp;";
else x += c;
}
return "<span style='width: 1em; background-color: #" +
color + "'>&nbsp;&nbsp;" + "</span>&nbsp;" + x + " ";
}
var rd = this.rds[this.rds.length-1];
if (mode!=null) {
for (var i=0; i<rd.data[mode][1].length; i++) {
out += ilc(rd.data[mode][1][i], this.icolor(cix++)) ;
}
} else {
out += ilc(rd.data[1], this.icolor(cix++)) ;
}
return out;
}
this.getLineGraphData = function(mode, type, bChannel, bRate) {
var ymin = null, ymax = null;
var numdiv = 5;
var fsize = 12;
this.vsum = 0;
this.max = 0;
this.min = 0;
var xml = "";
var cix = 0;
xml += this.icat(bRate);
var rd = this.rds[this.rds.length-1];
switch (mode) {
case "call-density":
case "perf-report":
case "call-detail":
var data = rd.data;
xml += this.ilgd(data[0][1][type], this.icolor(cix++),
"data[2]["+type+"]", false);
break;
case "voice-status":
for (var i=0; i<rd.data[type][2].length; i++) {
xml += this.ilgd(rd.data[type][1][i], this.icolor(cix++),
"data["+type+"][2]["+i+"]", false) ;
}
break;
case "client":
var data = rd.data;
xml += this.ilgd(data[0][1][type], this.icolor(cix++),
"data[2]["+type+"]", false);
break;
case "client-diag":
var data = rd.data;
xml += this.ilgd(data[1], this.icolor(cix++),
"data[2]", false);
fsize=16;
break;
case "ap":
var data = rd.data;
dval = data[2][type].split("/")
if (dval==null) {
xml += this.ilgd(data[0][1][type], this.icolor(cix++),
"data[2]["+type+"]", false);
} else {
var titlestr = "";
var hstr = data[0][1][type].match("(.*)\\((.*)\\)");
var subhstr = null;
if (hstr!=null) {
titlestr = hstr[1];
subhstr=hstr[2].split("/");
} else {
titlestr = data[0][1][type];
}
for (var i=0; i<dval.length; i++) {
var title = titlestr;
if (subhstr!=null)
title += "("+subhstr[i]+")";
xml += this.ilgd(title, this.icolor(cix++),
"data[2]["+type+"].split(\"/\")["+i+"]", false);
}
}
break;
}
var ymod=numdiv-parseInt(this.max)%numdiv;
ymax = Math.round(parseInt(this.max) + ymod);
if (ymax == null && this.vsum <= 0) ymax = 100;
var ymod=parseInt(this.max)%numdiv;
ymin = Math.round(parseInt(this.min) - ymod);
if (parseInt(this.min) >= 0 && ymin <0)
ymin = 0;
var xml = "<graph numdivlines='"+(numdiv-1)+"'" +
" showgridbg='1' showhovercap='1' lineThickness='1'" +
" animation='0' hoverCapSepChar=' ' anchorScale='0'" +
(ymin != null ? " yaxisminvalue='" + ymin + "'" : "") +
(ymax != null ? " yaxismaxvalue='" + ymax + "'" : "") +
" shownames='0' showValues='0' numVDivLines='12' anchorscale='0'" +
" baseFontSize='"+fsize+"'>" +
xml + "</graph>";
return xml;
}
this.getLineGraphLegend = function(mode, type, bChannel) {
var out = "", cix = 0;
function ilc(title, color) {
var x = "";
for (var i = 0; i < title.length; i++) {
var c = title.charAt(i);
if (c == ' ') x += "&nbsp;";
else x += c;
}
return "<span style='width: 1em; background-color: #" +
color + "'>&nbsp;&nbsp;" + "</span>&nbsp;" + x + " ";
}
var rd = this.rds[this.rds.length-1];
switch (mode) {
case "call-density":
case "perf-report":
out += ilc(rd.data[1][type], this.icolor(cix++)) ;
break;
case "voice-status":
for (var i=0; i<rd.data[type][1].length; i++) {
out += ilc(rd.data[type][1][i], this.icolor(cix++)) ;
}
break;
case "client-diag":
out += ilc(rd.data[1], this.icolor(cix++)) ;
}
return out;
}
this.ipcd = function(rd, bLegend) {
var cix = 0, out = "", bZero = 0;
var n, va, v;
bZero = rd[1].length;
bZero = bZero > 0 ? false : true;
if (bZero && !bLegend) {
out += "<set name='n/a' value='100' color='" +
this.icolor(cix++) + "' link=''/>";
}
else {
for (var i = 0; i < rd[1].length; i++) {
n = rd[1][i]
v = rd[2][i];
if (!bLegend)
out += "<set name='" + n + "' value='" + v + "'" +
" color='" + this.icolor(cix++) + "' link=''/>";
else {
var nn = "";
for (var j = 0; j < n.length; j++) {
var c = n.charAt(j);
if (c == ' ') nn += "&nbsp;";
else nn += c;
}
out += "<span style='width: 1em; background-color: #" +
this.icolor(cix++) + "'>&nbsp;&nbsp;" +
"</span>&nbsp;" + nn + ":&nbsp;" + v + " ";
}
}
}
return out;
}
this.getPieChartData = function(type, bLegend, bChannel, bRate) {
var xml = "";
if (!bLegend)
xml = "<graph bgcolor='FFFFFF'" +
" showgridbg='1' xaxisname='Type' baseFontSize='12'>";
var cix = 0;
var rd = this.top(bRate);
rd = rd.data[type];
xml += this.ipcd(
rd, bLegend );
if (!bLegend)
xml += "</graph>";
return xml;
}
}
function WlmHelper() {
this.gChannels = new Array(1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13,
14);
this.aChannels = new Array(34, 36, 38, 40, 42, 44, 46, 48, 52, 56, 60,
64, 149, 153, 157, 161);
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
this.amParseDom = function(a, x) {
var sapi = WmsHelper;
for (var i = x.firstChild; i != null; i = i.nextSibling) {
switch (i.tagName) {
case "loc": a.location = sapi.nodeToInt(i); break;
case "name": a.name = sapi.nodeToString(i); break;
case "mac": a.mac = sapi.nodeToString(i); break;
case "wired-mac": a.wired_mac = sapi.nodeToString(i); break;
case "apgroup": a.apgroup = sapi.nodeToString(i); break;
case "ip": a.ip = sapi.nodeToString(i); break;
case "phy": a.phyType = sapi.nodeToString(i); break;
case "type": a.type = sapi.nodeToString(i); break;
case "ap_type": a.ap_type = sapi.nodeToString(i); break;
case "lms": a.lmsip = sapi.nodeToString(i); break;
case "x": a.x = sapi.nodeToInt(i); break;
case "y": a.y = sapi.nodeToInt(i); break;
case "st": a.status = sapi.nodeToString(i); break;
case "memo": a.memo = sapi.nodeToString(i); break;
case "fst": a.firstSeenTime = sapi.nodeToInt(i); break;
case "mt": a.modifiedTime = sapi.nodeToInt(i); break;
case "signal": a.signal = sapi.nodeToInt(i); break;
case "strap": {
a.strap = sapi.nodeToString(i);
if (a.strap == "0") {
a.strap = "Disabled";
} else {
a.strap = "Enabled";
}
break;
}
}
}
return true;
}
this.amParseXml = function(a, xml) {
var dom = JsxwXmlRpc.parseXML(xml);
var x = dom.getElementsByTagName("am");
if (x == null || x.length <= 0) return false;
var z = this.amParseDom(a, x);
if (a.phyType)
{
if (a.phyType == "80211g")
{
a.bgmac = a.mac;
}
else
{
a.amac = a.mac;
}
}
return z;
}
this.amapParse = function(cts) {
if (cts == null || cts.length <= 0) return null;
var at = null, pt = null;
for (var i = 0; i < cts.length; i++) {
if (cts[i].name == "Monitored AP Table")
at = cts[i];
else if (cts[i].name == "Potential AP Table")
pt = cts[i];
}
if (at == null && pt == null) return;
var amaps = new Array();
for (var i = 0; at && i < at.rows.length; i++) {
var a = new WlmAmAp();
amaps[amaps.length] = a;
a.bPotential = false;
var r = at.rows[i];
var ix = 0;
a.bssid = r[at.thixs["bssid"]];
a.essid = r[at.thixs["essid"]];
a.channel = parseInt(r[at.thixs["chan"]]);
a.rapType = r[at.thixs["ap-type"]];
a.phyType = r[at.thixs["phy-type"]];
a.bDos = r[at.thixs["dos"]] == "enable";
a.mt = parseInt(r[at.thixs["mt"]]);
a.it = parseInt(r[at.thixs["it"]]);
a.blb = r[at.thixs["load-balance"]] == "enable";
a.nstas = parseInt(r[at.thixs["nstas"]]);
switch (a.phyType) {
case "80211a": a.phyType = "802.11a"; break;
case "80211b": a.phyType = "802.11b"; break;
case "80211g": a.phyType = "802.11g"; break;
}
}
for (var i = 0; pt && i < pt.rows.length; i++) {
var a = new WlmAmAp();
amaps[amaps.length] = a;
a.bPotential = true;
var r = pt.rows[i];
var ix = 0;
a.bssid = r[pt.thixs["bssid"]];
a.channel = r[pt.thixs["chan"]];
a.phyType = r[pt.thixs["phy"]];
a.nBeacons = parseInt(r[pt.thixs["num-beacons"]]);
a.totalBeacons = parseInt(r[pt.thixs["tot-beacons"]]);
a.mt = parseInt(r[pt.thixs["mt"]]);
a.at = parseInt(r[pt.thixs["at"]]);
switch (a.phyType) {
case "80211a": a.phyType = "802.11a"; break;
case "80211b": a.phyType = "802.11b"; break;
case "80211g": a.phyType = "802.11g"; break;
}
}
return amaps;
}
this.amapCopy = function(t, s) {
t.bPotential = s.bPotential;
t.bssid = s.bssid;
t.essid = s.essid;
t.channel = s.channel;
t.rapType = s.rapType;
t.phyType = s.phyType;
t.bDos = s.bDos;
t.mt = s.mt;
t.it = s.it;
t.blb = s.blb;
t.nstas = s.nstas;
t.nBeacons = s.nBeacons;
t.totalBeacons = s.totalBeacons;
t.at = s.at;
}
this.amstaParse = function(cts) {
if (cts == null || cts.length <= 0) return null;
var st = null;
for (var i = 0; i < cts.length; i++) {
if (cts[i].name == "Monitored Client Table")
st = cts[i];
}
if (st == null) return null;
var amstas = new Array();
for (var i = 0; i < st.rows.length; i++) {
var s = new WlmAmSta();
amstas[amstas.length] = s;
s.bPotential = false;
var r = st.rows[i];
var ix = 0;
s.mac = r[st.thixs["mac"]];
s.bssid = r[st.thixs["bssid"]];
s.essid = r[st.thixs["essid"]];
s.channel = parseInt(r[st.thixs["channel"]]);
s.rstaType = r[st.thixs["sta-type"]];
s.wep = r[st.thixs["auth"]] == "yes";
s.phyType = r[st.thixs["phy-type"]];
s.mt = parseInt(r[st.thixs["mt"]]);
s.it = parseInt(r[st.thixs["it"]]);
switch (s.phyType) {
case "80211a": s.phyType = "802.11a"; break;
case "80211b": s.phyType = "802.11b"; break;
case "80211g": s.phyType = "802.11g"; break;
}
}
return amstas;
}
this.amstaCopy = function(t, s) {
t.bPotential = s.bPotential;
t.mac = s.mac;
t.bssid = s.bssid;
t.essid = s.essid;
t.rstaType = s.rstaType;
t.wep = s.wep;
t.phyType = s.phyType;
t.channel = s.channel;
t.mt = s.mt;
t.it = s.it;
t.lastBssid = s.lastBssid;
t.fromBssid = s.fromBssid;
t.toBssid = s.toBssid;
}
this.amamParse = function(a, cts) {
if (cts == null || cts.length <= 0) return;
function GET(t, rix, n) {
return t.rows[rix][t.thixs[n]];
}
function GETI(t, rix, n) {
var v = t.rows[rix][t.thixs[n]];
return v == null ? 0 : parseInt(v);
}
for (var i = 0; i < cts.length; i++) {
var t = cts[i];
if (t.name == "WLAN Interface") {
for (var j = 0; j < t.rows.length; j++) {
var r = t.rows[j];
switch (r[t.thixs["phy-type"]]) {
case "80211a": a.aPhyType = "802.11a"; break;
case "80211b": a.gPhyType = "802.11b"; break;
case "80211g": a.gPhyType = "802.11g"; break;
case "80211bg": case "80211b/g":
a.gPhyType = "802.11b/g"; break;
case "80211a+b/g": a.gPhyType = "802.11a+b/g"; break;
}
if (r[t.thixs["phy-type"]] == "80211a") {
a.aBssid = GET(t, j, "bssid");
a.aScan = GET(t, j, "scan") == "enable";
a.aMonitor = GET(t, j, "monitor") == "enable";
a.aType = GET(t, j, "probe-type");
if (a.aType == "am" || a.aType == "sapm")
a.aType = "Air Monitor";
else
a.aType = "Access Point";
a.aTask = GET(t, j, "task");
a.aChannel = GET(t, j, "channel");
a.aPkts = GETI(t, j, "pkts");
}
else {
a.gBssid = GET(t, j, "bssid");
a.gScan = GET(t, j, "scan") == "enable";
a.gMonitor = GET(t, j, "monitor") == "enable";
a.gType = GET(t, j, "probe-type");
if (a.gType == "am" || a.gType == "sapm")
a.gType = "Air Monitor";
else
a.gType = "Access Point";
a.gTask = GET(t, j, "task");
a.gChannel = GET(t, j, "channel");
a.gPkts = GETI(t, j, "pkts");
}
}
}
else if (t.name == "Wired Interface") {
a.wiredMac = GET(t, 0, "mac");
if (a.wiredMac == "00:00:00:00:00:00") {
if (t.rows.length > j) {
a.wiredMac = GET(t, 1, "mac");
}
}
a.wiredIp = GET(t, 0, "ip");
a.wiredStatus = GET(t, 0, "status") == "enable";
a.wiredPkts = GETI(t, 0, "pkts");
}
else if (t.name == "Global Counters") {
var k = 0;
a.nPktsRead = GETI(t, k++, "value");
a.nBytesRead = GETI(t, k++, "value");
a.nNumInterrupts = GETI(t, k++, "value");
a.nMaxPPS = GETI(t, k++, "value");
a.nCurPPS = GETI(t, k++, "value");
a.uptime = GETI(t, k++, "value");
}
}
}
this.rfSummaryParse = function(cts) {
var rds = new Array();
var t = null;
for (var i = 0; i < cts.length; i++) {
if (cts[i].name == "Channel Summary") {
t = cts[i];
break;
}
}
if (t == null) return;
for (var i = 0; i < t.rows.length; i++) {
var rd = new WlmRealtimeData();
var ch = 0;
var r = t.rows[i];
ch = parseInt(r[t.thixs["channel"]]);
rd.frRetry = parseInt(r[t.thixs["retry"]]);
rd.frLowSpeed = parseInt(r[t.thixs["low-speed"]]);
rd.frNonUnicast = parseInt(r[t.thixs["non-unicast"]]);
rd.frFrag = parseInt(r[t.thixs["frag"]]);
rd.frBwidth = parseInt(r[t.thixs["bwidth"]]);
rd.frPhyErr = parseInt(r[t.thixs["phy-err"]]);
rd.frMacErr = parseInt(r[t.thixs["mac-err"]]);
rds[ch] = rd;
}
return rds;
}
this.rdParse = function(rd, cts, cds) {
if (cts == null || cts.length <= 0) return;
rd.t = 0;
if (cds && cds["Sample Time"]) {
rd.t=cds["Sample Time"];
}
function GET(t, rix, n) {
var r = t.rows[rix];
if (!r) return 0;
var v = r[t.thixs[n]];
return v == null ? 0 : parseInt(v);
}
rd.importData(cts);
}
this.prepareRdParse = function(rd) {
var r = new Object();
r.cts = WmsHelper.parseCliTable(rd);
r.cds = WmsHelper.parseCliData(rd);
var dom = JsxwXmlRpc.parseXML(rd);
if (!dom) return r;
var ds = dom.getElementsByTagName("data");
var mpts = new Array(), lpts = new Array();
for (var i = 0; ds && i < ds.length; i++) {
var n = ds[i].getAttribute("name");
if (!n || (n = n.toLowerCase()).length <= 0) continue;
if (n == "last packet time")
lpts[lpts.length] = parseInt(WmsHelper.nodeToString(ds[i]));
else if (n == "monitored time")
mpts[mpts.length] = parseInt(WmsHelper.nodeToString(ds[i]));
}
if (!lpts || lpts.length <= 1) return r;
var six, len = Math.floor(r.cts.length / lpts.length);
if (lpts[0] > lpts[1]) {
r.cds["Monitored Time"] = mpts[0];
r.cds["Last Packet Time"] = lpts[0];
six = 0;
r.cts = r.cts.slice(six, six + len);
}
else {
r.cds["Monitored Time"] = mpts[1];
r.cds["Last Packet Time"] = lpts[1];
six = len;
r.cts = r.cts.slice(six, six + len);
}
return r;
}
this.pcapParse = function(cts) {
if (cts == null || cts.length <= 0) return;
var pt = null;
for (var i = 0; i < cts.length; i++) {
var t = cts[i];
if (t.name == "Packet Capture Sessions") {
pt = t;
}
}
if (pt == null) return null;
var pp = new Array();
for (var i = 0; i < pt.rows.length; i++) {
var p = new WlmAmPcap();
pp[pp.length] = p;
var r = pt.rows[i];
var ix = 0;
p.id = r[pt.thixs["pcap-id"]];
p.filter = r[pt.thixs["filter"]];
p.type = r[pt.thixs["type"]];
p.intf = r[pt.thixs["intf"]];
p.channel = r[pt.thixs["channel"]];
p.maxPkts = r[pt.thixs["max-pkts"]];
p.maxPktSize = r[pt.thixs["max-pkt-size"]];
p.numPkts = r[pt.thixs["num-pkts"]];
p.status = r[pt.thixs["status"]];
p.url = r[pt.thixs["url"]];
p.target = r[pt.thixs["target"]];
}
return pp;
}
this.getTemplate = function(id) {
var x = document.getElementById(id + "-template-container");
if (!x) return null;
x = x.innerHTML;
var n = id + "-template", ix;
while ((ix = x.indexOf(n)) >= 0) {
x = x.substring(0, ix) + id + x.substring(ix + n.length);
}
return x;
}
this.getSearchTemplate = function(id) {
var x = document.getElementById(id + "-template-container");
if (!x) return null;
x = x.innerHTML;
var ix, n;
n = "search-form-template";
if ((ix = x.indexOf(n)) > 0)
x = x.substring(0, ix) + "search-form" +
x.substring(ix + n.length);
n = "search-table-template";
if ((ix = x.indexOf(n)) > 0)
x = x.substring(0, ix) + "search-table" +
x.substring(ix + n.length);
return x;
}
}
var WlmHelper = new WlmHelper();
function WlmFCH() {
this.interval = 200;
this.flashCodeBase = null;
if (JsxwUserAgent.isIE())
this.flashCodeBase = window.location.protocol + "//download.macromedia.com/pub/shockwave/cabs/flash/swflash.cab#version=6,0,0,0";
else
this.flashCodeBase = "http://www.macromedia.com/go/getflashplayer";
this.brf = false;
if (JsxwUserAgent.isIE())
this.brf = true;
this.genMediaGraphData = function(rds) {
var r = new Object();
r.data = rds[2];
for (var i=0; i<r.data.length; i++) {
r.xml[i] = "<graph animation='0' bgcolor='FFFFFF'" +
" xaxisname='' yaxisname=''" +
" caption='"+r.data[i]+"'" +
" showhovercap='1' showgridbg='0' shownames='0' showvalues='1'" +
" numdivlines='4' canvasbgcolor='ACBB99' gridbgcolor='DEDEBE'" +
" hovercapbg='DEDEBE' hovercapborder='889E6D'" +
" divlinecolor='889E6D' showcanvas='0' baseFontSize='12'>";
r,xml[i] += "<set name='" + i + "' value='" + r.data[i] + "'" +
" color='" + c + "' showName='0'/>";
r.xml[i] += "</graph>";
}
return r;
}
this.igenApStaStatsLine = function(id, xml, iw, il, sername) {
var w = 380, l = 290;
var fsize = 12;
if (iw!=null && il!=null) {
if (w>iw || l>il) {
fsize=14;
}
w=iw;
l=il;
}
if (xml == null) {
xml = "<graph numdivlines='4' showgridbg='1' showhovercap='1' lineThickness='1' animation='0'"
+ " hoverCapSepChar=' ' anchorScale='0' yaxisminvalue='0' yaxismaxvalue='5' shownames='0'"
+ " showValues='0' numVDivLines='12' anchorscale='0' baseFontSize='" + fsize + "'><categories>"
+ "<category name='0' showName='0'/><category name='0' showName='0'/></categories>"
+ "<dataset seriesname='" + ((sername) ? sername : "")
+ "' color='E89E7C' showValue='0' lineThickness='2'></dataset></graph>";
}
var swf = "/graphs/FC2MSLine.swf";
var flashVar = "?showLegend=0&dataXML=" + escape(xml);
var out;
if (JsxwUserAgent.isIE()) {
out = "<div id='flash_warning' name='flash_warning'>Macromedia Flash ActiveX control is required. "
+ "You can download and install it from <a href='" + this.flashCodeBase + "'>here</a>.<p></div>";
out += "<object classid='clsid:D27CDB6E-AE6D-11cf-96B8-444553540000' codebase='" + this.flashCodeBase + "' "
+ "width='" + w + "' height='" + l + "' id='" + id + "' align='TL'><param name='movie' value='"
+ swf + "'></param><param name='FlashVars' value='" + flashVar + "'/><param name='quality'"
+ " value='high'></param><param name='bgcolor' value='#FFFFFF'></param></object>";
} else {
out = "<div name='flash_warning'>Macromedia Flash Plugin is required. You can download and install it from"
+ " <a href='" + this.flashCodeBase + "'>here</a>.<p></div>";
out += "<embed src='" + swf + "' FlashVars='" + flashVar + "' width='" + w + "' height='" + l + "' name='"
+ id + "' " + "id='" + id + "' align='TL' type='application/x-shockwave-flash' pluginspage='"
+ this.flashCodeBase + "'></embed>";
}
return out;
}
this.igenApStaStatsPie = function(id, xml) {
if (xml == null) xml = "<graph></graph>";
var w = 400, l = 297;
var swf = "/graphs/FC2Pie3D.swf?showLegend=0&pieOriginX=300&" +
"xRadius=150&dataXML=" + escape(xml);
var out;
if (JsxwUserAgent.isIE()) {
out = "<div id='flash_warning' name='flash_warning'>" +
"Macromedia Flash ActiveX control is required. " +
"You can download and install it from <a href='" +
this.flashCodeBase + "'>here" +
"</a>.<p></div>";
out += "<object " +
"classid='clsid:D27CDB6E-AE6D-11cf-96B8-444553540000' " +
"codebase='" + this.flashCodeBase + "' " +
"width='" + w + "' height='" + l + "' " +
"id='" + id + "' align='TL'>" +
"<param name='movie' value='" + swf + "'></param>" +
"<param name='quality' value='high'></param>" +
"<param name='bgcolor' value='#FFFFFF'></param>" +
"</object>";
}
else {
out = "<div name='flash_warning'>" +
"Macromedia Flash Plugin is required. " +
"You can download and install it from <a href='" +
this.flashCodeBase + "'>here" +
"</a>.<p></div>";
out += "<embed src='" + swf + "' " +
"width='" + w + "' height='" + l + "' " +
"name='" + id + "' " + "id='" + id + "' " +
"align='TL' type='application/x-shockwave-flash' " +
"pluginspage='" + this.flashCodeBase + "'>" +
"</embed>";
}
return out;
}
this.igenHistogram = function(id, xml, w, l) {
if (xml == null) xml = "<graph></graph>";
var swf = "/graphs/FC2Column2D.swf?dataXML=" + escape(xml);
var out = null;
if (JsxwUserAgent.isIE()) {
out = "<div id='flash_warning' name='flash_warning'>" +
"Macromedia Flash ActiveX control is required. " +
"You can download and install it from <a href='" +
this.flashCodeBase + "'>" + "Here" +
"</a>.<p></div>";
out += "<object " +
"classid='clsid:D27CDB6E-AE6D-11cf-96B8-444553540000' " +
"codebase='" + this.flashCodeBase + "' " +
"width='" + w + "' height='" + l + "' " +
"id='" + id + "' align='TL'>" +
"<param name='movie' value=\"" + swf + "\"></param>" +
"<param name='quality' value='high'></param>" +
"<param name='bgcolor' value='#FFFFFF'></param>" +
"Macromedia Flash ActiveX control is needed. " +
"You can download and install it from <a href='" +
this.flashCodeBase + "'>" + "Here" + "." +
"</object>";
}
else {
out = "<div name='flash_warning'>" +
"Macromedia Flash Plugin is required. " +
"You can download and install it from <a href='" +
this.flashCodeBase + "'>" + "Here" +
"</a>.<p></div>";
out += "<embed src='" + swf + "' " +
"width='" + w + "' height='" + l + "' " +
"name='" + id + "' " + "id='" + id + "' " +
"align='TL' type='application/x-shockwave-flash' " +
"pluginspage='" + "Here" + "'>" +
"</embed>";
}
return out;
}
this.genVoiceStats = function(title) {
var lineSelect = "Bar Graph";
var pieSelect = "Pie Chart";
var out = "<table width=100% border='0'><tr><td align='center'>" +
lineSelect + "<br>" +
"<div id='line-graph-container'>" +
this.igenApStaStatsLine("line-graph") +
"</div>" +
"<div id='line-graph-legend'></div>" +
"</td><td align='center'>" +
pieSelect + "<br>" +
"<div id='pie-chart-container'>" +
this.igenApStaStatsPie("pie-chart") +
"</div>" +
"<div id='pie-chart-legend'></div>" +
"</td></tr></table>";
out = ArciHelper.nscHead +
"<div class='containerheader'>" +
"<h3>Statistics - " + title + " </h3>" +
"</div>" +
out +
ArciHelper.nscTail;
return out;
}
this.genVoiceReport = function(title) {
var lineSelect = "Line Graph";
var out = "<table width=100% border='3'><tr><td align='center'>" +
lineSelect + "<br>" +
"<div id='line-graph-container'>" +
this.igenApStaStatsLine("line-graph") +
"</div>" +
"<div id='line-graph-legend'></div>" +
"</td></tr></table>";
out = ArciHelper.nscHead +
"<div class='containerheader'>" +
"<h3>Statistics - "+title+"</h3>" +
"</div>" +
out +
ArciHelper.nscTail;
return out;
}
this.genCallQualityStats = function(title, len) {
var lineSelect = "Line Graphs";
var out = "<table border=\"0\"><tr><td align=\"center\" colspan=\"" + len + "\"><h3>" + lineSelect + "</h3>"
+ "</td></tr><tr>";
var cqseries = new Array("Delay(usec)", "Jitter(msec)", "Pkt Loss(%)", "R-Value");
var w = 300, l = 225;
for (var i = 0; i < len; i++) {
out += "<td><div id='line-graph-" + i + "-container'>"
+ this.igenApStaStatsLine("line-graph-" + i, null, w, l, cqseries[i]) + "</div><div id='line-graph-"
+ i + "-legend'></div></td>";
}
out += "</tr></table>";
out = ArciHelper.nscHead + "<div class='containerheader'><h3>Statistics - " + title + "</h3></div>" + out +
ArciHelper.nscTail;
return out;
}
this.isReady = function(o) {
if (JsxwUserAgent.isIE()) {
try { return o && o.PercentLoaded() == 100; }
catch (e) { return false; }
}
else {
try {
return o && typeof(o.PercentLoaded) == "function" &&
o.PercentLoaded() == 100;
}
catch (e) { return false; }
}
}
this.lazyUpdate = function(id, xml) {
var x = document.getElementById(id);
if (!x) return;
if (!xml && this.isReady(x)) {
if (xml == null) xml = x._o_xml;
if (xml == null) return;
x.SetVariable("_root.newData", "1");
x.SetVariable("_root.dataXML", xml);
x.GotoFrame(0);
x.Play();
x._o_xml = null;
}
else {
x._o_xml = xml;
window.setTimeout("WlmFCH.lazyUpdate('" + id + "', null)",
xml ? this.interval * 2 : this.interval);
}
}
}
var WlmFCH = new WlmFCH();
function VoiceStatusHelper() {
this.mode = null;
this.averageflag=false;
this.subtype = 3;
this.srt = null;
this.ctrl_prev_html="";
this.SelClientsDetail= null;
this.amip = null;
this.channel = 1;
this.apBssid = null;
this.staMac = null;
this.pcapMac = null;
this.selectedStatus = 0;
this.matchstr = "";
this.history = 20;
this.default_protocol = "";
this.rdq = new WlmRealtimeDataQueue();
this.rdqlist = new Array();
this.rdqlist.push(new WlmRealtimeDataQueue());
this.rdqlist.push(new WlmRealtimeDataQueue());
this.rdqlist.push(new WlmRealtimeDataQueue());
this.rdqlist.push(new WlmRealtimeDataQueue());
this.timerId = -1;
this.onChannelChange = function(x) {
var v = x.options[x.selectedIndex].value;
if (!isFinite(v = parseInt(v))) return;
window.location = window.location.pathname + "?mode=am-channel" +
"&am-ip=" + this.amip + "&channel=" + v;
}
this.onGraphTypeChange = function(x) {
switch (x.id) {
case "am-ap-sta-line-graph-select":
this.apStaLineGraphType = x.options[x.selectedIndex].value;
break;
case "am-ap-sta-pie-chart-select":
this.apStaPieChartType = x.options[x.selectedIndex].value;
break;
case "am-channel-line-graph-select":
this.channelLineGraphType = x.options[x.selectedIndex].value;
break;
case "am-channel-pie-chart-select":
this.channelPieChartType = x.options[x.selectedIndex].value;
break;
}
this.refreshDo();
}
this.onDataTypeChange = function(x) {
this.refreshDo();
}
this.getVoiceStatus = function (proto) {
var cmd = "show voice client-status active-only";
tbl=this.execCommand(cmd);
var colIndex=-1;
var protocols = new Array();
protocols["sip"]=0;
protocols["sccp"]=0;
protocols["svp"]=0;
protocols["vocera"]=0;
protocols["noe"]=0;
protocols["h323"]=0;
protocols["skype4b"]=0;
for (var i=0; i<tbl[0].th.length; i++) {
if (tbl[0].th[i]=="ALG") {
colIndex = i;
break;
}
}
if (colIndex>0) {
for (var i=0; i<tbl[0].rows.length; i++) {
var key = tbl[0].rows[i][colIndex];
if (protocols[key]==null)
protocols[key]=0;
protocols[key]++;
}
}
var data = new Array();
data.length = 0;
if (proto.length>0)
data[data.length] = new Array(new Array("Connected Calls","Protocol", "Count"),
new Array(proto.toUpperCase()),
new Array(protocols[proto].toString()));
else
data[data.length] = new Array(new Array("Connected Calls","Protocol", "Count"),
new Array("SIP", "SCCP", "SVP", "Vocera", "NOE", "H323","Skype4B"),
new Array(protocols["sip"], protocols["sccp"], protocols["svp"], protocols["vocera"], protocols["noe"],
protocols["h323"],protocols["skype4b"]));
var cmd = "show ap active voip-only";
tbl=this.execCommand(cmd);
index = tbl[0].thixs["CAC Flags(g/a)"];
var aps = new Array();
aps["L"]=0;;
aps["C"]=0;;
aps["H"]=0;;
aps["P"]=0;;
aps["-"]=0;;
for (var i=0; i<tbl[0].rows.length; i++) {
cac = tbl[0].rows[i][index];
if (cac && cac.length>0) {
if (cac.match("H")) {
aps["H"]++;
}
if (cac.match("P")) {
aps["P"]++;
}
if (cac.match("-/-")) {
aps["-"]++;
}
aps[key]=tbl[0].rows[0][i];
}
}
data[data.length] = new Array(new Array("APs","CAC State","Count"),
new Array("Call Handover Reservation Threshold Reached",  "Peak Capacity Reached", "OK"),
new Array( aps["H"], aps["P"], aps["-"]));
var cmd = "show voice call-counters";
tbl=this.execCommand(cmd);
data[data.length] = new Array(new Array("System Wide Voice Call Counters","Call Status","Count"), new Array(),
new Array());
for (var i=0; i<tbl[0].th.length; i++) {
if((proto == "h323" || proto == "svp") && (tbl[0].th[i] == "Failed"))
continue;
else
data[data.length-1][1][i]=tbl[0].th[i];
}
for (var i=0; i<tbl[0].rows[0].length; i++) {
if((proto == "h323" || proto == "svp") && (tbl[0].th[i] == "Failed"))
continue;
else
data[data.length-1][2][i]=tbl[0].rows[0][i];
}
var cmd = "show voice client-status";
if (proto.length>0)
cmd += " proto " + proto;
tbl=this.execCommand(cmd);
var cstate = new Array();
cstate["REGISTEREDIn-Call"]=0;
cstate["REGISTEREDIdle"]=0;
cstate["UNREGISTERED"]=0;
cstate["CHALLENGED"]=0;
cstate["UNKNOWN"]=0;
cstate["NA"]=0;
var key1 = tbl[0].thixs["Registration State"];
var key2 = tbl[0].thixs["Call Status"];
for (var i=0; i<tbl[0].rows.length; i++) {
val=tbl[0].rows[i][key1];
if (val=="REGISTERED") {
val+=tbl[0].rows[i][key2];
}
cstate[val]++;
}
data[data.length] = new Array(new Array("VoIP Clients","Client State","Count"),
new Array("Registered(Idle)", "Registered(In-Call)", "Unregistered", "Challenged", "Unknown"),
new Array(cstate["REGISTEREDIdle"], cstate["REGISTEREDIn-Call"], cstate["UNREGISTERED"],
cstate["CHALLENGED"], cstate["UNKNOWN"]));
if(proto != "svp"){
var cmd = "show voice call-quality";
if (proto.length>0)
cmd += " proto " + proto;
tbl=this.execCommand(cmd);
var band = new Array();
band["RED"]=0;
band["YELLOW"]=0;
band["GREEN"]=0;
band["NA"]=0;
var key = tbl[0].thixs["Band"];
for (var i=0; i<tbl[0].rows.length; i++) {
val=tbl[0].rows[i][key];
band[val]++;
}
data[data.length] = new Array(new Array("Call Quality","Band (R-Value)","Count"),
new Array("Red (&lt;60)", "Yellow (60-80)", "Green (&gt;80)", "N/A"),
new Array(band["RED"], band["YELLOW"], band["GREEN"], band["NA"]));
}
var cmd = "show voice statistics cac";
tbl=this.execCommand(cmd);
data[data.length] = new Array(new Array(tbl[0].name,"Name","Value"), new Array(1,2,3,4), new Array(1,2,3,4));
for (var i=0; i<tbl[0].rows.length; i++) {
data[data.length-1][1][i]=tbl[0].rows[i][0];
data[data.length-1][2][i]=tbl[0].rows[i][1];
}
var cmd = "show voice statistics tspec-enforcement";
tbl=this.execCommand(cmd);
data[data.length]=new Array(new Array(tbl[0].name,"Name","value"), new Array(), new Array());
for (var i=0; i<tbl[0].rows.length; i++) {
data[data.length-1][1][i]=tbl[0].rows[i][0];
data[data.length-1][2][i]=tbl[0].rows[i][1];
}
return data;
}
this.mapBand = function(rval) {
if (rval<60)
return "RED";
if (rval > 80)
return "GREEN";
else
return "YELLOW";
}
this.rnd = function (val) {
return (Math.round(val*100)/100);
}
this.parseDataTable = function(data, estart, eend) {
var startflag = false;
var endflag = false;
var r = new Array();
if (data) {
for (var i=data.firstChild; i!=null; i=i.nextSibling) {
if (i.tagName != "re") continue;
for (var j= i.firstChild; j!=null; j=j.nextSibling) {
if (j.tagName != "data") continue;
if (j.firstChild==null) continue;
if (j.firstChild.nodeValue.match(estart)) {
startflag=true;
} else if (j.firstChild.nodeValue.match(eend)) {
endflag=true;
}
if (startflag) {
r.push(j.firstChild.nodeValue);
}
if (endflag) {
return r;
}
}
if (startflag)
return r;
}
}
return r;
}
this.execCommand = function (cmd, format, noError) {
var tbl = null;
this.dataelt="";
if (cmd) {
var xDocs = WebUtil.execXml(WebUtil.execCommandContextXml+"?"+cmd);
var dataNode = WebUtil.getResult(xDocs);
if (dataNode != null) {
if (WebUtil.isError (dataNode)) {
if (!noError)
alert("Error executing commands:"+cmd+"\n"+WebUtil.isError (dataNode));
return tbl;
}
this.dataelt = dataNode.getElementsByTagName('data');
if (format && format.name=="data") {
tbl = this.parseDataTable(xDocs, format.estart, format.eend);
} else {
tbl = WebUtil.parseCliTable(xDocs);
}
}
}
return tbl;
}
this.getAPAssociation= function (clientmac, flags) {
var apinfo = null;
var cmd = "show ap association ";
var acolIndex = -1;
var mcolIndex = -1;
var ncolIndex = -1;
if (!flags.match("W")) {
cmd += flags.match("R") ? "remote" : "voip-only";
tbl = this.execCommand(cmd);
for (var i = 0; i < tbl[0].th.length; i++) {
switch (tbl[0].th[i]) {
case "mac":
mcolIndex = i;
break;
case "assoc. time":
acolIndex = i;
break;
case "num assoc":
ncolIndex = i;
break;
}
}
if (acolIndex > 0) {
for (var i = 0; i < tbl[0].rows.length; i++) {
if (tbl[0].rows[i][mcolIndex] == clientmac) {
apinfo = new Object();
apinfo.assoctime = tbl[0].rows[i][acolIndex];
apinfo.numassoc = tbl[0].rows[i][ncolIndex];
}
}
}
}
return apinfo;
}
this.getVoiceReport = function (clientip, proto) {
var data = new Array();
var subtype = this.subtype;
var cmd = null;
switch (this.mode) {
case "perf-report":
cmd = "show voice call-perf";
document.getElementById('svp').disabled=true;
if (proto.length>0)
cmd += " proto " + proto;
switch (subtype) {
case 2:
cmd += " essid "+this.matchstr;
break;
case 1:
cmd += " extn "+this.matchstr;
break;
case 0:
cmd += " ip "+this.matchstr;
break;
case 4:
cmd += " bssid "+this.matchstr;
break;
default:
break;
}
tbl=this.execCommand(cmd);
if (tbl && tbl[0]) {
var subtypeview=new Array(1,2,3,4,5,6,7,8);
data[0]=new Array(tbl[0].name, tbl[0].th, new Array(subtypeview,subtypeview,subtypeview,subtypeview,subtypeview), new Array(0,1,1,1,1,1,1,0));
for (var i=0; i<tbl[0].rows.length; i++) {
data[data.length]=tbl[0].rows[i];
}
}
break;
case "call-density":
cmd = "show voice call-density";
if (proto.length>0)
cmd += " proto " + proto;
switch (subtype) {
case 2:
cmd += " essid "+this.matchstr;
break;
case 1:
cmd += " extn \""+this.matchstr+"\"";
break;
case 0:
cmd += " ip "+this.matchstr;
break;
case 4:
cmd += " bssid "+this.matchstr;
break;
default:
break;
}
tbl=this.execCommand(cmd);
if (tbl && tbl[0]) {
var subtypeview=new Array(1,2,3,4,5,6,7,8,9,10);
data[0]=new Array(tbl[0].name, tbl[0].th, new Array(subtypeview,subtypeview,subtypeview,subtypeview,subtypeview), new Array(0,1,1,1,1,1,1,1,1,0));
for (var i=0; i<tbl[0].rows.length; i++) {
data[data.length]=tbl[0].rows[i];
}
}
break;
case "client-diag":
case "call-detail":
cmd = "show voice call-cdrs detail";
if (proto.length>0)
cmd += " proto " + proto;
if (this.mode=="client-diag" )
cmd += " ip " + clientip;
else {
switch(subtype) {
case 2:
cmd += " essid " + this.matchstr;
break;
case 1:
cmd += " ip " + this.matchstr;
break;
case 4:
cmd += " bssid "+this.matchstr;
break;
case 5:
cmd += " extn "+this.matchstr;
break;
case 6:
cmd += " sta "+this.matchstr;
break;
case 7:
cmd += " rtpa";
break;
default:
break;
}
}
tbl=this.execCommand(cmd);
if (tbl && tbl[0]) {
var subtypeview = new Array(1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23);
data[0] = new Array(tbl[0].name, tbl[0].th,
new Array(subtypeview, subtypeview, subtypeview, subtypeview, subtypeview, subtypeview,
subtypeview, subtypeview),
new Array(0,0,0,0,0,0,0,1,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0));
for (var i=0; i<tbl[0].rows.length; i++) {
data[data.length]=tbl[0].rows[i];
}
}
break;
}
return data;
}
this.getWirelessStatus = function () {
var data = new Array();
data[0]=new Array("802.11 Status Table Entries", new Array("Client IP", "Client Name", "Assoc State/Dur(sec)", "Retry Count", "PowerSave State", "Data Rate(Mbps)", "TSPEC/TCLAS"), new Array(1,2,3,4,5,6,7), new Array(0,0,0,0,0,0,0));
data[1]=new Array("10.3.53.5","sip:8690","Associated/50","2","ON","0.7","");
return data;
}
this.getHandovers = function (isMobEnable,mac) {
var data = new Array();
var mobTrail = Station.constructMobTrailData(isMobEnable,mac);
data[0]=new Array("Handovers Table Entries", new Array("Time", "From", "To"), new Array(1,2,3), new Array(0,0,0));
var prevAP = "";
if (mobTrail && mobTrail.data) {
var j=1;
for (var i=0; i<mobTrail.data.length; i++) {
if (mobTrail.data[i].apname != "") {
if (prevAP==mobTrail.data[i].apname)
prevAP="";
data[j++]=new Array(mobTrail.data[i].dhcpLease, prevAP, mobTrail.data[i].apname);
prevAP = mobTrail.data[i].apname;
}
}
}
return data;
}
this.getDataPathSession = function (clientip) {
var cmd = "show datapath session table "+((clientip)?clientip:"");
var format = new Object;
format.name="data";
format.estart="Source IP";
format.eend="XXXX";
var tbl=this.execCommand(cmd, format);
var data=new Array();
if (tbl) {
data[0]=new Array("Datapath Session Table Entries", new Array("Source IP", "Destination IP", "Prot", "SPort", "DPort", "Cntr", "Prio", "ToS", "Age", "Destination","TAge", "Flags"), new Array(1,2,3,4,5,6,7,8,9,10,11,12), new Array(0,0,0,0,0,0,0,0,0,0,0,0));
for (var i=2; i<tbl.length; i++) {
data[data.length]=tbl[i].split(new RegExp("[\ ]+"));
if (data[data.length-1].length < 12) {
if (data[data.length-1].length >2){
var j = data[data.length-1].length;
j = (window.navigator.appName == 'Microsoft Internet Explorer')?(j+1):j;
if (WebUtil.validateIP(data[data.length-1][0]) != ""){
for(var k=11 ;k>=0; k--){
if(j >=0 )
data[data.length-1][k]=(data[data.length-1][j] != undefined)?data[data.length-1][j]:"";
else
data[data.length-1][k]="";
j = j-1;
}
}
}else
data[data.length-1].push("");
} else {
if (data[data.length-1][10].toLowerCase().match(new RegExp("[0-9]"))) {
data[data.length-1][9]+=" "+data[data.length-1][10];
if (data[data.length-1].length > 12) {
data[data.length-1][10]=data[data.length-1][11];
data[data.length-1][11]=data[data.length-1][14];
} else {
data[data.length-1][10]="";
}
}
}
}
}
return data;
}
this.getClientInfo = function(clientip) {
var clientinfo=null;
cmd = "show user-table ip " + clientip;
var format = new Object;
format.name="data";
format.estart="Name:";
format.eend="XXXX";
tbl=this.execCommand(cmd, format,true);
if (tbl && tbl[0]) {
clientinfo=new Object();
for (var i=0; i<tbl.length; i++) {
var rolematch = tbl[i].match(new RegExp("Role:(.*), ACL"));
if (rolematch) {
clientinfo.role = rolematch[1];
}
var agematch = tbl[i].match(new RegExp("Age: (.*)"));
if (agematch) {
clientinfo.age = agematch[1];
}
}
}
return clientinfo;
}
this.getClientStatus = function(proto) {
var data=new Array();
cmd = "show voice client-status";
if (proto.length>0 && proto != "NA")
cmd += " proto " + proto;
tbl=this.execCommand(cmd);
if (tbl && tbl[0]) {
data[0]=new Array(tbl[0].name, tbl[0].th, new Array(1,2,3,4,5,6,7,8,9,10), new Array(0,0,0,0,0,0,0,0,0,0));
for (var i=0; i<tbl[0].rows.length; i++) {
data[data.length]=tbl[0].rows[i];
}
}
return data;
}
this.getClientRealTimeAnalysis = function(mac) {
cmd = "show voice client-status sta " + mac;
tbl = this.execCommand(cmd);
var data = new Array();
for (var n = 0; n < tbl.length; n++) {
data[0] = new Array("Real-Time Quality Analysis Result",
new Array("Direction", "Jitter(msec)", "Packet Loss(%)", "Delay(usec)", "rvalue"), new Array(1, 2, 3, 4, 5),
new Array(0, 0, 0, 0, 0));
if (tbl[n].name == "Real-Time Analysis results") {
for (var i = 0; i < tbl[n].rows.length; i++) {
data[data.length] = tbl[n].rows[i];
}
}
}
return data;
}
this.realTimeAnalysisEnabled = function() {
var cmd = "show voice real-time-config";
var tbl = this.execCommand(cmd);
var realTimeAnalysisEnabled = false;
for (var i = 0; i < tbl[0].rows.length; i++) {
if (tbl[0].rows[i][0].toLowerCase() == "real-time analysis of voice calls"
&& tbl[0].rows[i][1].toLowerCase() == "enabled") {
realTimeAnalysisEnabled = true;
break;
}
}
if (!realTimeAnalysisEnabled) {
realTimeAnalysisEnabled = "This feature is not enabled on your controller. Please enable it from\n\t\""
+ "Advanced Services > All Profile Management > Other Profiles > Configure Real-Time Analysis\"";
}
return realTimeAnalysisEnabled;
}
this.getAPTable = function(apip) {
cmd = "show ap active voip-only";
tbl=this.execCommand(cmd);
var data=new Array();
if (tbl && tbl[0]) {
if (apip) {
data[0]=new Array(tbl[0].name, tbl[0].th, new Array(1,2,3,4,5,-1,-1,-1,-1,-1,6,7,8,9,10,-1), new Array(0,0,0,0,1,0,0,0,0,0,1,1,1,1,1,0));
for(var i=0 ; i <  tbl[0].th.length; i++){
if( tbl[0].th[i]=="CAC Flags(g/a)")
data[0][3][i]=0;
}
} else {
data[0]=new Array(tbl[0].name, tbl[0].th, new Array(1,2,3,-1,-1,4,5,6,7,8,-1,-1,-1,-1,-1,9), new Array(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0));
}
index = tbl[0].thixs["IP Addr"];
for (var i=0; i<tbl[0].rows.length; i++) {
if (!apip || tbl[0].rows[i][index]==apip) {
data[data.length]=tbl[0].rows[i];
}
}
}
return data;
}
this.getRealTimeAnalysisData = function() {
var cmd = "show voice real-time-analysis" + (this.staMac ? " sta " + this.staMac : "");
var tbl = this.execCommand(cmd);
var data = new Array();
if (tbl && tbl[0]) {
if (this.staMac) {
data[0] = new Array(tbl[0].name, tbl[0].th, new Array(1, 2, 3, 4, 5, 6, 7, 8, 9),
new Array(0, 0, 0, 0, 0, 0, 0, 0, 0));
} else {
data[0] = new Array(tbl[0].name, tbl[0].th, new Array(1,2,3,4,5,6,7,8,9,10,-1,-1,-1,-1,-1,-1),
new Array(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0));
}
var macIdx = tbl[0].thixs["client(mac)"];
for (var i = 0; i < tbl[0].rows.length; i++) {
data[data.length] = tbl[0].rows[i];
}
}
return data;
}
this.getVoiceTrace = function (proto,clientip) {
cmd = "show voice trace "+proto+" ip "+ clientip;
var xDocs = WebUtil.execXml(WebUtil.execCommandContextXml+"?"+cmd);
var dom = WebUtil.getResult(xDocs);
if (dom == null)
return false;
if (dom != null) {
if (WebUtil.isError (dom)) {
if (!noError)
alert("Error executing commands:"+cmd+"\n"+WebUtil.isError (dom));
return;
}
}
var ts = new Array();
for (var j = dom.firstChild; j != null; j=j.nextSibling) {
if (j.nodeName.toLowerCase() == "t"){
var t = ts[ts.length] = new CliTable();
var tn = j.getAttribute("tn");
t.name = tn;
for (var k = j.firstChild; k != null; k = k.nextSibling) {
if (k.nodeName.toLowerCase() == "th") {
for (var l = k.firstChild; l != null; l = l.nextSibling) {
if (l.nodeName.toLowerCase() != "h") continue;
t.th[t.th.length] =
JsspCore.trim(WebUtil.nodeToString(l));
}
}
else if (k.nodeName.toLowerCase() == "r") {
var r = t.rows[t.rows.length] = new Array();
for (var l = k.firstChild; l != null; l = l.nextSibling) {
if (l.nodeName.toLowerCase() != "c") continue;
r[r.length] = WebUtil.nodeToString(l);
}
}
}
}else if (j.nodeName.toLowerCase() == "data"){
if(!j.firstChild)continue;
var val = j.firstChild.nodeValue;
if(val == null || val == "\n")continue;
var index=val.indexOf('From: "');
if(index != -1){
var exstr ="sip:"+ val.substring(index+7,index+11);
r[r.length]=exstr;
}
var index1 = val.indexOf("Timestamp");
var index2 = val.indexOf("Direction:");
if(index1 != -1){
var r = t.rows[t.rows.length] = new Array();
var timestamp = val.substring(index1+11,index2);
var direction = val.substring(index2+11, val.length)
r[r.length] = timestamp;
r[r.length] = direction;
}
var index1 = val.indexOf("SIP/2.0");
var index2 = val.indexOf("Via");
if(index1 == 0){
var msg =val.substring(index1+8,index2-1);
r[r.length] = msg;
}
var index = val.indexOf("REGISTER");
if(index == 0 )r[r.length] = "REGISTER";
var index = val.indexOf("INVITE");
if(index == 0) r[r.length]='INVITE';
var index = val.indexOf('ACK');
if(index == 0) r[r.length]='ACK';
}
}
var data=new Array();
if (ts && ts[0]) {
data[0]=new Array(ts[0].name, ts[0].th);
for (var i=0; i<ts[0].rows.length; i++) {
data[data.length]=ts[0].rows[i];
}
}
return data;
}
this.getCallQuality = function (proto) {
var cmd = "show voice call-quality ip "+this.clientip;
if (proto.length>0)
cmd += " proto " + proto;
tbl=this.execCommand(cmd);
var data = new Array();
if (tbl && tbl[0]) {
data[0] = new Array(tbl[0].name, tbl[0].th, new Array(1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17),
new Array(0,0,0,0,0,0,0,0,0,1,1,1,1,0,0,0,0));
for (var i=0; i<tbl[0].rows.length; i++) {
if (tbl[0].rows[i]!=null) {
data[data.length]=tbl[0].rows[i];
}
}
}
return data;
}
this.getCallStats = function (clientip) {
var cmd = "show voice call-stats cip "+ clientip;
tbl=this.execCommand(cmd);
var data = new Array();
if (tbl && tbl[0]) {
data[0]=new Array(tbl[0].name, tbl[0].th, new Array(1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16), new Array(0,0,0,0,1,1,1,1,1,1,1,1,1,0,0,0));
for (var i=0; i<tbl[0].rows.length; i++) {
data[data.length]=tbl[0].rows[i];
}
}
return data;
}
this.getAPStats = function (apip) {
return this.getAPTable(apip);
}
this.initVoiceStats = function(graphonly) {
vm = document.getElementsByName("protocol")[0];
var proto = this.default_protocol;
if (vm!=null) {
proto = vm.value;
}
data=this.getVoiceStatus(proto);
var out = WlmFCH.genVoiceStats(data[this.selectedStatus][0][0]);
var x = document.getElementById("display-area");
x.innerHTML = out;
if (graphonly==null) {
data=this.getVoiceStatus(proto);
var out = this.displayVoiceStatus(data, this.selectedStatus);
var x = document.getElementById("data-area");
x.innerHTML = out;
}
}
this.getReportControl = function () {
var out = "<table><tr><td>Report Type</td><td><select name=reporttype onchange='VMH.onChangeReportType(this)'>";
if (this.mode=="perf-report" || this.mode=="call-density") {
if (this.subtype == 0)
out += "<option SELECTED value='0'>";
else
out += "<option value='0'>";
out += "AP IP</option>";
}
if (this.subtype == 1)
out += "<option SELECTED value='1'>";
else
out += "<option value='1'>";
switch(this.mode) {
case "client-diag":
case "client-detail":
case "perf-report":
case "call-density":
out += "Client Extension</option>";
break;
default:
out += "Client IP</option>";
break;
}
if (this.subtype == 2)
out += "<option SELECTED value='2'>";
else
out += "<option value='2'>";
out += "ESSID</option>";
if (this.subtype == 3)
out += "<option SELECTED value='3'>";
else
out += "<option value='3'>";
out += "System</option>";
if (this.subtype == 4)
out += "<option SELECTED value='4'>";
else
out += "<option value='4'>";
out += "BSSID</option>";
if (this.mode=="call-detail") {
if (this.subtype == 5)
out += "<option SELECTED value='5'>";
else
out += "<option value='5'>";
out += "Client Extension</option>";
if (this.subtype == 6)
out += "<option SELECTED value='6'>";
else
out += "<option value='6'>";
out += "Client MAC</option>";
out += "<option " + (this.subtype == 7 ? "SELECTED" : "")
+ " value=\"7\">Real-Time Quality Analysis</option>";
}
out += "</select></td><td><div id=reportmatch><div></td></tr>";
out += "</table>";
return out;
}
this.initVoiceReport = function() {
this.rdq.clear();
var out = this.getReportControl();
var x = document.getElementById("control-area");
x.innerHTML = out;
var vm = document.getElementsByName("reporttype")[0];
if (vm)
WebUtil.sortOptions(vm);
var vm = document.getElementById("reportmatch");
if (vm) {
vm.innerHTML = this.showReportMatch();
}
var data=this.getVoiceReport(null, this.default_protocol);
this.history=20;
switch (this.mode) {
case "call-density":
case "perf-report":
if (this.history > data.length)
this.history = data.length-1;
break;
case "call-detail":
this.history = data.length-1;
break;
}
if (this.selectedStatus==0) {
if (data.length>0 && data[0][3]!=null) {
for (var i=0; i<data[0][3].length; i++) {
if (data[0][3][i]>0) {
this.selectedStatus=i;
break;
}
}
}
}
var title = data[0][1][this.selectedStatus];
if (this.averageflag)
title = "Average " + title + " over time";
var out = WlmFCH.genVoiceReport(title);
var x = document.getElementById("display-area");
x.innerHTML = out;
var out = this.displayVoiceReport(data);
var x = document.getElementById("data-area");
x.innerHTML = out;
}
this.showClientList = function (proto) {
var out = "";
var index = 0;
var mac_index = 1;
var essid_index = 0;
data = this.getClientStatus(proto);
out += "<div id='sectioncontent' class='genericcontainer'>";
out += "<table border=1 class='datatable zebrastrip' width=100% >";
out += "<tr>";
out += "<th>&nbsp;</th>";
for (var i=0; i<data[0][1].length; i++) {
if (data[0][1][i]=="Client(IP)")
index = i;
if ((data[0][1][i]=="Client(MAC)"))
mac_index = i;
if ((data[0][1][i]=="ESSID"))
essid_index = i;
var k = data[0][2][i]-1;
if (this.mode =="client-list"){
if((proto == 'svp') && (data[0][1][k] == 'Server(IP)') || data[0][1][k] == undefined)
continue;
else
out += "<th>"+data[0][1][k]+"</th>";
}else
out += "<th>"+data[0][1][k]+"</th>";
}
out += "</tr>";
for (var i=1; i<data.length; i++) {
out += "<tr>";
out += "<td><input onclick='VMH.ClientSelected(this)' type=radio name=entryselected value='";
out += (data[i][index]+" "+data[i][mac_index]+" "+ data[i][3])+"'></td>";
for (var j=0; j<data[0][1].length; j++) {
var k = data[0][2][j]-1;
if(k == essid_index)
data[i][k] = WebUtil.parseESSIDwithSpaces(data[i][k]);
if (this.mode =="client-list"){
if((proto == 'svp') && (data[0][1][k] == 'Server(IP)') || data[0][1][k] == undefined)
continue;
else
out += "<td>"+data[i][k]+"</td>";
}else
out += "<td>"+data[i][k]+"</td>";
}
out += "</tr>";
}
out += "</table>";
out += "</div>";
out += "<table width=100%><tr><td>&nbsp;</td></tr><tr align=center>";
out += "<td><input type=button class=button value='View Call Statistics' onclick='VMH.onClickViewClientStats()'>";
out += "&nbsp;&nbsp;<input type=button class=button value='Troubleshooting' onclick='VMH.onClickTroubleshoot()'>";
out += "&nbsp;&nbsp;<input type=button class=button value='HandOff Information' onclick='VMH.ClientHandOff()'></td>";
out += "</tr></table>";
return out;
}
this.showAPList = function () {
var out = "";
data = this.getAPTable();
out += "<div id='sectioncontent' class='genericcontainer'>";
out += "<table border=1 class='datatable zebrastrip' width=100% >";
out += "<tr>";
out += "<th>&nbsp;</th>";
for (var i=0; i<data[0][1].length; i++) {
if (data[0][2][i]>0) {
if (data[0][1][i]=="IP Addr")
index = i;
out += "<th>"+data[0][1][i]+"</th>";
}
}
out += "</tr>";
for (var i=1; i<data.length; i++) {
out += "<tr>";
out += "<td><input type=radio name=entryselected value='";
out += data[i][index]+"'></td>";
for (var j=0; j<data[0][1].length; j++) {
if (data[0][2][j]>0)
out += "<td>"+data[i][j]+"</td>";
}
out += "</tr>";
}
out += "</table>";
out += "</div>";
out += "<table width=100%><tr><td>&nbsp;</td></tr><tr align=center>";
out += "<td><input type=button class=button value='View Statistics' onclick='VMH.onClickViewAPStats()'>";
out += "</td>";
out += "</tr></table>";
return out;
}
this.displayAPStats = function (data, apip) {
var headers = new Array();
var colorcol = -1;
var out = "";
var cacflags ="";
for (var i=0 ; i < this.dataelt.length ; i++){
if (this.dataelt[i].hasChildNodes() && (this.dataelt[i].childNodes[0].nodeValue).match(new RegExp(/CAC Flags/)))
cacflags += " "+this.dataelt[i].childNodes[0].nodeValue;
}
out += "<div id='sectioncontent' class='genericcontainer'>";
out += "<table border=1 class=datatable width=100% >";
out += "<tr>";
for (var i=0; i<data[0][1].length; i++) {
if (data[0][2][i]>0) {
headers[data[0][2][i]-1]=data[0][1][i];
if (data[0][3][i]>0) {
headers[data[0][2][i]-1]+="<input type=radio name=dataselect onclick='VMH.onSelectAPStats(this,"+i+","+i+",\""+apip+"\")' ";
if (this.selectedStatus==i)
headers[data[0][2][i]-1]+=" CHECKED ";
headers[data[0][2][i]-1]+=">";
}
}
}
for (var i=0; i<headers.length; i++) {
out += "<th>"+headers[i]+"</th>";
}
out += "</tr>";
for (var i=1; i<data.length; i++) {
out += "<tr>";
for (var j=0; j<data[0][1].length; j++) {
if (data[0][2][j]<0) {
continue;
}
if (data[0][3][i]>0) {
out += "<td align=right>";
} else {
out += "<td>";
}
out += data[i][j]+"</td>";
}
out += "</tr>";
}
out += "</table>";
out += "<div class='containerheader' align ='center'>"+ cacflags +"</div>";
out += "</div>";
return out;
}
this.showRealTimeAnalysisSummary = function () {
var data = this.getRealTimeAnalysisData();
var out = "";
var macIdx = "";
out += "<div id=\"sectioncontent\" class=\"genericcontainer\">";
out += "<table border=\"1\" class=\"datatable zebrastrip\" width=\"100%\"><tr><th>&nbsp;</th>";
for (var i = 0; i < data[0][1].length; i++) {
if (data[0][2][i] > 0) {
if (data[0][1][i] == "Client(MAC)") {
macIdx = i;
}
out += "<th>" + data[0][1][i] + "</th>";
}
}
out += "</tr>";
for (var i = 1; i < data.length; i++) {
out += "<tr><td><input type=\"radio\" name=\"entryselected\" value=\"" + data[i][macIdx] + "\"></td>";
for (var j = 0; j < data[0][1].length; j++) {
if (data[0][2][j] > 0)
out += "<td>" + data[i][j] + "</td>";
}
out += "</tr>";
}
out += "</table></div><table width=\"100%\"><tr><td>&nbsp;</td></tr><tr align=\"center\"><td>";
out += "<input type=\"button\" class=\"button\" value=\"View Details\""
+ " onclick=\"VMH.onClickViewRealTimeAnalysisDetails()\">";
out += "</td></tr></table>";
return out;
}
this.showRealTimeAnalysisDetails = function () {
var data = this.getRealTimeAnalysisData();
var out = "";
var macIdx = "";
out += "<div id=\"sectioncontent\" class=\"genericcontainer\">";
out += "<table border=\"1\" class=\"datatable\" width=\"100%\"><tr>";
if (this.staMac && (data == null || data.length <= 0)) {
out += "<td>Client with MAC " + this.staMac + " is no longer on active call.</td></tr>";
} else {
for (var i = 0; i < data[0][1].length; i++) {
if (data[0][2][i] > 0) {
out += "<th>" + data[0][1][i] + "</th>";
}
}
out += "</tr>";
for (var i = 1; i < data.length; i++) {
out += "<tr>";
for (var j = 0; j < data[0][1].length; j++) {
if (data[0][2][j] > 0)
out += "<td>" + data[i][j] + "</td>";
}
out += "</tr>";
}
}
out += "</table></div>";
return out;
}
this.displayClientStats = function (data, essid) {
var headers = new Array();
var colorcol = -1;
var out = "";
out += "<div id='sectioncontent' class='genericcontainer'>";
out += "<table border=1 class=datatable width=100% >";
out += "<tr>";
for (var i=0; i<data[0][1].length; i++) {
if (data[0][2][i]>0) {
headers[data[0][2][i]-1]=data[0][1][i];
if (data[0][3][i]>0) {
headers[data[0][2][i]-1]+="<input type=radio name=dataselect onclick='VMH.onSelectClientStats(this,"+i+","+i+",\""+essid+"\")' ";
if (this.selectedStatus==i)
headers[data[0][2][i]-1]+=" CHECKED ";
headers[data[0][2][i]-1]+=">";
}
}
}
for (var i=0; i<headers.length; i++) {
if (headers[i].match("Band")) {
colorcol = i;
}
out += "<th>"+headers[i]+"</th>";
}
out += "</tr>";
for (var i=1; i<data.length; i++) {
out += "<tr>";
for (var j=0; j<data[0][1].length; j++) {
if (data[0][2][j]<0) {
continue;
}
if (j == colorcol) {
out += "<td style='background-color:"+data[i][j]+"'>";
} else {
if (data[0][3][i]>0) {
out += "<td align=right>";
} else {
out += "<td>";
}
}
out += data[i][j]+"</td>";
}
out += "</tr>";
}
out += "</table>";
out += "</div>";
return out;
}
this.showCallStatus = function(clientip, proto) {
var out = "";
var cIndex = -1;
var index = -1;
data = this.getClientStatus(proto);
for (var i=0; i<data[0][1].length; i++) {
if (data[0][1][i]=="Client(IP)") {
index = i;
break;
}
}
if (index < 0) {
alert("Error retrieving Client Status Information: Client(IP) column not found");
return out;
}
for (var i=1; i<data.length; i++) {
if (data[i][index] == clientip) {
cIndex = i;
break;
}
}
if (cIndex < 0) {
alert("Client Status Information not found");
return out;
}
out += "<div id='sectioncontent' class='genericcontainer'>";
out += "<table border=1 class=datatable width=100% ><tbody><tr><td align=center colspan=2><h3>"+data[0][0]+"</h3></td></tr>";
var mac = "", cip = "", cstatus = "", sip = "", cname = "", alg = "", flags = "";
for (var i=0; i<data[0][1].length; i++) {
switch (data[0][1][i]) {
case "Client\(MAC\)":
mac = data[cIndex][i];
break;
case "Client\(IP\)":
cip = data[cIndex][i];
break;
case "Server\(IP\)":
sip = data[cIndex][i];
break;
case "Client Name":
cname = data[cIndex][i];
break;
case "Call Status":
cstatus = data[cIndex][i];
break;
case "ALG":
alg = data[cIndex][i];
break;
case "Flags":
flags = data[cIndex][i];
break;
}
}
var clientinfo = this.getClientInfo(clientip);
if (clientinfo == null) {
clientinfo=new Object();
clientinfo.role="";
clientinfo.age="";
}
var apassoc = this.getAPAssociation(mac, flags);
if (apassoc == null) {
apassoc = new Object();
apassoc.assoctime = "N/A";
apassoc.numassoc = "N/A";
}
out += "<tr><td class=labelcell>MAC</td><td>"+mac+"</td></tr>";
out += "<tr><td class=labelcell>Client Name</td><td>"+cname+"</td></tr>";
out += "<tr><td class=labelcell>IP Address</td><td>"+cip+"</td></tr>";
out += "<tr><td class=labelcell>Call Status</td><td>"+cstatus+"</td></tr>";
out += "<tr><td class=labelcell>Role</td><td>"+clientinfo.role+"</td></tr>";
out += "<tr><td class=labelcell>Protocol</td><td>"+alg+"</td></tr>";
out += "<tr><td class=labelcell>Server IP Address</td><td>"+sip+"</td></tr>";
out += "<tr><td class=labelcell>Number of Handovers</td><td>"+apassoc.numassoc+"</td></tr>";
out += "<tr><td class=labelcell>Time Since Last Association(day:hour:min)</td><td>"+apassoc.assoctime+"</td></tr>";
out += "</tbody></table>";
out += "</div>";
return out;
}
this.showWirelessStatus = function() {
var out = "";
data=this.getWirelessStatus();
out += "<div id='sectioncontent' class='genericcontainer'>";
out += "<table border=1 class=datatable width=100% ><tr><td align=center colspan="+data[0][1].length+"><h3>"+data[0][0]+"</h3></td></tr>";
for (var i=0; i<data[0][1].length; i++) {
if (data[0][1][i]=="Client IP")
continue;
out += "<tr><td class=labelcell>"+data[0][1][i]+"</td>";
out += "<td>"+data[1][i]+"</td></tr>";
}
out += "</table>";
out += "</div>";
return out;
}
this.showCallDetailList = function(clientip, proto) {
this.subtype=2;
var data=this.getVoiceReport(clientip, proto);
var out = this.displayVoiceReport(data);
return out;
}
this.showCallLadder = function(clientip, proto) {
var clientshow= false;
var serverip = "";
var data = this.getClientStatus(proto);
var colIndex= new Array();
for (var i=0; i<data[0][1].length; i++) {
colIndex[data[0][1][i]]=i;
}
for (var i=0; i<data.length; i++) {
if (data[i][colIndex["Client(IP)"]]==clientip) {
serverip = data[i][colIndex["Server(IP)"]];
if (serverip == null) {
serverip = "N/A";
}
break;
}
}
if (data[i][colIndex["ALG"]].toLowerCase()!=proto)
return "";
var data = this.getVoiceTrace(proto,clientip);
if (data == false)
return ;
var colIndex= new Array();
var clientinfo = data[1][6];
clientinfo += "<br>"+data[1][1];
clientinfo += "<br>"+data[1][2];
var out = "<div id='sectioncontent' class='genericcontainer'>";
out += "<table cellspacing=0 cellpadding=0 border=0>";
var heading  = proto.toUpperCase()+" Ladder Diagram";
var tdAlign  = "center";
if (proto == "skype4b" && data.length>1) {
heading = proto.toUpperCase()+ " Ladder Diagram between client <span title='Clent Name, Mac address and Ip address' >"+data[1][1]+","+data[1][2]+","+data[1][3]+"</span> & server."
tdAlign = "";
}
out += "<tr><td align='"+tdAlign+"' colspan=4><h3 id='ladderDiagHeading'>"+heading+"</h3></td></tr>";
out += "<tr><td><div id=ladderscoll style='height:180px;width:400px;overflow:auto'><table class=datatable cellspacing=0 cellpadding=0 border=1>";
if (data.length>1) {
var flag = false;
for (var i=data.length-1; i>0 ; i--) {
if (proto == "skype4b") {
if (flag == false) {
out += "<tr><th>Msg</th><th>Direction</th><th>Timestamp</th></tr>";
flag = true;
heading = proto.toUpperCase()+ " Ladder Diagram between client <span title='Clent Name, Mac address and Ip address' >("+data[1][1]+","+data[1][2]+","+data[1][3]+")</span> & server."
}
out += "<tr><td>"+data[i][6]+"</td>";
var direction = data[i][5];
var imagePath = "";
if (direction == "Client-To-Server") {
imagePath = "/images/clientToServer.gif";
} else {
imagePath = "/images/serverToClient.gif";
}
out += "<td align='center' ><img title='"+direction+"' src='"+imagePath+"' alt='"+direction+"'  height='16' width='16' ></td>";
out += "<td>"+data[i][4]+"</td>";
out += "</tr>";
} else {
if(i == 1)
out += "<tr><td>"+data[1][3]+"</td>";
else
out += "<tr><td>"+data[i][0]+"</td>";
if (!clientshow) {
out += "<td class='labelcell' valign=top rowspan="+(data.length-1)+"><b>Client</b><br>"+clientinfo+"</td>";
}
out += "<td><table cellspacing=0 cellpadding=0 border=0>";
if(i == 1)
out += "<tr><td valign=bottom style='font-size:8pt;' align=center>"+data[1][7]+"</td>";
else
out += "<tr><td valign=bottom style='font-size:8pt;' align=center>"+data[i][3]+"</td>";
if(i == 1 )
var direction = data[i][4]
else
var direction = data[i][1]
if (direction =="Client-To-Server") {
out += "<tr><td nowrap valign=top style='color:blue'>----------------------></td></tr>";
} else {
out += "<tr><td nowrap valign=top style='color:green'><----------------------</td></tr>";
}
out += "<tr><td>&nbsp;</td></tr>";
out += "</table></td>";
if (!clientshow) {
out += "<td class='labelcell' valign=top rowspan="+(data.length-1)+"><b>Server</b><br>"+serverip+"</td>";
clientshow = true;
}
out += "</tr>";
}
}
} else {
out += "<tr><td>No Data Available</td></tr>";
}
out += "</table>";
out += "</div></td></tr></table></div>";
return out;
}
this.showRealTimeAnalysis = function(mac) {
var data = this.getClientRealTimeAnalysis(mac);
var out = "";
out += "<div id=\"sectioncontent\" class=\"genericcontainer\">";
out += "<table border=\"1\" class=\"datatable\" width=\"100%\"><tr>";
out += "<td align=center colspan=" + data[0][1].length + "><h3>" + data[0][0] + "</h3></td><tr>";
for (var i = 0; i < data[0][1].length; i++) {
if (data[0][2][i] > 0) {
out += "<th>" + data[0][1][i] + "</th>";
}
}
out += "</tr>";
for (var i = 1; i < data.length; i++) {
out += "<tr>";
for (var j = 0; j < data[0][1].length; j++) {
if (data[0][2][j] > 0)
out += "<td>" + data[i][j] + "</td>";
}
out += "</tr>";
}
out += "</table></div>";
return out;
}
this.showDataPathSession = function(clientip) {
var out = "";
var index1 = -1;
var index2 = -1;
data=this.getDataPathSession(clientip);
out += "<div id='sectioncontent' class='genericcontainer'>";
out += "<table border=1 class=datatable width=100% ><tr><td align=center colspan="+data[0][1].length+"><h3>"+data[0][0]+"</h3></td><tr>";
out += "<tr>";
for (var i=0; i<data[0][1].length; i++) {
out += "<th>"+data[0][1][i]+"</th>";
}
out += "</tr>";
for (var i=1; i<data.length; i++) {
out += "<tr>";
for (var j=0; j<data[0][1].length; j++) {
out += "<td>"+data[i][j]+"</td>";
}
out += "</tr>";
}
out += "</table>";
out += "<table width=100% ><tr><td width=50% rowspan=10 valign=top align=right>Flags:</td>";
out += "<td align=left>F - fast age, S - src NAT, N - dest NAT" + "</td></tr>";
out += "<tr><td align=left>D - deny, R - redirect, Y - no syn" + "</td></tr>";
out += "<tr><td align=left>H - high prio, P - set prio, T - set ToS" + "</td></tr>";
out += "<tr><td align=left>C - client, M - mirror, V - VOIP" + "</td></tr>";
out += "<tr><td align=left>I - Deep inspect, U - Locally destined" + "</td></tr>";
out += "</table>";
out += "</div>";
return out;
}
this.showCallQualityGraph = function() {
var out="";
title = "Call Quality";
out += WlmFCH.genCallQualityStats(title, this.rdqlist.length);
return out;
}
this.showLastHandovers = function(isMobEnable,mac) {
var out="";
data=this.getHandovers(isMobEnable,mac);
out += "<div id='sectioncontent' class='genericcontainer'>";
out += "<table border=1 class=datatable width=100% ><tr><td align=center colspan="+data[0][1].length+"><h3>Roaming Status</h3></td><tr>";
out += "<tr>";
for (var i=0; i<data[0][1].length; i++) {
out += "<th>"+data[0][1][i]+"</th>";
}
out += "</tr>";
for (var i=1; i<data.length; i++) {
out += "<tr>";
for (var j=0; j<data[0][1].length; j++) {
out += "<td>"+data[i][j]+"</td>";
}
out += "</tr>";
}
out += "</table>";
out += "</div>";
return out;
}
this.msgStats = function(clientip,proto){
var cmd = "show voice msg-stats "+ proto +" cip " + clientip;
var out="";
tbl=this.execCommand(cmd);
if(tbl && tbl[0]){
data=new Array(new Array(tbl[0].name), new Array(), new Array());
out += "<div id='sectioncontent' class='genericcontainer'>";
out += "<table border=1 class=datatable width=100% ><tr><td align=center colspan="+data[1].length+"><h3>"+data[0][0]+"</h3></td><tr>";
if(tbl){
out += "<tr>";
var start = (proto == "sip" || "skype4b")?0:11;var n =0;
for (var i=start; i<tbl[0].th.length; i++,n++ ) {
data[1][n] = tbl[0].th[i];
}
var n = 0;
for (var i=0; i<tbl[0].rows.length; i++) {
for (var j=start; j<tbl[0].rows[i].length; j++, n++){
data[2][n]=tbl[0].rows[i][j];
}
}
for (var i=0; i<data[1].length; i++) {
out += "<th>"+data[1][i]+"</th>";
}
out += "</tr>";
for (var i=2; i<data.length; i++) {
out += "<tr>";
for (var j=0; j<data[1].length; j++) {
out += "<td>"+data[i][j]+"</td>";
}
out += "</tr>";
}
}
out += "</table>";
}
return out;
}
this.showClientSummary = function(clientip, proto, mac) {
var out = "";
out += "<table width=100%><tr><td align=center class=containerheader colspan=2><h3>Client Summary</h3></td></tr>";
out += "<tr><td valign=\"top\" width=\"50%\">"+this.showCallStatus(clientip, proto)+"</td>";
var xDoc = WebUtil.execXml(WebUtil.execCommandContextXml + "?show ip mobile host " + mac);
var dataNode = null;
if (xDoc != null) {
dataNode = WebUtil.getResult( xDoc );
} else {
alert( "Error retrieving mobility information." );
return;
}
var isMobEnable = null;
if (dataNode.childNodes[0].childNodes[0].nodeValue.match(" WARNING ") != null) {
isMobEnable = false;
} else {
isMobEnable = true;
}
out += "<td valign=\"top\" width=\"50%\">" + this.showLastHandovers(isMobEnable, mac) + "</td></tr>";
out += "<tr><td colspan=2>" + this.showCallDetailList(clientip, proto) + "</td></tr>";
out += "<tr><td colspan=2>" + this.msgStats(clientip,proto) + "</td></tr>";
out += "</table>";
return out;
}
this.showSignalling = function(clientip, proto) {
var out = "";
out += "<table border=0 width=100%><tr><td align=center class=containerheader colspan=2><h3>Signaling</h3></td></tr>";
if(proto == 'sip')
var buf = this.showCallLadder(clientip, proto);
else if (proto == 'skype4b')
var buf = this.showCallLadder(clientip, proto);
out += "<tr>";
if (buf && buf.length>0)
out += "<td valign=top>"+buf+"</td>";
out += "<td valign=top>"+this.showDataPathSession(clientip)+"</td></tr>";
out += "</table>";
return out;
}
this.showCallQuality = function(mac) {
var out = "";
var buf = "";
var realTimeAnalysisEnabled = this.realTimeAnalysisEnabled();
if (realTimeAnalysisEnabled === true) {
buf = this.showRealTimeAnalysis(mac);
} else {
buf = realTimeAnalysisEnabled;
}
out += "<table border=0 width=100%><tr><td align=center class=containerheader colspan=2>";
out += "<h3>Call Quality</h3></td></tr><tr>";
if (buf && buf.length > 0) {
out += "<td valign=top>" + buf + "</td>";
}
out += "</table>";
return out;
}
this.showMedia = function(clientip) {
var out = "";
out += "<table border=0 width=100%><tr><td align=center class=containerheader colspan=2><h3>Media</h3></td></tr>";
out += "<tr><td valign=top>"+this.showCallQualityGraph(clientip)+"</td>";
out += "</table>";
return out;
}
this.showClientDiagnostics = function(clientip, proto, mac) {
var out = "";
out += "<table cellspacing=0 cellpadding=0 width=100%>";
out += "<tr><td>";
out += this.showClientSummary(clientip, proto ,mac);
out += "</td></tr>";
out += "<tr><td>";
out += this.showSignalling(clientip, proto);
out += "</td></tr>";
if (true) {
out += "<tr><td>";
out += this.showCallQuality(mac);
out += "</td></tr>";
}
out += "<tr><td>";
out += this.showMedia(clientip);
out += "</td></tr>";
return out;
}
this.initVoiceClientDiagnostic = function(clientip,protoval) {
var out = this.showClientDiagnostics(clientip, protoval,mac);
var x = document.getElementById("display-area");
x.innerHTML = out;
var x = document.getElementById("ladderscoll");
if (x) {
x.style.overflow = 'auto';
x.style.height = "180px";
x.style.width = "400px";
}
}
this.initVoiceClientList = function() {
var out = this.showClientList(this.default_protocol);
var x = document.getElementById("display-area");
x.innerHTML = out;
}
this.initVoiceClientStats = function(sta) {
data = this.getCallStats(sta);
if (this.selectedStatus==0) {
for (var i=0; i<data[0][3].length; i++) {
if (data[0][3][i]>0) {
this.selectedStatus=i;
break;
}
}
}
var title = data[0][1][this.selectedStatus];
var out = WlmFCH.genVoiceReport(title);
var x = document.getElementById("display-area");
x.innerHTML = out;
var out = this.displayClientStats(data);
var x = document.getElementById("data-area");
x.innerHTML = out;
}
this.initVoiceAPList = function() {
var out = this.showAPList();
var x = document.getElementById("display-area");
x.innerHTML = out;
}
this.initVoiceAPStats = function() {
data = this.getAPStats(this.apip);
var title = data[0][1][this.selectedStatus];
var out = WlmFCH.genVoiceReport(title);
var x = document.getElementById("display-area");
x.innerHTML = out;
if (this.selectedStatus==0) {
for (var i=0; i<data[0][3].length; i++) {
if (data[0][3][i]>0) {
this.selectedStatus=i;
break;
}
}
}
var out = this.displayAPStats(data, this.apip);
var x = document.getElementById("data-area");
x.innerHTML = out;
}
this.initRealTimeAnalysisSummary = function() {
this.doRealTimeAnalysisSummary();
}
this.initRealTimeAnalysisDetails = function() {
this.doRealTimeAnalysisDetails();
}
this.onNewGraph = function (selectedIndex) {
window.open("/screens/wmsi/voicegraph.html?mode=voice-status-graph&graph="+selectedIndex, "status", "HEIGHT=400, WIDTH=800, dependent" )
this.refreshStop();
this.selectedStatus = selectedIndex;
}
this.onSelectStats = function (elt, selectedIndex) {
if (elt.checked) {
this.refreshStop();
this.selectedStatus = selectedIndex;
this.initVoiceStats();
this.refreshDo();
}
}
this.onSelectReport = function (elt, type, selectedIndex) {
if (elt.checked) {
this.refreshStop();
this.selectedStatus = selectedIndex;
this.initVoiceReport();
this.refreshDo();
}
}
this.onSelectClientStats = function (elt, type, selectedIndex) {
if (elt.checked) {
this.refreshStop();
this.selectedStatus = selectedIndex;
this.initVoiceClientStats(this.clientip);
this.refreshDo();
}
}
this.onSelectAPStats = function (elt, type, selectedIndex, apip) {
if (elt.checked) {
this.refreshStop();
this.selectedStatus = selectedIndex;
this.initVoiceAPStats(apip);
this.refreshDo();
}
}
this.onChangeProtocol = function () {
var q = new JsxwQuery();
this.init(q);
}
this.onClickViewClientStats = function () {
var vm = document.getElementsByName("entryselected");
if (vm && vm.length>0) {
for (var i=0; i<vm.length; i++) {
if (vm[i].checked) {
var client_mac = vm[i].value.split(" ");
location.replace("/screens/wmsi/monitor.voice.html?mode=client&sta="+client_mac[0]);
return;
}
}
alert("Please select a client");
}
}
this.onClickViewAPStats = function () {
var vm = document.getElementsByName("entryselected");
if (vm && vm.length>0) {
for (var i=0; i<vm.length; i++) {
if (vm[i].checked) {
location.replace("/screens/wmsi/monitor.voice.html?mode=ap&ip="+vm[i].value);
return;
}
}
alert("Please select an AP");
}
}
this.onClickViewRealTimeAnalysisDetails = function () {
var vm = document.getElementsByName("entryselected");
if (vm && vm.length > 0) {
for (var i = 0; i < vm.length; i++) {
if (vm[i].checked) {
location.replace("/screens/wmsi/monitor.voice.html?mode=rtqa-details&sta=" + vm[i].value);
return;
}
}
alert("Please select a client.");
}
}
this.onClickTroubleshoot = function () {
var vm = document.getElementsByName("entryselected");
if (vm && vm.length>0) {
for (var i=0; i<vm.length; i++) {
if (vm[i].checked) {
var client_proto = vm[i].value.split(" ");
location.replace("/screens/wmsi/monitor.voice.html?mode=client-diag&sta="+client_proto[0]+"&macaddr="+client_proto[1]+"&protoval="+client_proto[2]);
return;
}
}
alert("Please select a client");
}
}
this.validateMatchField = function (subtype) {
var macRegExp =  new RegExp("^[0-9A-Fa-f]{1,2}:[0-9A-Fa-f]{1,2}:[0-9A-Fa-f]{1,2}:[0-9A-Fa-f]{1,2}:[0-9A-Fa-f]{1,2}:[0-9A-Fa-f]{1,2}$");
switch (subtype) {
case 6:
case 4:
if (!this.matchstr.match(macRegExp)) {
return false;
}
break;
case 1:
if (this.mode=="call-detail") {
if (WebUtil.validateIP(this.matchstr).length>0) {
return false;
}
}
break;
default:
break;
}
return true;
}
this.onClickReportMatch = function () {
var vm = document.getElementsByName("reportmatchstr")[0];
var vm1 = document.getElementsByName("reporttype")[0];
if (vm) {
this.matchstr = WebUtil.trimString(vm.value);
var selectedIndex = parseInt(vm1.options[vm1.selectedIndex].value);
if (this.matchstr=="" || !this.validateMatchField(selectedIndex)) {
alert("Please enter valid matching value");
vm.select();
return;
}
this.subtype = selectedIndex;
this.selectedStatus = 0;
this.initVoiceReport();
this.refreshDo();
}
}
this.onEnterPressed = function(ev, btnname) {
if (!(keyCode=ev.which)) {
keyCode = ev.keyCode;
}
if (keyCode == 13) {
var vm = document.getElementsByName(btnname)[0];
if (vm) vm.click();
}
}
this.showReportMatch = function () {
var out = "";
if (this.subtype != 3 && this.subtype != 7) {
out += "<input name=reportmatchstr type=text ";
out += "value='"+this.matchstr+"' ";
out += "onkeyPress='VMH.onEnterPressed(event, \"reportmatchbutton\")'>";
out += "&nbsp;&nbsp;";
out += "<input type=button class=button name=reportmatchbutton ";
out += "value='Match' onclick='VMH.onClickReportMatch()'>";
}
return out;
}
this.onChangeReportType = function () {
var vm = document.getElementById("reportmatch");
var vm1 = document.getElementsByName("reporttype")[0];
if (vm1) {
this.refreshStop();
this.matchstr = "";
var selectedIndex = parseInt(vm1.options[vm1.selectedIndex].value);
switch (selectedIndex) {
case 3:
case 7:
var vm = document.getElementById("reportmatch");
this.subtype = selectedIndex;
this.selectedStatus = 0;
this.initVoiceReport();
this.refreshDo();
break;
default:
this.subtype = selectedIndex;
var out = this.showReportMatch();
vm.innerHTML = out;
break;
}
}
}
this.displayVoiceStatus = function (data, index) {
var out = "";
var tablePerRow=2;
out += "<table classs=nsc cellspacing=3 cellpadding=0 width=100% >";
for (var i=0, k=0; i<data.length; i++, k++) {
if ((k%tablePerRow)==0) {
out += "<tr>"
}
if (data[i][0][3]!=null) {
out += "<td valign=top rowspan="+data[i][0][3]+">"
} else {
out += "<td valign=top >";
}
out += "<div id='sectioncontent' class='genericcontainer'>";
out += "<table width=100% cellspacing=0 cellpadding=0 border=1><tr>";
out += "<td colspan=2 class='nsc'><div><table width=100% cellspacing=0 cellpadding=0 border=0><tr><td width=50%><h3>"+data[i][0][0]+"</h3></td><td align=right>Graph<input type=radio ";
if (i == index) {
out += " CHECKED ";
}
out += "name=dataselect onclick='VMH.onSelectStats(this,"+i+")'></td></tr></table></div>";
out += "</td></tr>";
out += "<tr><td><b>"+data[i][0][1]+"</b></td><td width=30% align=center><b>"+data[i][0][2]+"</b></td></tr>";
for (var j=0; j<data[i][1].length; j++) {
if(!data[i][1][j])
continue;
else {
out += "<tr>";
out += "<td class=labelcell>"+data[i][1][j]+"</td>";
if (data[i][1][j].match("Red") || data[i][1][j].match("Yellow") || data[i][1][j].match("Green") || data[i][1][j].match("High Capacity") || data[i][1][j].match("Call Handover") || data[i][1][j].match("OK") ) {
if (data[i][2][j]>0) {
if (data[i][1][j].match("Red") || data[i][1][j].match("High Capacity")) {
out += "<td style='background-color:#FF0000'";
} else if (data[i][1][j].match("Yellow") || data[i][1][j].match("Call Handover")) {
out += "<td style='background-color:#FFFF00'";
} else {
out += "<td style='background-color:#008000'";
}
out += " align=center>"+data[i][2][j]+"</td>";
} else {
out += "<td align=center>"+data[i][2][j]+"</td>";
}
} else {
out += "<td align=center>"+data[i][2][j]+"</td>";
}
out += "</tr>";
}
}
out += "</table></div></td>";
if ((k%tablePerRow)==1) {
out += "</tr>";
}
}
out += "</table>";
return out;
}
this.displayVoiceReport = function (data) {
var protocol = document.getElementsByName("protocol")[0].value;
var out = "";
var colorcol = -1;
var cdrId = -1;
var indexcol = -1;
var index = this.subtype;
out += "<div id='sectioncontent' class='genericcontainer'>";
var zebraClass = "" ;
if ( this.mode && this.mode != "call-detail" ) {
zebraClass = "zebrastrip" ;
}
out += "<table width=100% class='datatable "+zebraClass+"' cellspacing=0 cellpadding=0 border=1>";
var headers=new Array();
if (data[0]!=null) {
for (var i=0; i<data[0][1].length; i++) {
if (data[0][2][index][i]>0) {
headers[data[0][2][index][i]-1]=data[0][1][i];
if (data[0][3][i]>0 && this.mode != "client-diag") {
headers[data[0][2][index][i]-1]+="<input type=radio class=radio name=dataselect onclick='VMH.onSelectReport(this,"+index+","+i+")' ";
if (this.selectedStatus==i) {
headers[data[0][2][index][i]-1]+=" CHECKED ";
indexcol = data[0][2][index][i]-1;
}
headers[data[0][2][index][i]-1]+=">";
}
}
}
if (this.mode == "client-diag") {
out += "<tr class='datatableplaintr' ><td colspan="+headers.length+" align=center><h3>Client Call Detailed Records</h3></td></tr>";
}
out += "<tr>";
if(this.mode == "call-detail"){
out += "<tr><td colspan="+headers.length+"> *Click on CDR Id to view handoff information</td></tr>";
}
for (var i=0; i<headers.length; i++) {
if (headers[i].match("Band")) {
colorcol = i;
}else if(headers[i].match(/CDR Id/)){
cdrId = i;
}
if (this.mode == "perf-report" || this.mode == "call-detail" ){
if((protocol == "h323" || protocol == "svp") && ( headers[i] == "Dir" || headers[i] == "Number")) {
indexcol = 6;
continue;
} else if((protocol == "svp") && ( headers[i] == "Band" ||headers[i] == "R-value"))
continue;
else
out += "<th>"+headers[i]+"</th>";
}
else
out += "<th>"+headers[i]+"</th>";
}
out += "</tr>";
var color = ChannelColors.getColorInHex(1).substring(1);
var total = 0;
var count=0;
for (var j=1; j<data.length; j++) {
var row = new Array();
var mflag=true;
for (var i=0; i<data[j].length; i++) {
if(data[0][1][i] == "Initial-ESSID") {
data[j][i] = WebUtil.parseESSIDwithSpaces(data[j][i]);
}
if (data[0][2][index][i]>0) {
if (this.mode == "perf-report" || this.mode == "call-detail"  ){
if((protocol == "h323" || protocol == "svp") && ( headers[i] == "Dir" ||headers[i] == "Number"))
continue;
else if((protocol == "svp") && ( headers[i] == "Band" ||headers[i] == "R-value"))
continue;
else
row[row.length]=data[j][i];
}else
row[row.length]=data[j][i];
}
}
if (mflag) {
out += "<tr>";
for (var i=0; i<row.length; i++) {
if (i == colorcol) {
out += "<td align=right style='background-color:"+row[i]+"'>";
} else {
if (i==indexcol && j<=this.history ) {
if (this.averageflag) {
out += "<td align=right>";
var num = parseInt(JsspCore.trim(row[i]));
if (!isNaN(num)) {
total += parseInt(JsspCore.trim(row[i]));
count++;
}
} else {
out += "<td align=right style='background-color: #"+color+"!important;'>";
}
} else {
out += "<td align=right>";
}
}
if(cdrId == i){
out += "<input name= 'chk_cdrid' type='radio' class='radiocheckbox' value ='"+row[i]+"' onclick='VMH.ClientHandOff("+row[i]+")'"
out +=	((row[i] == 'NA')?'disabled':'') + "/> "+row[i]+"</td>";
}else
out += row[i]+"</td>";
}
out += "</tr>";
}
}
if (this.averageflag) {
out += "<tr><th align=right colspan='"+(indexcol)+"'>Average Value</th>";
out += "<td align=right style='background-color: #"+color+";'>";
if (isNaN(total/count)) {
out += "0</td>";
} else {
out += this.rnd(total/count)+"</td>";
}
out += "<td align=right colspan='"+(headers.length-(indexcol+1)) +"'>&nbsp;</td></tr>";
}
}
out += "</table>";
out += "</div>";
return out;
}
this.ClientSelected = function(elt){
this.SelClientsDetail = elt.value.split(" ");
}
this.displayTable = function(reftbl){
var width = Math.round(100/reftbl.th.length)+"\%";
var out = "<table class='datatable' cellspacing=0 cellpadding=10  width = '100%'>";
out += "<tr>";
for(var i= 0 ; i < reftbl.th.length ; i++ ){
out += "<th width='"+width+"'>"+reftbl.th[i]+"</th>";
}
out += "</tr>";
for (var i = 0 ; i < reftbl.rows.length; i ++){
out +="<tr valign='top'>";
for(var j =0 ; j <reftbl.rows[i].length; j++){
out +="<td width='"+width+"'>"+reftbl.rows[i][j]+"</td>"
}
out +="</tr>";
}
out += "</table><br/>";
return out;
}
this.ClientHandOff = function(cdrid){
this.refreshStop();
var ctrlarea = document.getElementById('control-area');
var dataarea;
dataarea = document.getElementById('display-area');
if(this.SelClientsDetail == null){
dataarea	= document.getElementById('data-area');
this.subtype = 3;
this.ctrl_prev_html = this.getReportControl();
ctrlarea.innerHTML = "<input type ='button' value ='Back' class='button' onclick='VMH.doVoiceReport("+proto+")'/>";
}
var proto =this.default_protocol;var reftable=null;
var AP_Voice_detail_index = AP_Voice_sta_index = AP_event_index = AP_Sta_index = AP_Cur_index  = AP_Handoff_Notification_index = -1; var handoff = false;
var cmd ="";
if(cdrid != undefined){
cmd ="show voice call-cdrs cid "+ cdrid;
}else{
cmd = "show voice client-status ip "+this.SelClientsDetail[0];
document.getElementById('title-name').innerHTML = "<em>Voice  &gt; </em>Client HandOff Information";
}
dataarea.innerHTML= "";
tbl=this.execCommand(cmd);
for(var i=0; i < tbl.length; i++){
if(tbl[i].name == "AP Events")
AP_event_index = i;
else if (tbl[i].name == "AP Station Reports")
AP_Sta_index = i;
else if (tbl[i].name == "Current Active Calls")
AP_Cur_index  = i;
else if (tbl[i].name =="Voice Client(s) Status")
AP_Voice_sta_index = i;
else if (tbl[i].name =="Voice Client(s) CDRs (Detail)")
AP_Voice_detail_index = i;
else if(tbl[i].name =="Handoff Notifications")
AP_Handoff_Notification_index = i;
}
if(AP_Voice_detail_index != -1){
dataarea.innerHTML += "<div class='containerheader'><h3>"+tbl[AP_Voice_detail_index].name+"</h3></div>";
reftable = tbl[AP_Voice_detail_index];
dataarea.innerHTML += this.displayTable(reftable);
}
if(AP_Voice_sta_index != -1){
dataarea.innerHTML += "<div class='containerheader'><h3>"+tbl[AP_Voice_sta_index].name+"</h3></div>";
reftable = tbl[AP_Voice_sta_index];
dataarea.innerHTML += this.displayTable(reftable);
}
if(AP_event_index != -1){
handoff = true;
dataarea.innerHTML += "<div class='containerheader'><h3>"+tbl[AP_event_index].name+"</h3></div>";
reftable = tbl[AP_event_index];
dataarea.innerHTML += this.displayTable(reftable);
}
if(AP_Sta_index != -1){
handoff = true;
dataarea.innerHTML += "<div class='containerheader'><h3>"+tbl[AP_Sta_index].name+"</h3></div>";
reftable = tbl[AP_Sta_index];
dataarea.innerHTML += this.displayTable(reftable);
}
if(AP_Cur_index != -1){
handoff = true;
dataarea.innerHTML += "<div class='containerheader'><h3>"+tbl[AP_Cur_index].name+"</h3></div>";
reftable = tbl[AP_Cur_index];
dataarea.innerHTML += this.displayTable(reftable);
}
if(AP_Handoff_Notification_index != -1){
handoff = true;
dataarea.innerHTML += "<div class='containerheader'><h3>"+tbl[AP_Handoff_Notification_index].name+"</h3></div>";
reftable = tbl[AP_Handoff_Notification_index];
dataarea.innerHTML += this.displayTable(reftable);
}
if(!handoff) dataarea.innerHTML="<div class='containerheader'><h3 style='color:red'>Handoff Information not available for selected client</h3></div>";
}
this.doVoiceStatus = function(proto) {
data=this.getVoiceStatus(proto);
var out = this.displayVoiceStatus(data, this.selectedStatus);
var x = document.getElementById("data-area");
x.innerHTML = out;
var cts, cds, rd = new WlmRealtimeData();
WlmHelper.rdParse(rd, data);
this.rdq.add(rd);
var bRate = this.refreshIsRate();
rd = this.rdq.top(bRate);
var histXml = this.rdq.getHistGraphData(this.selectedStatus,
false, bRate);
var pieXml = this.rdq.getPieChartData(
this.selectedStatus, false, false, bRate);
{
var lo, lx;
lo = this.rdq.getHistGraphLegend(
this.selectedStatus, false);
lx = document.getElementById("line-graph-legend");
lx.innerHTML =lo;
lo = this.rdq.getPieChartData(this.selectedStatus, true,
false, bRate);
lx = document.getElementById("pie-chart-legend");
lx.innerHTML =lo;
}
var lid = "line-graph";
var pid = "pie-chart";
var x = document.getElementById(pid + "-container");
x.innerHTML = WlmFCH.igenApStaStatsPie(pid, pieXml);
x = document.getElementById(lid + "-container");
var w = 400, l = 297;
x.innerHTML = WlmFCH.igenHistogram(lid, histXml, w, l);
}
this.doVoiceReport = function(proto) {
proto = (proto)?proto:"";
if(this.ctrl_prev_html.length > 0){
var ctrlarea = document.getElementById('control-area');
ctrlarea.innerHTML = this.ctrl_prev_html;
this.ctrl_prev_html = "";
this.refreshStart();
}
data=this.getVoiceReport(null,proto);
var cts, cds;
switch (this.mode) {
case "call-density":
case "perf-report":
this.rdq.clear();
if (this.history > data.length)
this.history = data.length-1;
for (var i=this.history; i>0; i--) {
var rd = new WlmRealtimeData();
var ndata = new Array(data[0], data[0][1], data[i]);
var ts = new Array();
ts[data[0][1][0]]=data[i][0];
WlmHelper.rdParse(rd, ndata, ts);
this.rdq.add(rd);
}
break;
case "call-detail":
this.history = data.length-1;
var rd = new WlmRealtimeData();
var adata = new Array();
var plotIndexList = new Array();
if (data.length>0 && data[0]!=null) {
for (var i=0; i<data[0][3].length; i++) {
if (data[0][3][i]>0) {
plotIndexList.push(i);
}
}
for (var j=0; j<plotIndexList.length; j++) {
sum = 0;
total = 0;
for (var i=1; i<data.length; i++) {
if (!isNaN(data[i][plotIndexList[j]])) {
sum+=parseInt(data[i][plotIndexList[j]]);
total ++;
}
}
adata[plotIndexList[j]] = sum/total;
}
var ndata = new Array(data[0], data[0][1], adata);
WlmHelper.rdParse(rd, ndata);
this.rdq.add(rd);
}
break;
}
var out = this.displayVoiceReport(data);
var x = document.getElementById("data-area");
x.innerHTML = out;
var bRate = this.refreshIsRate();
rd = this.rdq.top(bRate);
var lineXml = this.rdq.getLineGraphData(this.mode,
this.selectedStatus, false, bRate);
var lid = "line-graph";
x = document.getElementById(lid + "-container");
x.innerHTML = WlmFCH.igenApStaStatsLine(lid, lineXml);
}
this.doVoiceClientList = function(proto) {
var out = this.showClientList(proto);
var x = document.getElementById("display-area");
x.innerHTML = out;
}
this.doVoiceClientStats = function() {
data=this.getCallStats(this.clientip);
var out = this.displayClientStats(data);
var x = document.getElementById("data-area");
x.innerHTML = out;
if (this.selectedStatus==0) {
for (var i=0; i<data[0][3].length; i++) {
if (data[0][3][i]>0) {
this.selectedStatus=i;
break;
}
}
}
var title = data[0][1][this.selectedStatus];
var out = WlmFCH.genVoiceReport(title);
var x = document.getElementById("display-area");
x.innerHTML = out;
var rd = new WlmRealtimeData();
var adata = new Array();
var plotIndexList = new Array();
for (var i=0; i<data[0][3].length; i++) {
if (data[0][3][i]>0) {
plotIndexList.push(i);
}
}
for (var j=0; j<plotIndexList.length; j++) {
if(data[1]){
if (tmp=data[1][plotIndexList[j]].match("(.*)/(.*)/(.*)")) {
adata[plotIndexList[j]] = tmp[3];
} else {
adata[plotIndexList[j]] = data[1][plotIndexList[j]];
}
}
}
var ndata = new Array(data[0], data[0][1], adata);
WlmHelper.rdParse(rd, ndata);
this.rdq.add(rd);
var bRate = this.refreshIsRate();
rd = this.rdq.top(bRate);
var lineXml = this.rdq.getLineGraphData(this.mode,
this.selectedStatus, false, bRate);
var lid = "line-graph";
x = document.getElementById(lid + "-container");
x.innerHTML = WlmFCH.igenApStaStatsLine(lid, lineXml);
}
this.doVoiceAPList = function(){
var out = this.showAPList();
var x = document.getElementById("display-area");
x.innerHTML = out;
}
this.doVoiceAPStats = function() {
data=this.getAPStats(this.apip);
var out = this.displayAPStats(data, this.apip);
var x = document.getElementById("data-area");
x.innerHTML = out;
var rd = new WlmRealtimeData();
var adata = new Array();
var plotIndexList = new Array();
for (var i=0; i<data[0][3].length; i++) {
if (data[0][3][i]>0) {
plotIndexList.push(i);
}
}
for (var j=0; j<plotIndexList.length; j++) {
adata[plotIndexList[j]] = data[1][plotIndexList[j]];
}
var ndata = new Array(data[0], data[0][1], adata);
WlmHelper.rdParse(rd, ndata);
this.rdq.add(rd);
var bRate = this.refreshIsRate();
rd = this.rdq.top(bRate);
var lineXml = this.rdq.getLineGraphData(this.mode,
this.selectedStatus, false, bRate);
{
var lo, lx;
lo = this.rdq.getLineGraphLegend(this.mode,
this.selectedStatus, false);
lx = document.getElementById("line-graph-legend");
lx.innerHTML =lo;
}
var lid = "line-graph";
x = document.getElementById(lid + "-container");
x.innerHTML = WlmFCH.igenApStaStatsLine(lid, lineXml);
}
this.doVoiceMediaStats = function(proto) {
data=this.getCallQuality(proto);
var plotIndexList = new Array();
for (var i=0; i<data[0][3].length; i++) {
if (data[0][3][i]>0) {
plotIndexList.push(i);
}
}
for (var i=1; i<data.length; i++) {
for (var j=0; j<plotIndexList.length; j++) {
var rd = new WlmRealtimeData();
adata=data[i][plotIndexList[j]];
adstr = adata.split("/");
if (adstr!=null && adstr.length>0) {
if (adstr.length==1) {
adata=null;
} else {
adata=adstr[0];
if (adata=="NA") {
adata=null;
} else {
adata=parseFloat(adata);
}
}
}
var ndata = new Array(data[0][0], data[0][1][plotIndexList[j]], adata);
WlmHelper.rdParse(rd, ndata);
this.rdqlist[j].add(rd);
}
break;
}
this.initVoiceClientDiagnostic(this.clientip,protoval);
var bRate = this.refreshIsRate();
for (var i=0; i<this.rdqlist.length; i++) {
rd = this.rdqlist[i].top(bRate);
if (rd==null)
continue;
var bRate = this.refreshIsRate();
rd = this.rdq.top(bRate);
var lineXml = this.rdqlist[i].getLineGraphData(this.mode,
this.selectedStatus, false, bRate);
var lid = "line-graph-"+i;
x = document.getElementById(lid + "-container");
var w = 300, l = 225;
x.innerHTML = WlmFCH.igenApStaStatsLine(lid, lineXml, w, l);
}
}
this.doRealTimeAnalysisSummary = function() {
var out = this.showRealTimeAnalysisSummary();
var vm = document.getElementById("display-area");
vm.innerHTML = out;
}
this.doRealTimeAnalysisDetails = function() {
var out = this.showRealTimeAnalysisDetails();
var vm = document.getElementById("display-area");
vm.innerHTML = out;
}
this.refreshShow = function(bShow) {
var x = document.getElementById("am-refresh-control");
if (!x) return;
x.style.display = bShow ? "" : "none";
}
this.refreshGetInterval = function() {
var x = document.getElementById("am-refresh-interval");
var v = parseInt(x.options[x.selectedIndex].value);
return isFinite(v) ? v * 1000: -1;
}
this.refreshIsRate = function() {
return false;
}
this.refreshIntervalChange = function(x) {
var v = this.refreshGetInterval();
if (v <= 0) this.refreshStop();
else this.refreshStart();
}
this.refreshStart = function() {
if (this.timerId != -1)
window.clearTimeout(this.timerId);
var v = this.refreshGetInterval();
if (v <= 0) this.timerId = -1;
else this.timerId = window.setTimeout("VMH.refreshDo()", v);
}
this.refreshStop = function() {
if (this.timerId != -1)
window.clearTimeout(this.timerId);
this.timerId = -1;
return;
}
this.refreshSetTime = function() {
var x = document.getElementById("am-refresh-last-updated-time");
if (!x) return;
x.innerHTML = WmsHelper.formatTime(
Math.floor((new Date()).getTime() / 1000));
}
this.refreshDo = function() {
if (this.timerId != -1)
window.clearTimeout(this.timerId);
this.timerId = -1;
vm = document.getElementsByName("protocol")[0];
var proto = this.default_protocol;
if (vm!=null) {
proto = vm.value;
}
switch (this.mode) {
case "voice-status":
this.doVoiceStatus(proto); break;
case "call-detail":
case "call-density":
case "perf-report":
this.doVoiceReport(proto); break;
case "client-diag":
this.doVoiceMediaStats(proto); break;
case "client":
this.doVoiceClientStats(); break;
case "ap-list":
this.doVoiceAPList(); break;
case "ap":
this.doVoiceAPStats(); break;
case "client-list":
this.doVoiceClientList(proto); break;
case "rtqa-summary":
this.doRealTimeAnalysisSummary();
break;
case "rtqa-details":
this.doRealTimeAnalysisDetails();
break;
}
this.refreshSetTime();
this.refreshStart();
this.checkFlash();
}
this.checkFlash = function() {
var xs = document.getElementsByName("flash_warning");
if (!xs) return;
var ids = new Array(
"line-graph", "pie-chart", "line-graph-0",
"line-graph-1", "line-graph-2", "line-graph-3");
for (var i = 0; i < ids.length; i++) {
var x = document.getElementById(ids[i]);
if (!x) continue;
var t = typeof(x.PercentLoaded);
if ((JsxwUserAgent.isIE() && t != "undefined") ||
t == "function")
break;
}
if (i >= ids.length) return;
for (var i = 0; i < xs.length; i++) {
xs[i].style.display = "none";
xs[i].innerHTML = "";
}
}
this.init = function(q) {
var x = null;
this.mode = q.getValue("mode");
this.refreshShow(true);
this.refreshSetTime();
this.checkFlash();
if (this.mode != "voice-status-graph") {
ArciHelper.setGlobalNavListII("Monitoring");
}
switch (this.mode) {
case "voice-status-graph":
this.selectedStatus = q.getValue("graph");
this.initVoiceStats(true);
break;
case "voice-status":
ArciHelper.setTitleII("Voice ", "Status ");
MonitorCommon.setNavTree("Status", "", true);
this.initVoiceStats();
break;
case "perf-report":
ArciHelper.setTitleII("Voice ", "Call Performance Report");
MonitorCommon.setNavTree("Call Performance Report", "", true);
this.initVoiceReport();
break;
case "call-density":
ArciHelper.setTitleII("Voice ", "Call Density Report");
MonitorCommon.setNavTree("Call Density Report", "", true);
this.initVoiceReport();
break;
case "call-detail":
ArciHelper.setTitleII("Voice ", "Call Detail Report");
MonitorCommon.setNavTree("Call Detail Report", "", true);
this.averageflag = true;
this.initVoiceReport();
break;
case "client-diag":
ArciHelper.setTitleII("Voice ", "Client Troubleshooting");
MonitorCommon.setNavTree("Voice Clients", "", true);
var vm = document.getElementById("protocol_area");
vm.style.display = "none";
sta = q.getValue("sta");
this.clientip = sta;
protoval = q.getValue("protoval");
mac = q.getValue("macaddr");
this.initVoiceClientDiagnostic(sta,protoval,mac);
break;
case "client-list":
ArciHelper.setTitleII("Voice ", "Clients");
MonitorCommon.setNavTree("Voice Clients", "", true);
this.initVoiceClientList();
break;
case "client":
ArciHelper.setTitleII("Voice ", "Client Statistics");
MonitorCommon.setNavTree("Voice Clients", "", true);
var vm = document.getElementById("protocol_area");
vm.style.display = "none";
sta = q.getValue("sta");
this.clientip = sta;
this.initVoiceClientStats(sta);
break;
case "ap-list":
ArciHelper.setTitleII("Voice ", "Access Points");
MonitorCommon.setNavTree("Voice Access Points", "", true);
var vm = document.getElementById("protocol_area");
vm.style.display = "none";
this.initVoiceAPList();
break;
case "ap":
ArciHelper.setTitleII("Voice ", "AP Statistics");
MonitorCommon.setNavTree("Voice Access Points", "", true);
var vm = document.getElementById("protocol_area");
vm.style.display = "none";
this.apip = q.getValue("ip");
this.initVoiceAPStats();
break;
case "rtqa-summary":
ArciHelper.setTitleII("Voice ", "Real-Time Quality Analysis");
MonitorCommon.setNavTree("Real-Time Quality Analysis", "", true);
var vm = document.getElementById("protocol_area");
vm.style.display = "none";
var realTimeAnalysisEnabled = this.realTimeAnalysisEnabled();
if (realTimeAnalysisEnabled === true) {
this.initRealTimeAnalysisSummary();
} else {
alert(realTimeAnalysisEnabled);
return;
}
break;
case "rtqa-details":
ArciHelper.setTitleII("Voice ", "Real-Time Quality Analysis");
MonitorCommon.setNavTree("Real-Time Quality Analysis", "", true);
var vm = document.getElementById("protocol_area");
vm.style.display = "none";
var realTimeAnalysisEnabled = this.realTimeAnalysisEnabled();
if (realTimeAnalysisEnabled === true) {
this.staMac = q.getValue("sta");
this.initRealTimeAnalysisDetails(this.staMac);
} else {
alert(realTimeAnalysisEnabled);
return;
}
break;
}
this.refreshDo();
return;
}
}
var VMH = new VoiceStatusHelper();
function MonitorVoiceHelper() {
this.mode = null;
this.srt = null;
this.sc = new Array();
this.srtAmAp = new SrchRsltTblI();
this.srtAmSta = new SrchRsltTblI();
this.pageSizes = new Array(5, 10, 25, 50);
this.setNavTree = function(crnt, amip) {
var url = window.location.pathname;
with (ArciNavList) {
C();
N("Air Monitor: " + amip, null, crnt);
L("Overview", url + "?mode=am-overview&am-ip=" + amip, crnt);
L("Channel", url + "?mode=am-channel&am-ip=" + amip, crnt);
L("APs", url + "?mode=am-aps&am-ip=" + amip, crnt);
L("Clients", url + "?mode=am-stas&am-ip=" + amip, crnt);
L("Packet Capture", url + "?mode=am-pcaps&am-ip=" + amip,
crnt);
E();
set();
}
}
this.init = function() {
var q = new JsxwQuery();
this.mode = q.getValue("mode");
if (this.mode == null) this.mode = "ams";
switch (this.mode) {
default:
VMH.init(q);
break;
}
}
}
var MVH = new MonitorVoiceHelper();
