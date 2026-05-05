function WClFormatter() {
this.bValid = true;
this.fmtId = function(o) {
if(null == o)
return null;
var ids = new Array();
ids[ids.length] = "mac";
ids[ids.length] = o.mac;
ids[ids.length] = "bssid";
ids[ids.length] = o.bssid;
ids[ids.length] = "loc";
ids[ids.length] = o.loc;
ids[ids.length] = "vlan";
ids[ids.length] = o.vlan;
ids[ids.length] = "radio";
ids[ids.length] = o.radio;
ids[ids.length] = "checkb";
ids[ids.length] = "";
return ids;
}
this.get = function(o, name) {
if(null == o)
return null;
switch (name) {
case "mac": return o.mac;
case "bssid": return o.bssid;
case "loc": return o.loc;
case "vlan": return o.vlan;
case "radio": return o.radio;
case "checkb": return "";
default: return null;
}
}
this.fmt = function(o, name) {
if(null == o)
return null;
var out, url;
switch (name) {
case "mac":  return "<a href='/screens/switch/switch_mon.html?mode=clients&class=all&mac="+o.mac+"'>"+o.mac+"</a>";
case "bssid": return o.bssid;
case "loc": return o.loc;
case "radio": return o.radio;
case "vlan": return o.vlan;
case "checkb":
return "";
break;
default: return "&nbsp;";
}
}
this.details = function(o) {
return "";
}
}
function WlanMonitor ()
{
this.wcls = null;
this.essid = "";
this.pageSize = 10;
this.start = 0;
this.pageSizes = new Array(1,5, 10, 25, 50, 100);
this.sortCriteria = "";
this.masterip = window.location.hostname;
this.sorter1 = new SrchRsltTblI();
this.sorter1.sc = new Array("mac", "asc","loc","asc","bssid","asc","vlan","asc", "radio", "asc");
this.sorter1.columns = new Array("mac", "MAC Address", "loc", "Location", "bssid", "AP BSSID", "vlan", "VLAN Id", "radio", "Radio Type");
this.sorter1.groupBy = null;
this.sorter1.groupBys = null;
this.sorter1.listener = "WlanMon";
this.sorter1.formatter = new WClFormatter();
this.sorter1.bValid = true;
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
document.getElementsByName(".input.page-size")[0].value = pageSize;
this.populateAps();
return;
}
this.start = Math.floor(this.start / this.pageSize) * this.pageSize;
this.populateAps();
return true;
}
this.getPageSize = function() {
return this.pageSize;
}
this.populateClients = function()
{
var div = WebUtil.nonConfigShow("apdisplay", false);
div.innerHTML = "";
SrchH.sort(this.wcls, this.sorter1.sc, this.sorter1.formatter);
this.sorter1.bCheck = false;
var subar = this.wcls.slice(this.wcls, this.start + this.pageSize);
var s = ApamSearch.genResultTable(this.sorter1, subar, null, "ap-search-result-table", this.sorter1.listener,
this.start, this.pageSizes, this.pageSize, subar.length, this.wcls.length);
div.innerHTML =  "<DIV class='containerheader'><H3 align='left'>Clients</H3></DIV>";
div.innerHTML += s;
WebUtil.nonConfigShow("apdisplay", true);
}
this.getWlanClients = function()
{
this.wcls = new Array();
dr = WebUtil.executeCommand("show user-table essid \""+this.essid+"\"");
if(null == dr) {
return "";
}
mr = ApamSearch.parseCliTable(dr);
if(null != mr && null != mr.ts[0].rows) {
for(var inti = 0; inti < mr.ts[0].rows.length; inti++) {
var r = mr.ts[0].rows[inti];
var o = this.wcls[this.wcls.length] = new Object();
o.mac = r[0];
o.loc = r[1];
o.bssid = r[2];
o.essid = r[3];
o.vlan = r[4];
o.radio = r[5];
}
}
return   "<DIV class='genericcontainer' id='apdisplay'></DIV>";
}
this.display = function(essid)
{
this.essid = essid;
var div = WebUtil.nonConfigShow("displayArea", false);
ApView.createSideTree(essid);
div.innerHTML ="<DIV><H2 class='sectiontitle'><em>WLAN > </em>"+essid+"</H2></DIV>";
div.innerHTML += ApView.showTabSelection("CL", essid);
div.innerHTML += this.getWlanClients();
WebUtil.nonConfigShow("displayArea", true);
this.populateClients();
return;
}
this.amFunction = function(mode)
{
var ip = -1;
var cb = document.getElementsByName("checkb");
for(var inti = 0; inti < cb.length; inti++) {
if(cb[inti].checked) {
var ip = this.wcls[inti].amip;
break;
}
}
if(ip == -1) {
alert("Please select an Air Monitor first");
return;
}
var url = ArciHelper.buildFullUrl(this.masterip,"/screens/wmsi/monitor.am.html?mode=am-"+mode+"&am-ip="+ip);
window.location.href = url;
}
this.addToolbar = function()
{
var s = "<CENTER><TABLE><TBODY>";
s += "<TR><TD>";
s += "<INPUT type=\"button\" name='status' value=\"Overview\" class=\"button\" onClick = 'WlanMon.amFunction(\"overview\")'>";
s += "</TD><TD>";
s += "<INPUT type=\"button\" name='profile' value=\"Channel\" class=\"button\" onClick = 'WlanMon.amFunction(\"channel\")'>";
s += "</TD><TD>";
s += "<INPUT type=\"button\" name='act' value=\"APs\" class=\"button\" onClick = 'WlanMon.amFunction(\"aps\")'>";
s += "</TD><TD>";
s += "<INPUT type=\"button\" name='pcap' value=\"Clients\" class=\"button\" onClick = 'WlanMon.amFunction(\"stas\")'>";
s += "</TD><TD>";
s += "<INPUT type=\"button\" name='pcap' value=\"Packet Capture\" class=\"button\" onClick = 'WlanMon.amFunction(\"pcaps\")'>";
s += "</TD></TR></TBODY></TABLE></CENTER>";
var div = document.getElementById("toolbar");
div.innerHTML = s;
ApView.show("toolbar", true);
}
this.gotoPage = function(start) {
if (start < 0 || !isFinite(start)) {
start = this.start;
if (start < 0 || !isFinite(start))
start = 0;
}
this.start = start;
var t = document.getElementById("client-search-result-table");
JsxwTableHelper.init(t);
var pageSize = parseInt(t._o_iget("page-size"));
if (!isFinite(pageSize)) pageSize = 10;
if(pageSize != this.pageSize) {
this.pageSize = pageSize;
document.getElementsByName(".input.page-size")[0].value = pageSize;
}
this.start = Math.floor(this.start / this.pageSize) * this.pageSize;
this.getNetworkClients();
this.populateClients();
return true;
}
this.getPageSize = function() {
return this.pageSize;
}
this.toggleSort = function(name) {
SrchH.scToggleII(this.sorter.sc, this.sorter.groupBy, name);
this.gotoPage();
}
}
WlanMon = new WlanMonitor();
