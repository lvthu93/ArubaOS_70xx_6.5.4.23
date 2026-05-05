function rnpSystemInfo(selectedProfName) {
var serverCertArr = remote_node_config.getServerCert();
var snmpCommunityInfo = remoteNodeTablesData.snmpCommunityData;
var systemGeneralInfo = remoteNodeTablesData.systemGeneralData;
var certInfoBoC = remoteNodeTablesData.oscpData;
var certInfoMaster = remote_node_config.showTrustList();
var snmpTrapInfo = remoteNodeTablesData.systemTrapData;
var snmpUserInfo = remoteNodeTablesData.systemSnmpData;
var systemServerInfo = remoteNodeTablesData.systemServerData;
this.oldlynclisteningport = "";
var opt = remote_node_config.createProfileList(selectedProfName);
var syslog = ['alerts', 'critical', 'debugging', 'emergencies', 'errors', 'informational', 'notifications', 'warnings'];
var syslogStatus = ['Disable', 'Enable'];
var authProtocolList = ["", "MD5", "SHA"];
var privProtocolList = ["", "DES", "AES"];
var snmpVersionList = ["", "SNMPv1", "SNMPv2c", "SNMPv3"];
var snmpTypeList = ["", "inform"];
mgmtPasswordModified = false;
var RemoteNodeDataSystem = "";
RemoteNodeDataSystem += "<table><tr><td>Branch Config Group</td><td><select id='profileList_system' onchange='remote_node_config.changeProfile(\"system\",this)'>" + opt + "</select></td></tr></table><br />";
RemoteNodeDataSystem += '<div class="genericcontainer" ><div class="containerheader"><h3>General</h3></div>';
RemoteNodeDataSystem += '<table class="datatable"><tbody>';
RemoteNodeDataSystem += '<tr><td width="30%" class="labelcell">System Contact</td>';
RemoteNodeDataSystem += '<td><input type="text" id="sysContact" value="' + systemGeneralInfo.syscontact + '" ></td></tr>';
RemoteNodeDataSystem += '<tr><td width="30%" class="labelcell">Admin User</td>';
RemoteNodeDataSystem += '<td><input type="text" id="adminUser" value="' + systemGeneralInfo.mgmtUser + '" onfocus="remote_node_config.snmpAdminChange()" disabled="disabled" ></td></tr>';
RemoteNodeDataSystem += '<tr><td width="30%" class="labelcell">Admin Password</td>';
var passValue = (systemGeneralInfo.mgmtUserPassword) ? 'value="******"' : 'value=""';
RemoteNodeDataSystem += '<td><input type="password" id="adminPassword" ' + passValue + ' onfocus="remote_node_config.snmpAdminChange()" onChange="remote_node_config.snmpMgmtPasswordChange()"></td></tr>';
RemoteNodeDataSystem += '</tbody></table><br>';
RemoteNodeDataSystem += '<div class="genericcontainer" ><div class="containerheader"><h3>Servers</h3></div>';
RemoteNodeDataSystem += '<table class="datatable"><tbody>';
var airwaveServer = oem_shortname.toLowerCase().match("alcatel") ? "OV3600" : "Airwave Server";
RemoteNodeDataSystem += '<tr><td width="30%" class="labelcell">' + airwaveServer + '</td>';
RemoteNodeDataSystem += '<td><input type="text" id="airwaveServer" value="' + systemServerInfo.airwaveServer + '"></td></tr>';
RemoteNodeDataSystem += '<tr><td width="30%" class="labelcell">Analytics and Location Engine Server</td>';
RemoteNodeDataSystem += '<td><input type="text" id="aleServer" value = "' + systemServerInfo.aleServer + '"></td></tr>';
RemoteNodeDataSystem += '<tr><td width="30%" class="labelcell">Syslog Servers</td>';
RemoteNodeDataSystem += '<td><input type="text" id="syslogServer" value = "' + systemServerInfo.loggingServer.toString() + '"></td></tr>';
RemoteNodeDataSystem += '<tr><td width="30%" class="labelcell">Domain Name Server</td>';
RemoteNodeDataSystem += '<td><input type="text" id="domainNameServer" value = "' + systemServerInfo.dnsServer + '" ></td></tr>';
RemoteNodeDataSystem += '<tr><td width="30%" class="labelcell">Domain Name</td>';
RemoteNodeDataSystem += '<td><input type="text" id="systemDomainName" value = "' + systemServerInfo.systemDomainName + '" ></td></tr>';
RemoteNodeDataSystem += '<tr><td width="30%" class="labelcell">WebUI Management Server Certificate</td>';
RemoteNodeDataSystem += "<td><select name='serverCertSelect' id='UIMgmtServer'>";
RemoteNodeDataSystem += "<option value='default'>Default</option>";
for (var i = 0; i < serverCertArr.length; i++) {
RemoteNodeDataSystem += "<option value='" + serverCertArr[i] + "'";
RemoteNodeDataSystem += (systemServerInfo.UIMgmtServerCert == serverCertArr[i]) ? "selected" : "";
RemoteNodeDataSystem += ">" + serverCertArr[i] + "</option>";
}
RemoteNodeDataSystem += "</select></td></tr>";
RemoteNodeDataSystem += '<tr><td width="30%" class="labelcell">Captive Portal Server Certificate</td>';
RemoteNodeDataSystem += "<td><select name='serverCertSelect' id='captivePortalServer'>";
RemoteNodeDataSystem += "<option value='default'>Default</option>";
for (var i = 0; i < serverCertArr.length; i++) {
RemoteNodeDataSystem += "<option value='" + serverCertArr[i] + "'";
RemoteNodeDataSystem += (systemServerInfo.clintCertServer == serverCertArr[i]) ? "selected" : "";
RemoteNodeDataSystem += ">" + serverCertArr[i] + "</option>";
}
RemoteNodeDataSystem += "</select></td></tr>";
RemoteNodeDataSystem += '<tr><td width="30%" class="labelcell">Time Zone</td>';
var timeZonecount = timezone.length;
var timeZonevalue = "";
var timeZoneSelected = "";
var disableDstcheck = "";
disableDstcheck = bulkEditTimezone ? "disabled" : "";
RemoteNodeDataSystem += '<td><select id="timeZone" ' + disableDstcheck + ' onchange="remote_node_config.dayLightSaving(this)" ><option value= " "></option> ';
for (var i = 0; i < timeZonecount; i++) {
if (systemServerInfo.timeZone.match(timezone[i].commands[0])) {
timeZoneSelected = 'selected="selected"';
if ((!timezone[i].commands[4]) || systemServerInfo.timeZone == "") {
disableDstcheck = "disabled";
}
} else {
timeZoneSelected = "";
}
timeZoneLabel = timezone[i].name + " " + timezone[i].timezone;
var timeZoneGMT = timezone[i].timezone.replace("UTC", "");
timeZoneGMT = timeZoneGMT.match(":") ? timeZoneGMT.replace(":", " ") : timeZoneGMT;
timeZonevalue = timezone[i].commands[0] + " " + timeZoneGMT;
RemoteNodeDataSystem += "<option value='" + timeZonevalue + "' " + timeZoneSelected + ">" + timeZoneLabel + "</option>";
}
RemoteNodeDataSystem += '</select>';
var checked = ((systemServerInfo.timeZoneDST == "enable") ? "checked" : "");
RemoteNodeDataSystem += '<input type="checkbox"  ' + disableDstcheck + ' id="dstCheck" ' + checked + '>&nbsp;DST</td></tr>';
var sortedVlanArr = remoteNodeTablesData.onlyVlanData
var vlanOpt = "";
for (var v = 0; v < sortedVlanArr.length; v++) {
var vlanSelected = (systemServerInfo.radiusSrcInterface == sortedVlanArr[v]) ? "selected" : "";
vlanOpt += "<option  " + vlanSelected + " value=" + sortedVlanArr[v] + ">" + sortedVlanArr[v] + "</option>";
}
RemoteNodeDataSystem += '<tr><td width="30%" class="labelcell">Radius Source Interface VLAN</td>';
RemoteNodeDataSystem += '<td><select id="systemSourceInterface"><option value= " "></option>';
RemoteNodeDataSystem += vlanOpt + '</select></td></tr>';
RemoteNodeDataSystem += '</tbody></table><br>';
RemoteNodeDataSystem += '<div class="genericcontainer" ><div class="containerheader"><h3>Advanced Settings</h3></div>';
RemoteNodeDataSystem += '<table class="datatable"><tbody>';
RemoteNodeDataSystem += '<tr><td width="30%" class="labelcell">Master L3 Redundancy Switchover Timeout (Mins.)</td>';
RemoteNodeDataSystem += '<td><input type="text" id="switchoverTimeout" value="' + systemGeneralInfo.switchovertimeout + '" ></td></tr>';
RemoteNodeDataSystem += '<tr><td width="30%" class="labelcell">Firewall Visibility</td>';
RemoteNodeDataSystem += '<td><select  id="firewallVisible" >';
for (var i = 0; i < syslogStatus.length; i++) {
var selected = "";
if (systemServerInfo.firewallVisible == syslogStatus[i].toLowerCase())
selected = 'selected="selected"';
RemoteNodeDataSystem += "<option value='" + syslogStatus[i].toLowerCase() + "'" + selected + "''>" + syslogStatus[i] + "</option>";
}
RemoteNodeDataSystem += '</select></td></tr>';
RemoteNodeDataSystem += '<tr><td width="30%" class="labelcell">AppRF</td>';
RemoteNodeDataSystem += '<td><select  id="appRf" >';
for (var i = 0; i < syslogStatus.length; i++) {
var selected = "";
if (systemServerInfo.appRf == syslogStatus[i].toLowerCase())
selected = 'selected="selected"';
RemoteNodeDataSystem += "<option value='" + syslogStatus[i].toLowerCase() + "'" + selected + "''>" + syslogStatus[i] + "</option>";
}
RemoteNodeDataSystem += '</select></td></tr>';
RemoteNodeDataSystem += '<tr><td width="30%" class="labelcell">URL Filtering</td>';
var disableURLFilter = (WebUtil.isLicenseKeyInstalled(WebUtil.WLAN_SGW) && WebUtil.isLicenseKeyInstalled(WebUtil.WLAN_CC)) ? "" : "disabled";
RemoteNodeDataSystem += '<td><select  id="urlFiltering" ' + disableURLFilter + ' >';
for (var i = 0; i < syslogStatus.length; i++) {
var selected = "";
if (systemServerInfo.urlFiltering == syslogStatus[i].toLowerCase())
selected = 'selected="selected"';
RemoteNodeDataSystem += "<option value='" + syslogStatus[i].toLowerCase() + "'" + selected + "''>" + syslogStatus[i] + "</option>";
}
RemoteNodeDataSystem += '</select></td></tr>';
RemoteNodeDataSystem += '<tr><td width="30%" class="labelcell">Mark Management Frames</td>';
RemoteNodeDataSystem += '<td><select  id="ipsecMgmtFrames" >';
for (var i = 0; i < syslogStatus.length; i++) {
var selected = "";
if (systemServerInfo.ipsecMgmtFrames == syslogStatus[i].toLowerCase())
selected = 'selected="selected"';
RemoteNodeDataSystem += "<option value='" + syslogStatus[i].toLowerCase() + "'" + selected + "''>" + syslogStatus[i] + "</option>";
}
RemoteNodeDataSystem += '</select></td></tr>';
RemoteNodeDataSystem += "<tr><td class='labelcell' width='30%'>Jumbo Frames Processing</td>";
var disableMtu = (systemServerInfo.jumboEnable == "disable") ? "disable" : "";
RemoteNodeDataSystem += '<td><select  id="jumboEnable" onChange="remote_node_config.jumboSelected()">';
var syslogLen = syslogStatus.length;
for (var i = 0; i < syslogLen; i++) {
var selected = "";
var syslogStatusValue = syslogStatus[i].toLowerCase();
if (systemServerInfo.jumboEnable == syslogStatusValue)
selected = 'selected="selected"';
RemoteNodeDataSystem += "<option value='" + syslogStatusValue + "'" + selected + "''>" + syslogStatus[i] + "</option>";
}
RemoteNodeDataSystem += '</select>';
RemoteNodeDataSystem += "&nbsp;Jumbo MTU [1789-9216] bytes&nbsp;<input type='text' value='" + systemServerInfo.jumboMtuValue + "' id='jumboMtuValue' " + disableMtu + ">";
RemoteNodeDataSystem += "</td></tr>";
RemoteNodeDataSystem += "<tr><td class='labelcell' width='30%'>Skype4B Listen Port</td>";
RemoteNodeDataSystem += "<td>";
var lynclisteningportVal = systemServerInfo.LyncOption;
if (lynclisteningportVal != "N/A") {
lynclisteningportVal = lynclisteningportVal.split(" ");
} else {
lynclisteningportVal = [];
lynclisteningportVal[0] = "http";
lynclisteningportVal[1] = "";
}
var selectedHTTP = "selected",
selectedHTTPS = "";
if (lynclisteningportVal[0].toLowerCase() == "https") {
selectedHTTP = "";
selectedHTTPS = "selected";
}
RemoteNodeDataSystem += "<select id='webLyncHTTPHTTPS'>";
RemoteNodeDataSystem += "<option " + selectedHTTP + " value='http'>HTTP</option>";
RemoteNodeDataSystem += "<option " + selectedHTTPS + " value='https'>HTTPS</option>";
RemoteNodeDataSystem += "</select>";
var value = ((lynclisteningportVal[1]) ? (lynclisteningportVal[1]) : "");
RemoteNodeDataSystem += "&nbsp;Port&nbsp;<input type='text' value='" + value + "' id='webLyncLsnPrt'>";
RemoteNodeDataSystem += "</td></tr>";
RemoteNodeDataSystem += '<tr><td width="30%" class="labelcell">AirGroup</td>';
RemoteNodeDataSystem += '<td><select  id="airGroup" onChange="remote_node_config.airGroupStatusEnable(this)">';
for (var i = 0; i < syslogStatus.length; i++) {
var selected = "";
if (systemServerInfo.airGroupStatus == syslogStatus[i].toLowerCase())
selected = 'selected="selected"';
RemoteNodeDataSystem += "<option value='" + syslogStatus[i].toLowerCase() + "'" + selected + "''>" + syslogStatus[i] + "</option>";
}
RemoteNodeDataSystem += '</select></td></tr>';
disAbleAirgroupParam = "";
if ((systemServerInfo.airGroupStatus == "disable") || (systemServerInfo.airGroupStatus == "")) disAbleAirgroupParam = "disabled";
RemoteNodeDataSystem += '<tr><td width="30%" class="labelcell">AirGroup MDNS</td>';
RemoteNodeDataSystem += '<td><select id ="airGroupMDNS" ' + disAbleAirgroupParam + '>';
for (var i = 0; i < syslogStatus.length; i++) {
var selected = "";
if (systemServerInfo.airGroupMdnsStatus == syslogStatus[i].toLowerCase())
selected = 'selected="selected"';
RemoteNodeDataSystem += "<option value='" + syslogStatus[i].toLowerCase() + "'" + selected + "''>" + syslogStatus[i] + "</option>";
}
RemoteNodeDataSystem += '</select></td>';
var checkedSts = ((systemServerInfo.airGroupAirplayStatus == "enable") ? "checked" : "");
RemoteNodeDataSystem += '<td><input type="checkbox" id ="airPlay" ' + checkedSts + ' ' + disAbleAirgroupParam + '>AirPlay&nbsp;';
var checkedSts = ((systemServerInfo.airGroupAirprintStatus == "enable") ? "checked" : "");
RemoteNodeDataSystem += '<input type="checkbox" id ="airPrint" ' + checkedSts + ' ' + disAbleAirgroupParam + '>AirPrint&nbsp;';
var checkedSts = ((systemServerInfo.airGroupItunesStatus == "enable") ? "checked" : "");
RemoteNodeDataSystem += '<input type="checkbox" id ="iTunes" ' + checkedSts + ' ' + disAbleAirgroupParam + '>iTunes</td></tr>';
RemoteNodeDataSystem += '<tr><td width="30%" class="labelcell">AirGroup DLNA</td>';
RemoteNodeDataSystem += '<td><select id ="airGroupDLNA" ' + disAbleAirgroupParam + '>';
for (var i = 0; i < syslogStatus.length; i++) {
var selected = "";
if (systemServerInfo.airGroupDlnaStatus == syslogStatus[i].toLowerCase())
selected = 'selected="selected"';
RemoteNodeDataSystem += "<option value='" + syslogStatus[i].toLowerCase() + "'" + selected + "''>" + syslogStatus[i] + "</option>";
}
RemoteNodeDataSystem += '</select></td>';
var checkedSts = ((systemServerInfo.airGroupGoogleCastStatus == "enable") ? "checked" : "");
RemoteNodeDataSystem += '<td><input type="checkbox" id ="googleCast" ' + checkedSts + ' ' + disAbleAirgroupParam + '>GoogleCast&nbsp;';
var checkedSts = ((systemServerInfo.airGroupDialStatus == "enable") ? "checked" : "");
RemoteNodeDataSystem += '<input type="checkbox" id ="dial" ' + checkedSts + ' ' + disAbleAirgroupParam + '>DIAL&nbsp;';
var checkedSts = ((systemServerInfo.airGroupDlnaMediaStatus == "enable") ? "checked" : "");
RemoteNodeDataSystem += '<input type="checkbox" id ="dlnaMedia" ' + checkedSts + ' ' + disAbleAirgroupParam + '>DLNA Media&nbsp;';
var checkedSts = ((systemServerInfo.airGroupDlnaPrintStatus == "enable") ? "checked" : "");
RemoteNodeDataSystem += '<input type="checkbox" id ="dlnaPrint" ' + checkedSts + ' ' + disAbleAirgroupParam + '>DLNA Print</td></tr>';
var model = remote_node_config.getModelNo(RemoteNodeData.selectedProfileName);
if (model.indexOf('7024') !== -1 || model.indexOf('7010') !== -1)
{
RemoteNodeDataSystem += '<tr><td width="30%" class="labelcell">Interface Management IP</td>';
RemoteNodeDataSystem += '<td><input type="text" id="interface_mgmt_ip" value="' + systemGeneralInfo.interfaceManagementIp + '" > / ';
RemoteNodeDataSystem += '<input type="text" id="interface_mgmt_subnet" value="' + systemGeneralInfo.interfaceManagementSubnetMask + '" ></td></tr>';
}
RemoteNodeDataSystem += '</tbody></table><br>';
RemoteNodeDataSystem += '<div class="genericcontainer" ><div class="containerheader"><h3>Syslog Facility Levels</h3></div>';
RemoteNodeDataSystem += '<table class="datatable"><tbody>';
RemoteNodeDataSystem += '<tr><td width="30%" class="labelcell">Network</td>';
RemoteNodeDataSystem += '<td><select id="network">';
RemoteNodeDataSystem += '<option value=""></option>';
for (var i = 0; i < syslog.length; i++) {
var selected = "";
if (systemServerInfo.syslogNetwork == syslog[i])
selected = 'selected="selected"';
RemoteNodeDataSystem += "<option value='" + syslog[i] + "'" + selected + "''>" + syslog[i] + "</option>";
}
RemoteNodeDataSystem += '</select></td></tr>';
RemoteNodeDataSystem += '<tr><td width="30%" class="labelcell">Security</td>';
RemoteNodeDataSystem += '<td><select  id="security" >';
RemoteNodeDataSystem += '<option value=""></option>';
for (var i = 0; i < syslog.length; i++) {
var selected = "";
if (systemServerInfo.syslogSecurity == syslog[i])
selected = 'selected="selected"';
RemoteNodeDataSystem += "<option value='" + syslog[i] + "'" + selected + "''>" + syslog[i] + "</option>";
}
RemoteNodeDataSystem += '</select></td></tr>';
RemoteNodeDataSystem += '<tr><td width="30%" class="labelcell">System</td>';
RemoteNodeDataSystem += '<td><select  id="system" >';
RemoteNodeDataSystem += '<option value=""></option>';
for (var i = 0; i < syslog.length; i++) {
var selected = "";
if (systemServerInfo.syslogSystem == syslog[i])
selected = 'selected="selected"';
RemoteNodeDataSystem += "<option value='" + syslog[i] + "'" + selected + "''>" + syslog[i] + "</option>";
}
RemoteNodeDataSystem += '</select></td></tr>';
RemoteNodeDataSystem += '<tr><td width="30%" class="labelcell">User</td>';
RemoteNodeDataSystem += '<td><select  id="user" >';
RemoteNodeDataSystem += '<option value=""></option>';
for (var i = 0; i < syslog.length; i++) {
var selected = "";
if (systemServerInfo.syslogUser == syslog[i])
selected = 'selected="selected"';
RemoteNodeDataSystem += "<option value='" + syslog[i] + "'" + selected + "''>" + syslog[i] + "</option>";
}
RemoteNodeDataSystem += '</select></td></tr>';
RemoteNodeDataSystem += '<tr><td width="30%" class="labelcell">Wireless</td>';
RemoteNodeDataSystem += '<td><select  id="wireless" >';
RemoteNodeDataSystem += '<option value=""></option>';
for (var i = 0; i < syslog.length; i++) {
var selected = "";
if (systemServerInfo.syslogWireless == syslog[i])
selected = 'selected="selected"';
RemoteNodeDataSystem += "<option value='" + syslog[i] + "'" + selected + "''>" + syslog[i] + "</option>";
}
RemoteNodeDataSystem += '</select></td></tr>';
RemoteNodeDataSystem += '</tbody></table><br>';
RemoteNodeDataSystem += '<div class="genericcontainer" ><div class="containerheader"><h3>Revocation CheckPoints</h3></div>';
RemoteNodeDataSystem += '<table class="datatable zebrastrip" id="rnpRevocationCheckTable">';
var revocationHeader = "";
for (var ul = 0; ul < revocationHeaderName.length; ul++) {
revocationHeader += "<th align='left' width='12%'>" + revocationHeaderName[ul] + "</th>";
}
RemoteNodeDataSystem += "<tr>" + revocationHeader + "</tr>";
var certrow = "";
var certrowIdx = 1;
var masterCertLength = certInfoMaster.length;
var bocCertLenght = certInfoBoC.length;
for (var ml = 0; ml < masterCertLength; ml++) {
for (var bl = 0; bl < bocCertLenght; bl++) {
if (certInfoMaster[ml].certName == certInfoBoC[bl].certName) {
certInfoMaster[ml].certOcspUrl = certInfoBoC[bl].certOcspUrl;
certInfoMaster[ml].certOcspResponderCheck = certInfoBoC[bl].certOcspResponderCheck;
certInfoMaster[ml].certOcspResponderMethod = certInfoBoC[bl].certOcspResponderMethod;
break;
}
}
certrow = "<tr class='pointRow' id='" + certrowIdx + "' onclick='RemoteNodeCommonFunc.SelectRow(this,\"#fe0000\",\"rnpRevocationCheckTable\",event, \"rnpRevocationCheck\");'><td>" + certInfoMaster[ml].certName + "</td><td>" + certInfoMaster[ml].certOcspUrl + "</td><td>" + certInfoMaster[ml].certOcspResponderCheck + "</td><td>" + certInfoMaster[ml].certOcspResponderMethod.trim() + "</td></tr>";
RemoteNodeDataSystem += certrow;
certrowIdx++;
}
RemoteNodeDataSystem += "</table>";
RemoteNodeDataSystem += "<div id='containtDiv'><br />";
RemoteNodeDataSystem += "<input type='button' name='editBtnrnpRevocationCheck' value='Edit' onclick='RemoteNodeCommonFunc.editRowValue(\"rnpRevocationCheckTable\", \"rnpRevocationCheck\", \"CA Cert\")' class='button' disabled='disabled'>&nbsp;";
RemoteNodeDataSystem += "<input type='button' name='updateBtnrnpRevocationCheck' value='Update' class='button' style='display:none' onclick='RemoteNodeCommonFunc.updateEditVlan(\"rnpRevocationCheckTable\", \"rnpRevocationCheck\", \"CA Cert\")'>&nbsp;";
RemoteNodeDataSystem += "<input type='button' name='cancelBtnrnpRevocationCheck' value='Cancel' onclick='RemoteNodeCommonFunc.cancelEdit(\"rnpRevocationCheckTable\", \"rnpRevocationCheck\")' class='button' style='display:none'>&nbsp;";
RemoteNodeDataSystem += "<input type='hidden' id='selectedRowIndxrnpRevocationCheck'>";
RemoteNodeDataSystem += "</div></br>";
RemoteNodeDataSystem += '<div class="genericcontainer" ><div class="containerheader"><h3>SNMP</h3></div><br>';
RemoteNodeDataSystem += '<div class="genericcontainer" ><div class="containerheader"><h3>Community Strings for SNMPv1 and SNMPv2</h3></div>';
RemoteNodeDataSystem += '<table class="datatable zebrastrip" id="rnpSnmpStringtable">';
var snmpCommunityHeader = "";
for (var ul = 0; ul < snmpCommunityHeaderName.length; ul++) {
snmpCommunityHeader += "<th align='left' width='12%'>" + snmpCommunityHeaderName[ul] + "</th>";
}
RemoteNodeDataSystem += "<tr>" + snmpCommunityHeader + "</tr>";
var row = "";
var rowIdx = 1;
for (var key in snmpCommunityInfo) {
row = "<tr><td>" + snmpCommunityInfo[key] + "</td><td><input type='button' value='Edit' onclick='remote_node_config.editVlan(" + rowIdx + ")' class='button'></td></tr>";
row = "<tr class='pointRow' id='" + rowIdx + "' onclick='RemoteNodeCommonFunc.SelectRow(this,\"#fe0000\",\"rnpSnmpStringtable\",event, \"CommunityStr\");'><td>" + snmpCommunityInfo[key] + "</td></tr>";
RemoteNodeDataSystem += row;
rowIdx++;
}
RemoteNodeDataSystem += "</table>";
RemoteNodeDataSystem += "<table id='CommunityStrAddRow' style='display:none; background-color:#DDDDDD;'>";
RemoteNodeDataSystem += "<tr><th width='100%'></th></tr>";
RemoteNodeDataSystem += "<tr><td><input type='text'>";
RemoteNodeDataSystem += "<div style='float:right;'><input type='button' value='Add' onclick='RemoteNodeCommonFunc.getNewTableValue(\"CommunityStrAddRow\", \"rnpSnmpStringtable\", \"CommunityStr\")' class='button'>&nbsp;";
RemoteNodeDataSystem += "<input type='button' value='Cancel' onclick='RemoteNodeCommonFunc.cancelRow(\"CommunityStrAddRow\", \"rnpSnmpStringtable\", \"CommunityStr\")' class='button'></div>";
RemoteNodeDataSystem += "</td></tr></table>";
RemoteNodeDataSystem += "<div id='containtDiv'><br />";
RemoteNodeDataSystem += "<input type='button'  name='addBtnCommunityStr' value='New' onclick='RemoteNodeCommonFunc.onAddNewRow(\"CommunityStrAddRow\", \"rnpSnmpStringtable\", \"CommunityStr\")' class='button'>&nbsp;";
RemoteNodeDataSystem += "<input type='button' name='deleteBtnCommunityStr' value='Delete' onclick='RemoteNodeCommonFunc.deleteRow(\"rnpSnmpStringtable\", \"CommunityStr\")' class='button' disabled='disabled'>&nbsp;";
RemoteNodeDataSystem += "<input type='hidden' id='selectedRowIndxCommunityStr'>";
RemoteNodeDataSystem += "</div></div>";
RemoteNodeDataSystem += "<div class='genericcontainer'>";
RemoteNodeDataSystem += "<div class='containerheader'><h3>Trap Receiver</h3></div>";
RemoteNodeDataSystem += "<table class='datatable zebrastrip' id='snmpTrapTable'>";
var snmpTrapTableHeader = "";
for (var ul = 0; ul < snmpTrapTableHeaderName.length; ul++) {
snmpTrapTableHeader += "<th align='left' width='12%'>" + snmpTrapTableHeaderName[ul] + "</th>";
}
RemoteNodeDataSystem += "<tr>" + snmpTrapTableHeader + "</tr>";
var snmpTrapRow = "";
var snmpTrapRowIdx = 1;
for (var key in snmpTrapInfo) {
snmpTrapRow = "<tr class='pointRow' id='" + snmpTrapRowIdx + "' onclick='RemoteNodeCommonFunc.SelectRow(this,\"#fe0000\",\"snmpTrapTable\",event, \"SnmpTrap\");'><td>" + snmpTrapInfo[key].host + "</td><td>" + snmpTrapInfo[key].version + "</td><td>" + snmpTrapInfo[key].securitystr + "</td><td>" + snmpTrapInfo[key].engineid + "</td><td>" + snmpTrapInfo[key].udpport + "</td><td>" + snmpTrapInfo[key].type + "</td><td>" + snmpTrapInfo[key].retrycount + "</td><td>" + snmpTrapInfo[key].interval + "</td></tr>";
RemoteNodeDataSystem += snmpTrapRow;
snmpTrapRowIdx++;
}
RemoteNodeDataSystem += "</table>";
RemoteNodeDataSystem += "<table id='snmpTrapAddRow' style='display:none; background-color:#DDDDDD;'><tr>";
RemoteNodeDataSystem += "<th width='10%'></th><th width='10%'></th><th width='10%'></th><th width='10%'></th><th width='10%'></th><th width='10%'></th><th width='10%'></th><th width='10%'></th></tr><tr>";
RemoteNodeDataSystem += "<td><input type='text' style='width:120px'></td>";
RemoteNodeDataSystem += "<td><select  style='width:120px' onChange ='remote_node_config.setField(this, \"snmpTrapAddRow\");'>";
for (var i = 0; i < snmpVersionList.length; i++) {
RemoteNodeDataSystem += "<option value='" + snmpVersionList[i] + "'>" + snmpVersionList[i] + "</option>";
}
RemoteNodeDataSystem += "</select></td>";
RemoteNodeDataSystem += "<td><input type='text' style='width:120px'></td>";
RemoteNodeDataSystem += "<td><input type='text' style='width:120px'></td>";
RemoteNodeDataSystem += "<td><input type='text' style='width:120px'></td>";
RemoteNodeDataSystem += "<td><select onchange ='' style='width:120px'>";
for (var i = 0; i < snmpTypeList.length; i++) {
RemoteNodeDataSystem += "<option value='" + snmpTypeList[i] + "'>" + snmpTypeList[i] + "</option>";
}
RemoteNodeDataSystem += "</select></td>";
RemoteNodeDataSystem += "<td><input type='text' style='width:120px'></td>";
RemoteNodeDataSystem += "<td><input type='text' style='width:120px'></td></tr>";
RemoteNodeDataSystem += "<tr><td colspan='8'><div style='float:right;'><input type='button' value='Add' onclick='RemoteNodeCommonFunc.getNewTableValue(\"snmpTrapAddRow\", \"snmpTrapTable\", \"SnmpTrap\")' class='button'>&nbsp;";
RemoteNodeDataSystem += "<input type='button' value='Cancel' onclick='RemoteNodeCommonFunc.cancelRow(\"snmpTrapAddRow\", \"snmpTrapTable\", \"SnmpTrap\")' class='button'></div>";
RemoteNodeDataSystem += "</td></tr></table>";
RemoteNodeDataSystem += "<div id='containtDiv'><br />";
RemoteNodeDataSystem += "<input type='button'  name='addBtnSnmpTrap' value='New' onclick='RemoteNodeCommonFunc.onAddNewRow(\"snmpTrapAddRow\", \"snmpTrapTable\", \"SnmpTrap\")' class='button'>&nbsp;";
RemoteNodeDataSystem += "<input type='button' name='deleteBtnSnmpTrap' value='Delete' onclick='RemoteNodeCommonFunc.deleteRow(\"snmpTrapTable\", \"SnmpTrap\")' class='button' disabled='disabled'>&nbsp;";
RemoteNodeDataSystem += "<input type='button' name='updateBtnSnmpTrap' value='Update' class='button' style='display:none' onclick='RemoteNodeCommonFunc.updateEditVlan(\"snmpTrapTable\", \"SnmpTrap\")'>&nbsp;";
RemoteNodeDataSystem += "<input type='button' name='cancelBtnSnmpTrap' value='Cancel' onclick='RemoteNodeCommonFunc.cancelEdit(\"snmpTrapTable\", \"SnmpTrap\")' class='button' style='display:none'>&nbsp;";
RemoteNodeDataSystem += "<input type='hidden' id='selectedRowIndxSnmpTrap'>";
RemoteNodeDataSystem += "</div></br>";
RemoteNodeDataSystem += "<div class='genericcontainer'>";
RemoteNodeDataSystem += "<div class='containerheader'><h3>SNMPv3 Users</h3></div>";
RemoteNodeDataSystem += "<table class='datatable zebrastrip' id='snmpUserTable'>";
var snmpUserTableHeader = "";
for (var ul = 0; ul < snmpUserTableHeaderName.length; ul++) {
snmpUserTableHeader += "<th align='left' width='15%'>" + snmpUserTableHeaderName[ul] + "</th>";
}
RemoteNodeDataSystem += "<tr>" + snmpUserTableHeader + "</tr>";
var snmpUserRow = "";
var snmpUserRowIdx = 1;
for (var key in snmpUserInfo) {
snmpUserRow = "<tr class='pointRow' id='" + snmpUserRowIdx + "' onclick='RemoteNodeCommonFunc.SelectRow(this,\"#fe0000\",\"snmpUserTable\",event, \"SnmpUser\");'><td>" + snmpUserInfo[key].snmpuser + "</td><td>" + snmpUserInfo[key].authProtocol + "</td>\
<td>" + snmpUserInfo[key].snmppass + "</td><td>" + snmpUserInfo[key].privProtocol + "</td><td>" + snmpUserInfo[key].passwordPriv + "</td></tr>";
RemoteNodeDataSystem += snmpUserRow;
snmpUserRowIdx++;
}
RemoteNodeDataSystem += "</table>";
RemoteNodeDataSystem += "<table id='snmpUserAddRow' style='display:none; background-color:#DDDDDD;'><tr>";
RemoteNodeDataSystem += "<th width='15%'></th><th width='15%'></th><th width='15%'></th><th width='15%'></th><th width='15%'></th></tr><tr>";
RemoteNodeDataSystem += "<td><input type='text'></td>";
RemoteNodeDataSystem += "<td><select onChange =''>";
for (var i = 0; i < authProtocolList.length; i++) {
RemoteNodeDataSystem += "<option value='" + authProtocolList[i] + "'>" + authProtocolList[i] + "</option>";
}
RemoteNodeDataSystem += "</select></td>";
RemoteNodeDataSystem += "<td><input type='password'></td>";
RemoteNodeDataSystem += "<td><select onChange =''>";
for (var i = 0; i < privProtocolList.length; i++) {
RemoteNodeDataSystem += "<option value='" + privProtocolList[i] + "'>" + privProtocolList[i] + "</option>";
}
RemoteNodeDataSystem += "</select></td>";
RemoteNodeDataSystem += "<td><input type='password'></td></tr>";
RemoteNodeDataSystem += "<tr><td colspan='8'><div style='float:right;'><input type='button' value='Add' onclick='RemoteNodeCommonFunc.getNewTableValue(\"snmpUserAddRow\", \"snmpUserTable\", \"SnmpUser\")' class='button'>&nbsp;";
RemoteNodeDataSystem += "<input type='button' value='Cancel' onclick='RemoteNodeCommonFunc.cancelRow(\"snmpUserAddRow\", \"snmpUserTable\", \"SnmpUser\")' class='button'></div>";
RemoteNodeDataSystem += "</td></tr></table>";
RemoteNodeDataSystem += "<div id='containtDiv'><br />";
RemoteNodeDataSystem += "<input type='button'  name='addBtnSnmpUser' value='New' onclick='RemoteNodeCommonFunc.onAddNewRow(\"snmpUserAddRow\", \"snmpUserTable\", \"SnmpUser\")' class='button'>&nbsp;";
RemoteNodeDataSystem += "<input type='button' name='editBtnSnmpUser' value='Edit' onclick='RemoteNodeCommonFunc.editRowValue(\"snmpUserTable\", \"SnmpUser\")' class='button' disabled='disabled'>&nbsp;";
RemoteNodeDataSystem += "<input type='button' name='deleteBtnSnmpUser' value='Delete' onclick='RemoteNodeCommonFunc.deleteRow(\"snmpUserTable\", \"SnmpUser\")' class='button' disabled='disabled'>&nbsp;";
RemoteNodeDataSystem += "<input type='button' name='updateBtnSnmpUser' value='Update' class='button' style='display:none' onclick='RemoteNodeCommonFunc.updateEditVlan(\"snmpUserTable\", \"SnmpUser\")'>&nbsp;";
RemoteNodeDataSystem += "<input type='button' name='cancelBtnSnmpUser' value='Cancel' onclick='RemoteNodeCommonFunc.cancelEdit(\"snmpUserTable\", \"SnmpUser\")' class='button' style='display:none'>&nbsp;";
RemoteNodeDataSystem += "<input type='hidden' id='selectedRowIndxSnmpUser'>";
RemoteNodeDataSystem += "</div></br>";
RemoteNodeDataSystem += "<div id='containtDiv'>";
RemoteNodeDataSystem += "</div>";
RemoteNodeDataSystem += "<div id='commandBar_system'></div>";
RemoteNodeDataSystem += "</div>";
return {
rnpDataForSystemTab: RemoteNodeDataSystem
};
}
