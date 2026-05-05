function RFRegion() {
this.gRates = new Array(1, 2, 5.5, 11, 6, 9, 12, 18, 24, 36, 48, 54);
this.aRates = new Array(6, 9, 12, 18, 24, 36, 48, 54);
this.gAllChannels = new Array(1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11,
12, 13, 14);
this.gAllRealChannels = new Array(1, 6, 11);
this.aAllChannels = new Array(34, 36, 38, 40, 42, 44, 46, 48, 52, 56,60, 64,100, 104, 108, 112, 116, 120, 124, 128, 132, 136, 140, 149, 153, 157, 161, 165);
this.gChannels = this.gAllChannels.slice();
this.gRealChannels = this.gAllRealChannels.slice();
this.aChannels = this.aAllChannels.slice();
this.setRegionCode = function(code) {
switch (code) {
case "us":
case "ko":
this.gChannels = new Array(1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11);
this.gRealChannels = new Array(1, 6, 11);
this.aChannels = new Array(36, 40, 44, 48, 52, 56, 60, 64,
149, 153, 157, 161);
break;
case "jp":
this.gChannels = new Array(1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11,
12, 13, 14);
this.gRealChannels = new Array(1, 6, 11);
this.aChannels = new Array(34, 38, 42, 46);
break;
case "uk":
case "au":
this.gChannels = new Array(1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11,
12, 13);
this.gRealChannels = new Array(1, 6, 11);
this.aChannels = new Array(36, 40, 44, 48, 52, 60, 64);
break;
case "fr":
this.gChannels = new Array(10, 11, 12, 13, 14);
this.gRealChannels = new Array(10, 14);
this.aChannels = new Array(36, 40, 44, 48, 52, 56, 60, 64);
break;
case "sp":
this.gChannels = new Array(10, 11);
this.gRealChannels = new Array(11);
this.aChannels = new Array(36, 40, 44, 48, 52, 56, 60, 64,
149, 153, 157, 161);
break;
}
}
this.isValidChannel = function(ch, phy) {
var a = false, b = false, j = false, i;
for (i = 1; i <= 14; i++) {
if (ch == i)
break;
}
if (i <= 14) b = true;
for (i = 32; i <= 46; i += 4) {
if (ch == i)
break;
}
if (i <= 46) j = true;
for (i = 36; i <= 64; i += 4) {
if (ch == i)
break;
}
if (i <= 64) a = true;
else {
for (i = 149; i <= 161; i += 4) {
if (ch == i)
break;
}
if (i <= 161) a = true;
}
if (j) a = true;
switch (phy) {
case "80211b": case "802.11b":
case "80211g": case "802.11g":
default:
return b;
case "80211a": case "802.11a":
return a;
case "80211ab": case "802.11ab":
case "80211ag": case "802.11ag":
case "80211abg": case "802.11abg":
return a || b;
}
}
}
var RFRegion = new RFRegion();
function ChannelColors() {
this.channelColors = new Array();
this.AM_COLOR = 0xEB7C00;
this.getAmColor = function() {
return this.AM_COLOR;
}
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
var ll = RFRegion.gAllChannels.length;
if (ll < RFRegion.aAllChannels.length) {
ll = RFRegion.aAllChannels.length;
}
for (var i = 0; i < ll; i++) {
if (i < RFRegion.gAllChannels.length) {
this.channelColors["." + RFRegion.gAllChannels[i]] = 0;
}
if (i < RFRegion.aAllChannels.length) {
this.channelColors["." + RFRegion.aAllChannels[i]] = 0;
}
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
if (i < RFRegion.gAllChannels.length) {
this.channelColors["." + RFRegion.gAllChannels[i]] =
cs[j++];
}
if (i < RFRegion.aAllChannels.length) {
this.channelColors["." + RFRegion.aAllChannels[i]] =
cs[j++];
}
}
}
this.determineChannelColors();
}
var ChannelColors = new ChannelColors();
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
this.location = 0;
this.apgroup = null;
this.name = null;
this.mac = null;
this.wired_mac = null;
this.amac = null;
this.bgmac = null;
this.ip = null;
this.phyType = null;
this.type = null;
this.ap_type = null;
this.lmsip = null;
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
this.ifs_data = WebUtil.getIfsIpaddr();
var ids = new Array();
ids[ids.length] = "apgroup";
ids[ids.length] = o.apgroup;
ids[ids.length] = "ip";
ids[ids.length] = o.ip;
return ids;
}
this.get = function(o, name) {
switch (name) {
case "apgroup": return o.apgroup;
case "oui": return o.mac;
case "mac": return o.mac;
case "wired-mac": return o.wired_mac;
case "ip": return o.ip;
case "phy-type": return o.phyType;
case "name": return o.name;
case "ap_type": return o.ap_type;
case "lmsip": return o.lmsip;
case "status": return o.status;
case "strap": return o.strap;
case "modified-time": return o.modifiedTime;
default: return null;
}
}
this.fmt = function(o, name) {
var out, url;
var ipaddr = WebUtil.getRoutableIpaddr(window.location.hostname, o.lmsip, this.ifs_data);
if(ipaddr == null) {
ipaddr = window.location.hostname;
}
switch (name) {
case "apgroup":
url = ArciHelper.buildFullUrl(
ipaddr,
"/screens/switch/switch_mon.html?mode=lams&group=" +
o.apgroup);
var gr_out = "<a href='" + url + "'>" +
o.apgroup + "</a>";
return gr_out
case "oui": return o.mac;
case "mac": return o.mac;
case "wired-mac": return o.wired_mac;
case "ip": return o.ip;
case "phy-type": return o.phyType;
case "name":
url = ArciHelper.buildFullUrl(
ipaddr,
"/screens/switch/switch_mon.html?mode=lams&name=" +
o.name + "&ip=" + o.ip);
var na_out = "<a href='" + url + "'>" +
o.name + "</a>";
return na_out
case "ap_type": return o.ap_type;
case "lmsip":
return "<a href='" + ArciHelper.buildFullUrl(
ipaddr,
"/screens/wmsi/monitor.summary.html?mode=summary") +
"'>" + o.lmsip + "</a>";
case "status": return o.status;
case "strap": return o.strap;
case "modified-time":
return WmsHelper.formatTime(o.modifiedTime);
case "probe-whack":  return "<input type=\"button\" class=\"button\" onClick='MAH.clearAm(\""+o.amac+"\",\""+o.bgmac+"\",\""+o.wired_mac+"\")' name=\"clear-probe\" value=\"Clear\">";
default: return "&nbsp;";
}
}
this.details = function(o) {
return "&nbsp;";
}
}
function WlmAmAm() {
this.gPhyType = "802.11b/g";
this.gBssid = null;
this.gScan = false;
this.gMonitor = false;
this.gType = null;
this.gTask = null;
this.gChannel = 0;
this.gPkts = 0;
this.aPhyType = "802.11a";
this.aBssid = null;
this.aScan = false;
this.aMonitor = false;
this.aType = null;
this.aTask = null;
this.aChannel = 0;
this.aPkts = 0;
this.wiredMac = null;
this.wiredIp = null;
this.wiredStatus = false;
this.strap = "Disabled";
this.wiredPkts = 0;
this.nPktsRead = 0;
this.nBytesRead = 0;
this.nNumInterrupts = 0;
this.nMaxPPS = 0;
this.nCurPPS = 0;
this.uptime = 0;
}
function WlmAmAp() {
this.bPotential = false;
this.bssid = null;
this.essid = null;
this.channel = 0;
this.rapType = null;
this.phyType = null;
this.bDos = false;
this.mt = 0;
this.it = 0;
this.blb = false;
this.nBeacons = 0;
this.totalBeacons = 0;
this.at = 0;
this.nstas = 0;
this.tFirstSeen = 0;
this.tLastSeen = 0;
}
function WlmAmApFormatter() {
this.fmtId = function(o) {
var ids = new Array();
ids[ids.length] = "bssid";
ids[ids.length] = o.bssid;
return ids;
}
this.get = function(o, name) {
switch (name) {
case "blb": return o.blb;
case "bssid": return o.bssid;
case "channel": return o.channel;
case "dos": return o.bDos;
case "essid": return o.essid;
case "first-seen": return o.tFirstSeen;
case "it": return o.it;
case "last-seen": return o.tLastSeen;
case "mt": return o.mt;
case "nstas": return o.nstas;
case "phy-type": return o.phyType;
case "potential": return o.bPotential;
case "rap-type": return o.rapType;
}
}
this.fmt = function(o, name) {
var out, url;
var strHTMLEssid = WebUtil.parseESSIDwithSpaces(o.essid);
switch (name) {
case "blb": return o.blb ? "Y": "N";
case "bssid":
url = window.location.pathname + "?mode=am-ap&am-ip=" +
AASSH.amip + "&bssid=" + o.bssid;
out = "<a href='" + url + "'>" + o.bssid + "</a>";
return out;
case "channel":
if (o.bPotential) out = "&nbsp;";
else out = o.channel > 0 ? o.channel : "&nbsp;";
return out;
case "dos": return o.bDos ? "Y": "N";
case "essid": return o.essid ? strHTMLEssid : "&nbsp;";
case "first-seen":
return WmsHelper.formatTime(o.tFirstSeen);
case "it": return o.it;
case "last-seen": return WmsHelper.formatTime(o.tLastSeen);
case "mt": return o.mt;
case "nstas": return o.nstas;
case "phy-type": return o.phyType;
case "potential": return o.bPotential ? "Y" : "N";
case "rap-type":
if (o.bPotential) out=ArciHelper.genApTypeIcon("interfering");
else out = ArciHelper.genApTypeIcon(o.rapType);
return out;
}
}
this.detailsObsolete = function(o) {
with (HtmlHS) {
var oui = o.bssid;
var attrs = new Array(
"nowrap", null, "style", "border-width: 0");
C();
TABLE("cellspacing", "0");
B("COLGROUP");
B("COL", "width", "25%"); E();
B("COL", "width", "25%"); E();
B("COL", "width", "25%"); E();
B("COL", "width", "25%"); E();
E();
TR();
TD(attrs); T("<B>Manufacturer</B>"); E();
TD(attrs); TII(oui); E();
TD(attrs); T("<B>MAC</B>"); E();
TD(attrs); TII(o.bssid); E();
E();
TR();
TD(attrs); T("<B>MT</B>"); E();
TD(attrs); TII(o.mt); E();
TD(attrs); T("<B>IT</B>"); E();
TD(attrs); TII(o.it); E();
E();
E();
return toString();
}
}
this.details = function(o) {
return "&nbsp;"
}
}
function WlmHtData(rates, pkts, bytes) {
this.rates = parseInt(rates);
this.pkts  = parseInt(pkts);
this.bytes = parseInt(bytes);
}
function WlmAmSta() {
this.bPotential = false;
this.mac = null;
this.bssid = null;
this.essid = null;
this.channel = 0;
this.rstaType = null;
this.wep = false;
this.phyType = null;
this.mt = 0;
this.it = 0;
this.lastBssid = null;
this.fromBssid = null;
this.toBssid = null;
this.tFirstSeen = 0;
this.tLastSeen = 0;
}
function WlmAmStaFormatter() {
this.fmtId = function(o) {
var ids = new Array();
ids[ids.length] = "mac";
ids[ids.length] = o.mac;
return ids;
}
this.get = function(o, name) {
switch (name) {
case "bssid": return o.bssid;
case "channel": return o.channel;
case "essid": return o.essid;
case "first-seen": return o.tFirstSeen;
case "it": return o.it;
case "last-seen": return o.tLastSeen;
case "mac": return o.mac;
case "mt": return o.mt;
case "phy-type": return o.phyType;
case "rsta-type": return o.rstaType;
case "wep": return o.wep;
}
}
this.fmt = function(o, name) {
var out;
var strHTMLEssid = WebUtil.parseESSIDwithSpaces(o.essid);
switch (name) {
case "bssid":
return o.bssid;
case "channel": return o.channel > 0 ? o.channel : "&nbsp;";
case "essid": return strHTMLEssid;
case "first-seen": return WmsHelper.formatTime(o.tFirstSeen);
case "it": return o.it;
case "last-seen": return WmsHelper.formatTime(o.tLastSeen);
case "mac":
out = "<a href='" + window.location.pathname + "?mode=am-sta" +
"&am-ip=" + AASSH.amip + "&mac=" + o.mac + "'>" +
o.mac + "</a> ";
return out;
case "mt": return o.mt;
case "phy-type": return o.phyType;
case "rsta-type": return ArciHelper.genApTypeIcon(o.rstaType);
case "wep": return o.wep ? "Y": "N";
}
}
this.detailsObsolete = function(o) {
with (HtmlHS) {
var oui = o.mac;
var oui2 = o.bssid;
var attrs = new Array(
"nowrap", null, "style", "border-width: 0");
C();
TABLE("cellspacing", "0");
B("COLGROUP");
B("COL", "width", "25%"); E();
B("COL", "width", "25%"); E();
B("COL", "width", "25%"); E();
B("COL", "width", "25%"); E();
E();
TR();
TD(attrs); T("<B>STA Manufacturer</B>"); E();
TD(attrs); TII(oui); E();
TD(attrs); T("<B>STA MAC</B>"); E();
TD(attrs); TII(o.mac); E();
E();
TR();
TD(attrs); T("<B>AP Manufacturer</B>"); E();
TD(attrs); TII(oui2); E();
TD(attrs); T("<B>BSSID</B>"); E();
TD(attrs); TII(o.bssid); E();
E();
TR();
TD(attrs); T("<B>MT</B>"); E();
TD(attrs); TII(o.mt); E();
TD(attrs); T("<B>IT</B>"); E();
TD(attrs); TII(o.it); E();
E();
E();
return toString();
}
}
this.details = function(o) {
return "&nbsp;"
}
}
function WlmRapWC() {
this.mac = null;
this.slot = null;
this.port = null;
this.vlan = null;
this.txPkts = null;
this.txBytes = null;
this.rxPkts = null;
this.rxBytes = null;
this.txBcastPkts = null;
this.txBcastBytes = null;
this.txMcastPkts = null;
this.txMcastBytes = null;
}
function WlmRealtimeData() {
this.t = 0;
this.frRetry = 0;
this.frLowSpeed = 0;
this.frNonUnicast = 0;
this.frFrag = 0;
this.frBwidth = 0;
this.frPhyErr= 0;
this.frMacErr = 0;
this.frRecvError = 0;
this.rssiCurSignal = 0;
this.rssiLowSignal = 0;
this.rssiHighSignal = 0;
this.rssiCurNoise = 0;
this.rssiLowNoise = 0;
this.rssiHighNoise = 0;
this.rsPkt = 0;
this.rsByte = 0;
this.rsRetryPkt = 0;
this.rsFragPkt = 0;
this.rsPhyErrPkt = 0;
this.rsMacErrPkt = 0;
this.rsTxPkt = 0;
this.rsTxByte = 0;
this.rsRxPkt = 0;
this.rsRxByte = 0;
this.rsTxRetryPkt = 0;
this.rsRxRetryPkt = 0;
this.rsTxFragPkt = 0;
this.rsRxFragPkt = 0;
this.rsShortHdrPkt = 0;
this.rsLongHdrPkt = 0;
this.ftsMgmtPkt = 0;
this.ftsMgmtByte = 0;
this.ftsCtrlPkt = 0;
this.ftsCtrlByte = 0;
this.ftsDataPkt = 0;
this.ftsDataByte = 0;
this.ftsTxMgmtPkt = 0;
this.ftsTxMgmtByte = 0;
this.ftsTxCtrlPkt = 0;
this.ftsTxCtrlByte = 0;
this.ftsTxDataPkt = 0;
this.ftsTxDataByte = 0;
this.ftsRxMgmtPkt = 0;
this.ftsRxMgmtByte = 0;
this.ftsRxCtrlPkt = 0;
this.ftsRxCtrlByte = 0;
this.ftsRxDataPkt = 0;
this.ftsRxDataByte = 0;
this.datsBcastPkt = 0;
this.datsBcastByte = 0;
this.datsMcastPkt = 0;
this.datsMcastByte = 0;
this.datsUcastPkt = 0;
this.datsUcastByte = 0;
this.fsps_0_63 = 0;
this.fsps_64_127 = 0;
this.fsps_128_255 = 0;
this.fsps_256_511 = 0;
this.fsps_512_1023 = 0;
this.fsps_1024_ = 0;
this.fspsRx_0_63 = 0;
this.fspsRx_64_127 = 0;
this.fspsRx_128_255 = 0;
this.fspsRx_256_511 = 0;
this.fspsRx_512_1023 = 0;
this.fspsRx_1024_ = 0;
this.fspsTx_0_63 = 0;
this.fspsTx_64_127 = 0;
this.fspsTx_128_255 = 0;
this.fspsTx_256_511 = 0;
this.fspsTx_512_1023 = 0;
this.fspsTx_1024_ = 0;
this.frsPkt1m = 0;
this.frsByte1m = 0;
this.frsPkt2m = 0;
this.frsByte2m = 0;
this.frsPkt5m = 0;
this.frsByte5m = 0;
this.frsPkt11m = 0;
this.frsByte11m = 0;
this.frsPkt6m = 0;
this.frsByte6m = 0;
this.frsPkt9m = 0;
this.frsByte9m = 0;
this.frsPkt12m = 0;
this.frsByte12m = 0;
this.frsPkt18m = 0;
this.frsByte18m = 0;
this.frsPkt24m = 0;
this.frsByte24m = 0;
this.frsPkt36m = 0;
this.frsByte36m = 0;
this.frsPkt48m = 0;
this.frsByte48m = 0;
this.frsPkt54m = 0;
this.frsByte54m = 0;
this.frsTxPkt1m = 0;
this.frsTxByte1m = 0;
this.frsTxPkt2m = 0;
this.frsTxByte2m = 0;
this.frsTxPkt5m = 0;
this.frsTxByte5m = 0;
this.frsTxPkt11m = 0;
this.frsTxByte11m = 0;
this.frsTxPkt6m = 0;
this.frsTxByte6m = 0;
this.frsTxPkt9m = 0;
this.frsTxByte9m = 0;
this.frsTxPkt12m = 0;
this.frsTxByte12m = 0;
this.frsTxPkt18m = 0;
this.frsTxByte18m = 0;
this.frsTxPkt24m = 0;
this.frsTxByte24m = 0;
this.frsTxPkt36m = 0;
this.frsTxByte36m = 0;
this.frsTxPkt48m = 0;
this.frsTxByte48m = 0;
this.frsTxPkt54m = 0;
this.frsTxByte54m = 0;
this.frsRxPkt1m = 0;
this.frsRxByte1m = 0;
this.frsRxPkt2m = 0;
this.frsRxByte2m = 0;
this.frsRxPkt5m = 0;
this.frsRxByte5m = 0;
this.frsRxPkt11m = 0;
this.frsRxByte11m = 0;
this.frsRxPkt6m = 0;
this.frsRxByte6m = 0;
this.frsRxPkt9m = 0;
this.frsRxByte9m = 0;
this.frsRxPkt12m = 0;
this.frsRxByte12m = 0;
this.frsRxPkt18m = 0;
this.frsRxByte18m = 0;
this.frsRxPkt24m = 0;
this.frsRxByte24m = 0;
this.frsRxPkt36m = 0;
this.frsRxByte36m = 0;
this.frsRxPkt48m = 0;
this.frsRxByte48m = 0;
this.frsRxPkt54m = 0;
this.frsRxByte54m = 0;
this.ht_rates    = new Array();
this.ht_rx_stats = new Array();
this.ht_tx_stats = new Array();
this.clone = function(x) {
x.t = this.t;
x.frRetry = this.frRetry;
x.frLowSpeed = this.frLowSpeed;
x.frNonUnicast = this.frNonUnicast;
x.frFrag = this.frFrag;
x.frBwidth = this.frBwidth;
x.frPhyErr= this.frPhyErr;
x.frMacErr = this.frMacErr;
x.frRecvError = this.frRecvError;
x.rssiCurSignal = this.rssiCurSignal;
x.rssiLowSignal = this.rssiLowSignal;
x.rssiHighSignal = this.rssiHighSignal;
x.rssiCurNoise = this.rssiCurNoise;
x.rssiLowNoise = this.rssiLowNoise;
x.rssiHighNoise = this.rssiHighNoise;
x.rsPkt = this.rsPkt;
x.rsByte = this.rsByte;
x.rsRetryPkt = this.rsRetryPkt;
x.rsFragPkt = this.rsFragPkt;
x.rsPhyErrPkt = this.rsPhyErrPkt;
x.rsMacErrPkt = this.rsMacErrPkt;
x.rsTxPkt = this.rsTxPkt;
x.rsTxByte = this.rsTxByte;
x.rsRxPkt = this.rsRxPkt;
x.rsRxByte = this.rsRxByte;
x.rsTxRetryPkt = this.rsTxRetryPkt;
x.rsRxRetryPkt = this.rsRxRetryPkt;
x.rsTxFragPkt = this.rsTxFragPkt;
x.rsRxFragPkt = this.rsRxFragPkt;
x.rsShortHdrPkt = this.rsShortHdrPkt;
x.rsLongHdrPkt = this.rsLongHdrPkt;
x.ftsMgmtPkt = this.ftsMgmtPkt;
x.ftsMgmtByte = this.ftsMgmtByte;
x.ftsCtrlPkt = this.ftsCtrlPkt;
x.ftsCtrlByte = this.ftsCtrlByte;
x.ftsDataPkt = this.ftsDataPkt;
x.ftsDataByte = this.ftsDataByte;
x.ftsTxMgmtPkt = this.ftsTxMgmtPkt;
x.ftsTxMgmtByte = this.ftsTxMgmtByte;
x.ftsTxCtrlPkt = this.ftsTxCtrlPkt;
x.ftsTxCtrlByte = this.ftsTxCtrlByte;
x.ftsTxDataPkt = this.ftsTxDataPkt;
x.ftsTxDataByte = this.ftsTxDataByte;
x.ftsRxMgmtPkt = this.ftsRxMgmtPkt;
x.ftsRxMgmtByte = this.ftsRxMgmtByte;
x.ftsRxCtrlPkt = this.ftsRxCtrlPkt;
x.ftsRxCtrlByte = this.ftsRxCtrlByte;
x.ftsRxDataPkt = this.ftsRxDataPkt;
x.ftsRxDataByte = this.ftsRxDataByte;
x.datsBcastPkt = this.datsBcastPkt;
x.datsBcastByte = this.datsBcastByte;
x.datsMcastPkt = this.datsMcastPkt;
x.datsMcastByte = this.datsMcastByte;
x.datsUcastPkt = this.datsUcastPkt;
x.datsUcastByte = this.datsUcastByte;
x.fsps_0_63 = this.fsps_0_63;
x.fsps_64_127 = this.fsps_64_127;
x.fsps_128_255 = this.fsps_128_255;
x.fsps_256_511 = this.fsps_256_511;
x.fsps_512_1023 = this.fsps_512_1023;
x.fsps_1024_ = this.fsps_1024_;
x.fspsRx_0_63 = this.fspsRx_0_63;
x.fspsRx_64_127 = this.fspsRx_64_127;
x.fspsRx_128_255 = this.fspsRx_128_255;
x.fspsRx_256_511 = this.fspsRx_256_511;
x.fspsRx_512_1023 = this.fspsRx_512_1023;
x.fspsRx_1024_ = this.fspsRx_1024_;
x.fspsTx_0_63 = this.fspsTx_0_63;
x.fspsTx_64_127 = this.fspsTx_64_127;
x.fspsTx_128_255 = this.fspsTx_128_255;
x.fspsTx_256_511 = this.fspsTx_256_511;
x.fspsTx_512_1023 = this.fspsTx_512_1023;
x.fspsTx_1024_ = this.fspsTx_1024_;
x.frsPkt1m = this.frsPkt1m;
x.frsByte1m = this.frsByte1m;
x.frsPkt2m = this.frsPkt2m;
x.frsByte2m = this.frsByte2m;
x.frsPkt5m = this.frsPkt5m;
x.frsByte5m = this.frsByte5m;
x.frsPkt11m = this.frsPkt11m;
x.frsByte11m = this.frsByte11m;
x.frsPkt6m = this.frsPkt6m;
x.frsByte6m = this.frsByte6m;
x.frsPkt9m = this.frsPkt9m;
x.frsByte9m = this.frsByte9m;
x.frsPkt12m = this.frsPkt12m;
x.frsByte12m = this.frsByte12m;
x.frsPkt18m = this.frsPkt18m;
x.frsByte18m = this.frsByte18m;
x.frsPkt24m = this.frsPkt24m;
x.frsByte24m = this.frsByte24m;
x.frsPkt36m = this.frsPkt36m;
x.frsByte36m = this.frsByte36m;
x.frsPkt48m = this.frsPkt48m;
x.frsByte48m = this.frsByte48m;
x.frsPkt54m = this.frsPkt54m;
x.frsByte54m = this.frsByte54m;
x.frsTxPkt1m = this.frsTxPkt1m;
x.frsTxByte1m = this.frsTxByte1m;
x.frsTxPkt2m = this.frsTxPkt2m;
x.frsTxByte2m = this.frsTxByte2m;
x.frsTxPkt5m = this.frsTxPkt5m;
x.frsTxByte5m = this.frsTxByte5m;
x.frsTxPkt11m = this.frsTxPkt11m;
x.frsTxByte11m = this.frsTxByte11m;
x.frsTxPkt6m = this.frsTxPkt6m;
x.frsTxByte6m = this.frsTxByte6m;
x.frsTxPkt9m = this.frsTxPkt9m;
x.frsTxByte9m = this.frsTxByte9m;
x.frsTxPkt12m = this.frsTxPkt12m;
x.frsTxByte12m = this.frsTxByte12m;
x.frsTxPkt18m = this.frsTxPkt18m;
x.frsTxByte18m = this.frsTxByte18m;
x.frsTxPkt24m = this.frsTxPkt24m;
x.frsTxByte24m = this.frsTxByte24m;
x.frsTxPkt36m = this.frsTxPkt36m;
x.frsTxByte36m = this.frsTxByte36m;
x.frsTxPkt48m = this.frsTxPkt48m;
x.frsTxByte48m = this.frsTxByte48m;
x.frsTxPkt54m = this.frsTxPkt54m;
x.frsTxByte54m = this.frsTxByte54m;
x.frsRxPkt1m = this.frsRxPkt1m;
x.frsRxByte1m = this.frsRxByte1m;
x.frsRxPkt2m = this.frsRxPkt2m;
x.frsRxByte2m = this.frsRxByte2m;
x.frsRxPkt5m = this.frsRxPkt5m;
x.frsRxByte5m = this.frsRxByte5m;
x.frsRxPkt11m = this.frsRxPkt11m;
x.frsRxByte11m = this.frsRxByte11m;
x.frsRxPkt6m = this.frsRxPkt6m;
x.frsRxByte6m = this.frsRxByte6m;
x.frsRxPkt9m = this.frsRxPkt9m;
x.frsRxByte9m = this.frsRxByte9m;
x.frsRxPkt12m = this.frsRxPkt12m;
x.frsRxByte12m = this.frsRxByte12m;
x.frsRxPkt18m = this.frsRxPkt18m;
x.frsRxByte18m = this.frsRxByte18m;
x.frsRxPkt24m = this.frsRxPkt24m;
x.frsRxByte24m = this.frsRxByte24m;
x.frsRxPkt36m = this.frsRxPkt36m;
x.frsRxByte36m = this.frsRxByte36m;
x.frsRxPkt48m = this.frsRxPkt48m;
x.frsRxByte48m = this.frsRxByte48m;
x.frsRxPkt54m = this.frsRxPkt54m;
x.frsRxByte54m = this.frsRxByte54m;
}
this.diff = function(t, a, b) {
var td = a.t - b.t;
if (td <= 0) td = 1;
t.t = a.t;
t.frRetry = a.frRetry;
t.frLowSpeed = a.frLowSpeed;
t.frNonUnicast = a.frNonUnicast;
t.frFrag = a.frFrag;
t.frBwidth = a.frBwidth;
t.frPhyErr= a.frPhyErr;
t.frMacErr = a.frMacErr;
t.frRecvError = a.frRecvError;
t.rssiCurSignal = a.rssiCurSignal;
t.rssiLowSignal = a.rssiLowSignal;
t.rssiHighSignal = a.rssiHighSignal;
t.rssiCurNoise = a.rssiCurNoise;
t.rssiLowNoise = a.rssiLowNoise;
t.rssiHighNoise = a.rssiHighNoise;
t.rsPkt = Math.round((a.rsPkt - b.rsPkt) / td);
t.rsByte = Math.round((a.rsByte - b.rsByte) / td);
t.rsRetryPkt = Math.round((a.rsRetryPkt - b.rsRetryPkt) / td);
t.rsFragPkt = Math.round((a.rsFragPkt - b.rsFragPkt) / td);
t.rsPhyErrPkt = Math.round((a.rsPhyErrPkt - b.rsPhyErrPkt) / td);
t.rsMacErrPkt = Math.round((a.rsMacErrPkt - b.rsMacErrPkt) / td);
t.rsTxPkt = Math.round((a.rsTxPkt - b.rsTxPkt) / td);
t.rsTxByte = Math.round((a.rsTxByte - b.rsTxByte) / td);
t.rsRxPkt = Math.round((a.rsRxPkt - b.rsRxPkt) / td);
t.rsRxByte = Math.round((a.rsRxByte - b.rsRxByte) / td);
t.rsTxRetryPkt = Math.round((a.rsTxRetryPkt - b.rsTxRetryPkt) / td);
t.rsRxRetryPkt = Math.round((a.rsRxRetryPkt - b.rsRxRetryPkt) / td);
t.rsTxFragPkt = Math.round((a.rsTxFragPkt - b.rsTxFragPkt) / td);
t.rsRxFragPkt = Math.round((a.rsRxFragPkt - b.rsRxFragPkt) / td);
t.rsShortHdrPkt = Math.round((a.rsShortHdrPkt - b.rsShortHdrPkt) / td);
t.rsLongHdrPkt = Math.round((a.rsLongHdrPkt - b.rsLongHdrPkt) / td);
t.ftsMgmtPkt = Math.round((a.ftsMgmtPkt - b.ftsMgmtPkt) / td);
t.ftsMgmtByte = Math.round((a.ftsMgmtByte - b.ftsMgmtByte) / td);
t.ftsCtrlPkt = Math.round((a.ftsCtrlPkt - b.ftsCtrlPkt) / td);
t.ftsCtrlByte = Math.round((a.ftsCtrlByte - b.ftsCtrlByte) / td);
t.ftsDataPkt = Math.round((a.ftsDataPkt - b.ftsDataPkt) / td);
t.ftsDataByte = Math.round((a.ftsDataByte - b.ftsDataByte) / td);
t.ftsTxMgmtPkt = Math.round((a.ftsTxMgmtPkt - b.ftsTxMgmtPkt) / td);
t.ftsTxMgmtByte = Math.round((a.ftsTxMgmtByte - b.ftsTxMgmtByte) / td);
t.ftsTxCtrlPkt = Math.round((a.ftsTxCtrlPkt - b.ftsTxCtrlPkt) / td);
t.ftsTxCtrlByte = Math.round((a.ftsTxCtrlByte - b.ftsTxCtrlByte) / td);
t.ftsTxDataPkt = Math.round((a.ftsTxDataPkt - b.ftsTxDataPkt) / td);
t.ftsTxDataByte = Math.round((a.ftsTxDataByte - b.ftsTxDataByte) / td);
t.ftsRxMgmtPkt = Math.round((a.ftsRxMgmtPkt - b.ftsRxMgmtPkt) / td);
t.ftsRxMgmtByte = Math.round((a.ftsRxMgmtByte - b.ftsRxMgmtByte) / td);
t.ftsRxCtrlPkt = Math.round((a.ftsRxCtrlPkt - b.ftsRxCtrlPkt) / td);
t.ftsRxCtrlByte = Math.round((a.ftsRxCtrlByte - b.ftsRxCtrlByte) / td);
t.ftsRxDataPkt = Math.round((a.ftsRxDataPkt - b.ftsRxDataPkt) / td);
t.ftsRxDataByte = Math.round((a.ftsRxDataByte - b.ftsRxDataByte) / td);
t.datsBcastPkt = Math.round((a.datsBcastPkt - b.datsBcastPkt) / td);
t.datsBcastByte = Math.round((a.datsBcastByte - b.datsBcastByte) / td);
t.datsMcastPkt = Math.round((a.datsMcastPkt - b.datsMcastPkt) / td);
t.datsMcastByte = Math.round((a.datsMcastByte - b.datsMcastByte) / td);
t.datsUcastPkt = Math.round((a.datsUcastPkt - b.datsUcastPkt) / td);
t.datsUcastByte = Math.round((a.datsUcastByte - b.datsUcastByte) / td);
t.fsps_0_63 = Math.round((a.fsps_0_63 - b.fsps_0_63) / td);
t.fsps_64_127 = Math.round((a.fsps_64_127 - b.fsps_64_127) / td);
t.fsps_128_255 = Math.round((a.fsps_128_255 - b.fsps_128_255) / td);
t.fsps_256_511 = Math.round((a.fsps_256_511 - b.fsps_256_511) / td);
t.fsps_512_1023 = Math.round((a.fsps_512_1023 - b.fsps_512_1023) / td);
t.fsps_1024_ = Math.round((a.fsps_1024_ - b.fsps_1024_) / td);
t.fspsRx_0_63 = Math.round((a.fspsRx_0_63 - b.fspsRx_0_63) / td);
t.fspsRx_64_127 = Math.round((a.fspsRx_64_127 - b.fspsRx_64_127) / td);
t.fspsRx_128_255 = Math.round((a.fspsRx_128_255 - b.fspsRx_128_255) / td);
t.fspsRx_256_511 = Math.round((a.fspsRx_256_511 - b.fspsRx_256_511) / td);
t.fspsRx_512_1023 = Math.round((a.fspsRx_512_1023 - b.fspsRx_512_1023) / td);
t.fspsRx_1024_ = Math.round((a.fspsRx_1024_ - b.fspsRx_1024_) / td);
t.fspsTx_0_63 = Math.round((a.fspsTx_0_63 - b.fspsTx_0_63) / td);
t.fspsTx_64_127 = Math.round((a.fspsTx_64_127 - b.fspsTx_64_127) / td);
t.fspsTx_128_255 = Math.round((a.fspsTx_128_255 - b.fspsTx_128_255) / td);
t.fspsTx_256_511 = Math.round((a.fspsTx_256_511 - b.fspsTx_256_511) / td);
t.fspsTx_512_1023 = Math.round((a.fspsTx_512_1023 - b.fspsTx_512_1023) / td);
t.fspsTx_1024_ = Math.round((a.fspsTx_1024_ - b.fspsTx_1024_) / td);
t.frsPkt1m = Math.round((a.frsPkt1m - b.frsPkt1m) / td);
t.frsByte1m = Math.round((a.frsByte1m - b.frsByte1m) / td);
t.frsPkt2m = Math.round((a.frsPkt2m - b.frsPkt2m) / td);
t.frsByte2m = Math.round((a.frsByte2m - b.frsByte2m) / td);
t.frsPkt5m = Math.round((a.frsPkt5m - b.frsPkt5m) / td);
t.frsByte5m = Math.round((a.frsByte5m - b.frsByte5m) / td);
t.frsPkt11m = Math.round((a.frsPkt11m - b.frsPkt11m) / td);
t.frsByte11m = Math.round((a.frsByte11m - b.frsByte11m) / td);
t.frsPkt6m = Math.round((a.frsPkt6m - b.frsPkt6m) / td);
t.frsByte6m = Math.round((a.frsByte6m - b.frsByte6m) / td);
t.frsPkt9m = Math.round((a.frsPkt9m - b.frsPkt9m) / td);
t.frsByte9m = Math.round((a.frsByte9m - b.frsByte9m) / td);
t.frsPkt12m = Math.round((a.frsPkt12m - b.frsPkt12m) / td);
t.frsByte12m = Math.round((a.frsByte12m - b.frsByte12m) / td);
t.frsPkt18m = Math.round((a.frsPkt18m - b.frsPkt18m) / td);
t.frsByte18m = Math.round((a.frsByte18m - b.frsByte18m) / td);
t.frsPkt24m = Math.round((a.frsPkt24m - b.frsPkt24m) / td);
t.frsByte24m = Math.round((a.frsByte24m - b.frsByte24m) / td);
t.frsPkt36m = Math.round((a.frsPkt36m - b.frsPkt36m) / td);
t.frsByte36m = Math.round((a.frsByte36m - b.frsByte36m) / td);
t.frsPkt48m = Math.round((a.frsPkt48m - b.frsPkt48m) / td);
t.frsByte48m = Math.round((a.frsByte48m - b.frsByte48m) / td);
t.frsPkt54m = Math.round((a.frsPkt54m - b.frsPkt54m) / td);
t.frsByte54m = Math.round((a.frsByte54m - b.frsByte54m) / td);
t.frsTxPkt1m = Math.round((a.frsTxPkt1m - b.frsTxPkt1m) / td);
t.frsTxByte1m = Math.round((a.frsTxByte1m - b.frsTxByte1m) / td);
t.frsTxPkt2m = Math.round((a.frsTxPkt2m - b.frsTxPkt2m) / td);
t.frsTxByte2m = Math.round((a.frsTxByte2m - b.frsTxByte2m) / td);
t.frsTxPkt5m = Math.round((a.frsTxPkt5m - b.frsTxPkt5m) / td);
t.frsTxByte5m = Math.round((a.frsTxByte5m - b.frsTxByte5m) / td);
t.frsTxPkt11m = Math.round((a.frsTxPkt11m - b.frsTxPkt11m) / td);
t.frsTxByte11m = Math.round((a.frsTxByte11m - b.frsTxByte11m) / td);
t.frsTxPkt6m = Math.round((a.frsTxPkt6m - b.frsTxPkt6m) / td);
t.frsTxByte6m = Math.round((a.frsTxByte6m - b.frsTxByte6m) / td);
t.frsTxPkt9m = Math.round((a.frsTxPkt9m - b.frsTxPkt9m) / td);
t.frsTxByte9m = Math.round((a.frsTxByte9m - b.frsTxByte9m) / td);
t.frsTxPkt12m = Math.round((a.frsTxPkt12m - b.frsTxPkt12m) / td);
t.frsTxByte12m = Math.round((a.frsTxByte12m - b.frsTxByte12m) / td);
t.frsTxPkt18m = Math.round((a.frsTxPkt18m - b.frsTxPkt18m) / td);
t.frsTxByte18m = Math.round((a.frsTxByte18m - b.frsTxByte18m) / td);
t.frsTxPkt24m = Math.round((a.frsTxPkt24m - b.frsTxPkt24m) / td);
t.frsTxByte24m = Math.round((a.frsTxByte24m - b.frsTxByte24m) / td);
t.frsTxPkt36m = Math.round((a.frsTxPkt36m - b.frsTxPkt36m) / td);
t.frsTxByte36m = Math.round((a.frsTxByte36m - b.frsTxByte36m) / td);
t.frsTxPkt48m = Math.round((a.frsTxPkt48m - b.frsTxPkt48m) / td);
t.frsTxByte48m = Math.round((a.frsTxByte48m - b.frsTxByte48m) / td);
t.frsTxPkt54m = Math.round((a.frsTxPkt54m - b.frsTxPkt54m) / td);
t.frsTxByte54m = Math.round((a.frsTxByte54m - b.frsTxByte54m) / td);
t.frsRxPkt1m = Math.round((a.frsRxPkt1m - b.frsRxPkt1m) / td);
t.frsRxByte1m = Math.round((a.frsRxByte1m - b.frsRxByte1m) / td);
t.frsRxPkt2m = Math.round((a.frsRxPkt2m - b.frsRxPkt2m) / td);
t.frsRxByte2m = Math.round((a.frsRxByte2m - b.frsRxByte2m) / td);
t.frsRxPkt5m = Math.round((a.frsRxPkt5m - b.frsRxPkt5m) / td);
t.frsRxByte5m = Math.round((a.frsRxByte5m - b.frsRxByte5m) / td);
t.frsRxPkt11m = Math.round((a.frsRxPkt11m - b.frsRxPkt11m) / td);
t.frsRxByte11m = Math.round((a.frsRxByte11m - b.frsRxByte11m) / td);
t.frsRxPkt6m = Math.round((a.frsRxPkt6m - b.frsRxPkt6m) / td);
t.frsRxByte6m = Math.round((a.frsRxByte6m - b.frsRxByte6m) / td);
t.frsRxPkt9m = Math.round((a.frsRxPkt9m - b.frsRxPkt9m) / td);
t.frsRxByte9m = Math.round((a.frsRxByte9m - b.frsRxByte9m) / td);
t.frsRxPkt12m = Math.round((a.frsRxPkt12m - b.frsRxPkt12m) / td);
t.frsRxByte12m = Math.round((a.frsRxByte12m - b.frsRxByte12m) / td);
t.frsRxPkt18m = Math.round((a.frsRxPkt18m - b.frsRxPkt18m) / td);
t.frsRxByte18m = Math.round((a.frsRxByte18m - b.frsRxByte18m) / td);
t.frsRxPkt24m = Math.round((a.frsRxPkt24m - b.frsRxPkt24m) / td);
t.frsRxByte24m = Math.round((a.frsRxByte24m - b.frsRxByte24m) / td);
t.frsRxPkt36m = Math.round((a.frsRxPkt36m - b.frsRxPkt36m) / td);
t.frsRxByte36m = Math.round((a.frsRxByte36m - b.frsRxByte36m) / td);
t.frsRxPkt48m = Math.round((a.frsRxPkt48m - b.frsRxPkt48m) / td);
t.frsRxByte48m = Math.round((a.frsRxByte48m - b.frsRxByte48m) / td);
t.frsRxPkt54m = Math.round((a.frsRxPkt54m - b.frsRxPkt54m) / td);
t.frsRxByte54m = Math.round((a.frsRxByte54m - b.frsRxByte54m) / td);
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
var out = "<dataset seriesname='" + title + "'" +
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
var v = eval("rd." + fn);
out += "<set value='" + v + "'/>";
this.vsum += v;
}
for ( ; n > 0; n--) {
var ix = (this.ix + this.m - n) % this.m;
var rd = rds[ix];
var v = eval("rd." + fn);
out += "<set value='" + v + "'/>";
this.vsum += v;
}
out += "</dataset>";
return out;
}
this.ilgdii = function(title, color, bRate, fn1) {
var out = "<dataset seriesname='" + title + "'" +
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
out += "<set value='" + v + "'/>";
this.vsum += v;
}
out += "</dataset>";
return out;
}
this.icolor = function(ix) {
return ChannelColors.getColorInHex((ix % 14) + 1).substring(1);
}
this.getLineGraphData = function(type, bChannel, bRate) {
var ymin = null, ymax = null;
this.vsum = 0;
var xml = "";
var cix = 0;
switch (type) {
case "fr":
ymax = 100;
if (bChannel) {
xml += this.icat(false) +
this.ilgd("Retry Packets", this.icolor(cix++),
"frRetry", false) +
this.ilgd("Low Speed Packets", this.icolor(cix++),
"frLowSpeed", false) +
this.ilgd("Multicast/Broadcast Packets", this.icolor(cix++),
"frNonUnicast", false) +
this.ilgd("Fragmented Packets", this.icolor(cix++),
"frFrag", false) +
this.ilgd("PHY Errors", this.icolor(cix++),
"frPhyErr", false) +
this.ilgd("MAC Errors", this.icolor(cix++),
"frMacErr", false);
}
else {
xml += this.icat(false) +
this.ilgd("Retry Packets", this.icolor(cix++),
"frRetry", false) +
this.ilgd("Low Speed Packets", this.icolor(cix++),
"frLowSpeed", false) +
this.ilgd("Multicast/Broadcast Packets", this.icolor(cix++),
"frNonUnicast", false) +
this.ilgd("Receive Errors", this.icolor(cix++),
"frRecvError", false) +
this.ilgd("Fragmented Packets", this.icolor(cix++),
"frFrag", false);
}
break;
case "frs-pkt":
if (bChannel) {
xml += this.icat(bRate);
switch (this.phy) {
case "a":
xml += this.ilgdii("6-9M", this.icolor(cix++), bRate,
"frsPkt6m", "frsPkt9m") +
this.ilgdii("12-18M", this.icolor(cix++), bRate,
"frsPkt12m", "frsPkt18m") +
this.ilgdii("24-36M", this.icolor(cix++), bRate,
"frsPkt24m", "frsPkt36m") +
this.ilgdii("48-54M", this.icolor(cix++), bRate,
"frsPkt48m", "frsPkt54m");
break;
case "b":
xml += this.ilgd("1M", this.icolor(cix++),
"frsPkt1m", bRate) +
this.ilgd("2M", this.icolor(cix++),
"frsPkt2m", bRate) +
this.ilgd("5M", this.icolor(cix++),
"frsPkt5m", bRate) +
this.ilgd("11M", this.icolor(cix++),
"frsPkt11m", bRate);
break;
case "g":
xml += this.ilgdii("1-2M", this.icolor(cix++), bRate,
"frsPkt1m", "frsPkt2m") +
this.ilgdii("5-11M", this.icolor(cix++), bRate,
"frsPkt5m", "frsPkt6m", "frsPkt9m",
"frsPkt11m") +
this.ilgdii("12-24", this.icolor(cix++), bRate,
"frsPkt12m", "frsPkt18m", "frsPkt24m") +
this.ilgdii("36-54M", this.icolor(cix++), bRate,
"frsPkt36m", "frsPkt48m", "frsPkt54m");
break;
}
}
else {
xml += this.icat(bRate);
switch (this.phy) {
case "a":
xml += this.ilgdii("Transmit 6-9M", this.icolor(cix++), bRate,
"frsTxPkt6m", "frsTxPkt9m") +
this.ilgdii("Transmit 12-18M", this.icolor(cix++), bRate,
"frsTxPkt12m", "frsTxPkt18m") +
this.ilgdii("Transmit 24-36M", this.icolor(cix++), bRate,
"frsTxPkt24m", "frsTxPkt36m") +
this.ilgdii("Transmit 48-54M", this.icolor(cix++), bRate,
"frsTxPkt48m", "frsTxPkt54m") +
this.ilgdii("Receive 6-9M", this.icolor(cix++), bRate,
"frsRxPkt6m", "frsRxPkt9m") +
this.ilgdii("Receive 12-18M", this.icolor(cix++), bRate,
"frsRxPkt12m", "frsRxPkt18m") +
this.ilgdii("Receive 24-36M", this.icolor(cix++), bRate,
"frsRxPkt24m", "frsRxPkt36m") +
this.ilgdii("Receive 48-54M", this.icolor(cix++), bRate,
"frsRxPkt48m", "frsRxPkt54m");
break;
case "b":
xml += this.ilgd("Transmit 1M", this.icolor(cix++),
"frsTxPkt1m", bRate) +
this.ilgd("Transmit 2M", this.icolor(cix++),
"frsTxPkt2m", bRate) +
this.ilgd("Transmit 5M", this.icolor(cix++),
"frsTxPkt5m", bRate) +
this.ilgd("Transmit 11M", this.icolor(cix++),
"frsTxPkt11m", bRate) +
this.ilgd("Receive 1M", this.icolor(cix++),
"frsRxPkt1m", bRate) +
this.ilgd("Receive 2M", this.icolor(cix++),
"frsRxPkt2m", bRate) +
this.ilgd("Receive 5M", this.icolor(cix++),
"frsRxPkt5m", bRate) +
this.ilgd("Receive 11M", this.icolor(cix++),
"frsRxPkt11m", bRate);
break;
case "g":
xml += this.ilgdii(
"Transmit 1-2M", this.icolor(cix++), bRate,
"frsTxPkt1m", "frsTxPkt2m") +
this.ilgdii("Transmit 5-11M", this.icolor(cix++),
bRate, "frsTxPkt5m", "frsTxPkt6m",
"frsTxPkt9m", "frsTxPkt11m") +
this.ilgdii("Transmit 12-24M", this.icolor(cix++),
bRate, "frsTxPkt12m", "frsTxPkt18m",
"frsTxPkt24m") +
this.ilgdii("Transmit 36-54M", this.icolor(cix++),
bRate, "frsTxPkt36m", "frsTxPkt48m",
"frsTxPkt54m") +
this.ilgdii("Receive 1-2M", this.icolor(cix++),
bRate, "frsRxPkt1m", "frsRxPkt2m") +
this.ilgdii("Receive 5-11M", this.icolor(cix++),
bRate, "frsRxPkt5m", "frsRxPkt6m",
"frsRxPkt9m", "frsRxPkt11m") +
this.ilgdii("Receive 12-24", this.icolor(cix++),
bRate, "frsRxPkt12m", "frsRxPkt18m",
"frsRxPkt24m") +
this.ilgdii("Receive 36-54M", this.icolor(cix++),
bRate, "frsRxPkt36m", "frsRxPkt48m",
"frsRxPkt54m");
break;
}
}
break;
case "bwidth":
xml += this.icat(false) +
this.ilgd("Bandwidth", this.icolor(cix++),
"frBwidth", false);
break;
case "rssi":
ymax = 100;
if (!bChannel) {
xml += this.icat(false) +
this.ilgd("Current Signal", this.icolor(cix++),
"rssiCurSignal", false);
}
break;
case "rs-pkt":
if (bChannel) {
xml += this.icat(bRate) +
this.ilgd("Packets", this.icolor(cix++),
"rsPkt", bRate) +
this.ilgd("Retry Packets", this.icolor(cix++),
"rsRetryPkt", bRate) +
this.ilgd("Fragmented Packets", this.icolor(cix++),
"rsFragPkt", bRate) +
this.ilgd("PHY Error Packets", this.icolor(cix++),
"rsPhyErrPkt", bRate) +
this.ilgd("MAC Error Packets", this.icolor(cix++),
"rsMacErrPkt", bRate);
}
else {
xml += this.icat(bRate) +
this.ilgd("Transmit Packets", this.icolor(cix++),
"rsTxPkt", bRate) +
this.ilgd("Receive Packets", this.icolor(cix++),
"rsRxPkt", bRate) +
this.ilgd("Transmit Retry Packets", this.icolor(cix++),
"rsTxRetryPkt", bRate) +
this.ilgd("Receive Retry Packets", this.icolor(cix++),
"rsRxRetryPkt", bRate) +
this.ilgd("Transmit Fragmented Packets", this.icolor(cix++),
"rsTxFragPkt", bRate) +
this.ilgd("Receive Fragmented Packets", this.icolor(cix++),
"rsRxFragPkt", bRate) +
this.ilgd("Short Header Packets", this.icolor(cix++),
"rsShortHdrPkt", bRate) +
this.ilgd("Long Header Packets", this.icolor(cix++),
"rsLongHdrPkt", bRate);
}
break;
case "fts-pkt":
if (bChannel) {
xml += this.icat(bRate) +
this.ilgd("Management", this.icolor(cix++),
"ftsMgmtPkt", bRate) +
this.ilgd("Control", this.icolor(cix++),
"ftsCtrlPkt", bRate) +
this.ilgd("Data", this.icolor(cix++),
"ftsDataPkt", bRate);
}
else {
xml += this.icat(bRate) +
this.ilgd("Transmit Management", this.icolor(cix++),
"ftsTxMgmtPkt", bRate) +
this.ilgd("Receive Management", this.icolor(cix++),
"ftsRxMgmtPkt", bRate) +
this.ilgd("Transmit Control", this.icolor(cix++),
"ftsTxCtrlPkt", bRate) +
this.ilgd("Receive Control", this.icolor(cix++),
"ftsRxCtrlPkt", bRate) +
this.ilgd("Transmit Data", this.icolor(cix++),
"ftsTxDataPkt", bRate) +
this.ilgd("Receive Data", this.icolor(cix++),
"ftsRxDataPkt", bRate);
}
break;
case "dats-pkt":
xml += this.icat(bRate) +
this.ilgd("Broadcast Packets", this.icolor(cix++),
"datsBcastPkt", bRate) +
this.ilgd("Multicast Packets", this.icolor(cix++),
"datsMcastPkt", bRate) +
this.ilgd("Unicast Packets", this.icolor(cix++),
"datsUcastPkt", bRate);
break;
case "dats-byte":
xml += this.icat(bRate) +
this.ilgd("Broadcast Bytes", this.icolor(cix++),
"datsBcastByte", bRate) +
this.ilgd("Multicast Bytes", this.icolor(cix++),
"datsMcastByte", bRate) +
this.ilgd("Unicast Bytes", this.icolor(cix++),
"datsUcastByte", bRate);
break;
case "fsps":
if (bChannel) {
xml += this.icat(bRate) +
this.ilgd("0-63", this.icolor(cix++),
"fsps_0_63", bRate) +
this.ilgd("64-127", this.icolor(cix++),
"fsps_64_127", bRate) +
this.ilgd("128-255", this.icolor(cix++),
"fsps_128_255", bRate) +
this.ilgd("256-511", this.icolor(cix++),
"fsps_256_511", bRate) +
this.ilgd("512-1023", this.icolor(cix++),
"fsps_512_1023", bRate) +
this.ilgd("1024+", this.icolor(cix++),
"fsps_1024_", bRate);
}
else {
xml += this.icat(bRate) +
this.ilgd("Transmit: 0-63", this.icolor(cix++),
"fspsTx_0_63", bRate) +
this.ilgd("Transmit: 64-127", this.icolor(cix++),
"fspsTx_64_127", bRate) +
this.ilgd("Transmit: 128-255", this.icolor(cix++),
"fspsTx_128_255", bRate) +
this.ilgd("Transmit: 256-511", this.icolor(cix++),
"fspsTx_256_511", bRate) +
this.ilgd("Transmit: 512-1023", this.icolor(cix++),
"fspsTx_512_1023", bRate) +
this.ilgd("Transmit: 1024+", this.icolor(cix++),
"fspsTx_1024_", bRate);
this.ilgd("Receive: 0-63", this.icolor(cix++),
"fspsRx_0_63", bRate) +
this.ilgd("Receive: 64-127", this.icolor(cix++),
"fspsRx_64_127", bRate) +
this.ilgd("Receive: 128-255", this.icolor(cix++),
"fspsRx_128_255", bRate) +
this.ilgd("Receive: 256-511", this.icolor(cix++),
"fspsRx_256_511", bRate) +
this.ilgd("Receive: 512-1023", this.icolor(cix++),
"fspsRx_512_1023", bRate) +
this.ilgd("Receive: 1024+", this.icolor(cix++),
"fspsRx_1024_", bRate);
}
break;
case "wc-rs-pkt":
xml += this.icat(bRate) + this.ilgd("Transmit Packets", this.icolor(cix++), "rsTxPkt", bRate)
+ this.ilgd("Receive Packets", this.icolor(cix++), "rsRxPkt", bRate)
+ this.ilgd("Transmit Broadcast Packets", this.icolor(cix++), "rsTxBcastPkt", bRate)
+ this.ilgd("Transmit Multicast Packets", this.icolor(cix++), "rsTxMcastPkt", bRate);
break;
case "wc-rs-byte":
xml += this.icat(bRate) + this.ilgd("Transmit Bytes", this.icolor(cix++), "rsTxByte", bRate)
+ this.ilgd("Receive Bytes", this.icolor(cix++), "rsRxByte", bRate)
+ this.ilgd("Transmit Broadcast Bytes", this.icolor(cix++), "rsTxBcastByte", bRate)
+ this.ilgd("Transmit Multicast Bytes", this.icolor(cix++), "rsTxMcastByte", bRate);
break;
}
if (ymax == null && this.vsum <= 0) ymax = 100;
var xml = "<graph numdivlines='4'" +
" showgridbg='1' showhovercap='1' lineThickness='1'" +
" animation='0' hoverCapSepChar=' ' anchorScale='0'" +
(ymin != null ? " yaxisminvalue='" + ymin + "'" : "") +
(ymax != null ? " yaxismaxvalue='" + ymax + "'" : "") +
" showNames='0' showValues='0' numVDivLines='12' anchorscale='0'" +
" baseFontSize='12'>" +
xml + "</graph>";
return xml;
}
this.getLineGraphLegend = function(type, bChannel) {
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
switch (type) {
case "fr":
if (bChannel) {
out += ilc("Retry Packets", this.icolor(cix++)) +
ilc("Low Speed Packets", this.icolor(cix++)) +
ilc("Multicast/Broadcast Packets", this.icolor(cix++)) +
ilc("Fragmented Packets", this.icolor(cix++)) +
ilc("PHY Errors", this.icolor(cix++)) +
ilc("MAC Errors", this.icolor(cix++));
}
else {
out += ilc("Retry Packets", this.icolor(cix++)) +
ilc("Low Speed Packets", this.icolor(cix++)) +
ilc("Multicast/Broadcast Packets", this.icolor(cix++)) +
ilc("Receive Errors", this.icolor(cix++)) +
ilc("Fragmented Packets", this.icolor(cix++));
}
break;
case "frs-pkt":
if (bChannel) {
switch (this.phy) {
case "a":
out += ilc("6-9M", this.icolor(cix++)) +
ilc("12-18M", this.icolor(cix++)) +
ilc("24-36M", this.icolor(cix++)) +
ilc("48-54M", this.icolor(cix++));
break;
case "b":
out += ilc("1M", this.icolor(cix++)) +
ilc("2M", this.icolor(cix++)) +
ilc("5M", this.icolor(cix++)) +
ilc("11M", this.icolor(cix++));
break;
case "g":
out += ilc("1-2M", this.icolor(cix++)) +
ilc("5-11M", this.icolor(cix++)) +
ilc("12-24M", this.icolor(cix++)) +
ilc("36-54M", this.icolor(cix++));
break;
}
}
else {
switch (this.phy) {
case "a":
out += ilc("Transmit 6-9M", this.icolor(cix++)) +
ilc("Transmit 12-18M", this.icolor(cix++)) +
ilc("Transmit 24-36M", this.icolor(cix++)) +
ilc("Transmit 48-54M", this.icolor(cix++)) +
ilc("Receive 6-9M", this.icolor(cix++)) +
ilc("Receive 12-18M", this.icolor(cix++)) +
ilc("Receive 24-36M", this.icolor(cix++)) +
ilc("Receive 48-54M", this.icolor(cix++));
break;
case "b":
out += ilc("Transmit 1M", this.icolor(cix++)) +
ilc("Transmit 2M", this.icolor(cix++)) +
ilc("Transmit 5M", this.icolor(cix++)) +
ilc("Transmit 11M", this.icolor(cix++)) +
ilc("Receive 1M", this.icolor(cix++)) +
ilc("Receive 2M", this.icolor(cix++)) +
ilc("Receive 5M", this.icolor(cix++)) +
ilc("Receive 11M", this.icolor(cix++));
break;
case "g":
out += ilc("Transmit 1-2M", this.icolor(cix++)) +
ilc("Transmit 5-11M", this.icolor(cix++)) +
ilc("Transmit 12-24M", this.icolor(cix++)) +
ilc("Transmit 36-54M", this.icolor(cix++)) +
ilc("Receive 1-2M", this.icolor(cix++)) +
ilc("Receive 5-11M", this.icolor(cix++)) +
ilc("Receive 12-24M", this.icolor(cix++)) +
ilc("Receive 36-54M", this.icolor(cix++));
break;
}
}
break;
case "bwidth":
out += ilc("Bandwidth", this.icolor(cix++));
break;
case "rssi":
out += ilc("Current Signal", this.icolor(cix++));
break;
case "rs-pkt":
if (bChannel) {
out += ilc("Packets", this.icolor(cix++)) +
ilc("Retry Packets", this.icolor(cix++)) +
ilc("Fragmented Packets", this.icolor(cix++)) +
ilc("PHY Error Packets", this.icolor(cix++)) +
ilc("MAC Error Packets", this.icolor(cix++));
}
else {
out += ilc("Transmit Packets", this.icolor(cix++)) +
ilc("Receive Packets", this.icolor(cix++)) +
ilc("Transmit Retry Packets", this.icolor(cix++)) +
ilc("Receive Retry Packets", this.icolor(cix++)) +
ilc("Transmit Fragmented Packets", this.icolor(cix++)) +
ilc("Receive Fragmented Packets", this.icolor(cix++)) +
ilc("Short Header Packets", this.icolor(cix++)) +
ilc("Long Header Packets", this.icolor(cix++));
}
break;
case "fts-pkt":
if (bChannel) {
out += ilc("Management", this.icolor(cix++)) +
ilc("Control", this.icolor(cix++)) +
ilc("Data", this.icolor(cix++));
}
else {
out += ilc("Transmit Management", this.icolor(cix++)) +
ilc("Receive Management", this.icolor(cix++)) +
ilc("Transmit Control", this.icolor(cix++)) +
ilc("Receive Control", this.icolor(cix++)) +
ilc("Transmit Data", this.icolor(cix++)) +
ilc("Receive Data", this.icolor(cix++));
}
break;
case "dats-pkt":
out += ilc("Broadcast Packets", this.icolor(cix++)) +
ilc("Multicast Packets", this.icolor(cix++)) +
ilc("Unicast Packets", this.icolor(cix++));
break;
case "dats-byte":
out += ilc("Broadcast Bytes", this.icolor(cix++)) +
ilc("Multicast Bytes", this.icolor(cix++)) +
ilc("Unicast Bytes", this.icolor(cix++));
break;
case "fsps":
if (bChannel) {
out += ilc("0-63 bytes", this.icolor(cix++)) +
ilc("64-127", this.icolor(cix++)) +
ilc("128-255", this.icolor(cix++)) +
ilc("256-511", this.icolor(cix++)) +
ilc("512-1023", this.icolor(cix++)) +
ilc("1024+", this.icolor(cix++));
}
else {
out += ilc("Transmit: 0-63 bytes", this.icolor(cix++)) +
ilc("Transmit: 64-127", this.icolor(cix++)) +
ilc("Transmit: 128-255", this.icolor(cix++)) +
ilc("Transmit: 256-511", this.icolor(cix++)) +
ilc("Transmit: 512-1023", this.icolor(cix++)) +
ilc("Transmit: 1024+", this.icolor(cix++)) +
ilc("Receive: 0-63", this.icolor(cix++)) +
ilc("Receive: 64-127", this.icolor(cix++)) +
ilc("Receive: 128-255", this.icolor(cix++)) +
ilc("Receive: 256-511", this.icolor(cix++)) +
ilc("Receive: 512-1023", this.icolor(cix++)) +
ilc("Receive: 1024+", this.icolor(cix++));
}
break;
case "wc-rs-pkt":
out += ilc("Transmit Packets", this.icolor(cix++)) + ilc("Receive Packets", this.icolor(cix++))
+ ilc("Transmit Broadcast Packets", this.icolor(cix++))
+ ilc("Transmit Multicast Packets", this.icolor(cix++));
break;
case "wc-rs-byte":
out += ilc("Transmit Bytes", this.icolor(cix++)) + ilc("Receive Bytes", this.icolor(cix++))
+ ilc("Transmit Broadcast Bytes", this.icolor(cix++))
+ ilc("Transmit Multicast Bytes", this.icolor(cix++));
break;
}
return out;
}
this.ipcd = function(rd, bLegend) {
if (arguments.length < 4) return "";
var cix = 0, out = "", bZero = 0;
var n, va, v;
for (var i = 2; i < arguments.length - 1; i += 2) {
n = arguments[i];
va = arguments[i + 1];
v = 0;
if (va instanceof Array) {
for (var j = 0; j < va.length; j++) {
v += eval("rd." + va[j]);
}
}
else {
v = eval("rd." + arguments[i + 1]);
}
bZero += v;
}
bZero = bZero > 0 ? false : true;
if (bZero && !bLegend) {
}
else {
for (var i = 2; i < arguments.length - 1; i += 2) {
n = arguments[i];
va = arguments[i + 1];
v = 0;
if (va instanceof Array) {
for (var j = 0; j < va.length; j++) {
v += eval("rd." + va[j]);
}
}
else {
v = eval("rd." + arguments[i + 1]);
}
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
switch (type) {
case "fr":
if (bChannel) {
xml += this.ipcd(
rd, bLegend, "Retry Packets", "frRetry",
"Low Speed Packets", "frLowSpeed",
"Multicast/Broadcast Packets", "frNonUnicast",
"Fragmented Packets", "frFrag",
"PHY Errors", "frPhyErr",
"MAC Errors", "frMacErr");
}
else {
xml += this.ipcd(
rd, bLegend, "Retry Packets", "frRetry",
"Low Speed Packets", "frLowSpeed",
"Multicast/Broadcast Packets", "frNonUnicast",
"Receive Errors", "frRecvError",
"Fragmented Packets", "frFrag");
}
break;
case "rs-pkt":
if (bChannel) {
xml += this.ipcd(
rd, bLegend, "Packets", "rsPkt",
"Retry Packets", "rsRetryPkt",
"Fragmented Packets", "rsFragPkt",
"PHY Errors", "rsPhyErrPkt",
"MAC Errors", "rsMacErrPkt");
}
else {
xml += this.ipcd(
rd, bLegend, "Transmit Packets", "rsTxPkt",
"Receive Packets", "rsRxPkt",
"Transmit Retry Packets", "rsTxRetryPkt",
"Receive Retry Packets", "rsRxRetryPkt",
"Transmit Fragmented Packets", "rsTxFragPkt",
"Receive Fragmented Packets", "rsRxFragPkt",
"Short Header Packets", "rsShortHdrPkt",
"Long Header Packets", "rsLongHdrPkt");
}
break;
case "rs-byte":
if (bChannel) {
xml += this.ipcd(rd, bLegend, "Bytes", "rsByte");
}
else {
xml += this.ipcd(
rd, bLegend, "Transmit Bytes", "rsTxByte",
"Receive Bytes", "rsRxByte");
}
break;
case "fts-pkt":
if (bChannel) {
xml += this.ipcd(
rd, bLegend, "Management Packets", "ftsMgmtPkt",
"Control Packets", "ftsCtrlPkt",
"Data Packets", "ftsDataPkt");
}
else {
xml += this.ipcd(
rd, bLegend,
"Transmit Management Packets", "ftsTxMgmtPkt",
"Receive Management Packets", "ftsRxMgmtPkt",
"Transmit Control Packets", "ftsTxCtrlPkt",
"Receive Control Packets", "ftsRxCtrlPkt",
"Transmit Data Packets", "ftsTxDataPkt",
"Receive Data Packets", "ftsRxDataPkt");
}
break;
case "fts-byte":
if (bChannel) {
xml += this.ipcd(
rd, bLegend, "Management Bytes", "ftsMgmtByte",
"Control Bytes", "ftsCtrlByte",
"Data Bytes", "ftsDataByte");
}
else {
xml += this.ipcd(
rd, bLegend,
"Transmit Management Bytes", "ftsTxMgmtByte",
"Receive Management Bytes", "ftsRxMgmtByte",
"Transmit Control Bytes", "ftsTxCtrlByte",
"Receive Control Bytes", "ftsRxCtrlByte",
"Transmit Data Bytes", "ftsTxDataByte",
"Receive Data Bytes", "ftsRxDataByte");
}
break;
case "dats-pkt":
xml += this.ipcd(
rd, bLegend,
"Broadcast Packets", "datsBcastPkt",
"Multicast Packets", "datsMcastPkt",
"Unicast Packets", "datsUcastPkt");
break;
case "dats-byte":
xml += this.ipcd(
rd, bLegend,
"Broadcast Bytes", "datsBcastByte",
"Multicast Bytes", "datsMcastByte",
"Unicast Bytes", "datsUcastByte");
break;
case "fsps":
if (bChannel) {
xml += this.ipcd(
rd, bLegend, "0-63 bytes", "fsps_0_63",
"64-127", "fsps_64_127",
"128-255", "fsps_128_255",
"256-511", "fsps_256_511",
"512-1023", "fsps_512_1023",
"1024+", "fsps_1024_");
}
else {
xml += this.ipcd(
rd, bLegend,
"Transmit: 0-63 bytes", "fspsTx_0_63",
"Transmit: 64-127", "fspsTx_64_127",
"Transmit: 128-255", "fspsTx_128_255",
"Transmit: 256-511", "fspsTx_256_511",
"Transmit: 512-1023", "fspsTx_512_1023",
"Transmit: 1024+", "fspsTx_1024_",
"Receive: 0-63", "fspsRx_0_63",
"Receive: 64-127", "fspsRx_64_127",
"Receive: 128-255", "fspsRx_128_255",
"Receive: 256-511", "fspsRx_256_511",
"Receive: 512-1023", "fspsRx_512_1023",
"Receive: 1024+", "fspsRx_1024_");
}
break;
case "frs-pkt":
if (bChannel) {
switch (this.phy) {
case "a":
xml += this.ipcd(
rd, bLegend,
"6-9M", new Array("frsPkt6m", "frsPkt9m"),
"12-18M", new Array("frsPkt12m", "frsPkt18m"),
"24-36M", new Array("frsPkt24m", "frsPkt36m"),
"48-54M", new Array("frsPkt48m", "frsPkt54m"));
break;
case "b":
xml += this.ipcd(
rd, bLegend,
"1M", "frsPkt1m",
"2M", "frsPkt2m",
"5M", "frsPkt5m",
"11M", "frsPkt11m");
break;
case "g":
xml += this.ipcd(
rd, bLegend,
"1-2M", new Array("frsPkt1m", "frsPkt2m"),
"5-11M", new Array("frsPkt5m", "frsPkt6m",
"frsPkt9m", "frsPkt11m"),
"12-24M", new Array("frsPkt12m", "frsPkt18m",
"frsPkt24m"),
"36-54M", new Array("frsPkt36m", "frsPkt48m",
"frsPkt54m"));
break;
}
}
else {
switch (this.phy) {
case "a":
xml += this.ipcd(
rd, bLegend,
"Transmit 6-9M",
new Array("frsTxPkt6m", "frsTxPkt9m"),
"Transmit 12-18M",
new Array("frsTxPkt12m", "frsTxPkt18m"),
"Transmit 24-36M",
new Array("frsTxPkt24m", "frsTxPkt36m"),
"Transmit 48-54M",
new Array("frsTxPkt48m", "frsTxPkt54m"),
"Receive 6-9M",
new Array("frsRxPkt6m", "frsRxPkt9m"),
"Receive 12-18M",
new Array("frsRxPkt12m", "frsRxPkt18m"),
"Receive 24-36M",
new Array("frsRxPkt24m", "frsRxPkt36m"),
"Receive 48-54M",
new Array("frsRxPkt48m", "frsRxPkt54m"));
break;
case "b":
xml += this.ipcd(
rd, bLegend,
"Transmit 1M", "frsTxPkt1m",
"Transmit 2M", "frsTxPkt2m",
"Transmit 5M", "frsTxPkt5m",
"Transmit 11M", "frsTxPkt11m",
"Receive 1M", "frsRxPkt1m",
"Receive 2M", "frsRxPkt2m",
"Receive 5M", "frsRxPkt5m",
"Receive 11M", "frsRxPkt11m");
break;
case "g":
xml += this.ipcd(
rd, bLegend,
"Transmit 1-2M",
new Array("frsTxPkt1m", "frsTxPkt2m"),
"Transmit 5-11M",
new Array("frsTxPkt5m", "frsTxPkt6m",
"frsTxPkt9m", "frsTxPkt11m"),
"Transmit 12-24M",
new Array("frsTxPkt12m", "frsTxPkt18m",
"frsTxPkt24m"),
"Transmit 36-54M",
new Array("frsTxPkt36m", "frsTxPkt48m",
"frsTxPkt54m"),
"Receive 1-2M",
new Array("frsRxPkt1m", "frsRxPkt2m"),
"Receive 5-11M",
new Array("frsRxPkt5m", "frsRxPkt6m",
"frsRxPkt9m", "frsRxPkt11m"),
"Receive 12-24M",
new Array("frsRxPkt12m", "frsRxPkt18m",
"frsRxPkt24m"),
"Receive 36-54M",
new Array("frsRxPkt36m", "frsRxPkt48m",
"frsRxPkt54m"));
break;
}
}
break;
case "frs-byte":
if (bChannel) {
xml += this.ipcd(
rd, bLegend, "1m", "frsByte1m", "2m", "frsByte2m",
"5m", "frsByte5m", "11m", "frsByte11m",
"6m", "frsByte6m", "9m", "frsByte9m",
"12m", "frsByte12m", "18m", "frsByte18m",
"24m", "frsByte24m", "36m", "frsByte36m",
"48m", "frsByte48m", "54m", "frsByte54m");
}
else {
xml += this.ipcd(
rd, bLegend,
"Transmit 1m", "frsTxByte1m", "Transmit 2m", "frsTxByte2m",
"Transmit 5m", "frsTxByte5m", "Transmit 11m", "frsTxByte11m",
"Transmit 6m", "frsTxByte6m", "Transmit 9m", "frsTxByte9m",
"Transmit 12m", "frsTxByte12m", "Transmit 18m", "frsTxByte18m",
"Transmit 24m", "frsTxByte24m", "Transmit 36m", "frsTxByte36m",
"Transmit 48m", "frsTxByte48m", "Transmit 54m", "frsTxByte54m",
"Receive 1m", "frsRxByte1m", "Receive 2m", "frsRxByte2m",
"Receive 5m", "frsRxByte5m", "Receive 11m", "frsRxByte11m",
"Receive 6m", "frsRxByte6m", "Receive 9m", "frsRxByte9m",
"Receive 12m", "frsRxByte12m", "Receive 18m", "frsRxByte18m",
"Receive 24m", "frsRxByte24m", "Receive 36m", "frsRxByte36m",
"Receive 48m", "frsRxByte48m", "Receive 54m", "frsRxByte54m");
}
break;
case "ht-rates-pkt":
if(bChannel) {
var buf = "this.ipcd(rd, bLegend";
if(rd.ht_rates && rd.ht_rates.length > 0) {
for(var htrp=0; htrp<rd.ht_rates.length; htrp++) {
if(buf.length > 0)
buf += ", ";
var ratesStr = "Rate "+rd.ht_rates[htrp].rates;
buf += "\""+ratesStr+"\", \"ht_rates["+htrp+"].pkts\"";
}
}
buf += ");";
xml += eval(buf);
}
break;
case "ht-rates-byte":
if(bChannel) {
var buf = "this.ipcd(rd, bLegend";
if(rd.ht_rates && rd.ht_rates.length > 0) {
for(var htrp=0; htrp<rd.ht_rates.length; htrp++) {
if(buf.length > 0)
buf += ", ";
var ratesStr = "Rate "+rd.ht_rates[htrp].rates;
buf += "\""+ratesStr+"\", \"ht_rates["+htrp+"].bytes\"";
}
}
buf += ");";
xml += eval(buf);
}
break;
case "ht-tx-pkt":
if(!bChannel) {
var buf = "this.ipcd(rd, bLegend";
if(rd.ht_tx_stats && rd.ht_tx_stats.length > 0) {
for(var httxp=0; httxp<rd.ht_tx_stats.length; httxp++) {
if(buf.length > 0)
buf += ", ";
var ratesStr = "Rate "+rd.ht_tx_stats[httxp].rates;
buf += "\""+ratesStr+"\", \"ht_tx_stats["+httxp+"].pkts\"";
}
}
buf += ");";
xml += eval(buf);
}
break;
case "ht-tx-byte":
if(!bChannel) {
var buf = "this.ipcd(rd, bLegend";
if(rd.ht_tx_stats && rd.ht_tx_stats.length > 0) {
for(var httxp=0; httxp<rd.ht_tx_stats.length; httxp++) {
if(buf.length > 0)
buf += ", ";
var ratesStr = "Rate "+rd.ht_tx_stats[httxp].rates;
buf += "\""+ratesStr+"\", \"ht_tx_stats["+httxp+"].bytes\"";
}
}
buf += ");";
xml += eval(buf);
}
break;
case "ht-rx-pkt":
if(!bChannel) {
var buf = "this.ipcd(rd, bLegend";
if(rd.ht_rx_stats && rd.ht_rx_stats.length > 0) {
for(var htrxp=0; htrxp<rd.ht_rx_stats.length; htrxp++) {
if(buf.length > 0)
buf += ", ";
var ratesStr = "Rate "+rd.ht_rx_stats[htrxp].rates;
buf += "\""+ratesStr+"\", \"ht_rx_stats["+htrxp+"].pkts\"";
}
}
buf += ");";
xml += eval(buf);
}
break;
case "ht-rx-byte":
if(!bChannel) {
var buf = "this.ipcd(rd, bLegend";
if(rd.ht_rx_stats && rd.ht_rx_stats.length > 0) {
for(var htrxp=0; htrxp<rd.ht_rx_stats.length; htrxp++) {
if(buf.length > 0)
buf += ", ";
var ratesStr = "Rate "+rd.ht_rx_stats[htrxp].rates;
buf += "\""+ratesStr+"\", \"ht_rx_stats["+htrxp+"].bytes\"";
}
}
buf += ");";
xml += eval(buf);
}
break;
}
if (!bLegend)
xml += "</graph>";
return xml;
}
}
function RapWCRealtimeData() {
this.t = 0;
this.frBwidth = 0;
this.rsTxPkt = 0;
this.rsTxByte = 0;
this.rsRxPkt = 0;
this.rsRxByte = 0;
this.rsTxBcastPkt = 0;
this.rsTxBcastByte = 0;
this.rsTxMcastPkt = 0;
this.rsTxMcastByte = 0;
this.clone = function(x) {
x.t = this.t;
x.frBwidth = this.frBwidth;
x.rsTxPkt = this.rsTxPkt;
x.rsTxByte = this.rsTxByte;
x.rsRxPkt = this.rsRxPkt;
x.rsRxByte = this.rsRxByte;
x.rsTxBcastPkt = this.rsTxBcastPkt;
x.rsTxBcastByte = this.rsTxBcastByte;
x.rsTxMcastPkt = this.rsTxMcastPkt;
x.rsTxMcastByte = this.rsTxMcastByte;
}
this.diff = function(t, a, b) {
var td = a.t - b.t;
if (td <= 0) td = 1;
t.t = a.t;
t.frBwidth = a.frBwidth;
t.rsTxPkt = Math.round((a.rsTxPkt - b.rsTxPkt) / td);
t.rsTxByte = Math.round((a.rsTxByte - b.rsTxByte) / td);
t.rsRxPkt = Math.round((a.rsRxPkt - b.rsRxPkt) / td);
t.rsRxByte = Math.round((a.rsRxByte - b.rsRxByte) / td);
t.rsTxBcastPkt = Math.round((a.rsTxBcastPkt - b.rsTxBcastPkt) / td);
t.rsTxBcastByte = Math.round((a.rsTxBcastByte - b.rsTxBcastByte) / td);
t.rsTxMcastPkt = Math.round((a.rsTxMcastPkt - b.rsTxMcastPkt) / td);
t.rsTxMcastByte = Math.round((a.rsTxMcastByte - b.rsTxMcastByte) / td);
}
}
function RapWCRealtimeDataQueue() {
this.rd = new RapWCRealtimeData();
this.add = function(rd, prevRd) {
if (this.ix <= 0 && prevRd) {
var timeDiff = rd.t - prevRd.t;
rd.frBwidth = timeDiff > 0 ?
(((rd.rsTxByte - prevRd.rsTxByte) * 8) / (timeDiff * 1024.0)) + 0.5
:
prevRd.frBwidth;
} else {
var timeDiff = rd.t - this.rds[this.ix - 1].t;
rd.frBwidth = timeDiff > 0 ?
(((rd.rsTxByte - this.rds[this.ix - 1].rsTxByte) * 8) / (timeDiff * 1024.0)) + 0.5
:
this.rds[this.ix - 1].frBwidth;
}
rd.frBwidth = Math.round(rd.frBwidth * 10) / 10;
this.rds[this.ix] = rd;
if (this.n >= 1) {
var prd = (this.ix + this.m - 1) % this.m;
prd = this.rds[prd];
this.rdsii[this.ix] = new RapWCRealtimeData();
rd.diff(this.rdsii[this.ix], rd, prd);
}
this.ix = (this.ix + 1) % this.m;
this.n++;
if (this.n > this.m) {
this.n = this.m;
}
}
}
RapWCRealtimeDataQueue.prototype = new WlmRealtimeDataQueue();
function WlmAmPcap() {
this.id = -1;
this.filter = null;
this.type = null;
this.intf = null;
this.channel = 0;
this.maxPkts = 0;
this.maxPktSize = 0;
this.numPkts = 0;
this.status = null;
this.url = null;
this.target = null;
}
function WlmAmPcapFormatter() {
this.fmtId = function(o) {
var ids = new Array();
ids[ids.length] = "_o_pcap_id";
ids[ids.length] = o.id;
ids[ids.length] = "_o_pcap_type";
ids[ids.length] = o.type;
ids[ids.length] = "_o_pcap_intf";
ids[ids.length] = o.intf;
ids[ids.length] = "_o_pcap_status";
ids[ids.length] = o.status;
return ids;
}
this.get = function(o, name) {
switch (name) {
case "id": return o.id;
case "type": return o.type;
case "phy-type": return o.phyType;
case "channel": return o.channel;
case "num-pkts": return o.numPkts;
case "status": return o.status;
case "strap": return o.strap;
case "target": return o.target;
case "filter": return o.filter;
default: return null;
}
}
this.fmt = function(o, name) {
var out;
switch (name) {
case "id":
out = o.id + " " + SrchH.getDetailsButton("SrchH", true);
return out;
case "type":
switch (o.type) {
case "interactive": return "INT";
case "batch": return "BAT";
case "raw": return "RAW";
}
return "&nbsp;";
case "phy-type":
if (o.intf == AASSH.am.gBssid) out = AASSH.am.gPhyType;
else if (o.intf == AASSH.am.aBssid) out = AASSH.am.aPhyType;
else out = "&nbsp;";
return out;
case "channel": return o.channel;
case "num-pkts":
switch (o.type) {
case "raw":
case "interactive": return o.numPkts;
case "batch": return o.numPkts + " / " + o.maxPkts;
}
return "&nbsp;";
case "status":
if (o.status == "complete" && o.url) {
out = "<A href='" + o.url + "' " +
"target='wm-pcap-download'>Download</A>";
}
else {
out = o.status;
}
return out;
case "strap": return o.strap;
case "target": return o.target;
case "filter":
if (o.filter.length <= 32) out = o.filter;
else out = o.filter.substring(0, 32) + "&hellip;";
return out;
default: return null;
}
}
this.details = function(o) {
with (HtmlHS) {
var attrs = new Array(
"nowrap", null, "style", "border-width: 0");
C();
TABLE("cellspacing", "0");
B("colgroup");
B("col", "width", "25%"); E();
B("col", "width", "25%"); E();
B("col", "width", "25%"); E();
B("col", "width", "25%"); E();
E();
TR();
TD(attrs); T("<b>Interface</b>"); E();
TD(attrs); TII(o.intf); E();
E();
TR();
TD(attrs); T("<b>Max Pkt Size</b>"); E();
TD(attrs); TII(o.maxPktSize); E();
TD(attrs); T("<b>URL</b>"); E();
TD(attrs);
if (!o.url || o.url.length <= 0) {
TII(o.url);
}
else {
TII("<a href='" + o.url + "' " +
"target='wm-pcap-download'>" + o.url + "</A>");
}
E();
E();
TR();
TD(attrs); T("<b>Filter</b>"); E();
TD(attrs, "colspan", "3"); TII(o.filter); E();
E();
E();
var out = toString();
C();
return out;
}
}
}
function WlmHelper() {
this.gChannels = new Array(1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13,
14);
this.aChannels = new Array(34, 36, 38, 40, 42, 44, 46, 48, 52, 56, 60,
64, 149, 153, 157, 161, 165);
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
default: a.phyType = a.phyType; break;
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
default: a.phyType = a.phyType; break;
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
return (v == null || v == "N/A") ? 0 : parseInt(v);
}
for (var i = 0; i < cts.length; i++) {
var t = cts[i];
if (JsspCore.trim(t.name) == "WLAN Interface") {
for (var j = 0; j < t.rows.length; j++) {
var r = t.rows[j];
switch (r[t.thixs["phy-type"]]) {
case "80211a": a.aPhyType = "802.11a"; break;
case "80211a-HT-20": a.aPhyType = "80211a-HT-20"; break;
case "80211a-HT-40": a.aPhyType = "80211a-HT-40"; break;
case "80211a-VHT-20": a.aPhyType = "80211a-VHT-20"; break;
case "80211a-VHT-40": a.aPhyType = "80211a-VHT-40"; break;
case "80211a-VHT-80": a.aPhyType = "80211a-VHT-80"; break;
case "80211a-VHT-160": a.aPhyType = "80211a-VHT-160"; break;
case "80211b": a.gPhyType = "802.11b"; break;
case "80211g": a.gPhyType = "802.11g"; break;
case "80211b/g-HT-40": a.gPhyType = "80211b/g-HT-40"; break;
case "80211b/g-HT-20": a.gPhyType = "80211b/g-HT-20"; break;
case "80211b/g-VHT-20": a.gPhyType = "80211b/g-VHT-20"; break;
case "80211b/g-VHT-40": a.gPhyType = "80211b/g-VHT-40"; break;
case "80211b/g-VHT-80": a.gPhyType = "80211b/g-VHT-80"; break;
case "80211b/g-VHT-160": a.gPhyType = "80211b/g-VHT-160"; break;
case "80211bg": case "80211b/g":
a.gPhyType = "802.11b/g"; break;
case "80211a+b/g-VHT-20":
case "80211a+b/g-VHT-40":
case "80211a+b/g-VHT-80":
case "80211a+b/g-VHT-160":
case "80211a+b/g-HT-40":
case "80211a+b/g": a.gPhyType = "802.11a+b/g"; break;
}
if (r[t.thixs["phy-type"]] == "80211a" ||
r[t.thixs["phy-type"]] == "80211a-HT-20" ||
r[t.thixs["phy-type"]] == "80211a-HT-40" ||
r[t.thixs["phy-type"]] == "80211a-VHT-20"||
r[t.thixs["phy-type"]] == "80211a-VHT-40"||
r[t.thixs["phy-type"]] == "80211a-VHT-80"||
r[t.thixs["phy-type"]] == "80211a-VHT-160") {
a.aBssid = GET(t, j, "bssid");
a.aScan = GET(t, j, "scan") == "enable";
a.aMonitor = GET(t, j, "monitor") == "enable";
a.aType = GET(t, j, "probe-type");
if (a.aType == "am" || a.aType == "sapm")
a.aType = "Air Monitor";
else if (a.aType == "m-point")
a.aType = "Mesh Point";
else if (a.aType == "m-portal")
a.aType = "Mesh Portal";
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
else if (a.aType == "m-point")
a.aType = "Mesh Point";
else if (a.aType == "m-portal")
a.aType = "Mesh Portal";
else
a.gType = "Access Point";
a.gTask = GET(t, j, "task");
a.gChannel = GET(t, j, "channel");
a.gPkts = GETI(t, j, "pkts");
}
}
}
else if (JsspCore.trim(t.name) == "Wired Interface") {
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
else if (JsspCore.trim(t.name) == "Global Counters") {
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
if (cds && cds["Monitored Time"]) {
if (!isFinite(rd.t = parseInt(cds["Monitored Time"])))
rd.t = 0;
}
function GET(t, rix, n) {
var r = t.rows[rix];
if (!r) return 0;
var v = r[t.thixs[n]];
return v == null ? 0 : parseInt(v);
}
for (var i = 0; i < cts.length; i++) {
var t = cts[i];
if (t.name == "Aggregate Stats") {
rd.frRetry = GET(t, 0, "retry");
rd.frLowSpeed = GET(t, 0, "low-speed");
rd.frNonUnicast = GET(t, 0, "non-unicast");
rd.frRecvErr = GET(t, 0, "recv-error");
rd.frFrag = GET(t, 0, "frag");
rd.frBwidth = GET(t, 0, "bwidth");
rd.frPhyErr = GET(t, 0, "phy-err");
rd.frMacErr = GET(t, 0, "mac-err");
}
else if (t.name == "RSSI") {
rd.rssiCurSignal = GET(t, 0, "avg-signal");
rd.rssiLowSignal = GET(t, 0, "low-signal");
rd.rssiHighSignal = GET(t, 0, "high-signal");
rd.rssiCurNoise = GET(t, 0, "cur-noise");
rd.rssiLowNoise = GET(t, 0, "low-noise");
rd.rssiHighNoise = GET(t, 0, "high-noise");
}
else if (t.name == "Raw Stats") {
rd.rsPkt = GET(t, 0, "pkt");
rd.rsByte = GET(t, 0, "byte");
rd.rsRetryPkt = GET(t, 0, "retry-pkt");
rd.rsFragPkt = GET(t, 0, "frag-pkt");
rd.rsPhyErrPkt = GET(t, 0, "phy-err-pkt");
rd.rsMacErrPkt = GET(t, 0, "mac-err-pkt");
rd.rsTxPkt = GET(t, 0, "tx-pkt");
rd.rsTxByte = GET(t, 0, "tx-byte");
rd.rsRxPkt = GET(t, 0, "rx-pkt");
rd.rsRxByte = GET(t, 0, "rx-byte");
rd.rsTxRetryPkt = GET(t, 0, "tx-retry-pkt");
rd.rsRxRetryPkt = GET(t, 0, "rx-retry-pkt");
rd.rsTxFragPkt = GET(t, 0, "tx-frag-pkt");
rd.rsRxFragPkt = GET(t, 0, "rx-frag-pkt");
rd.rsShortHdrPkt = GET(t, 0, "short-hdr-pkt");
rd.rsLongHdrPkt = GET(t, 0, "long-hdr-pkt");
}
else if (t.name == "Frame Type Stats") {
rd.ftsMgmtPkt = GET(t, 0, "mgmt-pkt");
rd.ftsMgmtByte = GET(t, 0, "mgmt-byte");
rd.ftsCtrlPkt = GET(t, 0, "ctrl-pkt");
rd.ftsCtrlByte = GET(t, 0, "ctrl-byte");
rd.ftsDataPkt = GET(t, 0, "data-pkt");
rd.ftsDataByte = GET(t, 0, "data-byte");
rd.ftsTxMgmtPkt = GET(t, 0, "mgmt-pkt");
rd.ftsTxMgmtByte = GET(t, 0, "mgmt-byte");
rd.ftsTxCtrlPkt = GET(t, 0, "ctrl-pkt");
rd.ftsTxCtrlByte = GET(t, 0, "ctrl-byte");
rd.ftsTxDataPkt = GET(t, 0, "data-pkt");
rd.ftsTxDataByte = GET(t, 0, "data-byte");
rd.ftsRxMgmtPkt = GET(t, 1, "mgmt-pkt");
rd.ftsRxMgmtByte = GET(t, 1, "mgmt-byte");
rd.ftsRxCtrlPkt = GET(t, 1, "ctrl-pkt");
rd.ftsRxCtrlByte = GET(t, 1, "ctrl-byte");
rd.ftsRxDataPkt = GET(t, 1, "data-pkt");
rd.ftsRxDataByte = GET(t, 1, "data-byte");
}
else if (t.name == "Dest Addr Type Stats") {
rd.datsBcastPkt = GET(t, 0, "bcast-pkt");
rd.datsBcastByte = GET(t, 0, "bcast-byte");
rd.datsMcastPkt = GET(t, 0, "mcast-pkt");
rd.datsMcastByte = GET(t, 0, "mcast-byte");
rd.datsUcastPkt = GET(t, 0, "ucast-pkt");
rd.datsUcastByte = GET(t, 0, "ucast-byte");
}
else if (t.name == "Frame Size Packet Stats") {
rd.fsps_0_63 = GET(t, 0, "0-63");
rd.fsps_64_127 = GET(t, 0, "64-127");
rd.fsps_128_255 = GET(t, 0, "128-255");
rd.fsps_256_511 = GET(t, 0, "256-511");
rd.fsps_512_1023 = GET(t, 0, "512-1023");
rd.fsps_1024_ = GET(t, 0, "1024+");
rd.fspsTx_0_63 = GET(t, 0, "0-63");
rd.fspsTx_64_127 = GET(t, 0, "64-127");
rd.fspsTx_128_255 = GET(t, 0, "128-255");
rd.fspsTx_256_511 = GET(t, 0, "256-511");
rd.fspsTx_512_1023 = GET(t, 0, "512-1023");
rd.fspsTx_1024_ = GET(t, 0, "1024+");
rd.fspsRx_0_63 = GET(t, 1, "0-63");
rd.fspsRx_64_127 = GET(t, 1, "64-127");
rd.fspsRx_128_255 = GET(t, 1, "128-255");
rd.fspsRx_256_511 = GET(t, 1, "256-511");
rd.fspsRx_512_1023 = GET(t, 1, "512-1023");
rd.fspsRx_1024_ = GET(t, 1, "1024+");
}
else if (t.name == "Frame Rate Stats") {
rd.frsPkt1m = GET(t, 0, "pkt-1m");
rd.frsByte1m = GET(t, 0, "byte-1m");
rd.frsPkt2m = GET(t, 0, "pkt-2m");
rd.frsByte2m = GET(t, 0, "byte-2m");
rd.frsPkt5m = GET(t, 0, "pkt-5.5m");
rd.frsByte5m = GET(t, 0, "byte-5.5m");
rd.frsPkt11m = GET(t, 0, "pkt-11m");
rd.frsByte11m = GET(t, 0, "byte-11m");
rd.frsPkt6m = GET(t, 0, "pkt-6m");
rd.frsByte6m = GET(t, 0, "byte-6m");
rd.frsPkt9m = GET(t, 0, "pkt-9m");
rd.frsByte9m = GET(t, 0, "byte-9m");
rd.frsPkt12m = GET(t, 0, "pkt-12m");
rd.frsByte12m = GET(t, 0, "byte-12m");
rd.frsPkt18m = GET(t, 0, "pkt-18m");
rd.frsByte18m = GET(t, 0, "byte-18m");
rd.frsPkt24m = GET(t, 0, "pkt-24m");
rd.frsByte24m = GET(t, 0, "byte-24m");
rd.frsPkt36m = GET(t, 0, "pkt-36m");
rd.frsByte36m = GET(t, 0, "byte-36m");
rd.frsPkt48m = GET(t, 0, "pkt-48m");
rd.frsByte48m = GET(t, 0, "byte-48m");
rd.frsPkt54m = GET(t, 0, "pkt-54m");
rd.frsByte54m = GET(t, 0, "byte-54m");
rd.frsTxPkt1m = GET(t, 0, "pkt-1m");
rd.frsTxByte1m = GET(t, 0, "byte-1m");
rd.frsTxPkt2m = GET(t, 0, "pkt-2m");
rd.frsTxByte2m = GET(t, 0, "byte-2m");
rd.frsTxPkt5m = GET(t, 0, "pkt-5.5m");
rd.frsTxByte5m = GET(t, 0, "byte-5.5m");
rd.frsTxPkt11m = GET(t, 0, "pkt-11m");
rd.frsTxByte11m = GET(t, 0, "byte-11m");
rd.frsTxPkt6m = GET(t, 0, "pkt-6m");
rd.frsTxByte6m = GET(t, 0, "byte-6m");
rd.frsTxPkt9m = GET(t, 0, "pkt-9m");
rd.frsTxByte9m = GET(t, 0, "byte-9m");
rd.frsTxPkt12m = GET(t, 0, "pkt-12m");
rd.frsTxByte12m = GET(t, 0, "byte-12m");
rd.frsTxPkt18m = GET(t, 0, "pkt-18m");
rd.frsTxByte18m = GET(t, 0, "byte-18m");
rd.frsTxPkt24m = GET(t, 0, "pkt-24m");
rd.frsTxByte24m = GET(t, 0, "byte-24m");
rd.frsTxPkt36m = GET(t, 0, "pkt-36m");
rd.frsTxByte36m = GET(t, 0, "byte-36m");
rd.frsTxPkt48m = GET(t, 0, "pkt-48m");
rd.frsTxByte48m = GET(t, 0, "byte-48m");
rd.frsTxPkt54m = GET(t, 0, "pkt-54m");
rd.frsTxByte54m = GET(t, 0, "byte-54m");
rd.frsRxPkt1m = GET(t, 1, "pkt-1m");
rd.frsRxByte1m = GET(t, 1, "byte-1m");
rd.frsRxPkt2m = GET(t, 1, "pkt-2m");
rd.frsRxByte2m = GET(t, 1, "byte-2m");
rd.frsRxPkt5m = GET(t, 1, "pkt-5.5m");
rd.frsRxByte5m = GET(t, 1, "byte-5.5m");
rd.frsRxPkt11m = GET(t, 1, "pkt-11m");
rd.frsRxByte11m = GET(t, 1, "byte-11m");
rd.frsRxPkt6m = GET(t, 1, "pkt-6m");
rd.frsRxByte6m = GET(t, 1, "byte-6m");
rd.frsRxPkt9m = GET(t, 1, "pkt-9m");
rd.frsRxByte9m = GET(t, 1, "byte-9m");
rd.frsRxPkt12m = GET(t, 1, "pkt-12m");
rd.frsRxByte12m = GET(t, 1, "byte-12m");
rd.frsRxPkt18m = GET(t, 1, "pkt-18m");
rd.frsRxByte18m = GET(t, 1, "byte-18m");
rd.frsRxPkt24m = GET(t, 1, "pkt-24m");
rd.frsRxByte24m = GET(t, 1, "byte-24m");
rd.frsRxPkt36m = GET(t, 1, "pkt-36m");
rd.frsRxByte36m = GET(t, 1, "byte-36m");
rd.frsRxPkt48m = GET(t, 1, "pkt-48m");
rd.frsRxByte48m = GET(t, 1, "byte-48m");
rd.frsRxPkt54m = GET(t, 1, "pkt-54m");
rd.frsRxByte54m = GET(t, 1, "byte-54m");
}
else if (t.name.match("HT Rate Stats")) {
for(var htri=0; htri<t.rows.length; htri++) {
rd.ht_rates[rd.ht_rates.length] = new WlmHtData(t.rows[htri][0], t.rows[htri][1], t.rows[htri][2]);
}
}
else if (t.name.match("HT RX Rate Stats")) {
for(var htrxi=0; htrxi<t.rows.length; htrxi++) {
rd.ht_rx_stats[rd.ht_rx_stats.length] = new WlmHtData(t.rows[htrxi][0], t.rows[htrxi][1], t.rows[htrxi][2]);
}
}
else if (t.name.match("HT TX Rate Stats")) {
for(var httxi=0; httxi<t.rows.length; httxi++) {
rd.ht_tx_stats[rd.ht_tx_stats.length] = new WlmHtData(t.rows[httxi][0], t.rows[httxi][1], t.rows[httxi][2]);
}
}
}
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
this.wcRdParse = function(rd, cts, cds) {
if (cts == null || cts.length <= 0) {
return;
}
if (cds && cds["Monitored Time (in sec)"]) {
var MONITORED_TIME_REGEX = new RegExp("^[^\(]*\\\(([^\)]*)\\\)$");
var regex = MONITORED_TIME_REGEX.exec(cds["Monitored Time (in sec)"]);
if (!isFinite(rd.t = parseInt(RegExp.$1))) {
rd.t = 0;
}
}
var st = null;
for (var i = 0; i < cts.length; i++) {
if (cts[i].name == "RAP Wired User Statistics") {
st = cts[i];
}
}
if (st == null) {
return;
}
var cix = st.thixs["counter"];
var vix = st.thixs["value"];
for (var i = 0; i < st.rows.length; i++) {
switch (st.rows[i][cix]) {
case "TX Packets":
rd.rsTxPkt = parseInt(st.rows[i][vix]);
break;
case "TX Bytes":
rd.rsTxByte = parseInt(st.rows[i][vix]);
break;
case "RX Packets":
rd.rsRxPkt = parseInt(st.rows[i][vix]);
break;
case "RX Bytes":
rd.rsRxByte = parseInt(st.rows[i][vix]);
break;
case "TX Broadcast Packets":
rd.rsTxBcastPkt = parseInt(st.rows[i][vix]);
break;
case "TX Broadcast Bytes":
rd.rsTxBcastByte = parseInt(st.rows[i][vix]);
break;
case "TX Multicast Packets":
rd.rsTxMcastPkt = parseInt(st.rows[i][vix]);
break;
case "TX Multicast Bytes":
rd.rsTxMcastByte = parseInt(st.rows[i][vix]);
break;
}
}
}
this.pcapParse = function(cts) {
if (cts == null || cts.length <= 0) return;
var pt = null;
for (var i = 0; i < cts.length; i++) {
var t = cts[i];
if (t.name.match("Packet Capture Sessions")) {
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
function AmSearchHelper() {
this.mode = null;
this.srt = new SrchRsltTblI();
this.srt.sc = new Array(
"modified-time", "desc", "apgroup", "asc", "status", "asc", "name", "asc",
"lmsip", "asc", "ip", "asc", "ap_type", "asc", "type", "asc",
"strap", "desc");
this.srt.columns = new Array(
"name", "Name", "apgroup", "AP Group", "status", "Status", "ip", "IP Address",
"ap_type", "Type", "lmsip", "Switch IP",
"modified-time", "Last Seen", "strap", "IPSEC",
"probe-whack", "");
this.srt.groupBy = null;
this.srt.groupBys = new Array(
"", "None", "apgroup", "AP Group", "ap_type", "Type",
"lmsip", "Switch IP", "status", "Status", "ip", "IP Address");
this.srt.listener = "ASH";
this.srt.formatter = new WlmAmFormatter();
this.srt.bRadio = false;
this.ipsec= false;
this.sc = new Array();
this.pageSizes = new Array(5, 10, 25, 50, 100, 1000);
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
this.genSearchTable = function() {
var out = null;
with (HtmlHS) {
C();
B("form", "id", "search-form", "onsubmit",
"return ASH.search()","onreset", " ASH.reset();");
B("div", "class", "containerheader");
T("<h3>Air Monitor Search</h3>");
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
TR();
TD("nowrap", "nowrap", "class", "labelcell");
T("AP Group");
E();
TD("nowrap", "nowrap");
B("select", "name", ".input.apgroup");
var apGroup = ApUtil.getApGroup();
T("<option value='any'>Any</option>");
for( var i=0; i<apGroup.length; i++ )
T("<option value='"+apGroup[i].name+"'>"+apGroup[i].name+"</option>");
E();
E();
TD("nowrap", "nowrap", "class", "labelcell");
T("Name");
E();
TD("nowrap", "nowrap");
B("input", "type", "text", "name", ".input.name",
"title", "Air Monitor Name");
E();
E();
E();
TR();
TD("nowrap", "nowrap", "class", "labelcell");
T("IP Address");
E();
TD("nowrap", "nowrap");
B("input", "type", "text", "name", ".input.ip",
"title", "[1-254].[1-254].[1-254].[1-254]");
E();
E();
TD("nowrap", "nowrap", "class", "labelcell");
T("Status");
E();
TD("nowrap", "nowrap");
B("select", "name", ".input.status");
T("<option value='' selected>Any</option>" +
"<option value='up'>Up</option>" +
"<option value='down'>Down</option>");
E();
E();
E();
E();
B("div", "class", "formoptions");
T("Number of results per page:&nbsp;");
B("select", "name", ".input.page-size");
T("<option value='5'>5</option>" +
"<option selected value='10'>10</option>" +
"<option value='25'>25</option>" +
"<option value='50'>50</option>" +
"<option value='100'>100</option>" +
"<option value='1000'>1000</option>");
E();
T("&nbsp;");
B("input", "type", "submit", "class", "button",
"name", "Search", "value", "Search"); E();
T("&nbsp;");
B("input", "type", "reset", "class", "button",
"name", "Reset", "value", "Reset"); E();
E();
E();
out = toString();
C();
}
out = ArciHelper.nscHead + out + ArciHelper.nscTail;
var x = document.getElementById("search-container");
if (x) {
x.innerHTML = out;
WebUtil.sortOptions(document.getElementsByName(".input.apgroup")[0]);
}
this.getSearchTable();
return;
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
this.search = function() {
var url = "./monitor.am.html";
var t = this.getSearchTable();
var f = this.getSearchForm();
var x = null;
var err = "";
var args = "mode=" + this.mode;
if ((x = t._o_iget("apgroup")) && x != "any" )
args += "&apgroup=" + escape(x);
if ((x = t._o_iget("name")) && x.length > 0)
args += "&name=" + escape(x);
if ((x = t._o_iget("ip")) && x.length > 0)
args += "&ip=" + escape(x);
args += "&status=" + escape(t._o_iget("status"));
if (this.srt.groupBy)
args += "&group-by=" + escape(this.srt.groupBy);
if (f.elements[".input.page-size"])
args += "&page-size=" + f.elements[".input.page-size"].value;
args += "&sort-criteria=" +
escape(SrchH.scToString(this.srt.sc));
if (err.length > 0) {
alert(err);
return false;
}
window.location = url + "?" + args;
return false;
}
this.reset = function() {
this.sc["name"] ="";
this.sc["ip"] ="";
this.genSearchTable();
}
this.realSearch = function() {
var t = this.getSearchTable();
var f = this.getSearchForm();
var x = null;
var args = "opcode=wlm-search&class=amii";
args += "&start=" + this.sc["start"] +
"&page-size=" + this.sc["page-size"];
if ((x = t._o_iget("apgroup")) && x != "any" )
args += "&apgroup=" + escape(x);
if ((x = t._o_iget("name")) && x.length > 0)
args += "&name=" + escape(x);
if ((x = t._o_iget("ip")) && x.length > 0)
args += "&ip=" + escape(x);
if ((x = t._o_iget("status")) && x.length > 0)
args += "&status=" + escape(x);
args += "&sort-criteria=" + escape(SrchH.scToString(this.srt.sc));
if(this.ipsec)
args += "&type=strams";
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
case "am":
sr.ams[sr.ams.length] = o = new WlmAM();
WlmHelper.amParseDom(o, i);
if (o.phyType)
{
if (o.phyType == "80211g")
{
o.bgmac = o.mac;
}
else
{
o.amac = o.mac;
}
}
break;
}
}
var out = null;
with (HtmlHS) {
C();
B("div", "class", "containerheader");
T("<h3>Air Monitor Search Result</h3>" +
"<a class='searchagain' href=\"javascript:void(" +
"ArciHelper.toggleSearch())\">" +
"<span id='toggle-search-link' " +
"name='toggle-search-link'>" +
"Search</span></a>");
E();
out = toString();
C();
}
with (this.srt) {
clear();
out += titleRow(null) +
header("search-result-table") +
headerRow();
if (sr.ams == null || sr.ams.length <= 0)
out += emptyRow();
else
out += dataRows(sr.ams) +
pageLinksRow(sr.start, this.pageSizes, sr.pageSize,
sr.length, sr.total, 4);
out += footer();
}
if (false && sr.ams && sr.ams.length > 0) {
with (HtmlHS) {
C();
B("div", "class", "formoptions");
B("input", "type", "button", "class", "button",
"value", "Overview",
"onclick", "ASH.cmdDoCmd(this, 'overview')"); E();
T("&nbsp;");
B("input", "type", "button", "class", "button",
"value", "Channel",
"onclick", "ASH.cmdDoCmd(this, 'channel')"); E();
T("&nbsp;");
B("input", "type", "button", "class", "button",
"value", "APs",
"onclick", "ASH.cmdDoCmd(this, 'aps')"); E();
T("&nbsp;");
B("input", "type", "button", "class", "button",
"value", "Clients",
"onclick", "ASH.cmdDoCmd(this, 'stas')"); E();
T("&nbsp;");
B("input", "type", "button", "class", "button",
"value", "Packet Capture",
"onclick", "ASH.cmdDoCmd(this, 'pcap')"); E();
E();
out += toString();
C();
}
}
out = ArciHelper.nscHead + out + ArciHelper.nscTail;
var x = document.getElementById("display-area");
x.innerHTML = out;
this.getSearchResultTable();
return true;
}
this.cmdStatus = function(x) {
var t = this.getSearchResultTable();
var xs = t._o_getSelected();
var objs = new Array();
for (var i = 0; xs && i < xs.length; i++) {
var v = t.rows[xs[i]].getAttribute("ip");
if (v && v.length > 0)
objs[objs.length] = v;
}
if (objs.length != 1) {
alert("You should select an Air Monitor to see status.");
return;
}
var url = window.location.pathname + "?mode=am-overview&am-ip=" +
objs[0];
window.location = url;
}
this.cmdDoCmd = function(x, op) {
var t = this.getSearchResultTable();
var xs = t._o_getSelected();
var objs = new Array();
for (var i = 0; xs && i < xs.length; i++) {
var v = t.rows[xs[i]].getAttribute("ip");
if (v && v.length > 0)
objs[objs.length] = v;
}
if (objs.length != 1) {
var name = "";
switch (op) {
case "overview": name = "overview"; break;
case "channel": name = "channel"; break;
case "aps": name = "APs"; break;
case "stas": name = "clients"; break;
case "pcap": name = "packet capture sessions"; break;
}
alert("You should select an Air Monitor to see " + name + ".");
return;
}
var url = window.location.pathname;
switch (op) {
case "overview":
url += "?mode=am-overview&am-ip=" + objs[0]; break;
case "channel":
url += "?mode=am-channel&am-ip=" + objs[0]; break;
case "aps":
url += "?mode=am-aps&am-ip=" + objs[0]; break;
case "stas":
url += "?mode=am-stas&am-ip=" + objs[0]; break;
case "pcap":
url += "?mode=am-pcaps&am-ip=" + objs[0]; break;
}
window.location = url;
}
this.init = function(q) {
this.mode = "ams";
this.genSearchTable();
this.ipsec = ("strams"==q.getValue("mode"))? true: false;
var f = this.getSearchForm();
var t = this.getSearchTable();
var x = null;
for (var i = 0; i < q.nvs.length; i += 2) {
var n = q.nvs[i], v = q.nvs[i + 1];
if (n == "start" || n == "page-size" || n == "mode" ||
n == "group-by" || n == "sort-criteria")
;
else if (n == "status") {
if (v == null) v = "";
t._o_iset(n, v);
this.sc[n] = v;
}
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
if ((x = q.getValue("group-by")) != null)
this.srt.groupBy = x;
if (this.srt && (x = q.getValue("sort-criteria")) != null)
SrchH.scFromString(this.srt.sc, x);
this.realSearch();
ArciHelper.setTitleII("Monitoring", "All Air Monitors");
ArciHelper.setGlobalNavListII("Monitoring");
MonitorCommon.setNavTree("All Air Monitors", null, true);
if (window.history.length > 1)
ArciHelper.setTopPageButtons(
"&laquo; Back", "javascript:void(window.history.back())");
}
}
var ASH = new AmSearchHelper();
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
this.igenChannelBandwidth = function(id, xml) {
if (xml == null) xml = "<graph></graph>";
var w = 400, l = 297;
var swf = "/graphs/FC2Column2D.swf?dataXML=" + escape(xml);
var out = null;
if (JsxwUserAgent.isIE()) {
out = "<div id='flash_warning' name='flash_warning'>" +
"Macromedia Flash ActiveX control is required. " +
"You can download and install it from <a href='" +
this.flashCodeBase + "'>" + this.flashCodeBase +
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
this.flashCodeBase + "'>" + this.flashCodeBase + "." +
"</object>";
}
else {
out = "<div name='flash_warning'>" +
"Macromedia Flash Plugin is required. " +
"You can download and install it from <a href='" +
this.flashCodeBase + "'>" + this.flashCodeBase +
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
this.genChannelBandwidths = function() {
var w = 400, l = 297;
var swf = "/graphs/FC2Column2D.swf?dataXML=" +
HtmlHS.esc("<graph></graph>");
var out = "<table border='0'><tr>" +
"<td id='am-channel-list-overview-bg-container'>" +
this.igenChannelBandwidth("am-channel-list-overview-bg") +
"</td>" +
"<td id='am-channel-list-overview-a-container'>" +
this.igenChannelBandwidth("am-channel-list-overview-a") +
"</td></tr></table>";
out = ArciHelper.nscHead +
"<div class='containerheader'>" +
"<h3>Channel Bandwidths (kbps)</h3>" +
"</div>" +
out +
ArciHelper.nscTail;
return out;
}
this.genChannelBandwidthsData = function(rds) {
var url = window.location.pathname + "?mode=am-channel" +
"&am-ip=" + AMH.amip + "&channel=";
var bgActive = false, aActive = false;
for (var i = 0; i < WlmHelper.gChannels.length; i++) {
var ch = WlmHelper.gChannels[i];
var v = rds[ch] == null ? 0 : rds[ch].frBwidth;
if (v > 0) {
bgActive = true;
break;
}
}
for (var i = 0; i < WlmHelper.aChannels.length; i++) {
var ch = WlmHelper.aChannels[i];
var v = rds[ch] == null ? 0 : rds[ch].frBwidth;
if (v > 0) {
aActive = true;
break;
}
}
var r = new Object();
r.bgXml = null;
r.aXml = null;
r.bgXml = "<graph animation='0' bgcolor='FFFFFF'" +
" xaxisname='' yaxisname=''" +
(bgActive ? "" : " yaxismaxvalue='54000'") +
" caption='802.11b/g Channel Bandwidths (kbps)'" +
" showhovercap='1' showgridbg='0' shownames='1' showvalues='1'" +
" numdivlines='4' canvasbgcolor='ACBB99' gridbgcolor='DEDEBE'" +
" hovercapbg='DEDEBE' hovercapborder='889E6D'" +
" divlinecolor='889E6D' showcanvas='0' baseFontSize='12'>";
r.aXml = "<graph animation='0' bgcolor='FFFFFF'" +
" xaxisname='' yaxisname=''" +
(aActive ? "" : " yaxismaxvalue='54000'") +
" caption='802.11a Channel Bandwidths (kbps)'" +
" showhovercap='1' showgridbg='0' shownames='1' showvalues='1'" +
" numdivlines='4' canvasbgcolor='ACBB99' gridbgcolor='DEDEBE'" +
" hovercapbg='DEDEBE' hovercapborder='889E6D'" +
" divlinecolor='889E6D' showcanvas='0' baseFontSize='12'>";
for (var i = 0; i < WlmHelper.gChannels.length; i++) {
var ch = WlmHelper.gChannels[i];
var v = rds[ch] == null ? 0 : rds[ch].frBwidth;
var c = ChannelColors.getColorInHex(ch);
r.bgXml += "<set name='" + ch + "' value='" + v + "'" +
" color='" + c + "' showName='1'" +
" link=\"" + url + ch + "\"/>";
}
for (var i = 0; i < WlmHelper.aChannels.length; i++) {
var ch = WlmHelper.aChannels[i];
var v = rds[ch] == null ? 0 : rds[ch].frBwidth;
var c = ChannelColors.getColorInHex(ch);
r.aXml += "<set name='" + ch + "' value='" + v + "'" +
" color='" + c + "' showName='1'" +
" link=\"" + url + ch + "\"/>";
}
r.bgXml += "</graph>";
r.aXml += "</graph>";
return r;
}
this.igenChannelStatsLine = function(id, xml) {
if (xml == null) xml = "<graph></graph>";
var w = 400, l = 297;
var lineSwf = "/graphs/FC2MSLine.swf?showLegend=0&dataXML=" +
escape(xml);
var out;
if (JsxwUserAgent.isIE()) {
out = "<div id='flash_warning' name='flash_warning'>" +
"Macromedia Flash ActiveX control is required. " +
"You can download and install it from <a href='" +
this.flashCodeBase + "'>" + this.flashCodeBase +
"</a>.<p></div>";
out += "<object " +
"classid='clsid:D27CDB6E-AE6D-11cf-96B8-444553540000' " +
"codebase='" + this.flashCodeBase + "' " +
"width='" + w + "' height='" + l + "' " +
"id='" + id + "' align='TL'>" +
"<param name='movie' value='" + lineSwf + "'></param>" +
"<param name='quality' value='high'></param>" +
"<param name='bgcolor' value='#FFFFFF'></param>" +
"</object>";
}
else {
out = "<div name='flash_warning'>" +
"Macromedia Flash Plugin is required. " +
"You can download and install it from <a href='" +
this.flashCodeBase + "'>" + this.flashCodeBase +
"</a>.<p></div>";
out += "<embed src='" + lineSwf + "' " +
"width='" + w + "' height='" + l + "' " +
"name='" + id + "' " + "id='" + id + "' " +
"align='TL' type='application/x-shockwave-flash' " +
"pluginspage='" + this.flashCodeBase + "'>" +
"</embed>";
}
return out;
}
this.igenChannelStatsPie = function(id, xml) {
if (xml == null) xml = "<graph></graph>";
var w = 400, l = 297;
var pieSwf = "/graphs/FC2Pie3D.swf?showLegend=0&pieOriginX=300&" +
"xRadius=150&dataXML=" + escape(xml);
var out;
if (JsxwUserAgent.isIE()) {
out = "<div id='flash_warning' name='flash_warning'>" +
"Macromedia Flash ActiveX control is required. " +
"You can download and install it from <a href='" +
this.flashCodeBase + "'>" + this.flashCodeBase +
"</a>.<p></div>";
out += "<object " +
"classid='clsid:D27CDB6E-AE6D-11cf-96B8-444553540000' " +
"codebase='" + this.flashCodeBase + "' " +
"width='" + w + "' height='" + l + "' " +
"id='" + id + "' align='TL'>" +
"<param name='movie' value='" + pieSwf + "'></param>" +
"<param name='quality' value='high'></param>" +
"<param name='bgcolor' value='#FFFFFF'></param>" +
"</object>";
}
else {
out = "<div name='flash_warning'>" +
"Macromedia Flash Plugin is required. " +
"You can download and install it from <a href='" +
this.flashCodeBase + "'>" + this.flashCodeBase +
"</a>.<p></div>";
out += "<embed src='" + pieSwf + "' " +
"width='" + w + "' height='" + l + "' " +
"name='" + id + "' " + "id='" + id + "' " +
"align='TL' type='application/x-shockwave-flash' " +
"pluginspage='" + this.flashCodeBase + "'>" +
"</embed>";
}
return out;
}
this.genChannelStats = function() {
var lineSelect = "Line Graph <select name='am-channel-line-graph-select' id='am-channel-line-graph-select'" +
" onchange='AMH.onGraphTypeChange(this)'>" +
"<option value='fr' selected>Aggregate Statistics (%)</option>" +
"<option value='frs-pkt'>Packet Rate Distribution</option>" +
"<option value='bwidth'>Bandwidth (kbps)</option>" +
"<option value='rs-pkt'>Raw Counters</option>" +
"<option value='fts-pkt'>802.11 Packet Type Distribution</option>" +
"<option value='dats-pkt'>802.11 Data Packet Distribution: Packets</option>" +
"<option value='dats-byte'>802.11 Data Packet Distribution: Bytes</option>" +
"<option value='fsps'>Packet Size Distribution</option>" +
"</select>";
var pieSelect = "Pie Chart <select name='am-channel-pie-chart-select' id='am-channel-pie-chart-select'" +
" onchange='AMH.onGraphTypeChange(this)'>" +
"<option value='frs-pkt' selected>Packet Rate Distribution</option>" +
"<option value='fts-pkt'>802.11 Packet Type Distribution</option>" +
"<option value='dats-pkt'>802.11 Data Packet Distribution: Packets</option>" +
"<option value='dats-byte'>802.11 Data Packet Distribution: Bytes</option>" +
"<option value='fsps'>Packet Size Distribution</option>" +
"<option value='ht-rates-pkt'>HT Rates Data Packet Distribution</option>" +
"<option value='ht-rates-byte'>HT Rates Packet Size Distribution</option>" +
"</select>";
var out = "<table border='0'><tr><td align='center'>" +
lineSelect + "<br>" +
"<div id='am-channel-line-graph-container'>" +
this.igenChannelStatsLine("am-channel-line-graph") +
"</div><div id='am-channel-line-graph-legend'></div>" +
"</td><td align='center'>" +
pieSelect + "<br>" +
"<div id='am-channel-pie-chart-container'>" +
this.igenChannelStatsPie("am-channel-pie-chart") +
"</div><div id='am-channel-pie-chart-legend'></div>" +
"</td></tr></table>";
out = ArciHelper.nscHead +
"<div class='containerheader'>" +
"<h3>Statistics</h3>" +
"</div>" +
out +
ArciHelper.nscTail;
return out;
}
this.resetChannelStats = function() {
var x = document.getElementById("am-channel-line-graph-container");
x.innerHTML = this.igenChannelStatsLine();
var x = document.getElementById("am-channel-pie-chart-container");
x.innerHTML = this.igenChannelStatsPie();
}
this.igenApStaStatsLine = function(id, xml) {
if (xml == null) xml = "<graph></graph>";
var w = 400, l = 297;
var swf = "/graphs/FC2MSLine.swf?showLegend=0&dataXML=" +
escape(xml);
var out;
if (JsxwUserAgent.isIE()) {
out = "<div id='flash_warning' name='flash_warning'>" +
"Macromedia Flash ActiveX control is required. " +
"You can download and install it from <a href='" +
this.flashCodeBase + "'>" + this.flashCodeBase +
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
this.flashCodeBase + "'>" + this.flashCodeBase +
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
this.flashCodeBase + "'>" + this.flashCodeBase +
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
this.flashCodeBase + "'>" + this.flashCodeBase +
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
this.genApStaStats = function() {
var lineSelect = "Line Graph <select name='am-ap-sta-line-graph-select' id='am-ap-sta-line-graph-select'" +
" onchange='AMH.onGraphTypeChange(this)'>" +
"<option value='fr'>Aggregate Statistics (%)</option>" +
"<option value='rssi' selected>RSSI</option>" +
"<option value='frs-pkt'>Packet Rate Distribution</option>" +
"<option value='bwidth'>Bandwidth (kbps)</option>" +
"<option value='rs-pkt'>Raw Counters</option>" +
"<option value='fts-pkt'>802.11 Packet Type Distribution</option>" +
"<option value='dats-pkt'>802.11 Data Packet Distribution: Packets</option>" +
"<option value='dats-byte'>802.11 Data Packet Distribution: Bytes</option>" +
"<option value='fsps'>Packet Size Distribution</option>" +
"</select>";
var pieSelect = "Pie Chart <select name='am-ap-sta-pie-chart-select' id='am-ap-sta-pie-chart-select'" +
" onchange='AMH.onGraphTypeChange(this)'>" +
"<option value='frs-pkt' selected>Packet Rate Distribution</option>" +
"<option value='fts-pkt'>802.11 Packet Type Distribution</option>" +
"<option value='dats-pkt'>802.11 Data Packet Distribution: Packets</option>" +
"<option value='dats-byte'>802.11 Data Packet Distribution: Bytes</option>" +
"<option value='fsps'>Packet Size Distribution</option>" +
"<option value='ht-tx-pkt'>HT Tx Data Packet Distribution</option>" +
"<option value='ht-tx-byte'>HT Tx Packet Size Distribution</option>" +
"<option value='ht-rx-pkt'>HT Rx Data Packet Distribution</option>" +
"<option value='ht-rx-byte'>HT Rx Packet Size Distribution</option>" +
"</select>";
var out = "<table border='0'><tr><td align='center'>" +
lineSelect + "<br>" +
"<div id='am-ap-sta-line-graph-container'>" +
this.igenApStaStatsLine("am-ap-sta-line-graph") +
"</div>" +
"<div id='am-ap-sta-line-graph-legend'></div>" +
"</td><td align='center'>" +
pieSelect + "<br>" +
"<div id='am-ap-sta-pie-chart-container'>" +
this.igenApStaStatsPie("am-ap-sta-pie-chart") +
"</div>" +
"<div id='am-ap-sta-pie-chart-legend'></div>" +
"</td></tr></table>";
out = ArciHelper.nscHead +
"<div class='containerheader'>" +
"<h3>Statistics</h3>" +
"</div>" +
out +
ArciHelper.nscTail;
return out;
}
this.genApWCStats = function() {
var lineSelect = "Line Graph <select name='am-wc-line-graph-select' id='am-wc-line-graph-select'"
+ " onchange='AMH.onGraphTypeChange(this)'>"
+ "<option value='bwidth'>Bandwidth (kbps)</option>"
+ "<option value='wc-rs-pkt' selected>Raw Counters: Packets</option>"
+ "<option value='wc-rs-byte'>Raw Counters: Bytes</option>"
+ "</select>";
var out = "<table border='0'><tr><td align='center'>" + lineSelect + "<br><div id='am-wc-line-graph-container'>"
+ this.igenApStaStatsLine("am-wc-line-graph") + "</div><div id='am-wc-line-graph-legend'></div></td>"
+ "</tr></table>";
out = ArciHelper.nscHead + "<div class='containerheader'><h3>Statistics</h3></div>" + out + ArciHelper.nscTail;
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
function AirMonitorHelper() {
this.mode = null;
this.srt = null;
this.am = new WlmAmAm();
this.amip = null;
this.channel = 1;
this.apBssid = null;
this.staMac = null;
this.pcapMac = null;
this.channelLineGraphType = "fr";
this.channelPieChartType = "frs-pkt";
this.apStaLineGraphType = "rssi";
this.apStaPieChartType = "frs-pkt";
this.amChA=new Array(34, 36, 38, 40, 42, 44, 46, 48, 52, 56, 60, 64, 100, 104, 108, 112, 116, 120, 124, 128, 132, 136, 140, 149, 153, 157, 161, 165);
this.amChG=new Array(1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14);
this.rdq = null;
this.timerId = -1;
this.toggleStat = function(id) {
var t = document.getElementById(id);
if (!t) return;
for (var x = t.parentNode.firstChild; x; x = x.nextSibling) {
if (x.tagName && x.tagName.toUpperCase() == "DIV")
break;
}
if (!x) return;
var xs = x.getElementsByTagName("IMG");
if (xs && xs.length > 0) x = xs[0];
else return;
if (t.style.display == "none") {
t.style.display = "";
x.src = "/images/contract.gif";
}
else {
t.style.display = "none";
x.src = "/images/expand.gif";
}
}
this.saveAmStatus = function(am) {
var o = new Object();
o.gScan = am.gScan;
o.gChannel = am.gChannel;
o.gTask = am.gTask;
o.aScan = am.aScan;
o.aChannel = am.aChannel;
o.aTask = am.aTask;
return o;
}
this.warnScanning = function(as) {
var msg = "", modeFrom = null, modeTo = null;
modeFrom = modeTo = null;
if (this.am.gType == "Air Monitor") {
if (as.gScan != this.am.gScan ||
!this.am.gScan && as.gChannel != this.am.gChannel) {
if (this.am.gScan)
modeTo = "scan mode";
else if (this.am.gTask == "pcap")
modeTo = "packet capture mode on channel " +
this.am.gChannel;
else
modeTo = "tuned mode on channel " + this.am.gChannel;
if (as.gScan)
modeFrom = "scan mode";
else if (as.gTask == "pcap")
modeFrom = "packet capture mode on channel " +
as.gChannel;
else
modeFrom = "tuned mode on channel " + as.gChannel;
}
}
if (modeFrom && modeTo)
msg += this.am.gPhyType + " radio changed to " + modeTo +
" from " + modeFrom + ".";
modeFrom = modeTo = null;
if (this.am.aType == "Air Monitor") {
if (as.aScan != this.am.aScan ||
!this.am.aScan && as.aChannel != this.am.aChannel) {
if (this.am.aScan)
modeTo = "scan mode";
else if (this.am.aTask == "pcap")
modeTo = "packet capture mode on channel " +
this.am.aChannel;
else
modeTo = "tuned mode on channel " + this.am.aChannel;
if (as.aScan)
modeFrom = "scan mode";
else if (as.aTask == "pcap")
modeFrom = "packet capture mode on channel " +
as.aChannel;
else
modeFrom = "tuned mode on channel " + as.aChannel;
}
}
if (modeFrom && modeTo) {
if (msg.length > 0) msg += "<br>";
msg += this.am.aPhyType + " radio changed to " + modeTo +
" from " + modeFrom + ".";
}
var x = document.getElementById("warning-message");
if (x) {
if (msg.length > 0) {
x.innerHTML = msg;
x.style.display = "";
}
else {
x.innerHTML = "&nbsp;"
x.style.display = "none";
}
}
}
this.hidePRS = function(phy) {
var s = document.getElementById("am-channel-raw-data-frs");
var t = document.getElementById("am-ap-sta-raw-data-frs");
var ns, nt, nr;
ns = s ? s.rows.length : 0;
nt = t ? t.rows.length : 0
nr = ns > nt ? ns : nt;
var cs = null;
switch (phy) {
case "802.11a":
cs = new Array(1, 2, 3, 4);
break;
case "802.11b":
cs = new Array(5, 6, 7, 8, 9, 10, 11, 12);
break;
case "802.11g":
cs = null;
break;
}
if (!cs) return;
for (var i = 0; i < nr; i++) {
var sr = s && s.rows.length > i ? s.rows[i] : null;
var tr = t && t.rows.length > i ? t.rows[i] : null;
for (var j = 0; j < cs.length; j++) {
if (sr && sr.cells[cs[j]])
sr.cells[cs[j]].style.display = "none";
if (tr && tr.cells[cs[j]])
tr.cells[cs[j]].style.display = "none";
}
}
}
this.initOverview = function() {
var out = WlmHelper.getTemplate("am-details-i") +
WlmHelper.getTemplate("am-details-ii") +
WlmFCH.genChannelBandwidths();
var x = document.getElementById("display-area");
x.innerHTML = out;
var x = document.getElementById("am-refresh-data-type-container");
if (x) x.style.display = "none";
}
this.doOverview = function() {
var ti = document.getElementById("am-details-i");
var tii = document.getElementById("am-details-ii");
if (!ti || !tii) return;
JsxwTableHelper.init(ti);
JsxwTableHelper.init(tii);
var err = "";
var r = WmsHelper.doCliII("show ap monitor debug status ip-addr \"" + this.amip + "\"");
if (r == null || r.status != "ok") {
err += r.result + "\n";
alert(err);
return;
}
var cts = WmsHelper.parseCliTable(r.result);
WlmHelper.amamParse(this.am, cts);
var oas = this.saveAmStatus(this.am);
var cmds = new Array();
var ix = 0;
if (WmsPermissions.canRW("am")) {
if (this.am.gType == "Air Monitor" && this.am.gBssid) {
cmds[ix++] = "exit $ am scan \"" + this.amip + "\" 0 bssid \"" +
this.am.gBssid + "\"";
}
if (this.am.aType == "Air Monitor" && this.am.aBssid) {
cmds[ix++] = "exit $ am scan \"" + this.amip + "\" 0 bssid \"" +
this.am.aBssid + "\"";
}
}
cmds[ix++] = "show ap monitor debug status ip-addr \"" + this.amip + "\"";
cmds[ix++] = "show ap arm rf-summary ip-addr \"" + this.amip + "\"";
var r = WmsHelper.doCli(cmds);
var err = "", en = 0;
for (var i = 0; i < r.length; i++) {
if (r[i].status != "ok") {
if (en++ < 10)
err += r[i].result + "\n";
}
}
if (err.length > 0) {
alert(err);
}
var cts = null, crds = null;
ix = 0;
if (WmsPermissions.canRW("am")) {
if (this.am.gType == "Air Monitor" && this.am.gBssid) ix++;
if (this.am.aType == "Air Monitor" && this.am.aBssid) ix++;
}
if (r[ix].status == "ok") {
var cts = WmsHelper.parseCliTable(r[ix].result);
WlmHelper.amamParse(this.am, cts);
}
ix++;
if (r[ix].status == "ok") {
cts = WmsHelper.parseCliTable(r[ix].result);
crds = WlmHelper.rfSummaryParse(cts);
}
ix++;
if (this.am.gBssid) {
ti._o_iset("g-phy-type", this.am.gPhyType);
ti._o_iset("g-bssid", this.am.gBssid);
ti._o_iset("g-scan", this.am.gScan ? "Yes" : "No");
ti._o_iset("g-monitor", this.am.gMonitor ? "Yes" : "No");
ti._o_iset("g-type", this.am.gType);
ti._o_iset("g-task", this.am.gTask);
ti._o_iset("g-channel", this.am.gChannel);
ti._o_iset("g-packets", this.am.gPkts);
}
if (this.am.aBssid) {
ti._o_iset("a-phy-type", this.am.aPhyType);
ti._o_iset("a-bssid", this.am.aBssid);
ti._o_iset("a-scan", this.am.aScan ? "Yes" : "No");
ti._o_iset("a-monitor", this.am.aMonitor ? "Yes" : "No");
ti._o_iset("a-type", this.am.aType);
ti._o_iset("a-task", this.am.aTask);
ti._o_iset("a-channel", this.am.aChannel);
ti._o_iset("a-packets", this.am.aPkts);
}
if (this.am.gBssid != null && this.am.gPhyType == "802.11a+b/g") {
if (ti.rows.length > 2)
ti.rows[2].style.display = "none";
}
tii._o_iset("mac", this.am.wiredMac);
tii._o_iset("ip", this.am.wiredIp);
tii._o_iset("status", this.am.wiredStatus ? "Up" : "Down");
tii._o_iset("pkts", this.am.wiredPkts);
tii._o_iset("strap", this.am.strap);
var r = WlmFCH.genChannelBandwidthsData(crds);
if (WlmFCH.brf) {
WlmFCH.lazyUpdate("am-channel-list-overview-bg", r.bgXml);
WlmFCH.lazyUpdate("am-channel-list-overview-a", r.aXml);
}
else {
var aid = "am-channel-list-overview-a";
var bid = "am-channel-list-overview-bg";
var x = document.getElementById(aid + "-container");
x.innerHTML = WlmFCH.igenChannelBandwidth(aid, r.aXml);
x = document.getElementById(bid + "-container");
x.innerHTML = WlmFCH.igenChannelBandwidth(bid, r.bgXml);
}
ArciHelper.setTitleII("Monitoring", "Air Monitor: " + this.amip,
"Overview");
ArciHelper.setGlobalNavListII(null);
MonitorCommon.setNavTree("Air Monitors", null, true);
if (window.history.length > 1)
ArciHelper.setTopPageButtons(
"&laquo; Back", "javascript:void(window.history.back())");
this.warnScanning(oas);
}
this.isAChannel = function(ch) {
for (var i = 0; i < WlmHelper.aChannels.length; i++) {
if (ch == WlmHelper.aChannels[i]) {
return true;
}
}
return false;
}
this.isGChannel = function(ch) {
for (var i = 0; i < WlmHelper.gChannels.length; i++) {
if (ch == WlmHelper.gChannels[i]) {
return true;
}
}
return false;
}
this.initChannel = function() {
var out = WlmHelper.getTemplate("am-channel-details") +
WlmFCH.genChannelStats() +
WlmHelper.getTemplate("am-channel-raw-data-fr") +
WlmHelper.getTemplate("am-channel-raw-data-rs") +
WlmHelper.getTemplate("am-channel-raw-data-fts") +
WlmHelper.getTemplate("am-channel-raw-data-dats") +
WlmHelper.getTemplate("am-channel-raw-data-fsps") +
WlmHelper.getTemplate("am-channel-raw-data-frs") +
WlmHelper.getTemplate("am-channel-raw-data-htrates");
var x = document.getElementById("display-area");
x.innerHTML = out;
var lineVm = document.getElementsByName("am-channel-line-graph-select")[0];
var pieVm  = document.getElementsByName("am-channel-pie-chart-select")[0];
WebUtil.sortOptions(lineVm);
WebUtil.sortOptions(pieVm);
ArciHelper.setTitleII("Monitoring", "Air Monitor: " + this.amip,
"Channel " + this.channel);
ArciHelper.setGlobalNavListII(null);
MonitorCommon.setNavTree("Air Monitors", null, true);
if (window.history.length > 1)
ArciHelper.setTopPageButtons(
"&laquo; Back", "javascript:void(window.history.back())");
}
this.doChannel = function() {
var err = "";
var r = WmsHelper.doCliII("show ap monitor debug status ip-addr \"" + this.amip + "\"");
if (r == null || r.status != "ok") {
err += r.result + "\n";
alert(err);
return;
}
var cts = WmsHelper.parseCliTable(r.result);
WlmHelper.amamParse(this.am, cts);
var oas = this.saveAmStatus(this.am);
var cmds = new Array();
var ix = 0;
var isa = this.isAChannel(this.channel);
if (this.am.gBssid && this.am.gPhyType == "802.11a+b/g")
isa = false;
cmds[ix++] = "show ap monitor channel ip-addr \"" + this.amip + "\" " +
this.channel + " verbose";
cmds[ix++] = "show ap monitor ap-list ip-addr \"" + this.amip + "\"" +
" channel " + this.channel + " page 1 start 0 limit 1";
cmds[ix++] = "show ap monitor client-list ip-addr \"" + this.amip + "\"" +
" channel " + this.channel + " page 1 start 0 limit 1";
cmds[ix++] = "show ap monitor debug status ip-addr \"" + this.amip + "\"";
var r = WmsHelper.doCli(cmds);
var err = "", en = 0;
for (var i = 0; i < r.length; i++) {
if (r[i].status != "ok") {
if (en++ < 10)
err += r[i].result + "\n";
}
}
if (err.length > 0) {
alert(err);
}
var cts, cds, rd = new WlmRealtimeData();
var naps = 0, nstas = 0;
ix = 0;
if (r[ix].status == "ok") {
cts = WmsHelper.parseCliTable(r[ix].result);
cds = WmsHelper.parseCliData(r[ix].result);
WlmHelper.rdParse(rd, cts, cds);
}
ix++;
if (r[ix].status == "ok") {
cds = WmsHelper.parseCliData(r[ix].result);
naps = parseInt(cds["Total"]);
}
ix++;
if (r[ix].status == "ok") {
cds = WmsHelper.parseCliData(r[ix].result);
nstas = parseInt(cds["Total"]);
}
ix++;
if (r[ix].status == "ok") {
var cts = WmsHelper.parseCliTable(r[ix].result);
WlmHelper.amamParse(this.am, cts);
}
ix++;
var t = document.getElementById("am-channel-details");
if (t) {
JsxwTableHelper.init(t);
t._o_iset("naps",
"<a href='" + window.location.pathname +
"?mode=am-aps&am-ip=" + this.amip + "&channel=" +
this.channel + "'>" +
+ naps + "</a>");
t._o_iset("nstas",
"<a href='" + window.location.pathname +
"?mode=am-stas&am-ip=" + this.amip + "&channel=" +
this.channel + "'>" +
+ nstas + "</a>");
var sc = document.getElementById(
"am-channel-select-container");
var sco = "<select name='.input.channel' " +
"onChange='AMH.onChannelChange(this)'>";
if (this.am.gBssid) {
var gChannel = parseInt(this.am.gChannel);
if (this.am.gType != "Air Monitor") {
if(gChannel > 0) {
sco += "<option value='" + this.am.gChannel + "'>" +
this.am.gChannel + " b/g</option>";
}
}
else {
for (var i = 0; i < this.amChG.length; i++) {
var ch = this.amChG[i];
sco += "<option value='" + ch + "'>" +
ch + " b/g</option>";
}
if (this.am.gPhyType == "802.11a+b/g") {
for (var i = 0; i < this.amChA.length; i++) {
var ch = this.amChA[i];
sco += "<option value='" + ch + "'>" +
ch + " a</option>";
}
}
}
}
if (this.am.aBssid) {
var aChannel = parseInt(this.am.aChannel);
if (this.am.aType != "Air Monitor") {
if(aChannel > 0) {
sco += "<option value='" + this.am.aChannel + "'>" +
this.am.aChannel + " a</option>";
}
}
else {
for (var i = 0; i < this.amChA.length; i++) {
var ch = this.amChA[i];
sco += "<option value='" + ch + "'>" +
ch + " a</option>";
}
}
}
sco += "</select>";
sc.innerHTML = sco;
t._o_iset("channel", this.channel);
}
if (!WmsPermissions.canWrite("am")) {
var pcb = document.getElementById(".input.pcb");
if (pcb) pcb.disabled = true;
}
this.rdq.add(rd);
var bRate = this.refreshIsRate();
rd = this.rdq.top(bRate);
if (AMH.isAChannel(this.channel))
this.rdq.phy = "a";
else
this.rdq.phy = "g";
var lineXml = this.rdq.getLineGraphData(
this.channelLineGraphType, true, bRate);
var pieXml = this.rdq.getPieChartData(
this.channelPieChartType, false, true, bRate);
{
var lo, lx;
lo = this.rdq.getLineGraphLegend(this.channelLineGraphType,
true);
lx = document.getElementById("am-channel-line-graph-legend");
lx.innerHTML =lo;
lo = this.rdq.getPieChartData(this.channelPieChartType, true,
true, bRate);
lx = document.getElementById("am-channel-pie-chart-legend");
lx.innerHTML =lo;
}
if (WlmFCH.brf) {
WlmFCH.lazyUpdate("am-channel-pie-chart", pieXml);
WlmFCH.lazyUpdate("am-channel-line-graph", lineXml);
}
else {
var lid = "am-channel-line-graph";
var pid = "am-channel-pie-chart";
var x = document.getElementById(pid + "-container");
x.innerHTML = WlmFCH.igenChannelStatsPie(pid, pieXml);
x = document.getElementById(lid + "-container");
x.innerHTML = WlmFCH.igenChannelStatsLine(lid, lineXml);
}
var ts = new Array();
ts[ts.length] = document.getElementById(
"am-channel-raw-data-fr");
ts[ts.length] = document.getElementById(
"am-channel-raw-data-rs");
ts[ts.length] = document.getElementById(
"am-channel-raw-data-fts");
ts[ts.length] = document.getElementById(
"am-channel-raw-data-dats");
ts[ts.length] = document.getElementById(
"am-channel-raw-data-fsps");
ts[ts.length] = document.getElementById(
"am-channel-raw-data-frs");
ts[ts.length] = document.getElementById(
"am-channel-raw-data-htrates");
for (var i = 0; i < ts.length; i++) {
t = ts[i];
if (!t) return;
JsxwTableHelper.init(t);
var l = t._o_iretrieveAll();
for (var j in l) {
var v = eval("rd." + j);
if (v != null) t._o_iset(l[j].panel, l[j].input, v);
}
if(ts[i].id == "am-channel-raw-data-htrates") {
this.addHtTableRow(rd);
}
}
this.hidePRS(isa ? "802.11a" : "802.11g");
this.warnScanning(oas);
}
this.addHtTableRow = function(rd) {
var vmdata = document.getElementById("htrates_displayArea");
var buf = "<table width='100%'><tbody>";
buf += "<th>Rates</th><th>Pkts</th><th>Bytes</th>";
for(var i=0; i<rd.ht_rates.length; i++) {
buf += "<tr><td>"+rd.ht_rates[i].rates+"</td><td>";
buf += rd.ht_rates[i].pkts+"</td><td>"+rd.ht_rates[i].bytes+"</td></tr>";
}
if(rd.ht_rates.length == 0)
buf += "<tr><td colspan='3'>None found</td></tr>";
buf += "</tbody></table>";
vmdata.innerHTML = buf;
}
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
case "am-wc-line-graph-select":
this.apStaLineGraphType = x.options[x.selectedIndex].value;
break;
}
this.refreshDo();
}
this.onDataTypeChange = function(x) {
this.refreshDo();
}
this.initApSta = function() {
var bap = this.mode == "am-ap";
var out = bap ? WlmHelper.getTemplate("am-ap-details") :
WlmHelper.getTemplate("am-sta-details");
out += WlmFCH.genApStaStats() +
WlmHelper.getTemplate("am-ap-sta-raw-data-fr") +
WlmHelper.getTemplate("am-ap-sta-raw-data-rssi") +
WlmHelper.getTemplate("am-ap-sta-raw-data-rs") +
WlmHelper.getTemplate("am-ap-sta-raw-data-fts") +
WlmHelper.getTemplate("am-ap-sta-raw-data-dats") +
WlmHelper.getTemplate("am-ap-sta-raw-data-fsps") +
WlmHelper.getTemplate("am-ap-sta-raw-data-frs") +
WlmHelper.getTemplate("am-ap-sta-raw-data-htrx") +
WlmHelper.getTemplate("am-ap-sta-raw-data-httx");
var x = document.getElementById("display-area");
x.innerHTML = out;
var pieVm  = document.getElementsByName("am-ap-sta-pie-chart-select")[0];
var lineVm = document.getElementsByName("am-ap-sta-line-graph-select")[0];
WebUtil.sortOptions(pieVm);
WebUtil.sortOptions(lineVm);
ArciHelper.setTitleII("Monitoring", "Air Monitor: " + this.amip,
bap ? "AP - " + this.bssid :
"Client - " + this.mac);
ArciHelper.setGlobalNavListII(null);
MonitorCommon.setNavTree("Air Monitors", null, true);
if (window.history.length > 1)
ArciHelper.setTopPageButtons(
"&laquo; Back", "javascript:void(window.history.back())");
}
this.doApSta = function() {
var bap = this.mode == "am-ap";
var err = "", en = 0;
var obj = null;
var cmds = new Array();
var ix = 0;
cmds[ix++] = "show ap monitor debug status ip-addr \"" + this.amip + "\"";
if (bap) {
cmds[ix++] = "show ap monitor ap-list ip-addr \"" + this.amip + "\" " +
" ap-bssid \"" + this.bssid + "\"";
cmds[ix++] = "arci oui " + this.bssid;
}
else {
cmds[ix++] = "show ap monitor client-list ip-addr \"" + this.amip + "\" " +
" mac \"" + this.mac + "\"";
cmds[ix++] = "arci oui " + this.mac;
}
var r = WmsHelper.doCli(cmds);
var err = "", en = 0;
for (var i = 0; i < r.length; i++) {
if (r[i].status != "ok") {
if (en++ < 10)
err += r[i].result + "\n";
}
}
if (err.length > 0) {
alert(err);
return;
}
ix = 0;
if (r[ix].status == "ok") {
var cts = WmsHelper.parseCliTable(r[ix].result);
WlmHelper.amamParse(this.am, cts);
}
ix++;
if (r[ix].status == "ok") {
var cts = WmsHelper.parseCliTable(r[ix].result);
if (bap) {
var aps = WlmHelper.amapParse(cts);
obj = aps && aps.length > 0 ? aps[0] : null;
}
else {
var stas = WlmHelper.amstaParse(cts);
obj = stas && stas.length > 0 ? stas[0] : null;
}
}
ix++;
var ouis = new Array();
if (r[ix].status == "ok") {
ouis = WmsHelper.parseCliData(r[ix].result);
}
ix++;
if( obj == null && bap && WebUtil.decodeUiValue(q.getValue("ea-ssid")) == "N/A" ) {
obj = {};
obj.at            = 0;
obj.bDos          = false;
obj.bPotential    = false;
obj.blb           = "N/A";
obj.bssid         = WebUtil.decodeUiValue(q.getValue("bssid"));
obj.channel       = "N/A";
obj.essid         = "N/A";
obj.it            = 0;
obj.mt            = 0;
obj.nBeacons      = 0;
obj.nstas         = 0;
obj.phyType       = "N/A";
obj.rapType       = null;
obj.tFirstSeen    = 0;
obj.tLastSeen     = 0;
obj.totalBeacons  = 0;
}
if (obj == null ) {
var name = bap ? "AP" : "client";
var msg = "Requested " + name + " is inactive!"
var x = document.getElementById("warning-message");
if (x) {
if (msg.length > 0) {
x.innerHTML = msg;
x.style.display = "";
}
else {
x.innerHTML = "&nbsp;"
x.style.display = "none";
}
}
return;
}
if (!bap && obj) {
var r = WmsHelper.doCliII("arci oui " + obj.bssid);
if (r && r.status == "ok") {
var cds = WmsHelper.parseCliData(r.result);
for (var x in cds)
ouis[x] = cds[x];
}
}
var oas = this.saveAmStatus(this.am);
var ch = obj ? obj.channel : -1;
var isa = this.isAChannel(ch), isg = this.isGChannel(ch);
ix = 0;
cmds.length = 0;
if (this.am.gBssid && this.am.gPhyType == "802.11a+b/g") {
isa = false;
isg = true;
}
if (WmsPermissions.canRW("am")) {
if (isg && this.am.gBssid) {
cmds[ix++] = "exit $ am scan \"" + this.amip + "\" " + ch +
" bssid \"" + this.am.gBssid + "\"";
}
if (isa && this.am.aBssid) {
cmds[ix++] = "exit $ am scan \"" + this.amip + "\" " + ch +
" bssid \"" + this.am.aBssid + "\"";
}
}
if (bap) {
cmds[ix++] = "show ap monitor stats ip-addr \"" +
this.amip + "\" mac \"" + this.bssid + "\" verbose";
} else {
cmds[ix++] = "show ap monitor stats ip-addr \"" +
this.amip + "\" mac \"" +
this.mac + "\" verbose";
}
if (bap) {
cmds[ix++] = "show ap monitor client-list ip-addr \""+this.amip+"\" ap-bssid \"" +
this.bssid + "\" page 100 limit 100";
}
cmds[ix++] = "show ap monitor debug status ip-addr \"" + this.amip + "\"";
var r = WmsHelper.doCli(cmds);
var err = "", en = 0;
for (var i = 0; i < r.length; i++) {
if (r[i].status != "ok") {
if (en++ < 10)
err += r[i].result + "\n";
}
}
if (err.length > 0) {
alert(err);
}
var cts, cds, rd = new WlmRealtimeData();
var stas = null, nStasStart = 0, nStasTotal = 0;
ix = 0;
if (WmsPermissions.canRW("am")) {
if (isg && this.am.gBssid) ix++;
if (isa && this.am.aBssid) ix++;
}
if (r[ix].status == "ok") {
var o = WlmHelper.prepareRdParse(r[ix].result);
WlmHelper.rdParse(rd, o.cts, o.cds);
}
ix++;
if (bap) {
if (r[ix].status == "ok") {
cts = WmsHelper.parseCliTable(r[ix].result);
cds = WmsHelper.parseCliData(r[ix].result);
stas = WlmHelper.amstaParse(cts);
nStasStart = parseInt(cds["Start"]);
nStasTotal = parseInt(cds["Total"]);
}
ix++;
}
if (r[ix].status == "ok") {
var cts = WmsHelper.parseCliTable(r[ix].result);
WlmHelper.amamParse(this.am, cts);
}
ix++;
if (bap) {
var t = document.getElementById("am-ap-details");
JsxwTableHelper.init(t);
if (obj.bPotential)
t._o_iset(
"type", "<a href='" + window.location.pathname +
"?mode=am-aps&am-ip=" + this.amip + "&rap-type=" +
"interfering" + "'>" +
ArciHelper.genApTypeIcon("interfering") +
"</a>");
else
t._o_iset(
"type", "<a href='" + window.location.pathname +
"?mode=am-aps&am-ip=" + this.amip + "&rap-type=" +
obj.rapType + "'>" +
ArciHelper.genApTypeIcon(obj.rapType) +
"</a>");
var strEssid = WebUtil.parseESSIDwithSpaces(obj.essid, true);
var strHTMLEssid = WebUtil.parseESSIDwithSpaces(obj.essid);
t._o_iset(
"essid", strHTMLEssid);
t._o_iset("oui", ouis[obj.bssid] ? ouis[obj.bssid] : "Unregistered");
t._o_iset("bssid", obj.bssid);
t._o_iset(
"channel", obj.channel);
var phy = "";
switch (obj.phyType) {
case "802.11a": phy = "80211a"; break;
case "802.11b": phy = "80211b"; break;
case "802.11g": phy = "80211g"; break;
default: phy = obj.phyType; break;
}
t._o_iset(
"phyType",  phy);
t._o_iset(
"nstas", nStasTotal);
if(typeof(obj.blb) ==  "string") {
t._o_iset("lb", obj.blb);
} else {
t._o_iset("lb", obj.blb ? "Active" : "Inactive");
}
t._o_iset("mt", obj.mt);
t._o_iset("it", obj.it);
t._o_iset("nBeacons", obj.nBeacons);
t._o_iset("totalBeacons", obj.totalBeacons);
t._o_iset("at", obj.at);
t._o_iset("mac", obj.bssid);
t._o_iset("potential", obj.bPotential ? "Yes" : "No");
}
else {
var t = document.getElementById("am-sta-details");
JsxwTableHelper.init(t);
t._o_iset(
"type", "<a href='" + window.location.pathname +
"?mode=am-stas&am-ip=" + this.amip + "&rsta-type=" +
obj.rstaType + "'>" +
ArciHelper.genStaTypeIcon(obj.rstaType) +
"</a>");
var strEssid = WebUtil.parseESSIDwithSpaces(obj.essid, true);
var strHTMLEssid = WebUtil.parseESSIDwithSpaces(obj.essid);
t._o_iset(
"essid", strHTMLEssid);
t._o_iset("sta-oui", ouis[obj.mac] ? ouis[obj.mac] : "Unregistered");
t._o_iset("mac", obj.mac);
t._o_iset("ap-oui", ouis[obj.bssid] ? ouis[obj.bssid] : "Unregistered");
t._o_iset(
"bssid", HtmlHS.esc(obj.bssid));
t._o_iset(
"channel", obj.channel);
var phy = "";
switch (obj.phyType) {
case "802.11a": phy = "80211a"; break;
case "802.11b": phy = "80211b"; break;
case "802.11g": phy = "80211g"; break;
default: phy = obj.phyType; break;
}
t._o_iset(
"phyType", phy);
t._o_iset("mt", obj.mt);
t._o_iset("it", obj.it);
t._o_iset("sta-mac", obj.mac);
t._o_iset("ap-mac", obj.bssid);
}
if (!WmsPermissions.canWrite("am")) {
var pcb = document.getElementById(".input.pcb");
if (pcb) pcb.disabled = true;
}
this.rdq.add(rd);
var bRate = this.refreshIsRate();
rd = this.rdq.top(bRate);
switch (obj.phyType) {
case "802.11a": this.rdq.phy = "a"; break;
case "802.11b": this.rdq.phy = "b"; break;
case "802.11g": this.rdq.phy = "g"; break;
}
var lineXml = this.rdq.getLineGraphData(
this.apStaLineGraphType, false, bRate);
var pieXml = this.rdq.getPieChartData(
this.apStaPieChartType, false, false, bRate);
{
var lo, lx;
lo = this.rdq.getLineGraphLegend(this.apStaLineGraphType,
false);
lx = document.getElementById("am-ap-sta-line-graph-legend");
lx.innerHTML =lo;
lo = this.rdq.getPieChartData(this.apStaPieChartType, true,
false, bRate);
lx = document.getElementById("am-ap-sta-pie-chart-legend");
lx.innerHTML =lo;
}
if (WlmFCH.brf && pieXml.match("set name")) {
WlmFCH.lazyUpdate("am-ap-sta-pie-chart", pieXml);
} else {
var pid = "am-ap-sta-pie-chart";
var x = document.getElementById(pid + "-container");
x.innerHTML = WlmFCH.igenApStaStatsPie(pid, pieXml);
}
if (WlmFCH.brf) {
WlmFCH.lazyUpdate("am-ap-sta-line-graph", lineXml);
} else {
var lid = "am-ap-sta-line-graph";
x = document.getElementById(lid + "-container");
x.innerHTML = WlmFCH.igenApStaStatsLine(lid, lineXml);
}
var ts = new Array();
ts[ts.length] = document.getElementById(
"am-ap-sta-raw-data-fr");
ts[ts.length] = document.getElementById(
"am-ap-sta-raw-data-rssi");
ts[ts.length] = document.getElementById(
"am-ap-sta-raw-data-rs");
ts[ts.length] = document.getElementById(
"am-ap-sta-raw-data-fts");
ts[ts.length] = document.getElementById(
"am-ap-sta-raw-data-dats");
ts[ts.length] = document.getElementById(
"am-ap-sta-raw-data-fsps");
ts[ts.length] = document.getElementById(
"am-ap-sta-raw-data-frs");
ts[ts.length] = document.getElementById(
"am-ap-sta-raw-data-htrx");
ts[ts.length] = document.getElementById(
"am-ap-sta-raw-data-httx");
for (var i = 0; i < ts.length; i++) {
t = ts[i];
if(t.id == "am-ap-sta-raw-data-htrx") {
var vmdata = document.getElementById("htrx_displayArea");
var buf = "<table width='100%'><tbody>";
buf += "<th>Rates</th><th>Pkts</th><th>Bytes</th>";
for(var htrxid=0; htrxid<rd.ht_rx_stats.length; htrxid++) {
buf += "<tr><td>"+rd.ht_rx_stats[htrxid].rates+"</td>";
buf += "<td>"+rd.ht_rx_stats[htrxid].pkts+"</td>";
buf += "<td>"+rd.ht_rx_stats[htrxid].bytes+"</td></tr>";
}
if(rd.ht_rx_stats.length == 0)
buf += "<tr><td colspan='3'>None found</td></tr>";
buf += "</tbody></table>";
vmdata.innerHTML = buf;
} else if(t.id == "am-ap-sta-raw-data-httx") {
var vmdata = document.getElementById("httx_displayArea");
var buf = "<table width='100%'><tbody>";
buf += "<th>Rates</th><th>Pkts</th><th>Bytes</th>";
for(var httxid=0; httxid<rd.ht_tx_stats.length; httxid++) {
buf += "<tr><td>"+rd.ht_tx_stats[httxid].rates+"</td>";
buf += "<td>"+rd.ht_tx_stats[httxid].pkts+"</td>";
buf += "<td>"+rd.ht_tx_stats[httxid].bytes+"</td></tr>";
}
if(rd.ht_tx_stats.length == 0)
buf += "<tr><td colspan='3'>None found</td></tr>";
buf += "</tbody></table>";
vmdata.innerHTML = buf;
} else {
if (!t) return;
JsxwTableHelper.init(t);
var l = t._o_iretrieveAll();
for (var j in l) {
var v = eval("rd." + j);
if (v != null) t._o_iset(l[j].panel, l[j].input, v);
}
}
}
this.hidePRS(obj.phyType);
this.warnScanning(oas);
}
this.initWiredClient = function() {
var out = WlmHelper.getTemplate("am-wc-details");
out += WlmFCH.genApWCStats() + WlmHelper.getTemplate("am-wc-raw-data-fr")
+ WlmHelper.getTemplate("am-wc-raw-data-rs");
var x = document.getElementById("display-area");
x.innerHTML = out;
ArciHelper.setTitleII("Monitoring", "Client - " + this.mac);
ArciHelper.setGlobalNavListII(null);
MonitorCommon.setNavTree("Air Monitors", null, true);
if (window.history.length > 1) {
ArciHelper.setTopPageButtons("&laquo; Back", "javascript:void(window.history.back())");
}
}
this.doWiredClient = function() {
function getStats(apIp, clientMac) {
var err = "", en = 0;
var cts = null;
var cds = null;
var r = null;
var stats = null;
var cmds = new Array();
var ix = 0;
cmds[ix++] = "show ap wired stats ip-addr \"" + apIp + "\" " + " client-mac \"" + clientMac + "\"";
r = WmsHelper.doCli(cmds);
for (var i = 0; i < r.length; i++) {
if (r[i].status != "ok") {
if (en++ < 10) {
err += r[i].result + "\n";
}
}
}
if (err.length > 0) {
alert(err);
return stats;
}
ix = 0;
if (r[ix].status == "ok") {
cts = WmsHelper.parseCliTable(r[ix].result);
cds = WmsHelper.parseCliData(r[ix].result);
stats = new RapWCRealtimeData();
WlmHelper.wcRdParse(stats, cts, cds);
}
if (stats == null) {
var msg = "Requested client is inactive!"
var x = document.getElementById("warning-message");
if (x) {
if (msg.length > 0) {
x.innerHTML = msg;
x.style.display = "";
} else {
x.innerHTML = "&nbsp;"
x.style.display = "none";
}
}
return stats;
}
return stats;
}
var rd = getStats(this.amip, this.mac);
if (rd == null) {
return;
}
var t = document.getElementById("am-wc-details");
JsxwTableHelper.init(t);
t._o_iset("type", "Wired");
t._o_iset("mac", this.mac);
if (this.rdq.ix <= 0) {
var prevRd = rd;
WebUtil.sleep(1000);
rd = getStats(this.amip, this.mac);
this.rdq.add(rd, prevRd);
} else {
this.rdq.add(rd);
}
var bRate = this.refreshIsRate();
rd = this.rdq.top(bRate);
var lineXml = this.rdq.getLineGraphData(this.apStaLineGraphType, false);
var lo, lx;
lo = this.rdq.getLineGraphLegend(this.apStaLineGraphType, false);
lx = document.getElementById("am-wc-line-graph-legend");
lx.innerHTML = lo;
if (WlmFCH.brf) {
WlmFCH.lazyUpdate("am-wc-line-graph", lineXml);
} else {
var lid = "am-wc-line-graph";
var x = document.getElementById(lid + "-container");
x.innerHTML = WlmFCH.igenApStaStatsLine(lid, lineXml);
}
var ts = new Array();
ts[ts.length] = document.getElementById("am-wc-raw-data-fr");
ts[ts.length] = document.getElementById("am-wc-raw-data-rs");
for (var i = 0; i < ts.length; i++) {
t = ts[i];
if (!t) return;
JsxwTableHelper.init(t);
var l = t._o_iretrieveAll();
for (var j in l) {
var v = eval("rd." + j);
if (v != null) t._o_iset(l[j].panel, l[j].input, v);
}
}
}
this.cmdPcap = function(x) {
var url = window.location.pathname + "?mode=am-pcaps&am-ip=" +
this.amip + "&mac=";
if (this.mode == "am-ap")
url += this.bssid;
else
url += this.mac;
window.location = url;
}
this.cmdChannelPcap = function(x) {
var url = window.location.pathname + "?mode=am-pcaps&am-ip=" +
this.amip + "&channel=" + this.channel;
window.location = url;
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
var x = document.getElementById("am-data-type");
return x.options[x.selectedIndex].value == "rate";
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
else this.timerId = window.setTimeout("AMH.refreshDo()", v);
}
this.refreshStop = function() {
if (this.timerId != -1)
window.clearTimeout(this.timerId);
this.timerId = -1;
var x = document.getElementById("am-refresh-interval");
x.selectedIndex = 0;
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
switch (this.mode) {
case "am-overview":
this.doOverview(); break;
case "am-channel":
this.doChannel(); break;
case "am-ap":
case "am-sta":
this.doApSta(); break;
case "am-wc":
this.doWiredClient(); break;
}
this.refreshSetTime();
this.refreshStart();
this.checkFlash();
}
this.checkFlash = function() {
var xs = document.getElementsByName("flash_warning");
if (!xs) return;
var ids = new Array(
"am-channel-list-overview-a", "am-channel-list-overview-bg",
"am-channel-line-graph", "am-channel-pie-chart",
"am-ap-sta-line-graph", "am-ap-sta-pie-chart");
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
}
}
this.init = function(q) {
var x = null;
this.mode = q.getValue("mode");
this.amip = q.getValue("am-ip");
this.channel = q.getInt("channel", 1);
this.bssid = q.getValue("bssid");
this.mac = q.getValue("mac");
if(this.bssid == null){
this.bssid = this.mac;
}
this.rdq = this.mode == "am-wc" ? new RapWCRealtimeDataQueue() : new WlmRealtimeDataQueue();
this.apStaLineGraphType = "am-wc" ? "wc-rs-pkt" : "rssi";
this.refreshShow(true);
this.refreshSetTime();
switch (this.mode) {
case "am-overview":
default:
this.initOverview(); this.doOverview(); break;
case "am-channel":
this.initChannel(); this.doChannel(); break;
case "am-ap":
case "am-sta":
this.initApSta(); this.doApSta(); break;
case "am-wc":
this.initWiredClient(); this.doWiredClient(); break;
}
this.checkFlash();
var ea_from = null, ea_ssid = null, ea_ip = null, ea_user = null;
ea_from = q.getValue("ea-from");
ea_ssid = q.getValue("ea-ssid");
ea_ip = q.getValue("ea-ip");
ea_user = q.getValue("ea-user");
switch (ea_from) {
case "mpp":
case "mp":
var str = (ea_from == "mpp") ? "Mesh Portal " : "Mesh Point ";
ArciHelper.setTitleII(
"WLAN " +(ea_ssid&&ea_ssid.length>0 ? WebUtil.decodeUiValue(ea_ssid) : ""),
str+" " + (ea_ip&&ea_ip.length>0 ? ea_ip : ""),
"Activity");
if (ea_ssid)
MonitorCommon.setNavTree(ea_ssid, null, true);
break;
case "ap":
ArciHelper.setTitleII(
"WLAN " + (ea_ssid && ea_ssid.length > 0 ? WebUtil.decodeUiValue(ea_ssid) : ""),
"Access Point " + (ea_ip && ea_ip.length > 0 ? ea_ip : ""),
"Activity (" + this.amip + ")");
if (ea_ssid)
MonitorCommon.setNavTree(ea_ssid, null, true);
break;
case "sta":
ArciHelper.setTitleII(
"Enterprise Client " +
(ea_ip && ea_ip.length > 0 ? ea_ip : ""),
"Activity (" + this.amip + ")");
MonitorCommon.setNavTree("Enterprise Clients", null, true);
break;
case "dos-sta":
ArciHelper.setTitleII(
"Blacklist Client " +
(ea_ip && ea_ip.length > 0 ? ea_ip : ""),
"Activity (" + this.amip + ")");
MonitorCommon.setNavTree("Blacklist Clients", null, true);
break;
}
this.refreshStart();
return;
}
}
var AMH = new AirMonitorHelper();
function AmApStaSearchHelper() {
this.mode = null;
this.srt = null;
this.am = new WlmAmAm();
this.pcapMac = null;
this.srtAp = new SrchRsltTblI();
this.srtAp.sc = new Array(
"essid", "asc", "channel", "asc", "nstas", "desc",
"rap-type", "asc", "phy-type", "asc", "bssid", "asc",
"dos", "asc", "blb", "asc", "mt", "desc", "it", "desc");
this.srtAp.columns = new Array(
"rap-type", "AP Type", "bssid", "BSSID", "essid", "SSID",
"channel", "Channel", "phy-type", "Radio", "nstas", "Clients",
"dos", "Disabled", "blb", "LB");
this.srtAp.groupBy = null;
this.srtAp.groupBys = new Array(
"", "None", "essid", "SSID", "rap-type", "AP Type",
"channel", "Channel", "phy-type", "Radio");
this.srtAp.listener = "AASSH";
this.srtAp.formatter = new WlmAmApFormatter();
this.srtAp.bCheck = true;
this.srtSta = new SrchRsltTblI();
this.srtSta.sc = new Array(
"essid", "asc", "channel", "asc", "rsta-type", "asc",
"wep", "asc", "phy-type", "asc", "mac", "asc", "bssid", "asc",
"mt", "desc", "it", "desc");
this.srtSta.columns = new Array(
"rsta-type", "Client Type", "mac", "MAC Address", "essid", "SSID",
"bssid", "BSSID", "channel", "Channel", "phy-type", "Radio",
"wep", "WEP");
this.srtSta.groupBy = null;
this.srtSta.groupBys = new Array(
"", "None", "essid", "SSID", "channel", "Channel",
"rsta-type", "Client Type", "phy-type", "Radio", "wep", "WEP");
this.srtSta.listener = "AASSH";
this.srtSta.formatter = new WlmAmStaFormatter();
this.srtSta.bCheck = true;
this.srtPcap = new SrchRsltTblI();
this.srtPcap.bCheck = true;
this.srtPcap.sc = new Array();
this.srtPcap.columns = new Array(
"id", "ID", "type", "Type", "phy-type", "Radio",
"channel", "Channel", "num-pkts", "Packets", "status", "Status",
"target", "Target", "filter", "Filter");
this.srtPcap.groupBy = null;
this.srtPcap.groupBys = null;
this.srtPcap.listener = "SrchH";
this.srtPcap.formatter = new WlmAmPcapFormatter();
this.srtPcap.bCheck = true;
this.sc = new Array();
this.pageSizes = new Array(5, 10, 25, 50);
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
this.genSearchTable = function() {
var id = null;
switch (this.mode) {
case "am-aps": id = "am-ap-search"; break;
case "am-stas": id = "am-sta-search"; break;
case "am-pcaps":
return;
}
var out = ArciHelper.nscHead + WlmHelper.getSearchTemplate(id) +
ArciHelper.nscTail;
var x = document.getElementById("search-container");
if (x) x.innerHTML = out;
this.getSearchTable();
return;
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
url += "mode=" + this.mode + "&am-ip=" + this.amip +
"&start=" + start + "&page-size=" + pageSize;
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
this.search = function() {
var url = "./monitor.am.html";
var t = this.getSearchTable();
var f = this.getSearchForm();
var x = null;
var args = "mode=" + this.mode + "&am-ip=" + this.amip;
if ((x = HtmlHS.trim(t._o_iget("mac"))) && x.length > 0)
args += "&mac=" + escape(x);
if ((x = HtmlHS.trim(t._o_iget("ssid"))) && x.length > 0)
args += "&ssid=" + escape(x);
if ((x = HtmlHS.trim(t._o_iget("bssid"))) && x.length > 0)
args += "&bssid=" + escape(x);
args += "&channel=" + escape(t._o_iget("channel"));
args += "&phy-type=" + escape(t._o_iget("phy-type"));
if (this.mode == "am-aps")
args += "&rap-type=" + escape(t._o_iget("rap-type"));
else
args += "&rsta-type=" + escape(t._o_iget("rsta-type"));
if (this.srt.groupBy)
args += "&group-by=" + escape(this.srt.groupBy);
if (f.elements[".input.page-size"])
args += "&page-size=" + f.elements[".input.page-size"].value;
args += "&sort-criteria=" +
escape(SrchH.scToString(this.srt.sc));
window.location = url + "?" + args;
return false;
}
this.realSearch = function() {
var t = this.getSearchTable();
var f = this.getSearchForm();
var x = null;
var cmd = null;
var bpcap = this.mode == "am-pcaps";
if (bpcap) {
var err = "";
var am = new WlmAmAm();
var r = WmsHelper.doCliII(
"show ap monitor debug status ip-addr \"" + this.amip + "\"");
if (r == null || r.status != "ok") {
err += r.result + "\n";
alert(err);
return;
}
var cts = WmsHelper.parseCliTable(r.result);
WlmHelper.amamParse(this.am, cts);
}
switch (this.mode) {
case "am-aps":
cmd = "show ap monitor ap-list ip-addr \"" + this.amip + "\""; break;
case "am-stas":
cmd = "show ap monitor client-list ip-addr \"" + this.amip + "\""; break;
case "am-pcaps":
cmd = "show ap packet-capture status ip-addr \"" + this.amip + "\""; break;
}
if (!bpcap) {
if ((x = t._o_iget("bssid")) && x.length > 0)
cmd += " ap-bssid \"" + x + "\"";
if (isFinite(x = parseInt(t._o_iget("channel"))) && x > 0)
cmd += " channel \"" + x + "\"";
if ((x = t._o_iget("ssid")) && x.length > 0)
cmd += " essid \"" + x + "\"";
if ((x = t._o_iget("mac")) && x.length > 0)
cmd += " mac \"" + x + "\"";
cmd += " page " + this.sc["page-size"] + " limit " +
this.sc["page-size"];
if ((x = t._o_iget("phy-type")) && x.length > 0)
cmd += " phy-type \"" + x + "\"";
if ((x = t._o_iget("rap-type")) && x.length > 0)
cmd += " rap-type \"" + x + "\"";
if ((x = t._o_iget("rsta-type")) && x.length > 0)
cmd += " rsta-type \"" + x + "\"";
cmd += " sort \"" + SrchH.scToString(this.srt.sc) + "\"";
cmd += " start " + this.sc["start"];
}
var r = WmsHelper.doCliII(cmd);
if (r == null || r.status != "ok") {
alert(r.result);
return;
}
var cts = WmsHelper.parseCliTable(r.result);
var cds = WmsHelper.parseCliData(r.result);
var os = null, nStart = 0, nTotal = 0;
switch (this.mode) {
case "am-aps": os = WlmHelper.amapParse(cts); break;
case "am-stas": os = WlmHelper.amstaParse(cts); break;
case "am-pcaps": os = WlmHelper.pcapParse(cts); break;
}
if (!bpcap) {
nStart = parseInt(cds["Start"]);
nTotal = parseInt(cds["Total"]);
}
var out = null;
with (HtmlHS) {
C();
B("div", "class", "containerheader");
T("<h3>Search Result</h3>");
if (!bpcap) {
T("<a class='searchagain' href=\"javascript:void(" +
"ArciHelper.toggleSearch())\">" +
"<span id='toggle-search-link' " +
"name='toggle-search-link'>" +
"Search</span></a>");
}
E();
out = toString();
C();
}
with (this.srt) {
clear();
if (!bpcap)
out += titleRow(null);
out += header("search-result-table") +
headerRow();
if (os == null || os.length <= 0)
out += emptyRow();
else {
out += dataRows(os);
if (!bpcap) {
out += pageLinksRow(
nStart, this.pageSizes, this.sc["page-size"],
os.length, nTotal, 4);
}
}
out += footer();
}
if (bpcap) {
with (HtmlHS) {
C();
B("div", "class", "formoptions");
B("input", "type", "button", "class", "button",
"value", "Refresh",
"onClick", "AASSH.pcapRefresh(this)"); E();
T("&nbsp;");
B("input", "type", "button", "class", "button",
"value", "Stop",
"onClick", "AASSH.pcapStop(this)"); E();
T("&nbsp;");
B("input", "type", "button", "class", "button",
"value", "Delete",
"onClick", "AASSH.pcapDelete(this)"); E();
T("&nbsp;");
B("input", "type", "button", "class", "button",
"value", "Pause",
"onClick", "AASSH.pcapPause(this)"); E();
T("&nbsp;");
B("input", "type", "button", "class", "button",
"value", "Resume",
"onClick", "AASSH.pcapResume(this)"); E();
T("&nbsp;");
B("input", "type", "button", "class", "button",
"value", "New",
"onClick", "AASSH.pcapNew(this)"); E();
T("<div><img src='/images/trans.png' height='3px'></div>");
B("input", "type", "button", "class", "button",
"value", "New Raw Packet Capture",
"onClick", "AASSH.spcapNew(this)"); E();
T(" <a href='/screens/wms/LaunchWildPackets.aru'>" +
"<img src='/images/airopeek.png' " +
"align='absmiddle'> Launch WildPackets</a>");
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
"onclick", "AASSH.cmdStatus(this)"); E();
if (ArciHelper.isMaster() == "") {
T("&nbsp;");
B("input", "type", "button", "class", "button",
"value", "Set as Valid", "onclick",
"AASSH.cmdSetType(this, 'valid')"); E();
T("&nbsp;");
B("input", "type", "button", "class", "button",
"value", "Set as Interfering", "onclick",
"AASSH.cmdSetType(this, 'interfering')"); E();
T("&nbsp;");
if (this.mode == "am-aps") {
B("input", "type", "button", "class", "button",
"value", "Set as Known Interfering", "onclick",
"AASSH.cmdSetType(this, 'known-interfering')"); E();
T("&nbsp;");
B("input", "type", "button", "class", "button",
"value", "Set as Rogue", "onclick",
"AASSH.cmdSetType(this, 'unsecure')"); E();
T("&nbsp;");
}
B("input", "type", "button", "class", "button",
"value", "Disable", "onclick",
"AASSH.cmdSetType(this, 'dos')"); E();
T("&nbsp;");
}
E();
out += toString();
C();
}
}
out = ArciHelper.nscHead + out + ArciHelper.nscTail;
var x = document.getElementById("display-area");
x.innerHTML = out;
this.getSearchResultTable();
return true;
}
this.cmdStatus = function() {
var t = this.getSearchResultTable();
var xs = t._o_getSelected();
var bap = this.mode == "am-aps";
var name = bap ? "bssid" : "mac";
var objs = new Array();
for (var i = 0; xs && i < xs.length; i++) {
var v = t.rows[xs[i]].getAttribute(name);
if (v && v.length > 0)
objs[objs.length] = v;
}
if (objs.length != 1) {
name = bap ? "AP" : "client";
alert("You should select a single " + name +
" to see status.");
return;
}
var url = window.location.pathname;
if (bap)
url += "?mode=am-ap&am-ip=" + this.amip + "&bssid=" + objs[0];
else
url += "?mode=am-sta&am-ip=" + this.amip + "&mac=" + objs[0];
window.location = url;
}
this.cmdSetType = function(x, type) {
var t = this.getSearchResultTable();
var xs = t._o_getSelected();
var bap = this.mode == "am-aps";
var name = bap ? "bssid" : "mac";
var objs = new Array();
var isRW = WmsPermissions.canRW("am");
if(!isRW) {
alert("You do not have the permission to perform this action.");
return;
}
for (var i = 0; xs && i < xs.length; i++) {
var v = t.rows[xs[i]].getAttribute(name);
if (v && v.length > 0)
objs[objs.length] = v;
}
if (objs.length <= 0) {
var name = bap ? "AP" : "client";
alert("Please select " + name + "s first!");
return;
}
WmsHelper.showProgress("setting types...")
var err = "";
var cmds = new Array();
for (var i = 0; i < objs.length; i++) {
if (cmds.length >= 7) {
WmsHelper.setProgressDesc(
"setting types: " + (i - cmds.length) + "-" + i +
"...");
var r = WmsHelper.doCli(cmds);
if (r == null || r.length <= 0)
;
else {
for (var j = 0; j < r.length; j++) {
if (r[j].status.toLowerCase() != "ok")
err += r[j].result + "\n";
}
}
cmds.length = 0;
}
if (bap)
cmds[cmds.length] = "exit $ wms ap \"" + objs[i] + "\" mode " +
type;
else
cmds[cmds.length] = "exit $ wms client \"" + objs[i] +
"\" mode " + type;
}
if (cmds.length > 0) {
WmsHelper.setProgressDesc(
"setting types: " + (i - cmds.length) + "-" + i + "...");
var r = WmsHelper.doCli(cmds);
if (r == null || r.length <= 0)
;
else {
for (var j = 0; j < r.length; j++) {
if (r[j].status.toLowerCase() != "ok")
err += r[j].result + "\n";
}
}
cmds.length = 0;
}
WmsHelper.hideProgress();
if (err.length > 0 && JsspCore.trim(err))
alert(err);
window.location.href = window.location.href;
}
this.onSave = function(spec, phyType, channel, bInteractive, ip, port, maxPackets, maxPacketSize) {
var pp = document.getElementById("pfe-placeholder");
pp.innerHTML = "&nbsp;";
pp.style.display = "none";
spec = JsspCore.trim(spec);
var cmd;
var getAPSts = this.getAPSts();
var radioVal = "";
if(getAPSts == 1){
if (phyType) {
var radio = (phyType == "80211a") ? 0 : 1;
radioVal = " radio "+radio;
} else {
radioVal = " radio "+0;
}
} else {
radioVal = " radio "+0;
}
var cmdOpenPort;
if (bInteractive) {
var channelVal = "";
channelVal = JsspCore.trim(channel);
if (channelVal) {
channelVal = " " + "channel" + " " + channelVal;
} else {
channelVal = "";
}
var command = "exit $ ap packet-capture interactive ip-addr " + this.amip + " \"" + spec + "\" " + ip + " " + port + " " + radioVal + channelVal;
var xDoc = WebUtil.execXml(WebUtil.execCommandContextXml + "?" + command);
var node = xDoc ? WebUtil.getResult(xDoc) : null;
var dataNodes = node.getElementsByTagName("data");
if (dataNodes != null && dataNodes[0].getAttribute("name") == "Command Failed") {
var tmp = dataNodes[0].hasChildNodes() ? dataNodes[0].firstChild.nodeValue : "";
tmp = tmp.replace(/&#39;/g, "'");
alert(tmp);
return;
}
cmdOpenPort = "exit $ ap packet-capture open-port " + port;
}
WmsHelper.doCliII(cmdOpenPort);
this.pcapRefresh();
}
this.onCancel = function(spec) {
var pp = document.getElementById("pfe-placeholder");
pp.innerHTML = "&nbsp;";
pp.style.display = "none";
}
this.getApSta = function(mac) {
if (mac == null) return null;
var o = null;
var cmds = new Array();
cmds[0] = "show ap monitor ap-list ip-addr \"" + this.amip + "\" " +
" ap-bssid \"" + mac + "\"";
cmds[1] = "show ap monitor client-list ip-addr \"" + this.amip + "\" " +
" mac \"" + mac + "\"";
var r = WmsHelper.doCli(cmds);
var err = "", en = 0;
for (var i = 0; i < r.length; i++) {
if (r[i].status != "ok") {
if (en++ < 10)
err += r[i].result + "\n";
}
}
if (err.length > 0) {
alert(err);
return;
}
if (r[0].status == "ok") {
var cts = WmsHelper.parseCliTable(r[0].result);
var aps = WlmHelper.amapParse(cts);
if (aps && aps.length > 0)
o = aps[0];
}
if (r[1].status == "ok") {
var cts = WmsHelper.parseCliTable(r[1].result);
var stas = WlmHelper.amstaParse(cts);
if (stas && stas.length > 0)
o = stas[0];
}
return o;
}
this.pcapRefresh = function() {
window.location.replace(
window.location.pathname + "?mode=am-pcaps" +
"&am-ip=" + this.amip);
}
this.ipcapStopDelete = function(bDel) {
var t = this.getSearchResultTable();
var xs = t._o_getSelected();
if (xs == null || xs.length <= 0) {
var m;
if (bDel)
m = "You have to select packet capture sessions to delete!";
else
m = "You have to select packet capture sessions to stop!";
alert(m);
return;
}
var cmds = new Array();
var openPortCmd = new Array();
for (var i = 0; i < xs.length; i++) {
var id = t.rows[xs[i]].getAttribute("_o_pcap_id");
var type = t.rows[xs[i]].getAttribute("_o_pcap_type");
var intf = t.rows[xs[i]].getAttribute("_o_pcap_intf");
var status = t.rows[xs[i]].getAttribute("_o_pcap_status");
var r = WmsHelper.doCliII("show ap packet-capture status ip-addr " + this.amip);
var radioVal    = "";
var portVal     = "";
if (r != null) {
var cts = WmsHelper.parseCliTable(r.result);
var ctsLen = cts[0].rows.length;
for(var q=0;q<ctsLen;q++){
var processId = cts[0].rows[q][0];
if(processId == id){
radioVal = cts[0].rows[q][10];
}
}
}
if (!bDel) {
cmds[cmds.length]   = "exit $ ap packet-capture stop ip-addr " + this.amip + " " + id + " radio "+ radioVal;
}
else {
if (type == "batch") {
if (status == "in-progress") {
cmds[cmds.length]   = "exit $ ap packet-capture stop ip-addr " + this.amip + " " + id + " radio "+ radioVal;
}
cmds[cmds.length]   = "exit $ ap packet-capture clear ip-addr " + this.amip + " " + id + " radio "+ radioVal;
}
else {
cmds[cmds.length]   = "exit $ ap packet-capture stop ip-addr " + this.amip + " " + id + " radio "+ radioVal;
}
}
portVal = (t.rows[xs[i]].childNodes[7].childNodes[0].nodeValue).split("/")[1];
openPortCmd[openPortCmd.length] = "exit $ ap packet-capture close-port " + portVal;
}
var r = WmsHelper.doCli(cmds);
WmsHelper.doCli(openPortCmd);
if (r != null || r.length > 0) {
var msg = "";
for (var i = 0; i < r.length; i++) {
var rr = WmsHelper.parseCliData(r[i].result);
if (rr["pcap-id"] == null) {
for (var j in rr) {
msg += j + ": " + rr[j] + "\n";
}
}
}
if (msg.length > 0) alert(msg);
}
this.pcapRefresh();
}
this.pcapStop = function() {
this.ipcapStopDelete(false);
}
this.pcapDelete = function() {
this.ipcapStopDelete(true);
}
this.ipcapPauseResume = function(bResume) {
var t = this.getSearchResultTable();
var xs = t._o_getSelected();
var cmds = new Array();
for (var i = 0; xs && i < xs.length; i++) {
var id = t.rows[xs[i]].getAttribute("_o_pcap_id");
var type = t.rows[xs[i]].getAttribute("_o_pcap_type");
var intf = t.rows[xs[i]].getAttribute("_o_pcap_intf");
var status = t.rows[xs[i]].getAttribute("_o_pcap_status");
var r = WmsHelper.doCliII("show ap packet-capture status ip-addr " + this.amip);
if (r != null) {
var cts = WmsHelper.parseCliTable(r.result);
var ctsLen = cts[0].rows.length;
for(var q=0;q<ctsLen;q++){
var processId = cts[0].rows[q][0];
if(processId == id){
var radioVal = cts[0].rows[q][10];
}
}
}
if (!bResume && status == "in-progress") {
cmds[cmds.length] = "exit $ ap packet-capture pause ip-addr " + this.amip + " " + id + " radio "+ radioVal;
}
else if (bResume && status == "paused") {
cmds[cmds.length] = "exit $ ap packet-capture resume ip-addr " + this.amip + " " + id + " radio "+ radioVal;
}
}
if (cmds.length <= 0) {
var m;
if (bResume)
m = "You have to select paused packet capture sessions to resume!";
else
m = "You have to select packet capture sessions in progress to pause!";
alert(m);
return;
}
var r = WmsHelper.doCli(cmds);
if (r != null || r.length > 0) {
var msg = "";
for (var i = 0; i < r.length; i++) {
var rr = WmsHelper.parseCliData(r[i].result);
if (rr["pcap-id"] == null) {
for (var j in rr) {
msg += j + ": " + rr[j] + "\n";
}
}
}
if (msg.length > 0) alert(msg);
}
this.pcapRefresh();
}
this.pcapPause = function() {
this.ipcapPauseResume(false);
}
this.pcapResume = function() {
this.ipcapPauseResume(true);
}
this.pcapNew = function() {
var o = this.getApSta(this.sc["mac"]);
var ch = parseInt(this.sc["channel"]);
var pp = document.getElementById("pfe-placeholder");
pp.style.display = "";
var spec = null, phy = null;
if (o == null) {
spec = "type == all && type == all";
if (this.am.aBssid) phy = "80211a";
else phy = "80211g";
}
else if (o instanceof WlmAmAp) {
spec = "bss == " + o.bssid + " && type == all";
phy = o.phyType == "802.11a" ? "80211a" : "80211g";
}
else if (o instanceof WlmAmSta) {
spec = "sta == " + o.mac + " && type == all";
phy = o.phyType == "802.11a" ? "80211a" : "80211g";
}
if (this.am.gBssid && this.am.gPhyType == "802.11a+b/g")
phy = "80211abg";
pp.innerHTML = Pfe.genContainer(
"pfe", phy, "width: 100%; height: 20em;");
var pfe = document.getElementById("pfe");
Pfe.addListener("hmm", this);
Pfe.setSpec(spec);
if (o &&
(AMH.isAChannel(o.channel) || AMH.isGChannel(o.channel)))
Pfe.setChannel(o.channel);
else if (isFinite(ch))
Pfe.setChannel(ch);
}
this.spcapStop = function() {
var cmds = new Array();
if (this.am.gBssid) {
cmds[cmds.length] = "exit $ pcap raw-stop \"" + this.amip + "\" " +
" bssid \"" + this.am.gBssid + "\"";
}
if (this.am.aBssid) {
cmds[cmds.length] = "exit $ pcap raw-stop \"" + this.amip + "\" " +
" bssid \"" + this.am.aBssid + "\"";
}
var r = SiteSurveyApi.wmDoCli(cmds);
var err = "", en = 0;
for (var i = 0; i < r.length; i++) {
if (r[i].status != "ok") {
if (en++ < 10)
err += r[i].result + "\n";
}
}
if (err.length > 0) {
alert(err);
}
this.pcapRefresh();
}
this.spcapNew = function() {
var o = this.getApSta(this.pcapMac);
var phy = null;
if (o == null) {
if (this.am.aBssid) phy = "80211a";
else phy = "80211g";
}
else if (o instanceof WlmAmAp) {
phy = o.phyType == "802.11a" ? "80211a" : "80211g";
}
else if (o instanceof WlmAmSta) {
phy = o.phyType == "802.11a" ? "80211a" : "80211g";
}
if (this.am.gBssid && this.am.gPhyType == "802.11a+b/g")
phy = "80211abg";
var out = ArciHelper.nscHead +
"<div class='containerheader'>" +
"<h3>Raw Packet Capture</h3>" +
"</div>" +
"<table border='0' class='datatable' cellpadding='0'>" +
"<tr><td nowrap valign='middle'>" +
"Target&nbsp;IP:&nbsp;" +
"<input id='pfe-ip' type='text' size='12' length='32'>" +
"&nbsp;| Port:&nbsp;" +
"<input id='pfe-port' type='text' size='6' length='12' " +
"value='5000'>" +
"&nbsp;| Format:&nbsp;" +
"<span id='pfe-format-container'><select id='pfe-format'>" +
"<option value='0' >pcap (Ethereal)</option>" +
"<option value='1' selected>peek (WildPackets)</option>" +
"<option value='2'>airmagnet</option>" +
"<option value='3'>pcap+radio header</option>" +
"<option value='4'>ppi</option>" +
"<option value='5'> peek+11n/11ac header</option>" +
"</select></span>" +
"&nbsp;|" +
" <select id='pfe-phy-type'>";
if (phy == "80211b" || phy == "80211g") {
out += "<option value='80211g' selected>802.11g</option>" +
"<option value='80211a'>802.11a</option>";
}
else if (phy == "80211abg") {
out += "<option value='80211abg'>802.11a+b/g</option>";
}
else {
out += "<option value='80211g'>802.11g</option>" +
"<option value='80211a' selected>802.11a</option>";
}
out += "</select>";
out += "&nbsp;| Channel:&nbsp;";
out += "<input id='pfe-channel' size='6' type='text'>";
out += "&nbsp;| Maxlength:&nbsp;";
out += "<input id='pfe-maxlength' size='6' type='text'>";
out += "</td></tr></table>" +
"<div class='formoptions'>" +
"<input type='button' class='button' name='Start' value='Start' " +
"onClick='AASSH.spcapStart()'>&nbsp;" +
"<input type='button' class='button' name='Cancel' value='Cancel' " +
"onClick='AASSH.spcapCancel()'>&nbsp;" +
"</div>" +
"<div class='formoptions'>" +
"To send packets to WildPackets, you need to use Air Monitor IP Address " +
JsspCore.sgmlEntityEncode(this.amip) + "." +
"</div>" +
ArciHelper.nscTail;
var pp = document.getElementById("pfe-placeholder");
pp.innerHTML = out;
pp.style.display = "";
}
this.getAPSts = function(){
var command = "show ap debug system-status ip-addr " + " " + this.amip;
xDoc = WebUtil.execXml (WebUtil.execCommandContextXml + "?" + command);
var dataNode =  WebUtil.getResult(xDoc);
var wifi0 = "";
var wifi1 = "";
if (dataNode != null)
{
var tbl = WebUtil.parseCliTable(xDoc);
for(var c =0; c < tbl.length; c++){
if(tbl[c].name  == "Interface counters"){
var len = tbl[c].rows.length;
for(var p = 0; p < len; p++){
if(tbl[c].rows[p][0] == "wifi0"){
wifi0 = 1;
}
if(tbl[c].rows[p][0] == "wifi1"){
wifi1 = 1;
}
}
}
}
}
if(wifi0 == 1 && wifi1 == 1)
return 1;
else
return 0;
}
this.spcapStart = function() {
var t = this.getSearchResultTable();
var rxs = new Array();
for (var i = 0; t && i < t.rows.length; i++) {
var id = t.rows[i].getAttribute("_o_pcap_id");
var type = t.rows[i].getAttribute("_o_pcap_type");
var intf = t.rows[i].getAttribute("_o_pcap_intf");
var status = t.rows[i].getAttribute("_o_pcap_status");
if (type == "raw") {
rxs[intf] = true;
}
}
var ip = document.getElementById("pfe-ip");
var port = document.getElementById("pfe-port");
var channel = document.getElementById("pfe-channel");
var maxlength = document.getElementById("pfe-maxlength");
var format = document.getElementById("pfe-format");
var phyType = document.getElementById("pfe-phy-type");
var pcapFmt = "1";
var channelVal = "";
var maxlengthVal = "";
ip = JsspCore.trim(ip.value);
phyType = phyType.options[phyType.selectedIndex].value;
port = Number(port.value);
channelVal = JsspCore.trim(channel.value);
pcapFmt = parseInt(format.options[format.selectedIndex].value);
maxlengthVal = JsspCore.trim(maxlength.value);
var err = "";
var re = new RegExp("[0-9]{1,3}\\.[0-9]{1,3}\\.[0-9]{1,3}\\.[0-9]{1,3}", "");
var r;
if (((phyType == "80211g" || phyType == "80211abg") &&
rxs[this.am.gBssid]) ||
(phyType == "80211a" && rxs[this.am.aBssid])) {
err += "You have to stop existing raw packet capture session first.\n";
}
if (ip == null || ip.length <= 0 || ip == "0.0.0.0" ||
(r = re.exec(ip)) == null || r[0].length != ip.length){
err += "Invalid target ip address.\n";
}
if (!isFinite(port) || port <= 0 || port >= 65535 ) {
err += "Invalid port number. Valid port range is from 1-65534.\n";
}
if (maxlengthVal && isNaN(maxlengthVal) || maxlengthVal > 999999999 || maxlengthVal < -999999999) {
err += "Invalid Maxlength. Please enter valid maxlength\n";
}
if (err.length > 0) {
alert(err);
return;
}
if (channelVal) {
channelVal = " " + "channel" + " " + channelVal;
} else {
channelVal = "";
}
if (maxlengthVal) {
maxlengthVal = " " + "maxlen" + " " + maxlengthVal;
} else {
maxlengthVal = "";
}
var pp = document.getElementById("pfe-placeholder");
pp.innerHTML = "&nbsp;";
pp.style.display = "none";
var getAPSts = this.getAPSts();
var radioVal = "";
if(getAPSts == 1){
if (phyType) {
var radio = (phyType == "80211a") ? 0 : 1;
radioVal = " radio "+radio;
} else {
radioVal = " radio "+0;
}
} else {
radioVal = " radio "+0;
}
var cmd = new Array();
var command = "exit $ ap packet-capture raw-start ip-addr " + this.amip + " " + ip + " " + port + " " + pcapFmt + " " + radioVal + channelVal + maxlengthVal;
var xDoc = WebUtil.execXml(WebUtil.execCommandContextXml + "?" + command);
var node = xDoc ? WebUtil.getResult(xDoc) : null;
var dataNodes = node.getElementsByTagName("data");
if (dataNodes != null && dataNodes[0].getAttribute("name") == "Command Failed") {
var tmp = dataNodes[0].hasChildNodes() ? dataNodes[0].firstChild.nodeValue : "";
tmp = tmp.replace(/&#39;/g, "'");
alert(tmp);
return;
}
cmd[cmd.length] = "exit $ ap packet-capture open-port " + port;
var rs = WmsHelper.doCli(cmd);
var rsl = true;
for(var r=0; r<rs.length; r++){
if(rs != null){
if((rs[r].status).toLowerCase() == "ok"){
if(rs[0].result.match("Command Failed") && rs[0].result.match("Radio Is Disabled")) {
alert("Command Failed:Radio Is Disabled");
rsl = false;
break;
}
} else {
alert(rs[r].result);
break;
}
}
}
if(rsl){
this.pcapRefresh();
}
}
this.spcapCancel = function() {
this.onCancel();
}
this.spcapPick = function(bAiroPeek) {
var port = document.getElementById("pfe-port");
port.value = bAiroPeek ? 5000 : 5555;
}
this.init = function(q) {
this.mode = q.getValue("mode");
this.amip = q.getValue("am-ip");
this.genSearchTable();
switch (this.mode) {
case "am-aps": this.srt = this.srtAp; break;
case "am-stas": this.srt = this.srtSta; break;
case "am-pcaps": this.srt = this.srtPcap; break;
}
var f = this.getSearchForm();
var t = this.getSearchTable();
var x = null;
for (var i = 0; i < q.nvs.length; i += 2) {
var n = q.nvs[i], v = q.nvs[i + 1];
if (n == "start" || n == "page-size" || n == "mode" ||
n == "group-by" || n == "sort-criteria")
;
else {
if (t) t._o_iset(n, v);
this.sc[n] = v;
}
}
x = q.getInt("start", 0);
this.sc["start"] = x;
x = q.getInt("page-size", 10);
this.sc["page-size"] = x;
if (f && f.elements[".input.page-size"])
t._o_iset(null, f.elements[".input.page-size"], x);
if ((x = q.getValue("group-by")) != null)
this.srt.groupBy = x;
if (this.srt && (x = q.getValue("sort-criteria")) != null)
SrchH.scFromString(this.srt.sc, x);
this.realSearch();
if (this.mode == "am-pcaps" &&
(this.sc["mac"] || this.sc["channel"]))
this.pcapNew();
var title = "";
switch (this.mode) {
case "am-aps": title = "APs"; break;
case "am-stas": title = "Clients"; break;
case "am-pcaps": title = "Packet Capture"; break;
}
ArciHelper.setTitleII("Monitoring", "Air Monitor: " + this.amip,
title);
ArciHelper.setGlobalNavListII(null);
MonitorCommon.setNavTree("Air Monitors", null, true);
if (window.history.length > 1)
ArciHelper.setTopPageButtons(
"&laquo; Back", "javascript:void(window.history.back())");
if (this.mode == "am-pcaps") {
var ea_from = null, ea_ssid = null, ea_ip = null, ea_user = null;
ea_from = q.getValue("ea-from");
ea_ssid = q.getValue("ea-ssid");
ea_ip = q.getValue("ea-ip");
ea_user = q.getValue("ea-user");
switch (ea_from) {
case "mpp":
case "mp":
var str = (ea_from == "mpp") ? "Mesh Portal " : "Mesh Point ";
ArciHelper.setTitleII(
"WLAN " +(ea_ssid&&ea_ssid.length>0 ? ea_ssid : ""),
str+" " + (ea_ip&&ea_ip.length>0 ? ea_ip : ""),
"Packet Capture (" + this.amip + ")");
if (ea_ssid)
MonitorCommon.setNavTree(ea_ssid, null, true);
break;
case "ap":
ArciHelper.setTitleII(
"WLAN " + (ea_ssid&&ea_ssid.length>0 ? ea_ssid : ""),
"Access Point " + (ea_ip&&ea_ip.length>0 ? ea_ip : ""),
"Packet Capture (" + this.amip + ")");
if (ea_ssid)
MonitorCommon.setNavTree(ea_ssid, null, true);
break;
case "sta":
ArciHelper.setTitleII(
"Enterprise Client " +
(ea_ip&&ea_ip.length > 0 ? ea_ip : ""),
"Packet Capture (" + this.amip + ")");
MonitorCommon.setNavTree("Enterprise Clients", null, true);
break;
case "dos-sta":
ArciHelper.setTitleII(
"Blacklist Client " +
(ea_ip && ea_ip.length > 0 ? ea_ip : ""),
"Packet Capture (" + this.amip + ")");
MonitorCommon.setNavTree("Blacklist Clients", null, true);
break;
}
}
return;
}
}
var AASSH = new AmApStaSearchHelper();
function MonitorAmHelper() {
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
case "am-overview":
case "am-channel":
case "am-ap":
case "am-sta":
case "am-wc":
AMH.init(q);
break;
case "am-aps":
case "am-stas":
case "am-pcaps":
AASSH.init(q);
break;
case "ams":
default:
ASH.init(q);
break;
}
}
this.clearAm = function(amac, bgmac, wired_mac)
{
var warn_msg = "This will remove the AM entry from the database. The configuration will not be affected.  Proceed?"
if (!confirm(warn_msg))
{
return;
}
if (amac && amac != null && amac != "null")
{
cmd = "clear wms probe "+amac;
var dr = WebUtil.executeCommand(cmd);
}
if (bgmac && bgmac != null && bgmac != "null")
{
cmd = "clear wms probe "+bgmac;
var dr = WebUtil.executeCommand(cmd);
}
if (wired_mac && wired_mac != null && wired_mac != "null")
{
cmd = "clear gap-db wired-mac "+ wired_mac;
var dr = WebUtil.executeCommand(cmd);
}
ASH.realSearch();
return;
}
}
var MAH = new MonitorAmHelper();
