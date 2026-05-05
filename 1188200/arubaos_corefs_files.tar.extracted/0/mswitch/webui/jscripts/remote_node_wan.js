function rnpWanInfo(selectedProfName) {
var wanHelthCheckInfo = remoteNodeTablesData.wanHelthCheckFinalObj;
var wanHelthCheckProfileInfo = remoteNodeTablesData.wanHelthCheckProfileFinalObj;
var healthCheck = remoteNodeTablesData.healthStatus;
var healthIPFqdn = remoteNodeTablesData.healthIPFqdn;
var wlanOptimInfo = remoteNodeTablesData.wlanOptim;
var wanDataFinalObj = remoteNodeTablesData.wanDataFinalObj;
var caCertList = remote_node_config.removeDuplicatesInPlace(remoteNodeTablesData.rnpCaCert);
var servercertList = remote_node_config.removeDuplicatesInPlace(remoteNodeTablesData.rnpServerCert);
var opt = remote_node_config.createProfileList(selectedProfName);
var serverCertArr = remote_node_config.getServerCert();
var trustedCaCertArr = remote_node_config.getTrustedCaCert();
var compressionVal = remoteNodeTablesData.compressionArr;
if (wanHelthCheckInfo && wanHelthCheckInfo.length == 0) {
var wanHelthCheckDataArr = [];
wanHelthCheckDataArr['helthChk'] = "default";
wanHelthCheckDataArr['mode'] = "ping";
wanHelthCheckDataArr['frequency'] = "10";
wanHelthCheckDataArr['burstsize'] = "5";
wanHelthCheckDataArr['retries'] = "3";
wanHelthCheckInfo.push(wanHelthCheckDataArr);
}
if (wanHelthCheckProfileInfo && wanHelthCheckProfileInfo.length == 0) {
var wanHelthCheckDataArr_hc = [];
wanHelthCheckDataArr_hc['helthChk'] = "health-check";
wanHelthCheckDataArr_hc['mode'] = "ping";
wanHelthCheckDataArr_hc['frequency'] = "10";
wanHelthCheckDataArr_hc['burstsize'] = "5";
wanHelthCheckDataArr_hc['retries'] = "3";
wanHelthCheckDataArr_hc['jitter'] = false;
wanHelthCheckProfileInfo.push(wanHelthCheckDataArr_hc);
}
var cacertOpt = "";
for (var co = 0; co < caCertList.length; co++) {
cacertOpt += "<option value=" + caCertList[co] + ">" + caCertList[co] + "</option>";
}
var scOpt = "";
scOpt += "<option value=''>N/A</option>";
for (var sc = 0; sc < serverCertArr.length; sc++) {
var serverSel = "";
if (servercertList.serverCert == serverCertArr[sc]) {
serverSel = "selected = 'selected'";
}
scOpt += "<option " + serverSel + " value=" + serverCertArr[sc] + ">" + serverCertArr[sc] + "</option>";
}
var caOpt = "";
caOpt += "<option value=''>-Select CA Certificate-</option>";
for (var ca = 0; ca < trustedCaCertArr.length; ca++) {
caOpt += "<option value=" + trustedCaCertArr[ca] + ">" + trustedCaCertArr[ca] + "</option>";
}
var modeOptArr_hc = ['ping', 'udp'];
var modeOpt_hc = "";
for (var n = 0; n < modeOptArr_hc.length; n++) {
if (wanHelthCheckProfileInfo && wanHelthCheckProfileInfo.length > 0) {
if (wanHelthCheckProfileInfo[0].mode == modeOptArr_hc[n]) {
modeOpt_hc += "<option selected = 'selected' value=" + modeOptArr_hc[n] + ">" + modeOptArr_hc[n] + "</option>";
} else {
modeOpt_hc += "<option value=" + modeOptArr_hc[n] + ">" + modeOptArr_hc[n] + "</option>";
}
} else {
modeOpt_hc += "<option value=" + modeOptArr_hc[n] + ">" + modeOptArr_hc[n] + "</option>";
}
}
var wlanOptimizationArr = ['Disabled', 'Enabled'];
var wlanOptim = "";
for (var m = 0; m < wlanOptimizationArr.length; m++) {
if (wlanOptimInfo.status == wlanOptimizationArr[m]) {
wlanOptim += "<option selected = 'selected' value=" + wlanOptimizationArr[m] + ">" + wlanOptimizationArr[m] + "</option>";
} else {
wlanOptim += "<option value=" + wlanOptimizationArr[m] + ">" + wlanOptimizationArr[m] + "</option>";
}
}
var ulHealthEnable = '';
var ulHealthDisable = 'checked';
if (healthCheck == "enable") {
ulHealthEnable = 'checked';
ulHealthDisable = '';
}
var hcIPSelect = '';
var hcFQDNSelect = 'checked';
if (WebUtil.validateIP(healthIPFqdn) == "") {
hcIPSelect = 'checked';
hcFQDNSelect = '';
}
var RemoteNodeDataWan = "";
RemoteNodeDataWan += "<table><tr><td>Branch Config Group</td><td><select id='profileList_wan' onchange='remote_node_config.changeProfile(\"WAN\", this)'>" + opt + "</select></td></tr></table><br />";
RemoteNodeDataWan += "<div class='genericcontainer'>";
RemoteNodeDataWan += "<div id='routingContent'>";
RemoteNodeDataWan += "<div id='containtDivFS' style='display:none'>";
RemoteNodeDataWan += "<div class='containerheader'><h3>WAN Failure Survivability</h3></div>";
RemoteNodeDataWan += "<div id='newCaCert' class='caCertPopUp'>";
RemoteNodeDataWan += "<table style='clear:left' class='profileContentDiv'>";
RemoteNodeDataWan += "<tr><td></td></tr>";
RemoteNodeDataWan += "<tr><td></td></tr>";
RemoteNodeDataWan += "<tr><td><select class='caCertInput' type='text' id='newcaCertBox'>" + caOpt + "</select></td></tr>";
RemoteNodeDataWan += "<tr><td></td></tr>";
RemoteNodeDataWan += "<tr><td></td></tr>";
RemoteNodeDataWan += "<tr><td colspan='2' align='right'><input type='button' name='okCaCertPopup' value='OK' class='button' onClick='remote_node_config.AddCACert(\"newCaCert\", \"newcaCertBox\");'>&nbsp;";
RemoteNodeDataWan += "<input type='button' name='cancelCaCertPopup' value='Cancel' class='button' onClick='remote_node_config.cancelCACertPopUp(\"newCaCert\", \"newcaCertBox\");'></td></tr></table></div>";
RemoteNodeDataWan += '<table class="datatable"><tbody>';
RemoteNodeDataWan += '<tr><td width="30%" class="labelcell">Enable Auth Survivability</td>';
var authChecked = (servercertList.authStatus == "enable") ? "checked" : "";
RemoteNodeDataWan += '<td><input type="checkbox" id="authSurvivability" ' + authChecked + '></td></tr>';
RemoteNodeDataWan += '<tr><td width="30%" class="labelcell">Authentication Server Certificate</td>';
RemoteNodeDataWan += '<td><select id="asc">' + scOpt + '</td></tr>';
RemoteNodeDataWan += '<tr><td width="30%" class="labelcell">Local Cache Lifetime (hrs)</td>';
var cacheLifeTimeValue = (servercertList.cacheLifetime != "") ? servercertList.cacheLifetime : "";
RemoteNodeDataWan += '<td><input type="text" id="lcl" value="' + cacheLifeTimeValue + '"></td></tr>';
RemoteNodeDataWan += '</tbody></table>';
RemoteNodeDataWan += "<table border='0'><tr><td>";
RemoteNodeDataWan += "<div class='CACertificateHeaderDiv'><b>Trusted CA Certificates</b></div>";
RemoteNodeDataWan += "<div class='CACertContainer'><select size=8 class='CACertContentDiv' id='rnpgrp_cacert' onchange = 'remote_node_config.selectCACert(this)'>" + cacertOpt + " ";
RemoteNodeDataWan += "</select></div>";
RemoteNodeDataWan += "</div><div style='height:2px'></div>";
RemoteNodeDataWan += "<div><table border='0' class='CACertContentDiv'><tr><td><input type='button' value='New' id='caCert' class='button' onClick='remote_node_config.createCACertPopUp(\"caCert\",\"newCaCert\",\"newcaCertBox\", \"add\");'>";
RemoteNodeDataWan += "&nbsp;<input type='button' value='Delete' id='CaCertDelete' class='button' disabled='disabled' onClick='remote_node_config.deleteCaCert();'></td>";
RemoteNodeDataWan += "<td align='right'>";
RemoteNodeDataWan += "</td></tr></table><div></td>";
RemoteNodeDataWan += "</td></tr></table><br /></div>";
RemoteNodeDataWan += "<div id='containtDiv'>"
RemoteNodeDataWan += "<div class='containerheader'><h3>WAN Health Check</h3></div>";
RemoteNodeDataWan += "<table style='border:1px solid #d2dae3; width:100%'>";
RemoteNodeDataWan += '<tr><td><input type="checkbox" class="radiocheckbox" id="uplink_health_status" name="uplink_health_status" value="enable" ' + ulHealthEnable + '>&nbsp;Health-Check</td></tr>';
RemoteNodeDataWan += "<tr><td>";
RemoteNodeDataWan += "<div class='routepbrlink'><h3>";
RemoteNodeDataWan += "<span class='routeSpanClick' id='wanTab' onclick='remote_node_config.wanChangeState(this);'>WAN</span>&nbsp;<span style='color:#FFFFFF'>|</span>&nbsp;<span id='pbrTab' class='routeSpan' onclick='remote_node_config.wanChangeState(this);'>PBR</span></h3></div><br />";
RemoteNodeDataWan += "<div id='wanContent'>";
var wanHelthCheckFrequency_hc = "";
var wanHelthCheckBurstsize_hc = "";
var wanHelthCheckRetries_hc = "";
var wanHelthCheckJitter_hc = false;
if (wanHelthCheckProfileInfo && wanHelthCheckProfileInfo.length > 0) {
wanHelthCheckFrequency_hc = wanHelthCheckProfileInfo[0].frequency == "" ? "" : wanHelthCheckProfileInfo[0].frequency;
wanHelthCheckBurstsize_hc = wanHelthCheckProfileInfo[0].burstsize == "" ? "" : wanHelthCheckProfileInfo[0].burstsize;
wanHelthCheckRetries_hc = wanHelthCheckProfileInfo[0].retries == "" ? "" : wanHelthCheckProfileInfo[0].retries;
wanHelthCheckJitter_hc = wanHelthCheckProfileInfo[0].jitter == false ? false : wanHelthCheckProfileInfo[0].jitter;
}
var jitterCheck = "";
if (wanHelthCheckJitter_hc) {
var jitterCheck = "checked='checked'";
}
if (wanHelthCheckProfileInfo && wanHelthCheckProfileInfo[0].mode == 'udp') {
var display = "";
} else {
var display = "disabled=disabled";
}
RemoteNodeDataWan += "<div class='containerheader'><h3>WAN</h3></div>";
RemoteNodeDataWan += '<table class="datatable"><tbody>';
RemoteNodeDataWan += '<tr><td width="30%" class="labelcell">Probe Mode</td>';
RemoteNodeDataWan += '<td><select id="probmode_hc" onchange="remote_node_config.getHcJitterStatus(this)">' + modeOpt_hc + '</select></td></tr>';
RemoteNodeDataWan += '<tr><td width="30%" class="labelcell">Probe Interval (sec)</td>';
RemoteNodeDataWan += '<td><input type="text" id="probInterval_hc" value=' + wanHelthCheckFrequency_hc + '></td></tr>';
RemoteNodeDataWan += '<tr><td width="30%" class="labelcell">Packet Burst Per Probe</td>';
RemoteNodeDataWan += '<td><input type="text" id="probPocketBrust_hc" value=' + wanHelthCheckBurstsize_hc + '></td></tr>';
RemoteNodeDataWan += '<tr><td width="30%" class="labelcell">Probe Retries</td>';
RemoteNodeDataWan += '<td><input type="text" id="wanretries_hc" value=' + wanHelthCheckRetries_hc + '></td></tr>';
RemoteNodeDataWan += '<tr><td width="30%" class="labelcell"> IP/FQDN of remote host</td>';
RemoteNodeDataWan += '<td><input type="radio" value="ip" name="healthCheckIpOrFqdn" ' + hcIPSelect + '> IP&nbsp;&nbsp;&nbsp;';
RemoteNodeDataWan += '<input type="radio" value="fqdn" name="healthCheckIpOrFqdn" ' + hcFQDNSelect + '> FQDN&nbsp;&nbsp;&nbsp;<br/>';
RemoteNodeDataWan += '<input type="text" id="wanHealthChkIpFqdn" value=' + healthIPFqdn + '></td></tr>';
RemoteNodeDataWan += '<tr><td width="30%" class="labelcell">Jitter Measurement</td>';
RemoteNodeDataWan += '<td><input type="checkbox"  ' + display + ' id="jitter_hc" ' + jitterCheck + '></td></tr>';
RemoteNodeDataWan += '</tbody></table>';
RemoteNodeDataWan += "</div>";
RemoteNodeDataWan += "<div id='pbrContent' style='display:none'>";
var wanHelthCheckFrequency = "";
var wanHelthCheckBurstsize = "";
var wanHelthCheckRetries = "";
if (wanHelthCheckInfo.length > 0) {
wanHelthCheckFrequency = wanHelthCheckInfo[0].frequency == "" ? "" : wanHelthCheckInfo[0].frequency;
wanHelthCheckBurstsize = wanHelthCheckInfo[0].burstsize == "" ? "" : wanHelthCheckInfo[0].burstsize;
wanHelthCheckRetries = wanHelthCheckInfo[0].retries == "" ? "" : wanHelthCheckInfo[0].retries;
}
RemoteNodeDataWan += "<div class='containerheader'><h3>PBR</h3></div>";
RemoteNodeDataWan += '<table class="datatable"><tbody>';
RemoteNodeDataWan += '<tr><td width="30%" class="labelcell">Probe Mode</td>';
RemoteNodeDataWan += '<td><input type="text" id="probmode" value="ping" readonly="readonly"></select></td></tr>';
RemoteNodeDataWan += '<tr><td width="30%" class="labelcell">Probe Interval (sec)</td>';
RemoteNodeDataWan += '<td><input type="text" id="probInterval" value=' + wanHelthCheckFrequency + '></td></tr>';
RemoteNodeDataWan += '<tr><td width="30%" class="labelcell">Packet Burst Per Probe</td>';
RemoteNodeDataWan += '<td><input type="text" id="probPocketBrust" value=' + wanHelthCheckBurstsize + '></td></tr>';
RemoteNodeDataWan += '<tr><td width="30%" class="labelcell">Probe Retries</td>';
RemoteNodeDataWan += '<td><input type="text" id="wanretries" value=' + wanHelthCheckRetries + '></td></tr></table>';
RemoteNodeDataWan += "</div><br />";
RemoteNodeDataWan += "</tr></td>";
RemoteNodeDataWan += "</table></div><br />";
RemoteNodeDataWan += "<div class='containerheader'><h3>WAN Optimization</h3></div>";
RemoteNodeDataWan += "<table style='border:1px solid #d2dae3; width:100%'><tr><td>";
RemoteNodeDataWan += '<table class="datatable"><tbody>';
RemoteNodeDataWan += '<tr><td width="30%" class="labelcell">Compression</td>';
RemoteNodeDataWan += '<td><select id="compression">' + wlanOptim + '</select></td></tr>';
RemoteNodeDataWan += '</tbody></table></td></tr>';
RemoteNodeDataWan += '<tr><td>';
RemoteNodeDataWan += "<div class='genericcontainer'>";
RemoteNodeDataWan += "<div class='containerheader'><h3>BW Management</h3></div>";
RemoteNodeDataWan += "<table class='datatable zebrastrip' id='wanTable'>";
var wanBCTableHeader = "";
for (var h = 0; h < wanBCHeaderName.length; h++) {
wanBCTableHeader += "<th align='left' width='16%'>" + wanBCHeaderName[h] + "</th>";
}
RemoteNodeDataWan += "<tr>" + wanBCTableHeader + "</tr>";
var dialerRow = "";
var dialerRowIdx = 1;
for (var uplink in wanDataFinalObj) {
for (var bcix = 0; bcix < wanDataFinalObj[uplink].length; bcix++) {
dialerRow = "<tr class='pointRow' id='" + dialerRowIdx + "' onclick='RemoteNodeCommonFunc.SelectRow(this,\"#fe0000\",\"wanTable\",event, \"Wan\");'>";
dialerRow += "<td>" + uplink + "</td>";
dialerRow += "<td>" + (!wanDataFinalObj[uplink][bcix].exclude && wanDataFinalObj[uplink][bcix].app ? wanDataFinalObj[uplink][bcix].app : "") + "</td>";
dialerRow += "<td>" + (!wanDataFinalObj[uplink][bcix].exclude && wanDataFinalObj[uplink][bcix].appcategory ? wanDataFinalObj[uplink][bcix].appcategory : "") + "</td>";
dialerRow += "<td>" + (wanDataFinalObj[uplink][bcix].exclude ? (wanDataFinalObj[uplink][bcix].app ? "app-" + wanDataFinalObj[uplink][bcix].app : "appcategory-" + wanDataFinalObj[uplink][bcix].appcategory) : "") + "</td>";
var bandWidthNameUnit = "";
var bandWidthName = "";
var bandWidthUnit = "";
if (wanDataFinalObj[uplink][bcix].bandWidthName) {
var rnpResult = WebUtil.execXml(WebUtil.execCommandContextXml + "?show aaa bandwidth-contracts " + wanDataFinalObj[uplink][bcix].bandWidthName.trim());
var x_obj = RemoteNodeData.parseOutput(rnpResult);
if (x_obj.rows.length > 0) {
bandWidthUnit = WebUtil.trimString(x_obj.rows[0]["Rate (bits/second)"]) != "" ? WebUtil.trimString(x_obj.rows[0]["Rate (bits/second)"]) + " bits/second" : "";
bandWidthName = WebUtil.trimString(x_obj.rows[0].Contract) != "" ? WebUtil.trimString(x_obj.rows[0].Contract) : "";
bandWidthNameUnit = bandWidthName + "(" + bandWidthUnit + ")";
} else {
bandWidthName = wanDataFinalObj[uplink][bcix].bandWidthName;
bandWidthNameUnit = bandWidthName;
}
}
dialerRow += "<td>" + (wanDataFinalObj[uplink][bcix].type && wanDataFinalObj[uplink][bcix].type == "upstream" ? bandWidthNameUnit : "") + "</td>";
dialerRow += "<td>" + (wanDataFinalObj[uplink][bcix].type && wanDataFinalObj[uplink][bcix].type == "downstream" ? bandWidthNameUnit : "") + "</td>";
dialerRow += "</tr>";
RemoteNodeDataWan += dialerRow;
dialerRowIdx++;
}
}
RemoteNodeDataWan += "</table>";
RemoteNodeDataWan += "<hr style='border:medium; display:none' id='horizontalLine10'>";
RemoteNodeDataWan += "<table id='wanAddRow' style='display:none; background-color:#DDDDDD; width:50%; border:1px solid'>";
RemoteNodeDataWan += "<tr><td width='250px'>Interface:</td><td><select id='uplinkVal'></select></td></tr>";
RemoteNodeDataWan += "<tr><td>Service Type:</td><td><select id='uplinkType' onchange='remote_node_config.getApplicationOpt(this)'><option value=''>-None-</option><option value='application'>Application</option><option value='category'>Category</option><option value='exclude'>Exclude</option></select></td></tr>";
RemoteNodeDataWan += "<tr id='bwNameRow'><td width='250px'>Bandwidth Contract:</td><td><select id='bwContractr'></select></td></tr>";
RemoteNodeDataWan += "<tr id='appCarRow' style='display:none'><td width='250px'>Category:</td><td><select id='appCat' onchange='remote_node_config.getApplicationCatShow(this)'></select></td></tr>";
RemoteNodeDataWan += "<tr id='appRow' style='display:none'><td width='250px'>Application:</td><td><select id='application' onchange='remote_node_config.getApplicationShow(this)'></select></td></tr>";
RemoteNodeDataWan += "<tr id='derectionRow'><td width='250px'>Bandwidth Direction:</td><td><select id='bwDerection'><option value=''>-None-</option><option value='upstream'>upstream</option><option value='downstream'>downstream</option></select></td></tr>";
RemoteNodeDataWan += "<tr><td></td><td style='float:right'><input id='addNewForWan' type='button' value='Add' onclick='remote_node_config.getNewTableValueForWan(\"wanTable\", \"Wan\", \"add\")' class='button'>&nbsp;";
RemoteNodeDataWan += "<input type='button' value='Cancel' onclick='remote_node_config.cancelWanPopTable(\"wanTable\", \"wanAddRow\", \"Wan\")' class='button'>";
RemoteNodeDataWan += "</td></tr>";
RemoteNodeDataWan += "</table>";
RemoteNodeDataWan += "<div id='containtDiv'><br />";
RemoteNodeDataWan += "<input type='button'  name='addBtnWan' value='New' onclick='remote_node_config.onAddNewRowWan(\"wanAddRow\", \"wanTable\", \"Wan\")' class='button'>&nbsp;";
RemoteNodeDataWan += "<input type='button' name='deleteBtnWan' value='Delete' onclick='RemoteNodeCommonFunc.deleteRow(\"wanTable\",  \"Wan\")' class='button' disabled='disabled'>&nbsp;";
RemoteNodeDataWan += "<input type='hidden' id='selectedRowIndxWan'>";
RemoteNodeDataWan += "</div></div>";
RemoteNodeDataWan += "</td></tr></table><br/>";
RemoteNodeDataWan += "<div class='containerheader'><h3>PAN Portal</h3></div>";
RemoteNodeDataWan += '<table class="datatable"><tbody>';
RemoteNodeDataWan += '<tr><td width="30%" class="labelcell">Portal IP/FQDN</td>';
var panHost = (servercertList.panHost != "") ? servercertList.panHost : "";
var panHostUserName = (servercertList.panCertUser != "") ? servercertList.panCertUser : "";
var panHostPassword = (servercertList.panCertPassword != "") ? servercertList.panCertPassword : "";
RemoteNodeDataWan += '<td><input type="text" id="panPortalIp" value="' + panHost + '" onfocus="remote_node_config.wanPangpHostChange()"></td></tr>';
RemoteNodeDataWan += '<tr><td width="30%" class="labelcell">Trusted Certificate</td>';
RemoteNodeDataWan += "<td><select id='panGpCert'>";
RemoteNodeDataWan += "<option value=''> </option>";
var trustedArrLength = trustedCaCertArr.length;
for (var i = 0; i < trustedArrLength; i++) {
RemoteNodeDataWan += "<option value='" + trustedCaCertArr[i] + "'";
RemoteNodeDataWan += (servercertList.panCert == trustedCaCertArr[i]) ? "selected" : "";
RemoteNodeDataWan += ">" + trustedCaCertArr[i] + "</option>";
}
RemoteNodeDataWan += "</select></td></tr>";
RemoteNodeDataWan += '<tr><td width="30%" class="labelcell">User Name</td>';
RemoteNodeDataWan += '<td><input type="text" id="panPortalUserName" value="' + panHostUserName + '"></td></tr>';
RemoteNodeDataWan += '<tr><td width="30%" class="labelcell">Password</td>';
RemoteNodeDataWan += '<td><input type="password" id="panPortalPassword" value="' + panHostPassword + '"></td></tr>';
RemoteNodeDataWan += '</tbody></table>';
RemoteNodeDataWan += "</table></div><br />";
RemoteNodeDataWan += "<div id='commandBar_wan'></div>";
return {
rnpDataForWanTab: RemoteNodeDataWan
};
}
