function ProcessLogs()
{
this.logTimeout = null;
this.oldlines = new Array();
this.title = "<H3 align='left'>Logs</H3><A class='searchagain' href='javascript:void(ProcessLogs.toggleSearch())' style='right:15px'>Search</A>";
this.reset = function() {
this.stopShowLogs();
var fm = document.getElementById('plogsform');
if(fm)
fm.reset();
var sl = WebUtil.nonConfigShow('searchcnlnk', false);
sl.innerHTML = "<H3>Process Selection</H3>";
var sl = WebUtil.nonConfigShow('searchcnlnk', true);
WebUtil.nonConfigShow('logdisplay', false);
}
this.exportLogs = function()
{
if(0 == this.oldlines.length) {
alert("No data to export!!!");
return;
}
clearTimeout(this.logTimeout);
this.logTimeout = null;
WebUtil.nonConfigShow('stopR', false);
var x = "Time,Log\r\n";
for(n = 0; n < this.oldlines.length; n++) {
var subline = this.oldlines[n].split("$");
if(subline[1] && subline[0])
x+=subline[1]+","+subline[0]+"\r\n";
}
var f = document.getElementById("event-export-form");
f.elements["operand"].value = x;
f.submit();
}
this.deleteCustomLog = function(name) {
this.stopShowLogs();
CustomReports.del(name);
CustomReports.save();
alert("Custom report \"" + name + "\" is deleted!");
ApView.createSideTree("Process Logs");
window.location.href = ArciHelper.buildFullUrl(window.location.hostname,"/screens/switch/switch_mon.html?mode=processlogs");
}
this.saveCustomLogs = function()
{
var name = prompt("Please Enter Name", "");
if (name == null || (name = HtmlHS.trim(name)) == null ||
name.length <= 0) {
alert("Invalid name. Log is not saved!");
return;
}
var str = "";
var pid=document.getElementsByName('pid')[0].value;
var amt = document.getElementsByName('amt')[0].value;
var ftype = document.getElementsByName('ftype')[0].value;
if("none" != ftype) {
str = document.getElementsByName('str')[0].value;
if(str.length > 80) {
alert("Search string should be less than 80 characters");
return;
}
}
var url = "/screens/switch/switch_mon.html?mode=plog-custom&mode-title="+escape(name);
url += "&type=plog&proc="+pid+"&amt="+amt+"&filter="+ftype+"&fstr="+str;
CustomReports.add(name, "plog", url);
if (CustomReports.save())
alert("Custom report \"" + name + "\" is saved!");
ApView.createSideTree("Process Logs");
}
this.stopShowLogs = function()
{
clearTimeout(this.logTimeout);
this.logTimeout = null;
WebUtil.nonConfigShow('stopR', false);
this.oldlines = new Array();
}
this.showLogsChange = function()
{
this.stopShowLogs();
if(this.showLogs()) {
var sl = WebUtil.nonConfigShow('searchcnlnk', false);
sl.innerHTML = "<H3 align='left'>Process Selection</H3><A class='searchagain' href='javascript:void(ProcessLogs.toggleSearch())' style='right:15px'>Hide Search</A>";
var sl = WebUtil.nonConfigShow('searchcnlnk', true);
}
}
this.showLogs = function()
{
var str = "";
var ltstamp = " ";
var num = 0;
WebUtil.nonConfigShow('logdisplay', false);
var pid=document.getElementsByName('pid')[0].value;
var amt = document.getElementsByName('amt')[0].value;
var ftype = document.getElementsByName('ftype')[0].value;
if("none" != ftype) {
str = document.getElementsByName('str')[0].value;
if(str.length > 80) {
alert("Search string should be less than 80 characters");
return false;
}
}
if(this.oldlines.length > 0) {
var subline = this.oldlines[this.oldlines.length-1].split("$");
ltstamp = subline[1];
var num = 1;
for(var n = this.oldlines.length-2; n>0; n--) {
var subline = this.oldlines[n].split("$");
if(subline[1] == ltstamp)
num++;
else
break;
}
}
var xDoc=  WebUtil.execXml ("/screens/cmnutil/processLogs.xml?" +
pid+","+amt+","+ltstamp+","+num+","+ftype+","+str);
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if(!dataNode)
return false;
if (WebUtil.isError (dataNode))
{
alert ("Error getting logs for process...:"+WebUtil.isError(dataNode));
return false;
}
var data=WebUtil.nodeToString(dataNode.childNodes[0]);
var lines=data.split('\n');
var iHTML = "<DIV class='containerheader' id='searchlink'>" + this.title + "</DIV>";
iHTML += "<table class='datatable zebrastrip'><tr>";
iHTML+="<th>Time</th><th>Log</th></tr>";
for(n = 0; n < this.oldlines.length; n++) {
var subline = this.oldlines[n].split("$");
if(subline[1] && subline[0]) {
if( (pid == 23 || pid == 1) && subline[0].match("COMMAND")) {
var ind = 0;
if(-1 != (ind = subline[0].indexOf("<"))) {
var tmp = subline[0].substr(0, ind);
if(ind+1 < subline[0].length) {
tmp += " ";
tmp += subline[0].substr(ind+1, subline[0].length);
}
subline[0] = tmp;
}
if(-1 != (ind = subline[0].indexOf(">"))) {
var tmp = subline[0].substr(0, ind);
if(ind+1 < subline[0].length) {
tmp += " ";
tmp += subline[0].substr(ind+1, subline[0].length);
}
subline[0] = tmp;
}
}
iHTML+="<tr><td nowrap>"+WebUtil.sgmlEntityEncode(subline[1])+"</td><td>"+WebUtil.sgmlEntityEncode(subline[0])+"</td></tr>";
}
}
if(this.oldlines >= 1000)
this.oldlines.length = 0;
for(n = 0;n<lines.length;n++) {
if("" == lines[n] || " " == lines[n])
continue;
this.oldlines[this.oldlines.length] = lines[n];
var subline = lines[n].split("$");
if(subline[1] && subline[0])
if( (pid == 23 || pid == 1) && subline[0].match("COMMAND")) {
var ind = 0;
if(-1 != (ind = subline[0].indexOf("<"))) {
var tmp = subline[0].substr(0, ind);
if(ind+1 < subline[0].length)
tmp += subline[0].substr(ind+1, subline[0].length);
subline[0] = tmp;
}
if(-1 != (ind = subline[0].indexOf(">"))) {
var tmp = subline[0].substr(0, ind);
if(ind+1 < subline[0].length)
tmp += subline[0].substr(ind+1, subline[0].length);
subline[0] = tmp;
}
}
iHTML+="<tr><td nowrap>"+WebUtil.sgmlEntityEncode(subline[1])+"</td><td>"+WebUtil.sgmlEntityEncode(subline[0])+"</td></tr>";
}
iHTML+="</table><p></p>";
iHTML+="<div><center><input type=\"button\" id=\"StopR\" value=\" Stop Auto Refresh \" class=\"button\" onClick=\"ProcessLogs.stopShowLogs()\"></center></div>";
var vm=WebUtil.nonConfigShow('logdisplay',true);
vm.innerHTML=iHTML;
this.logTimeout=setTimeout("ProcessLogs.showLogs()",5000);
return true;
}
this.pDisplay = function( iStr ) {
var strRegExp = new RegExp("Logging for (.*)");
if( iStr.match(strRegExp) != null )
return RegExp.$1;
else
return iStr;
}
this.sortFunction = function( o1, o2 ) {
if( o1.desc.toLowerCase() < o2.desc.toLowerCase() ) return -1;
else if( o1.desc.toLowerCase() == o2.desc.toLowerCase() ) return 0;
else return 1;
}
this.sortProcessKeys = function( obj ) {
var lProc = new Array();
for( k in obj ) {
var Len = lProc.length;
lProc[Len] = new Object();
lProc[Len].name = obj[k].facName;
lProc[Len].desc = this.pDisplay(obj[k].desc);
}
return lProc.sort(this.sortFunction);
}
this.display = function()
{
var count = 0;
var debug = "";
logging.init();
var keys = this.sortProcessKeys( logging.processes );
this.oldlines = new Array();
this.logTimeout = null;
var div = WebUtil.nonConfigShow("displayArea", false);
ApView.createSideTree("Process Logs");
var tableHTML = "<DIV><H2 class='sectiontitle'><em> Debug > </em>Logs</H2></DIV>";
tableHTML +=  "<DIV id=\"searchcontainer\" class='genericcontainer' style=\"display:none\">";
tableHTML += "<DIV class='containerheader' id='searchcnlnk'><H3 align='left'>Logs Selection</H3><A class='searchagain' href='javascript:void(ProcessLogs.toggleSearch())' style='right:15px'>Hide Search</A></DIV>";
tableHTML += "<form id=\"plogsform\">";
tableHTML+="<table id=\"plogs-search-table\" cellspacing=\"0\" class='datatable'>";
tableHTML+="<TBODY><TR><TD nowrap class='labelcell'>Logs</td>";
tableHTML+="<TD nowrap><select name=\"pid\">";
tableHTML+="<OPTION value='all' selected>All</OPTION>";
for( var i=0; i<keys.length; i++ ) {
tableHTML += "<option value='"+keys[i].name+"'>"+this.pDisplay(logging.processes[keys[i].name].desc)+"</option>";
}
tableHTML +="</SELECT></TD>";
tableHTML +="<TD nowrap class='labelcell'>Display Amount</td>";
tableHTML += "<td><select name=\"amt\">";
tableHTML+="<OPTION value='all'>All</OPTION>";
tableHTML+="<OPTION value='10'>10</OPTION>";
tableHTML+="<OPTION value='20'>20</OPTION>";
tableHTML+="<OPTION value='50'>50</OPTION>";
tableHTML+="<OPTION value='100' selected>100</OPTION>";
tableHTML +="</SELECT></TD></TR>";
tableHTML +="<TR><TD nowrap class='labelcell'>Filter Criteria</td>";
tableHTML += "<td><select name=\"ftype\">";
tableHTML+="<OPTION value='none' selected> </OPTION>";
tableHTML+="<OPTION value='begin'>Begin</OPTION>";
tableHTML+="<OPTION value='include'>Include</OPTION>";
tableHTML+="<OPTION value='exclude'>Exclude</OPTION>";
tableHTML +="</SELECT></TD>";
tableHTML += "<TD nowrap class='labelcell'>String</TD>";
tableHTML+="<td nowrap><input onkeypress='ProcessLogs.disableSubmit(event)' type=\"text\" name=\"str\" size='20'></TD></TR>";
tableHTML += "</TBODY></TABLE>";
tableHTML += "<DIV class='formoptions'><CENTER><TABLE class='datatable'><TR>";
tableHTML+="<TD><INPUT type=\"button\" class=\"button\" onClick=\"ProcessLogs.showLogsChange()\" name=\"Display\"";
tableHTML+=" value=\"Display\"></TD><TD><INPUT type=\"button\" class=\"button\"";
tableHTML+=" name=\"Reset\" value=\"Reset\" onClick=\"ProcessLogs.reset()\"></TD>";
if (!ArciHelper.isReadOnlyUser())
{
tableHTML+="<TD><INPUT type=\"button\" class=\"button\" onClick=\"ProcessLogs.saveCustomLogs()\" name=\"SaveAs\"";
tableHTML+=" value=\"Save As\"></TD>";
}
tableHTML+="<TD><INPUT type=\"button\" class=\"button\" onClick=\"ProcessLogs.exportLogs()\" name=\"Export\"";
tableHTML+=" value=\"Export\"></TD>";
tableHTML+="</TR></TABLE></CENTER>";
tableHTML+= "</DIV></form></DIV>";
tableHTML+= "<div id='\logdisplay\' class='genericcontainer'></div>";
tableHTML += this.addDummyExportForm();
div.innerHTML += tableHTML;
WebUtil.nonConfigShow("displayArea", true);
WebUtil.nonConfigShow("searchcontainer", false);
this.showLogs();
}
this.customDisplay = function(n, p, a, f, str)
{
logging.init();
var keys = this.sortProcessKeys( logging.processes );
this.logTimeout = null;
this.oldlines = new Array();
var div = WebUtil.nonConfigShow("displayArea", false);
ApView.createSideTree(n);
isSelected = function(cp)
{
return (cp == p)? " selected" : "";
}
var tableHTML = "<DIV><H2 class='sectiontitle'><em> Custom Logs > </em>"+JsspCore.sgmlEntityEncode(n)+"</H2></DIV>";
tableHTML +=  "<DIV id=\"searchcontainer\" class='genericcontainer' style=\"display: 'none'\">";
tableHTML += "<DIV class='containerheader' id='searchcnlnk'><H3 align='left'>Logs Selection</H3><A class='searchagain' href='javascript:void(ProcessLogs.toggleSearch())' style='right:15px'>Hide Search</A></DIV>";
tableHTML += "<form id=\"plogsform\">";
tableHTML+="<table id=\"plogs-search-table\" cellspacing=\"0\" class='datatable'>";
tableHTML+="<TBODY><TR><TD nowrap class='labelcell'>Logs</td>";
tableHTML+="<TD nowrap><select name=\"pid\">";
tableHTML+="<OPTION value='all'>All</OPTION>";
for( var i=0; i<keys.length; i++ ) {
tableHTML += "<option value='"+keys[i].name+"' ";
tableHTML += (keys[i].name==p)? "selected" : "";
tableHTML += ">"+this.pDisplay(logging.processes[keys[i].name].desc)+"</option>";
}
tableHTML +="</SELECT></TD>";
tableHTML +="<TD nowrap class='labelcell'>Display Amount</td>";
tableHTML += "<td><select name=\"amt\">";
tableHTML+="<OPTION value='all'";
if(a == "all")
tableHTML += " selected";
tableHTML += ">All</OPTION>";
tableHTML+="<OPTION value='10'";
if(a == "10")
tableHTML += " selected";
tableHTML += ">10</OPTION>";
tableHTML+="<OPTION value='20'";
if(a == "20")
tableHTML += " selected";
tableHTML += ">20</OPTION>";
tableHTML+="<OPTION value='50'";
if(a == "50")
tableHTML += " selected";
tableHTML+=">50</OPTION>";
tableHTML+="<OPTION value='100'";
if(a == "100")
tableHTML += " selected";
tableHTML+=">100</OPTION>";
tableHTML +="</SELECT></TD></TR>";
tableHTML += "<TR><TD nowrap class='labelcell'>Filter Criteria</td>";
tableHTML += "<td><select name=\"ftype\">";
tableHTML+="<OPTION value='none'";
if(f == "none")
tableHTML += " selected";
tableHTML += "> </OPTION>";
tableHTML+="<OPTION value='begin'";
if(f == "begin")
tableHTML += " selected";
tableHTML+=">Begin</OPTION>";
tableHTML+="<OPTION value='include'";
if(f == "include")
tableHTML += " selected";
tableHTML+=">Include</OPTION>";
tableHTML+="<OPTION value='exclude'";
if(f == "exclude")
tableHTML += " selected";
tableHTML+=">Exclude</OPTION>";
tableHTML +="</SELECT></TD>";
tableHTML += "<TD nowrap class='labelcell'>String</TD>";
tableHTML+="<td nowrap><input onkeypress='ProcessLogs.disableSubmit(event)' type=\"text\" name=\"str\" size='20'";
if(str && str.length > 0)
tableHTML += " value='"+str+"'";
tableHTML += "></TD></TR>";
tableHTML += "</TBODY></TABLE>";
tableHTML += "<DIV class='formoptions'><CENTER><TABLE class='datatable'><TR>";
tableHTML+="<TD><INPUT type=\"button\" class=\"button\" onClick=\"ProcessLogs.showLogsChange()\" name=\"Display\"";
tableHTML+=" value=\"Display\"></TD><TD><INPUT type=\"button\" class=\"button\"";
tableHTML+=" name=\"Reset\" value=\"Reset\" onClick=\"ProcessLogs.reset()\"></TD>";
if (!ArciHelper.isReadOnlyUser())
{
tableHTML+="<TD><INPUT type=\"button\" class=\"button\" onClick=\"ProcessLogs.deleteCustomLog('"+n+"')\" name=\"Delete\"";
tableHTML+=" value=\"Delete Log\"></TD>";
tableHTML+="<TD><INPUT type=\"button\" class=\"button\" onClick=\"ProcessLogs.saveCustomLogs()\" name=\"Save As\"";
tableHTML+=" value=\"Save As\"></TD>";
}
tableHTML+="<TD><INPUT type=\"button\" class=\"button\" onClick=\"ProcessLogs.exportLogs()\" name=\"Export\"";
tableHTML+=" value=\"Export\"></TD>";
tableHTML+="</TR></TABLE></CENTER>";
tableHTML+= "</DIV></form></DIV>";
tableHTML+= "<div id='\logdisplay\' class='genericcontainer'></div>";
tableHTML += this.addDummyExportForm();
div.innerHTML += tableHTML;
WebUtil.nonConfigShow("displayArea", true);
WebUtil.nonConfigShow("searchcontainer", false);
this.showLogs();
this.toggleSearch();
}
this.disableSubmit = function(e) {
var code = e.keyCode || e.which;
if(code == 13) {
if(e.preventDefault) {
e.preventDefault();
}else {
e.returnValue = false;
}
return false;
}
}
this.addDummyExportForm = function()
{
var s = "<DIV id='dummy-form'>";
s += "<form id=\"event-export-form\" method=\"POST\"";
s += "action=\"/screens/cmnutil/plog-export.csv\"";
s += "style=\"display: none\">";
s += "<input type=\"hidden\" name=\"opcode\" value=\"plog-export\">";
s += "</input><input type=\"hidden\" name=\"operand\" value=\"\"></input></form></div>";
return s;
}
this.toggleSearch = function()
{
WebUtil.nonConfigShow('logdisplay', false);
var vm = document.getElementById("searchcontainer");
if(vm.style.display == '') {
var sl = WebUtil.nonConfigShow("searchlink", false);
this.title = sl.innerHTML = "<H3 align='left'>Logs</H3><A class='searchagain' href='javascript:void(ProcessLogs.toggleSearch())' style='right:15px'>Search</A>";
WebUtil.nonConfigShow("searchlink", true);
WebUtil.nonConfigShow("searchcontainer", false);
}
else {
var sl = WebUtil.nonConfigShow("searchlink", false);
this.title = sl.innerHTML = "<H3 align='left'>Logs</H3><A class='searchagain' href='javascript:void(ProcessLogs.toggleSearch())' style='right:15px'>Hide Search</A>";
WebUtil.nonConfigShow("searchlink", true);
WebUtil.nonConfigShow("searchcontainer", true);
}
WebUtil.nonConfigShow('logdisplay', true);
}
}
ProcessLogs = new ProcessLogs();
