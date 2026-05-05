function rnpRoutingInfo(selectedProfName) {
var starticRoutInfo = remoteNodeTablesData.starticRouteFinalObj;
var starticRoutIpsecInfo = remoteNodeTablesData.starticRouteIpsecFinalObj;
var dhcpPoolIpsecInfo = remoteNodeTablesData.dhcpPoolFinalObj;
var opt = remote_node_config.createProfileList(selectedProfName);
var configuredValans = RemoteNodeCommonFunc.getConfiguredValan();
var ospfInfo = remoteNodeTablesData.ospfDataArr;
var objStarticRoutIpsecInfo = [];
for (var l = 0; l < starticRoutIpsecInfo.length; l++) {
objStarticRoutIpsecInfo[starticRoutIpsecInfo[l]["destip"] + starticRoutIpsecInfo[l]["destmask"]] = starticRoutIpsecInfo[l];
}
for (var k = 0; k < starticRoutInfo.length; k++) {
if (objStarticRoutIpsecInfo[starticRoutInfo[k].destip + starticRoutInfo[k].destmask]) {
starticRoutInfo[k].ipsectunnel = objStarticRoutIpsecInfo[starticRoutInfo[k].destip + starticRoutInfo[k].destmask].ipsectunnel;
delete objStarticRoutIpsecInfo[starticRoutInfo[k].destip + starticRoutInfo[k].destmask];
}
}
for (key in objStarticRoutIpsecInfo) {
starticRoutInfo.push(objStarticRoutIpsecInfo[key]);
}
var RemoteNodeDataRouting = "";
RemoteNodeDataRouting += "<table><tr><td>Branch Config Group</td><td><select id='profileList_routing' onchange='remote_node_config.changeProfile(\"routing\", this)'>" + opt + "</select></td></tr></table><br />";
RemoteNodeDataRouting += "<div class='genericcontainer'>";
RemoteNodeDataRouting += "<div class='routepbrlink'><h3>";
RemoteNodeDataRouting += "<span class='routeSpanClick' id='routeTab' onclick='remote_node_config.changeState(this);'>Routing</span>&nbsp;<span style='color:#FFFFFF'>|</span>&nbsp;<span id='pbrTab' class='routeSpan' onclick='remote_node_config.changeState(this);'>PBR</span></h3></div><br />";
RemoteNodeDataRouting += "<div id='routingContent'>";
RemoteNodeDataRouting += "<div id='contollerIPContainerDiv'><br />";
RemoteNodeDataRouting += "<table><tbody><tr><td style='width:15%' class='labelcell'>" + oemString + " IP</td><td><select id='controllerIPvlanid'><option value=''></option>" + pbrRulesObj.getVlanDD(true) + "</select></td>";
RemoteNodeDataRouting += "<td><strong>Note: </strong>For validating a branch config group, a VLAN must be assigned to the " + oemString.toLowerCase() + " IP.</td></tr>";
RemoteNodeDataRouting += "<tr><td style='width:15%' class='labelcell'>Override NAS-IP</td><td><select id='nasIPvlanid'><option value=''></option>" + pbrRulesObj.getVlanDD(true) + "</select></td></tr></tbody></table>";
RemoteNodeDataRouting += "<br></div>";
RemoteNodeDataRouting += "<div class='containerheader'><h3>Static Routes</h3></div>";
RemoteNodeDataRouting += "<table class='datatable zebrastrip' id='startingRouteTable'>";
var tableHeader = "";
for (var h = 0; h < starticRouteHeaderName.length; h++) {
tableHeader += "<th align='left' width='25%'>" + starticRouteHeaderName[h] + "</th>";
}
RemoteNodeDataRouting += "<tr>" + tableHeader + "</tr>";
var row = "";
var rowIdx = 1;
for (var v = 0; v < starticRoutInfo.length; v++) {
if (starticRoutInfo[v].ipsectunnel != '') {
var tikSymbol = starticRoutInfo[v].ipsectunnel;
} else {
var tikSymbol = "";
}
var nextHopArr = starticRoutInfo[v].nexthope.split(" ");
starticRoutInfo[v].nexthope = (nextHopArr && nextHopArr[1]) ? (nextHopArr[0] + " Cost " + nextHopArr[1]) : (starticRoutInfo[v].nexthope);
row = "<tr class='pointRow' id='" + rowIdx + "' onclick='RemoteNodeCommonFunc.SelectRow(this,\"#fe0000\",\"startingRouteTable\",event, \"Routing\");'>\
<td>" + starticRoutInfo[v].destip + "</td><td>" + starticRoutInfo[v].destmask + "</td><td>" + starticRoutInfo[v].nexthope + "</td><td>" + tikSymbol + "</td></tr>";
RemoteNodeDataRouting += row;
rowIdx++;
}
RemoteNodeDataRouting += "</table>";
RemoteNodeDataRouting += "<hr style='border:medium; display:none' id='horizontalLine14'>";
RemoteNodeDataRouting += "<table id='RoutingAddRow' style='display:none; background-color:#DDDDDD; width:50%; border:1px solid'>";
RemoteNodeDataRouting += "<tr><td width='110px'> Destination IP:</td><td><input type='text' id='dIp'></td></tr>";
RemoteNodeDataRouting += "<tr><td>Destination Mask:</td><td><input type='text' id='dMask'></td></tr>";
RemoteNodeDataRouting += "<tr><td>Next Hop:</td><td><input type='text' id='nxtHop'>&nbsp;Cost: <input type='text' id='nxtHopCost'></td></tr>";
RemoteNodeDataRouting += "<tr><td>IPSec:</td><td><select id='ipsec'></select></td></tr>";
RemoteNodeDataRouting += "<tr><td></td><td style='float:right'><input id='addNewForRouting' type='button' value='Add' onclick='remote_node_config.getNewTableValueForStaticRoute(\"startingRouteTable\", \"Routing\", \"add\")' class='button'>&nbsp;";
RemoteNodeDataRouting += "<input id='editForRouting' type='button' value='Update' onclick='remote_node_config.getNewTableValueForStaticRoute(\"startingRouteTable\", \"Routing\", \"edit\")' class='button'>&nbsp;";
RemoteNodeDataRouting += "<input type='button' value='Cancel' onclick='remote_node_config.cancelDhcpPoolPopTable(\"startingRouteTable\", \"RoutingAddRow\", \"Routing\")' class='button'>";
RemoteNodeDataRouting += "</td></tr>";
RemoteNodeDataRouting += "</table>";
RemoteNodeDataRouting += "<div id='containtDiv'><br />";
RemoteNodeDataRouting += "<input type='button'  name='addBtnRouting' value='New' onclick='remote_node_config.onAddNewRowStaticRoute(\"RoutingAddRow\", \"startingRouteTable\", \"Routing\")' class='button'>&nbsp;";
RemoteNodeDataRouting += "<input type='button' name='editBtnRouting' value='Edit' onclick='remote_node_config.editRowValueStaticRoute(\"startingRouteTable\", \"Routing\")' class='button' disabled='disabled'>&nbsp;";
RemoteNodeDataRouting += "<input type='button' name='deleteBtnRouting' value='Delete' onclick='RemoteNodeCommonFunc.deleteRow(\"startingRouteTable\",  \"Routing\")' class='button' disabled='disabled'>&nbsp;";
RemoteNodeDataRouting += "<input type='button' name='updateBtnRouting' value='Update' class='button' style='display:none' onclick='RemoteNodeCommonFunc.updateEditVlan(\"startingRouteTable\", \"Routing\")'>&nbsp;";
RemoteNodeDataRouting += "<input type='button' name='cancelBtnRouting' value='Cancel' onclick='RemoteNodeCommonFunc.cancelEdit(\"RoutingTable\", \"Routing\")' class='button' style='display:none'>&nbsp;";
RemoteNodeDataRouting += "<input type='hidden' id='selectedRowIndxRouting'>";
RemoteNodeDataRouting += "</div><br />";
RemoteNodeDataRouting += "<div class='containerheader'><h3>DHCP Pool</h3></div>";
RemoteNodeDataRouting += "<table class='datatable zebrastrip' id='dhcpTable'>";
var tableHeader = "";
for (var uh = 0; uh < dhcpPoolHeaderName.length; uh++) {
var width = "";
if (dhcpPoolHeaderName[uh] == dhcpPoolHeaderName[0]) {
width = "width='9%'";
} else {
width = "width='13%'";
}
tableHeader += "<th align='left' " + width + ">" + dhcpPoolHeaderName[uh] + "</th>";
}
RemoteNodeDataRouting += "<tr>" + tableHeader + "</tr>";
var dhcpRow = "";
var dhcpRowIdx = 1;
var range = "";
for (var v = 0; v < dhcpPoolIpsecInfo.length; v++) {
if (dhcpPoolIpsecInfo[v].ipsectunnel == 'ipsec') {
var tikSymbol = "<img src='/images/checkmark.jpg' />";
} else {
var tikSymbol = "";
}
var range = "";
var stIP = dhcpPoolIpsecInfo[v].startip;
var ndIP = dhcpPoolIpsecInfo[v].endip;
var hst = dhcpPoolIpsecInfo[v].host;
if (stIP != "0.0.0.0" && ndIP != "0.0.0.0" && hst != '0') {
range = stIP + "-" + ndIP + "/" + hst;
}
var lease = "";
var leaseDays = 0;
var leaseHour = 0;
var leaseMins = 0;
var leaseSec = 0;
if (dhcpPoolIpsecInfo[v].lease != "") {
var leaseOption = dhcpPoolIpsecInfo[v].lease.split(" ");
leaseDays = leaseOption[0] ? leaseOption[0] : 0;
leaseHour = leaseOption[1] ? leaseOption[1] : 0;
leaseMins = leaseOption[2] ? leaseOption[2] : 0;
leaseSec = leaseOption[3] ? leaseOption[3] : 0;
lease = leaseDays + " Days " + leaseHour + " Hours " + leaseMins + " Minutes " + leaseSec + " Seconds";
}
if (dhcpPoolIpsecInfo[v].pooltypevlan) {
dhcpRow = "<tr class='pointRow' id='" + dhcpRowIdx + "' onclick='RemoteNodeCommonFunc.SelectRow(this,\"#fe0000\",\"dhcpTable\",event, \"DhcpPool\");'>\
<td>" + dhcpPoolIpsecInfo[v].pooltypevlan + "</td><td>" + dhcpPoolIpsecInfo[v].dhcpPoolName + "</td><td>" + dhcpPoolIpsecInfo[v].dhcpPoolDomainName + "</td><td>" + dhcpPoolIpsecInfo[v].dnsServer + "</td><td>" + range + "</td><td>" + dhcpPoolIpsecInfo[v].helperIp + "</td><td>" + lease + "</td><td>" + dhcpPoolIpsecInfo[v].option.toString() + "</td><td style='display:none;' name='optionValInArr'>" + dhcpPoolIpsecInfo[v].option.join("|") + "</td></tr>";
RemoteNodeDataRouting += dhcpRow;
dhcpRowIdx++;
}
}
RemoteNodeDataRouting += "</table>";
var finalVlanArrForDhcp = [];
var usrVlanInfo_routing = remoteNodeTablesData.userVlanData;
var uplinkVlanInfo_routing = remoteNodeTablesData.uplinkVlanData;
for (var uv = 0; uv < usrVlanInfo_routing.length; uv++) {
var vlanExistInUplink = remote_node_config.isPresentInUplink(usrVlanInfo_routing[uv].vlanid);
if (usrVlanInfo_routing[uv].vlanid !== vlanExistInUplink) {
finalVlanArrForDhcp.push(usrVlanInfo_routing[uv].vlanid);
}
}
var sortedOnlyUserVlanArr = finalVlanArrForDhcp.sort(function (a, b) {
return a - b;
});
var vlanOpt = "";
for (var v = 0; v < sortedOnlyUserVlanArr.length; v++) {
vlanOpt += "<option value='" + sortedOnlyUserVlanArr[v] + "'>" + sortedOnlyUserVlanArr[v] + "</option>";
}
RemoteNodeDataRouting += "<hr style='border:medium; display:none' id='horizontalLine4'>";
RemoteNodeDataRouting += "<table id='dhcpPoolAddRow' style='display:none; background-color:#DDDDDD; width:50%; border:1px solid'>";
RemoteNodeDataRouting += "<tr><td width='110px'> VLAN:</td><td><select id='poolvlanid' type='text'><option value=''></option>" + vlanOpt + "</select></td></tr>";
RemoteNodeDataRouting += "<tr><td>Pool Name:</td><td><input id='poolname' type='text'></td></tr>";
RemoteNodeDataRouting += "<tr><td>Domain Name:</td><td><input id='domainname' type='text'></td></tr>";
RemoteNodeDataRouting += "<tr><td>DNS Servers:</td><td><input id='dns' type='text'>&nbsp;<font color='blue'> (Multiple DNS Servers should be separated by spaces)</font></td></tr>";
RemoteNodeDataRouting += "<tr><td>IP Address Range:</td><td><input placeholder='          Start IP           ' type='text' id='poolStartIp'>-<input placeholder='            End IP            ' type='text' id='poolEndIp'>-<input placeholder='Netmask Per Branch' type='text' id='poolRange' style='width:120px'></td></tr>";
RemoteNodeDataRouting += "<tr><td>IP Helper Addresses:</td><td><input id='poolHelperIP' type='text'></td></tr>";
RemoteNodeDataRouting += "<tr><td>Lease:</td><td><input placeholder='  Days  ' type='text' id='poolLeaseDays' style='width:50px'> <input placeholder='  Hours  ' type='text' id='poolLeaseHours' style='width:50px'> <input placeholder='  Minutes  ' type='text' id='poolLeaseMins' style='width:70px'> <input placeholder=' Seconds ' type='text' id='poolLeaseSeconds' style='width:70px'></td></tr>";
RemoteNodeDataRouting += "<tr><td>Option:</td><td><input placeholder='  ID  ' type='text' id='poolOptionId' style='width:50px'> Type:<select name='poolOptionType'>";
RemoteNodeDataRouting += "<option value=''>-Select-</option><option value='ip'>IP</option><option value='text'>Text</option> </select> <input placeholder='  Value ' type='text' id='poolOptionValue'>";
RemoteNodeDataRouting += "&nbsp <div style='display:inline-block;vertical-align:middle'><input id='multiAddOption' value='-->' type=button class=button onclick=RemoteNodeCommonFunc.multiOptionManage(\"add\")>";
RemoteNodeDataRouting += "</br></br><input id='multiAddOption' value='<--' type=button class=button onclick=RemoteNodeCommonFunc.multiOptionManage(\"delete\")></div>";
RemoteNodeDataRouting += " <select style='overflow:auto;width:30%;display:inline-block;vertical-align:middle' multiple id='poolOptionSelect'></select></td></tr>";
RemoteNodeDataRouting += "<tr><td></td><td style='float:right'><input id='addNewForDhcpPool' type='button' value='Add' onclick='remote_node_config.getNewTableValueForDhcpPool(\"dhcpTable\", \"DhcpPool\", \"add\")' class='button'>&nbsp;";
RemoteNodeDataRouting += "<input id='editForDhcpPool' type='button' value='Update' onclick='remote_node_config.getNewTableValueForDhcpPool(\"dhcpTable\", \"DhcpPool\", \"edit\")' class='button'>&nbsp;";
RemoteNodeDataRouting += "<input type='button' value='Cancel' onclick='remote_node_config.cancelDhcpPoolPopTable(\"dhcpTable\", \"dhcpPoolAddRow\", \"DhcpPool\")' class='button'>";
RemoteNodeDataRouting += "</td></tr>";
RemoteNodeDataRouting += "</table>";
RemoteNodeDataRouting += "<div id='containtDiv'><br />";
var disableAddDhcp = bulkEditNetwork ? "disabled=disabled" : "";
RemoteNodeDataRouting += "<input type='button'  name='addBtnDhcpPool' value='New' " + disableAddDhcp + " onclick='remote_node_config.onAddNewRowDhcpPool(\"dhcpPoolAddRow\", \"dhcpTable\", \"DhcpPool\")' class='button'>&nbsp;";
RemoteNodeDataRouting += "<input type='button' name='editBtnDhcpPool' value='Edit' onclick='remote_node_config.editRowValueDhcpPool(\"dhcpTable\", \"DhcpPool\")' class='button' disabled='disabled'>&nbsp;";
RemoteNodeDataRouting += "<input type='button' name='deleteBtnDhcpPool' value='Delete' onclick='RemoteNodeCommonFunc.deleteRow(\"dhcpTable\",  \"DhcpPool\")' class='button' disabled='disabled'>&nbsp;";
RemoteNodeDataRouting += "<input type='button' name='updateBtnDhcpPool' value='Update' class='button' style='display:none' onclick='RemoteNodeCommonFunc.updateEditVlan(\"dhcpTable\", \"DhcpPool\")'>&nbsp;";
RemoteNodeDataRouting += "<input type='button' name='cancelBtnDhcpPool' value='Cancel' onclick='RemoteNodeCommonFunc.cancelEdit(\"dhcpTable\", \"DhcpPool\")' class='button' style='display:none'>&nbsp;";
RemoteNodeDataRouting += "<input type='hidden' id='selectedRowIndxDhcpPool'>";
RemoteNodeDataRouting += "</div>";
RemoteNodeDataRouting += "</div><br />";
var areaTypeOpt = "";
var ospfChecked = "";
var routerId = "";
var redistVlan = "";
var areaId = "";
var costVal = "";
var noSummary = "";
if (ospfInfo.routerId !== "") {
routerId = ospfInfo.routerId;
}
if (ospfInfo.redistVlan !== "") {
redistVlan = ospfInfo.redistVlan;
}
if (ospfInfo.area !== "") {
areaId = ospfInfo.area;
}
if (ospfInfo.cost !== "") {
costVal = ospfInfo.cost;
}
if (ospfInfo.nosummary !== "") {
noSummary = "checked='checked'";
}
var ospfRouterIdRowStyle = "style='display:none;'";
var ospfRedistributeVlanRowStyle = "style='display:none;'";
var ospfRowStyle = "style='display:none;'";
var ospfAreaTypeIdRowStyle = "style='display:none;'";
var ospfNoSummaryDisplay = "style='display:none;'";
var ospfCostDisplay = "style='display:none;'";
if (ospfInfo.ospfEnable) {
ospfChecked = "checked = 'checked'";
ospfRouterIdRowStyle = "style='display:;'";
ospfRedistributeVlanRowStyle = "style='display:;'";
ospfRowStyle = "style='display:;'";
ospfAreaTypeIdRowStyle = "style='display:;'";
}
if (ospfInfo.stub === "stub") {
areaTypeOpt += '<option value="">-None-</option><option value="default-cost">default-cost</option><option value="stub" selected="selected">stub</option>';
if (ospfInfo.nosummary !== "") {
ospfNoSummaryDisplay = "style='display:;'";
}
} else if (ospfInfo.cost !== "") {
areaTypeOpt += '<option value="">-None-</option><option selected="selected" value="default-cost">default-cost</option><option value="stub">stub</option>';
if (ospfInfo.cost !== "") {
ospfCostDisplay = "style='display:;'";
}
} else {
areaTypeOpt += '<option value="">-None-</option><option value="default-cost">default-cost</option><option value="stub">stub</option>';
}
RemoteNodeDataRouting += '<table border="0" style="width:100%" cellspacing="0" cellpadding="0">';
RemoteNodeDataRouting += '<div class="containerheader" align="left"><h3>OSPF</h3></div>';
RemoteNodeDataRouting += '<tr align="left" id="enableOspfRow"><td width=25% class="labelcell">Enable OSPF</td>';
RemoteNodeDataRouting += '<td width=15%><input style="margin-left: -1px" id="enableospf" type="checkbox" ' + ospfChecked + ' onclick="remote_node_config.operateOspfSection(this)"></td><td></td>';
RemoteNodeDataRouting += '</tr>';
RemoteNodeDataRouting += '<tr id="ospfRowArea" ' + ospfRowStyle + '><td class="labelcell">Area ID</td>';
RemoteNodeDataRouting += '<td><input type="text" id="ospfAreaId" value=' + areaId + '></select></td><td></td></tr>';
RemoteNodeDataRouting += '<tr id="ospfRouterIdRow" ' + ospfRouterIdRowStyle + '><td class="labelcell">Router ID</td>';
RemoteNodeDataRouting += '<td><input type="text" id="routerId" value=' + routerId + '></td><td></td></tr>';
RemoteNodeDataRouting += '<tr id="ospfRedistributeVlanRow" ' + ospfRedistributeVlanRowStyle + '><td class="labelcell">Redistributed Vlan</td>';
RemoteNodeDataRouting += '<td><input type="text" id="redistrubutedVlan" value=' + redistVlan + '></td><td>&nbsp;&nbsp;(VLAN Format: Like: 2 or 4-10 or 5,6,7 or 2,3-10)</td></tr>';
RemoteNodeDataRouting += '<tr id="ospfAreaTypeIdRow" ' + ospfAreaTypeIdRowStyle + '><td class="labelcell">Area Type</td>';
RemoteNodeDataRouting += '<td><select style="width:155px" id="areaType" onchange="remote_node_config.changeAreaType(this)">' + areaTypeOpt + '</select></td><td></td></tr>';
RemoteNodeDataRouting += '<tr id="ospfDefaultCost" ' + ospfCostDisplay + ' ><td class="labelcell">Default-cost </td>';
RemoteNodeDataRouting += '<td><input type="text" id="ospfCost" value=' + costVal + '></td><td></td></tr>';
RemoteNodeDataRouting += '<tr id="ospfNoSummary" ' + ospfNoSummaryDisplay + '><td class="labelcell">No-Summary</td>';
RemoteNodeDataRouting += '<td><input type="checkbox" id="noSummary" ' + noSummary + '></td><td></td></tr>';
RemoteNodeDataRouting += '</tbody></table><br/>';
RemoteNodeDataRouting += "<div id='pbrContent' style='display:none'>";
RemoteNodeDataRouting += "<div id='pbrNexthopCon'></div>";
RemoteNodeDataRouting += "<div id='pbrRulesContainer'></div>";
RemoteNodeDataRouting += "<div id='pbrTargetContainer'></div>";
RemoteNodeDataRouting += "</div>";
RemoteNodeDataRouting += "<div id='commandBar_routing'></div>";
RemoteNodeDataRouting += "<div>";
return {
rnpDataForRoutingTab: RemoteNodeDataRouting
};
}
