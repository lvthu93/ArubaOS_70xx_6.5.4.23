function validateIP(ip) {
return WebUtil;
}
function traverseDOMTree(currentElement, depth)
{
var buffer="";
if (currentElement)
{
var j;
var tagName=currentElement.tagName;
var nodeType=currentElement.nodeType;
if (nodeType!=1)
return buffer;
if (tagName)
buffer+="&lt;"+currentElement.tagName+"&gt;";
if (currentElement.attributes) {
buffer+="[";
for (j=0; j<currentElement.attributes.length; j++)
{
var attr=currentElement.attributes[j];
buffer+=" "+attr.name+"="+attr.value;
}
buffer+="]";
}
if (currentElement.firstChild && currentElement.firstChild.nodeValue)
buffer+=currentElement.firstChild.nodeValue;
var i=0;
var currentElementChild=currentElement.childNodes[i];
while (currentElementChild)
{
buffer+="<BR>";
for (j=0; j<depth; j++)
{
buffer+="&nbsp;&nbsp;&#166";
}
buffer+="<BR>";
for (j=0; j<depth; j++)
{
buffer+="&nbsp;&nbsp;&#166";
}
if (tagName)
buffer+="--";
buffer+=traverseDOMTree(currentElementChild, depth+1);
i++;
currentElementChild=currentElement.childNodes[i];
}
buffer+="<BR>";
for (j=0; j<depth-1; j++)
{
buffer+="&nbsp;&nbsp;&#166";
}
buffer+="&nbsp;&nbsp;";
if (tagName)
buffer+="&lt;/"+tagName+"&gt;";
}
return buffer;
}
function printDOMTree(domElement, vm)
{
vm.innerHTML=traverseDOMTree(domElement, 1);
}
function Wizard() {
this.menuXMLDoc = null;
this.helpXMLDoc = null;
this.actionXMLDoc = null;
this.configXMLDoc = null;
this.currTaskID = null;
this.currSubtaskID = null;
this.currPanelFunc = null;
this.taskList = null;
this.subtaskList = null;
this.subtaskTagname = null;
this.completedTaskID = null;
this.completedSubTaskID = null;
this.currRowIndex = -1;
this.arraysummary = new Array();
this.debug =false;
this.run_command = false;
this.isFinishClicked = false;
this.isErrorReturned = false;
this.count=1;
this.wlan=new Array();
this.menuData = null;
this.en_task_list = new Array();
this.en_task_list["config_boc"] = true;
this.en_task_list["config_rnprofile"]=false;
this.en_task_list["config_rnpnodes"]=false;
this.en_task_list["config_controller"] = true;
this.en_task_list["install_licence"] = true;
this.en_task_list["config_wlan"] = true;
this.en_task_list["config_apgroup"] = true;
this.en_task_list["config_wiredlan"] = true;
this.en_task_list["config_raps"] = true;
this.en_task_list["config_rap_controller"] = false;
this.en_task_list["config_ap"] = true;
this.en_task_list["config_airwave"] = true;
this.lasterrortarget = null;
this.lasterrorstyle = null;
this.count = 0;
this.postWzFlag = false;
this.tr_obj = new Object();
this.tr_obj.flag = false;
this.tr_obj.datasrc = new Array();
this.aliases = null;
this.deploy=null;
this.skipwired = false;
this.skipwireless = false;
this.currentGroup = "default";
this.currentRole = "";
this.currentGroupIndex = 0;
this.titletaskId = new Array();
this.titletabId = new Array();
this.cfgnode =null ;
this.basiccfgnode=null;
this.portcdgnode=null;
this.currentWiredLan = "";
this.dataSrc=new Array();
this.bypass = false;
this.lickeys = {"initialized":false, "data":[]};
this.cp_str = "Copy_Of_";
this.headerSauce = null;
this.rSession = new refreshSession("SetupWizard.rSession");
this.rSession.init(true);
this.isCPSecDef = true;
this.ports_list = "";
this.sw_keyword = oem_shortname.match("Alcatel") ? "Switch" : "Controller";
this.sw_keywords = oem_shortname.match("Alcatel") ? "Switches" : "Controllers";
this.remotrNodeUplinkState=2;
this.basicFuncObject = null;
this.isUsbCapable = null
this.ExpLic=[];
this.cmd_counter=null;
var Hostreg = /^([a-z0-9][a-z0-9-]*\.)+[a-z]{2,}$/i;
this.dataXMLS = function() {
if(this.menuXMLDoc == null) {
if(SetupWizard && SetupWizard.deploy =="rnprofile")
this.menuXMLDoc = WebUtil.execXml("/screens/wzxml/rnpwiz_menu.xml");
else
this.menuXMLDoc = WebUtil.execXml("/screens/wzxml/menu.xml");
}
if(SDModel.dataXMLDoc == null) {
if(isfactoryDefault) {
SDModel.dataXMLDoc = WebUtil.execXml("/screens/cmnutil/setupdata.xml");
} else {
if(SetupWizard && SetupWizard.deploy =="rnprofile"){
SDModel.dataXMLDoc =  WebUtil.execXml("/screens/wzxml/rnp_setupdata.xml");
SDModel.typedefNode = SDModel.dataXMLDoc.getElementsByTagName("typedef")[0];
SDModel.datasrcNode = SDModel.dataXMLDoc.getElementsByTagName("datasrc")[0];
SDModel.workflowNode = SDModel.dataXMLDoc.getElementsByTagName("workflow")[0];
}else{
var setupdata = "/screens/cmnutil/setupdata.xml?mode=";
var q    = new JsxwQuery();
var tid=-1, task = q.getValue("task");
switch(task) {
case "config_controller": setupdata += 1; break;
case "install_licence": setupdata += 2; break;
case "config_lan": setupdata += 3; break;
}
SDModel.dataXMLDoc = WebUtil.execXml(setupdata);
}
}
SDModel.typedefNode = SDModel.dataXMLDoc.getElementsByTagName("typedef")[0];
SDModel.datasrcNode = SDModel.dataXMLDoc.getElementsByTagName("datasrc")[0];
SDModel.workflowNode = SDModel.dataXMLDoc.getElementsByTagName("workflow")[0];
}
}
this.getLicData= function(){
this.dataSrc=new Array();
this.ExpLic=[];
CommandBuilder.updateTree("licenses");
CommandBuilder.updateTree("lickeys");
var j=0;
var nvp=null;
var displaydur = "";
var instdate = "";
var installedlic = [];
var resetlicname = false;
var replacepos;
while(nvp=SetupWizard.getRowDataValue(j++, "licenses")) {
var lickey = nvp.service_type.split(':');
nvp.service_type = lickey[0];
nvp.capacity = lickey[1];
resetlicname = false;
if(nvp.expires == "Never"){
nvp.expires = "Permanent";
}else if (nvp.expires == "Expired"){
nvp.expires = "Expired ";
}else{
var expArr = nvp.expires.split(" ")[0];
var disdur = new Date();
var dArr = expArr.split("-");
disdur.setFullYear(dArr[0],(dArr[1]-1), dArr[2]);
nvp.expires = "Expires "+ disdur.toDateString().substring(4,15);
}
var insArr = nvp.installed.split(" ")[0];
var instldate = new Date();
var daArr = insArr.split("-");
instldate.setFullYear(daArr[0],(daArr[1]-1), daArr[2]);
nvp.installed = ChTimeFormate(nvp.installed.split(" ")[1])+" "+instldate.toDateString().substring(4,15);
this.dataSrc.push(nvp);
}
}
ChTimeFormate = function(timein){
var hh = timein.split(':')[0];
var mm = timein.split(':')[1];
var suffix = "AM";
if (hh >= 12) {
hh = hh-12;
suffix = "PM";
}
if (hh == 0) {
hh = 12;
suffix = "AM";
}
return hh+":"+mm+suffix;
}
this.set_welcome_page = function(keyword) {
var _ix=0, _vm=null, _div='img_container', _divm=null;
var _img = ["diagram-campus.gif", "diagram-remote.gif"];
_ix = (keyword == "campus") ? 0 : 1;
_vm = document.getElementsByName("r_deploy");
_divm = document.getElementById(_div);
if(_vm[_ix]) {
_vm[_ix].checked = true;
_divm.src = "/images/"+_img[_ix];
}
this.deploymode(_ix);
}
this.showchecklistInfo = function(show) {
var checklistinfolinkcontainer   = document.getElementById("checklistinfolinkcontainer");
var checklistinfodatarow         = document.getElementById("checklistinfodatarow");
var welcomePopup   = document.getElementById("welcomepopup");
if(show) {
checklistinfolinkcontainer.innerHTML = "<br><a href='javascript:void(0);' onclick='javascript: SetupWizard.showchecklistInfo(false);'>Hide checklist</a>";
checklistinfodatarow.style.display = '';
welcomePopup.style.height = "555px";
} else {
checklistinfolinkcontainer.innerHTML = "<br><a href='javascript:void(0);' onclick='javascript: SetupWizard.showchecklistInfo(true);'>View a checklist</a> of information required to complete the setup.";
checklistinfodatarow.style.display = 'none';
welcomePopup.style.height = "360px";
}
}
this.addchecklistInfo = function(mode) {
var checklistinfocontainer   = document.getElementById("checklistinfocontainer");
switch(mode) {
case 0:
case 1:
case 2:
weltxt = 'checklist_campus';
break;
case 3:
weltxt = 'checklist_boc';
break;
default :
checklistinfocontainer.innerHTML = " Invalid deployment mode selection.";
return;
}
if(this.menuXMLDoc == null) {
this.menuXMLDoc = WebUtil.execXml("/screens/wzxml/menu.xml");
}
var welnode = this.menuXMLDoc.getElementsByTagName(weltxt)[0];
if (welnode){
checklistinfocontainer.innerHTML = welnode.firstChild.nodeValue;
}
}
this.handleWelcomePageContinue = function (level) {
if (level == 1) {
var deployModeRadio = document.getElementsByName("deploymode");
var deployMode = 'standalone';
for (var idx = 0; idx < deployModeRadio.length; idx++) {
if (deployModeRadio[idx].checked) {
deployMode = deployModeRadio[idx].value;
break;
}
}
var prtStr = "";
switch (deployMode) {
case 'standalone':
UpdateControllerData.writeDataXML(deployMode);
this.showWelcomePopup(2,"campuswlans",deployMode);
break;
case 'master':
UpdateControllerData.writeDataXML(deployMode);
this.showWelcomePopup(2,"campuswlans",deployMode);
break;
case 'local':
this.deploy = 'local';
UpdateControllerData.writeDataXML(deployMode);
this.showWizardPanel();
document.getElementById('imgpanel').style.display = '';
prtStr='Set Up Local '+this.sw_keyword+'';
break;
case 'remotenode':
document.getElementById('welcomeRow').style.display = 'none';
document.getElementById('wizardRow').style.display = 'none';
document.getElementById('taskpanel_row').style.display = 'none';
document.getElementById('imgpanel').style.display = 'none';
document.getElementById('wizardRow').style.display = 'none';
document.getElementById('DeployWelcomeRow').style.display = 'none';
document.getElementById('remoteNodeMidRow').style.display = '';
document.getElementById('remoteNodeHelpRow').style.display = 'none';
this.intializeRemoteNodepopup();
break;
default:
alert("Invalid deploy mode");
break;
}
var e=document.getElementById("setupPageHeader");
$('#setupPageHeader').html(prtStr);
} else {
var masterDeployModeRadio = document.getElementsByName("masterdeploymode");
var masterDeployMode = 'campuswlans';
for (var idx = 0; idx < masterDeployModeRadio.length; idx++) {
if (masterDeployModeRadio[idx].checked) {
masterDeployMode = masterDeployModeRadio[idx].value;
break;
}
}
var prtStr ="";
switch (masterDeployMode) {
case 'campuswlans':
this.deploy = 'default';
this.showWizardPanel();
prtStr = 'Set Up <span id= "mode"></span>&nbsp;'+this.sw_keyword+' with Campus WLANs';
break;
case 'remoteaccesspoints':
this.deploy = 'remote';
this.showWizardPanel();
prtStr = 'Set Up <span id= "mode"></span>&nbsp;'+this.sw_keyword+' with Remote APs';
break;
case 'remotenodes':
alert("Integrate master remotenodes branch");
prtStr = '';
break;
default:
alert("Invalid master deploy mode");
break;
}
document.getElementById('imgpanel').style.display = '';
var e=document.getElementById("setupPageHeader");
$('#setupPageHeader').html(prtStr);
$('#mode').html(SetupWizard.capWords(SetupWizard.getDataValue('mode')))
}
win_resize();
}
this.showRemoteNodePopup = function() {
var rebootremotenodepopup           = document.getElementById("rebootremotenodepopup");
var remotenodepopup                 = document.getElementById("remotenodepopup");
rebootremotenodepopup.style.display = 'none';
remotenodepopup.style.display       = '';
this.checkControllerIPretryCount    = 0;
this.checkIpSecRetryCount           = 0;
this.checkDownloadConfigRetryCount  = 0;
this.checkpingGatewayRetryCount     = 0;
}
this.showRebootRemoteNodePopup = function() {
var rebootremotenodepopup                  = document.getElementById("rebootremotenodepopup");
var remotenodediagnosticspopup             = document.getElementById("remotenodediagnosticspopup");
rebootremotenodepopup.style.display        = '';
remotenodediagnosticspopup.style.display   = 'none';
}
this.executeRemoteNodeDiagnostics   = function() {
var ipAddress          = document.getElementById("diagnosticsipaddresstextbox").value;
var commandDropDown    = document.getElementById("commandsDropDown");
var commandOutputDiv   = document.getElementById("commandoutputdiv");
var command            = commandDropDown.options[commandDropDown.selectedIndex].value;
var emptyValues      = new Array();
var emptyValuesIndex = 0;
var errorValues      = new Array();
var errorValuesIndex = 0;
var tab         = "";
if(command != "debuginfo") {
if(ipAddress == "") {
emptyValues[emptyValuesIndex++] = "Ip Address ";
this.handleRemoteNodeValidationErrors(emptyValues,errorValues,tab);
return;
} else {
var msg = "";
if (WebUtil.validateIP(ipAddress) == "") {
msg = this.verifyIP("Master Ip",ipAddress,false);
}else{
if (Hostreg.test(ipAddress) == false) {
msg = "Please enter a valid IP address or DNS name";
}
}
if( msg != "") {
errorValues[errorValuesIndex++] = msg;
this.handleRemoteNodeValidationErrors(emptyValues,errorValues,tab);
return;
}
}
}
switch(command) {
case "ping":
commandOutputDiv.innerHTML = "Please wait...";
commandOutputDiv.innerHTML = this.pingIP(ipAddress,true);
break;
case "traceroute":
commandOutputDiv.innerHTML = "Please wait...";
this.tracerouteIP(ipAddress);
break;
case "debuginfo":
commandOutputDiv.innerHTML = "Please wait...";
commandOutputDiv.innerHTML = this.getDiagnosticsShowConfigOutput();
break;
default: alert("invalid command.");
}
}
this.executeRemoteNodeDiagnostics1   = function() {
var ipAddress1          = document.getElementById("diagnosticsipaddresstextbox1").value;
var commandDropDown1    = document.getElementById("commandsDropDown1");
var commandOutputDiv1   = document.getElementById("commandoutputdiv1");
var command1            = commandDropDown1.options[commandDropDown1.selectedIndex].value;
var emptyValues1      = new Array();
var emptyValuesIndex1 = 0;
var errorValues1      = new Array();
var errorValuesIndex1 = 0;
var tab1         = "";
if(command1 != "debuginfo") {
if(ipAddress1 == "") {
emptyValues1[emptyValuesIndex1++] = "Ip Address ";
this.handleRemoteNodeValidationErrors(emptyValues1,errorValues1,tab1);
return;
} else {
var msg = "";
if (WebUtil.validateIP(ipAddress1) == "") {
msg = this.verifyIP("Master Ip",ipAddress1,false);
}else{
if (Hostreg.test(ipAddress1) == false) {
msg = "Please enter a valid IP address or DNS name";
}
}
if( msg != "") {
errorValues1[errorValuesIndex1++] = msg;
this.handleRemoteNodeValidationErrors(emptyValues1,errorValues1,tab1);
return;
}
}
}
switch(command1) {
case "ping":
commandOutputDiv1.innerHTML = "Please wait...";
commandOutputDiv1.innerHTML = this.pingIP(ipAddress1,true);
break;
case "traceroute":
commandOutputDiv1.innerHTML = "Please wait...";
this.tracerouteIP1(ipAddress1);
break;
case "debuginfo":
commandOutputDiv1.innerHTML = "Please wait...";
commandOutputDiv1.innerHTML = this.getDiagnosticsShowConfigOutput1();
break;
default: alert("invalid command.");
}
}
this.getDiagnosticsShowConfigOutput = function() {
var tableStart         = "<table>";
var tableEnd           = "</table>";
var rowStart           = "<tr>";
var rowEnd             = "</tr>";
var columnStart        = "<td>";
var columnEnd          = "</td>";
var headerColumnStart  = "<th>";
var headerColumnEnd    = "</th>";
var spaces             = "&nbsp &nbsp";
var configOutput = "";
var commands     = ["show vlan status" , "show ip interface brief" ,"show port status","show vlan","show crypto isakmp sa","show controller-ip","show ip route"];
for( var cmd=0;cmd < commands.length;cmd++) {
var xDocs = WebUtil.execXml (WebUtil.execCommandContextXml+"?"+commands[cmd]);
var dataNode = null;
if (xDocs != null){
dataNode = WebUtil.getResult (xDocs);
}
if (WebUtil.isError (dataNode)) {
return "Error";
}
var node = dataNode.getElementsByTagName("data");
if(node.length) {
configOutput     += "<b>" + commands[cmd] + "</b> </br> <b>";
for(var jdx=0;jdx<commands[cmd].length;jdx++) {
configOutput    += "-";
}
configOutput     += "</b><br><br>";
for(var i=0; i<node.length; i++) {
configOutput += node[i].firstChild.nodeValue + "<br>";
}
} else {
var tables           = WebUtil.parseCliTable(xDocs);
var table            = tables[0];
var tableName        = table["name"];
var tableHeader      = table["th"];
var tableHeaderIndex = table["thixs"];
var tableRows        = table["rows"];
configOutput     += "<b>" + commands[cmd] + "</b> </br><b>";
for(var jdx=0;jdx<commands[cmd].length;jdx++) {
configOutput    += "-";
}
configOutput     += "</b><br><br>" + tableName +"</br>";
for(var jdx=0;jdx<tableName.length;jdx++) {
configOutput    += "-";
}
configOutput     += "<br> <br>";
var htmlTableHeaderRow    = rowStart;
var htmlTableUnderlineRow = rowStart;
for(var idx=0;idx<tableHeader.length;idx++) {
htmlTableHeaderRow       += columnStart + tableHeader[idx] + columnEnd;
htmlTableUnderlineRow    += columnStart;
for(var jdx=0;jdx<tableHeader[idx].length;jdx++) {
htmlTableUnderlineRow    += "-";
}
htmlTableUnderlineRow    += columnEnd;
}
htmlTableHeaderRow     += rowEnd;
htmlTableUnderlineRow  += rowEnd;
var htmlTableData = "";
for(idx=0;idx<tableRows.length;idx++) {
var tableRow = tableRows[idx];
htmlTableData += rowStart;
for(jdx=0;jdx<tableRow.length;jdx++) {
htmlTableData += columnStart + tableRow[jdx] + "&nbsp" + columnEnd;
}
htmlTableData += rowEnd;
}
configOutput += tableStart + htmlTableHeaderRow +  htmlTableUnderlineRow + htmlTableData + tableEnd;
}
configOutput += " <br> <br> <br> ";
}
return configOutput;
}
this.getDiagnosticsShowConfigOutput1 = function() {
var tableStart         = "<table>";
var tableEnd           = "</table>";
var rowStart           = "<tr>";
var rowEnd             = "</tr>";
var columnStart        = "<td>";
var columnEnd          = "</td>";
var headerColumnStart  = "<th>";
var headerColumnEnd    = "</th>";
var spaces             = "&nbsp &nbsp";
var configOutput = "";
var commands     = ["show vlan status" , "show ip interface brief" ,"show port status","show vlan","show crypto isakmp sa","show controller-ip","show ip route"];
for( var cmd=0;cmd < commands.length;cmd++) {
var xDocs = WebUtil.execXml (WebUtil.execCommandContextXml+"?"+commands[cmd]);
var dataNode = null;
if (xDocs != null){
dataNode = WebUtil.getResult (xDocs);
}
if (WebUtil.isError (dataNode)) {
return "Error";
}
var node = dataNode.getElementsByTagName("data");
if(node.length) {
configOutput     += "<b>" + commands[cmd] + "</b> </br> <b>";
for(var jdx=0;jdx<commands[cmd].length;jdx++) {
configOutput    += "-";
}
configOutput     += "</b><br><br>";
for(var i=0; i<node.length; i++) {
configOutput += node[i].firstChild.nodeValue + "<br>";
}
} else {
var tables           = WebUtil.parseCliTable(xDocs);
var table            = tables[0];
var tableName        = table["name"];
var tableHeader      = table["th"];
var tableHeaderIndex = table["thixs"];
var tableRows        = table["rows"];
configOutput     += "<b>" + commands[cmd] + "</b> </br><b>";
for(var jdx=0;jdx<commands[cmd].length;jdx++) {
configOutput    += "-";
}
configOutput     += "</b><br><br>" + tableName +"</br>";
for(var jdx=0;jdx<tableName.length;jdx++) {
configOutput    += "-";
}
configOutput     += "<br> <br>";
var htmlTableHeaderRow    = rowStart;
var htmlTableUnderlineRow = rowStart;
for(var idx=0;idx<tableHeader.length;idx++) {
htmlTableHeaderRow       += columnStart + tableHeader[idx] + columnEnd;
htmlTableUnderlineRow    += columnStart;
for(var jdx=0;jdx<tableHeader[idx].length;jdx++) {
htmlTableUnderlineRow    += "-";
}
htmlTableUnderlineRow    += columnEnd;
}
htmlTableHeaderRow     += rowEnd;
htmlTableUnderlineRow  += rowEnd;
var htmlTableData = "";
for(idx=0;idx<tableRows.length;idx++) {
var tableRow = tableRows[idx];
htmlTableData += rowStart;
for(jdx=0;jdx<tableRow.length;jdx++) {
htmlTableData += columnStart + tableRow[jdx] + "&nbsp" + columnEnd;
}
htmlTableData += rowEnd;
}
configOutput += tableStart + htmlTableHeaderRow +  htmlTableUnderlineRow + htmlTableData + tableEnd;
}
configOutput += " <br> <br> <br> ";
}
return configOutput;
}
this.refreshDiagnosticsPopup = function() {
var commandsDropDown   = document.getElementById("commandsDropDown");
var command            = commandsDropDown.options[commandsDropDown.selectedIndex].value;
if( command == "debuginfo" ) {
document.getElementById("rndiagipaddressdiv").style.display = 'none';
} else {
document.getElementById("rndiagipaddressdiv").style.display = '';
}
}
this.refreshDiagnosticsPopup1 = function() {
var commandsDropDown1   = document.getElementById("commandsDropDown1");
var command1            = commandsDropDown1.options[commandsDropDown1.selectedIndex].value;
if( command1 == "debuginfo" ) {
document.getElementById("rndiagipaddressdiv1").style.display = 'none';
} else {
document.getElementById("rndiagipaddressdiv1").style.display = '';
}
}
this.showRemoteNodeDiagnosticsPopup = function() {
var rebootremotenodepopup                  = document.getElementById("rebootremotenodepopup");
var remotenodediagnosticspopup             = document.getElementById("remotenodediagnosticspopup");
rebootremotenodepopup.style.display        = 'none';
remotenodediagnosticspopup.style.display   = '';
remotenodediagnosticspopup.style.height = "350px";
remotenodediagnosticspopup.style.width  = "750px";
remotenodediagnosticspopup.style.backgroundColor = "#ffffff";
var tableStart        = "<table width='100%' height='100%' cellspacing='0'>";
var tableEnd          = "</table>";
var tableHTML         = "";
var spaces           = " &nbsp &nbsp &nbsp";
var logo = this.getRemoteNodeScreenHeader("Branch Diagnostics","green");
var commandsDropDown    = "<select id='commandsDropDown' onchange='SetupWizard.refreshDiagnosticsPopup();'> <option value='ping'>Ping</option> <option value='traceroute'>Trace Route &nbsp &nbsp &nbsp</option> <option value='debuginfo' >Debug Info&nbsp &nbsp &nbsp</option> </select>";
var ipAddressTextBox    = "<input type='text' size='15' value='' id='diagnosticsipaddresstextbox' style='margin-left:0px;' >";
var runButton           = "<input type='button' value='Run' onClick='SetupWizard.executeRemoteNodeDiagnostics();' class='continueButton' >";
var diagnosticsControls = "<table> <tr> <td style='width:30px;'> </td> <td> Command: &nbsp" + commandsDropDown + " </td> <td style='width:50px;'> </td> <td style='width:200px;'> <div id='rndiagipaddressdiv'>IP address: &nbsp" + ipAddressTextBox + "</div> </td> <td> &nbsp &nbsp " + runButton +" </td> </tr> </table>";
var commandOutput       = "<table> <tr> <td style='width:15px;'> </td> <td> <div id='commandoutputdiv' style='overflow:auto;width:710px;height:200px;border: 1px solid #CCCCCC;'> </div> </td> <td style='width:15px;'> </td> </tr> </table>";
var row1               = "<tr style='height:58px'  > <td style='vertical-align:middle;background-color:#f0f0f0;' > " + logo + " </td>  <td style='width:2px;'> </td> </tr>";
var row2               = "<tr style='height:20px'  > <td colspan='2' width='100%' style='vertical-align:middle;'> " + diagnosticsControls + " </td> </tr>";
var row4               = "<tr style='height:220px;vertical-align:top;'> <td colspan='2' style='height:185px;vertical-align:top;'> " + commandOutput + " </div> </td> </tr>";
var row6               = "<tr style='vertical-align:bottom;height:40px;'> <td  colspan='2' style='height:30px;vertical-align:top;text-align:right;'> <img  onClick='SetupWizard.showRebootRemoteNodePopup();'  src='/images/wizard-button-back.gif' >  " + spaces + "</td> </tr>";
tableHTML                            = tableStart + row1 + row2 + row4 + row6 + tableEnd;
remotenodediagnosticspopup.innerHTML = tableHTML;
}
this.getRemoteNodeScreenHeader = function(text, color) {
var image      = "<img src='/images/setup-wizard-logo.gif'>";
var logo       = "<div class='gradient'> <table width='100%' height='100%'> <tr width='100%'> <td width='25%' align='center' valign='middle'> " + image + " <td width='70%' align='left' valign='middle' ><font style='font-size:24px;font-family:verdana,sans-serif;color:" + color + ";' > " + text +"</font> </td> <td width='5%'> </td> </tr> </table> </div>";
return logo;
}
this.showWelcomePopup = function(level,mode,deployMode) {
var welcomePopup   = document.getElementById("welcomepopup");
welcomePopup.style.height = "360px";
welcomePopup.style.width  = "690px";
welcomePopup.style.backgroundColor = "#ffffff";
var model = this.getDataValue("model", SDModel.datasrcNode);
document.getElementById('remoteNodeMidRow').style.display  = 'none';
document.getElementById('remoteNodeHelpRow').style.display = 'none';
document.getElementById('DeployWelcomeRow').style.display  = '';
var tableStart        = "<table width='100%' height='100%' cellspacing='0'>";
var tableEnd          = "</table>";
var tableHTML         = "";
var standaloneRadioStatus         = " ";
var masterRadioStatus             = " ";
var localRadioStatus              = " ";
var remoteNodeRadioStatus         = " ";
var campusWlanRadioStatus         = " ";
var remoteAccessPointsRadioStatus = " ";
var checklistNumber               = 0;
switch(mode.toLowerCase()) {
case "standalone"         : standaloneRadioStatus         = " CHECKED "; checklistNumber = 0; break;
case "master"             : masterRadioStatus             = " CHECKED "; checklistNumber = 1; break;
case "local"              : localRadioStatus              = " CHECKED "; checklistNumber = 2; break;
case "remotenode"         : remoteNodeRadioStatus         = " CHECKED "; checklistNumber = 3; break;
case "campuswlans"        : campusWlanRadioStatus         = " CHECKED "; break;
case "remoteaccesspoints" : remoteAccessPointsRadioStatus = " CHECKED "; break;
default : alert("Invalid mode in showWelcomePopup function in framework.js file."); return ;
}
if(((model == "Aruba7030")||(model == "Aruba7010")||(model == "Aruba7005")||(model == "Aruba7008")||(model == "Aruba7024"))&&(!oem_shortname.match("Alcatel"))) {
var logo = this.getRemoteNodeScreenHeader("Cloud Services "+this.sw_keyword+" Setup","#676767");
} else {
var logo = this.getRemoteNodeScreenHeader("Mobility "+this.sw_keyword+" Setup","#676767");
}
if(level == 1) {
var standaloneRadio = "<table> <tr align='left'> <td style='width:110px;padding:0px;' align='left'> <input type='radio' class='radiocheckbox' style='margin-left:0px;' onclick='SetupWizard.addchecklistInfo(0);' name='deploymode' value='standalone' " + standaloneRadioStatus + " > Standalone </td> <td style='width:10px;padding:0px;'> - </td> <td style='padding:0px;'> This "+this.sw_keyword+" operates independently within the network. </td> </tr> </table> ";
var masterRadio     = "<table> <tr align='left'> <td style='width:110px;padding:0px;' align='left'> <input type='radio' class='radiocheckbox' style='margin-left:0px;' onclick='SetupWizard.addchecklistInfo(1);' name='deploymode' value='master' " + masterRadioStatus  + " > Master </td> <td style='width:10px;padding:0px;'> - </td> <td  style='padding:0px;'> This "+this.sw_keyword+" manages Local "+this.sw_keywords+", either in the same campus or in remote sites.</td> </tr> </table> ";
var localRadio      = "<table> <tr align='left'> <td style='width:110px;padding:0px;' align='left'> <input type='radio' class='radiocheckbox' style='margin-left:0px;' onclick='SetupWizard.addchecklistInfo(2);' name='deploymode' value='local' " + localRadioStatus + " > Local </td> <td style='width:10px;padding:0px;'> - </td> <td style='padding:0px;'> Global settings for this "+this.sw_keyword+" are managed by a Master "+this.sw_keyword+".</td> </tr> </table> ";
if( model == 'Aruba7005' || model == 'Aruba7008' || model == 'Aruba7010' || model == 'Aruba7024' || model == 'Aruba7030') {
var remoteNodeRadio = "<table> <tr align='left'> <td style='width:110px;padding:0px;' align='left'> <input type='radio' class='radiocheckbox' style='margin-left:0px;' onclick='SetupWizard.addchecklistInfo(3);' name='deploymode' value='remotenode'  " + remoteNodeRadioStatus + "> Branch </td> <td style='width:10px;padding:0px;'> - </td> <td style='padding:0px;'> All settings for this "+this.sw_keyword+" are managed by a Master "+this.sw_keyword+".</td> </tr> </table> ";
} else {
var remoteNodeRadio = "";
}
var checklistLine   = "<br><a href='javascript:void(0);' onclick='javascript: SetupWizard.showchecklistInfo(true);'>View a checklist</a> of information required to complete the setup.";
var row1     = "<tr style='height:58px;'>  <td colspan='3' > " + logo + "      </td> <td style='width:4px;'> </td> </tr>";
var row2     = "<tr style='height:37px;'>  <td style='width:25px;'> </td> <td valign='middle;' > <br> ";
if(((model == "Aruba7030")||(model == "Aruba7010")||(model == "Aruba7005")||(model == "Aruba7008")||(model == "Aruba7024"))&&(!oem_shortname.match("Alcatel"))) {
row2     +="<br> Welcome to the Cloud Services "+this.sw_keyword+" Setup Wizard, After you have completed this wizard, the "+this.sw_keyword.toLowerCase()+" <br> will automatically reboot and become operational. </td> <td> </td> </tr>";
} else {
row2     +="<br> Welcome to the Mobility "+this.sw_keyword+" Setup Wizard, After you have completed this wizard, the "+this.sw_keyword.toLowerCase()+" <br> will automatically reboot and become operational. </td> <td> </td> </tr>";
}
var row3     = "<tr style='height:40px;'>  <td> </td> <td> <br> Deployment mode: </td>   <td> </td> </tr>";
var row4     = "<tr style='height:20px;padding:0px;'>  <td style='height:20px;padding:0px;'> </td> <td style='height:20px;padding:0px;' colspan='2'> " + standaloneRadio + " </td> </tr>";
var row5     = "<tr style='height:20px;padding:0px;'>  <td style='height:20px;padding:0px;'> </td> <td style='height:20px;padding:0px;' colspan='2'> " + masterRadio + "     </td> </tr>";
var row6     = "<tr style='height:20px;padding:0px;'>  <td style='height:20px;padding:0px;'> </td> <td style='height:20px;padding:0px;' colspan='2'> " + localRadio + "      </td> </tr>";
var row7     = "<tr style='height:20px;padding:0px;'>  <td style='height:20px;padding:0px;'> </td> <td style='height:20px;padding:0px;' colspan='2'> " + remoteNodeRadio + " </td> </tr>";
var row8     = "<tr style='height:40px;'>  <td style='width:25px;'>  </td> <td> <div id='checklistinfolinkcontainer'> " + checklistLine   + " </div> </td> <td> </td> </tr>";
var row9     = "<tr style='height:200px;display:none;' id='checklistinfodatarow'> <td style='width:25px;'>  </td> <td> <div id='checklistinfocontainer' class='checklistinfocontainer'> check list info  </div> </td> <td style='width:25px;'> </td> </tr>";
var row10    = "<tr style='height:10px;'>  <td colspan='3' align='center' > <br> <hr style='color:#e7e7e7;width:92%;'> </td> </tr>";
var row11    = "<tr style='height:10px;' valign='top'>  <td colspan='3' align='center' valign='top'> <table style='width:93%;'> <tr> <td align='right'> <img src='/images/wizard-button-continue.gif' onClick='SetupWizard.handleWelcomePageContinue(1);'> </td> </tr> </table> </td> </tr>";
var lastrow     = "<tr> <td colspan='3'> </td> </tr>";
tableHTML    = tableStart + row1 + row2 + row3 + row4 + row5 + row6 + row7 + row8 + row9 + row10 + row11 + lastrow + tableEnd;
welcomePopup.innerHTML = tableHTML;
this.addchecklistInfo(checklistNumber);
} else {
deployMode   = typeof(deployMode) != 'undefined' ? deployMode : "standalone" ;
var row1     = "<tr style='height:58px;'>  <td colspan='3'> " + logo + "      </td> <td style='width:4px;'> </td> </tr>";
var row2     = "<tr style='height:37px;' align='left'>  <td  colspan='4' align='left' > &nbsp &nbsp &nbsp Deployment mode for this "+deployMode.charAt(0).toUpperCase()+deployMode.slice(1)+" "+this.sw_keyword+": </td> </tr>";
var row4     = "<tr style='height:20px;'>  <td > &nbsp &nbsp &nbsp <input style='margin-left:0px;'  type='radio' class='radiocheckbox'  name='masterdeploymode' value='campuswlans' " + campusWlanRadioStatus + " > Campus WLANs  </td> <td colspan='2'> </td></tr>";
var row5     = "<tr style='height:20px;'>  <td > &nbsp &nbsp &nbsp <input style='margin-left:0px;'  type='radio' class='radiocheckbox'  name='masterdeploymode' value='remoteaccesspoints' " + remoteAccessPointsRadioStatus + " > Remote Access Points  </td> <td colspan='2'> </td> </tr>";
var row9    = "<tr> <td colspan='3' style='height:145px;'> </td> </tr>";
var row10    = "<tr style='height:10px;'>  <td colspan='3' align='center' > <br> <hr style='color:#e7e7e7;width:92%;'> </td> </tr>";
var row11    = "<tr style='height:10px;'>  <td colspan='3' align='center' > <table style='width:93%;'> <tr> <td align='right'> <img src='/images/wizard-button-back.gif' onClick='SetupWizard.showWelcomePopup(1,\""+deployMode+"\");'> &nbsp &nbsp <img src='/images/wizard-button-continue.gif' onClick='SetupWizard.handleWelcomePageContinue(2);'> </td> </tr> </table> </td> </tr>";
var lastrow     = "<tr> <td colspan='3'> </td> </tr>";
tableHTML    = tableStart + row1 + row2 + row4 + row5 + row9 + row10 + row11 + lastrow + tableEnd;
welcomePopup.innerHTML = tableHTML;
}
}
this.welcome_page = function() {
this.dataXMLS();
this.showWelcomePopup(1,"standalone");
this.wztitle = this.menuXMLDoc.getElementsByTagName('setup_title')[0];
if(!isfactoryDefault) {
var str = "", _tmp = "", title="<span style='color:#006699;font-weight:bold;font-size:12px;'>Configure WLAN/LANs</span>";
var _key = "", data_tag = {"r_welcomepage_hdr":"", "r_welcomepage_d1":"", "r_welcomepage_d2":""};
for(_key in data_tag) {
if((_tmp = this.menuXMLDoc.getElementsByTagName(_key)[0]) != null) {
data_tag[_key] = (_tmp.hasChildNodes() ? _tmp.firstChild.nodeValue : "");
}
}
str = "<table width='100%' height='100%' cellspacing='0' cellpadding='0'>";
str += "<tr><td valign='top' style='height:30px;'>";
str += "<h4>"+data_tag["r_welcomepage_hdr"]+"</h4><hr />";
str += "</td></tr>";
str += "<tr><td valign='top'><div id='wellcome_page_wrapper' style ='overflow-x: hidden; overflow-y: auto; height: 305px;'>";
str += "<table width='100%' height='100%' cellspacing='0' cellpadding='0'>";
str += "<tr style='height:20px;'><td class='td_height' valign='top'>Deployment scenario:</td></tr>";
str += "<tr style='height:20px;'><td class='td_height' valign='top'><label id='campus'>";
str += "<input type='radio' class='radiocheckbox-next' name='r_deploy' style='margin-right:10px;' ";
str += "onClick='SetupWizard.set_welcome_page(\"campus\")' />";
str += data_tag["r_welcomepage_d1"] + "</label></td></tr>";
str += "<tr style='height:20px;'><td class='td_height' valign='top'><label id='remote'>";
str += "<input type='radio' class='radiocheckbox-next' name='r_deploy' style='margin-right:10px;' ";
str += "onClick='SetupWizard.set_welcome_page(\"remote\")' />";
str += data_tag["r_welcomepage_d2"] + "</label></td></tr>";
str += "<tr><td valign='top'><br /><img id='img_container' /></td></td>";
str += "</tr></table></div></td></tr>";
str += "<tr><td valign='bottom'><hr /></td></tr>";
str += "<tr><td valign='top' align='right'>";
str += "<img alt='Begin' class='image' src='/images/wizard-button-begin.gif' ";
str += "onmouseover='this.src=\"/images/wizard-button-begin-roll.gif\"' ";
str += "onmouseout='this.src=\"/images/wizard-button-begin.gif\"' ";
str += "onclick='SetupWizard.showWizardPanel()' >";
str += "<input type='image' alt='Cancel' class='image' src='/images/wizard-button-cancel.gif'";
str += " onmouseover='this.src=\"/images/wizard-button-cancel-roll.gif\"'";
str += " onmouseout='this.src=\"/images/wizard-button-cancel.gif\"'onClick=\"SetupWizard.chknavigate('CANCEL')\" />";
str += "</td></tr>";
str += "</table>";
} else {
var welcomenode = this.menuXMLDoc.getElementsByTagName('welcomepage')[0];
var str = welcomenode.firstChild.nodeValue;
str += "<tr><td valign=bottom>";
str += "<hr/>";
str += "</td></tr><tr><td valign='top' align=right>";
str +="<input type = 'image' align ='right'class='image' src ='/images/wizard-button-begin.gif'";
str += " onmouseover='this.src=\"/images/wizard-button-begin-roll.gif\"'";
str += " onmouseout='this.src=\"/images/wizard-button-begin.gif\"'onclick='SetupWizard.showWizardPanel()' >";
str += "</td></tr>";
}
if(!isfactoryDefault){
document.getElementById('titleRow').style.display='';
var titleTD =document.getElementById('titleBar');
titleTD.innerHTML = title;
}
var vm =document.getElementById('welcomePanel');
vm.innerHTML = str;
var liclink = document.getElementById('licenselink');
if(liclink) {
liclink.innerHTML = "<a target ='_blank' href='"+oem_licensesite+"'>"+oem_licensesite+"</a>";
}
if(!isfactoryDefault) {
var _dflt_deployment = "campus";
this.set_welcome_page(_dflt_deployment);
this.rSession.go();
}
}
this.deploymode=function(mode){
if(isfactoryDefault == false && mode == null) {
mode = 1;
}
if(mode == null) {
var tmp = document.getElementsByName("deploy");
mode = (tmp[0].checked) ? 0 : 1;
}
if(mode == 1) this.deploy = 'remote';
else if(mode == 0) this.deploy = 'default';
else  this.deploy = 'branch';
this.showInfoList(true);
}
this.showInfoList = function(updtxt){
var weltxt = 'checklist_campus';
var io = document.getElementById('info_list');
if(this.deploy == 'branch') {
weltxt = 'checklist_boc';
}
if(this.menuXMLDoc == null) {
this.menuXMLDoc = WebUtil.execXml("/screens/wzxml/menu.xml");
}
var welnode = this.menuXMLDoc.getElementsByTagName(weltxt)[0];
if (welnode && io){
io.innerHTML = welnode.firstChild.nodeValue;
if(updtxt == null) io.style.display ='block';
}
}
this.getCurrSubtaskNameById = function(id, subtasks) {
if(!subtasks) {
subtasks = this.subtaskList;
}
if(id > subtasks.length) {
return "unknown";
}
var subtask = WebUtil.getChildNodes(subtasks[id]);
if(subtask && subtask[0]) {
return subtask[0].tagName;
}
return "";
}
this.getCurrSubtaskIdByName = function(name, subtasks) {
if(!subtasks) {
subtasks = this.subtaskList;
}
var ix=0;
for(ix=0; ix<subtasks.length; ix++) {
var subtask = WebUtil.getChildNodes(subtasks[ix]);
if(subtask && subtask[0]) {
if(subtask[0].tagName == name) {
return ix;
}
}
}
return -2;
}
this.showWizardPanel=function(taskID){
if(this.deploy == null) {
this.deploymode(taskID);
}
var rn_flag = (this.deploy && this.deploy == "remote") ? true : false;
this.en_task_list["config_ap"] = this.isCPSecDef && !rn_flag && isfactoryDefault;
if(this.deploy == "branch") {
this.en_task_list["config_boc"] = true;
this.en_task_list["config_controller"] = false;
this.en_task_list["install_licence"] = false;
this.en_task_list["config_wlan"] = false;
this.en_task_list["config_apgroup"] = false;
this.en_task_list["config_wiredlan"] = false;
this.en_task_list["config_raps"] = false;
} else if (this.deploy == "local" && isfactoryDefault == true){
for (key in this.en_task_list){
this.en_task_list[key]= false;
}
this.en_task_list["config_controller"] = true;
this.en_task_list["config_airwave"] = false;
} else if(isfactoryDefault == true) {
this.en_task_list["config_boc"] = false;
this.en_task_list["config_controller"] = true;
this.en_task_list["config_wlan"] = true;
this.en_task_list["config_apgroup"] = rn_flag;
this.en_task_list["config_wiredlan"] = (this.deploy == "remote") ? true : false;
this.en_task_list["config_raps"] = false;
this.en_task_list["config_airwave"] = false;
} else if(this.deploy == "remote") {
this.en_task_list["config_boc"] = false;
this.en_task_list["config_controller"] = !rn_flag;
this.en_task_list["config_rap_controller"] = rn_flag;
this.en_task_list["config_wlan"] = rn_flag;
this.en_task_list["config_apgroup"] = rn_flag;
this.en_task_list["config_wiredlan"] = rn_flag;
this.en_task_list["config_raps"] = false;
this.en_task_list["config_airwave"] = false;
} else if(this.deploy == "default" && taskID == null) {
this.en_task_list["config_boc"] = false;
this.en_task_list["config_controller"] = rn_flag;
this.en_task_list["config_wlan"] = !rn_flag;
this.en_task_list["config_apgroup"] = rn_flag;
this.en_task_list["config_rap_controller"] = rn_flag;
this.en_task_list["config_wiredlan"] = rn_flag;
this.en_task_list["config_raps"] = false;
this.en_task_list["config_airwave"] = false;
}
else if(this.deploy == "rnprofile") {
for (key in this.en_task_list){
this.en_task_list[key]= false;
}
this.en_task_list["config_rnprofile"] = true;
this.en_task_list["config_rnpnodes"]=true;
}
if(this.deploy == "branch") {
document.getElementById('welcomeRow').style.display='none';
document.getElementById('wizardRow').style.display='none';
document.getElementById('taskpanel_row').style.display='none';
document.getElementById('imgpanel').style.display='none';
document.getElementById('wizardRow').style.display='none';
document.getElementById('remoteNodeTopRow').style.display='';
document.getElementById('remoteNodeMidRow').style.display='';
document.getElementById('remoteNodeHelpRow').style.display='none';
document.getElementById('remoteNodeBottomRow').style.display='';
this.intializeRemoteNodepopup();
} else {
document.getElementById('DeployWelcomeRow').style.display='none';
document.getElementById('welcomeRow').style.display='none';
document.getElementById('wizardRow').style.display='';
document.getElementById('taskpanel_row').style.display='';
this.initWizard(taskID);
}
if(!isfactoryDefault && this.rSession.isTimerStarted() == false) {
this.rSession.go();
}
if(isfactoryDefault){
if($.browser.safari){
document.getElementById('contentSpace').style.height='91.8%';
}else if($.browser.mozilla){
document.getElementById('contentSpace').style.height='91.5%';
}else if($.browser.msie){
document.getElementById('contentSpace').style.height='92%';
}
}else{
if($.browser.safari){
document.getElementById('contentSpace').style.height='88.5%';
}else{
document.getElementById('contentSpace').style.height='88%';
}
}
}
this.intializeRemoteNodepopup = function() {
this.basicFunc = new basicinfo();
this.basicFunc.hide_adminpwd = true;
var remoteNodePopup   = document.getElementById("remotenodepopup");
remoteNodePopup.style.height = "645px";
remoteNodePopup.style.width  = "575px";
remoteNodePopup.style.backgroundColor = "#ffffff";
var logo = this.getRemoteNodeScreenHeader("Branch Provisioning","#676767");
var tableStart        = "<table width='100%' cellspacing='0' border='0'>";
var tableEnd          = "</table>";
var tableHTML         = "";220
var row1              = "<tr style='height:17px'> <td style='vertical-align:middle;' > " + logo + " </td></tr><tr style='height:17px'><td colspan='2'></td></tr>";
var textRow           = "<tr  style='height:17px'><td style='vertical-align:top'>"+tableStart+"<tr><td style='width:16px'></td><td>"
textRow               += "<input type='radio' class='radiocheckbox' checked name='selectPopupOpt' onclick='SetupWizard.changeProvisionPopUp();'>&nbsp;&nbsp;Troubleshoot auto provisioning";
textRow               += "&nbsp;&nbsp;&nbsp;&nbsp;<input name='selectPopupOpt' class='radiocheckbox' type='radio' onclick='SetupWizard.changeProvisionPopUp();'>";
textRow               += "&nbsp;&nbsp;Branch provisioning</td></tr>"+tableEnd+"</td></tr>";
var tableHTMLBranchProv         = "";
var tableHTMLAutoProv           = "";
var branchProvrow               = tableStart+"<tr> <td style='height:10px' colspan='2'></td> </tr>";
var textRowBranchProv           = "<tr> <td colspan='2'> Enter IP address/FQDN of the Aruba Master Controller for this Branch: </td></tr>";
if(this.remoteNodeDeploy) {
var masterIpTextBoxBranchProv   = "<tr style='text-align:left;'><td  colspan='2' style='text-align:left;'> <br> <input type='text' id='rnMasterIP' value='' style='margin-left:0px;' ></td></tr>";
} else {
var masterIpTextBoxBranchProv   = "<tr style='text-align:left;'><td  colspan='2' style='text-align:left;'> <br> <input type='text' id='rnMasterIP' value='10.1.1.41' style='margin-left:0px;' ></td></tr>";
}
var intialInfoTableBranchProv   = "<table style='vertical-align:top; border='0' id='masterFqdn'> " + textRowBranchProv + masterIpTextBoxBranchProv + "</table>";
var moreLessLink                = "<div id='moreLess'> <font color='blue'> > </font> <a id='morelesshref' name='morehref' href='javascript:SetupWizard.toggleMoreLess(\"More\");'> More </a> </div> " ;
var moreOptionsHTML             = this.getMoreOptionsHtml();
var innerTableBranchProv        = tableStart+"<tr> <td style='width:2%;'> </td> <td style='width:35%;vertical-align:top;'> " + intialInfoTableBranchProv + " <br> </td> </tr> <tr> <td style='width:2%;'> <td style='vertical-align:top;height:400px;' > " + " <div id='moreoptions' style='width:100%'> " + moreOptionsHTML + " </div> " + " </td> </tr> " + tableEnd;
var row4BranchProv              = "<tr style='height:330px;'><td align='left' colspan='2' > " + innerTableBranchProv + " </td> </tr>";
var continueButton              = " <img   id='rnConfigContinueButton' onclick='SetupWizard.configureTheRemoteNode();' src='/images/wizard-button-continue.gif' > ";
var backButton                  = " <img   onclick='SetupWizard.showWelcomePopup(1,\"remotenode\");' src='/images/wizard-button-back.gif' > ";
var row6BranchProv              = "<tr > <td colspan='2' valign='bottom' style='height:30px'> <div> <table style='width:99%;'> <tr> <td colspan='2'> <hr style='width:96%;color:#cccccc;background-color:#cccccc;'> </td> <tr> <td> </td> <td align='right'> " + backButton + " &nbsp &nbsp " + continueButton + "&nbsp &nbsp &nbsp </td> </tr> </table> <br> </div> </td> </tr></table>";
tableHTMLBranchProv             = branchProvrow + row4BranchProv + row6BranchProv;
tableHTMLAutoProv               += tableStart+"<tr style='height:17px'><td></td></tr><tr><td><iframe name='dummy_frame1' style='display:none;'></iframe></td><td style='padding-left:22px'>";
tableHTMLAutoProv               += "<form enctype='multipart/form-data' id='copy-ztp-form-download' method='POST' action='/screens/cmnutil/ztp.log' target='dummy_frame1'>";
tableHTMLAutoProv               += "Click the link to download <a href='javascript: void(0);' onclick='SetupWizard.downloadZtpLog();'>auto provisioning logs</a></form></td></tr>"+tableEnd;
var spaces                      = " &nbsp &nbsp &nbsp";
var commandsDropDown1           = "<select id='commandsDropDown1' onchange='SetupWizard.refreshDiagnosticsPopup1();'> <option value='ping'>Ping</option> <option value='traceroute'>Trace Route &nbsp &nbsp &nbsp</option> <option value='debuginfo' >Debug Info&nbsp &nbsp &nbsp</option> </select>";
var ipAddressTextBox1           = "<input type='text' size='15' value='' id='diagnosticsipaddresstextbox1' style='margin-left:0px;' >";
var runButton1                  = "<input type='button' value='Run' onClick='SetupWizard.executeRemoteNodeDiagnostics1();' class='continueButton' >";
var diagnosticsControls1        = "<table id='diagn'><tr><td> Command: &nbsp" + commandsDropDown1 + " </td> <td style='width:15px;'> </td> <td style='width:200px;'> <div id='rndiagipaddressdiv1'>IP address: &nbsp" + ipAddressTextBox1 + "</div> </td> <td> &nbsp &nbsp " + runButton1 +" </td> </tr> </table>";
var commandOutput1              = tableStart+"<tr><td> <div id='commandoutputdiv1' style='overflow:auto;width:520px;height:200px;border: 1px solid #CCCCCC;'> </div> </td> <td style='width:15px;'> </td> </tr> </table>";
var row22                       = "<tr style='height:20px'  > <td colspan='2' style='vertical-align:middle;padding-left:22px'> " + diagnosticsControls1 + " </td> </tr>";
row22                           += "<tr style='height:416px;vertical-align:top;'> <td colspan='2' style='height:255px;vertical-align:top;padding-left:22px'> " + commandOutput1 + " </div> </td> </tr>";
row22                           += "<tr> <td colspan='2'> <hr style='width:96%;color:#cccccc;background-color:#cccccc;'> </td> </tr>";
row22                           += "<tr style='vertical-align:bottom;height:40px;'> <td  colspan='2' style='height:30px;vertical-align:top;text-align:right;'> <img  onclick='SetupWizard.showWelcomePopup(1,\"remotenode\");' src='/images/wizard-button-back.gif' >" + spaces + "</td> </tr>";
var branchProvisioning = "<tr><td style='vertical-align:top;'><div id='branchProvision' style='display:none'>"+tableHTMLBranchProv+"</div><div id='autoProvision'>"+tableHTMLAutoProv+"</div></td></tr>";
branchProvisioning               += "<tr style='height:17px' id='eee'><td>"+row22+"</td></tr>";
tableHTML         = tableStart + row1 + textRow + branchProvisioning + tableEnd;
remoteNodePopup.innerHTML = tableHTML;
this.basicFunc.adjustTimezoneField();
this.setRemoteNodeUserInfo();
this.intializeNonEditableDivs();
this.handleOnClickEditEvent(true);
}
this.changeProvisionPopUp = function(){
var radioProv1 = document.getElementsByName("selectPopupOpt")[1].checked;
if(radioProv1){
document.getElementById("branchProvision").style.display = "block";
document.getElementById("autoProvision").style.display = "none";
document.getElementById("diagn").style.display = "none";
}else if(!radioProv1){
document.getElementById("branchProvision").style.display = "none";
document.getElementById("autoProvision").style.display = "block";
document.getElementById("diagn").style.display = "block";
SetupWizard.handleOnClickResetToDefaultsEvent();
}
}
this.downloadZtpLog = function(){
var formId = document.getElementById("copy-ztp-form-download");
formId.submit();
}
this.rnUplinkDataHTML = null;
this.getMoreOptionsHtml = function() {
var html = "";
var removeDottedLine = "onFocus='if(this.blur) this.blur();'";
this.rnUplinkDataHTML = this.getrnUplinkData();
var uplinkDiv     = "<div id='uplinkdiv'    class='rntabcontentscontainer' style=''>  " +  this.rnUplinkDataHTML  +  "</div>";
html = " <div style='height:100%;width:90%;text-align:left;'> <fieldset> <legend> Settings </legend> " + uplinkDiv + " </fieldset> </div>";
return html;
}
this.getrnBasicInfoDivData = function() {
return this.basicFunc.getRemoteNodeData();
}
this.setRemoteNodeUserInfo = function() {
var uplinkDropDown        = document.getElementById("uplinkDropDown");
var uplinkTypeDropDown    = document.getElementById("uplinkTypeDropDown");
var uplinkPortDropDown    = document.getElementById("uplinkPortDropDown");
var modemTypeDropDown     = document.getElementById("modemTypeDropDown");
var uplink            = uplinkDropDown.options[uplinkDropDown.selectedIndex].value;
var uplinkType        = uplinkTypeDropDown.options[uplinkTypeDropDown.selectedIndex].value;
var uplinkPort        = uplinkPortDropDown.options[uplinkPortDropDown.selectedIndex].value;
}
this.showremotenodepasswords = function(checkboxid) {
var checkBox  = document.getElementById("securitytabshowkey");
switch(checkboxid) {
case "securitytabshowkey":
if(document.getElementById("securitytabshowkey").checked) {
document.getElementById("remotenodesecuritykey").type       = 'text';
document.getElementById("remotenodesecuritykeyretype").type = 'text';
} else {
document.getElementById("remotenodesecuritykey").type       = 'password';
document.getElementById("remotenodesecuritykeyretype").type = 'password';
}
break;
case "uplinktabshowpassword":
if(document.getElementById("uplinktabshowpassword").checked) {
document.getElementById("passwordTextBox").type  = 'text';
document.getElementById("retypeTextBox").type    = 'text';
} else {
document.getElementById("passwordTextBox").type  = 'password';
document.getElementById("retypeTextBox").type    = 'password';
}
break;
default:
alert(" Invalid checkboxid");
}
}
this.verifyIP = function(theName,IPvalue,isitmask) {
var errorString = "";
var ipPattern = /^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/;
var ipArray = IPvalue.match(ipPattern);
if( !isitmask ) {
if (IPvalue == "0.0.0.0")
errorString = errorString + theName + '( '+IPvalue+' ) is a special IP address and cannot be used here.';
else if (IPvalue == "255.255.255.255")
errorString = errorString + theName + '( '+IPvalue+' ) is a special IP address and cannot be used here.';
}
if (ipArray == null)
errorString = errorString + theName + '( '+IPvalue+' ) is not a valid IP address.';
else {
for (i = 0; i < 4; i++) {
thisSegment = ipArray[i];
if (thisSegment > 255) {
errorString = errorString + theName + '( '+IPvalue+' ) is not a valid IP address.';
i = 4;
}
if ((i == 0) && (thisSegment > 255)) {
errorString = errorString + theName + '( '+IPvalue+' ) is a special IP address and cannot be used here.';
i = 4;
}
}
}
return errorString;
}
this.handleRemoteNodeValidationErrors = function(emptyValues,errorValues,tab) {
var validationErrorString = "";
if(emptyValues.length) {
validationErrorString = "Please enter the ";
for(var i=0;i<emptyValues.length;i++) {
if( i == (emptyValues.length-1) && emptyValues.length > 1) {
validationErrorString += " and "+ "'"+emptyValues[i]+"'";
} else {
if( i == 0 ) {
validationErrorString += "'"+emptyValues[i]+"'";
} else {
validationErrorString += " , "+"'"+emptyValues[i]+"'";
}
}
}
if(tab != "") {
validationErrorString += ".";
}
}
if(errorValues.length) {
for(var idx=0;idx<errorValues.length;idx++) {
validationErrorString += errorValues[idx] + "\n";
}
}
alert(validationErrorString);
}
this.remoteNodeInitCliCommands = "";
this.remoteNodeFinalConfig     = new Object();
this.configureTheRemoteNode = function() {
var emptyValues      = new Array();
var emptyValuesIndex = 0;
var errorValues      = new Array();
var errorValuesIndex = 0;
var tab         = "";
var masterIp    = document.getElementById("rnMasterIP").value;
this.remoteNodeFinalConfig["masterIp"]    = masterIp;
var secureCommunicationType = "";
var sharedKey               = "";
var uplinkDropDown        = document.getElementById("uplinkDropDown");
var uplinkTypeDropDown    = document.getElementById("uplinkTypeDropDown");
var uplinkPortDropDown    = document.getElementById("uplinkPortDropDown");
var modemTypeDropDown     = document.getElementById("modemTypeDropDown");
var uplink                = uplinkDropDown.options[uplinkDropDown.selectedIndex].value;
var uplinkType            = uplinkTypeDropDown.options[uplinkTypeDropDown.selectedIndex].value;
var uplinkPort            = uplinkPortDropDown.options[uplinkPortDropDown.selectedIndex].value;
this.remoteNodeFinalConfig["uplink"]     = uplink;
this.remoteNodeFinalConfig["uplinkType"] = uplinkType;
this.remoteNodeFinalConfig["uplinkPort"] = uplinkPort;
if( this.remoteNodeDeploy ) {
if(this.remoteNodeFinalConfig["uplink"] == "Wired" && this.getRemoteNodeUpPortsCount() < 2) {
alert("Please make sure uplink port is up. At least two ports should be up.");
return;
}
if(this.remoteNodeFinalConfig["uplink"] == "Wired" ) {
var msg  = "click 'Ok' if the uplink port '"+this.remoteNodeFinalConfig["uplinkPort"]+"' is for communicating with the Master "+this.sw_keyword+".\n\n";
msg += "click 'Cancel' if the uplink port '"+this.remoteNodeFinalConfig["uplinkPort"] +"' is used for configuring the controller. Select a different port for the uplink.\n";
var state = confirm(msg);
if( state == false) {
return;
}
}
}
var modemType             = "";
var intializationString   = document.getElementById("intializationStringTextBox").value;
var ttyDevicePath         = document.getElementById("ttydevicepathTextBox").value;
this.remoteNodeFinalConfig["modemType"]           = modemType;
this.remoteNodeFinalConfig["intializationString"] = intializationString;
this.remoteNodeFinalConfig["ttyDevicePath"]       = ttyDevicePath;
var hostName 			   = document.getElementById("rnHostName").value;
var ipAddress             = document.getElementById("ipaddressTextBox").value;
var netmask               = document.getElementById("netmaskTextBox").value;
var defaultGateway        = document.getElementById("defaultgatewayTextBox").value;
this.remoteNodeFinalConfig["hostName"]      = hostName;
this.remoteNodeFinalConfig["ipAddress"]      = ipAddress;
this.remoteNodeFinalConfig["netmask"]        = netmask;
this.remoteNodeFinalConfig["defaultGateway"] = defaultGateway;
var username              = document.getElementById("usernameTextBox").value;
var password              = document.getElementById("passwordTextBox").value;
var retypePassword        = document.getElementById("retypeTextBox").value;
this.remoteNodeFinalConfig["username"]      = username;
this.remoteNodeFinalConfig["password"]      = password;
var countryCodeDropDown        = document.getElementsByName("countryCode")[0];
var timezoneGMTDropDown        = document.getElementById("todaytz_Offset_ID");
var monthDropDown              = document.getElementById("todaydate_Month_ID");
var dayDropDown                = document.getElementById("todaydate_Day_ID");
var yearTextBox                = document.getElementById("todaydate_Year_ID");
var hourDropDown               = document.getElementById("todaytime_Hour_ID");
var minDropDown                = document.getElementById("todaytime_Min_ID");
var secDropDown                = document.getElementById("todaytime_Sec_ID");
this.remoteNodeFinalConfig["countryCode"]   =  countryCodeDropDown.options[countryCodeDropDown.selectedIndex].value;
this.remoteNodeFinalConfig["timezoneGMT"]   =  timezoneGMTDropDown.options[timezoneGMTDropDown.selectedIndex].value;
this.remoteNodeFinalConfig["month"]         =  monthDropDown.options[monthDropDown.selectedIndex].value;
this.remoteNodeFinalConfig["day"]           =  dayDropDown.options[dayDropDown.selectedIndex].value;
this.remoteNodeFinalConfig["year"]          =  yearTextBox.value;
this.remoteNodeFinalConfig["hour"]          =  hourDropDown.options[hourDropDown.selectedIndex].value;
this.remoteNodeFinalConfig["min"]           =  minDropDown.options[minDropDown.selectedIndex].value;
this.remoteNodeFinalConfig["sec"]           =  secDropDown.options[secDropDown.selectedIndex].value;
var cliCommands           = "configure term \n master-ip "+masterIp+" \n ";
var initCliCommands       = "";
var uplinkPortArray       = uplinkPort.split(" ");
if(uplinkPortArray[0] == "ge" || uplinkPortArray[0] == "GE")
var uplinkPortType        =  "gigabitethernet";
else
var uplinkPortType        =  "fastethernet";
var uplinkPortIntf        = uplinkPortArray[1];
var secureCommunicationDropDown = document.getElementById("secureCommunicationDropDown");
var secureCommunicationType     = secureCommunicationDropDown.options[secureCommunicationDropDown.selectedIndex].value;
sharedkey       = document.getElementById("remotenodesecuritykey").value;
this.remoteNodeFinalConfig["secureCommunicationType"]      = secureCommunicationType;
this.remoteNodeFinalConfig["sharedkey"]                    = sharedkey;
if(masterIp == "") {
emptyValues[emptyValuesIndex++] = "Master IP Address/FQDN of the Branch.";
this.handleRemoteNodeValidationErrors(emptyValues,errorValues,tab);
return;
} else {
var msg = "";
if (WebUtil.validateIP(masterIp) == "") {
msg = this.verifyIP("Master Ip",masterIp,false);
}else{
if (Hostreg.test(masterIp) == false) {
msg = "Please enter a valid IP address or DNS name";
}
}
if( msg != "") {
errorValues[errorValuesIndex++] = msg;
this.handleRemoteNodeValidationErrors(emptyValues,errorValues,tab);
return;
}
}
if(hostName == ""){
emptyValues[emptyValuesIndex++] = "Hostname";
this.handleRemoteNodeValidationErrors(emptyValues,errorValues,tab);
return;
}
switch( secureCommunicationType) {
case "sharedkey" :
sharedkey       = document.getElementById("remotenodesecuritykey").value;
var sharedkeyretype = document.getElementById("remotenodesecuritykeyretype").value;
if( sharedkey == "") {
emptyValues[emptyValuesIndex++] = "key";
}
if( sharedkeyretype == "") {
emptyValues[emptyValuesIndex++] = "Retype Key";
}
if(sharedkey != sharedkeyretype) {
alert("'Key' and 'Retype' key are not same.");
return;
} else if(sharedkey.length < 6 || sharedkey.length > 64) {
alert("Secure Communication 'key' length must be between 6 and 64 characters.");
return;
}else {
cliCommands += " security type = shared key , shared key = "+sharedkey+ "\n";
}
tab = "security tab.";
break;
case "certbased" :
cliCommands += " security type = cert-based \n";
break;
default:
alert("Invalid secure communication type");
}
if(emptyValues.length || errorValues.length) {
this.handleRemoteNodeValidationErrors(emptyValues,errorValues,tab);
return;
}
switch(uplink) {
case "Wired" :
switch(uplinkType) {
case "DHCP" :
cliCommands += " uplink wired  \n uplink-type DHCP \n";
initCliCommands += "wired uplink interface "+ uplinkPortType +" port " + uplinkPortIntf + " address-type dhcp";
break;
case "Static":
if(ipAddress == "") {
emptyValues[emptyValuesIndex++] = "IP address";
} else {
var msg = this.verifyIP("'IP address' in uplink tab",ipAddress,false);
if( msg != "") {
errorValues[errorValuesIndex++] = msg;
}
}
if(netmask == "") {
emptyValues[emptyValuesIndex++] = "Netmask";
} else {
var msg = this.verifyIP("'Netmask' in uplink tab",netmask,true);
if( msg != "") {
errorValues[errorValuesIndex++] = msg;
}
}
if(defaultGateway == "") {
emptyValues[emptyValuesIndex++] = "Default gateway";
} else {
var msg = this.verifyIP("'Default Gateway' in uplink tab",defaultGateway,false);
if( msg != "") {
errorValues[errorValuesIndex++] = msg;
}
}
cliCommands += " uplink wired  \n uplink-type static \n";
initCliCommands += "wired uplink interface "+ uplinkPortType +" port " + uplinkPortIntf + " address-type static "+ ipAddress +" "+ netmask + ", ip  default-gateway "+defaultGateway;
break;
case "PPPoE":
if(username == "") {
emptyValues[emptyValuesIndex++] = "Username";
}
if(password == "") {
emptyValues[emptyValuesIndex++] = "Password";
}
if(retypePassword == "") {
emptyValues[emptyValuesIndex++] = "Retype Password";
}
if(password != retypePassword ) {
alert("'Password' and 'Retype' Password are not same in Uplink tab.");
return;
}
cliCommands += " uplink wired  \n uplink-type PPPoE \n";
initCliCommands += "wired uplink  interface "+ uplinkPortType +" port " + uplinkPortIntf + " address-type pppoe  pppoe-username "+ username +" pppoe-password "+ password;
break;
default:
alert("Invalid uplink type");
}
tab = "uplink tab.";
break;
case "Cell"  :
initCliCommands += "uplink cellular priority 1";
tab = "uplink tab.";
break;
default:
alert("Invalid uplink");
}
if(emptyValues.length || errorValues.length) {
this.handleRemoteNodeValidationErrors(emptyValues,errorValues,tab);
return;
} else {
this.remoteNodeInitCliCommands = initCliCommands;
this.configureTheRemoteNodeAndReboot();
}
}
this.configureTheRemoteNodeAndReboot = function() {
var rebootremotenodepopup       = document.getElementById("rebootremotenodepopup");
var remotenodepopup             = document.getElementById("remotenodepopup");
rebootremotenodepopup.style.display = '';
remotenodepopup.style.display       = 'none';
rebootremotenodepopup.style.height = "430px";
rebootremotenodepopup.style.width  = "750px";
rebootremotenodepopup.style.backgroundColor = "#ffffff";
var tableStart        = "<table width='100%' height='100%' cellspacing='0'>";
var tableEnd          = "</table>";
var tableHTML         = "";
var spaces4           = " &nbsp &nbsp &nbsp &nbsp ";
var spaces3           = " &nbsp &nbsp ";
var tickMark          = "<font color='green' size='2'> <img src='/images/list_arrow.jpg'> </image> </font>";
var crossMark         = "<font color='green' size='2'> <img src='/images/delete.gif'> </image> </font>";
var errorMark         = "<font color='green' size='2'> <img src='/images/error-icon-small.gif'> </image> </font>";
var doubleArrow       = "<font color='green' size='2'> <img src='/images/wizard-finish-arrow.gif'> </image> </font>";
var statusRow1        = "<tr> <td> " + spaces4 + "Checking IP address.........................</td> <td> " + tickMark + " Successful: IP address: x.x.x.x </td> </tr>";
var statusRow2        = "<tr> <td> " + spaces4 + "Checking gateway IP address............</td> <td> " + tickMark + " Successful: Gateway IP address: y.y.y.y.y </td> </tr>";
var statusRow3        = "<tr> <td> " + spaces4 + "Checking DNS IP address..................</td> <td> " + tickMark + " Successful: DNS IP address: z.z.z.z </td> </tr>";
var statusRow4        = "<tr> <td> " + spaces4 + "Pinging gateway IP...........................</td> <td> " + tickMark + " Successful: 5 of 5 packets successful </td> </tr>";
var statusRow5        = "<tr> <td> " + spaces4 + "Resolving FQDN................................</td> <td> " + tickMark + " Successful: Resolves to a.a.a.a, c.c.c.c </td> </tr>";
var lastRow           = "<tr> <td colspan='2'> " + spaces3 + doubleArrow + "Rebooting... </td> </tr>";
var provisioningCompleteMessage = " <br> <div id='remoteNodeConfigFinalStatusDiv'> </div> <div id='remoteNodeRebootStatusDiv' > </div> ";
var dynamicallyPopulateData   = " <br> <div id='remotenodestatusdiv'> <table id='remotenodestatustable'> </table> </div> ";
dynamicallyPopulateData  += provisioningCompleteMessage;
var image      = "<img src='/images/aruba-logo-banner.gif'>";
var logo       = "<div class='gradient'> <table width='100%' height='100%'> <tr width='100%'> <td width='25%' align='center' valign='middle'> " + image + " <td width='70%' align='left' valign='middle' > <div id='rebootpopupheadertextdiv'> <font style='font-size:24px;font-family:verdana,sans-serif;color:#676767;' > Connecting to Master "+this.sw_keyword+"... </font> </div> </td> <td width='5%'> </td> </tr> </table> </div>";
var row1               = "<tr style='height:58px'  > <td style='vertical-align:middle;background-color:#f0f0f0;' > " + logo + " </td>  <td style='width:4px;'> </td> </tr>";
var row2              = "<tr style='height:300px;'> <td colspan='2' style='height:100%;vertical-align:top;'> " + dynamicallyPopulateData + " </td> </tr>";
var row3              = "<tr style='vertical-align:bottom;'> <td style='height:15px;' colspan='2'> <hr id='statusPopupHrLine' style='color:#e7e7e7;width:95%;display:none;'> </td> </tr>";
var row4              = "<tr style='vertical-align:bottom;'> <td style='height:40px;vertical-align:top;text-align:right;' colspan='2' > <img id='statusPopupBackButton' style='display:none;' onClick='SetupWizard.showRemoteNodePopup();' src='/images/wizard-button-back.gif' > "+ spaces3 + " <img id='statusPopupDiagnosticsButton' style='display:none;' onClick='SetupWizard.showRemoteNodeDiagnosticsPopup();' src='/images/wizard-button-diagnostics.gif' > " + spaces3 + spaces3 + " </td> </tr>";
tableHTML                       = tableStart + row1 + row2 + row3 + row4 + tableEnd;
rebootremotenodepopup.innerHTML = tableHTML;
var uplinkPortDropDown    = document.getElementById("uplinkPortDropDown");
var uplinkPort            = uplinkPortDropDown.options[uplinkPortDropDown.selectedIndex].value;
var remoteNodeStatusTable          = document.getElementById("remotenodestatustable");
var remoteNodeConfigFinalStatusDiv = document.getElementById("remoteNodeConfigFinalStatusDiv");
var numberOfRows              = remoteNodeStatusTable.rows.length;
var checkingRow               = remoteNodeStatusTable.insertRow(numberOfRows);
var CheckingRowCol1           = checkingRow.insertCell(0);
var xDocs = WebUtil.execXml (WebUtil.execCommandContextXml+"?firewall enable-bridging");
if(this.remoteNodeFinalConfig["uplink"] == "Wired") {
CheckingRowCol1.innerHTML = spaces3 + doubleArrow + "Checking '<b>" + uplinkPort + "</b>' port status...";
setTimeout("SetupWizard.checkPortStatus()",1000);
} else {
CheckingRowCol1.innerHTML = spaces3 + doubleArrow + "Checking "+this.sw_keyword+" IP...";
if(this.remoteNodeDeploy) {
var cmdsArray = this.remoteNodeInitCliCommands.split(",");
for(var idx=0;idx < cmdsArray.length ; idx++) {
var xDocsvs1 = WebUtil.execXml (WebUtil.execCommandContextXml+"?"+cmdsArray[idx]);
}
}
setTimeout("SetupWizard.checkControllerIP()",2000);
}
}
this.remoteNodeDeploy = true;
this.checkPortStatus = function() {
var spaces4           = " &nbsp &nbsp &nbsp &nbsp ";
var spaces3           = " &nbsp &nbsp ";
var tickMark          = "<font color='green' size='2'> <img src='/images/list_arrow.jpg'> </image> </font>";
var crossMark         = "<font color='green' size='2'> <img src='/images/delete.gif'> </image> </font>";
var errorMark         = "<font color='green' size='2'> <img src='/images/error-icon-small.gif'> </image> </font>";
var doubleArrow       = "<font color='green' size='2'> <img src='/images/wizard-finish-arrow.gif'> </image> </font>";
var uplinkPortDropDown    = document.getElementById("uplinkPortDropDown");
var uplinkPort            = uplinkPortDropDown.options[uplinkPortDropDown.selectedIndex].value;
var uplinkPortArray       = uplinkPort.split(" ");
var uplinkPortType        = uplinkPortArray[0];
var uplinkPortIntf        = uplinkPortArray[1];
var portOperState         = this.getRemoteNodePortOperState(uplinkPortIntf);
var remoteNodeStatusTable          = document.getElementById("remotenodestatustable");
var remoteNodeConfigFinalStatusDiv = document.getElementById("remoteNodeConfigFinalStatusDiv");
var rebootPopupHeaderTextDiv       = document.getElementById("rebootpopupheadertextdiv");
numberOfRows              = remoteNodeStatusTable.rows.length;
remoteNodeStatusTable.deleteRow(numberOfRows-1);
numberOfRows                = remoteNodeStatusTable.rows.length;
portStatusRow               = remoteNodeStatusTable.insertRow(numberOfRows);
portStatusRowCol1           = portStatusRow.insertCell(0);
portStatusRowCol2           = portStatusRow.insertCell(1);
portStatusRowCol1.innerHTML = spaces4  + "Checking '<b>" + uplinkPort + "</b>' port status..............";
if(portOperState == "Down") {
portStatusRowCol2.innerHTML = crossMark + "Failed: Port '<b>" + uplinkPort + "</b>' is <font color='red'> <b>Down</b></font>.";
remoteNodeConfigFinalStatusDiv.innerHTML = spaces3 + errorMark + "<b>Port '" + uplinkPort + "' is down. Please connect uplink port '" + uplinkPort + "' with internet service provider's modem.</b>";
document.getElementById("statusPopupBackButton").style.display = '';
document.getElementById("statusPopupHrLine").style.display     = '';
document.getElementById("statusPopupDiagnosticsButton").style.display = '';
rebootPopupHeaderTextDiv.innerHTML       = "<font style='font-size:24px;font-family:verdana,sans-serif;color:red;'> Branch Provisioning Failed... </font>";
return;
} else {
portStatusRowCol2.innerHTML = tickMark + "Successful: '<b>" + uplinkPort + "</b>' port is <font color='green'> <b>Up</b></font>.";
}
numberOfRows              = remoteNodeStatusTable.rows.length;
checkingRow               = remoteNodeStatusTable.insertRow(numberOfRows);
CheckingRowCol1           = checkingRow.insertCell(0);
CheckingRowCol1.innerHTML = spaces3 + doubleArrow + "Checking "+this.sw_keyword+" IP...";
if(this.remoteNodeDeploy) {
var cmdsArray = this.remoteNodeInitCliCommands.split(",");
for(var idx=0;idx < cmdsArray.length ; idx++) {
var xDocsvs1 = WebUtil.execXml (WebUtil.execCommandContextXml+"?"+cmdsArray[idx]);
}
}
setTimeout("SetupWizard.checkControllerIP()",2000);
}
this.checkControllerIPretryCount = 0;
this.checkControllerIP = function() {
var spaces4           = " &nbsp &nbsp &nbsp &nbsp ";
var spaces3           = " &nbsp &nbsp ";
var tickMark          = "<font color='green' size='2'> <img src='/images/list_arrow.jpg'> </image> </font>";
var crossMark         = "<font color='green' size='2'> <img src='/images/delete.gif'> </image> </font>";
var errorMark         = "<font color='green' size='2'> <img src='/images/error-icon-small.gif'> </image> </font>";
var doubleArrow       = "<font color='green' size='2'> <img src='/images/wizard-finish-arrow.gif'> </image> </font>";
var remoteNodeStatusTable          = document.getElementById("remotenodestatustable");
var remoteNodeConfigFinalStatusDiv = document.getElementById("remoteNodeConfigFinalStatusDiv");
var rebootPopupHeaderTextDiv       = document.getElementById("rebootpopupheadertextdiv");
var controllerIP = this.get4094vlanIP();
if( controllerIP == null && this.checkControllerIPretryCount < 30 ) {
this.checkControllerIPretryCount++;
numberOfRows              = remoteNodeStatusTable.rows.length;
remoteNodeStatusTable.deleteRow(numberOfRows-1);
numberOfRows              = remoteNodeStatusTable.rows.length;
checkingRow               = remoteNodeStatusTable.insertRow(numberOfRows);
CheckingRowCol1           = checkingRow.insertCell(0);
CheckingRowCol1.innerHTML = spaces3 + doubleArrow + "Checking "+this.sw_keyword+" IP (retry = " + this.checkControllerIPretryCount + ")...";
setTimeout("SetupWizard.checkControllerIP()",2000);
return;
}
numberOfRows              = remoteNodeStatusTable.rows.length;
remoteNodeStatusTable.deleteRow(numberOfRows-1);
numberOfRows                = remoteNodeStatusTable.rows.length;
checkControllerIpRow        = remoteNodeStatusTable.insertRow(numberOfRows);
checkControllerIpRowCol1    = checkControllerIpRow.insertCell(0);
checkControllerIpRowCol2    = checkControllerIpRow.insertCell(1);
if(this.checkControllerIPretryCount > 0)
checkControllerIpRowCol1.innerHTML= spaces4  + "Checking "+this.sw_keyword+" IP ( retry = " + this.checkControllerIPretryCount + ")...........";
else
checkControllerIpRowCol1.innerHTML= spaces4  + "Checking "+this.sw_keyword+" IP...........";
if( controllerIP == null) {
checkControllerIpRowCol2.innerHTML = crossMark + "Failed: "+this.sw_keyword+" is failed to get IP.";
switch(this.remoteNodeFinalConfig["uplink"] ) {
case "Wired":
switch(this.remoteNodeFinalConfig["uplinkType"]) {
case "DHCP":
remoteNodeConfigFinalStatusDiv.innerHTML = spaces3 + errorMark + "<b>Failed to get IP from DHCP server. Please check the DHCP server.</b>"; break;
case "Static":
remoteNodeConfigFinalStatusDiv.innerHTML = spaces3 + errorMark + "<b>Please check the static assignment of IP is correct.</b>"; break;
case "PPPoE":
remoteNodeConfigFinalStatusDiv.innerHTML = spaces3 + errorMark + "<b>Failed to get the IP from PPPoE server. Please check the PPPoE server.</b>"; break;
default:
alert("Invalid uplink type.");
}
break;
case "Cell":
remoteNodeConfigFinalStatusDiv.innerHTML = spaces3 + errorMark + "<b>Failed to get the IP from cellular network. Please check your cellular.</b>"; break;
default:
alert("Invalid uplink.");
}
document.getElementById("statusPopupBackButton").style.display = '';
document.getElementById("statusPopupHrLine").style.display     = '';
document.getElementById("statusPopupDiagnosticsButton").style.display = '';
rebootPopupHeaderTextDiv.innerHTML       = "<font style='font-size:24px;font-family:verdana,sans-serif;color:red;'> Branch Provisioning Failed... </font>";
return;
} else {
checkControllerIpRowCol2.innerHTML= tickMark + "Successful: "+this.sw_keyword+" got IP (" +controllerIP + ").";
}
numberOfRows              = remoteNodeStatusTable.rows.length;
checkingRow               = remoteNodeStatusTable.insertRow(numberOfRows);
CheckingRowCol1           = checkingRow.insertCell(0);
CheckingRowCol1.innerHTML = spaces3 + doubleArrow + "Pinging Gateway...";
setTimeout("SetupWizard.pingGateway()",1000);
}
this.checkpingGatewayRetryCount = 0;
this.pingGateway = function() {
var spaces4           = " &nbsp &nbsp &nbsp &nbsp ";
var spaces3           = " &nbsp &nbsp ";
var tickMark          = "<font color='green' size='2'> <img src='/images/list_arrow.jpg'> </image> </font>";
var crossMark         = "<font color='green' size='2'> <img src='/images/delete.gif'> </image> </font>";
var errorMark         = "<font color='green' size='2'> <img src='/images/error-icon-small.gif'> </image> </font>";
var doubleArrow       = "<font color='green' size='2'> <img src='/images/wizard-finish-arrow.gif'> </image> </font>";
var remoteNodeStatusTable          = document.getElementById("remotenodestatustable");
var remoteNodeConfigFinalStatusDiv = document.getElementById("remoteNodeConfigFinalStatusDiv");
var rebootPopupHeaderTextDiv       = document.getElementById("rebootpopupheadertextdiv");
var ip="N/A";
var defaultGateway = this.getDefaultGateway();
var isPinging      = 0;
if(defaultGateway != null ) {
isPinging = this.pingIP(defaultGateway);
}
numberOfRows              = remoteNodeStatusTable.rows.length;
remoteNodeStatusTable.deleteRow(numberOfRows-1);
numberOfRows                = remoteNodeStatusTable.rows.length;
pingGatewayRow              = remoteNodeStatusTable.insertRow(numberOfRows);
pingGatewayRowCol1          = pingGatewayRow.insertCell(0);
pingGatewayRowCol2          = pingGatewayRow.insertCell(1);
if(this.checkpingGatewayRetryCount == 0 ) {
pingGatewayRowCol1.innerHTML = spaces4  + "Pinging Gateway ("+defaultGateway+") ..............";
} else {
if(defaultGateway != null) {
ip = defaultGateway;
}
pingGatewayRowCol1.innerHTML = spaces4  + "Pinging Gateway ("+ip+") (retry = " + this.checkpingGatewayRetryCount + ")";
}
if(isPinging == 0 || isPinging == "") {
if( this.checkpingGatewayRetryCount < 20 ) {
this.checkpingGatewayRetryCount++;
numberOfRows              = remoteNodeStatusTable.rows.length;
remoteNodeStatusTable.deleteRow(numberOfRows-1);
numberOfRows              = remoteNodeStatusTable.rows.length;
checkingRow               = remoteNodeStatusTable.insertRow(numberOfRows);
CheckingRowCol1           = checkingRow.insertCell(0);
CheckingRowCol1.innerHTML = spaces3 + doubleArrow + "Pinging Gateway ("+ip+") &nbsp (retry = " + this.checkpingGatewayRetryCount + ")...";
setTimeout("SetupWizard.pingGateway()",1000);
return;
}
pingGatewayRowCol2.innerHTML = crossMark + "Failed: Gateway is not pinging.";
if(ip == "N/A") {
remoteNodeConfigFinalStatusDiv.innerHTML = spaces3 + errorMark + "<b>Default Gateway IP is not configured. Please see the 'show ip route' output in diagnostics.";
} else {
remoteNodeConfigFinalStatusDiv.innerHTML = spaces3 + errorMark + "<b>Please check the connectivity to Gateway ("+defaultGateway+").</b>";
}
document.getElementById("statusPopupBackButton").style.display = '';
document.getElementById("statusPopupHrLine").style.display     = '';
document.getElementById("statusPopupDiagnosticsButton").style.display = '';
rebootPopupHeaderTextDiv.innerHTML       = "<font style='font-size:24px;font-family:verdana,sans-serif;color:red;'> Branch Provisioning Failed... </font>";
return;
} else {
pingGatewayRowCol2.innerHTML= tickMark + "Successful: gateway is pinging.";
}
numberOfRows              = remoteNodeStatusTable.rows.length;
checkingRow               = remoteNodeStatusTable.insertRow(numberOfRows);
CheckingRowCol1           = checkingRow.insertCell(0);
CheckingRowCol1.innerHTML = spaces3 + doubleArrow + "Pinging Master...";
setTimeout("SetupWizard.pingMaster()",1000);
}
this.tracerouteIP = function(ip) {
var commandOutputDiv   	= document.getElementById("commandoutputdiv");
var busyGif            	= "<img src='/images/busy.gif'/>";
var htmlText           	= "";
var exitTraceroute     	= false;
var idx					= 'none';
var traceroutexml  		=  "/screens/cmnutil/tracerouteUser.xml";
var xDoc     			=  WebUtil.execXml(traceroutexml+"?"+ip+","+idx);
var dataNode = null;
if(xDoc){
dataNode =  WebUtil.getResult(xDoc);
}
if (dataNode != null) {
if (WebUtil.isError (dataNode)) {
alert ("Error trace routing address ..."+WebUtil.isError(dataNode));
return;
}
var data = "";
for ( var i = 0; i < dataNode.childNodes.length; i++){
data += WebUtil.nodeToString(dataNode.childNodes[i]) + "<BR>";
}
htmlText  = data;
commandOutputDiv.innerHTML  = htmlText;
} else {
commandOutputDiv.innerHTML += "traceroute failed. <br>";
return ;
}
}
this.tracerouteIP1 = function(ip) {
var commandOutputDiv   	= document.getElementById("commandoutputdiv1");
var busyGif            	= "<img src='/images/busy.gif'/>";
var htmlText           	= "";
var exitTraceroute     	= false;
var idx 				= 'none';
var traceroutexml  		=  "/screens/cmnutil/tracerouteUser.xml";
var xDoc     			=  WebUtil.execXml(traceroutexml+"?"+ip+","+idx);
var dataNode = null;
if(xDoc){
dataNode =  WebUtil.getResult(xDoc);
}
if (dataNode != null) {
if (WebUtil.isError (dataNode)) {
alert ("Error trace routing address ..."+WebUtil.isError(dataNode));
return;
}
var data = "";
for ( var i = 0; i < dataNode.childNodes.length; i++){
data += WebUtil.nodeToString(dataNode.childNodes[i]) + "<BR>";
}
htmlText  = data;
commandOutputDiv.innerHTML  = htmlText;
} else {
commandOutputDiv.innerHTML += "traceroute failed. <br>";
return ;
}
}
this.pingIP = function(ip,returnData) {
if(returnData != true) {
returnData = false;
}
var pingxml  =  "/screens/cmnutil/pingUser.xml";
var xDoc     =  WebUtil.execXml(pingxml+"?ip="+ip+ "&count=5&packet-size=100&df-flag=0&source=none");
var dataNode = null;
if(xDoc){
dataNode =  WebUtil.getResult(xDoc);
}
var pingPercent = "Error while pinging.....";
if (dataNode != null)
{
if (WebUtil.isError (dataNode))
{
alert ("Error pinging address ..."+WebUtil.isError(dataNode));
return pingPercent;
}
var data=WebUtil.nodeToString(dataNode.childNodes[0]);
if(returnData) {
return data;
}
data.match(/Success rate is (.*) percent/);
return RegExp.$1;
}
return pingPercent;
}
this.pingMaster = function() {
var spaces4           = " &nbsp &nbsp &nbsp &nbsp ";
var spaces3           = " &nbsp &nbsp ";
var tickMark          = "<font color='green' size='2'> <img src='/images/list_arrow.jpg'> </image> </font>";
var crossMark         = "<font color='green' size='2'> <img src='/images/delete.gif'> </image> </font>";
var errorMark         = "<font color='green' size='2'> <img src='/images/error-icon-small.gif'> </image> </font>";
var doubleArrow       = "<font color='green' size='2'> <img src='/images/wizard-finish-arrow.gif'> </image> </font>";
var remoteNodeStatusTable          = document.getElementById("remotenodestatustable");
var remoteNodeConfigFinalStatusDiv = document.getElementById("remoteNodeConfigFinalStatusDiv");
var rebootPopupHeaderTextDiv       = document.getElementById("rebootpopupheadertextdiv");
if(this.remoteNodeDeploy) {
var masterIp    = document.getElementById("rnMasterIP").value;
} else {
var masterIp    = "127.0.0.1";
}
var isPinging   = this.pingIP(masterIp);
numberOfRows              = remoteNodeStatusTable.rows.length;
remoteNodeStatusTable.deleteRow(numberOfRows-1);
numberOfRows                = remoteNodeStatusTable.rows.length;
pingMasterRow               = remoteNodeStatusTable.insertRow(numberOfRows);
pingMasterRowCol1           = pingMasterRow.insertCell(0);
pingMasterRowCol2           = pingMasterRow.insertCell(1);
pingMasterRowCol1.innerHTML = spaces4  + "Pinging Master ("+masterIp+") ..............";
if(isPinging !=0 && isPinging != "") {
pingMasterRowCol2.innerHTML = tickMark + "Successful: Master is pinging.";
} else {
pingMasterRowCol2.innerHTML = crossMark + "Failed: Master is not pinging.";
remoteNodeConfigFinalStatusDiv.innerHTML = spaces3 + errorMark + "<b>Please check the connectivity to Master controller.</b>";
document.getElementById("statusPopupBackButton").style.display = '';
document.getElementById("statusPopupHrLine").style.display     = '';
document.getElementById("statusPopupDiagnosticsButton").style.display = '';
rebootPopupHeaderTextDiv.innerHTML       = "<font style='font-size:24px;font-family:verdana,sans-serif;color:red;'> Branch Provisioning Failed... </font>";
return;
}
numberOfRows              = remoteNodeStatusTable.rows.length;
checkingRow               = remoteNodeStatusTable.insertRow(numberOfRows);
CheckingRowCol1           = checkingRow.insertCell(0);
CheckingRowCol1.innerHTML = spaces3 + doubleArrow + "Saving Configuration...";
setTimeout("SetupWizard.saveRemoteNodeFinalConfigAndReboot()",1000);
}
this.getUplinkPortModelDependent = function() {
var model  = SetupWizard.getDataValue("model", SDModel.datasrcNode).split("Aruba")[1].trim();
var selectedPort;
switch(model) {
case "7005":
selectedPort = "ge 0/0/3";
break;
case "7008":
selectedPort = "ge 0/0/7";
break;
case "7010":
selectedPort = "ge 0/0/15";
break;
case "7024":
selectedPort = "ge 0/0/23";
break;
case "7030":
selectedPort = "ge 0/0/7";
break;
default:
break;
}
return selectedPort;
}
this.checkIpSecRetryCount = 0;
this.vlansInfoBeforeConfigDownload = null;
this.checkIpSecStatus = function(masterIp) {
var spaces4           = " &nbsp &nbsp &nbsp &nbsp ";
var spaces3           = " &nbsp &nbsp ";
var tickMark          = "<font color='green' size='2'> <img src='/images/list_arrow.jpg'> </image> </font>";
var crossMark         = "<font color='green' size='2'> <img src='/images/delete.gif'> </image> </font>";
var errorMark         = "<font color='green' size='2'> <img src='/images/error-icon-small.gif'> </image> </font>";
var doubleArrow       = "<font color='green' size='2'> <img src='/images/wizard-finish-arrow.gif'> </image> </font>";
var remoteNodeStatusTable          = document.getElementById("remotenodestatustable");
var remoteNodeConfigFinalStatusDiv = document.getElementById("remoteNodeConfigFinalStatusDiv");
var rebootPopupHeaderTextDiv       = document.getElementById("rebootpopupheadertextdiv");
var isIpSecEstablished = this.isRemoteNodeIpSecEstablished(masterIp);
if( !isIpSecEstablished  && this.checkIpSecRetryCount < 120 ) {
this.checkIpSecRetryCount++;
numberOfRows              = remoteNodeStatusTable.rows.length;
remoteNodeStatusTable.deleteRow(numberOfRows-1);
numberOfRows              = remoteNodeStatusTable.rows.length;
checkingRow               = remoteNodeStatusTable.insertRow(numberOfRows);
CheckingRowCol1           = checkingRow.insertCell(0);
CheckingRowCol1.innerHTML = spaces3 + doubleArrow + "Checking IpSec Status (retry = " + this.checkIpSecRetryCount + ")...";
setTimeout("SetupWizard.checkIpSecStatus(masterIp)",2000);
return;
}
numberOfRows              = remoteNodeStatusTable.rows.length;
remoteNodeStatusTable.deleteRow(numberOfRows-1);
numberOfRows                = remoteNodeStatusTable.rows.length;
checkIpSecRow               = remoteNodeStatusTable.insertRow(numberOfRows);
checkIpSecRowCol1           = checkIpSecRow.insertCell(0);
checkIpSecRowCol2           = checkIpSecRow.insertCell(1);
if(isIpSecEstablished) {
checkIpSecRowCol1.innerHTML = spaces4  + "Checking IpSec Status...........";
} else {
checkIpSecRowCol1.innerHTML = spaces4  + "Checking IpSec Status (retry = " + this.checkIpSecRetryCount + ")...";
}
if(isIpSecEstablished) {
checkIpSecRowCol2.innerHTML = tickMark + "Successful: IpSec connection established.";
} else {
checkIpSecRowCol2.innerHTML = crossMark + "Failed: IpSec connection failed.";
remoteNodeConfigFinalStatusDiv.innerHTML = this.getRemoteNodeRebootHTML("Please check the connectivity to Master controller, Communication security type,pre shared key if applicable and profile validation in Master controller.");
document.getElementById("statusPopupHrLine").style.display     = '';
document.getElementById("statusPopupDiagnosticsButton").style.display = '';
rebootPopupHeaderTextDiv.innerHTML       = "<font style='font-size:24px;font-family:verdana,sans-serif;color:red;'> Branch Provisioning Failed... </font>";
return;
}
numberOfRows              = remoteNodeStatusTable.rows.length;
checkingRow               = remoteNodeStatusTable.insertRow(numberOfRows);
CheckingRowCol1           = checkingRow.insertCell(0);
CheckingRowCol1.innerHTML = spaces3 + doubleArrow + "Downloading config.....";
setTimeout("SetupWizard.checkRemoteNodeConfigDownload()",1000);
}
this.rebootTheRemoteNode = function() {
document.getElementById("statusPopupDiagnosticsButton").style.display = 'none';
var spaces = "&nbsp &nbsp &nbsp &nbsp ";
var busyGif            = "<img src='/images/busy.gif'/>";
var remoteNodeConfigFinalStatusDiv = document.getElementById("remoteNodeConfigFinalStatusDiv");
var remoteNodeRebootStatusDiv           = document.getElementById("remoteNodeRebootStatusDiv");
remoteNodeConfigFinalStatusDiv.innerHTML = "<br>"+spaces + " <b>Branch is rebooting, Please wait... </b>";
statusMessageTable    = "<table> ";
statusMessageTable   += "<tr> <td style='width:26px;'>  </td> <td> </td> ";
remoteNodeRebootStatusDiv.innerHTML =  statusMessageTable + " <td> <b>Pinging the Branch... </b> &nbsp </td> <td> " + busyGif + " </td> </tr> </table>" ;
if( this.remoteNodeDeploy) {
$.ajax({
type : 'POST',
url  : '/screens/cmnutil/saveBocReboot.html',
data : {
extrafunc         : "reboot"
},
success : function(data) {},
error   : function(data) { setTimeout("SetupWizard.remoteNodeRebootFailed()",1000); }
});
} else {
setTimeout("SetupWizard.remoteNodeRebootFailed()",1000);
}
}
this.remoteNodeRebootFailed = function() {
var remoteNodeRebootStatusDiv           = document.getElementById("remoteNodeRebootStatusDiv");
statusMessageTable    = "<table> ";
statusMessageTable   += "<tr> <td style='width:26px;'>  </td> <td> </td> ";
remoteNodeRebootStatusDiv.innerHTML =  statusMessageTable + " <td> <font color='red'> <b> Failed to reboot the Branch. Please reboot manually.</b> </font> </td> </tr> </table>" ;
}
this.getRemoteNodeRebootHTML = function(msg) {
document.getElementById("statusPopupBackButton").style.display = 'none';
var spaces3           = " &nbsp &nbsp ";
var errorMark         = "<font color='green' size='2'> <img src='/images/error-icon-small.gif'> </image> </font>";
var rebootMsg       = "<table> <tr> <td> <b> Branch Configuration failed. Please see the Diagnostics for More Details.</b> </td> </tr>";
rebootMsg        += "        <tr> <td> <b> Please <a href='javascript: return false;' onclick='SetupWizard.rebootTheRemoteNode();' > Click </a> here to reboot the Branch.</b> </td> </tr> </table>";
var html       = spaces3 + "<table> ";
html      += "<tr> <td> " + errorMark + " </td> <td> <b> " + msg + "</b></td> </tr> ";
html      += "<tr> <td> </td> <td> " + rebootMsg + "</td> </tr> </table>";
return html;
}
this.checkDownloadConfigRetryCount = 0;
this.checkRemoteNodeConfigDownload = function() {
var spaces4           = " &nbsp &nbsp &nbsp &nbsp ";
var spaces3           = " &nbsp &nbsp ";
var tickMark          = "<font color='green' size='2'> <img src='/images/list_arrow.jpg'> </image> </font>";
var crossMark         = "<font color='green' size='2'> <img src='/images/delete.gif'> </image> </font>";
var errorMark         = "<font color='green' size='2'> <img src='/images/error-icon-small.gif'> </image> </font>";
var doubleArrow       = "<font color='green' size='2'> <img src='/images/wizard-finish-arrow.gif'> </image> </font>";
var remoteNodeStatusTable          = document.getElementById("remotenodestatustable");
var remoteNodeConfigFinalStatusDiv = document.getElementById("remoteNodeConfigFinalStatusDiv");
var rebootPopupHeaderTextDiv       = document.getElementById("rebootpopupheadertextdiv");
var isConfigDownloaded             = this.isRemoteNodeConfigDownloaded();
if( !isConfigDownloaded  && this.checkDownloadConfigRetryCount < 120 ) {
this.checkDownloadConfigRetryCount++;
numberOfRows              = remoteNodeStatusTable.rows.length;
remoteNodeStatusTable.deleteRow(numberOfRows-1);
numberOfRows              = remoteNodeStatusTable.rows.length;
checkingRow               = remoteNodeStatusTable.insertRow(numberOfRows);
CheckingRowCol1           = checkingRow.insertCell(0);
CheckingRowCol1.innerHTML = spaces3 + doubleArrow + "Downloading config (retry = " + this.checkDownloadConfigRetryCount + ")...";
setTimeout("SetupWizard.checkRemoteNodeConfigDownload()",2000);
return;
}
numberOfRows              = remoteNodeStatusTable.rows.length;
remoteNodeStatusTable.deleteRow(numberOfRows-1);
numberOfRows                = remoteNodeStatusTable.rows.length;
downloadConfigRow           = remoteNodeStatusTable.insertRow(numberOfRows);
downloadConfigRowCol1       = downloadConfigRow.insertCell(0);
downloadConfigRowCol2       = downloadConfigRow.insertCell(1);
if(isConfigDownloaded) {
downloadConfigRowCol1.innerHTML = spaces4  + "Downloading config.........";
} else {
downloadConfigRowCol1.innerHTML = spaces4  + "Downloading Config (retry = " + this.checkDownloadConfigRetryCount + ")...";
}
if(isConfigDownloaded) {
downloadConfigRowCol2.innerHTML = tickMark + "Successful: Config downloaded from Branch Master.";
} else {
downloadConfigRowCol2.innerHTML = crossMark + "Failed: unable to download Config.";
remoteNodeConfigFinalStatusDiv.innerHTML = this.getRemoteNodeRebootHTML("Unable to download the config from Branch Master. Please make sure this controller MAC is in the Branch Master Whitelist. Please contact Administrator.");
document.getElementById("statusPopupHrLine").style.display     = '';
document.getElementById("statusPopupDiagnosticsButton").style.display = '';
rebootPopupHeaderTextDiv.innerHTML       = "<font style='font-size:24px;font-family:verdana,sans-serif;color:red;' > Branch Provisioning Failed... </font>";
return;
}
numberOfRows              = remoteNodeStatusTable.rows.length;
checkingRow               = remoteNodeStatusTable.insertRow(numberOfRows);
CheckingRowCol1           = checkingRow.insertCell(0);
CheckingRowCol1.innerHTML = spaces3 + doubleArrow + "Saving Configuration...";
setTimeout("SetupWizard.saveRemoteNodeFinalConfigAndReboot()",1000);
}
this.saveRemoteNodeFinalConfigAndReboot = function() {
ntp_server = "";
var months = ["january","february","march","april","may","june","july","august","september","october","november","december"];
ddate = this.remoteNodeFinalConfig["year"] + " "+ months[this.remoteNodeFinalConfig["month"]] + " " + this.remoteNodeFinalConfig["day"] + " " +  this.remoteNodeFinalConfig["hour"] + " " +  this.remoteNodeFinalConfig["min"] + " " +  this.remoteNodeFinalConfig["sec"] ;
ccode      =  this.remoteNodeFinalConfig["countryCode"];
hostname   =  this.remoteNodeFinalConfig["hostName"];
timezone   =  this.remoteNodeFinalConfig["timezoneGMT"];
bocip      =  this.remoteNodeFinalConfig["masterIp"];
if(this.remoteNodeFinalConfig["secureCommunicationType"] == "sharedkey" ) {
sectype    =  "skey";
} else {
sectype    =  "cert";
}
bocshare   =  this.remoteNodeFinalConfig["sharedkey"];
uptype     =  this.remoteNodeFinalConfig["uplink"];
wiredtype  =  this.remoteNodeFinalConfig["uplinkType"];
wiredport  =  this.remoteNodeFinalConfig["uplinkPort"];
wiredip    =  this.remoteNodeFinalConfig["ipAddress"];
wirednmask =  this.remoteNodeFinalConfig["netmask"];
wiredgway  =  this.remoteNodeFinalConfig["defaultGateway"];
pppoeuname =  this.remoteNodeFinalConfig["username"];
pppoepwd   =  this.remoteNodeFinalConfig["password"];
writeMemory = 1;
reboot = 1;
if( this.remoteNodeDeploy) {
$.ajax({
type : 'POST',
url  : '/screens/cmnutil/saveBocReboot.html',
data : {
ntp_server : ntp_server,
hostname   : hostname,
setclock   : ddate,
timezone   : timezone,
masterip   : bocip,
prekey     : bocshare,
uptype     : uptype,
wiredtype  : wiredtype,
sectype    : sectype,
wiredport  : wiredport,
pppoeuname : pppoeuname,
pppoepwd   : pppoepwd,
wiredip    : wiredip,
wirednmask : wirednmask,
wiredgway  : wiredgway,
cc         : ccode,
writeMemory : writeMemory,
reboot      : reboot
},
success : function(data) {setTimeout("SetupWizard.remoteNodeConfigSaveRebootSuccesful()",1000);},
error   : function(data) {setTimeout("SetupWizard.remoteNodeConfigSaveRebootFailed()",1000);}
});
} else {
if(true) {
this.remoteNodeConfigSaveRebootSuccesful();
} else {
this.remoteNodeConfigSaveRebootFailed();
}
}
}
this.remoteNodeConfigSaveRebootSuccesful = function() {
var spaces4           = " &nbsp &nbsp &nbsp &nbsp ";
var spaces3           = " &nbsp &nbsp ";
var tickMark          = "<font color='green' size='2'> <img src='/images/list_arrow.jpg'> </image> </font>";
var crossMark         = "<font color='green' size='2'> <img src='/images/delete.gif'> </image> </font>";
var errorMark         = "<font color='green' size='2'> <img src='/images/error-icon-small.gif'> </image> </font>";
var doubleArrow       = "<font color='green' size='2'> <img src='/images/wizard-finish-arrow.gif'> </image> </font>";
var greenCheckMark    = "<font color='green' size='2'> <img src='/images/white-checkmark-green-circle-glyph.gif'> </image> </font>";
var remoteNodeStatusTable          = document.getElementById("remotenodestatustable");
var remoteNodeConfigFinalStatusDiv = document.getElementById("remoteNodeConfigFinalStatusDiv");
var rebootPopupHeaderTextDiv       = document.getElementById("rebootpopupheadertextdiv");
var remoteNodeRebootStatusDiv           = document.getElementById("remoteNodeRebootStatusDiv");
numberOfRows              = remoteNodeStatusTable.rows.length;
remoteNodeStatusTable.deleteRow(numberOfRows-1);
numberOfRows                   = remoteNodeStatusTable.rows.length;
configSuccessRow               = remoteNodeStatusTable.insertRow(numberOfRows);
configSuccessRowCol1           = configSuccessRow.insertCell(0);
configSuccessRowCol2           = configSuccessRow.insertCell(1);
configSuccessRowCol1.innerHTML = spaces4  + "Saving Configuration..........";
configSuccessRowCol2.innerHTML = tickMark + "Successful: Configuration saved.";
numberOfRows              = remoteNodeStatusTable.rows.length;
checkingRow               = remoteNodeStatusTable.insertRow(numberOfRows);
CheckingRowCol1           = checkingRow.insertCell(0);
CheckingRowCol1.innerHTML = spaces3;
var spaces4           = " &nbsp &nbsp &nbsp &nbsp ";
var spaces3           = " &nbsp &nbsp ";
var statusMessageTable    = "<table width='99%'> ";
statusMessageTable   += "<tr> <td style='width:10px;'>  </td> <td> " + greenCheckMark + " </td> <td> <b> Provisioning is complete. Branch is Rebooting and will be operational in a few minutes. </b> <br> <b> Please contact administrator to login Branch.</b>   </td> </tr> ";
statusMessageTable += "<tr> <td colspan='3' style='height:30px'> </td> </tr>";
statusMessageTable += "<tr> <td colspan='3'> <hr style='width:96%;color:#cccccc;background-color:#cccccc;'> </td> </tr>";
statusMessageTable   += "</table>";
remoteNodeConfigFinalStatusDiv.innerHTML  = statusMessageTable;
}
this.remoteNodePingCount = 0;
this.PING_RETRY_COUNT    = 120;
this.pingRNandRedirectUITimer = null;
this.pageRedirecting = false;
this.isRemoteNodePinging = function(which) {
if(SetupWizard.pageRedirecting) {
clearTimeout(SetupWizard.pingRNandRedirectUITimer);
SetupWizard.pingRNandRedirectUITimer = null;
return true;
}
var d = new Date();
var ImageObject     = new Image();
var ip              = "rnconsole:4343";
if(which == "default") {
ip = "172.16.0.254:4343";
}
var url             = "https://"+ip+"/images/aruba-logo-banner.gif?" + d.getTime() + "12";
if( which == "default") {
ImageObject.onload  = function() {
clearTimeout(SetupWizard.pingRNandRedirectUITimer);
SetupWizard.pingRNandRedirectUITimer = null;
SetupWizard.pageRedirecting = true;
var remoteNodeRebootStatusDiv           = document.getElementById("remoteNodeRebootStatusDiv");
var statusMessageTable    = "<table> ";
statusMessageTable   += "<tr> <td style='width:26px;'>  </td> <td> </td> ";
remoteNodeRebootStatusDiv.innerHTML = statusMessageTable + "<td> <font color='green'> <b> Branch is UP , UI will redirect. </b> </font> </td> </tr> </table> ";
setTimeout("SetupWizard.redirectTheUiToRemoteNode(\"https://172.16.0.254/\")",5000);
}
} else {
ImageObject.onload  = function() {
clearTimeout(SetupWizard.pingRNandRedirectUITimer);
SetupWizard.pingRNandRedirectUITimer = null;
SetupWizard.pageRedirecting = true;
var remoteNodeRebootStatusDiv           = document.getElementById("remoteNodeRebootStatusDiv");
var statusMessageTable    = "<table> ";
statusMessageTable   += "<tr> <td style='width:26px;'>  </td> <td> </td> ";
remoteNodeRebootStatusDiv.innerHTML = statusMessageTable + "<td> <font color='green'> <b> Branch is UP , UI will redirect. </b> </font> </td> </tr> </table> ";
setTimeout("SetupWizard.redirectTheUiToRemoteNode(\"https://rnconsole/\")",5000);
}
}
ImageObject.src = url;
return false;
}
this.redirectTheUiToRemoteNode = function(url) {
window.location.href = url;
}
this.pingRemoteNodeAndRedirectUI = function(which) {
this.remoteNodePingCount++;
var remoteNodeRebootStatusDiv           = document.getElementById("remoteNodeRebootStatusDiv");
var statusMessageTable    = "<table> ";
statusMessageTable   += "<tr> <td style='width:26px;'>  </td> <td> </td> ";
var busyGif            = "<img src='/images/busy.gif'/>";
remoteNodeRebootStatusDiv.innerHTML = statusMessageTable + " <td> <b> Pinging the Branch... ( Retry " + this.remoteNodePingCount + "/"+this.PING_RETRY_COUNT+" ) </b> &nbsp </td> <td> " + busyGif + " </td> </tr> </table>" ;
if( !this.isRemoteNodePinging(which) ) {
if( this.remoteNodePingCount == this.PING_RETRY_COUNT ) {
remoteNodeRebootStatusDiv.innerHTML = statusMessageTable + " <td> <font color='red'> <b> Branch is not UP , Please check the Branch. </b> </font> </td> </tr> </table> ";
} else {
if(which == "default") {
this.pingRNandRedirectUITimer = setTimeout("SetupWizard.pingRemoteNodeAndRedirectUI(\"default\")",5000);
} else {
this.pingRNandRedirectUITimer = setTimeout("SetupWizard.pingRemoteNodeAndRedirectUI(\"rnconsole\")",5000);
}
}
}
}
this.remoteNodeConfigSaveRebootFailed = function() {
var spaces4           = " &nbsp &nbsp &nbsp &nbsp ";
var spaces3           = " &nbsp &nbsp ";
var tickMark          = "<font color='green' size='2'> <img src='/images/list_arrow.jpg'> </image> </font>";
var crossMark         = "<font color='green' size='2'> <img src='/images/delete.gif'> </image> </font>";
var errorMark         = "<font color='green' size='2'> <img src='/images/error-icon-small.gif'> </image> </font>";
var doubleArrow       = "<font color='green' size='2'> <img src='/images/wizard-finish-arrow.gif'> </image> </font>";
var remoteNodeStatusTable          = document.getElementById("remotenodestatustable");
var remoteNodeConfigFinalStatusDiv = document.getElementById("remoteNodeConfigFinalStatusDiv");
var rebootPopupHeaderTextDiv       = document.getElementById("rebootpopupheadertextdiv");
numberOfRows              = remoteNodeStatusTable.rows.length;
remoteNodeStatusTable.deleteRow(numberOfRows-1);
numberOfRows                   = remoteNodeStatusTable.rows.length;
configSuccessRow               = remoteNodeStatusTable.insertRow(numberOfRows);
configSuccessRowCol1           = configSuccessRow.insertCell(0);
configSuccessRowCol2           = configSuccessRow.insertCell(1);
configSuccessRowCol1.innerHTML = spaces4   + "Saving Configuration..........";
configSuccessRowCol2.innerHTML = crossMark + "Failed: Failed to save the configuration.";
document.getElementById("statusPopupBackButton").style.display = '';
document.getElementById("statusPopupHrLine").style.display     = '';
document.getElementById("statusPopupDiagnosticsButton").style.display = '';
numberOfRows              = remoteNodeStatusTable.rows.length;
checkingRow               = remoteNodeStatusTable.insertRow(numberOfRows);
CheckingRowCol1           = checkingRow.insertCell(0);
CheckingRowCol1.innerHTML = spaces3 + doubleArrow + "Provisioning Failed...";
remoteNodeConfigFinalStatusDiv.innerHTML = spaces3 + errorMark + "<b>Please check the Master...</b>";
document.getElementById("statusPopupBackButton").style.display = '';
document.getElementById("statusPopupHrLine").style.display     = '';
document.getElementById("statusPopupDiagnosticsButton").style.display = '';
rebootPopupHeaderTextDiv.innerHTML       = "<font style='font-size:24px;font-family:verdana,sans-serif;color:red;'> Branch Provisioning Failed... </font>";
remoteNodeConfigFinalStatusDiv.innerHTML = this.getRemoteNodeRebootHTML("Failed to save the configuration.");
rebootPopupHeaderTextDiv.innerHTML       = "<font style='font-size:24px;font-family:verdana,sans-serif;color:red;'> Branch Provisioning Failed... </font>";
}
this.get4094vlanIP = function() {
if(this.remoteNodeDeploy) {
if(this.remoteNodeFinalConfig["uplink"] == "Wired") {
var vlanid = "vlan 4094";
} else {
var vlanid = "CELL";
}
} else {
if(this.remoteNodeFinalConfig["uplink"] == "Wired") {
var vlanid = "vlan 1";
} else {
var vlanid = "CELL";
}
}
var execCommand = "?show ip interface brief";
var xDoc =  WebUtil.execXml(WebUtil.execCommandContextXml+execCommand);
var dataNode = null;
var str = "";
if( xDoc != null ) {
dataNode = WebUtil.getResult( xDoc );
} else {
return null;
}
if(dataNode == null) {
return null;
}
if( WebUtil.isError( dataNode ) ) {
alert("ERROR retrieving IP Address.");
return null;
}
for( var index = 0; index < dataNode.childNodes.length; index++ ) {
if( dataNode.childNodes[index].hasChildNodes()) {
var strNode  = dataNode.childNodes[index].firstChild.nodeValue;
var ipIntRegex = new RegExp("^("+vlanid+")[\ ]+([0-9.]*|unassigned) / ([0-9.]*|unassigned)[\ ]+([uUpP]*|[dDoOwWnN]*)\s*(.*)$");
if(strNode.match(ipIntRegex)) {
var IP = RegExp.$2;
if( IP == "unassigned" )
return null;
else
return IP;
}
}
}
return null;
}
this.getDefaultGateway = function() {
if(!this.remoteNodeDeploy) {
return "127.0.0.1";
}
var execCommand = "?show ip route";
var xDoc =  WebUtil.execXml(WebUtil.execCommandContextXml+execCommand);
var dataNode = null;
var str = "";
if( xDoc != null )
dataNode = WebUtil.getResult( xDoc );
if(dataNode == null) {
return null;
}
if( WebUtil.isError( dataNode ) ) {
alert("ERROR retrieving IP routes");
return null;
}
for( var index = 0; index < dataNode.childNodes.length; index++ ) {
if( dataNode.childNodes[index].hasChildNodes()) {
var strNode  = dataNode.childNodes[index].firstChild.nodeValue;
if(strNode.match(/^S[\*\s]*([\d\.]*).*via ([\d\.]*)/)) {
return RegExp.$2 ;
}
}
}
return null;
}
this.getRemoteNodePortOperState = function( intf ) {
var xDocsvs1 = WebUtil.execXml (WebUtil.execCommandContextXml+"?show port status");
var dataNode = null;
if (xDocsvs1 != null){
dataNode = WebUtil.getResult (xDocsvs1);
}
if (WebUtil.isError (dataNode)) {
return;
}
var tableNode = dataNode.childNodes[0];
for (var n = 0; n < tableNode.childNodes.length; n++) {
var pt = tableNode.childNodes[n].childNodes[0].firstChild.nodeValue;
if(pt == intf) {
return tableNode.childNodes[n].childNodes[3].firstChild.nodeValue;
}
}
}
this.getRemoteNodeVlansInfo = function() {
var xDocs = WebUtil.execXml (WebUtil.execCommandContextXml+"?show vlan status");
var dataNode = null;
if (xDocs != null){
dataNode = WebUtil.getResult (xDocs);
} else {
return null;
}
if (WebUtil.isError (dataNode)) {
return null;
}
var tables           = WebUtil.parseCliTable(xDocs);
var table            = tables[0];
var tableName        = table["name"];
var tableHeader      = table["th"];
var tableHeaderIndex = table["thixs"];
var tableRows        = table["rows"];
return tableRows;
}
this.isRemoteNodeConfigDownloaded = function() {
if(!this.remoteNodeDeploy) {
return true;
}
var xDocsvs1 = WebUtil.execXml (WebUtil.execCommandContextXml+"?show switches");
var dataNode = null;
if (xDocsvs1 != null){
dataNode = WebUtil.getResult (xDocsvs1);
} else {
return false;
}
if (WebUtil.isError (dataNode)) {
return false;
}
var tableNode = dataNode.childNodes[0];
if( tableNode == null) {
return false;
} else {
if(tableNode.childNodes[0].childNodes[0] == null) {
return null;
} else {
if(tableNode.childNodes[1].childNodes[7].firstChild.nodeValue == "UPDATE SUCCESSFUL") {
return true;
} else {
return false;
}
}
}
return false;
}
this.isRemoteNodeIpSecEstablished = function(masterIp) {
if(!this.remoteNodeDeploy) {
return true;
}
var xDocsvs1 = WebUtil.execXml (WebUtil.execCommandContextXml+"?show crypto isakmp sa peer '"+masterIp+"'");
var dataNode = null;
if (xDocsvs1 != null){
dataNode = WebUtil.getResult (xDocsvs1);
} else {
return false;
}
if (WebUtil.isError (dataNode)) {
return false;
}
var tableNode = dataNode.childNodes[0];
if( tableNode.childNodes[0].nodeValue != null && tableNode.childNodes[0].nodeValue == "% No active ISAKMP SA") {
return false;
}
var xDocsvs1 = WebUtil.execXml (WebUtil.execCommandContextXml+"?show crypto ipsec sa peer '"+masterIp+"'");
var dataNode = null;
if (xDocsvs1 != null){
dataNode = WebUtil.getResult (xDocsvs1);
} else {
return false;
}
if (WebUtil.isError (dataNode)) {
return false;
}
var tableNode = dataNode.childNodes[0];
if( tableNode.childNodes.length == 1 && tableNode.childNodes[0].nodeValue != null && tableNode.childNodes[0].nodeValue == "% No active IPSEC SA") {
return false;
}
return true;
}
this.getRemoteNodeUpPortsCount = function( intf ) {
var upCount    = 0;
var xDocsvs1 = WebUtil.execXml(WebUtil.execCommandContextXml+"?show port status");
var dataNode = null;
if (xDocsvs1 != null){
dataNode = WebUtil.getResult (xDocsvs1);
}
if (WebUtil.isError (dataNode)) {
return;
}
var tableNode = dataNode.childNodes[0];
for (var n = 0; n < tableNode.childNodes.length; n++) {
if(tableNode.childNodes[n].childNodes[3].firstChild.nodeValue == "Up" || tableNode.childNodes[n].childNodes[3].firstChild.nodeValue == "up") {
upCount++;
}
}
return upCount;
}
this.stopPropagation = function(event,element) {
if(event.stopPropagation){
event.stopPropagation();
} else {
event.cancelBubble = true;
}
}
this.getRemoteNodeWiredPortOptions = function() {
var spaces = "&nbsp &nbsp &nbsp &nbsp &nbsp &nbsp &nbsp &nbsp &nbsp &nbsp &nbsp &nbsp &nbsp";
var wireport = this.getDataValue("boc_wiredport");
var portoptions="";
i=0;
while(Nvp=this.getRowDataValue(i++, "feports")) {
dval = "fe " + Nvp['slotport'];
portoptions+="<option value='"+dval+"'"+((dval==wireport)?" selected":" ")+">"+dval+ spaces + "</option>\n";
}
i=0;
while(Nvp=this.getRowDataValue(i++, "geports")) {
dval = "ge " + Nvp['slotport'];
var selPort = this.getUplinkPortModelDependent();
portoptions+="<option value='"+dval+"'"+((dval == selPort || dval==wireport)?" selected":" ")+">"+dval+ spaces + "</option>\n";
}
return portoptions;
}
this.getRemoteNodeCellularProfiles = function() {
var options = "";
var xDocs = WebUtil.execXml (WebUtil.execCommandContextXml+"?show cellular profile");
var dataNode = null;
if (xDocs != null){
dataNode = WebUtil.getResult (xDocs);
} else {
return options;
}
if(WebUtil.isError (dataNode)) {
return  options;
}
var tables           = WebUtil.parseCliTable(xDocs);
var table            = tables[0];
var tableName        = table["name"];
var tableHeader      = table["th"];
var tableHeaderIndex = table["thixs"];
var tableRows        = table["rows"];
for(var idx=0;idx<tableRows.length;idx++) {
options += "<option>"+tableRows[idx][0]+"</option>";
}
return options;
}
this.newCellularProfileValues = new Object();
this.handleCellularProfileOK = function() {
var USBvendorId  = document.getElementById('cellUSBvendorId').value;
var USBproductId = document.getElementById('cellUSBproductId').value;
var USBserial    = document.getElementById('cellUSBserial').value;
var cellDialerGroupSettingDropDown  = document.getElementById("cellDialerGroupSetting");
var dialerGroupSetting              = cellDialerGroupSettingDropDown.options[cellDialerGroupSettingDropDown.selectedIndex].value;
var cellModemDriverDropDown  = document.getElementById("cellModemDriver");
var modemDriver              = cellModemDriverDropDown.options[cellModemDriverDropDown.selectedIndex].value;
var cellModeSwitchDropDown  = document.getElementById("cellModeSwitch");
var modeSwitch              = cellModeSwitchDropDown.options[cellModeSwitchDropDown.selectedIndex].value;
var modeSwitchParameter     = document.getElementById('cellModeSwitchParameter').value;
var cellUsername            = document.getElementById('cellUsername').value;
var cellPassword            = document.getElementById('cellPassword').value;
var cellRetypePassword      = document.getElementById('cellRetypePassword').value;
if(USBvendorId == '') {
alert("Please enter 'USB vendor ID'.");
return;
} else if(USBproductId == '' ) {
alert("Please enter 'USB product ID'.");
return;
} else if(USBserial   == '' ) {
alert("Please enter 'USB product ID'.");
return;
} else if(dialerGroupSetting == 'none') {
alert("Please select valid 'Dialer Group Setting'.");
return;
} else if(modemDriver == 'none') {
alert("Please select valid 'Cellular modem driver'.");
return;
}
this.showUplinkTabRows([1,4]);
}
this.handleCellularProfileCancel = function() {
this.showUplinkTabRows([1,4]);
}
this.getNewCellularProfileUI = function() {
var newCellularProfileUI  = "";
newCellularProfileUI  = "<div align='center' style='width:100%;height:100%;margin:0px;' class='shadow'> ";
row1                  = "<tr> <td> Define Supported Modem </td> </tr>";
row2                  = "<tr> <td style='height:3px;'> <hr> </td> </tr>";
usbVendorIdRow        = "<tr width='100%'> <td width='50%'> USB vendor ID: </td> <td width='50%'> <input type='text' value='' id='cellUSBvendorId' > </td> </tr>";
usbProductIdRow       = "<tr> <td> USB product ID: </td> <td> <input type='text' value='' id='cellUSBproductId' > </td> </tr>";
usbSerialRow          = "<tr> <td> USB serial #:   </td> <td> <input type='text' value='' id='cellUSBserial' > </td> </tr>";
dialerGroupDropDown   = "<select id='cellDialerGroupSetting'> <option value='none' selected=''> None </option>   <option value='evdo_us'> evdo_us </option>  <option value='gsm_us'> gsm_us </option>  <option value='gsm_asia'> gsm_asia </option> <option value='vivo_br'> vivo_br </option> </select>";
cellularModemDriverDropDown   = "<select id='cellModemDriver'> <option value='none' selected=''> None </option> <option value='acm'> acm </option> <option value='hso'> hso </option> <option value='option'> option </option> <option value='sierra'> sierra </option>  </select>";
modeSwitchDropDown   = "<select id='cellModeSwitch'> <option value='none' selected=''> None </option> <option value='eject'> eject </option> <option value='scsi'> scsi </option> </select>";
modeSwitchParameterRow  = "<tr> <td> Modeswitch parameter: </td> <td> <input type='text' value='' id='cellModeSwitchParameter' > </td> </tr>";
usernameRow             = "<tr> <td> Username:             </td> <td> <input type='text' value='' id='cellUsername' >            </td> </tr>";
passwordRow             = "<tr> <td> Password:             </td> <td> <input type='text' value='' id='cellPassword' >            </td> </tr>";
retypePasswordRow       = "<tr> <td> Retype password:      </td> <td> <input type='text' value='' id='cellRetypePassword' >      </td> </tr>";
dialerGroupSetting    = "<tr> <td> Dialer Group Setting:  </td> <td> " + dialerGroupDropDown         + " </td> </tr>";
cellularModemDriver   = "<tr> <td> Cellular modem driver: </td> <td> " + cellularModemDriverDropDown + " </td> </tr>";
modeSwitchType        = "<tr> <td> Modeswitch type:       </td> <td> " + modeSwitchDropDown          + " </td> </tr>";
profileFields         = "<table width='100%'> " + usbVendorIdRow + usbProductIdRow + usbSerialRow + dialerGroupSetting + cellularModemDriver + modeSwitchType + modeSwitchParameterRow  + usernameRow  + passwordRow  + retypePasswordRow  +"</table>";
row3                  = "<tr> <td> <div style='height:90px;width:100%;overflow:auto;'> " + profileFields + "  </div> </td> </tr>";
okButton              = "<input class='continueButton' type='button' value='Ok'      onclick='SetupWizard.handleCellularProfileOK();'>";
cancelButton          = "<input class='continueButton' type='button' value='Cancel'  onclick='SetupWizard.handleCellularProfileCancel();'>";
row4                  = "<tr> <td align='right'> " + okButton +" &nbsp " + cancelButton + "</td> </tr>";
emptyRow              = "<tr style='height:5px;'> <td> </td> </tr>";
newCellularProfileUI += "<table width='90%'>" + row1 + row2 + row3 + row2 + row4 + emptyRow + "</table>";
newCellularProfileUI += "</div>";
return newCellularProfileUI;
}
this.getrnUplinkData = function() {
var model = this.getDataValue("model", SDModel.datasrcNode);
var rnUplinkData = "";
var tableStart        = "<table width='100%' >";
var tableEnd          = "</table>";
var widthCSS          = " width=190 ";
var stopPropagation   = "onclick='SetupWizard.stopPropagation(event,this);'";
var spaces = " &nbsp &nbsp &nbsp &nbsp &nbsp &nbsp &nbsp ";
var wiredPortOptions  = this.getRemoteNodeWiredPortOptions();
var uplinkDropDown      = "<select id='uplinkDropDown'     " + stopPropagation + "  onchange='SetupWizard.refreshUplinkTab();' > <option value='Wired'>Wired "+spaces+" &nbsp &nbsp &nbsp &nbsp &nbsp &nbsp </option> ";
if( model == "Aruba650" || model == "Aruba651" || model == "Aruba652" || model == "Aruba653" || model == "Aruba620") {
uplinkDropDown     += "<option value='Cell'>Cell</option> ";
}
uplinkDropDown     += "</select>";
var uplinkTypeDropDown  = "<select id='uplinkTypeDropDown' " + stopPropagation + " onchange='SetupWizard.refreshUplinkTab();' > <option value='DHCP'>DHCP "+spaces+" &nbsp &nbsp &nbsp &nbsp &nbsp &nbsp </option><option value='Static' >Static</option></select>";
var uplinkPortDropDown  = "<select id='uplinkPortDropDown' " + stopPropagation + " onchange='SetupWizard.refreshUplinkTab();' > " + wiredPortOptions + " </select>";
var modemTypeListBox   = "<select id='modemTypeDropDown'  multiple='multiple' size='9' " + stopPropagation +" ' > " + this.getRemoteNodeCellularProfiles() + "</select> <br> <br>  <a href='Javascript: SetupWizard.showUplinkTabRows([14]);'>Add</a>";
var intializationStringTextBox = "<input " + stopPropagation + " id='intializationStringTextBox' align='left'  type='text' >";
var ttydevicepathTextBox       = "<input " + stopPropagation + "id='ttydevicepathTextBox'       align='left'  type='text' >";
var ipaddressTextBox           = "<input " + stopPropagation + "id='ipaddressTextBox'      style='margin-left:0px;'    align='left'  type='text'     size='24' >";
var netmaskTextBox             = "<input " + stopPropagation + "id='netmaskTextBox'        style='margin-left:0px;'    align='left'  type='text'     size='24' >";
var defaultgatewayTextBox      = "<input " + stopPropagation + "id='defaultgatewayTextBox' style='margin-left:0px;'    align='left'  type='text'     size='24' >";
var usernameTextBox            = "<input " + stopPropagation + "id='usernameTextBox'       style='margin-left:0px;'    align='left'  type='text'     size='24' >";
var passwordTextBox            = "<input " + stopPropagation + "id='passwordTextBox'       style='margin-left:0px;'    align='left'  type='password' size='24' >";
var retypeTextBox              = "<input " + stopPropagation + "id='retypeTextBox'         style='margin-left:0px;'    align='left'  type='password' size='24' >";
var showPasswordHtml = "&nbsp <input     type='checkbox' id='uplinktabshowpassword' onclick='javascript:SetupWizard.showremotenodepasswords(\"uplinktabshowpassword\"); SetupWizard.stopPropagation(event,this);'> Show Password";
var basicInfoObject            = this.basicFunc.getRemoteNodeData();
var controllErModelNo  = SetupWizard.getDataValue("model", SDModel.datasrcNode);
var hostNameInput 				= "<input type='text' style='margin:0px' id='rnHostName' value="+controllErModelNo+">";
var hostNameRow              	= "<tr id='hostnamerow' > <td style='width:160px;'> " + this.getrnHelpString("Name:",9)  + " </td> <td> <div id='editablediv9' > " + hostNameInput + "  </div> <div id='noneditablediv9' style='display:none;'></div> </td> </tr>";
var countryCodeRow              = "<tr id='countrycoderow' > <td style='width:160px;'> " + this.getrnHelpString("Country code:",1)  + " </td> <td> <div id='editablediv1' > " + basicInfoObject["countrycode"]    + "  </div> <div id='noneditablediv1' style='display:none;'> cc</div> </td> </tr>";
var timezoneRow                 = "<tr id='timezonerow' >    <td> " + this.getrnHelpString("Timezone:",1)      + " </td> <td> <div id='editablediv2' > " + basicInfoObject["timezone"]       + " </div> <div id='noneditablediv2' style='display:none;'> timezone </div> </td> </tr>";
var dateRow                 = "<tr id='daterow' >    <td> " + this.getrnHelpString("Date:",1)      + " </td> <td> <div id='editablediv3' > " + basicInfoObject["date"]       + " </div> <div id='noneditablediv3' style='display:none;'> date </div> </td> </tr>";
var timeRow                 = "<tr id='timerow' >    <td> " + this.getrnHelpString("Time:",1)      + " </td> <td> <div id='editablediv4' > " + basicInfoObject["time"]       + " </div> <div id='noneditablediv4' style='display:none;'> time </div> </td> </tr>";
var showPasswordHtml = "&nbsp <input type='checkbox' id='securitytabshowkey' onclick='javascript:SetupWizard.showremotenodepasswords(\"securitytabshowkey\");'> Show key";
var securityDivRadioButtons = "<input type='radio' class='radiocheckbox' name='securityTabRadios' onClick='javascript:SetupWizard.selectSecurityRadio(\"certbased\");' value='certbased' checked > Cert-based <br> <input type='radio' name='securityTabRadios'  class='radiocheckbox'  onClick='javascript:SetupWizard.selectSecurityRadio(\"sharedkey\");' value='sharedkey'> Shared key ";
var secureCommunicationSelectBox  = "<select id='secureCommunicationDropDown' onchange='javascript:SetupWizard.changeSecureCommunication();' > ";
secureCommunicationSelectBox +=    "<option value='certbased'>Cert-based</option>";
secureCommunicationSelectBox +=    "<option value='sharedkey'>Shared key</option>";
secureCommunicationSelectBox += "</select>";
var securityDivSharedKeyData = " <div id='sharedkeydatadiv' style='display:none;' > <table> <tr> <td> Key:</td> <td> <input id='remotenodesecuritykey' type='password'> </td> </tr>  <tr> <td> Retype:</td> <td> <input    id='remotenodesecuritykeyretype'  type='password'> </td> </tr> <tr style='display:none;'> <td> </td> <td> " + showPasswordHtml + " </td> </tr> </table> </div>";
var secureCommunicationRow  =  "<tr id='securecommunicationrow'  style='display:none;' > <td> " + this.getrnHelpString("Secure Communication:",1) + " </td> <td> <div id='editablediv5' > " + secureCommunicationSelectBox + " </div> <div id='noneditablediv5' style='display:none;'> secure comm </div> </td> </tr>";
var sharedKeyRow            =  "<tr id='sharedkeyrow' > <td> " + this.getrnHelpString("  ",1) + " </td> <td> " + securityDivSharedKeyData + " </td> </tr>";
var row1              = "<tr id='uplinkrow1' > <td> " + this.getrnHelpString("Uplink:",1)                + " </td> <td> <div id='editablediv6' >  " + uplinkDropDown                           + " </div> <div id='noneditablediv6' style='display:none;'>  uplink </div> </td> </tr>";
var row2              = "<tr id='uplinkrow2' > <td> " + this.getrnHelpString("Uplink type:",2)           + " </td> <td> <div id='editablediv7' >  " + uplinkTypeDropDown                       + "  </div> <div id='noneditablediv7' style='display:none;'>  up type </div> </td> </tr>";
var row3              = "<tr id='uplinkrow3' > <td> " + this.getrnHelpString("Uplink port:",3)           + " </td> <td> <div id='editablediv8' >  " + uplinkPortDropDown                       + "  </div> <div id='noneditablediv8' style='display:none;'>  up port </div> </td> </tr>";
var row4              = "<tr id='uplinkrow4' style='display:none;' > <td colspan='2' > <div id='cellDetectionDiv' > </div> </td> </tr>";
var row5              = "<tr id='uplinkrow5' style='display:none;' > <td> " + this.getrnHelpString("Intialization String:",5)  + " </td> <td align='left'> " + intializationStringTextBox  + " </td> </tr>";
var row6              = "<tr id='uplinkrow6' style='display:none;' > <td> " + this.getrnHelpString("TTY device path:",6)       + " </td> <td align='left'> " + ttydevicepathTextBox        + " </td> </tr>";
var row7              = "<tr id='uplinkrow7' style='display:none;' > <td> " + this.getrnHelpString("IP address:",7)            + " </td> <td align='left'> " + ipaddressTextBox            + " </td> </tr>";
var row8              = "<tr id='uplinkrow8' style='display:none;' > <td> " + this.getrnHelpString("Netmask:",8)               + " </td> <td align='left'> " + netmaskTextBox              + " </td> </tr>";
var row9              = "<tr id='uplinkrow9' style='display:none;' > <td> " + this.getrnHelpString("Default gateway:",9)       + " </td> <td align='left'> " + defaultgatewayTextBox       + " </td> </tr>";
var row10             = "<tr id='uplinkrow10' style='display:none;' > <td> " + this.getrnHelpString("Username:",10)              + " </td> <td align='left'> " + usernameTextBox             + " </td> </tr>";
var row11             = "<tr id='uplinkrow11' style='display:none;' > <td> " + this.getrnHelpString("Password:",11)              + " </td> <td align='left'> " + passwordTextBox             + " </td> </tr>";
var row12             = "<tr id='uplinkrow12' style='display:none;' > <td> " + this.getrnHelpString("Retype:",12)                + " </td> <td align='left'> " + retypeTextBox               + " </td> </tr>";
var row13             = "<tr id='uplinkrow13' style='display:none;' > <td> </td> <td align='left'> " + showPasswordHtml        + " </td> </tr>";
var row14             = "<tr id='uplinkrow14' style='width:100%;height:100%;display:none;'; > <td colspan='2'> " + this.getNewCellularProfileUI() + " </td> </tr>";
var row15             = "<tr id='uplinkrow15' > <td colspan='2' align='left'> <div id='rneditdiv' style='display:block;'> <a  style='text-decoration:none;' href='javascript: void(0);' onclick='Javascript: SetupWizard.handleOnClickEditEvent(false);' > Edit </a> </div> <div id='rndefaultsdiv' style='display:none;'> <a  style='text-decoration:none;' href='javascript: void(0);' onclick='Javascript: SetupWizard.handleOnClickResetToDefaultsEvent();'   >Reset to defaults</a> </div> </td> </tr>";
rnUplinkData      = tableStart + hostNameRow +countryCodeRow + timezoneRow  + dateRow + timeRow + secureCommunicationRow + sharedKeyRow + row1 + row2 + row3 + row4 + row5 + row6 + row7 + row8 + row9 + row10 + row11 + row12 + row13 + row14 + row15 + tableEnd;
return rnUplinkData;
}
this.intializeNonEditableDivs = function() {
var ids = ["","countryCode","todaytz_Offset_ID,tz1_1_select","todaydate_Month_ID,todaydate_Day_ID,todaydate_Year_ID","todaytime_Hour_ID,todaytime_Min_ID,todaytime_Sec_ID","secureCommunicationDropDown","uplinkDropDown","uplinkTypeDropDown","uplinkPortDropDown","rnHostName"];
var text = "";
for(var idx=1;idx<=9;idx++) {
text = "";
switch(idx) {
case 1:
var countryCodeDropDown  = document.getElementsByName(ids[idx])[0];
text                 =  countryCodeDropDown.options[countryCodeDropDown.selectedIndex].value;
break;
case 2:
case 4:
var idListArray = ids[idx].split(",");
for(var jdx=0;jdx < idListArray.length;jdx++) {
var dropDown        =  document.getElementById(idListArray[jdx]);
if( dropDown == null || dropDown.options == null ) {
if( idListArray[jdx] == "tz1_1_select" ) {
text = text +  document.getElementById("todaytz_TZName_ID").value ;
}
continue;
}
text           +=  dropDown.options[dropDown.selectedIndex].text;
if( jdx < idListArray.length -1 ) {
if(idx ==2) {
text = text + ",";
} else if(idx == 4) {
text = text + ":";
}
}
}
break;
case 3:
var idListArray = ids[idx].split(",");
for(var jdx=0;jdx < idListArray.length-1;jdx++) {
var dropDown        =  document.getElementById(idListArray[jdx]);
text           +=  dropDown.options[dropDown.selectedIndex].text;
text = text + " ";
}
text = text + ", " + document.getElementById(idListArray[jdx]).value;
break;
case 9:
text                 =  document.getElementById(ids[idx]).value;
break;
default :
var dropDown        = document.getElementById(ids[idx]);
if(dropDown.id == "uplinkPortDropDown"){
text           += this.getUplinkPortModelDependent();
} else{
text           += dropDown.options[dropDown.selectedIndex].value;
}
}
document.getElementById("noneditablediv"+idx).innerHTML  = text;
}
}
this.handleOnClickResetToDefaultsEvent  = function() {
var uplinkdiv           = document.getElementById("uplinkdiv");
uplinkdiv.innerHTML = this.rnUplinkDataHTML;
this.intializeNonEditableDivs();
document.getElementById("rneditdiv").style.display     = '';
document.getElementById("rndefaultsdiv").style.display = 'none';
for(var idx=1;idx<=9;idx++) {
document.getElementById("editablediv"+idx).style.display     = 'none';
document.getElementById("noneditablediv"+idx).style.display  = '';
}
}
this.handleOnClickEditEvent = function(flag) {
if( flag == false ) {
document.getElementById("rneditdiv").style.display     = 'none';
document.getElementById("rndefaultsdiv").style.display = '';
} else {
document.getElementById("rneditdiv").style.display     = '';
document.getElementById("rndefaultsdiv").style.display = 'none';
}
for(var idx=1;idx<=9;idx++) {
if(flag == true ) {
document.getElementById("editablediv"+idx).style.display     = 'none';
document.getElementById("noneditablediv"+idx).style.display  = '';
} else {
document.getElementById("editablediv"+idx).style.display     = '';
document.getElementById("noneditablediv"+idx).style.display  = 'none';              }
}
}
this.refreshUplinkTab = function() {
var uplinkDropDown        = document.getElementById("uplinkDropDown");
var uplinkTypeDropDown    = document.getElementById("uplinkTypeDropDown");
var uplinkPortDropDown    = document.getElementById("uplinkPortDropDown");
var modemTypeDropDown     = document.getElementById("modemTypeDropDown");
var uplink            = uplinkDropDown.options[uplinkDropDown.selectedIndex].value;
var uplinkType        = uplinkTypeDropDown.options[uplinkTypeDropDown.selectedIndex].value;
var uplinkPort        = uplinkPortDropDown.options[uplinkPortDropDown.selectedIndex].value;
switch(uplink) {
case "Wired" :
switch(uplinkType) {
case "DHCP" :
this.showUplinkTabRows([1,2,3]);
this.remotrNodeUplinkState = 2;
break;
case "Static":
this.showUplinkTabRows([1,2,3,7,8,9]);
this.remotrNodeUplinkState = 5;
break;
case "PPPoE":
this.showUplinkTabRows([1,2,3,10,11,12]);
this.remotrNodeUplinkState = 1;
break;
default:
alert("Invalid uplink type");
}
this.toggleRNConfigContinueButton("enable");
break;
case "Cell"  :
this.showUplinkTabRows([1,4]);
this.remotrNodeUplinkState = 3;
this.toggleRNConfigContinueButton("disable");
this.startCellularDetection();
break;
default:
alert("Invalid uplink");
}
this.setRemoteNodeUserInfo();
}
this.toggleRNConfigContinueButton = function(toggle) {
if(toggle == "enable") {
document.getElementById("rnConfigContinueButton").disabled = false;
} else {
document.getElementById("rnConfigContinueButton").disabled = true;
}
}
this.checkCellularConnection = function() {
var cellDetectionDiv   = document.getElementById("cellDetectionDiv");
var cellDtetctionText  = "<br>";
var busyGif            = "<img src='/images/busy.gif'/>";
var xDocs = WebUtil.execXml (WebUtil.execCommandContextXml+"?show usb");
var dataNode = null;
if (xDocs != null){
dataNode = WebUtil.getResult (xDocs);
}
if (WebUtil.isError (dataNode)) {
return "Error";
}
var tables           = WebUtil.parseCliTable(xDocs);
var table            = tables[0];
var showUsbRows      = table["rows"];
if(!showUsbRows.length) {
cellDtetctionText += "Detecting the Cellular Connection...<br>";
cellDtetctionText += "Please connect the cellular device... &nbsp" + busyGif;
cellDetectionDiv.innerHTML = cellDtetctionText;
setTimeout("SetupWizard.checkCellularConnection()",1000);
return;
} else {
var cellFound   = false;
var cellState   = "";
var cellProduct = "";
var cellProfile = "";
for(var idx=0;idx < showUsbRows.length; idx++) {
var row     = showUsbRows[idx];
var product = row[1];
var type    = row[5];
var state   = row[7];
if(type == "Cellular") {
cellFound   = true;
cellState   = state;
cellProduct = product;
cellProfile = row[6];
break;
}
}
if(!cellFound) {
cellDtetctionText += "Detecting the Cellular Connection...<br>";
cellDtetctionText += "Please connect the cellular device... &nbsp" + busyGif;
cellDetectionDiv.innerHTML = cellDtetctionText;
setTimeout("SetupWizard.checkCellularConnection()",1000);
return;
} else {
cellDtetctionText  = "<br>";
cellDtetctionText += "<table> <tr> <td colspan='2'>Cellular connection found <br> </td> </tr> ";
cellDtetctionText += "<tr> <td width='60'> Product : </td> <td> <font color='green'> <b> "+cellProduct+" </b> </font> </td> </tr> ";
switch(cellState) {
case "Initializing USB device":
cellDtetctionText += "<tr> <td> State   :  </td> <td> <font color='green'> <b> "+cellState+"   </b> </font> &nbsp" + busyGif + "</td> </tr>";
cellDetectionDiv.innerHTML = cellDtetctionText;
setTimeout("SetupWizard.checkCellularConnection()",1000);
return;
default :
var xDocs = WebUtil.execXml (WebUtil.execCommandContextXml+"?show uplink");
var dataNode = null;
if (xDocs != null){
dataNode = WebUtil.getResult (xDocs);
}
if (WebUtil.isError (dataNode)) {
return "Error";
}
var tables           = WebUtil.parseCliTable(xDocs);
var table            = tables[0];
var showUplinkRows   = table["rows"];
var uplinkType       = "";
var uplinkProperties = "";
var uplinkState      = "";
var uplinkStatus     = "";
var uplinkFound      = false;
for(var idx=0;idx < showUplinkRows.length; idx++) {
var row               =  showUplinkRows[idx];
uplinkType        = row[1];
uplinkProperties  = row[2];
uplinkState       = row[4];
uplinkStatus      = row[5];
if( uplinkType == "Cellular" && uplinkProperties == cellProfile ) {
uplinkFound = true;
break;
}
}
if(uplinkState == "Connecting" || uplinkState == "Standby" ) {
cellDtetctionText += " <tr> <td> State   : </td> <td> <font color='green'> <b> "+cellState+"   </b> </font> ( <font color='green'>" + uplinkState + " </font> ) </td> </tr> ";
cellDtetctionText += " <tr> <td> Status  : </td> <td> <font color='green'> <b> "+ uplinkStatus +"   </b> </font>  &nbsp " + busyGif + " </td> </tr> ";
cellDtetctionText += "</table>";
cellDetectionDiv.innerHTML = cellDtetctionText;
setTimeout("SetupWizard.checkCellularConnection()",1000);
return;
} else if( uplinkState == "Retrying") {
cellDtetctionText += " <tr> <td> State   : </td> <td> <font color='green'> <b> "+cellState+"   </b> </font> ( <font color='red'>" + uplinkState + " </font> ) &nbsp " + busyGif + " </td> </tr> ";
cellDtetctionText += "</table>";
cellDetectionDiv.innerHTML = cellDtetctionText;
setTimeout("SetupWizard.checkCellularConnection()",1000);
return;
} else if(uplinkState == "Connected") {
cellDtetctionText += " <tr> <td> State   : </td> <td> <font color='green'> <b> "+cellState+"   </b> </font> ( <font color='green'>" + uplinkState + " </font> ) </td> </tr> ";
cellDtetctionText += " <tr> <td> Status  : </td> <td> <font color='green'> <b> "+ uplinkStatus +"   </b> </font> </td> </tr> ";
cellDtetctionText += "</table>";
cellDetectionDiv.innerHTML = cellDtetctionText;
this.toggleRNConfigContinueButton("enable");
return;
} else {
cellDtetctionText += " <tr> <td> State   : </td> <td> <font color='green'> <b> "+cellState+"   </b> </font> ( <font color='green'>" + uplinkState + " </font> ) </td> </tr> ";
cellDtetctionText += " <tr> <td> Status  : </td> <td> <font color='green'> <b> "+ uplinkStatus +"   </b> </font>  &nbsp " + busyGif + " </td> </tr> ";
}
cellDtetctionText += "</table>";
break;
}
cellDetectionDiv.innerHTML = cellDtetctionText;
}
}
}
this.startCellularDetection = function() {
var cellDetectionDiv   = document.getElementById("cellDetectionDiv");
var cellDtetctionText  = "<br>";
var busyGif            = "<img src='/images/busy.gif'/>";
cellDtetctionText += "Detecting the Cellular Connection... &nbsp" + busyGif;
cellDetectionDiv.innerHTML = cellDtetctionText;
setTimeout("SetupWizard.checkCellularConnection()",1000);
}
this.myIndexOf = function(valueArray,searchItem) {
for(var idx=0;idx<valueArray.length;idx++) {
if(valueArray[idx] == searchItem) {
return idx;
}
}
return -1;
}
this.showUplinkTabRows = function(showRows){
for(var i=1; i <= 14 ; i++) {
var row = document.getElementById("uplinkrow"+i);
if(this.myIndexOf(showRows,i) != -1){
row.style.display = '';
} else {
row.style.display = 'none';
}
}
}
this.getrnHelpString = function(helpString,helpId){
var removeDottedLine = "onFocus='if(this.blur) this.blur();'";
return "<div id='rnHelpOffDiv"+helpId+"' >" + helpString + "</div>  <div id='rnHelpOnDiv"+helpId+"' style='display:none;'> <a  class='helphyperlinks' href='javascript: return false;' onclick='Javascript: SetupWizard.setRemoteNodeHelp(\""+helpString+"\",event,this);' " + removeDottedLine + "> "+ helpString +"</a> </div>";
}
this.getBrowserHeightAndWidth = function() {
var myWidth;
var myHeight;
if( typeof( window.innerWidth ) == 'number' ) {
myWidth = window.innerWidth;
myHeight = window.innerHeight;
} else if( document.documentElement && ( document.documentElement.clientWidth || document.documentElement.clientHeight ) ) {
myWidth = document.documentElement.clientWidth;
myHeight = document.documentElement.clientHeight;
} else if( document.body && ( document.body.clientWidth || document.body.clientHeight ) ) {
myWidth = document.body.clientWidth;
myHeight = document.body.clientHeight;
}
return { "height" : myHeight , "width" : myWidth };
}
this.setRemoteNodeHelp = function(helpString,event,element) {
var helpDiv                    = document.getElementById("remotenodehelpdiv");
var helpDivContainer           = document.getElementById("remotenodehelpcontainer");
var helpTable                  = document.getElementById("remotenodehelptable");
helpTable.style.display        = '';
var position                   = this.remoteNodeElementgetPosition(element);
var browserWidthAndHeight      = this.getBrowserHeightAndWidth();
helpDivContainer.style.height = browserWidthAndHeight.height;
helpDivContainer.style.width  = browserWidthAndHeight.width - 10;
helpDivContainer.style.display = '';
helpDiv.style.left    =  position.offsetLeft;
helpDiv.style.top     =  position.offsetTop  - 108;
helpDiv.style.height  =  100;
helpDiv.style.width   =  250;
var helpStrings = new Object;
var helpHeader  = helpString.split(":")[0];
helpStrings['Uplink'] = helpHeader + " <br> line 1 <br> line 2 <br> line3";
helpStrings['Uplink type'] = helpHeader + " <br> line 1 <br> line 2 <br> line3";
helpStrings['Uplink port'] = helpHeader + " <br> line 1 <br> line 2 <br> line3";
helpStrings['Modem type'] = helpHeader + " <br> line 1 <br> line 2 <br> line3";
helpStrings['Intialization String'] = helpHeader + " <br> line 1 <br> line 2 <br> line3";
helpStrings['TTY device path'] = helpHeader + " <br> line 1 <br> line 2 <br> line3";
helpStrings['IP address'] = helpHeader + " <br> line 1 <br> line 2 <br> line3";
helpStrings['Netmask'] = helpHeader + " <br> line 1 <br> line 2 <br> line3";
helpStrings['Default gateway'] = helpHeader + " <br> line 1 <br> line 2 <br> line3";
helpStrings['Username'] = helpHeader + " <br> line 1 <br> line 2 <br> line3";
helpStrings['Password'] = helpHeader + " <br> line 1 <br> line 2 <br> line3";
helpStrings['Retype'] = helpHeader + " <br> line 1 <br> line 2 <br> line3";
var divHTML = "<table width='97%'> ";
divHTML+= "<tr width='100%'> <td align='left' width='50%'> <font class='greenitalic'> " + helpHeader + " </font> </td> <td align='right' width='50%'> <a class='closeremotenodehelp' href='javascript: return false;' onclick='Javascript: SetupWizard.hideRemoteNodeHelpContainer(event,this);' > X </a> </td> </tr>";
divHTML+= "<tr width='100%'> <td width='50%' colspan='2' > <hr style='color:#cccccc;background-color:#cccccc;'> </td> </tr>";
divHTML+= "<tr width='100%'> <td width='50%' colspan='2'> " + helpStrings[helpHeader] + " </td> </tr>";
divHTML += "</table>";
helpDiv.innerHTML     = divHTML;
this.stopPropagation(event,element);
}
this.remoteNodeElementgetPosition = function(element) {
var left = 0;
var top = 0;
if(element.offsetParent) {
while(element) {
left += element.offsetLeft;
top += element.offsetTop;
element = element.offsetParent;
}
}
return {offsetLeft: left, offsetTop: top};
}
this.hideRemoteNodeHelpContainer = function(event,element) {
var helpDivContainer           = document.getElementById("remotenodehelpcontainer");
helpDivContainer.style.display = 'none';
var helpTable                  = document.getElementById("remotenodehelptable");
helpTable.style.display        = 'none';
this.stopPropagation(event,element);
}
this.selectSecurityRadio = function(selectedRadio) {
var securitysharedkeydiv = document.getElementById("sharedkeydatadiv");
if( selectedRadio == "certbased") {
securitysharedkeydiv.style.display = 'none';
} else {
securitysharedkeydiv.style.display = '';
}
}
this.changeSecureCommunication = function() {
var securitysharedkeydiv        = document.getElementById("sharedkeydatadiv");
var secureCommunicationDropDown = document.getElementById("secureCommunicationDropDown");
var secureCommunication         = secureCommunicationDropDown.options[secureCommunicationDropDown.selectedIndex].value;
if( secureCommunication == "certbased") {
securitysharedkeydiv.style.display = 'none';
} else {
securitysharedkeydiv.style.display = '';
}
}
this.selectrnTab= function(hyperlink){
var securityhref  = document.getElementById("securityhref");
var uplinkhref    = document.getElementById("uplinkhref");
var basicinfohref = document.getElementById("basicinfohref");
var securitydiv  = document.getElementById("securitydiv");
var uplinkdiv    = document.getElementById("uplinkdiv");
var basicinfodiv = document.getElementById("basicinfodiv");
switch(hyperlink) {
case "uplink" :
securityhref.className     = "inactive";
uplinkhref.className       = "active last";
basicinfohref.className    = "inactive";
securitydiv.style.display  = 'none';
uplinkdiv.style.display    = '';
basicinfodiv.style.display = 'none';
break;
case "security" :
securityhref.className     = "active";
uplinkhref.className       = "inactive last";
basicinfohref.className    = "inactive";
securitydiv.style.display  = '';
uplinkdiv.style.display    = 'none';
basicinfodiv.style.display = 'none';
break;
case "basicinfo" :
securityhref.className    = "inactive";
uplinkhref.className      = "inactive last";
basicinfohref.className   = "active";
securitydiv.style.display = 'none';
uplinkdiv.style.display   = 'none';
basicinfodiv.style.display    = '';
break;
default:            alert("Invalid tab selected");
break;
}
}
this.toggleMoreLess = function(hyperLink) {
var moreLessDiv =  document.getElementById("moreLess");
var remoteNodePopup   = document.getElementById("remotenodepopup");
if(hyperLink == "More") {
moreLessDiv.innerHTML =  "<font color='blue'> < </font> <a id='morelesshref' name='morehref' href='javascript:SetupWizard.toggleMoreLess(\"Less\");'> Less </a> </div> " ;
document.getElementById('moreoptions').style.display = '';
} else {
moreLessDiv.innerHTML =  "<font color='blue'> > </font> <a id='morelesshref' name='morehref' href='javascript:SetupWizard.toggleMoreLess(\"More\");'> More </a> </div> " ;
document.getElementById('moreoptions').style.display = 'none';
}
}
this.handleRemoteNodeHelp = function(hyperlink) {
var showhelphrefdiv   = document.getElementById("showhelphrefdiv");
var showDonehrefdiv   = document.getElementById("showDonehrefdiv");
var securityhref      = document.getElementById("securityhref");
var morelesshref      = document.getElementById("morelesshref");
var allDivTags         = document.getElementsByTagName("div");
if( hyperlink == 'Help') {
showhelphrefdiv.style.display = 'none';
showDonehrefdiv.style.display = '';
for( var i=1; i<=12;i++){
document.getElementById("rnHelpOffDiv"+i).style.display = 'none';
document.getElementById("rnHelpOnDiv"+i).style.display = '';
}
} else {
showhelphrefdiv.style.display = '';
showDonehrefdiv.style.display = 'none';
for( var i=1; i<=12;i++){
document.getElementById("rnHelpOffDiv"+i).style.display = '';
document.getElementById("rnHelpOnDiv"+i).style.display = 'none';
}
}
}
this.initWizard = function(taskID){
this.dataXMLS();
CommandBuilder.init();
var tmp  = SetupWizard.getDataValue("model", SDModel.datasrcNode);
this.isUsbCapable = WebUtil.isUSBCapable(tmp);
this.getLicData();
if (this.wztitle==null)
this.wztitle = this.menuXMLDoc.getElementsByTagName('setup_title')[0];
this.currTaskID = (taskID)?taskID:0;
this.completedTaskID = 0;
this.completedSubTaskID = 0;
this.currRowIndex = -1;
this.currSubtaskID = 0;
this.menuData = this.getFilteredMenu();
this.showTabs();
this.load();
win_resize();
}
this.getFilteredMenu = function() {
var tasksList = this.menuXMLDoc.getElementsByTagName("task");
var key = "";
var ntasks = new Array();
for(var i=0; i<tasksList.length; i++) {
var flag = false;
var taskName = WebUtil.getChildNodes(tasksList[i])[0].tagName;
for(key in this.en_task_list) {
if(taskName && taskName == key && !this.en_task_list[key]) {
flag = true; break;
}
}
if(!flag){
this.titletabId[taskName]=ntasks.length;
ntasks[ntasks.length] = tasksList[i];
}
}
return ntasks;
}
this.executeFunc = function (fuctname){
eval("this.currPanelFunc."+fuctname +"()");
}
this.getTaskMenuData  = function(){
if(this.menuData == null)
this.menuData = this.menuXMLDoc.getElementsByTagName('task');
return this.menuData;
}
this.showTabs = function(sel) {
sel = (!sel) ? "Workflow" : sel;
var tabLists = new Array("Workflow", "SetupWizard.onClickTab(\"workflow\")","/images/workflow_image.jpg" ,
"Help", "SetupWizard.onClickTab(\"help\")", "/images/help_image.jpg");
if (this.debug) {
tabLists.push("Debug");
tabLists.push("SetupWizard.onClickTab(\"debug\")");
tabLists.push("");
}
var vm = document.getElementById("tablistcontainer");
var tableHtml = "";
tableHtml ="<table width=100% height=22px cellpadding=0 cellspacing=0 style=\"border-collapse: separate;\"><tr id='tdtablist' style='width:100%' >";
for(var i=0; i<tabLists.length; i+=3) {
tableHtml += "<td id='header-"+i+"' align='left' width='50%' onmouseout='SetupWizard.changebgout(this)' onmouseover='SetupWizard.changebgover(this)'>";
tableHtml += "<a ";
tableHtml += " href='javascript:void(0)'";
tableHtml += " onClick='"+tabLists[(i+1)]+"' style='float:left;width:100%;color:#666;text-decoration : none;'>";
if (tabLists[(i+2)]!="")
tableHtml += "<img src='"+tabLists[(i+2)]+"' border =0>&nbsp;&nbsp;";
tableHtml += tabLists[i];
tableHtml += "</a></td>";
}
tableHtml += "</tr></table>";
if(vm) {
vm.innerHTML = tableHtml;
document.getElementById('header-0').className='tdactive';
document.getElementById('header-3').className='tdlink';
}
}
this.changebgover= function(doc){
this.tempclass = doc.className;
if(this.tempclass != 'tdactive')
doc.className = 'tdhover';
}
this.changebgout=function(doc){
if(this.tempclass != 'tdactive')
doc.className = this.tempclass;
}
this.getSubTaskMenuData  = function(subtaskId){
var subtaskMenuData = null;
if(this.menuData[this.currTaskID]) {
var tmpsubtask = this.getSubtaskLists();
for (i=0; i < tmpsubtask.length; i++)
{
var tmpsp = WebUtil.getChildNodes(tmpsubtask[i]);
if( i == subtaskId){
subtaskMenuData = tmpsubtask[i];
break;
} else {
for(var j=0; j<tmpsp.length; j++) {
if(tmpsp[j].tagName == subtaskId)
return tmpsp[j];
}
}
}
}
return subtaskMenuData;
}
this.focustext = function(Element) {
if (Element)
Element = $(Element).get(0);
var txts = Element ? Element.getElementsByTagName("input") : document.getElementsByTagName("input");
for (i = 0; i < txts.length; i++) {
var txt = txts[i];
if (txt.type == "text" || txt.type == "password") {
if (txt.offsetWidth > 0 && !txt.disabled) {
setTimeout(function() {
if (typeof txt =='object' && $(txt)[0].name !="txt_ssid_table_VLAN_sel") {
$(txt).trigger('mouseup');
txt.select();
}
}, 10);
return;
}
}
}
}
this.getSubtaskLists = function(tasknum) {
var currtaskid = (tasknum!=null)?tasknum:this.currTaskID;
var subtasks = this.menuData[currtaskid].getElementsByTagName('subtask');
var nsubtasks = new Array();
for(var i=0; i<subtasks.length; i++) {
var childnode = WebUtil.getChildNodes(subtasks[i])[0];
var subtasktitle = childnode.getAttribute("title")
var c_attr = (childnode) ? childnode.getAttribute("deploy") : null;
var controller_role = "", cr_attr = (childnode) ? childnode.getAttribute("crole") : null;
if(cr_attr != null) {
controller_role = SetupWizard.getDataValue("mode");
}
if(this.deploy == "branch" || this.deploy == 'local') {
nsubtasks[nsubtasks.length] = subtasks[i];
} else if(isfactoryDefault) {
if(cr_attr && cr_attr == controller_role) {
nsubtasks[nsubtasks.length] = subtasks[i];
} else if(cr_attr == null) {
if(this.deploy == "default" && c_attr == null) {
nsubtasks[nsubtasks.length] = subtasks[i];
} else if(this.deploy == "remote") {
nsubtasks[nsubtasks.length] = subtasks[i];
}
}
} else {
if(this.deploy == "default") {
var u_attr = (childnode) ? childnode.getAttribute("usage") : null;
if(cr_attr && cr_attr == controller_role) {
nsubtasks[nsubtasks.length] = subtasks[i];
} else if(cr_attr == null) {
if(c_attr == null) {
nsubtasks[nsubtasks.length] = subtasks[i];
} else if(u_attr != null && u_attr == "reusable") {
nsubtasks[nsubtasks.length] = subtasks[i];
}
}
} else if(this.deploy == "remote") {
if(cr_attr && cr_attr != controller_role) {
continue;
}
nsubtasks[nsubtasks.length] = subtasks[i];
} else if(this.deploy == "rnprofile"){
nsubtasks[nsubtasks.length] = subtasks[i];
}
}
}
return nsubtasks;
}
this.getTitleTaskID= function(){
this.titletaskId = new Array();
for(var i=0; i < this.subtaskList.length; i++){
var title = WebUtil.getChildNodes(this.subtaskList[i])[0].getAttribute("title");
this.titletaskId[title]=i;
}
}
this.load = function () {
$(window).data('activeTable', null);
$(document).click();
this.getTaskMenuData();
if(this.currTaskID > this.completedTaskID){
this.completedTaskID = this.currTaskID;
}
if(this.currSubtaskID > this.completedSubTaskID)
this.completedSubTaskID = this.currSubtaskID;
this.subtaskList = this.getSubtaskLists();
this.taskpanel=document.getElementById("taskpanel");
this.taskpanel.innerHTML=this.loadTaskPanel();
this.subtaskpanel=document.getElementById("subtaskpanel");
this.subtaskpanel.innerHTML=this.initSubtaskPanel();
this.setLeftNavWidth();
var test =0;
this.loadMainPanel();
this.getTitleTaskID();
this.navpanel = document.getElementById("navpanel");
this.navpanel.innerHTML = this.loadNavPanel();
this.focustext();
this.SetKeydownEvent();
if (this.currSubtaskID == 0){
document.getElementById('header-0').className='tdactive';
document.getElementById('header-3').className='tdlink';
}
}
this.loadFinalNavPanel = function(){
var vm = document.getElementById("btn_back");
vm.style.display="none";
var vm = document.getElementById("btn_cancel");
vm.style.display="none";
var vm = document.getElementById("btn_finish");
vm.onclick = new Function ("SetupWizard.chknavigate('EXIT')");
}
this.DelPopUp = function ($parent,parentdiv,table,evthandler){
var rowsel= 0;
if(table == true)
rowsel = parentdiv.tablePlugin('getNumSelected');
$parent.popUpComponent({
controller : {
_constructorController: function() {
},
actionOk: function () {
if (table == true)
parentdiv.tablePlugin('deleteRowByNum',rowsel);
else
eval(evthandler);
SetupWizard.clearerrmsg();
this.close();
}
},
view       : '#del_item',
modal      : true,
handlerClose:SetupWizard.currPanelFunc.cancel
})
}
this.deletecancel = function(delbutton, parentdiv){
parentdiv.tablePlugin('disableEdit',true);
delbutton.button.setState('disabled');
}
this.SetKeydownEvent = function(){
var inputelt = document.getElementsByTagName('input');
for (var i = 0; i < inputelt.length; i++){
inputelt[i].setAttribute("onkeydown","SetupWizard.clearerrmsg()");
}
}
this.loadNavPanel = function(){
var buffer="";
buffer+="<table border=0 cellspacing=0 cellpadding=0 width=100% height='100%'>";
buffer += "<tr valign='middle'>";
buffer += "<td align=left class='dot-top-border'style='padding-top: 8px;'><div id='errormsg'></div></td>";
buffer += "<td align=right class='dot-top-border'style='padding-top: 8px;'>";
if(this.debug == true) {
buffer += "<input type='button' class='button' value=' Debug ... '  onClick='cbDriver.run()' />&nbsp;";
}
if (this.currSubtaskID > 0 || this.currTaskID > 0 || isfactoryDefault) {
buffer += "<input type='image' id='btn_back' class='image' src='/images/wizard-button-back.gif' onmouseover='this.src=\"/images/wizard-button-back-roll.gif\"'";
buffer +="onmouseout='this.src=\"/images/wizard-button-back.gif\"'onClick=\"SetupWizard.chknavigate('BACK')\" />";
}
var controller_mode = SetupWizard.getDataValue("mode");
var chkremote =  (this.titletaskId ['Licenses Installed'] == this.currSubtaskID && !this.isLicInstalled("Remote APs")&& this.deploy == 'remote');
var remote_localmode = (this.currTaskID == 1 && controller_mode == "local" && this.deploy == 'remote'&& this.currSubtaskID == (this.subtaskList.length-1))
if((remote_localmode == true || (this.currTaskID == (this.menuData.length-1)) && (this.currSubtaskID == (this.subtaskList.length-1))|| this.run_command == true) || chkremote == true) {
if( this.run_command != true){
buffer += "<input type='image' id='btn_finish' class='image' src='/images/wizard-button-finish.gif' onmouseover='this.src=\"/images/wizard-button-finish-roll.gif\"'";
buffer += "onmouseout='this.src=\"/images/wizard-button-finish.gif\"' onClick=\"SetupWizard.chknavigate('FINISH')\" />";
}else{
if (this.currPanelFunc.rebootNeeded) {
buffer += "<input type='image' id='btn_finish' class='image' src='/images/wizard-button-finish-reboot-now.gif' onmouseover='this.src=\"/images/wizard-button-finish-reboot-now-roll.gif\"'";
buffer += "onmouseout='this.src=\"/images/wizard-button-finish-reboot-now.gif\"' onClick=\"SetupWizard.chknavigate('FINISH')\" />";
} else {
buffer += "<input type='image' id='btn_finish' class='image' src='/images/wizard-button-finish-final.gif' onmouseover='this.src=\"/images/wizard-button-finish-final-roll.gif\"'";
buffer += "onmouseout='this.src=\"/images/wizard-button-finish-final.gif\"' onClick=\"SetupWizard.chknavigate('FINISH')\" />";
}
if (this.currPanelFunc.noRebootNeeded) {
buffer += "<input type='image' id='btn_finish' class='image' src='/images/wizard-button-finish-without-rebooting.gif' onmouseover='this.src=\"/images/wizard-button-finish-without-rebooting-roll.gif\"'";
buffer += "onmouseout='this.src=\"/images/wizard-button-finish-without-rebooting.gif\"' onClick=\"SetupWizard.chknavigate('EXIT')\" />";
}
}
}
if (!isfactoryDefault && this.deploy == "rnprofile" && this.currSubtaskID == 0 && this.currTaskID == 0){
buffer += "<span><a id='continue' href='javascript:void(0)' class='image' onClick=\"SetupWizard.chknavigate('BYPASS')\" />Skip to Remote Nodes</a></span>"
}
if(this.currSubtaskID == (this.subtaskList.length-1) && this.run_command == false && this.currTaskID != (this.menuData.length-1) && isfactoryDefault ) {
if (remote_localmode == false && chkremote == false) {
if(controller_mode == "local" && this.deploy == 'default' && this.titletaskId ['Licenses Installed'] == this.currSubtaskID){
if (this.en_task_list["config_ap"]) {
buffer += "<input id='continue' type='image' class='image'  src='/images/wizard-button-continue.gif' onmouseover='this.src=\"/images/wizard-button-continue-roll.gif\"'";
buffer += " onmouseout='this.src=\"/images/wizard-button-continue.gif\"'";
buffer += " onClick='Util.jumpForwardTo(\"config_ap\",1)' />";
} else {
buffer += "<input type='image' id='btn_finish' class='image' src='/images/wizard-button-finish-final.gif' onmouseover='this.src=\"/images/wizard-button-finish-final-roll.gif\"'";
buffer += "onmouseout='this.src=\"/images/wizard-button-finish-final.gif\"' onClick=\"SetupWizard.chknavigate('FINISH')\" />";
}
} else if(this.deploy == 'branch' && this.titletaskId['Finish'] == this.currSubtaskID) {
buffer += "<input type='image' id='btn_finish' class='image' src='/images/wizard-button-finish-final.gif' onmouseover='this.src=\"/images/wizard-button-finish-final-roll.gif\"'";
buffer += "onmouseout='this.src=\"/images/wizard-button-finish-final.gif\"' onClick=\"SetupWizard.chknavigate('FINISH')\" />";
} else{
buffer += "<input id='continue'type='image' class='image'  src='/images/wizard-button-continue.gif' onmouseover='this.src=\"/images/wizard-button-continue-roll.gif\"'";
buffer += " onmouseout='this.src=\"/images/wizard-button-continue.gif\"'";
buffer += " onClick=\"SetupWizard.chknavigate('NEXT')\" />";
}
}
} else if(this.run_command == false && this.currSubtaskID != (this.subtaskList.length-1)){
buffer += "<input type='image' id='btn_next' class='image'  src='/images/wizard-button-next.gif' onmouseover='this.src=\"/images/wizard-button-next-roll.gif\"'";
buffer += " onmouseout='this.src=\"/images/wizard-button-next.gif\"'onClick=\"SetupWizard.chknavigate('NEXT')\" />";
}
if(!isfactoryDefault && controller_mode != "local" && this.deploy == "remote" &&
this.currSubtaskID == (this.subtaskList.length-1) &&
this.currTaskID != (this.menuData.length-1) &&
(this.en_task_list["config_rap_controller"] || this.en_task_list["config_apgroup"] || this.en_task_list["config_wiredlan"] ||
this.en_task_list["config_wlan"]) && !this.final_finish) {
buffer += "<input id='continue'type='image' class='image'";
buffer += " src='/images/wizard-button-continue.gif'";
buffer += " onmouseover='this.src=\"/images/wizard-button-continue-roll.gif\"'";
buffer += " onmouseout='this.src=\"/images/wizard-button-continue.gif\"'";
buffer += " onClick=\"SetupWizard.chknavigate('NEXT')\" />";
} else if(!isfactoryDefault && this.deploy == "default" &&
this.currSubtaskID == (this.subtaskList.length-1) &&
this.currTaskID != (this.menuData.length-1) &&
(this.en_task_list["config_apgroup"] || this.en_task_list["config_wlan"]) && !this.final_finish) {
buffer += "<input id='continue'type='image' class='image'";
buffer += " src='/images/wizard-button-continue.gif'";
buffer += " onmouseover='this.src=\"/images/wizard-button-continue-roll.gif\"'";
buffer += " onmouseout='this.src=\"/images/wizard-button-continue.gif\"'";
buffer += " onClick=\"SetupWizard.chknavigate('NEXT')\" />";
}
else if(!isfactoryDefault && this.deploy == "rnprofile" &&
this.currSubtaskID == (this.subtaskList.length-1) &&
this.currTaskID != (this.menuData.length-1) &&
(this.en_task_list["config_rnprofile"] || this.en_task_list["config_wlan"]) && !this.final_finish) {
buffer += "<input id='continue'type='image' class='image'";
buffer += " src='/images/wizard-button-continue.gif'";
buffer += " onmouseover='this.src=\"/images/wizard-button-continue-roll.gif\"'";
buffer += " onmouseout='this.src=\"/images/wizard-button-continue.gif\"'";
buffer += " onClick=\"SetupWizard.chknavigate('NEXT')\" />";
}
buffer += "<input type='image' id='btn_cancel' class='image' src='/images/wizard-button-cancel.gif'"
buffer += " onmouseover='this.src=\"/images/wizard-button-cancel-roll.gif\"'";
buffer += " onmouseout='this.src=\"/images/wizard-button-cancel.gif\"'onClick=\"SetupWizard.chknavigate('CANCEL')\" />";
buffer += "</td>";
buffer += "</tr>";
buffer += "</table>";
return buffer;
}
this.loadMainPanel = function(){
if(document.getElementById('btn_back'))
document.getElementById('btn_back').style.cursor='wait';
if(document.getElementById('btn_next'))
document.getElementById('btn_next').style.cursor='wait';
if(document.getElementById('btn_finish'))
document.getElementById('btn_finish').style.cursor='wait';
document.body.style.cursor='wait';
this.currPanelFunc.init();
this.putSauceOnHeader();
document.body.style.cursor='auto'
}
this.getMainPanel = function(){
return document.getElementById("mainpanel");
}
this.onClickTab = function(mode,panelht) {
var browser = navigator;
document.getElementById("trCopyright").style.display = "none";
if (mode=="help") {
this.subtaskpanel.style.overflowX = 'auto';
this.subtaskpanel.style.overflowY = 'auto';
this.subtaskpanel.style.width = '100%';
if(browser.appName == 'Netscape')
{
win_resize();
this.subtaskpanel.style.width = '97%';
var win_ht = getWindowHeight();
this.subtaskpanel.style.height = (win_ht - 5)+ 'px';
}
if(browser.appName == 'Microsoft Internet Explorer')
{
var win_ht = getWindowHeight();
this.subtaskpanel.style.height = (win_ht - 42)+ 'px';
}
this.subtaskpanel.style.paddingLeft= '5px';
this.subtaskpanel.style.paddingRight= '5px';
HelpBuilder.loadHelpPanel(this.subtaskpanel);
this.showTabs("Help");
var tdlist = document.getElementById('header-0')
tdlist.className='tdlink';
tdlist.style.borderRight=' 2px solid #fff';
var tdlist = document.getElementById('header-3')
tdlist.className='tdactive';
tdlist.style.borderLeft = '0px';
} else if (mode=="workflow") {
this.subtaskpanel.innerHTML=this.loadSubtaskPanel();
this.subtaskpanel.style.width = '100%';
this.subtaskpanel.style.height='100%';
this.subtaskpanel.style.padding = '0px';
if(browser.appName == 'Netscape')
{
win_resize();
}
this.subtaskpanel.style.overflowX = 'hidden';
this.subtaskpanel.style.overflowY = 'hidden';
this.showTabs();
var tabactive = document.getElementById('header-0');
if(this.currSubtaskID>0 || this.completedSubTaskID >this.currSubtaskID ){
tabactive.style.backgroundColor='#E3EAEE';
tabactive.style.borderBottomColor='#E3EAEE';
}else{
tabactive.className='tdactive';
tabactive.style.borderRight = '0px';
}
var tdlist = document.getElementById('header-3')
tdlist.className='tdlink';
tdlist.style.borderLeft = '2px solid #fff';
} else {
printDOMTree(SDModel.workflowNode, this.subtaskpanel);
this.showTabs("Debug");
}
}
this.constructPanelFlow = function() {
var buffer = "";
if(!isfactoryDefault && this.deploy == 'default') {
var task = q.getValue("task");
buffer+="<td height='30px' width='100%'>";
buffer+="<table border=0 cellspacing=0 cellpadding=0 width=100% height=30px class='taskstable'><tr> "
buffer+="<td class='activeheader'>";
if(task == 'config_controller')
buffer+= "Configure "+this.sw_keyword;
else if(task == "config_airwave")
buffer+= "Configure Connection to "+WebUtil.airWaveName;
else
buffer+= "Configure WLAN";
buffer+="</td></tr></table> </td> ";
} else {
if(!isfactoryDefault && this.deploy == 'remote') {
buffer+="<td height='30px' id='rapHeader'>";
buffer+="<table border=0 cellspacing=0 cellpadding=0 width=100% height=30px class='taskstable'><tr> "
buffer+="<td class='activeheader'>";
buffer+="Remote AP Wizard";
buffer+="</td><td width=2px></td>"
buffer+="</tr></table> </td> ";
}
if(!isfactoryDefault && this.deploy == 'rnprofile') {
buffer+="<td height='30px' id='rapHeader'>";
buffer+="<table border=0 cellspacing=0 cellpadding=0 width=100% height=30px class='taskstable'><tr> "
buffer+="<td class='activeheader'>";
buffer+="RN Wizard";
buffer+="</td><td width=2px></td>"
buffer+="</tr></table> </td> ";
}
for (var i=0; i<this.menuData.length; i++) {
if(!isfactoryDefault && (this.deploy == 'remote' || this.deploy == 'rnprofile')) {
buffer+="<td height='30px'>";
} else {
buffer+="<td width='"+100/this.menuData.length+"%' height='30px'>";
}
buffer+="<table border=0 cellspacing=0 cellpadding=0 width=100% height=30px class='taskstable'><tr>";
buffer+="<td align=center class=";
if (this.currTaskID==i)
buffer+="'activetasknum'>";
else if (this.completedTaskID<i)
buffer+="'inactivetasknum'>";
else
buffer+="'completedtasknum'>";
buffer+=(i+1)+"</td>";
buffer+="<td class=";
if (this.currTaskID==i)
buffer+="'activetask'>";
else if (this.completedTaskID<i)
buffer+="'inactivetask'>";
else
buffer+="'completedtask'>";
buffer+=WebUtil.getChildNodes(this.menuData[i])[0].getAttribute("title")+"</td>";
if(i < (this.menuData.length-1))
buffer +="<td width=2px></td>"
buffer+="</tr></table></td>";
}
}
return buffer;
}
this.loadTaskPanel = function () {
var buffer="";
buffer += "<table border=0 cellspacing=0 cellpadding=0 width=100%>";
if (this.deploy == "branch") {
buffer += "<tr height='2px'><td></td></tr><tr height='30px'>";
buffer += "<td class='activetask'>Branch</td>";
buffer += "</tr>";
} else if (isfactoryDefault) {
buffer += this.menuData.length > 0 ? "<tr height='2px'><td></td></tr><tr height='30px'>" : "";
buffer += this.constructPanelFlow();
buffer += this.menuData.length > 0 ? "</tr>" : "";
} else if(!isfactoryDefault && (this.deploy == "remote" || this.deploy == "default")) {
buffer += this.menuData.length > 0 ? "</tr><tr height='30px'>" : "";
buffer += this.constructPanelFlow();
buffer += this.menuData.length > 0 ? "</tr>" : "";
} else if(!isfactoryDefault && this.deploy == "rnprofile"){
buffer += this.menuData.length > 0 ? "</tr><tr height='30px'>" : "";
buffer += this.constructPanelFlow();
buffer += this.menuData.length > 0 ? "</tr>" : "";
}
else {
buffer += "<tr>";
}
buffer+="</tr></table>";
return buffer;
}
this.showsummary= function(i){
var title =WebUtil.getChildNodes(this.subtaskList[i])[0].getAttribute("title");
var found = false;
if(this.currTaskID == 2){
for (var titlecheck in this.wlan) {
if (titlecheck == title){
if(this.wlan[titlecheck]){
found = true;
return this.wlan[titlecheck];
}
}
}
}else{
for (var titlecheck in this.arraysummary) {
if (titlecheck == title){
if(this.arraysummary[titlecheck]){
found = true;
return this.arraysummary[titlecheck];
}
}
}
}
if (found == false)
return "";
}
this.initSubtaskPanel = function () {
var subtaskData = this.getSubTaskMenuData(this.currSubtaskID);
this.subtaskTagname = WebUtil.getChildNodes(subtaskData)[0];
this.currPanelFunc = this.subtaskTagname.getAttribute("panelFunc")
this.currPanelFunc =  eval("new "+this.currPanelFunc+"()");
return this.loadSubtaskPanel();
}
this.setLeftNavWidth = function(){
var leftPanelDataList=[];
var tempspan="";
var  Lfpadding = 10;
var rigthpadding = 34;
for (var q=0; q<this.subtaskList.length; q++) {
leftPanelDataList.push(WebUtil.getChildNodes(this.subtaskList[q])[0].getAttribute("title"));
var maxlen = 0;var maxstr = "";
for (i=0; i<leftPanelDataList.length; i++){
if (leftPanelDataList[i].length>maxlen){
maxlen = leftPanelDataList[i].length;
maxstr = leftPanelDataList[i];
}
}
}
tempspan = '<span class = "tempsubtask" >' + maxstr + '</span>';
$('#taskpanel').append(tempspan);
var getwidth = $('.tempsubtask').width();
$('#taskpanel').find('span:last').remove();
var totalwidth = $('.activesubtasknum').width() + Lfpadding+ getwidth + rigthpadding;
var screenWidth = document.body.offsetWidth;
setpercenwidth = ((100* totalwidth)/screenWidth);
var setpercenwidth = setpercenwidth.toFixed(2);
if(navigator.appName == 'Microsoft Internet Explorer'){
setpercenwidth++;
}
if(setpercenwidth<18)
setpercenwidth = 18;
document.getElementById("leftnav").style.width = setpercenwidth+'%';
if(document.getElementById("rapHeader"))
document.getElementById("rapHeader").style.width = setpercenwidth+'%';
this.loadSummary();
}
this.loadSummary  = function(){
var sumcount = 0;
while (document.getElementById('summary_'+sumcount) != undefined){
var summary = $('#summary_'+sumcount);
var browserType = this.recognizeBrowser();
if(browserType == 'IE'){
if(parseFloat($.browser.version) >= 10){
var sumstr = summary.html().split('<br>');
}else{
var sumstr = summary.html().split('<BR>');
}
}
else{
var sumstr = summary.html().split('<br>');
}
var htmlstr = "";
for(var i = 0;i < sumstr.length ; i++ ){
if (i > 0)
htmlstr += "<br>";
var txt = sumstr[i];
tempspan = '<span class = "tempsubtask" style="display:none">' + txt + '</span>';
$('#taskpanel').append(tempspan);
var escapHtml = $('#taskpanel').find('span:last').html();
txt = escapHtml;
$('#taskpanel').find('span:last').remove();
var spn = $('<span></span>').text(escapHtml).appendTo('#taskpanel');
htmlstr += "<span ";
var pannelWidth = $('.completedsubtask').width()-6;
if (spn.width() > (pannelWidth)){
htmlstr += "title='"+txt+"'";
}
htmlstr += ">";
while(spn.width() > (pannelWidth)) {
txt = txt.slice(0, -1);
spn.text(txt + "... ");
}
$('#taskpanel').find('span:last').remove();
htmlstr += spn.text();
htmlstr +="<span/>";
document.getElementById('summaryDiv_'+sumcount).style.display='block';
}
summary.html(htmlstr);
sumcount++;
}
}
this.loadSubtaskPanel = function () {
var buffer="";
document.getElementById("subtaskpanel").style.width = '100%';
buffer+="<table border=0 cellspacing=0 cellpadding=0 width=100% height=100%>";
for (var i=0; i<this.subtaskList.length; i++) {
buffer+="<tr valign ='top' height='"+100/this.subtaskList.length+"%' ><td align='center' class=";
if(this.currSubtaskID>0 || this.completedSubTaskID >this.currSubtaskID  ){
var tabactive = document.getElementById('header-0');
tabactive.style.backgroundColor='#E3EAEE';
tabactive.style.borderBottomColor='#E3EAEE';
}else if(this.currSubtaskID ==0){
var tabactive = document.getElementById('header-0');
tabactive.style.backgroundColor='#EFF2F4';
tabactive.style.borderBottomColor='#EFF2F4';
}
if (this.currSubtaskID==i){
buffer+="'activesubtasknum' ";
buffer+="onclick='SetupWizard.onChangeSubtask("+i+")'>";
} else if (this.completedSubTaskID <i) {
buffer+="'inactivesubtasknum' ";
if (this.debug) {
buffer+="onclick='SetupWizard.onChangeSubtask("+i+")'>";
} else {
buffer+=">";
}
}else{
buffer+="'completedsubtasknum' ";
buffer+="onclick='SetupWizard.onChangeSubtask("+i+")'>";
}
buffer+=(i+1)+"</td>";
buffer+="<td class=";
if(this.completedSubTaskID > i && this.currSubtaskID==i){
buffer+="'activesubtask' style='background-color: #e3eaee' ";
buffer+="onclick='SetupWizard.onChangeSubtask("+i+")'>";
}
else if (this.currSubtaskID==i) {
buffer+="'activesubtask' ";
buffer+="onclick='SetupWizard.onChangeSubtask("+i+")'>";
} else if (this.completedSubTaskID<i) {
buffer+="'inactivesubtask' ";
if (this.debug) {
buffer+="onclick='SetupWizard.onChangeSubtask("+i+")'>";
} else {
buffer+=">";
}
} else{
buffer+="'completedsubtask' ";
buffer+="onclick='SetupWizard.onChangeSubtask("+i+")'>";
}
var func = WebUtil.getChildNodes(this.subtaskList[i])[0].getAttribute("panelFunc");
buffer+=WebUtil.getChildNodes(this.subtaskList[i])[0].getAttribute("title");
if ((this.currSubtaskID!=i)&&(this.completedSubTaskID > i) ) {
buffer += "<div style='margin-top:4px;display:none;' id='summaryDiv_" + i + "'><span class ='summary' id='summary_" + i + "'>";
var wzFunc = eval("new "+func);
buffer += wzFunc.summary();
buffer += "</span></div>";
}
buffer += "</td>";
}
buffer+="</table>";
return buffer;
}
this.capWords = function(str){
var words = str.split(" ");
for (var i=0 ; i < words.length ; i++){
var testwd = words[i];
var firLet = testwd.substr(0,1);
var rest = testwd.substr(1, testwd.length -1)
words[i] = firLet.toUpperCase() + rest
}
return( words.join(" "));
}
this.clearSummary=function() {
for(var i=0;i<this.subtaskList.length;i++) {
var obj = document.getElementById('summary_' + i);
if(obj == null) continue;
obj.innerHTML="";
}
}
this.chkskip = function(subtaskid){
var parentname = this.subtaskList[0].parentNode.tagName;
var ctrlen;var asreq;var cpreq;
if(this.titletaskId["Controller"] == subtaskid && parentname == 'config_apgroup'){
ctrlen = (SetupWizard.getDataValue("mode") == "standalone");
return ctrlen;
}else if(parentname == 'config_wiredlan'){
var wiredlanflow = new wzWiredlanFlow();
asreq= (wiredlanflow.getAsReq() == wiredlanflow.NOT_REQUIRED);
cpreq = (wiredlanflow.getCpReq()[0] == wiredlanflow.NOT_REQUIRED);;
}else if(parentname == 'config_wlan'){
cpreq = (wzWlanFlow.getCpReq()[0] == wzWlanFlow.NOT_REQUIRED);
asreq = (wzWlanFlow.getAsReq() == wzWlanFlow.NOT_REQUIRED);
if(wzWlanFlow.getAsReq() == wzWlanFlow.USER_INPUT)
asreq = (!wzWlanFlow.cp_enabled);
}
else if(parentname == 'config_airwave'){
if(SetupWizard.getDataValue("airwave_connect") == 'No'){
if(this.titletaskId["SNMP"] == subtaskid || this.titletaskId["Syslog"] == subtaskid){
return true;
}
}
}
if(this.titletaskId["Authentication Server"] == subtaskid || this.titletaskId["Authentication"] == subtaskid){
return asreq;
}else if (this.titletaskId['Captive Portal'] == subtaskid){
return cpreq;
}
}
this.onChangeSubtask=function (subtaskid) {
var ctrl_mode = SetupWizard.getDataValue("mode");
if(!this.validateWarnPopup()) {
return false;
}
if(!isfactoryDefault && this.postWzFlag || this.chkskip(subtaskid) == true) {
return;
}else{
if(document.getElementById("summaryfooter")){
$('.footerClass').hide();
}
}
if(!(subtaskid > this.subtaskList.length)){
var legacyctrls = "Policy Enforcement Firewall";
var isPefInstalled = this.isLicInstalled(legacyctrls);
if(!isPefInstalled && (subtaskid == this.titletaskId["Role Assignment"]))
return;
if (!isPefInstalled && (subtaskid == this.titletaskId["Uplink"]) && !this.isUsbCapable)
return;
if (this.currPanelFunc.onUnloadPanel!=null) {
this.currPanelFunc.onUnloadPanel();
}
this.currSubtaskID = subtaskid;
var tasks=WebUtil.getChildNodes(this.menuData[this.currTaskID]);
if (tasks && tasks[0] && this.run_command ) {
this.run_command = false;
}
this.load();
}
return;
}
this.chknavigate = function(navType){
if(navType == 'FINISH' && this.deploy == "branch") {
this.updateScreen(1);
$('#bottom_nav').hide();
setTimeout("SetupWizard.currPanelFunc.finish()", 2000);
} else if(navType == 'FINISH' && this.subtaskTagname.tagName == "ap_group") {
this.nav_controls(navType);
} else if(navType == "BACK") {
if (this.currPanelFunc.onUnloadPanel!=null) {
this.currPanelFunc.onUnloadPanel();
}
var docObj = document.getElementById("summaryfooter");
if(docObj) {
$('.footerClass').hide();
}
if(!this.validateWarnPopup()) {
return false;
}
this.nav_controls(navType);
} else if(navType == "EXIT") {
self.location="/screens/switch/config_switch_general.html";
} else if(navType == "CANCEL") {
$('#exit_popup').show();
if($.browser.msie == true) {
if(parseFloat($.browser.version) < 10){
$('#exit_popup').css('width', $('#exit_popup .exit-head').outerWidth()+"px");
$('#exit_popup').css('padding-top', '10px');
$('#exit_popup').css('padding-bottom', '0px');
}
}
}else{
if(!this.validateWarnPopup()) {
return false;
}
if (this.run_command) {
this.nav_controls(navType);
} else {
if(navType == "BYPASS")
this.bypass = true;
else
this.bypass = false;
var result_validate = this.currPanelFunc.validate();
if(result_validate == true){
if (!this.currPanelFunc.writeDataXML()) {
if (this.currPanelFunc.onUnloadPanel!=null ) {
this.currPanelFunc.onUnloadPanel();
}
this.nav_controls(navType);
}
}else{
return;
}
}
}
document.getElementById("trCopyright").style.display = "none";
}
this.exit = function(){
if (isfactoryDefault) {
$('#exit_popup').hide();
window.location.reload();
}else
$('exit')["context"]["location"].href = '/screens/switch/config_switch_general.html';
}
this.isLicInstalled = function(licname, init) {
if(!isfactoryDefault) {
if(init) {
this.lickeys = {"initialized":false, "data":[]};
} else if(this.lickeys["initialized"]) {
if(this.lickeys["data"][licname]) {
return (this.lickeys["data"][licname].toLowerCase().match("enabled") ? true : false);
}
}
}
if(!isfactoryDefault) {
if(this.lickeys["initialized"] == false) {
this.lickeys["initialized"] = true;
}
}
var i=0, nvp="";
while(nvp=SetupWizard.getRowDataValue(i++, "lickeys")) {
if(!isfactoryDefault) {
this.lickeys["data"][nvp["feature"]] = nvp["status"];
} else {
var reglicname = "^"+licname+"$";
if (nvp["feature"].match(new RegExp(reglicname)) &&
nvp["status"].toLowerCase().match("enabled")) {
return true;
}
}
}
if(!isfactoryDefault && this.lickeys["data"][licname]) {
return (this.lickeys["data"][licname].toLowerCase().match("enabled") ? true : false);
}
return false;
}
this.setVlanPortChange = function(type, flag) {
if(!SDModel.vp_changes[type+"_flags"])
SDModel.vp_changes[type+"_flags"] = flag;
}
this.getVlanPortChange = function(type) {
return SDModel.vp_changes[type+"_flags"];
}
this.vp_init = function() {
var scmd = "show switch ip";
var xDoc = SDModel.getRawDataByAttrName("cmd", scmd);
var func = new trackVlanPortChange();
func.extractData(CommandBuilder.parseOutput(xDoc), scmd);
this.tr_obj.d = func.v_port_m[scmd];
this.tr_obj.flag = true;
}
this.isVlanIpAddrChanged = function(odata, cdata) {
if(isfactoryDefault)
return false;
if(!this.tr_obj.flag) {
this.vp_init();
}
if(this.tr_obj.d && this.tr_obj.d.if_src.toLowerCase().match("loopback"))
return false;
else {
var sw_vlan_mgmt;
if((sw_vlan_mgmt = this.tr_obj.d.if_src.match(new RegExp(/Vlan Interface: (.*)/)))) {
this.tr_obj.vid = sw_vlan_mgmt[1];
}
var key="vlan_ipaddress", key2="vlan_id";
if(sw_vlan_mgmt != "" && cdata[key2] == sw_vlan_mgmt[1]) {
if(odata[key] != cdata[key]) {
this.tr_obj.nipaddr = cdata[key];
return true;
}
else return false;
}
}
}
this.isPortMemberChanged = function(odata, cdata, isArray) {
if(isfactoryDefault) {
return false;
} else if(!isArray) {
if(!this.tr_obj.flag) {
this.vp_init();
this.tr_obj.flag = false;
}
var n_vlan = SetupWizard.getDataValue("native_vlan", odata);
var operstate = eval(SetupWizard.getDataValue("operstate", odata));
if(this.tr_obj.d && this.tr_obj.d.if_src.toLowerCase().match("loopback"))
return false;
else {
var sw_vlan_mgmt;
var check_vlan;
if((sw_vlan_mgmt = this.tr_obj.d.if_src.match(new RegExp(/Vlan Interface: (.*)/)))) {
this.tr_obj.vid = sw_vlan_mgmt[1];
}
check_vlan =  (sw_vlan_mgmt)?(n_vlan == sw_vlan_mgmt[1]):false;
return (operstate && check_vlan && n_vlan != cdata);
}
} else {
if(cdata["portmode"] == "trunk") {
return false;
} else if(cdata["portmode"] == "access") {
if(eval(odata["operstate"]) && cdata["native_vlan"] != odata["native_vlan"]) return true;
else return false;
}
}
}
this.isSwRoleChanged = function(odata, cdata) {
var lcdata = cdata.toLowerCase();
var lodata = odata.toLowerCase();
switch(lodata) {
case "standalone":
case "master":
if(lcdata == "standalone" || lcdata == "master") {
return false;
} else {
return (lcdata != lodata);
}
break;
case "local":
return (lcdata != lodata);
break;
}
}
this.isSwIpaddrChanged = function(odata, ndata) {
var ovlanid = parseInt(odata), nvlanid = parseInt(ndata);
var flag = (ovlanid != nvlanid);
return flag;
}
this.isSwSrcIpChanged = function(odata, ndata) {
var ovlanid = parseInt(odata), nvlanid = parseInt(ndata);
var flag = (ovlanid != nvlanid) && (!isNaN(ovlanid) || !isNaN(nvlanid));
return flag;
}
this.getVlanPortChangeMsg = function() {
var str = "";
if(this.tr_obj.nipaddr) {
str = "Because the IP address of VLAN "+this.tr_obj.vid+" has been changed, it ";
str += "is necessary to reboot the "+WebUtil.switchKeyword;
str += "<br /><br />All pending configuration changes -- including both those made ";
str += "in this Wizard session and those made previous to running this Wizard -- will be saved.";
str += "<br /><br />After the reboot, you will need to log in to the "+WebUtil.switchKeyword;
str += " at the new IP address of https://"+this.tr_obj.nipaddr+":4343";
str += "<br /><br />Click the <b>Finish &amp; Reboot Now</b> button to continue.";
}
else if(SDModel.vp_changes["port_flags"]) {
str = "Because the Uplink Port of VLAN "+this.tr_obj.vid+" has been changed, it ";
str += "is necessary to reboot the "+WebUtil.switchKeyword;
str += "<br /><br />All pending configuration changes -- including both those made ";
str += "in this Wizard session and those made previous to running this Wizard -- will be saved.";
str += "<br /><br />Click the <b>Finish &amp; Reboot Now</b> button to continue.";
}
return str;
}
this.getSwRoleChangeMsg = function() {
var str = "";
str = "Because the "+WebUtil.switchKeyword+" role has been changed, ";
str += "it is necessary to reboot the "+WebUtil.switchKeyword;
str += "<br /><br />All pending configuration changes -- including both those made ";
str += "in this Wizard session and those made previous to running this Wizard -- will be saved.";
str += "<br /><br />Click the <b>Finish &amp; Reboot Now</b> button to continue.";
return str;
}
this.getSwSrcIpAddrChangeMsg = function() {
var str = "";
str = "Because the "+WebUtil.switchKeyword+" Source IP address has been changed, ";
str += "it is necessary to reboot the "+WebUtil.switchKeyword;
str += "<br /><br />All pending configuration changes -- including both those made ";
str += "in this Wizard session and those made previous to running this Wizard -- will be saved.";
str += "<br /><br />Click the <b>Finish &amp; Reboot Now</b> button to continue.";
return str;
}
this.getSwRealClockChangeMsg=function() {
var str = "";
str = "Because the "+WebUtil.switchKeyword+" Real Time Clock has been changed, ";
str += "it is necessary to reboot the "+WebUtil.switchKeyword;
str += "<br /><br />All pending configuration changes -- including both those made ";
str += "in this Wizard session and those made previous to running this Wizard -- will be saved.";
str += "<br /><br />Click the <b>Finish &amp; Reboot Now</b> button to continue.";
return str;
}
this.getSwIpAddrChangeMsg = function(ipstr) {
var str = "";
var ipStr = (ipstr)?ipstr : "IP"
str = "Because the "+WebUtil.switchKeyword+" "+ipStr+" address has been changed, ";
str += "it is necessary to reboot the "+WebUtil.switchKeyword;
str += "<br /><br />All pending configuration changes -- including both those made ";
str += "in this Wizard session and those made previous to running this Wizard -- will be saved.";
str += "<br /><br />Click the <b>Finish &amp; Reboot Now</b> button to continue.";
return str;
}
this.nav_controls = function(navType){
var ctrl_mode = SetupWizard.getDataValue("mode");
var i=this.currSubtaskID ;
switch(navType) {
case  "BACK" :
if(isfactoryDefault && this.currTaskID==0 && this.currSubtaskID==0){
document.getElementById('wizardRow').style.display='none';
var masterDeployMode= (this.deploy == 'default')?'campuswlans':'remoteaccesspoints';
var control_mode = SetupWizard.getDataValue("mode");
if(control_mode == 'local')
this.showWelcomePopup(1,control_mode);
else
this.showWelcomePopup(2,masterDeployMode,SetupWizard.getDataValue("mode"));
return;
}
this.subtaskpanel.style.overflowX = 'hidden';
this.subtaskpanel.style.overflowY = 'hidden';
var legacyctrls = "Policy Enforcement Firewall";
var isPefInstalled = this.isLicInstalled(legacyctrls);
var tasks=WebUtil.getChildNodes(this.menuData[this.currTaskID]);
var ctrl_lic_def = ((tasks[0].tagName=="config_controller" || tasks[0].tagName=="install_licence" || tasks[0].tagName=="config_ap") && isfactoryDefault);
if(!isfactoryDefault) {
document.getElementById('leftnav').style.display="";
document.getElementById('mainpanel').style.width="100%";
document.getElementById('taskpanel_row').style.display="";
this.final_finish="";
}
this.run_command = false;
var title = WebUtil.getChildNodes(this.subtaskList[i])[0].getAttribute("title");
if((this.currSubtaskID - 1) == -1){
var tasks=WebUtil.getChildNodes(this.menuData[this.currTaskID])
if((tasks[0].tagName=="config_raps") && this.skipwireless && this.skipwired){
jumpIx = this.getCurrSubtaskIdByName("config_apgroup", this.menuData);
this.currTaskID = jumpIx+1;
this.skipwireless = false;
this.skipwired = false;
} else if(tasks[0].tagName == "config_raps" && this.skipwireless && !this.skipwired) {
jumpIx = this.getCurrSubtaskIdByName("config_wiredlan", this.menuData);
this.currTaskID = jumpIx+1;
this.skipwireless = false;
} else if((tasks[0].tagName=="config_wlan") && this.skipwired == true){
jumpIx = this.getCurrSubtaskIdByName("config_apgroup", this.menuData);
this.currTaskID = (this.deploy == "default") ? jumpIx : jumpIx+1;
this.skipwired = false;
}else if((tasks[0].tagName=="config_ap") && this.skipwireless == true){
var ctrl_mode = SetupWizard.getDataValue("mode");
if(ctrl_mode == 'local'){
jumpIx = this.getCurrSubtaskIdByName("install_licence", this.menuData);
}else{
jumpIx = this.getCurrSubtaskIdByName("config_apgroup", this.menuData);
}
this.currTaskID = jumpIx+1;
this.skipwireless = false;
}
if (isfactoryDefault || this.deploy=='remote' || this.deploy=='rnprofile'){
this.currTaskID = this.currTaskID - 1;
}
this.subtaskList = this.getSubtaskLists(this.currTaskID);
this.currSubtaskID = this.subtaskList.length-1;
}else {
var tasks=WebUtil.getChildNodes(this.menuData[this.currTaskID]);
if(tasks && tasks[0] && tasks[0].tagName=="config_controller" ){
var ctrl_mode = SetupWizard.getDataValue("mode");
if(this.currSubtaskID==this.titletaskId["Ports"] && !isPefInstalled && !this.isUsbCapable){
this.currSubtaskID =this.titletaskId["Connectivity"];
}else {
this.currSubtaskID--;
}
}else if(tasks && tasks[0] && tasks[0].tagName=="config_rap_controller" ){
var ctrl_mode = SetupWizard.getDataValue("mode");
if(this.currSubtaskID==this.titletaskId["Finish"] && !isPefInstalled && !this.isUsbCapable){
this.currSubtaskID =this.titletaskId["IP Address Pools"];
}else {
this.currSubtaskID--;
}
}else if(tasks && tasks[0] && tasks[0].tagName=="config_ap"){
var ctrl_mode = SetupWizard.getDataValue("mode");
if(ctrl_mode == 'local' && this.currSubtaskID ==this.titletaskId["Finish"]){
this.currSubtaskID =this.titletaskId["AP Whitelist"];
}else
this.currSubtaskID--;
}else if(tasks && tasks[0] && tasks[0].tagName=="config_wiredlan" ){
var wiredlanflow = new wzWiredlanFlow();
var asreq = wiredlanflow.getAsReq();
var cpreq = wiredlanflow.getCpReq();
var rolereq = wiredlanflow.getRoleReq();
if(this.currSubtaskID == this.titletaskId["Role Assignment"] && cpreq[0] == wiredlanflow.NOT_REQUIRED && asreq==wiredlanflow.REQUIRED){
this.currSubtaskID = this.titletaskId['Authentication'];
}else if(this.currSubtaskID==this.titletaskId["Role Assignment"] && asreq==wiredlanflow.NOT_REQUIRED){
this.currSubtaskID =this.titletaskId["Access Control"];
}else if(this.finishBack==true){
if(!isPefInstalled){
if(asreq == wiredlanflow.FINISH || asreq==wiredlanflow.NOT_REQUIRED)
this.currSubtaskID = this.titletaskId["Access Control"] ;
else if ( cpreq[0] == wiredlanflow.USER_INPUT)
this.currSubtaskID=this.titletaskId["Captive Portal"];
}
else if (isPefInstalled && rolereq == wiredlanflow.NOT_REQUIRED){
this.currSubtaskID = this.titletaskId["Access Control"];
}
this.finishBack=false;
}else if(this.currSubtaskID == this.titletaskId["Finish"]) {
if(!isPefInstalled){
if(asreq == wiredlanflow.FINISH || asreq==wiredlanflow.NOT_REQUIRED)
this.currSubtaskID = this.titletaskId["Access Control"] ;
else if ( cpreq[0] == wiredlanflow.USER_INPUT)
this.currSubtaskID=this.titletaskId["Captive Portal"];
}else if (isPefInstalled && rolereq == wiredlanflow.NOT_REQUIRED){
this.currSubtaskID = this.titletaskId["Access Control"];
}else
this.currSubtaskID--;
}else
this.currSubtaskID--;
}else if (tasks && tasks[0] && tasks[0].tagName=="config_wlan" ) {
if (this.currRowIndex==-1) {
this.currSubtaskID=0;
}else if(this.currSubtaskID == this.titletaskId['Authentication Server']) {
var cpReqCode = wzWlanFlow.getCpReq();
if(cpReqCode[2] == wzWlanFlow.FWD_BRIDGE){
if(asReqCode == wzWlanFlow.REQUIRED)
this.currSubtaskID= this.titletaskId['Authentication and Encryption'];
else
this.currSubtaskID--;
}
if(cpReqCode[0] == wzWlanFlow.NOT_REQUIRED) {
this.wlan["Captive Portal"] = "";
this.currSubtaskID = this.titletaskId ['Authentication and Encryption'];
} else {
this.currSubtaskID--;
}
} else if( this.titletaskId['Role Assignment'] == this.currSubtaskID) {
var cpReqCode = wzWlanFlow.getCpReq();
var asReqCode = wzWlanFlow.getAsReq();
if(cpReqCode[0] == wzWlanFlow.NOT_REQUIRED && cpReqCode[2] == wzWlanFlow.FWD_BRIDGE){
this.currSubtaskID = this.titletaskId ['Authentication and Encryption'];
}else if(asReqCode == wzWlanFlow.NOT_REQUIRED) {
if(cpReqCode[0] == wzWlanFlow.NOT_REQUIRED) {
this.currSubtaskID = this.titletaskId ['Authentication and Encryption'];
this.wlan["Captive Portal"] = "";
} else {
this.currSubtaskID = this.titletaskId['Captive Portal'];
}
} else if(asReqCode == wzWlanFlow.USER_INPUT) {
if(cpReqCode[0] == wzWlanFlow.NOT_REQUIRED) {
this.currSubtaskID = this.titletaskId ['Authentication and Encryption'];
this.wlan["Authentication Server"] = "";
} else if(cpReqCode[0] == wzWlanFlow.USER_INPUT ||
cpReqCode[0] == wzWlanFlow.REQUIRED) {
if(wzWlanFlow.cp_enabled) {
this.currSubtaskID-=1;
this.wlan["Authentication Server"] = "";
} else {
this.currSubtaskID = this.titletaskId['Captive Portal'];
}
}
} else {
this.currSubtaskID-=1;
}
}else if (this.titletaskId['WLAN Configured'] == this.currSubtaskID) {
var cpReqCode = wzWlanFlow.getCpReq();
var asReqCode = wzWlanFlow.getAsReq();
if(!isPefInstalled) {
if(cpReqCode[0] == wzWlanFlow.NOT_REQUIRED && cpReqCode[2] == wzWlanFlow.FWD_BRIDGE){
this.currSubtaskID = this.titletaskId ['Authentication and Encryption'];
}else if(asReqCode == wzWlanFlow.NOT_REQUIRED ||
asReqCode == wzWlanFlow.USER_INPUT) {
if(cpReqCode[0] == wzWlanFlow.NOT_REQUIRED) {
this.currSubtaskID = this.titletaskId ['Authentication and Encryption'];
this.wlan["Captive Portal"] = "";
this.wlan["Authentication Server"] = "";
this.wlan["Role Assignment"]="";
} else if(cpReqCode[0] == wzWlanFlow.USER_INPUT) {
if(wzWlanFlow.cp_enabled) {
this.currSubtaskID = this.titletaskId['Authentication Server'];
this.wlan["Authentication Server"] = "";
} else
this.currSubtaskID=this.titletaskId['Captive Portal']
} else if(cpReqCode[0] == wzWlanFlow.REQUIRED) {
this.currSubtaskID=this.titletaskId['Captive Portal']
this.wlan["Captive Portal"] = "";
}
} else if(asReqCode == wzWlanFlow.REQUIRED) {
this.currSubtaskID = this.titletaskId['Authentication Server'];
this.wlan["Authentication Server"] = "";
} else {
this.currSubtaskID=this.titletaskId['Captive Portal'];
}
}else
this.currSubtaskID--;
} else {
this.currSubtaskID--;
}
} else if (tasks && tasks[0] && tasks[0].tagName=="config_raps" && this.currSubtaskID==(this.subtaskList.length-1) ) {
var cfgrap = SetupWizard.getDataNode("config_rap");
var i = 0;
var provnow= null;
var groupname= null;
var found = false;
while(nvp = SetupWizard.getRowDataValue(i++, "raps", cfgrap)) {
for(keys in nvp) {
if(keys == "prov_now") {
provnow=nvp[keys]
}
if(keys == "groupname") {
groupname=nvp[keys]
}
}
if (provnow!=null && groupname!=null) {
if (groupname==this.currentGroup) {
if (provnow=="false") {
this.currSubtaskID=0;
found=true;
break;
}
}
}
}
if (!found) {
this.currSubtaskID--;
}
}else if(tasks && tasks[0] && tasks[0].tagName=="config_apgroup" ) {
var isPefInstalled = this.isLicInstalled("Policy Enforcement Firewall");
var jumpIx=-1, currSubtaskName="";
var sfnd = SetupWizard.getDataNode("controller_mode", SDModel.workflowNode);
currSubtaskName = this.getCurrSubtaskNameById(this.currSubtaskID);
if(this.deploy == "default") {
if(currSubtaskName == "group_finish") {
if((this.getDataValue("mode", sfnd) == "standalone")) {
jumpIx = this.getCurrSubtaskIdByName("grp_config");
} else {
jumpIx = this.getCurrSubtaskIdByName("grp_controller");
}
if(jumpIx >= 0) {
this.currSubtaskID = jumpIx;
} else {
this.currSubtaskID--;
}
} else {
this.currSubtaskID--;
}
} else {
if(currSubtaskName == "grp_dns") {
if(isPefInstalled) {
jumpIx = this.getCurrSubtaskIdByName("grp_dhcp");
} else {
if(this.getDataValue("mode") == "standalone") {
jumpIx = this.getCurrSubtaskIdByName("grp_config");
} else {
jumpIx = this.getCurrSubtaskIdByName("grp_controller");
}
}
if(jumpIx >= 0) {
this.currSubtaskID = jumpIx;
} else {
this.currSubtaskID--;
}
} else if(currSubtaskName == "grp_dhcp") {
if(this.getDataValue("mode") == "standalone") {
jumpIx = this.getCurrSubtaskIdByName("grp_config");
} else {
jumpIx = this.getCurrSubtaskIdByName("grp_controller");
}
if(jumpIx >= 0) {
this.currSubtaskID = jumpIx;
} else {
this.currSubtaskID--;
}
} else{
this.currSubtaskID--;
}
}
}else if(tasks && tasks[0] && tasks[0].tagName=="config_airwave" ) {
if(SetupWizard.getDataValue("airwave_connect") == 'No'){
this.currSubtaskID = this.titletaskId["Settings"] ;
}else
this.currSubtaskID--;
}
else {
this.currSubtaskID--;
}
}
break;
case "LOOP":
var tagname = this.subtaskTagname.parentNode.parentNode.tagName;
if(tagname == "config_wiredlan") {
this.currSubtaskID = 0;
this.currRowIndex = -1;
this.completedSubTaskID = 0;
} else if (tagname == "config_wlan" || tagname == "config_raps"){
this.currTaskID = this.titletabId["config_apgroup"];
this.currSubtaskID = 0;
this.currRowIndex = -1;
this.completedSubTaskID = 0;
}
this.run_command = false;
break;
case "WLANLOOP":
this.currSubtaskID = 0;
this.currRowIndex = -1;
this.completedSubTaskID = 0;
this.final_finish="";
this.run_command = false;
break;
case "BYPASS":
var tagname = this.subtaskTagname.parentNode.parentNode.tagName;
if(tagname == "config_wlan") {
this.currTaskID = (this.menuData.length - 1);
if(!isfactoryDefault)
this.currSubtaskID = this.subtaskList.length-1;
}
if(tagname == "config_rnprofile"){
this.currTaskID = (this.menuData.length);
if(!isfactoryDefault)
this.currTaskID = 1;
}
break;
case  "NEXT" :
this.subtaskpanel.style.overflowX = 'hidden';
this.subtaskpanel.style.overflowY = 'hidden';
var isPefInstalled = this.isLicInstalled("Policy Enforcement Firewall")
var title = WebUtil.getChildNodes(this.subtaskList[i])[0].getAttribute("title");
if(this.currTaskID == this.titletabId['config_wlan']){
var wlanlength = 1;
for(key in this.wlan){
wlanlength++
}
if(this.subtaskList.length == wlanlength ){
this.wlan[title] =this.currPanelFunc.summary();
var str ="WLAN "+this.count;
this.arraysummary[str]= this.wlan;
this.count++;
this.wlan=new Array();
}else
this.wlan[title] =this.currPanelFunc.summary();
}
else {
this.arraysummary[title]=this.currPanelFunc.summary();
}
if (this.currSubtaskID == (this.subtaskList.length -1)) {
if (this.currTaskID < (this.menuData.length-1)) {
this.currTaskID++;
}
this.currSubtaskID = 0;
this.completedSubTaskID = 0;
} else {
var tasks=WebUtil.getChildNodes(this.menuData[this.currTaskID]);
if(tasks && tasks[0] && tasks[0].tagName=="config_controller" ){
if(this.currSubtaskID==this.titletaskId["Connectivity"] && !isPefInstalled && !this.isUsbCapable){
this.currSubtaskID =this.titletaskId["Ports"];
}else {
this.currSubtaskID++;
}
}else if(tasks && tasks[0] && tasks[0].tagName=="config_rap_controller" ){
if(this.currSubtaskID==this.titletaskId["IP Address Pools"] && !isPefInstalled && !this.isUsbCapable){
this.currSubtaskID =this.titletaskId["Finish"];
}else {
this.currSubtaskID++;
}
}else if(tasks && tasks[0] && tasks[0].tagName=="config_wiredlan" ){
var wiredlanflow = new wzWiredlanFlow();
var asreq = wiredlanflow.getAsReq();
var cpreq = wiredlanflow.getCpReq();
var rolereq = wiredlanflow.getRoleReq();
if(this.currSubtaskID==this.titletaskId["Access Control"] && asreq==wiredlanflow.NOT_REQUIRED){
if(isPefInstalled && rolereq == wiredlanflow.REQUIRED)
this.currSubtaskID =this.titletaskId["Role Assignment"];
else
this.currSubtaskID = this.titletaskId["Finish"] ;
}else if(this.currSubtaskID == this.titletaskId["Access Control"] && asreq == wiredlanflow.FINISH) {
this.currSubtaskID = this.titletaskId["Finish"] ;
}else if(this.currSubtaskID == this.titletaskId["Authentication"] && cpreq[0] == wiredlanflow.NOT_REQUIRED){
if(isPefInstalled )
this.currSubtaskID = this.titletaskId['Role Assignment'];
else
this.currSubtaskID = this.titletaskId["Finish"] ;
}else{
this.currSubtaskID++;
}
}else if (tasks && tasks[0] && tasks[0].tagName=="config_wlan" ) {
if (this.currSubtaskID >0 && this.currRowIndex==-1) {
this.currSubtaskID=(this.subtaskList.length-1);
}else if (this.titletaskId ['Authentication and Encryption'] == this.currSubtaskID){
var cpReqCode = wzWlanFlow.getCpReq();
var asReqCode = wzWlanFlow.getAsReq();
if(cpReqCode[0] == wzWlanFlow.NOT_REQUIRED) {
this.wlan["Captive Portal"] = "Disabled.";
if(asReqCode == wzWlanFlow.REQUIRED) {
this.currSubtaskID = this.titletaskId['Authentication Server'];
} else if(isPefInstalled ) {
this.currSubtaskID = this.titletaskId['Role Assignment'];
} else {
this.wlan["Authentication Server"] = "N/A";
this.wlan["Role Assignment"]="Disabled. No License";
this.currSubtaskID = this.titletaskId['WLAN Configured'];
}
} else {
this.currSubtaskID++;
}
}else if (this.titletaskId ['Captive Portal'] == this.currSubtaskID){
var cpReqCode = wzWlanFlow.getCpReq();
var asReqCode = wzWlanFlow.getAsReq();
var wlan = this.getRowData(this.currRowIndex, "wlans");
var cpnode = this.getDataNode("captive_portal", wlan)
var enable = this.getDataValue("enable", cpnode);
if(asReqCode == wzWlanFlow.NOT_REQUIRED) {
if(isPefInstalled ) {
this.currSubtaskID = this.titletaskId['Role Assignment'];
} else {
this.currSubtaskID = this.titletaskId['WLAN Configured'];
}
} else if(asReqCode == wzWlanFlow.USER_INPUT) {
if(enable == "false") {
this.wlan["Authentication Server"] = "N/A";
if(isPefInstalled ) {
this.currSubtaskID = this.titletaskId['Role Assignment'];
} else {
this.wlan["Role Assignment"]="Disabled. No License";
this.currSubtaskID = this.titletaskId['WLAN Configured'];
}
} else {
this.currSubtaskID++;
}
} else {
this.currSubtaskID++;
}
}else if (this.titletaskId ['Authentication Server'] == this.currSubtaskID){
if(!isPefInstalled) {
this.wlan["Role Assignment"]="Disabled. No License";
this.currSubtaskID = this.titletaskId['WLAN Configured'];
} else
this.currSubtaskID++;
} else {
this.currSubtaskID++;
}
} else if (tasks && tasks[0] && tasks[0].tagName=="config_raps" && this.currSubtaskID==0 ) {
var cfgrap = SetupWizard.getDataNode("config_rap");
var i = 0;
var provnow= null;
var groupname= null;
var found = false;
while(nvp = SetupWizard.getRowDataValue(i++, "raps", cfgrap)) {
for(keys in nvp) {
if(keys == "prov_now") {
provnow=nvp[keys]
}
if(keys == "groupname") {
groupname=nvp[keys]
}
}
if (provnow!=null && groupname!=null) {
if (groupname==this.currentGroup) {
if (provnow=="false") {
this.currSubtaskID=(this.subtaskList.length-1);
found=true;
break;
}
}
}
}
if (!found) {
this.currSubtaskID++;
}
}else if(tasks && tasks[0] && tasks[0].tagName=="config_apgroup" ) {
var isPefInstalled = this.isLicInstalled("Policy Enforcement Firewall");
var jumpIx=-1, currSubtaskName="";
var sfnd = SetupWizard.getDataNode("controller_mode", SDModel.workflowNode);
currSubtaskName = this.getCurrSubtaskNameById(this.currSubtaskID);
if(currSubtaskName == "grp_config" &&((this.getDataValue("mode", sfnd) == "standalone"))){
if(this.deploy == "default") {
jumpIx = this.getCurrSubtaskIdByName("group_finish");
} else {
if(isPefInstalled) {
jumpIx = this.getCurrSubtaskIdByName("grp_dhcp");
} else {
jumpIx = this.getCurrSubtaskIdByName("grp_dns");
}
}
if(jumpIx >= 0) {
this.currSubtaskID = jumpIx;
} else {
this.currSubtaskID++;
}
} else if(currSubtaskName == "grp_controller") {
if(this.deploy == "default") {
jumpIx = this.getCurrSubtaskIdByName("group_finish");
} else {
if(isPefInstalled) {
jumpIx = this.getCurrSubtaskIdByName("grp_dhcp");
} else {
jumpIx = this.getCurrSubtaskIdByName("grp_dns");
}
}
if(jumpIx >= 0) {
this.currSubtaskID = jumpIx;
} else {
this.currSubtaskID++;
}
} else{
this.currSubtaskID++;
}
}else if(tasks && tasks[0] && tasks[0].tagName=="config_ap"){
var ctrl_mode = SetupWizard.getDataValue("mode");
if(ctrl_mode == 'local' && this.currSubtaskID == this.titletaskId["AP Whitelist"]){
this.currSubtaskID =this.titletaskId["Finish"];
}else
this.currSubtaskID++;
}
else if(tasks && tasks[0] && tasks[0].tagName=="config_airwave" ) {
if(SetupWizard.getDataValue("airwave_connect") == 'No'){
this.currSubtaskID = this.titletaskId["Finish"] ;
}else
this.currSubtaskID++;
}
else {
this.currSubtaskID++;
}
}
this.run_command = false;
break;
case  "CANCEL" :
document.getElementById('welcomeRow').style.display='block';
document.getElementById('wizardRow').style.display='none';
document.getElementById('taskpanel_row').style.display='none';
this.welcome_page();
break;
case  "CONTINUE" :
this.currTaskID++;
this.currSubtaskID = 1;
break;
case  "FINISH" :
if(this.run_command == false){
if(this.count != 1)
this.arraysummary["WLAN "+this.count++]= this.wlan;
else{
for (key in this.wlan)
this.arraysummary[key]= this.wlan[key];
}
this.final_finish =  eval("new final_finish()");
var vm = this.getMainPanel();
vm.innerHTML = this.final_finish.init();
vm.innerHTML += this.getFooterSummary();
if(!isfactoryDefault)
vm.innerHTML += "<p style='display:none' id='closeMsgId'>&nbsp;<img src='/images/wizard-finish-arrow.gif'/> To return to the Configuration tab, click the <b> Close </b> button below.</p>";
vm.innerHTML +="<div id='status_box'></div>";
this.finishBack=true;
this.navpanel = document.getElementById("navpanel");
this.navpanel.innerHTML = this.loadNavPanel();
if (!isfactoryDefault) {
document.getElementById('taskpanel_row').style.display='';
document.getElementById('init_ff_page').style.height='5';
if(SDModel.vp_changes["vlan_flags"] || SDModel.vp_changes["port_flags"]) {
this.warnmsg(this.getVlanPortChangeMsg());
} else if(SDModel.vp_changes["role_flags"]) {
this.warnmsg(this.getSwRoleChangeMsg());
} else if(SDModel.vp_changes["controller_ip_flags"]) {
this.warnmsg(this.getSwIpAddrChangeMsg());
}
}
$('#fsummary').css('height', $.browser.mozilla ? '300px' : '350px');
if(isfactoryDefault) {
$('#fsummary').css('height', '200px');
}
}
else {
if(!this.isFinishClicked) {
this.updateScreen(1);
var bottom_nav = document.getElementById('bottom_nav');
bottom_nav.style.display='none';
setTimeout("SetupWizard.runActCommand()", 2000);
} else {
var cMsg = "";
if(this.isErrorReturned) {
if(!confirm("Internal error occurred while applying configuration.\nPlease reboot the box and re-start the Setup Wizard, Do you want to reboot now?")) return;
var xDoc = WebUtil.execXml(CommandBuilder.saveUpdateReboot+"?rb=yes");
} else {
alert("Configuration is applied successfully and "+WebUtil.switchKeyword+" is rebooting.");
return;
}
}
}
break;
}
if(navType != "FINISH"){
this.load();
}
}
this.updateScreen = function(mode, errmsg) {
var init_ff_page = document.getElementById("init_ff_page");
var title_vm = document.getElementById("status_box");
var wzph_vm  = document.getElementById("ff_header_title");
var fsummary = document.getElementById("fsummary");
var str = "";
if(init_ff_page) init_ff_page.style.height = "7px";
if(mode == 1) {
if(fsummary) {
fsummary.style.display = "none";
}
WebUtil.show('finishMsgId', false);
WebUtil.show('fsummary', false);
WebUtil.show('summaryfooter', false);
WebUtil.show('header_txt', false);
WebUtil.show('finishbullets', false);
WebUtil.show('additionalSetting', false);
WebUtil.show('noteSnmp', false);
if(wzph_vm) {
if (!isfactoryDefault && this.subtaskTagname.tagName=="install_license_finish") {
str = this.getMenuValue("final_finish_top_rbprogress", this.menuXMLDoc);
} else {
str = this.getMenuValue("final_finish_top_progress", this.menuXMLDoc);
}
wzph_vm.innerHTML = str;
}
if(title_vm) {
str = "<td colspan='5'>";
str += "<table class='progressstatusbox' cellpadding='0' cellspacing='0'><tbody>";
if (!isfactoryDefault && this.subtaskTagname.tagName=="install_license_finish") {
str += "<th>"+this.getMenuValue("final_finish_top_title_rbprogress", this.menuXMLDoc)+"</th>";
str += "<tr><td>"+this.getMenuValue("final_finish_top_content_rbprogress", this.menuXMLDoc)+"</td></tr>";
} else {
str += "<th>"+this.getMenuValue("final_finish_top_title_progress", this.menuXMLDoc)+"</th>";
str += "<tr><td>"+this.getMenuValue("final_finish_top_content_progress", this.menuXMLDoc)+"</td></tr>";
}
str += "<tr><td><img src='"+this.getMenuValue("final_finish_top_img_progress", this.menuXMLDoc)+"' border='0' /></td></tr>";
str += "<tr><td>&nbsp;</td></tr>";
str += "</tbody></table>";
str += "</td>";
title_vm.innerHTML = str;
}
} else if(mode == 2) {
if(wzph_vm) {
if(isfactoryDefault) {
str = this.getMenuValue("final_finish_top_post", this.menuXMLDoc);
} else {
str = this.getMenuValue("final_rfinish_top_post", this.menuXMLDoc);
}
wzph_vm.innerHTML = str;
}
if(title_vm) {
str = "<td colspan='5'>";
if(this.deploy == "branch") {
str += "<table class='post_status_box' cellpadding='0' cellspacing='0'><tbody>";
str += "<th>Configuration Successful</th>";
str += this.getMenuValue("boc_final_finish_bottom_post", this.menuXMLDoc);
str += "</tbody></table>";
} else if(isfactoryDefault) {
str += "<table class='post_status_box' cellpadding='0' cellspacing='0'><tbody>";
str += "<th>Configuration Successful</th>";
str += this.getMenuValue("final_finish_bottom_post", this.menuXMLDoc);
str += "</tbody></table>";
} else {
str += "&nbsp;";
if (this.currPanelFunc.rebootNeeded) {
str += "<table class='progressstatusbox' cellpadding='0' cellspacing='0'><tbody>";
str += "<th>"+this.getMenuValue("final_finish_top_title_rbprogress", this.menuXMLDoc)+"</th>";
str += "<tr><td>"+this.getMenuValue("final_finish_top_content_rbcprogress", this.menuXMLDoc)+"</td></tr>";
str += "<tr><td><img src='"+this.getMenuValue("final_finish_top_img_progress", this.menuXMLDoc)+"' border='0' /></td></tr>";
str += "<tr><td>&nbsp;</td></tr>";
str += "</tbody></table>";
}
}
str += "</td>";
title_vm.innerHTML = str;
if(isfactoryDefault) {
var vlan1 = this.getRowDataValue(0, "vlans");
var vlan1span = document.getElementById("vlan1ipaddr");
if(vlan1span) vlan1span.innerHTML = "2. Go to https://"+vlan1["vlan_ipaddress"];
} else {
if (!this.currPanelFunc.rebootNeeded) {
var bottom_nav = document.getElementById('bottom_nav');
bottom_nav.style.display='';
if(!isfactoryDefault) {
this.loadCloseButton();
} else {
this.loadFinalNavPanel();
}
} else {
return;
}
}
}
if(fsummary) {
fsummary.style.display = "none";
}
var fresults = document.getElementById("fresults");
var finishbullets = document.getElementById("finishbullets");
if(fresults) {
if(finishbullets)
finishbullets.style.display='none';
fresults.style.display = "";
fresults.innerHTML = " <br /> <img src='/images/wizard-green-checkmark.gif'/> Configuration pushed successfully <br/><br/>";
}
this.postWzFlag = true;
} else if(mode == 3) {
if(wzph_vm) {
str = this.getMenuValue("final_finish_top_error", this.menuXMLDoc);
wzph_vm.innerHTML = str;
}
if(title_vm) {
str = "<td colspan='5'>";
str += "<table class='progressstatusboxerror' cellpadding='0' cellspacing='0'><tbody>";
str += "<th colspan='2'>"+this.getMenuValue("final_finish_bottom_title_error", this.menuXMLDoc)+"</th>";
str += "<tr><td><img src='/images/error-icon-large.gif'/></td><td valign='middle'>"+unescape(errmsg)+"</td></tr>";
str += "<tr><td>&nbsp;</td></tr>";
str += "</tbody></table>";
str += "</td>";
title_vm.innerHTML = str;
var fresults = document.getElementById("fresults");
if(fresults) {
var finishbullets = document.getElementById("finishbullets");
if (finishbullets)
finishbullets.style.display='none';
fresults.style.display = "";
fresults.innerHTML = "<br /> <img src='/images/error-icon-small.gif'/>&nbsp;" + unescape(errmsg) + "<br/><br/>";
title_vm.innerHTML = "";
}
if (!isfactoryDefault) {
var bottom_nav = document.getElementById('bottom_nav');
bottom_nav.style.display='';
if(this.en_task_list["config_controller"])
this.loadCloseButton();
else if(this.en_task_list["config_rnprofile"] && this.en_task_list["config_rnpnodes"])
this.loadCloseButton();
else
this.loadFinalNavPanel();
}
}
this.postWzFlag = true;
}
if(mode == 2  || mode == 3) {
if(fsummary) {
fsummary.style.display = "none";
}
if(this.en_task_list["config_controller"]) {
var controller_name = SetupWizard.getDataValue('name');
var saucetxt = "<span class='saucetxt' style='color:2222cc'>" + controller_name + "</span>";
var _ospan = "Configuration of " + saucetxt + " is Complete";
this.setMainHeader(_ospan);
}
if(this.en_task_list["config_airwave"]) {
var _ospan = "Configuration for "+WebUtil.airWaveName+" Wizard is Complete";
this.setMainHeader(_ospan);
}
WebUtil.show('closeMsgId', true);
var summaryfooter = document.getElementById("summaryfooter");
var header_txt = document.getElementById("header_txt");
if(header_txt) {
header_txt.style.display = "";
var str ="<table border=0 cellspacing=0 cellpadding=0 width=100% >";
str += "<tr  height='19px'><td style='padding-top:6px;'><p id='header_txt'>The settings you specified in this Wizard session have been pushed to the "+this.sw_keyword+". &nbsp;<a href= # OnClick='SetupWizard.onClickTab(\"help\")'>More...</a></p></td></tr><tr><td id='uxTextLabel'>&nbsp;</td></tr></table>";
header_txt.innerHTML = str;
}
var headerText = document.getElementById("headerText");
if(headerText) {
headerText.innerHTML = "<b> Commands that were pushed </b> ";
}
if(summaryfooter) {
summaryfooter.style.display = "";
document.getElementById("saveconfMsg").style.display = "";
var pushCommands = document.getElementById("pushCommands");
if(pushCommands)
pushCommands.innerHTML = " Commands that were pushed ";
}
}
}
this.loadCloseButton = function() {
var buffer="";
buffer+="<table border=0 cellspacing=0 cellpadding=0 width=100% height='100%'>";
buffer += "<tr valign='middle'>";
buffer += "<td align=left class='dot-top-border'><div id='errormsg'></div></td>";
buffer += "<td align=right class='dot-top-border' style='padding-right:13px;padding-bottom:13px;padding-top:8px'>";
buffer += "<a  href='#' class='close' onClick=\"SetupWizard.chknavigate('EXIT')\" />"
buffer += "</td> </tr>";
buffer += "</table>";
var navpanel = document.getElementById("navpanel");
navpanel.innerHTML = buffer;
}
this.postSubmitHandler = function(msg) {
if(!msg || msg.length == 0) {
this.updateScreen(2);
} else {
this.cmd_counter = unescape(msg).split('#')[0];
this.updateScreen(3, unescape(msg).split('#')[2]);
}
}
this.postEmptySubmitHandler = function (msg) {
}
this.isControllerFinishRebooting = function(counter) {
var __max_count = 100;
counter = counter ? counter : 0;
var xmlHttp = JsxwXmlRpc.createXMLHttpRequest();
xmlHttp.onreadystatechange = function() {
if(xmlHttp.readyState == 4) {
if(xmlHttp.status == 200) {
SetupWizard.postWzFlag = true;
}
}
}
if(!this.postWzFlag && counter < __max_count) {
xmlHttp.open("HEAD", "/screens/wms/wms.login", true);
xmlHttp.send(null);
setTimeout("SetupWizard.isControllerFinishRebooting("+(counter+1)+")", 5000);
}
if (this.postWzFlag) {
setTimeout("window.location = '/screens/wms/wms.login'", 2000);
}
}
this.isControllerRebooting = function() {
if(!this.postWzFlag) {
var xmlHttp = JsxwXmlRpc.createXMLHttpRequest();
try {
xmlHttp.open("HEAD", "/images/arubalogo.gif", false);
xmlHttp.send(null);
} catch(e) {
this.postSubmitHandler();
}
}
}
this.runActCommand = function (){
this.isFinishClicked = true;
if (!isfactoryDefault && this.subtaskTagname.tagName=="install_license_finish") {
CommandBuilder.rebootNow();
} else {
CommandBuilder.send();
}
if (!isfactoryDefault && this.currPanelFunc.rebootNeeded) {
setTimeout("SetupWizard.isControllerFinishRebooting()", 45000);
} else {
setTimeout("SetupWizard.isControllerRebooting()", 45000);
}
}
this.setDataValue = function (tagname,value,node, updateflag){
SDModel.setDataValue(tagname,""+value,node, updateflag);
}
this.getTypeDefNode = function (tagname){
return SDModel.getTypeDefNode(tagname);
}
this.getDataSrcNode = function (tagname){
return SDModel.getDataSrcNode(tagname);
}
this.getDataNode = function (tagname, node){
return SDModel.getDataNode(tagname, node);
}
this.addRowNode = function(tagname, node) {
SDModel.addRowNode(tagname, node);
}
this.getRowIdx = function(in_str, s_key, tagname, rownode) {
return SDModel.getRowIdx(in_str, s_key, tagname, rownode);
}
this.getDataValue = function (tagname, node){
return SDModel.getDataValue(tagname, node);
}
this.getMenuValue = function (tagname, tagnode){
if (tagnode==null)
tagnode=this.subtaskTagname;
var node = WebUtil.getChildNodes(tagnode);
if (node) {
for(var i=0; i<node.length; i++) {
if(node[i].tagName == tagname)
return (node[i].hasChildNodes()?node[i].firstChild.nodeValue:"");
}
}
node = tagnode.getElementsByTagName(tagname)[0];
if (node) {
return (node.hasChildNodes()?node.firstChild.nodeValue:"");
}
return null;
}
this.setRowDataValue = function (idx, tagname, nvp, nd, updateflag) {
return SDModel.setRowDataValue(idx, tagname, nvp, nd, updateflag);
}
this.setRowDataValue1 = function ( nvp,i,vlan_rows_arr) {
return SDModel.setRowDataValue1(nvp, i,vlan_rows_arr);
}
this.cloneRowDataValue = function(cpidx, tagname, nvp, nd, updateflag){
return SDModel.cloneRowDataValue(cpidx, tagname, nvp, nd, updateflag);
}
this.removeRowData = function (idx, tagname, nd) {
return SDModel.removeRowData(idx, tagname, nd);
}
this.removeRow= function(idx,parenttagname){
return SDModel.removeRow(idx,parenttagname);
}
this.setLevelDataValue = function(idx,secure_level, nvp){
return SDModel.setLevelDataValue(idx, secure_level, nvp)
}
this.getRowData = function (idx, tagname, nd) {
return SDModel.getRowData(idx, tagname, nd);
}
this.getRowDataValue = function (idx, tagname, nd) {
return SDModel.getRowDataValue(idx, tagname, nd);
}
this.syncVlanData = function (c,v) {
return SDModel.syncVlanData(c,v);
}
this.getUpdatedVlanRow = function () {
return SDModel.getUpdatedVlanRow();
}
this.getAttribute= function(attribute,tagname, nd){
return SDModel.getAttrValue(tagname, attribute, nd);
}
this.getMaxSize = function (tagname, nd) {
var val = SDModel.getAttrValue(tagname, "size", nd);
if (val && val.length>0) {
var sarr=val.split("-");
return sarr[sarr.length-1];
}
return null;
}
this.getMinSize = function (tagname, nd) {
var val = SDModel.getAttrValue(tagname, "size", nd);
if (val && val.length>0) {
var sarr=val.split("-");
return sarr[0];
}
return null;
}
this.getValidRange = function (tagname, nd) {
var val = SDModel.getAttrValue(tagname, "range", nd);
if (val && val.length>0) {
var sarr=val.split("-");
if (sarr.length>1) {
return sarr;
}
}
return null;
}
this.recognizeBrowser = function(){
var browserName;
if($.browser.mozilla)
return browserName = "FF";
else if($.browser.msie)
return browserName = "IE";
else if($.browser.opera)
return browserName = "Opera";
else if($.browser.safari)
return browserName = "Safari";
else
return browserName = "Unknown";
}
this.clearerrmsg = function(errelt) {
if(this.lasterrortarget) {
this.lasterrortarget.setAttribute("style", this.lasterrorstyle);
this.lasterrortarget.style.cssText = this.lasterrorstyle;
this.lasterrortarget = null;
}
if(errelt != null)
errelt.innerHTML="";
errelt = document.getElementById("errormsg");
if (errelt != undefined)
errelt.innerHTML="";
errelt = document.getElementById("errormsg_pop");
if (errelt != undefined)
errelt.innerHTML="";
}
this.warnmsg = function(msg, divid, small_icon) {
if(typeof(divid)!=null)
var vm=document.getElementById(divid);
else
var vm=document.getElementById("errormsg_pop");
if(!vm) {
vm=document.getElementById("errormsg");
}
if(!vm) {
return;
}
var img_url = (small_icon == true) ? "gpp_warning-icon.gif" : "warning-icon-large.gif";
vm.innerHTML="<table class='wizard-errorcell' cellspacing=0 cellpadding=0 ><td valign=middle><img src='/images/"+img_url+"'/></td><td valign=middle>&nbsp;" + msg + "</td>";
}
this.removeMainHeader = function () {
$("#main_header").empty();
}
this.setMainHeader = function (content) {
subtask = this.subtaskTagname;
var str = "<table border=0 cellspacing=0 cellpadding=0 width=100% >";
str += "<tr height='40px'><td class='dot-bottom-border' valign='bottom'><H4>";
str +=  content ? content : this.getMenuValue('headerTitle', subtask);
str +=   "</H4></td></tr>";
var el = document.getElementById("main_header");
if(el) el.innerHTML = str;
}
this.errmsg = function (msg, target) {
if(this.lasterrortarget) {
this.lasterrortarget.setAttribute("style", this.lasterrorstyle);
this.lasterrortarget.style.cssText = this.lasterrorstyle;
if(this.lasterrortarget.tagName == 'INPUT')
this.lasterrortarget.select();
}
if(target && target.style) {
this.lasterrortarget = target;
this.lasterrorstyle = target.getAttribute("style");
target.style.cssText = "border:1px solid #b82522;background-color:#fce7e0" + this.lasterrorstyle;
if(this.lasterrortarget.tagName == 'INPUT')
this.lasterrortarget.select();
}
var vm=document.getElementById("errormsg_pop");
if(!vm) {
vm=document.getElementById("errormsg");
}
if(!vm) {
return;
}
vm.innerHTML="<table class='wizard-errorcell' cellspacing=0 cellpadding=0 ><td valign=middle><img src='/images/error-icon-large.gif'/></td><td valign=middle>&nbsp;" + msg + "</td>";
}
this.getHeaderSauce = function(st) {
if(st == null) return;
if(this.headerSauce == null) {
this.headerSauce = [];
}
var _ospan = "<span class='saucetxt' style='color:2222cc'>", _cspan = "</span>";
if(this.currentGroup.length > 20){
var currentApGroup = this.currentGroup.substring(0,20)+"...";
var _grp_str = " Group " + _ospan +" <span title="+ this.currentGroup +">"+currentApGroup+"</span>";
}
else{
var _ospan = "<span class='saucetxt' style='color:2222cc'>", _cspan = "</span>";
var _grp_str = " Group " + _ospan + this.currentGroup;
}
if($.browser.msie == true) {
_grp_str += "&nbsp;";
}
_grp_str += _cspan;
this.headerSauce["headerTitle"] = this.getMenuValue("headerTitle", st);
switch(st.parentNode.parentNode.tagName) {
case "config_apgroup":
this.headerSauce["sauce"] = " for" + _grp_str;
break;
case "config_wiredlan":
case "config_raps":
this.headerSauce["sauce"] = "&nbsp;in" + _grp_str;
break;
case "config_wlan":
var _wlan = SetupWizard.getDataValue("ssid",
SetupWizard.getRowData(SetupWizard.currRowIndex, "wlans"));
var str = this.subtaskTagname.tagName == 'config_WLAN_finish' ?  "of " :  "for ";
this.headerSauce["sauce"] =  str + _ospan + _wlan + _cspan + " in" + _grp_str;
break;
case "config_controller":
var controller_name = SetupWizard.getDataValue('name');
var str = "";
str += this.subtaskTagname.tagName == 'config_controller_finish' ?  " to " :  " for ";
this.headerSauce["sauce"] =  str + _ospan + controller_name + _cspan;
break;
case "config_rnprofile":
this.headerSauce["sauce"] =  _ospan+grpGlobalArr[0];
break;
case "config_rnpnodes":
this.headerSauce["sauce"] =  _ospan+grpGlobalArr[0];
break;
case "install_licence":
default:
this.headerSauce["sauce"] = "";
break;
}
}
this.putSauceOnHeader = function() {
if(this.headerSauce == null) {
this.getHeaderSauce();
}
var _spnd = null, _spid = "header_formula";
if((_spnd = document.getElementById(_spid)) != null) {
_spnd.innerHTML = this.headerSauce["sauce"];
_spnd.style.display = "inline";
}
}
this.getHeader = function () {
subtask= this.subtaskTagname;
this.getHeaderSauce(subtask);
var headText = "";
if(isfactoryDefault){
headText = (this.getMenuValue('headerText', subtask)).replace('Specify the name, timezone','Specify the name, country code, timezone');
}else{
headText = (this.getMenuValue('headerText', subtask));
}
var str ="<table border=0 cellspacing=0 cellpadding=0 width=100% >";
str += "<tr  height='19px'><td style='padding-top:2px;'><p id='header_txt'>"+headText.replace('Controller',WebUtil.switchKeyword)+"&nbsp;<a href= # OnClick='SetupWizard.onClickTab(\"help\")'>More...</a></p></td></tr><tr><td id='uxTextLabel' class='rowSpacing'></td></tr></table>";
return str;
}
this.startBlock = function (tostart) {
if (this.timerID || tostart)
this.timerID=setTimeout("SetupWizard.startBlock()", 100);
}
this.stopBlock = function() {
clearTimeout(this.timerID);
this.timerID=null;
if (this.timerID)
clearTimeout(this.timerID);
}
this.getAliases = function() {
if(this.aliases != null) {
return this.aliases;
}
this.aliases = new Array();
var xDoc = SDModel.getRawDataByAttrName("cmd", "aliases");
var x_obj = CommandBuilder.parseOutput(xDoc);
this.aliases.push('mswitch');
this.aliases.push('any');
this.aliases.push('user');
for(var i=0;i<x_obj.rows.length;i++) {
this.aliases.push(x_obj.rows[i]['alias'].replace(/"/g,''));
}
return this.aliases;
}
this.displaySummary = function () {
var panel= document.getElementById('panel');
panel.style.backgroundColor='#eff2f4';
var onClickFunc = 'printSelection("cmd_print")';
SetupWizard.setMainHeader();
var str = SetupWizard.getHeader();
str += "<div id='fresults' style='display:none'>  </div>";
str += "<div id='fsummary' style='width: 99%; height:235px;'>";
str += "<div id='cmd_print'>";
str += "<table border=0 cellspacing=0 cellpadding=0 width=100%>";
str += "<tr><td id='fsumtitle'>";
var now = new Date();
var datestr = now.toDateString();
var timestr = now.toLocaleTimeString();
if(this.en_task_list["config_airwave"] == true){
str += WebUtil.airWaveName+" Wizard Configuration Summary </td><td id='fsumdate'>"+timestr + "," +  datestr;
}else if(this.en_task_list["config_rnpnodes"] == true || this.en_task_list["config_rnprofile"] == true){
str += "Remote Node Group Wizard Configuration Summary </td><td id='fsumdate'>"+timestr + "," +  datestr;
}
else
str += "Mobility "+this.sw_keyword+" Configuration Summary </td><td id='fsumdate'>"+timestr + "," +  datestr;
str += "</td> <td id='fsumlogo' align='right'>";
if(!oem_shortname.toLowerCase().match("dell")){
str += "<img src='/images/arubalogo.gif' width='122px' height='28px'/>";
}
str += "</td> </tr>";
str +="<tr><td colspan=3 class='final_finish_header_top_border'>&nbsp;</td></tr>";
str +="<tr valign='top'align ='left'>";
str +="<td colspan=3 class='finalcompletedsubtask' width='32%'>";
str +="<div style='padding-top:5px;float:left'>"+this.getSummary(SetupWizard.currTaskID)+"</div></td>";
str +="</tr>";
str += "</table>";
str += "</div>";
str += "</div>"
str += this.getFooterSummary();
return str;
}
this.getFooterSummary = function() {
var onClickFunc = 'printSelection("fsummary")';
var str = "";
str += "<div id='summaryfooter' class='footerClass'>  <table> <tr> ";
str += " <td> <a href='#' onclick='" + onClickFunc + "'>Printable config summary</a>  </td> ";
str += " <td style='padding-left:32px'>  <a href='#' onclick='printCommands()' id='pushCommands'>Commands to be pushed</a> </td> ";
str += "</tr> </table> "
str += "</div><br />";
str += "<div id='saveconfMsg' class='footerClass' style='display:none'>  <table> <tr> </td></tr> </table> ";
if(this.deploy === "rnprofile")
str += " <td>Change will reboot Branch(s) associated to this profile after the next write mem. Please Click the '\"Save Configuration Button\"' On the Header.</td></tr> </table> ";
str += "</div><br />";
return str;
}
this.getSummary = function(tasknum) {
var subtaskList = SetupWizard.getSubtaskLists(tasknum);
var str="";
for(si=0; si<subtaskList.length; si++) {
var subtaskCnodes = WebUtil.getChildNodes(subtaskList[si]);
str += "<ul style='padding-top:0px;margin:0px;margin-left:25px'>";
for(i=0; i<subtaskCnodes.length; i++) {
if(subtaskCnodes[i].tagName.match("finish")) continue;
var sTitle = subtaskCnodes[i].attributes[0].nodeValue;
var func = eval("new "+subtaskCnodes[i].attributes[1].nodeValue);
if(sTitle.match("Licenses")) {
var newstr ="<div id='licSummTable'></div>";
str += this.layoutsummary(si+1, sTitle, newstr);
} else if(sTitle.match("Ports")) {
var str1 = "<table cellspacing='0' cellpadding='0'>";
str1 += "<tr><td><div id='fePortsGridContainer'></div></td></tr>";
str1 += "<tr><td>&nbsp;</td></tr>";
str1 += "<tr><td><div id='gePortsGridContainer'></div></td></tr>";
str1 += "<tr><td>&nbsp;</td></tr>";
str1 += "</table>";
str += this.layoutsummary(si+1, sTitle, str1);
} else {
str += this.layoutsummary(si+1, sTitle, func.summary());
}
}
str += "</ul>";
}
return str;
}
this.layoutsummary = function (index, sTitle, content) {
var str = "";
if($.browser.msie == true) {
str += "<span style='line-height: 25px;'>";
} else {
str += "<span style='line-height: 20px;'>";
}
if (SetupWizard.deploy == "remote") {
str += "<table cellspaing=0 cellpadding=0><tr valign=top ><td style='width:200px;'>";
str += "<span class='finalcompletedsubtask'><b>";
str += index + ". " + sTitle + "</b></span>";
str += "</td><td>";
str += "<span class='finalsummary'>";
str += content;
str += "</span><br />";
str += "</td></tr><tr><td colspan=2>";
str += "<span class='finalsummary'></span>";
str += "</td></tr></table>";
} else {
str += "<span class='finalcompletedsubtask'><b>";
str += index + ". " + sTitle + "</b></span><br />";
str += "<span class='finalsummary'>";
str += content;
str += "</span><br />";
str += "<span class='finalsummary'></span>";
}
str += "</span>";
return str;
}
this.validatePopup = function(docObj) {
if(docObj) {
if((docObj.style.display == '') || (docObj.style.display == 'block')) {
return false;
}
}
return true;
}
this.validateWarnPopup = function() {
var warningPopup = document.getElementById("warning_popup");
var exit_popup = document.getElementById("exit_popup");
var commands_popup = document.getElementById("commands_popup");
var ssid_vlan_popup = document.getElementById("ssid_vlan_popup");
var valid = true;
valid = this.validatePopup(warningPopup);
if(valid) {
valid = this.validatePopup(exit_popup);
}
if(valid) {
valid = this.validatePopup(commands_popup);
}
if(valid) {
valid = this.validatePopup(ssid_vlan_popup);
}
return valid;
}
this.openWarningPopup = function(errorMsg, headerMsg)  {
var warning_popup = document.getElementById("warning_popup");
var warn_img = document.getElementById("warn_img");
if($.browser.msie == true) {
if(parseFloat($.browser.version) < 10){
$(warning_popup).width(339);
warn_img.style.paddingTop='16px';
}
}
if(warning_popup) {
warning_popup.style.display = '';
}
var headerText = $('#warning_popup #headerText');
var warning_message = document.getElementById("warning_message");
headerText.empty();
if(headerMsg) {
headerText.append("<b>" + headerMsg + "</b>");
}
else {
headerText.append(" <b> Warning </b>");
}
if(warning_message) {
var msg =  "<img src='/images/warning-icon-large.gif'/>&nbsp;" + errorMsg + "<br/><br/>";
warning_message.innerHTML = errorMsg;
}
}
}
var SetupWizard = new Wizard();
function DataModel(){
this.rawdata = new Array();
this.dataXMLDoc = null;
this.typedefNode = null;
this.datasrcNode = null;
this.workflowNode = null;
this.vp_changes = {"vlan_flags":false, "port_flags":false, "role_flags":false,"real_clock_time_flag":false};
this.fips_mode  = WebUtil.getFipsMode();
this.setDataValue = function (tagname,value,node,updateflag){
var elt = this.workflowNode;
var updflag = (updateflag==null)?true:updateflag;
if (node)
elt=node;
elt = elt.getElementsByTagName(tagname);
if(elt && elt.length > 0) {
var eltNew = elt[0];
if (eltNew.hasChildNodes()) {
if (isfactoryDefault || (eltNew.firstChild.nodeValue!=value)) {
eltNew.firstChild.nodeValue = value;
if(updflag)
eltNew.setAttribute("flag", "update");
}
} else {
var telt = this.dataXMLDoc.createTextNode(value)
eltNew.appendChild(telt);
if(updflag)
eltNew.setAttribute("flag", "update");
}
}
}
this.getTypeDefNode = function (tagname){
return this.typedefNode.getElementsByTagName(tagname)[0];
}
this.getDataSrcNode = function (tagname){
return this.datasrcNode.getElementsByTagName(tagname)[0];
}
this.getAllDataValue = function (tagname, node) {
var retlist = new Array();
var elt = null;
if (node) {
elt = node.getElementsByTagName(tagname);
} else {
elt = this.workflowNode.getElementsByTagName(tagname);
}
for (var i=0; i<elt.length; i++) {
if (elt[i] && elt[i].firstChild!=null) {
retlist.push(elt[i].firstChild.nodeValue);
}
}
return retlist;
}
this.getDataNode = function (tagname, node){
if (node)
return node.getElementsByTagName(tagname)[0];
return this.workflowNode.getElementsByTagName(tagname)[0];
}
this.getRowIdx = function(in_str, s_key, tagname, rownode) {
var nvp=new Array(), r_id=0;
if(rownode) {
while((nvp = SetupWizard.getRowDataValue(r_id, tagname, rownode))) {
if(nvp[s_key] == in_str)
return r_id;
else
r_id++;
}
}
return -1;
}
this.getDataValue = function (tagname, node){
var elt = this.getDataNode(tagname, node);
if (elt && elt.firstChild!=null) {
return elt.firstChild.nodeValue;
}
return "";
}
this.getAttrValue = function (tagname, attrname, node){
var plt = this.dataXMLDoc;
if (node)
plt = node;
var elt = plt.getElementsByTagName(tagname)[0];
if (elt!=null) {
return elt.getAttribute(attrname);
}
return null;
}
this.refreshRowDataValue = function(tagname, rowObj, isNewRow) {
var tbl = this.workflowNode.getElementsByTagName(tagname)[0];
if(tbl) {
var rowtype = tbl.getAttribute("rowtype");
if(rowtype) {
var rowtype = this.typedefNode.getElementsByTagName(rowtype)[0];
var rowNodes = this.createRowNodes(rowObj, rowtype);
this.removeChildNodes(tbl);
for(var i=0; i<rowNodes.length; i++) {
tbl.appendChild(rowNodes[i]);
if(isNewRow)
rowNodes[i].setAttribute("flag", "add");
}
}
}
}
this.getDataSrc = function(tagname) {
var childArray = new Array();
var tags = this.datasrcNode.getElementsByTagName(tagname)[0];
if(tags.hasChildNodes()) {
for(var i=0; i<tags.childNodes.length; i++) {
var childnode = tags.childNodes[i];
if(childnode.nodeType == 1)
childArray[childArray.length] = childnode.firstChild.nodeValue;
}
}
return childArray;
}
this.createRowNodes = function(obj, rowtype) {
var tagkey = "";
var newrow = new Array();
for(var i=0; i<obj.row.length; i++) {
var trow = this.dataXMLDoc.createElement("row");
for(var j=0; j<rowtype.childNodes.length; j++) {
var newnode = rowtype.childNodes[j].cloneNode(false);
if(newnode.nodeType == 1) {
if(newnode.getAttribute("type") == "table") {
var mrowtype = this.typedefNode.getElementsByTagName(newnode.getAttribute("rowtype"))[0];
var newtxt = this.createRowNodes(obj.row[i][newnode.tagName], mrowtype);
if(newtxt.length > 0) {
for(var k=0; k<newtxt.length; k++)
newnode.appendChild(newtxt[k]);
}
} else {
var newtxt = this.dataXMLDoc.createTextNode(obj.row[i][newnode.tagName]);
newnode.appendChild(newtxt);
}
}
trow.appendChild(newnode);
}
newrow = newrow.concat(trow);
}
return newrow;
}
this.removeChildNodes = function(parentNode) {
while(parentNode.lastChild)
parentNode.removeChild(parentNode.lastChild)
return ;
}
this.removeRow = function(idx,parenttagname){
var rownode = this.getRowData(idx,parenttagname)
var parentNode= this.getDataNode(parenttagname);
parentNode.removeChild(rownode);
}
this.removeRowData = function (idx, tagname, nd) {
var tbl= this.getDataNode(tagname, nd);
if (tbl==null) return null;
var rowNodes = WebUtil.getChildNodes(tbl);
var rstat = tbl.removeChild(rowNodes[idx]);
return rstat;
}
this.setLevelDataValue = function (idx, secure_level, nvp) {
var auth_tag=this.workflowNode.getElementsByTagName("authentication_encryption")[0];
var internal = auth_tag.getElementsByTagName("internal")[0];
var trow = null;
if (idx<0) {
var level = secure_level
if (level!=null) {
var rowtype=this.typedefNode.getElementsByTagName(level)[0];
var trow =  this.dataXMLDoc.createElement(level);
for (var i=0; i< WebUtil.getChildNodes(rowtype).length; i++) {
if (WebUtil.getChildNodes(rowtype)[i].nodeType == 1){
trow.appendChild(WebUtil.getChildNodes(rowtype)[i].cloneNode(true));
}
}
var level_pre = internal.getElementsByTagName(level)[0]
if(level_pre){
internal.replaceChild(trow,level_pre);
auth_tag.setAttribute("flag", "update");
}
else
internal.appendChild(trow);
auth_tag.setAttribute("flag", "add");
} else {
return;
}
}
for (var key in nvp) {
var elt = trow.getElementsByTagName(key)[0];
if (elt.firstChild==null) {
var node=this.dataXMLDoc.createTextNode(nvp[key]);
elt.appendChild(node);
} else
elt.firstChild.nodeValue=nvp[key];
if (idx>=0)
auth_tag.setAttribute("flag", "update");
}
}
this.addRowNode = function(tagname, node) {
node.setAttribute("flag", "add");
var tbl = this.workflowNode.getElementsByTagName(tagname)[0];
tbl.appendChild(node);
}
this.cloneRowDataValue = function(cpidx, tagname, nvp, nd, updateflag){
var element=this.workflowNode;
var tbl=(nd)?nd.getElementsByTagName(tagname)[0]:element.getElementsByTagName(tagname)[0];
var cpnode = this.getRowData(cpidx, tagname, nd);
var trow = null;
trow =  this.dataXMLDoc.createElement("row");
for (var i=0; i<WebUtil.getChildNodes(cpnode).length; i++) {
trow.appendChild(WebUtil.getChildNodes(cpnode)[i].cloneNode(true));
}
tbl.appendChild(trow);
for (var key in nvp) {
var elt = trow.getElementsByTagName(key)[0];
if (elt.firstChild==null) {
var node=this.dataXMLDoc.createTextNode(nvp[key]);
elt.appendChild(node);
}else{
elt.firstChild.nodeValue=nvp[key];
elt.setAttribute("flag", "add");
}
}
return trow;
}
this.setRowDataValue = function (idx, tagname, nvp, node, updateflag) {
var element=this.workflowNode;
var tbl=(node)?node.getElementsByTagName(tagname)[0]:element.getElementsByTagName(tagname)[0];
var trow = null;
var updflag = (updateflag == null)?true:updateflag;
if (idx<0) {
var rowname=tbl.getAttribute("rowtype") ;
if (rowname!=null) {
var rowtype=this.typedefNode.getElementsByTagName(rowname)[0];
trow =  this.dataXMLDoc.createElement("row");
for (var i=0; i<WebUtil.getChildNodes(rowtype).length; i++) {
trow.appendChild(WebUtil.getChildNodes(rowtype)[i].cloneNode(true));
}
tbl.appendChild(trow);
if(updflag) {
trow.setAttribute("flag", "add");
}
} else {
return null;
}
} else {
trow=WebUtil.getChildNodes(tbl)[idx];
if (nvp==null) {
var cflag=trow.getAttribute("flag");
if (cflag=="add") {
this.removeRowData(idx, tagname, element);
} else {
if(updflag) {
trow.setAttribute("flag", "delete");
}
}
return trow;;
}
}
for (var key in nvp) {
var elt = trow.getElementsByTagName(key)[0];
if (elt.firstChild==null) {
var node=this.dataXMLDoc.createTextNode(nvp[key]);
elt.appendChild(node);
} else {
if(isfactoryDefault || elt.firstChild.nodeValue != nvp[key]) {
elt.firstChild.nodeValue=nvp[key];
if (idx>=0 && updflag)
elt.setAttribute("flag", "update");
}
}
}
return trow;
}
this.getRowData = function (idx, tagname, nd) {
var node=(nd!=null)?nd:this.workflowNode;
var tbl=node.getElementsByTagName(tagname)[0];
if (tbl==null) return null;
var rowNodes = WebUtil.getChildNodes(tbl);
if (idx>=rowNodes.length) return null;
var trow=rowNodes[idx];
return trow;
}
this.getRowDataValueNode = function (trow) {
var nvp=new Array();
var childNodes=WebUtil.getChildNodes(trow);
for (var i=0; i<childNodes.length; i++) {
var cnode=null;
if (cnode=childNodes[i].firstChild)
nvp[cnode.parentNode.tagName]=cnode.nodeValue;
else
nvp[childNodes[i].tagName]="";
}
return nvp;
}
this.getRowDataValue = function (idx, tagname, nd) {
var trow=this.getRowData(idx, tagname, nd);
if (trow==null)
return null;
if (WebUtil.getChildNodes(trow)==null || WebUtil.getChildNodes(trow).length==0) {
return null;
}
return this.getRowDataValueNode(trow);
}
this.syncVlanData = function(c,v){
var chNode = v[c];
var nvp = [];
if(c==0 && isfactoryDefault){
nvp['dflt_namedvlan']	=chNode.getElementsByTagName('dflt_namedvlan')[0].hasChildNodes() ? chNode.getElementsByTagName('dflt_namedvlan')[0].firstChild.nodeValue : "";
nvp['dhcp_def_router']	=chNode.getElementsByTagName('dhcp_def_router')[0].hasChildNodes() ? chNode.getElementsByTagName('dhcp_def_router')[0].firstChild.nodeValue : "";
nvp['dhcp_dns1']		=chNode.getElementsByTagName('dhcp_dns1')[0].hasChildNodes() ? chNode.getElementsByTagName('dhcp_dns1')[0].firstChild.nodeValue : "";
nvp['dhcp_dns2']		=chNode.getElementsByTagName('dhcp_dns2')[0].hasChildNodes() ? chNode.getElementsByTagName('dhcp_dns2')[0].firstChild.nodeValue : "";
nvp['dhcp_domain']		=chNode.getElementsByTagName('dhcp_domain')[0].hasChildNodes() ? chNode.getElementsByTagName('dhcp_domain')[0].firstChild.nodeValue : "";
nvp['dhcp_iphelper']	=chNode.getElementsByTagName('dhcp_iphelper')[0].hasChildNodes() ? chNode.getElementsByTagName('dhcp_iphelper')[0].firstChild.nodeValue : "";
nvp['dhcp_name']		=chNode.getElementsByTagName('dhcp_name')[0].hasChildNodes() ? chNode.getElementsByTagName('dhcp_name')[0].firstChild.nodeValue : "";
nvp['dhcp_netmask']		=chNode.getElementsByTagName('dhcp_netmask')[0].hasChildNodes() ? chNode.getElementsByTagName('dhcp_netmask')[0].firstChild.nodeValue : "";
nvp['dhcp_network']		=chNode.getElementsByTagName('dhcp_network')[0].hasChildNodes() ? chNode.getElementsByTagName('dhcp_network')[0].firstChild.nodeValue : "";
nvp['dhcp_wins1']		=chNode.getElementsByTagName('dhcp_wins1')[0].hasChildNodes() ? chNode.getElementsByTagName('dhcp_wins1')[0].firstChild.nodeValue : "";
nvp['dhcp_wins2']		=chNode.getElementsByTagName('dhcp_wins2')[0].hasChildNodes() ? chNode.getElementsByTagName('dhcp_wins2')[0].firstChild.nodeValue : "";
nvp['globalprefix1']	=chNode.getElementsByTagName('globalprefix1')[0].hasChildNodes() ? chNode.getElementsByTagName('globalprefix1')[0].firstChild.nodeValue : "";
nvp['globalprefix2']	=chNode.getElementsByTagName('globalprefix2')[0].hasChildNodes() ? chNode.getElementsByTagName('globalprefix2')[0].firstChild.nodeValue : "";
nvp['globalprefix3']	=chNode.getElementsByTagName('globalprefix3')[0].hasChildNodes() ? chNode.getElementsByTagName('globalprefix3')[0].firstChild.nodeValue : "";
nvp['nat_status']		=chNode.getElementsByTagName('nat_status')[0].hasChildNodes() ? chNode.getElementsByTagName('nat_status')[0].firstChild.nodeValue : "";
nvp['old_globalprefix1']=chNode.getElementsByTagName('old_globalprefix1')[0].hasChildNodes() ? chNode.getElementsByTagName('old_globalprefix1')[0].firstChild.nodeValue : "";
nvp['old_globalprefix2']=chNode.getElementsByTagName('old_globalprefix2')[0].hasChildNodes() ? chNode.getElementsByTagName('old_globalprefix2')[0].firstChild.nodeValue : "";
nvp['old_globalprefix3']=chNode.getElementsByTagName('old_globalprefix3')[0].hasChildNodes() ? chNode.getElementsByTagName('old_globalprefix3')[0].firstChild.nodeValue : "";
nvp['vlan_dhcp']		=chNode.getElementsByTagName('vlan_dhcp')[0].hasChildNodes() ? chNode.getElementsByTagName('vlan_dhcp')[0].firstChild.nodeValue : "";
nvp['vlan_id']			=chNode.getElementsByTagName('vlan_id')[0].hasChildNodes() ? chNode.getElementsByTagName('vlan_id')[0].firstChild.nodeValue : "";
nvp['vlan_ipaddress']	=chNode.getElementsByTagName('vlan_ipaddress')[0].hasChildNodes() ? chNode.getElementsByTagName('vlan_ipaddress')[0].firstChild.nodeValue : "";
nvp['vlan_name']		=chNode.getElementsByTagName('vlan_name')[0].hasChildNodes() ? chNode.getElementsByTagName('vlan_name')[0].firstChild.nodeValue : "";
nvp['vlan_netmask']		=chNode.getElementsByTagName('vlan_netmask')[0].hasChildNodes() ? chNode.getElementsByTagName('vlan_netmask')[0].firstChild.nodeValue : "";
nvp['vlan_pool_member']	=chNode.getElementsByTagName('vlan_pool_member')[0].hasChildNodes() ? chNode.getElementsByTagName('vlan_pool_member')[0].firstChild.nodeValue : "";
nvp['vlan_portMembers'] = chNode.getElementsByTagName('vlan_portMembers')[0].hasChildNodes() ? chNode.getElementsByTagName('vlan_portMembers')[0].firstChild.nodeValue : "";
nvp['dhcp_orighelper']	=chNode.getElementsByTagName('dhcp_orighelper')[0].hasChildNodes() ? chNode.getElementsByTagName('dhcp_orighelper')[0].firstChild.nodeValue : "";
}else{
nvp['dflt_namedvlan']	=chNode.getElementsByTagName('dflt_namedvlan')[0].hasChildNodes() ? chNode.getElementsByTagName('dflt_namedvlan')[0].firstChild.nodeValue : "";
nvp['dhcp_def_router']	=chNode.getElementsByTagName('dhcp_def_router')[0].hasChildNodes() ? chNode.getElementsByTagName('dhcp_def_router')[0].firstChild.nodeValue : "";
nvp['dhcp_dns1']		=chNode.getElementsByTagName('dhcp_dns1')[0].hasChildNodes() ? chNode.getElementsByTagName('dhcp_dns1')[0].firstChild.nodeValue : "";
nvp['dhcp_dns2']		=chNode.getElementsByTagName('dhcp_dns2')[0].hasChildNodes() ? chNode.getElementsByTagName('dhcp_dns2')[0].firstChild.nodeValue : "";
nvp['dhcp_domain']		=chNode.getElementsByTagName('dhcp_domain')[0].hasChildNodes() ? chNode.getElementsByTagName('dhcp_domain')[0].firstChild.nodeValue : "";
nvp['dhcp_iphelper']	=chNode.getElementsByTagName('dhcp_iphelper')[0].hasChildNodes() ? chNode.getElementsByTagName('dhcp_iphelper')[0].firstChild.nodeValue : "";
nvp['dhcp_name']		=chNode.getElementsByTagName('dhcp_name')[0].hasChildNodes() ? chNode.getElementsByTagName('dhcp_name')[0].firstChild.nodeValue : "";
nvp['dhcp_netmask']		=chNode.getElementsByTagName('dhcp_netmask')[0].hasChildNodes() ? chNode.getElementsByTagName('dhcp_netmask')[0].firstChild.nodeValue : "";
nvp['dhcp_network']		=chNode.getElementsByTagName('dhcp_network')[0].hasChildNodes() ? chNode.getElementsByTagName('dhcp_network')[0].firstChild.nodeValue : "";
nvp['dhcp_orighelper']	=chNode.getElementsByTagName('dhcp_orighelper')[0].hasChildNodes() ? chNode.getElementsByTagName('dhcp_orighelper')[0].firstChild.nodeValue : "";
nvp['dhcp_wins1']		=chNode.getElementsByTagName('dhcp_wins1')[0].hasChildNodes() ? chNode.getElementsByTagName('dhcp_wins1')[0].firstChild.nodeValue : "";
nvp['dhcp_wins2']		=chNode.getElementsByTagName('dhcp_wins2')[0].hasChildNodes() ? chNode.getElementsByTagName('dhcp_wins2')[0].firstChild.nodeValue : "";
nvp['globalprefix1']	=chNode.getElementsByTagName('globalprefix1')[0].hasChildNodes() ? chNode.getElementsByTagName('globalprefix1')[0].firstChild.nodeValue : "";
nvp['globalprefix2']	=chNode.getElementsByTagName('globalprefix2')[0].hasChildNodes() ? chNode.getElementsByTagName('globalprefix2')[0].firstChild.nodeValue : "";
nvp['globalprefix3']	=chNode.getElementsByTagName('globalprefix3')[0].hasChildNodes() ? chNode.getElementsByTagName('globalprefix3')[0].firstChild.nodeValue : "";
nvp['nat_status']		=chNode.getElementsByTagName('nat_status')[0].hasChildNodes() ? chNode.getElementsByTagName('nat_status')[0].firstChild.nodeValue : "";
nvp['old_globalprefix1']=chNode.getElementsByTagName('old_globalprefix1')[0].hasChildNodes() ? chNode.getElementsByTagName('old_globalprefix1')[0].firstChild.nodeValue : "";
nvp['old_globalprefix2']=chNode.getElementsByTagName('old_globalprefix2')[0].hasChildNodes() ? chNode.getElementsByTagName('old_globalprefix2')[0].firstChild.nodeValue : "";
nvp['old_globalprefix3']=chNode.getElementsByTagName('old_globalprefix3')[0].hasChildNodes() ? chNode.getElementsByTagName('old_globalprefix3')[0].firstChild.nodeValue : "";
nvp['pool_namedvlan']	=chNode.getElementsByTagName('pool_namedvlan')[0].hasChildNodes() ? chNode.getElementsByTagName('pool_namedvlan')[0].firstChild.nodeValue : "";
nvp['vlan_dhcp']		=chNode.getElementsByTagName('vlan_dhcp')[0].hasChildNodes() ? chNode.getElementsByTagName('vlan_dhcp')[0].firstChild.nodeValue : "";
nvp['vlan_id']			=chNode.getElementsByTagName('vlan_id')[0].hasChildNodes() ? chNode.getElementsByTagName('vlan_id')[0].firstChild.nodeValue : "";
nvp['vlan_ipaddress']	=chNode.getElementsByTagName('vlan_ipaddress')[0].hasChildNodes() ? chNode.getElementsByTagName('vlan_ipaddress')[0].firstChild.nodeValue : "";
nvp['vlan_name']		=chNode.getElementsByTagName('vlan_name')[0].hasChildNodes() ? chNode.getElementsByTagName('vlan_name')[0].firstChild.nodeValue : "";
nvp['vlan_netmask']		=chNode.getElementsByTagName('vlan_netmask')[0].hasChildNodes() ? chNode.getElementsByTagName('vlan_netmask')[0].firstChild.nodeValue : "";
nvp['vlan_oipaddress']	=chNode.getElementsByTagName('vlan_oipaddress')[0].hasChildNodes() ? chNode.getElementsByTagName('vlan_oipaddress')[0].firstChild.nodeValue : "";
nvp['vlan_pool_member']	=chNode.getElementsByTagName('vlan_pool_member')[0].hasChildNodes() ? chNode.getElementsByTagName('vlan_pool_member')[0].firstChild.nodeValue : "";
nvp['vlan_portMembers'] = chNode.getElementsByTagName('vlan_portMembers')[0].hasChildNodes() ? chNode.getElementsByTagName('vlan_portMembers')[0].firstChild.nodeValue : "";
}
return nvp;
}
this.getUpdatedVlanRow = function(){
var vlanNode = SetupWizard.getDataNode("vlans").childNodes;
var childNodeArr = new Array();
for(var ch=0;ch<vlanNode.length;ch++){
if(vlanNode[ch].childNodes.length>0){
childNodeArr.push(vlanNode[ch]);
}
}
if(childNodeArr.length == 1 && isfactoryDefault){
var listOfNodes=childNodeArr[0];
var ua = window.navigator.userAgent.toLowerCase();
if($.browser.msie)
var browser = "IE";
if (navigator.userAgent.indexOf("Trident")>=0 && ua.indexOf("gecko") >= 0)
var browser = "IE11";
if($.browser.safari)
var browser = "Safari";
for(i=0; i<listOfNodes.childNodes.length;i++){
if(listOfNodes.childNodes[i].id == undefined && browser !='IE' && browser !='IE11' && browser !='Safari'){
listOfNodes.removeChild(listOfNodes.childNodes[i])
i--;
}
}
childNodeArr[0] = listOfNodes;
}
return childNodeArr;
}
this.initRawData = function() {
var raw_data = this.datasrcNode.getElementsByTagName("raw_output");
if(raw_data[0]) {
var results = raw_data[0].getElementsByTagName("result");
for(var i=0; i<results.length; i++) {
var res_attr = results[i].attributes;
for(var j=0; j<res_attr.length; j++) {
var attrname = res_attr[j].nodeName;
var attrvalue = res_attr[j].hasChildNodes()?res_attr[j].firstChild.nodeValue:res_attr[j].nodeValue;
this.rawdata[attrname+"_"+attrvalue] = WebUtil.getResult(results[i]);
}
}
}
}
this.getRawDataByAttrName = function(name, val, re_init) {
if(this.rawdata.length == 0 || re_init) {
this.initRawData();
}
var key = name+"_"+val;
if(this.rawdata[key] && (name != null && val != null))
return this.rawdata[key];
else
return null;
}
}
var SDModel = new DataModel();
function helpbuilder() {
this.htTagname  = "helpText";
this.helpXMLDoc = null;
this.typeStr    = "type";
this.query      = new JsxwQuery();
this.isMaster   = null;
this.isUsbCapable = null;
this.init = function() {
this.fips_mode  = (SetupWizard.getDataValue("en_fips_mode") == "Enabled") ? true : false;
var task_id = this.query.getValue("task");
switch(task_id) {
case "config_controller":
this.helpXMLDoc = WebUtil.execXml("/screens/wzxml/config_controller-help.xml");
break;
case "config_airwave":
this.helpXMLDoc = WebUtil.execXml("/screens/wzxml/config_airwave-help.xml");
break;
case "install_licence":
this.helpXMLDoc = WebUtil.execXml("/screens/wzxml/install_license-help.xml");
break;
case "config_wlan":
this.helpXMLDoc = WebUtil.execXml("/screens/wzxml/config_wlan-help.xml");
break;
default:
this.helpXMLDoc = WebUtil.execXml("/screens/wzxml/help.xml");
break;
}
}
this.getHelpText = function() {
if(this.helpXMLDoc == null)
this.init();
var swType="", fipsMode=null, helpTxtNode=null, isUsbCapable=null, isMaster=null, node, tmp=null;
var isBranched  = (SetupWizard.currRowIndex > -1);
var subtaskNode = this.helpXMLDoc.getElementsByTagName(SetupWizard.subtaskTagname.tagName);
if(isBranched) {
var wlan     = SetupWizard.getRowData(SetupWizard.currRowIndex, "wlans");
var intguest = SetupWizard.getDataNode("internal_guest", wlan);
swType       = SetupWizard.getDataValue(this.typeStr, intguest);
}
if(subtaskNode[0]) {
if(swType != "") {
for(var i=0; i<subtaskNode.length; i++) {
fipsMode = subtaskNode[i].getAttribute("fips_mode");
if(this.fips_mode) {
if(!fipsMode) fipsMode = "Enabled";
}
var typeAttr = subtaskNode[i].getAttribute("type");
if(this.fips_mode && typeAttr && fipsMode == "Enabled" && typeAttr == swType) {
helpTxtNode = subtaskNode[i].getElementsByTagName(this.htTagname)[0];
break;
} else {
if(!fipsMode && typeAttr && typeAttr == swType) {
helpTxtNode = subtaskNode[i].getElementsByTagName(this.htTagname)[0];
break;
} else if(!typeAttr) {
helpTxtNode = subtaskNode[0].getElementsByTagName(this.htTagname)[0];
break;
}
}
}
} else {
node = SetupWizard.getDataNode("controller_mode");
tmp  = SetupWizard.getDataValue("mode", node);
this.isMaster = (tmp.toLowerCase() == "local") ? false : true;
tmp  = SetupWizard.getDataValue("model", SDModel.datasrcNode);
this.isUsbCapable = WebUtil.isUSBCapable(tmp);
for(var j=0; j<subtaskNode.length; j++) {
fipsMode = subtaskNode[j].getAttribute("fips_mode");
isMaster = subtaskNode[j].getAttribute("role");
isUsbCapable = subtaskNode[j].getAttribute("usb_capable");
if(!this.fips_mode && !isMaster && !isUsbCapable) {
helpTxtNode = subtaskNode[j].getElementsByTagName(this.htTagname)[0];
break;
} else if(fipsMode && fipsMode == "Enabled") {
helpTxtNode = subtaskNode[j].getElementsByTagName(this.htTagname)[0];
break;
} else if(isMaster && isMaster == "local" && !this.isMaster) {
helpTxtNode = subtaskNode[j].getElementsByTagName(this.htTagname)[0];
break;
} else if(isMaster && isMaster != "local" && this.isMaster) {
helpTxtNode = subtaskNode[j].getElementsByTagName(this.htTagname)[0];
break;
} else if(isUsbCapable && (isUsbCapable == "true" && this.isUsbCapable) ||
(isUsbCapable == "false" && !this.isUsbCapable)) {
helpTxtNode = subtaskNode[j].getElementsByTagName(this.htTagname)[0];
break;
} else if(this.fips_mode && subtaskNode.length <= 1) {
helpTxtNode = subtaskNode[j].getElementsByTagName(this.htTagname)[0];
break;
}
}
}
var strHTML = ArciHelper.genCopyrightFooter(false, true);
var copyRightObj = document.getElementById("copyright-content");
copyRightObj.innerHTML = strHTML;
document.getElementById("trCopyright").style.display = "block";
return ((helpTxtNode && helpTxtNode.hasChildNodes())?helpTxtNode.firstChild.nodeValue:"");
}
return "";
}
this.loadHelpPanel = function(vm) {
var browser = navigator;
if(browser.appName == 'Netscape') {
var win_ht = getWindowHeight();
if (vm)
vm.style.height = (win_ht - 45)+ 'px';
vm.style.width = '97%';
}
vm.innerHTML = this.getHelpText();
if(!isfactoryDefault)
$(".startuponly").hide();
else
$(".reusableonly").hide();
}
}
var HelpBuilder = new helpbuilder();
function IpInterfaceObj(intf, ipaddr, netmask, admin, protocol) {
this.intf = (intf)?intf:"";
this.ipaddr    = (ipaddr)?ipaddr:"";
this.netmask   = (netmask)?netmask:"";
this.admin     = (admin)?admin:"";
this.protocol  = (protocol)?protocol:"";
}
function trackVlanPortChange() {
this.v_p_change = new Object();
this.__cmd = new Array("show vlan", "show switch ip");
this.v_port_m = {"show vlan":new Object(),
"show switch ip":{"ipaddr":"", "if_src":""}};
this.init = function() {
for(var i=0; i<this.__cmd.length; i++) {
var xDoc = SDModel.getRawDataByAttrName("cmd", this.__cmd[i]);
var x_obj = CommandBuilder.parseOutput(xDoc);
this.extractData(x_obj, this.__cmd[i]);
}
}
this.extractData = function(obj, cmd) {
var i=0;
switch(cmd) {
case this.__cmd[0]:
this.v_port_m[cmd] = (obj.rows) ? obj.rows : new Array();
break;
case this.__cmd[1]:
var pattern1 = new RegExp(/Switch IP Address: (.*)/);
var pattern2 = new RegExp(/Switch IP is configured to be (.*)/);
var pattern3 = new RegExp(/Switch IP is from (.*)/);
for(i=0; i<obj.data.length; i++) {
if(obj.data[i].match(pattern1)) {
this.v_port_m[cmd].ipaddr = RegExp.$1;
} else if(obj.data[i].match(pattern2) || obj.data[i].match(pattern3)) {
this.v_port_m[cmd].if_src = RegExp.$1;
}
}
break;
default:
break;
}
}
}
