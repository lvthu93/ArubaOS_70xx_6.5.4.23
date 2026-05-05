function Ping()
{
this.htmltext=null;
this.refresher = null;
this.referenceId = "";
this.isHex = function(h) {
var a = parseInt(h,16);
return (a.toString(16) === h.toLowerCase())
}
this.showHideQuitBtn = function(ping, quitPing) {
var vm = document.getElementById("status");
WebUtil.show ('quit-ping', quitPing);
WebUtil.show('ping', ping);
if(quitPing) {
vm.innerHTML = "<img src='/images/busy.gif' border='0'>&nbsp;Please Wait...";
} else {
document.body.style.cursor = "default";
vm.innerHTML = "";
}
}
this.quitPing = function() {
var xDoc =  WebUtil.execXml("/screens/cmnutil/stopPing.xml?ref-id="+this.referenceId);
this.showHideQuitBtn(true, false);
}
this.pingAddr = function()
{
var vm = document.getElementsByName('pingipaddress')[0];
var ip = vm.value;
ip = JsspCore.trim(ip);
if (ip == null || "" == ip || (WebUtil.validateIP(ip) != "" && WebUtil.validateIP(ip,'v6') != ""))
{
alert("Please enter a valid IP address");
return;
}
if(ip.match("0.0.0.0"))
{
alert("Please enter a non-zero address");
return;
}
var mgtIntf = document.getElementsByName('pingmgmtintf')[0].checked;
var vlanIds=document.getElementsByName('pingsource')[0];
if(!mgtIntf && vlanIds.value!= ""){
if (!vlanIds.value.match(/[0-9]+/)) {
alert("No vlan selected.")
vlanIds.select();
return;
}
if (vlanIds.value.match(',') || vlanIds.value.match(';')) {
alert("Only one vlan allowed.")
vlanIds.select();
return;
}
}
var pingcount=document.getElementsByName('pingcount')[0].value;
var pingpacketsize=document.getElementsByName('pingpacketsize')[0].value;
var pingdfflag=document.getElementsByName('pingdfflag')[0].checked?1:0;
var pingsource=document.getElementsByName('pingsource')[0].value;
var interval = document.getElementsByName('interval')[0].value,
pattern = document.getElementsByName('pattern')[0].value || "none",
validateReply = document.getElementsByName('validateReply')[0].checked ? 1 : 0,
timeout = document.getElementsByName('timeout')[0].value,
tos = document.getElementsByName('tos')[0].value,
ttl = document.getElementsByName('ttl')[0].value;
var source="eth0";
if(pingsource=="" && (!mgtIntf))
source="none";
else
source=mgtIntf?"eth0":"eth1."+pingsource;
if(pingcount && !WebUtil.checkRange(pingcount,1,1000)){
alert("Valid count is 1 to 1000");
return;
}
if(pingpacketsize && !WebUtil.checkRange(pingpacketsize,10,2000)){
alert("Valid packet size  is 10 to 2000");
return;
}
if (pattern && pattern.length > 16) {
alert("Maximum of only 16 Hex characters are allowed in the pattern field");
return;
}
if (pattern !== "none" && !this.isHex(pattern)) {
alert("Pattern should take inputs only in hex format");
return;
}
if(interval && !WebUtil.checkRange(interval, 1, 60)) {
alert("Valid interval is 1 to 60");
return;
}
if(timeout && !WebUtil.checkRange(timeout, 1, 10)) {
alert("Valid timeout is 1 to 10");
return;
}
if(tos && !WebUtil.checkRange(tos, 0, 255)) {
alert("Valid TOS is 0 to 255");
return;
}
if(ttl && !WebUtil.checkRange(ttl, 1, 255)) {
alert("Valid Time-to-Live is 1 to 255");
return;
}
this.showHideQuitBtn(false, true);
interval = interval || 0;
tos = tos || 0;
this.referenceId = new Date().getTime();
var options = "&count="+pingcount+"&packet-size="+pingpacketsize+"&df-flag="+pingdfflag+"&source="+source +
"&interval="+interval+"&timeout="+timeout+"&tos="+tos+"&ttl="+ttl +
"&pattern="+pattern+"&validate-reply="+validateReply+"&ref-id="+this.referenceId;
var pingxml = (WebUtil.validateIP(ip,'v6') == "" )?"/screens/cmnutil/pingV6User.xml":"/screens/cmnutil/pingUser.xml";
WebUtil.execXmlAsync(pingxml + "?" + "ip=" + ip + options)
.then(function (xDoc) {
Ping.showHideQuitBtn(true, false);
var dataNode =  WebUtil.getResult(xDoc);
if (dataNode != null) {
if (WebUtil.isError (dataNode)) {
alert("Error pinging address ..."+WebUtil.isError(dataNode));
if (WebUtil.isError(dataNode).indexOf("not logged") > -1) {
window.location.reload();
}
return;
}
var data = WebUtil.nodeToString(dataNode.childNodes[0]);
alert(data);
}
}).catch(function (err) {
Ping.showHideQuitBtn(true, false);
alert("Error pinging address ..." + err);
});
}
this.checkMgmtInf=function(){
var mgtIntf = document.getElementsByName('pingmgmtintf')[0].checked;
var source = document.getElementsByName('pingsource')[0];
if (mgtIntf) {
source.value = "";
WebUtil.disableTextField(source);
} else
WebUtil.enableTextField(source);
}
this.getHeaderHTML=function()
{
ArciNavList.setActive('PN');
var dataNode =  WebUtil.executeCommand("show vlan status");
var arr = WebUtil.parseCliTable(dataNode);
arr     = arr[0] ;
var vlanIds = [];
for (var i = 0;i<arr.rows.length;i++){
vlanIds.push(arr.rows[i][0]);
}
var helpContent = "Onclick this field will show all the Vlans, also you can type a new Vlan, which suggest from the existing Vlans";
var helpHeading = "Auto-Suggested VLANS"
this.htmltext="<h2 class='sectiontitle'> <em> Network > </em> Ping</h2>";
this.htmltext+="<tr align='left'> <DIV class='genericcontainer' ></tr>";
this.htmltext+="<table class='datatable' cellspacing=0 cellpadding=10 >" ;
this.htmltext+=" <tr align='left'><td class=labelcell>IPv4 / IPv6 </td> <td><input type=text name='pingipaddress' size='20'>  </td></tr>" ;
this.htmltext+=" <tr align='left'><td class=labelcell>Count </td> <td><input type=text name='pingcount' value='5' size='20'></td></tr>" ;
this.htmltext+=" <tr align='left'><td class=labelcell>Packet Size </td> <td><input type=text name='pingpacketsize' value='100' size='20'> </td></tr>" ;
this.htmltext+=" <tr align='left'><td class=labelcell>Df-flag </td> <td><input type=checkbox  name='pingdfflag' ></td></tr>" ;
this.htmltext+=" <tr align='left'><td class=labelcell>Source </td> <td>" ;
this.htmltext+= "<input type=checkbox  name='pingmgmtintf' onClick='Ping.checkMgmtInf()'>mgmt-interface ";
this.htmltext+= "<input type='text'  name='pingsource' value='' >";
this.htmltext+= "<img width='15' height='15' align='absmiddle' src='/images/help.trans.gif' onmouseover='WebUtil.showToolTipHelp(event,\""+helpContent+"\",\""+helpHeading+"\")' onMouseout='WebUtil.hideToolTipHelp(event)'>";
this.htmltext+="</td></tr>";
this.htmltext+=" <tr align='left'><td class=labelcell>Interval </td> <td><input type='number' name='interval' size='20'> </td></tr>";
this.htmltext+=" <tr align='left'><td class=labelcell>Pattern </td> <td><input type='text' name='pattern' size='20' > </td></tr>";
this.htmltext+=" <tr align='left'><td class=labelcell>Timeout </td> <td><input type='number' name='timeout' value='2' size='20'> </td></tr>";
this.htmltext+=" <tr align='left'><td class=labelcell>TOS </td> <td><input type='number' name='tos' size='20'> </td></tr>";
this.htmltext+=" <tr align='left'><td class=labelcell>Time-to-Live</td> <td><input type='number' name='ttl'  value='64' size='20'> </td></tr>";
this.htmltext+=" <tr align='left'><td class=labelcell>Validate-reply</td> <td><input type='checkbox'  name='validateReply' > </td></tr>";
this.htmltext+="</tbody></table></div></div>";
this.htmltext+="<div align='center'> <input type='button' id='ping' value='Ping' name='upgrade' class='button' onClick='Ping.pingAddr()' >";
this.htmltext+="<input type='button' id='quit-ping' value='Quit Ping' style='display:none;' name='cancelPing' class='button' onClick='Ping.quitPing()'>";
this.htmltext+="</div>";
this.htmltext+="<div id='status'></div>";
this.htmltext+=" <div id='add'> </div> ";
this.htmltext+="<div id='status'> </div> ";
var vm = WebUtil.show ('displayArea', true);
vm.innerHTML=this.htmltext;
WebUtil.autoComplete("pingsource",vlanIds,'port','allowSingle','');
WebUtil.stopWait();
}
}
Ping=new Ping();
function Traceroute()
{
this.htmltext=null;
this.tracing = 0;
this.ttl = 1;
this.ip = "0.0.0.0";
this.traceStop = function()
{
this.tracing = 0;
vm = document.getElementById('stoptr');
vm.disabled = true;
vm = document.getElementById('starttr');
vm.disabled = false;
clearTimeout(this.refresher);
}
this.traceStart = function()
{
this.tracing = 1;
vm = document.getElementById('stoptr');
vm.disabled = false;
vm = document.getElementById('starttr');
vm.disabled = true;
var div = WebUtil.nonConfigShow("results", true);
div.innerHTML = "";
div = WebUtil.nonConfigShow("results", false);
WebUtil.nonConfigShow("results", true);
}
this.traceUser = function(ip, ttl)
{
if(this.mode == 'traceroute')
var xDoc =  WebUtil.execXml("/screens/cmnutil/tracerouteUser.xml?"
+ ip + "," + ttl);
else
var xDoc =  WebUtil.execXml("/screens/cmnutil/tracepath.xml?"
+ ip + "," + ttl);
var dataNode =  WebUtil.getResult(xDoc);
var seenlast = false;
var i,str="" , parse_data="";
if (dataNode != null)
{
var data = dataNode.getElementsByTagName("r");
var div = WebUtil.nonConfigShow("results", true);
for(i=0;i<data.length;i++){
parse_data += data[i].childNodes[0].nodeValue;
str += data[i].childNodes[0].nodeValue;
str += "<BR>";
}
div.innerHTML += str;
div = WebUtil.nonConfigShow("results", false);
WebUtil.nonConfigShow("results", true);
}
this.ttl += 1;
if (parse_data.match(new RegExp(/^\s*\d+\s+\*\s+\*\s+\*\s*$/)))
{
seenlast = true;
}
if (this.ttl > 30 || seenlast)
{
this.traceStop();
return;
}
if(this.mode == 'traceroute')
this.refresher = setTimeout("Traceroute.traceTimer()", 100);
else {
this.traceStop();
}
}
this.traceTimer = function()
{
if (this.tracing == 1)
{
this.traceUser(this.ip, this.ttl);
}
else
{
if (null != this.refresher)
{
clearTimeout(this.refresher);
}
}
}
this.traceAddr = function()
{
var vm = document.getElementsByName('ipaddress')[0];
var ip = vm.value;
ip = JsspCore.trim(ip);
if (ip == null || "" == ip || (WebUtil.validateIP(ip) != "" && WebUtil.validateIP(ip,'v6') != ""))
{
alert("Please enter a valid IP address");
return;
}
if (ip.match("0.0.0.0"))
{
alert("Please enter a non-zero address");
return;
}
if(this.mode ==  'tracepath') {
var tempv6 = WebUtil.validateIPv6(ip);
if(tempv6 != "") {
alert("Invalid IPv6 address");
return;
}
} else if(this.mode ==  'traceroute') {
var tempv4 = WebUtil.validateIPv4(ip);
if(tempv4 !="")
{
alert("Invalid IPv4 address");
return;
}
}
this.traceStart();
this.ttl = 1;
this.ip = ip;
if (null != this.refresher)
{
clearTimeout(this.refresher);
}
this.traceUser(this.ip, this.ttl);
}
this.traceRouteWithSrc = function() {
var div = WebUtil.nonConfigShow("result", true);
div.innerHTML = "";
div.style.width = "200px";
var vm = document.getElementsByName('ipaddress')[0];
var ip = vm.value;
ip = JsspCore.trim(ip);
var vm1 = document.getElementsByName('traceroutesource')[0];
var srcAddr = vm1.value;
if (ip == null || "" == ip || (WebUtil.validateIP(ip) != "" && WebUtil.validateIP(ip, 'v6') != "")) {
alert("Please enter a valid IP address");
return;
}
if (ip.match("0.0.0.0")) {
alert("Please enter a non-zero address");
return;
}
var tempv4 = WebUtil.validateIPv4(ip);
if (tempv4 != "") {
alert("Invalid IPv4 address");
return;
}
if (srcAddr != "") {
if (WebUtil.validateIPv4(srcAddr) != "") {
alert("Invalid IPv4 address for source");
return;
} else if (ip.match("0.0.0.0")) {
alert("Please enter a non-zero address for source");
return;
}
}
if (srcAddr == "")
srcAddr = "none";
WebUtil.startWait(true, false);
var xDoc = WebUtil.execXml("/screens/cmnutil/tracerouteUser.xml?" + ip + "," + srcAddr);
var dataNode = WebUtil.getResult(xDoc);
WebUtil.stopWait();
div.style.width = "";
var data = "";
if (dataNode != null) {
for ( var i = 0; i < dataNode.childNodes.length; i++)
data += WebUtil.nodeToString(dataNode.childNodes[i]) + "<BR>";
var div = WebUtil.nonConfigShow("result", true);
div.innerHTML = "";
div.innerHTML += data;
div.innerHTML += "<BR>";
}
}
this.getHeaderHTML=function(mode)
{
this.mode = mode;
if(this.mode== "traceroute")
ArciNavList.setActive('TR');
else
ArciNavList.setActive('TP');
var headertext = (this.mode == "traceroute")?"Traceroute":"TracePath";
var ipTypeLabel = (this.mode == "traceroute")?"Ip Address":"IPv6 Address";
this.htmltext="<h2 class='sectiontitle'> <em> Network > </em> "+ headertext+"</h2>";
this.htmltext+="<tr align='left'> <DIV class='genericcontainer' ></tr>";
this.htmltext+="<table class='datatable' cellspacing=0 cellpadding=10 > " ;
this.htmltext+=" <tr align='left'><td class=labelcell>"+ipTypeLabel+"</td> <td><input type=text name='ipaddress' size='20'>  </td></tr>" ;
if(this.mode == "traceroute")
this.htmltext+=" <tr align='left'><td class=labelcell>Source </td> <td><input type=text name='traceroutesource' size='20'>  </td></tr>"
this.htmltext+="</tbody></table></div>";
if(this.mode == "traceroute"){
this.htmltext+="<div align='center'> <input type='button' value='Trace' id='starttr' class='button' onClick='Traceroute.traceRouteWithSrc()'></div>";
this.htmltext+="<DIV class='genericcontainer' align='left' id='result'></div>";
}else{
this.htmltext+="<div align='center'> <input type='button' value='Trace' id='starttr' class='button' onClick='Traceroute.traceAddr()'>&nbsp;&nbsp;&nbsp;"
this.htmltext += "<input type='button' value='Stop Tracing' id='stoptr' class='button' onClick='Traceroute.traceStop()' disabled></div> ";
this.htmltext+="<DIV class='genericcontainer' align='left' id='results'></div>";
}
var vm = WebUtil.show ('displayArea', true);
vm.innerHTML=this.htmltext;
WebUtil.stopWait();
}
}
Traceroute = new Traceroute();
function AaaTestServer() {
this.getRadiusServerList = function() {
var xDoc = WebUtil.execXml( WebUtil.execCommandContextXml + "?show aaa authentication-server all" );
var htmlStr = "";
var dataNode = null;
if( xDoc != null )
dataNode = WebUtil.getResult( xDoc );
if( WebUtil.isError( dataNode ) ) {
slert( "Error getting information: " + WebUtil.isError( dataNode ) );
return;
}
htmlStr = "<select name='authServerName'>";
var result = dataNode.getElementsByTagName('r');
for( var n = 0; n < result.length; n++ ) {
var authServer = result[n].childNodes[0].childNodes[0].nodeValue;
var srvType    = result[n].childNodes[1].childNodes[0].nodeValue;
var fqdn       = result[n].childNodes[2].childNodes[0].nodeValue;
var ipAddr     = result[n].childNodes[3].childNodes[0].nodeValue;
if (fqdn != "n/a" && fqdn != "none") {
htmlStr += "<option value='" + authServer + "' >"+authServer + " (Hostname: "+fqdn+" - " + srvType +")</option>";
} else {
htmlStr += "<option value='" + authServer + "' >"+authServer + " (IP Address: "+ipAddr+" - " + srvType +")</option>";
}
}
htmlStr += "</select>";
return htmlStr;
}
this.getHeaderHTML = function() {
ArciNavList.setActive('AAA');
var vm = WebUtil.show ('displayArea', true);
var htmlStr = "";
htmlStr = "<h2 class='sectiontitle'><em> Network > </em> AAA Test Server</h2>";
htmlStr += "<tr align='left'> <DIV class='genericcontainer' ></tr>";
htmlStr += "<table class='datatable'><tbody>";
htmlStr += "<tr><td class='labelcell'>Server Name</td><td>";
htmlStr += this.getRadiusServerList();
htmlStr += "</td></tr>";
htmlStr += "<tr><td class='labelcell'>Authentication method</td><td>";
htmlStr += "<label id='method1'><input type='radio' class='radiocheckbox' name='method' value='mschapv2' checked />MSCHAPv2</label>&nbsp;";
htmlStr += "<label id='method2'><input type='radio' class='radiocheckbox' name='method' value='pap' />PAP</label>";
htmlStr += "</td></tr>";
htmlStr += "<tr><td class='labelcell'>Username</td><td><input type='text' name='username' /></td></tr>";
htmlStr += "<tr><td class='labelcell'>Password</td><td><input type='password' name='passwd' /></td></tr>";
htmlStr += "</tbody></table></div>";
htmlStr += "<div align='center'><input type='button' class='button' name='aaaTestServer' value='Begin Test'";
htmlStr += " onClick='AaaTestServer.waitDisplay()' /></div>";
htmlStr += "<div id='results' class='genericcontainer'></div>";
vm.innerHTML = htmlStr;
WebUtil.sortOptions(document.getElementsByName("authServerName")[0]);
}
this.validate = function() {
var authServer = document.getElementsByName( 'authServerName' )[0];
var username = document.getElementsByName( 'username' )[0];
var passwd   = document.getElementsByName( 'passwd' )[0];
if( authServer.value == "" || authServer.value == null ) {
alert( "Authentication Server is not selected." );
return false;
}
if( WebUtil.trimString( username.value ) == "" || WebUtil.trimString( username.value ) == null) {
alert( "Username can not be empty." );
username.select();
return false;
}
if (WebUtil.checkInvalidPasswd(passwd)) {
return false;
}
if( WebUtil.trimString( passwd.value ) == "" || WebUtil.trimString( passwd.value ) == null) {
alert( "Password can not be empty." );
passwd.select();
return false;
}
return true;
}
this.constructCmds = function() {
var authServer = document.getElementsByName( 'authServerName' )[0];
var method     = document.getElementsByName( 'method' );
var username   = document.getElementsByName( 'username' )[0];
var passwd     = document.getElementsByName( 'passwd' )[0];
var command    = "exit $ aaa test-server ";
command        += (method[0].checked ? method[0].value : method[1].value);
command        += " \"" + authServer.value + "\" \"" + username.value;
command        += "\" \"" + WebUtil.fixpasswdCMD(passwd.value) + "\"";
command        += " verbose";
return command;
}
this.waitDisplay = function() {
var vm   = WebUtil.show( 'results', true );
vm.innerHTML = "<font color='blue'>Please wait...</font>";
setTimeout( "AaaTestServer.runTestServer()", 500 );
}
this.runTestServer = function() {
var vm   = WebUtil.show( 'results', true );
if( this.validate() ) {
var cmd  = this.constructCmds();
var xDoc = WebUtil.execXml( WebUtil.execCommandContextXml + "?" + cmd );
var dataNode = null;
var result   = "";
var dispStr  = "";
var tabelResponse = [],
tabelResponseThLen = 0,
th = "",
i,
tabelResponseRow,
tabelResponseRowLen,
tr,
tabelResponseTrLen,
nodeStr,
nodeStrArray=[];
if( xDoc != null ) {
dataNode = WebUtil.getResult( xDoc );
tabelResponse = WebUtil.parseCliTable(xDoc);
}
if( WebUtil.isError( dataNode ) ) {
vm.innerHTML = "<font color='red'>Error: " + WebUtil.isError( dataNode ) + "</font>";
return;
}
result = dataNode.getElementsByTagName('data');
if( result.length ) {
if( result.length ) {
nodeStr = result[0].childNodes[0].nodeValue;
dispStr = "<p><font color='";
dispStr += ( (nodeStr.toLowerCase()).match("successful") != null ) ? "green'>" : "red'>";
dispStr += nodeStr + "</font></p>";
if (result[1] && result[1].childNodes[0]) {
dispStr += "<div class='containerheader'>";
nodeStr = result[1].childNodes[0].nodeValue;
nodeStrArray = nodeStr.split(":");
dispStr += "<b>"+nodeStrArray[0]+"</b>:"+nodeStrArray[1]+"</div>";
}
var tabelResponseLength=tabelResponse.length;
for(var cn=0;cn<tabelResponseLength;cn++)
{
if(tabelResponse[cn]) {
dispStr += "<div class='containerheader'><h3>"+tabelResponse[cn].name+"</h3></div>";
dispStr += "<div id='tableHeadDiv"+cn+"' class='genericcontainer' style='overflow-y: visible;'>" +
"         <table id='aaaResponseContentTable"+cn+"' class='datatable zebrastrip tableHead'>" +
"         <tbody><tr>";
th = tabelResponse[cn].th;
tabelResponseThLen = th.length;
for ( var i = 0; i < tabelResponseThLen; i++) {
dispStr += "<th>"+th[i]+"</th>";
}
dispStr += "</tr>";
tabelResponseRow = tabelResponse[cn].rows;
tabelResponseRowLen = tabelResponseRow.length;
for (i = 0; i < tabelResponseRowLen; i++) {
dispStr += "<tr>";
tr = tabelResponseRow[i];
tabelResponseTrLen = tr.length;
for (j = 0; j < tabelResponseTrLen; j++) {
dispStr += "<td>"+tr[j]+"</td>";
}
dispStr += "</tr>";
}
}
dispStr += "</tbody></table></div></br</br></br>";
}
}
}
vm.innerHTML = dispStr;
} else
vm.innerHTML = "";
}
}
AaaTestServer = new AaaTestServer();
function APRcvdCfg()
{
this.htmltext=null;
this.refresher = null;
this.reset = function()
{
div = WebUtil.nonConfigShow("results", true);
div.innerHTML = "";
div = WebUtil.nonConfigShow("results", false);
WebUtil.nonConfigShow("results", true);
}
this.getCfg = function()
{
var macRegExp = new RegExp("^[0-9A-Fa-f]{2}:[0-9A-Fa-f]{2}:[0-9A-Fa-f]{2}:[0-9A-Fa-f]{2}:[0-9A-Fa-f]{2}:[0-9A-Fa-f]{2}$");
var vm = document.getElementsByName('RCInput')[0];
var rcValue = vm.value;
rcValue = JsspCore.trim(rcValue);
var evm = document.getElementsByName('essid')[0];
var essid = evm.value;
if (essid == null)
{
essid = "";
}
else
{
essid = JsspCore.trim(essid);
}
switch(this.RCRadioType){
case "ip-addr":
if (rcValue == null || "" == rcValue || WebUtil.validateIP(rcValue) != "")
{
alert("Please enter a valid IP address");
this.reset();
vm.select();
return;
}
if (rcValue.match("0.0.0.0"))
{
alert("Please enter a non-zero address");
this.reset();
vm.select();
return;
}
break;
case "ip6-addr":
if (rcValue == null || "" == rcValue || WebUtil.validateIPv6(rcValue) != "")
{
alert("Please enter a valid IPv6 address");
this.reset();
vm.select();
return;
}
if (rcValue.match("0:0"))
{
alert("Please enter a non-zero address");
this.reset();
vm.select();
return;
}
break;
case "ap-name":
if (rcValue == null)
{
alert("Please enter AP Name");
this.reset();
vm.select();
return;
}
break;
case "bssid":
if (rcValue == null)
{
alert("Please enter BSSID");
this.reset();
vm.select();
return;
}
if(!rcValue.match(macRegExp)) {
alert("Please enter a valid BSSID.");
this.reset();
vm.select();
return;
}
break;
}
this.reset();
var command = "show ap debug received-config "+this.RCRadioType+" " + rcValue;
if (essid != '' && essid != null)
{
command += " essid " + essid;
}
xDoc = WebUtil.execXml (WebUtil.execCommandContextXml + "?" + command);
var dataNode =  WebUtil.getResult(xDoc);
if (dataNode != null)
{
if (WebUtil.isError (dataNode))
{
alert ("Error retrieving configuration ..."+WebUtil.isError(dataNode));
return;
}
var div = WebUtil.nonConfigShow("results", true);
var tbl = WebUtil.parseCliTable(xDoc);
var s = "";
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
if(tbl[k].rows[i][j-1]=="ESSID"){
var strSSID = WebUtil.parseESSIDwithSpaces(JsspCore.trim(tbl[k].rows[i][j]));
s += "<td>" + strSSID + "</td>";
} else {
s += "<td>" + tbl[k].rows[i][j] + "</td>";
}
}
}
s += "</tr>";
}
s += "<tr></tr>";
s += "</tbody>";
s += "</table>";
s +="</div>";
}
div.innerHTML += s;
div = WebUtil.nonConfigShow("results", false);
WebUtil.nonConfigShow("results", true);
}
}
this.RCRadioType = "ip-addr";
this.RCRadioTypeLable = "IPv4 Address";
this.RCRadioClicked = function(type){
switch(type){
case 1:
this.RCRadioType = "ap-name";
this.RCRadioTypeLable = "AP Name";
break;
case 2:
this.RCRadioType = "bssid";
this.RCRadioTypeLable = "BSSID";
break;
case 3:
this.RCRadioType = "ip-addr";
this.RCRadioTypeLable = "IPv4 Address";
break;
case 4:
this.RCRadioType = "ip6-addr";
this.RCRadioTypeLable = "IPv6 Address";
break;
}
document.getElementById("RCRadioTypeLable").innerHTML = this.RCRadioTypeLable;
}
this.getHeaderHTML=function()
{
ArciNavList.setActive('RC');
this.htmltext="<h2 class='sectiontitle'> <em> Access Point > </em> Received Configuration</h2>";
this.htmltext+="<tr align='left'> <DIV class='genericcontainer' ></tr>";
this.htmltext+="<table class='datatable' cellspacing=0 cellpadding=10 > " ;
this.htmltext+=" <tr align='left'><td class=labelcell>Received AP Configuration by :</td><td><input type='radio' name='RCInfoType' onclick='APRcvdCfg.RCRadioClicked(1)'/>AP Name<input type = 'radio' name = 'RCInfoType' onclick='APRcvdCfg.RCRadioClicked(2)' />BSSID<input type = 'radio' name = 'RCInfoType' onclick='APRcvdCfg.RCRadioClicked(3)' checked />IPv4 Address<input type = 'radio' name = 'RCInfoType' onclick='APRcvdCfg.RCRadioClicked(4)' />IPv6 Address  </td></tr>" ;
this.htmltext+=" <tr align='left'><td class=labelcell><label id='RCRadioTypeLable'>IPv4 Addres</label> </td> <td><input type=text name='RCInput' size='20'>  </td></tr>" ;
this.htmltext+=" <tr align='left'><td class=labelcell>ESSID (optional) </td> <td><input type=text name='essid' maxlength='32' size='32'>  </td></tr>" ;
this.htmltext+="</tbody></table></div></div><p> </P>";
this.htmltext+="<div align='center'> <input type='button' value='Show Configuration' name='upgrade' class='button' onClick='APRcvdCfg.getCfg()' ></div> ";
this.htmltext+="<DIV class='genericcontainer' align='left' id='results'></div>";
var vm = WebUtil.show ('displayArea', true);
vm.innerHTML=this.htmltext;
WebUtil.stopWait();
}
}
APRcvdCfg=new APRcvdCfg();
function APLog()
{
this.htmltext=null;
this.refresher = null;
this.reset = function()
{
div = WebUtil.nonConfigShow("results", true);
div.innerHTML = "";
div = WebUtil.nonConfigShow("results", false);
WebUtil.nonConfigShow("results", true);
}
this.getLogNode = function( ipaddr, type ) {
var cmd = "show ap debug log "+ type + " " + ipaddr;
var xDoc = WebUtil.execXml( WebUtil.execCommandContextXml+"?"+cmd);
var dataNode = (xDoc) ? WebUtil.getResult(xDoc) : null;
if( WebUtil.isError(dataNode) ) {
alert( WebUtil.isError(dataNode));
return;
}
return dataNode;
}
this.getLogObj = function( ipaddr, logType ) {
var dataObj = new Array();
var countPage = 0;
var node = this.getLogNode(ipaddr, logType);
var data = (node) ? node.getElementsByTagName("data") : new Array();
for(var i=0; i<data.length; i++ ) {
var dLen = dataObj.length;
dataObj[dLen] = data[i].hasChildNodes() ? data[i].childNodes[0].nodeValue : "";
}
return dataObj;
}
this.getLog = function()
{
var macRegExp = new RegExp("^[0-9A-Fa-f]{2}:[0-9A-Fa-f]{2}:[0-9A-Fa-f]{2}:[0-9A-Fa-f]{2}:[0-9A-Fa-f]{2}:[0-9A-Fa-f]{2}$");
var resVm  = WebUtil.nonConfigShow("results", true);
var lType  = document.getElementsByName("log_type");
var uInput = document.getElementsByName('u_input')[0];
for(var i=0; i<lType.length; i++)
if(lType[i].checked) break;
var logType = lType[i].value;
switch(logType) {
case "ap-name":
if(!JsspCore.trim(uInput.value)) {
alert("Please enter a valid AP Name.");
uInput.select();
return;
}
break;
case "bssid":
if(!uInput.value.match(macRegExp)) {
alert("Please enter a valid BSSID.");
uInput.select();
return;
}
break;
case "ip-addr":
if(JsspCore.trim(WebUtil.validateIP(uInput.value))) {
alert("Please enter a valid IP Address.");
uInput.select();
return;
}
break;
default:
break;
}
this.reset();
var dArray = this.getLogObj(uInput.value, logType);
var str = "";
for(var x=0; x<dArray.length; x++ )
str += dArray[x] + "<br />";
resVm.innerHTML = str;
}
this.getHeaderHTML=function()
{
ArciNavList.setActive('DL');
this.htmltext="<h2 class='sectiontitle'> <em> Access Point > </em> Debug Log</h2>";
this.htmltext+="<table class='datatable' cellspacing=0 cellpadding=10 > " ;
this.htmltext+="<tr><td class='labelcell'>Debug Log by:</td>";
this.htmltext+="<td><label id='log-ap-name'><input type='radio' class='radiocheckbox' name='log_type' value='ap-name' />AP Name</label>";
this.htmltext+="&nbsp;&nbsp;<label id='log-bssid'><input type='radio' class='radiocheckbox' name='log_type' value='bssid' />BSSID</label>";
this.htmltext+="&nbsp;&nbsp;<label id='log-ip-addr'><input type='radio' class='radiocheckbox' name='log_type' value='ip-addr' checked />IP Address</label></td></tr>";
this.htmltext+=" <tr align='left'><td class=labelcell>Input </td> <td><input type=text name='u_input' size='20'>  </td></tr>" ;
this.htmltext+="</tbody></table></div></div><p> </P>";
this.htmltext+="<div align='center'> <input type='button' value='Show Debug Log' name='upgrade' class='button' onClick='APLog.getLog()' ></div> ";
this.htmltext+="<DIV class='genericcontainer' align='left' id='results'></div>";
var vm = WebUtil.show ('displayArea', true);
vm.innerHTML=this.htmltext;
WebUtil.stopWait();
}
}
APLog=new APLog();
function ApTechSupport() {
this.createReport = function() {
var isMeshAvail = this.checkMeshAvail(document.getElementsByName("ap-name")[0], true);
var mesh_report = document.getElementsByName("mesh-report")[0].checked;
var apname  = document.getElementsByName("ap-name")[0];
var fname   = document.getElementsByName("ats_filename")[0];
var f = document.getElementById("event-export-form");
var vm      = WebUtil.show ('result', true);
if(apname.value == ""){
alert("Please select AP Name");
apname.focus();
WebUtil.stopWait();
return;
}
if(!JsspCore.trim(fname.value) || !fname.value.match(new RegExp("^([a-zA-Z0-9][a-zA-Z0-9\-\.\_]*)$"))) {
alert("Please enter a valid filename.");
fname.select();
WebUtil.stopWait();
return;
}
var cmd = "show ap "+((isMeshAvail && mesh_report) ? "mesh " : "")+"tech-support ap-name \""+apname.value+"\" "+fname.value+"";
f.elements["operand"].value = fname.value;
$.ajax({
type: 'GET',
url: WebUtil.execFPCliCommandXml+"?"+cmd,
async: true,
timeout: 90000,
success: function(xDoc) {
WebUtil.stopWait();
var dataNode = (xDoc) ? WebUtil.getResult(xDoc) : null;
if(WebUtil.isError(dataNode)) {
vm.innerHTML = "<font color='red'>"+WebUtil.isError(dataNode)+"</font>";
return;
}
vm.innerHTML = "<font color='blue'>Report is saved successfully.</font>";
},
error: function(data) {
WebUtil.stopWait();
vm.innerHTML = "<font color='red'>Unable to save report</font>";
}
});
}
this.viewReport = function(m) {
var mode    = (m) ? m : "";
var f = document.getElementById("event-export-form");
if(mode == "download")
f.target = "";
else
f.target = "_blank";
if(!JsspCore.trim(f.elements["operand"].value)) {
alert("No report has been run; Please run a report before viewing.");
document.getElementsByName("ats_filename")[0].select();
WebUtil.stopWait();
return;
}
f.elements["operand2"].value = mode;
f.submit();
}
this.copyReport = function() {
var f = document.getElementById("event-export-form");
var u_fname = f.elements["operand"].value;
if(!JsspCore.trim(u_fname)) {
alert("No report has been run; Please run a report before viewing.");
document.getElementsByName("ats_filename")[0].select();
return;
}
var redirect_url = "/screens/switch/switch_action.html?mode=copyfile&file="+u_fname;
location.href=redirect_url;
}
this.getHeaderHTML = function() {
ArciNavList.setActive("ATS");
var aplist = ApUtil.getApTable();
var str = "";
str = "<h2 class='sectiontitle'><em>Access Point ></em> Technical Support</h2>";
str += "<table class='datatable'><tbody>";
str += "<tr><td class='labelcell'>AP Name</td>";
str += "<td><select name='ap-name' onChange='APTechSupport.checkMeshAvail(this)'>";
for(var i=0; i<aplist.length; i++) {
str += "<option value='"+aplist[i].name+"'>"+aplist[i].name+"</option>";
}
str += "</select></td></tr>";
str += "<tr><td class='labelcell'>Output File (stored in /flash/config)</td>";
str += "<td><input type='text' name='ats_filename' /></td></tr>";
str += "<tr><td class='labelcell'>Mesh Report</td><td>";
str += "<label id='ymr'><input type='radio' class='radiocheckbox' name='mesh-report' />Yes</label>&nbsp;";
str += "<label id='nmr'><input type='radio' class='radiocheckbox' name='mesh-report' checked />No</label></td></tr>";
str += "</tbody></table><p>  </p>";
str += Tech.addDummyExportForm("ap-tech-support", "ap-tech-support.txt");
str += "<div align='center'><input type='button' class='button' value='Create Report File' onClick='WebUtil.startWait(\"APTechSupport.createReport()\", true)' />&nbsp;&nbsp;&nbsp;";
str += "<input type='button' class='button' value='View Report' onClick='APTechSupport.viewReport()' />&nbsp;&nbsp;&nbsp;";
str += "<input type='button' class='button' value='Download Report' onClick='APTechSupport.viewReport(\"download\")' />&nbsp;&nbsp;&nbsp;";
str += "<input type='button' class='button' value='Copy Report' onClick='APTechSupport.copyReport()' /></div>";
str += "<div align='left' id='result'></div>";
var vm = WebUtil.show ('displayArea', true);
vm.innerHTML = str;
WebUtil.sortOptions(document.getElementsByName("ap-name")[0]);
this.checkMeshAvail(document.getElementsByName("ap-name")[0]);
}
this.checkMeshAvail = function(s, r) {
if(s.options.length != 0) {
var apname = s.options[s.selectedIndex].value;
var apObj = ApUtil.searchListFor("name", apname);
try {
for(var i=0; i<apObj.length; i++) {
if(apObj[i].name == apname) {
var isMeshAp = (apObj[i].flags.match("M") != null);
break;
}
}
} catch(e) { alert(e); }
}
if(!r) {
var mesh_report = document.getElementsByName("mesh-report");
mesh_report[0].disabled = !isMeshAp;
mesh_report[1].disabled = !isMeshAp;
}
return isMeshAp;
}
}
APTechSupport = new ApTechSupport();
function APStatus()
{
this.htmltext=null;
this.refresher = null;
this.reset = function()
{
div = WebUtil.nonConfigShow("results", true);
div.innerHTML = "";
div = WebUtil.nonConfigShow("results", false);
WebUtil.nonConfigShow("results", true);
}
this.getOption = function(options)
{
if(options[0].checked)
return "AP Name";
else if(options[1].checked)
return "BSSID";
else if(options[2].checked)
return "IPv4 Address";
else if(options[3].checked)
return "IPv6 Address";
}
this.onChangeOptions = function(){
document.getElementsByName('details')[0].value = "";
document.getElementById('detailsLbl').innerHTML = this.getOption(document.getElementsByName('apDetails'));
}
this.startWait = function() {
document.body.style.cursor = "wait";
var vm = document.getElementById("status");
if(vm) vm.innerHTML = "<img src='/images/busy.gif' border='0'>&nbsp;Please Wait...";
}
this.stopWait = function() {
var vm = document.getElementById("status");
if(vm) vm.innerHTML = "";
document.body.style.cursor = "default";
}
this.getStatus = function()
{
APStatus.startWait();
var option = this.getOption(document.getElementsByName('apDetails'));
var vm = document.getElementsByName('details')[0];
var details = vm.value;
details = JsspCore.trim(details);
if(option == "IPv4 Address"){
if(details == null){
alert("Please enter a valid IP4 address");
return;
}
else if(details != null && WebUtil.validateIPv4(details) != ""){
alert("Please enter a valid IP4 address");
return;
}
else if (details.match("0.0.0.0"))
{
alert("Please enter a non-zero address");
return;
}
else
{
var cmdText = "ip-addr ";
}
}
else if(option == "IPv6 Address"){
if(details == null){
alert("Please enter a valid IP6 address");
return;
}
else if(details != null && WebUtil.validateIPv6(details) != ""){
alert("Please enter a valid IP6 address");
return;
}
else
{
var cmdText = "ip6-addr ";
}
}
else if(option == "AP Name" || option == "BSSID"){
if(details == "" || details == null ){
return;
}
else{
var cmdText = (option == "AP Name")?"ap-name ":"bssid ";
}
}
this.reset();
var command = "show ap debug system-status "+cmdText+ details;
$.ajax({
type: 'GET',
url: WebUtil.execCommandContextXml+"?"+command,
async: true,
timeout: 90000,
success: function(xDoc) {
var dataNode = (xDoc) ? WebUtil.getResult(xDoc) : null;
if (dataNode != null)
{
if (WebUtil.isError (dataNode))
{
alert ("Error retrieving status ..."+WebUtil.isError(dataNode));
APStatus.stopWait();
return;
}
APStatus.stopWait();
var div = WebUtil.nonConfigShow("results", true);
var tbl = WebUtil.parseCliTable(xDoc);
var data = xDoc.getElementsByTagName("data");
var no_cols=-1, divs_a = new Array();
var s = "";
s += "<div class='genericcontainer' align='left'>";
for (k = 0; k < tbl.length; k++)
{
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
if(no_cols < 0 && tbl[k].name == "MTU Discovery") {
no_cols = tbl[k].rows[i].length;
}
s += "<tr>";
for (var j = 0; j < tbl[k].rows[i].length; j++)
{
if (j == 0 && tbl[k].rows[i].length > 1 && tbl[k].name != "Kernel slab statistics") {
s += "<td class='labelcell'>" + tbl[k].rows[i][j] + "</td>";
} else {
s += "<td>" + tbl[k].rows[i][j].replace(/</g, "&lt;").replace(/>/g, "&gt;") + "</td>";
}
}
s += "</tr>";
}
if(tbl[k].name == "MTU Discovery") {
s += "<tr><td colspan='"+no_cols;
s += "'><div id='"+tbl[k].name+"'></div></td></tr>";
divs_a.push(tbl[k].name);
} else {
s += "<tr></tr>";
}
s += "</tbody>";
s += "</table>";
}
s += "<br /><table class='datatable'><tbody>";
var flag = false, tmpdata=new Array();
for(var m=0; m<data.length; m++) {
var child_str = data[m].hasChildNodes() ? data[m].firstChild.nodeValue : "";
if(child_str.match("Switch MTU") || flag) {
flag = true;
if(child_str.length) {
tmpdata.push(child_str);
} else {
flag = false;
}
}
if(child_str.indexOf("aruba000  IEEE 802.11a  ESSID:")!= -1 || child_str.indexOf("aruba100  IEEE 802.11g  ESSID:")!= -1) {
var tmpStr = child_str.split(":");
var strSSID = WebUtil.parseESSIDwithSpaces(JsspCore.trim(tmpStr[1]));
child_str = tmpStr[0] + ":" + strSSID;
}
if(!child_str.length || flag) continue;
s += "<tr>";
s += "<td>"+child_str+"</td>";
s += "</tr>";
}
s += "</tbody></table>";
s +="</div>";
div.innerHTML += s;
div = WebUtil.nonConfigShow("results", false);
WebUtil.nonConfigShow("results", true);
if(tmpdata.length > 0) {
var vm = document.getElementById(divs_a[0]);
if(vm) {
var tmpstr = tmpdata.join("<br />");
vm.innerHTML = tmpstr;
}
}
}
},
error: function(data) {
alert("Error retrieving status ...Device did not respond, please make sure the AM or AP IP is valid by issuing 'show ap bss-table'");
APStatus.stopWait();
}
});
}
this.getHeaderHTML=function()
{
ArciNavList.setActive('SS');
this.htmltext="<h2 class='sectiontitle'> <em> Access Point > </em> System Status</h2>";
this.htmltext+="<tr align='left'> <DIV class='genericcontainer' ></tr>";
this.htmltext+="<table class='datatable' cellspacing=0 cellpadding=10 > " ;
this.htmltext+=" <tr align='left'><td class=labelcell>Debug AP system status by</td><td><input type='radio' class='radiocheckbox' tyle ='margin-left: 5px' name='apDetails' onClick='APStatus.onChangeOptions();'/><span id='apName' style = 'position:relative;top:-3px'>AP Name</span>&nbsp;<input type='radio' class='radiocheckbox' name='apDetails'  onClick='APStatus.onChangeOptions();'/><span id='bssid' style = 'position:relative;top:-3px'>BSSID</span>&nbsp;<input type='radio' class='radiocheckbox' name='apDetails'  onClick='APStatus.onChangeOptions();' checked /><span id='ipv4address' style = 'position:relative;top:-3px'>IPv4 Address</span>&nbsp;<input type='radio' class='radiocheckbox' name='apDetails' onClick='APStatus.onChangeOptions();'/><span id='ipv6address' style = 'position:relative;top:-3px'>IPv6 Address</span> </td> </tr><tr><td class=labelcell><label id='detailsLbl'>IPv4 Address</label></td><td><input type=text name='details' size='20' style ='margin-left: 8px'>  </td></tr>" ;
this.htmltext+="<tr><td></td><td><div style ='padding-top:6px;margin-left: 8px'> <input type='button' value='Show Status' name='upgrade' class='button' onClick='APStatus.getStatus()' xonClick='WebUtil.startWait(\"APStatus.getStatus()()\",false)' ></div> </td></tr>";
this.htmltext+="</tbody></table></div></div><p> </P>";
this.htmltext+="<div id = 'status'></div><DIV class='genericcontainer' align='left' id='results'></div>";
var vm = WebUtil.show ('displayArea', true);
vm.innerHTML=this.htmltext;
WebUtil.stopWait();
}
}
APStatus=new APStatus();
function APWeb()
{
this.htmltext=null;
this.refresher = null;
this.getWeb = function()
{
var vm = document.getElementsByName('ipaddress')[0];
var ip = vm.value;
ip = JsspCore.trim(ip);
if (ip == null || "" == ip || WebUtil.validateIP(ip) != "")
{
alert("Please enter a valid IP address");
return;
}
if (ip.match("0.0.0.0"))
{
alert("Please enter a non-zero address");
return;
}
location.href = "http://" + ip + "/index.cgi"
}
this.getHeaderHTML=function()
{
ArciNavList.setActive('WD');
this.htmltext="<h2 class='sectiontitle'> <em> Access Point > </em> Web Diagnostics</h2>";
this.htmltext+="<tr align='left'> <DIV class='genericcontainer' ></tr>";
this.htmltext+="<table class='datatable' cellspacing=0 cellpadding=10 > " ;
this.htmltext+="<tr align='left'><td colspan='2'><font color='red'>NOTE: Only Applicable for Remote AP</font></td></tr>";
this.htmltext+=" <tr align='left'><td class=labelcell>IP Address (web server available only during AP bootstrap)</td> <td><input type=text name='ipaddress' size='20'>  </td></tr>" ;
this.htmltext+="</tbody></table></div></div><p> </P>";
this.htmltext+="<div align='center'> <input type='button' value='Link to AP Web Server' name='upgrade' class='button' onClick='APWeb.getWeb()' ></div> ";
this.htmltext+="<DIV class='genericcontainer' align='left' id='results'></div>";
var vm = WebUtil.show ('displayArea', true);
vm.innerHTML=this.htmltext;
WebUtil.stopWait();
}
}
APWeb=new APWeb();
function APStats()
{
this.htmltext=null;
this.refresher = null;
this.reset = function()
{
div = WebUtil.nonConfigShow("results", true);
div.innerHTML = "";
div = WebUtil.nonConfigShow("results", false);
WebUtil.nonConfigShow("results", true);
}
this.getStats = function()
{
var inputTypeMode = document.getElementsByName('inputTypeMode');
var vm = document.getElementsByName('ipaddress')[0];
var rtype = document.getElementsByName('radioType');
var amode = document.getElementsByName('advanceCheck')[0];
var counter = 0;
var icounter = 0;
var commands = "";
var ip =vm.value;
ip = JsspCore.trim(ip);
while( icounter < inputTypeMode.length && !inputTypeMode[icounter].checked ){
icounter += 1;
}
var inputType="";
if(icounter === 0){
inputType = "ap-name";
if(ip == ""){
alert("AP Name cant be blank");
return;
}
}
if(icounter === 1){
inputType = "ip-addr"
if (ip == null || "" == ip || WebUtil.validateIP(ip) != ""){
alert("Please enter a valid IP address");
return;
}
if (ip.match("0.0.0.0")) {
alert("Please enter a non-zero IP address");
return;
}
}
if(icounter === 2){
inputType="ip6-addr";
if (ip == null || "" == ip || WebUtil.validateIPv6(ip) != ""){
alert("Please enter a valid IPv6 address");
return;
}
if (ip.match("0.0.0.0")) {
alert("Please enter a non-zero IPv6 address");
return;
}
}
while( counter < rtype.length && !rtype[counter].checked ){
counter += 1;
}
this.reset();
command = "show ap debug radio-stats "+inputType+" " + ip;
command += " radio " + rtype[counter].value;
command += (amode.checked) ? " advanced" : "";
xDoc = WebUtil.execXml (WebUtil.execCommandContextXml + "?" + command);
if(!xDoc){
switch(icounter){
case 0:
alert("No AP found with this IP Name "+"' "+ip+" '");
break;
case 1:
alert("No AP found with this IPv4 Address "+"' "+ip+" '");
break;
case 2:
alert("No AP found with this IPv6 Address "+"' "+ip+" '");
break;
}
return;
}
var dataNode =  WebUtil.getResult(xDoc);
var dNode    = dataNode.getElementsByTagName('data');
if (dataNode != null && !dNode.length ){
var s = "";
var div = WebUtil.nonConfigShow("results", true);
if (WebUtil.isError (dataNode))
{
s = "<font color='red'>Error retrieving statistics... "+ WebUtil.isError(dataNode)+"</font>";
div.innerHTML = s;
return;
}
var tbl = WebUtil.parseCliTable(xDoc);
if( tbl != "" ) {
s += "<div class='genericcontainer' align='left'>";
if (tbl[0].name != null) {
s += "<div class='genericcontainer' align='left'><h3>" +
tbl[0].name + "</h3></div>";
}
s += "<table class='datatable'";
if (tbl[0].name != null)
{
s += "name='" + tbl[0].name + "'";
}
s += "><tbody>";
s += "<tr>";
for (var j = 0; j < tbl[0].th.length; j++)
{
s += "<th>" + tbl[0].th[j] + "</th>";
}
s += "</tr>";
for (var i = 0; i < tbl[0].rows.length; i++)
{
s += "<tr>";
for (var j = 0; j < tbl[0].rows[i].length; j++)
{
if (j == 0) {
s += "<td class='labelcell'>" + tbl[0].rows[i][j] + "</td>";
} else {
s += "<td>" + tbl[0].rows[i][j] + "</td>";
}
}
s += "</tr>";
}
s += "</tbody>";
s += "</table>";
s += "</div>";
} else {
s = "<font color='red'>No statistics found.</font>";
}
div.innerHTML += s;
div = WebUtil.nonConfigShow("results", false);
WebUtil.nonConfigShow("results", true);
} else {
var div = WebUtil.show("results", true);
var str = "";
str = "<font color='red'>";
str += dNode[0].attributes[0].nodeValue + ": <b>" + dNode[0].childNodes[0].nodeValue + "</b>";
str += "</font>";
div.innerHTML = str;
}
}
this.getHeaderHTML=function()
{
ArciNavList.setActive('DS');
this.htmltext = "<h2 class='sectiontitle'> <em> Access Point > </em> Detailed Statistics</h2>";
this.htmltext += "<tr align='left'> <DIV class='genericcontainer' ></tr>";
this.htmltext += "<table class='datatable' cellspacing=2 cellpadding=10><tr align='left'><td class=labelcell>Statistics log by:</td><td>";
this.htmltext += "<input type='radio' class='radiocheckbox' name='inputTypeMode' value='apName' checked />AP Name";
this.htmltext += "<input type='radio' class='radiocheckbox' name='inputTypeMode' value='ipAddr' />IPv4 Address";
this.htmltext += "<input type='radio' class='radiocheckbox' name='inputTypeMode' value='ip6Addr' />IPv6 Address</td></tr>";
this.htmltext += "<tr align='left'><td class=labelcell>Input</td><td><input type=text name='ipaddress'></td> </tr></table>";
this.htmltext+= "<table class='datatable' cellspacing=0 cellpadding=10 > " ;
this.htmltext+=" <tr align='left'><td class=labelcell>Radio Type</td> <td>";
this.htmltext+="<input type='radio' class'radiocheckbox' name='radioType' value='0' checked />Radio 0  ";
this.htmltext+="<input type='radio' class='radiocheckbox' name='radioType' value='1' />Radio1";
this.htmltext+="  </td></tr>" ;
this.htmltext+=" <tr align='left'><td class=labelcell>Advance Mode </td> <td><input type='checkbox' class='radiocheckbox'  name='advanceCheck'>  </td></tr>" ;
this.htmltext+="</tbody></table></div></div><p> </P>";
this.htmltext+="<div align='center'> <input type='button' value='Show Statistics' name='upgrade' class='button' onClick='APStats.getStats()' ></div> ";
this.htmltext+="<DIV class='genericcontainer' align='left' id='results'></div>";
var vm = WebUtil.show ('displayArea', true);
vm.innerHTML=this.htmltext;
WebUtil.stopWait();
}
}
APStats=new APStats();
function Tech()
{
this.htmltext=null;
this.refresher = null;
this.reset = function()
{
var div = WebUtil.nonConfigShow("ts-results", false);
var div = WebUtil.nonConfigShow("ts-results", true);
div.innerHTML = "";
div = WebUtil.nonConfigShow("ts-results", false);
div.innerHTML = "";
WebUtil.nonConfigShow("ts-results", true);
}
this.Export = function()
{
var f = document.getElementById("event-export-form");
f.target = "_blank";
this.reset();
if (f.elements["operand"].value == null
|| f.elements["operand"].value == "")
{
alert("No report has been run; please run a report before viewing.");
return;
}
f.elements["operand2"].value = "";
if(f.method=='get')
f.elements["UIDARUBA"].value = WebUtil.getCookie("SESSION");
f.submit();
}
this.Download = function()
{
var f = document.getElementById("event-export-form");
f.target = "";
this.reset();
if (f.elements["operand"].value == null
|| f.elements["operand"].value == "")
{
alert("No report has been run; please run a report before viewing.");
return;
}
f.elements["operand2"].value = "download";
f.submit();
}
this.startWait = function() {
document.body.style.cursor = "wait";
var vm =  document.getElementById("status");
if(vm) vm.innerHTML = "<img src='/images/busy.gif' border='0'>&nbsp;Please Wait...";
}
this.stopWait = function() {
document.body.style.cursor = "default";
var vm = document.getElementById("status");
vm.innerHTML = "";
}
this.getInfo = function()
{
var vm = document.getElementsByName('fname')[0];
var f = document.getElementById("event-export-form");
var fname = vm.value;
if (fname == null || fname == "" || !WebUtil.isValidFileName(fname) ||!JsspCore.trim(fname) || !fname.match(new RegExp("^([a-zA-Z0-9][a-zA-Z0-9\-\.\_]*)$")))
{
alert("Please enter a valid file name.");
this.stopWait();
vm.focus();
return;
}
this.startWait();
this.reset();
var command = "show tech-support " + fname;
f.elements["operand"].value = fname;
f.elements["operand2"].value = "";
var vm = WebUtil.show ('ts-results', true);
WebUtil.nonConfigShow("ts-results", true);
$.ajax({
type: 'GET',
url: WebUtil.execFPCliCommandXml+"?"+command,
async: true,
timeout: 250000,
success: function(xDoc) {
Tech.stopWait();
var dataNode = (xDoc) ? WebUtil.getResult(xDoc) : null;
if(WebUtil.isError(dataNode)) {
alert ("Error running report ..."+WebUtil.isError(dataNode));
Tech.stopWait();
return;
}
vm.innerHTML = "<font color='blue'>Report is saved successfully.</font>";
},
error: function(data) {
Tech.stopWait();
vm.innerHTML = "<font color='red'>Unable to save report</font>";
}
});
}
this.copyFile = function()
{
var vm = document.getElementsByName('fname')[0];
var fname = vm.value;
if (fname == null || fname == "")
{
alert("Please enter a valid file name.");
return;
}
location.href="/screens/switch/switch_action.html?mode=copyfile&file="+fname;
}
this.addDummyExportForm = function(opc, fname)
{
var opcode = (opc) ? opc : "tech-support";
var filename = (fname) ? fname : "tech-support.txt";
var s = "<DIV id='dummy-form'>";
var isEdge = /Edge/.test(navigator.userAgent);
s += "<form id=\"event-export-form\" method=" + ((isEdge && !opc)?"\"GET\"":"\"POST\"");
s += "action=\"/screens/cmnutil/"+filename+"\"";
s += "style=\"display: none\">";
s += "<input type=\"hidden\" name=\"opcode\" value=\""+opcode+"\">";
s += "</input><input type=\"hidden\" name=\"operand\" value=\"\"></input>"
s += "</input><input type=\"hidden\" name=\"operand2\" value=\"\"></input>"
if(isEdge && !opc)
{
s += "</input><input type=\"hidden\" name=\"UIDARUBA\" value=\"\"></input>"
}
s += "</form></div>";
return s;
}
this.getHeaderHTML=function()
{
ArciNavList.setActive('TS');
this.htmltext="<h2 class='sectiontitle'> <em> General > </em> Technical Support</h2>";
this.htmltext+="<tr align='left'> <DIV class='genericcontainer' ></tr>";
this.htmltext+="<table class='datatable' cellspacing=0 cellpadding=10 > " ;
this.htmltext+=" <tr align='left'><td class=labelcell>Output File (stored in /flash/config)</td> <td><input type=text name='fname' size='20' maxlength='20'>  </td></tr>" ;
this.htmltext+="</tbody></table></div></div><p> </P>";
this.htmltext+="<div align='center'> <input type='button' value='Create Report File' name='runrep' class='button' onClick='Tech.getInfo()'>&nbsp&nbsp&nbsp";
this.htmltext+="<input type='button' value='View Report' name='viewrep' class='button' onClick='Tech.Export()'>&nbsp&nbsp&nbsp";
this.htmltext+="<input type='button' value='Download Report' name='viewrep' class='button' onClick='Tech.Download()'>&nbsp&nbsp&nbsp";
this.htmltext+="<input type='button' value='Copy Report' name='copyrep' class='button' onClick='Tech.copyFile()' ></div> ";
this.htmltext+="<DIV id = 'status'></DIV><DIV class='genericcontainer' align='left' id='ts-results'></div>";
this.htmltext += this.addDummyExportForm();
var vm = WebUtil.show ('displayArea', true);
vm.innerHTML=this.htmltext;
WebUtil.stopWait();
}
}
Tech=new Tech();
function facObj(facName,facVal,desc,parent,stype) {
this.facName=facName;
this.facVal=facVal;
this.desc=desc;
this.parent=parent;
this.stype=stype;
this.oval="N/A";
this.nval="N/A";
this.buildCommands = function () {
var cmds=new Array();
if (this.oval!=this.nval) {
if (this.nval=="N/A") {
cmd="no logging level "+this.oval+" ";
} else {
cmd="logging level "+this.nval+" ";
}
if (this.parent!=null)
cmd += this.parent + " subcat ";
cmd += this.facName;
cmds.push(cmd);
}
return cmds;
}
}
function Logging(name)
{
this.name=name;
this.mode=null;
this.loggingserveraddr ="";
this.newloggingserveraddr ="";
this.loggingfacility = "";
this.loggingfacilities = new Array("local0","local1","local2","local3","local4","local5","local6","local7");
this.enumSType = new Array();
this.facilities = new Array();
this.debugfacilities = new Array();
this.dprocesses = new Array();
this.processes = new Array();
this.processes["ap_stm"] = new facObj("ap_stm", 000, "Logging for Station Management on the Access Points Connected to the switch");
this.processes["errorlog"] = new facObj("errorlog", 000, "Logging for System errors or critical information");
this.processes["sapd"] = new facObj("sapd", 000, "Logging for SAPD on the Access Points Connected to the switch");
this.processes["audittrail"] = new facObj("audittrail", 000, "Logging for Audit Trail");
this.subcat = new Array();
this.tbl=null;
this.indent="&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;";
this.selectList = new Array();
this.srvheader=new Array("IP Address", "Category", "Logging Facility");
this.dheader  = new Array("Facility Type", "Value", "Level", "Sub Category", "Process" );
this.nDebug = new Array();
this.sortList = new Array();
this.init = function () {
var xDoc =
WebUtil.execXml("/screens/cmnutil/loginfo.xml");
var dataNode = null;
if (xDoc != null)
{
dataNode = WebUtil.getResult (xDoc);
}
if ( WebUtil.isError(dataNode) != null )
{
alert ("Error getting logging structure information:" +
WebUtil.isError (dataNodels));
return;
}
var buf ="";
for(var i=0; i < dataNode.childNodes.length; i++)
{
if (dataNode.childNodes[i].getAttribute('tn')=="arubaFacilities") {
tableNode = dataNode.childNodes[i];
for (var j=1; j<tableNode.childNodes.length; j++) {
name = tableNode.childNodes[j].childNodes[0].firstChild.nodeValue;
val = tableNode.childNodes[j].childNodes[1].firstChild.nodeValue;
desc = tableNode.childNodes[j].childNodes[3].firstChild.nodeValue;
isT = tableNode.childNodes[j].childNodes[4].firstChild.nodeValue;
isD = tableNode.childNodes[j].childNodes[5].firstChild.nodeValue;
this.processes[name]=new facObj(name,val,desc);
if (isD=="0" && isT=="0") {
this.facilities[name]=new facObj(name,val,desc);
} else if (isD=="1" && isT=="0") {
} else {
this.dprocesses[name]=new facObj(name, val, desc);
}
}
} else if (dataNode.childNodes[i].getAttribute('tn')=="arubaSubCat") {
tableNode = dataNode.childNodes[i];
for (var j=1; j<tableNode.childNodes.length; j++) {
fac = tableNode.childNodes[j].childNodes[0].firstChild.nodeValue;
name = tableNode.childNodes[j].childNodes[1].firstChild.nodeValue;
val = tableNode.childNodes[j].childNodes[2].firstChild.nodeValue;
desc = tableNode.childNodes[j].childNodes[3].firstChild.nodeValue;
facName = "";
for (k in this.facilities) {
if (this.facilities[k].facVal==fac) {
facName = this.facilities[k].facName;
break;
}
}
if (this.subcat[fac]==null) {
this.subcat[fac]=new Array();
}
this.subcat[fac][name]=new facObj(name,val,desc,facName);
}
} else if (dataNode.childNodes[i].getAttribute('tn')=="arubaDebugFacilities") {
tableNode = dataNode.childNodes[i];
for (var j=1; j<tableNode.childNodes.length; j++) {
name = tableNode.childNodes[j].childNodes[0].firstChild.nodeValue;
desc = tableNode.childNodes[j].childNodes[1].firstChild.nodeValue;
val = tableNode.childNodes[j].childNodes[2].firstChild.nodeValue;
stype = tableNode.childNodes[j].childNodes[3].firstChild.nodeValue;
this.debugfacilities[name]=new facObj(name,val,desc,null,stype);
}
} else if (dataNode.childNodes[i].getAttribute('tn')=="sKeyTypes_e") {
tableNode = dataNode.childNodes[i];
for (var j=1; j<tableNode.childNodes.length; j++) {
var n = tableNode.childNodes[j].childNodes[0].firstChild.nodeValue;
var v = tableNode.childNodes[j].childNodes[1].firstChild.nodeValue;
this.enumSType[v]=n;
}
}
}
}
this.getLoggingLevelData = function () {
var xDoc = WebUtil.execXml ("/screens/cmnutil/execFPCliCommand.xml"+"?show logging level verbose");
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if(WebUtil.isError (dataNode))
{
alert ("Error getting logging levels");
return;
}
for (f in this.subcat) {
for (s in this.subcat[f]) {
this.subcat[f][s].oval = "N/A";
this.subcat[f][s].nval = "N/A";
}
}
var tableNode=dataNode.childNodes[1].childNodes[0];
for(var i=1;i<tableNode.childNodes.length; i++)
{
rowData = tableNode.childNodes[i];
fac = this.facilities[rowData.childNodes[0].firstChild.nodeValue];
if (fac!=null) {
subcatVal = rowData.childNodes[2].firstChild.nodeValue;
if (subcatVal != "N/A") {
subcat = this.subcat[fac.facVal][subcatVal];
if (subcat != null) {
subcat.oval = rowData.childNodes[1].firstChild.nodeValue;
subcat.nval = subcat.oval;
}
} else {
fac.oval = rowData.childNodes[1].firstChild.nodeValue;
fac.nval = fac.oval;
}
}
}
}
this.getLoggingServerData = function () {
var xDoc = WebUtil.execXml ("/screens/cmnutil/execFPCliCommand.xml?show logging facility");
var dataNode = null;
if (xDoc != null)
{
dataNode = WebUtil.getResult (xDoc);
}
if (WebUtil.isError (dataNode))
{
alert ("Error getting Running config information:" +
WebUtil.isError (dataNode));
return;
}
for(var z=0;z < dataNode.childNodes.length;z++)
{
var logfac ="";
if(dataNode.childNodes[z].firstChild != null) {
logfac = dataNode.childNodes[z].childNodes[0].firstChild.nodeValue;
if(logfac.match(new RegExp("Remote Logging Facility is (.*)")))
{
this.loggingfacility = RegExp.$1;
}
}
}
var xDocls = WebUtil.execXml ("/screens/cmnutil/execFPCliCommand.xml"+"?show logging server");
var dataNodels = null;
if (xDocls != null)
{
dataNodels = WebUtil.getResult (xDocls);
}
if ( WebUtil.isError(dataNodels) != null )
{
alert ("Error getting Running config information:" +
WebUtil.isError (dataNodels));
return;
}
this.loggingserveraddr = new Array();
tables=dataNodels.childNodes[1].childNodes;
var logServer="";
var hasTable=false;
for(var i=0; i<tables.length; i++)
{
if (tables[i].nodeName=="data") {
var serverip = null;
if (tables[i].firstChild!=null)
serverip=tables[i].firstChild.nodeValue;
if (serverip!=null && serverip.match(new RegExp("Remote Server:(.*)"))) {
logServer = JsspCore.trim(RegExp.$1);
hasTable=false;
} else if (!hasTable){
var row = new Array();
row["IP Address"]=logServer;
row["Category"]="";
row["Logging Facility"]="";
this.loggingserveraddr.push(row);
}
} else if (tables[i].nodeName=="t") {
hasTable = true;
rowData = tables[i].childNodes;
for (var j=1; j<rowData.length; j++) {
var row = new Array();
locfac=rowData[j].childNodes[0].firstChild.nodeValue;
remfac=rowData[j].childNodes[1].firstChild.nodeValue;
row[this.srvheader[0]]=logServer;
row[this.srvheader[1]]=locfac;
row[this.srvheader[2]]=remfac;
this.loggingserveraddr.push(row);
}
}
}
flags = new Array();
flags['add']=true;
flags['modify']=false;
flags['delete']=true;
addable = new Array (true, true, true, true);
handler = new Array();
handler['modify']="";
handler['delete']="logging.onDelRow";
handler['add']="";
handler['cancel']="";
this.sortList["newfac"] = true;
this.sortList["newlogfac"] = true;
this.tbl=new lightTableObj("logServer", "master", this.srvheader, flags, handler, addable, this.loggingserveraddr )
this.tbl.evtHandler=this;
}
this.onCancel = function () {
if( this.tbl.tableObj.id == "debugLog" ) this.displayDiagnosticDebug();
else this.displayServer();
}
this.onDelRow = function (index) {
if( !confirm( "Are you sure you want to delete?" ) ) return;
this.tbl.delRow(index);
if( this.tbl.tableObj.id == "debugLog" ) this.displayDiagnosticDebug();
else this.displayServer();
}
this.onAddRow = function () {
if( this.tbl.tableObj.id == "debugLog" ) {
var rowData = new Array();
var tableId = this.tbl.tableObj.id;
var dFac = document.getElementsByName("dFac")[0];
var tObjFac = document.getElementsByName("txt_"+tableId+"_"+WebUtil.rSpace(this.tbl.tableObj.header[0]))[0];
tObjFac.value = dFac.value;
rowData[this.dheader[0]] = tObjFac.value;
var dVal = document.getElementsByName("dValue")[0];
var tObjVal = document.getElementsByName("txt_"+tableId+"_"+WebUtil.rSpace(this.tbl.tableObj.header[1]))[0];
tObjVal.value = dVal.value;
rowData[this.dheader[2]] = tObjVal.value;
var dLvl = document.getElementsByName("dLevel")[0];
var tObjLvl = document.getElementsByName("txt_"+tableId+"_"+WebUtil.rSpace(this.tbl.tableObj.header[2]))[0];
tObjLvl.value = dLvl.value;
rowData[this.dheader[1]] = tObjLvl.value;
var dLvl = document.getElementsByName("dSubcat")[0];
var tObjLvl = document.getElementsByName("txt_"+tableId+"_"+WebUtil.rSpace(this.tbl.tableObj.header[3]))[0];
tObjLvl.value = dLvl.value;
rowData[this.dheader[3]] = tObjLvl.value;
var dLvl = document.getElementsByName("dProcess")[0];
var tObjLvl = document.getElementsByName("txt_"+tableId+"_"+WebUtil.rSpace(this.tbl.tableObj.header[4]))[0];
tObjLvl.value = dLvl.value;
rowData[this.dheader[4]] = tObjLvl.value;
var macRegExp = new RegExp("^[0-9A-Fa-f]{2}:[0-9A-Fa-f]{2}:[0-9A-Fa-f]{2}:[0-9A-Fa-f]{2}:[0-9A-Fa-f]{2}:[0-9A-Fa-f]{2}$");
var sRegExp  = new RegExp("SEARCH_BY_(.*)");
var searchBy = this.enumSType[this.debugfacilities[dFac.value].stype];
if( searchBy.match(sRegExp) != null ) {
var searchStr = RegExp.$1;
switch( searchStr.toLowerCase() ) {
case "name":
case "string":
if(dVal.value.length <= 0) {
alert( "Input cannot be empty." );
dVal.select();
return;
}
break;
case "mac":
if(dVal.value.match(macRegExp) == null ) {
alert( "Invalid "+searchStr );
dVal.select();
return;
}
break;
case "ip":
if(JsspCore.trim(WebUtil.validateIP(dVal.value)) != null ) {
alert( "Invalid IP Address." );
dVal.select();
return;
}
break;
case "int":
if(dVal.value.match(intRegExp) == null ) {
alert( "Invalid Integer." );
dVal.select();
return;
}
break;
}
}
this.tbl.addRow();
this.displayDiagnosticDebug();
} else {
var vm = document.getElementsByName("newip")[0];
if (WebUtil.validateIP(vm.value).length>0) {
alert("invalid IP Address");
vm.select();
return;
}
var rowData=new Array();
var vm2 = document.getElementsByName("txt_"+this.tbl.tableObj.id+"_"+WebUtil.rSpace(this.tbl.tableObj.header[0]))[0];
vm2.value = vm.value;
rowData[this.srvheader[0]]=vm2.value;
var vm = document.getElementsByName("newfac")[0];
var vm2 = document.getElementsByName("txt_"+this.tbl.tableObj.id+"_"+WebUtil.rSpace(this.tbl.tableObj.header[1]))[0];
vm2.value = vm.options[vm.selectedIndex].value;
rowData[this.srvheader[1]]=vm2.value;
var vm = document.getElementsByName("newlogfac")[0];
var vm2 = document.getElementsByName("txt_"+this.tbl.tableObj.id+"_"+WebUtil.rSpace(this.tbl.tableObj.header[2]))[0];
vm2.value = vm.options[vm.selectedIndex].value;
rowData[this.srvheader[2]]=vm2.value;
newRows = this.tbl.getData();
for (var i=0; i<newRows.length; i++) {
if (this.compareRow(newRows[i],rowData)) {
alert("Entry already exists");
return;
}
}
this.tbl.addRow();
this.displayServer();
}
}
this.postAddNewRow = function(txtFieldName) {
}
this.changefac = function (elt) {
var vm=document.getElementsByName("newlogfac")[0];
if (elt.selectedIndex==0){
vm.selectedIndex=0;
vm.disabled=true;
} else {
vm.disabled=false;
}
}
this.popSubcat = function() {
var dFacSel = document.getElementsByName("dFac")[0];
var vm = document.getElementById("subcatDiv");
var str = "";
str = "<select name='dSubcat'>";
str += "<option value=''></option>";
str += "<option value='all'>all</option>";
str += (dFacSel.value.match("user-debug")) ? "<option value='configuration'>configuration</option>" : "";
str += "</select>";
if(vm) {
vm.innerHTML = str;
}
}
this.addNewRow= function (id ) {
var buf="";
if( id == "debugLog" ) {
var key;
buf += "<table class='datatable' width='100%'><tbody>";
buf += "<tr><td width='16%'><select name='dFac' onChange='logging.popSubcat()'>";
for( key in this.debugfacilities ) {
if(key == "essid-debug" || key == "bssid-debug") continue;
buf += "<option value='"+key+"'>"+key+"</option>";
}
buf += "</select></td>";
buf += "<td width='16%'><input type='text' name='dValue' maxlength='63'/></td>";
buf += "<td width='16%'><select name='dLevel'>";
buf += "<option value='alerts'>Alerts</option>";
buf += "<option value='critical'>Critical</option>";
buf += "<option value='debugging'>Debugging</option>";
buf += "<option value='emergencies'>Emergencies</option>";
buf += "<option value='errors'>Errors</option>";
buf += "<option value='informational'>Informational</option>";
buf += "<option value='notifications'>Notifications</option>";
buf += "<option value='warnings'>Warnings</option>";
buf += "</select></td>";
buf += "<td width='16%'><div id='subcatDiv'><select name='dSubcat'><option value=''></option><option value='all'>all</option></select></div></td>";
buf += "<td width='16%'><select name='dProcess'>";
buf += "<option value=''></option>";
for( pkey in this.dprocesses)
buf += "<option value='"+pkey+"'>"+pkey+"</option>";
buf += "</select></td>";
buf += "<td width='16%'><input type='button' class='button' value=' Add '";
buf += " onClick='logging.onAddRow()'>&nbsp;";
buf += "<input type='button' class='button' value=' Cancel '";
buf += " onClick='logging.onCancel()'></td></tr>";
buf += "</tbody></table>";
} else {
buf += "<table class='datatable' width=100%><tr>";
buf += "<td width=25%><input type=text name='newip' value=''></td>";
buf += "<td width=25%><select name='newfac' ";
buf += "onchange='logging.changefac(this)'>";
buf += "<option value=''>N/A</option>";
for (i in this.facilities) {
buf += "<option value='"+this.facilities[i].facName+"'>";
buf += this.facilities[i].facName;
buf += "</option>";
}
for (i in this.debugfacilities) {
buf += "<option value='"+this.debugfacilities[i].facName+"'>";
buf += this.debugfacilities[i].facName;
buf += "</option>";
}
buf += "</td>";
buf += "<td width=25%><select name='newlogfac' DISABLED>";
buf += "<option value=''>N/A</option>";
for (var i=0; i<this.loggingfacilities.length; i++) {
buf += "<option value='"+this.loggingfacilities[i]+"'>";
buf += this.loggingfacilities[i];
buf += "</option>";
}
buf += "</td>";
buf += "<td width=25%>";
buf += "<input type='button' class='button' value=' Add ' ";
buf += "onClick='logging.onAddRow()'";
buf += "> &nbsp; ";
buf += "<input type='button' class='button' value=' Cancel ' ";
buf += "onClick='logging.onCancel()' >";
buf += "</td>";
buf += "</tr></table>";
}
for (var i=0; i<this.tbl.tableObj.header.length; i++) {
buf += "<input type=hidden value='' name='txt_"+this.tbl.tableObj.id+"_"+WebUtil.rSpace(this.tbl.tableObj.header[i])+"'>";
}
return buf;
}
this.getLoggingHeaderHTML = function (tabselect)
{
var tableHTML = "";
var choice1 = "";
var choice2 = "";
this.mode = tabselect;
if(tabselect == "server") {
choice1 = "class=active ";
} else if (tabselect == "level") {
choice2 = "class=active ";
}
tableHTML += "<UL id=tablist>";
tableHTML += "<LI id=header1><A "+choice1+"href=\"javascript:void(logging.displayServer())\">Servers</A>";
tableHTML += "<LI id=header2><A "+choice2+"href=\"javascript:void(logging.displayInitialLevel())\">Levels</A>";
tableHTML += "</LI></UL>";
return tableHTML;
}
this.display = function ( uMode ) {
this.init();
if( uMode == "diag_debug" ) return this.displayInitialDebug();
else return this.displayInitialServer();
}
this.getDebugData = function() {
var cmd = "show debug";
var xDoc = WebUtil.execXml( WebUtil.execCommandContextXml+"?"+cmd );
var dataNode = (xDoc != null) ? WebUtil.getResult(xDoc) : null;
this.nDebug = new Array();
var row = dataNode.getElementsByTagName("r");
for( var i=0; i<row.length; i++ ) {
var temp = new Array();
temp[this.dheader[0]] = (row[i].childNodes[0].hasChildNodes()) ? row[i].childNodes[0].childNodes[0].nodeValue : "";
temp[this.dheader[2]] = (row[i].childNodes[1].hasChildNodes()) ? row[i].childNodes[1].childNodes[0].nodeValue : "";
temp[this.dheader[1]] = (row[i].childNodes[2].hasChildNodes()) ? row[i].childNodes[2].childNodes[0].nodeValue : "";
temp[this.dheader[3]] = (row[i].childNodes[3].hasChildNodes()) ? row[i].childNodes[3].childNodes[0].nodeValue : "";
temp[this.dheader[4]] = (row[i].childNodes[4].hasChildNodes()) ? row[i].childNodes[4].childNodes[0].nodeValue : "";
this.nDebug.push(temp);
}
flags = new Array();
flags['add']=true;
flags['modify']=false;
flags['delete']=true;
addable = new Array (true, true, true, true);
handler = new Array();
handler['modify']="";
handler['delete']="logging.onDelRow";
handler['add']="";
handler['cancel']="";
this.sortList["dFac"] = true;
this.sortList["dLevel"] = true;
this.tbl=new lightTableObj("debugLog", "master", this.dheader, flags, handler, addable, this.nDebug )
this.tbl.evtHandler=this;
}
this.showDebugData = function() {
var nDebug = this.nDebug;
var str    = "";
str = "<div class='genericcontainer'>";
str += "<table class='datatable'><tbody>";
str += "<th>Type</th><th>Value</th><th>Level</th><th>Actions</th>";
for( var i=0; i<nDebug.length; i++ ) {
str += "<tr><td>"+nDebug[i].facility+"</td>";
str += "<td>"+nDebug[i].dbgvalue+"</td>";
str += "<td>"+nDebug[i].level+"</td>";
str += "<td><input type='button' class='button' value='Delete' onClick='logging.deleteDebug()' /></td></tr>";
}
str += "</tbody></table>";
str += "</div>";
return str;
}
this.displayInitialDebug = function(errstr, clr) {
this.getDebugData();
this.displayDiagnosticDebug(errstr, clr);
}
this.displayDiagnosticDebug = function( msg, clr ) {
ArciNavList.setActive("DbgLog");
ArciHelper.setTitle("Debug Config");
var dispMsg = (msg) ? "<font color='"+clr+"'>"+msg+"</font>" : "&nbsp;";
var tableHTML = "";
tableHTML = "<h2 class='sectiontitle'><em>Network ></em> Debug Config</h2>";
tableHTML += "<div class='genericcontainer'>";
tableHTML += this.tbl.show();
tableHTML += WebUtil.showApplyCommandBar( dispMsg, "logging.ToggleCommands(this)", "logging.onApply()" );
tableHTML += "</div>";
var vm = WebUtil.show ('displayArea', true);
vm.innerHTML=tableHTML;
}
this.displayInitialServer = function (errstr, clr) {
this.getLoggingServerData();
this.displayServer(errstr, clr);
}
this.displayServer = function(errstr,clr)
{
ArciNavList.setActive("Logging");
ArciHelper.setTitle("Logging Configuration");
var tableHTML = "";
tableHTML += WebUtil.headerWithHelp("<h2 class='sectiontitle' align='left'><em> Management > </em> Logging Servers</h2>", "help_basic.html#LoggingServer");
tableHTML +=this.getLoggingHeaderHTML("server");
tableHTML +="<div id='tabcontentscontainer'>";
tableHTML +="<DIV id=loggingfacility class='genericcontainer'>";
tableHTML +="<DIV class=containerheader>";
tableHTML +="<H3>Logging Facility</H3></DIV>";
tableHTML +="<table class='datatable'><tbody>";
tableHTML +="<TR align=left ><TD class='labelcell'>Logging Facility</TD>";
tableHTML +="<TD><SELECT name='logfac' >";
for (var i=0; i<this.loggingfacilities.length; i++)
{
tableHTML += "<OPTION value=\""+this.loggingfacilities[i]+"\"";
if (this.loggingfacility == this.loggingfacilities[i])
tableHTML += "SELECTED";
tableHTML += ">" + this.loggingfacilities[i] + "</OPTION>";
}
tableHTML +="</TBODY></TABLE></DIV>";
tableHTML +="<DIV id=loggingserver>";
tableHTML +="<DIV class=containerheader>";
tableHTML +="<H3>Logging Servers</H3></DIV>";
tableHTML += this.tbl.show();
if (errstr==null || errstr=="") {
errstr="&nbsp";
} else {
errstr="<font color='"+clr+"'>"+errstr+"</font>";
}
tableHTML +=WebUtil.showApplyCommandBar(errstr,"logging.ToggleCommands(this)","logging.onApply()");
tableHTML +="</DIV>";
var vm = WebUtil.show ('displayArea', true);
vm.innerHTML=tableHTML;
WebUtil.sortOptions(document.getElementsByName("logfac")[0]);
}
this.displayInitialLevel = function (errstr, clr) {
this.getLoggingLevelData();
this.displayLevel(errstr, clr);
}
this.displayLevel = function(errstr, clr)
{
ArciNavList.setActive("Logging");
ArciHelper.setTitle("Logging Configuration");
var tableHTML = "";
tableHTML += WebUtil.headerWithHelp("<h2 class='sectiontitle' align='left'><em> Management > </em> Logging Levels</h2>", "help_basic.html#LoggingLevel");
tableHTML +=this.getLoggingHeaderHTML("level");
tableHTML +="<div id='tabcontentscontainer'>";
tableHTML += "<div id='sectioncontent' class='genericcontainer'>";
tableHTML += "<table class='datatable'><tbody>";
tableHTML +="<tr>";
tableHTML +="<form id='logform'>";
tableHTML +="<TABLE class=datatable>";
tableHTML +="<TBODY>";
tableHTML +="<TR>";
tableHTML +="<TH width=10%><INPUT class=radiocheckbox type=checkbox name=selectAll onclick='logging.onSelectAll()'>&nbsp;Select All</TH><TH width=40%>Category/SubCategory</TH><TH width=50%>Logging Level</TH>";
tableHTML +="</TR>";
for (i in this.facilities) {
selname = this.facilities[i].facName;
tableHTML +="<TR><TD><INPUT class=radiocheckbox type=checkbox name='log_"+this.facilities[i].facName+"' onclick='logging.getSeverityScreen(this)'></TD><TD><H3>"+this.facilities[i].desc+"</H3></TD><TD>"+this.facilities[i].nval+"</TD></TR>";
this.selectList.push(new Array(selname, this.facilities[i]));
subcats = this.subcat[this.facilities[i].facVal];
if (subcats != null) {
for (j in subcats) {
selname = this.facilities[i].facName+"/"+subcats[j].facName;
tableHTML +="<TR><TD><INPUT class=radiocheckbox type=checkbox name='log_"+selname+"' onclick='logging.getSeverityScreen(this)'></TD><TD>"+this.indent+subcats[j].facName+"</TD><TD>"+subcats[j].nval+"</TD></TR>";
this.selectList.push(new Array(selname, subcats[j]));
}
}
}
tableHTML +="</TBODY></TABLE>";
tableHTML +="</tr>";
tableHTML += "<tr><td><div id='severity'></div></td></tr>";
tableHTML +="</tbody></table></form></div>";
if (errstr==null || errstr=="") {
errstr="&nbsp";
} else {
errstr="<font color='"+clr+"'>"+errstr+"</font>";
}
tableHTML +=WebUtil.showApplyCommandBar(errstr,"logging.ToggleCommands(this)","logging.onApply()");
tableHTML +="</div>";
var vm = WebUtil.show ('displayArea', true);
vm.innerHTML=tableHTML;
}
this.getLoggingHTML = function()
{
var ls = document.getElementById('logging-server');
ls.innerHTML = "";
var tableHTML ="";
tableHTML +="<TABLE class=datatable>";
tableHTML +="<TBODY>";
if(this.newloggingserveraddr.length ==0)
{
tableHTML +="<TR>";
tableHTML +="<TD><INPUT name=loggingaddresstext value=\"No Server Addresses Configured\" disabled></TD></TR>";
}
else
{
for(var n=0;n < this.newloggingserveraddr.length;n++)
{
tableHTML +="<TR>";
tableHTML +="<TD><INPUT name=loggingaddrtext"+n+" value=\""+this.newloggingserveraddr[n]+"\" disabled></TD>";
tableHTML +="<TD class=actionscell><INPUT class=button onclick='logging.onDeleteLoggingServer("+n+")' type=button value=Delete name=delservererbtn></TD></TR>";
}
}
tableHTML +="</TBODY></TABLE>";
ls.innerHTML = tableHTML;
}
this.onSelectAll = function()
{
var cb= document.getElementsByName("selectAll")[0];
var ischeck = cb.checked;
for (var i=0; i<this.selectList.length; i++) {
var cb= document.getElementsByName("log_"+this.selectList[i][0])[0];
cb.checked= ischeck;
}
if (ischeck) {
this.showSeverityScreen();
} else {
WebUtil.show("severity", false);
}
}
this.getSeverityScreen = function(srcElt)
{
if (srcElt.checked) {
this.showSeverityScreen();
} else {
var cb= document.getElementsByName("selectAll")[0];
cb.checked = false;
var found=false;
for (var i=0; i<this.selectList.length; i++) {
var cb= document.getElementsByName("log_"+this.selectList[i][0])[0];
if (cb.checked) {
found=true;
break;
}
}
if (!found) {
WebUtil.show("severity", false);
}
}
}
this.showSeverityScreen = function () {
var tableHTML ="";
tableHTML +="<DIV class=genericcontainer id=severity-scr>";
tableHTML +="<TABLE class=datatable>";
tableHTML +="<TBODY>";
tableHTML +="<TR>";
tableHTML +="<TD><b>Logging Level</b> <select name='debuglevelselect' size ='1' onClick = ''>";
tableHTML +="<OPTION value ='none'>N/A</OPTION>";
tableHTML +="<OPTION value ='informational'>Informational</OPTION><OPTION value ='debugging'>Debugging</OPTION><OPTION value ='notifications'>Notifications</OPTION><OPTION value ='warnings'>Warnings</OPTION>";
tableHTML +="<OPTION value ='alerts'>Alerts</OPTION><OPTION value ='errors'>Errors</OPTION><OPTION value ='emergencies'>Emergencies</OPTION><OPTION value ='critical'>Critical</OPTION>";
tableHTML +="</select>&nbsp;&nbsp;<INPUT class=button id=done type=button value='Done' onClick='logging.onSeverityDone()'>   <INPUT class=button id=delete type=button value='Cancel' onClick='logging.onSeverityScreenCancel()'>";
tableHTML +="</TR>";
tableHTML +="</TBODY></TABLE></DIV>";
var ssc=WebUtil.show("severity", true);
ssc.innerHTML = tableHTML;
var vm = document.getElementsByName("debuglevelselect")[0];
WebUtil.sortOptions(vm);
}
this.isDebuggingLevel = function( debuglvl ) {
var retFlag     = ( debuglvl.toLowerCase().match( "debugging" ) != null ) ? true : false;
return retFlag;
}
this.onSeverityDone = function(index)
{
var debuglvl ="";
var setDebugCmd = "debug ";
var unsetDebugCmd = "no debug ";
var xDoc = WmsHelper.doCliII("softwareVersion");
var debug = document.getElementsByName('debuglevelselect')[0];
for(var j=0;j<debug.options.length;j++)
{
if(debug.options[j].selected)
debuglvl = debug.options[j].value;
}
if(debuglvl != "")
{
for(var k=0;k<this.selectList.length;k++)
{
if(debuglvl != "none")
{
if(document.getElementsByName("log_"+this.selectList[k][0])[0].checked)
{
this.selectList[k][1].nval=debuglvl;
}
}
else
{
if(document.getElementsByName("log_"+this.selectList[k][0])[0].checked)
{
this.selectList[k][1].nval="N/A";
}
}
}
}
this.displayLevel();
}
this.buildCommands = function() {
if( this.tbl.tableObj.id == "debugLog" ) {
return this.buildDebugCommands();
} else {
if (this.mode=="level") {
return this.buildLvlCommands();
} else {
return this.buildSrvCommands();
}
}
}
this.compareRow = function (row1, row2) {
for (i in row1) {
if (row1[i]!=row2[i]) {
return false;
}
}
return true;
}
this.buildSrvCommands = function() {
cmds = new Array();
var vm = document.getElementsByName("logfac")[0];
if (vm) {
if (vm.options[vm.selectedIndex].value != this.loggingfacility)
cmds.push("logging facility " + vm.options[vm.selectedIndex].value);
}
newRows = this.tbl.getData();
oldRows = this.loggingserveraddr;
tmpRows = new Array();
for (var i=0; i<oldRows.length; i++) {
var found = false;
for (var j=0; j<newRows.length; j++) {
if (this.compareRow(oldRows[i], newRows[j])) {
found=true;
break;
}
}
if (!found) {
found = false;
for (var j=0; j<tmpRows.length; j++) {
if (tmpRows[j]==oldRows[i][this.srvheader[0]]) {
found = true;
break;
}
}
if (found)
continue;
found = false;
for (var j=0; j<newRows.length; j++) {
if (newRows[j][this.srvheader[0]] == oldRows[i][this.srvheader[0]]) {
found = true;
break;
}
}
if (found) {
cmds.push("no logging "+oldRows[i][this.srvheader[0]]+" "+oldRows[i][this.srvheader[1]]+" "+oldRows[i][this.srvheader[2]]);
} else {
cmds.push("no logging "+oldRows[i][this.srvheader[0]]);
tmpRows.push(oldRows[i][this.srvheader[0]]);
}
}
}
for (var i=0; i<newRows.length; i++) {
var found = false;
for (var j=0; j<oldRows.length; j++) {
if (this.compareRow(newRows[i], oldRows[j])) {
found=true;
break;
}
}
if (!found) {
cmds.push("logging "+newRows[i][this.srvheader[0]]+" "+newRows[i][this.srvheader[1]]+" "+newRows[i][this.srvheader[2]]);
}
}
return cmds;
}
this.buildLvlCommands = function()
{
cmds = new Array();
for (i in this.facilities) {
cmds=cmds.concat(this.facilities[i].buildCommands());
subcat=this.subcat[this.facilities[i].facVal];
if (subcat!=null) {
for (j in subcat) {
cmds=cmds.concat(subcat[j].buildCommands());
}
}
}
return cmds;
}
this.buildDebugCommands = function() {
var cmds = new Array();
var nRows = this.tbl.getData();
var oRows = this.nDebug;
for( var i=0; i<oRows.length; i++ ) {
var found = false;
for( var j=0; j<nRows.length; j++ ) {
if( this.compareRow(oRows[i], nRows[j]) ) {
found = true; break;
}
}
if( !found ) {
var tcmd = "no logging level " + oRows[i][this.dheader[2]] + " " +oRows[i][this.dheader[0]] + " " + oRows[i][this.dheader[1]];
tcmd += (oRows[i][this.dheader[3]] != "" && oRows[i][this.dheader[3]] != "N/A") ? " subcat "+oRows[i][this.dheader[3]] : "";
tcmd += (oRows[i][this.dheader[4]] != "" && oRows[i][this.dheader[4]] != "N/A") ? " process "+oRows[i][this.dheader[4]] : "";
cmds.push(tcmd);
}
}
for( var i=0; i<nRows.length; i++ ) {
var found = false;
for( var j=0; j<oRows.length; j++ ) {
if( this.compareRow(nRows[i], oRows[j]) ) {
found = true; break;
}
}
if( !found ) {
var tcmd = "logging level " + nRows[i][this.dheader[2]] + " " +nRows[i][this.dheader[0]] + " " + nRows[i][this.dheader[1]];
tcmd += (nRows[i][this.dheader[3]] != "" && nRows[i][this.dheader[3]] != "N/A") ? " subcat "+nRows[i][this.dheader[3]] : "";
tcmd += (nRows[i][this.dheader[4]] != "" && nRows[i][this.dheader[4]] != "N/A") ? " process "+nRows[i][this.dheader[4]] : "";
cmds.push(tcmd);
}
}
return cmds;
}
this.onSeverityScreenCancel = function()
{
var cb= document.getElementsByName("selectAll")[0];
cb.checked=false;
for (var i=0; i<this.selectList.length; i++) {
var cb= document.getElementsByName(this.selectList[i][0])[0];
cb.checked= false;
}
WebUtil.show("severity", false);
}
this.onApply = function()
{
var errstr ='';
if (ArciHelper.isReadOnlyUser()) {
alert("You don't have permission to change the logging configuration.");
return;
}
cmds = this.buildCommands();
for (var n = 0; n < cmds.length; n++)
{
var xDoc = WebUtil.execXml(WebUtil.execCommandContextXml+"?"+cmds[n]);
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode))
{
errstr +="Error occurred while executing CLI command: " +cmds[n]+" - "+WebUtil.isError(dataNode) + "<br />";
}
}
if(errstr == "")
{
var res = "Operation Performed Successfully";
var clr = "blue";
if( this.tbl.tableObj.id == "debugLog" )
this.displayInitialDebug(res, clr);
else {
if (this.mode=="level") {
this.displayInitialLevel(res,clr);
} else {
this.displayInitialServer(res,clr);
}
}
}
else
{
var clr = "red";
if( this.tbl.tableObj.id == "debugLog" )
this.displayInitialDebug(errstr, clr);
else {
if (this.mode=="level") {
this.displayInitialLevel(errstr,clr);
} else {
this.displayInitialServer(errstr,clr);
}
}
}
document.body.style.cursor = "auto";
}
this.ToggleCommands = function(srcElt) {
elt=document.getElementById('commands');
if(elt.style.display=='block')
{
elt.style.display='none';
srcElt.innerHTML='View Commands';
}
else
{
elt.style.display='block';
srcElt.innerHTML='Hide Commands';
var tableHTML = "";
tableHTML += "<table>"
tableHTML += "<tr><td>";
cmds = this.buildCommands();
if(cmds != "")
{
for (var n = 0; n < cmds.length; n++)
{
tableHTML += cmds[n]+"<br>";
}
} else {
tableHTML += WebUtil.noChangeMsg;
}
tableHTML += "</td></tr>";
tableHTML +="</table>";
elt.innerHTML = tableHTML;
}
}
this.getResult = function(res,clr)
{
var tableHTML = "";
tableHTML += "<table>"
tableHTML += "<tr><td><font color='"+clr+"'>"+res+"</font>";
tableHTML += "</td></tr>";
tableHTML +="</table>";
var result = document.getElementById('result');
result.innerHTML = tableHTML;
}
this.removeElement = function(elementnr,array)
{
for (var i=elementnr;i<array.length;i++) {
array[i] = array[i + 1];
}
array.length=array.length-1;
}
}
Logging.prototype = new tableEventHandler("evtlogging");
logging = new Logging("logging");
