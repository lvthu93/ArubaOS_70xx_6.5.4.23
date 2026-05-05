function rnpwhitelistInfo(selectedProfName) {
var cmd_node_list = "show local-userdb-branch";
var xDoc_node_list = WebUtil.execXml(WebUtil.execCommandContextXml + "?" + cmd_node_list);
var dataNode_node_list = (xDoc_node_list) ? WebUtil.getResult(xDoc_node_list) : null;
if (dataNode_node_list == null) {
return;
}
var cliOPNodeList = WebUtil.parseCliTable(dataNode_node_list);
var cliRowOpNodeList = cliOPNodeList[0].rows;
whiteListData = cliOPNodeList[0].rows;
RemoteNodeDatawhiteList = "";
RemoteNodeDatawhiteList += "<div class='genericcontainer'>";
RemoteNodeDatawhiteList += "<div class='containerheader'><h3>Branch " + oemString + "</h3></div>";
RemoteNodeDatawhiteList += "<table class='datatable zebrastrip' id='whitelistTable'>";
var whitelistTableHeader = "";
for (var h = 0; h < whitelistHeaderName.length; h++) {
whitelistTableHeader += "<th align='left' width='33%'>" + whitelistHeaderName[h] + "</th>";
}
RemoteNodeDatawhiteList += "<tr>" + whitelistTableHeader + "</tr>";
var whitelistRow = "";
var whiteListRowIdx = 1;
for (var v = 0; v < cliRowOpNodeList.length; v++) {
whitelistRow = "<tr class='pointRow' id='" + whiteListRowIdx + "' onclick='RemoteNodeCommonFunc.SelectRow(this,\"#fe0000\",\"whitelistTable\",event, \"Whitelist\");'><td>" + cliRowOpNodeList[v][0] + "</td><td>" + cliRowOpNodeList[v][2] + "</td><td>" + cliRowOpNodeList[v][1] + "</td></tr>";
RemoteNodeDatawhiteList += whitelistRow;
whiteListRowIdx++;
}
RemoteNodeDatawhiteList += "</table>";
var ProfOpt = remote_node_config.createProfileList(selectedProfName);
RemoteNodeDatawhiteList += "<table id='whitelistAddRow' style='display:none; background-color:#DDDDDD;'><tr>";
RemoteNodeDatawhiteList += "<th align='left' width='33%'></th><th align='left' width='33%'></th></tr><tr>";
RemoteNodeDatawhiteList += "<td width='33%'><input type='text' id='macAddr'></td>";
RemoteNodeDatawhiteList += "<td><input type='text' id='hostName'>";
RemoteNodeDatawhiteList += "<td><select type='text' id='whitelistProf' value=''><option></option>" + ProfOpt + "</select>";
RemoteNodeDatawhiteList += "&nbsp;&nbsp;<div style='float:right;'><input type='button' value='Add' onclick='RemoteNodeCommonFunc.getNewTableValue(\"whitelistAddRow\", \"whitelistTable\", \"Whitelist\")' class='button'>&nbsp;";
RemoteNodeDatawhiteList += "<input type='button' value='Cancel' onclick='RemoteNodeCommonFunc.cancelRow(\"whitelistAddRow\", \"whitelistTable\", \"Whitelist\")' class='button'></div>";
RemoteNodeDatawhiteList += "</td></tr></table>";
RemoteNodeDatawhiteList += "<div id='containtDiv'><br />";
RemoteNodeDatawhiteList += "<input type='button'  name='addBtnWhitelist' value='New' onclick='RemoteNodeCommonFunc.onAddNewRow(\"whitelistAddRow\", \"whitelistTable\", \"Whitelist\")' class='button'>&nbsp;";
RemoteNodeDatawhiteList += "<input type='button' name='editBtnWhitelist' value='Edit' onclick='RemoteNodeCommonFunc.editRowValue(\"whitelistTable\", \"Whitelist\")' class='button' disabled='disabled'>&nbsp;";
RemoteNodeDatawhiteList += "<input type='button' name='deleteBtnWhitelist' value='Delete' onclick='RemoteNodeCommonFunc.deleteRow(\"whitelistTable\",  \"Whitelist\")' class='button' disabled='disabled'>&nbsp;";
RemoteNodeDatawhiteList += "<input type='button' name='updateBtnWhitelist' value='Update' class='button' style='display:none' onclick='RemoteNodeCommonFunc.updateEditVlan(\"whitelistTable\", \"Whitelist\")'>&nbsp;";
RemoteNodeDatawhiteList += "<input type='button' name='cancelBtnWhitelist' value='Cancel' onclick='RemoteNodeCommonFunc.cancelEdit(\"whitelistTable\", \"Whitelist\")' class='button' style='display:none'>&nbsp;";
RemoteNodeDatawhiteList += "<input type='hidden' id='selectedRowIndxWhitelist'>";
RemoteNodeDatawhiteList += "</div>";
RemoteNodeDatawhiteList += "</td></tr></table><br/>";
RemoteNodeDatawhiteList += "<div id='commandBar_whitelist'></div>";
RemoteNodeDatawhiteList += "<div></div>";
return {
rnpDataForWhiteListTab: RemoteNodeDatawhiteList
};
}
