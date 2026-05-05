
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
this.top = function() {
var ix = (this.ix + this.m - 1) % this.m;
if (this.n <= 0) return null;
else if (this.n <= 1) return this.rds[ix];
this.rds[ix];
}
this.icolor = function(ix) {
return ChannelColors.getColorInHex((ix % 14) + 1).substring(1);
}
this.ipcd = function(rd, bLegend) {
var cix = 0, out = "", bZero = 0;
var n, va, v;
bZero = rd.length;
bZero = bZero > 0 ? false : true;
if (bZero && !bLegend) {
out += "<set name='n/a' value='100' color='" +
this.icolor(cix++) + "' link=''/>";
}
else {
for (var i = 0; i < rd.length; i++) {
n = rd[0][i]
v = (rd[1][i])?rd[1][i]:0;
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
this.getPieChartData = function(bLegend) {
var xml = "";
if (!bLegend)
xml = "<graph bgcolor='FFFFFF'" +
" showgridbg='1' xaxisname='Type' baseFontSize='15'>";
var cix = 0;
var rd = this.top();
rd = rd.data;
xml += this.ipcd(
rd, bLegend );
if (!bLegend)
xml += "</graph>";
return xml;
}
}
function WlmHelper() {
this.rdParse = function(rd, cts) {
if (cts == null || cts.length <= 0) return;
rd.t = 0;
rd.importData(cts);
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
this.AdminCapPie = function(id, xml) {
if (xml == null) xml = "<graph></graph>";
var w = 300, l = 260;
var swf = "/graphs/FC2Pie3D.swf?showLegend=0&pieOriginX=300&" +
"xRadius=150&dataXML=" + escape(xml);
var out;
if (JsxwUserAgent.isIE()) {
out = "<div id='flash_warning' name='flash_warning'></div>";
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
out = "<div name='flash_warning'></div>";
out += "<embed src='" + swf + "' " +
"width='" + w + "' height='" + l + "' " +
"name='" + id + "' " + "id='" + id + "' " +
"align='TL' type='application/x-shockwave-flash' " +
"pluginspage='" + this.flashCodeBase + "'>" +
"</embed>";
}
return out;
}
}
var WlmFCH = new WlmFCH();
function CliTable() {
this.name = null;
this.th = new Array();
this.thixs = new Array();
this.rows = new Array();
}
function CliMixedResult() {
this.rs = new Array();
this.ts = new Array();
}
function ApResult() {
this.name = "";
this.apgroup = null;
this.location = null;
this.ip = null;
this.sp = null;
this.led = null;
this.nSta = 0;
this.mac = null;
this.gwmac = null;
this.gwip = null;
this.status = "Enabled";
this.bg_vaps  = new Array();
this.bg_essid = null;
this.bg_bssid = null;
this.bg_sta = "";
this.bg_ch = "";
this.bg_pwr = "";
this.bg_info = new ApInfo();
this.a_essid = null;
this.a_bssid = null;
this.a_sta = "";
this.a_ch = "";
this.a_pwr = "";
this.a_mode = null;
this.bg_mode = null;
this.a_info = new ApInfo();
this.a_vaps = new Array();
this.uptime = null;
this.bPhyTypeBG = false;
this.bPhyTypeA = false;
this.secure_jack = "disable";
this.strap = "disable";
this.pppoe = "disable";
this.flags = "";
this.outerIP = null;
}
function ApVaps(bssid, essid, mode,fwd_mode) {
this.bssid = bssid;
this.essid = essid;
this.mode  = mode;
this.forwardingMode = fwd_mode;
}
function ApInfo() {
this.bcast = "No";
this.vaps = new Array();
this.apconfig = null;
this.amconfig = null;
}
function apConfII( iApgroup, a_ch, bg_ch, bPhyTypeA, bPhyTypeBG, type, mode, apname, essid) {
var Profile80211  = "";
var ChLabel80211  = "";
var RxLabel80211  = "";
var TxLabel80211  = "";
var apgroup = profileHelper.getAPGroupObject(iApgroup);
var cmd  = "show ap config ";
cmd += (essid != null) ? "essid \""+essid+"\" " : "";
cmd += "ap-name \""+apname+"\"";
var xDoc = WebUtil.execXml(WebUtil.execCommandContextXml+"?"+cmd);
var apConfData  = WebUtil.parseCliTable(xDoc);
var acObj = apConfData[0].rows;
var typeId = (type == "g") ? 1 : 2;
this.channel = (type == "g") ? bg_ch : a_ch;
for(var i=0; i<acObj.length; i++) {
var param = acObj[i][0];
var value = (acObj[i][typeId] == "N/A") ? "" : acObj[i][typeId];
switch(param) {
case "Hide SSID": this.hidessid = value; break;
case "SSID enable": this.essidenable = value; break;
case "ESSID": this.essid = value; break;
case "Encryption": this.opmode = value; break;
case "WPA2 Pre-Auth": this.wpa2preauth = value; break;
case "Deny_Broadcast Probes": this.denybcast = value; break;
case "Short Preamble": this.pre = value; break;
case "RTS Threshold": this.rts = value; break;
case "Max Transmit Attempts": this.retry = value; break;
case "DTIM Interval": this.dtim = value; break;
case "Max Associations": this.maxcl = value; break;
case "Station Ageout Time": this.ageout = value; break;
case "WPA Hexkey": this.wapkey = value; break;
case "WPA Passphrase": this.wpapass = value; break;
case "Basic Rates": this.rates = value; break;
case "Transmit Rates": this.txrates = value; break;
case "Supported MCS set": this.mcsset = value; break;
case "VHT - Supported MCS map": this.vhtMcsSet = value; break;
case "VLAN": this.vlan = value; break;
case "Transmit Power": this.power = value; break;
case "Beacon Period": this.beacon = value; break;
case "Mode": this.mode = value; break;
case "Radio enable": this.onoff = value; break;
}
}
if( mode == null ) {
var domainProfile = profileHelper.getAPGroupProfileObject( apgroup, "Regulatory Domain profile" );
if( domainProfile != null ) {
for( var c=0; c<domainProfile.length; c++ ) {
for( var d=0; d<domainProfile[c].ctrls.length; d++ ) {
if( domainProfile[c].ctrls[d].label == "Country Code" ) {
this.country = domainProfile[c].ctrls[d].val;
break;
}
}
}
}
}
this.bssid = "";
this.pmgmt = "";
this.amode  = "";
this.bgmode = "";
this.aptype = "";
}
function apConf(r, i) {
this.location = r[0][i];
this.bssid = r[1][i];
this.channel = r[2][i];
this.essid = r[3[i]];
this.opmode =r[4][i];
this.wpa2preauth = r[5][i];
this.mode = r[6][i];
this.amode = r[7][i];
this.pre = r[8][i];
this.rts = r[9][i];
this.power = r[10][i];
this.retry = r[11][i];
this.dtim = r[13][i];
this.maxcl = r[14][i];
this.beacon = r[15][i];
this.rates = r[16][i];
this.txrates = r[17][i];
this.onoff = r[18][i];
this.pmgmt = r[19][i];
this.ageout = r[20][i];
this.vlan = r[21][i];
this.hidessid = r[22][i];
this.denybcast = r[23][i];
this.bgmode=r[24][i];
this.country=r[25][i];
this.wpakey = r[26][i];
this.wpapass = r[27][i];
this.aptype = "";
}
function ApamFormatter() {
this.bValid = true;
this.fmtId = function(o) {
var ids = new Array();
ids[ids.length] = "checkb";
ids[ids.length] = "";
ids[ids.length] = "ip";
ids[ids.length] = o.ip;
ids[ids.length] = "outerip";
ids[ids.length] = o.outerIP;
ids[ids.length] = "bssid";
ids[ids.length] = o.mac;
ids[ids.length] = "apgroup";
ids[ids.length] = o.apgroup;
ids[ids.length] = "location";
ids[ids.length] = o.location;
ids[ids.length] = "uptime";
ids[ids.length] = o.uptime;
ids[ids.length] = "name";
ids[ids.length] = o.name;
ids[ids.length] = "bginfo";
ids[ids.length] = (o.bg_mode.toUpperCase().match("AP"))? o.bg_sta+"/"+o.bg_ch+"/"+o.bg_pwr+"/"+o.bg_mxpwr : "";
ids[ids.length] = "ainfo";
ids[ids.length] = (o.a_mode.toUpperCase().match("AP"))? o.a_sta+"/"+o.a_ch+"/"+o.a_pwr+"/"+o.a_mxpwr : "";
ids[ids.length] = "sec-jack";
ids[ids.length] = o.secure_jack;
ids[ids.length] = "strap";
ids[ids.length] = o.strap;
ids[ids.length] = "pppoe";
ids[ids.length] = o.pppoe;
return ids;
}
this.get = function(o, name) {
switch (name) {
case "location": return o.location;
case "apgroup": return o.apgroup;
case "slotport": return this.formatsp(o.sp);
case "ip": return o.ip;
case "outerip": return o.outerIP;
case "essid": return o.essid;
case "bssid": return o.mac;
case "mode": return o.type;
case "stations": return o.nSta;
case "ap-type": return o.apType;
case "uptime": return o.uptime;
case "name": return o.name;
case "bginfo": return  (o.bg_mode.toUpperCase().match("AP"))? o.bg_sta+"/"+o.bg_ch+"/"+o.bg_pwr+"/"+o.bg_mxpwr : "";
case "ainfo": return (o.a_mode.toUpperCase().match("AP"))? o.a_sta+"/"+o.a_ch+"/"+o.a_pwr+"/"+o.a_mxpwr : "";
case "sec-jack": return o.secure_jack;
case "strap": return o.strap;
case "pppoe": return o.pppoe;
case "flags": return o.flags;
case "checkb": return "";
default: return null;
}
}
this.fmt = function(o, name) {
var out, url;
switch (name) {
case "location":
if (o.location == "-1.-1.-1")
{
return "Not set";
}
else
{
return o.location;
}
case "apgroup": return o.apgroup;
case "ip": return o.ip;
case "outerip": return o.outerIP;
case "essid": return o.essid;
case "slotport": return o.sp;
case "bssid": return o.mac;
case "mode": return o.type;
case "stations": return o.nSta;
case "uptime": return o.uptime;
case "name": return o.name;
case "bginfo":
var bstandard    = '';
var bht         = "";
if(o.bg_ht != ""){
if(o.bg_ht == 'HT')
bht = 'n';
else if(o.bg_ht == 'VHT')
bht = 'ac';
}
if(o.bg_ch!=""){
if((o.bg_ch).charAt((o.bg_ch).length-1) == 'E')
bstandard = bht+"(80)";
else if((o.bg_ch).charAt((o.bg_ch).length-1) == '+' || (o.bg_ch).charAt((o.bg_ch).length-1) == '-')
bstandard = bht+"(40)";
else
bstandard = bht+"(20)";
}
return  (o.bg_mode.toUpperCase().match("AP"))? o.bg_sta+"/"+o.bg_ch+"/"+o.bg_pwr+"/"+o.bg_mxpwr+"/"+(o.bg_ht.length > 0?bstandard:"No") : "N/A";
case "ainfo":
var astandard    = '';
var aht         = "";
if(o.a_ht != ""){
if(o.a_ht == 'HT')
aht = 'n';
else if(o.a_ht == 'VHT')
aht = 'ac';
}
if(o.a_ch!=""){
if((o.a_ch).charAt((o.a_ch).length-1) == 'E')
astandard = aht+"(80)";
else if((o.a_ch).charAt((o.a_ch).length-1) == '+' || (o.a_ch).charAt((o.a_ch).length-1) == '-')
astandard = aht+"(40)";
else
astandard = aht+"(20)";
}
return (o.a_mode.toUpperCase().match("AP")||"MPP+AP" == o.a_mode.toUpperCase())? o.a_sta+"/"+o.a_ch+"/"+o.a_pwr+"/"+o.a_mxpwr+"/"+(o.a_ht.length > 0?astandard:"No") : "N/A";
case "ap-type": return o.apType;
case "sec-jack": return o.secure_jack;
case "strap": return o.strap;
case "pppoe": return o.pppoe;
case "flags": return o.flags;
case "checkb":
var s = "<INPUT type=\"radio\" class='radiocheckbox' name='apselect'";
s += "\" size='5' onClick='ApamSearch.selectRowPre(this)'>";
return s;
default: return "&nbsp;";
}
}
this.details = function(o) {
return "";
}
this.formatsp = function(sp) {
var slot = 0;
if(sp) {
var a = sp.split("/");
var slot = 100 * parseInt(a[0]);
slot += parseInt(a[1]);
}
return slot;
}
this.formatloc = function(loc) {
var l = "";
if(loc) {
var a = loc.split(".");
l = a[0]+a[1]+a[2];
}
return l;
}
}
function ApamSearch() {
this.query = new JsxwQuery();
this.pageSize = 10;
this.start = 0;
this.pageSizes = new Array(1,5, 10, 25, 50, 100);
this.sortCriteria = "";
this.clazz = "all";
this.refresher = null;
this.bRadioDetails = false;
this.wr = null;
this.cliflags = [];
this.essid = "";
this.loc = this.name = this.ip = null;
this.asum = null;
this.bgsum = null;
this.title = "";
this.sorter = new SrchRsltTblI();
this.sorter.sc = new Array("name", "asc", "apgroup", "asc", "ip", "outerip", "asc", "ap-type", "asc", "bssid", "asc", "bginfo", "asc", "ainfo", "sec-jack", "asc", "strap", "asc", "uptime", "asc", "pppoe", "asc");
this.sorter.columns = new Array("checkb", "", "name", "Name", "apgroup", "AP Group", "ip", "AP IP", "outerip", "Outer AP IP", "ap-type", "AP Type", "bginfo", ".bg Clients/Channel/ EIRP/MaxEIRP/Standard", "ainfo", ".a Clients/Channel/ EIRP/MaxEIRP/Standard", "sec-jack", "Enet 1", "strap", "IPSEC", "uptime", "Uptime", "pppoe", "PPPoE", "flags", "Flags");
this.sorter.groupBy = null;
this.sorter.groupBys = null;
this.sorter.listener = "ApamSearch";
this.sorter.formatter = new ApamFormatter();
this.sorter.bValid = true;
this.srch= false;
this.nodeToString = function(x) {
var s = "";
if (x.nodeValue != null) s += x.nodeValue;
for (var i = x.firstChild; i != null; i = i.nextSibling) {
s += this.nodeToString(i);
}
return s;
}
this.beginTable = function() {
var s = "<TABLE class='datatable'><TBODY>";
return s;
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
this.addToolbar = function()
{
var s = "<CENTER><TABLE><TBODY>";
s += "<tr><td colspan='11' align='center'>"
s += this.cliflags.join(" ");
s += "</td></tr>";
s += "<tr><td colspan='11' align='center'>";
s += "Channel followed by \"*\" indicates channel selected due to unsupported configured channel.";
s += "</td></tr>";
s += "<TR><TD>";
s += "<INPUT type=\"button\" name='status' value=\"Status\" class=\"button\" onClick = 'ApamSearch.getApStatus()'>";
s += "</TD><TD>";
s += "<INPUT type=\"button\" name='profile' value=\"Profile\" class=\"button\" onClick = 'ApamSearch.getApProfile()'>";
s += "</TD><TD>";
if(ApView.amuser) {
s += "<INPUT type=\"button\" name='act' value=\"AP Activity\" class=\"button\" onClick = 'ApamSearch.getApActivity()'>";
s += "</TD><TD>";
s += "<INPUT type=\"button\" name='pcap' value=\"Packet Capture\" class=\"button\" onClick = 'ApamSearch.doApPcap()'>";
s += "</TD><TD>";
s += "<form method='post' enctype='multipart/form-data' name='airMagnetForm' onSubmit='return false'>";
s += "<input type='hidden' name='opcode' />";
s += "<input type='hidden' name='operand' />";
s += "<INPUT type=\"button\" name='airmagnet' value=\"Launch AirMagnet\" class=\"button\" onClick = 'ApamSearch.exportAirMagnetToFile()'>";
s += "</form>";
s += "</TD><TD align='center'>";
}
s += "<INPUT type=\"button\" name='ping' value=\"Ping\" class=\"button\" onClick = 'ApamSearch.pingAp()'>";
s += "</TD><TD>";
s += "<INPUT type=\"button\" name='overview' value=\"Overview\" class=\"button\" onClick = 'ApamSearch.amFunction(\"overview\")'>";
s += "</TD><TD>";
s += "<INPUT type=\"button\" name='usb' value=\"USB\" class=\"button\" onClick = 'ApamSearch.getUSBInfo()'>";
s += "</TD><TD align='left'>";
s += "<INPUT type=\"button\" name='switching' value=\"Ethernet Switching\" class=\"button\" onClick = 'ApamSearch.getSwitchingInfo()'>";
s += "</TD>";
s += "<TD colspan='6' align='left'> <INPUT type=\"button\" name='clients' value=\"802 11K Report\" class=\"button\" onClick = 'ApamSearch.report11k()'></td>";
s += "</TR></TBODY></TABLE></CENTER>";
s += "<br /><br />";
s += "<!-- dummy iframe to reveive AirMagnet config file result -->";
s += "<iframe name='wms-cgi-export' style='display: none' src='/images/arubalogo.gif'></iframe>";
var div = document.getElementById("toolbar");
div.innerHTML = s;
ApView.show("toolbar", true);
}
this.populateAll = function(selrow) {
if(selrow >= 0) {
ApView.createPage(this.essid);
ApView.addSearchAgent(this.essid, this.loc, this.name, this.ipaddr);
}
ApView.hideAll();
var st= (this.srch)? "Hide Search" : "Search";
SrchH.sort(this.wr, this.sorter.sc, this.sorter.formatter);
this.sorter.bCheck = false;
var div = document.getElementById("displaytitle");
if(null == this.essid || "" == this.essid)
div.innerHTML = "<h2 class=\"sectiontitle\"><em>"+WebUtil.switchKeyword+" ></em> Access Points</h2>";
else
div.innerHTML = "<h2 class=\"sectiontitle\"><em>WLAN ></em> "+this.essid+"</h2>";
ApView.show("displaytitle", true);
var vm = ApView.show("searchlink", true);
vm.innerHTML = "<H3>Search</H3><A href='javascript:void(ApView.toggleSearch())' style='right:15px'>"+st+"</A>";
var subar = this.wr.slice(this.start, this.start + this.pageSize);
var s = this.genResultTable(this.sorter, subar, null, "apam-search-result-table", this.sorter.listener,
this.start, this.pageSizes, this.pageSize,
subar.length, this.wr.length);
var div = document.getElementById("apcontainer");
div.innerHTML =  "<DIV class='containerheader' id='searchlink'><H3 align='left'>Search Results</H3><A class='searchagain' href='javascript:void(ApView.toggleSearch())' style='right:15px'>"+st+"</A></DIV>";
div.innerHTML += s;
ApView.show("apcontainer", true);
this.addToolbar();
var b = document.getElementsByName("Search");
if(b[0])
b[0].value = "Search";
var tableObj = document.getElementById("apam-search-result-table");
tableObj.className = "datatable monitor_accesspoints zebrastrip";
var checks = document.getElementsByName("apselect");
selrow -= this.start;
if(selrow >= 0) {
checks[selrow].checked = true;
this.selectRow(checks[selrow]);
}
if(null != this.refresher)
clearTimeout(this.refresher);
this.refresher = setTimeout("ApamSearch.search(\""+this.essid+"\")",30000);
return;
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
this.parseCliTable = function(data) {
var mr = new CliMixedResult();
var ts = mr.ts;
var rs = mr.rs;
var dom = data;
for (var i = dom.firstChild; i != null; i = i.nextSibling) {
if (i.tagName != "re") continue;
var j = (i.hasChildNodes()) ? i.firstChild : null;
if (j != null && j.tagName == "data") {
for (;j != null; j = j.nextSibling) {
if (j.tagName != "data") break;
var dn = j.getAttribute("name");
rs[rs.length] = this.nodeToString(j);
}
}
if (j != null && j.tagName == "ERROR") {
for (;j != null; j = j.nextSibling) {
rs[rs.length] = this.nodeToString(j);
}
}
for (;j != null; j = j.nextSibling) {
if (j.tagName != "t") break;
var tn = j.getAttribute("tn");
var t = ts[ts.length] = new CliTable();
t.name = tn;
for (var k = j.firstChild; k != null; k = k.nextSibling) {
if (k.tagName == "th") {
for (var l = k.firstChild; l != null; l = l.nextSibling) {
if (l.tagName != "h" ||
l.nodeValue==null) continue;
t.th[t.th.length] =
JsspCore.trim(this.nodeToString(l));
}
}
else if (k.tagName == "r") {
var r = t.rows[t.rows.length] = new Array();
for (var l = k.firstChild; l != null; l = l.nextSibling) {
if (l.tagName != "c") continue;
r[r.length] = this.nodeToString(l);
}
}
}
for (var k = 0; k < t.th.length; k++) {
t.thixs[JsspCore.trim(t.th[k].toLowerCase())] = k;
}
}
if (null != j && j.tagName == "data") {
for (;j != null; j = j.nextSibling) {
if (j.tagName != "data") break;
var dn = j.getAttribute("name");
rs[rs.length] = this.nodeToString(j);
}
}
}
return mr;
}
this.onGroupByChange = function(x) {
var n = x.options[x.selectedIndex].value;
if (n.length <= 0) n = null;
this.sorter.groupBy = n;
if (n) SrchH.scSetActive(this.sorter.sc, n);
this.gotoPage();
}
this.toggleGroup = function(x) {
SrchH.toggleGroup(x);
}
this.getRowObject = function(b,e) {
for(var inti = 0; inti < this.wr.length; inti++) {
if(this.wr[inti].bssid == b && this.wr[inti].essid == e)
return this.wr[inti];
}
return null;
}
this.openApDebug = function() {
window.open("/screens/wms/wms.wlan-monitor.ng.html", "apdebug");
}
this.disassociateStation = function(bssid, ptype)
{
var stations = ("a" == ptype)? ApDetails.astas : ApDetails.bgstas;
if(stations && 0 == stations.length)
return;
var cb = document.getElementsByName("staselect");
if(cb.length > 0) {
if(!window.confirm("Are you sure you want to deauthenticate the user?"))
return;
}
for(var inti = 0; inti < cb.length; inti++)
{
var xDoc =
WebUtil.execXml (WebUtil.execCommandContextXml +
"?exit $ stm kick-off-sta "+stations[inti]+" "+bssid);
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode))
{
alert ("Error disassociating station..."+WebUtil.isError(dataNode));
return;
}
}
alert("Stations Disassociated From AP");
this.getAPStatus();
}
this.getRadioSelect = function(o, bCallFromProfile)
{
var s = "<CENTER><TABLE><TBODY>";
s += "<TR>";
if(true == bCallFromProfile) {
s += "<TD><INPUT type=\"checkbox\" class=\"radiocheckbox\" name='general' onClick = 'ApDetails.toggleGenDisplay()'";
s += " size='5' checked> General";
s += "</TD>";
}
if(true == o.bPhyTypeBG) {
s += "<TD><INPUT type=\"checkbox\" class=\"radiocheckbox\" name='bgradio' onClick = 'ApDetails.toggleBGDisplay()'";
s += " size='5' checked> 802.11g Radio";
s += "</TD>";
}
if(true == o.bPhyTypeA) {
s += "<TD><INPUT type=\"checkbox\" class=\"radiocheckbox\" name='aradio' onClick = 'ApDetails.toggleADisplay()'";
s += " size='5' checked> 802.11a Radio";
s += "</TD>";
}
s += "</TR></TBODY></TABLE></CENTER>";
return s;
}
this.showLocalAps = function(mode, mac, ip)
{
var s = "<DIV id='amaplist' class='genericconatiner'>";
s += "<DIV class='containerheader'><H3>Listening Air Monitors/APs</H3></DIV>";
s += "<TABLE class='datatable'><TBODY>";
s += "<TR><TH>Location</TH><TH>IP Address</TH></TR>"
var dr = WebUtil.executeCommand("show stm ap-list");
var mr = this.parseCliTable(dr);
if(null != mr || null != mr.ts[0]) {
for(var inti = 0; inti < mr.ts[0].rows.length; inti++) {
var r = mr.ts[0].rows[inti];
if("am-ap" == mode) {
var url = ArciHelper.buildFullUrl(window.location.hostname,"/screens/wmsi/monitor.am.html?mode="+mode+"&am-ip="+ip+ "&bssid="+mac+"&ea-from=ap" + "&ea-ssid=" + escape(r[2]) + "&ea-ip=" + ip);
}
else {
var url = ArciHelper.buildFullUrl(window.location.hostname,"/screens/wmsi/monitor.am.html?mode="+mode+"&am-ip=" + ip + "&mac="+mac+"&ea-from=sta" +"&ea-ip=" + ip);
}
s += "<TR><TD>";
s += "<a href='" + url + "'>" + r[2] + "</a>";
s += "</TD><TD>" + r[0] + "</TD></TR>";
}
}
s += "</TBODY></TABLE><DIV>";
var vm = WebUtil.nonConfigShow("stationdisplay", true);
vm.innerHTML = s;
}
this.displayAMSelect = function(infotype, row, mode)
{
var vm = WebUtil.nonConfigShow("displayArea", false);
vm.innerHTML = "";
var title = "<H2 class='sectiontitle'\> <em> Access Point ";
title += this.wr[row].ip;
title += " \> </em> "+infotype+"</H2>";
var s = ApamSearch.getNavigator(title,"ApamSearch.populateAll"+row+",\""+this.clazz+"\",\""+this.name+"\")");
vm.innerHTML = s;
vm.innerHTML += "<div id='\stationdisplay\' class='genericcontainer'></div>";
var vm = WebUtil.nonConfigShow("displayArea", true);
var mac = (null == this.wr[row].bg_bssid)? this.wr[row].a_bssid : this.wr[row].bg_bssid;
if("Master" == this.switchType)
ASel.showAms(mac, mode);
else
this.showLocalAps(mode, mac, this.wr[row].ip);
}
this.getUSBInfo = function() {
var row = -1;
var cb = document.getElementsByName("apselect");
for(var inti = 0; inti < cb.length; inti++) {
if(cb[inti].checked) {
if(row == -1)
row = inti;
else {
alert("Select only one row for this action");
return;
}
}
}
if(row == -1) {
alert("Please select an AP first");
return;
}
row += this.start;
var b = document.getElementsByName("act")[0];
if(b)
b.value = "Please Wait...";
var cmd = "show ap debug usb";
cmd += " ip-addr " + this.wr[row].ip;
var dr = WebUtil.executeCommand(cmd);
if(!dr) {
alert("Error executing command");
return;
}
var mr = ApamSearch.parseCliTable(dr);
if(!mr || !mr.ts[0] || !mr.ts[0].rows)
return;
if(mr.ts[0].rows.length > 1) {
clearTimeout(this.refresher);
this.refresher = null;
WebUtil.nonConfigShow("toolbar", false);
if(null == this.essid || "" == this.essid)
var s = this.getNavigator("<H2 class='sectiontitle'> <em>"+WebUtil.switchKeyword + " \> Access Point " + this.wr[row].ip + " > </em> USB Information </H2>",
"ApamSearch.populateAll("+row+")");
else
var s = this.getNavigator("<H2 class='sectiontitle'> <em> WLAN " + this.essid + " \> Access Point " + this.wr[row].ip + " > </em> USB Information </H2>",
"ApamSearch.populateAll("+row+")");
var div = document.getElementById("displaytitle");
div.innerHTML = s;
s = "<DIV id='amaplist' class='genericconatiner'>";
s += "<TABLE class='datatable'><TBODY>";
s += "<TR><TH>Parameter</TH><TH>Value</TH></TR>"
for(j = 0; j < mr.ts[0].rows.length; j++) {
r = mr.ts[0].rows[j];
s += "<TR><TD>" + r[0] + "</TD><TD>" + r[1] + "</TD></TR>";
}
s += "</TBODY></TABLE><DIV>";
var vm = WebUtil.nonConfigShow("apcontainer", true);
vm.innerHTML = s;
}
else {
alert("Unavailable");
}
return;
}
this.getSwitchingInfo = function() {
var row = -1;
var cb = document.getElementsByName("apselect");
for(var inti = 0; inti < cb.length; inti++) {
if(cb[inti].checked) {
if(row == -1)
row = inti;
else {
alert("Select only one row for this action");
return;
}
}
}
if(row == -1) {
alert("Please select an AP first");
return;
}
row += this.start;
var b = document.getElementsByName("act")[0];
if(b)
b.value = "Please Wait...";
var cmd = "show ap debug switching";
cmd += " ip-addr " + this.wr[row].ip;
xDoc = WebUtil.execXml (WebUtil.execCommandContextXml + "?" + cmd);
var dr =  WebUtil.getResult(xDoc);
if(!dr) {
alert("Error executing command");
return;
}
var tbl = WebUtil.parseCliTable(xDoc);
clearTimeout(this.refresher);
this.refresher = null;
WebUtil.nonConfigShow("toolbar", false);
if(null == this.essid || "" == this.essid)
var s = this.getNavigator("<H2 class='sectiontitle'> <em>"+WebUtil.switchKeyword + " \> Access Point " + this.wr[row].ip + " > </em> Switching Information </H2>",
"ApamSearch.populateAll("+row+")");
else
var s = this.getNavigator("<H2 class='sectiontitle'> <em> WLAN " + this.essid + " \> Access Point " + this.wr[row].ip + " > </em> Switching Information </H2>",
"ApamSearch.populateAll("+row+")");
var div = document.getElementById("displaytitle");
div.innerHTML = s;
s = "<DIV id='switchList' class='genericcontainer'>";
for (k = 0; k < tbl.length; k++)
{
s += "<div class='genericcontainer' align='left'>";
if (tbl[k].name != null) {
s += "<div class='genericcontainer' align='left'><h3>" +
tbl[k].name + "</h3></div>";
}
s += "<table class='datatable'";
if (tbl[k].name != null)
{
s += "name='" + tbl[k].name + "'";
}
s += "><tbody>";
s += "<tr>";
for (var j = 0; j < tbl[k].th.length; j++)
{
s += "<th>" + tbl[k].th[j] + "</th>";
}
s += "</tr>";
for (var i = 0; i < tbl[k].rows.length; i++)
{
s += "<tr>";
for (var j = 0; j < tbl[k].rows[i].length; j++)
{
if (j == 0 && tbl[k].rows[i].length > 1) {
s += "<td class='labelcell'>" + tbl[k].rows[i][j] + "</td>";
} else {
s += "<td>" + tbl[k].rows[i][j] + "</td>";
}
}
s += "</tr>";
}
s += "<tr></tr>";
s += "</tbody>";
s += "</table>";
s +="</div>";
}
s += "</DIV>";
var vm = WebUtil.nonConfigShow("apcontainer", true);
vm.innerHTML = s;
return;
}
this.getApActivity = function() {
var row = -1;
var cb = document.getElementsByName("apselect");
for(var inti = 0; inti < cb.length; inti++) {
if(cb[inti].checked) {
if(row == -1)
row = inti;
else {
alert("Select only one row for this action");
return;
}
}
}
if(row == -1) {
alert("Please select an AP first");
return;
}
row += this.start;
var b = document.getElementsByName("act")[0];
if(b)
b.value = "Please Wait...";
var cmd = "show ap bss-table";
if(null !== this.essid && "" != this.essid)
cmd += " essid " + this.essid;
if (WebUtil.validateIPv4(this.wr[row].ip) == "") {
cmd += " ip-addr " + this.wr[row].ip;
} else {
cmd += " ip6-addr " + this.wr[row].ip;
}
var dr = WebUtil.executeCommand(cmd);
if(!dr) {
alert("Error executing command");
return;
}
var mr = ApamSearch.parseCliTable(dr);
if(!mr || !mr.ts[0] || !mr.ts[0].rows)
return;
if(mr.ts[0].rows.length > 1) {
clearTimeout(this.refresher);
this.refresher = null;
WebUtil.nonConfigShow("toolbar", false);
if(null == this.essid || "" == this.essid)
var s = this.getNavigator("<H2 class='sectiontitle'> <em>"+WebUtil.switchKeyword + " \> Access Point " + this.wr[row].ip + " > </em> Activity </H2>",
"ApamSearch.populateAll("+row+")");
else
var s = this.getNavigator("<H2 class='sectiontitle'> <em> WLAN " + this.essid + " \> Access Point " + this.wr[row].ip + " > </em> Activity </H2>",
"ApamSearch.populateAll("+row+")");
var div = document.getElementById("displaytitle");
div.innerHTML = s;
s = "<DIV id='amaplist' class='genericconatiner'>";
s += "<TABLE class='datatable'><TBODY>";
s += "<TR><TH>ESSID</TH><TH>BSSID</TH><TH>Radio Type</TH></TR>"
for(j = 0; j < mr.ts[0].rows.length; j++) {
r = mr.ts[0].rows[j];
if(null == r[5].match("apm") && "e" != r[4]) {
var url = ArciHelper.buildFullUrl(window.location.hostname, "/screens/wmsi/monitor.am.html?mode=am-ap&am-ip="+this.wr[row].ip+"&bssid="+r[0]+"&ea-from=ap&ea-ssid=" + escape(r[1])+"&ea-ip=" + this.wr[row].ip);
s += "<TR><TD>" ;
s += WebUtil.parseESSIDwithSpaces(r[1]);
s += "</TD><TD>";
s += "<a href='" + url + "'>" + r[0] + "</a>";
if(r[4]!="e1" && r[4]!="e2" && r[4]!="e3" && r[4]!="e4")
s += "</TD><TD> 802.11"+r[4]+"</TD></TR>";
else
s += "</TD><TD>"+r[4]+"</TD></TR>";
}
}
s += "</TBODY></TABLE><DIV>";
var vm = WebUtil.nonConfigShow("apcontainer", true);
vm.innerHTML = s;
}
else {
if(null != this.wr[row].ip && mr.ts[0].rows.length) {
var r = mr.ts[0].rows[0];
var url = ArciHelper.buildFullUrl(window.location.hostname, "/screens/wmsi/monitor.am.html?mode=am-ap&am-ip="+this.wr[row].ip+"&bssid="+r[0]+"&ea-from=ap&ea-ssid=" + escape(r[1])+"&ea-ip=" + this.wr[row].ip);
window.location.href  = url;
}
}
return;
}
this.doApPcap = function() {
var row = -1;
var cb = document.getElementsByName("apselect");
for(var inti = 0; inti < cb.length; inti++) {
if(cb[inti].checked) {
if(row == -1)
row = inti;
else {
alert("Select only one row for this action");
return;
}
}
}
if(row == -1) {
alert("Please select an AP first");
return;
}
row += this.start;
var cmd = "show ap bss-table";
if(null !== this.essid && "" != this.essid)
cmd += " essid \"" + this.essid + "\"";
if (WebUtil.validateIPv4(this.wr[row].ip) == "") {
cmd += " ip-addr " + this.wr[row].ip;
} else {
cmd += " ip6-addr " + this.wr[row].ip;
}
var dr = WebUtil.executeCommand(cmd);
if(!dr) {
alert("Error executing command");
return;
}
var mr = ApamSearch.parseCliTable(dr);
if(!mr || !mr.ts[0] || !mr.ts[0].rows)
return;
var b = document.getElementsByName("pcap")[0];
if(b)
b.value = "Please Wait...";
if(mr.ts[0].rows.length > 1) {
clearTimeout(this.refresher);
this.refresher = null;
WebUtil.nonConfigShow("toolbar", false);
if(null == this.essid || "" == this.essid)
var s = this.getNavigator("<H2 class='sectiontitle'> <em>"+WebUtil.switchKeyword+" \> Access Point " + this.wr[row].ip + " > </em> Packet Capture </H2>", "ApamSearch.populateAll("+row+")");
else
var s = this.getNavigator("<H2 class='sectiontitle'> <em>WLAN " + this.essid + " \> Access Point " + this.wr[row].ip + " > </em> Packet Capture </H2>", "ApamSearch.populateAll("+row+")");
var div = document.getElementById("displaytitle");
div.innerHTML = s;
s = "<DIV id='amaplist' class='genericcontainer'>";
s += "<TABLE class='datatable'><TBODY>";
s += "<TR><TH>ESSID</TH><TH>BSSID</TH><TH>Radio Type</TH></TR>";
for(j = 0; j < mr.ts[0].rows.length; j++) {
var r = mr.ts[0].rows[j];
if(null == r[5].match("apm") && "e" != r[4]) {
var url = ArciHelper.buildFullUrl(window.location.hostname,"/screens/wmsi/monitor.am.html?mode=am-pcaps&am-ip="+this.wr[row].ip+"&mac="+r[0]+ "&ea-from=ap&ea-ssid=" + escape(r[1])+"&ea-ip=" + this.wr[row].ip);
s += "<TR><TD>" + r[1] + "</TD><TD>";
s += "<a href='" + url + "'>" + r[0] + "</a>";
s += "</TD><TD> 802.11"+r[4]+" </TD></TR>";
}
}
s += "</TBODY></TABLE><DIV>";
var vm = WebUtil.nonConfigShow("apcontainer", true);
vm.innerHTML = s;
}
else {
if(null != this.wr[row].ip && mr.ts[0].rows.length) {
var r = mr.ts[0].rows[0];
var url = ArciHelper.buildFullUrl(window.location.hostname,"/screens/wmsi/monitor.am.html?mode=am-pcaps&am-ip="+this.wr[row].ip+"&mac="+r[0]+"&ea-from=ap&ea-ssid=" + escape(r[1])+"&ea-ip=" + this.wr[row].ip);
window.location.href  = url;
}
}
return;
}
this.getApStatusII = function() {
var keyword = new Array();
var apgroup = profileHelper.getAPGroupObject("default");
var ssidp=profileHelper.getAPGroupSSIDProfile(apgroup);
if (ssidp!=null) {
for (var i=0; i<ssidp.length; i++) {
for (var k=0; k<ssidp[i].ctrls.length; k++) {
if (ssidp[i].ctrls[k].label=="ESSID") {
alert(ssidp[i].ctrls[k].val);
}
}
}
}
}
this.getWmsProbeListObj = function() {
var cmd = "show wms probe";
var xDoc = WebUtil.executeCommand( cmd );
var dataNode = null;
if( xDoc != null )
dataNode = WebUtil.getResult( xDoc );
if( WebUtil.isError( dataNode ) ) {
alert( "Error getting information: " + WebUtil.isError( dataNode ) );
return;
}
return this.getWmsProbeObj( dataNode );
}
this.getWmsProbeObj = function( node ) {
var dataNode = (node == null) ? this.getWmsProbeListObj() : node;
var apList = new Array();
var rNode  = dataNode.getElementsByTagName('r');
for( var i=0; i<rNode.length; i++ ) {
var wLength = apList.length;
var resNode = rNode[i].childNodes;
apList[wLength] = new Object();
apList[wLength].monethmac = ( resNode[0].hasChildNodes() ) ? resNode[0].childNodes[0].nodeValue : "";
apList[wLength].bssid     = ( resNode[1].hasChildNodes() ) ? resNode[1].childNodes[0].nodeValue : "";
apList[wLength].phytype   = ( resNode[2].hasChildNodes() ) ? resNode[2].childNodes[0].nodeValue : "";
apList[wLength].ipaddr    = ( resNode[3].hasChildNodes() ) ? resNode[3].childNodes[0].nodeValue : "";
apList[wLength].lmsipaddr = ( resNode[4].hasChildNodes() ) ? resNode[4].childNodes[0].nodeValue : "";
apList[wLength].scan      = ( resNode[5].hasChildNodes() ) ? resNode[5].childNodes[0].nodeValue : "";
apList[wLength].status    = ( resNode[6].hasChildNodes() ) ? resNode[6].childNodes[0].nodeValue : "";
apList[wLength].polls     = ( resNode[7].hasChildNodes() ) ? resNode[7].childNodes[0].nodeValue : "";
apList[wLength].ageout    = ( resNode[8].hasChildNodes() ) ? resNode[8].childNodes[0].nodeValue : "";
}
return apList;
}
this.getApActiveNode = function() {
var cmd = "";
cmd = "?show ap active";
var xDoc = WebUtil.execXml( WebUtil.execCommandContextXml+cmd);
var dataNode = (xDoc != null) ? WebUtil.getResult(xDoc) : null;
var errStr   = "";
if( errStr = WebUtil.isError(dataNode) )
alert(errStr);
return dataNode;
}
this.getApActiveObj = function() {
var dataNode = this.getApActiveNode();
var rObj = new Array();
var rLength = 0;
var node = dataNode.getElementsByTagName("r");
for( var i=0; i<node.length; i++ ) {
rLength = rObj.length;
rObj[rLength] = new Object();
rObj[rLength].name    = ( node[i].childNodes[0].hasChildNodes() ) ? node[i].childNodes[0].childNodes[0].nodeValue : "";
rObj[rLength].apgroup = ( node[i].childNodes[1].hasChildNodes() ) ? node[i].childNodes[1].childNodes[0].nodeValue : "";
rObj[rLength].ipaddr  = ( node[i].childNodes[2].hasChildNodes() ) ? node[i].childNodes[2].childNodes[0].nodeValue : "";
rObj[rLength].gclient = ( node[i].childNodes[3].hasChildNodes() ) ? node[i].childNodes[3].childNodes[0].nodeValue : "";
rObj[rLength].gchpwr  = ( node[i].childNodes[4].hasChildNodes() ) ? node[i].childNodes[4].childNodes[0].nodeValue : "";
rObj[rLength].aclient = ( node[i].childNodes[5].hasChildNodes() ) ? node[i].childNodes[5].childNodes[0].nodeValue : "";
rObj[rLength].achpwr  = ( node[i].childNodes[6].hasChildNodes() ) ? node[i].childNodes[6].childNodes[0].nodeValue : "";
rObj[rLength].aptype  = ( node[i].childNodes[7].hasChildNodes() ) ? node[i].childNodes[7].childNodes[0].nodeValue : "";
rObj[rLength].flag    = ( node[i].childNodes[8].hasChildNodes() ) ? node[i].childNodes[8].childNodes[0].nodeValue : "";
rObj[rLength].status  = ( node[i].childNodes[9].hasChildNodes() ) ? node[i].childNodes[9].childNodes[0].nodeValue : "";
}
return rObj;
}
this.exportAirMagnetToFile = function( mode, amObj ) {
var filterObj = new Object();
filterObj.fStatus = 'up';
filterObj.fUnprov = 'unprovisioned';
var apObj = ApUtil.filterOutputBy( filterObj );
var wmsProbeObj = this.getWmsProbeListObj();
var apActiveObj = this.getApActiveObj();
var searchIpAddr = "";
var row = -1;
var cmd = "";
if( mode == null ) {
var cb = document.getElementsByName("apselect");
for(var inti = 0; inti < cb.length; inti++) {
if(cb[inti].checked) {
if(row == -1)
row = inti;
else {
alert("Select only one row for this action");
return;
}
}
}
if(row == -1) {
alert("Please select an AP first.");
return;
}
searchIpAddr = this.wr[row].ip;
} else
searchIpAddr = amObj.ipaddr;
var apRes = ApUtil.searchListFor( "ipaddr", searchIpAddr, apObj );
if( apRes[0] != null ) {
if( mode == null )
alert( "Please provision AP first." );
else
alert( "Please provision AM first." );
return;
}
var wmsRes = ApUtil.searchListFor( "ipaddr", searchIpAddr, wmsProbeObj );
var apInfoRes  = ApUtil.searchListFor( "ipaddr", searchIpAddr, apActiveObj );
var airMagnetData =this.constructAirMagnetFileContent( wmsRes, apInfoRes[0] );
var opcode  = document.getElementsByName( 'opcode' )[0];
var operand = document.getElementsByName( 'operand' )[0];
opcode.value  = 'export-client-data';
operand.value = airMagnetData;
document.forms.airMagnetForm.action = WmsHelper.wmsCgiExportAcf;
document.forms.airMagnetForm.submit();
return;
}
this.constructAirMagnetFileContent = function( wObj, aObj ) {
var swdata = WebUtil.getSwitchIpNetmask();
var str    = "";
var keyword = new Array();
var apmode = new Object();
apmode.amode = "";
apmode.gmode = "";
apmode.achannel = null;
apmode.gchannel = null;
apmode.abssid = null;
apmode.gbssid = null;
keyword['swaddr'] = "SWITCH_IPADDR=";
keyword['ipaddr'] = "AP_IPADDR=";
keyword['apname']  = "AP_NAME=";
keyword['apmode'] = "AP_MODE=";
keyword['apBch']  = "AP_802_11B_CHANNEL=";
keyword['apAch']  = "AP_802_11A_CHANNEL=";
keyword['bssidB'] = "BSSID_80211B=";
keyword['bssidA'] = "BSSID_80211A=";
if( aObj.achpwr != "" ) {
if( aObj.achpwr.match("AP") != null ) {
apmode.amode = "AP";
var temp = aObj.achpwr.split(":");
temp = temp[1].split("/");
apmode.achannel = temp[0];
apmode.apower   = temp[1];
apmode.amxpower   = temp[2];
} else
apmode.amode = "AM";
}
if( aObj.gchpwr != "" ) {
if( aObj.gchpwr.match("AP") != null ) {
apmode.gmode = "AP";
var temp = aObj.gchpwr.split(":");
temp = temp[1].split("/");
apmode.gchannel = temp[0];
apmode.gpower   = temp[1];
apmode.gmxpower   = temp[2];
} else
apmode.gmode = "AM";
}
var opmode = this.apOpMode( apmode );
for( var i=0; i<wObj.length; i++ ) {
if( wObj[i].phytype.match("AG") != null ) {
if( apmode.amode == "" )
apmode.gbssid = wObj[i].bssid;
else if( apmode.gmode == "" )
apmode.abssid = wObj[i].bssid;
} else if( wObj[i].phytype.match("A") != null )
apmode.abssid = wObj[i].bssid;
else if( wObj[i].phytype.match("G") != null )
apmode.gbssid = wObj[i].bssid;
}
str = keyword['swaddr'] + swdata.ipaddr;
str += "\n" + keyword['ipaddr'] + aObj.ipaddr;
str += "\n" + keyword['apname'] + aObj.name;
str += "\n" + keyword['apmode'] + opmode;
str += (apmode.achannel != null ) ? "\n" + keyword['apAch'] + apmode.achannel : "";
str += (apmode.gchannel != null ) ? "\n" + keyword['apBch'] + apmode.gchannel : "";
str += (apmode.abssid != null ) ? "\n" + keyword['bssidA'] + apmode.abssid : "";
str += (apmode.gbssid != null ) ? "\n" + keyword['bssidB'] + apmode.gbssid : "";
return str;
}
this.apOpMode = function( apmode ) {
var o=0;
if( apmode.amode == "" ) {
if( apmode.gmode == "AP" ) o = 1;
else if( apmode.gmode == "AM" ) o = 2;
else ;
} else if( apmode.gmode == "" ) {
if( apmode.amode == "AP" ) o = 1;
else if( apmode.amode == "AM" ) o = 2;
else ;
} else {
if( apmode.amode == "AP" && apmode.gmode == "AP" ) o = 1;
else if( apmode.amode == "AM" && apmode.gmode == "AM" ) o = 2;
else if( (apmode.amode == "AP" && apmode.gmode == "AM" ) || (apmode.amode == "AM" && apmode.gmode == "AP" ) ) o = 3;
else ;
}
return o;
}
this.locateAp = function() {
var row = -1;
var cb = document.getElementsByName("apselect");
for(var inti = 0; inti < cb.length; inti++) {
if(cb[inti].checked) {
if(row == -1)
row = inti;
else {
alert("Select only one row for this action");
return;
}
}
}
if(row == -1) {
alert("Please select an AP first");
return;
}
row += this.start;
ApamSearch.collectApInfoII(row);
var b = document.getElementsByName("locate")[0];
if(b)
b.value = "Please Wait...";
var mac = (null != this.wr[row].bg_mode && null != this.wr[row].bg_mode.match("ap"))
? this.wr[row].bg_bssid : this.wr[row].a_bssid;
var sr = ASel.realSearch(mac);
if(sr == null || sr.ams.length <= 0) {
alert("No Air Monitors Found!!!");
if(b) b.value = "Locate";
return;
}
var fqln = null, rssi = -1;
for (var i = 0; sr && sr.ams.length > 0 && i < sr.ams.length; i++) {
var fqlnii = new FQLN(sr.ams[i].fqln);
if (sr.ams[i].signal > 0 && sr.ams[i].signal > rssi &&
fqlnii.campusName && fqlnii.campusName.length > 0 &&
fqlnii.buildingName && fqlnii.buildingName.length > 0) {
fqln = fqlnii;
rssi = sr.ams[i].signal;
}
}
var lrul = null;
if (fqln) {
lurl = "/screens/wmsi/plan.html?locator=true";
lurl += "&campus-name=" + escape(fqln.campusName) +
"&building-name=" + escape(fqln.buildingName) +
"&mac=" + mac;
}
if (!fqln || !WmsHelper.doesBuildingExist(fqln.campusName, fqln.buildingName)) {
alert("Building plan doesn't exist!");
if(b) b.value = "Locate";
return;
}
window.location.href = lurl;
}
this.getApStatus = function()
{
var row = -1;
var cb = document.getElementsByName("apselect");
for(var inti = 0; inti < cb.length; inti++)
{
if(cb[inti].checked) {
if(row == -1)
row = inti;
else {
alert("Select only a single object for this action");
return;
}
}
}
if(-1 == row) {
alert("Please select an AP first");
return;
}
row += this.start;
if(false == this.collectApInfoII(row))
return;
clearTimeout(this.refresher);
this.refresher = null;
var o = this.wr[row];
if(null == this.essid || "" == this.essid)
var s = this.getNavigator("<H2 class='sectiontitle'> <em>"+WebUtil.switchKeyword +" \> Access Point " + o.ip + " > </em> Status </H2>",  "ApamSearch.populateAll("+row+")");
else
var s = this.getNavigator("<H2 class='sectiontitle'> <em> WLAN " + this.essid + " \> Access Point " + o.ip + " > </em> Status </H2>",  "ApamSearch.populateAll("+row+")");
var b = document.getElementsByName("status");
if(b[0])  b[0].value = "Please Wait...";
div = document.getElementById("displayArea");
div.innerHTML = s;
div.innerHTML += "<DIV id='genericcontainer'>";
div.innerHTML += this.getRadioSelect(o);
div.innerHTML += "</DIV>";
div.innerHTML += ApDetails.getApStatusInfo(o, false);
ApView.hideAll();
ApView.show("displaytitle", true);
ApView.show("apcontainer", true);
}
this.executecommand = function(cmd){
var xDoc = WebUtil.execXml ("/screens/cmnutil/execCommandReturnResult.xml?"+cmd);
var j=0;
var dataNode = null;
if (xDoc != null){
dataNode = WebUtil.getResult (xDoc);
}
if (WebUtil.isError (dataNode)){
alert ("Error executing commands:"+cmd+"\n"+WebUtil.isError (dataNode));
return;
}
var tbl = WebUtil.parseCliTable(xDoc);
return tbl;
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
this.showessid = function(apname){
var cmd = "show ap bss-table ap-name " +apname;
var colIndex=-1;
var alless =new Array();var str ="";var found = false;
var tbl = this.executecommand(cmd,false);
for (var i=0; i<tbl[0].th.length; i++) {
if (tbl[0].th[i]=="ess") {
colIndex = i;
break;
}
}
if (colIndex>-1) {
str +="<div style='padding-bottom:5px'>";
str += "<span class='labelcell'> ESSID </span><select id ='essid' onChange=\"ApamSearch.displayNeighborReport('"+apname+"')\">";
str +="<option value=''>Select an ESSID</option>";
for (var i=0; i<tbl[0].rows.length; i++) {
found = false;
var essid = tbl[0].rows[i][colIndex];
var j = 0;
do {
if (alless[j] == essid || essid == "N/A")
found = true;
j++;
}while(j < alless.length)
if(found == false){
alless[alless.length]=essid;
str +="<option value='"+essid+"'>";
str+=essid+"</option>";
}
}
str +="</select>";
str+="</div>";
}
return str;
}
this.displayNeighborReport = function(apname,apbssid){
var cmd;
var divht = "";
var ess;
essidelt = document.getElementById("essid");
ess = (!apbssid)?essidelt.value:"";
if( ess =='' && !apbssid){
alert("Please select a valid ESSID for Neighbor Report");
document.getElementById('nbreport').innerHTML = "";
return;
}
var	out ="<table class='datatable' >";
var cmd = (!apbssid)?"show rrm dot11k neighbor-report ap-name "+ apname+" essid " +ess:"show rrm dot11k neighbor-report bssid "+ apbssid;
tbl = this.executecommand(cmd);
if(tbl && tbl[0]){
out +=this.displayheader(tbl);
var divht = (tbl[0].rows.length == 0)?"":"height:175px";
out += "</table></div>";
out +="<div style ='width = 100%;overflow:auto;"+divht+"'><table border =0 cellspacing =0 cellpadding = 0 class=datatable>";
out += this.displayrows(tbl);
}else{
out = "AP doesn't have 802.11K feature enabled";
}
out += "</table>";
if(!apbssid)
document.getElementById('nbreport').innerHTML = out;
else
return out;
}
this.neighborReport = function(apname,apbssid){
var out = "<div class='genericcontainer'>";
out +="<div class='groupcontainerheader'>";
out +="<h3>Neighbor Report</h3></div>";
out +="<div class='groupbycontainer'>";
if(!apbssid){
out += this.showessid(apname);
out+="<div id ='nbreport'></div>";
}
if(apbssid)
out += this.displayNeighborReport(apname,apbssid);
out +="</div>";
out += "<div class='containerheader' align ='center' >Flags: S=Spectrum Management; Q=Qos; A=APSD; R=Radio Measurement; D=Delayed BA; I=Immediate BA;"
out +="</div>";
return out;
}
this.displayreport = function(apname, ip,clientpage,apbssid){
var out = "<div id='sectioncontent' class='genericcontainer'>";
if(clientpage == false){
out += "<table border=0 class=datatable width=100% >";
out +="";
out += "<tr valign='top'>";
out +="<td width='50%'><div><h3>BSS Available Admission Capacity Report for Voice</h3>";
out +="<table border=0 class=datatable width=100%><tr>"
out +="<td width = '50%'><div align='center'>Radio a(5 GHz)</div><div id ='pie-chart1' align='center'></div></td>";
out +="<td width = '50%'><div align='center'>Radio b(2.4 GHz)</div><div id ='pie-chart2' align='center'></div></td>";
out +="</tr>";
out +="<tr><td><div id = 'pielabel1'></div></td><td><div id = 'pielabel2'></div></td></tr>";
out +="</table>";
out +="</div></td>";
out +="<td width='50%'><div><table border=1 class=datatable width=100% >";
out += "<tr><td class ='labelcell'>AP Name</td><td>"+apname+"</td></tr><tr><td class ='labelcell'>IP Address</td><td>"+ip+"</td></tr></table>";
out +="<div>&nbsp;</div>"
var cmd = "show rrm dot11k ap-channel-report ap-name " + apname;
var tbl = this.executecommand(cmd);
out +="<table border=1 class=datatable width=100% ><tr><th colspan=2><h3>Channel Report</h3></th></tr>";
out += this.displayheader(tbl);
out += this.displayrows(tbl);
out += "</table>";
out += "</div></td></tr></table>";
}
out += this.neighborReport(apname,apbssid);
if(clientpage == false){
out += this.clientlist(apname);
}
out +="<div id = 'beacon' width =100% align ='center'>";
out +="</div>";
return out;
}
this.clientlist = function(apname){
var out ="<br><div class='groupcontainerheader'><h3>Associated 802.11k Clients</h3></div>";
out +="<div class='groupbycontainer'>";
out +="<div class='containerheader' ><b>Select client to view Beacon Report and Hand Over Trigger</b><div/>";
out +="<table class='datatable'><tr><td colspan = 4><h3>All Clients</h3></td></tr>";
var cmd ="show user-table verbose";
var tbl ;
tbl = this.executecommand(cmd);
var data = new Array(new Array("IP Address","Mac Address","Client Name","User Role", "Association Time", "VLAN"),new Array(1,2,3,4,5,-1,-1,-1,-1,-1,-1,-1,6,-1));
var apnameindex; var macindex;
var width = Math.round(100/data[0].length)+"\%";
out += "<tr><th>&nbsp;</th>";
for(var i= 0 ; i < data[0].length ; i++ ){
out += "<th width='"+width+"'>"+data[0][i]+"</th>";
}
out += "</tr>";
for (var i=0; i < tbl[0].th.length ; i++){
if(tbl[0].th[i] =="AP name")
apnameindex = i;
else if(tbl[0].th[i] =="MAC")
macindex = i;
}
for (var i=0; i < tbl[0].rows.length ; i++){
if(tbl[0].rows[i][apnameindex] == apname){
out +="<tr><td><input type='radio'  name ='apclient' onClick='ApamSearch.beaconreport(this.value,\""+tbl[0].rows[i][0]+"\")' value ='"+tbl[0].rows[i][macindex]+"'></td>";
for(var j =0 ; j <tbl[0].rows[i].length; j++){
if(data[1][j] > 0)
out +="<td width='"+width+"'>"+tbl[0].rows[i][j]+"</td>";
}
out +="</tr>";
}
}
out +="</table></div>";
return out;
}
this.beaconreport = function(mac,clientip){
var cmd = "show rrm dot11k beacon-report station-mac "+ mac;
var tblbeac = "";
tblbeac = this.executecommand(cmd);
var out ="<div class='genericcontainer'><div class='containerheader'><h3>Beacon Report for Client "+ clientip+" </h3></div>";
out +="<table class='datatable' >";
if(tblbeac && tblbeac[0]){
out +=this.displayheader(tblbeac);
out +="</table>"
out +="<div style ='width = 100%;height:175px; overflow:auto;'><table border =0 cellspacing =0 cellpadding = 0>";
out +=this.displayrows(tblbeac);
}else{
out +="<tr><td colspan'10'>Client is not 802.11K enabled</td></tr>";
}
out +="</table>"
out +="</div>";
out +="</div>";
cmd = "show rrm handover-trigger station-mac "+ mac;
out +="<div class='genericcontainer'><div class='containerheader'><h3>Hand Over Trigger "+ clientip+"</h3> </div>";
var tbl = "";
tbl = this.executecommand(cmd);
out +="<table class='datatable' >";
if(tbl && tbl[0]){
out +=this.displayheader(tbl);
out +="</table>"
out +="<div style ='width = 100%;height:175px; overflow:auto;'><table border =0 cellspacing =0 cellpadding = 0>";
out +=this.displayrows(tbl);
}else
{
out +="<tr><td colspan'10'>Hand over trigger is not enabled</td></tr>";
}
out +="</table>";
out +="</div>";
document.getElementById('beacon').innerHTML= out;
}
this.checkFlash = function() {
var xs = document.getElementsByName("flash_warning");
if (!xs) return;
var ids = new Array("pie-chart1", "pie-chart2");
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
this.AdmissionCapcityPiechart = function(apname){
var cmd = "show rrm dot11k admission-capacity";
var tbl = this.executecommand(cmd);
var ABanddata = new Array(new Array("In Use","Available" ),new Array());
var BGBanddata = new Array(new Array("In Use","Available" ),new Array());
var avalindex;var useindex; var apnameindex;var freqbandindex;var totalindex;
for (var i=0; i < tbl[0].th.length ; i++){
if(tbl[0].th[i] == "AP Name")
apnameindex =i;
else if (tbl[0].th[i] =="Available")
avalindex = i;
else if(tbl[0].th[i] =="In Use")
useindex = i;
else if(tbl[0].th[i] =="Freq Band")
freqbandindex = i;
else if (tbl[0].th[i] =="Total")
totalindex = i;
}
for (var i = 0 ; i < tbl[0].rows.length; i++){
if(tbl[0].rows[i][apnameindex] == apname){
if(tbl[0].rows[i][freqbandindex] == "2.4 GHz"){
BGBanddata[1][0] = (tbl[0].rows[i][totalindex]-tbl[0].rows[i][avalindex]);
BGBanddata[1][1] = tbl[0].rows[i][avalindex];
}
else if(tbl[0].rows[i][freqbandindex] == "5 GHz"){
ABanddata[1][0] = (tbl[0].rows[i][totalindex]-tbl[0].rows[i][avalindex]);
ABanddata[1][1] = tbl[0].rows[i][avalindex];
}
}
}
this.populatepie(ABanddata, "pielabel1", "pie-chart1");
this.populatepie(BGBanddata, "pielabel2", "pie-chart2");
}
this.populatepie = function(piedata, labelcont, piecont){
this.checkFlash();
this.rdq = new WlmRealtimeDataQueue();
var cts, cds, rd = new WlmRealtimeData();
WlmHelper.rdParse(rd, piedata);
this.rdq.clear();
this.rdq.add(rd);
rd = this.rdq.top();
var pieXml = this.rdq.getPieChartData(false);
var label = this.rdq.getPieChartData(true);
var labeldiv = document.getElementById(labelcont);
labeldiv.innerHTML =label;
var x = document.getElementById(piecont);
x.innerHTML = WlmFCH.AdminCapPie(piecont, pieXml);
this.checkFlash();
}
this.report11k = function()
{
var row = -1;
var cb = document.getElementsByName("apselect");
for(var inti = 0; inti < cb.length; inti++){
if(cb[inti].checked) {
if(row == -1)
row = inti;
else {
alert("Select only a single object for this action");
return;
}
}
}
if(-1 == row) {
alert("Please select an AP first");
return;
}
row += this.start;
if(false == this.collectApInfoII(row))
return;
clearTimeout(this.refresher);
this.refresher = null;
var o = this.wr[row];
if(o.flags.match(/\K/g)){
if(null == this.essid || "" == this.essid)
var s = this.getNavigator("<H2 class='sectiontitle'> <em>"+WebUtil.switchKeyword+" \> Access Point " + o.ip+" \> </em> 802.11K Report</H2>", "ApamSearch.populateAll("+row+")");
else
var s = this.getNavigator("<H2 class='sectiontitle'> <em> WLAN " + this.essid + " \> Access Point " + o.ip+" \> </em> 802.11K Report</H2>", "ApamSearch.populateAll("+row+")");
div = document.getElementById("displayArea");
div.innerHTML = s;
div.innerHTML += this.displayreport(o.name,o.ip,false);
this.AdmissionCapcityPiechart(o.name);
}
else
alert("Please select 802.11K enabled AP ")
}
this.getApProfile = function()
{
var row = -1;
var cb = document.getElementsByName("apselect");
for(var inti = 0; inti < cb.length; inti++)
{
if(cb[inti].checked) {
if(row == -1)
row = inti;
else {
alert("Select only a single object for this action");
return;
}
}
}
if(-1 == row) {
alert("Please select an AP first");
return;
}
row += this.start;
if(false == this.collectApInfoII(row)) {
return;
}
clearTimeout(this.refresher);
this.refresher = null;
var b = document.getElementsByName("profile");
if(b[0])  b[0].value = "Please Wait...";
var o = this.wr[row];
if(null == this.essid || "" == this.essid)
var s = this.getNavigator("<H2 class='sectiontitle'> <em>"+WebUtil.switchKeyword+" \> Access Point " + o.ip+" \> </em> Profile</H2>", "ApamSearch.populateAll("+row+")");
else
var s = this.getNavigator("<H2 class='sectiontitle'> <em> WLAN " + this.essid + " \> Access Point " + o.ip+" \> </em> Profile</H2>", "ApamSearch.populateAll("+row+")");
div = document.getElementById("displayArea");
div.innerHTML = s;
div.innerHTML += "<DIV id='genericcontainer'>";
div.innerHTML += this.getRadioSelect(o, true);
div.innerHTML += "</DIV>";
div.innerHTML += ApDetails.getApProfileInfo(o);
ApView.show("apcontainer", true);
}
this.pingAp = function()
{
var ip = "";
var cb = document.getElementsByName("apselect");
for(var inti = 0; inti < cb.length; inti++) {
if(cb[inti].checked) {
break;
}
}
if(cb.length == inti) {
alert("Please select an AP first");
return;
}
inti += this.start;
ip = this.wr[inti].ip;
var paramPing="ip="+ip+"&count=5&packet-size=100&df-flag=0&source=none";
var xDoc =  WebUtil.execXml("/screens/cmnutil/pingUser.xml?"+paramPing);
var dataNode = null;
if (xDoc != null) {
if (WebUtil.isError (xDoc))
{
alert ("Error pinging user ..."+WebUtil.isError(dataNode));
return;
}
var mr =  ApamSearch.parseCliTable(xDoc);
if(null != mr && null != mr.rs[0])
alert(mr.rs[0]);
}
}
this.bStopTR = false;
this.apTRTimeout = null;
this.last = 0;
this.host = 0;
this.i = 0;
this.stopTraceroute = function()
{
this.bStopTR = true;
}
this.traceRouteAp = function()
{
var ip = "";
this.bStopTR = false;
this.apTRTimeout = null;
this.last = 0;
this.host = 0;
this.i = 0;
var cb = document.getElementsByName("apselect");
for(var inti = 0; inti < cb.length; inti++) {
if(cb[inti].checked) {
ip = this.wr[inti].ip;
var row = inti;
break;
}
}
if("" == ip) {
alert("Please select an AP first");
return;
}
var b = document.getElementsByName("Traceroute");
if(b[0]) b[0].value = "Please Wait...";
var vm = WebUtil.nonConfigShow("displayArea", false);
vm.innerHTML = "";
var title = "<H2 class='sectiontitle'\> <em> Enterprise Client " + ip;
title += " \> </em> Traceroute </H2>";
var s = ApamSearch.getNavigator(title,"ApamSearch.populateAll("+row+")");
vm.innerHTML += s;
vm.innerHTML += "<div id=\"tresults\" class=\"genericcontainer\"><TABLE class='datatable'><TR><TH>TTL</TH><TH>Gateway</TH><TH>RTT1</TH><TH>RTT2</TH><TH>RTT3</TH></TR>";
for(var inti = 0; inti < 16; inti++) {
vm.innerHTML += "<TR id='row"+inti+"' style='display:none'><TD></TD><TD></TD><TD></TD><TD></TD><TD></TD></TR>";
}
vm.innerHTML += "</TABLE></div>";
vm.innerHTML += "<div id=\"trbutton\"></div>";
WebUtil.nonConfigShow("displayArea", true);
vm =  WebUtil.nonConfigShow("trbutton", true);
vm.innerHTML += "<CENTER><INPUT type=\"button\" name='StopTR' value=\"Stop Traceroute\" class=\"button\" onClick = 'ApamSearch.stopTraceroute()'></CENTER>";
this.loopTR(ip);
}
this.loopTR = function(ip)
{
if(true == this.bStopTR || this.i > 16 || this.last != 0) {
clearTimeout(this.apTRTimeout);
WebUtil.nonConfigShow("trbutton", false);
return;
}
var b = ip+","+this.i+","+this.last+","+this.host;
var xDoc =  WebUtil.execXml("/screens/cmnutil/tracerouteUser.xml?"+b);
var dataNode = null;
if (xDoc != null) {
if (WebUtil.isError (xDoc))
{
alert (WebUtil.isError(dataNode));
return;
}
var mr =  ApamSearch.parseCliTable(xDoc);
if(null != mr && null != mr.rs[0]) {
var w = mr.rs[0].split(";");
var vm = WebUtil.nonConfigShow("row"+this.i, true);
if(0 == vm.childNodes.length) {
vm.style.display = "";
while(vm && vm.tagName != "TD" && vm.nextSibling) {
vm = vm.nextSibling;
}
for(var inti = 0; vm && inti < w.length; inti++) {
vm.nodeValue += w[inti] + " " ;
}
}
else {
for(var inti = 0; inti < w.length; inti++) {
vm.childNodes[inti].innerHTML = w[inti];
}
}
this.last=parseInt(mr.rs[1]);
this.host=parseInt(mr.rs[2]);
this.i += 1;
}
}
this.apTRTimeout=setTimeout("ApamSearch.loopTR(\""+ip+"\")",1000);
}
this.amFunction = function(mode) {
var row = -1;
var cb = document.getElementsByName("apselect");
for(var inti = 0; inti < cb.length; inti++) {
if(cb[inti].checked) {
if(row == -1)
row = inti;
else {
alert("Select only one row for this action");
return;
}
}
}
if(row == -1) {
alert("Please select an AP first");
return;
}
row += this.start;
var obj = this.wr[row];
var ip = obj.ip;
if(WebUtil.validateIP(ip) != "")
return;
var chan = this.getApOpChannel(obj);
if(chan != null) {
var url = ArciHelper.buildFullUrl(window.location.hostname,"/screens/wmsi/monitor.am.html?mode=am-"+mode+"&am-ip="+ip+"&channel="+chan);
} else {
var url = ArciHelper.buildFullUrl(window.location.hostname,"/screens/wmsi/monitor.am.html?mode=am-"+mode+"&am-ip="+ip);
}
window.location.href = url;
}
this.getApOpChannel = function(o) {
if(o.bg_ch.length > 0 && parseInt(o.bg_ch)) {
if(o.bg_mode == "AP") {
return o.bg_ch;
}
} else if(o.a_ch.length > 0 && parseInt(o.a_ch)) {
if(o.a_mode == "AP") {
return o.a_ch;
}
}
return null;
}
this.getAPStatistics = function(b,i,t)
{
window.location.href = ArciHelper.buildFullUrl(window.location.host,"/screens/wms/wms.wlan-monitor.ng.html?gmode=rf-monitor&mode=am-monitor&am-ip=" + i + "&sub-mode="+t+"&bssid="+b);
}
this.getNavigator = function(t, callback)
{
var s ="<DIV id='titlenbuttons'>"+t+"<DIV id='toppagebuttons'>";
s += "<INPUT type=\"button\" name='.button.back' value=\"&laquo; Back\" class=\"button\" onClick = '"+callback+"'/>";
s += "</DIV></DIV>";
return s;
}
this.selectRow = function(x)
{
var r = JsxwTableHelper.getTR(x);
if(null == r)
return;
r.className = (x.checked)? "row-selected" : "";
}
this.selectRowPre = function(x)
{
this.selectRow(x);
if(this.lastSelectedRow && this.lastSelectedRow != x)
this.selectRow(this.lastSelectedRow);
this.lastSelectedRow = x;
}
this.scGet = function(clazz) {
var s = null;
s = this.sortCriteria;
if (s == null || s.length <= 0) {
s = this.query.getValue("sort-criteria");
if (s == null || s.length <= 0) {
s = "location,asc,ip,asc," +
"phy-type, asc, essid,asc,bssid,asc,type,asc";
}
}
return s;
}
this.scGetArray = function(clazz) {
var s = this.scGet(clazz);
var x = s.split(",");
for (var i = 0; i < x.length; i++) {
x[i] = JsspCore.trim(x[i]);
}
return x;
}
this.scIsActive = function(clazz, name) {
var x = this.scGetArray(clazz);
return x[0] == name;
}
this.scIsAsc = function(clazz, name) {
var x = this.scGetArray(clazz);
for (var i = 0; i < x.length; i++) {
if (x[i] == name)
return x[i+1].toLowerCase() != "desc";
}
return true;
}
this.scToggle = function(clazz, name) {
var i, x = this.scGetArray(clazz);
for (i = 0; i < x.length; i++) {
if (x[i] == name)
break;
}
if (i >= x.length) return;
if (i == 0) {
x[i+1] = x[i+1].toLowerCase() == "desc" ? "asc" : "desc";
}
else {
var y = new Array(), j, k;
for (j = 0, k = 2; j < x.length; j++) {
if (i == j || j == i + 1) continue;
y[k++] = x[j];
}
y[0] = x[i]; y[1] = x[i+1];
x = y;
}
var s = "";
for (i = 0; i < x.length; i++) {
s += x[i] + (i != x.length - 1 ? "," : "");
}
this.sortCriteria = s;
}
this.scToXml = function(clazz) {
var s = "  <sort-criteria>\n";
var x = this.scGetArray(clazz);
for (var i = 0; i < x.length; i += 2) {
s += "    <" + x[i] + ">" + x[i+1] + "</" + x[i] + ">\n";
}
s += "  </sort-criteria>\n";
return s;
}
this.toggleSort = function(name) {
SrchH.scToggleII(this.sorter.sc, this.sorter.groupBy, name);
this.gotoPage();
}
this.getStart = function(clazz) {
return this.start;
}
this.gotoPage = function(start) {
var t = document.getElementById("apam-search-result-table");
JsxwTableHelper.init(t);
var tt = document.getElementById("searchcontainer");
JsxwTableHelper.init(tt);
if (start < 0 || !isFinite(start)) {
start = this.start;
if (start < 0 || !isFinite(start))
start = 0;
}
this.start = start;
var pageSize = parseInt(t._o_iget("page-size"));
if (!isFinite(pageSize)) pageSize = 10;
document.getElementsByName(".input.page-size")[0].value = pageSize;
t._o_iset("page-size", pageSize);
var vm = WebUtil.nonConfigShow("apcontainer", false);
if(pageSize != this.pageSize)
this.start = 0;
this.pageSize = pageSize;
if(vm) {
var st= (this.srch)? "Hide Search" : "Search";
vm.innerHTML = "<DIV id='searchlink' class='containerheader'><H3>Search</H3><A href='javascript:void(ApView.toggleSearch())' style='right:15px'>"+st+"</A></DIV>";
}
this.populateAll(-1);
return true;
}
this.setStart = function(clazz, ix) {
this.start = ix;
}
this.getPageSize = function() {
return this.pageSize;
}
this.setPageSize = function(pageSize) {
this.pageSize = pageSize;
var ts = new Array("searchcontainer", "apam-all", "apam-aps",
"apam-ams", "apam-caps", "apam-vaps");
for (var i = 0; i < ts.length; i++) {
var t = document.getElementById(ts[i]);
if (t == null) continue;
JsxwTableHelper.init(t);
t._o_iset("page-size", this.pageSize);
}
}
this.onPageSizeChange = function(x, clazz) {
this.start = 0;
var v = parseInt(x.options[x.selectedIndex].value);
this.setPageSize(v);
if (clazz != null) {
var t = document.getElementById("apam-" + clazz + "s");
JsxwTableHelper.init(t);
this.gotoPage(clazz, this.getStart(clazz));
}
}
this.vsync = function(x) {
var t = document.getElementById(ApView.apamId);
JsxwTableHelper.init(t);
t._o_iset(x.value);
}
this.changeClass = function(name) {
var t = document.getElementById(ApView.apamId);
JsxwTableHelper.init(t);
t._o_iset("all.class", name);
}
this.onChangeClass = function(x) {
var name = x.options[x.selectedIndex].value;
this.changeClass(name);
this.search();
}
this.changeGroup = function(name) {
var t = document.getElementById(ApView.apamId);
JsxwTableHelper.init(t);
t._o_iset("all.group", name);
}
this.onChangeGroup = function(x) {
var name = x.options[x.selectedIndex].value;
this.changeGroup(name);
this.search();
}
this.addCapsToResult = function(sstr) {
var xmlstr = this.getCommand("cap");
var wr = WebUtil.executeCommand(xmlstr);
var cr = this.ApamParse(wr, sstr, "cap");
if(cr.all.length > 0) {
for(var i = 0; i < cr.all.length; i++)
this.wr.all[this.wr.all.length] = cr.all[i];
this.wr.total = this.wr.length = this.wr.all.length;
}
}
this.reset = function() {
var f = document.getElementById("apform");
f.reset();
}
this.collectBGConfig = function(s) {
switch(s.bg_type) {
case "ap":
var zloc = s.location;
if (zloc == "Not set")
{
zloc = "-1.-1.-1";
}
var cmd = "show ap effective-config bssid " + s.bg_bssid;
cmd += " location " + zloc + " phy-type g";
var dr = WebUtil.executeCommand(cmd);
var mr = this.parseCliTable(dr);
if(null == mr || null == mr.ts[0])
break;
for(var inti = 0; inti < mr.ts[0].rows.length; inti++) {
var r = mr.ts[0].rows[inti];
s.bg_info.apconfig = new apConf(r);
}
var cmd = "show virt-ap location " + zloc + " phy-type g";
var dr = WebUtil.executeCommand(cmd);
var mr = this.parseCliTable(dr);
if(null == mr || null == mr.ts[0])
break;
for(var inti = 0; inti < mr.ts[0].rows.length; inti++) {
var r = mr.ts[0].rows[inti];
if(r[3] == this.essid) {
s.bg_info.apconfig.opmode =  r[5];
s.bg_info.apconfig.vlan =  r[4];
s.bg_info.apconfig.wpa2preauth = r[6];
s.bg_info.apconfig.denybcast =  r[7];
}
}
break;
case "am":
case "apm":
var dr = WebUtil.executeCommand("show am config " + s.ip);
var mr = this.parseCliTable(dr);
if(null == mr || null == mr.ts[0])
break;
for(var inti = 0; inti < mr.ts[0].rows.length; inti++) {
var r = mr.ts[0].rows[inti];
if(s.bg_bssid == r[0])
s.bg_info.amconfig = new amConf(r);
}
break;
default:
break;
}
}
this.collectApWiredState = function(s)
{
var cmd = "show ap monitor debug status ip-addr " + s.ip;
var dr = WebUtil.executeCommand(cmd);
var mr = this.parseCliTable(dr);
if(null == mr || null == mr.ts[0] || null == mr.ts[1] || null ==  mr.ts[1].rows[0])
return false;
var r = mr.ts[1].rows[0];
s.mac = r[0];
if (s.mac == "00:00:00:00:00:00" && mr.ts[1].rows.length > 1)
{
var z = mr.ts[1].rows[1];
s.mac = z[0];
}
s.gwip = r[2];
s.gwmac = r[3];
s.status = (null != r[4].match("en"))? "Enabled" : "Disabled";
return true;
}
this.collectConfig = function( s, mode ) {
var essid = null;
if(s.bPhyTypeA == true) {
if(s.a_vaps.length == 1) {
essid = s.a_essid;
}
s.a_info = new apConfII( s.apgroup, s.a_ch, s.bg_ch, s.bPhyTypeA, s.bPhyTypeBG, "a", mode, s.name, essid);
s.a_info.aptype = s.apType;
}
if(s.bPhyTypeBG == true) {
if(s.bg_vaps.length == 1) {
essid = s.bg_essid;
}
s.bg_info = new apConfII( s.apgroup, s.a_ch, s.bg_ch, s.bPhyTypeA, s.bPhyTypeBG, "g", mode, s.name, essid);
s.bg_info.aptype = s.apType;
}
}
this.collectConfigII = function(s) {
var mac = (null == s.bg_bssid)? s.a_bssid:s.bg_bssid;
var zloc = s.location;
if (zloc == "Not set")
{
zloc = "-1.-1.-1";
}
if(s.bPhyTypeA == true) {
if("" != this.essid)
var cmd = "show ap effective-config bssid " + mac;
else
var cmd = "show ap config";
cmd += " location " + zloc + " phy-type a";
var dr = WebUtil.executeCommand(cmd);
var mr = this.parseCliTable(dr);
if(null == mr || null == mr.ts[0]) {
return;
}
s.a_info = new apConf(mr.ts[0].rows, 1);
if("" != this.essid) {
var cmd = "show virt-ap location " + zloc + " phy-type a";
var dr = WebUtil.executeCommand(cmd);
var mr = this.parseCliTable(dr);
if(null != mr && null != mr.ts[0]) {
for(var inti = 0; inti < mr.ts[0].rows.length; inti++) {
var r = mr.ts[0].rows[inti];
if(r[3] == this.essid) {
s.a_info.opmode =  r[5];
s.a_info.vlan =  r[4];
s.a_info.wpa2preauth = r[6];
s.a_info.denybcast =  r[7];
break;
}
}
}
}
}
if(s.bPhyTypeBG == true) {
var cmd = "show ap effective-config";
if("" != this.essid)
var cmd = "show ap effective-config bssid " + mac;
else
var cmd = "show ap config";
cmd += " location " + zloc + " phy-type g";
var dr = WebUtil.executeCommand(cmd);
var mr = this.parseCliTable(dr);
if(null == mr || null == mr.ts[0]) {
return;
}
s.bg_info = new apConf(mr.ts[0].rows,1);
if("" != this.essid) {
var cmd = "show virt-ap location " + zloc + " phy-type g";
var dr = WebUtil.executeCommand(cmd);
var mr = this.parseCliTable(dr);
if(null != mr && null != mr.ts[0]) {
for(var inti = 0; inti < mr.ts[0].rows.length; inti++) {
var r = mr.ts[0].rows[inti];
if(r[3] == this.essid) {
s.bg_info.opmode =  r[5];
s.bg_info.vlan =  r[4];
s.bg_info.wpa2preauth = r[6];
s.bg_info.denybcast =  r[7];
break;
}
}
}
}
}
var dr = WebUtil.executeCommand("show ap registered location " + zloc);
var mr = this.parseCliTable(dr);
if(null != mr && null != mr.ts[0]) {
for(var inti = 0; inti < mr.ts[0].rows.length; inti++) {
var r = mr.ts[0].rows[inti];
if(s.ip == r[1]) {
if(s.bPhyTypeBG == true && s.bg_info)
s.bg_info.aptype = r[9];
if(s.bPhyTypeA == true && s.a_info)
s.a_info.aptype = r[9];
break;
}
}
}
return;
}
this.addEssidToList = function(r, b)
{
for(inti = 0; inti < this.essid.length; inti++) {
if(this.essid[inti].essid == r[0]) {
this.essid[inti].nAP += 1;
var n = parseInt(r[6]);
if(!isFinite(n)) n = 0;
this.essid[inti].nSta += n;
var ap = this.essid[inti].aps[this.essid[inti].aps.length] = new APSta();
ap.bssid = b;
ap.nSta = n;
return;
}
}
var e = this.essid[this.essid.length] = new EssidInfo();
e.essid = r[0];
e.nAP = 1;
e.encr = this.getEncrType(r[1]);
e.vid = r[2];
e.bcast = r[5];
var n = parseInt(r[6]);
if(!isFinite(n)) n = 0;
e.nSta = n;
var ap = this.essid[inti].aps[this.essid[inti].aps.length] = new APSta();
ap.bssid = b;
ap.nSta = n;
return;
}
this.getEncrType = function(enc)
{
var s = "";
var e = parseInt(enc);
if(e & 0x1)
s += "OpenSystem";
if(e & 0x2) {
if("" != s) s += ",";
s += "Static WEP";
}
if(e & 0x4) {
if("" != s) s += ",";
s += "Dynamic WEP";
}
if(e & 0x8) {
if("" != s) s += ",";
s += "Static TKIP";
}
if(e & 0x10) {
if("" != s) s += ",";
s += "Dynamic TKIP";
}
if(e & 0x20) {
if("" != s) s += ",";
s += "Static AES-CCM";
}
if(e & 0x40) {
if("" != s) s += ",";
s += "Dynamic AES-CCM";
}
if(e & 0x80) {
if("" != s) s += ",";
s += "WPA2 Pre-auth";
}
return s;
}
this.showRadioDetails = function(p)
{
var dr = WebUtil.executeCommand("show ap bss-table");
var mr = this.parseCliTable(dr);
this.wr = new Array();
if(null == mr || null == mr.ts[0])
return false;
for(var inti = 0; inti < mr.ts[0].rows.length; inti++) {
var r = mr.ts[0].rows[inti];
if(r[4] == p) {
var s = this.wr[this.wr.length] = new ApResultII();
s.ip = r[3];
s.location = r[8];
s.sp = r[2];
s.uptime = r[10];
s.bssid = r[0];
s.essid = r[1];;
var n = parseInt(r[7]);
if(!isFinite(n)) n = 0;
s.nSta += n;
s.type = r[5];
s.phyType = r[4];
}
}
this.bRadioDetails = true;
this.populateAll(-1);
return;
}
this.doLocationFilter = function(location, aploc)
{
var lpart = location.split(".");
if(null == lpart)
return;
for(var inti = 0; null != lpart[inti]; inti++) {
if("0" == lpart[inti])
continue;
if(null != aploc) {
var sloc = aploc.split(".");
if(null != sloc[inti] && sloc[inti] != lpart[inti])
return false;
}
}
return true;
}
this.collectApSummary = function(e)
{
var loc =  this.loc = document.getElementsByName('loc')[0].value;
var mac=   this.mac = document.getElementsByName('mac')[0].value;
var ipaddr= this.ipaddr = document.getElementsByName('ipaddress')[0].value;
if(ipaddr.length > 0) {
var flag = "";
if((flag = WebUtil.validateIP(ipaddr)) != "") {
alert(flag);
return false;
}
}
if(location.length > 0) {
if(!this.validateLocation(location)) {
alert("Enter a valid location in b.f.l format");
return false;
}
}
if(null == this.essid || "" == this.essid)
var dr = WebUtil.executeCommand("show stm ap-list");
else
var dr = WebUtil.executeCommand("show stm ap-list essid \"" + e + "\"");
var mr = this.parseCliTable(dr);
this.wr = new Array();
if(null == mr || null == mr.ts[0])
return false;
for(var inti = 0; inti < mr.ts[0].rows.length; inti++) {
var r = mr.ts[0].rows[inti];
if(null != loc && 0 < loc.length) {
if(!this.doLocationFilter(loc,r[2]))
continue;
}
if(null != ipaddr && "" != ipaddr && null == r[0].match(ipaddr)) {
continue;
}
if(null != mac && "" != mac && null == r[1].match(mac)) {
continue;
}
var s = this.wr[this.wr.length] = new ApResult();
s.ip = r[0];
s.location = r[2];
s.mac = r[1];
s.essid = [3];
s.uptime = r[4];
}
return  true;
}
this.collectApSummaryPage = function(e)
{
var apgroup = this.apgroup = document.getElementsByName('apgroup')[0].value;
var name=   this.name = document.getElementsByName('apname')[0].value;
var ipaddr= this.ipaddr = document.getElementsByName('ipaddress')[0].value;
var ap11k = document.getElementsByName('11kap')[0].value;
var outeripaddr= this.outeripaddr = document.getElementsByName('outerIP')[0].value;
if(ipaddr.length > 0) {
var flag = "";
if((flag = WebUtil.validateIP(ipaddr)) != "") {
alert(flag);
return false;
}
}
if(outeripaddr.length > 0) {
var flag = "";
if((flag = WebUtil.validateIP(outeripaddr)) != "") {
alert(flag);
return false;
}
}
var apcnt = 0;
var done = 0;
this.wr = new Array();
var dr = WebUtil.executeCommand("show ap active type access-point");
if( dr != null )
var dataNode = WebUtil.getResult( dr );
if( WebUtil.isError( dataNode ) ) {
alert( WebUtil.isError( dataNode ) );
return false;
}
var result = dataNode.getElementsByTagName('r');
this.cliflags = this.getFlags(dataNode);
for( var row=0; row < result.length; row++ ) {
var res = result[row].childNodes;
if( apgroup != "any" && null == res[1].childNodes[0].nodeValue.match(apgroup)) continue;
if(null != ipaddr && "" != ipaddr && res[2].childNodes[0].nodeValue!==ipaddr) {
continue;
}
if(null != name && "" != name && null == res[0].childNodes[0].nodeValue.match(name)) {
continue;
}
if(null != outeripaddr && "" != outeripaddr && null == res[10].childNodes[0].nodeValue.match(outeripaddr)) {
continue;
}
if(ap11k == "enabled" && null == res[8].childNodes[0].nodeValue.match(/\K/g))
continue;
if(ap11k == "disabled" && null != res[8].childNodes[0].nodeValue.match(/\K/g))
continue;
var s = this.wr[this.wr.length] = new ApResult();
s.bg_mode = "";
s.bg_ch   = "";
s.bg_pwr  = "";
s.bg_mxpwr = "";
s.a_mode = "";
s.a_ch = "";
s.a_pwr = "";
s.a_mxpwr = "";
s.essid = this.essid;
s.name = WebUtil.parseAPNamewithSpaces(res[0].childNodes[0].nodeValue, true);
s.apgroup   = res[1].childNodes[0].nodeValue;
s.ip   = res[2].childNodes[0].nodeValue;
s.outerIP = res[10].childNodes[0].nodeValue;
s.bg_sta = ( res[3].hasChildNodes() ) ? res[3].childNodes[0].nodeValue : "";
var bg_ch_pwr = ( res[4].hasChildNodes() ) ? res[4].childNodes[0].nodeValue.split(':') : "";
if( bg_ch_pwr != "" && bg_ch_pwr[0].toLowerCase().match("ap") != null ) {
if(res[4].childNodes[0].nodeValue.match(new RegExp(/(.*)\:(.*)\:(.*)\/(.*)\/(.*)/))) {
s.bg_mode = RegExp.$1.toUpperCase();
s.bg_ht   = RegExp.$2;
s.bg_ch   = RegExp.$3;
s.bg_pwr  = RegExp.$4;
s.bg_mxpwr = RegExp.$5;
} else if(res[4].childNodes[0].nodeValue.match(new RegExp(/(.*)\:(.*)\/(.*)\/(.*)/))) {
s.bg_mode = RegExp.$1.toUpperCase();
s.bg_ht   = "";
s.bg_ch   = RegExp.$2;
s.bg_pwr  = RegExp.$3;
s.bg_mxpwr  = RegExp.$4;
}
}
s.a_sta = (res[5].hasChildNodes() ) ? res[5].childNodes[0].nodeValue : "";
var a_ch_pwr = (res[6].hasChildNodes() ) ? res[6].childNodes[0].nodeValue.split(':') : "";
if( a_ch_pwr != "" && a_ch_pwr[0].toLowerCase().match("ap") != null ) {
if(res[6].childNodes[0].nodeValue.match(new RegExp(/(.*)\:(.*)\:(.*)\/(.*)\/(.*)/))) {
s.a_mode = RegExp.$1.toUpperCase();
s.a_ht   = RegExp.$2;
s.a_ch   = RegExp.$3;
s.a_pwr  = RegExp.$4;
s.a_mxpwr  = RegExp.$5;
} else if(res[6].childNodes[0].nodeValue.match(new RegExp(/(.*)\:(.*)\/(.*)\/(.*)/))) {
s.a_mode = RegExp.$1.toUpperCase();
s.a_ht   = "";
s.a_ch   = RegExp.$2;
s.a_pwr  = RegExp.$3;
s.a_mxpwr  = RegExp.$4;
}
}
s.apType = res[7].childNodes[0].nodeValue;
s.flags  = (res[8].hasChildNodes() ) ? res[8].childNodes[0].nodeValue : "";
s.uptime = res[9].childNodes[0].nodeValue;
var tFlags = s.flags.toUpperCase();
if( tFlags.match("R") != null )
s.strap = "enable";
if( tFlags.match("E") != null )
s.secure_jack = "Wired Port";
else if( tFlags.match("A") != null )
s.secure_jack = "Standby";
else
s.secure_jack = "N/A";
if( tFlags.match("P") != null )
s.pppoe = "enable";
}
return true;
}
this.getFlags = function(xDoc) {
if(xDoc == null) {
return [];
}
var d=[], str="", i=0, r = xDoc.getElementsByTagName("data");
for(i=0; i<r.length; i++) {
str = WmsHelper.nodeToString(r[i]);
if(str && str.length > 0) {
if(str.match(/^Channel /)) break;
d.push(JsspCore.trim(str));
}
}
return d;
}
this.collectApSummaryII = function(e)
{
var apgroup = this.apgroup = document.getElementsByName('apgroup')[0].value;
var name=   this.name = document.getElementsByName('apname')[0].value;
var ipaddr= this.ipaddr = document.getElementsByName('ipaddress')[0].value;
var apcnt = 0;
var done  = 0;
if(null == this.essid || "" == this.essid) {
return this.collectApSummaryPage(e);
} else {
var dr = WebUtil.executeCommand("show ap active essid \"" + e + "\"");
var mr = this.parseCliTable(dr);
this.cliflags = this.getFlags(dr);
this.wr = new Array();
if(null == mr || null == mr.ts[0])
return false;
for(var inti = 0; inti < mr.ts[0].rows.length; inti++) {
var r = mr.ts[0].rows[inti];
if( apgroup != "any" && null == r[1].match(apgroup)) continue;
if(null != ipaddr && "" != ipaddr && null == r[2].match(ipaddr)) {
continue;
}
if(null != name && "" != name && null == r[0].match(name)) {
continue;
}
if(null == r[4].match("AP") && null == r[6].match("AP"))
continue;
var s = this.wr[this.wr.length] = new ApResult();
s.name = ("-" == r[0])? "" : WebUtil.parseAPNamewithSpaces(r[0], true);
s.ip = r[2];
s.apgroup = r[1];
s.essid = this.essid;
s.apType = r[7];
s.uptime = r[9];
s.bg_sta = r[3];
s.a_sta = r[5];
s.flags = r[8];
s.outerIP = r[10];
var tFlags = s.flags.toUpperCase();
if( tFlags.match("R") != null )
s.strap = "enable";
if( tFlags.match("E") != null )
s.secure_jack = "Wired Port";
else if( tFlags.match("A") != null )
s.secure_jack = "Standby";
else
s.secure_jack = "N/A";
if( tFlags.match("P") != null )
s.pppoe = "enable";
if(r[4].match("AP") && !r[4].match("APM")) {
if(r[4].match(new RegExp(/(.*)\:(.*)\:(.*)\/(.*)\/(.*)/))) {
s.bg_mode = RegExp.$1.toUpperCase();
s.bg_ht   = RegExp.$2;
s.bg_ch   = RegExp.$3;
s.bg_pwr  = RegExp.$4;
s.bg_mxpwr  = RegExp.$5;
} else if(r[4].match(new RegExp(/(.*)\:(.*)\/(.*)\/(.*)/))) {
s.bg_mode = RegExp.$1.toUpperCase();
s.bg_ht   = "";
s.bg_ch   = RegExp.$2;
s.bg_pwr  = RegExp.$3;
s.bg_mxpwr  = RegExp.$4;
}
}
else
s.bg_mode = (r[4].match("AM"))? "AM" : r[3];
if(r[6].match("AP") && !r[6].match("APM")) {
if(r[6].match(new RegExp(/(.*)\:(.*)\:(.*)\/(.*)\/(.*)/))) {
s.a_mode = RegExp.$1.toUpperCase();
s.a_ht   = RegExp.$2;
s.a_ch   = RegExp.$3;
s.a_pwr  = RegExp.$4;
s.a_mxpwr  = RegExp.$5;
} else if(r[6].match(new RegExp(/(.*)\:(.*)\/(.*)\/(.*)/))) {
s.a_mode = RegExp.$1.toUpperCase();
s.a_ht   = "";
s.a_ch   = RegExp.$2;
s.a_pwr  = RegExp.$3;
s.a_mxpwr  = RegExp.$4;
}
}
else
s.a_mode = (r[6].match("AM"))? "AM" : r[5];
}
}
return  true;
}
this.collectApInfoII = function(i) {
if(null == this.essid || "" == this.essid) {
var dr;
if (WebUtil.validateIPv4(this.wr[i].ip) == "") {
dr = WebUtil.executeCommand("show ap bss-table ip-addr " + this.wr[i].ip);
} else {
dr = WebUtil.executeCommand("show ap bss-table ip6-addr " + this.wr[i].ip);
}
}
else
var dr = WebUtil.executeCommand("show ap bss-table essid \"" + this.essid + "\" ip-addr " + this.wr[i].ip);
var mr = this.parseCliTable(dr);
if(null == mr || null == mr.ts[0])
return false;
var s = this.wr[i];
s.a_vaps = new Array();
s.bg_vaps = new Array();
var fwd_mode;
for(var inti = 0; inti < mr.ts[0].rows.length; inti++) {
var r = mr.ts[0].rows[inti];
if(r[5] == "am")
continue;
if(s.ip == r[3] && s.name == r[8]) {
if("a" == r[4] || "a-HT" == r[4] || "a-VHT" == r[4]) {
s.a_bssid = r[0];
s.a_essid = r[1];
s.a_mode = r[5];
fwd_mode = this.getForwardingMode(r[14]);
s.a_vaps[s.a_vaps.length] = new ApVaps(s.a_bssid, s.a_essid, s.a_mode,fwd_mode);
var n = parseInt(r[7]);
if(!isFinite(n)) n = 0;
s.nSta += n;
s.a_type = r[5];
s.bPhyTypeA = true;
}
if("b" == r[4] || "g" == r[4] || "g-HT" == r[4]) {
s.bg_bssid = r[0];
s.bg_essid = r[1];
s.bg_mode = r[5];
fwd_mode = this.getForwardingMode(r[14]);
s.bg_vaps[s.bg_vaps.length] = new ApVaps(s.bg_bssid, s.bg_essid, s.bg_mode,fwd_mode);
var n = parseInt(r[7]);
if(!isFinite(n)) n = 0;
s.nSta += n;
s.bg_type = r[5];
s.bPhyTypeBG = true;
}
s.sp = r[2];
s.uptime = r[10];
}
}
return  true;
}
this.getForwardingMode = function(flags) {
if( flags.match(/B/) == "B" )
return "Bridge";
else if( flags.match(/T/) == "T" )
return "Tunnel";
else if( flags.match(/S/) == "S" )
return "Split";
else if( flags.match(/D/) == "D" )
return "Decrypt Tunnel";
else
return "Uknown Forwarding Mode";
}
this.search = function(essid) {
this.essid = essid;
this.start = (this.start) ? this.start : 0;
var t = document.getElementById(ApView.apamId);
var b = document.getElementsByName("Search");
this.pageSize = parseInt(document.getElementsByName(".input.page-size")[0].value);
if(b[0])
if(false == this.collectApSummaryII(essid)) {
return;
}
var st= (this.srch)? "Hide Search" : "Search";
var vm = ApView.show("apcontainer", true);
vm.innerHTML = "<DIV id='searchlink' class='containerheader'><H3>Search</H3><A href='javascript:void(ApView.toggleSearch())' style='right:15px'>"+st+"</A></DIV>";
this.populateAll(-1);
}
}
ApamSearch = new ApamSearch();
function ApDetails() {
this.domains = new Array("United States", "Canada", "Japan", "Germany", "Netherlands", "Italy", "Portugal", "Luxembourg", "Norway", "Sweden", "Finland", "Denmark", "Switzerland", "Czech Republic", "Belgium", "Spain", "United Kingdom", "Republic of Korea (South Korea)", "China", "France", "Hong Kong", "Singapore", "Taiwan", "Malaysia", "Brazil", "Israel", "Saudi Arabia", "Lebanon", "United Arab Emirates", "South Africa", "Argentina", "Australia", "Austria", "Bolivia", "Chile", "Greece", "Hungary", "Iceland", "India", "Ireland", "Kuwait", "Latvia", "Liechtenstein", "Lithuania", "Mexico", "Morocco", "New Zealand", "Poland", "Puerto Rico", "Slovak Republic", "Slovenia", "Thailand", "Uruguay", "Panama", "Russia", "Egypt", "Trinidad and Tobago", "Turkey", "Costa Rica", "Ecuador", "Honduras", "Kenya", "Ukraine", "Vietnam", "Bulgaria", "Cyprus", "Estonia", "Malta", "Mauritius", "Romania", "Serbia and Montenegro", "Indonesia", "Peru", "Venezuela", "Jamaica", "Bahrain", "Oman", "Jordan", "Bermuda", "Colombia", "Dominican Republic", "Guatemala", "Philippines", "Sri Lanka", "El Salvador", "Tunisia", "Macau", "Islamic Republic of Pakistan", "Qatar", "Algeria", "Nigeria", "Croatia", "Ghana", "Bosnia and Herzegovina", "Macedonia", "Maritime Offshore", "Maritime Forward Operating Base", "Kazakhstan", "Chad", "Mali", "Azerbaijan", "Belarus", "Zambia", "Senegal", "Uganda", "Albania", "Armenia", "Barbados", "Belize", "Botswana", "Cambodia", "Cameroon", "Comoros", "Congo", "Cuba", "Ethiopia", "Faroe Islands", "Fiji", "Gambia", "Georgia", "Greenland", "Grenada", "Guam", "Haiti", "Iran", "Iraq", "North Korea", "Lao People's Democratic Republic", "Liberia", "Maldives", "Mauritania", "Monaco", "Mongolia", "Nepal", "Aruba", "Nicaragua", "Niger", "Papua New Guinea", "Paraguay", "Saint Helena", "Saint Lucia", "Samoa", "San Marino", "Serbia", "Solomon Islands", "Somalia", "Syrian Arab Republic", "Uzbekistan", "Yemen", "Zimbabwe", "Montenegro", "Bahamas", "Namibia", "Cote D'Ivoire", "Angola", "Aland Islands", "Andorra", "French Guiana", "French Southern Territories", "Guernsey", "Vatican City", "Isle of Man", "Jersey", "Martinique", "Reunion", "Saint Barthelemy", "Saint Martin", "Saint Pierre and Miquelon", "Svalbard and Jan Mayen", "Wallis and Futuna", "Bangladesh", "Marshall Islands", "Federated States of Micronesia", "Northern Mariana Islands", "US Virgin Islands", "Mayotte", "American Samoa", "Brunei Darussalam", "Antigua and Barbuda", "Dominica", "Saint Vincent and the Grenadines", "Montserrat", "French Polynesia", "New Caledonia", "Saint Kitts and Nevis", "Bonaire, Sint Eustatius and Saba", "Curacao", "Afghanistan", "British Virgin Islands", "Cayman Islands", "Gibraltar", "Guyana", "Kosovo", "Myanmar", "Sint Maarten", "Suriname", "Guadeloupe", "Tanzania", "Moldova");
this.cc = new Array("US", "CA", "JP3", "DE", "NL", "IT", "PT", "LU", "NO", "SE", "FI", "DK", "CH", "CZ", "BE", "ES", "GB", "KR", "CN", "FR", "HK", "SG", "TW", "MY", "BR", "IL", "SA", "LB", "AE", "ZA", "AR", "AU", "AT", "BO", "CL", "GR", "HU", "IS", "IN", "IE", "KW", "LV", "LI", "LT", "MX", "MA", "NZ", "PL", "PR", "SK", "SI", "TH", "UY", "PA", "RU", "EG", "TT", "TR", "CR", "EC", "HN", "KE", "UA", "VN", "BG", "CY", "EE", "MT", "MU", "RO", "CS", "ID", "PE", "VE", "JM", "BH", "OM", "JO", "BM", "CO", "DO", "GT", "PH", "LK", "SV", "TN", "MO", "PK", "QA", "DZ", "NG", "HR", "GH", "BA", "MK", "MI", "MB", "KZ", "TD", "ML", "AZ", "BY", "ZM", "SN", "UG", "AL", "AM", "BB", "BZ", "BW", "KH", "CM", "KM", "CD", "CU", "ET", "FO", "FJ", "GM", "GE", "GL", "GD", "GU", "HT", "IR", "IQ", "KP", "LA", "LR", "MV", "MR", "MC", "MN", "NP", "AW", "NI", "NE", "PG", "PY", "SH", "LC", "WS", "SM", "RS", "SB", "SO", "SY", "UZ", "YE", "ZW", "ME", "BS", "NA", "CI", "AO", "AX", "AD", "GF", "TF", "GG", "VA", "IM", "JE", "MQ", "RE", "BL", "MF", "PM", "SJ", "WF", "BD", "MH", "FM", "MP", "VI", "YT", "AS", "BN", "AG", "DM", "VC", "MS", "PF", "NC", "KN", "BQ", "CW", "AF", "VG", "KY", "GI", "GY", "XK", "MM", "SX", "SR", "GP", "TZ", "MD");
this.astas = new Array();
this.bgstas = new Array();
this.lmsip = null;
this.toggleGenDisplay = function()
{
var cb = document.getElementsByName("general")[0];
if(cb.checked)
ApView.show("general-info", true);
else
ApView.show("general-info", false);
}
this.toggleBGDisplay = function()
{
var cb = document.getElementsByName("bgradio")[0];
if(cb.checked)
ApView.show("bg-info", true);
else
ApView.show("bg-info", false);
}
this.toggleADisplay = function()
{
var cb = document.getElementsByName("aradio")[0];
if(cb.checked)
ApView.show("a-info", true);
else
ApView.show("a-info", false);
}
this.dBmtomW= function(type)
{
var val = (type/10);
var mW=Math.round(Math.pow(10,val));
if (val==1 ||val == 2 ||val== 4|| val == 5)
{
mW = (Math.round(mW*10))/10;
}
else
{
mW=Math.round(mW)
}
return mW;
}
this.getApCountry = function(cc)
{
for(var inti = 0; inti < this.cc.length; inti++) {
if(this.cc[inti] == cc)
return this.domains[inti];
}
return "";
}
this.parseEncrType = function(encr)
{
var s = "";
var e = encr.split(",");
if(null == e) {
e = new Array();
e[0] = encr;
}
for(inti = 0; inti < e.length; inti++) {
if(0 != inti)
s += ", ";
switch(e[inti]) {
case "staticWep" :
s += "Static WEP";
break;
case "dynamicWep" :
s += "Dynamic WEP";
break;
case "staticTkip" :
s += "Static TKIP";
break;
case "dynamicTkip" :
s += "Dynamic TKIP";
break;
case "wpa2-aes-psk" :
s += "Static AES-CCM";
break;
case "wpa2-aes" :
s += "Dynamic AES-CCM";
break;
default: s += e[inti];
}
}
return s;
}
this.getApAProfile = function(ac)
{
var s = "<TR><TD valign=\"top\"><DIV class='genericcontainer' id='systeminfo'>";
s += "<DIV class='containerheader'><H3>System</H3></DIV>";
s += "<TABLE class='datatable'><TBODY>";
if("am" == ac.a_info.mode) {
s += "<TR>";
s += "<TD class='labelcell'> Type </TD>";
s += "<TD> Air Monitor </TD>";
s += "</TR></TBODY></TABLE></DIV></TD></TR>";
return s;
}
if("" != ApamSearch.essid) {
s += "<TR><TD class='labelcell'> BSSID </TD>";
s += "<TD>" + ac.a_bssid + "</TD>";
s += "</TR>";
}
s += "<TR>";
s += "<TD nowrap class='labelcell'>VLAN ID</TD>";
var t = (0 == ac.a_info.vlan)? "Default" : ac.a_info.vlan;
s += "<TD nowrap> " + t + "</TD>";
s += "</TR>";
s += "<TR>";
s += "<TD class='labelcell'> Maximum Clients </TD>";
s += "<TD>" + ac.a_info.maxcl + "</TD>";
s += "</TR>";
s += "<TR>";
s += "<TD class='labelcell'> Hide SSID </TD>";
s += "<TD>" + ac.a_info.hidessid + "</TD>";
s += "</TR>";
s += "<TR>";
s += "<TD nowrap class='labelcell'> Allow Broadcast SSID </TD>";
t = (null != ac.a_info.denybcast.match("Disable"))? "Enabled" : "Disabled";
s += "<TD nowrap>" + t + "</TD>";
s += "</TR></TBODY></TABLE></DIV></TD>";
s += "<TD valign=\"top\"><DIV class='genericcontainer' id='radioinfo'>";
s += "<DIV class='containerheader'><H3>Radio Parameters</H3></DIV>";
s += "<TABLE class='datatable'><TBODY>";
s += "<TR><TD class='labelcell'> Mode </TD>";
t = ("mixed" == ac.a_info.mode)? "a" : ac.a_info.mode;
s += "<TD>" + t + "</TD>";
s += "</TR>";
s += "<TD class='labelcell'>Short Radio Headers</TD>";
s += "<TD>" + ac.a_info.pre + "</TD>";
s += "</TR>";
s += "<TR><TD class='labelcell'> RTS Threshhold </TD>";
s += "<TD>" + ac.a_info.rts + "</TD>";
s += "</TR>";
s += "<TR>";
s += "<TD class='labelcell'>RTS Retry Limit</TD>";
s += "<TD>" + ac.a_info.retry + " </TD>";
s += "</TR>";
s += "<TR>";
s += "<TD class='labelcell'> DTIM Period </TD>";
s += "<TD>" + ac.a_info.dtim + "</TD>";
s += "</TR>";
s += "<TR>";
s += "<TD class='labelcell'> Beacon Period </TD>";
s += "<TD>" + ac.a_info.beacon + "</TD>";
s += "</TR>";
s += "<TR>";
s += "<TD class='labelcell'> Client Ageout Period </TD>";
s += "<TD>" + ac.a_info.ageout + "</TD>";
s += "</TR>";
s += "</TR></TBODY></TABLE></DIV></TD></TR>";
s += "<TR><TD valign=\"top\"><DIV class='genericcontainer' id='securityinfo'>";
s += "<DIV class='containerheader'><H3>Security</H3></DIV>";
s += "<TABLE class='datatable'><TBODY>";
s += "<TR><TD class='labelcell'> Encryption Type </TD>";
s += "<TD>" + ac.a_info.opmode + "</TD>";
s += "</TR></TBODY></TABLE></DIV></TD>";
s += "<TD valign=\"top\"><DIV class='genericcontainer' id='ratesinfo'>";
s += "<DIV class='containerheader'><H3>Rates</H3></DIV>";
s += "<TABLE class='datatable'><TBODY>";
s += "<TR><TD class='labelcell'> Basic Rates (Mbps) </TD>";
s += "<TD>" + ac.a_info.rates + "</TD>";
s += "<TR></TR>";
s += "<TD class='labelcell'> Supported Rates (Mbps) </TD>";
s += "<TD>" + ac.a_info.txrates + "</TD></TR>";
if (ac.a_info.mcsset) {
s += "<TR><TD class='labelcell'> Supported MCS set </TD>";
s += "<TD>" + ac.a_info.mcsset + "</TD></TR>";
}
if (ac.a_info.vhtMcsSet) {
s += "<TR><TD class='labelcell'> VHT - Supported MCS map </TD>";
s += "<TD>" + ac.a_info.vhtMcsSet + "</TD></TR>";
}
s += "</TBODY></TABLE></DIV></TD></TR>";
s += "<TR valign=\"top\"><TD><DIV class='genericcontainer' id='confinfo'>";
s += "<DIV class='containerheader'><H3>Operational Parameters</H3></DIV>";
s += "<TABLE class='datatable'><TBODY>";
s += "<TR><TD class='labelcell'> Channel </TD>";
s += "<TD>" + ac.a_ch+ "</TD>";
s += "<TR></TR>";
s += "<TD class='labelcell'> EIRP Level (dBm)</TD>";
s += "<TD>" + ac.a_pwr + "</TD>";
s += "<TR></TR>";
s += "<TD class='labelcell'> EIRP Level (mW)</TD>";
s += "<TD>" + this.dBmtomW(ac.a_pwr) + "</TD>";
s += "</TR></TBODY></TABLE></DIV></TD>";
return s;
}
this.getApBgProfile = function(ac)
{
var s = "<TR><TD valign=\"top\"><DIV class='genericcontainer' id='systeminfo'>";
s += "<DIV class='containerheader'><H3>System</H3></DIV>";
s += "<TABLE class='datatable'><TBODY>";
if("am" == ac.bg_info.mode && (ac.bg_info.mode.toLowerCase().match("am")!=null)) {
s += "<TR>";
s += "<TD class='labelcell'> Type </TD>";
s += "<TD> Air Monitor </TD>";
s += "</TR></TBODY></TABLE></DIV></TD></TR>";
return s;
}
if("" != ApamSearch.essid) {
s += "<TR>";
s += "<TD class='labelcell'>SSID</TD>";
s += "<TD>" + ApamSearch.essid + "</TD>";
s += "</TR>";
s += "<TR>";
s += "<TD class='labelcell'> BSSID </TD>";
s += "<TD>" + ac.bg_bssid + "</TD>";
s += "</TR>";
}
s += "<TR>";
s += "<TD class='labelcell'>VLAN ID</TD>";
var t = (0 == ac.bg_info.vlan)? "Default" : ac.bg_info.vlan;
s += "<TD>" + t + "</TD>";
s += "</TR>";
s += "<TR>";
s += "<TD class='labelcell'> Maximum Clients </TD>";
s += "<TD>" + ac.bg_info.maxcl + "</TD>";
s += "</TR>";
s += "<TR>";
s += "<TD class='labelcell'> Hide SSID </TD>";
s += "<TD>" + ac.bg_info.hidessid + "</TD>";
s += "</TR>";
s += "<TR>";
s += "<TD class='labelcell'> Allow Broadcast SSID </TD>";
t = (null != ac.bg_info.denybcast.match("Disable"))? "Enabled" : "Disabled";
s += "<TD>" + t + "</TD>";
s += "</TR></TBODY></TABLE></DIV></TD>";
s += "<TD valign=\"top\"><DIV class='genericcontainer' id='radioinfo'>";
s += "<DIV class='containerheader'><H3>Radio Parameters</H3></DIV>";
s += "<TABLE class='datatable'><TBODY>";
s += "<TR><TD class='labelcell'> Mode </TD>";
t = ("mixed" == ac.bg_info.mode)? "b/g" : ac.bg_info.mode;
s += "<TD>" + t + "</TD>";
s += "</TR>";
s += "<TD class='labelcell'>Short Radio Headers</TD>";
s += "<TD>" + ac.bg_info.pre + "</TD>";
s += "</TR>";
s += "<TR>";
s += "<TD class='labelcell'> RTS Threshhold </TD>";
s += "<TD>" + ac.bg_info.rts + "</TD>";
s += "</TR>";
s += "<TR>";
s += "<TD class='labelcell'>RTS Retry Limit</TD>";
s += "<TD>" + ac.bg_info.retry + " </TD>";
s += "</TR>";
s += "<TR>";
s += "<TD class='labelcell'> DTIM Period </TD>";
s += "<TD>" + ac.bg_info.dtim + " </TD>";
s += "</TR>";
s += "<TR>";
s += "<TD class='labelcell'> Beacon Period </TD>";
s += "<TD>" + ac.bg_info.beacon + "</TD>";
s += "</TR>";
s += "<TR>";
s += "<TD class='labelcell'> Client Ageout Period </TD>";
s += "<TD>" + ac.bg_info.ageout + "</TD>";
s += "</TR>";
s += "</TR></TBODY></TABLE></DIV></TD></TR>";
s += "<TR><TD valign=\"top\"><DIV class='genericcontainer' id='securityinfo'>";
s += "<DIV class='containerheader'><H3>Security</H3></DIV>";
s += "<TABLE class='datatable'><TBODY>";
s += "<TR><TD class='labelcell'> Encryption Type </TD>";
s += "<TD>" + ac.bg_info.opmode + "</TD>";
s += "</TR></TBODY></TABLE></DIV></TD>";
s += "<TD valign=\"top\"><DIV class='genericcontainer' id='ratesinfo'>";
s += "<DIV class='containerheader'><H3>Rates</H3></DIV>";
s += "<TABLE class='datatable'><TBODY>";
s += "<TR><TD class='labelcell'> Basic Rates (Mbps) </TD>";
s += "<TD>" + ac.bg_info.rates + "</TD>";
s += "<TR></TR>";
s += "<TD class='labelcell'> Supported Rates (Mbps) </TD>";
s += "<TD>" + ac.bg_info.txrates + "</TD></TR>";
if (ac.bg_info.mcsset) {
s += "<TR><TD class='labelcell'> Supported MCS set </TD>";
s += "<TD>" + ac.bg_info.mcsset + "</TD></TR>";
}
if (ac.bg_info.vhtMcsSet) {
s += "<TR><TD class='labelcell'> VHT - Supported MCS map </TD>";
s += "<TD>" + ac.bg_info.vhtMcsSet + "</TD></TR>";
}
s += "</TBODY></TABLE></DIV></TD></TR>";
s += "<TR><TD valign=\"top\"><DIV class='genericcontainer' id='radioinfo'>";
s += "<DIV class='containerheader'><H3>Operational Parameters</H3></DIV>";
s += "<TABLE class='datatable'><TBODY>";
s += "<TR><TD class='labelcell'> Channel </TD>";
s += "<TD>" + ac.bg_ch+ "</TD>";
s += "<TR></TR>";
s += "<TD class='labelcell'> EIRP Level (dBm) </TD>";
s += "<TD>" + ac.bg_pwr + "</TD>";
s += "<TR></TR>";
s += "<TD class='labelcell'> EIRP Level (mW)</TD>";
s += "<TD>" + this.dBmtomW(ac.bg_pwr) + "</TD>";
s += "</TR></TBODY></TABLE></DIV></TD>";
return s;
}
this.getApProfileInfo = function(ac) {
this.lmsip = null;
var s = "";
ApamSearch.collectConfig(ac);
var rc = ApamSearch.collectApWiredState(ac);
if(true == ac.bPhyTypeBG && null == ac.bg_info)
return s;
if(true == ac.bPhyTypeA && null == ac.a_info)
return s;
var cb = document.getElementsByName("general")[0];
if(null != cb && cb.checked) {
s = "<DIV id=\"general-info\" class=\"groupcontainer\">"
s += "<DIV class='groupcontainerheader'><H3>General</H3></DIV>";
s += "<DIV class='genericcontainer'>";
s += "<TABLE class='datatable' id='generaltable'><TBODY>";
if(true == rc) {
s += "<TR>";
s += "<TD class='labelcell'>MAC Address</TD><TD>" + ac.mac + "</TD>";
s += "</TR>";
}
s += "<TR>";
s += "<TD class='labelcell'>AP Group</TD><TD>" + ac.apgroup + "</TD>";
s += "</TR>";
s += "<TR>";
s += "<TD class='labelcell'>Slot/Port</TD><TD>" + ac.sp + "</TD>";
s += "</TR>";
s += "<TR>";
if(true == ac.bPhyTypeBG && ac.bg_info)
s += "<TD class='labelcell'>Access Point Type</TD><TD>"+ac.bg_info.aptype+"</TD>";
else if(true == ac.bPhyTypeA && ac.a_info)
s += "<TD class='labelcell'>Access Point Type</TD><TD>"+ac.a_info.aptype+"</TD>";
s += "</TR>";
s += "</TBODY></TABLE></DIV></DIV>";
}
var cb = document.getElementsByName("bgradio")[0];
if(null != cb && cb.checked) {
s += "<p></p><P></P><DIV id=\"bg-info\" class='groupcontainer'>";
s += "<DIV class='groupcontainerheader'><H3>802.11g Radio</H3></DIV>";
s += "<TABLE>";
s += this.getApBgProfile(ac);
s += "</TABLE></DIV></DIV>"
}
var cb = document.getElementsByName("aradio")[0];
if(null != cb && cb.checked) {
s += "<p></p><P></P><DIV id=\"a-info\" class='groupcontainer'>";
s += "<DIV class='groupcontainerheader'><H3>802.11a Radio</H3></DIV>";
s += "<TABLE>";
s += this.getApAProfile(ac);
s += "</TABLE></DIV></DIV>";
}
return s;
}
this.getApStatusInfo = function(ac) {
this.astas = new Array();
this.bgstas = new Array();
var rc = ApamSearch.collectApWiredState(ac);
ApamSearch.collectConfig(ac, "status");
var s = "";
var cb = document.getElementsByName("bgradio")[0];
if(null != cb && cb.checked) {
s += "<DIV id=\"bg-info\" class=\"groupcontainer\">"
s += "<DIV class='groupcontainerheader'><H3>802.11g Radio</H3></DIV>";
s += "<DIV class='genericcontainer'>";
s += "<TABLE class='datatable' id='bggeneraltable'><TBODY>";
if(null != ac.bg_info) {
s += "<TR><TD class='labelcell'> Radio Status </TD><TD>";
s += (null != ac.bg_info.onoff.match("Enabled"))? "Up" : "Down";
s += "</TD></TR>";
}
s += "</TBODY></TABLE></DIV>";
s += "<DIV class=genericcontainer>";
s += "<DIV class='containerheader'><H3>Associated Stations</H3></DIV>";
s += this.getApAssoc(ac, 'g');
s += "</DIV></DIV>";
}
var cb = document.getElementsByName("aradio")[0];
if(null != cb && cb.checked) {
s += "<DIV id=\"a-info\" class=\"groupcontainer\">"
s += "<DIV class='groupcontainerheader'><H3>802.11a Radio</H3></DIV>";
s += "<DIV class='genericcontainer'>";
s += "<TABLE class='datatable' id='ageneraltable'><TBODY>";
if(null != ac.a_info) {
s += "<TR><TD class='labelcell'> Radio Status </TD><TD>";
s += (null != ac.a_info.onoff.match("Enabled"))? "Up" : "Down";
s += "</TD></TR>";
}
s += "</TBODY></TABLE></DIV>";
s += "<DIV class='genericcontainer'>";
s += "<DIV class='containerheader'><H3>Associated Stations</H3></DIV>";
s += this.getApAssoc(ac, 'a');
s += "</DIV></DIV>";
}
return s;
}
this.parseAssocBssTable = function( node ) {
var obj = new Object();
obj.row = new Array();
var i;
var oRow  = node.getElementsByTagName("r");
var oData = node.getElementsByTagName("data");
for( i=0; i<oRow.length; i++ ) {
var oLen = obj.row.length;
obj.row[oLen] = new Object();
obj.row[oLen].name      = (oRow[i].childNodes[0].hasChildNodes()) ? oRow[i].childNodes[0].childNodes[0].nodeValue : "";
obj.row[oLen].bssid     = (oRow[i].childNodes[1].hasChildNodes()) ? oRow[i].childNodes[1].childNodes[0].nodeValue : "";
obj.row[oLen].mac       = (oRow[i].childNodes[2].hasChildNodes()) ? oRow[i].childNodes[2].childNodes[0].nodeValue : "";
obj.row[oLen].auth      = (oRow[i].childNodes[3].hasChildNodes()) ? oRow[i].childNodes[3].childNodes[0].nodeValue : "";
obj.row[oLen].assoc     = (oRow[i].childNodes[4].hasChildNodes()) ? oRow[i].childNodes[4].childNodes[0].nodeValue : "";
obj.row[oLen].aid       = (oRow[i].childNodes[5].hasChildNodes()) ? oRow[i].childNodes[5].childNodes[0].nodeValue : "";
obj.row[oLen].lint      = (oRow[i].childNodes[6].hasChildNodes()) ? oRow[i].childNodes[6].childNodes[0].nodeValue : "";
obj.row[oLen].essid     = (oRow[i].childNodes[7].hasChildNodes()) ? oRow[i].childNodes[7].childNodes[0].nodeValue : "";
obj.row[oLen].vlanid    = (oRow[i].childNodes[8].hasChildNodes()) ? oRow[i].childNodes[8].childNodes[0].nodeValue : "";
obj.row[oLen].tunnelid  = (oRow[i].childNodes[9].hasChildNodes()) ? oRow[i].childNodes[9].childNodes[0].nodeValue : "";
obj.row[oLen].radio     = (oRow[i].childNodes[10].hasChildNodes()) ? oRow[i].childNodes[10].childNodes[0].nodeValue : "";
obj.row[oLen].assoctime = (oRow[i].childNodes[11].hasChildNodes()) ? oRow[i].childNodes[11].childNodes[0].nodeValue : "";
}
for( i=0; i<oData.length; i++ ) {
var str = oData[i].attributes[0].nodeValue;
if( str.match('/Num Clients/') != null )
obj.noClient = (oData[i].childNodes[0] && oData[i].childNodes[0].nodeValue);
}
return obj;
}
this.getApAssoc = function(ac, ptype, stas) {
var bAdded = false;
var s = "";
if("" != ApamSearch.essid) {
var mac = ("a" == ptype)? ac.a_bssid : ac.bg_bssid;
var remote = " ";
if(ac.flags.match("R") != null) {
remote = " remote ";
}
var cstr = "show ap association"+remote+"bssid " + mac;
var xDoc = WebUtil.execXml(WebUtil.execCommandContextXml+"?"+cstr);
var dataNode = (xDoc != null) ? WebUtil.getResult(xDoc) : null;
var obj = this.parseAssocBssTable(dataNode);
s = "<table class='datatable'><tbody>";
s += "<th>MAC Address</th><th>Associated</th><th>Authenticated</th><th>AID</th><th>Listen Interval</th>";
for( var xx=0; xx<obj.row.length; xx++ ) {
s += "<tr><td><a href=\"javascript:void(Station.display(-1,'all','"+escape(obj.row[xx].mac)+"'))\">"+obj.row[xx].mac+"</a></td>";
s += (obj.row[xx].assoc.match("y")) ? "<td>Yes</td>" : "<td>No</td>";
s += (obj.row[xx].auth.match("y")) ? "<td>Yes</td>" : "<td>No</td>";
s += "<td>"+obj.row[xx].aid+"</td>";
s += "<td>"+obj.row[xx].lint+"</td></tr>";
bAdded = true;
}
if( !bAdded )
s += "<tr><td colspan='5'>There are no stations associated with this AP on this SSID</td></tr>";
}
else {
s = ApamSearch.beginTable();
s += "<tr><th>MAC Address</th><th>BSSID</th><th>ESSID</th></tr>";
var vapsArray = (ptype == "a") ? ac.a_vaps : ac.bg_vaps;
for(var yy=0; yy<vapsArray.length; yy++) {
if(ac.flags.match(/\R/g) || vapsArray[yy].forwardingMode == "Bridge")
var cmd = "show ap association remote bssid "+vapsArray[yy].bssid;
else
var cmd = "show ap association bssid "+vapsArray[yy].bssid;
var xDoc = WebUtil.execXml(WebUtil.execCommandContextXml+"?"+cmd);
var dataNode = (xDoc != null) ? WebUtil.getResult(xDoc) : null;
var obj = this.parseAssocBssTable(dataNode);
for( var j=0; j<obj.row.length; j++ ) {
s += "<tr><td><a href=\"javascript:void(Station.display(-1,'all','"+obj.row[j].mac+"'))\">"+obj.row[j].mac+"</a></td>";
s += "<td>"+obj.row[j].bssid+"</td>";
s += "<td>"+obj.row[j].essid+"</td></tr>";
bAdded = true;
}
if(ac.flags.match(/\R/g))
{
var cmd = "show ap association bssid "+vapsArray[yy].bssid;
var xDoc = WebUtil.execXml(WebUtil.execCommandContextXml+"?"+cmd);
var dataNode = (xDoc != null) ? WebUtil.getResult(xDoc) : null;
var obj = this.parseAssocBssTable(dataNode);
for( var j=0; j<obj.row.length; j++ ) {
s += "<tr><td><a href=\"javascript:void(Station.display(-1,'all','"+obj.row[j].mac+"'))\">"+obj.row[j].mac+"</a></td>";
s += "<td>"+obj.row[j].bssid+"</td>";
s += "<td>"+obj.row[j].essid+"</td></tr>";
bAdded = true;
}
}
}
if(!bAdded)
s += "<TR><TD colspan='3'>There are no stations associated with this AP on this SSID</TD></TR>";
}
s += "</TBODY></TABLE>";
return s;
}
}
ApDetails = new ApDetails();
function ApView() {
this.apamId = "searchcontainer";
this.switchType = "";
this.bReadOnly = false;
this.amuser= true;
this.checkPermissions = function(module, type)
{
return true;
}
this.checkAm = function(ip)
{
var dr;
if (WebUtil.validateIPv4(ip) == "") {
dr = WebUtil.executeCommand("show ap bss-table ip-addr " + ip);
} else {
dr = WebUtil.executeCommand("show ap bss-table ip6-addr " + ip);
}
if(dr) {
var mr = ApamSearch.parseCliTable(dr);
if(null != mr && null != mr.ts[0] && 0 != mr.ts[0].rows.length) {
var r = mr.ts[0].rows[0][5];
var r1 = (mr.ts[0].rows[1])? mr.ts[0].rows[1][5] : "";
if(r == "am" && (r1 == "apm" || r1 == "am"))
return true;
}
}
return false;
}
this.checkMode = function()
{
this.bReadOnly = ArciHelper.isReadOnlyUser();
this.amuser=  WmsPermissions.canRW("Monitoring");
var q = new JsxwQuery();
var mode = q.getValue("mode");
this.switchType = q.getValue("switch");
if("" == this.switchType || null == this.switchType) {
this.switchType = ArciHelper.bMaster ? "master" : "local";
}
this.switchType = (this.switchType.toLowerCase() == "master")? "Master" : "Local";
ApamSearch.bStopTR = true;
switch(mode) {
case "ports":
portView.display(false);
break;
case "portch":
portChView.display();
break;
case "spanningtree":
pvst_spanning.init();
break;
case "usb":
case "usbv":
case "usbs":
case "uplink":
UsbMgr.mon_show(q.getValue("mode"));
break;
case "wlan":
if(true == this.checkPermissions("stm", "r")) {
Station.fromWlan = true;
ApView.display(q.getValue("ssid"), q.getValue("name"), q.getValue("mac"), q.getValue("ip"), q.getValue("group"));
}
else
alert("You do not have permissions to view this page");
break;
case "clients":
Station.display(-1,q.getValue("class"),q.getValue("mac"),"");
break;
case "blacklist":
if(true == this.checkPermissions("stm", "r"))
BlackList.display(-1);
else
alert("You do not have permissions to view this page");
break;
case "stadebug":
BlackList.staDebug(-1);
break;
case  "processlogs":
ProcessLogs.display();
break;
case  "plog-custom":
ProcessLogs.customDisplay(q.getValue("mode-title"),q.getValue("proc"),q.getValue("amt"),q.getValue("filter"),
q.getValue("fstr"));
break;
case "specdash":
specdash.display(1);
break;
case "specmon":
specdash.display(2);
break;
case "Roles":
case "firewalls":
FHits.display();
break;
case "muxes":
Muxes.display();
break;
case "esi":
SSI_Mon.display();
break;
case "Authentication Servers":
if(true == this.checkPermissions("auth", "r"))
AuthInfo.display(mode);
else
alert("You do not have permissions to view this page");
break;
case "nwswitches":
NetMon.display("All WLAN "+WebUtil.switchKeywords, q.getValue("status"));
break;
case "nwaps":
NetMon.display("All Access Points", q.getValue("status"));
break;
case "wmsr":
NetMon.display("All Routers");
break;
case "allAp":
NetMon.showSrchAps("All Access Points",q.getValue("name"));
break;
case "wmsrloc":
NetMon.showWmsRouLocal("All Routers");
break;
case "nwstrapaps":
NetMon.display("All IPSEC Access Points", q.getValue("status"));
break;
case "nwcl":
NetMon.display("All WLAN Clients");
break;
case "lams":
AirMon.display(q.getValue("name"), q.getValue("ip"), q.getValue("group"));
break;
case "iprouting":
var which = q.getValue("which");
if(which == "ospf") {
iprouting_monitor.showOSPF();
} else {
iprouting_monitor.showRouting();
}
break;
case "ipmobility":
var which = q.getValue("which");
if(which == "binding" || which == "visitor")
mobility_config.showBindingVisitor(which);
else
mobility_config.showActiveHatTable();
break;
case "ipmulticast":
var which = q.getValue("which");
if(which)
mobility_multicast_config.showproxy(which);
else
mobility_multicast_config.showproxy("proxy-group");
break;
case "gps":
NetMon.display("All Wired Access Points", q.getValue("status"));
break;
case "strgps":
NetMon.display("All IPSEC Wired Access Points", q.getValue("status"));
break;
case "lgps":
if(true == this.checkPermissions("stm", "r")) {
GpView.display(q.getValue("ssid"), q.getValue("loc"), q.getValue("mac"), q.getValue("ip"));
}
else
alert("You do not have permissions to view this page");
break;
default: return;
}
}
this.display = function(essid, l, m, i, gr) {
if(null != Station.refresher)
clearTimeout(Station.refresher);
var e = (null == essid)? "" : essid;
this.show("sidenavcontainer", false);
this.createPage(e);
this.hideAll();
if(null != essid) {
if(false == this.createSideTree(e)) {
this.essid = "";
essid = "";
}
}
else {
if(false == this.createSideTree("Access Points")) {
this.essid = "";
essid = "";
}
}
this.addSearchAgent(e, l, m, i, gr);
this.show("sidenavcontainer", true);
this.show("displayArea", true);
this.show("displaytitle", true);
ApamSearch.search(essid);
}
this.show = function(id, bShow) {
var x = document.getElementById(id);
if (x) x.style.display = bShow ? "" : "none";
return x;
}
this.hideAll = function() {
this.show("displaytitle", false);
this.show("searchlink", false);
this.show("searchcontainer", false);
this.show("apcontainer", false);
this.show("toolbar", false);
this.show("stationdisplay", false);
}
this.showTabSelection = function(opt, e)
{
var tableHTML = "<h2 class=sectiontitle></h2>";
var choiceAP = ("AP" == opt)? "class=active " : "";
var choiceCL = ("CL" == opt)? "class=active " : "";
var choiceHL = ("HL" == opt)? "class=active " : "";
tableHTML += "<UL id=tablist>";
tableHTML += "<LI id=header-1><A "+choiceAP+"href=\"javascript:void(ApView.display('"+e+"'))\">Access Points</A></LI>";
tableHTML += "<LI id=header-2><A "+choiceCL+"href=\"javascript:void(Station.display(-1,'','','"+e+"'))\">Clients</A></LI>";
tableHTML += "</UL>";
return tableHTML;
}
this.createPage = function(essid) {
if(null == this.essid || "" == this.essid)
var s = "<DIV id='displaytitle'><H2 class='sectiontitle'>"+WebUtil.switchKeyword+" > Access Points</H2></DIV>";
else
var s = "<DIV id='displaytitle'><H2 class='sectiontitle'>WLAN > "+essid+"</H2></DIV>";
if("" != essid)
s += this.showTabSelection("AP", essid);
s += "<DIV id=\"searchcontainer\" style=\"display: none;\" class='genericcontainer'></DIV>" +
"<DIV id=\"apcontainer\" class=\"genericcontainer\">";
s += "<DIV id='searchlink' class='containerheader'><H3>Search</H3><A href='javascript:void(ApView.toggleSearch())' style='right:15px'>Search</A></DIV>";
s += "</DIV><DIV id=\"toolbar\" class=\"containerheader\"></DIV>";
var div = document.getElementById("displayArea");
div.innerHTML = s;
}
this.addSearchAgent = function(essid,l,m,i,gr)
{
var apGroupArr = ApUtil.getApGroup();
var sGroup = (gr) ? gr : "";
var tableHTML =  "<DIV class='containerheader'><H3>Search</H3><A href='javascript:void(ApView.toggleSearch())' style='right:15px'>Hide Search</A></DIV>";
tableHTML +=  "<form id=\"apform\">";
tableHTML+="<table id=\"ap-search-table\" cellspacing=\"0\" class='datatable'>";
tableHTML += "<tbody><tr>";
tableHTML += "<td nowrap class='labelcell'>AP Group</td>";
tableHTML += "<td nowrap><select name='apgroup'>";
tableHTML += "<option value='any'>Any</option>";
for( var xx=0; xx<apGroupArr.length; xx++ ) {
tableHTML += "<option value='"+apGroupArr[xx].name+"' ";
tableHTML += (gr == apGroupArr[xx].name) ? "selected" : "";
tableHTML += ">"+apGroupArr[xx].name+"</option>";
}
tableHTML += "</select></td>";
tableHTML += "<TD nowrap class='labelcell'>AP IP Address</TD>";
tableHTML+="<td nowrap><input type=\"text\" name=\"ipaddress\"";
if(i)
tableHTML += " value=\""+i+"\"";
tableHTML += "/></TD></tr>";
tableHTML+="<tr><td nowrap class='labelcell'>Name</TD>";
tableHTML+="<td nowrap><input type=\"text\" name=\"apname\"";
tableHTML+="/></td>";
tableHTML += "<td nowrap class='labelcell'>802.11K Enabled</td>";
tableHTML += "<td nowrap><select name='11kap'>";
tableHTML += "<option value='any'>Any</option>";
tableHTML += "<option value='enabled'>Enabled</option>";
tableHTML += "<option value='disabled'>Disabled</option>";
tableHTML +="</td>";
if(l)
tableHTML += " value=\""+l+"\"";
tableHTML += "</TD></TR>";
tableHTML+="<tr><td nowrap class='labelcell'>Outer AP IP Address</TD>";
tableHTML+="<td nowrap><input type=\"text\" name=\"outerIP\"";
tableHTML+="/></td><td></td></tr>";
tableHTML += "<TR><TD colspan='4'><DIV class='formoptions'> Number of results per page: ";
tableHTML+=" <SELECT name=\".input.page-size\" onChange=\"ApamSearch.search(\'"+essid+"\')\">";
tableHTML+="<OPTION value=\"1\">1";
tableHTML+="<OPTION value=\"5\">5";
tableHTML+="<OPTION value=\"10\" selected>10";
tableHTML+="<OPTION value=\"25\">25";
tableHTML+="<OPTION value=\"50\">50";
tableHTML+="<OPTION value=\"100\">100";
tableHTML+="</SELECT>";
tableHTML+="<INPUT type=\"button\" class=\"button\" onClick=\"ApamSearch.search(\'"+essid+"\')\" name=\"Search\"";
tableHTML+=" value=\"Search\">&nbsp;<INPUT type=\"button\" class=\"button\"";
tableHTML+=" name=\"Reset\" value=\"Reset\" onClick=\"ApamSearch.reset()\">";
tableHTML+= "</DIV></TD></TR></TBODY></TABLE></form>";
var div = document.getElementById("searchcontainer");
div.innerHTML = tableHTML;
WebUtil.nonConfigShow("searchlink", true);
}
this.toggleSearch = function()
{
var vm = document.getElementById("searchcontainer");
if(vm.style.display == '') {
vm = document.getElementById("searchlink");
vm.innerHTML = "<H3>Search Results</H3><A href='javascript:void(ApView.toggleSearch())' style='right:15px'>Search</A>";
this.srch= false;
WebUtil.nonConfigShow("searchlink", true);
WebUtil.nonConfigShow("searchcontainer", false);
}
else {
vm = document.getElementById("searchlink");
vm.innerHTML = "<H3>Search Results</H3><A href='javascript:void(ApView.toggleSearch())' style='right:15px'>Hide Search</A>";
this.srch= true;
WebUtil.nonConfigShow("searchlink", true);
WebUtil.nonConfigShow("searchcontainer", true);
}
}
this.createSideTree = function(crnt)
{
return MonitorCommon.setNavTree(crnt, "", ("Master" == this.switchType)? 1 : 0);
}
}
ApView = new ApView();
