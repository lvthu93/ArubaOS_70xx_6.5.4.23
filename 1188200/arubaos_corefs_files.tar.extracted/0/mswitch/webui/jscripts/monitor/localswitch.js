function AMFormatter() {
this.bValid = true;
this.fmtId = function(o) {
if(null == o)
return null;
var ids = new Array();
ids[ids.length] = "apip";
ids[ids.length] = o.amip;
ids[ids.length] = "name";
ids[ids.length] = o.name;
ids[ids.length] = "apgroup";
ids[ids.length] = o.apgroup;
ids[ids.length] = "uptime";
ids[ids.length] = o.uptime;
ids[ids.length] = "strap";
ids[ids.length] = o.strap;
ids[ids.length] = "checkb";
ids[ids.length] = "";
return ids;
}
this.get = function(o, name) {
if(null == o)
return null;
switch (name) {
case "apip": return o.amip;
case "name": return o.name;
case "apgroup": return o.apgroup;
case "ap-type": return o.apType;
case "strap": return o.strap;
case "uptime": return o.uptime;
case "checkb": return "";
default: return null;
}
}
this.fmt = function(o, name) {
if(null == o)
return null;
var out, url;
switch (name) {
case "apip": return o.amip;
case "name": return o.name;
case "apgroup": return o.apgroup;
case "ap-type": return o.apType;
case "strap": return o.strap;
case "uptime": return o.uptime;
case "checkb":
var s = "<INPUT type=\"radio\" class='radiocheckbox' name='checkb'";
s += "\" size='5' onClick='ApamSearch.selectRowPre(this)'>";
return s;
break;
default: return "&nbsp;";
}
}
this.details = function(o) {
return "";
}
}
function LocalAirMonitor ()
{
this.refresher = null;
this.ams = null;
this.pageSize = 10;
this.start = 0;
this.pageSizes = new Array(5, 10, 25);
this.sortCriteria = "";
this.masterip = window.location.hostname;
this.sname = "";
this.sgroup = "";
this.sloc = "";
this.sip = "";
this.am= true;
this.sorter1 = new SrchRsltTblI();
this.sorter1.sc = new Array("name","asc","apgroup","asc","apip","asc","ap-type","asc","strap", "asc", "uptime","asc");
this.sorter1.columns = new Array("checkb", "", "name", "AM Name", "apgroup", "AP Group", "apip", "AM IP", "ap-type", "AP Type", "strap", "IPSEC", "uptime", "Uptime");
this.sorter1.groupBy = null;
this.sorter1.groupBys = null;
this.sorter1.listener = "AirMon";
this.sorter1.formatter = new AMFormatter();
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
this.start = 0;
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
this.populateAms = function()
{
var div = WebUtil.nonConfigShow("apdisplay", false);
div.innerHTML = "";
SrchH.sort(this.ams, this.sorter1.sc, this.sorter1.formatter);
this.sorter1.bCheck = false;
var subar = this.ams.slice(this.start, this.start+this.pageSize);
var s = ApamSearch.genResultTable(this.sorter1, subar, null, "ap-search-result-table", this.sorter1.listener,
this.start, this.pageSizes, this.pageSize, subar.length, this.ams.length);
div.innerHTML =  "<DIV class='containerheader' id='searchlink'><H3 align='left'>Local Air Monitors</H3><A class='searchagain' href='javascript:void(AirMon.toggleSearch())' style='right:15px'>Search</A></DIV>";
div.innerHTML += s;
WebUtil.nonConfigShow("apdisplay", true);
}
this.toggleSearch = function()
{
WebUtil.nonConfigShow('displayArea', false);
var vm = document.getElementById("searchcontainer");
if(vm.style.display == '') {
var sl = WebUtil.nonConfigShow("searchlink", false);
this.title = sl.innerHTML = "<H3 align='left'>Local Air Monitors</H3><A class='searchagain' href='javascript:void(AirMon.toggleSearch())' style='right:15px'>Search</A>";
WebUtil.nonConfigShow("searchlink", true);
WebUtil.nonConfigShow("searchcontainer", false);
}
else {
var sl = WebUtil.nonConfigShow("searchlink", false);
this.title = sl.innerHTML = "<H3 align='left'>Local Air Monitors</H3><A class='searchagain' href='javascript:void(AirMon.toggleSearch())' style='right:15px'>Hide Search</A>";
WebUtil.nonConfigShow("searchlink", true);
WebUtil.nonConfigShow("searchcontainer", true);
}
WebUtil.nonConfigShow('displayArea', true);
}
this.reset = function()
{
var div = document.getElementById("gblform");
if(div)
div.reset();
document.getElementsByName("apname")[0].value ="";
document.getElementsByName("ipaddress")[0].value ="";
var selectEle = document.getElementsByName("apgroup")[0];
if(selectEle) {
var optArray = selectEle.children;
for(var i=0;i<optArray.length;i++){
var ele = optArray[i];
if(ele.value == "any"){
selectEle.options[i].selected  = true;
}
}
}
}
this.showSearch = function()
{
var apGroupArr = ApUtil.getApGroup();
var tableHTML = "<DIV id=\"searchcontainer\" class='genericcontainer'>";
tableHTML += "<DIV id='searchcnlnk' class='containerheader'><H3>AM Selection</H3><A class='searchagain' href='javascript:void(AirMon.toggleSearch())' style='right:15px'>Hide Search</A></DIV>";
tableHTML += "<form id=\"gblform\">";
tableHTML +="<table id=\"gbl-search-table\" cellspacing=\"0\" class='datatable'>";
tableHTML +="<tbody><tr><td nowrap class='labelcell'>AM Name</TD>";
tableHTML +="<td nowrap><input type=\"text\" name=\"apname\" value=\""+this.sname+"\"></td>";
tableHTML += "<td nowrap class='labelcell'>AP Group</td>";
tableHTML += "<td nowrap><select name='apgroup'>";
tableHTML += "<option value='any'>Any</option>";
for( var i=0; i<apGroupArr.length; i++ ) {
tableHTML += "<option value='"+apGroupArr[i].name+"' ";
tableHTML += (this.apgroup == apGroupArr[i].name) ? "selected" : "";
tableHTML += ">"+apGroupArr[i].name+"</option>";
}
tableHTML += "</select></td>";
tableHTML += "<TR><TD nowrap class='labelcell'>IP Address</TD>";
tableHTML +="<td nowrap><input type=\"text\" name=\"ipaddress\" value=\""+this.sip+"\"></TD></TR>";
tableHTML +="<tr><TD align='center' colspan='4'>Number of results per page: ";
tableHTML +="<SELECT name=\".input.page-size\" onChange=\"AirMon.searchAms()\">";
tableHTML +="<OPTION value=\"5\">5";
tableHTML +="<OPTION value=\"10\" selected>10";
tableHTML +="<OPTION value=\"25\">25";
tableHTML +="</SELECT>&nbsp;";
tableHTML += "<INPUT type=\"button\" class=\"button\"";
tableHTML += " onClick=\"AirMon.searchAms()\" name=\"Search\" value=\"Search\">";
tableHTML += "&nbsp;<INPUT type=\"button\" class=\"button\"";
tableHTML +=" name=\"Reset\" value=\"Reset\" onClick=\"AirMon.reset()\"></td></tr>";
tableHTML += "</TBODY></TABLE></form></DIV>";
return tableHTML;
}
this.searchAms = function()
{
this.start = 0;
this.pageSize = parseInt(document.getElementsByName(".input.page-size")[0].value);
this.getLocalAMs();
this.populateAms();
}
this.getLocalAMs = function()
{
var dr = WebUtil.executeCommand("show aaa state configuration");
var mr = ApamSearch.parseCliTable(dr);
this.masterip = ("127.0.0.1" == mr.ts[0].rows[1][1])? window.location.hostname :  mr.ts[0].rows[1][1];
this.sname = document.getElementsByName('apname')[0].value;
this.apgroup = document.getElementsByName('apgroup')[0].value;
this.sip = document.getElementsByName('ipaddress')[0].value;
this.ams = new Array();
function checkCurrentAms(ams, ip)
{
for(j = 0; j < ams.length; j++) {
if(ams[j].amip == ip)
return true;
}
return false;
}
var amcnt = 0;
var done = 0;
var dr = null;
var ap_active_type = new Array("air-monitor", "ap-monitor");
for(var ap_active_i=0; ap_active_i<ap_active_type.length; ap_active_i++) {
var cmd = "show ap active type "+ap_active_type[ap_active_i];
var dr  = WebUtil.execXml(WebUtil.execCommandContextXml+"?"+cmd);
if(null == dr) {
return "";
}
mr = ApamSearch.parseCliTable(dr);
if(null != mr && null != mr.ts[0].rows) {
for(var inti = 0; inti < mr.ts[0].rows.length; inti++) {
var r = mr.ts[0].rows[inti];
if(this.sname != "" && r[0] != this.sname)
continue;
if(this.sip != "" && r[2] != this.sip)
continue;
if(this.apgroup != "any" && r[1] != this.apgroup)
continue;
if(checkCurrentAms(this.ams, r[2]))
continue;
var o = this.ams[this.ams.length] = new Object();
o.name = ("-" == r[0])? "" : r[0];
o.apgroup = r[1];
o.amip = r[2];
o.apType = r[7];
var flags = r[8];
o.strap = (flags.match("R") != null) ? "Enable" : "Disable";
o.uptime = r[9];
}
}
}
return   "<DIV class='genericcontainer' id='apdisplay'></DIV><DIV class='containerheader' id='toolbar'></DIV>";
}
this.display = function(name, ip, group)
{
this.am= WmsPermissions.canRW("Monitoring");
var div = WebUtil.nonConfigShow("displayArea", false);
ApView.createSideTree("Air Monitors");
div.innerHTML ="<DIV><H2 class='sectiontitle'><em> "+WebUtil.switchKeyword+" ></em> Air Monitors</H2></DIV>";
if (name && name.length > 0) this.sname = name;
if (ip && ip.length > 0) this.sip = ip;
if (group && group.length > 0) this.sgroup = group;
div.innerHTML += this.showSearch();
div.innerHTML += this.getLocalAMs();
WebUtil.nonConfigShow("displayArea", true);
this.populateAms();
this.addToolbar();
this.toggleSearch();
this.refresher = setTimeout("AirMon.display()", 30000);
return;
}
this.amFunction = function(mode)
{
var ip = -1;
var cb = document.getElementsByName("checkb");
for(var inti = 0; inti < cb.length; inti++) {
if(cb[inti].checked) {
break;
}
}
if(cb.length == inti) {
alert("Please select an Air Monitor first");
return;
}
inti += this.start;
var ip = this.ams[inti].amip;
var url = ArciHelper.buildFullUrl(window.location.hostname,"/screens/wmsi/monitor.am.html?mode=am-"+mode+"&am-ip="+ip);
window.location.href = url;
}
this.addToolbar = function()
{
var s = "<CENTER><TABLE><TBODY><TR>";
s += "<TD>";
s += "<INPUT type=\"button\" name='status' value=\"Overview\" class=\"button\" onClick = 'AirMon.amFunction(\"overview\")'>";
s += "</TD><TD>";
s += "<INPUT type=\"button\" name='pcap' value=\"Packet Capture\" class=\"button\" onClick = 'AirMon.amFunction(\"pcaps\")'" +
(!this.am ? " disabled" : "") + ">";
s += "</TD><TD>";
s += "<form method='post' enctype='multipart/form-data' name='airMagnetForm' onSubmit='return false'>";
s += "<input type='hidden' name='opcode' />";
s += "<input type='hidden' name='operand' />";
s += "<INPUT type=\"button\" name='airmagnet' value=\"Launch AirMagnet\" class=\"button\" onClick = 'AirMon.prepareAirMagnetData()'>";
s += "</form>";
s += "</TD></TR></TBODY></TABLE></CENTER>";
var div = document.getElementById("toolbar");
div.innerHTML = s;
ApView.show("toolbar", true);
}
this.prepareAirMagnetData = function() {
var row = -1;
var cb = document.getElementsByName('checkb');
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
alert("Please select an AM first.");
return;
}
var amObj = new Object();
amObj.ipaddr = this.ams[row].amip;
ApamSearch.exportAirMagnetToFile( "am", amObj );
}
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
}
this.start = Math.floor(this.start / this.pageSize) * this.pageSize;
this.getLocalAMs();
this.populateAms();
return true;
}
this.getPageSize = function() {
return this.pageSize;
}
this.toggleSort = function(name) {
SrchH.scToggleII(this.sorter1.sc, this.sorter1.groupBy, name);
this.gotoPage();
}
}
AirMon = new LocalAirMonitor();
