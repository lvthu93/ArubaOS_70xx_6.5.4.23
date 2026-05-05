var _initstart = false;
var _apgroups = new Array();
var _ssids = new Array();
var _dataSrcSsids = new Array();
function apgroup() {
this.htmlStr = null;
this.currentIndex = -1;
this.ALL_AP_GROUPS = "ALL AP GROUPS";
this.New_WLAN = "New_WLAN";
this.Sel_WLAN = null;
this.modelprof = ["vap_prof","ssid_prof", "aaa_prof","dot1x_prof","htssid_prof","srvgrp"];
this.invchars = new RegExp(/[\\\/<>|+$&\(\)\;\?\'\"\*]+/);
this.cprole   = [];
this.cpdata   = [];
this.srvgrp   = [];
this.grpdata  = [];
this.newWlanInProgress = false;
this.Populate_ssids = function(){
_initstart = true;
this.cprole   = [];
this.cpdata   = [];
this.srvgrp   = [];
this.rad_srv  = [];
this.ldap_srv = [];
if(isfactoryDefault == false) {
CommandBuilder.updateTree("licenses");
CommandBuilder.updateTree("lickeys");
}
this.getCpReferences();
this.getSrvGroups();
this.getGrpReferences();
var apDoc = SetupWizard.getDataSrcNode("apgroups");
var xapDoc = CommandBuilder.parseOutput(apDoc);
for(var i=0;i<apDoc.childNodes.length;i++){
if(apDoc.childNodes[i].nodeType == 1){
var apg = apDoc.childNodes[i].firstChild.firstChild.nodeValue;
if(apg == "NoAuthApGroup") continue;
_apgroups.push(apg);
_ssids[apg] = CommandBuilder.parseOutput(apDoc.childNodes[i].lastChild.firstChild);
for (var rowix = 0; rowix < _ssids[apg].rows.length; rowix++) {
_ssids[apg].rows[rowix].essid = WebUtil.parseESSIDwithSpaces(_ssids[apg].rows[rowix].essid, true);
}
for (var rowix = 0; rowix < _ssids[apg].rows.length; rowix++) {
if (!_dataSrcSsids[_ssids[apg].rows[rowix].essid]) {
_dataSrcSsids[_ssids[apg].rows[rowix].essid] = _ssids[apg].rows[rowix];
}
}
}
}
for(var apg in _ssids) {
for(var j=0;j<_ssids[apg].rows.length;j++) {
var mssid =  _ssids[apg].rows[j]['essid'];
var conform = this.populateModel(apg, mssid, false);
_ssids[apg].rows[j]['conforming'] = conform;
}
}
if(_apgroups.length == 0) {
_apgroups.push("default");
_ssids["default"] = {"rows":[], "header":[], "data":[]};
}
}
this.updatenewapgrp = function(){
var apix=0, nvp=null, grpnd=null;
var grpnd = SetupWizard.getDataNode("config_apgroup");
while(nvp = SetupWizard.getRowDataValue(apix++, "apgroups", grpnd)) {
var grpname = nvp["grpname"];
if(!_ssids[grpname]) {
var wlans = SDModel.getAllDataValue("wlan_name", SetupWizard.getRowData(apix - 1, "apgroups", grpnd));
var ssidData = new Array();
_ssids[grpname] = { "rows": ssidData };
_apgroups.push(grpname);
}
}
}
this.init = function() {
if(SetupWizard.deploy != "remote"){
apgrp_obj=new group_config();
apgrp_obj.init();
}
if(_initstart == false) {
this.Populate_ssids();
} else {
this.getCpReferences(_initstart);
this.getSrvGroups(_initstart);
this.getGrpReferences(_initstart);
}
var  _list_arrow_img="<img src='/images/wizard-finish-arrow.gif' border='0' style='padding-right:5px' />";
this.updatenewapgrp();
this.Sel_WLAN = null;
if(SetupWizard.currRowIndex >= 0) {
this.Sel_WLAN = SetupWizard.getRowData(SetupWizard.currRowIndex, "wlans");
}
Util.git = new Array();
SetupWizard.setMainHeader();
var styleHeaderCellData = "font-family: Verdana, Arial, 'Microsoft Sans Serif';font-size:11px;nowrap;"
var str =SetupWizard.getHeader();
str += "<table border=0 width=100% style=\""+styleHeaderCellData+"margin-left:-2px\">";
str += "<tr><td colspan=4>";
str += "<table class='wizard-datatable' cellpadding = 0 cellspacing = 0><tbody><tr>";
str += "<td><table width='150px' cellspacing=0 class='wdatatable' style='margin-right: 16px;'><tbody>" +
"<tr><td class=\"hdr\">AP Groups</td></tr><tr><td>" +
"<select onchange='SetupWizard.currPanelFunc.onSelApgroup()' style='width: 100%;height: 110px;border:0;' size=10 id='apgrp_text'>";
if(_apgroups.length > 1) {
str += "<option value='" + this.ALL_AP_GROUPS + "'>" + this.ALL_AP_GROUPS + "</option>";
}
for(var i=0;i<_apgroups.length;i++) {
str += "<option value='" + _apgroups[i] + "'>" + _apgroups[i] + "</option>";
}
str += "</select></td></tr>";
str += "</tbody></table></td>";
str += "<td><table width='150px' cellspacing=0 class='wdatatable' style='margin-right: 16px;'><tbody>" +
"<tr><td class=\"hdr\"><span id='apgroupname_lbl2'></span></td></tr><tr><td><div id='wlanlistdiv'></div>";
str += "</td></tr></tbody></table></td>";
str += "<td height='100%'><table width='150px' cellspacing=0 class='wdatatable' style='margin-right: 16px;'><tbody>" +
"<tr><td class=\"hdr\">WLAN Usage</td></tr><tr>";
str += "<td  height='110px' width='100%' valign='top'>" +
"<div id='sharing'><table width='100%' style=\""+styleHeaderCellData+"\">" +
"<tr><td>The WLAN <span style='color:2222cc' id='ssidname0'></span>&nbsp;" +
"is also used by these AP Groups:</tr></td>" +
"<tr height='5px'><td></td></tr>" +
"<tr><td><div id='sharinglist'></div></tr></td></table>" +
"</div>";
str += "</td></tr>";
str += "</tbody></table></td>";
str += "</tr>";
str += "<tr><td style='padding-top:10px'>";
if((SetupWizard.deploy != "remote"))
str += "<div id='newgrp_btn' class='buttonPE'>New</div>";
else
str += "&nbsp;";
str += "</td><td><div id='button_container'></div></td>";
str += "<td><div id='WLAN_usage_share'>";
str += (SetupWizard.deploy == 'remote')?"&nbsp;":"<input type='button' id='but_share' class='button_disabled' value=' Share ' onClick=\"Util.git[0]=this;Util.ShowPMessage('SetupWizard.currPanelFunc.onShare',0,'appendPX')\" disabled />"
str += "</div></td></tr></tbody></table>";
str += "</td></tr>";
str += "</table>";
str += "<br/><br/>";
str += "<label id='wlannameid'> <span>  Select a WLAN to edit  </span> </label>";
var vm = SetupWizard.getMainPanel();
this.htmlStr = str;
vm.innerHTML = this.htmlStr;
if(SetupWizard.deploy != "remote"){
var $button_new_group = $('#newgrp_btn').button();
$button_new_group[0].button.addHandler('new', 'active', function() {
var tmpTxt ='<div><table> <tr> <td> <span>Create a new AP Group named:</span></td> </tr> <tr> <td> <input type="text" size=30/> </td> </tr> </table></div>';
SetupWizard.clearerrmsg(document.getElementById("errormsg"));
apgrp_obj.showPopup('new', tmpTxt);
});
}
$(document).keypress(function(e) {
if (e.keyCode == 27) {
Util.Kill();
}
});
$(document).click(function(e) {
if($($(e.target).closest('span')).attr("id") != 'undefined'){
if($($(e.target).closest('span')).attr("id") != 'popup' && e.target.id != 'but_new' && e.target.id != 'but_share' && e.target.id != 'but_copy2' && e.target.id != 'but_copy'&& e.target.id != 'but_delete' ){
Util.Kill();
}
}
});
if(this.Sel_WLAN == null) {
SetupWizard.currPanelFunc.onSelApgroup(SetupWizard.currentGroup);
} else {
var basic = SetupWizard.getDataNode("basic", this.Sel_WLAN);
var ssidname = SetupWizard.getDataValue("ssid", basic);
var apgrouplist = SetupWizard.getDataNode("apgroup", basic);
for(var k=0;k<apgrouplist.childNodes.length;k++) {
if(apgrouplist.childNodes[k].nodeType != 1) continue;
var apgroup = SetupWizard.getDataValue("grpname",apgrouplist.childNodes[k]);
if(apgroup == SetupWizard.currentGroup){
SetupWizard.currPanelFunc.onSelApgroup(apgroup);
break;
}
}
SetupWizard.currPanelFunc.onSelWlan(ssidname);
}
}
this.setDefaultsInDataModel = function(){
var apgrp = document.getElementById('apgrp_text');
var mssid = document.getElementById('wlanlist');
var wlan = this.getInModel(apgrp.value, mssid.value);
SetupWizard.setDataValue("fwdmode","tunnel",wlan,false);
SetupWizard.setDataValue("radiotype","all",wlan,false);
var intguestNode = SetupWizard.getDataNode("internal_guest", wlan);
SetupWizard.setDataValue("type", "internal", intguestNode,false);
var internalNode = SetupWizard.getDataNode("internal", wlan);
SetupWizard.setDataValue("security_level","level0",internalNode,false);
var levelNode = SetupWizard.getDataNode("level",internalNode);
SetupWizard.setDataValue("encryption","opensystem",levelNode,false);
SetupWizard.setDataValue("txkey","1",levelNode,false);
var role_assignNode = SetupWizard.getDataNode("role_assignment", wlan);
SetupWizard.setDataValue("default_role","logon",role_assignNode,false);
SetupWizard.chknavigate("FINISH");
}
this.getVirtualAPProf = function(apg, wlan) {
var wlanm = this.getInModel(apg, wlan);
if(wlanm != null) {
var profilenames = SetupWizard.getDataNode("profilenames", wlanm);
return SetupWizard.getDataValue("vap_prof", profilenames);
}
var dapgi = _ssids[apg];
if(dapgi == null) {
return null;
}
for(var j=0;j<dapgi.rows.length;j++) {
if(wlan == dapgi.rows[j]['essid']) {
return dapgi.rows[j]['virtual_ap'];
}
}
return null;
}
this.getOtherAPGroups = function(apg, wlan) {
if(!isfactoryDefault){
var virtualap = this.getVirtualAPProf(apg, wlan);
if(virtualap == null || virtualap == "N/A") {
if(virtualap == null) alert('Virtual AP profile not found for ' + wlan);
return new Array();
}
}
var allapgs = new Array(), _tgrp=[];
for(var i=0;i<_apgroups.length;i++) {
if(_apgroups[i] == apg) {
continue;
}
var dapgi = _ssids[_apgroups[i]];
for(var j=0;j<dapgi.rows.length;j++) {
if(virtualap == dapgi.rows[j]['virtual_ap']) {
if(!_tgrp[_apgroups[i]]) {
_tgrp[_apgroups[i]] = true;
}
break;
}
}
}
var wlannode=SDModel.workflowNode.getElementsByTagName("wlans")[0];
var datamodel=new Array();
if(wlannode) {
datamodel=WebUtil.getChildNodes(wlannode);
}
var _ix=0, _ixr=0, _wlans="", _essid="", _grpname="", _apgrp_nd=null;
var _nd = SetupWizard.getDataNode("config_apgroup");
while(_apgrp_nd = SetupWizard.getRowData(_ix++, "apgroups", _nd)) {
_grpname = SetupWizard.getDataValue("grpname", _apgrp_nd);
if(_grpname == apg) continue;
_ixr = 0;
while(_wlans = SetupWizard.getRowDataValue(_ixr++, "wlans", _apgrp_nd)) {
if(_wlans["wlan_name"] == wlan) {
if(!_tgrp[_grpname]) {
_tgrp[_grpname] = true;
}
}
}
}
for(_ix in _tgrp) {
allapgs.push(_ix);
}
for(var j=0;j<datamodel.length;j++) {
var basic = SetupWizard.getDataNode("basic", datamodel[j]);
var ssidname = SetupWizard.getDataValue("ssid", basic);
var profilenames = SetupWizard.getDataNode("profilenames", datamodel[j]);
if(virtualap != SetupWizard.getDataValue("vap_prof", profilenames)) {
continue;
}
var apgrouplist = SetupWizard.getDataNode("apgroup", basic);
for(var k=0;k<apgrouplist.childNodes.length;k++) {
if(apgrouplist.childNodes[k].nodeType != 1) continue;
var apgroup = SetupWizard.getDataValue("grpname",apgrouplist.childNodes[k]);
if(apgroup != apg) {
var found = false;
for(var l=0;l<allapgs.length;l++) {
if(allapgs[l] == apgroup) {
found = true;
break;
}
}
if(apgrouplist.childNodes[k].getAttribute("flag") == "delete" && found) {
removeByElement(allapgs, apgroup);
}
}
}
}
return allapgs;
}
function removeByElement(arrayName, arrayElement) {
for(var i=0; i<arrayName.length;i++) {
if(arrayName[i]==arrayElement)
arrayName.splice(i,1);
}
}
this.updateSharing = function(from_apgrp) {
var sharing = document.getElementById('sharing');
var wlanlist = document.getElementById('wlanlist');
if(sharing == null) return;
sharing.style.display = 'none';
if(wlanlist == null || !(wlanlist.value.trim())) {
return;
}
var apg = document.getElementById("apgrp_text");
if(!apg.value) {
return;
}
var allapgs = (!from_apgrp) ? this.getOtherAPGroups(apg.value, wlanlist.value) : new Array();
var str = "";
for(var i=0;i<allapgs.length;i++) {
str += "<a onclick=\"SetupWizard.currPanelFunc.onSelApgroup('" + allapgs[i] + "')\" href='#'>" + allapgs[i] + "</a><br>";
}
if(str == "") {
return;
}
sharing.style.display = 'inline';
var sharinglist = document.getElementById('sharinglist');
$("#sharinglist").html(str);
}
this.updateBut = function(but, from_apgrp) {
SetupWizard.clearerrmsg();
var wlannode=SDModel.workflowNode.getElementsByTagName("wlans")[0];
var modified = false;
for(var k=0;k<wlannode.childNodes.length;k++) {
if(wlannode.childNodes[k].nodeType != 1) continue;
modified = true;
break;
}
this.updateSharing(from_apgrp);
SetupWizard.focustext();
return;
}
this.onSelWlan = function(elt) {
SetupWizard.clearerrmsg(document.getElementById("errormsg"));
var varapg = document.getElementById("apgrp_text");
var wlanlist = document.getElementById('wlanlist');
if(varapg.value == this.ALL_AP_GROUPS) {
var _wlan_val = (wlanlist) ? wlanlist.options[wlanlist.selectedIndex].value : "";
for(var q=0;q<_apgroups.length;q++) {
for(var i=0;i<_ssids[_apgroups[q]].rows.length;i++) {
var mssid = _ssids[_apgroups[q]].rows[i]['essid'];
if(mssid == _wlan_val) {
this.onSelApgroup(_apgroups[q]);
this.onSelWlan(_wlan_val);
return;
}
}
}
}
var wlanlist = document.getElementById('wlanlist');
if(elt != null) {
for(var i=0;i<wlanlist.options.length;i++) {
if(wlanlist.options[i].value == elt) {
wlanlist.selectedIndex = i;
break;
}
}
}
if(_ssids[varapg.value] && _ssids[varapg.value].rows.length > 0) {
for(var i=0;i<_ssids[varapg.value].rows.length;i++) {
var mssid = _ssids[varapg.value].rows[i]['essid'];
if(mssid == wlanlist.value && _ssids[varapg.value].rows[i]['conforming'] != null) {
var extra = " <br> <br> <b>REASON:</b> " + _ssids[varapg.value].rows[i]['conforming'];
var msgStr = "<b>" + wlanlist.value + "</b> has been modified such that it is no longer editable from this Wizard. "
+ extra +
".<br> <br> Use the full Configuration user interface to edit it. "
var headMsg = "Unable to Edit " + wlanlist.value
SetupWizard.openWarningPopup(msgStr, headMsg);
this.update_buttons_state(wlanlist.selectedIndex, true);
this.updateBut();
return;
}
}
}
for(var i=0;i<3;i++) {
var ssid = document.getElementById('ssidname' + i);
if(ssid) ssid.innerHTML = wlanlist.value;
}
this.update_buttons_state(wlanlist.selectedIndex);
this.updateBut();
var str = "Click the <b> Next </b> button to edit <span id='wlanname' style='color:2222cc'> " + wlanlist.value + "</span>";
$('#wlannameid').html(str);
}
this.getSsidList = function(apgs, allssids) {
if(apgs == null) return;
if(allssids == null) allssids = new Array();
var wlannode=SDModel.workflowNode.getElementsByTagName("wlans")[0];
var datamodel=new Array();
if(wlannode) {
datamodel=WebUtil.getChildNodes(wlannode);
}
var html = "<select onchange='SetupWizard.currPanelFunc.onSelWlan()' style='width: 100%;height: 110px;border:0;' size=10 id='wlanlist'>";
for(var q=0;q<apgs.length;q++) {
apgvals = apgs[q];
if(_ssids[apgvals]) {
for(var i=0;i<_ssids[apgvals].rows.length;i++) {
var mssid = _ssids[apgvals].rows[i]['essid'];
if(allssids[mssid] != null) continue;
var deleted = false;
for(var j=0;j<datamodel.length;j++) {
var basic = SetupWizard.getDataNode("basic", datamodel[j]);
var ssidname = SetupWizard.getDataValue("ssid", basic);
var apgrouplist = SetupWizard.getDataNode("apgroup", basic);
if(mssid.trim() == ssidname && datamodel[j].getAttribute("flag") == "delete") {
deleted = true;
break;
}
for(var k=0;k<apgrouplist.childNodes.length;k++) {
if(apgrouplist.childNodes[k].nodeType != 1) continue;
var apgroup = SetupWizard.getDataValue("grpname", apgrouplist.childNodes[k]);
if(apgroup == apgvals && ssidname == mssid.trim()) {
if(datamodel[j].getAttribute("flag") == "delete" || apgrouplist.childNodes[k].getAttribute("flag") == "delete") {
deleted = true;
break;
}
}
}
if(deleted) break;
}
if(deleted) continue;
var constyle = "";
if(_ssids[apgvals].rows[i]['conforming'] != null) {
constyle = "style='color:gray'";
}
var strSSID = WebUtil.parseESSIDwithSpaces(mssid);
html += "<option value='" + WebUtil.htmlText(mssid) + "' " + constyle + ">" + strSSID + "</option>";
allssids[mssid] = mssid;
}
}
var _ix=0, _ixr=0, _essid="", _grpname="", _wlans="", _grp_nd;
var _nd = SetupWizard.getDataNode("config_apgroup");
while(_grp_nd = SetupWizard.getRowData(_ix++, "apgroups", _nd)) {
if (_grp_nd.getAttribute("flag") == "add"){
_grpname = SetupWizard.getDataValue("grpname", _grp_nd);
if(_grpname != apgvals) continue;
_ixr = 0;
while(_wlans = SetupWizard.getRowDataValue(_ixr++, "wlans", _grp_nd)) {
_essid = _wlans["wlan_name"];
if (!allssids[_essid]) {
html += "<option value='" + WebUtil.htmlText(_essid) + "'>" + _essid + "</option>";
allssids[_essid] = _essid;
}
}
}
}
for(var i=0;i<datamodel.length;i++) {
var basic = SetupWizard.getDataNode("basic", datamodel[i]);
var ssidname = SetupWizard.getDataValue("essid", basic);
var apgrouplist = SetupWizard.getDataNode("apgroup", basic);
if(allssids[ssidname] != null) continue;
for(var k=0;k<apgrouplist.childNodes.length;k++) {
if(apgrouplist.childNodes[k].nodeType != 1) continue;
var apgroup = SetupWizard.getDataValue("grpname", apgrouplist.childNodes[k]);
if(apgroup == apgvals) {
if(datamodel[i].getAttribute("flag") == "add" || apgrouplist.childNodes[k].getAttribute("flag") == "add") {
if(apgrouplist.childNodes[k].getAttribute("flag") != 'delete'){
html += "<option value='" + ssidname + "'>" + WebUtil.parseESSIDwithSpaces(ssidname) + "</option>";
allssids[ssidname] = WebUtil.parseESSIDwithSpaces(ssidname);
}
}
}
}
}
}
html += "</select>";
return html;
}
this.update_buttons_state = function(wlan_ix, f_disable) {
if(wlan_ix == null || wlan_ix < 0) {
return;
}
var apgrp_list = document.getElementById("apgrp_text");
if(apgrp_list.selectedIndex == -1){
var wlanlist = document.getElementById('wlanlist');
var _wlan_val = (wlanlist) ? wlanlist.options[wlanlist.selectedIndex].value : "";
for(var q=0;q<_apgroups.length;q++) {
for(var i=0;i<_ssids[_apgroups[q]].rows.length;i++) {
var mssid = _ssids[_apgroups[q]].rows[i]['essid'];
if(mssid == _wlan_val) {
this.onSelApgroup(_apgroups[q]);
this.onSelWlan(_wlan_val);
return;
}
}
}
}
var apgrp_val = apgrp_list.options[apgrp_list.selectedIndex].value, butt_ids = [];
var ix=0, vm=null;
var butt_master={"but_new":false, "but_copy":false, "but_delete":false,
"but_copy2":false, "but_share":false};
var _wlan_list = document.getElementById("wlanlist");
var is_dflt_essid = (_wlan_list.options[wlan_ix].value == Util.dflt_ssid) ? true : false;
if(f_disable && f_disable == true) {
butt_master["but_new"] = true;
} else if(apgrp_val == this.ALL_AP_GROUPS) {
;
} else if(apgrp_val == SetupWizard.currentGroup) {
butt_master["but_new"] = true;
butt_master["but_copy"] = true;
butt_master["but_delete"] = true;
if(SetupWizard.deploy == 'default')
butt_master["but_share"] = true;
} else {
butt_master["but_copy2"] = true;
butt_master["but_share"] = !is_dflt_essid;
}
for(ix in butt_master) {
vm = document.getElementById(ix);
if(vm) {
vm.disabled = !(butt_master[ix])
vm.className = (butt_master[ix] ? "button" : "button_disabled");
}
}
}
this.show_buttons = function(same_apgroup) {
var str = "", vm = document.getElementById("button_container");
str = "<table><tbody><tr><td>";
if(same_apgroup) {
str += "<input type='button' id='but_new' class='button' value='New' onClick=\"Util.git[0]=this;Util.ShowPMessage('SetupWizard.currPanelFunc.onNew',0,'appendPX')\" />&nbsp;";
str += "<input type='button' id='but_copy' class='button_disabled' value='Copy' onClick=\"Util.git[0]=this;Util.ShowPMessage('SetupWizard.currPanelFunc.onClone',0,'appendPX')\" disabled />&nbsp;";
str += "<input type='button' id='but_delete' class='button_disabled' value='Delete' onClick=\"Util.git[0]=this;Util.ShowPMessage('SetupWizard.currPanelFunc.onDelete',0,'appendPX')\" disabled />";
} else {
str += "<input type='button' id='but_copy2' class='button_disabled' value='Copy' onClick=\"Util.git[0]=this;Util.ShowPMessage('SetupWizard.currPanelFunc.onClone',0,'appendPX')\" disabled />&nbsp;";
str += "<input type='button' id='but_share2' class='button_disabled' value='Share' onClick=\"Util.git[0]=this;Util.ShowPMessage('SetupWizard.currPanelFunc.onShare',0,'appendPX')\" disabled />";
}
str += "</td></tr></tbody></table>";
if(vm) {
vm.innerHTML = str;
}
}
this.onSelApgroup = function(elt) {
var str = "<span>  Select a WLAN to edit  </span>";
$('#wlannameid').html(str);
SetupWizard.clearerrmsg(document.getElementById("errormsg"));
var chg_grp = false;
var apg = document.getElementById("apgrp_text");
if(elt != null) {
for(var i=0;i<apg.options.length;i++) {
if(apg.options[i].value == elt) {
apg.selectedIndex = i;
break;
}
}
}
chg_grp=(SetupWizard.deploy == "remote")?(apg.value != SetupWizard.currentGroup):(apg.value == "ALL AP GROUPS");
if(chg_grp) {
this.show_buttons(false);
} else {
this.show_buttons(true);
}
this.updateBut(null, true);
var wlanlistdiv = document.getElementById('wlanlistdiv');
var aplbl = document.getElementById('apgroupname_lbl');
var aplbl2 = document.getElementById('apgroupname_lbl2');
if(apg.value == "default" && _ssids[apg.value].rows.length == 0) {
document.getElementById('WLAN_usage_share').innerHTML = (SetupWizard.deploy == 'remote')?"&nbsp;":"<input type='button' id='but_share' class='button_disabled' value=' Share ' onClick=\"Util.git[0]=this;Util.ShowPMessage('SetupWizard.currPanelFunc.onShare',0,'appendPX')\" disabled />";
}
if(apg.selectedIndex == 0 && apg.value == "ALL AP GROUPS") {
var apgs = _apgroups;
aplbl2.innerHTML = "All WLANs";
document.getElementById('WLAN_usage_share').innerHTML = (SetupWizard.deploy == 'remote')?"&nbsp;":"<input type='button' id='but_share' class='button_disabled' value=' Share ' onClick=\"Util.git[0]=this;Util.ShowPMessage('SetupWizard.currPanelFunc.onShare',0,'appendPX')\" disabled />";
} else {
var apgs = [apg.value];
if(apg.value.length > 10){
var apGroupVal = (apg.value).substring(0,10)+"...";
aplbl2.innerHTML = "WLANs for <span style='color:2222cc' title='" + apg.value + "'>" + apGroupVal + "</span>";
}
else
aplbl2.innerHTML = "WLANs for <span style='color:2222cc'>" + apg.value + "</span>";
}
$('#wlanlistdiv').html(this.getSsidList(apgs));
for(var i=0;;i++) {
var ssid = document.getElementById('apgroupname' + i);
if(!ssid) break;
ssid.innerHTML = apg.value;
}
this.addGrpDetails(apg.value);
if(SetupWizard.deploy != "remote")
SetupWizard.currentGroup = apg.value;
return;
}
this.addGrpDetails = function(grpName, wlanName) {
if(this.grpdata[grpName]) {
if(wlanName) {
if(this.grpdata[grpName][wlanName] == null) {
this.grpdata[grpName][wlanName] = wlanName;
}
}
} else {
this.grpdata[grpName] = [];
}
}
this.onShare = function(idx, val, type) {
SetupWizard.clearerrmsg(document.getElementById("errormsg"));
var wlan = document.getElementById('wlanlist');
var selapgroup = document.getElementById('apgrp_text');
if(type == 'set') {
var str = "<table class='popuptable'><tr><td>Share <span class='blutext'>";
str += wlan.value + "</span><br /> to this Group:</td></tr>";
str += "<tr style='height: 23px;'><td> <select id='onshare_apgrp'>  ";
for(var i=0;i<_apgroups.length;i++) {
str += "<option value='" + _apgroups[i] + "'"
if(_apgroups[i] == SetupWizard.currentGroup)
str += "selected";
str += ">" + _apgroups[i] + "</option>";
}
str += "</select>  </td> </tr> </table>";
return str;
} else {
var onshare_apgrp = document.getElementById('onshare_apgrp');
var allssids = new Array();
if(SetupWizard.deploy == 'default')
SetupWizard.currentGroup = onshare_apgrp.value;
var apgs = [onshare_apgrp.value];
this.getSsidList(apgs, allssids);
var cnt = 0; for (var i in allssids) cnt++;
if(cnt >= 16) {
SetupWizard.errmsg("Maximum number(16) of supported WLANs is reached in AP group " + SetupWizard.currentGroup);
return;
} else {
var grpnd = Util.getAPGroupNode(SetupWizard.currentGroup);
var wlannvp=null, _ix=0;
while(wlannvp = SetupWizard.getRowDataValue(_ix++, "wlans", grpnd)) {
if(wlannvp["wlan_name"] == wlan.value) {
SetupWizard.errmsg("WLAN "+wlan.value+" is already shared with Group "+SetupWizard.currentGroup,wlan);
return;
}
}
}
this.populateModel();
var wlanm = this.getInModel(selapgroup.value, wlan.value);
var basic = SetupWizard.getDataNode("basic", wlanm);
var apgrouplist = SetupWizard.getDataNode("apgroup", basic);
var nvp = new Array();
nvp["grpname"] =  onshare_apgrp.value;
SDModel.setRowDataValue(-1, "apgroup", nvp, basic, true);
var grpnd = SetupWizard.getDataNode("apgroups");
var node = grpnd.getElementsByTagName("grpname");
var curridx;
for (var i=0;i<node.length ; i++){
if(node[i].firstChild.nodeValue ==  onshare_apgrp.value) {
curridx =i;
break;
}
}
var apgrpnd = SetupWizard.getRowData(curridx, "apgroups");
SetupWizard.setRowDataValue(-1, "wlans", {"wlan_name":wlan.value}, apgrpnd);
this.onSelApgroup(SetupWizard.currentGroup);
this.onSelWlan(wlan.value);
this.addGrpDetails(onshare_apgrp.value, wlan.value);
Util.Kill();
}
}
this.getRowApGroupIdx = function(apgrpname) {
var idx=0, nvp=null;
while(nvp=SetupWizard.getRowDataValue(idx, "apgroups")) {
if(nvp["grpname"] == apgrpname) {
return idx;
}
idx++;
}
return -1;
}
this.getWlanBasicNodeByEssid = function(essid) {
var __wlan_node=null, idx=0;
while(__wlan_node = SetupWizard.getRowData(idx++, "wlans", SetupWizard.getDataNode("config_wlan"))) {
var __basic = SetupWizard.getDataNode("basic", __wlan_node);
var __essid = SetupWizard.getDataValue("ssid", __basic);
if(essid != __essid) continue;
return __wlan_node;
}
return null;
}
this.onClone = function(idx, val, type) {
SetupWizard.clearerrmsg();
var wlanlist = document.getElementById('wlanlist');
var selapgroup = document.getElementById('apgrp_text');
if(type == 'set') {
if(this.getInModel(selapgroup.value, wlanlist.value)!=null) {
Util.Kill();
var errMsg = "Unable to copy "+wlanlist.value+" because it will only actually be created when this wizard is completed.";
SetupWizard.openWarningPopup(errMsg)
return;
}
var str = "<table class='popuptable'>";
str += "<tr style='height: 5px;'><td> <p style='margin-left:5px;'> Name for New WLAN : </p> </td> </tr> ";
str += "<tr style='height: 23px;'><td><input id='onclone_ssid' value='Copy_of_" +
wlanlist.value + "' size='25' style='margin-left:5px;'></input></td></tr>";
str += "<tr style='height: 5px;'><td> <p style='margin-left:5px;'> Group for New WLAN : </p> </td> </tr> ";
str += "<tr style='height: 23px;'><td> <select id='onclone_apgrp'>  ";
for(var i=0;i<_apgroups.length;i++) {
str += "<option value='" + _apgroups[i] + "'"
if(_apgroups[i] == SetupWizard.currentGroup)
str += "selected";
str += ">" + _apgroups[i] + "</option>";
}
str += "</select>  </td> </tr> </table>";
return str;
} else {
var onclone_apgrp = document.getElementById('onclone_apgrp');
var onclode_apgrp_val = onclone_apgrp.options[onclone_apgrp.selectedIndex].value;
if(SetupWizard.deploy == 'default')
SetupWizard.currentGroup = onclode_apgrp_val;
var ssid = document.getElementById('onclone_ssid');
var allssids = new Array();
var apgs = [SetupWizard.currentGroup];
this.getSsidList(apgs, allssids);
var cnt = 0; for (var i in allssids) cnt++;
if(cnt >= 16) {
SetupWizard.errmsg("Maximum number(16) of supported WLANs is reached in AP group " + SetupWizard.currentGroup, ssid);
return;
}
if(ssid.value.length > 32) {
SetupWizard.errmsg("SSID name cannot exceed 32 characters.",ssid);
return;
}
for(var i=0;i<_ssids[SetupWizard.currentGroup].rows.length;i++) {
var mssid = _ssids[SetupWizard.currentGroup].rows[i]['essid'];
if(ssid.value.toLowerCase() == mssid.toLowerCase()) {
SetupWizard.errmsg("SSID with the same name already exists.", ssid);
return;
}
}
var _gkey="";
for(_gkey in this.grpdata) {
if(this.grpdata[_gkey] && this.grpdata[_gkey][ssid.value]) {
SetupWizard.errmsg("SSID with the same name already exists in AP group (" + _gkey + ").",ssid);
return false;
}
}
if(this.getInModel(selapgroup.value, wlanlist.value)!=null) {
SetupWizard.errmsg("SSID being copied is currently being modified or created in the buffer.", ssid);
return;
}
var cpwlanname = this.populateModel(selapgroup.value, wlanlist.value, true, {"fl":true, "nm":ssid.value});
var apgroupindex = this.getRowApGroupIdx(SetupWizard.currentGroup);
var apgroupnd = SetupWizard.getRowData(apgroupindex, "apgroups");
var wlannd = this.getWlanBasicNodeByEssid(cpwlanname);
var __basic_node = SetupWizard.getDataNode("basic", wlannd);
SetupWizard.setRowDataValue(-1, "apgroup", {"grpname":SetupWizard.currentGroup}, __basic_node);
SDModel.setRowDataValue(-1, "wlans", {"wlan_name":cpwlanname}, apgroupnd, true);
this.onSelApgroup(SetupWizard.currentGroup);
this.onSelWlan(ssid.value);
this.addGrpDetails(SetupWizard.currentGroup, ssid.value);
Util.Kill();
}
}
this.onRemove = function(idx, val, type) {
SetupWizard.clearerrmsg();
var wlan = document.getElementById('wlanlist');
var selapgroup = document.getElementById('apgrp_text');
var sharing = document.getElementById('sharing');
if(sharing.style.display == 'none') {
Util.Kill();
alert(wlan.value + " is not shared with other AP groups. Use delete instead to completely delete the WLAN.");
return;
}
if(type == 'set') {
var str = "<table class='popuptable'>" +
"<tr><td>OK to Remove " + wlan.value + "<br>from AP Group " + selapgroup.value + "</tr></td>" +
"<tr height=30px valign=bottom><td>It will remain in the other<br>AP Groups as shown above.</tr></td>"
str += "</td></tr>";
str += "</table>";
return str;
} else {
if(this.getInModel(selapgroup.value, wlan.value)==null) {
this.populateModel();
}
var wlanm = this.getInModel(selapgroup.value, wlan.value);
var basic = SetupWizard.getDataNode("basic", wlanm);
var apgrouplist = SetupWizard.getDataNode("apgroup", basic);
for(var k=0;k<apgrouplist.childNodes.length;k++) {
if(apgrouplist.childNodes[k].nodeType != 1) continue;
var apgroup = SetupWizard.getDataValue("grpname", apgrouplist.childNodes[k]);
if(selapgroup.value == apgroup) {
if(apgrouplist.childNodes[k].getAttribute("flag") == "add") {
SetupWizard.removeRowData(k, "apgroup", basic);
} else {
apgrouplist.childNodes[k].setAttribute("flag", "delete");
}
break;
}
}
this.onSelApgroup();
Util.Kill();
}
}
this.onNew = function(idx, val, type) {
SetupWizard.clearerrmsg(document.getElementById("errormsg"));
if(type == "set") {
var str = "<table class='popuptable'>";
str += "<tr><td>Create new WLAN named:</td></tr>";
str += "<tr><td><input type='text' name='_new_essid' value='"+this.New_WLAN+"' ";
str += "style='margin-left:0px' /></td></tr>";
str += "</table>";
return str;
} else {
var ssid = document.getElementsByName("_new_essid")[0];
var matchexp = new RegExp(/\ /g), ssidflag = true;
var wlanlist = document.getElementById('wlanlist');
var val = ssid.value;
var trimstr = JsspCore.trim(val);
if(trimstr=="") {
SetupWizard.errmsg("Please enter a valid SSID Name.",ssid);
ssid.select();
return false;
}
if (trimstr==null || trimstr.length!=val.length) {
if (!confirm("The SSID string you entered contains leading or trailing spaces. Do you want to proceed?")) {
ssid.select();
return false;
}
}
if(ssid.value.match(new RegExp(/[+\"$&`<>?']+/))) {
SetupWizard.errmsg("The following characters are not allowed +\"$&`<>?' in the SSID name", ssid);
ssid.select();
return;
}
if(ssid.value.length > 32) {
SetupWizard.errmsg("SSID cannot exceed 32 characters.",ssid);
ssid.select();
return;
}
if(wlanlist.options.length>=16) {
SetupWizard.errmsg("Maximum number (16) of WLANs is reached.",ssid);
return false;
}
for(var i=0;i<wlanlist.options.length;i++) {
if(wlanlist.options[i].value.toLowerCase() == ssid.value.toLowerCase()) {
SetupWizard.errmsg("SSID with the same name already exists.",ssid);
ssid.select();
return false;
}
}
var apgrp = document.getElementById('apgrp_text');
var wlanm = this.getInModel(apgrp.value, ssid.value);
if(wlanm != null) {
SetupWizard.errmsg("SSID with the same name belonging to the same AP group is currently being deleted. Finish or cancel the wizard to re-add the deleted WLAN.",ssid);
return false;
}
for(var i=0;i<_apgroups.length;i++) {
for(var j=0;j<_ssids[_apgroups[i]].rows.length;j++) {
var mssid = _ssids[_apgroups[i]].rows[j]['essid'];
if(mssid.toLowerCase() == ssid.value.toLowerCase()) {
SetupWizard.errmsg("SSID with the same name already exists in AP group (" + _apgroups[i] + ").",ssid);
return false;
}
}
}
var _gkey="";
for(_gkey in this.grpdata) {
if(this.grpdata[_gkey] && this.grpdata[_gkey][ssid.value]) {
SetupWizard.errmsg("SSID with the same name already exists in AP group (" + _gkey + ").",ssid);
return false;
}
}
if(SetupWizard.deploy != "remote")
this.updatenewapgrp();
this.populateModel(SetupWizard.currentGroup, ssid.value, true);
var wlanm = this.getInModel(SetupWizard.currentGroup, ssid.value, true);
SetupWizard.setRowDataValue(-1, "wlans", {"wlan_name":ssid.value.trim()}, Util.getAPGroupNode(SetupWizard.currentGroup));
this.onSelApgroup(SetupWizard.currentGroup);
this.onSelWlan(ssid.value);
this.newWlanInProgress = true;
this.addGrpDetails(SetupWizard.currentGroup, ssid.value);
Util.Kill();
}
}
this.onDelete = function(idx, val, type) {
SetupWizard.clearerrmsg();
var wlan = document.getElementById('wlanlist');
var selapgroup = document.getElementById('apgrp_text');
var sharing_vm = document.getElementById("sharing");
if(type == 'set') {
var str = "<table class='popuptable'>";
if(sharing_vm.style.display != "none") {
str += "<tr><td width='150px'>OK to remove <span class='blutext'>"+wlan.value;
str += "</span><br />from Group <span class='blutext'>"+SetupWizard.currentGroup;
str += "</span>?<br /><br />";
str += "<span> It will remain in the other Groups as shown above. </span>";
} else {
str += "<tr><td>OK to delete the WLAN<br><span class='blutext'>" +
wlan.value + "</span>?</tr></td>";
}
str += "</table>";
return str;
} else {
if(this.grpdata[selapgroup.value]) {
if(this.grpdata[selapgroup.value][wlan.value]) {
delete this.grpdata[selapgroup.value][wlan.value];
}
}
if(sharing_vm.style.display != "none") {
if(this.getInModel(selapgroup.value, wlan.value)==null) {
this.populateModel();
}
var wlanm = this.getInModel(selapgroup.value, wlan.value);
var basic = SetupWizard.getDataNode("basic", wlanm);
var apgrpm = null, apgrouplist = SetupWizard.getDataNode("apgroup", basic);
for(var k=0;k<apgrouplist.childNodes.length;k++) {
if(apgrouplist.childNodes[k].nodeType != 1) continue;
var apgroup = SetupWizard.getDataValue("grpname", apgrouplist.childNodes[k]);
if(selapgroup.value == apgroup) {
if(apgrouplist.childNodes[k].getAttribute("flag") == "add") {
SetupWizard.removeRowData(k, "apgroup", basic);
} else {
apgrouplist.childNodes[k].setAttribute("flag", "delete");
}
break;
}
}
this.rmAPgroup_Wlan_assoc(selapgroup.value, wlanm);
} else {
var incwlan = this.getInModel(selapgroup.value, wlan.value);
if(incwlan != null) {
var wlannode=SDModel.workflowNode.getElementsByTagName("wlans")[0];
wlannode.removeChild(incwlan);
}
SetupWizard.clearSummary();
this.populateModel();
var wlanm = this.getInModel(selapgroup.value, wlan.value);
this.rmAPgroup_Wlan_assoc(selapgroup.value, wlanm);
if(wlanm.getAttribute("flag") == "add") {
var wlannode=SDModel.workflowNode.getElementsByTagName("wlans")[0];
wlannode.removeChild(wlanm);
} else {
wlanm.setAttribute("flag", "delete");
}
}
this.onSelApgroup();
Util.Kill();
}
}
this.add_APgroup_wlan_assoc = function(grpname, ssid) {
var grp_nd=null, grp_wlan=null, ix=0, nd=null, found=false;
grp_nd = Util.getAPGroupNode(grpname);
while(nd = SetupWizard.getRowData(ix++, "wlans", grp_nd)) {
grp_wlan = SetupWizard.getDataValue("wlan_name", nd);
if(grp_wlan == ssid) {
found = true;
break;
}
}
if(!found) {
SetupWizard.setRowDataValue(-1, "wlans", {"wlan_name":ssid}, grp_nd);
}
}
this.rmAPgroup_Wlan_assoc = function(grpname, wlan_nd) {
var essid="", grp_wlan="", grp_nd=null, ix=0, nvp=null;
essid = SetupWizard.getDataValue("ssid", wlan_nd);
grp_nd = Util.getAPGroupNode(grpname);
while(nvp = SetupWizard.getRowData(ix, "wlans", grp_nd)) {
grp_wlan = SetupWizard.getDataValue("wlan_name", nvp);
if(grp_wlan == essid) {
if(nvp.getAttribute("flag") == "add") {
if(SDModel.removeRowData(ix, "wlans", grp_nd) == null) {
SetupWizard.errmsg("internal error while deleting row node");
}
} else {
nvp.setAttribute("flag", "delete");
}
break;
}
ix++;
}
}
this.validate = function(){
var wlanlist = document.getElementById('wlanlist');
var apgrp_text = document.getElementById("apgrp_text");
if(!apgrp_text) {
SetupWizard.errmsg("Please select an AP Group.");
return false;
}else if (apgrp_text.value != SetupWizard.currentGroup && SetupWizard.deploy == "remote") {
SetupWizard.errmsg("Select a WLAN in group <i>"+SetupWizard.currentGroup+"</i> and click <i>Next</i> to edit that WLAN");
return false;
}
if(wlanlist.selectedIndex == -1) {
SetupWizard.errmsg("Please select a WLAN.");
return false;
}else if (wlanlist.options[wlanlist.selectedIndex].style.color  == 'gray'){
SetupWizard.errmsg("Select an editable WLAN in group <i>"+SetupWizard.currentGroup+"</i> and click <i>Next</i> to edit that WLAN");
return false;
}
if(!SetupWizard.validateWarnPopup()) {
return false;
}
return true;
}
this.getAllAPgroupObj = function() {
var __grp_nd=null, __wlan_nd=null, ix=0, ixr=0;
var __grpname="", __essid="", grpObj={};
while(__grp_nd = SetupWizard.getRowData(ix++, "apgroups")) {
__grpname = SetupWizard.getDataValue("grpname", __grp_nd);
grpObj[__grpname] = {};
ixr=0;
while(__wlan_nd = SetupWizard.getRowData(ixr, "wlans", __grp_nd)) {
__essid = SetupWizard.getDataValue("wlan_name", __wlan_nd);
grpObj[__grpname][("essid"+ixr)] = __essid;
ixr++;
}
}
return grpObj;
}
this.getAllAssocAPgroupByEssid = function(ssid, o) {
var grpkey="", wlankey="", ro=new Array();
for(grpkey in o) {
for(wlankey in o[grpkey]) {
if(o[grpkey][wlankey] == ssid) {
ro.push(grpkey);
}
}
}
return ro;
}
this.summary = function(pWlan){
var wlan=(pWlan)?pWlan:SetupWizard.getRowData(SetupWizard.currRowIndex, "wlans");
if (wlan) {
var APgroup_obj = this.getAllAPgroupObj();
var basic = SetupWizard.getDataNode("basic", wlan);
var ssid = SetupWizard.getDataValue("ssid", basic);
var aplen=0, apstr="", apgrps = this.getAllAssocAPgroupByEssid(ssid, APgroup_obj);
for(var i=0; i<apgrps.length; i++) {
if(aplen + apgrps[i].length > 30) {
apstr += "<br>&nbsp;&nbsp;&nbsp;";
aplen = 0;
}
if(apstr == "" || aplen == 0) {
apstr += apgrps[i];
} else {
apstr += ",";
aplen++;
}
}
var apgrouplist = SetupWizard.getDataNode("apgroup", basic);
var apstr = "";
var apgroups = WebUtil.getChildNodes(apgrouplist);
var aplen = 7;
for(var k=0;k<apgroups.length;k++) {
if(apgroups[k].getAttribute("flag") != "delete") {
var name = SetupWizard.getDataValue("grpname", apgroups[k]);
if(aplen + name.length > 30) {
apstr += "<br>&nbsp;&nbsp;&nbsp;";
aplen = 0;
}
if(apstr == "" || aplen == 0) {
apstr += name;
} else {
apstr += "," + name;
aplen++;
}
aplen += name.length;
}
}
var str ="APGroup: " + apstr +"<br>";
var strSSID = WebUtil.parseESSIDwithSpaces(ssid);
str += "SSID: " + strSSID.replace(/<[^>]+>/ig,"");
return str;
}
return "";
}
this.getInModel = function(apgrp, mssid, returnindex) {
var wlannode=SDModel.workflowNode.getElementsByTagName("wlans")[0];
var datamodel=new Array();
if(wlannode) {
datamodel=WebUtil.getChildNodes(wlannode);
}
for(var j=0;j<datamodel.length;j++) {
var basic = SetupWizard.getDataNode("basic", datamodel[j]);
var ssidname = SetupWizard.getDataValue("ssid", basic);
var apgrouplist = SetupWizard.getDataNode("apgroup", basic);
var mssidTrim = mssid.trim();
if(ssidname.toLowerCase() != mssidTrim.toLowerCase()) continue;
for(var k=0;k<apgrouplist.childNodes.length;k++) {
if(apgrouplist.childNodes[k].nodeType != 1) continue;
var apgroup = SetupWizard.getDataValue("grpname", apgrouplist.childNodes[k]);
if(apgroup == apgrp) {
if(returnindex) {
return j;
} else {
return datamodel[j];
}
}
}
}
if(returnindex) {
return -1;
} else {
return null;
}
}
this.verifyCP = function(cpnode, oldDetail) {
var srvgrp = SetupWizard.getDataValue("srvgrp", cpnode);
var cpname = SetupWizard.getDataValue("name", cpnode);
var cptheme = SetupWizard.getDataValue("theme", cpnode);
if(cptheme != "1" && cptheme != "3") {
return "Captive portal theme " + cptheme + " is not supported.";
}
if(srvgrp == "N/A" || srvgrp.toLowerCase() == "default") {
return null;
}
for(var k=0;k<_apgroups.length;k++) {
var dssid = _ssids[_apgroups[k]];
for(var j=0;j<dssid.rows.length;j++) {
var ssidetail = dssid.rows[j];
if(ssidetail['essid'] == oldDetail['essid']) {
continue;
}
var dcpnode = this.findCP(ssidetail);
if(dcpnode == null) continue;
var dcpname = SetupWizard.getDataValue("name", dcpnode);
if(dcpname == cpname) {
return "Captive portal profile (" + dcpname + ") is also referenced by another WLAN (" + ssidetail["essid"] + ")";
}
var dsrvgrp = SetupWizard.getDataValue("srvgrp", dcpnode);
if((srvgrp!="") && (dsrvgrp == srvgrp)) {
return "Server group (" + srvgrp + ") is referenced by another WLAN (" + ssidetail["essid"] + ") captive portal profile ";
}
if(ssidetail["dot1x_server_group"] == srvgrp) {
return "Server group (" + srvgrp + ") is referenced by another WLAN (" + ssidetail["essid"] + ") dot1x server group ";
}
}
}
return null;
}
this.populateOldAuthSrvCode = function(t, et, iet, nd, srvgrp_name, cl, sec) {
var setflag = null, code = 0;
if(t == "Enabled") {
code += 1;
}
if(et == "eap-peap") {
code += 2;
}
if(iet == "eap-mschapv2") {
code += 4;
} else if(iet == "eap-gtc") {
code += 8;
}
if(sec != null && nd.parentNode.tagName == "row" && code == 0 &&
nd.parentNode.parentNode.tagName == "wlans") {
var auth_encrypt = null, int_guest = null, cp_en = null, encrypt = null;
int_guest = SetupWizard.getDataValue("type",
SetupWizard.getDataNode("internal_guest", nd.parentNode));
auth_encrypt = SetupWizard.getDataValue("authentication",
SetupWizard.getDataNode("authentication_encryption", nd.parentNode));
encrypt = SetupWizard.getDataValue("encryption",
SetupWizard.getDataNode("authentication_encryption", nd.parentNode));
cp_en = SetupWizard.getDataValue("enable",
SetupWizard.getDataNode("captive_portal", nd.parentNode));
switch(auth_encrypt) {
case "wpa2-psk":
case "wpa-psk":
case "static-wep":
if(eval(cp_en) == true) {
code = 100;
} else if(srvgrp_name != "N/A" && srvgrp_name != "default") {
code = 101;
}
break;
default:
if(encrypt == "opensystem" && (eval(cp_en)) == true) {
code = 100;
} else {
code = 101;
}
break;
}
}
if(cl && cl == true) {
code = 0;
}
SetupWizard.setDataValue("o_authsrv_code", code, nd,false);
return "";
}
this.getGrpReferences = function(init) {
if(init) {
this.grpdata = [];
}
var _cfg_apgrp = SetupWizard.getDataNode("config_apgroup");
var _wlans = [], _gix = 0, _wn="", _wnix = 0, _gtmp=null, _wtmp=[], _tmp="";
while(_gtmp = SetupWizard.getRowData(_gix++, "apgroups", _cfg_apgrp)) {
_wnix = 0, _wtmp=[];
_tmp = SetupWizard.getDataValue("grpname", _gtmp);
if(this.grpdata[_tmp] == null) {
this.grpdata[_tmp] = [];
}
while(_wtmp = SetupWizard.getRowDataValue(_wnix++, "wlans", _gtmp)) {
if(this.grpdata[_tmp][_wtmp["wlan_name"]] == null) {
this.grpdata[_tmp][_wtmp["wlan_name"]] = _wtmp["wlan_name"];
}
}
}
}
this.getCpReferences = function(init) {
if(init) {
this.cprole = [];
this.cpdata = [];
}
var droles = SDModel.workflowNode.getElementsByTagName("roles")[0];
var i=0, cpProf = SetupWizard.getDataSrcNode("cp_profiles");
for(i=0; i<droles.childNodes.length; i++) {
if(droles.childNodes[i].nodeType == 1) {
var rolename = SetupWizard.getDataValue("role_name", droles.childNodes[i]);
var cprofile = SetupWizard.getDataValue("cp_profile", droles.childNodes[i]);
this.cprole[rolename] = {"rolename":rolename, "cpprof":cprofile};
}
}
for(i=0; i<cpProf.childNodes.length; i++) {
if(cpProf.childNodes[i].nodeType == 1) {
var name = SetupWizard.getDataValue("name", cpProf.childNodes[i]);
this.cpdata[name] = {"name":name, "nd":cpProf.childNodes[i]};
}
}
}
this.getSrvGroups = function(init) {
if(init) {
this.srvgrp   = [];
this.rad_srv  = [];
this.ldap_srv = [];
}
var i=0, srvGrpDoc = SetupWizard.getDataSrcNode("srvgroups");
for(i=0; i<srvGrpDoc.childNodes.length; i++) {
if(srvGrpDoc.childNodes[i].nodeType == 1) {
var dname = "", authsrv = "", j = 0;
dname = SetupWizard.getDataValue("name", srvGrpDoc.childNodes[i]);
authsrv = SetupWizard.getDataNode("authsrvs", srvGrpDoc.childNodes[i]);
this.srvgrp[dname] = {"name":dname, "assoc":[], "nd":srvGrpDoc.childNodes[i]};
for(j=0; j<authsrv.childNodes.length; j++) {
if(authsrv.childNodes[j].nodeType == 1) {
var sname = SetupWizard.getDataValue("sname", authsrv.childNodes[j]);
var stype = SetupWizard.getDataValue("stype", authsrv.childNodes[j]);
this.srvgrp[dname]["assoc"].push({"sname":sname, "stype":stype});
}
}
}
}
var authsrvs=SDModel.workflowNode.getElementsByTagName("auth_rad_servers")[0];
for(i=0; i<authsrvs.childNodes.length; i++) {
if(authsrvs.childNodes[i].nodeType == 1) {
var srvname = SetupWizard.getDataValue("name", authsrvs.childNodes[i]);
this.rad_srv[srvname] = true;
}
}
var authsrvs=SDModel.workflowNode.getElementsByTagName("auth_ldap_servers")[0];
for(i=0; i<authsrvs.childNodes.length; i++) {
if(authsrvs.childNodes[i].nodeType == 1) {
var srvname = SetupWizard.getDataValue("name", authsrvs.childNodes[i]);
this.ldap_srv[srvname] = true;
}
}
}
this.populateAuthInfo = function(is_pop_mod, oldDetail, srvgrp, authServerNode, clwlan) {
var termination = oldDetail["termination_mode"];
var _t_et  = oldDetail["termination_eaptype"];
var _t_iet = oldDetail["termination_innereaptype"];
var o_authsrv = "";
if(srvgrp != "N/A" && srvgrp.toLowerCase() != "default") {
for(var k=0;k<_apgroups.length;k++) {
var dssid = _ssids[_apgroups[k]];
for(var j=0;j<dssid.rows.length;j++) {
var ssidetail = dssid.rows[j];
if(oldDetail["virtual_ap"] == ssidetail["virtual_ap"]) continue;
if(ssidetail["dot1x_server_group"] == srvgrp) {
return "Server group (" + srvgrp + ") is referenced by another WLAN (" + ssidetail["essid"] + ") Dot1x server group ";
}
var dcpnode = this.findCP(ssidetail);
if(dcpnode == null) continue;
var dsrvgrp = SetupWizard.getDataValue("srvgrp", dcpnode);
if((srvgrp!="") && (dsrvgrp == srvgrp)) {
return "Server group (" + srvgrp + ") is referenced by another WLAN (" + ssidetail["essid"] + ") Captive portal profile ";
}
}
}
}
if(is_pop_mod &&
(o_authsrv = this.populateOldAuthSrvCode(termination, _t_et, _t_iet, authServerNode,
srvgrp, clwlan, true)) != "") {
return o_authsrv;
}
if(termination == "Enabled") {
if((_t_et.split(" ")).length > 1) {
return "Configured EAP-Type is not supported";
} else if((_t_iet.split(" ")).length > 1) {
return "Configured Inner-EAP-Type is not supported";
} else if(_t_et == "eap-tls") {
return "EAP-Type eap-tls is not supported";
}
if(srvgrp != "N/A") {
var i=0, is_internal=false, is_ldap=false;
if(this.srvgrp[srvgrp]) {
if(this.srvgrp[srvgrp]["assoc"] && this.srvgrp[srvgrp]["assoc"].length == 0) {
return "No Auth. server is associated to the WLAN";
}
for(i=0; i<this.srvgrp[srvgrp]["assoc"].length; i++) {
var wnd = this.srvgrp[srvgrp]["assoc"][i];
if(is_pop_mod) {
var drow = SetupWizard.setRowDataValue(
-1,
"servers",
{
"position":(i+1),
"name":wnd["sname"],
"server_type":wnd["stype"]
},
authServerNode,
clwlan
);
drow.setAttribute("original", "true");
}
if(wnd["sname"].toLowerCase() == "internal") {
is_internal = true;
if(is_pop_mod) {
SetupWizard.setDataValue("is_internal_auth", "true",
authServerNode, false);
}
}
if(wnd["stype"].toLowerCase() == "ldap") {
is_ldap = true;
}
}
if(is_pop_mod && clwlan) {
Util.setAuthsrvCode(authServerNode, clwlan);
}
}
}
} else {
if(srvgrp == "N/A") {
return "Required server group not assigned."
}
if(this.srvgrp[srvgrp]) {
if(this.srvgrp[srvgrp]["assoc"] && this.srvgrp[srvgrp]["assoc"].length == 0) {
return "No Auth. server is associated to the WLAN";
}
for(i=0; i<this.srvgrp[srvgrp]["assoc"].length; i++) {
var isfound=false, wnd = this.srvgrp[srvgrp]["assoc"][i];
var sname = wnd["sname"], stype = wnd["stype"];
if(wnd["stype"].toLowerCase() == "ldap") {
isfound = (this.ldap_srv[sname] == true);
} else if(wnd["stype"].toLowerCase() == "radius") {
isfound = (this.rad_srv[sname] == true);
}
if(!isfound) {
if(oldDetail["dot1x_server_group"] == srvgrp) {
return "Dot1x "+stype.toLowerCase()+" server " + sname + " couldn't be found in list of "+stype.toLowerCase()+" type servers.";
} else {
if(sname.toLowerCase() == "internal") {
if(is_pop_mod) {
SetupWizard.setDataValue("is_internal_auth", "true", authServerNode, false);
var nvp = new Array();
nvp["name"] = "Internal";
nvp["server_type"]= "internal";
var drow = SDModel.setRowDataValue(-1, "servers", nvp, authServerNode, clwlan);
drow.setAttribute("original", "true");
}
} else {
return "Captive Portal "+stype.toLowerCase()+" server " + sname + " couldn't be found in list of "+stype.toLowerCase()+" type servers.";
}
}
}
if(is_pop_mod && sname.toLowerCase() != "internal") {
var nvp = new Array();
nvp["position"] = (i+1);
nvp["name"] = sname;
nvp["server_type"]= (stype)?stype.toLowerCase():'radius';
var drow = SDModel.setRowDataValue(-1, "servers", nvp, authServerNode, clwlan);
drow.setAttribute("original", "true");
}
}
if(is_pop_mod && clwlan) {
Util.setAuthsrvCode(authServerNode, clwlan);
}
}
if(is_pop_mod) {
SetupWizard.setDataValue("is_internal_auth", "false", authServerNode, false);
}
}
return null;
}
this.populateCPInfo = function(cpnode, cp_node) {
SetupWizard.setDataValue("enable", "true", cp_node, false);
var capflag = SetupWizard.getDataNode("enable", cp_node);
capflag.setAttribute("original", "true");
var lpage = SetupWizard.getDataValue("lpage", cpnode);
var wpage = SetupWizard.getDataValue("wpage", cpnode);
if(lpage == "/auth/index.html" && wpage == "/auth/welcome.html") {
SetupWizard.setDataValue("cptype", "template", cp_node, false);
var templatenode = SetupWizard.getDataNode("template", cp_node);
var pagedesign = SetupWizard.getDataNode("pagedesign", templatenode);
var logo = SetupWizard.getDataValue("logo", cpnode);
var bg = SetupWizard.getDataValue("bg", cpnode);
var color = SetupWizard.getDataValue("color", cpnode);
if(color && color.charAt(0) == "#") {
color = color.substring(1);
}
var ptext = SetupWizard.getDataValue("ptxt", cpnode);
var wtext = SetupWizard.getDataValue("ltxt", cpnode);
if(logo != null && logo != "" && !logo.match(new RegExp(/.*logo.gif$/))) {
SetupWizard.setDataValue("logo", logo, pagedesign, false);
}
if(bg != null && bg != "") {
SetupWizard.setDataValue("background", "customimage", pagedesign, false);
} else if(color != "000" && color != "") {
SetupWizard.setDataValue("background", "customcolor", pagedesign, false);
} else {
SetupWizard.setDataValue("background", "defaultimage1", pagedesign, false);
}
SetupWizard.setDataValue("image", bg, pagedesign, false);
SetupWizard.setDataValue("bgcolor", color, pagedesign, false);
SetupWizard.setDataValue("welcometext", wtext, templatenode, false);
SetupWizard.setDataValue("policytext", ptext, templatenode, false);
} else {
SetupWizard.setDataValue("cptype", "custom", cp_node, false);
var customnode = SetupWizard.getDataNode("customhtml", cp_node);
SetupWizard.setDataValue("loginpage", lpage, customnode, false);
SetupWizard.setDataValue("welcomepage", wpage, customnode, false);
}
}
this.findCP = function(oldDetail) {
var userrole = oldDetail["default_user_role"];
if(this.cprole[userrole]) {
var c_cpprof  =this.cprole[userrole]["cpprof"];
if((c_cpprof.length > 0 && c_cpprof != "undefined" && c_cpprof != "default") &&
this.cpdata[c_cpprof]) {
return this.cpdata[c_cpprof]["nd"];
}
}
return null;
}
this.cloneInitialRole = function(srcrole, destrole, for_cloning) {
if(for_cloning == false ||
SetupWizard.isLicInstalled("Policy Enforcement Firewall") == false) {
return false;
}
var _rnd=null, _rix=0, _nrnd=null;
while(_rnd = SetupWizard.getRowData(_rix++, "roles",
SetupWizard.getDataNode("config_cmn"))) {
if(SetupWizard.getDataValue("role_name", _rnd) == srcrole) {
_nrnd = _rnd.cloneNode(true);
SetupWizard.setDataValue("role_name",
destrole,
_nrnd);
SetupWizard.addRowNode("roles", _nrnd);
break;
}
}
return true;
}
this.populateModel = function(in_apgroup, in_ssid, in_create, cloneprof) {
var clwlan = (cloneprof != null) ? cloneprof["fl"] : false;
if(_initstart == false) {
this.Populate_ssids();
}
var mssid;
var apgrp;
var is_pop_model = true;
if(in_apgroup==null && in_ssid==null) {
mssid = document.getElementById('wlanlist').value.trim();
apgrp = document.getElementById('apgrp_text');
apgrp = apgrp.value;
} else {
if(in_create == true) {
is_pop_model = true;
} else {
is_pop_model = false;
}
apgrp = in_apgroup;
mssid = in_ssid.trim();
}
if(this.getInModel(apgrp, mssid) != null) {
return null;
}
if(WebUtil.parseESSIDwithSpaces(mssid,true).match(new RegExp(/[+\"$&`<>?']+/))) {
return "The following characters are not supported +\"$&`<>?' in the SSID name";
}
var nvp=new Array();
nvp["ssid"]=(clwlan == true) ? cloneprof["nm"].trim() : mssid;
if(document.getElementById('wlanlist') && !in_ssid && document.getElementById('wlanlist').value.trim() == mssid) {
nvp["essid"]= (clwlan == true) ? cloneprof["nm"] : document.getElementById('wlanlist').value;
} else {
nvp["essid"]= (clwlan == true) ? cloneprof["nm"] : in_ssid;
}
var oldDetail = null;
for(var i=0;i<_ssids[apgrp].rows.length;i++) {
var ssidetail = _ssids[apgrp].rows[i];
var smssid = ssidetail["essid"];
if(smssid.trim() == mssid) {
oldDetail = ssidetail;
if(oldDetail["vap_rf_band"] == "g") {
nvp["radiotype"] = "b/g";
} else if(oldDetail["vap_rf_band"] == "a" | oldDetail["vap_rf_band"] == "all") {
nvp["radiotype"] = oldDetail["vap_rf_band"];
} else {
nvp["radiotype"] = "all";
return "Invalid radio type";
}
if(oldDetail["vap_rf_band"] != "all" && oldDetail['ssid_ht_enable'] == "Enabled" && oldDetail['ssid_vht_enable'] != "Enabled") {
nvp["radiotype"] += " + n";
}
if(oldDetail["vap_rf_band"] != "all" && oldDetail['ssid_vht_enable'] == "Enabled") {
nvp["radiotype"] += " + ac";
}
nvp["supported_bands"] = oldDetail["vap_rf_band"];
if(clwlan == true) {
nvp["wlan_vlan"] = (oldDetail["vlan"] == "N/A")?"":oldDetail["vlan"];
} else {
nvp["wlan_vlan"] = oldDetail["vlan"];
}
var beaconrate = CommandBuilder.execCmdReturnResult("show wlan ssid-profile "+"'"+oldDetail.ssid_prof+"'"),
nodeLen = beaconrate[1].childNodes[0].childNodes.length,
beaconRateLabel = "",
beaconRateVal = "",
beaconAValue = "",
beaconBValue = "";
for(var n = 0; n < nodeLen; n++) {
var firstChildNodeOfIndex1 = beaconrate && beaconrate[1].childNodes[0].childNodes[n].childNodes[1].firstChild,
firstChildNodeOfIndex0 = beaconrate && beaconrate[1].childNodes[0].childNodes[n].childNodes[0].firstChild;
if(beaconrate && firstChildNodeOfIndex0 != null){
beaconRateLabel = firstChildNodeOfIndex0.nodeValue.toLowerCase();
}
if(beaconrate && firstChildNodeOfIndex1 != null) {
beaconRateVal = firstChildNodeOfIndex1.nodeValue;
}
if(beaconRateLabel == "802.11g beacon rate") {
beaconBValue = beaconRateVal;
}
if(beaconRateLabel == "802.11a beacon rate" ) {
beaconAValue = beaconRateVal;
}
}
if(beaconBValue == 12 && beaconAValue == 12) {
nvp["rate_selection"] = "highperformance";
} else {
nvp["rate_selection"] =  "compatibility" ;
}
nvp["ssid_broadcast"] = oldDetail["hide_ssid"].toLowerCase();
switch(oldDetail["forward_mode"]) {
case "split-tunnel":
if(SetupWizard.deploy == "default") {
return "Forwarding mode "+oldDetail["forward_mode"]+" is not supported in Campus WLAN deployment";
}
break;
case "bridge":
case "decrypt-tunnel":
case "tunnel":
default:
break;
}
}
}
if(oldDetail == null) {
if(is_pop_model) {
var wlannode=SetupWizard.setRowDataValue(-1, "wlans", nvp, null, true);
var basic = SetupWizard.getDataNode("basic", wlannode);
var apgrouplist = SetupWizard.getDataNode("apgroup", basic);
SDModel.removeChildNodes(apgrouplist);
var dnvp = new Array();
dnvp["grpname"] = apgrp;
SDModel.setRowDataValue(-1, "apgroup", dnvp, basic, false);
}
return "Missing detail";
}
var allapgs = new Array();
var virtualap = this.getVirtualAPProf(apgrp, mssid);
if(virtualap != null) {
for(var i=0;i<_apgroups.length;i++) {
var dapgi = _ssids[_apgroups[i]];
for(var j=0;j<dapgi.rows.length;j++) {
if(virtualap == dapgi.rows[j]['virtual_ap']) {
allapgs.push(_apgroups[i]);
break;
}
}
}
} else {
allapgs = [apgrp];
}
var ssid_prof = oldDetail["ssid_prof"];
var aaa_prof = oldDetail["aaa_prof"];
var dot1xprof = oldDetail["dot1x_auth_profile"];
var initialrole = oldDetail["default_user_role"];
for(var apgs in _ssids) {
for(var i=0;i<_ssids[apgs].rows.length;i++) {
var ssidetail = _ssids[apgs].rows[i];
var thesame = false;
for(var j=0;j<allapgs.length;j++) {
if(allapgs[j] == apgs && ssidetail['essid'].trim() == mssid) {
thesame = true;
break;
}
}
if(thesame) continue;
if(ssidetail["ssid_prof"] == ssid_prof) {
return "SSID profile(" + ssid_prof + ") is also referenced by another Virtual AP profile(" + ssidetail['virtual_ap'] + ").";
}
if(ssidetail["aaa_prof"] == aaa_prof) {
return "AAA profile(" + aaa_prof + ") is also referenced by another Virtual AP profile(" + ssidetail['virtual_ap'] + ").";
}
if(ssidetail["dot1x_auth_profile"] == dot1xprof && ssidetail["dot1x_auth_profile"] != "N/A" && dot1xprof != "N/A") {
return "Dot 1x profile(" + aaa_prof + ") is also referenced by another AAA AP profile(" + ssidetail['aaa_prof'] + ").";
}
if(initialrole != "guest" && initialrole != "guest-logon" && initialrole != "logon" && initialrole != "authenticated" && ssidetail["default_user_role"] == initialrole) {
return "Initial role is also referenced by another WLAN (" + ssidetail['essid'] + ")";
}
if(mssid == ssidetail['essid']) {
return "Duplicate ESSID with another WLAN in a different AP group (" + apgs + ")";
}
}
}
var twnd = null;
if(is_pop_model) {
var newwlan = (clwlan == true) ? true : false;
twnd = SetupWizard.setRowDataValue(-1, "wlans", nvp, null, newwlan);
var basic = SetupWizard.getDataNode("basic", twnd);
var fwdmode = SetupWizard.getDataNode("forward_mode", twnd);
SetupWizard.setDataValue("fwdmode", oldDetail["forward_mode"], fwdmode, false);
}
if(is_pop_model) {
var profilenames = SetupWizard.getDataNode("profilenames", twnd);
}
if(oldDetail["ssid_prof"] == "N/A" || oldDetail["aaa_prof"] == "N/A") {
return "Missing required SSID or AAA profile";
}
if(is_pop_model) {
var basic = SetupWizard.getDataNode("basic", twnd);
var apgrouplist = SetupWizard.getDataNode("apgroup", basic);
SDModel.removeChildNodes(apgrouplist);
if(clwlan !=true){
for(var i=0;i<allapgs.length;i++) {
var nvp = new Array();
nvp["grpname"] = allapgs[i];
SDModel.setRowDataValue(-1, "apgroup", nvp, basic, false);
}
}
}
var setupprof = ["virtual_ap","ssid_prof", "aaa_prof","dot1x_auth_profile","ht_ssid_prof","dot1x_server_group"];
for(var i=0;i<setupprof.length;i++) {
var cpolddetail =oldDetail[setupprof[i]];
if(is_pop_model) {
if(clwlan == false) {
SetupWizard.setDataValue(this.modelprof[i], cpolddetail, profilenames, false);
}
}
}
var opmode = oldDetail["opmode"].split(" ");
var termination = oldDetail["termination_mode"];
var ht_ssid_prof = oldDetail["ht_ssid_prof"];
var dot1xrole = oldDetail["dot1x_default_role"];
var passphrase = oldDetail["wpa_passphrase"];
if(is_pop_model) {
var internal_guest = SetupWizard.getDataNode("internal_guest", twnd);
var auth_encrypt = SetupWizard.getDataNode("authentication_encryption", twnd);
var auth_server = SetupWizard.getDataNode("authentication_servers", twnd);
var cp_node = SetupWizard.getDataNode("captive_portal", twnd);
var role_assignment = SetupWizard.getDataNode("role_assignment", twnd);
var internalroleassign = SetupWizard.getDataNode("internal", role_assignment);
this.populateOldAuthSrvCode(
oldDetail["termination_mode"],
oldDetail["termination_eaptype"],
oldDetail["termination_innereaptype"],
auth_server, clwlan);
}
var weptxkey = parseInt(oldDetail["weptxkey"]);
var wepkey = oldDetail["wepkey" + weptxkey];
var srvgrp = oldDetail["dot1x_server_group"];
var guestroleregex = new RegExp("-guest-logon$");
var nopefroleregex = new RegExp("(.*-cp_prof$)|(.*-captive-portal$)");
var legacyctrls = "Policy Enforcement Firewall";
var isPefInstalled = SetupWizard.isLicInstalled(legacyctrls);
var noPefcpPortal = null;
var noPefcp_defrole = null;
if(!isPefInstalled && initialrole != "guest-logon" && initialrole != "logon") {
noPefcpPortal = this.findCP(oldDetail);
if(noPefcpPortal != null) {
var cp_defrole = SetupWizard.getDataValue("drole", noPefcpPortal);
} else {
return "Unknown role " + initialrole + " (No PEF)";
}
}
var nopef_isinternalopen = false;
if(!isPefInstalled && noPefcpPortal != null && opmode[0] == "opensystem" && initialrole.match(nopefroleregex)) {
var nopef_cpsrvgrp = SetupWizard.getDataValue("srvgrp", noPefcpPortal);
if(nopef_cpsrvgrp != "default" && cp_defrole != "guest-logon") {
nopef_isinternalopen = true;
}
}
if(isPefInstalled && opmode[0] == "opensystem" && (initialrole == "guest" || initialrole.match(guestroleregex) )) {
if(dot1xprof != "N/A") {
return "Dot1x profile illegaly specified for guest branch.";
}
if(srvgrp != "N/A") {
return "Dot1x server group illegaly specified for guest branch.";
}
if(is_pop_model) {
var guestauth = SetupWizard.getDataNode("guest", auth_encrypt);
SetupWizard.setDataValue("type", "guest", internal_guest, false);
}
if(initialrole == "guest") {
if(is_pop_model) SetupWizard.setDataValue("security_level", "level0", guestauth, false);
var cpnode = this.findCP(oldDetail);
if(cpnode != null) {
return "CP portal should not be enabled for Guest/Direct access to internet";
}
} else {
var cpnode = this.findCP(oldDetail);
if(cpnode == null) {
return "Required CP portal profile missing.";
}
if(is_pop_model) {
this.populateCPInfo(cpnode, cp_node);
var _cpprof_name = (clwlan) ? cloneprof["nm"]+"-cp_prof" : SetupWizard.getDataValue("name", cpnode);
SetupWizard.setDataValue("cp_prof", _cpprof_name, profilenames, clwlan);
}
var userlogon = SetupWizard.getDataValue("ulogin", cpnode);
if(userlogon == "Enabled") {
if(is_pop_model) SetupWizard.setDataValue("security_level", "level3", guestauth, false);
var srvgrp = SetupWizard.getDataValue("srvgrp", cpnode);
var conform = this.populateAuthInfo(is_pop_model, oldDetail, srvgrp, auth_server, clwlan);
if(conform != null) return conform;
} else {
var guestlogon = SetupWizard.getDataValue("glogin", cpnode);
if(guestlogon == "Enabled") {
if(is_pop_model) SetupWizard.setDataValue("security_level", "level2", guestauth, false);
} else {
if(is_pop_model) SetupWizard.setDataValue("security_level", "level1", guestauth, false);
}
}
}
if(is_pop_model) {
var guestroleassign = SetupWizard.getDataNode("guest", role_assignment);
var new_initialrole = (clwlan == true) ? cloneprof["nm"]+"-guest-logon" : initialrole;
SetupWizard.setDataValue("pre_authRole", new_initialrole, role_assignment, false);
SetupWizard.setDataValue("auth_role", "guest", guestroleassign, false);
if(clwlan) {
this.cloneInitialRole("guest-logon", new_initialrole, clwlan);
}
}
} else if(!isPefInstalled  && opmode[0] == "opensystem" && (initialrole == "guest-logon" || (initialrole.match(nopefroleregex) && !nopef_isinternalopen))) {
if(dot1xprof != "N/A") {
return "Dot1x profile illegaly specified for guest branch (No PEF).";
}
if(srvgrp != "N/A") {
return "Dot1x server group illegaly specified for guest branch (No PEF).";
}
if(is_pop_model) {
var guestauth = SetupWizard.getDataNode("guest", auth_encrypt);
SetupWizard.setDataValue("type", "guest", internal_guest, false);
}
if(noPefcpPortal == null) {
if(is_pop_model) SetupWizard.setDataValue("security_level", "level0", guestauth, false);
} else {
if(is_pop_model) {
this.populateCPInfo(noPefcpPortal, cp_node);
var _cpprof_name = (clwlan) ? cloneprof["nm"]+"-cp_prof" : SetupWizard.getDataValue("name", noPefcpPortal);
SetupWizard.setDataValue("cp_prof", _cpprof_name, profilenames, clwlan);
var new_initialrole = (clwlan == true) ? (cloneprof["nm"]+"-cp_prof") : initialrole;
SetupWizard.setDataValue("pre_authroleint", new_initialrole, role_assignment, false);
}
var nopef_cpsrvgrp = SetupWizard.getDataValue("srvgrp", noPefcpPortal);
if(nopef_cpsrvgrp != "default") {
if(is_pop_model) {
SetupWizard.setDataValue("srvgrp", nopef_cpsrvgrp, profilenames, false);
SetupWizard.setDataValue("security_level", "level3", guestauth, false);
}
var conform = this.populateAuthInfo(is_pop_model, oldDetail, nopef_cpsrvgrp, auth_server, clwlan);
if(conform != null) return conform;
} else {
var guestlogon = SetupWizard.getDataValue("glogin", noPefcpPortal);
if(guestlogon == "Enabled") {
if(is_pop_model) SetupWizard.setDataValue("security_level", "level2", guestauth, false);
} else {
if(is_pop_model) SetupWizard.setDataValue("security_level", "level1", guestauth, false);
}
}
}
} else {
if(is_pop_model) {
var internalauth = SetupWizard.getDataNode("internal", auth_encrypt);
var levelnode = SetupWizard.getDataNode("level", internalauth);
}
var srvgroup = "";
if(dot1xprof == "N/A") {
if(opmode.length == 1 && opmode[0] == "static-wep" && wepkey != "N/A") {
if(is_pop_model) {
SetupWizard.setDataValue("security_level", "level1", internalauth, false);
SetupWizard.setDataValue("txkey", oldDetail["weptxkey"], levelnode, false);
SetupWizard.setDataValue("wepkey", "1111111111", levelnode, false);
}
} else if(opmode.length == 1 && opmode[0] == "opensystem" && wepkey == "N/A") {
if(is_pop_model) {
SetupWizard.setDataValue("security_level", "level0", internalauth, false);
SetupWizard.setDataValue("encryption", "opensystem", levelnode, false);
}
} else {
if(opmode.length != 1) return "Invalid opmode combination";
if(opmode[0] == "static-wep" || opmode[0] == "opensystem") return "Invalid txkey and wep key combination";
return "Dot1x profile should be enable for " + opmode[0];
}
var cpnode = noPefcpPortal;
if(isPefInstalled) {
var cpnode = this.findCP(oldDetail);
}
if(cpnode != null) {
var conform = this.verifyCP(cpnode, oldDetail);
if(conform != null) return conform;
srvgroup = SetupWizard.getDataValue("srvgrp", cpnode);
if(is_pop_model) {
this.populateCPInfo(cpnode, cp_node);
var _cpprof_name = (clwlan) ? cloneprof["nm"]+"-cp_prof" : SetupWizard.getDataValue("name", cpnode);
SetupWizard.setDataValue("cp_prof", _cpprof_name, profilenames, clwlan);
var new_initialrole = (clwlan == true) ? cloneprof["nm"]+"-logon" : initialrole;
SetupWizard.setDataValue("pre_authroleint", new_initialrole, role_assignment, false);
if(clwlan) {
this.cloneInitialRole("logon", new_initialrole, clwlan);
}
}
var conform = this.populateAuthInfo(is_pop_model, oldDetail, srvgroup, auth_server, clwlan);
if(conform != null) return conform;
if(is_pop_model) {
var cprole = SetupWizard.getDataValue("drole", cpnode);
SetupWizard.setDataValue("default_role", cprole, internalroleassign, false);
}
} else {
if(is_pop_model) {
SetupWizard.setDataValue("default_role", initialrole, internalroleassign, false);
}
}
} else {
if(opmode[0] == "wpa-aes" || opmode[0] == "wpa2-aes" || opmode[0] == "wpa-tkip" ||
opmode[0] == "wpa2-aes" || opmode[0] == "wpa2-tkip" )
{
if(dot1xprof == "N/A" || srvgrp == "N/A") {
return "Dot1x profile or server group doesn't exist for aes/tkip opmode";
}  else {
if(is_pop_model) SetupWizard.setDataValue("security_level", "level3", internalauth, false);
var cpnode = noPefcpPortal;
if(isPefInstalled) {
var cpnode = this.findCP(oldDetail);
}
if(cpnode != null) {
return "CP portal should not be enabled";
}
var arr = opmode[0].split("-");
if(is_pop_model) SetupWizard.setDataValue("authentication", arr[0], levelnode, false);
srvgroup = oldDetail["dot1x_server_group"];
if(opmode.length == 2) {
if(opmode[1] == arr[0] + "-" + "aes" || opmode[1] == arr[0] + "-" + "tkip") {
if(is_pop_model) SetupWizard.setDataValue("encryption", "aes_tkip", levelnode, false);
var conform = this.populateAuthInfo(is_pop_model, oldDetail, srvgroup, auth_server, clwlan);
if(conform != null) return conform;
} else {
return "Unsupported opmode aes/tkip pair";
}
} else {
if(is_pop_model) SetupWizard.setDataValue("encryption", arr[1], levelnode, false);
var conform = this.populateAuthInfo(is_pop_model, oldDetail, srvgroup, auth_server, clwlan);
if(conform != null) return conform;
}
if(is_pop_model) SetupWizard.setDataValue("default_role", dot1xrole, internalroleassign, false);
}
} else {
if(opmode[0] == "wpa-psk-aes" || opmode[0] == "wpa2-psk-aes" || opmode[0] == "wpa-psk-tkip"
|| opmode[0] == "wpa2-psk-tkip") {
if(dot1xprof == "N/A" || passphrase == "N/A") {
return "Dot1x profile or passphrase doesn't exist for psk-aes/tkip opmode";
} else {
srvgroup = oldDetail["dot1x_server_group"];
var arr = opmode[0].split("-");
if(is_pop_model) {
SetupWizard.setDataValue("security_level", "level2", internalauth, false);
SetupWizard.setDataValue("authentication", arr[0] + "-psk", levelnode, false);
}
if(opmode.length == 2) {
if(opmode[1] == arr[0] + "-psk-aes" || opmode[1] == arr[0] + "-psk-tkip") {
if(is_pop_model) {
SetupWizard.setDataValue("encryption", "aes_tkip", levelnode, false);
SetupWizard.setDataValue("passphrase", passphrase, levelnode, false);
}
} else {
return "Unsupported psk opmode aes/tkip pair";
}
} else {
if(is_pop_model) {
SetupWizard.setDataValue("encryption", arr[2], levelnode, false);
SetupWizard.setDataValue("passphrase", passphrase, levelnode, false);
}
}
}
var cpnode = noPefcpPortal;
if(isPefInstalled) {
var cpnode = this.findCP(oldDetail);
}
if(cpnode != null) {
var conform = this.verifyCP(cpnode, oldDetail);
if(conform != null) return conform;
srvgroup = SetupWizard.getDataValue("srvgrp", cpnode);
if(is_pop_model) {
this.populateCPInfo(cpnode, cp_node);
var _cpprof_name = (clwlan) ? cloneprof["nm"]+"-cp_prof" : SetupWizard.getDataValue("name", cpnode);
SetupWizard.setDataValue("cp_prof", _cpprof_name, profilenames, clwlan);
var new_initialrole = (clwlan == true) ? cloneprof["nm"]+"-logon" : initialrole;
SetupWizard.setDataValue("pre_authroleint", new_initialrole, role_assignment, false);
if(clwlan) {
this.cloneInitialRole("logon", new_initialrole, clwlan);
}
}
var conform = this.populateAuthInfo(is_pop_model, oldDetail, srvgroup, auth_server, clwlan);
if(conform != null) return conform;
if(is_pop_model) {
var cprole = SetupWizard.getDataValue("drole", cpnode);
SetupWizard.setDataValue("default_role", cprole, internalroleassign, false);
}
} else {
if(is_pop_model) {
SetupWizard.setDataValue("default_role", initialrole, internalroleassign, false);
}
}
} else if(opmode.length == 1 && opmode[0] == "dynamic-wep" ){
var cpnode = noPefcpPortal;
if(isPefInstalled) {
var cpnode = this.findCP(oldDetail);
}
if(cpnode != null) {
return "CP portal should not be enabled for dynamic-wep";
}
if(is_pop_model) {
SetupWizard.setDataValue("security_level", "level1", internalauth, false);
SetupWizard.setDataValue("authentication", "dynamic-wep", levelnode, false);
SetupWizard.setDataValue("default_role", dot1xrole, internalroleassign, false);
}
srvgroup = oldDetail["dot1x_server_group"];
var conform = this.populateAuthInfo(is_pop_model, oldDetail, srvgroup, auth_server, clwlan);
if(conform != null) return conform;
} else {
return "Invalid opmode";
}
}
}
if(srvgroup != "N/A" && srvgroup != "") {
if(is_pop_model) {
if(clwlan == false) {
SetupWizard.setDataValue("srvgrp", srvgroup, profilenames, false);
}
}
if(this.srvgrp[srvgroup]) {
var rulenodes = SetupWizard.getDataNode("rules", this.srvgrp[srvgroup]["nd"]);
if(rulenodes.childNodes.length == 0) {
if(is_pop_model) SetupWizard.setDataValue("server_derivedrole", "false", internalroleassign, false);
} else {
if(is_pop_model) {
var rolerules = SetupWizard.getDataNode("rolerules", internalroleassign);
SetupWizard.setDataValue("server_derivedrole", "true", internalroleassign, false);
}
var dcnt = 0;
var attr = "";
var op = "";
var oprnd = "";
var actn = "";
var filterid = false;
for(var j=0;j<rulenodes.childNodes.length;j++) {
if(rulenodes.childNodes[j].nodeType != 1) continue;
dcnt++;
attr = SetupWizard.getDataValue("attr", rulenodes.childNodes[j]);
op = SetupWizard.getDataValue("op", rulenodes.childNodes[j]);
oprnd = SetupWizard.getDataValue("oprnd", rulenodes.childNodes[j]);
actn = SetupWizard.getDataValue("actn", rulenodes.childNodes[j]);
val = SetupWizard.getDataValue("val", rulenodes.childNodes[j]);
if(is_pop_model) {
var darr = new Array();
darr['priority'] = dcnt;
darr['attribute'] = attr;
darr['condition'] = op;
darr['matchstring'] = oprnd;
darr['assign_role'] = val;
var drow = SDModel.setRowDataValue(-1, "rolerules", darr, internalroleassign, false);
drow.setAttribute("original", "true");
}
if((attr == "role" || attr == "filter-id") && op == "value-of" && actn == "set role") {
filterid = true;
}
}
if(filterid == true && dcnt > 1) {
return "Ambigious server-group Role derivation rules.";
}
if(is_pop_model) {
var derivationmethod = SetupWizard.getDataNode("derivationMethod", internalroleassign);
var method = "user-defined";
if(filterid) {
method = "filter-id";
for(var jk=0;jk<rolerules.childNodes.length;jk++) {
if(rolerules.childNodes[jk].nodeType != 1) continue;
rolerules.childNodes[jk].setAttribute("flag", "delete");
}
}
SetupWizard.setDataValue("derivationMethod", method, internalroleassign, false);
}
}
} else {
return "Required server group " + srvgroup + " not found. ";
}
}
if(is_pop_model) SetupWizard.setDataValue("type", "internal", internal_guest, false);
}
if(clwlan == true) {
return nvp["ssid"];
}
return null;
}
this.writeDataXML = function(){
var mssid = document.getElementById('wlanlist');
if(this.Sel_WLAN != null) {
var basic = SetupWizard.getDataNode("basic", this.Sel_WLAN);
var ssidname = SetupWizard.getDataValue("ssid", basic);
if(mssid.value != ssidname) {
SetupWizard.completedSubTaskID = 0;
}
} else {
SetupWizard.completedSubTaskID = 0;
}
var apgrp = document.getElementById('apgrp_text');
this.populateModel();
var idx = this.getInModel(apgrp.value, mssid.value, true);
var curridx = null;
if(idx < 0) alert('Error.. NO datamodel value created');
if(this.newWlanInProgress) {
var grpnd = SetupWizard.getDataNode("apgroups");
var node = grpnd.getElementsByTagName("grpname");
for (var i=0;i<node.length ; i++){
if(node[i].firstChild.nodeValue == apgrp.value ){
curridx =i;
break;
}
}
if(curridx != null){
var apgrps=node[curridx].parentNode;
var wlans_nvp=null, wlans_ix=0, wlans_exist=false;
while(wlans_nvp=SetupWizard.getRowDataValue(wlans_ix++, "wlans", apgrps)) {
if(wlans_nvp["wlan_name"] != mssid.value) continue;
wlans_exist = true;
break;
}
if(!wlans_exist) {
SetupWizard.setRowDataValue(-1, "wlans", {"wlan_name":mssid.value}, apgrps);
}
}
this.newWlanInProgress = false;
}
if(SetupWizard.deploy != "remote")
SetupWizard.currentGroup = apgrp.value;
SetupWizard.currRowIndex=idx;
}
}
wlan_apgroup = new apgroup();
