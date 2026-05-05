function rnpSummaryInfo(selectedProfName) {
var opt = remote_node_config.createProfileList(selectedProfName);
var RemoteNodeDataSummary = "";
RemoteNodeDataSummary += "";
RemoteNodeDataSummary += "<div class='routepbrlink'><h3>";
RemoteNodeDataSummary += "<span class='routeSpanClick' id='profSummary' onclick='remote_node_config.changeSummaryState(this);'>Branch Config Group Summary</span>&nbsp;<span style='color:#FFFFFF'>|</span>&nbsp;<span id='bocSummary' class='routeSpan' onclick='remote_node_config.changeSummaryState(this);'>Branch " + oemString + " Summary</span></h3></div><br />";
RemoteNodeDataSummary += "<div id = 'ps'>";
RemoteNodeDataSummary += "<table border='0'><tr><td>Branch Config Group:&nbsp;&nbsp;</td><td><select id='profileList_summary' onchange='remote_node_config.changeProfile(\"summary\", this)'>" + opt + "</select></td></tr></table><br />";
RemoteNodeDataSummary += "<div class='genericcontainer'>";
RemoteNodeDataSummary += "<div id='routingContent'>";
var summaryData = remoteNodeTablesData.remoteNodeData;
RemoteNodeDataSummary += "<div class='containerheader'><h3>Branch Config Group's Configuration Summary<span style='font-weight:bold; font-style: Italic' id='nameSummary'></span></h3></div>";
RemoteNodeDataSummary += "<table id='summaryTable' style='border:1px solid #d2dae3; width:100%'><tr><td><div style='padding-left:30px'>";
var tableRow = "";
var line = "";
for (var n = 0; n < summaryData.length; n++) {
if (!summaryData[n].childNodes[0].nodeValue.match("branch-config-group")) {
if (summaryData[n].childNodes[0].nodeValue.match("&#32;&#32;")) {
if (summaryData[n].childNodes[0].nodeValue.trim() == "!") {
if (n != summaryData.length - 1) {
tableRow += "<div>" + line + "</div>";
}
} else {
tableRow += "<div>&nbsp;" + summaryData[n].childNodes[0].nodeValue + "</div>";
}
} else {
if (summaryData[n].childNodes[0].nodeValue.trim() == "!") {
if (n != summaryData.length - 1) {
tableRow += "<div>" + line + "</div>";
}
} else {
tableRow += "<div>" + summaryData[n].childNodes[0].nodeValue + "</div>";
}
}
}
}
RemoteNodeDataSummary += tableRow;
RemoteNodeDataSummary += "</div></td></tr></table>";
RemoteNodeDataSummary += "</div></div>";
RemoteNodeDataSummary += "</div>";
var bocArr = remote_node_config.getBocList();
var bocOpt = "";
for (var bc = 0; bc < bocArr.length; bc++) {
var optionvalue = (bocArr[bc].hostname != "") ? bocArr[bc].hostname + " -- " : "";
bocOpt += "<option value=" + bocArr[bc].macaddr + ">" + optionvalue + bocArr[bc].macaddr + "</option>";
}
RemoteNodeDataSummary += "<table border='0' id='bocdropdown' style='display:none'><tr><td>Branch " + oemString + ":&nbsp;&nbsp;</td><td><select id='boc_summary' onchange='remote_node_config.getBocSummary(this.value)'>" + bocOpt + "</select></td></tr></table><br />";
RemoteNodeDataSummary += "<div id='bocs' style='display:none'>";
RemoteNodeDataSummary += "</div>";
return {
rnpDataForSummaryTab: RemoteNodeDataSummary
};
}
