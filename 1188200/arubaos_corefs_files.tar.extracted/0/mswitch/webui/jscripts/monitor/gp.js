function GpamSearch() {
this.query = new JsxwQuery();
this.pageSize = 10;
this.start = 0;
this.pageSizes = new Array(1,5, 10, 25, 50, 100);
this.sortCriteria = "";
this.clazz = "all";
this.refresher = null;
this.bRadioDetails = false;
this.wr = null;
this.essid = "";
this.loc = this.name = this.ip = null;
this.asum = null;
this.bgsum = null;
this.title = "";
this.sorter = new SrchRsltTblI();
this.sorter.sc = new Array("name", "asc", "apgroup", "asc", "ip", "asc", "ap-type", "asc", "sec-jack", "asc", "strap", "asc", "uptime", "asc");
this.sorter.columns = new Array("checkb", "", "name", "Name", "apgroup", "AP Group", "ip", "AP IP", "ap-type", "AP Type", "sec-jack", "Enet 1", "strap", "IPSEC", "uptime", "Uptime");
this.sorter.groupBy = null;
this.sorter.groupBys = null;
this.sorter.listener = "GpamSearch";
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
s += "<TR><TD>";
s += "<INPUT type=\"button\" name='ping' value=\"Ping\" class=\"button\" onClick = 'GpamSearch.pingAp()'>";
s += "</TD><TD>";
s += "<INPUT type=\"button\" name='usb' value=\"USB\" class=\"button\" onClick = 'GpamSearch.getUSBInfo()'>";
s += "</TD><TD>";
s += "<INPUT type=\"button\" name='switching' value=\"Ethernet Switching\" class=\"button\" onClick = 'GpamSearch.getSwitchingInfo()'>";
s += "</TD></TR></TBODY></TABLE></CENTER>";
var div = document.getElementById("toolbar");
div.innerHTML = s;
GpView.show("toolbar", true);
}
this.populateAll = function(selrow) {
if(selrow >= 0) {
GpView.createPage(this.essid);
GpView.addSearchAgent(this.essid, this.loc, this.name, this.ipaddr);
}
GpView.hideAll();
var st= (this.srch)? "Hide Search" : "Search";
SrchH.sort(this.wr, this.sorter.sc, this.sorter.formatter);
this.sorter.bCheck = false;
var div = document.getElementById("displaytitle");
if(null == this.essid || "" == this.essid)
div.innerHTML = "<h2 class=\"sectiontitle\"><em>"+WebUtil.switchKeyword+" ></em> Wired Access Points</h2>";
else
div.innerHTML = "<h2 class=\"sectiontitle\"><em>WLAN ></em> "+this.essid+"</h2>";
GpView.show("displaytitle", true);
var vm = GpView.show("searchlink", true);
vm.innerHTML = "<H3>Search</H3><A href='javascript:void(GpView.toggleSearch())' style='right:15px'>"+st+"</A>";
var subar = this.wr.slice(this.start, this.start + this.pageSize);
var s = this.genResultTable(this.sorter, subar, null, "apam-search-result-table", this.sorter.listener,
this.start, this.pageSizes, this.pageSize,
subar.length, this.wr.length);
var div = document.getElementById("apcontainer");
div.innerHTML =  "<DIV class='containerheader' id='searchlink'><H3 align='left'>Search Results</H3><A class='searchagain' href='javascript:void(GpView.toggleSearch())' style='right:15px'>"+st+"</A></DIV>";
div.innerHTML += s;
GpView.show("apcontainer", true);
this.addToolbar();
var b = document.getElementsByName("Search");
if(b[0])
b[0].value = "Search";
var checks = document.getElementsByName("apselect");
selrow -= this.start;
if(selrow >= 0) {
checks[selrow].checked = true;
this.selectRow(checks[selrow]);
}
if(null != this.refresher)
clearTimeout(this.refresher);
this.refresher = setTimeout("GpamSearch.search(\""+this.essid+"\")",30000);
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
var j = i.firstChild;
if (j.tagName == "data") {
for (;j != null; j = j.nextSibling) {
if (j.tagName != "data") break;
var dn = j.getAttribute("name");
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
if (l.tagName != "h") continue;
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
var s = this.getNavigator("<H2 class='sectiontitle'> <em>"+WebUtil.switchKeyword+" \> Access Point " + this.wr[row].ip + " > </em> Activity </H2>",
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
if(null == r[5].match("apm")) {
var url = ArciHelper.buildFullUrl(window.location.hostname, "/screens/wmsi/monitor.am.html?mode=am-ap&am-ip="+this.wr[row].ip+"&bssid="+r[0]+"&ea-from=ap&ea-ssid=" + escape(r[1])+"&ea-ip=" + this.wr[row].ip);
s += "<TR><TD>" + r[1] + "</TD><TD>";
s += "<a href='" + url + "'>" + r[0] + "</a>";
s += "</TD><TD> 802.11"+r[4]+"</TD></TR>";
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
cmd += " ip-addr " + this.wr[row].ip;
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
if(null == r[5].match("apm")) {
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
if(false == this.collectApInfoII(row))
return;
clearTimeout(this.refresher);
this.refresher = null;
row += this.start;
var o = this.wr[row];
if(null == this.essid || "" == this.essid)
var s = this.getNavigator("<H2 class='sectiontitle'> <em>"+WebUtil.switchKeyword+" \> Access Point " + o.ip + " > </em> Status </H2>",  "ApamSearch.populateAll("+row+")");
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
GpView.hideAll();
GpView.show("displaytitle", true);
GpView.show("apcontainer", true);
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
if(false == this.collectApInfoII(row))
return;
row += this.start;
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
"GpamSearch.populateAll("+row+")");
else
var s = this.getNavigator("<H2 class='sectiontitle'> <em> WLAN " + this.essid + " \> Access Point " + this.wr[row].ip + " > </em> USB Information </H2>",
"GpamSearch.populateAll("+row+")");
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
"GpamSearch.populateAll("+row+")");
else
var s = this.getNavigator("<H2 class='sectiontitle'> <em> WLAN " + this.essid + " \> Access Point " + this.wr[row].ip + " > </em> Switching Information </H2>",
"GpamSearch.populateAll("+row+")");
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
vm.innerHTML = "<DIV id='searchlink' class='containerheader'><H3>Search</H3><A href='javascript:void(GpView.toggleSearch())' style='right:15px'>"+st+"</A></DIV>";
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
var t = document.getElementById(GpView.apamId);
JsxwTableHelper.init(t);
t._o_iset(x.value);
}
this.changeClass = function(name) {
var t = document.getElementById(GpView.apamId);
JsxwTableHelper.init(t);
t._o_iset("all.class", name);
}
this.onChangeClass = function(x) {
var name = x.options[x.selectedIndex].value;
this.changeClass(name);
this.search();
}
this.changeGroup = function(name) {
var t = document.getElementById(GpView.apamId);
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
alert("Getting BG Config");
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
var cmd = "show ap monitor debug status " + s.ip;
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
this.collectConfig = function( s ) {
if(s.bPhyTypeA == true) {
s.a_info = new apConfII( s );
s.a_info.aptype = s.apType;
}
if(s.bPhyTypeBG == true) {
s.bg_info = new apConfII( s );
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
s.name = r[8];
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
var apgroup = this.apgroup = document.getElementsByName('apgroup')[0].value;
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
s.name = r[2];
s.mac = r[1];
s.essid = [3];
s.uptime = r[4];
}
return  true;
}
this.collectApSummaryPage = function(e)
{
var apgroup = document.getElementsByName('apgroup')[0].value;
var name=   this.name = document.getElementsByName('apname')[0].value;
var ipaddr= this.ipaddr = document.getElementsByName('ipaddress')[0].value;
if(ipaddr.length > 0) {
var flag = "";
if((flag = WebUtil.validateIP(ipaddr)) != "") {
alert(flag);
return false;
}
}
var apcnt = 0;
this.wr = new Array();
var dr = WebUtil.executeCommand( "show ap active type access-point" );
var mr = this.parseCliTable(dr);
if(null == mr || null == mr.ts[0]) {
return false;
}
for(var inti = 0; inti < mr.ts[0].rows.length; inti++) {
var r = mr.ts[0].rows[inti];
if(null != ipaddr && "" != ipaddr && null == r[2].match(ipaddr)) {
continue;
}
if(null != name && "" != name && null == r[0].match(name)) {
continue;
}
if(null != apgroup && "" != apgroup && null == r[1].match(apgroup) && apgroup != "any") {
continue;
}
if(null != r[4].match("AP") || null != r[6].match("AP"))
continue;
if(WebUtil.ap_num_radios(r[7]) > 0) {
var _iix = 4;
if(r[_iix].length > 0 &&
(r[_iix].match(/MPP\:/) == null && r[_iix].match(/MP\:/) == null)) {
continue;
}
_iix = 6;
if(r[_iix].length > 0 &&
(r[_iix].match(/MPP\:/) == null && r[_iix].match(/MP\:/) == null)) {
continue;
}
}
if( r[1] != null && apgroup != "any" && (null == r[1]) ) continue;
var s = this.wr[this.wr.length] = new ApResult();
s.name = ("-" == r[0])? "" : r[0];
s.ip = r[2];
s.apgroup = r[1];
s.essid = this.essid;
s.apType = r[7];
s.uptime = r[9];
s.bg_sta = r[3];
s.a_sta = r[5];
if(r[4].match("AP") && !r[4].match("APM")) {
s.bg_mode = "AP";
var str = r[4].split(":")[1];
s.bg_ch = str.split("/")[0];
s.bg_pwr = str.split("/")[1];
}
else
s.bg_mode = (r[4].match("AM"))? "AM" : r[4];
if(r[6].match("AP") && !r[6].match("APM")) {
s.a_mode = "AP";
var str = r[6].split(":")[1];
s.a_ch = str.split("/")[0];
s.a_pwr = str.split("/")[1];
}
else
s.a_mode = (r[6].match("AM"))? "AM" : r[5];
var tFlags = r[8];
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
this.collectApSummaryII = function(e)
{
var apgroup = this.apgroup = document.getElementsByName('apgroup')[0].value;
var name=   this.name = document.getElementsByName('apname')[0].value;
var ipaddr= this.ipaddr = document.getElementsByName('ipaddress')[0].value;
if(ipaddr.length > 0) {
var flag = "";
if((flag = WebUtil.validateIP(ipaddr)) != "") {
alert(flag);
var b = document.getElementsByName("Search")[0];
if(b)
b.value = "Search";
return false;
}
}
if(null == this.essid || "" == this.essid) {
return this.collectApSummaryPage(e);
} else
var dr = WebUtil.executeCommand("show ap active essid \"" + e + "\"");
var mr = this.parseCliTable(dr);
this.wr = new Array();
if(null == mr || null == mr.ts[0])
return false;
for(var inti = 0; inti < mr.ts[0].rows.length; inti++) {
var r = mr.ts[0].rows[inti];
if( "any" != apgroup && null == r[1].match(apgroup)) continue;
if(null != ipaddr && "" != ipaddr && null == r[2].match(ipaddr)) {
continue;
}
if(null != name && "" != name && null == r[0].match(name)) {
continue;
}
if(null != r[4].match("AP") || null != r[6].match("AP"))
continue;
var s = this.wr[this.wr.length] = new ApResult();
s.name = ("-" == r[0])? "" : r[0];
s.ip = r[2];
s.apgroup = r[2];
s.essid = this.essid;
s.apType = r[6];
s.uptime = r[9];
s.bg_sta = r[3];
s.a_sta = r[5];
if(r[4].match("AP") && !r[4].match("APM")) {
s.bg_mode = "AP";
var str = r[4].split(":")[1];
s.bg_ch = str.split("/")[0];
s.bg_pwr = str.split("/")[1];
}
else
s.bg_mode = (r[4].match("AM"))? "AM" : r[3];
if(r[6].match("AP") && !r[6].match("APM")) {
s.a_mode = "AP";
var str = r[6].split(":")[1];
s.a_ch = str.split("/")[0];
s.a_pwr = str.split("/")[1];
}
else
s.a_mode = (r[6].match("AM"))? "AM" : r[5];
}
return  true;
}
this.collectApInfoII = function(i) {
if(null == this.essid || "" == this.essid)
var dr = WebUtil.executeCommand("show ap bss-table ip-addr " + this.wr[i].ip);
else
var dr = WebUtil.executeCommand("show ap bss-table essid \"" + this.essid + "\" ip-addr " + this.wr[i].ip);
var mr = this.parseCliTable(dr);
if(null == mr || null == mr.ts[0])
return false;
var s = this.wr[i];
for(var inti = 0; inti < mr.ts[0].rows.length; inti++) {
var r = mr.ts[0].rows[inti];
if(r[5] == "am")
continue;
if(s.ip == r[3] && s.location == r[8]) {
if("a" == r[4]) {
s.a_bssid = r[0];
s.a_essid = r[1];
s.a_mode = r[5];
var n = parseInt(r[7]);
if(!isFinite(n)) n = 0;
s.nSta += n;
s.a_type = r[5];
s.bPhyTypeA = true;
}
if("b" == r[4] || "g" == r[4]) {
s.bg_bssid = r[0];
s.bg_essid = r[1];
s.bg_mode = r[5];
var n = parseInt(r[7]);
if(!isFinite(n)) n = 0;
s.nSta += n;
s.bg_type = r[5];
s.bPhyTypeBG = true;
}
s.sp = r[2];
s.uptime = r[10];
if("a" == r[4]) {
s.a_bssid = r[0];
s.a_essid = r[1];
var n = parseInt(r[7]);
if(!isFinite(n)) n = 0;
s.nSta += n;
s.a_type = r[5];
s.bPhyTypeA = true;
}
if("b" == r[4] || "g" == r[4]) {
s.bg_bssid = r[0];
s.bg_essid = r[1];
var n = parseInt(r[7]);
if(!isFinite(n)) n = 0;
s.nSta += n;
s.bg_type = r[5];
s.bPhyTypeBG = true;
}
}
}
return  true;
}
this.search = function(essid) {
this.essid = essid;
this.start = 0;
var t = document.getElementById(GpView.apamId);
var b = document.getElementsByName("Search");
this.pageSize = parseInt(document.getElementsByName(".input.page-size")[0].value);
if(b[0])
b[0].value = "Please Wait";
if(false == this.collectApSummaryII(essid)) {
alert("Error retrieving AP information from Server");
return;
}
var st= (this.srch)? "Hide Search" : "Search";
var vm = GpView.show("apcontainer", true);
vm.innerHTML = "<DIV id='searchlink' class='containerheader'><H3>Search</H3><A href='javascript:void(GpView.toggleSearch())' style='right:15px'>"+st+"</A></DIV>";
this.populateAll(-1);
}
}
GpamSearch = new GpamSearch();
function GpamFormatter() {
this.bValid = true;
this.fmtId = function(o) {
var ids = new Array();
ids[ids.length] = "checkb";
ids[ids.length] = "";
ids[ids.length] = "ip";
ids[ids.length] = o.ip;
ids[ids.length] = "bssid";
ids[ids.length] = o.mac;
ids[ids.length] = "apgroup";
ids[ids.length] = o.apgroup;
ids[ids.length] = "uptime";
ids[ids.length] = o.uptime;
ids[ids.length] = "name";
ids[ids.length] = o.name;
ids[ids.length] = "bginfo";
ids[ids.length] = ("AP" == o.bg_mode.toUpperCase())? o.bg_sta+"/"+o.bg_ch+"/"+o.bg_pwr : "";
ids[ids.length] = "ainfo";
ids[ids.length] = ("AP" == o.a_mode.toUpperCase())? o.a_sta+"/"+o.a_ch+"/"+o.a_pwr : "";
ids[ids.length] = "sec-jack";
ids[ids.length] = o.secure_jack;
ids[ids.length] = "strap";
ids[ids.length] = o.strap;
return ids;
}
this.get = function(o, name) {
switch (name) {
case "apgroup": return o.apgroup;
case "slotport": return this.formatsp(o.sp);
case "ip": return o.ip;
case "essid": return o.essid;
case "bssid": return o.mac;
case "mode": return o.type;
case "stations": return o.nSta;
case "ap-type": return o.apType;
case "uptime": return o.uptime;
case "name": return o.name;
case "bginfo": return  ("AP" == o.bg_mode.toUpperCase())? o.bg_sta+"/"+o.bg_ch+"/"+o.bg_pwr : "";
case "ainfo": return ("AP" == o.a_mode.toUpperCase())? o.a_sta+"/"+o.a_ch+"/"+o.a_pwr : "";
case "sec-jack": return o.secure_jack;
case "strap": return o.strap;
case "checkb": return "";
default: return null;
}
}
this.fmt = function(o, name) {
var out, url;
switch (name) {
case "apgroup": return o.apgroup;
case "ip": return o.ip;
case "essid": return o.essid;
case "slotport": return o.sp;
case "bssid": return o.mac;
case "mode": return o.type;
case "stations": return o.nSta;
case "uptime": return o.uptime;
case "name": return o.name;
case "bginfo": return  ("AP" == o.bg_mode.toUpperCase())? o.bg_sta+"/"+o.bg_ch+"/"+o.bg_pwr : "";
case "ainfo": return ("AP" == o.a_mode.toUpperCase())? o.a_sta+"/"+o.a_ch+"/"+o.a_pwr : "";
case "ap-type": return o.apType;
case "sec-jack": return o.secure_jack;
case "strap": return o.strap;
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
function GpView() {
this.apamId = "searchcontainer";
this.switchType = "";
this.bReadOnly = false;
this.checkPermissions = function(module, type)
{
return true;
}
this.checkAm = function(ip)
{
var dr = WebUtil.executeCommand("show ap bss-table ip-addr " + ip);
if(dr) {
var mr = GpamSearch.parseCliTable(dr);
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
var q = new JsxwQuery();
var mode = q.getValue("mode");
this.switchType = q.getValue("switch");
if("" == this.switchType || null == this.switchType) {
this.switchType = ArciHelper.bMaster ? "master" : "local";
}
this.switchType = (this.switchType.toLowerCase() == "master")? "Master" : "Local";
GpamSearch.bStopTR = true;
switch(mode) {
case "ports":
portView.display(false);
break;
case "inventory":
Inventory.display();
break;
case "wlan":
if(true == this.checkPermissions("stm", "r")) {
ApView.display(q.getValue("ssid"), q.getValue("loc"), q.getValue("mac"), q.getValue("ip"));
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
case  "switchevents":
SwitchEvents.display();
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
NetMon.display("All WLAN Switches");
break;
case "nwaps":
NetMon.display("All Access Points", q.getValue("status"));
break;
case "nwstraps":
NetMon.display("All IPSEC Access Points", q.getValue("status"));
break;
case "nwcl":
NetMon.display("All WLAN Clients");
break;
case "lams":
AirMon.display(q.getValue("loc"), q.getValue("ip"));
break;
case "gps":
NetMon.display("All Wired Access Points", q.getValue("status"));
break;
case "strgps":
NetMon.display("All IPSEC Wired Access Points", q.getValue("status"));
break;
case "lgps":
if(true == this.checkPermissions("stm", "r")) {
ApView.display(q.getValue("ssid"), q.getValue("loc"), q.getValue("mac"), q.getValue("ip"));
}
else
alert("You do not have permissions to view this page");
break;
default: return;
}
}
this.display = function(essid, l, m, i) {
this.switchType = q.getValue("switch");
if("" == this.switchType || null == this.switchType) {
this.switchType = ArciHelper.bMaster ? "master" : "local";
}
this.switchType = (this.switchType.toLowerCase() == "master")? "Master" : "Local";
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
if(false == this.createSideTree("Wired Access Points")) {
this.essid = "";
essid = "";
}
}
this.addSearchAgent(e, l, m,i);
this.show("sidenavcontainer", true);
this.show("displayArea", true);
this.show("displaytitle", true);
GpamSearch.search(essid);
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
tableHTML += "<UL id=tablist>";
tableHTML += "<LI id=header-1><A "+choiceAP+"href=\"javascript:void(ApView.display('"+e+"'))\">Access Points</A>";
tableHTML += "<LI id=header-1><A "+choiceCL+"href=\"javascript:void(Station.display(-1,'','','"+e+"'))\">Clients</A>";
tableHTML += "</LI></UL>";
return tableHTML;
}
this.createPage = function(essid) {
if(null == this.essid || "" == this.essid)
var s = "<DIV id='displaytitle'><H2 class='sectiontitle'>"+WebUtil.switchKeyword+" > Wired Access Points</H2></DIV>";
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
this.addSearchAgent = function(essid,l,m,i)
{
var apGroupArr = ApUtil.getApGroup();
var tableHTML =  "<DIV class='containerheader'><H3>Search</H3><A href='javascript:void(ApView.toggleSearch())' style='right:15px'>Hide Search</A></DIV>";
tableHTML +=  "<form id=\"apform\">";
tableHTML+="<table id=\"ap-search-table\" cellspacing=\"0\" class='datatable'>";
tableHTML += "<tbody><tr>";
tableHTML += "<td nowrap class='labelcell'>AP Group</td>";
tableHTML += "<td nowrap><select name='apgroup'>";
tableHTML += "<option value='any'>Any</option>";
for( var i=0; i<apGroupArr.length; i++ ) {
tableHTML += "<option value='"+apGroupArr[i].name+"'>"+apGroupArr[i].name+"</option>";
}
tableHTML += "</select></td>";
tableHTML += "<TD nowrap class='labelcell'>IP Address</TD>";
tableHTML+="<td nowrap><input type=\"text\" name=\"ipaddress\" />";
tableHTML += "</TD>";
tableHTML+="<tr><td nowrap class='labelcell'>Name</TD>";
tableHTML+="<td nowrap><input type=\"text\" name=\"apname\"";
if(m)
tableHTML += " value=\""+m+"\"";
tableHTML += "></TD></TR>";
tableHTML += "<TR><TD colspan='4'><DIV class='formoptions'> Number of results per page: ";
tableHTML+=" <SELECT name=\".input.page-size\" onChange=\"GpamSearch.search(\'"+essid+"\')\">";
tableHTML+="<OPTION value=\"5\">5";
tableHTML+="<OPTION value=\"10\" selected>10";
tableHTML+="<OPTION value=\"25\">25";
tableHTML+="<OPTION value=\"50\">50";
tableHTML+="</SELECT>";
tableHTML+="<INPUT type=\"button\" class=\"button\" onClick=\"GpamSearch.search(\'"+essid+"\')\" name=\"Search\"";
tableHTML+=" value=\"Search\">&nbsp;<INPUT type=\"button\" class=\"button\"";
tableHTML+=" name=\"Reset\" value=\"Reset\" onClick=\"GpamSearch.reset()\">";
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
GpView = new GpView();
function GPFormatter() {
this.bValid = true;
this.fmtId = function(o) {
if(null == o)
return null;
var ids = new Array();
ids[ids.length] = "apip";
ids[ids.length] = o.apip;
ids[ids.length] = "lmsip";
ids[ids.length] = o.lmsip;
ids[ids.length] = "bg";
ids[ids.length] = o.bgmac;
ids[ids.length] = "a";
ids[ids.length] = o.amac;
ids[ids.length] = "name";
ids[ids.length] = o.name;
ids[ids.length] = "apgroup";
ids[ids.length] = o.apgroup;
ids[ids.length] = "acpow";
ids[ids.length] = o.achan;
ids[ids.length] = "bgcpow";
ids[ids.length] = o.bgchan;
ids[ids.length] = "acl";
ids[ids.length] = o.acl;
ids[ids.length] = "bgcl";
ids[ids.length] = o.bgcl;
ids[ids.length] = "strap";
ids[ids.length] = o.strap;
ids[ids.length] = "status";
ids[ids.length] = o.status;
return ids;
}
this.get = function(o, name) {
if(null == o)
return null;
switch (name) {
case "apip": return o.apip;
case "lmsip": return o.lmsip;
case "bgmac": return o.bgmac;
case "amac": return o.amac;
case "name": return o.name;
case "type": return o.type;
case "apgroup": return o.apgroup;
case "acpow": return o.achan;
case "bgcpow": return o.bgchan;
case "acl": return o.acl;
case "bgcl": return o.bgcl;
case "strap": return o.strap;
case "status": return o.status;
default: return null;
}
}
this.fmt = function(o, name) {
if(null == o)
return null;
var out, url;
switch (name) {
case "apip": return o.apip;
case "lmsip":
return o.lmsip;
case "apgroup":
return o.apgroup;
case "a": return o.amac;
case "bg": return o.bgmac;
case "name": return o.name;
case "type": return o.type;
case "acpow": return o.achan;
case "bgcpow": return o.bgchan;
case "acl": return o.acl;
case "bgcl": return o.bgcl;
case "strap": return o.strap;
case "status": return o.status;
case "probe-whack":  return "<input type=\"button\" class=\"button\" onClick='AllAps.clearGp(\""+o.amac+"\",\""+o.bgmac+"\",\""+o.wm+"\")' name=\"clear-probe\" value=\"Clear\">";
default: return "&nbsp;";
}
}
this.details = function(o) {
return "";
}
}
function AllGpMon ()
{
this.gps = null;
this.pageSize = 10;
this.start = 0;
this.pageSizes = new Array(5, 10, 25, 50, 100, 1000);
this.sortCriteria = "";
this.refresher = null;
this.sname="";
this.sip="";
this.sloc="";
this.ipsec= false;
this.sorter1 = new SrchRsltTblI();
this.sorter1.sc = new Array("name", "asc", "apgroup", "asc", "status", "asc", "apip", "asc", "type", "asc", "lmsip", "asc", "strap", "asc");
this.sorter1.columns = new Array("name", "Name", "apgroup", "AP Group", "status", "Status", "apip", "AP IP", "type", "AP Type", "lmsip", "Switch IP", "strap", "IPSEC");
this.sorter1.groupBy = null;
this.sorter1.groupBys = null;
this.sorter1.listener = "AllGps";
this.sorter1.formatter = new GPFormatter();
this.sorter1.bValid = true;
this.srch= false;
this.gotoPage = function(start) {
if (start < 0 || !isFinite(start)) {
start = this.start;
if (start < 0 || !isFinite(start))
start = 0;
}
this.start = start;
var t = document.getElementById("ap-search-result-table");
JsxwTableHelper.init(t);
var pageSize = parseInt(t._o_iget("page-size"));
if (!isFinite(pageSize)) pageSize = 10;
if(pageSize != this.pageSize) {
this.pageSize = pageSize;
this.start = 0;
document.getElementsByName(".input.page-size")[0].value = pageSize;
this.populateGps(this.status);
return;
}
this.start = Math.floor(this.start / this.pageSize) * this.pageSize;
this.populateGps(this.status);
return true;
}
this.getPageSize = function() {
return this.pageSize;
}
this.toggleSort = function(name) {
SrchH.scToggleII(this.sorter1.sc, this.sorter1.groupBy, name);
this.gotoPage();
}
this.populateGps = function(status)
{
var div = WebUtil.nonConfigShow("apdisplay", false);
div.innerHTML = "";
SrchH.sort(this.gps, this.sorter1.sc, this.sorter1.formatter);
var st= (this.srch)? "Hide Search" : "Search";
this.sorter1.bCheck = false;
var subar = this.gps.slice(this.start, this.start + this.pageSize);
var s = ApamSearch.genResultTable(this.sorter1, subar, null, "ap-search-result-table", this.sorter1.listener,
this.start, this.pageSizes, this.pageSize, subar.length, this.gps.length);
div.innerHTML =  "<DIV class='containerheader' id='searchlink'><H3 align='left'>Global Wired APs</H3><A class='searchagain' href='javascript:void(AllGps.toggleSearch())' style='right:15px'>"+st+"</A></DIV>";
div.innerHTML += s;
WebUtil.nonConfigShow("apdisplay", true);
if(null != this.refresher)
clearTimeout(this.refresher);
this.status = status;
this.refresher = setTimeout("NetMon.display(\"All Wired Access Points\", " + "\"" + status + "\")", 60000);
}
this.toggleSearch = function()
{
WebUtil.nonConfigShow('displayArea', false);
var vm = document.getElementById("searchcontainer");
if(vm.style.display == '') {
var sl = WebUtil.nonConfigShow("searchlink", false);
this.title = sl.innerHTML = "<H3 align='left'>Global Wired APs</H3><A class='searchagain' href='javascript:void(AllGps.toggleSearch())' style='right:15px'>Search</A>";
this.srch= false;
WebUtil.nonConfigShow("searchlink", true);
WebUtil.nonConfigShow("searchcontainer", false);
}
else {
var sl = WebUtil.nonConfigShow("searchlink", false);
this.title = sl.innerHTML = "<H3 align='left'>Global Wired APs</H3><A class='searchagain' href='javascript:void(AllGps.toggleSearch())' style='right:15px'>Hide Search</A>";
this.srch= true;
WebUtil.nonConfigShow("searchlink", true);
WebUtil.nonConfigShow("searchcontainer", true);
}
WebUtil.nonConfigShow('displayArea', true);
}
this.showSearch = function()
{
var apGroupArr = ApUtil.getApGroup();
var tableHTML = "<DIV id=\"searchcontainer\" class='genericcontainer'>";
tableHTML += "<DIV id='searchcnlnk' class='containerheader'><H3>Wired AP Selection</H3><A class='searchagain' href='javascript:void(AllGps.toggleSearch())' style='right:15px'>Hide Search</A></DIV>";
tableHTML += "<form id=\"gblform\">";
tableHTML +="<table id=\"gbl-search-table\" cellspacing=\"0\" class='datatable'>";
tableHTML +="<tbody><tr><td nowrap class='labelcell'>Wired AP Name</TD>";
tableHTML +="<td nowrap><input type=\"text\" name=\"apname\" value=\""+this.sname+"\"></td>";
tableHTML += "<td nowrap class='labelcell'>AP Group</td>";
tableHTML += "<td nowrap><select name='apgroup'>";
tableHTML += "<option value='any'>Any</option>";
for( var i=0; i<apGroupArr.length; i++ ) {
tableHTML += "<option value='"+apGroupArr[i].name+"'>"+apGroupArr[i].name+"</option>";
}
tableHTML += "</select></td>";
tableHTML +="<td nowrap class='labelcell'>Status</TD>";
tableHTML +="<td nowrap><select name=\"down-status\" onChange=\"AllGps.searchGps()\">"
tableHTML +="<OPTION value=\"up\" selected>Up</OPTION>";
tableHTML +="<OPTION value=\"down\">Down</OPTION>";
tableHTML += "</select></td></tr>";
tableHTML += "<TR><TD nowrap class='labelcell'>IP Address</TD>";
tableHTML +="<td nowrap><input type=\"text\" name=\"ipaddress\" value=\""+this.sip+"\"></TD></TR>";
tableHTML +="<tr><TD align='center' colspan='4'>Number of results per page: ";
tableHTML +="<SELECT name=\".input.page-size\" onChange=\"AllGps.searchGps()\">";
tableHTML +="<OPTION value=\"5\">5";
tableHTML +="<OPTION value=\"10\" selected>10";
tableHTML +="<OPTION value=\"25\">25";
tableHTML +="<OPTION value=\"50\">50";
tableHTML +="<OPTION value=\"100\">100";
tableHTML +="<OPTION value=\"1000\">1000";
tableHTML +="</SELECT>&nbsp;";
tableHTML += "<INPUT type=\"button\" class=\"button\"";
tableHTML += " onClick=\"AllGps.searchGps()\" name=\"Search\" value=\"Search\">";
tableHTML += "&nbsp;<INPUT type=\"button\" class=\"button\"";
tableHTML +=" name=\"Reset\" value=\"Reset\" onClick=\"NetMon.reset()\"></td></tr>";
tableHTML += "</TBODY></TABLE></form></DIV>";
return tableHTML;
}
this.searchGps = function()
{
this.start = 0;
var status = "up";
this.pageSize = parseInt(document.getElementsByName(".input.page-size")[0].value);
var vm = document.getElementsByName("down-status")[0];
if (vm)
{
status = vm.value;
}
this.status = status;
this.getNetworkGPs(status);
this.populateGps(status);
}
this.getNetworkGPs = function(status)
{
var vlanips = new Array();
var dr = WebUtil.executeCommand("show vlan status");
if(null != dr) {
var mr = ApamSearch.parseCliTable(dr);
if(null != mr && mr.ts[0] && mr.ts[0].rows.length) {
for(inti = 0; inti < mr.ts[0].rows.length; inti++) {
var vip = mr.ts[0].rows[inti][1].split("/");
if(vip && vip[0])
vlanips[vlanips.length] = vip[0];
}
}
}
function checkInterfaceIps(ip)
{
for(var intk = 0; intk < vlanips.length; intk++) {
if(ip == vlanips[intk])
return window.location.hostname;
}
return ip;
}
if(!AllGps.ipsec)
var r = WmsHelper.httpGet("opcode=monitor-get-all-gps&status="+status);
else
var r = WmsHelper.httpGet("opcode=monitor-get-all-strgps&status="+status);
if (r.status != 200 || !r.ok) {
alert("can't query server: " + r.reason);
return;
}
this.gps = new Array();
function formatLocation(l) {
var bid = (l >> 24) & 0x0FF;
var fid = (l >> 16) & 0x0FF;
var lid =  l & 0x0FFFF;
if (bid == 255 && fid == 255 &&
lid == 65535)
{
return "Not set";
}
return bid + "." + fid + "." + lid;
}
this.sname = document.getElementsByName('apname')[0].value;
this.apgroup = document.getElementsByName('apgroup')[0].value;
this.sip = document.getElementsByName('ipaddress')[0].value;
var macs = r.dom.getElementsByTagName("mac");
var ips = r.dom.getElementsByTagName("ip");
var locs = r.dom.getElementsByTagName("loc");
var apgroups = r.dom.getElementsByTagName("apgroup");
var lms = r.dom.getElementsByTagName("lms");
var ssids = r.dom.getElementsByTagName("ssid");
var chans = r.dom.getElementsByTagName("cc");
var pows = r.dom.getElementsByTagName("pow");
var phys = r.dom.getElementsByTagName("phy");
var stas = r.dom.getElementsByTagName("sta");
var types = r.dom.getElementsByTagName("type");
var names = r.dom.getElementsByTagName("name");
var strap = r.dom.getElementsByTagName("ipsec");
var status = r.dom.getElementsByTagName("ap-status");
var wms = r.dom.getElementsByTagName("wired-mac");
for(inti = 0; inti < wms.length;) {
var o = this.gps[this.gps.length] = new Object();
var a = -1;
var g = -1;
o.apip = ApamSearch.nodeToString(ips[inti]);
o.lmsip = ApamSearch.nodeToString(lms[inti]);
o.lmsip = (vlanips.length > 0)? checkInterfaceIps(o.lmsip) : o.lmsip;
o.loc = formatLocation(ApamSearch.nodeToString(locs[inti]));
o.apgroup = ApamSearch.nodeToString(apgroups[inti]);
o.name = ApamSearch.nodeToString(names[inti]);
o.status = ApamSearch.nodeToString(status[inti]);
o.strap = ApamSearch.nodeToString(strap[inti]);
o.wm= ApamSearch.nodeToString(wms[inti]);
if (o.strap == "0")
{
o.strap = "Disabled";
}
else
{
o.strap = "Enabled";
}
o.type = ApamSearch.nodeToString(types[inti]);
o.amac = "";
o.bgmac = "";
o.achan = "";
o.bgchan = "";
o.apow = "";
o.bgpow ="";
o.acl = "0";
o.bgcl = "0";
if( this.apgroup != "any" && this.apgroup.length > 0 && "" != this.apgroup && o.apgroup != this.apgroup && this.gps.length)
this.gps.length -= 1;
if(this.sname.length > 0 && "" != this.sname && o.name != this.sname && this.gps.length)
this.gps.length -= 1;
if(this.sip.length > 0 && "" != this.sip && o.apip != this.sip && this.gps.length)
this.gps.length -= 1;
inti++;
}
return   "<DIV class='genericcontainer' id='apdisplay'></DIV>";;
}
this.clearGp = function(amac, bgmac, wired_mac)
{
var warn_msg = "This will remove the AP entry from the database. The configuration will not be affected.  Proceed?"
if (!confirm(warn_msg))
{
return;
}
if (amac)
{
cmd = "clear wms probe "+amac;
var dr = WebUtil.executeCommand(cmd);
}
if (bgmac)
{
cmd = "clear wms probe "+bgmac;
var dr = WebUtil.executeCommand(cmd);
}
if(wired_mac) {
cmd = "clear gap-list ap "+wired_mac;
var dr = WebUtil.executeCommand(cmd);
}
NetMon.display("All Wired Access Points", this.status);
return;
}
}
AllGps = new AllGpMon();
