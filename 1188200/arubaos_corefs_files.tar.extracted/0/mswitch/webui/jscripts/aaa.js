
function Aaa ()
{
this.URL="/screens/switch/config_controller.html?mode=";
this.checkMode = function()
{
var q = new JsxwQuery();
var mode = q.getValue("mode");
var msg = q.getValue("msg");
switch(mode) {
case "Services":
Services.display(msg);
break;
case "ServiceAdd":
Services.getServices();
Services.addNewService();
break;
case "ServiceEdit":
Services.getServices();
Services.onEditService(q.getValue('service'));
break;
case "DestinationAdd":
Destinations.getDestinations();
Destinations.addEditDestination(null);
break;
case "DestinationEdit":
Destinations.getDestinations();
Destinations.addEditDestination(q.getValue('dest'));
break;
case "Destinations":
Destinations.display(msg);
break;
case "DNS":
Domainnames.display();
break;
case "Bwm":
Bwm.display(msg);
break;
case "NatPool":
NatPool.display(msg);
break;
case "TimeRange":
TimeRange.display(msg);
break;
case "TimeRangeAdd":
TimeRange.AddEditTimeRange(null);
break;
case "TimeRangeEdit":
TimeRange.AddEditTimeRange(q.getValue('timerange'));
break;
default:
Services.display(msg);
break;
}
}
this.getHeaderHTML = function(channel)
{
var choiceS = "";
var choiceD = "";
var choiceB = "";
var choiceDi = "";
var choiceDn = "";
var choiceN = "";
var choiceT = "";
if(channel == "Services")
{
choiceS = "class=active ";
}
else if ( channel == "Destinations")
choiceD = "class=active ";
else if ( channel == "Bwm")
choiceB = "class=active ";
else if(channel =='TimeRange')
choiceT="class=active";
else if(channel =='DNS')
choiceDn="class=active";
else
choiceN= "class=active ";
var tableHTML = "<UL id=tablist>";
if(WebUtil.isLicenseKeyInstalled(WebUtil.WLAN_SGW))
tableHTML += "<LI id=nav-1><A "+choiceS+ " href=\""+Aaa.URL+"Services\">Services</A>";
if(WebUtil.isLicenseKeyInstalled(WebUtil.WLAN_SGW))
tableHTML += "<LI id=nav-1><A "+choiceD+ " href=\""+Aaa.URL+"Destinations\">Destinations</A>";
if(WebUtil.isLicenseKeyInstalled(WebUtil.WLAN_SGW))
tableHTML += "<LI id=nav-1><A "+choiceB+ " href=\""+Aaa.URL+"Bwm\">Bandwidth Contracts</A>";
if(WebUtil.isLicenseKeyInstalled(WebUtil.WLAN_SGW))
tableHTML += "<LI id=nav-1><A "+choiceDn+ " href=\""+Aaa.URL+"DNS\">Domain Names</A>";
if(WebUtil.isLicenseKeyInstalled(WebUtil.WLAN_SGW))
tableHTML += "<LI id=nav-1><A "+choiceN+ " href=\""+Aaa.URL+"NatPool\">NAT Pools</A>";
if(WebUtil.isLicenseKeyInstalled(WebUtil.WLAN_SGW))
tableHTML += "<LI id=nav-1><A "+choiceT+ " href=\""+Aaa.URL+"TimeRange\">Time Range</A>";
tableHTML += "</LI></UL>";
return tableHTML;
}
}
Aaa = new Aaa ();
function Bwm ()
{
this.contracts=new Array();
this.display = function ()
{
ArciNavList.setActive('Stateful Firewall');
ArciHelper.setTitle("Advanced Services Bandwidth Contracts Configuration");
var tableHTML= "<h2 class='sectiontitle' align='left'><em> Advanced Services > Stateful Firewall > </em> Bandwidth Contracts</h2>";
tableHTML+= ConfigSwitchHeader.getStatefulFirewallHeaderHTML ('bw');
var xDoc =
WebUtil.execXml (WebUtil.execCommandContextXml +
"?show aaa bandwidth-contracts");
tableHTML += "<div id='tabcontentscontainer'>";
tableHTML += "<div id='sectioncontent' class='genericcontainer'><table class='datatable zebrastrip'><tbody><tr>";
tableHTML +=
"<th>Name</th><th>Bandwidth</th><th>Action</th></tr>";
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode))
{
alert ("Error getting aaa bandwidthcontracts");
return;
}
var tableNode = dataNode.childNodes[0];
var rowOdd = true;
this.contracts=new Array();
for (n = 1; n < tableNode.childNodes.length; n++)
{
var contract =
tableNode.childNodes[n].childNodes[0].firstChild.nodeValue;
var rate =
tableNode.childNodes[n].childNodes[2].firstChild.nodeValue;
rate = rate / 1000;
var length=this.contracts.length;
this.contracts[length]=new Object();
contract=WebUtil.trimString(contract);
this.contracts[length].name=contract;
this.contracts[length].rate=rate;
var rowClass = rowOdd ? 'darkrow' : 'lightrow';
rowOdd = !rowOdd;
tableHTML +=
"<tr class=\"" + rowClass + "\"><td>" + contract + "</td>";
tableHTML +=
"<td>" + rate +
" kbps</td><td><input type=\"button\" value=\" Edit \"  "+WebUtil.isMaster()+" class=\"button\" onClick=\"Bwm.onEditContract('" + contract + "','"+length+"')\""+SwitchMainTree.shouldEnable()+"> <input type=\"button\" value=\" Delete \"  "+WebUtil.isMaster()+" class=\"button\" onClick=\"Bwm.onDeleteContract('"
+ contract + "')\""+SwitchMainTree.shouldEnable()+"></td> </tr>";
tableHTML +=
"<tr class='detailsrow' id='Bwm_" + length +
"' style='display:none'><td class='detailscell' colspan='3'></td></tr>";
}
tableHTML +=
"<tr class=\"darkrow datatableplaintr\"><td colspan=\"3\"><input type=\"button\" value=\" Add\" class=\"button\"  "+WebUtil.isMaster()+" onClick=\"Bwm.addNewContract()\""+SwitchMainTree.shouldEnable()+"></td></tr>";
tableHTML += "</table>";
tableHTML += "</div><div style='width:100%' id=\"add\"></div>";
tableHTML += "</div>";
var vm = WebUtil.show ('displayArea', true);
vm.innerHTML = tableHTML;
}
this.cancel = function ()
{
WebUtil.show ('add', false);
}
this.addNewContract = function ()
{
var tableHTML = "<table width=100% class=\"datatable\"><tr>";
tableHTML += "<th colspan=2>Add New Bandwidth Contract</th></tr>";
tableHTML += "<tr class=\"darkrow\"><td class='labelcell'>Contract Name</td>";
tableHTML +=
"<td><input type=\"text\" length=\"10\" maxlength=128 name='contract'></td> </tr>";
tableHTML += "<tr class=\"lightrow\"><td class='labelcell'>Bandwidth</td>";
tableHTML +=
"<td><input type=\"text\" size=\"10\" name='bw'>  <select name=\'metrics'><option value='kbits'>kbps<option value='mbits'>mbps</select></td> </tr>";
tableHTML +=
"<tr class=\"darkrow\"><td colspan=\"2\" align=\"right\"><input type=\"button\" value=\" Done \" class=\"button\" onClick=\"Bwm.onAddContract()\">&nbsp;<input type=\"button\" value=\" Cancel \" class=\"button\" onClick=\"Bwm.cancel()\"></td></tr>";
tableHTML+="<tr><td colspan=2><div id='commands-container' class='genericcontainer'>";
tableHTML+="<div class='containerheader'><h3>Commands</h3><a href=\"javascript:void(0);\" onClick=\"Bwm.ToggleCommands(this,0);\">View Commands</a/></div>";
tableHTML+="<div id='commands'></div></div></td></tr>";
tableHTML += "</table>";
var vm = WebUtil.show ('add', true);
vm.innerHTML = tableHTML;
WebUtil.sortOptions(document.getElementsByName("metrics")[0]);
}
this.cancelEdit = function(index)
{
var vm = WebUtil.show ("Bwm_" + index, false);
var vm = WebUtil.show ('add', false);
}
this.onEditContract = function (serverName, index)
{
var tableHTML = "<table width=100% class=\"datatable\"><tr>";
tableHTML += "<th colspan=\"2\">Edit Bandwidth Contract</th></tr>";
tableHTML += "<tr class=\"darkrow\"><td class='labelcell'>Contract Name</td>";
tableHTML +=
"<td><input type=\"text\" length=\"10\" name='contract' maxlength=128 value='"+this.contracts[index].name+"'></td> </tr>";
tableHTML += "<tr class=\"lightrow\"><td class='labelcell'>Bandwidth</td>";
tableHTML +=
"<td><input type=\"text\" size=\"10\" name='bw' value='"+this.contracts[index].rate+"'>  <select name=\'metrics'><option value='kbits'>kbps<option value='mbits'>mbps</select></td> </tr>";
tableHTML +=
"<tr class=\"darkrow\"><td colspan=\"2\" align=\"right\"> <input type=\"button\" value=\" Done \" class=\"button\" onClick=\"Bwm.onAddContract()\">&nbsp;<input type=\"button\" value=\" Cancel \" class=\"button\" onClick=\"Bwm.cancelEdit('"+index+"')\"></td></tr>";
tableHTML+="<tr><td colspan=2><div id='commands-container' class='genericcontainer'>";
tableHTML+="<div class='containerheader'><h3>Commands</h3><a href=\"javascript:void(0);\" onClick=\"Bwm.ToggleCommands(this,1);\">View Commands</a/></div>";
tableHTML+="<div id='commands'></div></div></td></tr>";
tableHTML += "</table>";
var vm = WebUtil.show ('add', true);
vm.innerHTML = tableHTML;
WebUtil.sortOptions(document.getElementsByName("metrics")[0]);
}
this.onDeleteContract = function (serviceName)
{
if(!confirm("Are you sure you want to delete bandwidth contract "+serviceName+"?"))
return;
var command = "no aaa bandwidth-contract \"" + serviceName+"\"";
var xDoc =
WebUtil.execXml (WebUtil.execCommandContextXml + "?" + command);
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode))
{
alert ("Error deleting bandwidth contract:" +
WebUtil.isError (dataNode));
return;
}
location=Aaa.URL+"bw";
}
this.ToggleCommands = function(srcElt,okapplyflag) {
elt=document.getElementById('commands');
if(elt.style.display=='block') {
elt.style.display='none';
srcElt.innerHTML='View Commands';
}
else {
elt.style.display='block';
srcElt.innerHTML='Hide Commands';
var commands = Bwm.getCommands(okapplyflag);
var cmdtext=document.getElementById('commands');
var text = '';
if(commands!=null) {
for (n = 0; n < commands.length; n++)
text += commands[n] + "<br>";
}
cmdtext.innerHTML =text;
}
}
this.getCommands = function (okapplyflag)
{
var commands=new Array();
var command = "aaa bandwidth-contract ";
var vm = document.getElementsByName ('contract')[0];
var service = vm.value;
if (service.length == 0)
{
alert ("Enter a valid contract name");
return new Array();
}
if(okapplyflag === 0) {
command += "\""+JsspCore.sgmlEntityEncode(service)+"\"";
}else{
command += "\""+service+"\"";
}
vm = document.getElementsByName ('metrics')[0];
var units = (vm.value=="kbits")?1:1000;
command += " " + vm.value;
vm = document.getElementsByName ('bw')[0];
var bw = parseInt(vm.value);
if(bw.toString()!=vm.value || (bw*units)<256 || (bw*units)>2000000)
{
alert("Please enter a valid bandwidth value between 256 kbps and 2000 mbps");
vm.select();
return new Array();
}
command += " \"" + vm.value+"\"";
commands[commands.length]=command;
return commands;
}
this.onAddContract = function ()
{
var commands=this.getCommands(0);
if (commands==null || commands.length==0)
return;
var xDoc =
WebUtil.execXml (WebUtil.execCommandContextXml + "?" + commands[0]);
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode))
{
alert ("Error adding bandwidth contract:" +
WebUtil.isError (dataNode));
return;
}
location=Aaa.URL+"bw";
}
}
Bwm = new Bwm ();
BWContractExceptionList = function() {
this.exceptionList = [];
this.internalExceptionList = [];
this.display = function() {
ArciNavList.setActive('Stateful Firewall');
ArciHelper.setTitle("VLAN Bandwidth Contracts MAC Exception List");
var xDoc = null;
var dataNode = null;
var tableNode = null;
var tableHTML = null;
var rowOdd = true;
tableHTML = "<h2 class='sectiontitle' align='left'><em> Advanced Services > Stateful Firewall > </em>"
+ "VLAN Bandwidth Contracts MAC Exception List</h2>";
tableHTML += ConfigSwitchHeader.getStatefulFirewallHeaderHTML ('bwel');
tableHTML += "<div id=\"tabcontentscontainer\">";
tableHTML += "<div id=\"sectioncontent\" class=\"genericcontainer\"><table class=\"datatable zebrastrip\"><tbody>";
tableHTML += "<tr><th>MAC Address</th><th>Action</th></tr>";
xDoc = WebUtil.execXml (WebUtil.execCommandContextXml + "?show vlan-bwcontract-explist internal");
dataNode = xDoc != null ? WebUtil.getResult(xDoc) : null;
if (WebUtil.isError(dataNode)) {
alert ("Error getting pre-configured VLAN Bandwidth Contracts MAC Exception List.");
return;
}
tableNode = dataNode.childNodes[0];
for (var n = 1; n < tableNode.childNodes.length; n++)
{
var macAddr = tableNode.childNodes[n].childNodes[0].firstChild.nodeValue;
this.internalExceptionList[this.internalExceptionList.length] = macAddr;
var rowClass = rowOdd ? "darkrow" : "lightrow";
rowOdd = !rowOdd;
tableHTML += "<tr class=\"" + rowClass + "\"><td><span style=\"font-style: italic;\">" + macAddr
+ "&nbsp;&nbsp;(Pre-configured)</span></td>";
tableHTML += "<td><input type=\"button\" value=\" Delete \" " + WebUtil.isMaster()
+ " class=\"button\" onclick=\"BWContractExceptionList.deleteException('" + macAddr
+ "')\" DISABLED></td></tr>";
}
xDoc = WebUtil.execXml (WebUtil.execCommandContextXml + "?show vlan-bwcontract-explist");
dataNode = xDoc != null ? WebUtil.getResult(xDoc) : null;
if (WebUtil.isError(dataNode)) {
alert ("Error getting pre-configured VLAN Bandwidth Contracts MAC Exception List.");
return;
}
tableNode = dataNode.childNodes[0];
for (n = 1; n < tableNode.childNodes.length; n++) {
var macAddr = tableNode.childNodes[n].childNodes[0].firstChild.nodeValue;
this.exceptionList[this.exceptionList.length] = macAddr;
var rowClass = rowOdd ? "darkrow" : "lightrow";
rowOdd = !rowOdd;
tableHTML += "<tr class=\"" + rowClass + "\"><td>" + macAddr + "</td>";
tableHTML += "<td><input type=\"button\" value=\" Delete \" " + WebUtil.isMaster()
+ " class=\"button\" onclick=\"BWContractExceptionList.deleteException('" + macAddr
+ "')\"></td></tr>";
}
if (this.internalExceptionList.length + this.exceptionList.length < 1) {
tableHTML += "<tr><td colspan=\"3\">VLAN Bandwidth Contracts MAC Exception List not available</td></tr>";
}
tableHTML += "<tr class='datatableplaintr'><td colspan=\"3\"></td></tr>";
tableHTML += "<tr class=\"darkrow datatableplaintr\"><td colspan=\"3\"><input type=\"button\" value=\" Add \""
+ " class=\"button\" " + WebUtil.isMaster()
+ " onclick=\"BWContractExceptionList.displayAddExceptionForm()\"></td></tr>";
tableHTML += "</table></div>";
tableHTML += "<div style=\"width: 100%\" id=\"addExceptionForm\"></div>";
tableHTML += "</div>";
var vm = WebUtil.show('displayArea', true);
vm.innerHTML = tableHTML;
}
this.displayAddExceptionForm = function() {
var tableHTML = "<table width=100% class=\"datatable\"><tr>";
tableHTML += "<th colspan=2>Add New VLAN Bandwidth Contract MAC Exception</th></tr>";
tableHTML += "<tr class=\"darkrow\"><td class='labelcell'>MAC Address</td>";
tableHTML += "<td><input type=\"text\" length=\"20\" maxlength=17 name='macAddr'></td> </tr>";
tableHTML += "<tr class=\"lightrow\"><td colspan=\"2\" align=\"right\">"
tableHTML += "<input type=\"button\" value=\" Add \" class=\"button\""
+ " onclick=\"BWContractExceptionList.addException()\">&nbsp;&nbsp;";
tableHTML += "<input type=\"button\" value=\" Cancel \" class=\"button\""
+ " onclick=\"BWContractExceptionList.cancelAddException()\"></td></tr>";
tableHTML += "<tr><td colspan=2><div id=\"commands-container\' class=\"genericcontainer\">";
tableHTML += "<div class=\"containerheader\"><h3>Commands</h3><a href=\"javascript:void(0);\""
+ " onclick=\"BWContractExceptionList.ToggleCommands(this, 0);\">View Commands</a/></div>";
tableHTML += "<div id=\"commands\"></div></div></td></tr>";
tableHTML += "</table>";
var vm = WebUtil.show('addExceptionForm', true);
vm.innerHTML = tableHTML;
}
this.addException = function() {
var commands = this.getCommands(0);
if (commands == null || commands.length == 0) {
return;
}
var xDoc = WebUtil.execXml (WebUtil.execCommandContextXml + "?" + commands[0]);
var dataNode = null;
if (xDoc != null) {
dataNode = WebUtil.getResult (xDoc);
}
if (WebUtil.isError (dataNode)) {
alert ("Error adding VLAN Bandwidth Contract MAC Exception:\n" + WebUtil.isError (dataNode));
return;
}
location = Aaa.URL + "bwel";
}
this.cancelAddException = function() {
WebUtil.show ('addExceptionForm', false);
}
this.deleteException = function(macAddr) {
var confirmMsg = "Are you sure you want to remove the MAC address " + macAddr
+ " from VLAN Bandwidth Contract MAC Exception List?";
if (!confirm(confirmMsg)) {
return;
}
var command = "no vlan-bwcontract-explist mac \"" + macAddr + "\"";
var xDoc = WebUtil.execXml(WebUtil.execCommandContextXml + "?" + command);
var dataNode = null;
if (xDoc != null) {
dataNode = WebUtil.getResult(xDoc);
}
if (WebUtil.isError (dataNode)) {
alert ("Error deleting VLAN Bandwidth Contract MAC Exception:\n" + WebUtil.isError(dataNode));
return;
}
location = Aaa.URL + "bwel";
}
this.ToggleCommands = function(srcElt, okapplyflag) {
var elt = document.getElementById('commands');
if (elt.style.display == 'block') {
elt.style.display = 'none';
srcElt.innerHTML = 'View Commands';
} else {
elt.style.display = 'block';
srcElt.innerHTML = 'Hide Commands';
var commands = BWContractExceptionList.getCommands(okapplyflag);
var cmdtext = document.getElementById('commands');
var text = '';
if (commands != null) {
for (var n = 0; n < commands.length; n++) {
text += commands[n] + "<br>";
}
}
cmdtext.innerHTML = text;
}
}
this.getCommands = function(okapplyflag) {
var commands = new Array();
var command = "vlan-bwcontract-explist ";
var vm = document.getElementsByName ('macAddr')[0];
var macAddr = vm.value;
if (macAddr.length == 0 || !WebUtil.validateMacAddress(macAddr)) {
alert ("Enter a valid MAC Address.");
return new Array();
}
command += "mac \"" + macAddr + "\"";
commands[commands.length] = command;
return commands;
}
}
var BWContractExceptionList = new BWContractExceptionList();
function Services () {
this.services=new Array();
this.getServices = function () {
var xDoc = WebUtil.execXml (WebUtil.execCommandContextXml + "?show netservice");
var dataNode = null;
if (xDoc != null) {
dataNode = WebUtil.getResult (xDoc);
}
if (WebUtil.isError (dataNode)) {
alert ("Error getting services:"+WebUtil.isError(dataNode));
WebUtil.stopWait();
return;
}
this.services=new Array();
var tableNode = dataNode.childNodes[0];
var rowOdd = true;
for (n = 0; n < tableNode.childNodes.length; n++) {
var rowClass = rowOdd ? 'darkrow' : 'lightrow';
rowOdd = !rowOdd;
var data = tableNode.childNodes[n];
var service = data.childNodes[0].firstChild.nodeValue;
var protocol = data.childNodes[1].firstChild.nodeValue;
if(data.childNodes[2].firstChild.nodeValue)
var ports = data.childNodes[2].firstChild.nodeValue;
var alg = data.childNodes[3].hasChildNodes() ? data.childNodes[3].firstChild.nodeValue : '';
var endport = "";
var startport = "";
if(ports.match(new RegExp("-"))){
var v = ports.split ('-');
if(v)
startport = v[0];
endport = v[1];
} else {
var v = ports.split (' ');
var portString = "";
if (v.length > 1){
for(var i=0;i<v.length;i++){
if(v[i])
portString +=v[i]+",";
}
portString = JsspCore.trim(portString);
portString = portString.substring(0,portString.lastIndexOf(","));
startport = portString;
} else {
startport = v[0];
}
}
var length=this.services.length;
this.services[length]=new Object();
this.services[length].service=service;
this.services[length].protocol=protocol;
this.services[length].startport=startport;
this.services[length].endport=endport;
this.services[length].alg = alg;
}
}
this.display = function () {
ArciNavList.setActive('Stateful Firewall');
ArciHelper.setTitle("Advanced Services Network Services Configuration");
var tableHTML= "<h2 class=\"sectiontitle\" align=\"left\"><em>Advanced Services > Stateful Firewall > </em>Network Services</h2>";
tableHTML+= ConfigSwitchHeader.getStatefulFirewallHeaderHTML ('ns');
tableHTML += "<div id=\"tabcontentscontainer\">";
tableHTML += "<div id=\"sectioncontent\" class=\"genericcontainer\"><table class=\"datatable zebrastrip\"><tbody><tr>";
tableHTML += "<th>Name</th><th>Protocol</th><th>Port</th><th>End Port</th>"
+ "<th title=\"Application Level Gateway\">ALG</th><th>Action</th></tr>";
this.getServices();
var rowOdd = true;
for (n = 1; n < this.services.length; n++)
{
var rowClass = rowOdd ? 'darkrow' : 'lightrow';
rowOdd = !rowOdd;
tableHTML += "<tr class='"+rowClass+"'><td width=\"30%\">" + this.services[n].service + "</td><td width=\"15%\">"
+ this.services[n].protocol + "</td><td width=\"10%\">" + this.services[n].startport
+ "</td><td width=\"10%\">" + this.services[n].endport + "</td><td width=\"10%\">"
+ this.services[n].alg + "</td><td class=\"actionscell\" width=\"25%\"><input type=\"button\" "
+ WebUtil.isMaster() + " class=\"button\" value=\" Edit \" onclick=\"location='" + Aaa.URL
+ "nsEdit&service=" + this.services[n].service + "'\"" + SwitchMainTree.shouldEnable()
+ ">  <input type=\"button\" value=\" Delete \"  " + WebUtil.isMaster()
+ " class=\"button\" onclick=\"Services.onDeleteService('"
+ this.services[n].service + "')\""+SwitchMainTree.shouldEnable()+"></td></tr>";
tableHTML += "<tr class=\"detailsrow\" id=\"Service_" + length
+ "\" style=\"display:none\"><td class=\"detailscell\" colspan=\"5\"></td></tr>";
}
tableHTML += "<tr class=\"darkrow datatableplaintr\"><td colspan=\"6\"><input type=\"button\" value=\" Add \"  "
+ WebUtil.isMaster() + " class=\"button\" onclick=\"location='" + Aaa.URL + "nsAdd'\""
+ SwitchMainTree.shouldEnable() + "></td></tr>";
tableHTML += "</table></div></div><div id=\"add\"></div>";
tableHTML += "</div>";
var vm = WebUtil.show ('displayArea', true);
vm.innerHTML = tableHTML;
WebUtil.stopWait();
}
this.cancel = function () {
WebUtil.show ('add', false);
}
this.addNewService = function () {
ArciNavList.setActive('Stateful Firewall');
ArciHelper.setTitle("Advanced Services Add Network Services Configuration");
var tableHTML = "<DIV id=titlenbuttons>";
tableHTML+= "<H2 class=sectiontitle align=\"left\"><em>Advanced Services > Stateful Firewall > </em> Add Network Service</H2>";
tableHTML+= ConfigSwitchHeader.getStatefulFirewallHeaderHTML ('ns');
tableHTML += "<DIV id=toppagebuttons><INPUT class=button onclick=\"location='" + Aaa.URL
+ "ns'\" type=button value=\"&laquo; Back\"></DIV></DIV>";
tableHTML += "<div id=\"tabcontentscontainer\">";
tableHTML += "<div id=\"sectioncontent\" class=\"genericcontainer\"><table class=\"datatable\" width=\"100%\"><tbody><tr>";
tableHTML += "<tr class=\"darkrow\"><td class=\"labelcell\" width=\"50%\">Service Name</td>";
tableHTML += "<td width=\"50%\"><input type=\"text\" name=\"servicename\" size=\"10\" maxlength=\"128\"></td> </tr>";
tableHTML += "<tr class=\"lightrow\"><td class=\"labelcell\">Protocol</td>";
tableHTML += "<td><input type=\"radio\" class=\"radiocheckbox\" name=\"protocol\" value=\"tcp\" checked onclick=\"Services.hidePorts(false)\">TCP";
tableHTML += "<input type=\"radio\" class=\"radiocheckbox\" name=\"protocol\" value=\"udp\" onclick=\"Services.hidePorts(false)\">UDP";
tableHTML += "<input type=\"radio\" class=\"radiocheckbox\" name=\"protocol\" onclick=\"Services.hidePorts(true)\"> Protocol ";
tableHTML += "<input type=\"text\" name=\"proto\" size=\"4\" maxlength=\"3\"></td></tr>";
tableHTML += "<tr class=\"lightrow\" id=\"porttype\"><td class=\"labelcell\">Port type</td>";
tableHTML += "<td><input type=\"radio\" class=\"radiocheckbox\" name=\"port_type\" value=\"range\" onclick=\"Services.hidePortTypes(false)\" checked>Range";
tableHTML += "<input type=\"radio\" class=\"radiocheckbox\" name=\"port_type\" value=\"list\" onclick=\"Services.hidePortTypes(true)\"> List ";
tableHTML += "</td></tr>";
tableHTML += "<tr class=\"darkrow\" id=\"tstartport\"><td class=\"labelcell\">Starting Port</td>";
tableHTML += "<td><input type=\"text\" name=\"startport\" size=\"5\" maxlength=\"5\"></td> </tr>";
tableHTML += "<tr class=\"lightrow\" id=\"tendport\"><td class=\"labelcell\">End Port</td>";
tableHTML += "<td><input type=\"text\" name=\"endport\" size=\"5\" maxlength=\"5\"></td> </tr>";
tableHTML += "<tr class=\"darkrow\" id=\"tlistport\" style=\"display:none;\"><td class=\"labelcell\">Port List</td>";
tableHTML += "<td><input type=\"text\" name=\"portlist\" size=\"35\" > <span style=\"color:#666666\">(Please enter comma seperated ports e.g. 101,102,103,104,105,106) </span></td> </tr>";
tableHTML += "<tr class=\"lightrow\" id=\"talg\"><td class=\"labelcell\">Application Level Gateway (ALG)</td>";
tableHTML += "<td><input class='radiocheckbox' type='radio' name='alg_radio' value='http_proxy'>HTTP-Proxy ";
tableHTML+= "<input class='radiocheckbox' type='radio' name='alg_radio' value='https_proxy'>HTTPS-Proxy "
tableHTML+= "<input class='radiocheckbox' type='radio' name='alg_radio' value='alg' checked>Protocol " + this.showALGOptions("") + "</td></tr>";
tableHTML += "</table><br />";
tableHTML +=WebUtil.showApplyCommandBar("","Services.ToggleCommands(this,0)","Services.onAddService(0)");
tableHTML += "</div></div>";
var vm = WebUtil.show ('displayArea', true);
vm.innerHTML = tableHTML;
}
this.ToggleCommands = function(srcElt,okapplyflag) {
elt=document.getElementById('commands');
if(elt.style.display=='block') {
elt.style.display='none';
srcElt.innerHTML='View Commands';
} else {
elt.style.display='block';
srcElt.innerHTML='Hide Commands';
var commands = Services.getCommands(okapplyflag);
var cmdtext=document.getElementById('commands');
var text = '';
if(commands!=null) {
for (n = 0; n < commands.length; n++) {
text += commands[n] + "<br>";
}
cmdtext.innerHTML =text;
}
}
}
this.hidePorts = function (hideit) {
if (hideit) {
WebUtil.show('tstartport',false);
WebUtil.show('tlistport',false);
WebUtil.show('tendport',false);
WebUtil.show('porttype',false);
WebUtil.show('tports',false);
WebUtil.show('trange',false);
WebUtil.show('tlist',false);
}
else
{
WebUtil.show('wports',true);
WebUtil.show('porttype',true);
WebUtil.show('tports',true);
WebUtil.show('trange',true);
WebUtil.show('tlist',true);
var eles = document.getElementsByName("port_type");
var ele;
for (var n=0; n < eles.length; n++) {
if (eles[n].checked) {
ele = eles[n];
break;
}
}
if (ele.value == "list") {
this.hidePortTypes(true)
} else {
this.hidePortTypes(false)
}
}
}
this.hidePortTypes = function (hideit) {
if (hideit) {
WebUtil.show('tstartport',false);
WebUtil.show('tlistport',true);
WebUtil.show('tendport',false);
}
else
{
WebUtil.show('tstartport',true);
WebUtil.show('tlistport',false);
WebUtil.show('tendport',true);
}
}
this.onEditService = function (service) {
ArciNavList.setActive('Stateful Firewall');
ArciHelper.setTitle("Advanced Services Edit Network Services Configuration");
var tableHTML = "<DIV id=titlenbuttons>";
var index=-1;
for (var n=0; n < this.services.length; n++) {
if (this.services[n].service == service) {
index = n;
}
}
tableHTML += "<H2 class=sectiontitle align=\"left\"><em>Advanced Services > Stateful Firewall > </em>Edit Network Service ( "
+ service + ")</H2>";
tableHTML += ConfigSwitchHeader.getStatefulFirewallHeaderHTML ('ns');
tableHTML += "<DIV id=toppagebuttons><INPUT class=button onclick=\"location='" + Aaa.URL
+ "ns'\" type=button value=\"&laquo; Back\"></DIV></DIV>";
tableHTML += "<div id=\"tabcontentscontainer\">";
tableHTML += "<div id=\"sectioncontent\" class=\"genericcontainer\"><table class=\"datatable\"><tbody><tr>";
tableHTML += "<tr class=\"darkrow\"><td class=\"labelcell\" width=\"50%\">Service Name</td>";
tableHTML += "<td><input type=\"text\" name=\"servicename\" size=\"10\" maxlength=\"128\" disabled value=\""
+ this.services[index].service + "\"></td> </tr>";
tableHTML += "<tr class=\"lightrow\"><td class=\"labelcell\">Protocol</td>";
if (this.services[index].protocol=='tcp') {
tableHTML += "<td><input type=\"radio\" class=\"radiocheckbox\" name=\"protocol\" value=\"tcp\" onclick=\"Services.hidePorts(false)\" checked>TCP";
tableHTML += "<input type=\"radio\" class=\"radiocheckbox\" name=\"protocol\" value=\"udp\" onclick=\"Services.hidePorts(false)\">UDP";
tableHTML += "<input type=\"radio\" class=\"radiocheckbox\" name=\"protocol\" onclick=\"Services.hidePorts(true)\">Protocol ";
tableHTML += "<input type=\"text\" name=\"proto\" size=\"4\" maxlength=\"3\"></td></tr>";
} else if (this.services[index].protocol=='udp') {
tableHTML += "<td><input type=\"radio\" class=\"radiocheckbox\" name=\"protocol\" value=\"tcp\" onclick=\"Services.hidePorts(false)\">TCP";
tableHTML += "<input type=\"radio\" class=\"radiocheckbox\" name=\"protocol\" value=\"udp\" onclick=\"Services.hidePorts(false)\" checked>UDP";
tableHTML += "<input type=\"radio\" class=\"radiocheckbox\" name=\"protocol\" onclick=\"Services.hidePorts(true)\">Protocol ";
tableHTML += "<input type=\"text\" name=\"proto\" size=\"4\" maxlength=\"3\"></td></tr>";
} else {
tableHTML += "<td><input type=\"radio\" class=\"radiocheckbox\" name=\"protocol\" value=\"tcp\" onclick=\"Services.hidePorts(false)\">TCP";
tableHTML += "<input type=\"radio\" class=\"radiocheckbox\" name=\"protocol\" value=\"udp\" onclick=\"Services.hidePorts(false)\">UDP";
tableHTML += "<input type=\"radio\" class=\"radiocheckbox\" name=\"protocol\" onclick=\"Services.hidePorts(true)\" checked>Protocol ";
tableHTML += "<input type=\"text\" name=\"proto\" size=\"4\" maxlength=\"3\" value=\""
+ this.services[index].protocol + "\"></td></tr>";
}
if(!this.services[index].startport.match(new RegExp(","))){
tableHTML += "<tr class=\"lightrow\"><td class=\"labelcell\">Port type</td>";
tableHTML += "<td><input type=\"radio\" class=\"radiocheckbox\" name=\"port_type\" value=\"range\" onclick=\"Services.hidePortTypes(false)\" checked>Range";
tableHTML += "<input type=\"radio\" class=\"radiocheckbox\" name=\"port_type\" value=\"list\" onclick=\"Services.hidePortTypes(true)\"> List ";
tableHTML += "</td></tr>";
tableHTML += "<tr class=\"darkrow\" id=\"tstartport\"><td class=\"labelcell\">Starting Port</td>";
tableHTML += "<td><input type=\"text\" name=\"startport\" size=\"5\" maxlength=\"5\" value=\"" + this.services[index].startport + "\"></td> </tr>";
tableHTML += "<tr class=\"lightrow\" id=\"tendport\"><td class=\"labelcell\">End Port</td>";
tableHTML += "<td><input type=\"text\" name=\"endport\" size=\"5\" maxlength=\"5\" value=\""  + this.services[index].endport + "\"></td> </tr>";
tableHTML += "<tr class=\"darkrow\" id=\"tlistport\" style=\"display:none;\"><td class=\"labelcell\">Port List</td>";
tableHTML += "<td><input type=\"text\" name=\"portlist\" size=\"35\" ><span style=\"color:#666666\">(Please enter comma seperated ports e.g. 101,102,103,104,105,106) </span></td> </tr>";
} else {
tableHTML += "<tr class=\"lightrow\"><td class=\"labelcell\">Port type</td>";
tableHTML += "<td><input type=\"radio\" class=\"radiocheckbox\" name=\"port_type\" value=\"range\" onclick=\"Services.hidePortTypes(false)\">Range";
tableHTML += "<input type=\"radio\" class=\"radiocheckbox\" name=\"port_type\" value=\"list\" onclick=\"Services.hidePortTypes(true)\" checked> List ";
tableHTML += "</td></tr>";
var portArr = this.services[index].startport.split(",");
tableHTML += "<tr class=\"darkrow\" id=\"tlistport\"><td class=\"labelcell\">Port List</td>";
tableHTML += "<td><input type=\"text\" name=\"portlist\" size=\"35\" value=\""  + this.services[index].startport + "\"><span style=\"color:#666666\">(Please enter comma seperated ports e.g. 101,102,103,104,105,106) </span></td> </tr>";
tableHTML += "<tr class=\"darkrow\" id=\"tstartport\" style=\"display:none;\"><td class=\"labelcell\">Starting Port</td>";
tableHTML += "<td><input type=\"text\" name=\"startport\" size=\"5\" maxlength=\"5\"></td> </tr>";
tableHTML += "<tr class=\"lightrow\" id=\"tendport\" style=\"display:none;\"><td class=\"labelcell\">End Port</td>";
tableHTML += "<td><input type=\"text\" name=\"endport\" size=\"5\" maxlength=\"5\"></td> </tr>";
}
var httpProxyChecked = this.services[index].alg == 'http-proxy' ? 'checked' : '',
httpsProxyChecked = this.services[index].alg == 'https-proxy' ? 'checked' : '',
algChecked = '';
if (!httpProxyChecked && !httpsProxyChecked) {
algChecked = 'checked';
}
tableHTML += "<tr class=\"darkrow\"><td class=\"labelcell\">Application Level Gateway (ALG)</td>";
tableHTML += "<td><input class='radiocheckbox' type='radio' "+httpProxyChecked+" name='alg_radio' value='http_proxy'>HTTP-Proxy ";
tableHTML+= "<input class='radiocheckbox' type='radio' "+httpsProxyChecked+" name='alg_radio' value='https_proxy'>HTTPS-Proxy ";
tableHTML+= "<input class='radiocheckbox' type='radio' "+algChecked+" name='alg_radio' value='alg'>Protocol " + this.showALGOptions(this.services[index].alg) + "</td></tr>";
tableHTML += "</table><br />";
tableHTML += WebUtil.showApplyCommandBar("", "Services.ToggleCommands(this, 1)", "Services.onAddService(1)");
tableHTML += "</div></div>";
var vm = WebUtil.show ('displayArea', true);
vm.innerHTML = tableHTML;
}
this.onDeleteService = function (serviceName) {
if (!confirm("Are you sure you want to delete service " + serviceName + "?")) {
return;
}
var command = "no netservice " + '"' + serviceName + '"';
var xDoc = WebUtil.execXml (WebUtil.execCommandContextXml + "?" + command);
var dataNode = null;
if (xDoc != null) {
dataNode = WebUtil.getResult (xDoc);
}
if (WebUtil.isError (dataNode)) {
alert ("Error deleting service");
return;
}
location=Aaa.URL+"ns";
}
this.getCommands = function (bEdit) {
var commands=new Array();
var command = "netservice ";
var vm = document.getElementsByName ('servicename')[0];
var service = vm.value;
if (service.length == 0) {
alert ("Enter a valid service name");
return new Array();
}
if(bEdit==0) {
for (var n = 0; n < this.services.length; n++) {
if (JsspCore.trim(this.services[n].service) == JsspCore.trim(vm.value)) {
alert ("A service with this name already exists");
return new Array();
}
}
}
command += '\"' +  service + '\"';
vm = document.getElementsByName ('protocol');
var protocol = 'tcp';
protocol = vm[1].checked ? 'udp' : protocol;
protocol = vm[2].checked ? '' : protocol;
if ((protocol == 'tcp') || (protocol == 'udp')) {
command += " " + protocol;
var porttype = document.getElementsByName ('port_type');
var selectedPorttype = porttype[0].checked?'range':'list';
if(selectedPorttype=="range"){
vm = document.getElementsByName ('startport')[0];
var startPort = null;
if (vm.value && vm.value.length > 0) {
startPort = parseInt(vm.value, 10);
if (isNaN(startPort) || startPort != vm.value || startPort < 0 || startPort > 65535) {
alert("Please enter Starting Port in range 0-65535");
vm.select();
return new Array();
}
} else {
alert("Please enter Starting Port in range 0-65535");
vm.select();
return new Array();
}
command += " " + vm.value;
vm = document.getElementsByName ('endport')[0];
if (vm.value && vm.value.length > 0) {
var val = parseInt(vm.value, 10);
if (isNaN(val) || val != vm.value || val < 0 || val > 65535) {
alert("Please enter End Port in range 0-65535. (This field is optional)");
vm.select();
return new Array();
}
if (val < startPort) {
alert("First port of range should be less than the last");
vm.select();
return new Array();
}
}
command += vm.value.length > 0 ? " " + vm.value : "";
}else{
command += " " + "list";
var portCount = 0;
var portString = "";
var portlist = document.getElementsByName('portlist')[0];
if(portlist.value==""){
alert("Please enter at least one port");
portlist.select();
return;
} else {
var ports = JsspCore.trim(portlist.value);
var portsArr = ports.split(",");
if(portsArr.length>6){
alert("Please enter at most 6 ports.");
portlist.select();
return;
} else {
for(var i=0;i<portsArr.length;i++){
var port = JsspCore.trim(portsArr[i]);
if(port){
if (isNaN(port) || port < 0 || port > 65535) {
alert("Please enter Port " +i+ " in range 0-65535");
portlist.select();
return;
} else{
if(port)
portString +=port+",";
}
}else{
portCount++;
if(portCount==6){
alert("Please enter at least one port");
portlist.select();
return;
}
}
}
portString = portString.substring(0,portString.lastIndexOf(","));
}
}
command += portString.length > 0 ? " " + portString : "";
}
} else {
vm = document.getElementsByName ('proto')[0];
if (vm.value && vm.value.length > 0) {
var val = parseInt(vm.value, 10);
if (isNaN(val) || val != vm.value || val < 0 || val > 255) {
alert("Please enter IP Protocol in range 0-255");
vm.select();
return new Array();
}
} else {
alert("Please enter IP Protocol in range 0-255");
vm.select();
return new Array();
}
command += " " + vm.value;
}
vm = document.getElementsByName('alg')[0];
if (document.getElementsByName('alg_radio')[2].checked) {
command += vm.value == "" ? "" : " ALG " + vm.value;
}
var http_proxy = document.getElementsByName('alg_radio')[0].checked ? "http-proxy" : false;
var https_proxy = document.getElementsByName('alg_radio')[1].checked ? "https-proxy" : false;
command += http_proxy ? " "+http_proxy : "";
command += https_proxy ? " "+https_proxy : "";
commands[commands.length]=command;
return commands;
}
this.onAddService = function (okapplyflag) {
var commands=this.getCommands();
if (commands == null || commands.length <= 0) {
return;
}
var xDoc = WebUtil.execXml (WebUtil.execCommandContextXml + "?" + commands[0]);
var dataNode = null;
if (xDoc != null) {
dataNode = WebUtil.getResult (xDoc);
}
if (WebUtil.isError (dataNode)) {
alert ("Error adding service:"+WebUtil.isError(dataNode));
return;
}
location=Aaa.URL+"ns";
}
this.showALGOptions = function (alg) {
var ALG_OPTIONS = ["", "dhcp", "dns", "ftp", "h323", "noe", "rtsp", "sccp", "sip", "sips", "svp", "tftp", "vocera"];
if (ALG_OPTIONS.indexOf(alg) < 0 ) {
alg = "";
}
var htmlStr = "<select name='alg'>";
for (var i = (alg == "" ? 0 : 1); i < ALG_OPTIONS.length; i++) {
htmlStr += "<option value=\"" + ALG_OPTIONS[i] + "\" ";
htmlStr += alg == ALG_OPTIONS[i] ? "selected=\"true\"" : "";
htmlStr += ">" + ALG_OPTIONS[i] + "</option>";
}
htmlStr += "</select>";
return htmlStr;
}
}
Services = new Services ();
function Destinations () {
this.destinations=new Array();
this.getDestinations = function () {
var xDoc = WebUtil.execXml (WebUtil.execCommandContextXml + "?show netdestination");
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode)) {
alert ("Error getting destinations");
return;
}
var xDocV6 = WebUtil.execXml (WebUtil.execCommandContextXml + "?show netdestination ipv6"),
dataNodeIpv6 = null;
if (xDocV6 != null)
dataNodeIpv6 = WebUtil.getResult (xDocV6);
if (WebUtil.isError (dataNodeIpv6)) {
alert ("Error getting destinations for IPv6");
return;
}
this.destinations=new Array();
this.destinationsIPv6 = new Array();
this.destinationsName = [];
var dataNodeIpv6Len = dataNodeIpv6.childNodes.length;
for (var i = 0; i < dataNodeIpv6Len ; i++ ){
var destinationv6node=dataNodeIpv6.childNodes[i],
lenv6=this.destinationsIPv6.length,
namev6val = (destinationv6node.firstChild)?destinationv6node.firstChild.nodeValue:null;
if(namev6val != null) {
var namev6 = WebUtil.trimString(namev6val.split(":")[1]);
if(namev6val!=null) {
var invertv6=false;
var nameBkupv6=namev6;
if(namev6.match(new RegExp("(.*) [(]invert"))) {
namev6=RegExp.$1;
invertv6=true;
}
var nameTmpv6=namev6;
var desIndx;
if(invertv6){
desIndx=nameBkupv6.indexOf("Description");
}else{
desIndx=namev6.indexOf("Description");
}
if(desIndx!=-1){
nameTmpv6=WebUtil.trimString(namev6.substring(0,desIndx-1));
}
this.destinationsIPv6.push(nameTmpv6);
}
}
}
var name = "";
for (n = 0; n < dataNode.childNodes.length; n++) {
var destinationnode=dataNode.childNodes[n],
nameval = (destinationnode.firstChild)?destinationnode.firstChild.nodeValue:null,
destDuplicated = nameval?!(this.destinationsName.indexOf(nameval)==-1):null;
if(nameval && !destDuplicated){
this.destinationsName.push(nameval);
}
if(destDuplicated!==null && !destDuplicated){
var len=this.destinations.length;
if(nameval != null) {
name = WebUtil.trimString(nameval.split(":")[1]);
this.destinations[len]=new Object();
} else {
name = null;
len = len -1;
}
if(name!=null) {
var invert=false;
var nameBkup=name;
if(name.match(new RegExp("(.*) [(]invert"))) {
name=RegExp.$1;
invert=true;
}
var nameTmp=name;
var descTmp="";
var desIndx;
if(invert){
desIndx=nameBkup.indexOf("Description");
}else{
desIndx=name.indexOf("Description");
}
if(desIndx!=-1){
nameTmp=WebUtil.trimString(name.substring(0,desIndx-1));
descTmp=WebUtil.trimString(nameval.split(":")[2]);
}
this.destinations[len].name=nameTmp;
this.destinations[len].desc=descTmp;
this.destinations[len].invert=invert;
this.destinations[len].rules=new Array();
}
}
for(i=1;i<destinationnode.childNodes.length;i++) {
var len1=this.destinations[len].rules.length;
this.destinations[len].rules[len1]=new Object();
this.destinations[len].rules[len1].prio=destinationnode.childNodes[i].childNodes[0].firstChild.nodeValue;
this.destinations[len].rules[len1].version = (this.destinationsIPv6.indexOf(nameTmp) == -1)?"v4":"v6";
this.destinations[len].rules[len1].type=destinationnode.childNodes[i].childNodes[1].firstChild.nodeValue;
if (this.destinations[len].rules[len1].type=="name") {
this.destinations[len].rules[len1].ipaddr="";
} else {
this.destinations[len].rules[len1].ipaddr=destinationnode.childNodes[i].childNodes[2].firstChild.nodeValue;
}
var v=destinationnode.childNodes[i].childNodes[3].firstChild;
if(v!=null)
this.destinations[len].rules[len1].netmask=v.nodeValue;
else
this.destinations[len].rules[len1].netmask='';
}
}
}
this.display = function ()
{
ArciNavList.setActive('Stateful Firewall');
ArciHelper.setTitle("Advanced Services Destinations Configuration");
this.getDestinations();
var rowOdd = true;
var tableHTML= "<h2 class='sectiontitle' align='left'><em> Advanced Services > Stateful Firewall > </em>Destinations</h2>";
tableHTML+= ConfigSwitchHeader.getStatefulFirewallHeaderHTML ('de');
tableHTML += "<div id='tabcontentscontainer'>";
tableHTML += "<div id='sectioncontent' class='genericcontainer'><table class='datatable zebrastrip'><tbody><tr>";
tableHTML +=
"<th>Name</th><th>Rule Count</th><th>Invert</th><th>Action</th></tr>";
for(n=0;n<this.destinations.length;n++) {
tableHTML += "<tr><td>" + this.destinations[n].name + "</td>";
tableHTML += "<td>" + this.destinations[n].rules.length+ "</td>";
var str=this.destinations[n].invert?'Yes':'No';
tableHTML += "<td>" + str+ "</td>";
tableHTML += "<td><input type=\"button\" value=\" Edit \" class=\"button\" onClick=\"location='"+Aaa.URL+"deEdit&dest="+escape(this.destinations[n].name)+"'\"> <input type=\"button\" value=\" Delete \"  "+WebUtil.isMaster()+" class=\"button\" onClick=\"Destinations.onDeleteDestination('"+n+"')\"></td></tr>";
}
tableHTML+="<tr class='datatableplaintr'><td align='left' colspan='4'><input class='button' type='button'  "+WebUtil.isMaster()+" value='Add' OnClick=\"location='"+Aaa.URL+"deAdd'\"></td></tr></table></div></div>";
var vm = WebUtil.show ('displayArea', true);
vm.innerHTML = tableHTML;
}
this.cancel = function ()
{
WebUtil.show ('add', false);
}
this.newDestination=null;
this.destinationCommandBackUp= new Array();
this.destinationViewCommandBackUp= new Array();
this.displayaddEditDestination = function (refered)
{
var ipaddrArr = "";
var title='<em> Advanced Services > Stateful Firewall >  Destinations > </em>';
ArciNavList.setActive('Stateful Firewall');
var tableHTML = "<DIV id=titlenbuttons>";
var ipVersionSel = "";
if(Destinations.newDestination.name==null){
title+='Add Destination';
}else {
title+='Edit Destination ('+Destinations.newDestination.name+")";
ipVersionSel = "disabled";
}
tableHTML+= "<h2 class='sectiontitle' align='left'>"+title+"</h2>";
tableHTML+= ConfigSwitchHeader.getStatefulFirewallHeaderHTML ('de');
tableHTML += "<DIV id=toppagebuttons><INPUT class=button onclick=\"location='"+Aaa.URL+"de'\" type=button value=\"&laquo; Back\"></DIV></DIV>";
tableHTML += "<div id='tabcontentscontainer'>";
tableHTML += "<div id='sectioncontent' class='genericcontainer'><table class='datatable'><tbody><tr>";
tableHTML += "<tr class=\"darkrow\"><td class=labelcell>IP Version</td>";
if(typeof(Destinations.newDestination.rules[0])!='undefined') {
ipaddrArr = Destinations.newDestination.rules[0].ipaddr.split(".");
if((ipaddrArr.length > 1) || (Destinations.newDestination.rules[0].type == "override")||(Destinations.newDestination.rules[0].version=="v4")) {
tableHTML += "<td><select name='ip-version' id='ip-version' disabled>";
tableHTML += "<option value='ipv4' ";
tableHTML += ">IPv4</option> ";
tableHTML += "</select></td> </tr>";
} else {
tableHTML += "<td><select name='ip-version' id='ip-version' disabled>";
tableHTML += "<option value='ipv6' ";
tableHTML += ">IPv6</option>";
tableHTML += "</select></td> </tr>";
}
} else {
tableHTML += "<td><select name='ip-version' id='ip-version' "+ipVersionSel+">";
tableHTML += "<option value='ipv4' ";
tableHTML += (this.version == "ipv4") ? "selected" : "";
tableHTML += ">IPv4</option><option value='ipv6' ";
tableHTML += (this.version == "ipv6"|| this.destinationsIPv6.indexOf(Destinations.newDestination.name)!== -1) ? "selected" : "";
tableHTML += ">IPv6</option>";
tableHTML += "</select></td> </tr>";
}
tableHTML += "<tr class=\"darkrow\"><td class=labelcell>Destination Name</td>";
if(Destinations.newDestination.name==null) {
tableHTML += "<td><input type=\"text\" length=\"10\" maxlength=128 name='destination'  "+WebUtil.isMaster()+" OnBlur='Destinations.storeName()'></td> </tr>";
}
else
tableHTML+="<td>"+Destinations.newDestination.name+"</td> </tr>";
tableHTML += "<tr class=\"darkrow\"><td class=labelcell>Destination Description</td>";
var destinationDesc="";
if(Destinations.newDestination.desc){
destinationDesc=Destinations.newDestination.desc;
}
tableHTML += "<td><input type=\"text\" length=\"10\" maxlength=128 name='destinationDesc'  " + WebUtil.isMaster() + " value='" +destinationDesc+"' OnBlur='Destinations.storeDesc()'></td> </tr>";
tableHTML += "<tr><td class=labelcell>Invert</td><td>";
tableHTML+="<input class='radiocheckbox' type='checkbox'  "+WebUtil.isMaster()+" name='invert' OnBlur='Destinations.storeInvert()'";
if(Destinations.newDestination.invert)
tableHTML+=" checked";
tableHTML+="></td></tr>";
tableHTML+="<tr><td colspan=2><div id='sectioncontent' class='genericcontainer'><table class='datatable zebrastrip'><tbody><tr>";
tableHTML+="<th>Type</th><th>IP Address</th><th>NetMask/Range</th><th>Actions</th></tr>";
for(n=0;n<Destinations.newDestination.rules.length;n++) {
if(Destinations.newDestination.rules[n].del!=null) continue;
tableHTML+="<tr><td>"+ Destinations.newDestination.rules[n].type +"</td>";
tableHTML+= "<td>"+ Destinations.newDestination.rules[n].ipaddr +"</td>";
tableHTML+="<td>"+ Destinations.newDestination.rules[n].netmask +"</td>";
tableHTML+="<td><input class='button'  "+WebUtil.isMaster()+" type='button' value='Delete' OnClick=\"Destinations.deleteRule('"+n+"')\"> <input class='button' type='button' value='&#9650'  "+WebUtil.isMaster()+" OnClick=\"Destinations.moveUpRule('"+n+"')\"> <input class='button' type='button' value='&#9660'  "+WebUtil.isMaster()+" OnClick=\"Destinations.moveDownRule('"+n+"')\"></td></tr>";
}
tableHTML+="<tr class='datatableplaintr'><td  align='left' colspan='4'><input class='button' type='button'  "+WebUtil.isMaster()+" value='Add' OnClick='Destinations.addNewRule()'></td></tr>";
tableHTML+="</table></div></td></tr></table></div>";
tableHTML+="<div id='add'></div>";
tableHTML+=WebUtil.showApplyCommandBar("","Destinations.ToggleCommands(this,0)","Destinations.applyChanges(0)", WebUtil.isMaster());
tableHTML+="</div>";
var vm = WebUtil.show ('displayArea', true);
vm.innerHTML = tableHTML;
if (refered == "refered") {
if (Destinations.newDestination.name == null) {
this.destinationCommandBackUp = new Array();
this.destinationViewCommandBackUp = new Array();
} else {
this.destinationCommandBackUp = this.getCommands(1, 0);
this.destinationViewCommandBackUp = this.getCommands(0, 1);
}
}
}
this.storeName= function()
{
var vm=document.getElementsByName('destination')[0];
Destinations.newDestination.name=vm.value;
}
this.storeDesc= function()
{
var vm=document.getElementsByName('destinationDesc')[0];
Destinations.newDestination.desc=vm.value;
}
this.storeInvert= function()
{
var vm=document.getElementsByName('invert')[0];
if(vm.checked)
Destinations.newDestination.invert=true;
else
Destinations.newDestination.invert=false;
}
this.deleteRule = function(index)
{
Destinations.newDestination.rules[index].del="22";
Destinations.displayaddEditDestination();
}
this.moveUpRule = function(index)
{
if (index == 0)
return;
for (n = index - 1; n >= 0; n--)
{
if (Destinations.newDestination.rules[n] != null)
{
var sess = Destinations.newDestination.rules[n];
Destinations.newDestination.rules[n] = Destinations.newDestination.rules[index];
Destinations.newDestination.rules[index] = sess;
var prio=Destinations.newDestination.rules[n].prio;
Destinations.newDestination.rules[n].prio =
Destinations.newDestination.rules[index].prio;
Destinations.newDestination.rules[index].prio = prio;
Destinations.displayaddEditDestination();
return;
}
}
}
this.ToggleCommands = function(srcElt,okapplyflag) {
elt=document.getElementById('commands');
if(elt.style.display=='block') {
elt.style.display='none';
srcElt.innerHTML='View Commands';
}
else {
elt.style.display='block';
srcElt.innerHTML='Hide Commands';
var commands = Destinations.getCommands(okapplyflag,true);
var cmdtext=document.getElementById('commands');
var text = '';
if(commands!=null) {
for (n = 0; n < commands.length; n++)
text += commands[n] + "<br>";
}
if(commands.length == 0)
text = WebUtil.noChangeMsg;
cmdtext.innerHTML =text;
}
}
this.getCommands = function(okapplyflag,viewCommands)
{
var commands=new Array();
var service = (document.getElementsByName("destination")[0]) ? document.getElementsByName("destination")[0].value : Destinations.newDestination.name;
if (service.length == 0) {
alert ("Enter a valid destination name");
return new Array();
}else if (service.length > 63){
alert("Destination Name cannot exceed 63 characters ");
return new Array();
}
Destinations.newDestination.name = service;
var netdestination = (document.getElementsByName('ip-version')[0].value == 'ipv4')?"netdestination":"netdestination6";
var modecommand= netdestination + " \""+Destinations.newDestination.name+"\"";
commands[commands.length]=modecommand;
var destDesc = (document.getElementsByName("destinationDesc")[0]) ? document.getElementsByName("destinationDesc")[0].value : Destinations.newDestination.desc;
if (viewCommands) {
if(WebUtil.trimString(destDesc).length==0)
commands[commands.length] = "&nbsp;no description";
else
commands[commands.length] = "&nbsp;description " + destDesc;
} else {
if(WebUtil.trimString(destDesc).length==0)
commands[commands.length] = modecommand + " no description ";
else
commands[commands.length] = modecommand + " description " + destDesc;
}
var vm=document.getElementsByName('invert')[0];
if(vm.checked) {
if(viewCommands)
commands[commands.length]="&nbsp;invert";
else
commands[commands.length]=modecommand+" invert";
} else {
if(viewCommands)
commands[commands.length]="&nbsp;no invert";
else
commands[commands.length]=modecommand+" no invert";
}
for(n=0;n<Destinations.newDestination.rules.length;n++) {
var cm=modecommand;
if(viewCommands) cm="&nbsp;";
if(Destinations.newDestination.rules[n].del!=null)
cm+=" no";
if(Destinations.newDestination.rules[n].type == "override"){
cm+= (Destinations.newDestination.rules[n].netmask)?" host":" network";
} else {
cm+=" "+Destinations.newDestination.rules[n].type;
}
if(Destinations.newDestination.rules[n].ipaddr.length>0) {
cm+=" "+Destinations.newDestination.rules[n].ipaddr.trim();
} if(Destinations.newDestination.rules[n].netmask.length>0) {
if(Destinations.newDestination.rules[n].type == "network" && netdestination=="netdestination6")
cm+="/"+Destinations.newDestination.rules[n].netmask;
else if (Destinations.newDestination.rules[n].type != "host")
cm+=" "+Destinations.newDestination.rules[n].netmask;
}
if(Destinations.newDestination.rules[n].del==null)
cm+=" position "+Destinations.newDestination.rules[n].prio;
commands[commands.length]=cm;
}
var compArr;
if (viewCommands) {
compArr = this.destinationViewCommandBackUp;
} else {
compArr = this.destinationCommandBackUp;
}
var newCommands = new Array();
newCommands[newCommands.length] = commands[0];
var baseCmdChange = false;
if (commands[0] != compArr[0])
baseCmdChange = true;
for ( var idx = 1; idx < commands.length; idx++) {
var removeCmd = false;
for ( var oldIdx = 1; oldIdx < compArr.length; oldIdx++) {
if (WebUtil.trimString(commands[idx]) == WebUtil.trimString(compArr[oldIdx]))
removeCmd = true;
}
if (!removeCmd) {
newCommands[newCommands.length] = commands[idx];
}
}
if (viewCommands) {
if (newCommands[newCommands.length - 1] != "!")
newCommands[newCommands.length] = "!";
if (!baseCmdChange && newCommands.length == 2)
newCommands = new Array();
} else {
if (newCommands.length == 1)
newCommands = new Array();
}
return newCommands;
}
this.applyChanges = function(okapplyflag)
{
var commands=this.getCommands(okapplyflag,false);
for (n = 0; n < commands.length; n++)
{
var xDoc =
WebUtil.execXml (WebUtil.execCommandContextXml + "?" +
commands[n]);
dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode))
{
alert ("Error adding/editing netdestination:"+WebUtil.isError(dataNode));
return;
}
}
if(okapplyflag==0)
location=Aaa.URL+"de";
}
this.moveDownRule = function (index)
{
if (index == Destinations.newDestination.rules.length - 1)
return;
var n=index;n++;
for (; n < Destinations.newDestination.rules.length; n++)
{
if (Destinations.newDestination.rules[n] != null)
{
var sess = Destinations.newDestination.rules[n];
Destinations.newDestination.rules[n] = Destinations.newDestination.rules[index];
Destinations.newDestination.rules[index] = sess;
var prio=Destinations.newDestination.rules[n].prio;
Destinations.newDestination.rules[n].prio =
Destinations.newDestination.rules[index].prio;
Destinations.newDestination.rules[index].prio = prio;
Destinations.displayaddEditDestination();
return;
}
}
}
this.checkFields = function()
{
var vm=document.getElementsByName('ruletype')[0];
if (vm.value=="override" && (document.getElementsByName('ip-version')[0].value=="ipv6")) {
alert("Ipv6 is not allowed with rule type "+vm.value+".");
vm.selectedIndex = 0;
vm.focus();
return;
}
if(vm==null) return;
if(vm.value==null) return;
WebUtil.show('namegroup', (vm.value=="name"));
WebUtil.show('ipgroup', (vm.value=="host" || vm.value=="network"));
WebUtil.show('netmask-range', (vm.value=="network"));
WebUtil.show('range_ipgroup', (vm.value=="range"));
WebUtil.show('vlan_host', (vm.value=="override"));
WebUtil.show('vlan_host_offset', (vm.value=="override"));
}
this.addNewRule = function()
{
var tableHTML= "<h3 class='sectiontitle' align='left'>Add Rule</h2>";
tableHTML+="<div id='sectioncontent' class='genericcontainer'>";
tableHTML+="<div>";
tableHTML+="<div class='mainDiv'>Rule Type</div>";
tableHTML+="<div class='subDiv'><select name='ruletype' id='ruletype' OnChange='Destinations.checkFields()'><option value='host'>host</option>";
tableHTML+="<option value='name'>name</option>";
tableHTML+="<option value='network'>network</option><option value='range'>range</option><option value='override'>override</option></select></div>";
tableHTML+="</div>";
tableHTML+="<div style='clear:left'></div>";
tableHTML+="<div id='ipgroup'>";
tableHTML+="<div class='mainDiv'>IP Address</div>";
tableHTML+="<div class='subDiv'><input type='textbox' name='ipaddr' size='20'></div>";
tableHTML+="</div>";
tableHTML+="<div style='clear:left'></div>";
tableHTML+="<div id='range_ipgroup'>";
tableHTML+="<div class='mainDiv'>IP Address</div>";
tableHTML+="<div class='subDiv'>";
tableHTML+="<input type='textbox' name='range_ipaddr1' size='20'>&nbsp;&nbsp;<span>&nbsp;-&nbsp;</span>&nbsp;&nbsp;<input type='textbox' name='range_ipaddr2' size='20'></div>";
tableHTML+="</div>";
tableHTML+="<div style='clear:left'></div>";
tableHTML+="<div id='netmask-range'>";
tableHTML+="<div class='mainDiv'>Network Mask/Range</div>";
tableHTML+="<div class='subDiv'>";
tableHTML+="<input type='textbox' name='netmask' size='20'></div>";
tableHTML+="</div>";
tableHTML+="<div style='clear:left'></div>";
tableHTML+="<div id='namegroup'>";
tableHTML+="<div class='mainDiv'>Domain Name</div>";
tableHTML+="<div class='subDiv'>";
tableHTML+="<input type='textbox' name='domainname' size='32'></div>";
tableHTML+="</div>";
tableHTML+="<div style='clear:left'></div>";
var vlanArr = WebUtil.getConfiguredVlan();
tableHTML+="<div id='vlan_host'>";
tableHTML+="<div class='mainDiv'>Vlan</div>";
tableHTML+="<div class='subDiv'><input type='textbox' name='hostVlanId' size='10'/>";
tableHTML+="</div>";
tableHTML+="<div style='clear:left'></div>";
tableHTML+="<div id='vlan_host_offset'>";
tableHTML+="<div class='mainDiv'>Vlan Offset</div>";
tableHTML+="<div class='subDiv'><input type='textbox' id='vlan_offset' size='10'></div></div>";
tableHTML+="</div>";
tableHTML+="<div style='clear:left'></div>";
tableHTML+="<table cellpadding='0'cellspacing='1'>";
tableHTML+="<tr><td align='right' colspan='2'>";
tableHTML+="<input class='button' type='button' value='Add' OnClick='Destinations.onAddNewRule()'>&nbsp;";
tableHTML+="<input class='button' type='button' value='Cancel' OnClick='Destinations.CancelNewRule()'>";
tableHTML+="</td></tr><table>";
var vm=WebUtil.show('add',true);
vm.innerHTML=tableHTML;
Destinations.checkFields();
WebUtil.autoComplete('hostVlanId',vlanArr,'allowSingle','');
}
this.CancelNewRule = function()
{
WebUtil.show('add',false);
}
this.onAddNewRule = function() {
var type=document.getElementsByName('ruletype')[0].value;
var ipaddr=document.getElementsByName('ipaddr')[0].value;
var netmask=document.getElementsByName('netmask')[0].value;
var range_ipaddr1 = document.getElementsByName('range_ipaddr1')[0].value;
var range_ipaddr2 = document.getElementsByName('range_ipaddr2')[0].value;
var vm = document.getElementsByName('ip-version')[0];
var vers=(vm.value=="ipv4")?"v4":"v6";
var domainname=document.getElementsByName('domainname')[0].value;
var overrideVlan = document.getElementsByName('hostVlanId')[0].value.trim();
var overrideVlanOffset = document.getElementById('vlan_offset').value.trim();
var errMsg = "";
if(type=="network") {
if(errMsg = WebUtil.validateIP(ipaddr, vers)) {
alert(errMsg);
document.getElementsByName('ipaddr')[0].focus();
return;
}
if(vers == "v6"){
if((netmask=="") || (netmask < 0 ||  netmask > 128)) {
alert("Invalid Range, netmask range should be 0-128.");
document.getElementsByName('netmask')[0].focus();
return;
}
} else {
if(errMsg = WebUtil.validateIP(netmask)) {
alert("Enter a Valid network mask/range.");
document.getElementsByName('netmask')[0].focus();
return;
}
}
}
if(type=="host") {
if(errMsg = WebUtil.validateIP(ipaddr, vers)) {
alert(errMsg);
document.getElementsByName('ipaddr')[0].focus();
return;
}
if(netmask!=null && netmask!="") {
alert("The format of network mask/range should be empty.");
return;
}
}
if(type=="range") {
if(errMsg = WebUtil.validateIP(range_ipaddr1, vers)) {
alert(errMsg);
document.getElementsByName('range_ipaddr1')[0].focus();
return;
}
if(errMsg = WebUtil.validateIP(range_ipaddr2, vers)) {
alert(errMsg);
document.getElementsByName('range_ipaddr2')[0].focus();
return;
}
}
if(type=="name") {
if(domainname.length==0 || domainname.match("/\s/g")) {
alert("Invalid domain name.");
return;
}
}
if(type=="override") {
if(!overrideVlan ||overrideVlan == "0" ||isNaN(overrideVlan)) {
alert("Please provide a valid Vlan Id.");
return;
} else if((overrideVlanOffset.length > 0)&& (isNaN(overrideVlanOffset)|| overrideVlanOffset < 1 || overrideVlanOffset > 254)){
alert("Please provide a valid offset No. <1-254> for host IP override or leave it blank for subnet-override.");
return;
}
}
var len=Destinations.newDestination.rules.length;
var p=1;
for(k=0;k<Destinations.newDestination.rules.length;k++) {
if(p<=Destinations.newDestination.rules[k].prio)
p=parseInt(Destinations.newDestination.rules[k].prio, 10)+1;
}
Destinations.newDestination.rules[len]=new Object();
Destinations.newDestination.rules[len].prio=p;
Destinations.newDestination.rules[len].version=vers;
Destinations.newDestination.rules[len].type=type;
if (type=="name") {
Destinations.newDestination.rules[len].ipaddr="";
Destinations.newDestination.rules[len].netmask=domainname;
} else if (type=="range") {
Destinations.newDestination.rules[len].ipaddr = range_ipaddr1;
Destinations.newDestination.rules[len].netmask = range_ipaddr2;
}  else if (type =="override") {
Destinations.newDestination.rules[len].ipaddr="vlan "+overrideVlan;
Destinations.newDestination.rules[len].netmask=overrideVlanOffset?" offset "+overrideVlanOffset:"";
}
else {
Destinations.newDestination.rules[len].ipaddr=ipaddr;
Destinations.newDestination.rules[len].netmask=netmask;
}
WebUtil.show('add',false);
Destinations.displayaddEditDestination();
}
this.addEditDestination = function (dest)
{
if(dest==null) {
Destinations.newDestination=new Object();
Destinations.newDestination.invert=false;
Destinations.newDestination.rules=new Array();
}
else {
for(n=0;n<this.destinations.length;n++) {
if(this.destinations[n].name==dest)
Destinations.newDestination=this.destinations[n];
}
}
return this.displayaddEditDestination("refered");
}
this.onDeleteDestination = function (index)
{
if(!confirm("Are you sure you want to delete the destination "+this.destinations[index].name+"?"))
return;
var cmdString = (this.destinationsIPv6.indexOf(this.destinations[index].name) == -1) ? "netdestination ":"netdestination6 ",
command = "no "+ cmdString +"\"" +this.destinations[index].name+"\"",
xDoc =
WebUtil.execXml (WebUtil.execCommandContextXml + "?" + command),
dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (err=WebUtil.isError (dataNode))
{
alert ("Error deleting destination : "+err);
return;
}
location=Aaa.URL+"de";
}
}
Destinations = new Destinations ();
function Domainnames ()
{
this.domainnames=new Array();
this.getDomainnames = function ()
{
var xDoc =
WebUtil.execXml (WebUtil.execCommandContextXml +
"?show firewall dns-names");
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode))
{
alert ("Error getting destinations");
return;
}
this.domainnames=new Array();
var tbls = WebUtil.parseCliTable(xDoc);
if (tbls && tbls.length>0) {
tbl = tbls[0];
} else {
alert("Unable to retrieve roles");
return;
}
for (var i=0; i<tbl.th.length; i++){
}
for (var i=0; i< tbl.rows.length; i++) {
var len=this.domainnames.length;
this.domainnames[len]=new Object();
this.domainnames[len].name=tbl.rows[i][tbl.thixs.Name];
this.domainnames[len].id=tbl.rows[i][tbl.thixs.Id];
this.domainnames[len].inuse=tbl.rows[i][tbl.thixs.InUse];
this.domainnames[len].list=tbl.rows[i][tbl.thixs.List];
}
}
this.display = function ()
{
ArciNavList.setActive('Stateful Firewall');
ArciHelper.setTitle("Advanced Services Domain Names Configuration");
this.getDomainnames();
var rowOdd = true;
var tableHTML= "<h2 class='sectiontitle' align='left'><em> Advanced Services > Stateful Firewall > </em>Domain Names</h2>";
tableHTML+= ConfigSwitchHeader.getStatefulFirewallHeaderHTML ('dn');
tableHTML += "<div id='tabcontentscontainer'>";
tableHTML += "<div id='sectioncontent' class='genericcontainer'><table class='datatable zebrastrip'><tbody><tr>";
tableHTML +=
"<th width=200>Name</th><th>List</th></tr>";
for(n=0;n<this.domainnames.length;n++) {
tableHTML += "<tr><td>" + this.domainnames[n].name + "</td>";
tableHTML += "<td>" + this.domainnames[n].list+ "</td>";
}
tableHTML += "</tr></table></div></div>";
var vm = WebUtil.show ('displayArea', true);
vm.innerHTML = tableHTML;
}
}
Domainnames = new Domainnames ();
function NatPool ()
{
this.poolInfo=new Array();
this.display = function ()
{
var tableHTML= "<h2 class='sectiontitle' align='left'><em>Network > IP > </em> NAT Pools</h2>";
tableHTML+= ConfigSwitchHeader.getIpHeaderHTML ('np');
tableHTML += "<div id='tabcontentscontainer'>";
tableHTML += "<div id='sectioncontent' class='genericcontainer'><table class='datatable zebrastrip'><tbody><tr>";
tableHTML +=
"<th>Name</th><th>Start Address</th><th>End Address</th><th>Destination NAT IP<th>Flags</th><th>Actions</th></tr>";
var xDoc =
WebUtil.execXml (WebUtil.execCommandContextXml +
"?show ip nat pool");
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode))
{
alert ("Error getting pools");
return;
}
this.poolInfo=new Array();
dataNode = WebUtil.parseCliTable(xDoc);
if(dataNode.length) {
th = dataNode[0].th;
this.poolInfo = dataNode[0].rows;
for(var n=0; n<this.poolInfo.length; n++) {
var poolname = "";
var className = "";
if ((n%2)>0)
className= "class='lightrow'";
else
className = "";
tableHTML += "<tr "+className+">";
for(var m=0; m<th.length; m++) {
tableHTML += "<td>"+this.poolInfo[n][m]+"</td>";
if(m == 0) poolname = this.poolInfo[n][m];
}
tableHTML += "<td class='actionscell'><input type=\"button\" value=\" Edit \" class=\"button\" onClick=\"NatPool.onEditPool('" + poolname + "','"+n+"')\""+SwitchMainTree.shouldEnable()+"> <input type=\"button\" value=\" Delete \" class=\"button\" onClick=\"NatPool.onDeletePool('"
+ poolname + "')\""+SwitchMainTree.shouldEnable()+"></td>";
tableHTML += "</tr>";
tableHTML += "<tr class='detailsrow' id='Pool_" + n +
"' style='display:none'><td class='detailscell' colspan='5'></td></tr>";
}
}
tableHTML +=
"<tr class=\"darkrow datatableplaintr\"><td colspan=\"6\"><input type=\"button\" value=\" Add \" class=\"button\" onClick=\"NatPool.addNewPool()\""+SwitchMainTree.shouldEnable()+"></td></tr>";
tableHTML += "</table></div><div style='width:100%' id=\"add\"></div>";
tableHTML += "</div>";
var vm = WebUtil.show ('displayArea', true);
ArciNavList.setActive( "IP" );
ArciHelper.setTitle("Network NAT Pools Configuration");
vm.innerHTML = tableHTML;
return tableHTML;
}
this.ToggleCommands = function(srcElt, okapplyflag, isEdit) {
elt=document.getElementById('commands');
if(elt.style.display=='block') {
elt.style.display='none';
srcElt.innerHTML='View Commands';
}
else {
elt.style.display='block';
srcElt.innerHTML='Hide Commands';
var commands = NatPool.getCommands(okapplyflag, isEdit);
var cmdtext=document.getElementById('commands');
var text = '';
if(commands!=null) {
for (n = 0; n < commands.length; n++)
text += commands[n] + "<br>";
}
cmdtext.innerHTML =text;
}
}
this.cancel = function ()
{
WebUtil.show ('add', false);
}
this.addNewPool = function ()
{
var tableHTML = "<div id='sectioncontent' class='genericcontainer'><table class='datatable'><tbody><tr>";
tableHTML += "<th colspan=\"2\">Add New NAT Pool</th></tr>";
tableHTML += "<tr class=\"darkrow\"><td class='labelcell'>Pool Name</td>";
tableHTML += "<td><input type=\"text\" length=\"10\" maxlength=128 name=\'poolname\'></td> </tr>";
tableHTML += "<tr class=\"lightrow\"><td class='labelcell'>Start IP Address</td>";
tableHTML += "<td><input type=\"text\" name=\"startip\" size='16'></td></tr>";
tableHTML += "<tr class=\"darkrow\"><td class='labelcell'>End IP Address</td>";
tableHTML += "<td><input type=\"text\" length=\"4\" name='endip' size='16'></td> </tr>";
tableHTML += "<tr class=\"lightrow\"><td class='labelcell'>Destination NAT IP Address</td>";
tableHTML += "<td><input type=\"text\" name=\"destnatip\" size='16'></td></tr>";
tableHTML += "<tr class=\"lightrow\"><td class='labelcell'>Used by VPN</td>";
tableHTML += "<td><input type='checkbox' class='radiocheckbox' name='vpnPoolChk'></td></tr>";
tableHTML += "<tr class=\"darkrow\"><td colspan=\"4\" align=\"right\"> <input type=\"button\" value=\" Done\" class=\"button\" onClick='NatPool.onAddPool(0)'>&nbsp;<input type=\"button\" value=\" Cancel \" class=\"button\" onClick=\"NatPool.cancel()\"></td></tr>";
tableHTML+="<tr><td colspan=2><div id='commands-container' class='genericcontainer'>";
tableHTML+="<div class='containerheader'><h3>Commands</h3><a href=\"javascript:void(0);\" onClick=\"NatPool.ToggleCommands(this,0,0);\">View Commands</a/></div>";
tableHTML+="<div id='commands'></div></div></td></tr>";
tableHTML += "</table></div>";
var vm = WebUtil.show ('add', true);
vm.innerHTML = tableHTML;
}
this.onEditPool = function (poolname,index)
{
var vm = document.getElementById ("Pool_"+index);
if (vm.style.display == '')
{
vm.firstChild.innerHTML = '';
vm.style.display = 'none';
return;
}
var tableHTML = "<div id='sectioncontent' class='genericcontainer'><table class='datatable'><tbody><tr>";
tableHTML += "<th colspan=\"2\">Edit NAT Pool</th></tr>";
tableHTML += "<tr class=\"darkrow\"><td class='labelcell'>Pool Name</td>";
tableHTML += "<td><input type=\"text\" length=\"10\" name=\'poolname\' maxlength=128 value='"+this.poolInfo[index][0]+"' disabled='true' /></td> </tr>";
tableHTML += "<tr class=\"lightrow\"><td class='labelcell'>Start IP Address</td>";
tableHTML += "<td><input type=\"text\" name=\"startip\" length='16' value='"+this.poolInfo[index][1]+"'></td></tr>";
tableHTML += "<tr class=\"darkrow\"><td class='labelcell'>End IP Address</td>";
tableHTML += "<td><input type=\"text\" length=\"16\" name='endip' value='"+this.poolInfo[index][2]+"'></td> </tr>";
tableHTML += "<tr class=\"darkrow\"><td class='labelcell'>Destination NAT IP Address</td>";
tableHTML += "<td><input type=\"text\" length=\"16\" name='destnatip' value='"+this.poolInfo[index][3]+"'></td> </tr>";
tableHTML += "<tr class=\"lightrow\"><td class='labelcell'>Used by VPN</td>";
tableHTML += "<td><input type='checkbox' class='radiocheckbox' name='vpnPoolChk' ";
if(this.poolInfo[index][4]=="Static") tableHTML += " checked";
tableHTML += "></td></tr>";
tableHTML += "<tr class=\"darkrow\"><td colspan=\"4\" align=\"right\"><input type=\"button\" value=\" Done\" class=\"button\" onClick='NatPool.onAddPool(1)'>&nbsp;<input type=\"button\" value=\" Cancel \" class=\"button\" onClick=\"NatPool.cancelEdit('"+index+"')\"></td></tr>";
tableHTML+="<tr><td colspan=2><div id='commands-container' class='genericcontainer'>";
tableHTML+="<div class='containerheader'><h3>Commands</h3><a href=\"javascript:void(0);\" onClick=\"NatPool.ToggleCommands(this,1,1);\">View Commands</a/></div>";
tableHTML+="<div id='commands'></div></div></td></tr>";
tableHTML += "</table>";
var vm = WebUtil.show ('add', true);
vm.innerHTML = tableHTML;
}
this.cancelEdit = function(index)
{
var vm = WebUtil.show ('add', false);
}
this.onDeletePool = function (poolname)
{
if(!confirm("Are you sure you want to delete the NAT pool "+poolname+"?"))
return;
var command = "no ip nat pool \"" + poolname+"\"";
var xDoc =
WebUtil.execXml (WebUtil.execCommandContextXml + "?" + command);
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode))
{
alert ("Error deleting pool:"+WebUtil.isError(dataNode));
return;
}
location=Aaa.URL+"natpools";
}
this.isPoolNameExist = function(poolname) {
var i=0;
for(var i=0; i<this.poolInfo.length; i++) {
if(this.poolInfo[i][0] == poolname) {
return true;
}
}
return false;
}
this.getCommands = function (okapplyflag, isEdit)
{
var cmd = "ip nat pool";
var l_input = new Array("poolname", "pool name", true, "startip", "Start", true, "endip", "End", true,
"destnatip", "Destination NAT", false);
for(var i=0; i<l_input.length; i+=3) {
var tmp = "", vms = document.getElementsByName(l_input[i])[0];
var ip_addr_str = (l_input[i] != "poolname") ? " IP Address" : "";
if(vms && vms.value.length > 0) {
if(l_input[i] != "poolname") {
var val_ip_str = WebUtil.validateIP(vms.value);
if(val_ip_str != "" && vms.value != "0.0.0.0" ) {
alert("Please enter a valid "+l_input[(i+1)]+ip_addr_str);
vms.select();
return new Array();
}
} else {
var poolname_flag = this.isPoolNameExist(vms.value);
if(poolname_flag && isEdit == 0) {
alert("Pool name already exists, please enter a different pool name");
vms.select();
return new Array();
}
}
tmp = vms.value;
} else {
if(l_input[(i+2)]) {
alert("Please enter a valid "+l_input[(i+1)]+ip_addr_str);
vms.select();
return new Array();
}
}
if(tmp.length > 0)
cmd += " "+tmp;
}
var vpnPoolChkObj = document.getElementsByName("vpnPoolChk")[0];
if(vpnPoolChkObj && vpnPoolChkObj.checked)
cmd += " static";
return new Array(cmd);
}
this.onAddPool = function (isEditMode)
{
var commands=this.getCommands(1, isEditMode);
if(commands.length > 0) {
var xDoc =
WebUtil.execXml (WebUtil.execCommandContextXml + "?" + commands[0]);
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode))
{
alert ("Error adding pool: " + WebUtil.isError(dataNode));
return;
}
location=Aaa.URL+"natpools";
}
}
}
NatPool = new NatPool();
function TimeRange ()
{
this.editcommands=new Array();
this.display = function ()
{
ArciNavList.setActive('AccControl');
var xDoc =
WebUtil.execXml (WebUtil.execCommandContextXml +
"?show time-range");
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode))
{
alert ("Error getting time-range configuration");
return;
}
var tableHTML= "<h2 class='sectiontitle' align='left'><em>Security > Access Control > </em>Time Range</h2>";
tableHTML += ConfigSwitchHeader.getAccessControlsHeaderHTML("tr");
tableHTML += "<div id='tabcontentscontainer'>";
tableHTML += "<div id='sectioncontent' class='genericcontainer'><table class='datatable zebrastrip'><tbody><tr>";
tableHTML +=
"<th>Name</th><th>Type</th><th>Action</th></tr>";
if(dataNode != null){
for (n = 0; n < dataNode.childNodes.length; n++)
{
var trnode=dataNode.childNodes[n];
if(trnode.nodeName!='t') continue;
var vals=trnode.getAttribute('tn').split(',');
var trname = "";
if(vals.length < 2)
continue;
else
trname = vals[0].substr(11, vals[0].length-1);
tableHTML += "<tr><td>" +JsspCore.sgmlEntityEncode(trname)+ "</td>";
tableHTML += "<td>" + vals[1]+ "</td>";
tableHTML += "<td><input type=\"button\" value=\" Edit \" class=\"button\" onClick=\"location='"+Aaa.URL+"TimeRangeEdit&timerange="+trname+"'\"> <input type=\"button\" value=\" Delete \"  "+WebUtil.isMaster()+" class=\"button\" onClick=\"TimeRange.onDeleteTimeRange('"+trname+"')\"></td></tr>";
}
}
tableHTML+="<tr class='datatableplaintr'><td align='left' colspan='3'><input class='button' type='button'  "+WebUtil.isMaster()+" value='Add' OnClick=\"location='"+Aaa.URL+"TimeRangeAdd'\"></td></tr></table></div></div>";
var vm = WebUtil.show ('displayArea', true);
vm.innerHTML = tableHTML;
}
this.cancel = function ()
{
WebUtil.show ('add', false);
}
this.selectChange = function()
{
var vm=document.getElementsByName('trtype');
if(vm[0].checked) {
WebUtil.show('absolute',true);
WebUtil.show('periodic',false);
WebUtil.show('add',false);
}
else {
WebUtil.show('absolute',false);
WebUtil.show('periodic',true);
}
}
this.AddEditTimeRange = function (trname)
{
var title='<em>Security > Access Control > TimeRange > </em>';
var tableHTML = "<DIV id=titlenbuttons>";
if(trname==null)
title+='Add Time Range';
else
title+='Edit Time Range('+JsspCore.sgmlEntityEncode(trname)+")";
tableHTML+= "<h2 class='sectiontitle' align='left'>"+title+"</h2>";
tableHTML += "<DIV id=toppagebuttons><INPUT class=button onclick=\"location='"+Aaa.URL+"TimeRange'\" type=button value=\"&laquo; Back\"></DIV>";
tableHTML += "</div>";
tableHTML += ConfigSwitchHeader.getAccessControlsHeaderHTML("tr");
tableHTML+= "<div id='tabcontentscontainer'>";
tableHTML += "<div id='sectioncontent' class='genericcontainer'><table class='datatable'><tbody><tr>";
tableHTML += "<tr class=\"darkrow\"><td class='labelcell'>Name</td>";
tableHTML +=
"<td><input type=\"text\" length=\"10\" maxlength=128 name='timerange'  "+WebUtil.isMaster();
if(trname!=null) tableHTML+="value='"+trname+"'";
tableHTML+="></td> </tr>";
tableHTML += "<tr><td class='labelcell'>Type</td><td>";
tableHTML+="<input class='radiocheckbox' type='radio'  "+WebUtil.isMaster()+" name='trtype' checked OnClick='TimeRange.selectChange()'> Absolute&nbsp;<input class='radiocheckbox' type='radio' OnClick='TimeRange.selectChange()' "+WebUtil.isMaster()+" name='trtype'> Periodic</td></tr>";
tableHTML+="<tr><td colspan='2'><div id='absolute' style='display:none'>";
tableHTML+="<table class='datatable'><tbody>";
tableHTML+="<tr><td class='labelcell'>Start Date (mm/dd/yyyy)</td><td><input type='text' name='abssmonth' maxlength='2' size='2'>/<input type='text' name='abssday' maxlength='2' size='2'>/<input type='text' name='abssyear' maxlength='4' size='4'></td></tr>";
tableHTML+="<tr><td class='labelcell'>Start Time(hh:mm)</td><td><input type='text' name='absshour' maxlength='2' size='2'>:<input type='text' name='abssmin' maxlength='2' size='2'></td></tr>";
tableHTML+="<tr><td class='labelcell'>End Date (mm/dd/yyyy)</td><td><input type='text' name='absemonth' maxlength='2' size='2'>/<input type='text' name='abseday' maxlength='2' size='2'>/<input type='text' name='abseyear' maxlength='4' size='4'></td></tr>";
tableHTML+="<tr><td class='labelcell'>End Time(hh:mm)</td><td><input type='text' name='absehour' maxlength='2' size='2'>:<input type='text' name='absemin' maxlength='2' size='2'></td></tr>";
tableHTML+="</tbody></table></div>";
tableHTML+="<div id='periodic' style='display:none'>";
tableHTML+="<table class='datatable zebrastrip' id='periodicrules'><tbody><tr>";
tableHTML+="<th>Start Day</th><th>Start Time</th><th>End Day</th><th>End Time</th><th>Actions</th></tr>";
tableHTML+="<tr class='datatableplaintr'><td colspan='5' align='left'><input class='button' type='button'  "+WebUtil.isMaster()+" value='Add' OnClick='TimeRange.addNewPeriodicRule()'></td></tr></tbody></table></div>";
tableHTML+="</td></tr>";
tableHTML+="<tr><td colspan='2'><div id='add'></div></td></tr>";
tableHTML+="<tr><td colspan='2'>";
tableHTML+=WebUtil.showApplyCommandBar("","TimeRange.ToggleCommands(this,0)","TimeRange.addTimeRange()",WebUtil.isMaster());
tableHTML+="</td></tr>";
tableHTML+="</tbody></table></div>";
tableHTML+="</div>";
ArciNavList.setActive('AccControl');
var vm = WebUtil.show ('displayArea', true);
vm.innerHTML = tableHTML;
if(trname!=null)
TimeRange.fillDetails(trname);
this.selectChange();
}
this.getCommands = function(viewOnly)
{
var intRegex = new RegExp("^([0-9]+){1,2}$");
var intYearRegex = new RegExp("^([0-9]+){4}$");
var commands=new Array();
var vm=document.getElementsByName('timerange')[0];
if(vm.value.length==0) {
alert("Enter a valid time range name");
return null;
}
var trname=vm.value;
var vmType=document.getElementsByName('trtype')[0];
if(vmType.checked) {
var smonth=document.getElementsByName('abssmonth')[0].value;
var sday=document.getElementsByName('abssday')[0].value;
var syear=document.getElementsByName('abssyear')[0].value;
var emonth=document.getElementsByName('absemonth')[0].value;
var eday=document.getElementsByName('abseday')[0].value;
var eyear=document.getElementsByName('abseyear')[0].value;
var shour=document.getElementsByName('absshour')[0].value;
var smin=document.getElementsByName('abssmin')[0].value;
var ehour=document.getElementsByName('absehour')[0].value;
var emin=document.getElementsByName('absemin')[0].value;
if(isNaN(smonth) || (smonth.match(intRegex)==null)) {
alert("Enter a valid start month");
return null;
}
if((parseInt(smonth,10)<1)||(parseInt(smonth,10)>12)) {
alert("Enter a valid start month");
return null;
}
if(isNaN(sday) || (sday.match(intRegex)==null)) {
alert("Enter a valid start day");
return null;
}
if((parseInt(sday,10)<1)||(parseInt(sday,10)>31)) {
alert("Enter a valid start day");
return null;
}
if(isNaN(syear) || (syear.match(intYearRegex)==null)) {
alert("Enter a valid start year");
return null;
}
if(isNaN(emonth) || (emonth.match(intRegex)==null)) {
alert("Enter a valid end month");
return null;
}
if((parseInt(emonth,10)<1)||(parseInt(emonth,10)>12)) {
alert("Enter a valid end month");
return null;
}
if(isNaN(eday) || (eday.match(intRegex)==null)) {
alert("Enter a valid end day");
return null;
}
if((parseInt(eday,10)<1)||(parseInt(eday,10)>31)) {
alert("Enter a valid end day");
return null;
}
if(isNaN(eyear) || (eyear.match(intYearRegex)==null)) {
alert("Enter a valid end year");
return null;
}
if(isNaN(shour) || (shour.match(intRegex)==null) || (shour<0 || shour>=24)) {
alert("Enter a valid start hour");
return null;
}
if(isNaN(smin) || (smin.match(intRegex)==null) || (smin<0 || smin>=60)) {
alert("Enter a valid start minute");
return null;
}
if(isNaN(ehour) || (ehour.match(intRegex)==null) || (ehour<0 || ehour>=24)) {
alert("Enter a valid end hour");
return null;
}
if(isNaN(emin) || (emin.match(intRegex)==null) || (emin<0 || emin>=60)) {
alert("Enter a valid end minute");
return null;
}
if(parseInt(eyear,10)<parseInt(syear,10)) {
alert("The end year cannot be less than the start year");
return null;
}
if(parseInt(eyear,10)==parseInt(syear,10)) {
if(parseInt(emonth,10)<parseInt(smonth,10)) {
alert("The end month cannot be less than the start month");
return null;
}
if(parseInt(emonth,10)==parseInt(smonth,10)) {
if(parseInt(eday,10)<parseInt(sday,10)) {
alert("The end day cannot be less than the start day");
return null;
}
if(parseInt(eday,10)==parseInt(sday,10)) {
if(parseInt(ehour,10)<parseInt(shour,10)) {
alert("The end hour cannot be less than the start hour");
return null;
}
if(parseInt(ehour,10)==parseInt(shour,10)) {
if(parseInt(emin,10)<=parseInt(smin,10)) {
alert("The end min cannot be less than the start min");
return null;
}
}
}
}
}
commands[commands.length]="time-range \""+JsspCore.sgmlEntityEncode(trname)+"\" absolute start "+
parseInt(smonth,10)+"/"+
parseInt(sday,10)+"/"+
parseInt(syear,10)+" "+
parseInt(shour,10)+":"+
parseInt(smin,10)+" end "+
parseInt(emonth,10)+"/"+
parseInt(eday,10)+"/"+
parseInt(eyear,10)+" "+
parseInt(ehour,10)+":"+
parseInt(emin,10);
}
else
commands=this.editcommands;
return commands;
}
this.addTimeRange = function()
{
var commands=this.getCommands(false);
if(commands==null) return;
for (n = 0; n < commands.length; n++)
{
var xDoc =
WebUtil.execXml (WebUtil.execCommandContextXml + "?" +
commands[n]);
dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode))
{
alert ("Error adding/editing time range:"+WebUtil.isError(dataNode));
return;
}
}
location="/screens/switch/config_controller.html?mode=TimeRange";
}
this.fillDetails = function(trname)
{
var xDoc =
WebUtil.execXml (WebUtil.execCommandContextXml +
"?show time-range \""+trname+"\"");
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode))
{
alert ("Error getting time-range configuration for "+trname);
return;
}
trdetails=dataNode.childNodes[0];
if(trdetails!=null) {
var vm=document.getElementsByName('timerange')[0];
vm.disabled=true;
var vals=trdetails.getAttribute('tn').split(',');
if(vals.length < 2) {
alert ("Error getting time-range configuration for "+trname);
return;
}
var vm=document.getElementsByName('trtype');
vm[0].disabled=true;
vm[1].disabled=true;
if(vals[1].charAt(1)=='P') {
vm[0].checked=false;
vm[1].checked=true;
}
else {
vm[0].checked=true;
vm[1].checked=false;
}
if(vals[1].charAt(1)=='A') {
var row=trdetails.childNodes[1];
var startDate=row.childNodes[0].firstChild.nodeValue;
var startTime=row.childNodes[1].firstChild.nodeValue;
var endDate=row.childNodes[2].firstChild.nodeValue;
var endTime=row.childNodes[3].firstChild.nodeValue;
var vals=startDate.split('/');
vm=document.getElementsByName('abssmonth')[0];
vm.value=vals[0];
vm=document.getElementsByName('abssday')[0];
vm.value=vals[1];
vm=document.getElementsByName('abssyear')[0];
vm.value=vals[2];
var vals=endDate.split('/');
vm=document.getElementsByName('absemonth')[0];
vm.value=vals[0];
vm=document.getElementsByName('abseday')[0];
vm.value=vals[1];
vm=document.getElementsByName('abseyear')[0];
vm.value=vals[2];
var vals=startTime.split(':');
vm=document.getElementsByName('absshour')[0];
vm.value=vals[0];
vm=document.getElementsByName('abssmin')[0];
vm.value=vals[1];
var vals=endTime.split(':');
vm=document.getElementsByName('absehour')[0];
vm.value=vals[0];
vm=document.getElementsByName('absemin')[0];
vm.value=vals[1];
}
else {
var rulestable = document.getElementById ('periodicrules');
for(n=1;n<trdetails.childNodes.length;n++) {
var row=rulestable.insertRow(rulestable.childNodes[0].childNodes.length-1);
var cell1=row.insertCell(0);
cell1.innerHTML=
trdetails.childNodes[n].childNodes[0].firstChild.nodeValue;
var cell2=row.insertCell(1);
cell2.innerHTML=
trdetails.childNodes[n].childNodes[1].firstChild.nodeValue;
var cell3=row.insertCell(2);
var val=
trdetails.childNodes[n].childNodes[2].firstChild;
if(val!=null)
cell3.innerHTML=val.nodeValue;
else
cell3.innerHTML='';
var cell4=row.insertCell(3);
cell4.innerHTML=
trdetails.childNodes[n].childNodes[3].firstChild.nodeValue;
var cell5=row.insertCell(4);
cell5.innerHTML="<input type='button' "+WebUtil.isMaster()+" value='Delete' class='button' OnClick=\"TimeRange.deleteRule("+n+",'"+cell1.innerHTML+";"+cell2.innerHTML+";"+cell3.innerHTML+";"+cell4.innerHTML+"')\">";
}
}
}
}
this.onPeriodicRule = function()
{
var vm=document.getElementsByName('sday');
if(vm[0].checked||vm[1].checked||vm[2].checked)
{
vm=document.getElementsByName('pedaysel')[0];
vm.disabled=true;
}
else {
vm=document.getElementsByName('pedaysel')[0];
vm.disabled=false;
}
}
this.addNewPeriodicRule = function()
{
var tableHTML = "<div id='sectioncontent' class='genericcontainer'><table class='datatable'><tbody><tr>";
tableHTML += "<th colspan=\"2\">Add Periodic Rule</th></tr>";
tableHTML+="<tr align='left'><td class='labelcell'>Start Day</td>";
tableHTML+="<td colspan='2'>";
tableHTML+="<input type='radio' class='radiocheckbox' name='sday' checked OnClick='TimeRange.onPeriodicRule()'> Daily";
tableHTML+="<input type='radio' class='radiocheckbox' name='sday' OnClick='TimeRange.onPeriodicRule()'> Weekday";
tableHTML+="<input type='radio' class='radiocheckbox' name='sday' OnClick='TimeRange.onPeriodicRule()'> Weekend";
tableHTML+="<input type='radio' class='radiocheckbox' name='sday' OnClick='TimeRange.onPeriodicRule()'> Day";
tableHTML+="<select name='psdaysel'><option value='Sunday'>Sunday</option><option value='Monday'>Monday</option><option value='Tuesday'>Tuesday</option><option value='Wednesday'>Wednesday</option><option value='Thursday'>Thursday</option><option value='Friday'>Friday</option><option value='Saturday'>Saturday</option></select></td></tr>";
tableHTML+="<tr align='left'><td class='labelcell'>Start Time(hh:mm)</td>";
tableHTML+="<td><input type='text' name='pstarthour' size='2' maxlength='2'>:<input type='text' name='pstartmin' size='2' maxlength='2'></td></tr>";
tableHTML+="<div id='penddiv'><tr align='left'><td class='labelcell'>End Day</td><td>";
tableHTML+="<select name='pedaysel' disabled ><option value='Sunday'>Sunday</option><option value='Monday'>Monday</option><option value='Tuesday'>Tuesday</option><option value='Wednesday'>Wednesday</option><option value='Thursday'>Thursday</option><option value='Friday'>Friday</option><option value='Saturday'>Saturday</option></select></td></tr></div>";
tableHTML+="<tr align='left'><td class='labelcell'>End Time(hh:mm)</td>";
tableHTML+="<td><input type='text' name='pendhour' size='2' maxlength='2'>:<input type='text' name='pendmin' size='2' maxlength='2'></td></tr>";
tableHTML+="<tr><td align='right' colspan='2'> <input class='button' type='button' value='Done' OnClick='TimeRange.onAddNewPeriodicRule()'>&nbsp;<input class='button' type='button' value='Cancel' OnClick='TimeRange.CancelNewPeriodicRule()'></td></tr>";
tableHTML+="</table>";
var vm=WebUtil.show('add',true);
vm.innerHTML=tableHTML;
}
this.onAddNewPeriodicRule = function()
{
var timerangeName = document.getElementsByName("timerange")[0];
if(!timerangeName.value || timerangeName.value.length <= 0) {
alert("Enter a valid Time Range Name");
timerangeName.select();
return null;
}
var command="time-range \""+timerangeName.value+"\" periodic ";
var vm=document.getElementsByName('sday');
vm1=document.getElementsByName('psdaysel')[0];
vm2=document.getElementsByName('pedaysel')[0];
var intRegex = new RegExp("^([0-9]+){1,2}$");
var shour=document.getElementsByName('pstarthour')[0].value;
var smin=document.getElementsByName('pstartmin')[0].value;
var ehour=document.getElementsByName('pendhour')[0].value;
var emin=document.getElementsByName('pendmin')[0].value;
if(isNaN(shour) || (shour.match(intRegex) == null) || (shour<0 || shour>=24))
{
alert("Enter a valid start hour");
return null;
}
if(isNaN(smin) || (smin.match(intRegex) == null) || (smin<0 || smin>=60))
{
alert("Enter a valid start minute");
return null;
}
if(isNaN(ehour) || (ehour.match(intRegex) == null) || (ehour<0 || ehour>=24))
{
alert("Enter a valid end hour");
return null;
}
if(isNaN(emin) || (emin.match(intRegex) == null) || (emin<0 || emin>=60))
{
alert("Enter a valid end minute");
return null;
}
if(vm[0].checked)
command+="Daily ";
else if(vm[1].checked)
command+="Weekday ";
else if(vm[2].checked)
command+="Weekend ";
else
command+=document.getElementsByName('psdaysel')[0].value+" ";
command+=shour+":"+smin+" to ";
if(vm[3].checked)
command+=document.getElementsByName('pedaysel')[0].value+" ";
command+=ehour+":"+emin;
if((vm1.selectedIndex==vm2.selectedIndex)||
vm[0].checked||vm[1].checked||vm[2].checked) {
if(parseInt(shour,10)>parseInt(ehour,10)) {
alert("The start hour cannot be greater than the end hour.\n" + "If you want your range to span across 2 days then you can split it into two sets.");
return null;
}
if(parseInt(shour,10)==parseInt(ehour,10)) {
if(parseInt(smin,10)>=parseInt(emin,10)) {
alert("The start min cannot be greater than or equal to the min hour");
return null;
}
}
}
this.editcommands[this.editcommands.length]=command;
var rulestable = document.getElementById ('periodicrules');
var row=rulestable.insertRow(rulestable.childNodes[0].childNodes.length-1);
var sval='';
var enval='';
var cell1=row.insertCell(0);
if(vm[0].checked)
sval="daily";
else if(vm[1].checked)
sval="weekday";
else if(vm[2].checked)
sval="weekend";
else if(vm[3].checked) {
sval=document.getElementsByName('psdaysel')[0].value;
sval=sval.toLowerCase();
}
cell1.innerHTML=sval;
var cell2=row.insertCell(1);
cell2.innerHTML=shour+":"+smin;
var cell3=row.insertCell(2);
if(vm[3].checked) {
enval=document.getElementsByName('pedaysel')[0].value;
enval=enval.toLowerCase();
}
else
enval='';
cell3.innerHTML=enval;
var cell4=row.insertCell(3);
cell4.innerHTML=ehour+":"+emin;
var cell5=row.insertCell(4);
var index=rulestable.childNodes[0].childNodes.length-2;
cell5.innerHTML="<input type='button' value='Delete' class='button' onClick=\"TimeRange.deleteRule("+index+",'"+cell1.innerHTML+";"+cell2.innerHTML+";"+cell3.innerHTML+";"+cell4.innerHTML+"')>";
WebUtil.show('add',false);
}
this.CancelNewPeriodicRule = function()
{
WebUtil.show('add',false);
}
this.deleteRule = function(index,rulestr)
{
var vals=rulestr.split(';');
var command="time-range \""+document.getElementsByName('timerange')[0].value+"\" periodic no ";
if(vals[0]=='sunday')
command+="Sunday ";
else if(vals[0]=='monday')
command+="Monday ";
else if(vals[0]=='tuesday')
command+="Tuesday ";
else if(vals[0]=='wednesday')
command+="Wednesday ";
else if(vals[0]=='thursday')
command+="Thursday ";
else if(vals[0]=='friday')
command+="Friday ";
else if(vals[0]=='saturday')
command+="Saturday ";
else if(vals[0]=='daily')
command+="Daily ";
else if(vals[0]=='weekday')
command+="Weekday ";
else if(vals[0]=='weekend')
command+="Weekend ";
command+=vals[1]+" to ";
if(vals[2]=='sunday')
command+="Sunday ";
else if(vals[2]=='monday')
command+="Monday ";
else if(vals[2]=='tuesday')
command+="Tuesday ";
else if(vals[2]=='wednesday')
command+="Wednesday ";
else if(vals[2]=='thursday')
command+="Thursday ";
else if(vals[2]=='friday')
command+="Friday ";
else if(vals[2]=='saturday')
command+="Saturday ";
else if(vals[2].length!=0) command+=vals[2]+" ";
command+=vals[3];
this.editcommands[this.editcommands.length]=command;
var rulestable = document.getElementById ('periodicrules');
rulestable.deleteRow(index);
}
this.ToggleCommands = function(srcElt,okapplyflag) {
elt=document.getElementById('commands');
if(elt.style.display=='block') {
elt.style.display='none';
srcElt.innerHTML='View Commands';
}
else {
elt.style.display='block';
srcElt.innerHTML='Hide Commands';
var commands = TimeRange.getCommands(true);
var cmdtext=document.getElementById('commands');
var text = '';
if(commands!=null) {
for (n = 0; n < commands.length; n++)
text += commands[n] + "<br>";
}
cmdtext.innerHTML =text;
}
}
this.checkFields = function()
{
var vm=document.getElementsByName('ruletype')[0];
if(vm==null) return;
if(vm.value==null) return;
if(vm.options[0].selected)
{
vm=document.getElementsByName('netmask')[0];
vm.disabled=true;
}
else {
vm=document.getElementsByName('netmask')[0];
vm.disabled=false;
}
}
this.CancelNewRule = function()
{
WebUtil.show('add',false);
}
this.onAddNewRule = function()
{
var type=document.getElementsByName('ruletype')[0].value;
var ipaddr=document.getElementsByName('ipaddr')[0].value;
var netmask=document.getElementsByName('netmask')[0].value;
var len=Destinations.newDestination.rules.length;
var p=1;
for(k=0;k<Destinations.newDestination.rules.length;k++) {
if(p<=Destinations.newDestination.rules[k].prio)
p=parseInt(Destinations.newDestination.rules[k].prio,10)+1;
}
Destinations.newDestination.rules[len]=new Object();
Destinations.newDestination.rules[len].prio=p;
Destinations.newDestination.rules[len].type=type;
Destinations.newDestination.rules[len].ipaddr=ipaddr;
Destinations.newDestination.rules[len].netmask=netmask;
WebUtil.show('add',false);
Destinations.displayaddEditDestination();
}
this.addEditDestination = function (dest)
{
if(dest==null) {
Destinations.newDestination=new Object();
Destinations.newDestination.invert=false;
Destinations.newDestination.rules=new Array();
}
else {
for(n=0;n<this.destinations.length;n++) {
if(this.destinations[n].name==dest)
Destinations.newDestination=this.destinations[n];
}
}
return this.displayaddEditDestination();
}
this.onDeleteTimeRange = function (trname)
{
if(!confirm("Are you sure you want to delete the time range "+trname+"?"))
return;
var command = "no time-range \"" +trname+"\"";
var xDoc =
WebUtil.execXml (WebUtil.execCommandContextXml + "?" + command);
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode))
{
alert ("Error deleting time range:"+WebUtil.isError(dataNode));
return;
}
location=Aaa.URL+"TimeRange";
}
}
TimeRange = new TimeRange ();
