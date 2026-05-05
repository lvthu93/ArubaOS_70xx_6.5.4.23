function snmpSetting(){
var ip = "";
var airWaveDataNode = SetupWizard.getDataNode('airwavedata');
var airWaveDataNodeLen = WebUtil.getChildNodes(airWaveDataNode).length;
for(var airwave=0;airwave<airWaveDataNodeLen;airwave++){
var airwave_existing_data_row = WebUtil.getChildNodes(airWaveDataNode)[airwave];
if(airwave_existing_data_row.getAttribute('flag') == null){
ip = SetupWizard.getDataValue("airwave_ip", airwave_existing_data_row);
}
if(airwave_existing_data_row.getAttribute('flag') == 'add'){
ip = SetupWizard.getDataValue("airwave_ip", airwave_existing_data_row);
}
}
var isMaster = SetupWizard.getDataValue("mode", SetupWizard.getDataNode("controller_mode"));
var datasrcNode = SDModel.dataXMLDoc.getElementsByTagName("datasrc")[0];
var raw_data = datasrcNode.getElementsByTagName("raw_output");
var noairwaveData       = new Array();
var nologgingserveraddr = new Array();
var informCount = 0;
if(raw_data[0]) {
var results = raw_data[0].getElementsByTagName("result");
for(var i=0; i<results.length; i++) {
var res_attr = results[i].attributes;
for(var j=0; j<res_attr.length; j++) {
var attrname = res_attr[j].nodeName;
var attrvalue = res_attr[j].hasChildNodes()?res_attr[j].firstChild.nodeValue:res_attr[j].nodeValue;
if(results[i].getAttribute('cmd') == "show snmp trap-hosts"){
var arrSNMP   = new Array();
var cnt = 0;
arrSNMP = WebUtil.parseCliTable( WebUtil.getResult(results[i]));
if(arrSNMP[0].rows.length > 0){
for(var s=0;s<arrSNMP[0].rows.length;s++){
if(arrSNMP[0].rows[s][4] == 'Inform'){
informCount++;
}
}
}
}
}
}
}
var nonAmpTrapsArr = ["wlsxAdhocNetwork","wlsxAdhocNetworkBridgeDetected","wlsxAdhocNetworkBridgeDetectedAP",
"wlsxAdhocNetworkBridgeDetectedSta","wlsxAdhocNetworkDetected","wlsxAdhocNetworkRemoved","wlsxAdhocUsingValidSSID",
"wlsxAPBssidEntryChanged","wlsxAPChannelChange","wlsxAPDeauthContainment","wlsxAPEntryChanged","wlsxAPInterferenceCleared",
"wlsxAPInterferenceDetected","wlsxAPModeChange","wlsxAPPowerChange","wlsxAPRadioAttributesChanged","wlsxAPRadioEntryChanged",
"wlsxAPSpoofingDetected","wlsxAPTaggedWiredContainment","wlsxAPWiredContainment","wlsxAuthMaxAclEntries","wlsxAuthMaxBWContracts",
"wlsxAuthMaxUserEntries","wlsxAuthServerIsUp","wlsxAuthServerReqTimedOut","wlsxAuthServerTimedOut","wlsxBlockAckAttackDetected",
"wlsxBSSIDIsDown","wlsxBSSIDIsUp","wlsxChannelChanged","wlsxChannelInterferenceCleared","wlsxChannelInterferenceDetected",
"wlsxChannelMisconfiguration","wlsxChopChopAttack","wlsxClientAssociatingOnWrongChannel","wlsxClientDeauthContainment",
"wlsxClientFloodAttack","wlsxClientTaggedWiredContainment","wlsxClientWiredContainment","wlsxColdStart","wlsxConfigurationLicenseMismatch",
"wlsxConfigurationUpdateError","wlsxConfigurationUpdateSucceeded","wlsxCoverageHoleDetected","wlsxCoverageHoleResolved",
"wlsxCRLExpired","wlsxCTSRateAnomaly","wlsxCTSTransferError","wlsxCTSTransferSucceeded","wlsxDBCommunicationFailure",
"wlsxEsiServerChanged","wlsxESIServerDown","wlsxESIServerUp","wlsxFanFailure","wlsxFanOK","wlsxFanTrayInserted","wlsxFanTrayRemoved",
"wlsxFataJackAttack","wlsxFlashSpaceOK","wlsxGBICInserted","wlsxGlobalConfigurationChangeNotification","wlsxHotspotterAttackDetected",
"wlsxHT40MHzIntoleranceAP","wlsxHT40MHzIntoleranceSta","wlsxHtGreenfieldSupported","wlsxInformQueueOverFlow","wlsxInRangeVoltage",
"wlsxInterferingApDetected","wlsxInvalidAddressCombination","wlsxIpSpoofingDetected","wlsxLCInserted","wlsxLCRemoved",
"wlsxLicenseEntryChanged","wlsxLicenseExpiry","wlsxLoadbalancingdisable d","wlsxLoadbalancingEnabled","wlsxLowMemory","wlsxLowOnFlashSpace",
"wlsxMalformedAssocReqDetected","wlsxMalformedAuthFrame","wlsxMalformedFrameLargeDurationDetected","wlsxMalformedFrameWrongChannelDetected",
"wlsxMalformedHTIEDetected","wlsxMemoryUsageOK","wlsxMeshNodeEntryChanged","wlsxMgmtUserAuthenticationFailed","wlsxMonAPEntryChanged",
"wlsxMonStationEntryChanged","wlsxNAccessPointIsDown","wlsxNAccessPointIsUp","wlsxNAdhocNetwork","wlsxNAdhocNetworkBridgeDetectedAP",
"wlsxNAdhocNetworkBridgeDetectedSta","wlsxNAdhocUsingValidSSID","wlsxNAPMasterStatusChange","wlsxNApOnBackupController",
"wlsxNAuthMaxAclEntries","wlsxNAuthMaxBWContracts","wlsxNAuthMaxUserEntries","wlsxNAuthMaxXsecUserEntries","wlsxNAuthServerAllInService",
"wlsxNAuthServerIsDown","wlsxNAuthServerIsUp","wlsxNAuthServerTimedOut","wlsxNChannelChanged","wlsxNConnectionResetWithLocal",
"wlsxNCoverageHoleDetected","wlsxNDBCommunicationFailure","wlsxNDisconnectStationAttack","wlsxNeighborAPDetected","wlsxNESIServerDown",
"wlsxNESIServerUp","wlsxNFanFailure","wlsxNFanTrayInserted","wlsxNFanTrayRemoved","wlsxNGBICInserted","wlsxNInterferingAPDetected",
"wlsxNLCInserted","wlsxNLCRemoved","wlsxNLicenseExpiry","wlsxNLowMemory","wlsxNLowOnFlashSpace","wlsxNodeRateAnomaly",
"wlsxNormalTemperature","wlsxNOutOfRangeTemperature","wlsxNOutOfRangeVoltage","wlsxNPowerSupplyFailure","wlsxNPowerSupplyMissing",
"wlsxNProcessDied","wlsxNProcessExceedsMemoryLimits","wlsxNRadioAttributesChanged","wlsxNRapExpiredPSK","wlsxNRapWarnExpiredPSK",
"wlsxNRogueAPDetected","wlsxNRogueAPResolved","wlsxNSCInserted","wlsxNSignatureMatch","wlsxNSignatureMatchAirjack","wlsxNSignatureMatchAsleap",
"wlsxNSignatureMatchDeauthBcast","wlsxNSignatureMatchDisassocBcast","wlsxNSignatureMatchNetstumbler","wlsxNSignatureMatchNullProbeResp",
"wlsxNSignatureMatchWellenreiter","wlsxNStationAddedToBlackList","wlsxNStationRemovedFromBlackList","wlsxNStaUnAssociatedFromUnsecureAP",
"wlsxNSuspectRogueAPDetected","wlsxNSuspectRogueAPResolved","wlsxNSwitchIPChanged","wlsxNSwitchRoleChange","wlsxNUserEntryAuthenticated",
"wlsxNUserEntryCreated","wlsxNUserEntryDeAuthenticated","wlsxNUserEntryDeleted","wlsxNVpnMaxSessions","wlsxNVrrpStateChange","wlsxOmertaAttack",
"wlsxOUIMisconfiguration","wlsxOutOfRangeTemperature","wlsxOutOfRangeVoltage","wlsxOverflowEAPOLKeyDetected","wlsxOverflowIEDetected",
"wlsxPortDown","wlsxPortEntryChanged","wlsxPortUp","wlsxPowerSaveDosAttack","wlsxPowerSupplyFailure","wlsxPowerSupplyMissing",
"wlsxPowerSupplyOK","wlsxProcessDied","wlsxProcessExceedsMemoryLimits","wlsxProcessRestart","wlsxRTSRateAnomaly","wlsxSCInserted",
"wlsxSCRemoved","wlsxShortPreableMisconfiguration","wlsxSignatureMatch","wlsxSSIDMisconfiguration","wlsxStaInterferenceCleared",
"wlsxStaInterferenceDetected","wlsxStationAddedToBlackList","wlsxStationRemovedFromBlackList","wlsxSuspectUnsecureAPDetected",
"wlsxSuspectUnsecureAPResolved","wlsxSwitchIPChanged","wlsxSwitchListEntryChanged","wlsxSwitchRoleChange","wlsxTarpitContainment",
"wlsxTKIPReplayAttack","wlsxTunnelDown","wlsxTunnelUp","wlsxUnsecureAPDetected","wlsxUnsecureAPResolved","wlsxUserAuthenticationFailed",
"wlsxUserEntryAttributesChanged","wlsxUserEntryAuthenticated","wlsxUserEntryChanged","wlsxUserEntryCreated","wlsxUserEntryDeAuthenticated",
"wlsxUserEntryDeleted","wlsxValidClientMisassociation","wlsxValidClientNotUsingEncryption","wlsxVlanEntryChanged","wlsxVlanInterfaceEntryChanged",
"wlsxVlanLinkDown","wlsxVlanLinkUp","wlsxVoiceCdrBufferThresholdReached","wlsxVoiceClientLocationUpdate","wlsxVrrpStateChange","wlsxWarmStart",
"wlsxWEPMisconfiguration","wlsxWindowsBridgeDetected","wlsxWindowsBridgeDetectedAP","wlsxWindowsBridgeDetectedSta","wlsxWirelessBridge",
"wlsxWPAMisconfiguration"];
var execCommand = "?show snmp trap-list";
var xmlDoc = WebUtil.execXml (WebUtil.execCommandContextXml+execCommand);
var trampSts = false;
if (xmlDoc != null)
{
var parseOp  = CommandBuilder.parseOutput(xmlDoc);
var trapLen  = parseOp.rows.length;
for(var i=0; i<trapLen;i++) {
if(nonAmpTrapsArr.toString().match(parseOp.rows[i]["TRAP-NAME"])){
var tarpName = parseOp.rows[i]["TRAP-NAME"];
if(parseOp.rows[i]["ENABLE-STATE"] == 'Enabled'){
trampSts = true;
}
}
}
}
var smmp_host          = "";
var version     = "";
var udp_port        = "";
var snmp_type       = "";
var auth_pass       = "";
var privacy_pass    = "";
var auth_protocol   = "";
var priv_protocol   = "";
var retry_account   = "";
var time_interval   ="";
var non_amp_traps   ="";
var community_string = "";
var snmpDataNode = SetupWizard.getDataNode('snmpdata');
var snmpDataNodeLen = WebUtil.getChildNodes(snmpDataNode).length;
if(snmpDataNodeLen>0){
for(var snmp=0;snmp<snmpDataNodeLen;snmp++){
var snmp_existing_data_row = WebUtil.getChildNodes(snmpDataNode)[snmp];
if(snmp_existing_data_row.getAttribute('flag') == null){
smmp_host       = SetupWizard.getDataValue("smmp_host", snmp_existing_data_row);
version         = SetupWizard.getDataValue("version", snmp_existing_data_row);
udp_port        = SetupWizard.getDataValue("udp_port", snmp_existing_data_row);
snmp_type       = SetupWizard.getDataValue("snmp_type", snmp_existing_data_row);
auth_pass       = SetupWizard.getDataValue("auth_pass", snmp_existing_data_row);
privacy_pass    = SetupWizard.getDataValue("privacy_pass", snmp_existing_data_row);
auth_protocol   = SetupWizard.getDataValue("auth_protocol", snmp_existing_data_row);
priv_protocol   = SetupWizard.getDataValue("priv_protocol", snmp_existing_data_row);
retry_account   = SetupWizard.getDataValue("retry_account", snmp_existing_data_row);
time_interval   = SetupWizard.getDataValue("time_interval", snmp_existing_data_row);
non_amp_traps   = SetupWizard.getDataValue("non_amp_traps", snmp_existing_data_row);
community_string= SetupWizard.getDataValue("community_string", snmp_existing_data_row);
}
if(snmp_existing_data_row.getAttribute('flag') == 'add'){
smmp_host       = SetupWizard.getDataValue("smmp_host", snmp_existing_data_row);
version         = SetupWizard.getDataValue("version", snmp_existing_data_row);
udp_port        = SetupWizard.getDataValue("udp_port", snmp_existing_data_row);
snmp_type       = SetupWizard.getDataValue("snmp_type", snmp_existing_data_row);
auth_pass       = SetupWizard.getDataValue("auth_pass", snmp_existing_data_row);
privacy_pass    = SetupWizard.getDataValue("privacy_pass", snmp_existing_data_row);
auth_protocol   = SetupWizard.getDataValue("auth_protocol", snmp_existing_data_row);
priv_protocol   = SetupWizard.getDataValue("priv_protocol", snmp_existing_data_row);
retry_account   = SetupWizard.getDataValue("retry_account", snmp_existing_data_row);
time_interval   = SetupWizard.getDataValue("time_interval", snmp_existing_data_row);
non_amp_traps   = SetupWizard.getDataValue("non_amp_traps", snmp_existing_data_row);
community_string= SetupWizard.getDataValue("community_string", snmp_existing_data_row);
}
}
}
this.htmlStr = null;
var userList = [];
this.init = function(){
SetupWizard.setMainHeader();
var str =SetupWizard.getHeader();
str += "<table border='0' class='wizard-datatable' cellspacing='0' cellpadding='0' width='100%'><tr><td width='310px' height='26px'>";
str += "<table border='0' class='wizard-datatable' cellspacing='0' cellpadding='0'>";
str += "<tr><td width='160px'>"+SetupWizard.getMenuValue('snmpVersion')+"</td>";
str += "<td width='145px'><label class='alignlabel'>&nbsp;&nbsp;<input type='radio'  checked='checked' tabindex='1' name='version' id='versionV2c' class='radio'onclick='SetupWizard.currPanelFunc.changeSnmpVersionV2c();'>v2</label>";
str += "&nbsp;&nbsp;&nbsp;<label class='alignlabel'><input type='radio' name='version' tabindex='2' id='versionV3' class='radio'onclick='SetupWizard.currPanelFunc.changeSnmpVersionV3();'>&nbsp;v3</label></td>";
str += "<td valign='top'>&nbsp;";
str += "<input type='hidden' id='snmpHostIp' value=''>";
str += "</td></tr></table>";
str += "</td><td>";
str += "<table border='0' class='wizard-datatable' cellspacing='0' cellpadding='0'>";
str += "<tr><td width='160px'>";
str += "<div id='airMsg' style='display:none;width:435px'>V3 is disable: Maximum number of inform host(3) has been Configured.</div>";
str += "</td></tr></table>";
str += "</td></tr></table>";
str += "<table border='0' class='wizard-datatable' cellspacing='0' cellpadding='0' id='communityStrTab'>";
str += "<tr height='23px'><td width='160px'>"+SetupWizard.getMenuValue('communityStr')+"</td>";
str += "<td><input type='text' class='text' name='communityStr'id='communityStr' tabindex='3'></td><td width='48px'>&nbsp;</td></tr>";
str += "</table>";
str += "<table border='0' class='wizard-datatable' cellspacing='0' cellpadding='0' id='v3Table' style='display:none;'>";
str += "<tr height='23px'><td width='160px'>"+SetupWizard.getMenuValue('userName')+"</td>";
var browserName = SetupWizard.recognizeBrowser();
var height = "";
if(browserName == 'IE'){
height = 'height:19px';
}
str += "<td><input name='username' type='text' value='' class='text' id='username' tabindex='4' style='position: absolute; z-index: 2;width:125px;"+height+"' />";
str += "<span id='userSpan'></span>";
str += "</td><td width='48px'>&nbsp;</td></tr>";
str += "<tr height='23px'><td width='160px'>"+SetupWizard.getMenuValue('authPass')+"</td>";
str += "<td><input type='password' class='text' name='authPass'id='authPass' maxlength='128' tabindex='5'></td><td width='48px'>&nbsp;</td></tr>";
str += "<tr height='23px'><td width='160px'>"+SetupWizard.getMenuValue('reTypeAuthPass')+"</td>";
str += "<td><input type='password' class='text' name='reTypeAuthPass'id='reTypeAuthPass' maxlength='128' tabindex='6'></td><td width='48px'>&nbsp;</td></tr>";
str += "<tr height='23px'><td width='160px'>"+SetupWizard.getMenuValue('privacyPass')+"</td>";
str += "<td><input type='password' class='text' name='privacyPass'id='privacyPass' maxlength='128' tabindex='7'></td><td width='48px'>&nbsp;</td></tr>";
str += "<tr height='23px'><td width='160px'>"+SetupWizard.getMenuValue('reTypeAuthPass')+"</td>";
str += "<td><input type='password' class='text' name='rePrivacyPass'id='rePrivacyPass' maxlength='128' tabindex='8'></td><td width='48px'>&nbsp;</td></tr>";
if(isMaster !="local"){
str += "<tr height='23px'><td width='160px'>"+SetupWizard.getMenuValue('ntpServer')+"</td>";
str += "<td><input type='text' class='text' name='ntpServer'id='ntpServer' value=''tabindex='9'></td><td width='48px'>&nbsp;</td></tr>";
}
str += "</table>";
var trapSelectionSts = "";
var trapSelectionSts1 = "";
if(trampSts == true){
trapSelectionSts = "selected='selected'";
}
else{
trapSelectionSts1 = "selected='selected'";
}
str += "<table border='0' class='wizard-datatable' cellspacing='0' cellpadding='0' id='amptrapTable'>";
str += "<tr height='23px'><td width='160px'>"+SetupWizard.getMenuValue('ampTrap')+"</td>";
str += "<td><select name='ampTrap'id='ampTrap' style='margin-left:8px;width:142px'tabindex='10'><option value='disable' "+trapSelectionSts1+">Yes</option><option value='enable' "+trapSelectionSts+">No</option></select></td><td width='48px'>&nbsp;</td></tr>";
str += "</table>";
var vm = SetupWizard.getMainPanel();
this.htmlStr = str;
vm.innerHTML = this.htmlStr;
if(trampSts == false)
document.getElementById('ampTrap').disabled = true;
if(informCount >=3){
document.getElementsByName('version')[1].disabled = true;
document.getElementById('airMsg').style.display = 'block';
}else{
document.getElementsByName('version')[1].disabled = false;
document.getElementById('airMsg').style.display = 'none';
}
document.getElementById('snmpHostIp').value = $.trim(ip);
if(document.getElementById('communityStr')){
var width = $('#communityStr').outerWidth();
document.getElementById('ampTrap').style.width=width+"px";
}
var datasrcNode = SDModel.dataXMLDoc.getElementsByTagName("datasrc")[0];
var raw_data = datasrcNode.getElementsByTagName("raw_output");
if(raw_data[0]) {
var results = raw_data[0].getElementsByTagName("result");
for(var i=0; i<results.length; i++) {
var res_attr = results[i].attributes;
for(var j=0; j<res_attr.length; j++) {
var attrname = res_attr[j].nodeName;
var attrvalue = res_attr[j].hasChildNodes()?res_attr[j].firstChild.nodeValue:res_attr[j].nodeValue;
if(results[i].getAttribute('cmd') == "show snmp user-table"){
var arrSNMP1   = new Array();
arrSNMP1 = WebUtil.parseCliTable( WebUtil.getResult(results[i]));
var userNode = arrSNMP1[0].rows;
if(userNode.length > 0){
var snmpUser = arrSNMP1[0].rows[0][0];
document.getElementById("username").value = $.trim(WebUtil.htmlDecode($.trim(snmpUser)));
}
var userOpt = "";
var optionValue ="";
var sel = "<select name='userDropdown'  class='text' id='userDropdown' tabindex='1000' onchange='SetupWizard.currPanelFunc.DropDownTextToBox(this);' style='position: relative;top: 0px; left: 8px; z-index: 1;width:140px;' >";
for(var u=0;u<userNode.length;u++){
optionValue = userNode[u][0];
userOpt +="<option value='"+$.trim(optionValue)+"'>"+$.trim(optionValue)+"</option>";
userList.push($.trim(optionValue));
}
sel += userOpt+"</select>";
document.getElementById("userSpan").innerHTML= sel;
}
}
}
}
if($.trim(version) == '2c'){
document.getElementById("versionV2c").checked = true;
document.getElementById("v3Table").style.display='none';
document.getElementById("communityStrTab").style.display='block';
document.getElementById("communityStr").value =  $.trim(WebUtil.htmlDecode($.trim(community_string)));
var width = $('#communityStr').outerWidth();
document.getElementById('ampTrap').style.width=width+"px";
}else if($.trim(version) == '3'){
document.getElementById("versionV3").checked = true;
document.getElementById("v3Table").style.display='block';
document.getElementById("communityStrTab").style.display='none';
document.getElementById("username").value = $.trim(WebUtil.htmlDecode($.trim(community_string)));
document.getElementById("authPass").value = $.trim(auth_pass);
document.getElementById("reTypeAuthPass").value = $.trim(auth_pass);
document.getElementById("privacyPass").value = $.trim(privacy_pass);
document.getElementById("rePrivacyPass").value = $.trim(privacy_pass);
var width = $('#authPass').outerWidth();
document.getElementById("userDropdown").style.width=width+"px";
document.getElementById('ampTrap').style.width=width+"px";
document.getElementById('username').style.width=width-15+"px";
if($.trim(community_string)!=""){
var p = userList;
var newUser = [];
newUser.push($.trim(community_string));
var isNewUser = this.getIntersect(userList,newUser);
if(isNewUser.length==0){
var selectUser = document.getElementById("userDropdown");
selectUser.options[selectUser.options.length] = new Option($.trim(community_string), $.trim(community_string));
}
}
var userVal = document.getElementById("username").value;
var snmpuserDropDown     = document.getElementById("userDropdown");
var userLen = document.getElementById("userDropdown").options.length;
for(var ul=0;ul<userLen;ul++){
if(userVal == snmpuserDropDown.options[ul].value){
snmpuserDropDown.options[ul].selected = true;
}
}
}
var nonAmpTrap = document.getElementById('ampTrap').options;
if(trampSts == true){
for(var c=0;c<nonAmpTrap.length;c++){
if(nonAmpTrap[c].value == $.trim(non_amp_traps)){
nonAmpTrap[c].selected = true;
}
}
}
var ntpDataNode = SetupWizard.getDataNode('ntpdata');
var ntpDataNodeLen = WebUtil.getChildNodes(ntpDataNode).length;
if(ntpDataNodeLen>0){
for(var ntp=0;ntp<ntpDataNodeLen;ntp++){
var ntp_existing_data_row = WebUtil.getChildNodes(ntpDataNode)[ntp];
if(ntp_existing_data_row.getAttribute('flag') == null || ntp_existing_data_row.getAttribute('flag') == 'add'){
var ntp_host       = SetupWizard.getDataValue("ntp_server_airwave", ntp_existing_data_row);
}
}
if(document.getElementById("ntpServer") && $.trim(ntp_host)!=""){
document.getElementById("ntpServer").value = $.trim(ntp_host);
if(ntp_existing_data_row.getAttribute('flag') != 'add')
document.getElementById("ntpServer").disabled = true;
}
}
}
this.DropDownTextToBox = function(objDropdown) {
document.getElementById('username').value = objDropdown.options[objDropdown.selectedIndex].value;
document.getElementById('username').focus();
}
this.changeSnmpVersionV2c = function(){
document.getElementById("v3Table").style.display='none';
document.getElementById("communityStrTab").style.display='block';
var width = $('#communityStr').outerWidth();
document.getElementById('ampTrap').style.width=width+"px";
}
this.changeSnmpVersionV3 = function(){
document.getElementById("v3Table").style.display='block';
document.getElementById("communityStrTab").style.display='none';
document.getElementById("username").select();
var width = $('#authPass').outerWidth();
document.getElementById("userDropdown").style.width=width+"px";
document.getElementById('ampTrap').style.width=width+"px";
document.getElementById('username').style.width=width-15+"px";
}
this.validate = function(){
var valid           = true;
var char_length     = 4;
if(document.getElementById("ntpServer"))
var ntpServer       = document.getElementById("ntpServer");
var authPass        = document.getElementById("authPass");
var reTypeAuthPass  = document.getElementById("reTypeAuthPass");
var privacyPass  = document.getElementById("privacyPass");
var rePrivacyPass = document.getElementById("rePrivacyPass");
var userNameVal = document.getElementById("username");
if(document.getElementsByName('version')[1].checked == true){
if(userNameVal.value == "" || (userNameVal.value).length > 31){
SetupWizard.errmsg("Username valid range is (1-31) characters.","");
userNameVal.select();
return false;
}
else if (userNameVal.value.match(new RegExp(/\\$/))) {
SetupWizard.errmsg("Trailing backslash is not allowed.","");
userNameVal.select();
return false;
}
else if (WebUtil.checkInvalidPasswd(authPass, true)) {
authPass.select();
return false;
}
else if(authPass.value == ""){
SetupWizard.errmsg("Enter valid Authentication Protocol Password.","");
authPass.select();
return false;
}
else if((authPass.value).length < char_length){
SetupWizard.errmsg("Authentication Protocol Password should be at least "+char_length+" characters.","");
authPass.select();
return false;
}
else if(authPass.value != reTypeAuthPass.value){
SetupWizard.errmsg("Authentication Protocol Password do not match.","");
reTypeAuthPass.select();
return false;
}
else if (WebUtil.checkInvalidPasswd(privacyPass, true)) {
privacyPass.select();
return false;
}
else if(privacyPass.value == ""){
SetupWizard.errmsg("Enter valid Privacy Protocol Password.","");
privacyPass.select();
return false;
}
else if((privacyPass.value).length < char_length ) {
SetupWizard.errmsg("Privacy Protocol Password should be at least "+char_length+" characters.","");
privacyPass.select();
return false;
}
else if(privacyPass.value != rePrivacyPass.value) {
SetupWizard.errmsg("Privacy Protocol Password do not match.","");
rePrivacyPass.select();
return false;
}
else if(ntpServer && ntpServer.value == ""){
SetupWizard.errmsg("NTP server IP Address can not be blank.", ntpServer.value);
ntpServer.select();
return false;
}
else if(ntpServer){
var ipv4addr = WebUtil.validateIP(WebUtil.trimString(ntpServer.value));
var ipv6addr = WebUtil.validateIPv6(WebUtil.trimString(ntpServer.value));
if(ipv4addr.length == 0 || ipv6addr.length == 0){
return true;
}
else{
SetupWizard.errmsg("Invalid IP Address.", ntpServer.value);
ntpServer.select();
return false;
}
}
else{
return true;
}
}
if(document.getElementsByName('version')[0].checked == true){
var commStr = document.getElementById("communityStr");
if(commStr.value == "" || (commStr.value).length < 4 || (commStr.value).length > 31){
SetupWizard.errmsg("Community string valid range is (4-31) characters.", commStr.value);
commStr.select();
return false;
}
else if(commStr.value.match(new RegExp(/\\$/))) {
SetupWizard.errmsg("Trailing backslash is not allowed.", commStr.value);
commStr.select();
return false;
}
}
return true;
}
this.summary = function(){
var comStr = SetupWizard.getDataValue("airwave_connect");
if($.trim(comStr) == 'No'){
var snmpVer         = "N/A";
var snmpNonTrap     = "N/A";
var communityStr    = "N/A";
}else{
var snmpVer = version == '2c' ? "v2" : "v3";
var snmpNonTrap     = non_amp_traps;
var communityStr    = community_string;
}
var str = "";
str = "Version: "+snmpVer;
str +="<br />Community string: "+communityStr;
if(non_amp_traps == 'disable' || $.trim(communityStr) == 'No'){
str +="<br />Disable non-AMP traps string: "+non_amp_traps;
}
return str;
}
this.writeDataXML = function(){
if(isMaster !="local"){
var ntpDataNode = SetupWizard.getDataNode('ntpdata');
var ntp_host = SetupWizard.getDataValue("ntp_server_airwave")
if($.trim(ntp_host)==""){
var arrNTP = [];
arrNTP['ntp_server_airwave'] = document.getElementById("ntpServer").value;
SetupWizard.setRowDataValue(-1, "ntpdata", arrNTP);
}
}
var newsnmpHostIp      = document.getElementById("snmpHostIp").value;
var snmpVersion     = document.getElementsByName('version');
var ampTrap = "";
if(document.getElementById('ampTrap').disabled == false && document.getElementById('ampTrap')[0].selected == true){
var nonAmpTraps     = document.getElementById("ampTrap");
ampTrap         = nonAmpTraps.options[nonAmpTraps.selectedIndex].value;
}else if(document.getElementById('ampTrap').disabled == true && document.getElementById('ampTrap')[0].selected == true){
var nonAmpTraps     = document.getElementById("ampTrap");
ampTrap         = "enable";
}
else{
var nonAmpTraps     = document.getElementById("ampTrap");
ampTrap         = nonAmpTraps.options[nonAmpTraps.selectedIndex].value;
}
if(snmpVersion[0].checked == true){
var communtiyStr    = document.getElementById("communityStr").value;
}
else{
var userName    = document.getElementById("username").value;
}
var authPass        = document.getElementById("authPass").value;
var privacyPass     = document.getElementById("privacyPass").value;
var snmpDataNode = SetupWizard.getDataNode('snmpdata');
var snmpDataNodeLen = WebUtil.getChildNodes(snmpDataNode).length;
if(snmpDataNodeLen>0){
var execCommand = "?show snmp community";
var xDoc = WebUtil.execXml (WebUtil.execCommandContextXml+execCommand);
var dataNode = null;
if (xDoc != null)
{
dataNode = WebUtil.getResult (xDoc);
}
var snmpCommLength = dataNode.childNodes[0].childNodes.length;
var snmpCommunity = new Array();
for(var sc=1;sc<snmpCommLength;sc++){
snmpCommunity.push($.trim(dataNode.childNodes[0].childNodes[sc].childNodes[0].firstChild.nodeValue));
}
var snmp_ext_data_row = WebUtil.getChildNodes(snmpDataNode)[0];
var ext_version = SetupWizard.getDataValue("version", snmp_ext_data_row);
var ext_commStr = SetupWizard.getDataValue("community_string", snmp_ext_data_row);
var snmp_community_string = "";
for(var c=0;c<snmpCommunity.length;c++){
if(snmpCommunity[c] == $.trim(ext_commStr))
snmp_community_string = snmpCommunity[c];
}
if(snmpVersion[0].checked == true && ext_version == '3' || snmpVersion[1].checked == true && ext_version == '2c'){
var snmp_existing_data_row = WebUtil.getChildNodes(snmpDataNode)[0];
var host = SetupWizard.getDataValue("smmp_host", snmp_existing_data_row);
if(snmp_existing_data_row.getAttribute('flag') == null){
SetupWizard.setDataValue("snmp_community_string",snmp_community_string);
snmp_existing_data_row.setAttribute("flag","delete");
}
}
if(snmpVersion[0].checked == true){
if($.trim(community_string)!=communtiyStr || $.trim(non_amp_traps)!=ampTrap){
for(var snmp=0;snmp<snmpDataNodeLen;snmp++){
if(WebUtil.getChildNodes(snmpDataNode)[snmp])
var snmp_existing_data_row = WebUtil.getChildNodes(snmpDataNode)[snmp];
var host = SetupWizard.getDataValue("smmp_host", snmp_existing_data_row);
if(snmp_existing_data_row.getAttribute('flag') == 'add'){
SetupWizard.removeRowData(snmp, "snmpdata");
}
}
var snmpData_new_v2 = [];
snmpData_new_v2['smmp_host'] = $.trim(newsnmpHostIp);
snmpData_new_v2['version'] = '2c';
snmpData_new_v2['community_string'] = $.trim(communtiyStr);
snmpData_new_v2['snmp_community_string'] = $.trim(communtiyStr);
snmpData_new_v2['non_amp_traps'] = $.trim(ampTrap);
snmpData_new_v2['udp_port']   =  '162';
SetupWizard.setRowDataValue(-1, "snmpdata", snmpData_new_v2);
}
}
if(snmpVersion[1].checked == true){
if($.trim(community_string)!=userName || $.trim(non_amp_traps)!=$.trim(ampTrap) || $.trim(auth_pass)!=authPass || $.trim(privacy_pass)!=privacyPass){
for(var snmp=0;snmp<snmpDataNodeLen;snmp++){
if(WebUtil.getChildNodes(snmpDataNode)[snmp])
var snmp_existing_data_row = WebUtil.getChildNodes(snmpDataNode)[snmp];
var host = SetupWizard.getDataValue("smmp_host", snmp_existing_data_row);
if(snmp_existing_data_row.getAttribute('flag') == 'add'){
SetupWizard.removeRowData(snmp, "snmpdata");
}
}
var snmpData_new_v3 = [];
var newUserName = "";
snmpData_new_v3['smmp_host'] = $.trim(newsnmpHostIp);
snmpData_new_v3['version'] = '3';
snmpData_new_v3['community_string'] = $.trim(userName);
snmpData_new_v3['non_amp_traps'] = $.trim(ampTrap);
snmpData_new_v3['time_interval']  =  60;
snmpData_new_v3['retry_account']  =  3;
snmpData_new_v3['auth_protocol']  =  'SHA';
snmpData_new_v3['priv_protocol']  =  'AES';
snmpData_new_v3['snmp_type']  =  'inform';
snmpData_new_v3['auth_pass']     =  authPass;
snmpData_new_v3['privacy_pass']  =  privacyPass;
snmpData_new_v3['udp_port']   =  '162';
var nUser = [];
nUser.push($.trim(userName));
newUserName = this.getIntersect(userList,nUser);
if(newUserName.length == 0)
snmpData_new_v3['new_user']  =  "Yes";
SetupWizard.setRowDataValue(-1, "snmpdata", snmpData_new_v3);
}
}
}
else if(snmpDataNodeLen==0){
var snmpData1 = [];
if(snmpVersion[0].checked == true){
snmpData1['smmp_host'] = $.trim(newsnmpHostIp);
snmpData1['version'] = '2c';
snmpData1['community_string'] = $.trim(communtiyStr);
snmpData1['snmp_community_string'] = $.trim(communtiyStr);
snmpData1['non_amp_traps'] = $.trim(ampTrap);
snmpData1['udp_port']   =  '162';
SetupWizard.setRowDataValue(-1, "snmpdata", snmpData1);
}
if(snmpVersion[1].checked == true){
var newUserName = "";
snmpData1['smmp_host'] = $.trim(newsnmpHostIp);
snmpData1['version'] = '3';
snmpData1['community_string'] = $.trim(userName);
snmpData1['non_amp_traps'] = $.trim(ampTrap);
snmpData1['time_interval']  =  60;
snmpData1['retry_account']  =  3;
snmpData1['auth_protocol']  =  'SHA';
snmpData1['priv_protocol']  =  'AES';
snmpData1['snmp_type']  =  'inform';
snmpData1['auth_pass']     =  authPass;
snmpData1['privacy_pass']  =  privacyPass;
snmpData1['udp_port']   =  '162';
var nUser = [];
nUser.push($.trim(userName));
newUserName = this.getIntersect(userList,nUser);
if(newUserName.length == 0)
snmpData1['new_user']  =  'Yes';
SetupWizard.setRowDataValue(-1, "snmpdata", snmpData1);
}
}
}
this.getIntersect = function(arr1, arr2) {
var temp = [];
for(var i = 0; i < arr1.length; i++){
for(var k = 0; k < arr2.length; k++){
if(arr1[i] == arr2[k]){
temp.push( arr1[i]);
break;
}
}
}
return temp;
}
}
