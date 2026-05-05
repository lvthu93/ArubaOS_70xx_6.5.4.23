function airGroup_Config()
{
var airGroupObj             = new Object();
var airGroupObjNew          = new Object();
var airGroupStsObjNew       = new Object();
var airGroupDelSts          = "";
var airGroupStsArrBeforEdit = new Array();
var airGroupStsObj          = {};
var airGrpGlobalConfig      = new Object();
this.pagingInfo = new Object();
this.pagingInfo["totalPolicy"]        = 0;
this.pagingInfo["currentDisplayPage"] = 1;
this.pagingInfo["startDisplayPage"]   = 1;
this.pagingInfo["totalPages"]         = 0;
this.pagingInfo["endDisplayPage"]     = 1;
this.pagingInfo["rowsPerPage"]        = 10;
this.pagingInfo["countOfDisplayPageNumbers"] = 5;
this.pagingInfo["rowsPerPageArray"]          = [5,10,25,50,100];
this.isMaster               = WebUtil.isMaster("string");
this.autoAssociateDisable = (this.isMaster.toLowerCase() == 'local')?"disabled='disabled'":"";
this.buttonStatus           = "";
this.inputTextStatus        = "";
if (this.isMaster == "Local") {
this.buttonStatus    = "disabled='disabled'";
this.inputTextStatus = "readonly='readonly'";
}
this.airGroupDomainEditArr   = [];
this.airGroupDomainArr       = [];
this.delAirGroupDomainArr    = [];
this.AirGroupDomainVlanArr   = [];
var cppmSrvAaa=new Object();
var vlanIds                = [];
var disAllRls              = [];
var disAllVls              = [];
var disAllIds              = [];
var disAllSautotag         = [];
this.oautoTagging ="";
this.crrAutoTagging ="";
this.osharedApName = "";
this.crrSharedApName ="";
this.osharedApGroup ="";
this.crrSharedApGroup ="";
this.osharedApFqln ="";
this.crrSharedApFqln ="";
this.osharedUser ="";
this.crrSharedUser ="";
this.osharedRole="";
this.crrSharedRole ="";
this.osharedGroup="";
this.crrSharedGroup ="";
this.oneighborhood="";
this.crrneighborhood="";
this.macaddress ="";
this.policyConfiguration ="";
this.policyResult="";
this.airGroup_ConfigHTML = function() {
this.getVlansId();
var tableHTML  = "<h2 class='sectiontitle'>Advanced Services > <em>AirGroup</em></h2>";
tableHTML +="<ul id='tablist'>" +
"<li id='header-po'><a id='airGroupFirstTab' class='active' href='#' onclick='airGroup_Config.showAirGroupSubTab(\"airGroupFirst\",\"airGroupSecond\",\"airGroupPolicy\")'>Services</a></li>" +
"<li id='header-po'><a id='airGroupSecondTab' class=''  href='#' onclick='airGroup_Config.showAirGroupSubTab(\"airGroupSecond\",\"airGroupPolicy\",\"airGroupFirst\")'>Settings</a></li>" +
"<li id='header-po'><a id='airGroupPolicyTab' class='last' href='#' onclick='airGroup_Config.showAirGroupSubTab(\"airGroupPolicy\",\"airGroupFirst\",\"airGroupSecond\")'>Policy</a></li>" +
"</ul>";
tableHTML += "<div id='tabcontentscontainer'>"
tableHTML += "<div id ='airgrppolicycntcontiner' style='display:none'></div>";
tableHTML += "<div id='airgrpfirstcntcontiner'>";
tableHTML += "<div class='genericcontainer' id='tabContainer'>";
tableHTML += "<table class='datatable zebrastrip'id='airGroupContentTable'><tbody>";
tableHTML += "<tr><th><input class='radiocheckbox'  onclick='airGroup_Config.checkUncheckAllAirgroup(this,\"airGroupCheckbox\")' type='checkbox' id='main_checkbox' /><input type='hidden' id='airGroupContentTableLength' value=0></th><th width='14%'>Name</th><th width='18%'>Description</th><th width='18%'>Disallow Roles</th>";
tableHTML += "<th width='16%'>Disallow VLANs</th><th width ='16%'>Auto Associate</th><th width='16%'>Service IDs</th><th width='6%'>Status</th></tr></tbody></table>";
tableHTML += "<br /><div id='cpbw_div'><input "+this.buttonStatus+" id='addNewAG' type='button' onclick='airGroup_Config.inlineEditAG();' value=' Add New ' class='button'>";
tableHTML += "&nbsp;&nbsp;<input "+this.buttonStatus+" type='button' onclick='airGroup_Config.deleteData()' value=' Delete ' class='button'>";
tableHTML += "&nbsp;&nbsp;<input type='button' onclick='airGroup_Config.enableDisable(true)' value=' Enable ' class='button'>";
tableHTML += "&nbsp;&nbsp;<input type='button' onclick='airGroup_Config.enableDisable(false)' value=' Disable ' class='button'>";
tableHTML += "</div>";
tableHTML += "</div>";
tableHTML += "<div id='containtDiv'>";
tableHTML += "</div>";
tableHTML += "<div id='commandBar'></div>";
tableHTML += "</div>";
tableHTML += "<div id='airgrpseccntcontiner'>";
tableHTML += "</div>";
tableHTML += "</div>";
var vm              = WebUtil.show('displayArea', true);
vm.innerHTML        = tableHTML;
this.airGroupServices();
var commandStr = WebUtil.showApplyCommandBar('&nbsp;','airGroup_Config.toggleCommands(this)','airGroup_Config.onSubmitAirGroupConfiguration()');
document.getElementById('commandBar').innerHTML = commandStr;
}
this.airGroupPolicyTable = function(){
var tableHTML = "";
tableHTML += "<div class='genericcontainer' style='width:50% ;float:left;position:relative' id ='policyContainer'>";
tableHTML += "<div><div id='searchlink' class='containerheader' style=''><h3 align='left'>Search</h3><a class='searchagain' style='right:15px' href='javascript:void(airGroup_Config.toggleSearch())'>Search</a></div>";
tableHTML += "<div id ='searchcontainer' style='display:none;padding:0px:'></div>";
tableHTML += "<div id = 'policyTable' style='height:400px;overflow-y:auto;overflow-x:hidden;'>";
tableHTML += "</div></div>" ;
tableHTML +="<div id ='policyPagination'></div>";
tableHTML +="<div id ='policyResult'></div>";
tableHTML +="</div>";
tableHTML += "<div id ='policyConfiguration' style ='position:relative;width:44%; height:480px;visibility:hidden; float:left;border: 1px solid rgb(204, 204, 204); margin-left:20px;'>";
tableHTML +="<form id= 'policy-config-form' ><table id=\"policy-config-table\" cellspacing=\"6\" class='datatable'>";
tableHTML +="<tbody>";
tableHTML +="<tr><td>Share Server With</td></tr>";
tableHTML +="<tr><td>User Names</td>";
tableHTML +="<td><input type=\"text\" maxlength=1000 name=\"sharedUser\">&nbsp;<img width='16' height='16' align='top' src='/images/help.trans.gif' onmouseover='WebUtil.showToolTipHelp(event,\"Shared User supports multiple entries separated by comma(1000 characters max). Each Shared User can be of max 247 chars. \",\"Shared User\")' onMouseout='WebUtil.hideToolTipHelp(event)'></td></tr>";
tableHTML +="<tr><td>User Roles</td>";
tableHTML +="<td><input type=\"text\" maxlength=1000 name=\"sharedRole\" >&nbsp;<img width='16' height='16' align='top' src='/images/help.trans.gif' onmouseover='WebUtil.showToolTipHelp(event,\"Shared Role supports multiple entries separated by comma(1000 characters max). Each Shared Role can be of max 63 chars. \",\"Shared Role\")' onMouseout='WebUtil.hideToolTipHelp(event)'></td></tr>";
tableHTML +="<tr><td>User Groups</td>";
tableHTML +="<td><input type=\"text\" maxlength=1000 name=\"sharedGroup\">&nbsp;<img width='16' height='16' align='top' src='/images/help.trans.gif' onmouseover='WebUtil.showToolTipHelp(event,\"Shared Group supports multiple entries separated by comma(1000 characters max). Each Shared Group can be of max 63 chars. \",\"Shared Group\")' onMouseout='WebUtil.hideToolTipHelp(event)'></td></tr>";
tableHTML +="<tr><td>Auto Associate</td>";
tableHTML += "<td><select name='autoTagging' onChange='airGroup_Config.apNameSelected(this)'>";
tableHTML += "<option value=''>----------</option>";
tableHTML += "<option value ='ap-name'>AP Name</option>";
tableHTML += "<option value ='ap-group'>AP Group</option>";
tableHTML += "<option value ='ap-fqln'>AP FQLN</option>";
tableHTML += "</select></td></tr>";
tableHTML +="<tr><td>Associate Server With</td></tr>";
tableHTML +="<tr><td>AP Name</td><td><input type=\"text\" maxlength=1000 name=\"sharedApName\">&nbsp;<img width='16' height='16' align='top' src='/images/help.trans.gif' onmouseover='WebUtil.showToolTipHelp(event,\"Shared AP Name supports multiple entries separated by comma(1000 characters max). Each Shared AP Name can be of max 63 chars. \",\"Shared AP Name\")' onMouseout='WebUtil.hideToolTipHelp(event)'></td></tr>";
tableHTML +="<tr><td></td><td><input type='checkbox' checked='true' id=\"neighborhood\">neighborhood &nbsp;<img width='16' height='16' align='top' src='/images/help.trans.gif' onmouseover='WebUtil.showToolTipHelp(event,\" Consider neighborhood of configured ap-names.\",\"neighborhood\")' onMouseout='WebUtil.hideToolTipHelp(event)'></td></tr>";
tableHTML +="<tr><td>AP Group</td>";
tableHTML += "<td><input type=\"text\" maxlength=1000 name=\"sharedApGroup\">&nbsp;<img width='16' height='16' align='top' src='/images/help.trans.gif' onmouseover='WebUtil.showToolTipHelp(event,\"Shared AP Group supports multiple entries separated by comma(1000 characters max). Each Shared AP Group can be of max 63 chars. \",\"Shared AP Group\")' onMouseout='WebUtil.hideToolTipHelp(event)'></td></tr>";
tableHTML += "<tr align = 'centre' ><td>AP FQLN</td>";
tableHTML +="<td><input type=\"text\" maxlength=1000 name=\"sharedApFqln\">&nbsp;<img width='16' height='16' align='top' src='/images/help.trans.gif' onmouseover='WebUtil.showToolTipHelp(event,\"Shared AP FQLN supports multiple entries separated by comma(1000 characters max). Each Shared AP FQLN can be of max 249 chars. \",\"Shared AP FQLN\")' onMouseout='WebUtil.hideToolTipHelp(event)'></td></tr>";
tableHTML += "</tbody></table></form>";
tableHTML += "<div id ='command' align='right' style='position:absolute;bottom:2%;right:5%;'>";
tableHTML += "<table id='policyApplyTable' class='datatable'></tbody><tr><td><input type='button' id='deleteConfig' name='deleteConfig' value='Delete Configuration' class='button' onclick='airGroup_Config.deletePolicy(\""+this.macaddress+"\");'></td>";
tableHTML +="<td><input type='button' id='policyApply' name='apply' value='Apply' class='button' onclick='airGroup_Config.configurePolicy();' ></td>";
tableHTML +="<td><input type='button' name='cancel' value='Cancel' class='button'  onclick='airGroup_Config.cancelConfigurePolicy();'></td><tr><tbody></table></div>";
tableHTML +="</div>";
document.getElementById("airgrppolicycntcontiner").innerHTML = tableHTML;
this.policyConfiguration = document.getElementById("policyConfiguration");
this.policyResult = document.getElementById("policyResult");
this.crrAutoTagging = document.getElementsByName('autoTagging')[0];
this.crrSharedApName = document.getElementsByName('sharedApName')[0];
this.crrSharedApGroup = document.getElementsByName('sharedApGroup')[0];
this.crrSharedApFqln = document.getElementsByName('sharedApFqln')[0];
this.crrSharedUser = document.getElementsByName('sharedUser')[0];
this.crrSharedRole = document.getElementsByName('sharedRole')[0];
this.crrSharedGroup = document.getElementsByName('sharedGroup')[0];
this.crrneighborhood= document.getElementById('neighborhood') ;
this.getAirGroupPolicy();
}
this.airGroupServices= function(success,err,color){
airGroupObj          = new Object();
airGroupStsObj       = {};
this.getVlansId();
var dataNodeMain         = airGroup_Config.getAirGroupObj();
var arr   = new Array;
arr = WebUtil.parseCliTable(dataNodeMain)[0].rows;
var airGroupName;
var SERVICE_IDX     = 0;
var DESCRIPTION_IDX = 1;
var STATUS_IDX      = 2;
var ROLES_IDX       = 3;
var VLANS_IDX       = 4;
var SAUTOTAG_IDX    = 5;
var ID_IDX          = 6;
this.defaultAirGrpObj = {}
for(var i = 0; i < arr.length; i++){
if(arr[i][SERVICE_IDX] == "") {
if(arr[i][ID_IDX] != "") {
airGroupObj[airGroupName]['airgroupId'].push(arr[i][ID_IDX]);
}
if(arr[i][ROLES_IDX] != "") {
airGroupObj[airGroupName]['DisallowedRole'].push(arr[i][ROLES_IDX]);
}
if(arr[i][VLANS_IDX] != "") {
airGroupObj[airGroupName]['disallowedVLANs'].push(arr[i][VLANS_IDX]);
}
if(arr[i][SAUTOTAG_IDX] != "") {
airGroupObj[airGroupName]['airgroupAutotag'].push(arr[i][SAUTOTAG_IDX]);
}
} else {
airGroupName = arr[i][SERVICE_IDX];
airGroupObj[airGroupName] = {};
airGroupObj[airGroupName]['name'] = arr[i][SERVICE_IDX];
airGroupDescription = arr[i][SERVICE_IDX];
airGroupObj[airGroupName]['description'] = [];
if(arr[i][DESCRIPTION_IDX] != "")
airGroupObj[airGroupName]['description'].push(arr[i][DESCRIPTION_IDX]);
airGroupObj[airGroupName]['DisallowedRole'] = [];
if(arr[i][ROLES_IDX] != "")
airGroupObj[airGroupName]['DisallowedRole'].push(arr[i][ROLES_IDX]);
airGroupObj[airGroupName]['disallowedVLANs'] = [];
if(arr[i][VLANS_IDX] != "")
airGroupObj[airGroupName]['disallowedVLANs'].push(arr[i][VLANS_IDX]);
airGroupObj[airGroupName]['airgroupAutotag'] = [];
if(arr[i][SAUTOTAG_IDX] != ""){
airGroupObj[airGroupName]['airgroupAutotag'].push(arr[i][SAUTOTAG_IDX]);
}
airGroupObj[airGroupName]['airgroupId'] = [];
if(arr[i][ID_IDX] != "")
airGroupObj[airGroupName]['airgroupId'].push(arr[i][ID_IDX]);
}
}
var count = 1;
var dataNode = null;
var execCommand = "?show airgroup status";
xDocsvs = WebUtil.execXml(WebUtil.execCommandContextXml + execCommand);
if (xDocsvs != null) {
dataNode = WebUtil.getResult(xDocsvs);
}
if (WebUtil.isError(dataNode)) {
return;
}
var nodeLength = dataNode.childNodes[7].childNodes.length;
for (var key in airGroupObj) {
if(key == 'allowall'){
var idButton    = "<input type='button' disabled='disabled' value=' Delete ' class='button'>";
}
else{
var idButton    = "<input type='button' onclick='airGroup_Config.deleteData(\"" + count + "\")' value=' Delete ' class='button'>";
}
this.sts = status;
var tbl = document.getElementById('airGroupContentTable');
var lastRow = tbl.rows.length;
var row1 = tbl.insertRow(lastRow);
row1.setAttribute("id", "row_"+count);
var cell0 = row1.insertCell(0);
cell0.innerHTML = "<input class='radiocheckbox'  value=\"" + count + "\" onclick='airGroup_Config.checkStatusIndAirGroup(\"main_checkbox\",\"airGroupCheckbox\")' type='checkbox' name='airGroupCheckbox' >";
cell0.setAttribute("width", "3%");
var cell1 = row1.insertCell(1);
cell1.setAttribute("id", "cell_"+count+"_1");
if(key.length > 18){
cell1.innerHTML = "<div style='color:blue;cursor:pointer;' id='nameDiv_"+count+"' onclick='airGroup_Config.inlineEditAG(\"cell_"+count+"_1\","+count+",\""+key+"\");'>"+key.substring(0,18)+""+("...")+"</div>";
}
else
cell1.innerHTML = "<div style='color:blue;cursor:pointer;' id='nameDiv_"+count+"' onclick='airGroup_Config.inlineEditAG(\"cell_"+count+"_1\","+count+",\""+key+"\");'>"+key+"</div>";
cell1.setAttribute("title", key);
var airGroupDescription = airGroupObj[key].description;
var cell2 = row1.insertCell(2);
if(airGroupDescription.length > 22){
cell2.innerHTML = airGroupDescription.substring(0,22)+""+("...");
}
else
cell2.innerHTML = airGroupDescription;
cell2.setAttribute("title", airGroupDescription.toString());
var cell3 = row1.insertCell(3);
var airGroupRoles = airGroupObj[key].DisallowedRole.join(",");
if(airGroupRoles.length >22){
cell3.innerHTML = airGroupRoles.substring(0,22)+""+("...");
}
else
cell3.innerHTML = airGroupRoles;
cell3.setAttribute("title", airGroupRoles);
var cell4 = row1.insertCell(4);
var airGroupVLAN = airGroupObj[key].disallowedVLANs.join(",");
if(airGroupVLAN.length > 18){
cell4.innerHTML = airGroupVLAN.substring(0,18)+""+("...");
}
else
cell4.innerHTML = airGroupVLAN;
cell4.setAttribute("title", airGroupVLAN);
var cell5 = row1.insertCell(5);
var airGroupAutotag = airGroupObj[key].airgroupAutotag.join(",");
cell5.innerHTML = airGroupAutotag;
cell5.setAttribute("title", airGroupAutotag);
var cell6 = row1.insertCell(6);
var airGroupID = airGroupObj[key].airgroupId.join(",");
if(airGroupID.length > 22){
cell6.innerHTML = airGroupID.substring(0,22)+""+("...");
}
else
cell6.innerHTML = airGroupID;
cell6.setAttribute("title", airGroupID);
for(var c = 1; c < nodeLength; c++){
var airGroupKey = dataNode.childNodes[7].childNodes[c].childNodes[0].childNodes[0].nodeValue;
if(key == airGroupKey){
var airGroupStatus = dataNode.childNodes[7].childNodes[c].childNodes[1].childNodes[0].nodeValue;
var cell7 = row1.insertCell(7);
cell7.innerHTML = airGroupStatus;
airGroupObj[key].airGroupStatus = airGroupStatus;
}
}
this.defaultAirGrpObj[count]  = airGroupObj[key];
count++;
}
document.getElementById("airGroupContentTableLength").value = count;
}
this.addRfc3576Srver=function(){
var sel=  document.getElementsByName("airgrpRfcSrvSelection")[0];
if(sel.length == 0){
return;
}
var addedServer=sel.options[sel.selectedIndex].value;
var rfcServerCont=document.getElementsByName("rfc3576Srver")[0];
var rfcServers=rfcServerCont.options;
var rfcSrverPresent=false;
for (var i = 0; i < rfcServers.length; i++) {
if (rfcServers[i].value ==addedServer) {
rfcSrverPresent= true;
}
}
if(!rfcSrverPresent){
var option=document.createElement("option");
option.text=addedServer;
option.value=addedServer;
var beginOption=rfcServerCont.options[0];
try{
rfcServerCont.add(option,beginOption);
}catch(ex){
rfcServerCont.add(option,sel.selectedIndex);
}
}
}
this.deleteRfc3576Srver = function() {
var elSel = document.getElementsByName("rfc3576Srver")[0];
if (elSel.selectedIndex >= 0)
elSel.remove(elSel.selectedIndex);
}
this.showAirGroupGlobalSetting = function() {
airGrpGlobalConfig = new Object();
cppmSrvAaa = new Object();
var dataNodeMain = null;
var xDocsvs = WebUtil.execXml(WebUtil.execCommandContextXml + "?show airgroup status");
if (xDocsvs != null) {
dataNodeMain = WebUtil.getResult(xDocsvs);
}
if (WebUtil.isError(dataNodeMain)) {
return;
}
var arr = new Array;
arr = WebUtil.parseCliTable(dataNodeMain);
airGrpGlobalConfig.Status              = arr[0].rows[0][0];
airGrpGlobalConfig.MDNSStatus          = arr[1].rows[0][0];
airGrpGlobalConfig.DLNAStatus          = arr[2].rows[0][0];
airGrpGlobalConfig.locationDiscovery   = arr[3].rows[0][0];
airGrpGlobalConfig.activeWirelessDscrv = arr[4].rows[0][0];
airGrpGlobalConfig.cppmSrvEnforceReg   = arr[5].rows[0][0];
airGrpGlobalConfig.ipv6Support         = arr[6].rows[0][0];
xDocsvs = WebUtil.execXml(WebUtil.execCommandContextXml + "?show airgroup cppm-server aaa");
if (xDocsvs != null) {
dataNodeMain = WebUtil.getResult(xDocsvs);
}
if (WebUtil.isError(dataNodeMain)) {
return;
}
arr = WebUtil.parseCliTable(dataNodeMain);
cppmSrvAaa.srvGrp = arr[0].rows[1][1];
cppmSrvAaa.rfc3576Srver = new Array();
for ( var i = 2; i <= arr[0].rows.length - 3; i++)
cppmSrvAaa.rfc3576Srver.push(arr[0].rows[i][1]);
cppmSrvAaa.deadTime = arr[0].rows[arr[0].rows.length - 2][1] ? arr[0].rows[arr[0].rows.length - 2][1] : "";
cppmSrvAaa.udpPort = arr[0].rows[arr[0].rows.length - 1][1] != "N/A" ? arr[0].rows[arr[0].rows.length - 1][1] : "";
xDocsvs = WebUtil.execXml(WebUtil.execCommandContextXml + "?show aaa server-group summary");
if (xDocsvs != null) {
dataNodeMain = WebUtil.getResult(xDocsvs);
}
if (WebUtil.isError(dataNodeMain)) {
return;
}
var aaaSrvGrp = WebUtil.parseCliTable(dataNodeMain);
var dataHTML = '<div class="genericcontainer" ><div class="containerheader"><h3>Global Setting</h3></div>';
dataHTML += '<table class="datatable"><tbody><tr>';
dataHTML += '<td width="30%" class="labelcell">AirGroup Status</td>';
dataHTML += '<td><select id="airgrpEnable" onchange="airGroup_Config.changeStatusOfMDNSDLNAIpv6(this)">';
if (airGrpGlobalConfig.Status == "Enabled") {
dataHTML += '<option value="enable" selected="selected">Enabled</option><option value="disable">Disabled</option></select></td></tr>';
} else {
dataHTML += '<option value="enable">Enabled</option><option value="disable"  selected="selected">Disabled</option></select></td></tr>';
}
dataHTML += '<td width="30%" class="labelcell">AirGroup MDNS Status</td>';
dataHTML += '<td><select id="airgrpMDNSEnable" onchange="airGroup_Config.changeStatusOfAirgroup(this,\'airgrpDLNAEnable\',\'ipv6Support\',\'airgrpEnable\')">';
if (airGrpGlobalConfig.MDNSStatus == "Enabled") {
dataHTML += '<option value="enable" selected="selected">Enabled</option><option value="disable">Disabled</option></select></td></tr>';
} else {
dataHTML += '<option value="enable">Enabled</option><option value="disable"  selected="selected">Disabled</option></select></td></tr>';
}
dataHTML += '<tr><td width="30%" class="labelcell">AirGroup DLNA Status</td>';
dataHTML += '<td><select id="airgrpDLNAEnable" onchange="airGroup_Config.changeStatusOfAirgroup(this,\'airgrpMDNSEnable\',\'ipv6Support\',\'airgrpEnable\')">';
if (airGrpGlobalConfig.DLNAStatus == "Enabled") {
dataHTML += '<option value="enable" selected="selected">Enabled</option><option value="disable">Disabled</option></select></td></tr>';
} else {
dataHTML += '<option value="enable">Enabled</option><option value="disable"  selected="selected">Disabled</option></select></td></tr>';
}
dataHTML += '<tr><td class="labelcell">AirGroup CPPM enforce registration  </td><td><select id="cppmSrvEnforceReg" '+this.buttonStatus+'>';
if (airGrpGlobalConfig.cppmSrvEnforceReg == "Enabled") {
dataHTML += '<option value="Enabled" selected="selected">Enabled</option><option value="Disabled">Disabled</option></select></td></tr>';
} else {
dataHTML += '<option value="Enabled">Enabled</option><option value="Disabled"  selected="selected">Disabled</option></select></td></tr>';
}
var ipv6SupportStatus = "";
if(airGrpGlobalConfig.Status != "Enabled") {
ipv6SupportStatus = "disabled='disabled'";
}
dataHTML += '<tr><td class="labelcell">AirGroup IPV6 Support</td><td><select id="ipv6Support" '+ipv6SupportStatus+'>';
if (airGrpGlobalConfig.ipv6Support == "Enabled") {
dataHTML += '<option value="enable" selected="selected">Enabled</option><option value="disable">Disabled</option></select></td></tr>';
} else {
dataHTML += '<option value="enable">Enabled</option><option value="disable"  selected="selected">Disabled</option></select></td></tr>';
}
xDocsvs = WebUtil.execXml(WebUtil.execCommandContextXml + "?show airgroup cppm-server query-interval");
if (xDocsvs != null) {
dataNodeMain = WebUtil.getResult(xDocsvs);
}
if (WebUtil.isError(dataNodeMain)) {
return;
}
arr = WebUtil.parseCliTable(dataNodeMain);
airGrpGlobalConfig.queryIntrval = arr[0].rows[0][0];
dataHTML += '<tr><td class="labelcell">AirGroup CPPM query interval  </td>';
dataHTML += '<td><input '+this.inputTextStatus+' type="text" id="cppmSrvQueryInterval" value="' + airGrpGlobalConfig.queryIntrval + '" >&nbsp;Hours</td></tr>';
dataHTML += '<tr><td class="labelcell">AirGroup location discovery</td><td><select id="locationDiscovery" '+this.buttonStatus+'>';
if (airGrpGlobalConfig.locationDiscovery == "Enabled") {
dataHTML += '<option value="Enabled" selected="selected">Enabled</option><option value="Disabled">Disabled</option></select></td></tr>';
} else {
dataHTML += '<option value="Enabled">Enabled</option><option value="Disabled"  selected="selected">Disabled</option></select></td></tr>';
}
dataHTML += '<tr><td class="labelcell">AirGroup Active Wireless Discovery</td><td><select id="activeWirelessDscrv" '+this.buttonStatus+'>';
if (airGrpGlobalConfig.activeWirelessDscrv == "Enabled") {
dataHTML += '<option value="Enabled" selected="selected">Enabled</option><option value="Disabled">Disabled</option></select></td></tr>';
} else {
dataHTML += '<option value="Enabled">Enabled</option><option value="Disabled"  selected="selected">Disabled</option></select></td></tr>';
}
dataHTML += '</tbody></table></div>';
dataHTML += '<div class="genericcontainer"><div class="containerheader"><h3>AirGroup CPPM server aaa</h3></div>';
dataHTML += '<table class="datatable"><tbody><tr>';
dataHTML += '<td width="30%" class="labelcell">Server Group</td>';
dataHTML += '<td><select '+this.buttonStatus+' id="aaaSrvGrp">';
if (cppmSrvAaa.srvGrp == "N/A")
dataHTML += ' <option value="N/A" selected="selected" > N/A </option>';
else
dataHTML += ' <option value="N/A"  > N/A </option>';
for ( var i = 0; i < aaaSrvGrp[0].rows.length; i++) {
var selected = "";
if (cppmSrvAaa.srvGrp == aaaSrvGrp[0].rows[i][0])
selected = 'selected="selected"';
dataHTML += ' <option value="' + aaaSrvGrp[0].rows[i][0] + '" ' + selected + ' >' + aaaSrvGrp[0].rows[i][0] + '</option>';
}
if(this.isMaster == "Local") {
dataHTML += '</select></td></tr>';
} else {
dataHTML += '</select>&nbsp;<a href="/screens/switch/config_controller.html?mode=servers">New Server</a></td></tr>';
}
if ( WebUtil.isLicenseKeyInstalled("WLAN_SECURITY_GW") ) {
dataHTML += '<tr align="left"> <td class="labelcell">RFC 3576 servers </td> ';
dataHTML += '<td>';
dataHTML += '<table style="width:54%"> <tbody><tr align="left"><td>';
dataHTML += '<select style="width: 150px;" '+this.buttonStatus+'  size="5" name="rfc3576Srver" id="rfc3576Srver">';
if (!(cppmSrvAaa.rfc3576Srver.length == 1 && cppmSrvAaa.rfc3576Srver[0] == "N/A"))
for ( var i = 0; i < cppmSrvAaa.rfc3576Srver.length; i++) {
dataHTML += '<option value="' + cppmSrvAaa.rfc3576Srver[i] + '">' + cppmSrvAaa.rfc3576Srver[i] + '</option>';
}
dataHTML += '</select>';
dataHTML += '</td>';
dataHTML += '<td ><div style="vertical-align:top;height: 50px;"><input '+this.buttonStatus+' type="button" onclick="airGroup_Config.addRfc3576Srver()" class="button" value="Add">&nbsp;&nbsp;';
xDocsvs = WebUtil.execXml(WebUtil.execCommandContextXml + "?show profile-list aaa rfc-3576-server");
if (xDocsvs != null) {
dataNodeMain = WebUtil.getResult(xDocsvs);
}
if (WebUtil.isError(dataNodeMain)) {
return;
}
var rfcServers = new Array;
rfcServers = WebUtil.parseCliTable(dataNodeMain);
dataHTML += '<select '+this.buttonStatus+' name="airgrpRfcSrvSelection">';
if ( rfcServers && rfcServers.length) {
for ( var i = 1; i < rfcServers[0].rows.length; i++) {
dataHTML += ' <option value="' + rfcServers[0].rows[i][0] + '"  >' + rfcServers[0].rows[i][0] + '</option>';
}
}
if(this.isMaster == "Local") {
dataHTML += '</select><br/><br/>';
} else {
dataHTML += '</select>&nbsp;<a href="/screens/switch/config_controller.html?mode=servers">New RFC</a><br/><br/>';
}
dataHTML += ' <input '+this.buttonStatus+' type="button" onclick="airGroup_Config.deleteRfc3576Srver()" class="button" value="Delete"></div></td> ';
dataHTML += '</tr></tbody></table>';
dataHTML += '</td></tr>';
}
dataHTML += '<tr><td class="labelcell">Configure dead time for a down Server </td><td><input '+this.inputTextStatus+' type="text" id="cppmAaaSrvDeadTime" value="' + cppmSrvAaa.deadTime + '"></td></tr>';
dataHTML += '<tr><td class="labelcell">Configure UDP port to receive RFC 3576 server requests</td><td><input '+this.inputTextStatus+' type="text" id="cppmAaaSrvUdpPort" value="' + cppmSrvAaa.udpPort
+ '"></td></tr>';
dataHTML += '</tbody></table></div>';
document.getElementById("airgrpseccntcontiner").innerHTML = dataHTML;
this.showAirGroupDomain();
this.showAirGroupVlan();
var dataHTML = "<br/><div id='commandBar2'></div>";
document.getElementById("airgrpseccntcontiner").innerHTML += dataHTML;
try{
var cmdBar=document.getElementById('commandBar');
cmdBar.innerHTML  = "";
}catch(e){}
var commandStr = WebUtil.showApplyCommandBar('&nbsp;','airGroup_Config.toggleCommands(this)','airGroup_Config.onSubmitAirGroupConfiguration()');
document.getElementById('commandBar2').innerHTML = commandStr;
document.getElementById('commandBar2').style.display='block';
if(this.isMaster != "Local")
WebUtil.autoComplete("allowDisallowVlanTxt",this.vlanIds,'allowMultiple','singlestrAllowOnly');
}
this.changeStatusOfMDNSDLNAIpv6 = function(Ele) {
var ipEle   = document.getElementById("ipv6Support");
var mdnsEle = document.getElementById("airgrpMDNSEnable");
var dlnaEle = document.getElementById("airgrpDLNAEnable");
var cppmSrvReg = document.getElementById("cppmSrvEnforceReg");
var locationDiscovery = document.getElementById("locationDiscovery");
var wirelessDscrv = document.getElementById("activeWirelessDscrv");
if(Ele.value == 'disable' ){
ipEle.value = 'disable';
ipEle.disabled = true;
mdnsEle.value = 'disable';
mdnsEle.disabled = true;
dlnaEle.value = 'disable';
dlnaEle.disabled = true;
cppmSrvReg.value = 'Disabled';
cppmSrvReg.disabled = true;
locationDiscovery.value = 'Disabled';
locationDiscovery.disabled = true;
wirelessDscrv.value = 'Disabled';
wirelessDscrv.disabled = true;
}else {
ipEle.disabled = false;
mdnsEle.disabled = false;
mdnsEle.value = 'enable';
dlnaEle.disabled = false;
dlnaEle.value = 'enable';
cppmSrvReg.value = airGrpGlobalConfig.cppmSrvEnforceReg;
cppmSrvReg.disabled = false;
locationDiscovery.value = airGrpGlobalConfig.locationDiscovery;
locationDiscovery.disabled = false;
wirelessDscrv.value = airGrpGlobalConfig.activeWirelessDscrv;
wirelessDscrv.disabled = false;
}
}
this.changeStatusOfAirgroup = function(Ele,id,ipv6Id,airgrpID) {
var idEle     = document.getElementById(id);
var ipEle     = document.getElementById(ipv6Id);
var airgrpEle = document.getElementById(airgrpID);
if(Ele.value == 'disable' && idEle.value == 'disable'){
airgrpEle.value = 'disable';
ipEle.value = 'disable';
ipEle.disabled = true;
} else {
airgrpEle.value = 'enable';
ipEle.disabled = false;
}
}
this.showAirGroupSubTab = function (dId,hId1,hId2,obj,err,success,color) {
var tab1      = "";
var tab2      = "";
var tab3      = "";
var className1 = "";
var className2 = "";
var className3 = "";
if (dId == "airGroupFirst") {
tab1 = "block" ;
tab2 = "none"  ;
tab3 = "none";
className1 = "active";
className2 = "";
className3 = "last";
var commandStr = WebUtil.showApplyCommandBar('&nbsp;','airGroup_Config.toggleCommands(this)','airGroup_Config.onSubmitAirGroupConfiguration()');
document.getElementById('commandBar').innerHTML = commandStr;
if (err) {
document.getElementById('result').style.color = color;
document.getElementById('result').innerHTML = err;
}else if(success){
airGroup_Config.getResult();
document.getElementById("airGroupContentTable").innerHTML="";
tableHTML = "";
tableHTML += "<tr><th><input class='radiocheckbox'  onclick='airGroup_Config.checkUncheckAllAirgroup(this,\"airGroupCheckbox\")' type='checkbox' id='main_checkbox' /><input type='hidden' id='airGroupContentTableLength' value=0></th><th width='14%'>Name</th><th width='18%'>Description</th><th width='18%'>Disallow Roles</th>";
tableHTML += "<th width='16%'>Disallow VLANs</th><th width ='16%'>Auto Associate</th><th width='16%'>Service IDs</th><th width='6%'>Status</th></tr></tbody></table>";
document.getElementById("airGroupContentTable").innerHTML = tableHTML;
this.airGroupServices();
}
if(document.getElementById("airGroupDomainAddNew"))
airGroup_Config.closeInlineEditAGD();
} else if(dId == "airGroupSecond"){
tab1 = "none"   ;
tab2 = "block"  ;
tab3 = "none"  ;
className1 = "active";
className2 = "";
className3 = "";
document.getElementById("airgrpseccntcontiner").innerHTML = "";
this.showAirGroupGlobalSetting();
if(err) {
if (err!='scu') {
document.getElementById('result').style.color = color ;
document.getElementById('result').innerHTML = err;
}else if(err=='scu'){
document.getElementById('result').style.color = 'blue';
document.getElementById('result').innerHTML = 'Operation Performed Successfully.';
}
}
if(document.getElementById("addNewAG"))
airGroup_Config.closeInlineEditAG();
}else {
tab1 = "none" ;
tab2 = "none"  ;
tab3 = "block"  ;
className1 = "active last";
className2 = "";
className3 = "last";
this.airGroupPolicyTable();
}
this.delAirGroupDomainArr  = [];
this.airGroupDomainEditArr = [];
document.getElementById("airgrppolicycntcontiner").style.display = tab3;
document.getElementById("airgrpfirstcntcontiner").style.display = tab1 ;
document.getElementById("airgrpseccntcontiner").style.display  = tab2 ;
document.getElementById(dId+"Tab").className = className1 ;
document.getElementById(hId1+"Tab").className = className2 ;
document.getElementById(hId2+"Tab").className = className3
}
this.addServiceIds = function(textBoxId,selBoxId,val,btnId){
var idValue = document.getElementById(textBoxId).value;
var errorMsg = document.getElementById('errorMsg_'+val).value;
document.getElementById('idError').style.color='red';
if(idValue == ""){
document.getElementById('idError').innerHTML = errorMsg;
document.getElementById(textBoxId).focus();
return false;
}
else{
var opt = document.createElement("option");
if(btnId == 'addVlans'){
var disallowVlans   = document.getElementById('disallowVlans');
var vlansLength = disallowVlans.length;
for(var i = 0; i < vlansLength; i++){
if(disallowVlans.options[i].value == idValue){
var st = true;
break;
}
}
if(idValue < 1 || isNaN(idValue)){
document.getElementById('idError').innerHTML = "Value Should be an integer.";
document.getElementById(textBoxId).focus();
return false;
}else if(idValue < 1 || idValue > 4094){
document.getElementById('idError').innerHTML = "Range should be 1 - 4094.";
document.getElementById(textBoxId).focus();
return false;
}else if(st){
document.getElementById('idError').innerHTML = ""+idValue+" already exist in list.";
document.getElementById(textBoxId).focus();
return false;
}
else{
document.getElementById(selBoxId).options.add(opt);
opt.text = idValue;
opt.value = idValue;
opt.title = idValue;
}
}
if(btnId == 'addRoles'){
var disallowRole   = document.getElementById('disallowRoles');
var airGroupDisallowRoles   = document.getElementById('airGroupDisallowRoles').value;
var roleLength = disallowRole.length;
for(var i = 0; i < roleLength; i++){
if(disallowRole.options[i].value == airGroupDisallowRoles){
var st = true;
break;
}
}
if(st){
document.getElementById('idError').innerHTML = ""+idValue+" already exist in list.";
document.getElementById(textBoxId).focus();
return false;
}
else{
document.getElementById(selBoxId).options.add(opt);
opt.text = idValue;
opt.value = idValue;
opt.title = idValue;
}
}
if(btnId == 'addId'){
var reg = /^(_[a-zA-Z0-9]+[a-zA-Z0-9\-]*\.{1})+(_tcp|_udp)$/;
var disallowIDs   = document.getElementById('serviceId');
var airGroupID   = document.getElementById('airGroupIdInput').value;
var IDLength = disallowIDs.length;
for(var i = 0; i < IDLength; i++){
if(disallowIDs.options[i].value == airGroupID){
var st = true;
break;
}
}
if(reg.test(idValue) == false && this.valdiateDLNAId(text) == false){
document.getElementById('idError').innerHTML = "The format should be \" _abc._tcp/udp,_abc-def._tcp/udp or urn:schemas-upnp-org:device:MediaServer:1 \".";
document.getElementById('idError').style.color='red';
document.getElementById(textBoxId).focus();
return false;
}else if(st){
document.getElementById('idError').innerHTML = ""+idValue+" already exist in list.";
document.getElementById(textBoxId).focus();
return false;
}else if(idValue.split(".")[0].length > 27){
document.getElementById('idError').innerHTML = "Invalid Syntax! It should be _<string>. with max label size 64, repeated till terminated by _tcp or _udp";
document.getElementById('idError').style.color='red';
document.getElementById(textBoxId).focus();
return false;
}else{
document.getElementById(selBoxId).options.add(opt);
opt.text = idValue;
opt.value = idValue;
opt.title = idValue;
}
}
document.getElementById(textBoxId).value = "";
}
}
this.erageErrorMessage = function(val){
document.getElementById('idError').innerHTML = "";
}
this.valdiateDLNAId = function(text) {
var arr = text.split(":");
if(arr.length != 5) {
return false;
}
if(arr[0] != "urn") {
return false;
}
if(arr[2] != "device" && arr[2] != "service") {
return false;
}
if(arr[4].length == 0){
return false;
}
var int = Number(arr[4]);
if(isNaN(int)) {
return false;
}
if( int % 1 != 0 ) {
return false;
}
}
this.addAirGroupData = function(){
var str1 = "";
str1 += "<div id='addContent'>";
str1 += "<div class='containerheader'><h3>AirGroup Service</h3></div>";
str1 += "<table class='datatable'><tbody>";
str1 += "<tr><td class='labelcell' width='100px'>Name</td>";
str1 += "<td colspan='4'><input type='text' name='airGroupName' id='airGroupName' class='textbox'></td></tr>";
str1 += "<tr><td class='labelcell' width='100px'>Description</td>";
str1 += "<td colspan='4'><input type='text' name='airGroupDesc' id='airGroupDesc' class='textbox'></td></tr>";
str1 += "<tr><td class='labelcell' valign='top'>Disallow Roles</td>";
str1 += "<td width='139px' valign='top'><input type='text' name='airGroupDisallowRoles' id='airGroupDisallowRoles' class='textbox' valign='middle' onkeypress='airGroup_Config.erageErrorMessage(2)'></td>";
str1 += "<td  valign='top'>&nbsp;&nbsp;<div style='float:left'><input type='button' onclick='airGroup_Config.addServiceIds(\"airGroupDisallowRoles\",\"disallowRoles\",2,\"addRoles\")' class='button' value='Add' name='addRoles' id='addRoles'></div></td>";
str1 += "<td valign='top' width='139px'><select size='10' style='width:139px;height:58px;overflow-x:auto;overflow-y:auto;' name='disallowRoles' id='disallowRoles'></select></td>";
str1 += "<td valign='top'><input type='button' class='button' value='Remove' name='delVlan' id='delVlan' onClick='airGroup_Config.DeleteExistingData(\"disallowRoles\")'>";
str1 += "<input id='errorMsg_2' type='hidden' value='Please add the Disallow Roles.'></span></td></tr>";
str1 += "<tr><td valign='top'class='labelcell'>Disallow VLANs</td>";
str1 += "<td width='139px' valign='top'><input type='text' name='airGroupDisallowVlans' id='airGroupDisallowVlans' class='textbox' valign='middle' onkeypress='airGroup_Config.erageErrorMessage(3)'></td>";
str1 += "<td  valign='top'>&nbsp;&nbsp;<div style='float:left'><input type='button' onclick='airGroup_Config.addServiceIds(\"airGroupDisallowVlans\",\"disallowVlans\",3,\"addVlans\")' class='button' value='Add' name='addVlans' id='addVlans'></td>";
str1 += "<td valign='top' width='139px'><select size='10' style='width:139px;height:58px;overflow-x:auto;overflow-y:auto;' name='disallowVlans' id='disallowVlans'></select></td>";
str1 += "<td valign='top'><input type='button' class='button' value='Remove' name='delVlan' id='delVlan' onClick='airGroup_Config.DeleteExistingData(\"disallowVlans\")'>";
str1 += "<input id='errorMsg_3' type='hidden' value='Please add the Disallow VLANs.'></span></td></tr>";
str1 += "<tr><td class='labelcell' valign='top'>Service IDs</td>";
str1 += "<td width='139px' valign='top'><input type='text' name='airGroupIdInput' id='airGroupIdInput' class='textbox' valign='middle' onkeypress='airGroup_Config.erageErrorMessage(1)'></td>";
str1 += "<td valign='top'><input type='button' onclick='airGroup_Config.addServiceIds(\"airGroupIdInput\",\"serviceId\",1,\"addId\")' class='button' value='Add' name='addId' id='addId'></td>";
str1 += "<td valign='top' width='139px'><select size='10' style='width:139px;height:58px;overflow-x:auto;overflow-y:auto;' name='serviceId' id='serviceId'></select></td>";
str1 += "<td valign='top'><input type='button' class='button' value='Remove' name='delVlan' id='delVlan' onClick='airGroup_Config.DeleteExistingData(\"serviceId\")'>";
str1 += "<input id='errorMsg_1' type='hidden' value='Please add the Service IDs.'></span></td></tr>";
str1 += "<tr><td colspan='4'><div id='idError'></div></td></tr><tr><td width='100px'></td>";
str1 += "<td></td><td></td><td></td><td valign='right'><input type='button' class='button' value='Ok' name='addAirGroupValues' id='addAirGroupValues' onClick='airGroup_Config.addAirGroupDataToTable(\"\")'>&nbsp;&nbsp;&nbsp;<input type='button' class='button' value='Cancel' name='cancelirGroupValues' id='cancelirGroupValues' onClick='airGroup_Config.cancalAirGroup()'></td></tr>";
str1 += "</tr></tbody></table>";
str1 += "</div>";
document.getElementById('containtDiv').innerHTML = str1;
document.getElementById('tabContainer').style.display='none';
document.getElementById('commandBar').style.display='none';
}
this.cancalAirGroup = function(){
document.getElementById('containtDiv').innerHTML = "";
document.getElementById('tabContainer').style.display='block';
document.getElementById('commandBar').style.display='block';
}
this.addAirGroupDataToTable = function(rowIndx){
var airGroupName    = "";
airGroupName        = document.getElementById('airGroupName').value;
var serviceId       = document.getElementById('ids');
var airGroupDesc    = document.getElementById('airGroupDesc').value;
var disallowRoles   = document.getElementById('roles');
var disallowVlans   = document.getElementById('vlanstxt');
var sautotagging    = document.getElementById('sautotagging');
var trObj           = document.getElementById("row_"+rowIndx);
var serviceSts      = document.getElementById('status').checked;
if(rowIndx !='' && this.defaultAirGrpObj[rowIndx]){
var status = this.defaultAirGrpObj[rowIndx].airGroupStatus;
}
var allServiceId   = new Array;
var allroles       = new Array;
var allVlans       = new Array;
var allSautotag    = new Array;
var serviceName    = '';
var description    = '';
var tbl = document.getElementById('airGroupContentTable');
if(tbl.rows) {
var rowCount = tbl.rows.length;
for(var i = 0; i < rowCount; i++){
if(tbl.rows[i].children[1] == undefined) {
continue;
}
var prsntName = tbl.rows[i].children[1].title;
if ( prsntName == airGroupName && rowIndx == ''){
document.getElementById('idError').innerHTML = "AirGroup all ready exist.";
document.getElementById('idError').style.color='red';
document.getElementById('airGroupName').focus();
return false;
break;
}
}
}
if(airGroupName == ""){
document.getElementById('idError').innerHTML = "AirGroup name can not be blank.";
document.getElementById('idError').style.color='red';
document.getElementById('airGroupName').focus();
return false;
}else{
serviceName = airGroupName;
var idLength = serviceId.length;
for(var i = 0; i < idLength; i++){
if (serviceId.options[i].value)
allServiceId.push(serviceId.options[i].value);
}
description    = airGroupDesc;
var rolesLength = disallowRoles.length;
for(var i = 0; i < rolesLength; i++){
if (disallowRoles.options[i].value)
allroles.push(disallowRoles.options[i].value);
}
allVlans = disallowVlans.value.split(",");
var temVlanArr = [];
var st = false;
for(var i = 0; i < allVlans.length; i++){
var idValue = allVlans[i].trim();
if (idValue.length > 0) {
if(temVlanArr.indexOf(idValue) > -1){
document.getElementById('idError').innerHTML = ""+idValue+" already exist in list.";
disallowVlans.focus();
st = true;
break;
}
if(idValue < 1 || isNaN(idValue)||(idValue.indexOf(".")!==-1)){
document.getElementById('idError').innerHTML = "Value Should be an integer.";
disallowVlans.focus();
st = true;
break;
}else if(idValue < 1 || idValue > 4094){
document.getElementById('idError').innerHTML = "Range should be 1 - 4094.";
disallowVlans.focus();
st = true;
break;
}
temVlanArr.push(idValue);
}
}
if (st == true ) {
return false;
} else {
allVlans = temVlanArr;
}
this.sts = status;
var tbl = document.getElementById('airGroupContentTable');
var lastRow = tbl.rows.length;
var index = rowIndx;
if(rowIndx!=''){
var row1 = document.getElementById("row_"+rowIndx);
for(var t=7; t>=0;t--){
row1.deleteCell(t);
}
try {
airGroupObj[serviceName].editStatus = 1;
}catch(err) {
}
airGroupDelSts = 1;
} else {
row1  = tbl.insertRow(lastRow);
index = Number(document.getElementById("airGroupContentTableLength").value)+1;
row1.setAttribute("id", "row_"+index);
}
var cell0 = row1.insertCell(0);
cell0.innerHTML = "<input  class='radiocheckbox'  value='"+index+"' type='checkbox' name='airGroupCheckbox'>";
cell0.setAttribute("width", "3%");
var cell1 = row1.insertCell(1);
cell1.setAttribute("id", "cell_"+index+"_"+1);
if(serviceName.length > 12)
cell1.innerHTML = "<div  style='color:blue;cursor:pointer;' onclick='airGroup_Config.inlineEditAG(\""+cell1.id+"\",\""+index+"\",\""+serviceName+"\");' id='nameDiv_"+index+"' >"+serviceName.substring(0,18)+""+("...")+"</div>";
else
cell1.innerHTML = "<div  style='color:blue;cursor:pointer;' onclick='airGroup_Config.inlineEditAG(\""+cell1.id+"\",\""+index+"\",\""+serviceName+"\");' id='nameDiv_"+index+"' >"+serviceName+"</div>";
cell1.setAttribute("title", serviceName);
var cell2 = row1.insertCell(2);
if(description.length > 18)
cell2.innerHTML = description.substring(0,18)+""+("...");
else
cell2.innerHTML = description;
cell2.setAttribute("title", description);
var cell3 = row1.insertCell(3);
if(allroles.join(",").length > 18)
cell3.innerHTML = allroles.join(",").substring(0,18)+""+("...");
else
cell3.innerHTML = allroles.join(",");
cell3.setAttribute("title", allroles.join(","));
var cell4 = row1.insertCell(4);
if(allVlans.join(",").length > 18)
cell4.innerHTML = allVlans.join(",").substring(0,18)+""+("...");
else
cell4.innerHTML = allVlans.join(",");
cell4.setAttribute("title", allVlans.join(","));
var cell5 = row1.insertCell(5);
var x = sautotagging.selectedIndex;
var y = sautotagging.options;
cell5.innerHTML =  y[x].text;
cell5.setAttribute("title", y[x].text);
var sAutotagLength = allSautotag.length;
for(var i = 0; i < sAutotagLength; i++){
if (sAutotagLength.options[i].value)
allSautotag.push(sAutotagLength.options[i].value);
}
var cell6 = row1.insertCell(6);
if(allServiceId.join(",").length > 18)
cell6.innerHTML = allServiceId.join(",").substring(0,18)+""+("...");
else
cell6.innerHTML = allServiceId.join(",");
cell6.setAttribute("title", allServiceId.join(","));
var cell7 = row1.insertCell(7);
if(rowIndx !=''){
if(serviceSts) {
cell7.innerHTML = "Enabled";
airGroupStsObj[airGroupName] = {"old":status,"new":"Enabled"};
} else {
cell7.innerHTML = "Disabled";
airGroupStsObj[airGroupName] = {"old":status,"new":"Disabled"};
}
}
else {
if(serviceSts == true) {
var status = 'Enabled';
} else {
var status = 'Disabled';
}
cell7.innerHTML = status;
}
document.getElementById('idError').innerHTML = '';
document.getElementById('tabContainer').style.display='block';
airGroup_Config.closeInlineEditAG()
disAllRls = [];
disAllVls = [];
disAllIds = [];
disAllSautotag = [];
if (rowIndx == "") {
var node = document.getElementById("airGroupContentTableLength");
var nodeValue = node.value ;
node.value = Number(nodeValue)+1;
}
}
document.getElementById('commandBar').style.display='block';
}
this.getAirGroupObj = function() {
var dataNodeMain = null;
var execCommand = "?show airgroupservice";
xDocsvs = WebUtil.execXml(WebUtil.execCommandContextXml + execCommand);
if (xDocsvs != null) {
dataNodeMain = WebUtil.getResult(xDocsvs);
}
if (WebUtil.isError(dataNodeMain)) {
return;
}
return dataNodeMain;
}
this.editData = function(serviceVal,rowCount){
var name = serviceVal;
var desc = airGroupObj[serviceVal].description;
var roles = airGroupObj[serviceVal].DisallowedRole;
var airGroupRoles_opt;
var VLAN = airGroupObj[serviceVal].disallowedVLANs;
var airGroupVLAN_opt;
var ID = airGroupObj[serviceVal].airgroupId;
var airGroupID_opt;
var sAutotag = airGroupObj[serviceVal].airgroupAutotag;
var airGroupAutotag_opt;
for(var i = 0; i < roles.length; i++){
airGroupRoles_opt += "<option title="+ roles[i] +">"+ roles[i] +"</option>";
}
for(var i = 0; i < VLAN.length; i++){
airGroupVLAN_opt += "<option title="+ VLAN[i] +">"+ VLAN[i] +"</option>";
}
for(var i = 0; i < ID.length; i++){
airGroupID_opt += "<option title="+ ID[i] +">"+ ID[i] +"</option>";
}
for(var i = 0; i < sAutotag.length; i++){
airGroupAutotag_opt += "<option title="+ sAutotag[i] +">"+ sAutotag[i] +"</option>";
}
var execCommand = "?show airgroup status";
xDocsvs = WebUtil.execXml(WebUtil.execCommandContextXml + execCommand);
if (xDocsvs != null) {
dataNode = WebUtil.getResult(xDocsvs);
}
if (WebUtil.isError(dataNode)) {
return;
}
var nodeLength = dataNode.childNodes[5].childNodes.length;
for(var c = 1; c < nodeLength; c++){
var airGroupKey = dataNode.childNodes[5].childNodes[c].childNodes[0].childNodes[0].nodeValue;
if(serviceVal == airGroupKey){
var airGroupStatus = dataNode.childNodes[5].childNodes[c].childNodes[1].childNodes[0].nodeValue;
var status = airGroupStatus;
}
}
if(status == 'Enabled')
var sts = "checked = 'checked'";
else
var sts = "";
var style = "";
if(serviceVal == 'allowall' || serviceVal == 'static'){
style = "style='display:none'";
}
if(status == 'Enabled')
var chkStatus = true;
else
var chkStatus = false;
airGroupStsArrBeforEdit.push(chkStatus);
var str1 = "";
str1 += "<div id='addContent'>";
str1 += "<div class='containerheader'><h3>Edit AirGroup Service - "+ serviceVal +"</h3></div>";
str1 += "<table class='datatable'><tbody>";
str1 += "<tr><td class='labelcell' width='100px'>Name</td>";
str1 += "<td colspan='4'><span style='font-weight:bold'>"+ serviceVal +"</span><input type='hidden' name='airGroupName' id='airGroupName' class='textbox' readonly='readonly' value='"+ serviceVal +"'></td></tr>";
str1 += "<tr "+style+"><td class='labelcell' width='100px'>Description</td>";
str1 += "<td colspan='4'><input "+this.inputTextStatus+" type='text' name='airGroupDesc' id='airGroupDesc' value='"+ desc +"'></td></tr>";
str1 += "<tr><td class='labelcell' valign='top'>Disallow Roles</td>";
str1 += "<td width='139px' valign='top'><input type='text' name='airGroupDisallowRoles' id='airGroupDisallowRoles' class='textbox' valign='middle' onkeypress='airGroup_Config.erageErrorMessage(2)'></td>";
str1 += "<td valign='top'><input type='button' onclick='airGroup_Config.addServiceIds(\"airGroupDisallowRoles\",\"disallowRoles\",2,\"addRoles\")' class='button' value='Add' name='addRoles' id='addRoles'></td>";
str1 += "<td valign='top' width='139px'><select size='10' style='width:139px;height:58px;overflow-x:auto;overflow-y:auto;' name='disallowRoles' id='disallowRoles'>"+ airGroupRoles_opt +"</select></td>";
str1 += "<td valign='top'><input type='button' class='button' value='Remove' name='delVlan' id='delVlan' onClick='airGroup_Config.DeleteExistingData(\"disallowRoles\")'>";
str1 += "<input id='errorMsg_2' type='hidden' value='Please add the Disallow Roles.'></span></td></tr>";
str1 += "<tr><td class='labelcell' valign='top'>Disallow VLANs</td>";
str1 += "<td width='139px' valign='top'><input type='text' name='airGroupDisallowVlans' id='airGroupDisallowVlans' class='textbox' valign='middle' onkeypress='airGroup_Config.erageErrorMessage(3)'></td>";
str1 += "<td valign='top'><input type='button' onclick='airGroup_Config.addServiceIds(\"airGroupDisallowVlans\",\"disallowVlans\",3,\"addVlans\")' class='button' value='Add' name='addVlans' id='addVlans'></td>";
str1 += "<td valign='top' width='139px'><select multiple='multiple' size='10' style='width:139px;height:58px;overflow-x:auto;overflow-y:auto;' name='disallowVlans' id='disallowVlans'>"+ airGroupVLAN_opt +"</select><span></td>";
str1 += "<td valign='top'><input type='button' class='button' value='Remove' name='delVlan' id='delVlan' onClick='airGroup_Config.DeleteExistingData(\"disallowVlans\")'>";
str1 += "<input id='errorMsg_3' type='hidden' value='Please add the Disallow VLANs.'></td></tr>";
str1 += "<tr "+style+"><td class='labelcell' valign='top'>Service IDs</td>";
str1 += "<td width='139px' valign='top'><input type='text' name='airGroupIdInput' id='airGroupIdInput' class='textbox' valign='middle' onkeypress='airGroup_Config.erageErrorMessage(1)'></td>";
str1 += "<td valign='top'><input type='button' onclick='airGroup_Config.addServiceIds(\"airGroupIdInput\",\"serviceId\",1,\"addId\")' class='button' value='Add' name='addId' id='addId'></td>";
str1 += "<td valign='top' width='139px'><select size='10' style='width:139px;height:58px;overflow-x:auto;overflow-y:auto;' name='serviceId' id='serviceId'>"+ airGroupID_opt +"</select></td>";
str1 += "<td valign='top'><input type='button' class='button' value='Remove' name='delVlan' id='delVlan' onClick='airGroup_Config.DeleteExistingData(\"serviceId\")'>";
str1 += "<input id='errorMsg_1' type='hidden' value='Please add the Service IDs.'></span></td></tr>";
str1 += "<tr><td class='labelcell' width='100px' valign='top'>Status</td>";
str1 += "<td colspan='4' valign='top'><input class='radiocheckbox' type='checkbox' name='status' id='status' class='radiocheckbox' "+ sts +"></td></tr>";
str1 += "<tr><td colspan='4'><div id='idError'></div></td></tr><tr><td width='100px'></td>";
str1 += "<td></td><td></td><td><td valign='right'><input type='button' class='button' value='Ok' name='addAirGroupValues' id='addAirGroupValues' onClick='airGroup_Config.addAirGroupDataToTable(" + rowCount + ")'>&nbsp;&nbsp;&nbsp;<input type='button' class='button' value='Cancel' name='cancelirGroupValues' id='cancelirGroupValues' onClick='airGroup_Config.cancalAirGroup()'></td></tr>";
str1 += "</tr></tbody></table>";
str1 += "</div>";
document.getElementById('containtDiv').innerHTML = str1;
document.getElementById('tabContainer').style.display='none';
document.getElementById('commandBar').style.display='none';
airGroupObj[serviceVal].editStatus = 1;
}
this.DeleteExistingData = function(id){
var x=document.getElementById(id);
x.remove(x.selectedIndex);
airGroupDelSts = 1;
}
this.updateAirGroupDataToTable = function (rowIndex){
var serviceId       = document.getElementById('serviceId');
var airGroupDesc    = document.getElementById('airGroupDesc').value;
var disallowRoles   = document.getElementById('disallowRoles');
var disallowVlans   = document.getElementById('disallowVlans');
var status          = document.getElementById('status').checked;
var tbl = document.getElementById('airGroupContentTable');
var row1 = tbl.insertRow(rowIndex);
var cell1 = row1.insertCell(1);
cell1.innerHTML = airGroupDesc;
}
this.deleteData = function(rowIndx){
var chkedBoxVals = this.getChkedBoxValue();
var tbl = document.getElementById('airGroupContentTable');
for (var i=0;i<chkedBoxVals.length;i++) {
var row = document.getElementById("row_"+chkedBoxVals[i]);
var serviceName = row.children[1].title;
delete airGroupObjNew[serviceName];
row.parentNode.removeChild(row);
}
airGroup_Config.closeInlineEditAG();
}
this.validateGlobalSetting=function(){
var errorData="";
var cppmSrvQueryInterval = document.getElementById("cppmSrvQueryInterval").value;
cppmSrvQueryInterval = Number(cppmSrvQueryInterval);
if((cppmSrvQueryInterval!="")&&(!WebUtil.checkRange(cppmSrvQueryInterval,1,24)) || (cppmSrvQueryInterval % 1 != 0)) {
errorData+= "Configure  cppm server query interval.value should be between 1 to 24 hours <br>";
}
var cppmAaaSrvUdpPort = document.getElementById('cppmAaaSrvUdpPort').value ;
if((cppmAaaSrvUdpPort!="")&&(!WebUtil.checkRange(cppmAaaSrvUdpPort,0,65535)))
errorData+= "Configure UDP port to receive RFC 3576 server requests. value should be between 0 and 65535 \n";
var cppmAaaSrvDeadTime = document.getElementById('cppmAaaSrvDeadTime').value;
if((cppmAaaSrvDeadTime!="")&&(!WebUtil.checkRange(cppmAaaSrvDeadTime,0,60)))
errorData+= "Configure dead time for a down Server value should be between 0 and 60 \n ";
if (errorData.length > 0) {
document.getElementById("result").innerHTML = "<span style='color:red;'>"+errorData+"</span>";
return false;
}
return true;
}
this.enableDisable = function(flag){
var chkedBoxVals        = this.getChkedBoxValue();
for(var key in this.defaultAirGrpObj) {
var status = this.defaultAirGrpObj[key].airGroupStatus;
document.getElementById("row_"+key).children[7].innerHTML = status;
}
if (flag) {
var updateDisStatus = "Enabled";
} else {
var updateDisStatus = "Disabled";
}
for (var i=0;i<chkedBoxVals.length;i++) {
if( this.defaultAirGrpObj[chkedBoxVals[i]]) {
var  serviceName = this.defaultAirGrpObj[chkedBoxVals[i]].name;
var status = this.defaultAirGrpObj[chkedBoxVals[i]].airGroupStatus;
airGroupStsObj[serviceName] = {"old":status,"new":updateDisStatus};
}
document.getElementById("row_"+chkedBoxVals[i]).children[7].innerHTML = updateDisStatus;
}
}
this.closeInlineEditAG  = function () {
var obj = document.getElementById("parInleEdit");
if ( obj ) {
obj.parentNode.removeChild(obj);
}
obj = document.getElementById("agEditTr");
if ( obj ) {
obj.parentNode.removeChild(obj);
}
document.getElementById("addNewAG").className = "button";
var ln = Number(document.getElementById("airGroupContentTableLength").value)+1;
for (var i=0;i<ln;i++){
var elObj = document.getElementById("nameDiv_"+i);
if(elObj)
elObj.className = "";
}
}
this.closeInlineEditAGD  = function () {
var obj = document.getElementById("parInleEditAGD");
if ( obj ) {
obj.parentNode.removeChild(obj);
}
var obj = document.getElementById("agdEditTr");
if ( obj ) {
obj.parentNode.removeChild(obj);
}
document.getElementById("airGroupDomainAddNew").className = "button";
var ln = Number(document.getElementById("airGroupDomainContentTableLength").value)+1;
for (var i=0;i<ln;i++){
var elObj = document.getElementById("nameDivAGD_"+i) ;
if(elObj)
elObj.className = "";
}
document.getElementById("tableHeadDiv").style.maxHeight = "145px";
}
this.removeMultiSltOpt = function (id) {
var select      = document.getElementById(id);
var selectValue = select.value;
var value = select.selectedIndex;
if ( value < 0) {
return false;
}
select.removeChild(select[value]);
if (id == "roles") {
disAllRls.remove(selectValue);;
} else if(id == "vlans") {
disAllVls.remove(selectValue);;
} else if(id =="sautotag") {
disAllSautotag.remove(selectValue);;
} else {
disAllIds.remove(selectValue);
}
if(selectValue){
airGroup_Config.removeMultiSltOpt(id);
}
select.options.selectedIndex = 1;
airGroupDelSts = 1;
}
Array.prototype.remove = function() {
var what, a = arguments, L = a.length, ax;
while (L && this.length) {
what = a[--L];
while ((ax = this.indexOf(what)) !== -1) {
this.splice(ax, 1);
}
}
return this;
};
this.inlineEditAG  = function (tdObj,rowCount,serviceVal) {
this.closeInlineEditAG();
var airGroupRoles_opt="",airGroupVLAN_opt="",airGroupID_opt="" ;
var desc="",roles="",VLAN="",ID="",chk="",sAutoTag="";
disAllRls=[],disAllVls=[],disAllIds=[],disAllSautotag=[];
var style = "";
if (rowCount) {
var tdObj = document.getElementById(tdObj);
tdObj.children[0].className = "nameDiv";
var trObj = document.getElementById("row_"+rowCount);
desc  = trObj.children[2].title;
roles = trObj.children[3].title;
if(roles.length) roles = roles.split(",");
VLAN  = trObj.children[4].title;
if(VLAN.length) VLAN = VLAN.split(",");
sAutoTag =trObj.children[5].title;
if(sAutoTag.length) sAutoTag = sAutoTag.split(",");
ID    = trObj.children[6].title;
if(ID.length) ID = ID.split(",");
for(var i = 0; i < roles.length; i++){
airGroupRoles_opt += "<option title="+ roles[i] +">"+ roles[i] +"</option>";
disAllRls.push(roles[i]);
}
for(var i = 0; i < VLAN.length; i++){
airGroupVLAN_opt += "<option title="+ VLAN[i] +">"+ VLAN[i] +"</option>";
if (disAllVls.indexOf(VLAN[i])< 0) {
disAllVls.push(VLAN[i]);
}
}
for(var i = 0; i < sAutoTag.length; i++){
airGroupVLAN_opt += "<option title="+ sAutoTag[i] +">"+ sAutoTag[i] +"</option>";
if (disAllSautotag.indexOf(sAutoTag[i])< 0) {
disAllSautotag.push(sAutoTag[i]);
}
}
for(var i = 0; i < ID.length; i++){
airGroupID_opt += "<option title="+ ID[i] +">"+ ID[i] +"</option>";
disAllIds.push(ID[i]);
}
if (VLAN.length>0) {
var valnstr          =  "";
}
if (sAutoTag.length>0) {
var sautotag          =  "";
}
var status = trObj.children[7].innerHTML;
if(status == 'Enabled')
chk = "checked=checked";
else
chk = "";
var airGroupNameDspl = "none";
var airGroupStsDspl  = "block";
var valnstr          = disAllVls.toString();
var sautotag         = disAllSautotag.toString();
if(serviceVal == 'allowall' || serviceVal == 'static'){
style = "style='display:none'";
}
} else {
var rowCount = "";
var serviceVal = "";
var airGroupNameDspl = "block";
var airGroupStsDspl  = "block";
var valnstr          =  "";
var sautotag        = "";
style            = "";
chk = "checked=checked";
tdObj = document.getElementById("cpbw_div");
tdObj.children[0].className = "addNewAG";
}
var html  = "<div id='parInleEdit'>";
var selectedname = (sautotag=="AP-Name" ? "selected":"");
var selectedgroup = (sautotag=="AP-Group" ? "selected":"");
var selectedfqln = (sautotag=="AP-Fqln" ? "selected":"");
html += "<div id='edit2ndCont'>" +
"<div id='edit2stContVlans'>" +
"<div id='nameCont' style='display:"+airGroupNameDspl+"'> " +
"<div>Name</div> " +
"<input  type='text' name='airGroupName' id='airGroupName' value='"+ serviceVal +"'>" +
"</div>" +
"<div "+style+" id='editDesCont'>" +
"<div>Description</div>" +
"<input "+this.inputTextStatus+" type='text' value='"+desc+"' id='airGroupDesc' name='airGroupDesc'>" +
"</div>" +
"<div style='display:"+airGroupStsDspl+"' id='editSatsCont'>" +
"<div>Enable</div>" +
"<input type='checkbox' "+chk+" class='radiocheckbox' id='status' name='status'>" +
"</div>" +
"<div id='editDisVlanCont'>" +
"<div>Disallow VLANs</div>" +
"<input "+this.inputTextStatus+"  type='text' id='vlanstxt' name='vlanstxt' value='"+valnstr+"' >&nbsp;&nbsp;" +
"<img width='15' height='15' align='absmiddle' src='/images/help.trans.gif' onmouseover='WebUtil.showToolTipHelp(event,\"Onclick this field will show all the Vlans, also you can type a new Vlan, which suggest from the existing Vlans\",\"Auto-Suggested VLANS\")' onMouseout='WebUtil.hideToolTipHelp(event)'>"+
"</div>" +
"<div id='editSautotagging'>" +
"<span>Auto Associate</span> <span style='padding-left:31px;'><select type='text' id='sautotagging' name='sautotagging' "+this.autoAssociateDisable+"><option value='' selected> </option><option value='apname' "+selectedname+">AP-Name</option><option value='apgroup' "+selectedgroup+">AP-Group</option><option value='apfqln' "+selectedfqln+">AP-Fqln</option></select></span>" +
"</div>" +
"</div>" +
"<div id='edit2stContRoles'><div>Disallow Roles</div>" +
"<div><div class='multipleContainer' style='float:left;'>" +
"<select "+this.buttonStatus+" multiple='multiple' style='width: 100%;height: 75px;' id='roles' ><option></option>"+ airGroupRoles_opt +
"</select>" +
"<input "+this.inputTextStatus+"  type='text' id='rolestxt' value='Add disallow roles...' class='listinput' onkeypress='airGroup_Config.addthis(event,this,\"roles\");' onfocus='javascript:if(this.value==\"Add disallow roles...\")this.value=\"\";' onblur='javascript:if(this.value==\"\")this.value=\"Add disallow roles...\";' />" +
"</div>"+
"<div class='addRemoveButton'><input "+this.buttonStatus+" onclick='airGroup_Config.addMultiSltOpt(\"rolestxt\",\"roles\")' type='button' value='Add' class='button'><br><br>" +
"<input "+this.buttonStatus+" onclick='airGroup_Config.removeMultiSltOpt(\"roles\")' type='button' value='Remove' class='button'></div>"+
"</div></div>" +
"<div "+style+" id='edit2stContServiceId'><div class='addRemoveCntrTitle'>Service IDs</div>" +
"<div><div class='multipleContainer' style='float:left;'>" +
"<select "+this.buttonStatus+" multiple='multiple' style='width: 100%;height: 75px;' id='ids' ><option></option>" +
airGroupID_opt+
"</select>" +
"<input "+this.inputTextStatus+" type='text' id='idstxt' value='Add Service ID...' class='listinput' onkeypress='airGroup_Config.addthis(event,this,\"Service ID\");' onfocus='javascript:if(this.value==\"Add Service ID...\")this.value=\"\";' onblur='javascript:if(this.value==\"\")this.value=\"Add Service ID...\";' />" +
"</div>"+
"<div class='addRemoveButton'><input "+this.buttonStatus+" onclick='airGroup_Config.addMultiSltOpt(\"idstxt\",\"ids\")' type='button' value='Add' class='button'><br><br>" +
"<input "+this.buttonStatus+" onclick='airGroup_Config.removeMultiSltOpt(\"ids\")' type='button' value='Remove' class='button'></div>"+
"</div></div>" +
"</div><div style='clear:both;'></div>";
html += "<div id='edit3rdCont'>" +
"<div style='float:right;' ><input class='button' onclick='airGroup_Config.addAirGroupDataToTable(\""+rowCount+"\")' type='button' Value='Ok'>&nbsp;&nbsp;&nbsp;" +
"<input class='button' type='button' onclick='airGroup_Config.closeInlineEditAG()' Value='Cancel'></div>" +
"<div id='idError' style='color: red;clear:both;'></div>" +
"</div>" +
"<div style='clear:both;'></div>";
html += "</div>";
if ( rowCount ) {
var target = document.getElementById("row_"+rowCount);
var row1 = document.createElement('tr');
row1.setAttribute("id", "agEditTr");
row1.setAttribute("class", "datatableplaintr");
var cell0 = row1.insertCell(0);
cell0.setAttribute("colspan", "8");
cell0.innerHTML = html;
target.parentNode.insertBefore(row1, target.nextSibling );
} else {
var oldHtml     = tdObj.innerHTML;
tdObj.innerHTML = html +oldHtml;
}
if(this.isMaster != "Local")
WebUtil.autoComplete("vlanstxt",this.vlanIds,'allowMultiple','singlestrAllowOnly');
}
this.addthis = function(e,_this,tx) {
if(e && e.keyCode == 13 && _this.value && (_this.value!="Add disallow "+tx+"..." || _this.value!="Add "+tx+"...")){
this.addMultiSltOpt(_this.id,tx);
}
}
this.addMultiSltOpt = function (id,tx) {
var text = document.getElementById(id).value;
var st = false;
if((text == "Add disallow "+tx+"..." || text =="Add "+tx+"...")){
return false;
}
if ( text ) {
var arr = [];
if (tx == "roles") {
for(var i = 0; i < disAllRls.length; i++){
if(disAllRls[i] == text){
var st = true;
break;
}
}
if(st){
document.getElementById('idError').innerHTML = ""+text+" already exist in list.";
document.getElementById(id).focus();
return false;
}
disAllRls.push(text);
arr = disAllRls;
}else if(tx == "vlans"){
disAllVls.push(text);
arr = disAllVls;
}else if(tx == "Ip-Address"){
if ( WebUtil.validateIP(text) != "") {
alert(WebUtil.validateIP(text))
return false;
}
var obj    = document.getElementById("ipAddressAGD");
var optLen = obj.children.length;
if(optLen){
for (var i = 0;i<optLen;i++) {
var val = obj.children[i].value;
if(val)
arr.push(val)
}
for(var i = 0; i < arr.length; i++){
if(arr[i] == text){
var st = true;
break;
}
}
if(st){
document.getElementById('idError').innerHTML = ""+text+" already exist in list.";
document.getElementById(id).focus();
return false;
}
arr.push(text);
}
tx = "ipAddressAGD";
}else{
var reg = /^(_[a-zA-Z0-9]+[a-zA-Z0-9\-]*\.{1})+(_tcp|_udp)$/;
for(var i = 0; i < disAllIds.length; i++){
if(disAllIds[i].value == text){
var st = true;
break;
}
}
if(reg.test(text) == false && this.valdiateDLNAId(text) == false){
document.getElementById('idError').innerHTML = "The format should be \" _abc._tcp/udp, _abc-def._tcp/udp or urn:schemas-upnp-org:device:MediaServer:1 \".";
document.getElementById('idError').style.color='red';
document.getElementById(id).focus();
return false;
}else if(st){
document.getElementById('idError').innerHTML = ""+text+" already exist in list.";
document.getElementById(id).focus();
return false;
}
disAllIds.push(text);
arr = disAllIds;
tx = "ids";
}
this.addoption(text,tx,id,arr);
}
}
this.addoption = function(t,tx,id,arr){
document.getElementById(tx).innerHTML = "";
var opt    = document.createElement("option");
var select = document.getElementById(tx);
select.options.add(opt);
for (var i=arr.length-1;i>=0;i--) {
var opt = document.createElement("option");
select.options.add(opt);
opt.text  = arr[i];
opt.value = arr[i];
}
document.getElementById(id).focus();
document.getElementById(id).value = "";
document.getElementById(tx).options.selectedIndex = 1;
}
this.getChkedBoxValue = function(){
var checkboxes = document.getElementsByName('airGroupCheckbox');
var vals = [];
for (var i=0, n=checkboxes.length;i<n;i++) {
var indCkBox = checkboxes[i];
if (indCkBox.checked)
vals.push(indCkBox.value);
}
return vals;
}
this.fetchGlobalSettingCmds=function(){
var commands = new Array ();
var airgrpMDNSEnable =  document.getElementById("airgrpMDNSEnable");
var airgrpMDNSSelTxt =  airgrpMDNSEnable.options[airgrpMDNSEnable.selectedIndex].text;
var airgrpDLNAEnable =  document.getElementById("airgrpDLNAEnable");
var airgrpDLNASelTxt =  airgrpDLNAEnable.options[airgrpDLNAEnable.selectedIndex].text;
var airgrpEnable=document.getElementById("airgrpEnable");
if(airgrpEnable.options[airgrpEnable.selectedIndex].text!=airGrpGlobalConfig.Status ) {
if(airgrpEnable.value == "enable" && airgrpMDNSSelTxt == "Enabled" && airgrpDLNASelTxt == "Enabled"){
commands[commands.length] ="airgroup enable";
} else if(airgrpEnable.value == "disable" && airgrpMDNSSelTxt == "Disabled" && airgrpDLNASelTxt == "Disabled"){
commands[commands.length] ="airgroup disable";
}
}
if(airgrpMDNSSelTxt!=airGrpGlobalConfig.MDNSStatus)
commands[commands.length] ="airgroup mdns " + airgrpMDNSEnable.value;
if(airgrpDLNASelTxt!=airGrpGlobalConfig.DLNAStatus)
commands[commands.length] ="airgroup dlna " + airgrpDLNAEnable.value;
var cppmSrvEnforceReg=document.getElementById("cppmSrvEnforceReg");
if(cppmSrvEnforceReg.options[cppmSrvEnforceReg.selectedIndex].text!=airGrpGlobalConfig.cppmSrvEnforceReg) {
if(cppmSrvEnforceReg.value=="Enabled"){
commands[commands.length] ="airgroup cppm-server enforce-registration";
}else{
commands[commands.length] ="no airgroup cppm-server enforce-registration";
}
}
var ipv6Support=document.getElementById("ipv6Support");
if(ipv6Support.options[ipv6Support.selectedIndex].text!=airGrpGlobalConfig.ipv6Support) {
if(ipv6Support.value=="enable") {
commands[commands.length] ="airgroup ipv6";
} else {
if(airgrpEnable.value != 'disable')
commands[commands.length] ="no airgroup ipv6";
}
}
var locationDiscovery=document.getElementById("locationDiscovery");
if(locationDiscovery.options[locationDiscovery.selectedIndex].text!=airGrpGlobalConfig.locationDiscovery) {
if(locationDiscovery.value=="Enabled")
commands[commands.length] ="airgroup location-discovery enable";
else
commands[commands.length] ="airgroup location-discovery disable";
}
var cppmSrvQueryInterval = document.getElementById("cppmSrvQueryInterval").value;
cppmSrvQueryInterval = Number(cppmSrvQueryInterval);
if (airGrpGlobalConfig.queryIntrval != cppmSrvQueryInterval) {
if (cppmSrvQueryInterval == "")
commands[commands.length] = "no airgroup cppm-server query-interval " + airGrpGlobalConfig.queryIntrval;
else
commands[commands.length] = "airgroup cppm-server query-interval " + cppmSrvQueryInterval;
}
var activeWirelessDscrv=document.getElementById("activeWirelessDscrv");
if(activeWirelessDscrv.options[activeWirelessDscrv.selectedIndex].text!=airGrpGlobalConfig.activeWirelessDscrv) {
if(activeWirelessDscrv.value=="Enabled")
commands[commands.length] ="airgroup active-wireless-discovery enable";
else
commands[commands.length] ="airgroup active-wireless-discovery disable";
}
var aaaSrvGrp = document.getElementById("aaaSrvGrp").value;
if (cppmSrvAaa.srvGrp != aaaSrvGrp) {
if (aaaSrvGrp != "N/A")
commands[commands.length] = "airgroup cppm-server aaa server-group " + aaaSrvGrp;
else
commands[commands.length] = "airgroup cppm-server aaa no server-group";
}
var cppmAaaSrvUdpPort = document.getElementById('cppmAaaSrvUdpPort').value;
if (cppmAaaSrvUdpPort != cppmSrvAaa.udpPort) {
if (cppmAaaSrvUdpPort == "")
commands[commands.length] = "airgroup cppm-server aaa  no rfc3576_udp_port";
else
commands[commands.length] = "airgroup cppm-server aaa rfc3576_udp_port " + cppmAaaSrvUdpPort;
}
var cppmAaaSrvDeadTime = document.getElementById('cppmAaaSrvDeadTime').value;
if (cppmAaaSrvDeadTime != cppmSrvAaa.deadTime) {
if (cppmAaaSrvDeadTime == "")
commands[commands.length] = "airgroup cppm-server aaa no server-dead-time";
else
commands[commands.length] = "airgroup cppm-server aaa server-dead-time " + cppmAaaSrvDeadTime;
}
var rfc3576SrverArry = [];
var sel = document.getElementById('rfc3576Srver');
if(cppmSrvAaa.rfc3576Srver.length == 1 && cppmSrvAaa.rfc3576Srver[0] == "N/A")
cppmSrvAaa.rfc3576Srver=new Array();
if(sel){
for ( var i = 0; i < sel.options.length; i++)
rfc3576SrverArry.push(sel.options[i].value);
}
var addedRFC3576Srver = this.getSingleArrDiff(rfc3576SrverArry, cppmSrvAaa.rfc3576Srver);
var deletedRFC3576Server=this.getSingleArrDiff(cppmSrvAaa.rfc3576Srver, rfc3576SrverArry);
for ( var i = 0; i < addedRFC3576Srver.length; i++)
commands[commands.length] = "airgroup cppm-server aaa rfc-3576-server "+ addedRFC3576Srver[i];
for ( var i = 0; i < deletedRFC3576Server.length; i++)
commands[commands.length] = "airgroup cppm-server aaa no  rfc-3576-server "+ deletedRFC3576Server[i];
var no = "";
for ( var key in this.airGroupDomainArr ) {
if (this.airGroupDomainEditArr[key]) {
if(this.airGroupDomainArr[key][1] != this.airGroupDomainEditArr[key][key][1]) {
if (this.airGroupDomainEditArr[key][key][1] == "") {
commands[commands.length] = "airgroup domain "+"\""+key+"\""+" no description "+"\""+this.airGroupDomainArr[key][1]+"\"";
} else {
commands[commands.length] = "airgroup domain "+"\""+key+"\""+" description "+"\""+this.airGroupDomainEditArr[key][key][1]+"\"";
}
}
if(this.airGroupDomainArr[key][2] != this.airGroupDomainEditArr[key][key][2]) {
var newAllIp = this.airGroupDomainEditArr[key][key][2].split(",");
var oldIp    = this.airGroupDomainArr[key][2].split(",");
for (var i=0;i<oldIp.length;i++) {
var rs = newAllIp.indexOf(oldIp[i]);
if (rs < 0 && oldIp[i] ) {
commands[commands.length] = "airgroup domain "+"\""+key+"\""+" no ip-address "+oldIp[i];
}
}
for (var i=0;i<newAllIp.length;i++) {
var rs = oldIp.indexOf(newAllIp[i]);
if (rs < 0 && newAllIp[i]) {
commands[commands.length] = "airgroup domain "+"\""+key+"\""+" ip-address "+newAllIp[i];
}
}
}
}
}
for ( var key in this.airGroupDomainEditArr ) {
if(this.airGroupDomainEditArr[key][key] && !this.airGroupDomainArr[this.airGroupDomainEditArr[key][key][0]] ) {
commands[commands.length] = "airgroup domain "+"\""+key+"\"";
if(this.airGroupDomainEditArr[key][key][1]){
commands[commands.length] = "airgroup domain "+"\""+key+"\""+" description "+"\""+this.airGroupDomainEditArr[key][key][1]+"\"";
}
if(this.airGroupDomainEditArr[key][key][2]){
var ipArr = this.airGroupDomainEditArr[key][key][2].split(",");
for (var i=0;i<ipArr.length;i++){
commands[commands.length] = "airgroup domain "+"\""+key+"\""+" ip-address "+ipArr[i];
}
}
}
var rs = this.airGroupActiveDomainNms[key];
if ( !rs  && this.airGroupDomainEditArr[key][key] && this.airGroupDomainEditArr[key][key][3] == "Enabled") {
commands[commands.length]  = "airgroup active-domain "+"\""+key+"\"" ;
} else if( rs && this.airGroupDomainEditArr[key][key] && this.airGroupDomainEditArr[key][key][3] == "Disabled") {
commands[commands.length]  = "no airgroup active-domain "+"\""+key+"\"" ;
}
}
var agVlanIdNode        = document.getElementsByName("allowDisallowVlanTxt");
var agVlanStNode        = document.getElementsByName("allowDisallowVlanSel");
var agVlanIdValue = "" , agVlanStValue = "";
for (var i=0;i<agVlanIdNode.length;i++) {
agVlanIdValue = agVlanIdNode[i].value ;
agVlanStValue = agVlanStNode[i].value ;
if (this.AirGroupDomainVlanArr[agVlanIdValue] && this.AirGroupDomainVlanArr[agVlanIdValue].toLowerCase() != agVlanStValue.toLowerCase()) {
commands[commands.length]  = "airgroup vlan "+agVlanIdValue+" "+agVlanStValue ;
}
}
if (this.delAirGroupDomainArr.length) {
for (var i = 0;i<this.delAirGroupDomainArr.length;i++) {
commands[commands.length]  = "no airgroup domain "+ "\""+this.delAirGroupDomainArr[i]+"\"" ;
}
}
return commands;
}
this.viewCommands = function(){
var commands = new Array ();
if(document.getElementById("airgrpseccntcontiner").style.display=="block") {
if (!this.validateGlobalSetting())
return "err";
else {
commands = this.fetchGlobalSettingCmds();
return commands;
}
}
var tbl = document.getElementById('airGroupContentTable');
if(tbl.rows){
var rowCount = tbl.rows.length;
var airGroupName;
for(var i = 1; i < rowCount; i++){
if(tbl.rows[i].children[7] == undefined) {
continue;
}
var sts  = tbl.rows[i].children[7].innerHTML;
var name = tbl.rows[i].children[1].title;
var des  = tbl.rows[i].children[2].title;
var role = tbl.rows[i].children[3].title;
var vlan = tbl.rows[i].children[4].title;
var sautotag = tbl.rows[i].children[5].title;
var id   = tbl.rows[i].children[6].title;
airGroupName = name;
airGroupObjNew[airGroupName] = {};
airGroupObjNew[airGroupName]['name'] = name;
airGroupObjNew[airGroupName]['description'] = [];
if(des != "")
airGroupObjNew[airGroupName]['description'].push(des);
airGroupObjNew[airGroupName]['DisallowedRole'] = [];
if(role != "")
airGroupObjNew[airGroupName]['DisallowedRole'].push(role);
airGroupObjNew[airGroupName]['disallowedVLANs'] = [];
if(vlan != "")
airGroupObjNew[airGroupName]['disallowedVLANs'].push(vlan);
airGroupObjNew[airGroupName]['airgroupId'] = [];
if(id != "")
airGroupObjNew[airGroupName]['airgroupId'].push(id);
if(sts != "")
airGroupObjNew[airGroupName]['sts'] = sts;
airGroupObjNew[airGroupName]['airgroupAutotag'] = [];
if(sautotag != "")
airGroupObjNew[airGroupName]['airgroupAutotag'] .push(sautotag);
}
}
for(var newKey in airGroupObjNew){
if(!(newKey in airGroupObj)){
commands[commands.length] = 'airgroupservice "' +newKey+'"';
if(airGroupObjNew[newKey].description != "")
commands[commands.length] = 'airgroupservice "' +newKey +'" description "'+airGroupObjNew[newKey].description+'"';
var roles = airGroupObjNew[newKey].DisallowedRole;
if(roles != ""){
var eachRole = roles[0].split(",");
for(var i = 0; i < eachRole.length; i++){
commands[commands.length] = 'airgroupservice "' +newKey +'"  disallow-role "'+eachRole[i]+'"';
}
}
var vlans = airGroupObjNew[newKey].disallowedVLANs;
if(vlans != ""){
var eachVLANs = vlans[0].split(",");
for(var i = 0; i < eachVLANs.length; i++){
commands[commands.length] = 'airgroupservice "' +newKey +'"  disallow-vlan "'+eachVLANs[i]+'"';
}
}
var id = airGroupObjNew[newKey].airgroupId;
if(id != ""){
var eachID = id[0].split(",");
for(var i = 0; i < eachID.length; i++){
commands[commands.length] = 'airgroupservice "' +newKey +'"  id "'+eachID[i]+'"';
}
}
if(this.isMaster.toLowerCase() !== 'local'){
var sautotagging = airGroupObjNew[newKey].airgroupAutotag;
if(sautotagging != ""){
var eachsautotagging = sautotagging[0].split(",");
for(var i = 0; i < eachsautotagging.length; i++){
if(eachsautotagging[i] == "AP-Name") eachsautotagging[i] = "apname";
if(eachsautotagging[i] == "AP-Group") eachsautotagging[i] = "apgroup";
if(eachsautotagging[i] == "AP-Fqln") eachsautotagging[i] = "apfqln";
commands[commands.length] = 'airgroupservice "' +newKey +'" autoassociate "'+eachsautotagging[i]+'"';
}
}
}
if(airGroupObjNew[newKey]['sts'] == 'Disabled') {
commands[commands.length] = 'airgroup service "' +newKey +'" disable';
} else {
commands[commands.length] = 'airgroup service "' +newKey +'" enable';
}
}
}
for(var key in airGroupStsObj){
if(airGroupStsObj[key]["old"] == "Enabled" && airGroupStsObj[key]["new"] == "Disabled"){
commands[commands.length] = 'airgroup service "' +key +'" disable';
}
if(airGroupStsObj[key]["old"] == "Disabled" && airGroupStsObj[key]["new"] == "Enabled"){
commands[commands.length] = 'airgroup service "' +key +'" enable';
}
}
for(var k in airGroupObj){
if(!(k in airGroupObjNew)){
commands[commands.length] = "no airgroupservice " +"\""+k+"\"";
}
else{
if(airGroupObj[k].editStatus == 1){
var newRole = airGroupObjNew[k].DisallowedRole;
if(newRole!=""){
var newRoleArr = newRole[0].split(",");
newAddRole = airGroup_Config.getSingleArrDiff(newRoleArr,airGroupObj[k].DisallowedRole);
}
else{
var newAddRole = new Array();
}
var newVlans = airGroupObjNew[k].disallowedVLANs;
if(newVlans!=""){
var newVlanArr = newVlans[0].split(",");
newAddVlans = airGroup_Config.getSingleArrDiff(newVlanArr,airGroupObj[k].disallowedVLANs);
}
else{
var newAddVlans = new Array();
}
var newSautotag = airGroupObjNew[k].airgroupAutotag;
if(newSautotag!=""){
var newSautotagArr = newSautotag[0].split(",");
newAddSautotag = airGroup_Config.getSingleArrDiff(newSautotagArr,airGroupObj[k].airgroupAutotag);
}
else{
var newAddSautotag = new Array();
}
var newIDs = airGroupObjNew[k].airgroupId;
if(newIDs!=""){
var newIdArr = newIDs[0].split(",");
newAddIds = airGroup_Config.getSingleArrDiff(newIdArr,airGroupObj[k].airgroupId);
}
else{
var newAddIds = new Array();
}
var newDesc = airGroupObjNew[k].description;
if(newDesc[0] != airGroupObj[k].description[0]){
if(newDesc.length > 0)
commands[commands.length] = 'airgroupservice "' +k +'" description "'+airGroupObjNew[k].description+'"';
else{
commands[commands.length] = 'airgroupservice "' +k +'" no description "'+airGroupObj[k].description+'"';
}
}
if(newAddRole.length > 0 || newAddVlans.length > 0 || newAddIds.length > 0)
commands[commands.length] = 'airgroupservice "' +k+'"';
for(var s = 0; s < newAddRole.length; s++){
commands[commands.length] = 'airgroupservice "' +k +'" disallow-role "'+newAddRole[s]+'"';
}
for(var p = 0; p < newAddVlans.length; p++){
commands[commands.length] = 'airgroupservice "' +k +'" disallow-vlan "'+newAddVlans[p]+'"';
}
for(var q = 0; q < newAddIds.length; q++){
commands[commands.length] = 'airgroupservice "' +k +'" id "'+newAddIds[q]+'"';
}
if(this.isMaster.toLowerCase() !== 'local'){
for(var q = 0; q < newAddSautotag.length; q++){
if(newAddSautotag[q] == "AP-Name") newAddSautotag[q] = "apname";
if(newAddSautotag[q] == "AP-Group") newAddSautotag[q] = "apgroup";
if(newAddSautotag[q] == "AP-Fqln") newAddSautotag[q] = "apfqln";
commands[commands.length] = 'airgroupservice "' +k +'" autoassociate "'+newAddSautotag[q]+'"';
}
}
}
if(airGroupDelSts == 1 && airGroupObj[k].editStatus == 1){
var newRole = airGroupObjNew[k].DisallowedRole;
if(newRole!="")
var newRoleArr = newRole[0].split(",");
else
var newRoleArr = new Array();
newAddRole = airGroup_Config.getSingleArrDiff(airGroupObj[k].DisallowedRole,newRoleArr);
if(newAddRole.length > 0)
commands[commands.length] = 'airgroupservice "' +k+'"';
for(var s = 0; s < newAddRole.length; s++){
commands[commands.length] = 'airgroupservice "' +k +'" no disallow-role "'+newAddRole[s]+'"';
}
var newVlans = airGroupObjNew[k].disallowedVLANs;
if(newVlans!="")
var newVlanArr = newVlans[0].split(",");
else
var newVlanArr = new Array();
newAddVlans = airGroup_Config.getSingleArrDiff(airGroupObj[k].disallowedVLANs,newVlanArr);
if(newAddVlans.length > 0)
commands[commands.length] = 'airgroupservice "' +k+'"';
for(var p = 0; p < newAddVlans.length; p++){
commands[commands.length] = 'airgroupservice "' +k +'" no disallow-vlan "'+newAddVlans[p]+'"';
}
if(this.isMaster.toLowerCase() !== 'local'){
var newSautotag = airGroupObjNew[k].airgroupAutotag;
if(newSautotag ==""){
commands[commands.length] = 'airgroupservice "'+ k +'" no autoassociate';
}
}
var newIDs = airGroupObjNew[k].airgroupId;
if(newIDs!="")
var newIdArr = newIDs[0].split(",");
else
var newIdArr = new Array();
newAddIds = airGroup_Config.getSingleArrDiff(airGroupObj[k].airgroupId,newIdArr);
if(newAddIds.length > 0)
commands[commands.length] = 'airgroupservice "' +k+'"';
for(var q = 0; q < newAddIds.length; q++){
commands[commands.length] = 'airgroupservice "' +k +'" no id "'+newAddIds[q]+'"';
}
}
}
}
var commands = airGroup_Config.removeDuplicateElement(commands);
return commands;
}
this.checkUncheckAllAirgroup = function(obj,name) {
var checkboxObjs = document.getElementsByName(name);
var checkedValue = "" ;
if (checkboxObjs.length) {
if (obj.checked){
checkedValue = true ;
} else {
checkedValue = false;
}
for (var i=0;i<checkboxObjs.length;i++) {
checkboxObjs[i].checked = checkedValue ;
}
}
}
this.checkStatusIndAirGroup = function(id,name) {
var checkboxObjs = document.getElementsByName(name);
var checkedValue = "" ;
if (checkboxObjs.length) {
for (var i=0;i<checkboxObjs.length;i++) {
if (checkboxObjs[i].checked){
checkedValue = true ;
} else {
checkedValue = false;
break;
}
}
var mainCkBoxObj = document.getElementById(id);
if (checkedValue) {
mainCkBoxObj.checked = true;
} else {
mainCkBoxObj.checked = false;
}
}
}
this.removeDuplicateElement = function(arrayName)
{
var newArray=new Array();
label:for(var i=0; i<arrayName.length;i++ )
{
for(var j=0; j<newArray.length;j++ )
{
if(newArray[j]==arrayName[i])
continue label;
}
newArray[newArray.length] = arrayName[i];
}
return newArray;
}
this.getSingleArrDiff = function(fromArr,toArr) {
var retArray = new Array();
if(!(fromArr instanceof Array) || !(toArr instanceof Array))
return null;
if(fromArr == null)
return null;
for(var i=0;i<fromArr.length;i++) {
if(this.indexOf(toArr,fromArr[i]) == -1) {
retArray.push(fromArr[i]);
}
}
return retArray;
}
this.indexOf = function(arr,elem) {
for(var i=0;i<arr.length;i++) {
if(arr[i] == elem)
return i;
}
return -1;
}
this.onMacSelect = function(macAddress){
var execCommand = "? show airgroup policy-info "+ macAddress+" ";
xDocsvs = WebUtil.execXml(WebUtil.execCommandContextXml + execCommand);
if (xDocsvs != null) {
dataNode = WebUtil.getResult(xDocsvs);
}
if (WebUtil.isError(dataNode))
return;
var result = dataNode.getElementsByTagName("t");
if(result[1].childNodes[1]){
this.osharedApName = result[1].childNodes[1].childNodes[0];
this.osharedApFqln = result[2].childNodes[1].childNodes[0];
this.osharedApGroup = result[3].childNodes[1].childNodes[0];
this.osharedUser = result[4].childNodes[1].childNodes[0];
this.osharedGroup = result[5].childNodes[1].childNodes[0];
this.osharedRole = result[6].childNodes[1].childNodes[0];
var oautoTagging = result[7].childNodes[1].childNodes[0];
var oneighborhood = result[8].childNodes[1].childNodes[0];
this.osharedApName = ((this.osharedApName.hasChildNodes())  ? this.osharedApName.childNodes[0].nodeValue:"");
this.osharedApFqln = ((this.osharedApFqln.hasChildNodes()) ? this.osharedApFqln.childNodes[0].nodeValue:"");
this.osharedApGroup  = ((this.osharedApGroup.hasChildNodes()) ? this.osharedApGroup.childNodes[0].nodeValue:"");
this.osharedUser  = ((this.osharedUser.hasChildNodes())  ? this.osharedUser.childNodes[0].nodeValue:"");
this.osharedGroup = ((this.osharedGroup.hasChildNodes())  ? this.osharedGroup.childNodes[0].nodeValue:"");
this.osharedRole = ((this.osharedRole.hasChildNodes()) ? this.osharedRole.childNodes[0].nodeValue:"");
oautoTagging = ((oautoTagging.hasChildNodes())  ? oautoTagging.childNodes[0].nodeValue:"");
this.oautoTagging = oautoTagging.toLowerCase();
oneighborhood = ((oneighborhood.hasChildNodes())  ?oneighborhood.childNodes[0].nodeValue:"");
this.oneighborhood = ((oneighborhood == "Yes")?true:false);
}  else {
this.osharedApName="";
this.osharedApFqln="";
this.osharedApGroup="";
this.osharedUser="";
this.osharedGroup="";
this.osharedRole="";
this.oautoTagging="";
this.oneighborhood=true;
}
}
this.onSubmitAirGroupConfiguration = function(){
cmds = this.viewCommands();
if (cmds == "err") {
return;
}
var errstr='';
var errCode= true;
var ipv6WarningExist=false;
for (var n = 0; n < cmds.length; n++)
{
var xDoc = WebUtil.execXml(WebUtil.execCommandContextXml+"?"+cmds[n]);
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode))
{
if(WebUtil.isError(dataNode).match("service id")){
errstr +="Warning : " +cmds[n]+" - "+WebUtil.isError(dataNode) + "<br />";
errCode = false;
}else if(WebUtil.isError(dataNode).match("Command succeeded. If IPv6 support is required as well for AirGroup")){
if(!ipv6WarningExist){
errstr +="Warning : "+WebUtil.isError(dataNode) + "<br />";
ipv6WarningExist = true;
errCode = false;
}
}else {
errstr +="Error occurred while executing CLI command: " +cmds[n]+" - "+WebUtil.isError(dataNode) + "<br />";
}
}
}
if(cmds.length > 0){
document.getElementById('result').style.color = "blue";
var res = "The configuration changes may take a while... Please wait";
document.getElementById('result').innerHTML = res;
if (document.getElementById("airGroupSecondTab").className == "active") {
if(errstr.length <= 0) {
errstr = "scu";
}
if(!errCode){
color = "black";
} else {
color = "red";
}
window.setTimeout(function () {airGroup_Config.showAirGroupSubTab("airGroupSecond","airGroupFirst","airGroupPolicy","",errstr,"",color)},1000);
} else if(document.getElementById("airGroupFirstTab").className == "active") {
var color = "red";
if(!errCode){
color = "black";
}
window.setTimeout(function () {airGroup_Config.showAirGroupSubTab("airGroupFirst","airGroupSecond","airGroupPolicy","",errstr,'ss',color)},1000);
}
}
}
this.getResult = function()
{
var msg = "Operation Performed Successfully.";
var tableHTML = "";
tableHTML += "<table>"
tableHTML += "<tr><td><font color='blue'>"+msg+"</font>";
tableHTML += "</td></tr>";
tableHTML +="</table>";
var result = document.getElementById('result');
result.innerHTML = tableHTML;
}
this.toggleCommands = function(srcElem) {
var cmdDiv = document.getElementById('commands');
var resDiv = document.getElementById('result');
if( cmdDiv.style.display == "block" ) {
cmdDiv.style.display = "none";
resDiv.innerHTML = "<font color='red'>&nbsp;</font>";
srcElem.innerHTML = "View Commands";
} else {
var tempCliCmds = airGroup_Config.viewCommands();
if (tempCliCmds == "err") {
return;
}
tempCliCmds.sort();
var dispCliCmds = "";
var tableHTML = "";
tableHTML += "<table>"
tableHTML += "<tr><td>";
if(tempCliCmds && tempCliCmds.length > 0){
var y = 0;
var strquotes = '"';
var re = new RegExp(strquotes, 'g');
tableHTML += tempCliCmds[y].replace(re, "");
for(var x=0; x<tempCliCmds.length; x++ ){
var incCnt = x+1;
if(tempCliCmds.length){
var str1 = tempCliCmds[y].replace(re, "");
var str2 = tempCliCmds[x].replace(re, "");
if(str2.match(str1)){
tableHTML +="&nbsp;&nbsp;&nbsp;&nbsp;"+(str2.split(str1))[1] +"<br>";
}
else{
tableHTML += str2 +"<br>";
y=x;
}
}
}
}
else{
tableHTML += WebUtil.noChangeMsg + "<br>";
}
tableHTML += "</td></tr>";
tableHTML +="</table>";
var vm = document.getElementById('commands');
vm.innerHTML = tableHTML;
cmdDiv.style.display = 'block';
resDiv.innerHTML = "<font color='red'>&nbsp;</font>";
srcElem.innerHTML = "Hide Commands";
}
}
this.exeCommand = function(command) {
var execCommand = "?"+command;
xDocsvs = WebUtil.execXml(WebUtil.execCommandContextXml + execCommand);
if (xDocsvs != null) {
dataNode = WebUtil.getResult(xDocsvs);
}
if (WebUtil.isError(dataNode)) {
return;
}
return dataNode;
}
this.showAirGroupVlan   = function() {
var dataNode =  this.exeCommand("show airgroup vlan");
var arr = WebUtil.parseCliTable(dataNode);
arr     = arr[0] ;
this.generateStaticTable(arr,"airgroup vlan");
}
this.showAirGroupActiveDomain   = function(type) {
var dataNode =  this.exeCommand("show airgroup active-domains");
var arr = WebUtil.parseCliTable(dataNode);
arr     = arr[0] ;
this.airGroupActiveDomain    = [];
this.airGroupActiveDomainNms = [];
for ( var i = 0; i <= arr.rows.length; i++) {
if (arr.rows[i]) {
this.airGroupActiveDomain.push(arr.rows[i][0]);
this.airGroupActiveDomainNms[arr.rows[i][0]] = arr.rows[i][1];
}
}
}
this.showSearchTable = function(){
var vlanArr = [];
var dataNode= this.exeCommand("show airgroup vlan ");
if(dataNode.getElementsByTagName("r")){
var result = dataNode.getElementsByTagName("r");
for(var i = 0; i < result.length; i++){
vlanArr[i] = result[i].childNodes[0].childNodes[0].nodeValue;
}
}
var serviceArr =[];
var data =  this.exeCommand("show airgroupservice ");
if(data.getElementsByTagName("r")){
var serviceResult = data.getElementsByTagName("r");
for(var i = 0; i < serviceResult.length; i++){
if(!serviceResult[i].childNodes[0].hasChildNodes())
continue;
serviceArr.push(serviceResult[i].childNodes[0].childNodes[0].nodeValue);
}
}
var tableHTML = "<form id=\"searchform\">";
tableHTML +="<table id=\"policy-search-table\" cellspacing=\"0\" class='datatable'>";
tableHTML +="<tbody><tr><td>Mac Address</td>";
tableHTML +="<td><input type=\"text\" name=\"macAddress\"></td>";
tableHTML +="<td>Hostname</td>";
tableHTML +="<td><input type=\"text\" name=\"hostname\"></td>";
tableHTML +="<tr><td>Service Name</td>";
tableHTML += "<td><select name='services'>";
tableHTML +="<OPTION value=\"\" ";
tableHTML +=">Any";
for( var i=0; i<serviceArr.length; i++ ) {
tableHTML += "<option value='"+serviceArr[i]+"'>"+serviceArr[i]+"</option>";
}
tableHTML += "</select></td>";
tableHTML +="<td>Type</td><td><select name='type'>";
tableHTML +="<OPTION value=\"\" selected>Any";
tableHTML +="<OPTION value=\"wired\">Wired";
tableHTML +="<OPTION value=\"wireless\">Wireless";
tableHTML +="</SELECT></td></tr>";
tableHTML += "<tr><td>VLAN</td>";
tableHTML +="<td><select name=\"vlan\">";
tableHTML +="<OPTION value=\"\" ";
tableHTML +=">Any";
for( var i=0; i<vlanArr.length; i++ ) {
tableHTML += "<option value='"+vlanArr[i]+"'>"+vlanArr[i]+"</option>";
}
tableHTML += "</select></td>";
tableHTML +="<td><INPUT type=\"button\" class=\"button\" name=\"Search\" value=\"Search\" onclick=\"airGroup_Config.getSearchData()\"></td>";
tableHTML += "<td><INPUT type=\"button\" class=\"button\" name=\"Reset\" value=\"Reset\" onclick=\"airGroup_Config.resetSearchForm()\"></td></tr>";
tableHTML += "</TBODY></TABLE></form></DIV>";
tableHTML +="</div>";
document.getElementById("searchcontainer").innerHTML = tableHTML;
}
this.resetSearchForm = function(){
document.getElementById("searchform").reset();
this.getAirGroupPolicy();
if(this.policyConfiguration.style.visibility =="")
this.policyConfiguration.style.visibility ="hidden";
}
this.getSearchData = function(){
if(this.policyConfiguration.style.visibility =="")
this.policyConfiguration.style.visibility ="hidden";
var macaddress= document.getElementsByName('macAddress')[0].value;
macaddress = WebUtil.trimString(macaddress);
var hostname= document.getElementsByName('hostname')[0].value;
var type= document.getElementsByName('type')[0].value;
var vlan = document.getElementsByName('vlan')[0].value;
var services = document.getElementsByName('services')[0].value;
if ( macaddress && (!WebUtil.validateMacAddress(macaddress))) {
alert("Please enter a valid Mac Address");
return;
}
this.getAirGroupPolicy(0,10,macaddress,hostname,type,vlan,services);
}
this.apNameSelected = function(id){
var autoTagging = id.options[id.selectedIndex].value;
if(autoTagging != ""){
this.crrSharedApName.disabled = true;
this.crrSharedApName.style.background = "#f0f0f0";
this.crrneighborhood.disabled = true;
this.crrSharedApGroup.disabled = true;
this.crrSharedApGroup.style.background = "#f0f0f0";
this.crrSharedApFqln.disabled = true;
this.crrSharedApFqln.style.background = "#f0f0f0";
}
else{
this.crrSharedApName.disabled = false;
this.crrSharedApName.style.background = "#fff";
this.crrneighborhood.disabled = false;
this.crrSharedApGroup.disabled = false;
this.crrSharedApGroup.style.background = "#fff";
this.crrSharedApFqln.disabled = false;
this.crrSharedApFqln.style.background = "#fff";
}
}
this.toggleSearch = function(){
this.showSearchTable();
var vm = document.getElementById("searchcontainer");
if(vm.style.display == '') {
var sl = WebUtil.nonConfigShow("searchlink", false);
sl.innerHTML = "<H3 align='left'>Search</H3><A class='searchagain' href='javascript:void(airGroup_Config.toggleSearch())' style='right:15px'>Search</A>";
WebUtil.nonConfigShow("searchlink", true);
WebUtil.nonConfigShow("searchcontainer", false);
document.getElementById('policyTable').style.height="400px";
this.getAirGroupPolicy();
}
else {
var sl = WebUtil.nonConfigShow("searchlink", false);
sl.innerHTML = "<H3 align='left'>Search</H3><A class='searchagain' href='javascript:void(airGroup_Config.toggleSearch())' style='right:15px'>Hide Search</A>";
WebUtil.nonConfigShow("searchlink", true);
WebUtil.nonConfigShow("searchcontainer", true);
document.getElementById('policyTable').style.height="296px";
}
}
this.addNewDevice = function(elt){
this.newDevicePopup = new PopupWin("popup");
this.newDevicePopup.modal = true;
this.newDevicePopup.bordercolor = "#cccccc #cccccc #cccccc #cccccc";
this.newDevicePopup.init();
this.newDevicePopup.bg.style.width = document.body.clientWidth + "px";
var offset = this.findOffset(elt, this.newDevicePopup.div);
this.newDevicePopup.show(offset.left, offset.top, 700);
var vm = document.getElementById("popup");
var buf ="";
buf += "<table cellspacing=10 cellpadding=5>";
buf += "<tr><td>MAC Address</td><td><input type='text' name='new_macaddress' id = 'new_dvc_mac'></td></tr>";
buf += "<tr><td><input type='button' id='deviceApply' name='deviceApply' value='Add' class='button' onclick='airGroup_Config.addDevice();' >&nbsp;<input type='button' name='cancelDevice' value='Cancel' class='button'  onclick='airGroup_Config.cancelDevice();'></td></tr>";
buf +="</table>";
vm.innerHTML = buf;
vm.style.borderStyle = "solid solid solid solid";
vm.style.top = offset.top + "px";
vm.style.left = offset.left + "px";
}
this.findOffset = function(vm, div) {
var offset = new Object;
offset.left = vm.offsetLeft;
offset.top = vm.offsetTop;
var parent = div.offsetParent;
while ((vm=vm.offsetParent).tagName!="BODY") {
if (JsxwUserAgent.isIE() && vm==parent)
break;
offset.left += (vm.offsetLeft);
offset.top += (vm.offsetTop);
if (vm.parentNode && vm.parentNode.tagName=="DIV")
offset.top -= vm.parentNode.scrollTop;
}
return offset;
}
this.cancelDevice = function(){
document.getElementById('popup').style.display="none";
}
this.addDevice = function(){
var macaddress = document.getElementById('new_dvc_mac').value;
macaddress = WebUtil.trimString(macaddress);
var errstr ="";
if ( (macaddress =="") || (!WebUtil.validateMacAddress(macaddress))) {
alert("Please enter a valid Mac Address");
return;
}
var cmd = "airgroup policy "+macaddress+ " ";
var xDoc = WebUtil.execXml(WebUtil.execCommandContextXml + "?"+cmd);
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode))
{
errstr +="Error occurred while executing CLI command: " +cmd+" - "+WebUtil.isError(dataNode) + "<br />";
}
document.getElementById("popup").style.display ="none";
var msg = ((errstr)?errstr:"Operation Performed Successfully.");
var color = ((errstr)?"red":"blue");
var tableHTML = "";
tableHTML += "<table>"
tableHTML += "<tr><td><font color=\""+color+"\">"+msg+"</font>";
tableHTML += "</td></tr>";
tableHTML +="</table>";
var result = this.policyResult;
result.innerHTML = tableHTML;
this.device= true;
this.getAirGroupPolicy();
}
this.getAirGroupPolicy = function(id,page,macadd,hostname,devtype,vlan,services){
this.policyArr = [];
this.policyConfiguration.style.visibility ="hidden";
if(this.device != true)
this.policyResult.innerHTML ="";
if(id=="paginationclicked") {
var cmd      =  "show airgroup devices start "+ (this.pagingInfo["currentDisplayPage"] - 1) * this.pagingInfo["rowsPerPage"] + " page " + this.pagingInfo["rowsPerPage"];
} else {
var cmd      =  "show airgroup devices start 0 page " + this.pagingInfo["rowsPerPage"];
}
if(devtype)
cmd += " devtype "+"\""+devtype+"\"";
if(macadd)
cmd += " mac "+"\""+macadd+"\"";
if(hostname)
cmd += " hostname "+"\""+hostname+"\"";
if(vlan)
cmd += " vlan "+"\""+vlan+"\"";
if(services)
cmd += " service "+"\""+services+"\"";
var xDoc     = WebUtil.execXml( WebUtil.execCommandContextXml + "?" + cmd );
var dataNode = null;
if( xDoc != null )
dataNode = WebUtil.getResult( xDoc );
if( WebUtil.isError( dataNode ) ) {
return ;
}
var result = dataNode.getElementsByTagName("r");
for( var i=0; i< result.length; i++ ) {
var aLength = this.policyArr.length;
this.policyArr[aLength] = new Object();
this.policyArr[aLength].macAddr   = result[i].childNodes[0].childNodes[0].nodeValue;
this.policyArr[aLength].hostName = ( result[i].childNodes[1].hasChildNodes() ) ? result[i].childNodes[1].childNodes[0].nodeValue : "";
this.policyArr[aLength].type = result[i].childNodes[2].childNodes[0].nodeValue;
}
this.pagingInfo["totalPolicy"] = dataNode.childNodes[1].childNodes[0].nodeValue;
vm = document.getElementById('policyTable');
var tableHTML="";
var tableHTML ="<table class='datatable zebrastrip'  id='airGroupPolicyContentTable'><tbody>";
tableHTML += "<tr><th>MAC Address</th><th>Host Name</th><th>Type</th>";
tableHTML += "</th></tr>";
for(var i=0; i < this.policyArr.length ; i++){
tableHTML += "<tr><td><a href='javascript:void(0)'onClick='airGroup_Config.ConfigurePolicyTable((this),\"" + this.policyArr[i].macAddr + "\")' >"+this.policyArr[i].macAddr+"</a></td><td>"+this.policyArr[i].hostName+"</td><td>"+this.policyArr[i].type+"</td></tr>";
}
tableHTML += "</tbody></table>";
vm.innerHTML = tableHTML;
var  policyPagination = document.getElementById('policyPagination');
var linkHTML ="";
var pagingDiv = "";
this.pagingInfo["totalPages"] = this.pagingInfo["totalPolicy"] / this.pagingInfo["rowsPerPage"] + ( ((this.pagingInfo["totalPolicy"] % this.pagingInfo["rowsPerPage"]) > 0)? 1 : 0 );
this.pagingInfo["endDisplayPage"] = (this.pagingInfo["totalPages"] >= this.pagingInfo["countOfDisplayPageNumbers"] )? this.pagingInfo["startDisplayPage"] + this.pagingInfo["countOfDisplayPageNumbers"] - 1 : this.pagingInfo["totalPages"] ;
pagingDiv       =   "<br> <br> <div id='pagingdiv' style='background-color: #D2DAE3' align='center' position:absolute;bottom:2%;left:2%;' ><div style='display:inline'><a class='containerheader' style='left:15px;float:left;padding:2px;' href='javascript:void(0)' onclick='javascript:void(airGroup_Config.addNewDevice(this))'>Add New Device</a></div> <div style='display:inline'>" + this.getPagingDivContents() + "</div></div>";
linkHTML = linkHTML + pagingDiv+"</div>";
policyPagination.innerHTML = linkHTML;
}
this.ConfigurePolicyTable = function (obj,i){
if(this.curRow){
this.curRow.className = '';
}
var row = obj.parentNode.parentNode;
row.className = 'selectedRow';
this.curRow = row;
this.onMacSelect(i);
this.macaddress = i;
this.crrAutoTagging.value = this.oautoTagging;
this.policyConfiguration.style.visibility ="";
this.crrSharedApName.value = this.osharedApName ;
this.crrSharedApFqln.value = this.osharedApFqln;
this.crrSharedApGroup.value = this.osharedApGroup;
this.crrSharedUser.value = this.osharedUser;
this.crrSharedRole.value = this.osharedRole;
this.crrSharedGroup.value = this.osharedGroup;
this.crrneighborhood.checked =this.oneighborhood;
airGroup_Config.apNameSelected(this.crrAutoTagging);
this.policyResult.innerHTML ="";
}
this.cancelConfigurePolicy = function(){
document.getElementById("policy-config-form").reset();
airGroup_Config.apNameSelected(this.crrAutoTagging);
this.policyConfiguration.style.visibility ="hidden";
this.policyResult.innerHTML ="";
this.curRow.className = '';
}
this.deletePolicy = function(macAddress){
var errstr ="";
var result ="";
if(confirm("Do you want to delete airgroup policy configuration of this Macaddress?")){
cmd = "no airgroup policy "+this.macaddress+" ";
var xDoc = WebUtil.execXml(WebUtil.execCommandContextXml + "?"+cmd);
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode))
{ errstr +="Error occurred while executing CLI command: " +cmd+" - "+WebUtil.isError(dataNode) + "<br />";
return;
}
if(!errstr){
this.policyConfiguration.style.visibility ="hidden";
this.curRow.className = '';
}
var msg = ((errstr)?errstr:"Operation Performed Successfully.");
var color = ((errstr)?"red":"blue");
var tableHTML = "";
tableHTML += "<table>"
tableHTML += "<tr><td><font color=\""+color+"\">"+msg+"</font>";
tableHTML += "</td></tr>";
tableHTML +="</table>";
var result = this.policyResult;
result.innerHTML = tableHTML;
this.device= true;
this.getAirGroupPolicy();
} else
return;
}
this.configurePolicy = function (){
var autoTagging = this.crrAutoTagging.value;
var sharedApName = this.crrSharedApName.value;
var neighborhood = this.crrneighborhood.checked;
var sharedApGroup = this.crrSharedApGroup.value;
var sharedApFqln = this.crrSharedApFqln.value;
var sharedUser = this.crrSharedUser.value;
var sharedRole= this.crrSharedRole.value;
var sharedGroup = this.crrSharedGroup.value;
commandlist = new Array();
var count=0;
var prefix_cmd = "airgroup policy "+this.macaddress+" ";
commandlist[count++]=prefix_cmd;
if(autoTagging != this.oautoTagging){
if(autoTagging)
commandlist[count++]=prefix_cmd+"location "+autoTagging+" autoassociate ";
else
commandlist[count++]=prefix_cmd+"no location "+this.oautoTagging+" autoassociate ";
}
if(sharedApName !=this.osharedApName){
var sApName = WebUtil.trimString(sharedApName);
sApName = sApName.split(",");
for(var i = 0; i < sApName.length; i++){
if((sApName[i].length)> 63){
alert("Exceeded maximum length for one of the shared AP-Name \""+sApName[i].substr(0,45)+"...."+"\". Maximum length for each shared AP-Name is 63. ");
return;
}
};
if(sharedApName !=""){
commandlist[count++] = prefix_cmd +"no location ap-name ";
commandlist[count++]=prefix_cmd +"location ap-name \""+sApName[0]+ "\" ";
for(var i = 1; i < sApName.length; i++){
commandlist[count++] = prefix_cmd +"location ap-name add \""+sApName[i]+ "\" ";
};
}
else
commandlist[count++]=prefix_cmd +"no location ap-name ";
}
if(sharedApGroup !=this.osharedApGroup){
var sApGroup = WebUtil.trimString(sharedApGroup);
sApGroup = sApGroup.split(",");
for(var i = 0; i < sApGroup.length; i++){
if((sApGroup[i].length)> 63){
alert("Exceeded maximum length for one of the shared AP-Group \""+sApGroup[i].substr(0,45)+"...."+"\". Maximum length for each shared AP-Group is 63. ");
return;
}
};
if(sharedApGroup !=""){
commandlist[count++]=prefix_cmd +"no location ap-group ";
commandlist[count++]=prefix_cmd +"location ap-group \""+sApGroup[0]+ "\" ";
for(var i = 1; i < sApGroup.length; i++){
commandlist[count++] = prefix_cmd +"location ap-group add \""+sApGroup[i]+ "\" ";
};
}
else
commandlist[count++]=prefix_cmd +"no location ap-group ";
}
if(sharedApFqln !=this.osharedApFqln){
var sApFqln = WebUtil.trimString(sharedApFqln);
sApFqln = sApFqln.split(",");
for(var i = 0; i < sApFqln.length; i++){
if((sApFqln[i].length)> 249){
alert("Exceeded maximum length for one of the shared AP-FQLN \""+sApFqln[i].substr(0,45)+"...."+"\". Maximum length for each shared AP-FQLN is 249. ");
return;
}
};
if(sharedApFqln !=""){
commandlist[count++]=prefix_cmd +"no location ap-fqln ";
commandlist[count++]=prefix_cmd +"location ap-fqln \""+sApFqln[0]+ "\" ";
for(var i = 1; i < sApFqln.length; i++){
commandlist[count++] = prefix_cmd +"location ap-fqln add \""+sApFqln[i]+ "\" ";
};
}
else
commandlist[count++]=prefix_cmd +"no location ap-fqln ";
}
if(sharedUser != this.osharedUser){
var sUser = WebUtil.trimString(sharedUser);
sUser = sUser.split(",");
for(var i = 0; i < sUser.length; i++){
if((sUser[i].length)> 247){
alert("Exceeded maximum length for one of the shared User \""+sUser[i].substr(0,45)+"...."+"\". Maximum length for each shared User is 247. ");
return;
}
};
if(sharedUser !=""){
commandlist[count++]=prefix_cmd + "no userlist ";
commandlist[count++]=prefix_cmd +"userlist \""+sUser[0]+ "\" ";
for(var i = 1; i < sUser.length; i++){
commandlist[count++] = prefix_cmd +"userlist add \""+sUser[i]+ "\" ";
};
}
else
commandlist[count++]=prefix_cmd +"no userlist ";
}
if(sharedRole != this.osharedRole){
var sRole = WebUtil.trimString(sharedRole);
sRole = sRole.split(",");
for(var i = 0; i < sRole.length; i++){
if((sRole[i].length)> 63){
alert("Exceeded maximum length for one of the shared role name \""+sRole[i].substr(0,45)+"...."+"\". Maximum length for each shared role name is 63. ");
return;
}
};
if(sharedRole !=""){
commandlist[count++]=prefix_cmd + "no rolelist ";
commandlist[count++]=prefix_cmd +"rolelist \""+sRole[0]+ "\" ";
for(var i = 1; i < sRole.length; i++){
commandlist[count++] = prefix_cmd +"rolelist add \""+sRole[i]+ "\" ";
};
}
else
commandlist[count++]=prefix_cmd +"no rolelist ";
}
if(sharedGroup != this.osharedGroup){
var sGroup = WebUtil.trimString(sharedGroup);
sGroup = sGroup.split(",");
for(var i = 0; i < sGroup.length; i++){
if((sGroup[i].length)> 63){
alert("Exceeded maximum length for one of the shared Group \""+sGroup[i].substr(0,45)+"...."+"\". Maximum length for each shared Group is 63. ");
return;
}
};
if(sharedGroup !=""){
commandlist[count++]=prefix_cmd + "no grouplist ";
commandlist[count++]=prefix_cmd +"grouplist \""+sGroup[0]+ "\" ";
for(var i = 1; i < sGroup.length; i++){
commandlist[count++] = prefix_cmd +"grouplist add \""+sGroup[i]+ "\" ";
};
}
else
commandlist[count++]=prefix_cmd +"no grouplist ";
}
if(neighborhood != this.oneighborhood){
if(neighborhood == true)
commandlist[count++]=prefix_cmd +"location ap-name neighborhood ";
else
commandlist[count++]=prefix_cmd +"no location ap-name neighborhood ";
}
this.ApplyConfigurePolicy(commandlist);
}
this.ApplyConfigurePolicy = function(commandlist){
this.commandlist = [];
this.commandlist = commandlist;
var errstr="";
if(this.commandlist.length > 1){
for (var n = 0; n < this.commandlist.length; n++)
{
var xDoc = WebUtil.execXml(WebUtil.execCommandContextXml + "?"+this.commandlist[n]);
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode))
{errstr +="Error occurred while executing CLI command: "+WebUtil.isError(dataNode) + "<br />";
break;
}
}
if(!errstr){
this.policyConfiguration.style.visibility ="hidden";
this.curRow.className = '';
}
if(this.commandlist != ""){
var msg = ((errstr)?errstr:"Operation Performed Successfully.");
var color = ((errstr)?"red":"blue");
var tableHTML = "";
tableHTML +="<div style='width:100%; word-wrap: break-word; overflow-wrap: break-word; overflow:hidden;color:"+color+"'>"+msg+"</div>";
}
} else{
var tableHTML = "";
tableHTML +="<div style='width:100%; word-wrap: break-word; overflow-wrap: break-word; overflow:hidden;color:#000'>NO CHANGES MADE.</div>";
this.policyConfiguration.style.visibility ="hidden";
this.curRow.className = '';
}
var result = this.policyResult;
result.innerHTML = tableHTML;
}
this.getPagingDivContents = function() {
var divHTML  = "";
if( this.pagingInfo["startDisplayPage"] >1 ) {
divHTML += "<a style='text-decoration:none;' href='javascript:void(0)' onclick='Javascript : airGroup_Config.handlePaginationClickEvent(-1);'><b>&lsaquo;&lsaquo;prev</b></a>&nbsp&nbsp";
}
for(var page=this.pagingInfo["startDisplayPage"]; page <= this.pagingInfo["endDisplayPage"] ; page++ ) {
if( page == this.pagingInfo["currentDisplayPage"] ) {
divHTML += "<b>"+page+"</b>&nbsp";
} else {
divHTML += "<a href='javascript:void(0)' onclick='Javascript : airGroup_Config.handlePaginationClickEvent("+page+");' ><b>"+page+"</b></a>&nbsp";
}
}
if( this.pagingInfo["totalPages"] > this.pagingInfo["endDisplayPage"] ) {
divHTML += "&nbsp<a style='text-decoration:none;' href='javascript:void(0)' onclick='Javascript : airGroup_Config.handlePaginationClickEvent(-2);'><b>next&rsaquo;&rsaquo;</b></a>&nbsp";
}
var temp     = this.pagingInfo["currentDisplayPage"] * this.pagingInfo["rowsPerPage"];
var startRow = temp -  this.pagingInfo["rowsPerPage"] + 1 ;
if (this.pagingInfo["totalPages"] == 0) {
startRow = 0
}
var endRow   = ( this.pagingInfo["totalPolicy"] < temp ) ? this.pagingInfo["totalPolicy"] : temp ;
divHTML += "&nbsp | " + startRow + "-" + endRow + " of " + this.pagingInfo["totalPolicy"] ;
divHTML += " &nbsp &nbsp &nbsp <select onchange='airGroup_Config.handleRowsPerPageChangeEvent();' id='rowsperpagedropdown' >";
for(var rows=0; rows < this.pagingInfo["rowsPerPageArray"].length;rows++) {
if( this.pagingInfo["rowsPerPageArray"][rows] == this.pagingInfo["rowsPerPage"] ) {
divHTML += "<option value='" + this.pagingInfo["rowsPerPageArray"][rows] + "' selected>" + this.pagingInfo["rowsPerPageArray"][rows] + "</option>";
} else {
divHTML += "<option value='" + this.pagingInfo["rowsPerPageArray"][rows] + "'>" + this.pagingInfo["rowsPerPageArray"][rows] + "</option>";
}
}
divHTML += "</select> <b> rows per page</b>";
return divHTML;
}
this.handlePaginationClickEvent  = function(pageNo) {
if( pageNo == -1 ) {
this.pagingInfo["currentDisplayPage"]--;
if( this.pagingInfo["currentDisplayPage"] < this.pagingInfo["startDisplayPage"] ) {
this.pagingInfo["startDisplayPage"]--;
this.pagingInfo["endDisplayPage"]--;
}
} else if(pageNo == -2) {
this.pagingInfo["currentDisplayPage"]++;
if( this.pagingInfo["currentDisplayPage"] > this.pagingInfo["endDisplayPage"] ) {
this.pagingInfo["startDisplayPage"]++;
this.pagingInfo["endDisplayPage"]++;
}
} else {
this.pagingInfo["currentDisplayPage"] = pageNo;
}
this.getAirGroupPolicy("paginationclicked");
}
this.handleRowsPerPageChangeEvent  = function() {
var rowsperpagedropdown  = document.getElementById("rowsperpagedropdown");
var rowsperpage          = rowsperpagedropdown.options[rowsperpagedropdown.selectedIndex].value;
this.pagingInfo["rowsPerPage"]        = rowsperpage;
this.pagingInfo["currentDisplayPage"] = 1;
this.pagingInfo["startDisplayPage"]   = 1;
this.pagingInfo["totalPages"]         = this.pagingInfo["totalPolicy"] / this.pagingInfo["rowsPerPage"] + ( ((this.pagingInfo["totalPolicy"] % this.pagingInfo["rowsPerPage"]) > 0)? 1 : 0 );
this.pagingInfo["endDisplayPage"]     = (this.pagingInfo["totalPages"] >= this.pagingInfo["countOfDisplayPageNumbers"] )? this.pagingInfo["startDisplayPage"] + this.pagingInfo["countOfDisplayPageNumbers"] - 1 : this.pagingInfo["totalPages"] ;
this.getAirGroupPolicy();
}
this.getVlansId = function() {
var dataNode =  this.exeCommand("show vlan status");
var arr = WebUtil.parseCliTable(dataNode);
arr     = arr[0] ;
this.vlanIds = [];
for (var i = 0;i<arr.rows.length;i++){
this.vlanIds.push(arr.rows[i][0]);
}
}
this.airGroupActiveDomain    = [];
this.airGroupActiveDomainNms = [];
this.generateStaticTable  = function(arr,comm) {
var dataHTML    = "<div class='containerheader'><h3>"+arr.name+"</h3></div>";
dataHTML    += "<div style='max-height: 120px;overflow-y: visible;' class='tableHeadDiv'>";
dataHTML += "<table class='datatable zebrastrip tableHead'>" +
"<tbody>";
dataHTML += "<tr>";
for ( var i = 0; i <= arr.th.length-1; i++) {
dataHTML += "<th>"+arr.th[i]+"</th>";
}
dataHTML += "</tr>";
for ( var i = 0; i <= arr.rows.length; i++) {
dataHTML += "<tr>";
if (arr.rows[i]) {
var b = 0;
for ( var j = 0; j <= arr.rows[i].length-1; j++) {
if (comm == "airgroup vlan" && arr.rows[i][j] && j == 3 ) {
var Aselected = "" ,Dselected = "", str = "";
if (arr.rows[i][j] == "Allowed"){
Aselected = "selected='selected'";
str = "allow";
} else {
Dselected = "selected='selected'";
str = "disallow";
}
this.AirGroupDomainVlanArr[arr.rows[i][0]] = str;
if( arr.rows[i][0] == "default") {
dataHTML += "<td>"+arr.rows[i][j]+"</td>";
} else {
dataHTML += "<td><input value='"+arr.rows[i][0]+"' type='hidden' name='allowDisallowVlanTxt'>" +
"<select name='allowDisallowVlanSel'>" +
"<option "+Aselected+" value='allow'>Allowed</option>" +
"<option "+Dselected+" value='disallow'>Disallowed</option>" +
"</select>" +
"</td>";
}
} else {
dataHTML += "<td>"+arr.rows[i][j]+"</td>";
}
b++;
}
}
dataHTML += "</tr>";
}
if (arr.rows.length == 0 ) {
dataHTML +="<tr><td colspan=3>No Data</td></tr>";
}
dataHTML +="</tbody></table></div></div><br>";
document.getElementById("airgrpseccntcontiner").innerHTML += dataHTML;
}
this.showAirGroupDomain = function() {
var dataNode =  this.exeCommand("show airgroup domain");
var arr = WebUtil.parseCliTable(dataNode);
arr     = ((arr[0].name=="AirGroup Domains")?arr[0]:((arr[1]) && (arr[1].name=="AirGroup Domains"))?arr[1]:arr[0]);
var dataHTML    = "<div class='containerheader'><h3>"+arr.name+"</h3></div>";
dataHTML += "<div id='tableHeadDiv' class='tableHeadDiv' style='overflow-y: visible;'>" +
"         <table id='airGroupDomainContentTable' class='datatable zebrastrip tableHead'>" +
"         <tbody>";
dataHTML += "<tr><th width='3%' ><input "+this.buttonStatus+" id='main_checkboxAGD' class='radiocheckbox' onclick='airGroup_Config.checkUncheckAllAirgroup(this,\"airGroupDomainCheckbox\")' type='checkbox'><input type='hidden' id='airGroupDomainContentTableLength' value=0></th>";
for ( var i = 0; i <= arr.th.length-1; i++) {
dataHTML += "<th>"+arr.th[i]+"</th>";
}
dataHTML += "<th>Active-Domain</th>";
dataHTML += "<th>Status</th>";
dataHTML += "</tr>";
this.airGroupDomain = [];
var airGroupDomainObj       = {};
var ip = "";
var incrementId = 0;
this.showAirGroupActiveDomain('data');
for ( var i = 0; i <= arr.rows.length-1; i++) {
dataHTML += "<tr id='agdRow_"+incrementId+"'>";
if (arr.rows[i]) {
for ( var j = 0; j <= arr.rows[i].length-1; j++) {
if (j == 0) {
var name  = arr.rows[i][j];
var fname = name;
var rs = this.airGroupActiveDomainNms[name];
if (name.length > 18) {
name = name.substring(0,18)+""+("...") ;
}
var id = "agdRow_"+incrementId;
dataHTML += "<td width='3%'><input "+this.buttonStatus+" value='"+arr.rows[i][j]+"' onclick='airGroup_Config.checkStatusIndAirGroup(\"main_checkboxAGD\",\"airGroupDomainCheckbox\")' type='checkbox' name='airGroupDomainCheckbox'  class='radiocheckbox'></td>";
dataHTML += "<td><div id='nameDivAGD_"+incrementId+"' onclick='airGroup_Config.inlineEditAGD(\""+arr.rows[i][j]+"\",\""+id+"\",this);' style='color:blue;cursor:pointer;' title='"+arr.rows[i][j]+"'>"+name+"</div></td>";
airGroupDomainObj[arr.rows[i][j]] = arr.rows[i]  ;
} else if(j == 1) {
var des = arr.rows[i][j];
if (des.length > 18) {
des = des.substring(0,18)+""+("...") ;
}
dataHTML += "<td titile='"+arr.rows[i][j]+"'>"+des+"</td>";
} else {
var ip = [];
ip.push(arr.rows[i][j]);
for ( var l = i+1; l <= arr.rows.length-1; l++) {
if ( !arr.rows[l][0] ){
ip.push(arr.rows[l][2])
i++;
} else {
break;
}
}
var ipStr = ip.join(",");
airGroupDomainObj[fname][2] = ipStr;
if (ipStr.length > 18) {
ipStr = ipStr.substring(0,18)+""+("...") ;
}
dataHTML += "<td title="+ip.join(",")+">"+ipStr+"</td>";
}
}
}
var ActDomain = "Enabled"
if ( rs ) {
dataHTML += "<td>Enabled</td>";
dataHTML += "<td>"+rs+"</td>";
} else {
dataHTML += "<td>Disabled</td>";
dataHTML += "<td>&nbsp;</td>";
}
dataHTML += "</tr>";
incrementId++;
}
if (arr.rows.length == 0 ) {
dataHTML +="<tr id='agdNoData'><td colspan=6>No Data</td></tr>";
}
this.airGroupDomainArr = airGroupDomainObj;
dataHTML +="</tbody></table></div><br><div id='airGroupActDomenButtCont'>" +
"<input "+this.buttonStatus+" id='airGroupDomainAddNew' onclick='airGroup_Config.inlineEditAGD(null,\"airGroupActDomenButtCont\",this);' type='button' class='button' value='Add New'>&nbsp;&nbsp;&nbsp;&nbsp;" +
"<input  "+this.buttonStatus+" onclick='airGroup_Config.deleteAGD(null,\"airGroupActDomenButtCont\",this);' type='button' class='button' value='Delete'>" +
"</div><br>";
document.getElementById("airgrpseccntcontiner").innerHTML += dataHTML;
document.getElementById("airGroupDomainContentTableLength").value = incrementId;
}
this.deleteAGD = function() {
var chkBoxArr = document.getElementsByName("airGroupDomainCheckbox");
for (var i=0;i<chkBoxArr.length;i++) {
if(chkBoxArr[i].checked) {
if(chkBoxArr[i].getAttribute("newkey") != "yes"){
this.delAirGroupDomainArr.push(chkBoxArr[i].value)
}
if(chkBoxArr[i].getAttribute("newkey") == "yes"){
var name = chkBoxArr[i].getAttribute("dname");
delete this.airGroupDomainEditArr[name];
}
var tr = chkBoxArr[i].parentNode.parentNode;
tr.parentNode.removeChild(tr);
i--;
}
}
var tableNode = document.getElementById("airGroupDomainContentTable") ;
if(tableNode.children[0].children.length < 2 ) {
var dataHTML ="<tr id='agdNoData'><td colspan=6>No Data</td></tr>";
var oldHTML = tableNode.children[0].innerHTML;
tableNode.children[0].innerHTML = oldHTML+dataHTML;
}
this.closeInlineEditAGD();
}
this.inlineEditAGD = function( domainName, id, obj ) {
this.closeInlineEditAGD();
obj.className = "nameDiv";
var airGroupDomainName = "";
var airGroupDomainDes  = "";
var airGroupDomainIp   = "";
var displayNameContAGD = "";
var airGroupIp_opt     = "";
var chkBoxSt           = "";
if (domainName ) {
if (this.airGroupDomainEditArr && this.airGroupDomainEditArr[domainName]) {
airGroupDomainName = this.airGroupDomainEditArr[domainName][domainName][0];
airGroupDomainDes  = this.airGroupDomainEditArr[domainName][domainName][1];
airGroupDomainIp   = this.airGroupDomainEditArr[domainName][domainName][2];
} else {
airGroupDomainName = this.airGroupDomainArr[domainName][0];
airGroupDomainDes  = this.airGroupDomainArr[domainName][1];
airGroupDomainIp   = this.airGroupDomainArr[domainName][2];
}
airGroupDomainIp = airGroupDomainIp.split(",");
for(var i = 0; i < airGroupDomainIp.length; i++){
airGroupIp_opt += "<option title="+ airGroupDomainIp[i] +">"+ airGroupDomainIp[i] +"</option>";
}
displayNameContAGD = "style='display:none;'";
var status = document.getElementById(id).children[4].innerHTML;
if (status == "Enabled") {
chkBoxSt = "checked='checked'";
}
}
var html  = "<div id='parInleEditAGD'>";
html += "<div id='edit1stContAGD'> " +
"<div id='edit1stSubContAGD'>" +
"<div id='nameContAGD'  "+displayNameContAGD+"> " +
"<div>Name</div> " +
"<input type='text' name='airGroupDomainName' id='airGroupDomainName' value='"+ airGroupDomainName +"'>" +
"</div>" +
"<div id='editDesAGDCont'>" +
"<div>Description</div>" +
"<input type='text' "+this.buttonStatus+" value='"+airGroupDomainDes+"' id='airGroupDomainDesc' name='airGroupDoaminDesc'>" +
"</div>" +
"<div id='editStatusAGDCont'>" +
"<div>Active</div>" +
"<input "+chkBoxSt+" class='radiocheckbox' type='checkbox'  id='airGroupDomainStatus' name='airGroupDoaminStatus'>" +
"</div>" +
"</div>" +
"<div id='editIpAGDCont'>"+
"<div class='addRemoveIpAddress'>Ip Address</div>" +
"<div>" +
"<div class='multipleContainer' style='float:left;'>" +
"<select multiple='multiple' style='width: 100%;height: 75px;' id='ipAddressAGD' ><option></option>"+ airGroupIp_opt +
"</select>" +
"<input "+this.inputTextStatus+" type='text' id='ipAddressAGDtxt' value='Add Ip-Address...' class='listinput' onkeypress='airGroup_Config.addthis(event,this,\"Ip-Address\");' onfocus='javascript:if(this.value==\"Add Ip-Address...\")this.value=\"\";' onblur='javascript:if(this.value==\"\")this.value=\"Add Ip-Address...\";' />" +
"</div>"+
"<div class='addRemoveButton'>" +
"<input "+this.buttonStatus+" onclick='airGroup_Config.addMultiSltOpt(\"ipAddressAGDtxt\",\"Ip-Address\")' type='button' value='Add' class='button'><br><br>" +
"<input "+this.buttonStatus+" onclick='airGroup_Config.removeMultiSltOpt(\"ipAddressAGD\")' type='button' value='Remove' class='button'>" +
"</div>" +
"</div>"+
"</div>" +
"</div>";
html += "<div style='clear:both;'></div>" +
"<div id='edit2nContAGD'>" +
"<input class='button' onclick='airGroup_Config.saveAirGroupDomainData(\""+id+"\")' type='button' Value='Ok'>&nbsp;&nbsp;&nbsp;" +
"<input class='button' type='button' onclick='airGroup_Config.closeInlineEditAGD()' Value='Cancel'>" +
"<div id='idError' style='color: red;'></div>" +
"</div><div style='clear:both;'></div>";
html += "</div>";
if ( domainName ) {
var target = document.getElementById(id);
var row1 = document.createElement('tr');
row1.setAttribute("id", "agdEditTr");
row1.setAttribute("class", "datatableplaintr");
var cell0 = row1.insertCell(0);
cell0.setAttribute("colspan", "4");
cell0.innerHTML = html;
target.parentNode.insertBefore(row1, target.nextSibling );
document.getElementById("tableHeadDiv").style.maxHeight = document.getElementById("tableHeadDiv").offsetHeight+130+"px";;
} else {
var ele     = document.getElementById(id);
var oldHtml = ele.innerHTML ;
ele.innerHTML = html+""+oldHtml;
ele.children[1].className = "addNewAG";
}
}
this.saveAirGroupDomainData = function(id) {
var noDataNode = document.getElementById("agdNoData");
if(noDataNode) {
noDataNode.parentNode.removeChild(noDataNode);
}
var name        = document.getElementById("airGroupDomainName").value;
var des         = document.getElementById("airGroupDomainDesc").value;
var toStoreDes  = des;
var obj         = document.getElementById("ipAddressAGD");
var optLen = obj.children.length;
var arr = []
if(optLen){
for (var i = 0;i<optLen;i++) {
var val = obj.children[i].value;
if(val)
arr.push(val)
}
}
var editObj = {} ;
var ip      = arr.join(",");
var toStoreIp  = ip;
var node  = document.getElementById("nameContAGD");
if (node.style.display == "") {
if(this.airGroupDomainArr[name] || this.airGroupDomainEditArr[name]) {
document.getElementById("idError").innerHTML = "AirGroup domain allready exist.";
document.getElementById("airGroupDomainName").focus();
return false;
}
}
var status = document.getElementById("airGroupDomainStatus").checked;
if (status) {
status = "Enabled";
} else {
status = "Disabled";
}
if (this.airGroupDomainArr[name] || this.airGroupDomainEditArr[name]) {
var trEle = document.getElementById(id);
trEle.children[2].setAttribute("title", des);
if (des.length > 18) {
des = des.substr(0,18)+"...";
}
trEle.children[2].innerHTML = des;
trEle.children[3].setAttribute("title", ip);
if (ip.length > 18) {
ip = ip.substr(0,18)+"...";
}
trEle.children[3].innerHTML = ip;
trEle.children[4].innerHTML = status;
} else {
if(!name) {
document.getElementById("idError").innerHTML = "AirGroup domain name can not be blank."
document.getElementById("airGroupDomainName").focus();
return ;
}
var tbl = document.getElementById('airGroupDomainContentTable');
var lastRow = tbl.rows.length;
var row1 = tbl.insertRow(lastRow);
var node = document.getElementById("airGroupDomainContentTableLength");
var nodeValue = node.value ;
var count = Number(nodeValue);
var id = "agdRow_"+count;
row1.setAttribute("id", id);
var cell0 = row1.insertCell(0);
cell0.innerHTML = "<input dname='"+name+"' "+this.buttonStatus+" class='radiocheckbox' newkey='yes' onclick='airGroup_Config.checkStatusIndAirGroup(\"main_checkboxAGD\",\"airGroupDomainCheckbox\")' type='checkbox' name='airGroupDomainCheckbox'>";
cell0.setAttribute("width", "3%");
var cell1 = row1.insertCell(1);
if (name.length > 18 ) {
var dspName = name.substr(0,18)+"....";
} else {
var dspName = name;
}
cell1.innerHTML = "<div id='nameDivAGD_"+count+"' onclick='airGroup_Config.inlineEditAGD(\""+name+"\",\""+id+"\",this);' style='color:blue;cursor:pointer;' title='"+name+"'>"+dspName+"</div>";
var cell2 = row1.insertCell(2);
cell2.setAttribute("title", des);
if (des.length > 18) {
des = des.substr(0,18)+"...";
}
cell2.innerHTML = des;
var cell3 = row1.insertCell(3);
cell3.setAttribute("title", ip);
if (ip.length > 18) {
ip = ip.substr(0,18)+"...";
}
cell3.innerHTML = ip;
var cell4 = row1.insertCell(4);
cell4.innerHTML = status;
var cell5 = row1.insertCell(5);
cell5.innerHTML = "&nbsp;";
node.value = Number(nodeValue)+1;
}
editObj[name] = [name,toStoreDes,toStoreIp,status];
this.airGroupDomainEditArr[name] = editObj;
airGroup_Config.closeInlineEditAGD();
}
}
airGroup_Config = new airGroup_Config();
if (!Array.prototype.indexOf)
{
Array.prototype.indexOf = function(elt)
{
var len = this.length >>> 0;
var from = Number(arguments[1]) || 0;
from = (from < 0)
? Math.ceil(from)
: Math.floor(from);
if (from < 0)
from += len;
for (; from < len; from++)
{
if (from in this &&
this[from] === elt)
return from;
}
return -1;
};
}
