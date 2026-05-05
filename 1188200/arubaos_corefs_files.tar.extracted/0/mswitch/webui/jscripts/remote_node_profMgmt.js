function rnpProfileManagement() {
profList = RemoteNodeData.updateRnpData();
var profileLists = remote_node_config.getProfileList();
var profOpt = "";
var selProf = "";
var selected = false;
defaultSelectedProfile = "";
var modelStr = "";
for (var mk = 0; mk < modelNo.length; mk++) {
modelStr += "<option value='" + modelNo[mk] + "'>" + modelNo[mk] + "</option>";
}
var opt = remote_node_config.createProfileList();
var RemoteNodeDataProfMgmt = "";
RemoteNodeDataProfMgmt += "<div id='tabContainer'>";
RemoteNodeDataProfMgmt += "<div id='containtDiv'>";
RemoteNodeDataProfMgmt += '<div id="backgroundModal" class="tranceparentModal" style="display:none"></div>';
RemoteNodeDataProfMgmt += "<div id='validateErrPopup' class='profileValidateErrPopUp'>";
RemoteNodeDataProfMgmt += "<table style='clear:left; height:170px;width:500px'>";
RemoteNodeDataProfMgmt += "<tr><td style='height:10px'></td></tr>";
RemoteNodeDataProfMgmt += "<tr><td id='errorMsgValidate' valign='top' style='height: 60px;'></td></tr>";
RemoteNodeDataProfMgmt += "<tr><td align='center'><input type='button' class='button' id='validatePopOk' value='Ok' onClick='remote_node_config.cancelValidateErrPopUp()'></td></tr></table>";
RemoteNodeDataProfMgmt += "</div>";
RemoteNodeDataProfMgmt += "<select style='display:none' id='profileList_profMgmt'>" + opt + "</select>";
RemoteNodeDataProfMgmt += "<div id='newProfPopup' class='profilePopUp'>";
RemoteNodeDataProfMgmt += "<table style='clear:left' class='profileContentDiv'>";
RemoteNodeDataProfMgmt += "<tr><td></td></tr>";
RemoteNodeDataProfMgmt += "<tr><td></td></tr>";
RemoteNodeDataProfMgmt += "<tr><td><input class='profInput' type='text' id='newProflie' value='New-Group'></td></tr>";
RemoteNodeDataProfMgmt += "<tr><td></td></tr>";
RemoteNodeDataProfMgmt += "<tr><td></td></tr>";
RemoteNodeDataProfMgmt += "<tr><td colspan='2' align='right'><input type='button' name='okSourcePopup' value='OK' class='button' onClick='remote_node_config.createProfile(\"newProfPopup\", \"newProflie\");'>&nbsp;";
RemoteNodeDataProfMgmt += "<input type='button' name='cancelSourcePopup' value='Cancel' class='button' onClick='remote_node_config.cancelPopUp(\"newProfPopup\", \"newProflie\");'></td></tr></table></div>";
RemoteNodeDataProfMgmt += "<div id='newProfPopupClone' class='profilePopUp'>";
RemoteNodeDataProfMgmt += "<table style='clear:left' class='profileContentDiv'>";
RemoteNodeDataProfMgmt += "<tr><td></td></tr>";
RemoteNodeDataProfMgmt += "<tr><td></td></tr>";
RemoteNodeDataProfMgmt += "<tr><td><select class='profInput' type='text' id='newProflieClone'></select></td></tr>";
RemoteNodeDataProfMgmt += "<tr><td></td></tr>";
RemoteNodeDataProfMgmt += "<tr><td></td></tr>";
RemoteNodeDataProfMgmt += "<tr><td colspan='2' align='right'><input type='button' name='okClonePopup' value='OK' class='button' onClick='remote_node_config.cloneProfile(\"newProfPopupClone\", \"newProflieClone\");'>&nbsp;";
RemoteNodeDataProfMgmt += "<input type='button' name='cancelClonePopup' value='Cancel' class='button' onClick='remote_node_config.cancelPopUp(\"newProfPopupClone\", \"newProflieClone\");'></td></tr></table></div>";
RemoteNodeDataProfMgmt += "<div class='profListcontainer'>";
RemoteNodeDataProfMgmt += "<table border='0' width = '50%'><tr><td>";
RemoteNodeDataProfMgmt += "<div class='containerheader'><h3>Branch Config Group List</h3></div>";
RemoteNodeDataProfMgmt += "<table class='datatable zebrastrip' id='profListTable' width='100%'>";
var profMgmtTableHeader = "";
for (var uh = 0; uh < profileTableHeaderName.length; uh++) {
var width = "";
if (profileTableHeaderName[uh] == 'Profile') {
width = "width='50%'";
}
if (profileTableHeaderName[uh] == 'Profile Status') {
width = "width='40%'";
}
profMgmtTableHeader += "<th align='left' " + width + ">" + profileTableHeaderName[uh] + "</th>";
}
RemoteNodeDataProfMgmt += "<tr>" + profMgmtTableHeader + "</tr>";
var profRow = "";
var profRowIdx = 1;
var selProf = "class='pointRow'";
var lastProf = profileLists.length - 1;
defaultSelectedProfile = "";
var selIndxVal = "";
for (var p = 0; p < profileLists.length; p++) {
if (remote_node_config.getSelectedProfileValue() == profileLists[p].profName) {
selProf = "class='selectedRow'";
selIndxVal = profRowIdx;
defaultSelectedProfile = profileLists[p];
selected = true;
} else {
selProf = "class='pointRow'";
}
if (p == lastProf && selected == false) {
selProf = "class='selectedRow'";
defaultSelectedProfile = profileLists[p];
RemoteNodeData.selectedProfileName = profileLists[p].profName;
selIndxVal = profRowIdx;
}
var notValidateLink = "";
if (profileLists[p].validate.toLowerCase() == 'validated') {
notValidateLink = profileLists[p].validate;
} else {
notValidateLink = "<a href=\"#\">" + profileLists[p].validate + "</a>";
}
profRow += "<tr " + selProf + " id='" + profRowIdx + "' onclick='RemoteNodeCommonFunc.SelectRowProfileListTable(this,\"#fe0000\",\"profListTable\",event, \"selectedRowIndxPlm\");'><td>" + profileLists[p].profName + "</td><td>" + notValidateLink + "</td><td>" + profileLists[p].reboot + "</td></tr>";
profRowIdx++;
}
RemoteNodeDataProfMgmt += profRow;
RemoteNodeDataProfMgmt += "</table>";
RemoteNodeDataProfMgmt += "<input type='hidden' id='selectedRowIndxPlm' value=" + selIndxVal + ">";
RemoteNodeDataProfMgmt += "</div><div style='height:2px'></div>";
RemoteNodeDataProfMgmt += "<div border='1px solid red'><table border='0' class='profileContentDiv'><tr><td><input type='button' value='New' id='newprofList' class='button' onClick='remote_node_config.createPopUp(\"newprofList\",\"newProfPopup\",\"newProflie\", \"add\");'></td>";
RemoteNodeDataProfMgmt += "<td align='right'><input type='button' value='Clone' id='newprofClone' class='button' disabled='disabled' onClick='remote_node_config.createPopUp(\"newprofList\", \"newProfPopupClone\", \"newProflieClone\", \"clone\");'>&nbsp;";
RemoteNodeDataProfMgmt += "<input type='button' value='Delete' id='newprofDelete' class='button' disabled='disabled' onClick='remote_node_config.deleteProfile();'>";
RemoteNodeDataProfMgmt += "</td></tr></table>";
RemoteNodeDataProfMgmt += "</div><div style='border-bottom:1px solid #CCCCCC; height:10px'></div></td></tr></table>";
RemoteNodeDataProfMgmt += "<table border='0' width = '90%'><tr><td id='modelSection' style='display:none'><table><tr><td>Basic Info of:</td><td><label id='rnGrpName' style='margin-left:40px; font-weight:bold; font-style: Italic'></label></tr></td>";
RemoteNodeDataProfMgmt += "<tr><td><div style='float:left;width:100%;margin-top:4px;margin-bottom:2px;' >Model:</td><td><select id='modelGrp' style='margin-left:43px;width:154px;'>";
RemoteNodeDataProfMgmt += "<option value='none' selected='selected'>----</option>";
RemoteNodeDataProfMgmt += modelStr;
RemoteNodeDataProfMgmt += "</select></div></td></tr>";
RemoteNodeDataProfMgmt += "<tr><td><div style='float:left;width:100%;margin-top:4px;margin-bottom:2px;' >IP Address Management:</td><td><select name='ipManagement' onChange='remote_node_config.changeIpMode(this)' style='margin-left:43px;width:154px;'>";
RemoteNodeDataProfMgmt += "<option value='dynamic' selected='selected'>Dynamic</option>";
RemoteNodeDataProfMgmt += "<option value='static'>Static</option>";
RemoteNodeDataProfMgmt += "</select></div></td>";
RemoteNodeDataProfMgmt += "<td><div style='float:left;'><select name='importExportAction' onChange='remote_node_config.changeImpExAction(this)' style='margin-left:43px;width:154px;display:none'>";
RemoteNodeDataProfMgmt += "<option value='export' selected='selected'>Export</option>";
RemoteNodeDataProfMgmt += "<option value='import'>Import</option>";
RemoteNodeDataProfMgmt += "</select></td><td>";
RemoteNodeDataProfMgmt += "<div name='fileMgmtDiv' style='display:none;'>";
RemoteNodeDataProfMgmt += "<iframe name='dummy_frame1' style='display:none;'></iframe>";
RemoteNodeDataProfMgmt += "<form enctype='multipart/form-data' id=\"copy-cert-form-import\" method=\"POST\"";
RemoteNodeDataProfMgmt += "action='/screens/cmnutil/importRemoteNode.csv'";
RemoteNodeDataProfMgmt += " target='dummy_frame1'>";
RemoteNodeDataProfMgmt += "<input type=\"hidden\" name='callback' value='importcallback'> <input type='file' class='' name='csvFile' value='' /> ";
RemoteNodeDataProfMgmt += "<input type=\"hidden\" name=\"profileName\" value=''></input>";
RemoteNodeDataProfMgmt += "<input type='button' class='button' value='Upload' onclick='remote_node_config.uploadFile()'></form>";
RemoteNodeDataProfMgmt += "</div>";
RemoteNodeDataProfMgmt += "<div name= 'fileMgmtDiv' style='display:none;'>";
RemoteNodeDataProfMgmt += "<iframe name='dummy_frame2' style='display:none;'></iframe>";
RemoteNodeDataProfMgmt += "<form enctype='multipart/form-data' id=\"copy-cert-form-export\" method=\"POST\"";
RemoteNodeDataProfMgmt += "action='/screens/cmnutil/export-StaticBranchConfigGroup.csv'";
RemoteNodeDataProfMgmt += " target='dummy_frame2'>";
RemoteNodeDataProfMgmt += "<input type=\"hidden\" name=\"profileNameDownload\"></input>";
RemoteNodeDataProfMgmt += "<input type='button' class='button' value='Download' onclick='remote_node_config.downloadFile()'></form>";
RemoteNodeDataProfMgmt += "</div>";
RemoteNodeDataProfMgmt += "</div></td></tr></table>";
RemoteNodeDataProfMgmt += "</td></tr><tr><td><div id ='ipStaticMgmtTable'></div></td></tr></table>";
RemoteNodeDataProfMgmt += "</div>";
RemoteNodeDataProfMgmt += "<div id='commandBar_profMgmt'></div>";
RemoteNodeDataProfMgmt += "</div>";
return {
rnpDataForProfileManagementTab: RemoteNodeDataProfMgmt
};
}
