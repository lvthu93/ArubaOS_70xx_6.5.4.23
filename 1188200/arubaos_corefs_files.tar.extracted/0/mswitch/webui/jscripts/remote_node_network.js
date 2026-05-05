function rnpNetworkInfo(selectedProfName) {
var profileInNetwork = remoteNodeTablesData.profileName;
if (profileInNetwork) {
remote_node_config.showProfiletable(profileInNetwork, true, true);
}
var vlanInfo = remoteNodeTablesData.vlanData;
var usrVlanInfo = remoteNodeTablesData.userVlanData;
var uplinkVlanInfo = remoteNodeTablesData.uplinkVlanData;
var tunnelInfo = remoteNodeTablesData.tunnelFinalObj;
var dhcpPoolInfo = remoteNodeTablesData.dhcpPoolFinalObj;
var portInfo = remoteNodeTablesData.portDataFinalObj;
var portChannelInfo = remoteNodeTablesData.portChannelObj;
var dialerInfo = remoteNodeTablesData.dialerGroupFinalObj;
var cellularInfo = remoteNodeTablesData.cellularGroupFinalObj;
var uplinkCellularPriorityValue = remoteNodeTablesData.uplinkCellularPriorityObj;
var spanningTreeInfo = remoteNodeTablesData.spanningTreeDataArr;
var onlyVlansInfo = remoteNodeTablesData.onlyVlanData;
var namedVlansArr = RemoteNodeData.getNamedVlanFromMaster();
var usrVlanAAAInfo = remoteNodeTablesData.aaaProfileData;
var routeACLNames = remoteNodeTablesData.routeACLrules;
aaaProfArr = [];
aaaProfArr = remote_node_config.showWiredAAAProfile();
var uplinkData = [];
var tunnelData = [];
var tunnelFinalData = [];
var portFinalData = [];
var sel = "";
var opt = remote_node_config.createProfileList(selectedProfName);
var RemoteNodeDataNetwork = "";
RemoteNodeDataNetwork += "<table><tr><td>Branch Config Group</td><td><select id='profileList_network' onchange='remote_node_config.changeProfile(\"network\",this)'>" + opt + "</select></td></tr></table><br />";
RemoteNodeDataNetwork += "<div class='genericcontainer'>";
RemoteNodeDataNetwork += "<div class='containerheader'><h3>User VLANs</h3></div>";
RemoteNodeDataNetwork += "<table class='datatable zebrastrip' id='rnpUserVlanTable'>";
var UserVlanTableHeader = "";
for (var uh = 0; uh < userVlanTableHeaderName.length; uh++) {
var width = "";
if (userVlanTableHeaderName[uh] == userVlanTableHeaderName[1] || userVlanTableHeaderName[uh] == userVlanTableHeaderName[8]) {
width = "width='12%'";
} else if (userVlanTableHeaderName[uh] == userVlanTableHeaderName[2] || userVlanTableHeaderName[uh] == userVlanTableHeaderName[3]) {
width = "width='8%'";
} else {
width = "width='10%'";
}
UserVlanTableHeader += "<th align='left' " + width + ">" + userVlanTableHeaderName[uh] + "</th>";
}
RemoteNodeDataNetwork += "<tr>" + UserVlanTableHeader + "</tr>";
var UserVlanRow = "";
var UserVlanRowIdx = 1;
var tikSymbol = "<img src='/images/checkmark.jpg' />";
var copyusrVlanInfo = [];
for (var a = 0; a < usrVlanInfo.length; a++) {
copyusrVlanInfo.push(usrVlanInfo[a]);
}
for (var ov = 0; ov < onlyVlansInfo.length; ov++) {
var vlanExistInUserVlanList = remote_node_config.isPresentInUserVlanList(onlyVlansInfo[ov]);
var vlnArr = [];
if (vlanExistInUserVlanList == false) {
vlnArr['description'] = "";
vlnArr['vlanbcmc'] = "";
vlnArr['vlanid'] = onlyVlansInfo[ov];
vlnArr['vlannatinside'] = "";
vlnArr['vlannatoutside'] = "";
vlnArr['vlanipigmp'] = "";
vlnArr['vlanoperstate'] = "down";
vlnArr['vlanpppoe'] = "";
vlnArr['maxsegment'] = "";
vlnArr['servicename'] = "";
vlnArr['username'] = "";
vlnArr['password'] = "";
vlnArr['helperIp'] = [];
copyusrVlanInfo.push(vlnArr);
}
}
for (var uv = 0; uv < copyusrVlanInfo.length; uv++) {
var vlanExistInUplink = remote_node_config.isPresentInUplink(copyusrVlanInfo[uv].vlanid);
var aaaProfInfo = usrVlanAAAInfo.length;
var configAAAProfName = "";
for (var a = 0; a < aaaProfInfo; a++) {
if (usrVlanAAAInfo[a].vlan == copyusrVlanInfo[uv].vlanid) {
configAAAProfName = usrVlanAAAInfo[a].aaaprof;
}
}
if (copyusrVlanInfo[uv].vlanid !== vlanExistInUplink) {
var userVlanNatInsideVal = copyusrVlanInfo[uv].vlannatinside == 'true' ? tikSymbol : "";
var userVlanIpigmp = copyusrVlanInfo[uv].vlanipigmp == 'true' ? tikSymbol : "";
var userVlanBcmcVal = copyusrVlanInfo[uv].vlanbcmc == 'true' ? tikSymbol : "";
UserVlanRow = "<tr class='pointRow' id='" + UserVlanRowIdx + "' onclick='RemoteNodeCommonFunc.SelectRow(this,\"#fe0000\",\"rnpUserVlanTable\",event, \"Uservlan\");'><td>" + copyusrVlanInfo[uv].vlanid + "</td><td>" + copyusrVlanInfo[uv].description + "</td>\
<td>" + userVlanNatInsideVal + "</td><td>" + userVlanBcmcVal + "</td><td>" + copyusrVlanInfo[uv].vlanoperstate + "</td><td>" + copyusrVlanInfo[uv].vlanpppoe + "</td><td>" + userVlanIpigmp + "</td><td>" + configAAAProfName + "</td><td>" + (isStatic ? copyusrVlanInfo[uv].helperIp.toString() : "N/A") + "</td></tr>";
RemoteNodeDataNetwork += UserVlanRow;
UserVlanRowIdx++;
}
}
RemoteNodeDataNetwork += "</table>";
var aaaProfOpt = "";
for (var a = 0; a < aaaProfArr.length; a++) {
aaaProfOpt += "<option " + sel + " value=" + aaaProfArr[a] + ">" + aaaProfArr[a] + "</option>";
}
RemoteNodeDataNetwork += "<table id='UservlanAddRow' style='display:none; background-color:#DDDDDD;'><tr>";
RemoteNodeDataNetwork += "<th width='10%'></th><th width='12%'></th><th width='10%'></th><th width='10%'></th><th width='10%'></th><th width='10%'></th><th width='10%'></th><th width='10%'></th><th width='12%'></th></tr><tr>";
RemoteNodeDataNetwork += "<td><input type='text' style='width:100px'></td>";
RemoteNodeDataNetwork += "<td><input type='text'></td>";
RemoteNodeDataNetwork += "<td><input type='checkbox'></td>";
RemoteNodeDataNetwork += "<td><input type='checkbox'></td>";
RemoteNodeDataNetwork += "<td><select><option></option><option value='up'>up</option><option value='down'>down</option></select></td>";
RemoteNodeDataNetwork += "<td><select><option></option><option value='dhcp-client'>dhcp-client</option><option value='dhcp-pool'>dhcp-pool</option></select></td>";
RemoteNodeDataNetwork += "<td><input type='checkbox'></td>";
RemoteNodeDataNetwork += "<td><select style='width:110px'>" + aaaProfOpt + "</select></td>";
if (isStatic) {
RemoteNodeDataNetwork += "<td><input type='text'>";
} else {
RemoteNodeDataNetwork += "<td><span>N/A</span>";
}
RemoteNodeDataNetwork += "<div style='float:right;'><input type='button' value='Add' onclick='RemoteNodeCommonFunc.getNewTableValue(\"UservlanAddRow\", \"rnpUserVlanTable\", \"Uservlan\")' class='button'>&nbsp;";
RemoteNodeDataNetwork += "<input type='button' value='Cancel' onclick='RemoteNodeCommonFunc.cancelRow(\"UservlanAddRow\", \"rnpUserVlanTable\", \"Uservlan\")' class='button'></div>";
RemoteNodeDataNetwork += "</td></tr></table>";
RemoteNodeDataNetwork += "<div id='containtDiv'><br />";
var disableAddDelete = bulkEditNetwork ? "disabled=disabled" : "";
RemoteNodeDataNetwork += "<input type='button'  name='addBtnUservlan' value='New' " + disableAddDelete + " onclick='RemoteNodeCommonFunc.onAddNewRow(\"UservlanAddRow\", \"rnpUserVlanTable\", \"Uservlan\")' class='button'>&nbsp;";
RemoteNodeDataNetwork += "<input type='button' name='editBtnUservlan' value='Edit' onclick='RemoteNodeCommonFunc.editRowValue(\"rnpUserVlanTable\", \"Uservlan\", \"VLAN ID\")' class='button' disabled='disabled'>&nbsp;";
RemoteNodeDataNetwork += "<input type='button' name='deleteBtnUservlan' value='Delete' onclick='RemoteNodeCommonFunc.deleteRow(\"rnpUserVlanTable\", \"Uservlan\")' class='button' disabled='disabled'>&nbsp;";
RemoteNodeDataNetwork += "<input type='button' name='updateBtnUservlan' value='Update' class='button' style='display:none' onclick='RemoteNodeCommonFunc.updateEditVlan(\"rnpUserVlanTable\", \"Uservlan\")'>&nbsp;";
RemoteNodeDataNetwork += "<input type='button' name='cancelBtnUservlan' value='Cancel' onclick='RemoteNodeCommonFunc.cancelEdit(\"rnpUserVlanTable\", \"Uservlan\")' class='button' style='display:none'>&nbsp;";
RemoteNodeDataNetwork += "<input type='hidden' id='selectedRowIndxUservlan'>";
RemoteNodeDataNetwork += "</div></div>";
RemoteNodeDataNetwork += "<div class='genericcontainer'>";
RemoteNodeDataNetwork += "<div class='containerheader'><h3>Named VLANs Mapping</h3></div>";
RemoteNodeDataNetwork += "<table class='datatable zebrastrip' id='rnpVlanTable'>";
var tableHeader = "";
var vlanOption = "<option value=''>--Select NamedVLAN--</option>";
for (var v = 0; v < namedVlansArr.length; v++) {
vlanOption += "<option value='" + namedVlansArr[v].trim() + "'>" + namedVlansArr[v].trim() + "</option>";
}
for (var h = 0; h < vlanTableHeaderName.length; h++) {
tableHeader += "<th align='left' width='33%'>" + vlanTableHeaderName[h] + "</th>";
}
RemoteNodeDataNetwork += "<tr>" + tableHeader + "</tr>";
var row = "";
var rowIdx = 1;
for (var v = 0; v < vlanInfo.length; v++) {
row = "<tr class='pointRow' id='" + rowIdx + "' onclick='RemoteNodeCommonFunc.SelectRow(this,\"#fe0000\",\"rnpVlanTable\",event, \"Vlan\");'><td>" + vlanInfo[v].name + "</td><td>" + vlanInfo[v].id + "</td></tr>";
RemoteNodeDataNetwork += row;
rowIdx++;
}
RemoteNodeDataNetwork += "</table>";
RemoteNodeDataNetwork += "<table id='vlanAddRow' style='display:none; background-color:#DDDDDD;'><tr>";
RemoteNodeDataNetwork += "<th align='left' width='33%'></th><th align='left' width='33%'></th></tr><tr>";
RemoteNodeDataNetwork += "<td width='33%'><select id='vName'>" + vlanOption + "</select></td>";
RemoteNodeDataNetwork += "<td><input type='text' id='vId'>&nbsp;(VLAN Format: Like: 2 or 4-10 or 5,6,7)";
RemoteNodeDataNetwork += "<div style='float:right;'><input type='button' value='Add' onclick='RemoteNodeCommonFunc.getNewTableValue(\"vlanAddRow\", \"rnpVlanTable\", \"Vlan\")' class='button'>&nbsp;";
RemoteNodeDataNetwork += "<input type='button' value='Cancel' onclick='RemoteNodeCommonFunc.cancelRow(\"vlanAddRow\", \"rnpVlanTable\", \"Vlan\")' class='button'></div>";
RemoteNodeDataNetwork += "</td></tr></table>";
RemoteNodeDataNetwork += "<div id='containtDiv'><br />";
RemoteNodeDataNetwork += "<input type='button'  name='addBtnVlan' value='New' onclick='RemoteNodeCommonFunc.onAddNewRow(\"vlanAddRow\", \"rnpVlanTable\", \"Vlan\")' class='button'>&nbsp;";
RemoteNodeDataNetwork += "<input type='button' name='editBtnVlan' value='Edit' onclick='RemoteNodeCommonFunc.editRowValue(\"rnpVlanTable\", \"Vlan\", \"Name\")' class='button' disabled='disabled'>&nbsp;";
RemoteNodeDataNetwork += "<input type='button' name='deleteBtnVlan' value='Delete' onclick='RemoteNodeCommonFunc.deleteRow(\"rnpVlanTable\",  \"Vlan\")' class='button' disabled='disabled'>&nbsp;";
RemoteNodeDataNetwork += "<input type='button' name='updateBtnVlan' value='Update' class='button' style='display:none' onclick='RemoteNodeCommonFunc.updateEditVlan(\"rnpVlanTable\", \"Vlan\")'>&nbsp;";
RemoteNodeDataNetwork += "<input type='button' name='cancelBtnVlan' value='Cancel' onclick='RemoteNodeCommonFunc.cancelEdit(\"rnpVlanTable\", \"Vlan\")' class='button' style='display:none'>&nbsp;";
RemoteNodeDataNetwork += "<input type='hidden' id='selectedRowIndxVlan'>";
RemoteNodeDataNetwork += "</div></div>";
RemoteNodeDataNetwork += "<div class='containerheader'><h3>Uplink</h3></div>";
RemoteNodeDataNetwork += "<table class='datatable zebrastrip''>";
RemoteNodeDataNetwork += '<tr><td class="labelcell">Default Cellular Priority</td>';
RemoteNodeDataNetwork += '<td><input type="text" id="uplink-cellular-priority" value="' + uplinkCellularPriorityValue + '" ></td><td></td></tr>';
RemoteNodeDataNetwork += "</table>";
RemoteNodeDataNetwork += "<div id='containtDiv'><br />";
RemoteNodeDataNetwork += "<div class='genericcontainer'>";
RemoteNodeDataNetwork += "<div class='containerheader'><h3>Uplink VLANs</h3></div>";
RemoteNodeDataNetwork += "<table class='datatable zebrastrip' id='rnpUplinkVlanTable'>";
var UserVlanTableHeader = "";
for (var uh = 0; uh < uplinkVlanTableHeaderName.length; uh++) {
var width = "";
if (uplinkVlanTableHeaderName[uh] == uplinkVlanTableHeaderName[2] || uplinkVlanTableHeaderName[uh] == uplinkVlanTableHeaderName[6] || uplinkVlanTableHeaderName[uh] == uplinkVlanTableHeaderName[7]) {
width = "width='20%'";
} else {
width = "width='5%'";
}
UserVlanTableHeader += "<th align='left' " + width + ">" + uplinkVlanTableHeaderName[uh] + "</th>";
}
RemoteNodeDataNetwork += "<tr>" + UserVlanTableHeader + "</tr>";
var uplinkVlanRow = "";
var uplinkVlanRowIdx = 1;
var tikSymbol = "<img src='/images/checkmark.jpg' />";
copyUplinkVlanInfo = remote_node_config.getOnlyUplinkVlanInfo();
for (var u = 0; u < copyUplinkVlanInfo.length; u++) {
if (copyUplinkVlanInfo[u].uplinkvlan == "4094") {
copyUplinkVlanInfo[u].priority = "200";
copyUplinkVlanInfo[u].vlanoperstate = "up";
copyUplinkVlanInfo[u].vlanpppoe = "dhcp-client";
copyUplinkVlanInfo[u].ipospfArea = "N/A"
} else if (bulkEditUplinkVlan) {
copyUplinkVlanInfo[u].vlanoperstate = "up";
copyUplinkVlanInfo[u].vlanpppoe = "dhcp-client";
}
uplinkVlanRow += "<tr class='pointRow' id='" + uplinkVlanRowIdx + "' onclick='RemoteNodeCommonFunc.SelectRow(this,\"#fe0000\",\"rnpUplinkVlanTable\",event, \"uplinkVlan\");'><td>" + copyUplinkVlanInfo[u].uplinkvlan + "</td><td>" + copyUplinkVlanInfo[u].priority + "</td><td>" + copyUplinkVlanInfo[u].description + "</td><td>" + copyUplinkVlanInfo[u].vlannatoutside + "</td><td>" + copyUplinkVlanInfo[u].vlanoperstate + "</td><td>" + copyUplinkVlanInfo[u].vlanpppoe + "</td>";
uplinkVlanRow += "<td>" + copyUplinkVlanInfo[u].maxsegment + "</td><td>" + copyUplinkVlanInfo[u].servicename + "</td><td>" + copyUplinkVlanInfo[u].username + "</td><td style='display:none'>" + copyUplinkVlanInfo[u].password + "</td><td>" + copyUplinkVlanInfo[u].ipospfArea + "</td></tr>";
uplinkVlanRowIdx++;
}
RemoteNodeDataNetwork += uplinkVlanRow;
RemoteNodeDataNetwork += "</table>";
RemoteNodeDataNetwork += "<hr style='border:medium; display:none' id='horizontalLine10'>";
RemoteNodeDataNetwork += "<table id='uplinkAddRow' style='display:none; background-color:#DDDDDD; width:50%; border:1px solid'>";
RemoteNodeDataNetwork += "<tr><td width='160px'>VLAN ID:</td><td><input id='uplinkTunnelid' type='text'></td></tr>";
RemoteNodeDataNetwork += "<tr><td width='160px'>Priority:</td><td><input id='uplinkPriority' type='text'></td></tr>";
RemoteNodeDataNetwork += "<tr><td width='160px'>Description:</td><td><input id='uplinkDesc' type='text'></td></tr>";
RemoteNodeDataNetwork += "<tr><td width='160px'>Nat Outside:</td><td><input id='uplinkNatOutside' type='checkbox'></td></tr>";
RemoteNodeDataNetwork += "<tr><td width='160px'>Operstate:</td><td><select id='uplinkOperState'><option value=''>-Select Option-</option><option value='up'>up</option><option value='down'>down</option></select></td></tr>";
RemoteNodeDataNetwork += "<tr><td width='160px'>IP Address:</td><td><select id='uplinkIpAddr' onchange = 'remote_node_config.getIpAddrVal();'><option value=''>-Select Option-</option><option value='pppoe'>PPPoE</option><option value='dhcp-client'>DHCP</option></select></td></tr>";
RemoteNodeDataNetwork += "<tr><td width='160px'>Enable OSPF:</td><td><input id='enableOspfUplinkVlan' type='checkbox' onclick='remote_node_config.getOspfEnableStatus(this)'><input type='hidden' id='hiddenospf'></td></tr>";
RemoteNodeDataNetwork += "<tr id='segmentRow' style='display:none'><td width='160px'>Max Segment Size:</td><td><input id='pppoeSegmentSiza' type='text'></td></tr>";
RemoteNodeDataNetwork += "<tr id='serviceRow' style='display:none'><td width='160px'>Service Name:</td><td><input id='pppoeServiceName' type='text'></td></tr>";
RemoteNodeDataNetwork += "<tr id='userRow' style='display:none'><td width='160px'>User:</td><td><input id='pppoeUser' type='text' onkeyup='remote_node_config.clearpasswordPppoe();'></td></tr>";
RemoteNodeDataNetwork += "<tr id='passRow' style='display:none'><td width='160px'>Password:</td><td><input id='pppoePassword' type='password'></td></tr>";
RemoteNodeDataNetwork += "<tr><td></td><td style='float:right'><input id='addNewForUplinkVlan' type='button' value='Add' onclick='remote_node_config.getNewTableValueForUplinkTable(\"rnpUplinkVlanTable\", \"uplinkVlan\", \"add\")' class='button'>&nbsp;";
RemoteNodeDataNetwork += "<input id='editForUplink' type='button' value='Update' onclick='remote_node_config.getNewTableValueForUplinkTable(\"rnpUplinkVlanTable\", \"uplinkVlan\", \"edit\")' class='button'>&nbsp;";
RemoteNodeDataNetwork += "<input type='button' value='Cancel' onclick='remote_node_config.cancelUplinkPopTable(\"rnpUplinkVlanTable\", \"uplinkAddRow\", \"uplinkVlan\")' class='button'>";
RemoteNodeDataNetwork += "</td></tr>";
RemoteNodeDataNetwork += "</table>";
var disableUplinkAddDelete = bulkEditUplinkVlan ? "disabled=disabled" : "";
RemoteNodeDataNetwork += "<div id='containtDiv'><br />";
RemoteNodeDataNetwork += "<input type='button'  name='addBtnuplinkVlan' value='New' " + disableUplinkAddDelete + " onclick='remote_node_config.onAddNewRowUplink(\"uplinkAddRow\", \"rnpUplinkVlanTable\", \"uplinkVlan\")' class='button'>&nbsp;";
RemoteNodeDataNetwork += "<input type='button' name='editBtnuplinkVlan' " + disableUplinkAddDelete + " value='Edit' onclick='remote_node_config.editRowValueUplinkTable(\"rnpUplinkVlanTable\", \"uplinkVlan\")' class='button' disabled='disabled'>&nbsp;";
RemoteNodeDataNetwork += "<input type='button' name='deleteBtnuplinkVlan'  " + disableUplinkAddDelete + " value='Delete' onclick='RemoteNodeCommonFunc.deleteRow(\"rnpUplinkVlanTable\", \"uplinkVlan\")' class='button' disabled='disabled'>&nbsp;";
RemoteNodeDataNetwork += "<input type='button' name='updateBtnuplinkVlan' value='Update' class='button' style='display:none' onclick='RemoteNodeCommonFunc.updateEditVlan(\"rnpUplinkVlanTable\", \"uplinkVlan\")'>&nbsp;";
RemoteNodeDataNetwork += "<input type='button' name='cancelBtnuplinkVlan' value='Cancel' onclick='RemoteNodeCommonFunc.cancelEdit(\"rnpUplinkVlanTable\", \"uplinkVlan\")' class='button' style='display:none'>&nbsp;";
RemoteNodeDataNetwork += "<input type='hidden' id='selectedRowIndxuplinkVlan'>";
RemoteNodeDataNetwork += "</div></div>";
RemoteNodeDataNetwork += "<div class='genericcontainer'>";
RemoteNodeDataNetwork += "<div class='containerheader'><h3>Ports</h3></div>";
RemoteNodeDataNetwork += "<table class='datatable zebrastrip' id='portTable'>";
var portTableHeader = "";
for (var ul = 0; ul < portTableHeaderName.length; ul++) {
portTableHeader += "<th align='left'>" + portTableHeaderName[ul] + "</th>";
}
RemoteNodeDataNetwork += "<tr>" + portTableHeader + "</tr>";
var cmd = "show branch-config-group " + selectedProfileName;
var xDoc = WebUtil.execXml(WebUtil.execCommandContextXml + "?" + cmd);
var dataNode = (xDoc) ? WebUtil.getResult(xDoc) : null;
if (dataNode == null) {
return;
}
var node = dataNode.getElementsByTagName("data");
var model = "";
for (var n = 0; n < node.length; n++) {
if (node[n].childNodes[0].nodeValue.match('model')) {
model = (node[n].childNodes[0].nodeValue).trim().split(" ")[1];
break;
}
}
var portArr = [];
var portData = [];
var f = 0;
if (model === '3x00') {
var port3x00 = ['1/0', '1/1', '1/2', '1/3'];
for (var px = 0; px < port3x00.length; px++) {
portArr['port'] = "GE-" + port3x00[px];
portArr['desc'] = "", portArr['shutdown'] = "", portArr['trusted'] = "", portArr['speedduplex'] = "auto/auto", portArr['nativevlan'] = "";
portArr['portmode'] = "access", portArr['trunkvlan'] = "", portArr['portfast'] = "", portArr['bpduguard'] = "", portArr['accessvlan'] = "";
portArr['aclin'] = "", portArr['aclout'] = "", portArr['aclsession'] = "", portArr['aclsessionvlan'] = "", portArr['jumboMtu'] = "jumboMtu disable", portArr['trustedVlan'] = "";
portData.push(portArr);
portArr = [];
}
}
if (model.indexOf('010') !== -1) {
f = 19;
}
if (model.indexOf('030') !== -1) {
f = 9;
}
if (model.indexOf('005') !== -1) {
f = 5;
}
if (model.indexOf('008') !== -1) {
f = 9;
}
if (model.indexOf('024') !== -1) {
f = 27;
}
for (var p = 0; p < f; p++) {
var cellularInterface = (((f - p) > 1) ? false : true);
var port = (!cellularInterface) ? '0/0/' + p : 'Cellular interface';
var uplinkPort = remote_node_config.uplinkPortId(model, port);
portArr['port'] = ((!cellularInterface) ? "GE-" + port : port), portArr['shutdown'] = "", portArr['desc'] = (uplinkPort) ? "Default Uplink" : "", portArr['trusted'] = (!cellularInterface) ? "" : "true", portArr['speedduplex'] = "auto/auto", portArr['nativevlan'] = "";
portArr['portmode'] = "access", portArr['trunkvlan'] = "", portArr['portfast'] = "", portArr['bpduguard'] = "", portArr['accessvlan'] = (uplinkPort) ? "4094" : "";
portArr['aclin'] = "", portArr['aclout'] = "", portArr['aclsession'] = "", portArr['aclsessionvlan'] = "", portArr['jumboMtu'] = "jumboMtu disable", portArr['trustedVlan'] = "";
portData.push(portArr);
portArr = [];
}
for (var fpd in portInfo) {
for (var pd = 0; pd < portData.length; pd++) {
if (portInfo[fpd].port == portData[pd].port) {
portData[pd].shutdown = portInfo[fpd].shutdown;
portData[pd].desc = portInfo[fpd].desc;
portData[pd].trusted = portInfo[fpd].trusted;
var speed = "";
var duplex = "";
speed = portInfo[fpd].speed == "" ? "auto" : portInfo[fpd].speed;
duplex = portInfo[fpd].duplex == "" ? "auto" : portInfo[fpd].duplex;
portData[pd].speedduplex = speed + "/" + duplex;
portData[pd].nativevlan = portInfo[fpd].nativevlan;
portData[pd].portmode = portInfo[fpd].portmode;
portData[pd].trunkvlan = portInfo[fpd].trunkvlan;
portData[pd].portfast = portInfo[fpd].portfast;
portData[pd].bpduguard = portInfo[fpd].bpduguard;
portData[pd].accessvlan = portInfo[fpd].accessvlan;
portData[pd].aclin = portInfo[fpd].aclin;
portData[pd].aclout = portInfo[fpd].aclout;
portData[pd].aclsession = portInfo[fpd].aclsession;
portData[pd].aclsessionvlan = portInfo[fpd].aclsessionvlan;
portData[pd].jumboMtu = portInfo[fpd].jumboMtu;
portData[pd].trustedVlan = portInfo[fpd].trustedVlan;
}
}
}
var portRow = "";
var portRowIdx = 1;
var tikSymbol = "<img src='/images/checkmark.jpg' />";
for (var pt = 0; pt < portData.length; pt++) {
var shutdownVal = portData[pt].shutdown !== 'true' ? tikSymbol : "";
var trustedVal = portData[pt].trusted == 'true' ? tikSymbol : "";
var portfastVal = portData[pt].portfast == 'true' ? tikSymbol : "";
var bpduguardVal = portData[pt].bpduguard == 'true' ? tikSymbol : "";
var portmodeVal = portData[pt].portmode;
var trunkNativVlan = "";
var trunk_access_Vlan = "";
if (portmodeVal == 'access') {
trunkNativVlan = portData[pt].accessvlan;
} else if (portmodeVal == 'trunk') {
trunkNativVlan = portData[pt].nativevlan;
trunk_access_Vlan = portData[pt].trunkvlan;
}
portRow = "<tr class='pointRow' id='" + portRowIdx + "' onclick='RemoteNodeCommonFunc.SelectRow(this,\"#fe0000\",\"portTable\",event, \"port\");'>\
<td>" + portData[pt].port + "</td><td style='display:none'>" + shutdownVal + "</td><td>" + portData[pt].desc + "</td><td>" + trustedVal + "</td><td>" + portData[pt].speedduplex + "</td>\
<td>" + portmodeVal + "</td><td>" + trunkNativVlan + "</td><td>" + trunk_access_Vlan + "</td><td>" + portfastVal + "</td><td>" + bpduguardVal + "</td>\
<td style='display:none'>" + portData[pt].aclin + "</td><td style='display:none'>" + portData[pt].aclout + "</td><td>" + portData[pt].aclsession + "</td><td style='display:none'>" + portData[pt].aclsessionvlan + "</td><td style='display:none'>" + portData[pt].jumboMtu + "</td><td style='display:none'>" + portData[pt].trustedVlan + "</td></tr>";
RemoteNodeDataNetwork += portRow;
portRowIdx++;
}
RemoteNodeDataNetwork += "</table>";
RemoteNodeDataNetwork += "<hr style='border:medium; display:none' id='horizontalLine1'>";
var aclArr = remote_node_config.getStdExtdAccessLists(true).sort();
var aclInArrLength = aclArr.length;
var aclInOpt = "<option value=''>--NONE--</option>";
for (var d = 0; d < aclInArrLength; d++) {
aclInOpt += "<option value=" + aclArr[d][0] + ">" + aclArr[d][0] + "</option>";
}
var aclOutArrLength = aclArr.length;
var aclOutOpt = "<option value=''>--NONE--</option>";
for (var a = 0; a < aclOutArrLength; a++) {
aclOutOpt += "<option value=" + aclArr[a][0] + ">" + aclArr[a][0] + "</option>";
}
var sessStdExtdacl = remote_node_config.getSessionAccessLists().sort();
var StdExtdAccessListsOpt = "<option value=''>--NONE--</option>";
for (var r = 0; r < sessStdExtdacl.length; r++) {
StdExtdAccessListsOpt += "<option value=" + sessStdExtdacl[r] + ">" + sessStdExtdacl[r] + "</option>";
}
var StdExtdRouteAccessListsOpt = "<option value=''>--NONE--</option>";
var aclObj = routeACLNames;
for (var key in aclObj) {
StdExtdRouteAccessListsOpt += "<option value=" + key + ">" + key + "</option>";
}
RemoteNodeDataNetwork += "<table id='portAddRow' style='display:none; background-color:#DDDDDD; width:55%; border:1px solid'>";
RemoteNodeDataNetwork += "<tr><td width='160px'>Interface:</td><td><input id='portslot' type='text'></td></tr>";
RemoteNodeDataNetwork += "<tr><td>Enable:</td><td><input id='portShutdown' type='checkbox'></td></tr>";
RemoteNodeDataNetwork += "<tr><td>Description:</td><td><input id='description' type='text'></td></tr>";
RemoteNodeDataNetwork += "<tr><td>Trusted:</td><td><input id='trusted' type='checkbox'></td></tr>";
RemoteNodeDataNetwork += "<tr><td>Speed/Duplex:</td><td><select id='speed' style='width:72px'><option value='auto'>auto</option><option value='10'>10</option><option value='100'>100</option><option value='1000'>1000</option></select>/";
RemoteNodeDataNetwork += "<select id='duplex' style='width:72px'><option value='auto'>auto</option><option value='full'>full</10><option value='half'>half</option></select></td></tr>";
RemoteNodeDataNetwork += "<tr><td>Mode:</td><td><input name='portMode' type='radio' checked='checked' onclick='remote_node_config.allowAddTrunkVlan()'>Access&nbsp;&nbsp;&nbsp;&nbsp;<input name='portMode' type='radio' onclick='remote_node_config.allowAddTrunkVlan()'>Trunk</td></tr>";
RemoteNodeDataNetwork += "<tr id='accvlan'><td>VLAN:</td><td><select id='accessvlan'></select></td></tr>";
RemoteNodeDataNetwork += "<tr id='nvlan' style='display:none'><td>Native VLAN:</td><td><select id='nativavlan'></select></td></tr>";
RemoteNodeDataNetwork += "<tr id='avlan' style='display:none'><td>Allowed VLAN:</td><td>";
RemoteNodeDataNetwork += "<table border='0' style='background-color:#DDDDDD'><tr><td><select multiple='true' name='trunkvlans' onClick='remote_node_config.disableRmVLanBtn(false)'></select></td>";
RemoteNodeDataNetwork += "<td><div><table border='0' style='background-color:#DDDDDD'><tr><td><input type='button' name='addvlanbtn' value='<--' class='button' onclick='remote_node_config.addVlanTrunkVlans();'></td>";
RemoteNodeDataNetwork += "</tr><tr><td><input type='button' name='remvlanbtn' value='-->' class='button' disabled onclick='remote_node_config.remTrunlVlan()'></td>";
RemoteNodeDataNetwork += "</tr></table></div></td><td><select name='selecttrunkvlans' onClick = ''></select></td></tr></table>";
RemoteNodeDataNetwork += "</td></tr>";
RemoteNodeDataNetwork += "<tr><td>Trusted VLAN(s):</td><td>";
RemoteNodeDataNetwork += "<table border='0' style='background-color:#DDDDDD'><tr><td><select multiple='true' name='trustvlans' onClick='remote_node_config.disableRmTrustVLanBtn(false)'></select></td>";
RemoteNodeDataNetwork += "<td><div><table border='0' style='background-color:#DDDDDD'><tr><td><input type='button' name='addvlanbtn' value='<--' class='button' onclick='remote_node_config.addVlanTrustVlans();'></td>";
RemoteNodeDataNetwork += "</tr><tr><td><input type='button' name='remTrustedvlanbtn' value='-->' class='button' disabled onclick='remote_node_config.remTrustVlan()'></td>";
RemoteNodeDataNetwork += "</tr></table></div></td><td><select name='selecttrustvlans' onClick = ''></select></td></tr></table>";
RemoteNodeDataNetwork += "</td></tr>";
RemoteNodeDataNetwork += "<tr><td>PortFast:</td><td><input id='portfast' type='checkbox'></td></tr>";
RemoteNodeDataNetwork += "<tr><td>BPDU Guard:</td><td><input id='bpdu' type='checkbox'></td></tr>";
RemoteNodeDataNetwork += "<tr><td>Enable Jumbo MTU:</td><td><input id='jumboMtu' type='checkbox' onchange='remote_node_config.jumboStatusAlert(\"jumboMtu\")'></td></tr>";
RemoteNodeDataNetwork += "<tr><td>ACL Session:</td><td><select id='aclSession' style='width:185px' onchange='remote_node_config.clearAclSessionVlan()'>" + StdExtdAccessListsOpt + "</select></td><td>ACL Session VLAN:<select id='aclsessionvlan'></select></td>";
RemoteNodeDataNetwork += "<td style='display:none'><table border='0' style='background-color:#DDDDDD;border-left:1px solid #616D79'>";
RemoteNodeDataNetwork += "<tr><td width='100px'>Inbound Traffic: </td><td width='190px'><select id='aclIn' style='width:185px'>" + aclInOpt + "</select></td><td></td></tr>";
RemoteNodeDataNetwork += "<tr><td>Outbound Traffic: </td><td><select id='aclOut' style='width:185px'>" + aclOutOpt + "</select></td><td></td></tr>";
RemoteNodeDataNetwork += "<tr><td>Session: </td><td><select id='aclSession' style='width:185px' onchange='remote_node_config.clearAclSessionVlan()'>" + StdExtdAccessListsOpt + "</select></td><td>VLAN:&nbsp;&nbsp;&nbsp;<span><select id='aclsessionvlan'></select><span></td></tr></table></td></tr>"
RemoteNodeDataNetwork += "<tr><td></td><td></td><td style='float:right'><input id='editForPort' type='button' value='Update' onclick='remote_node_config.getNewTableValueForPort(\"portTable\", \"port\")' class='button'>&nbsp;";
RemoteNodeDataNetwork += "<input type='button' value='Cancel' onclick='remote_node_config.cancelPortPopTable(\"portTable\", \"portAddRow\", \"port\")' class='button'>";
RemoteNodeDataNetwork += "</td></tr>";
RemoteNodeDataNetwork += "</table>";
RemoteNodeDataNetwork += "<div id='containtDiv'><br />";
RemoteNodeDataNetwork += "<input type='button' name='editBtnport' value='Edit'  value='Edit' onclick='remote_node_config.editRowValuePort(\"portTable\", \"port\")' class='button' disabled='disabled'>&nbsp;";
RemoteNodeDataNetwork += "<input type='hidden' id='selectedRowIndxport'>";
RemoteNodeDataNetwork += "</div></div>";
RemoteNodeDataNetwork += "<div class='genericcontainer'>";
RemoteNodeDataNetwork += "<div class='containerheader'><h3>Port-Channel</h3></div>";
RemoteNodeDataNetwork += "<table class='datatable zebrastrip' id='portChannelTable'>";
var portChannelTableHeader = "";
for (var ul = 0; ul < portChTableHeaderName.length; ul++) {
portChannelTableHeader += "<th align='left'>" + portChTableHeaderName[ul] + "</th>";
}
RemoteNodeDataNetwork += "<tr>" + portChannelTableHeader + "</tr>";
var portChArr = [];
var portChData = [];
var portChNo = 8;
var tikSymbol = "<img src='/images/checkmark.jpg' />";
for (var t = 0; t < portChNo; t++) {
portChArr['channelId'] = "Pc-" + t;
portChArr['channelMember'] = [];
portChArr['channelMemberAdd'] = [];
portChArr['channelMemberDel'] = [];
portChArr['channelDescription'] = "";
portChArr['channelSpntreeBpdu'] = false;
portChArr['channelSpntreePortfast'] = false;
portChArr['channelACLSession'] = "";
portChArr['channelACLSessionVlan'] = "";
portChArr['channelStatus'] = true;
portChArr['channelMode'] = "access";
portChArr['channelAccessVlan'] = "";
portChArr['channelTrunkNative'] = "";
portChArr['channelTrunkVlan'] = "";
portChArr['channelTrusted'] = false;
portChArr['channelJumboMtu'] = "jumboMtu disable";
portChArr['channelTrustedVlan'] = "";
portChData.push(portChArr);
portChArr = [];
}
for (var fpd in portChannelInfo) {
for (var pd = 0; pd < portChData.length; pd++) {
if (portChannelInfo[fpd].channelId == portChData[pd].channelId) {
portChData[pd].channelMember = portChannelInfo[fpd].channelMember;
portChData[pd].channelMemberAdd = portChannelInfo[fpd].channelMemberAdd;
portChData[pd].channelMemberDel = portChannelInfo[fpd].channelMemberDel;
portChData[pd].channelDescription = portChannelInfo[fpd].channelDescription;
portChData[pd].channelSpntreeBpdu = portChannelInfo[fpd].channelSpntreeBpdu;
portChData[pd].channelSpntreePortfast = portChannelInfo[fpd].channelSpntreePortfast;
portChData[pd].channelACLSession = portChannelInfo[fpd].channelACLSession;
portChData[pd].channelACLSessionVlan = portChannelInfo[fpd].channelACLSessionVlan;
portChData[pd].channelStatus = portChannelInfo[fpd].channelStatus;
portChData[pd].channelMode = portChannelInfo[fpd].channelMode;
portChData[pd].channelAccessVlan = portChannelInfo[fpd].channelAccessVlan;
portChData[pd].channelTrunkNative = portChannelInfo[fpd].channelTrunkNative;
portChData[pd].channelTrunkVlan = portChannelInfo[fpd].channelTrunkVlan;
portChData[pd].channelTrusted = portChannelInfo[fpd].channelTrusted;
portChData[pd].channelJumboMtu = portChannelInfo[fpd].channelJumboMtu;
portChData[pd].channelTrustedVlan = portChannelInfo[fpd].channelTrustedVlan;
}
portChData[pd].channelMember = remote_node_config.getPortMember(portChData[pd].channelMemberAdd, portChData[pd].channelMemberDel);
}
}
var ChannelRow = "";
var ChannelRowIdx = 1;
var ArrLength = portChData.length;
for (var t = 0; t < ArrLength; t++) {
var chbpdu = (portChData[t].channelSpntreeBpdu) ? tikSymbol : "";
var chportfast = (portChData[t].channelSpntreePortfast) ? tikSymbol : "";
var chEnable = (portChData[t].channelStatus) ? tikSymbol : "";
var chTrusted = (portChData[t].channelTrusted) ? tikSymbol : "";
var modeVlan = (portChData[t].channelMode == "access") ? portChData[t].channelAccessVlan : portChData[t].channelTrunkNative;
ChannelRow = "<tr class='pointRow' id='" + ChannelRowIdx + "' onclick='RemoteNodeCommonFunc.SelectRow(this,\"#fe0000\",\"portChannelTable\",event, \"portChannel\");'><td>Pc-" + t + "</td><td>" + portChData[t].channelMember.toString() + "</td><td>" + chEnable + "</td><td>" + portChData[t].channelDescription + "</td>";
ChannelRow += "<td>" + chTrusted + "</td><td  >" + portChData[t].channelMode + "</td><td  >" + modeVlan + "</td><td>" + portChData[t].channelTrunkVlan + "</td><td>" + chportfast + "</td><td  >" + chbpdu + "</td><td>" + portChData[t].channelACLSession + "</td><td style='display:none'>" + portChData[t].channelACLSessionVlan + "</td><td style='display:none'>" + portChData[t].channelJumboMtu + "</td><td style='display:none'>" + portChData[t].channelTrustedVlan + "</td></tr>";
RemoteNodeDataNetwork += ChannelRow;
ChannelRowIdx++;
}
RemoteNodeDataNetwork += "</table>";
RemoteNodeDataNetwork += "<hr id='horizontalLinePortChannel' style='border: medium none;'>";
RemoteNodeDataNetwork += "<table id='portChannelAddRow' style='display:none; background-color:#DDDDDD; width:55%; border:1px solid'>";
RemoteNodeDataNetwork += "<tr><td width='160px'>Port-Channel ID:</td><td><input id='portChannelId' type='text'></td></tr>";
RemoteNodeDataNetwork += "<tr><td>Enabled:</td><td><input id='pcShutdown' type='checkbox'></td></tr>";
RemoteNodeDataNetwork += "<tr><td>Description:</td><td><input id='pcDescription' type='text'></td></tr>";
RemoteNodeDataNetwork += "<tr><td>Trusted:</td><td><input id='pcTrusted' type='checkbox'></td></tr>";
RemoteNodeDataNetwork += "<tr><td>Port Members:</td><td>";
RemoteNodeDataNetwork += "<div><ul style='list-style-type:none; margin:0; padding:0'>";
var portNo = 4;
portNo = remote_node_config.channelMembers(model);
for (var i = 0; i < portNo; i++) {
RemoteNodeDataNetwork += "<li style = 'display:inline-block; width:80px; padding-top:5px; padding-bottom:5px; padding-right:5px;'><input type='checkbox' id=selectedPort" + i + "><label>0/0/" + i + "</label></li>";
}
RemoteNodeDataNetwork += "</ul></div>";
RemoteNodeDataNetwork += "</td></tr>";
RemoteNodeDataNetwork += "<tr><td>Mode:</td><td><input name='pcMode' type='radio' checked='checked' onclick='remote_node_config.pcAllowAddTrunkVlan()'>Access&nbsp;&nbsp;&nbsp;&nbsp;<input name='pcMode' type='radio' onclick='remote_node_config.pcAllowAddTrunkVlan()'>Trunk</td></tr>";
RemoteNodeDataNetwork += "<tr id='pcAccvlan'><td>VLAN:</td><td><select id='pcAccessvlan'></select></td></tr>";
RemoteNodeDataNetwork += "<tr id='pcNvlan' style='display:none'><td>Native VLAN:</td><td><select id='pcNativavlan'></select></td></tr>";
RemoteNodeDataNetwork += "<tr id='pcAvlan' style='display:none'><td>Allowed VLAN:</td><td>";
RemoteNodeDataNetwork += "<table border='0' style='background-color:#DDDDDD'><tr><td><select multiple='true' name='pcTrunkvlans' onClick='remote_node_config.pcDisableRmVLanBtn(false)'></select></td>";
RemoteNodeDataNetwork += "<td><div><table border='0' style='background-color:#DDDDDD'><tr><td><input type='button' name='pcAddvlanbtn' value='<--' class='button' onclick='remote_node_config.pcAddVlanTrunkVlans();'></td>";
RemoteNodeDataNetwork += "</tr><tr><td><input type='button' name='pcRemvlanbtn' value='-->' class='button' disabled onclick='remote_node_config.pcRemTrunlVlan()'></td>";
RemoteNodeDataNetwork += "</tr></table></div></td><td><select name='pcSelecttrunkvlans' onClick = ''></select></td></tr></table>";
RemoteNodeDataNetwork += "</td></tr>";
RemoteNodeDataNetwork += "<tr><td>Trusted VLAN(s):</td><td>";
RemoteNodeDataNetwork += "<table border='0' style='background-color:#DDDDDD'><tr><td><select multiple='true' name='pcTrustvlans' onClick='remote_node_config.pcDisableRmTrustVLanBtn(false)'></select></td>";
RemoteNodeDataNetwork += "<td><div><table border='0' style='background-color:#DDDDDD'><tr><td><input type='button' name='pcAddvlanbtn' value='<--' class='button' onclick='remote_node_config.pcAddVlanTrustVlans();'></td>";
RemoteNodeDataNetwork += "</tr><tr><td><input type='button' name='pcRemTrustedvlanbtn' value='-->' class='button' disabled onclick='remote_node_config.pcRemTrustVlan()'></td>";
RemoteNodeDataNetwork += "</tr></table></div></td><td><select name='pcSelecttrustvlans' onClick = ''></select></td></tr></table>";
RemoteNodeDataNetwork += "</td></tr>";
RemoteNodeDataNetwork += "<tr><td>PortFast:</td><td><input id='pcPortfast' type='checkbox'></td></tr>";
RemoteNodeDataNetwork += "<tr><td>BPDU Guard:</td><td><input id='pcBpdu' type='checkbox'></td></tr>";
RemoteNodeDataNetwork += "<tr><td>Enable Jumbo MTU:</td><td><input id='pcJumboMtu' onchange='remote_node_config.jumboStatusAlert(\"pcJumboMtu\")' type='checkbox'></td></tr>";
RemoteNodeDataNetwork += "<tr><td>ACL Session:</td><td><select id='pcAclSession' onchange='remote_node_config.clearAclSessionVlan()'>" + StdExtdAccessListsOpt + "</select></td></tr>";
RemoteNodeDataNetwork += "<tr><td>ACL Session VLAN:</td><td><select id='pcAclsessionvlan'></select></td></tr>";
RemoteNodeDataNetwork += "<tr><td></td><td style='float:right'><input id='editForPortChannel' type='button' value='Update' onclick='remote_node_config.getNewTableValueForPortChannel(\"portChannelTable\", \"portChannel\")' class='button'>&nbsp;";
RemoteNodeDataNetwork += "<input type='button' value='Cancel' onclick='remote_node_config.cancelPortChannelPopTable(\"portChannelTable\", \"portChannelAddRow\", \"portChannel\")' class='button'>";
RemoteNodeDataNetwork += "</td></tr>";
RemoteNodeDataNetwork += "</table>";
RemoteNodeDataNetwork += "<div id='containtDiv'><br />";
RemoteNodeDataNetwork += "<input type='button' name='editBtnportChannel' value='Edit'  value='Edit' onclick='remote_node_config.editRowValuePortChannel(\"portChannelTable\", \"portChannel\")' class='button' disabled='disabled'>&nbsp;";
RemoteNodeDataNetwork += "<input type='hidden' id='selectedRowIndxportChannel'>";
RemoteNodeDataNetwork += "</div></div>";
for (var k = 0; k < tunnelInfo.length; k++) {
for (var l = 0; l < dhcpPoolInfo.length; l++) {
if (tunnelInfo[k].tunnel_id === dhcpPoolInfo[l].dhcpPoolType) {
if (dhcpPoolInfo[l].startip !== "0.0.0.0" && dhcpPoolInfo[l].endip !== "0.0.0.0" && (dhcpPoolInfo[l].host != "0" || dhcpPoolInfo[l].host != '1'))
tunnelInfo[k].tunnel_pool = dhcpPoolInfo[l].startip + "-" + dhcpPoolInfo[l].endip + "/host " + dhcpPoolInfo[l].host;
}
}
}
RemoteNodeDataNetwork += "<div class='genericcontainer' style='margin-bottom: 0px;'>";
RemoteNodeDataNetwork += "<div class='containerheader'><h3>Tunnels</h3></div>";
RemoteNodeDataNetwork += "<table class='datatable zebrastrip' id='rnpTunnelTable'>";
var UserVlanTableHeader = "";
for (var ul = 0; ul < tunnelTableHeaderName.length; ul++) {
UserVlanTableHeader += "<th align='left' width='11%'>" + tunnelTableHeaderName[ul] + "</th>";
}
RemoteNodeDataNetwork += "<tr>" + UserVlanTableHeader + "</tr>";
var tunnelVlanRow = "";
var tunnelRowIdx = 1;
var tikSymbol = "<img src='/images/checkmark.jpg' />";
for (var t = 0; t < tunnelInfo.length; t++) {
var extraMode = "";
if (tunnelInfo[t].tunnel_mode == "ipv6") {
extraMode = tunnelInfo[t]['tunnel_ip'];
} else {
extraMode = tunnelInfo[t]['tunnel_vlan'];
}
var trustedTunnel = "";
if (tunnelInfo[t].tunnel_trusted == 'trusted') {
trustedTunnel = tikSymbol;
}
tunnelInfo[t].tunnel_source = ((oemString.toLowerCase() == "switch") && (tunnelInfo[t].tunnel_source == "controller-ip")) ? "switch-ip" : tunnelInfo[t].tunnel_source;
tunnelVlanRow = "<tr class='pointRow' id='" + tunnelRowIdx + "' onclick='RemoteNodeCommonFunc.SelectRow(this,\"#fe0000\",\"rnpTunnelTable\",event, \"tunnelVlan\");'><td>" + tunnelInfo[t].tunnel_id + "</td><td>" + tunnelInfo[t].tunnel_source + "</td><td>" + tunnelInfo[t].tunnel_dest + "</td><td>" + tunnelInfo[t].tunnel_mode + " " + extraMode + "</td><td>" + tunnelInfo[t].tunnel_keepAlive + "</td><td>" + tunnelInfo[t].tunnel_pool + "</td><td>" + tunnelInfo[t].tunnel_mtu + "</td><td>" + trustedTunnel + "</td><td style='display:none'>" + tunnelInfo[t].aclsession + "</td>";
tunnelVlanRow += "<td>" + tunnelInfo[t].ospf_area + "</td></tr>";
RemoteNodeDataNetwork += tunnelVlanRow;
tunnelRowIdx++;
}
RemoteNodeDataNetwork += "</table>";
RemoteNodeDataNetwork += "<hr style='border:medium; display:none' id='horizontalLine2'>";
RemoteNodeDataNetwork += "<table id='tunnelAddRow' style='display:none; background-color:#DDDDDD; width:50%; border:1px solid'>";
RemoteNodeDataNetwork += "<tr><td width='160px'>Tunnel ID:</td><td><input id='tunnelid' type='text'></td></tr>";
RemoteNodeDataNetwork += "<tr><td>Source IP:</td><td><select style='width:158px;' id='tnlsrc' onchange='remote_node_config.selectSourceIp(this);'><option selected='selected' value=''>- Select Any Option -</option><option value='ipaddress'>IP Address</option><option value='controlleripaddress'>" + oemString + " IP Address</option><option value='vlan'>Vlan</option></select></td></tr>";
RemoteNodeDataNetwork += "<tr style='display:none' id='sourceipaddr'><td>IP Address</td><td><input type='text' id='sourceIpaddr'></td></tr>";
RemoteNodeDataNetwork += "<tr style='display:none' id='sourcevlan'><td>Vlan:</td><td><select id='tVlan'></select></td><tr/>";
RemoteNodeDataNetwork += "<tr><td>Destination IP:</td><td><select style='width:158px;' id='tnldest' onchange='remote_node_config.selectDestIp(this, \"rnpTunnelTable\", \"tunnelVlan\");'><option selected='selected' value=''>- Select Any Option -</option><option value='dipaddress'>IP Address</option><option value='msteripaddress'>Branch Master IP</option></select></td></tr>";
RemoteNodeDataNetwork += "<tr style='display:none' id='destipaddress'><td>IP Address</td><td><input type='text' id='destIpaddr'></td></tr>";
RemoteNodeDataNetwork += "<tr><td>Mode:</td><td><select style='width:158px;' id='mode' onchange='remote_node_config.getMode(this);'><option value='ip'>IP</option><option value='protocolnumber'>Protocol Number</option></select></td></tr>";
RemoteNodeDataNetwork += "<tr id='protonum' style='display:none'><td>Protocol Number:</td><td><input type='text' id='pn'></td></tr>";
RemoteNodeDataNetwork += "<tr id='tunnelIPV6' style='display:none'><td>IPV6:</td><td><input type='text' id='tunnelIPV6Txt'></td></tr>";
RemoteNodeDataNetwork += "<tr id='tunnelVLAN' style='display:none'><td>Tunnel VLAN:</td><td><select id='tunnelVLANSel'><option value=''>-Select Option-</option></select></td></tr>";
RemoteNodeDataNetwork += "<tr id='rangeRow'><td>Tunnel IP Pool:</td><td><input placeholder='          Start IP           ' type='text' id='startIp'>-<input placeholder='            End IP            ' type='text' id='endIp'></td></tr>";
RemoteNodeDataNetwork += "<tr><td width='160px'>Enable OSPF:</td><td><input id='enableOspfTunnel' type='checkbox' onclick='remote_node_config.getOspfEnableStatus(this)'><input type='hidden' id='hiddenospfTunnel'></td></tr>";
RemoteNodeDataNetwork += "<tr><td>KeepAlive:</td><td><select style='width:158px;' id='tnlkeepalive' onchange='remote_node_config.selectTunnelAlive(this);'><option selected='selected' value=''>Disable</option><option value='theartbeat'>Enable</option><option value='gretype'>Enable (Cisco Compatible)</option></select></td></tr>";
RemoteNodeDataNetwork += "<tr id='hertbeatInterval' style='display:none'><td>Tunnel Heartbeat Interval:</td><td><input type='text' id='interval'></td></tr>";
RemoteNodeDataNetwork += "<tr id='hertbeatRetries' style='display:none'><td>Tunnel Heartbeat Retries:</td><td><input type='text' id='retries'></td></tr>";
RemoteNodeDataNetwork += "<tr id='tunnelMTU'><td>MTU:</td><td><input type='text' id='tunnelMTUTxt'></td></tr>";
RemoteNodeDataNetwork += "<tr id='tunnelTrusted'><td>Trusted:</td><td><input type='checkbox' id='tunnelTrustedTxt'></td></tr>";
RemoteNodeDataNetwork += "<tr id='tunnelRouteAcl'><td>Route ACL name:</td><td><select id='tunnelRouteAclName'>" + StdExtdRouteAccessListsOpt + "</select></td></tr>";
RemoteNodeDataNetwork += "<tr><td></td><td style='float:right'><input id='addNewForTunnel' type='button' value='Add' onclick='remote_node_config.getNewTableValueForTunnel(\"rnpTunnelTable\", \"tunnelVlan\", \"add\")' class='button'>&nbsp;";
RemoteNodeDataNetwork += "<input id='editForTunnel' type='button' value='Update' onclick='remote_node_config.getNewTableValueForTunnel(\"rnpTunnelTable\", \"tunnelVlan\", \"edit\")' class='button'>&nbsp;";
RemoteNodeDataNetwork += "<input type='button' value='Cancel' onclick='remote_node_config.cancelTunnelPopTable(\"rnpTunnelTable\", \"tunnelAddRow\", \"tunnelVlan\")' class='button'>";
RemoteNodeDataNetwork += "</td></tr>";
RemoteNodeDataNetwork += "</table>";
RemoteNodeDataNetwork += "<div id='containtDiv'><br />";
RemoteNodeDataNetwork += "<input type='button'  name='addBtntunnelVlan' value='New' onclick='remote_node_config.onAddNewRowTunnel(\"tunnelAddRow\", \"rnpTunnelTable\", \"tunnelVlan\")' class='button'>&nbsp;";
RemoteNodeDataNetwork += "<input type='button' name='editBtntunnelVlan' value='Edit' onclick='remote_node_config.editRowValueTunnel(\"rnpTunnelTable\", \"tunnelVlan\")' class='button' disabled='disabled'>&nbsp;";
RemoteNodeDataNetwork += "<input type='button' name='deleteBtntunnelVlan' value='Delete' onclick='RemoteNodeCommonFunc.deleteRow(\"rnpTunnelTable\", \"tunnelVlan\")' class='button' disabled='disabled'>&nbsp;";
RemoteNodeDataNetwork += "<input type='hidden' id='selectedRowIndxtunnelVlan'>";
RemoteNodeDataNetwork += "<input type='hidden' id='btnClickStatus'>";
RemoteNodeDataNetwork += "</div></div><br />";
var spnChecked = "";
var display = "";
if (spanningTreeInfo.spanningTree != undefined && spanningTreeInfo.spanningTree == "true") {
var spnChecked = "checked";
display = "style='display:block;'";
} else {
display = "style='display:none;'";
}
var modeOpt = '';
if (spanningTreeInfo.rnmode == "rapid" && spanningTreeInfo.rnmode != undefined) {
modeOpt += '<option value="rapid" selected="selected">Rapid</option><option value="rapid-pvst">Rapid-PVST</option>';
} else if (spanningTreeInfo.rnmode == "rapid-pvst" && spanningTreeInfo.rnmode != undefined) {
modeOpt += '<option value="rapid">Rapid</option><option value="rapid-pvst" selected="selected">Rapid-PVST</option>';
} else if (spanningTreeInfo.rnmode == undefined) {
modeOpt += '<option value="rapid" selected="selected">Rapid</option><option value="rapid-pvst">Rapid-PVST</option>';
}
var forwordtimeVal = spanningTreeInfo.forward_time == undefined ? "" : spanningTreeInfo.forward_time;
var hellotimeVal = spanningTreeInfo.hello_time == undefined ? "" : spanningTreeInfo.hello_time;
var maxageVal = spanningTreeInfo.maxage == undefined ? "" : spanningTreeInfo.maxage;
var priorityVal = spanningTreeInfo.priority == undefined ? "" : spanningTreeInfo.priority;
var vlanRangeVal = spanningTreeInfo.vlanrange == undefined ? "" : spanningTreeInfo.vlanrange;
var vlanVal = spanningTreeInfo.vlan == undefined ? "" : spanningTreeInfo.vlan;
var sptVlan = "";
if (vlanVal != "" && vlanRangeVal == "") {
sptVlan = vlanVal;
} else if (vlanVal == "" && vlanRangeVal != "") {
sptVlan = vlanRangeVal;
} else if (vlanVal != "" && vlanRangeVal != "") {
sptVlan = vlanVal + "," + vlanRangeVal;
}
RemoteNodeDataNetwork += '<table border="0" style="width:350px">';
RemoteNodeDataNetwork += '<div class="containerheader" align="left"><h3>Spanning Tree Configuration</h3></div>';
RemoteNodeDataNetwork += '<tr align="left"><td width=69% class="labelcell">Spanning Tree Enabled</td><td><input style="margin-left: -1px" id="enablespantree" type="checkbox" ' + spnChecked + ' onclick="remote_node_config.showspm()"></td></tr>';
RemoteNodeDataNetwork += '</table>';
RemoteNodeDataNetwork += '<div class="genericcontainer" >';
RemoteNodeDataNetwork += '<table id="spm" ' + display + 'class="datatable" border="0"><tbody>';
RemoteNodeDataNetwork += '<tr><td class="labelcell" style="width:34%">STP Mode</td>';
RemoteNodeDataNetwork += '<td><select style="width:155px" id="sptMode">' + modeOpt + '</select></td><td></td></tr>';
RemoteNodeDataNetwork += '<tr><td class="labelcell">Forward Time </td>';
RemoteNodeDataNetwork += '<td><input type="text" id="forwardtime" value="' + forwordtimeVal + '" ></td><td></td></tr>';
RemoteNodeDataNetwork += '<tr><td class="labelcell">Hello Time</td>';
RemoteNodeDataNetwork += '<td><input type="text" id="hellotime" value="' + hellotimeVal + '" ></td><td></td></tr>';
RemoteNodeDataNetwork += '<tr><td class="labelcell">Max Age</td>';
RemoteNodeDataNetwork += '<td><input type="text" id="maxage" value="' + maxageVal + '" ></td><td></td></tr>';
RemoteNodeDataNetwork += '<tr><td class="labelcell">Priority</td>';
RemoteNodeDataNetwork += '<td><input type="text" id="priority" value="' + priorityVal + '" ></td><td></td></tr>';
RemoteNodeDataNetwork += '<tr><td class="labelcell">VLAN</td>';
RemoteNodeDataNetwork += '<td><input type="text" id="sptVlan" value="' + sptVlan + '" ></td><td>&nbsp;&nbsp;(VLAN Format: Like: 2 or 4-10 or 5,6,7 or 2,3-10)</td></tr>';
RemoteNodeDataNetwork += '</tbody></table></div><br>';
RemoteNodeDataNetwork += "<div id='commandBar_network'></div>";
RemoteNodeDataNetwork += "<div></div>";
return {
rnpDataForNetworkTab: RemoteNodeDataNetwork
};
}
