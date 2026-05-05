function PortConfigWrapper() {
this.getConfigHTML = function ()
{
this.callFromVlan1Conf=false;
this.prevselect.length =0
var vm=WebUtil.show('displayArea',true);
vm.innerHTML=this.getHTML("nwkPort");
this.onPortClick(this.vslots1[0],0)
}
}
PortConfigWrapper.prototype=portselection;
PortConfig = new PortConfigWrapper("PortConfig");
PortConfig.name="PortConfig";
function VlanConfig() {
this.newvlanmember = new Array();
this.header="";
this.edit = "";
this.vlanId = "";
this.editFlag="";
var xDocsvs = "";
var portlist = new Array();
var editportlist = new Array();
var globalCmds = new Array();
var deletedPortlist = new Array();
var vlan = "";
var oldvlan = "";
this.addEditFlag = "Edit"
this.getHeaderHTML = function(header) {
var tableHTML="<h2 class='sectiontitle'><em>Network > </em> <em>VLAN > </em> " + header + "</h2>";
return WebUtil.headerWithHelp(tableHTML, "help_basic.html#Add_Edit_VLAN");
}
this.getHeader1HTML = function() {
var tableHTML="<h2 class='sectiontitle'><em>Network > </em> VLAN </h2>";
return WebUtil.headerWithHelp(tableHTML, "help_basic.html#VLAN");
}
this.checkMode = function() {
var tableHTML = "";
var execCommand = "?show vlan status";
var d= (!WmsPermissions.canRW("layer2/3"))? " disabled" : "";
xDocsvs = WebUtil.execXml (WebUtil.execCommandContextXml+execCommand);
var dataNode = null;
if (xDocsvs != null)
{
dataNode = WebUtil.getResult (xDocsvs);
}
if (WebUtil.isError (dataNode))
{
return;
}
var tableNode = dataNode.childNodes[0];
var execCommand1 = "?show vlan";
var xDoc1 = WebUtil.execXml (WebUtil.execCommandContextXml+execCommand1);
var dataNode1 = null;
if (xDoc1 != null)
dataNode1 = WebUtil.getResult (xDoc1);
if (WebUtil.isError (dataNode1))
{
alert ("Error getting ports");
return;
}
var tableNode1 = dataNode1.childNodes[0];
tableHTML += this.getHeader1HTML();
tableHTML += "<div id='tabcontentscontainer'>"
tableHTML += "<div id='sectioncontent' class='genericcontainer'><table class='datatable'><tbody><tr>";
tableHTML +="<TBODY><TR><TH>VLAN ID</TH>";
tableHTML +="<TH>Associated Ports</TH><TH>Actions</TH></TR>";
portlist=new Array();
for (var n = 1; n < tableNode.childNodes.length; n++)
{
var vlanid = tableNode.childNodes[n].childNodes[0].firstChild.nodeValue;
var pt = "";
for (var m = 1; m < tableNode1.childNodes.length; m++)
{
var vlan = tableNode1.childNodes[m].childNodes[0].firstChild.nodeValue;
vlan = vlan.substr(0,vlan.indexOf(" "));
if(vlan == vlanid)
{
if(tableNode1.childNodes[m].childNodes[2].firstChild != null)
pt = tableNode1.childNodes[m].childNodes[2].firstChild.nodeValue;
portlist[vlan]=this.convertPortList(pt);
var ptlist = new Array();
if(pt != "")
{
var plist = pt.split(" ");
for(var i=0; i<plist.length;i++)
{
var prt = plist[i];
if(prt.search("Fa") != -1 || prt.search("Gig") != -1)
{
if(prt.search("Fa") != -1)
{
ptlist[ptlist.length] = prt;
}
if(prt.search("Gig") != -1)
{
ptlist[ptlist.length] = prt;
}
}
}
}
}
}
var plist='';
var range='';
var z=0;
var p1='';
for(var k=0;k<ptlist.length;k++)
{
plist+=ptlist[k]+",";
if((k+1)%20==0)
plist+="<p>";
}
plist=plist.substring(0,plist.length-1);
tableHTML +="<TR>";
tableHTML +="<TD valign='top'>"+vlanid+"</TD>";
tableHTML +="<TD valign='top'>"+plist+"</TD>";
tableHTML +="<TD class=actionscell valign='top'><INPUT class=button onclick=\"VlanConfig.editCurrentVlan('"+n+"')\" type=button value=\" Edit \">";
var vlanid1 = JsspCore.trim(vlanid);
tableHTML +="&nbsp;<INPUT class=button onclick=\"VlanConfig.onDeleteVlan('"+vlanid+"')\" type=button value=\" Delete \"";
if(!WmsPermissions.canRW("layer2/3") || parseInt(vlanid1) == 1)
tableHTML+=" disabled";
tableHTML +="></TD></TR>";
}
tableHTML +="<TR><TD colSpan=4 align='left'><INPUT class=button onclick='VlanConfig.addNewVlan();' type=button value='Add'></TD></TR></TBODY></TABLE></DIV>";
tableHTML +="</DIV>";
var x = document.getElementById ('displayArea');
if(x) {
x.innerHTML = tableHTML;
}
ArciNavList.setActive( "VLANs" );
ArciHelper.setTitle("Network VLAN Configuration");
}
this.onDeleteVlan = function (index)
{
if(!confirm("Are you sure you want to delete vlan "+index+"?"))
return;
var execCommand = "?interface vlan "+index+"$ interface vlan "+index+" no ip address";
var xDoc = WebUtil.execXml (WebUtil.execCommandContextXml+execCommand);
var dataNode = null;
if (xDoc != null)
{
dataNode = WebUtil.getResult (xDocsvs);
}
if (WebUtil.isError (dataNode))
{
alert ("Error deleting vlan ip address:" + WebUtil.isError (dataNode));
return;
}
var xDoc1 =
WebUtil.execXml("/screens/cmnutil/getRunningConfig.xml"+"?8212");
var dataNode1 = null;
if (xDoc1 != null)
{
dataNode1 = WebUtil.getResult (xDoc1);
}
if (WebUtil.isError (dataNode1))
{
alert ("Error getting Running config information:" +
WebUtil.isError (dataNode1));
return;
}
var vlan = JsspCore.trim(index);
var haddress = new Array();
for(var k=0;k < dataNode1.childNodes.length;k++)
{
var searchstr = "interface vlan ";
var vlanid = "";
if(dataNode1.childNodes[k].firstChild != null)
vlanid = dataNode1.childNodes[k].firstChild.nodeValue;
if(vlanid != "")
{
if(vlanid.indexOf(searchstr) != -1)
{
var vln = vlanid.substr(searchstr.length,vlanid.length);
if(vln == vlan)
{
haddress.length = 0;
for(var m=k+1;m < dataNode1.childNodes.length;m++)
{
var helpaddr = dataNode1.childNodes[m].firstChild.nodeValue;
if(helpaddr == "!")
break;
if(helpaddr.search("ip helper-address ")!= -1)
{
haddress[haddress.length] = helpaddr.substring(("ip helper-address ").length,helpaddr.length);
}
}
}
}
}
}
for(var i=0;i<haddress.length;i++)
{
var execCommand = "?interface vlan "+vlan+"$ interface vlan "+vlan+" "+"no ip helper-address "+haddress[i];
var xDoc = WebUtil.execXml (WebUtil.execCommandContextXml+execCommand);
var dataNode = null;
if (xDoc != null)
{
dataNode = WebUtil.getResult (xDocsvs);
}
if (WebUtil.isError (dataNode))
{
alert ("Error deleting helperaddress:" + WebUtil.isError (dataNode));
return;
}
}
var execCommand = "?no interface vlan "+index;
var xDoc = WebUtil.execXml (WebUtil.execCommandContextXml+execCommand);
var dataNode = null;
if (xDoc != null)
{
dataNode = WebUtil.getResult (xDocsvs);
}
if (WebUtil.isError (dataNode))
{
alert ("Error deleting vlan:" + WebUtil.isError (dataNode));
return;
}
var execCommand = "?no vlan "+index;
var xDoc = WebUtil.execXml (WebUtil.execCommandContextXml+execCommand);
var dataNode = null;
if (xDoc != null)
{
dataNode = WebUtil.getResult (xDocsvs);
}
if (WebUtil.isError (dataNode))
{
alert ("Error deleting vlan:" + WebUtil.isError (dataNode));
return;
}
if (portlist[index]!=null) {
for (var i=0; i<portlist[index].length; i++)
{
port=portlist[index][i];
if (port.type=="Gig")
portcmd="interface gigabitethernet "+port.port;
else
portcmd="interface fastethernet "+port.port;
var execCommand = "?"+portcmd+" $"+portcmd+" no switchport access vlan";
var xDoc = WebUtil.execXml (WebUtil.execCommandContextXml+execCommand);
var dataNode = null;
if (xDoc != null)
{
dataNode = WebUtil.getResult (xDocsvs);
}
if (WebUtil.isError (dataNode))
{
alert ("Error deleting vlan:" + WebUtil.isError (dataNode));
return;
}
execCommand = "?"+portcmd+" $"+portcmd+" switchport trunk allowed vlan remove " + index;
xDoc = WebUtil.execXml (WebUtil.execCommandContextXml+execCommand);
dataNode = null;
if (xDoc != null)
{
dataNode = WebUtil.getResult (xDocsvs);
}
if (WebUtil.isError (dataNode))
{
alert ("Error deleting vlan:" + WebUtil.isError (dataNode));
return;
}
execCommand = "?"+portcmd+" $"+portcmd+" no switchport trunk native vlan";
xDoc = WebUtil.execXml (WebUtil.execCommandContextXml+execCommand);
dataNode = null;
if (xDoc != null)
{
dataNode = WebUtil.getResult (xDocsvs);
}
if (WebUtil.isError (dataNode))
{
alert ("Error deleting vlan:" + WebUtil.isError (dataNode));
return;
}
}
}
this.checkMode();
}
this.convertPortList=function (pt)
{
var ports = new Array();
if(pt!=null && pt != "")
{
var plist = pt.split(" ");
for(var i=0; i<plist.length;i++)
{
var range = false;
var str='';
var prt = plist[i];
if(prt.search("Fa") != -1 || prt.search("Gig") != -1)
{
if(prt.indexOf("/") != -1 && prt.indexOf("-") != -1)
{
range = true;
}
if(range)
{
if(prt.search("Fa") != -1)
{
str ="Fa";
prt =prt.substr("Fa".length,prt.length);
}
if(prt.search("Gig") != -1)
{
str ="Gig";
prt =prt.substr("Gig".length,prt.length);
}
var slotno = prt.substring(0,prt.indexOf("/"));
var pnumber =prt.substring(prt.indexOf("/")+1,prt.indexOf("-"));
var rangenumber = prt.substring(prt.indexOf("-")+1,prt.length);
for(var x2=parseInt(pnumber);x2<=parseInt(rangenumber);x2++)
{
var portlistLength = ports.length;
ports[portlistLength] = new Object;
ports[portlistLength].port = slotno+"/"+x2;
ports[portlistLength].type = str;
if(str == "Gig") {
ports[portlistLength].tagged = "1";
}
else {
ports[portlistLength].tagged = "";
}
ports[portlistLength].nativeVlan = "";
}
}
else
{
if(prt.search("Fa") != -1)
{
str ="Fa";
prt =prt.substr("Fa".length,prt.length);
}
if(prt.search("Gig") != -1)
{
str ="Gig";
prt =prt.substr("Gig".length,prt.length);
}
var portlistLength1 = ports.length;
ports[portlistLength1] = new Object;
ports[portlistLength1].port = prt;
ports[portlistLength1].tagged = "";
ports[portlistLength1].nativeVlan = "";
ports[portlistLength1].type = str;
}
}
}
}
return ports;
}
this.editCurrentVlan = function(n) {
this.addEditFlag = "Edit"
var execCommand1 = "?show vlan";
var xDoc1 = WebUtil.execXml (WebUtil.execCommandContextXml+execCommand1);
var dataNode1 = null;
if (xDoc1 != null)
dataNode1 = WebUtil.getResult (xDoc1);
if (WebUtil.isError (dataNode1))
{
alert ("Error getting ports");
return;
}
var vlist = new Array();
var tableNode1 = dataNode1.childNodes[0];
vlan = JsspCore.trim(tableNode1.childNodes[n].childNodes[0].firstChild.nodeValue);
oldvlan = vlan;
var pt = "";
if(tableNode1.childNodes[n].childNodes[2].firstChild != null)
pt = tableNode1.childNodes[n].childNodes[2].firstChild.nodeValue;
portlist = this.convertPortList(pt);
deletedPortlist = new Array();
var trunklist = new Array();
var myDoc2 = WebUtil.execXml(WebUtil.execCommandContextXml +
"?show trunk");
var dataNode2 = null;
if (myDoc2 != null)
dataNode2 = WebUtil.getResult(myDoc2);
if (WebUtil.isError(dataNode2))
{
alert("Error accessing the wms information : " + WebUtil.isError
(dataNode2));
return ;
}
var tableNode3 = dataNode2.childNodes[0];
for (var myTemp1 = 1; myTemp1 < tableNode3.childNodes.length; myTemp1++)
{
var tableNode2 = tableNode3.childNodes[myTemp1];
var trunkLength = trunklist.length;
trunklist[trunkLength] = new Object;
trunklist[trunkLength].port = tableNode3.childNodes[myTemp1].childNodes[0].firstChild.nodeValue;
if (tableNode3.childNodes[myTemp1].childNodes[1].firstChild!=null)
trunklist[trunkLength].allowedVlans = tableNode3.childNodes[myTemp1].childNodes[1].firstChild.nodeValue;
else
trunklist[trunkLength].allowedVlans = "";
if (tableNode3.childNodes[myTemp1].childNodes[2].firstChild!=null)
trunklist[trunkLength].activeVlans = tableNode3.childNodes[myTemp1].childNodes[2].firstChild.nodeValue;
else
trunklist[trunkLength].activeVlans = "";
trunklist[trunkLength].nativeVlan = tableNode3.childNodes[myTemp1].childNodes[3].firstChild.nodeValue;
}
for(var i=0; i < trunklist.length; i++)
{
var trunkPort = trunklist[i].port;
if(trunkPort.search("Fa") != -1)
{
trunkPort = trunkPort.substr("Fa".length,trunkPort.length);
}
if(trunkPort.search("Gig") != -1)
{
trunkPort = trunkPort.substr("Gig".length,trunkPort.length);
}
var nativeVlan=trunklist[i].nativeVlan;
for(var j=0; j<portlist.length; j++)
{
if(portlist[j].port == trunkPort)
{
if(portlist[j].tagged != "1")
{
portlist[j].tagged = "1";
}
if(nativeVlan == vlan)
{
portlist[j].nativeVlan = "1";
}
}
}
}
editportlist = new Array();
for(var s=0; s<portlist.length; s++) {
var editportlistLength = editportlist.length;
editportlist[editportlistLength] = new Object;
editportlist[editportlistLength].port = portlist[s].port;
editportlist[editportlistLength].tagged = portlist[s].tagged;
editportlist[editportlistLength].nativeVlan = portlist[s].nativeVlan;
}
this.header = "Edit VLAN (" + vlan + ")";
this.editFlag =n;
ArciNavList.setActive( "VLANs" );
ArciHelper.setTitle("Network VLAN Configuration");
var tableHTML = "";
var hide = "style='display:none'";
var display = "style='display:'";
var check = display;
tableHTML = VlanConfig.getHeaderHTML(this.header);
tableHTML += "<div id='tabcontentscontainer'>"
tableHTML += "<div class='containerheader' align='left'><h3>Details</h3></div>";
tableHTML += "<div class='genericcontainer'>";
tableHTML += "<table class='datatable'>";
tableHTML +="<tr align='left'> <td class='labelcell'>VLAN ID</td><td ><input type='text' name='vlanId' value='" + vlan + "' disabled></input></td></tr></table></div>";
tableHTML += "<div class='containerheader' align='left'><h3>VLAN Members</h3></div>";
tableHTML +="<div id='vlanmembers'></div>"
tableHTML +=WebUtil.showApplyCancelCommandBar("", "VlanConfig.ToggleCommands(this)", "VlanConfig.onSubmit()", "VlanConfig.checkMode()");
tableHTML +="</td></tr></table>";
tableHTML += "</div>";
var x = WebUtil.show('displayArea', true);
if(x) {
x.innerHTML = tableHTML;
}
this.vlanMembers(n);
}
this.addNewVlan = function() {
this.header = "Add New VLAN";
this.addEditFlag ="Add";
this.show();
}
this.show = function() {
ArciNavList.setActive( "VLANs" );
ArciHelper.setTitle("Network VLAN Configuration");
var tableHTML = "";
portlist = new Array();
deletedPortlist = new Array();
editportlist = new Array();
var hide = "style='display:none'";
var display = "style='display:'";
var check = display;
tableHTML = VlanConfig.getHeaderHTML(this.header);
tableHTML += "<div id='tabcontentscontainer'>"
tableHTML += "<div class='containerheader' align='left'><h3>Details</h3></div>";
tableHTML += "<div class='genericcontainer'>";
tableHTML += "<table class='datatable'>";
tableHTML +="<tr align='left'> <td class='labelcell'>VLAN ID</td><td ><input type='text' name='vlanId' value='' ></input></td></tr></table></div>";
tableHTML += "<div class='containerheader' align='left'><h3>VLAN Members</h3></div>";
tableHTML +="<div id='vlanmembers'></div>"
tableHTML += WebUtil.showApplyCancelCommandBar("", "VlanConfig.ToggleCommands(this)", "VlanConfig.onSubmit()", "VlanConfig.checkMode()");
tableHTML +="</td></tr></table>";
tableHTML += "</div>";
var x = document.getElementById ('displayArea');
if(x) {
x.innerHTML = tableHTML;
}
this.vlanMembers(0);
}
this.ToggleCommands = function(srcElt) {
var text = "";
var myTemp = 0;
this.getVLANConfigCmds(true);
if (globalCmds.length > 0 ) {
for (myTemp = 0; myTemp < globalCmds.length; myTemp++ )
text += globalCmds[myTemp] + "<br>";
} else { text += "No Changes Made." + "<br>"; }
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
elt.innerHTML = text;
}
}
this.onSubmit = function() {
var errstr="";
this.getVLANConfigCmds(false);
for (var n = 0; n < globalCmds.length; n++)
{
var xDoc = WebUtil.execXml (WebUtil.execCommandContextXml + "?"+globalCmds[n]);
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode))
{
errstr+="Error occured while executing CLI command :" +globalCmds[n]+":"+WebUtil.isError(dataNode);
}
}
if(errstr == "")
{
this.getResult("Operation Performed Successfully","blue");
}
else
{
this.getResult(errstr,"red");
return;
}
this.checkMode();
}
this.getResult = function(res,clr)
{
var tableHTML = "";
tableHTML += "<font color='"+clr+"'>"+res+"</font>";
var result = document.getElementById('result');
result.innerHTML = tableHTML;
}
this.getVLANConfigCmds = function(bDisplay,add_edit_flag) {
var commands1 = new Array();
var chk_vlanId = document.getElementsByName('vlanId')[0].value;
if(chk_vlanId == "") {
alert("Vlan Id should not be empty.");
return;
}
var xDocsvs1 = WebUtil.execXml (WebUtil.execCommandContextXml+"?show port status");
var dataNode = null;
if (xDocsvs1 != null)
{
dataNode = WebUtil.getResult (xDocsvs1);
}
if (WebUtil.isError (dataNode))
{
return;
}
var tableNode = dataNode.childNodes[0];
var vlancommand="";
var vlanifcommand="";
if(this.addEditFlag == "Add") {
vlancommand ="vlan "+chk_vlanId;
vlanifcommand= "interface vlan "+chk_vlanId;
for(var i=0; i < portlist.length; i++) {
if(portlist[i] == null)
continue;
var port = portlist[i].port;
var tagged = portlist[i].tagged;
var nativeVlan = portlist[i].nativeVlan;
var portype = "";
var portmode ="";
for (var n = 1; n < tableNode.childNodes.length; n++)
{
var pt = tableNode.childNodes[n].childNodes[0].firstChild.nodeValue;
if(pt == port) {
portype = tableNode.childNodes[n].childNodes[1].firstChild.nodeValue;
portmode = tableNode.childNodes[n].childNodes[7].firstChild.nodeValue;
}
}
if(portype == "FE") {
porttype = "fastethernet";
}
else if(portype == "GE") {
porttype = "gigabitethernet";
}
var portcommand = "interface "+porttype+" "+port;
commands1[commands1.length] = portcommand;
var clen = commands1.length;
if(tagged == "1") {
if(bDisplay)
{
commands1[commands1.length] = WebUtil.getSpaceChar()+WebUtil.getSpaceChar()+"switchport mode trunk";
commands1[commands1.length] = WebUtil.getSpaceChar()+WebUtil.getSpaceChar()+"switchport trunk allowed vlan "+chk_vlanId;
}
else {
commands1[commands1.length] = portcommand+"$"+portcommand+" "+"switchport mode trunk";
commands1[commands1.length] = portcommand+"$"+portcommand+" "+"switchport trunk allowed vlan "+chk_vlanId;
}
}
else {
if(bDisplay)
{
commands1[commands1.length] = WebUtil.getSpaceChar()+WebUtil.getSpaceChar()+"switchport mode access";
commands1[commands1.length] = WebUtil.getSpaceChar()+WebUtil.getSpaceChar()+"switchport access vlan "+chk_vlanId;
}
else {
commands1[commands1.length] = portcommand+"$"+portcommand+" "+"switchport mode access";
commands1[commands1.length] = portcommand+"$"+portcommand+" "+"switchport access vlan "+chk_vlanId;
}
}
if(nativeVlan == "1") {
if(bDisplay)
{
commands1[commands1.length] = WebUtil.getSpaceChar()+WebUtil.getSpaceChar()+"switchport trunk native vlan " + chk_vlanId;
}
else {
commands1[commands1.length] = portcommand+"$"+portcommand+" "+"switchport trunk native vlan " + chk_vlanId;
}
}
if(clen < commands1.length && bDisplay)
commands1[commands1.length] = "!";
}
}
if(this.addEditFlag == "Edit") {
vlanifcommand= "interface vlan "+chk_vlanId;
for(var i=0; i < portlist.length; i++) {
if(portlist[i] == null)
continue;
var port = portlist[i].port;
var tagged = portlist[i].tagged;
var nativeVlan = portlist[i].nativeVlan;
var flag_port = true;
var flag_tagged = true;
var flag_nativeVlan = true;
for(var j=0;j<editportlist.length;j++) {
if(editportlist[j].port == port) {
flag_port = false;
if(editportlist[j].tagged == tagged)
{
flag_tagged = false;
}
if(editportlist[j].nativeVlan == nativeVlan)
{
flag_nativeVlan = false;
}
break;
}
}
if(flag_port || flag_tagged || flag_nativeVlan) {
var portype = "";
var portmode ="";
for (var n = 1; n < tableNode.childNodes.length; n++)
{
var pt = tableNode.childNodes[n].childNodes[0].firstChild.nodeValue;
if(pt == port) {
portype = tableNode.childNodes[n].childNodes[1].firstChild.nodeValue;
portmode = tableNode.childNodes[n].childNodes[7].firstChild.nodeValue;
}
}
if(portype == "FE") {
porttype = "fastethernet";
}
else if(portype == "GE") {
porttype = "gigabitethernet";
}
var portcommand = "interface "+porttype+" "+port;
commands1[commands1.length] = portcommand;
var clen = commands1.length;
if(flag_tagged) {
if(tagged == "1") {
if(bDisplay)
{
commands1[commands1.length] = WebUtil.getSpaceChar()+WebUtil.getSpaceChar()+"switchport mode trunk";
commands1[commands1.length] = WebUtil.getSpaceChar()+WebUtil.getSpaceChar()+"switchport trunk allowed vlan "+chk_vlanId;
}
else {
commands1[commands1.length] = portcommand+"$"+portcommand+" "+"switchport mode trunk";
commands1[commands1.length] = portcommand+"$"+portcommand+" "+"switchport trunk allowed vlan "+chk_vlanId;
}
}
else {
if(bDisplay)
{
commands1[commands1.length] = WebUtil.getSpaceChar()+WebUtil.getSpaceChar()+"switchport mode access";
commands1[commands1.length] = WebUtil.getSpaceChar()+WebUtil.getSpaceChar()+"switchport access vlan "+chk_vlanId;
}
else {
commands1[commands1.length] = portcommand+"$"+portcommand+" "+"switchport mode access";
commands1[commands1.length] = portcommand+"$"+portcommand+" "+"switchport access vlan "+chk_vlanId;
}
}
}
if(flag_nativeVlan) {
if(nativeVlan == "1") {
if(bDisplay)
{
commands1[commands1.length] = WebUtil.getSpaceChar()+WebUtil.getSpaceChar()+"switchport trunk native vlan " + chk_vlanId;
}
else {
commands1[commands1.length] = portcommand+"$"+portcommand+" "+"switchport trunk native vlan " + chk_vlanId;
}
}
else {
if(bDisplay)
{
commands1[commands1.length] = WebUtil.getSpaceChar()+WebUtil.getSpaceChar()+"no switchport trunk native vlan";
}
else {
commands1[commands1.length] = portcommand+"$"+portcommand+" "+"no switchport trunk native vlan";
}
}
}
if(clen < commands1.length && bDisplay)
commands1[commands1.length] = "!";
}
}
for(var i=0; i<deletedPortlist.length; i++) {
var port = deletedPortlist[i].port;
var tagged = deletedPortlist[i].tagged;
var nativeVlan = deletedPortlist[i].nativeVlan;
var portype = "";
var portmode ="";
for (var n = 1; n < tableNode.childNodes.length; n++)
{
var pt = tableNode.childNodes[n].childNodes[0].firstChild.nodeValue;
if(pt == port) {
portype = tableNode.childNodes[n].childNodes[1].firstChild.nodeValue;
portmode = tableNode.childNodes[n].childNodes[7].firstChild.nodeValue;
}
}
if(portype == "FE") {
porttype = "fastethernet";
}
else if(portype == "GE") {
porttype = "gigabitethernet";
}
var portcommand = "interface "+porttype+" "+port;
commands1[commands1.length] = portcommand;
if(portmode == "Access")
{
if(bDisplay)
commands1[commands1.length] = WebUtil.getSpaceChar()+WebUtil.getSpaceChar()+"no switchport access vlan";
else
commands1[commands1.length] = portcommand+"$"+portcommand+" "+"no switchport access vlan";
}
if(portmode == "Trunk")
{
if(bDisplay)
commands1[commands1.length] = WebUtil.getSpaceChar()+WebUtil.getSpaceChar()+"switchport trunk allowed vlan remove " + chk_vlanId;
else
commands1[commands1.length] = portcommand+"$"+portcommand+" "+"switchport trunk allowed vlan remove " + chk_vlanId;
}
}
}
globalCmds = new Array();
if (vlancommand!="")
globalCmds[globalCmds.length]=vlancommand;
if (commands1.length>0) {
globalCmds[globalCmds.length]=vlanifcommand;
}
for(var i=0; i<commands1.length;i++) {
globalCmds[globalCmds.length]=commands1[i];
}
}
this.onTagged = function() {
var vm=document.getElementsByName("tagged")[0];
var vm1=document.getElementsByName("nvlan")[0];
if (!vm.checked) {
vm1.checked=false;
vm1.disabled=true;
} else {
vm1.disabled=false;
}
}
this.vlanMembers = function(n) {
var tableHTML = "";
var xDoc1 = WebUtil.execXml (WebUtil.execCommandContextXml+"?show slots");
var dataNode1 = null;
if (xDoc1 != null)
dataNode1 = WebUtil.getResult (xDoc1);
if (WebUtil.isError (dataNode1))
{
alert ("Error getting ports");
return;
}
var tableNode1 = dataNode1.childNodes[0];
var xDoc2 = WebUtil.execXml (WebUtil.execCommandContextXml+"?show port status");
var dataNode12 = null;
if (xDoc2 != null)
dataNode12 = WebUtil.getResult (xDoc2);
if (WebUtil.isError (dataNode12))
{
alert ("Error getting ports");
return;
}
var tableNode12 = dataNode12.childNodes[0];
tableHTML += "<div class='genericcontainer'>";
tableHTML += "<table class='datatable'><tr>";
tableHTML += "<th>Port</th><th>Tagged</th><th>Native VLAN</th><th>Action</th></tr>";
for (var i=0;i<portlist.length;i++)
{
if(portlist[i]!=null)
{
var tagged=(portlist[i].tagged=="1")?"Yes":"No";
var nativeVlan=(portlist[i].nativeVlan=="1")?"Yes":"No";
tableHTML +="<tr><td> " + portlist[i].port + " </td><td align='center'> " + tagged + "</td><td align='center'> " + nativeVlan + "</td>";
tableHTML  +="<td class=actionscell valign='top'>";
tableHTML  +="<input class=button onclick='VlanConfig.editVlan("+i+",\"Edit\")' type=button value=' Edit '></input>&nbsp;<input class=button onclick='VlanConfig.deleteVlan("+i+"," + n + ")' type=button value=' Delete '></td></tr>";
}
}
tableHTML +="<tr align='left'><td colspan='3'><input type='button' value='Add' class='button' onClick='VlanConfig.addVlanMember()'> </td></tr>";
tableHTML +="<tr><td><div id='vlanEdit' style='display:none'>";
tableHTML +="<div class='genericcontainer'> ";
tableHTML +="<table class='datatable'><tr><td class='labelcell'> Slot </td><td><select name='slot'>";
for (var myTemp1 = 1; myTemp1 < tableNode1.childNodes.length; myTemp1++)
{
var slotNode = tableNode1.childNodes[myTemp1].childNodes[0].firstChild.nodeValue;
var slotStatus = tableNode1.childNodes[myTemp1].childNodes[1].firstChild.nodeValue;
if (!slotStatus.match("Not Present"))
tableHTML +="<option value='" + slotNode +"'>"+slotNode+"</option>";
}
tableHTML +="</select> </td></tr><tr><td class='labelcell'>Port &nbsp;</td><td><select name = 'port'>";
for (var myTemp1 = 1; myTemp1 < tableNode12.childNodes.length; myTemp1++)
{
var portNode = tableNode12.childNodes[myTemp1].childNodes[0].firstChild.nodeValue;
var slot_port = portNode.split('/');
tableHTML +="<option value='" + slot_port[1] + "'>" + slot_port[1] + "</option> ";
}
tableHTML += "</select></td></tr>";
tableHTML +="<tr><td class='labelcell'>Tagged</td><td><input type='checkbox' class='radiocheckbox' name='tagged' onClick='VlanConfig.onTagged()'></td></tr>";
tableHTML +="<tr><td class='labelcell'>Native VLAN</td><td><input type='checkbox' class='radiocheckbox' name='nvlan' disabled ></td></tr>";
tableHTML +="<tr><td align='right'><input id = 'addvlanadd' type='button' value='Update' class='button' onClick='VlanConfig.addVlanAdd("+n+")'>&nbsp;";
tableHTML +="<input type='button' value=' Cancel' class='button' onClick='VlanConfig.addVlanCancel("+n+")'></td></tr>";
tableHTML +="</table></div>";
var vmem = document.getElementById('vlanmembers');
if(vmem) {
vmem.innerHTML = tableHTML;
}
}
this.addVlanMember = function() {
var editVlan = document.getElementById('vlanEdit');
editVlan.style.display="";
document.getElementById('addvlanadd').value = "Add";
}
this.addVlanAdd = function(n) {
var slot = document.getElementsByName('slot')[0].value;
var port = document.getElementsByName('port')[0].value;
var tag = "";
var nvlan = "";
if(document.getElementsByName('tagged')[0].checked) {
tag = "1";
}
if(document.getElementsByName('nvlan')[0].checked) {
nvlan = "1";
}
var duplicate = false;
if(document.getElementById('addvlanadd').value != "Update") {
for(var i = 0; i < portlist.length; i++) {
if(portlist[i] == null)
continue;
if(portlist[i].port == (slot+"/"+port)) {
duplicate = true;
break;
}
}
}
if(duplicate) {
alert("Port " + slot+"/"+port + " is already in this VLAN");
}
else {
if(document.getElementById('addvlanadd').value == "Update") {
for(var i=0; i<portlist.length;i++) {
if(portlist[i] == null)
continue;
if(portlist[i].port == (slot+"/"+port)) {
portlist[i].tagged = tag;
portlist[i].nativeVlan = nvlan;
}
}
this.vlanMembers(n);
}
else {
var plength = portlist.length;
portlist[plength]= new Object;
portlist[plength].port = slot+"/"+port;
portlist[plength].tagged = tag;
portlist[plength].nativeVlan = nvlan;
this.vlanMembers(n);
}
}
}
this.deleteVlan = function(index,n) {
if(!confirm("Are you sure you want to remove port "+portlist[index].port+" from this vlan?"))
return;
deletedPortlist[deletedPortlist.length] = portlist[index];
portlist[index]=null;
this.vlanMembers(n);
}
this.addVlanCancel = function(n) {
this.vlanMembers(n);
}
this.editVlan = function(index,edit) {
var slotPort = portlist[index].port;
var tag = portlist[index].tagged;
var nvlan = portlist[index].nativeVlan;
var slot = slotPort.substring(0,slotPort.indexOf("/"));
if(slot.search("Fa") != -1)
{
var str ="Fa";
slot =slot.substr("Fa".length,slot.length);
}
if(slot.search("Gig") != -1)
{
var str ="Gig";
slot =slot.substr("Gig".length,slot.length);
}
var port = slotPort.substring(slotPort.indexOf("/")+1,slotPort.length);
var editVlan = document.getElementById('vlanEdit');
editVlan.style.display="";
document.getElementsByName('slot')[0].value = slot;
document.getElementsByName('port')[0].value = port;
if(edit == "Edit") {
document.getElementsByName('slot')[0].disabled = true;
document.getElementsByName('port')[0].disabled= true;
}
else {
document.getElementsByName('slot')[0].disabled = false;
document.getElementsByName('port')[0].disabled= false;
}
var vm=document.getElementsByName('nvlan')[0];
if(tag == "1") {
document.getElementsByName('tagged')[0].checked = true;
vm.disabled=false;
}
else {
document.getElementsByName('tagged')[0].checked = false;
vm.disabled=true;
}
if(nvlan == "1") {
vm.checked = true;
}
else {
vm.checked = false;
}
document.getElementById('addvlanadd').value = "Update";
this.edit=index;
}
}
VlanConfig = new VlanConfig();
function  NetworkHeader() {
this.getWlanHeader = function(enable) {
var tableHTML = "";
var enablePort = "";
var enableVlan = "";
var enableIPI = "";
var enableIPRoute = "";
if (enable == 'port') {
enablePort = "class=active";
}
else if (enable == 'vlan') {
enableVlan = "class=active";
}
else if (enable == 'ipi') {
enableIPI = "class=active";
}
else if (enable == 'iproute') {
enableIPRoute = "class=active";
}
tableHTML += "<UL id=tablist>";
tableHTML += "<LI><A " + enablePort + " href='network_port.html'>Port</A></LI>";
tableHTML += "<LI><A " + enableVlan + " href='network_vlan.html'>VLAN</A></LI>";
tableHTML += "<LI><A " + enableIPI + " href='network_ipi.html'>IP Interfaces</A></LI>";
tableHTML += "<LI><A " + enableIPRoute + " href='network_iproute.html'>IP Routing</A></LI>";
tableHTML += "</UL>";
return tableHTML;
}
}
NetworkHeader = new NetworkHeader();
function IPIConfig() {
this.ipiList = new Array();
this.helperList = new Array();
this.newdhcp = new Array();
this.olddhcp = new Array();
this.newhelperaddr="";
this.oldhelperaddr="";
this.header="";
this.edit = "";
this.vlanId = "";
this.vlanIP="";
this.vlanMask="";
this.healperIP="none";
this.editFlag=true;
this.viewcommandlist = new Array();
this.getHeaderHTML = function(header) {
var tableHTML="<h2 class='sectiontitle'><em>Network > IP > </em> <em>IP Interfaces > </em> " + header + "</h2>";
return WebUtil.headerWithHelp(tableHTML, "help_basic.html#Edit_IP_Interfaces");
}
this.getHeader1HTML = function() {
var tableHTML="<h2 class='sectiontitle'><em>Network > IP > </em> IP Interfaces </h2>";
return WebUtil.headerWithHelp(tableHTML, "help_basic.html#IP_Interfaces");
}
this.getVlanStatus = function()
{
var execCommand = "?show vlan status";
var xDocsvs = null;
var d= (!WmsPermissions.canRW("layer2/3"))? " disabled" : "";
xDocsvs = WebUtil.execXml (WebUtil.execCommandContextXml+execCommand);
var dataNode = null;
if (xDocsvs != null)
{
dataNode = WebUtil.getResult (xDocsvs);
}
if (WebUtil.isError (dataNode))
{
return;
}
var tableNode = dataNode.childNodes[0];
for (var n = 1; n < tableNode.childNodes.length; n++)
{
var vlanid = tableNode.childNodes[n].childNodes[0].firstChild.nodeValue;
var ipaddr = "";
var ipaddress = "";
var mask = "";
if(tableNode.childNodes[n].childNodes[1].firstChild != null)
ipaddr = tableNode.childNodes[n].childNodes[1].firstChild.nodeValue;
if(ipaddr == "unassigned/unassigned")
{
ipaddr = "";
}
if(ipaddr != "")
{
if (ipaddr.match("[0-9]*.[0-9]*.[0-9]*.[0-9]*/[0-9]*.[0-9]*.[0-9]*.[0-9]*"))
{
ipaddress = ipaddr.substring(0,ipaddr.indexOf("/"));
mask = ipaddr.substring(ipaddr.indexOf("/")+1,ipaddr.length);
}
else {
ipaddress = "";
mask = "";
}
}
var ipilistlength = this.ipiList.length;
this.ipiList[ipilistlength] = new Object;
this.ipiList[ipilistlength].vlanId = vlanid;
this.ipiList[ipilistlength].ip = ipaddress;
this.ipiList[ipilistlength].netMask = mask;
}
}
this.checkMode = function() {
var tableHTML = "";
tableHTML += this.getHeader1HTML();
ArciNavList.setActive( "IP" );
ArciHelper.setTitle("Network IP Interfaces Configuration");
tableHTML += ConfigSwitchHeader.getIpHeaderHTML("ii");
this.ipiList = new Array();
this.vlanId = "";
this.vlanIP="";
this.vlanMask="";
this.getVlanStatus();
tableHTML += "<div id='tabcontentscontainer'>"
tableHTML += "<div id='sectioncontent' class='genericcontainer'><table class='datatable'><tbody><tr>";
tableHTML +="<TBODY><TR><TH>VLAN ID</TH><TH>IP Address</TH><TH>Net Mask</TH>";
tableHTML +="<TH>Actions</TH></TR>";
for (var i=0;i<this.ipiList.length;i++)
{
if(this.ipiList[i]!=null)
{
tableHTML +="<tr><td> " + this.ipiList[i].vlanId + " </td><td align='center'> " + this.ipiList[i].ip + "</td><td align='center'> " + this.ipiList[i].netMask+ "</td>";
tableHTML  +="<td class=actionscell valign='top'>";
tableHTML  +="<input class='button' onclick='IPIConfig.editCurrentIPI("+this.ipiList[i].vlanId+")' type='button' value=' Edit '></input>";
tableHTML  +="</td></tr>";
}
}
tableHTML +="</TBODY></TABLE></DIV>";
tableHTML +="</DIV>";
var x = document.getElementById ('displayArea');
if(x) {
x.innerHTML = tableHTML;
}
}
this.addNewIPI = function() {
this.header = "Add New VLAN";
this.editFlag = false;
this.helperList = new Array();
this.show();
}
this.show = function() {
var tableHTML = "";
var hide = "style='display:none'";
var display = "style='display:'";
var check = display;
if (this.editFlag)
this.header="Edit IP Interface (VLAN " + this.vlanId + ")";
else
this.header="Add New IP Interface";
tableHTML = IPIConfig.getHeaderHTML(this.header);
ArciNavList.setActive( "IP" );
ArciHelper.setTitle("Network IP Interfaces Configuration");
tableHTML += ConfigSwitchHeader.getIpHeaderHTML("ii");
tableHTML += "<div id='tabcontentscontainer'>"
tableHTML += "<div class='containerheader' align='left'><h3>Details</h3></div>";
tableHTML += "<div class='genericcontainer'>";
tableHTML += "<table class='datatable'>";
tableHTML +="<tr align='left'> <td class='labelcell'>VLAN ID</td><td ><input type='text' name='vlanId' value='" + this.vlanId + "' ";
if(this.editFlag)
tableHTML +=" disabled";
tableHTML +="></input></td></tr>";
tableHTML +="<tr align='left'> <td class='labelcell'>IP Address</td><td ><input type='text' name='vlanip' value='" + this.vlanIP + "'></input></td></tr>";
tableHTML +="<tr align='left'> <td class='labelcell'>Network Mask</td><td ><input type='text' name='vlanmask' value='" + this.vlanMask + "'></input></td></tr></table></div>";
tableHTML += "<div class='containerheader' align='left'><h3>DHCP Server</h3></div>";
tableHTML += "<div class='genericcontainer'>";
tableHTML += "<table class='datatable'>";
tableHTML +="<tr align='left'> <td class='labelcell'>Server/Helper</td><td><select name='serverHelper' onchange='IPIConfig.onhelperChange();'><option value='none' " + (this.healperIP == 'none' ? 'selected' : '') + " >None</option><option value='internal' " + (this.healperIP == 'internal' ? 'selected' : '') + " >Internal</option><option value='external' " + (this.healperIP == 'external' ? 'selected' : '') + " >Redirect to External</option></td></tr>";
tableHTML +="</table></div>";
tableHTML +="<div id='helperOptions'></div>";
tableHTML += WebUtil.showApplyCancelCommandBar("","IPIConfig.ToggleCommands(this)","IPIConfig.onSubmit()","IPIConfig.checkMode()");
tableHTML +="</div>";
var x = document.getElementById ('displayArea');
if(x) {
x.innerHTML = tableHTML;
}
this.onhelperChange();
}
this.getdata=function()
{
this.olddhcp=new Array();
this.newdhcp=new Array();
this.poolname=new Array();
this.enabledDHCP="";
var execCommand = "?show ip dhcp database";
var xDoc =  WebUtil.execXml(WebUtil.execCommandContextXml+execCommand);
var dNode = null;
if (xDoc != null)
{
dNode = WebUtil.getResult (xDoc);
}
if (WebUtil.isError (dNode))
{
if(WebUtil.isError(dNode)=="Nothing configured")
{
}
else
{
alert("Error in retrieving DHCP information");
return;
}
}
for(n=0;n<dNode.childNodes.length;n++) {
var dataNode=dNode.childNodes[n].firstChild;
if(dataNode==null) continue;
if(dataNode.nodeValue.search("DHCP enabled") != -1)
this.enabledDHCP = "Enabled";
else if(dataNode.nodeValue.search("DHCP disabled") != -1)
this.enabledDHCP = "Disabled";
if(dataNode.nodeValue.indexOf('#')==-1) continue;
var name=JsspCore.trim(dataNode.nodeValue.substring(1));
if(name == "vlan" + this.vlanId + "-pool")
{
var length=this.olddhcp.length;
this.olddhcp[length]=new Object();
this.newdhcp[length]=new Object();
this.olddhcp[length].domainname="";
this.olddhcp[length].defaultrouter="";
this.olddhcp[length].dnsserver="";
this.olddhcp[length].days="";
this.olddhcp[length].min="";
this.olddhcp[length].sec="";
this.olddhcp[length].winsserver="";
this.olddhcp[length].network="";
this.olddhcp[length].netmask="";
this.olddhcp[length].range="";
this.olddhcp[length].poolname=name;
n++;
dataNode=dNode.childNodes[n].firstChild;
while(JsspCore.trim(dataNode.nodeValue)!='}')
{
var val=dataNode.nodeValue;
if(val.search("domain-name ")!=-1)
{
var startindex = val.indexOf("domain-name \"");
var lastindex=val.indexOf('"',startindex+13);
this.olddhcp[length].domainname=
val.substring(startindex+13,lastindex);
}
else if(val.search("routers")!=-1)
{
var startindex = val.indexOf("routers ");
var lastindex=val.indexOf(';',startindex);
this.olddhcp[length].defaultrouter=
val.substring(startindex+8,lastindex);
}
else if(val.search("netbios-name-servers")!=-1)
{
var startindex=val.indexOf("netbios-name-servers ");
var lastindex=val.indexOf(';',startindex);
this.olddhcp[length].winsserver=
val.substring(startindex+21,lastindex);
}
else if(val.search("domain-name-servers")!=-1)
{
var startindex=val.indexOf("domain-name-servers ");
var lastindex=val.indexOf(';',startindex);
this.olddhcp[length].dnsserver=
val.substring(startindex+20,lastindex);
}
else if(val.search("default-lease-time")!=-1)
{
var startindex =
val.indexOf("default-lease-time ");
var lastindex=val.indexOf(';',startindex);
this.olddhcp[length].lease=
val.substring(startindex+19,lastindex);
this.olddhcp[length].days=
parseInt(this.olddhcp[length].lease / 86400);
var remain=this.olddhcp[length].lease % 86400;
this.olddhcp[length].min=
parseInt(remain / 3600);
remain=remain%3600;
this.olddhcp[length].sec=remain / 60;
}
else if(val.search("subnet ")!=-1)
{
var startindex = val.indexOf("subnet ");
var lastindex=val.indexOf("netmask",startindex);
this.olddhcp[length].network=
val.substring(startindex+7,lastindex-1);
startindex = val.indexOf("netmask ");
lastindex=val.indexOf("{",startindex);
this.olddhcp[length].netmask=
val.substring(startindex+8,lastindex-1);
}
else if(val.indexOf('range ')!=-1)
{
var startindex = val.indexOf("range ");
var lastindex=val.indexOf(";",startindex);
var de=val.substring(startindex+6,lastindex);
de=JsspCore.trim(de);
var dearr=de.split(' ');
this.olddhcp[length].range+=dearr[0];
if(dearr.length>1)
this.olddhcp[length].range+="-"+dearr[1];
this.olddhcp[length].range+=" ";
}
n++;
dataNode=dNode.childNodes[n].firstChild;
}
}
}
for(var i=0;i<this.olddhcp.length;i++)
{
this.poolname[this.poolname.length]=this.olddhcp[i].poolname;
this.newdhcp[i].poolname=this.olddhcp[i].poolname;
this.newdhcp[i].defaultrouter=this.olddhcp[i].defaultrouter;
this.newdhcp[i].dnsserver=this.olddhcp[i].dnsserver;
this.newdhcp[i].winsserver=this.olddhcp[i].winsserver;
this.newdhcp[i].domainname=this.olddhcp[i].domainname;
this.newdhcp[i].days=this.olddhcp[i].days;
this.newdhcp[i].min=this.olddhcp[i].min;
this.newdhcp[i].sec=this.olddhcp[i].sec;
this.newdhcp[i].network=this.olddhcp[i].network;
this.newdhcp[i].netmask=this.olddhcp[i].netmask;
this.newdhcp[i].range=this.olddhcp[i].range;
}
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
this.storeCommands(true);
var tableHTML = "";
if(this.viewcommandlist != "")
{
for (var n = 0; n < this.viewcommandlist.length; n++)
{
tableHTML += this.viewcommandlist[n] + "<br>";
}
} else {
tableHTML = WebUtil.noChangeMsg;
}
elt.innerHTML = tableHTML;
}
}
this.onSubmit = function()
{
this.storeCommands(false);
if(this.viewcommandlist != "")
{
var res = "";
var vm=WebUtil.show('result',true);
for (var n = 0; n < this.viewcommandlist.length; n++)
{
var myDoc = WebUtil.execXml (WebUtil.execCommandContextXml + "?" + this.viewcommandlist[n]);
var dataNode = null;
if(myDoc != null)
dataNode = WebUtil.getResult(myDoc);
if(WebUtil.isError(dataNode))
{
res = "<font color='red'>Error in IPI cmd : " + this.viewcommandlist[n] + " :" + WebUtil.isError(dataNode)+"</font>";
vm.innerHTML=res;
return;
}
}
res = "<font color='blue'>Configuration Applied Successfully</font>";
vm.innerHTML=res
}
this.checkMode();
}
this.validateVlanId = function(vlanId)
{
if (!isNaN(vlanId))
{
return true;
}
else
{
var res = "Enter a valid Vlan Id.";
var clr = "red";
this.getResult(res,clr);
return false;
}
}
this.storeCommands = function(bDisplay)
{
var commands = new Array ();
this.viewcommandlist = new Array();
var vm = document.getElementsByName('vlanId')[0];
var vlanid = vm.value;
if(vlanid == "")
{
var res = "Enter a valid Vlan Id.";
var clr = "red";
this.getResult(res,clr);
vm.select();
return;
}
if(!this.validateVlanId(vlanid)) return;
var vm = document.getElementsByName('vlanip')[0];
var ip = vm.value;
if(ip != "")
{
var ipflag=WebUtil.validateIP(ip);
if(ipflag.length>0)
{
var res = "Invalid value for IP Address";
var clr = "red";
this.getResult(res,clr);
vm.select();
return;
}
}
var vm = document.getElementsByName('vlanmask')[0];
var mask = vm.value;
if(mask != "")
{
var maskflag=WebUtil.validateIP(mask);
if(maskflag.length>0)
{
var res = "Invalid value for network mask";
var clr = "red";
this.getResult(res,clr);
vm.select();
return;
}
}
if(this.healperIP == 'internal')
{
var vm=document.getElementsByName("defrouter1")[0];
var defaultrouter=vm.value;
if(defaultrouter!="")
{
var flag=WebUtil.validateIP(defaultrouter);
if(flag.length>0)
{
var res = "Invalid value for default router";
var clr = "red";
this.getResult(res,clr);
vm.select();
return;
}
}
var vm=document.getElementsByName("winsserver1")[0];
var winsserver=vm.value;
{
var servers=winsserver.split(' ');
for(n=0;n<servers.length;n++) {
if(servers[n].length==0) continue;
var flag=WebUtil.validateIP(servers[n]);
if(flag.length>0)
{
var res = "Invalid value for WINS server";
var clr = "red";
this.getResult(res,clr);
vm.select();
return;
}
}
}
var vm=document.getElementsByName("dnsserver1")[0];
var dnsserver=vm.value;
if(dnsserver!="")
{
var servers=dnsserver.split(' ');
for(n=0;n<servers.length;n++) {
if(servers[n].length==0) continue;
var flag=WebUtil.validateIP(servers[n]);
if(flag.length>0)
{
var res = "Invalid value for DNS server";
var clr = "red";
this.getResult(res,clr);
vm.select();
return;
}
}
}
else
{
var res = "DNS Server is required for APs to boot correctly";
var clr = "red";
this.getResult(res,clr);
return;
}
this.newdhcp = new Array();
var length=this.newdhcp.length;
this.newdhcp[length]=new Object;
this.newdhcp[length].poolname="vlan" + this.vlanId + "-pool";
this.newdhcp[length].defaultrouter=document.getElementsByName("defrouter1")[0].value;
this.newdhcp[length].dnsserver=document.getElementsByName("dnsserver1")[0].value;
this.newdhcp[length].winsserver=document.getElementsByName("winsserver1")[0].value;
this.newdhcp[length].domainname=document.getElementsByName("domainname1")[0].value;
this.newdhcp[length].days=document.getElementsByName("leasedays1")[0].value;
if(this.newdhcp[length].days=='')
this.newdhcp[length].days=0;
this.newdhcp[length].min=document.getElementsByName("leasehrs1")[0].value;
if(this.newdhcp[length].min=='')
this.newdhcp[length].min=0;
this.newdhcp[length].sec=document.getElementsByName("leasemins1")[0].value;
if(this.newdhcp[length].sec=='')
this.newdhcp[length].sec=0;
var ip=document.getElementsByName("vlanip")[0].value;
var iparray=ip.split(".");
var nm=document.getElementsByName('vlanmask')[0].value;
var nmarray=nm.split(".");
var nwaddr="";
for (var i=0; i<iparray.length; i++)
{
if (i>0)
nwaddr+=".";
nwaddr+=(parseInt(iparray[i])&parseInt(nmarray[i]));
}
this.newdhcp[length].network= nwaddr;
this.newdhcp[length].netmask= document.getElementsByName("vlanmask")[0].value;
this.newdhcp[length].range="";
this.command();
}
var extip = "";
if(this.healperIP == 'external')
{
var vm = document.getElementsByName("extIP")[0];
extip = vm.value;
var flag=WebUtil.validateIP(extip);
if(flag.length>0)
{
var res = "Invalid value for external IP";
var clr = "red";
this.getResult(res,clr);
vm.select();
return;
}
}
var vlanCmd = "interface vlan " + vlanid;
if(bDisplay)
{
var icommands = new Array(vlanCmd);
if(ip != "" && mask != "")
{
if(this.vlanIP !=ip || this.vlanMask != mask)
commands[commands.length] = "&nbsp;&nbsp;&nbsp;" + "ip address " + ip + " " + mask;
}
else if(ip == "" && mask == "")
{
commands[commands.length] = "&nbsp;&nbsp;&nbsp;" + "no ip address";
}
if(this.healperIP == 'external' && extip != this.oldhelperaddr)
{
commands[commands.length] = "&nbsp;&nbsp;&nbsp;" + " ip helper-address " + extip;
}
else if((this.healperIP == 'none' || this.healperIP == 'internal')&& this.oldhelperaddr !="")
{
commands[commands.length] = "&nbsp;&nbsp;&nbsp;" + " no ip helper-address " + this.oldhelperaddr;
}
if (commands.length>0)
commands = icommands.concat(commands);
}
else
{
var icommands = new Array(vlanCmd);
if(ip != "" && mask != "")
{
if(this.vlanIP !=ip || this.vlanMask != mask)
commands[commands.length] = vlanCmd + "$" + vlanCmd + " ip address " + ip + " " + mask;
}
else if(ip == "" && mask == "")
{
commands[commands.length] = vlanCmd + "$" + vlanCmd + " no ip address";
}
if(this.healperIP == 'external' && extip != this.oldhelperaddr)
{
commands[commands.length] = vlanCmd + "$" + vlanCmd + " ip helper-address " + extip;
}
else if((this.healperIP == 'none' || this.healperIP == 'internal')&& this.oldhelperaddr !="")
{
commands[commands.length] = vlanCmd + "$" + vlanCmd + " no ip helper-address " + this.oldhelperaddr;
}
if (commands.length>0)
commands = icommands.concat(commands);
}
for(var i =0;i<commands.length;i++)
{
this.viewcommandlist[this.viewcommandlist.length] = commands[i];
}
if(this.healperIP == 'internal')
{
if(this.enabledDHCP == "Disabled")
this.viewcommandlist[this.viewcommandlist.length] = "service dhcp";
if(bDisplay)
{
for(var i =0;i<this.displaycommands.length;i++)
{
this.viewcommandlist[this.viewcommandlist.length] = this.displaycommands[i];
}
}
else
{
for(var i =0;i<this.commands.length;i++)
{
this.viewcommandlist[this.viewcommandlist.length] = this.commands[i];
}
}
}
else if(this.healperIP == 'none')
{
if(this.enabledDHCP == "Enabled")
this.viewcommandlist[this.viewcommandlist.length] = "no service dhcp";
for(var i=0;i<this.olddhcp.length;i++)
{
if(bDisplay)
{
this.viewcommandlist[this.viewcommandlist.length] ="no ip dhcp pool \"" + this.olddhcp[i].poolname+ "\"";
}
else
{
this.viewcommandlist[this.viewcommandlist.length] ="no ip dhcp pool \"" + this.olddhcp[i].poolname+"\"";
}
}
}
else if(this.healperIP == 'external')
{
for(var i=0;i<this.olddhcp.length;i++)
{
if(bDisplay)
{
this.viewcommandlist[this.viewcommandlist.length] ="no ip dhcp pool \"" + this.olddhcp[i].poolname+ "\"";
}
else
{
this.viewcommandlist[this.viewcommandlist.length] ="no ip dhcp pool \"" + this.olddhcp[i].poolname+"\"";
}
}
}
}
this.command=function()
{
var count=0;
var count1=0;
this.commands=new Array();
this.displaycommands=new Array();
for(var i=0;i<this.olddhcp.length;i++)
{
var enflag=0;
if(this.newdhcp[i]!=null)
{
if(this.newdhcp[i].defaultrouter != "" && this.olddhcp[i].defaultrouter!=this.newdhcp[i].defaultrouter)
{
this.commands[count++]="ip dhcp pool \"" + this.newdhcp[i].poolname + "\" default-router " + this.newdhcp[i].defaultrouter;
this.displaycommands[count1++]=  "ip dhcp pool \"" + this.newdhcp[i].poolname + "\" default-router " + this.newdhcp[i].defaultrouter;
enflag=1;
}
if( this.olddhcp[i].winsserver!=this.newdhcp[i].winsserver)
{
if(this.newdhcp[i].winsserver != "") {
this.commands[count++]="ip dhcp pool \"" + this.newdhcp[i].poolname + "\" netbios-name-server " + this.newdhcp[i].winsserver;
this.displaycommands[count1++]="ip dhcp pool \"" + this.newdhcp[i].poolname + "\" netbios-name-server " + this.newdhcp[i].winsserver;
enflag=1;
}
else
this.newdhcp[i].winsserver= this.olddhcp[i].winsserver;
}
if( this.olddhcp[i].dnsserver !=this.newdhcp[i].dnsserver)
{
if(this.newdhcp[i].dnsserver != "") {
this.commands[count++]="ip dhcp pool \"" + this.newdhcp[i].poolname + "\" dns-server " + this.newdhcp[i].dnsserver;
this.displaycommands[count1++]="ip dhcp pool \"" + this.newdhcp[i].poolname +"\" dns-server " + this.newdhcp[i].dnsserver;
enflag=1;
}
else
this.newdhcp[i].dnsserver = this.olddhcp[i].dnsserver;
}
if(this.olddhcp[i].domainname!=this.newdhcp[i].domainname)
{
if(this.newdhcp[i].domainname != "") {
this.commands[count++]="ip dhcp pool \"" + this.newdhcp[i].poolname + "\" domain-name \"" + this.newdhcp[i].domainname+ "\"";
this.displaycommands[count1++]="ip dhcp pool \"" + this.newdhcp[i].poolname + "\" domain-name \"" + this.newdhcp[i].domainname + "\"";
enflag=1;
}
else
this.newdhcp[i].domainname= this.olddhcp[i].domainname;
}
if(this.olddhcp[i].days!=this.newdhcp[i].days || this.olddhcp[i].min!=this.newdhcp[i].min || this.olddhcp[i].sec!=this.newdhcp[i].sec)
{
this.commands[count++]="ip dhcp pool \"" + this.newdhcp[i].poolname + "\" lease " + this.newdhcp[i].days + " " + this.newdhcp[i].min + " " + this.newdhcp[i].sec;
this.displaycommands[count1++]="ip dhcp pool \"" + this.newdhcp[i].poolname + "\" lease " + this.newdhcp[i].days + " " + this.newdhcp[i].min + " " + this.newdhcp[i].sec;
enflag=1;
}
if(this.olddhcp[i].network!=this.newdhcp[i].network)
{
this.commands[count++]="ip dhcp pool \"" + this.newdhcp[i].poolname + "\" network " + this.newdhcp[i].network + " " +this.newdhcp[i].netmask ;
this.displaycommands[count1++]="ip dhcp pool \"" + this.newdhcp[i].poolname + "\" network " + this.newdhcp[i].network + " " +this.newdhcp[i].netmask ;
enflag=1;
}
if(this.olddhcp[i].netmask!=this.newdhcp[i].netmask)
{
this.commands[count++]="ip dhcp pool \"" + this.newdhcp[i].poolname + "\" network " + this.newdhcp[i].network + " " + this.newdhcp[i].netmask;
this.displaycommands[count1++]="ip dhcp pool \"" + this.newdhcp[i].poolname + "\" network " + this.newdhcp[i].network + " " + this.newdhcp[i].netmask;
enflag=1;
}
}
}
for(var j=this.olddhcp.length;j<this.newdhcp.length;j++)
{
var enflag=0;
if(this.newdhcp[j]!=null)
{
this.commands[count++]="ip dhcp pool \"" + this.newdhcp[j].poolname + "\"";
this.displaycommands[count1++]="ip dhcp pool \"" + this.newdhcp[j].poolname+"\"";
if(this.newdhcp[j].defaultrouter!="")
{
this.commands[count++]="ip dhcp pool " + this.newdhcp[j].poolname + " default-router " +  this.newdhcp[j].defaultrouter;
this.displaycommands[count1++]=WebUtil.getSpaceChar()+" default-router " + this.newdhcp[j].defaultrouter;
enflag=1;
}
if(	this.newdhcp[j].winsserver!="")
{
this.commands[count++]="ip dhcp pool \"" + this.newdhcp[j].poolname + "\" netbios-name-server " + this.newdhcp[j].winsserver;
this.displaycommands[count1++]=WebUtil.getSpaceChar()+" netbios-name-server " + this.newdhcp[j].winsserver;
enflag=1;
}
if(	this.newdhcp[j].dnsserver!="")
{
this.commands[count++]="ip dhcp pool \"" + this.newdhcp[j].poolname + "\" dns-server " + this.newdhcp[j].dnsserver;
this.displaycommands[count1++]=WebUtil.getSpaceChar()+" dns-server " + this.newdhcp[j].dnsserver;
enflag=1;
}
if(	this.newdhcp[j].domainname!="")
{
this.commands[count++]="ip dhcp pool \"" + this.newdhcp[j].poolname + "\" domain-name \"" + this.newdhcp[j].domainname + "\"";
this.displaycommands[count1++]=WebUtil.getSpaceChar()+ " domain-name " + this.newdhcp[j].domainname;
enflag=1;
}
if((this.newdhcp[j].days!='') || (this.newdhcp[j].min!='')||(this.newdhcp[j].sec!=''))
{
if(this.newdhcp[j].days=="")
this.newdhcp[j].days='0';
if(this.newdhcp[j].min=="")
this.newdhcp[j].min='0';
if(this.newdhcp[j].sec=="")
this.newdhcp[j].sec='0';
this.commands[count++]="ip dhcp pool \"" + this.newdhcp[j].poolname + "\" lease " + this.newdhcp[j].days + " " + this.newdhcp[j].min + " " + this.newdhcp[j].sec;
this.displaycommands[count1++]=WebUtil.getSpaceChar()+ " lease " + this.newdhcp[j].days + " " + this.newdhcp[j].min + " " + this.newdhcp[j].sec;
enflag=1;
}
if(	this.newdhcp[j].network!="" && this.newdhcp[j].netmask!="")
{
this.commands[count++]="ip dhcp pool \"" + this.newdhcp[j].poolname + "\" network " + this.newdhcp[j].network + " " + this.newdhcp[j].netmask;
this.displaycommands[count1++]=WebUtil.getSpaceChar()+ " network " + this.newdhcp[j].network + " " + this.newdhcp[j].netmask;
enflag=1;
}
}
if(enflag==1)
this.displaycommands[count1++]="!";
}
}
this.onhelperChange = function() {
this.healperIP = document.getElementsByName('serverHelper')[0].value;
var tableHTML = "";
if(this.healperIP == 'none') {
var helperOptions = document.getElementById('helperOptions');
if(helperOptions) {
helperOptions.innerHTML = tableHTML;
}
}
else if(this.healperIP == 'internal') {
var defrouter1 = '';
var dnsserver1 = '';
var domainname1 ='';
var winsserver1 = '';
var leasedays1 = '';
var leasehrs1 = '';
var leasemins1 = '';
var networkaddr1 = '';
var netmask1 ='';
for (var i=0;i<this.newdhcp.length;i++)
{
if(this.newdhcp[i]!=null)
{
defrouter1 = this.newdhcp[i].defaultrouter;
dnsserver1 = this.newdhcp[i].dnsserver;
domainname1 =this.newdhcp[i].domainname;
winsserver1 =this.newdhcp[i].winsserver;
leasedays1=this.newdhcp[i].days;
leasehrs1 =this.newdhcp[i].min;
leasemins1 = this.newdhcp[i].sec;
networkaddr1 =this.newdhcp[i].network;
netmask1 =this.newdhcp[i].netmask;
}
}
tableHTML += "<div class='genericcontainer'>";
tableHTML += "<table class='datatable'>";
tableHTML += "<tr align='left'><td class='labelcell'>Default Router</td><td ><input type='text' size='20' name='defrouter1' value=" +defrouter1 + "></td></tr>";
tableHTML += "<tr align='left'><td class='labelcell'>DNS Servers </td><td><input type='text' size='20' name='dnsserver1' value=" +dnsserver1 + "><font color='blue'> (Multiple DNS Servers should be separated by spaces)</font></td></tr>";
tableHTML += "<tr align='left'><td class='labelcell'>Domain Name</td><td><input type='text' size='20' name='domainname1' value=" + domainname1+ "></td></tr>";
tableHTML += "<tr align='left'><td class='labelcell'>WINS Servers </td><td><input type='text' size='20' name='winsserver1' value=" + winsserver1+ "><font color='blue'> (Multiple WINS Servers should be separated by spaces)</font></td></tr>";
tableHTML += "<tr align='left'><td class='labelcell'>Lease</td><td><input type='text' size='5' name='leasedays1' value=" +leasedays1 + "> Days   <input type='text' size='5' name='leasehrs1' value=" + leasehrs1+ "> Hrs   <input type='text' size='5' name='leasemins1' value=" + leasemins1 + "> Mins</td></td></td></tr>";
tableHTML += "</table></div>";
var helperOptions = document.getElementById('helperOptions');
if(helperOptions) {
helperOptions.innerHTML = tableHTML;
}
}
else if(this.healperIP == 'external') {
var extIP = '';
for (var i=0;i<this.helperList.length;i++)
{
if(this.helperList[i]!=null)
{
extIP = this.helperList[i].extIP;
}
}
tableHTML += "<table class='datatable'>";
tableHTML += "<tr align='left'><td class='labelcell'>IP Address</td><td ><input type='text' size='20' name='extIP' value=" + extIP + "></td></tr>";
tableHTML += "</table>";
var helperOptions = document.getElementById('helperOptions');
if(helperOptions) {
helperOptions.innerHTML = tableHTML;
}
}
}
this.saveContent=function() {
var vlanId = document.getElementsByName('vlanId')[0].value;
var vlanIp= document.getElementsByName('vlanip')[0].value;
var vlanMask = document.getElementsByName('vlanmask')[0].value;
var serverHelper = document.getElementsByName('serverHelper')[0].value;
if(vlanId.length == 0 ) {
var res = "Vlan ID should not be null.";
var clr = "red";
this.getResult(res,clr);
return false;
}
if(vlanIp.length>0) {
var flag=WebUtil.validateIP(vlanIp);
if(flag.length>0)
{
var res = "Invalid value for vlan IP.";
var clr = "red";
this.getResult(res,clr);
return false;
}
}
if(vlanMask.length>0) {
var flag=WebUtil.validateIP(vlanMask);
if(flag.length>0)
{
var res = "Invalid value for network mask.";
var clr = "red";
this.getResult(res,clr);
return false;
}
}
this.vlanId=vlanId;
this.vlanIP =vlanIp;
this.vlanMask=vlanMask;
this.healperIP=serverHelper;
}
this.editCurrentIPI=function(vlan){
this.editFlag=true;
for(var i=0;i<this.ipiList.length;i++)
{
if(this.ipiList[i]!=null)
{
if(this.ipiList[i].vlanId == vlan)
{
this.vlanId = this.ipiList[i].vlanId;
this.vlanIP=this.ipiList[i].ip;
this.vlanMask=this.ipiList[i].netMask;
this.getdata();
this.show();
this.newhelperaddr = "";
this.oldhelperaddr = "";
if(this.enabledDHCP == "Enabled" && this.olddhcp.length >0)
{
document.getElementsByName('serverHelper')[0].value = "internal";
this.onhelperChange();
}
else
{
this.chk_External();
if(this.newhelperaddr != "")
{
document.getElementsByName('serverHelper')[0].value = "external";
this.onhelperChange();
document.getElementsByName("extIP")[0].value = this.newhelperaddr;
}
}
}
}
}
}
this.chk_External=function()
{
var xDoc1 =
WebUtil.execXml("/screens/cmnutil/getRunningConfig.xml"+"?8212");
var dataNode1 = null;
if (xDoc1 != null)
{
dataNode1 = WebUtil.getResult (xDoc1);
}
if (WebUtil.isError (dataNode1))
{
alert ("Error getting Running config information:" +
WebUtil.isError (dataNode1));
return;
}
for(var k=0;k < dataNode1.childNodes.length;k++)
{
var searchstr = "interface vlan ";
var vlanid = "";
if(dataNode1.childNodes[k].firstChild != null)
vlanid = dataNode1.childNodes[k].firstChild.nodeValue;
if(vlanid != "")
{
if(vlanid.indexOf(searchstr) != -1)
{
var vln = vlanid.substr(searchstr.length,vlanid.length);
if(vln == this.vlanId)
{
for(var m=k+1;m < dataNode1.childNodes.length;m++)
{
var helpaddr = dataNode1.childNodes[m].firstChild.nodeValue;
if(helpaddr == "!")
break;
if(helpaddr.search("ip helper-address ")!= -1)
{
this.newhelperaddr =helpaddr.substring(("ip helper-address ").length,helpaddr.length);
this.oldhelperaddr =helpaddr.substring(("ip helper-address ").length,helpaddr.length);
}
}
}
}
}
}
}
this.deleteCurrentIPI = function(index) {
this.ipiList[index]=null;
this.checkMode();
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
}
IPIConfig = new IPIConfig();
