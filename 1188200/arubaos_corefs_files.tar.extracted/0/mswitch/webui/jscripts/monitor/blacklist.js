function BlackList()
{
this.macs = null;
this.refresher = null;
this.toggleStaDos = function()
{
window.location.href = "/screens/switch/config_rfsm.html?mode=Protection";
}
this.isDosPreventionEnabled = function()
{
var dr = WebUtil.executeCommand("show wlan station-management-profile default");
if(null == dr)
return false;
var mr = ApamSearch.parseCliTable(dr);
if(null == mr || null == mr.ts[0] || null == mr.ts[0].rows)
return false;
for (var i=0; i<mr.ts[0].rows.length; i++)
{
if(mr.ts[0].rows[i][0].match("Station DoS Prevention"))
return (null != mr.ts[0].rows[i][1].match("Enabled"))? true : false;
}
alert("Error retrieving STM profile: Station DoS Prevention not present");
return false;
}
this.selectAll = function(x)
{
var cb = document.getElementsByName("checkb");
if(!cb)
return;
for(var inti = 0; inti < cb.length; inti++) {
cb[inti].checked = x.checked;
ApamSearch.selectRow(cb[inti]);
}
}
this.removeBlacklist = function()
{
var bChecked = false;
var cb = document.getElementsByName("checkb");
for(var inti = 0; inti < cb.length; inti++) {
if(cb[inti].checked) {
var bChecked = true;
var xDoc =
WebUtil.execXml (WebUtil.execCommandContextXml +
"?exit $ stm remove-blacklist-client "+this.macs[inti]);
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode))
{
alert ("Error removing user " + this.macs[inti] + " from blacklist ..."+WebUtil.isError(dataNode));
continue;
}
}
}
if(false == bChecked) {
alert("Please select a client first");
return;
}
this.display();
}
this.removeAllBlacklist = function() {
var CONFIRM_MSG = "This will permanently remove all the entries from the blacklist.\n"
+ "Are you sure you want to continue?";
var confirmResp = confirm(CONFIRM_MSG);
if (confirmResp) {
var xDoc = WebUtil.execXml (WebUtil.execCommandContextXml + "?exit $ stm purge-blacklist-clients");
var dataNode = null;
if (xDoc != null) {
dataNode = WebUtil.getResult (xDoc);
}
if (WebUtil.isError(dataNode)) {
alert ("Error removing entries from blacklist. " + WebUtil.isError(dataNode));
}
this.display();
}
}
this.formatTime = function(s)
{
var t = "";
var d = parseInt(s/(3600 * 24));
if(d >= 1.0) {
t += d + " days ";
s = s%(3600*24);
}
d = parseInt(s/3600);
if(d > 1.0) {
t += d + " hrs ";
s = s%3600;
}
d = parseInt(s/60);
if(d > 1.0) {
t += d + " mins ";
s = s%60;
}
s = parseInt(s);
if(s > 1.0)
t += s + " secs";
return t;
}
this.displayBlackListTime = function(data) {
if(data == null || data == "") {
return "";
} else if(data == "Permanent") {
return data;
} else if(!isNaN(parseInt(data))) {
return this.formatTime(parseInt(data));
}
return "";
}
this.getBlacklist = function()
{
var dr = WebUtil.executeCommand("show ap blacklist-clients");
if(null == dr) {
return "";
}
var mr = ApamSearch.parseCliTable(dr);
var s = "<DIV id='blacklist' class='genericcontainer'><TABLE class='datatable zebrastrip'><TBODY>";
s += "<TR>";
if(!ApView.bReadOnly)
s += "<TH style=\"width: 20px;\"><INPUT type=\"checkbox\" class='radiocheckbox' name='checkall'"
+ " onclick=\"BlackList.selectAll(this)\"></TH>"
s += "<TH>Client MAC</TH><TH>Reason</TH><TH>Block Time</TH><TH>Remaining Time</TH></TR>";
if(null != mr && null != mr.ts[0].rows) {
if(0 == mr.ts[0].rows.length) {
s += "<TR><TD colspan = '5'>There are no stations currently blacklisted</TD></TR>";
s += "</TBODY></TABLE></DIV><p></p><p></p>";
return s;
}
for(var inti = 0; inti < mr.ts[0].rows.length; inti++) {
var r = mr.ts[0].rows[inti];
s += "<TR>";
if(!ApView.bReadOnly)
s += "<TD style=\"width: 20px; padding-left: 8px; padding-right: 8px;\"><INPUT type=\"checkbox\""
+ " class='radiocheckbox' name='checkb' onclick='ApamSearch.selectRow(this)'></TD>"
s += "<TD>" + r[0] + "</TD>";
this.macs[this.macs.length] = r[0];
s += "<TD>" + r[1] + "</TD>";
s += "<TD>" + this.displayBlackListTime(r[2]) + "</TD>";
s += "<TD>" + this.displayBlackListTime(r[3]) + "</TD>";
}
}
else
s += "<TR><TD colspan = '5'>There are no station currently blacklisted</TD></TR>";
s += "</TBODY></TABLE></DIV><p></p><p></p>";
return s;
}
this.addToolbar = function() {
var s = "<div id='toolbar' class='containerheader'><table><tbody><tr><td>";
s += "<input type=\"button\" name='Blacklist' value=\"Remove From Blacklist\" class=\"button\""
+ " onclick=\"BlackList.removeBlacklist()\">";
s += "&nbsp;&nbsp;&nbsp;&nbsp;";
s += "<input type=\"button\" name='Blacklist' value=\"Remove All From Blacklist\" class=\"button\""
+ " onclick=\"BlackList.removeAllBlacklist()\">";
s += "</td></tr></tbody></table></div>";
return s;
}
this.display = function()
{
this.macs = new Array();
var div = WebUtil.nonConfigShow("displayArea", false);
ApView.createSideTree("Blacklist Clients");
div.innerHTML ="<DIV><H2 class='sectiontitle'><em> "+WebUtil.switchKeyword+" > </em>Blacklist Clients</H2></DIV>";
div.innerHTML += "<p></p>";
div.innerHTML += this.getBlacklist();
if(!ApView.bReadOnly) {
div.innerHTML += this.addToolbar();
}
WebUtil.nonConfigShow("displayArea", true);
if(null != this.refresher)
clearTimeout(this.refresher);
this.refresher = setTimeout("BlackList.display()", 30000);
}
this.staDebugTimeout = null;
this.objs = null;
this.title = "<H3 align='left'>Debug Users</H3><A class='searchagain' href='javascript:void(BlackList.toggleSearch())' style='right:15px'>Search</A>";
this.userid = "";
this.uidtype = "";
this.reset = function()
{
this.stopDebug();
WebUtil.nonConfigShow("debugcontainer", false);
var vm = document.getElementById("debugform");
if(vm) vm.reset();
var sl = WebUtil.nonConfigShow('searchcnlnk', false);
sl.innerHTML = "<H3>Client Selection</H3>";
WebUtil.nonConfigShow('searchcnlnk', true);
}
this.stopSelectedDebug = function()
{
var bFound = false;
var cb = document.getElementsByName("checkb");
for(var inti = 0; inti < cb.length; inti++) {
if(cb[inti].checked) {
bFound = true;
if(this.selectedUsers && this.selectedUsers[this.objs[inti][0]])
this.selectedUsers[this.objs[inti][0]] = null;
var cmd  = "no logging level debugging user-debug "+this.objs[inti][1];
var xDoc = WebUtil.execXml(WebUtil.execCommandContextXml+"?"+cmd);
if(null == xDoc || WebUtil.isError(xDoc)) {
alert("Error disabling debugging for user "+this.userid);
}
}
}
if(!bFound) {
alert("Select a client to stop debug");
return;
}
this.showCurrentDebug();
this.showDebugToolbar();
}
this.exportDebugLogs = function()
{
var bFound = false;
var macAddr = "";
var ipAddr  = "";
var cb = document.getElementsByName("checkb");
for(var inti = 0; inti < cb.length; inti++) {
if(cb[inti].checked) {
bFound = true;
var x = "Time,Log\r\n";
var xDoc=  WebUtil.execXml ("/screens/cmnutil/userDebug.xml?" + this.objs[inti][0]+","+this.objs[inti][1]);
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if(!dataNode)
continue;
if (WebUtil.isError (dataNode))
{
alert ("Error getting user debug logs...:"+WebUtil.isError(dataNode));
continue;
}
var data=WebUtil.nodeToString(dataNode.childNodes[0]);
var lines=data.split('\n');
for(n=0;n<lines.length;n++) {
if(lines[n] &&
lines[n].match(new RegExp(/^(.*) (.*)\[(.*)\]: \<(.*)\> \<(.*)\> \|(.*)\| (.*)/))) {
x += RegExp.$1+","+RegExp.$7+"\r\n";
}
}
var f = document.getElementById("event-export-form");
f.elements["operand"].value = x;
f.submit();
}
}
if(!bFound)
alert("Select client to export logs");
}
this.viewSelectedDebug = function()
{
this.selectedUsers = new Array();
var bFound = false;
var cb = document.getElementsByName("checkb");
for(var inti = 0; inti < cb.length; inti++) {
if(cb[inti].checked) {
bFound = true;
if(!this.selectedUsers[this.objs[inti][0]])
this.selectedUsers[this.objs[inti][0]] = this.objs[inti][1];
WebUtil.nonConfigShow('searchcontainer', false);
WebUtil.nonConfigShow('debugtoolbar', false);
this.debugStaStart();
break;
}
}
if(!bFound)
alert("Select a client to view debug information");
}
this.getUserMacIp = function(type, value, needUsername) {
var cmd = "show user-table ";
switch(type) {
case "name":
cmd += "name \""+value+"\"";
break;
case "ip":
var flag = "";
if ((flag=WebUtil.validateIP(value, "v4"))!="") {
if ((flag=WebUtil.validateIP(value, "v6"))!="") {
alert("Please enter valid IPv4/v6 address");
return null;
} else {
cmd += "ipv6 "+value;
}
} else {
cmd += "ip "+value;
}
break;
case "mac":
cmd += "mac "+value;
break;
}
var xDoc = WebUtil.execXml(WebUtil.execCommandContextXml+"?"+cmd);
var dataNode = (xDoc) ? WebUtil.getResult(xDoc) : null;
var errorStr = "";
if((errorStr = WebUtil.isError(dataNode))) {
alert(errorStr);
return null;
} else {
try {
var node = dataNode.getElementsByTagName("data");
for(var i=0; i<node.length; i++) {
var nodeStr = node[i].hasChildNodes() ? node[i].firstChild.nodeValue : "";
if(nodeStr.match(new RegExp(/Name: (.*), IP: (.*), MAC: (.*), Role:(.*), ACL:(.*), Age: (.*)$/))) {
username = RegExp.$1;
ipaddr = RegExp.$2;
macaddr = RegExp.$3;
if(needUsername)
return new Array(ipaddr, macaddr, username);
else
return new Array(ipaddr, macaddr);
}
}
} catch(e) { return null; }
}
}
this.debugStaStartPre = function()
{
var obj = new Array();
var vm = document.getElementsByName("name")[0];
if(JsspCore.trim(vm.value)) {
obj = this.getUserMacIp("name", vm.value);
} else if(JsspCore.trim((vm = document.getElementsByName("mac")[0]).value) ) {
obj = this.getUserMacIp("mac", vm.value);
} else if(JsspCore.trim((vm = document.getElementsByName("ipaddress")[0]).value) ) {
obj = this.getUserMacIp("ip", vm.value);
}
if(!obj) return;
if(obj.length == 0) {
return;
}
this.selectedUsers = new Array();
if(!this.selectedUsers[obj[0]])
this.selectedUsers[obj[0]] = obj[1];
WebUtil.nonConfigShow('searchcontainer', false);
WebUtil.nonConfigShow('debugtoolbar', false);
if(null == this.staDebugTimeout) {
var cmd = "logging level debugging user-debug "+obj[1];
var xDoc = WebUtil.execXml(WebUtil.execCommandContextXml+"?"+cmd);
if(null == xDoc || WebUtil.isError(xDoc)) {
alert("Error enabling debugging for user");
return false;
}
}
this.debugStaStart();
}
this.backFromDebug = function()
{
clearTimeout(this.staDebugTimeout);
this.staDebugTimeout = null;
var vm = WebUtil.nonConfigShow("titlediv", false);
vm.innerHTML = "<H2 class='sectiontitle'><em> Debug > </em> Local Clients </H2>";
WebUtil.nonConfigShow("titlediv", true);
this.showCurrentDebug();
this.showDebugToolbar();
WebUtil.nonConfigShow("searchcontainer", true);
this.toggleSearch();
}
this.stopDebug = function()
{
var ele = document.getElementById("blackLIstStopDebugBtn");
if(ele) {
ele.disabled=true;
}
var macAddr = "";
var ipAddr  = "";
for(ipAddr in this.selectedUsers) {
if(this.selectedUsers[ipAddr]) {
var cmd = "no logging level debugging user-debug "+this.selectedUsers[ipAddr];
var xDoc = WebUtil.execXml(WebUtil.execCommandContextXml+"?"+cmd);
if(null == xDoc || WebUtil.isError(xDoc)) {
alert("Error disabling debugging for user");
if(ele) {
ele.disabled=false;
}
return;
} else {
if(ele) {
ele.value = "Stopped";
}
}
}
}
clearTimeout(this.staDebugTimeout);
this.staDebugTimeout = null;
this.selectedUsers = new Array();
}
this.debugStaStart = function()
{
var macAddr = "";
var ipAddr  = "";
var iHTML   = "";
WebUtil.nonConfigShow('debugcontainer', false);
for(ipAddr in this.selectedUsers) {
if(this.selectedUsers[ipAddr]) {
macAddr = this.selectedUsers[ipAddr];
var xDoc= WebUtil.execXml ("/screens/cmnutil/userDebug.xml?"+macAddr+","+ipAddr);
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if(!dataNode)
return false;
if (WebUtil.isError (dataNode))
{
alert ("Error getting user debug...:"+WebUtil.isError(dataNode));
return false;
}
var data=WebUtil.nodeToString(dataNode.childNodes[0]);
var lines=data.split('\n');
var vm = WebUtil.nonConfigShow("titlediv", false);
var t = "<H2 class='sectiontitle' > <em> Debug > Local Client > </em>"+ipAddr + "</H2>";
vm.innerHTML = ApamSearch.getNavigator(t, "BlackList.backFromDebug()");
vm = WebUtil.nonConfigShow("titlediv", true);
iHTML = "<DIV class='containerheader' id='searchlink'>" + this.title + "</DIV>";
iHTML+= "<table class='datatable'><tr>";
iHTML+="<th>Time</th><th>Event</th><th>Description</th></tr>";
for(n=0;n<lines.length;n++) {
if(lines[n] &&
lines[n].match(new RegExp(/^(.*) (.*)\[(.*)\]: \<(.*)\> \<(.*)\> \|(.*)\| (.*)/))) {
iHTML += "<tr><td nowrap>"+RegExp.$1+"</td><td>"+RegExp.$2+"</td><td>"+RegExp.$7+"</td></tr>";
}
}
iHTML+="</table><p></p>";
}
}
iHTML+="<div><center><input id='blackLIstStopDebugBtn' type=\"button\" value=\" Stop Debug \" class=\"button\" onClick=\"BlackList.stopDebug()\"></center></div>";
var vm = WebUtil.nonConfigShow("debugcontainer", true);
if(vm)
vm.innerHTML=iHTML;
this.staDebugTimeout=setTimeout("BlackList.debugStaStart()",30000);
return true;
}
this.showCurrentDebug = function()
{
this.objs = new Array();
WebUtil.nonConfigShow("debugcontainer", false);
var dr = WebUtil.executeCommand("show user-table debug");
if(null == dr) {
return "";
}
var mr = ApamSearch.parseCliTable(dr);
var s = "<DIV id='debugusers' class='genericcontainer'>";
s += "<DIV class='containerheader' id='searchlink'>" + this.title + "</DIV>";
s += "<TABLE class='datatable zebrastrip'><TBODY>";
s += "<TR><TH>";
if(mr && mr.ts[0].rows.length >= 2)
s += "<INPUT type=\"checkbox\" class='radiocheckbox' name='checkall' onClick=\"BlackList.selectAll(this)\">"
s += "</TH><TH>IP Address</TH><TH>MAC Address</TH><TH>User Name</TH></TR>";
if(null != mr && null != mr.ts[0].rows) {
if(0 == mr.ts[0].rows.length) {
s += "<TR><TD colspan = '4'>There are no users currently being debugged</TD></TR>";
}
else {
for(var inti = 0; inti < mr.ts[0].rows.length; inti++) {
var r = this.objs[this.objs.length] = mr.ts[0].rows[inti];
s += "<TR><TD>";
s += "<INPUT type=\"checkbox\" class='radiocheckbox' name='checkb' onClick='ApamSearch.selectRow(this)'>"
s += "</TD>";
s += "<TD>" + r[0] + "</TD>";
s += "<TD>" + r[1] + "</TD>";
s += "<TD>" + r[2] + "</TD></TR>";
}
}
}
else {
s += "<TR><TD colspan = '4'>There are no users currently being debugged</TD></TR>";
}
s += "</TBODY></TABLE></DIV><p></p><p></p>";
var div = document.getElementById("debugcontainer");
div.innerHTML = s;
WebUtil.nonConfigShow("debugcontainer", true);
}
this.showDebugToolbar = function()
{
if(null == this.objs || 0 == this.objs.length)
return;
var s = "<CENTER><TABLE><TBODY>";
s += "<TR><TD>";
s += "<INPUT type=\"button\" name='View' value=\"View\" class=\"button\" onClick='BlackList.viewSelectedDebug()'>";
s += "</TD>";
s += "<TD><INPUT type=\"button\" name='Stop' value=\"Stop Debug\" class=\"button\" onClick='BlackList.stopSelectedDebug()'>";
s += "<TD><INPUT type=\"button\" name='Export' value=\"Export Debug Logs\" class=\"button\" onClick='BlackList.exportDebugLogs()'>";
s += "</TR></TBODY></TABLE></CENTER>";
var div = document.getElementById("debugtoolbar");
div.innerHTML = s;
WebUtil.nonConfigShow("debugtoolbar", true);
}
this.showDebugSearch = function()
{
var tableHTML = "<DIV id='searchcnlnk' class='containerheader'><H3>Client Selection</H3><A class='searchagain' href='javascript:void(BlackList.toggleSearch())' style='right:15px'>Hide Search</A></DIV>";
tableHTML += "<form id=\"debugform\">";
tableHTML +="<table id=\"debug-search-table\" cellspacing=\"0\" class='datatable'>";
tableHTML +="<tbody><tr><td nowrap class='labelcell'>User Name</TD>";
tableHTML +="<td nowrap><input type=\"text\" name=\"name\"></TD>";
tableHTML +="<TD nowrap class='labelcell'>MAC Address</TD>";
tableHTML +="<td nowrap><input type=\"text\" name=\"mac\"></TD></TR>";
tableHTML += "<TR><TD nowrap class='labelcell'>IP Address</TD>";
tableHTML +="<td nowrap><input type=\"text\" name=\"ipaddress\"></TD></TR>";
tableHTML +="<tr><td align='center' colspan='4'><INPUT type=\"button\" class=\"button\"";
tableHTML += " onClick=\"BlackList.debugStaStartPre()\" name=\"Search\" value=\"Debug\">";
tableHTML += "&nbsp;<INPUT type=\"button\" class=\"button\"";
tableHTML+=" name=\"Reset\" value=\"Reset\" onClick=\"BlackList.reset()\"></td></tr>";
tableHTML += "</TBODY></TABLE></form>";
var div = document.getElementById("searchcontainer");
div.innerHTML = tableHTML;
}
this.staDebug = function()
{
var div = WebUtil.nonConfigShow("displayArea", false);
ApView.createSideTree("Local Clients");
div.innerHTML ="<DIV id='titlediv'><H2 class='sectiontitle'><em> Debug > </em> Local Clients </H2></DIV>";
div.innerHTML += "<DIV id=\"searchcontainer\" style=\"display: none;\" class='genericcontainer'></DIV>";
div.innerHTML += "<DIV id=\"debugcontainer\" class=\"genericcontainer\" style=\"display: none;\"></DIV>";
div.innerHTML += "<DIV id=\"debugtoolbar\" class=\"containerheader\" style=\"display: none;\"></DIV>";
div.innerHTML += ProcessLogs.addDummyExportForm();
WebUtil.nonConfigShow("displayArea", true);
this.showDebugSearch();
this.showCurrentDebug();
this.showDebugToolbar();
}
this.toggleSearch = function()
{
WebUtil.nonConfigShow('debugcontainer', false);
var vm = document.getElementById("searchcontainer");
if(vm.style.display == '') {
var sl = WebUtil.nonConfigShow("searchlink", false);
this.title = sl.innerHTML = "<H3 align='left'>Debug Users</H3><A class='searchagain' href='javascript:void(BlackList.toggleSearch())' style='right:15px'>Search</A>";
WebUtil.nonConfigShow("searchlink", true);
WebUtil.nonConfigShow("searchcontainer", false);
}
else {
var sl = WebUtil.nonConfigShow("searchlink", false);
this.title = sl.innerHTML = "<H3 align='left'>Debug Users</H3><A class='searchagain' href='javascript:void(BlackList.toggleSearch())' style='right:15px'>Hide Search</A>";
WebUtil.nonConfigShow("searchlink", true);
WebUtil.nonConfigShow("searchcontainer", true);
}
WebUtil.nonConfigShow('debugcontainer', true);
}
}
BlackList = new BlackList();
function WlmSearchResult() {
this.start = 0;
this.pageSize = 0;
this.length = 0;
this.total = 0;
this.aps = new Array();
this.ams = new Array();
this.stas = new Array();
}
function WlmAM() {
this.name = null;
this.fqln = null;
this.mac = null;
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
function AmFormatter() {
this.fmtId = function(o) {
var ids = new Array();
ids[ids.length] = "name";
ids[ids.length] = o.name;
ids[ids.length] = "ip";
ids[ids.length] = o.ip;
return ids;
}
this.get = function(o, name) {
switch (name) {
case "name": return HtmlHS.esc(o.name);
case "apgroup": return HtmlHS.esc(o.apgroup);
case "oui": return OuiList.vendor(o.mac);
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
if("am-ap" == ASel.mode)
var path = "/screens/wmsi/monitor.am.html?mode="+ASel.mode+
"&am-ip=" + o.ip + "&bssid="+ASel.mac+"&from-ap-sta=ap";
else
var path = "/screens/wmsi/monitor.am.html?mode="+ASel.mode+
"&am-ip=" + o.ip + "&mac="+ASel.mac+"&from-ap-sta=sta";
var url = ArciHelper.buildFullUrl(window.location.hostname,path);
out = "<a href='" + url + "'>" +
HtmlHS.esc(o.name) + "</a>";
return out;
case "apgroup": return o.apgroup;
case "oui": return OuiList.vendor(o.mac);
case "mac": return OuiList.fmt(o.mac);
case "ip": return o.ip;
case "phy-type": return o.phyType;
case "status": return o.status;
case "modified-time":
return WmsHelper.formatTime(o.modifiedTime);
default: return "&nbsp;";
}
}
this.details = function(o) {
return "&nbsp;";
}
}
function AmSelect() {
this.mode = null;
this.mac = null;
this.srt = new SrchRsltTblI();
this.srt.sc = new Array();
this.srt.columns = new Array(
"name", "Name", "ip", "IP Address",
"modified-time", "Last Seen", "status", "Status");
this.srt.groupBy = null;
this.srt.groupBys = null;
this.srt.listener = "ASel";
this.srt.formatter = new AmFormatter();
this.srt.bRadio = false;
this.sr = null;
this.sc = new Array();
this.pageSizes = new Array(5, 10, 25, 50);
this.getSearchTable = function() {
var x = document.getElementById("sta-search-table");
if (x) JsxwTableHelper.init(x);
return x;
}
this.getSearchForm = function() {
x = document.getElementById("stationform");
if (x) JsxwTableHelper.init(x);
return x;
}
this.getSearchResultTable = function() {
x = document.getElementById("sta-search-result-table");
if (x) JsxwTableHelper.init(x, 1, ".check.");
return x;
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
start = ((start / pageSize) + (start % pageSize ? 1 : 0)) *
pageSize;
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
case "x": a.x = sapi.nodeToInt(i); break;
case "y": a.y = sapi.nodeToInt(i); break;
case "st": a.status = sapi.nodeToString(i); break;
case "memo": a.memo = sapi.nodeToString(i); break;
case "fst": a.firstSeenTime = sapi.nodeToInt(i); break;
case "mt": a.modifiedTime = sapi.nodeToInt(i); break;
case "signal": a.signal = sapi.nodeToInt(i); break;
}
}
return true;
}
this.toggleSort = function(name) {
SrchH.scToggleII(this.srt.sc, this.srt.groupBy, name);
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
}
this.search = function() {
var url = "./monitor.am.html";
var t = this.getSearchTable();
var f = this.getSearchForm();
var x = null;
var err = "";
var args = "mode=" + this.mode;
if (!isFinite(x = this.cvtloc(t._o_iget("location"))))
err += "location format is \"<building id>.<floor id>." +
"<ap id>\", 0 is wild card.\n";
else if (x > 0)
args += "&location=" + x;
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
this.realSearch = function(mac) {
var t = this.getSearchTable();
var f = this.getSearchForm();
var x = null;
var args = "opcode=wlm-search&class=amii";
args += "&start=0&page-size=100";
var args = "opcode=wlm-listening-ams&mac="+mac;
var r = WmsHelper.httpGet(args);
if (r.status != 200 || !r.ok) {
alert("can't query server: " + r.reason);
return;
}
var sr = new WlmSearchResult();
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
this.amParseDom(o, i);
break;
}
}
this.sr = sr;
var out = null;
return sr;
}
this.showAms = function(m, mode) {
this.mode = mode;
this.mac = m;
var x = null;
this.realSearch();
}
}
var ASel = new AmSelect();
