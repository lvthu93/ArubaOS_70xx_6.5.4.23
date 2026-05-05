var initSubnet = false;
function fwdmode(){
this.htmlStr = null;
this.modeval='';
this.resetFlag = false;
this.mode_values = ["split-tunnel", "tunnel", "decrypt-tunnel", "bridge"];
this.isPefInstalled = false;
this.is_modified = false;
this.subnetTable = null;
this.getTblNode = function(){
var rtwlansnd = SetupWizard.getDataNode("config_wlan");
var node=rtwlansnd.getElementsByTagName("wlans")[0];
var idx =SetupWizard.currRowIndex;
this.wired_lan = false;
if (node !=null || idx < WebUtil.getChildNodes(node).length)
tbl=WebUtil.getChildNodes(node)[idx];
return tbl;
}
this.setDefltFwdMode = function() {
var mix = -1;
if(this.modeval != "") {
this.is_modified = true;
return;
}
if(this.wired_lan) {
if(this.isPefInstalled) {
mix = 0;
} else {
mix = 1;
}
} else {
if(SetupWizard.deploy == "default") {
mix = 1;
} else {
if(this.isPefInstalled) {
mix = 0;
} else {
mix = 1;
}
}
}
if(mix > -1) {
this.modeval = this.mode_values[mix];
}
}
this.updateSubnetFromXML = function() {
var obj = new Object();
obj.header = new Array();
var flagStatus = Util.getAPGroupNode(SetupWizard.currentGroup).getAttribute('flag');
if(flagStatus!='add'){
var aliasName = SetupWizard.currentGroup+"_tunneled_subnets";
var dataNode = WebUtil.execXml(WebUtil.execCommandContextXml + "?show netdestination \""+aliasName+"\"");
var domNode = dataNode.childNodes[0];
var domLen = domNode.getElementsByTagName('data');
if(domLen.length > 0){
var nodeVal = domLen[0].childNodes[0].nodeValue;
var name = $.trim(nodeVal.split('Name:')[1]);
}
}
else{
var dataNode = WebUtil.execXml(WebUtil.execCommandContextXml + "?show netdestination ipv4" );
}
if(dataNode) {
var tableNode = dataNode.getElementsByTagName("t");
var displayRow = tableNode.length;
for(var x=0; x< displayRow; x++) {
obj.rows = new Array();
if(flagStatus == 'add')
var name = tableNode[x].getAttribute('tn');
var netdestpos = this.getRowIdx(name, 'name', 'netdestinations');
var netnode = null;
if(netdestpos == -1) {
var nvp2 = new Array();
nvp2['name']= name;
netnode =  SetupWizard.setRowDataValue(-1, "netdestinations", nvp2, null, false);
} else {
netnode =  SetupWizard.getRowData(netdestpos, "netdestinations");
}
var theader = (tableNode[x]) ? tableNode[x].getElementsByTagName("th") : new Array();
var trows   = (tableNode[x]) ? tableNode[x].getElementsByTagName("r") : new Array();
if(theader[x]) {
for(var i=0; i<theader[x].childNodes.length; i++) {
var hnode = theader[x].childNodes[i];
if(hnode.hasChildNodes()) {
obj.header[obj.header.length] = WebUtil.trimString(hnode.firstChild.nodeValue);
}
}
}
if(trows.length) {
for(var j=0; j<trows.length; j++) {
var rnode = trows[j].childNodes;
var rlen  = obj.rows.length;
obj.rows[rlen] = new Array();
for(var k=0; k<rnode.length; k++) {
obj.rows[rlen][obj.header[k]] = rnode[k].hasChildNodes() ? rnode[k].firstChild.nodeValue : "";
}
}
}
for(var ix=0; ix<obj.rows.length; ix++) {
var nvp = new Array();
for(var jx=0; jx<obj.header.length; jx++) {
nvp[obj.header[jx]] = WebUtil.trimString(obj.rows[ix][obj.header[jx]]);
}
var idx = this.getRowIdx(nvp['IP addr'], "ipaddress", "ipadd_netmasks", netnode);
var currIpData = [];
currIpData['ipaddress'] = nvp['IP addr'];
currIpData['netmask'] =  nvp['Mask-Len/Range'];
currIpData['position'] = nvp['Position'];
SetupWizard.setRowDataValue(idx, "ipadd_netmasks", currIpData, netnode, false);
}
}
}
}
this.init= function(){
this.isPefInstalled = SetupWizard.isLicInstalled("Policy Enforcement Firewall");
wzWlanFlow.init();
this.wlansnd= this.getTblNode();
this.modeval = SetupWizard.getDataValue("fwdmode", this.wlansnd);
this.essid = SetupWizard.getDataValue("ssid", this.wlansnd);
wzWlanFlow.vlan = Util.getRapDhcpVlanId(Util.getAPGroupNode(SetupWizard.currentGroup));
this.mval = this.getMenuData();
if(initSubnet == false && this.isPefInstalled)  {
this.updateSubnetFromXML();
initSubnet = true;
}
this.setDefltFwdMode();
SetupWizard.setMainHeader();
var str =SetupWizard.getHeader();
str += "<table class='wizard-datatable' align='left' cellpadding=0 cellspacing=0 width='100%'><tbody>";
str += "<tr style='height:22px'><td colspan=2>"+this.mval["fwd_text"]+"</td></tr>";
str += "<tr><td valign='top' >";
str += "<table class='wizard-datatable' align='left' cellpadding=0 cellspacing=0 ><tbody>";
var wspace = "&nbsp;&nbsp;";
if(!this.wired_lan) {
str += "<tr style ='height:22px'><td>";
str += "<label id='r_"+this.mode_values[2]+"' class='alignlabel no-left-margin''>";
str += "<input type='radio' class='radio' name='fmodes' ";
str += "Onclick='SetupWizard.currPanelFunc.chdescr(\"2\")' style=';align:left' value='decrypt-tunnel' ";
str += (this.modeval == 'decrypt-tunnel' ? 'checked' : '');
str += " >&nbsp;&nbsp;"+this.mval["decrypt_tunnel_text"]+"</label>";
str += "</td></tr>";
str += "<tr style='height:22px'><td class='desc'><p style='padding-left: 20px'>"+this.mval["dtunnel_desc"]+"</p></td></tr>";
}
str += "<tr style ='height:22px'><td>";
str += "<label id='r_"+this.mode_values[1]+"' class='alignlabel no-left-margin''>";
str += "<input type='radio' class='radio' name='fmodes' ";
str += "Onclick='SetupWizard.currPanelFunc.chdescr(\"1\")' style=';align:left' value='tunnel' ";
str += (this.modeval == 'tunnel' ? 'checked' : '' );
str += " >&nbsp;&nbsp;"+this.mval["tunnel_text"]+"</label>";
str += "</td></tr>";
str += "<tr style='height:22px'><td class='desc'><p style='padding-left: 20px'>"+this.mval["tunnel_desc"]+"</p></td></tr>";
str += "<tr style='height:22px'><td>";
str += "<label id='r_"+this.mode_values[3]+"' class='alignlabel no-left-margin''>";
str += "<input type='radio' class='radio' name='fmodes' ";
str += "Onclick='SetupWizard.currPanelFunc.chdescr(\"3\")' style=';align:left' value='bridge' ";
str += ((this.modeval=='bridge') ? 'checked ' : '');
str += " >&nbsp;&nbsp;"+this.mval["local_routed_text"]+"</label>";
str += "</td></tr>";
str += "<tr style='height:22px'><td class='desc'><p style='padding-left: 20px'>"+ this.mval["rout_desc"]+"</p></td></tr>";
str += "</tbody></table>";
str += "</td></tr>";
if(SetupWizard.deploy == "remote") {
str += "<tr style='height:22px'><td>";
str += "<label id='r_"+this.mode_values[0]+"' class='alignlabel no-left-margin''>";
str += "<input type='radio' class='radio' ";
str += "Onclick='SetupWizard.currPanelFunc.chdescr(\"0\")' name='fmodes' ";
str += "value='split-tunnel' ";
str += (this.modeval == 'split-tunnel') ? 'checked' : '';
str += (this.isPefInstalled == false) ? " disabled": "";
str += " style='align:left'>"+wspace;
str += this.mval["split-tunnel_text"]+"</label>";
str += "</td></tr>";
str += "<tr style='height:22px'><td class='desc'><p style='padding-left: 20px'>"+this.mval["split_desc"]+"</p></td></tr>";
str += "<tr style='height:11px'><td class='desc'></td></tr>";
str += "<tr style='height:22px'><td style='padding-left: 25px;'><div id='tblSubnet' style='display:none'></div> </td></tr>";
}
str += "</tbody></table>";
var vm = SetupWizard.getMainPanel();
this.htmlStr = str;
vm.innerHTML = this.htmlStr;
var selmode = document.getElementsByName("fmodes");
if (SetupWizard.deploy == 'remote'){
var header_text  = new wired_access();
header_text.fillHeader();
this.initSubnetTable();
this.fillSubnetTable();
}
var vvm = document.getElementById("apgrps");
if(vvm && this.essid != "") {
vvm.innerHTML = this.essid;
}
if(this.modeval == 'split-tunnel'){
WebUtil.show('tblSubnet', true);
}
}
this.fillSubnetTable = function() {
var aliasName = SetupWizard.currentGroup+"_tunneled_subnets";
var netdestpos = this.getRowIdx(aliasName, 'name', 'netdestinations');
var netnode = null;
this.dataSrc = new Array();
if(netdestpos != -1) {
netnode =  SetupWizard.getRowData(netdestpos, "netdestinations");
var i= 0;
var np=null;
while(np=SetupWizard.getRowData(i, "ipadd_netmasks", netnode)) {
if(np.getAttribute("flag")=="delete") {
i++;
continue;
}
var nvp = SetupWizard.getRowDataValue(i++, "ipadd_netmasks", netnode);
this.dataSrc.push(nvp);
}
this.subnetTable.tablePlugin('addRows', this.dataSrc, false, {status: 'unchanged'});
}
}
this.initSubnetTable  = function() {
var $parent_div = $('<div />');
this.subnetTable = $parent_div;
var cellsOptions = [
{
type: 'text',
name: 'ipaddress',
validation: function(newValue, editObj) {
var valid = true;
if (WebUtil.validateIP(newValue)) {
SetupWizard.errmsg("Invalid IP Address.",editObj[0]);
valid = false;
}
if (valid) {
var tableData = $parent_div.tablePlugin('getAllData', true);
var currentIdx = $parent_div.tablePlugin('getNumSelected');
for (var i=0; i<tableData.length; i++) {
if (i != currentIdx) {
if (newValue == tableData[i]['ipaddress']) {
editObj[0].select();
SetupWizard.errmsg("IP Address conflicts with another Interface",editObj[0]);
valid = false;
}
}
if (!valid) break;
}
}
return valid;
}
},
{
type: 'text',
name: 'netmask',
validation: function(newValue, editObj) {
var valid = true;
var rowData = SetupWizard.currPanelFunc.subnetTable.tablePlugin('getDataSelected');
if (WebUtil.validateNetMask(newValue)) {
SetupWizard.errmsg("Invalid Netmask.",editObj[0]);
valid = false;
}else {
var ipoctets = rowData[0][0].split(".");
var maskoctets = rowData[0][1].split(".");
if(maskoctets[3] == '0' && ipoctets[3] != '0'){
SetupWizard.errmsg("Invalid IP address/netmask",[0]);
valid = false;
}
}
return valid;
}
}
]
$parent_div.tablePlugin({
build_title: true,
build_header: true,
zero_spacing: true,
title_text: 'Subnets to be tunneled back to '+ SetupWizard.sw_keyword,
scroll: 80,
height: 80,
cells_width:[150, 150],
header_names:['IP Address', 'Netmask'],
handlerSelectRow: function() {
$buttonDelete[0].button.setState('active');
SetupWizard.clearerrmsg();
},
handlerDeSelectRow: function() {
$buttonDelete.show();
$buttonDelete[0].button.setState('disabled');
$buttonNew.show();
$buttonCancel.hide();
$buttonOK.hide();
SetupWizard.clearerrmsg();
}
});
var rowOptions = {
preEditingCondition: function() {
if (!this.o.isUserFill) {
this.cells.ipaddress.o.isEditable = false;
this.cells.netmask.o.isEditable = false;
}
}
};
$parent_div.tablePlugin('setRowOptions', rowOptions);
$parent_div.tablePlugin('setCellsOptions', cellsOptions);
$('#tblSubnet').empty();
$('#tblSubnet').append($parent_div);
var $containerButtons = $('<div/>');
var $buttonNew = $('<div>New</div>')
.addClass(NOT_DISABLE_TABLE_CLASS).button().css('margin-right', '12px');
var $buttonOK = $('<div>OK</div>').button().hide().css('margin-right', '12px');
var $buttonCancel = $('<div>Cancel</div>').button().hide();
var $buttonDelete = $('<div>Delete</div>').button();
$buttonDelete[0].button.setState('disabled');
$buttonNew[0].button.addHandler('addRow', 'active', function() {
$parent_div.tablePlugin('addRow', ['',''], false, {
handlerDisableEdit: function(flagSave) {
if (this.o.isUserFill) {
if (!flagSave) {
}
}
SetupWizard.clearerrmsg(document.getElementById("errormsg"));
},
isUserFill: true
});
$buttonNew.hide();
$buttonDelete.hide();
$(".t_wrapper").scrollTop($(".t_wrapper").outerHeight());
$buttonCancel.show();
$buttonOK.show();
$buttonDelete.hide();
});
$buttonCancel[0].button.addHandler('cancelRow', 'active', function() {
SetupWizard.clearerrmsg();
$buttonCancel.hide();
$buttonOK.hide();
$buttonNew.show();
$buttonDelete.show();
$parent_div.tablePlugin('disableEdit',false);
});
$buttonOK[0].button.addHandler('cancelRow', 'active', function() {
SetupWizard.clearerrmsg();
$parent_div.tablePlugin('disableEdit',true);
});
$buttonDelete[0].button.addHandler('deleteRow', 'active', function() {
$parent_div.tablePlugin('deleteRowSelected');
});
$containerButtons.append($buttonNew);
$containerButtons.append($buttonOK);
$containerButtons.append($buttonCancel);
$containerButtons.append($buttonDelete);
$('#tblSubnet').append('<br/>');
$('#tblSubnet').append($containerButtons);
}
this.chdescr = function(mode){
this.resetFlag = (this.mode_values[parseInt(mode)] == this.modeval) ? false : true;
var warn = "WARNING: Selecting "+this.mode_values[parseInt(mode)];
warn += " mode will cause existing authentication and role assignment configuration";
$('#mainpanel')[0].style.overflowY = 'auto';
if(!this.wired_lan) {
warn += " for " + this.essid;
}
warn += " to be discarded";
if(this.is_modified == true && this.resetFlag == true) {
SetupWizard.openWarningPopup(warn);
} else {
SetupWizard.clearerrmsg(document.getElementById("err_msg"));
}
if(mode == '0')  {
WebUtil.show('tblSubnet', true);
} else if((mode == '1') || (mode == '3')) {
if (SetupWizard.currPanelFunc.subnetTable){
SetupWizard.currPanelFunc.subnetTable.tablePlugin('disableEdit',false);
WebUtil.show('tblSubnet', false);
}
}
}
this.getMenuData = function() {
var i=0, node=null, keywords=null, msrc=SetupWizard.menuXMLDoc, menu = {};
keywords = new Array("rout_desc","tunnel_desc", "dtunnel_desc", "split_desc","fwd_text","split-tunnel_text", "tunnel_text", "decrypt_tunnel_text", "local_routed_text");
for(i=0; i<keywords.length; i++) {
menu[keywords[i]] = SetupWizard.getMenuValue(keywords[i], msrc);
}
return menu;
}
this.writeDataXML=function(){
var roleName = SetupWizard.currentGroup+"_default_role";
var policyName = SetupWizard.currentGroup+"_firewall";
var aliasName = SetupWizard.currentGroup+"_tunneled_subnets";
var selmode = document.getElementsByName("fmodes");
var modeval = WebUtil.getChildNodes(SetupWizard.getDataSrcNode("fwdmode"));
var setmode;
for(var i =0; i < selmode.length ; i++){
if(selmode[i].checked)
setmode = selmode[i].value;
}
var fwdmodeval = SetupWizard.getDataNode("fwdmode", this.wlansnd);
var getEssid = SetupWizard.getDataValue("essid", this.wlansnd);
this.setFwdmode(setmode);
var getSsid = SetupWizard.getDataValue("ssid", this.wlansnd);
var getResetEssid = SetupWizard.getDataValue("essid", this.wlansnd);
if(getSsid !== "" && getResetEssid == ""){
SetupWizard.setDataValue("essid", getEssid, this.wlansnd);
}
if(!this.wired_lan) {
if(setmode == "bridge") {
SetupWizard.setDataValue("authsrv_code", "-1", this.wlansnd, false);
}
}
if(setmode == "split-tunnel") {
if(SetupWizard.deploy == "remote")
SetupWizard.currentRole = roleName;
var index = this.getRowIdx(roleName, 'role_name', 'roles');
var rnd=null;
var rolesNvp = new Array();
rolesNvp["role_name"]=roleName;
if(index == -1) {
rnd = SetupWizard.setRowDataValue(-1, "roles", rolesNvp);
} else {
rnd = SetupWizard.getRowData(index, "roles");
}
if (rnd) {
var xml_row_id = this.getRowIdx(policyName, "policy_name", "rpolicies", rnd);
var rpolnd = null
if(xml_row_id == -1) {
var plcyNvp = new Array();
plcyNvp['policy_name'] = policyName;
plcyNvp['position'] = this.getMaxPos("position", "rpolicies", rnd) +3;
rpolnd = SetupWizard.setRowDataValue(-1, "rpolicies", plcyNvp, rnd);
} else {
rpolnd = SetupWizard.getRowData(xml_row_id, "rpolicies", rnd);
}
}
var plcynd = null;
var plcyIdx = this.getRowIdx(policyName, 'policy_name', 'policies');
if(plcyIdx == -1) {
var plcyArr = new Array();
plcyArr["policy_name"]=policyName;
plcynd = SetupWizard.setRowDataValue(-1, "policies", plcyArr);
} else {
plcynd = SetupWizard.getRowData(plcyIdx, "policies");
}
if(plcynd) {
var idx = this.getRowIdx("svc-dhcp", "service", "policyrules", plcynd);
if(idx == -1) {
var rule0Arr = this.getTempArray();
rule0Arr['position'] = this.getMaxPos("position", "policyrules", plcynd) +1;
rule0Arr['source'] = 'any';
rule0Arr['dest'] = 'any';
rule0Arr['service'] = 'svc-dhcp';
rule0Arr['action'] = "permit";
SetupWizard.setRowDataValue(-1, "policyrules", rule0Arr, plcynd);
}
var userAlias = "user ";
var destinationAlias = "alias "+aliasName;
var idx = this.getRowIdx(destinationAlias, "dest", "policyrules", plcynd);
if(idx == -1) {
var rule1Arr = this.getTempArray();
rule1Arr['position'] = this.getMaxPos("position", "policyrules", plcynd) +1;
rule1Arr['source'] = userAlias;
rule1Arr['dest'] = destinationAlias;
rule1Arr['service'] = "any";
rule1Arr['action'] = "permit";
SetupWizard.setRowDataValue(-1, "policyrules", rule1Arr, plcynd);
}
var destAlias = "alias " + aliasName;
idx = this.getRowIdx(destAlias, "dest", "policyrules", plcynd);
if(idx == -1) {
var rule2Arr = this.getTempArray();
rule2Arr['position'] = this.getMaxPos("position", "policyrules", plcynd) +1;
rule2Arr['dest'] = destAlias;
SetupWizard.setRowDataValue(-1, "policyrules", rule2Arr, plcynd);
}
idx = this.getRowIdx('route src-nat', "action", "policyrules", plcynd);
if(idx == -1) {
var rule3Arr = this.getTempArray();
rule3Arr['position'] = this.getMaxPos("position", "policyrules", plcynd) +1;
rule3Arr['source'] = 'user';
rule3Arr['dest'] = 'any';
rule3Arr['service'] = 'any';
rule3Arr['action'] = 'route src-nat';
SetupWizard.setRowDataValue(-1, "policyrules", rule3Arr, plcynd);
}
}
var netdestpos = this.getRowIdx(aliasName, 'name', 'netdestinations');
var netnode = null;
if(netdestpos == -1) {
var nvp2 = new Array();
nvp2['name']= aliasName;
netnode =  SetupWizard.setRowDataValue(-1, "netdestinations", nvp2);
} else {
netnode =  SetupWizard.getRowData(netdestpos, "netdestinations");
}
if(netnode) {
this.updateXMLfromTable(netnode);
}
}
}
this.updateXMLfromTable = function(nddest) {
var tableData = SetupWizard.currPanelFunc.subnetTable.tablePlugin('getFullDataWithOptions');
var deletedRows = 0;
for (var i = 0; i< tableData.length; i++) {
var status = tableData[i].options.status;
var idx = this.getRowIdx(tableData[i].data['ipaddress'], "ipaddress", "ipadd_netmasks", nddest);
if (status == 'new') {
var currIpData = [];
currIpData['ipaddress'] = tableData[i].data['ipaddress'];
currIpData['netmask'] =  tableData[i].data['netmask'];
currIpData['position'] = i+1;
SetupWizard.setRowDataValue(idx, "ipadd_netmasks", currIpData, nddest);
} else if (status == 'deleted') {
var nd = SetupWizard.getRowData(idx, "ipadd_netmasks", nddest);
if(nd.getAttribute("flag") == "add") {
SetupWizard.removeRowData(idx, "ipadd_netmasks", nddest);
} else {
nd.setAttribute("flag","delete");
}
}
}
}
this.getTempArray = function() {
var TempArr = {
'source' : 'any',
'dest' :  'any',
'service' : 'any',
'action' :  'permit',
'arm_scanning' : '',
'log' : '',
'mirror' : '',
'queue' : 'Low',
'trange' : '',
'blacklist' : '',
'tos' : '',
'dot1p' : '',
'position': ''
}
return TempArr;
}
this.getMaxPos = function(s_key, tagname, rownode) {
var nvp=new Array(), r_id=0;
var max=0;
if(rownode) {
while((nvp = SetupWizard.getRowDataValue(r_id, tagname, rownode))) {
if(nvp[s_key] > max) max = parseInt(nvp[s_key]);
r_id++;
}
}
return max;
}
this.getRowIdx = function(in_str, s_key, tagname, rownode) {
var nvp=new Array(), r_id=0;
if(rownode) {
while((nvp = SetupWizard.getRowDataValue(r_id, tagname, rownode))) {
if(nvp[s_key] == in_str) return r_id;
else r_id++;
}
} else {
while((nvp = SetupWizard.getRowDataValue(r_id, tagname))) {
if(nvp[s_key] == in_str) return r_id;
else r_id++;
}
}
return -1;
}
this.setFwdmode = function(setmode){
if(this.resetFlag == true)
Util.resetWlanRow(wzWlanFlow.internalguest, setmode, true);
else
SetupWizard.setDataValue("fwdmode", setmode,this.wlansnd);
}
this.resetCfg = function(setmode) {
return ;
}
this.removeNode = function(parentNode) {
var cnode = WebUtil.getChildNodes(parentNode);
while(parentNode.lastChild) {
if(parentNode.lastChild.hasChildNodes()) {
this.removeNode(parentNode.lastChild);
} else {
parentNode.removeChild(parentNode.lastChild);
}
}
}
this.summary = function(wlan){
var str ="";
var getmode = "";
if(wlan) {
getmode = SetupWizard.getDataValue("fwdmode", wlan);
} else {
this.wlansnd= this.getTblNode();
var mval = this.getMenuData();
getmode = SetupWizard.getDataValue("fwdmode", this.wlansnd);
}
str += SetupWizard.capWords(getmode);
return str;
}
this.validate=function(){
var valid = true;
if(!SetupWizard.validateWarnPopup()) {
valid = false;
}
var selmode = document.getElementsByName("fmodes");
var setmode;
for(var i =0; i < selmode.length ; i++){
if(selmode[i].checked)
setmode = selmode[i].value;
}
if(setmode == 'split-tunnel') {
var tableData = SetupWizard.currPanelFunc.subnetTable.tablePlugin('getAllData', true);
var rowData = SetupWizard.currPanelFunc.subnetTable.tablePlugin('getDataSelected');
var currentIdx = SetupWizard.currPanelFunc.subnetTable.tablePlugin('getNumSelected');
if(rowData.length  > 0){
if (WebUtil.validateIP(rowData[0][0])) {
SetupWizard.errmsg("Invalid IP Address.");
valid = false;
}
if(valid && tableData.length > 0){
for (var t=0; t<tableData.length; t++) {
if(t != currentIdx){
if (rowData[0][0] == tableData[t]['ipaddress']) {
SetupWizard.errmsg("IP Address conflicts with another Interface");
valid = false;
}
}
if (!valid) break;
}
}
if(valid && WebUtil.validateNetMask(rowData[0][1])) {
SetupWizard.errmsg("Invalid Netmask.");
valid = false;
}else {
var ipoctets = rowData[0][0].split(".");
var maskoctets = rowData[0][1].split(".");
if(maskoctets[3] == '0' && ipoctets[3] != '0'){
SetupWizard.errmsg("Invalid IP address/netmask");
valid = false;
}
}
}
}
return valid;
}
}
