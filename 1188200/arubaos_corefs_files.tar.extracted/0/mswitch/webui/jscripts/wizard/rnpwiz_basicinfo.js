function rnpwizBasicinfo() {
if(WebUtil.getChildNodes(SetupWizard.getDataNode('rnp_basic_info')).length === 0)
updateRemoteNodeProf.updateRnpData();
this.delgrp = new Array();
this.clone = new Array();
var selectedGrpName = '';
var modelTobeClone = '';
this.modelNo = ['3x00','7005', '7010', '7030', '7110'];
this.init = function() {
SetupWizard.setMainHeader();
var str = SetupWizard.getHeader();
rnpBasicInfo = this;
str += "<table cellspacing='0' cellpadding='0' class='wizard-datatable'><tbody>";
str += "<tr height='20' class='wizard-labelcell'>";
str += "<td style='background-color:#ADC3DC;padding-left:5px;'>Controller Groups</td></tr>";
str += "<tr><td><select size=8 style='width:250px' id='rnpgrp_text' onchange='rnpBasicInfo.showGroupInfo()'>";
str += "</select></td></tr>";
str += "<tr height='5px'><td></td></tr>";
str += "<tr><td class='alignlabel'><div id='newgrp_btn' class='buttonPE' style='margin-right:12px'>New</div>";
str +="<div id='clonegrp_btn' class='buttonPE' style='margin-left:3px;'>Clone</div>";
str += "<div id='delgrp_btn' class='buttonPE buttonPE-disabled' style='margin-left: 3px;' >Delete</div></td>";
str += "</tr><tr colspan=10 height='30px'><td></td></tr></tbody></table>";
str += "<div id='basicInfoGrp' style='display:none;'><div style='float:left:margin-top:8px;width:100%;margin-bottom:2px;' >Basic info for<label style='margin-left:10px;color:blue;' id='rnGrpName'></label>";
str += "<div style='float:left;width:100%;margin-top:4px;margin-bottom:2px;' >Model:<select id='modelGrp' style='margin-left:43px;width:154px;'>";
str += "<option value='none' selected='selected'>----</option>";
str += rnpBasicInfo.getModelNo();
str += "</select></div>";
str += "</div>";
var vm = SetupWizard.getMainPanel();
this.htmlStr = str;
vm.innerHTML = this.htmlStr;
this.fetchRemoteNodeprofile();
var $button_new_group = $('#newgrp_btn').button();
var $button_clone_group = $('#clonegrp_btn').button();
var $button_delete_group = $('#delgrp_btn').button();
$button_clone_group[0].button.addHandler('clone', 'active',function() {
rnpBasicInfo.showPopup('clone');
});
$button_delete_group[0].button.addHandler('delete', 'active', function() {
rnpBasicInfo.DeleteGroup();
});
$('#delgrp_btn').addClass('buttonPE-disabled');
$('#clonegrp_btn').addClass('buttonPE-disabled');
$button_new_group[0].button.addHandler('new', 'active', function() {
$('#delgrp_btn').removeClass('buttonPE-active');
$('#delgrp_btn').addClass('buttonPE-disabled');
$('#clonegrp_btn').removeClass('buttonPE-active');
$('#clonegrp_btn').addClass('buttonPE-disabled');
rnpBasicInfo.showPopup('new');
});
if(grpGlobalArr.length > 0)
this.pouplateRnpWizSelectedData();
}
this.getModelNo = function(){
var modelStr = "";
for(var mk=0;mk<this.modelNo.length;mk++){
modelStr +="<option value='"+this.modelNo[mk]+"'>"+this.modelNo[mk]+"</option>";
}
return modelStr;
}
this.pouplateRnpWizSelectedData = function(){
var selGrpName = grpGlobalArr[0];
var selModelName = grpGlobalArr[1];
var basicDataNode = SetupWizard.getDataNode('rnp_basic_info');
var basicDataNodeLen = WebUtil.getChildNodes(basicDataNode).length;
for(var b=0;b<basicDataNodeLen;b++){
var basic_existing_data_row = WebUtil.getChildNodes(basicDataNode)[b];
if(basic_existing_data_row.getAttribute('flag') != 'delete' && basic_existing_data_row.getAttribute('flag') != 'add'){
if(basic_existing_data_row.childNodes[0].firstChild.nodeValue === selGrpName && basic_existing_data_row.childNodes[1].firstChild.nodeValue === selModelName){
$('#modelGrp').attr("disabled", "disabled");
}
}
}
$('#rnpgrp_text').val(selGrpName);
var selgrp = document.getElementById('rnpgrp_text');
if (selgrp.selectedIndex != -1) {
$('#rnGrpName').html(selgrp.options[selgrp.selectedIndex].text);
}
SetupWizard.clearerrmsg(document.getElementById("errormsg"));
$('#basicInfoGrp').show();
if(selModelName)
$('#modelGrp').val(selModelName);
else
$('#modelGrp').val('none');
$('#delgrp_btn').removeClass('buttonPE-disabled');
$('#delgrp_btn').addClass('buttonPE-active');
var basicDataNode1 = SetupWizard.getDataNode('rnp_basic_info');
var basicDataNodeLen1 = WebUtil.getChildNodes(basicDataNode1).length;
for(var b1=0;b1<basicDataNodeLen1;b1++){
var basic_existing_data_row1 = WebUtil.getChildNodes(basicDataNode1)[b1];
if(basic_existing_data_row1.getAttribute('flag') != 'delete' && basic_existing_data_row1.getAttribute('flag') != 'add'){
if(basic_existing_data_row1.childNodes[0].firstChild.nodeValue === selGrpName && basic_existing_data_row1.childNodes[1].firstChild.nodeValue === selModelName){
$('#clonegrp_btn').removeClass('buttonPE-disabled');
$('#clonegrp_btn').addClass('buttonPE-active');
}
}
}
}
this.fetchRemoteNodeprofile = function() {
var rnpGrpDataNode = SetupWizard.getDataNode('rnp_basic_info');
var rnpGrpDataNodeLen = WebUtil.getChildNodes(rnpGrpDataNode).length;
if(rnpGrpDataNodeLen >0){
for(var rn=0;rn<rnpGrpDataNodeLen;rn++){
var rnpgrp_existing_data_row = WebUtil.getChildNodes(rnpGrpDataNode)[rn];
if(rnpgrp_existing_data_row.getAttribute('flag') == 'add' || rnpgrp_existing_data_row.getAttribute('flag') == null){
var rnpgrp = document.getElementById('rnpgrp_text');
var olen = rnpgrp.options.length;
var grpname = SetupWizard.getDataValue("rngroupname", rnpgrp_existing_data_row);
rnpgrp.options[olen] = new Option(grpname, grpname);
}
}
}
}
this.showGroupInfo = function() {
var selgrp = document.getElementById('rnpgrp_text');
var model = this.getModel(selgrp.options[selgrp.selectedIndex].text);
modelTobeClone = model;
var modelSts = false;
if(!model){
var basicDataNode = SetupWizard.getDataNode('rnp_basic_info');
var basicDataNodeLen = WebUtil.getChildNodes(basicDataNode).length;
for(var b=0;b<basicDataNodeLen;b++){
var basic_existing_data_row = WebUtil.getChildNodes(basicDataNode)[b];
if(basic_existing_data_row.getAttribute('flag') != 'delete'){
if(basic_existing_data_row.childNodes[0].firstChild.nodeValue === selgrp.value){
$('#modelGrp').val(basic_existing_data_row.childNodes[1].firstChild.nodeValue);
modelSts = true;
}else{
$('#modelGrp').val('none');
$('#modelGrp').removeAttr('disabled');
$('#clonegrp_btn').addClass('buttonPE-disabled');
}
}
}
}
if (selgrp.selectedIndex != -1) {
$('#rnGrpName').html(selgrp.options[selgrp.selectedIndex].text);
selectedGrpName = selgrp.options[selgrp.selectedIndex].text;
}
SetupWizard.clearerrmsg(document.getElementById("errormsg"));
$('#basicInfoGrp').show();
if(model){
$('#modelGrp').val(model);
$('#modelGrp').attr("disabled", "disabled");
$('#delgrp_btn').removeClass('buttonPE-disabled');
$('#delgrp_btn').addClass('buttonPE-active');
$('#clonegrp_btn').removeClass('buttonPE-disabled');
$('#clonegrp_btn').addClass('buttonPE-active');
}
else if(!modelSts){
$('#modelGrp').val('none');
$('#clonegrp_btn').addClass('buttonPE-disabled');
}
}
this.getModel = function(rnGrp) {
var cmd = "show remote-node-profile "+rnGrp;
var xDoc = WebUtil.execXml(WebUtil.execCommandContextXml+"?"+cmd);
var dataNode = (xDoc) ? WebUtil.getResult(xDoc) : null;
var node = dataNode.getElementsByTagName("data");
for(var n=0;n<node.length;n++) {
if(node[n].childNodes[0].nodeValue.match('model')){
return $.trim(node[n].childNodes[0].nodeValue).split(" ")[1];
break;
}
}
}
this.showPopup = function(type, viewtxt) {
if ($('#clonegrp_btn').hasClass('buttonPE-disabled') && type === 'clone')
return;
var tmpTxt = '<div><input type="text"/></div>';
var tmpWidth = 250;
if (viewtxt) {
tmpTxt = viewtxt;
tmpWidth = $.browser.msie ? 204 : $.browser.safari ? 182 : 202;
}
if (type != 'new' && type != 'clone') {
SetupWizard.errmsg('Incorrect popup type');
return;
}
SetupWizard.clearerrmsg(document.getElementById("errormsg"));
var $button = $('#' + type + 'grp_btn');
$button.popUpComponent({
controller : {
_constructorController : function() {
var sel = document.getElementById('rnpgrp_text');
this.$selGroup = $("#rnpgrp_text");
this.$selGroup[0].selectedIndex = -1;
this.$input = this.$body.find('input');
this.$input.addClass(type + '-group');
if (type == 'new')
this.$input.val('New-Group');
else if (type == 'clone'){
this.$input.val('Copy-of-' + selectedGrpName);
}
SetupWizard.focustext();
},
actionOk : function() {
var grpelt = this.$input[0];
var vm = this.$selGroup[0];
if (grpelt) {
var validName = rnpBasicInfo.validateGroupName(grpelt, vm);
if (validName["flag"] == false) {
SetupWizard.errmsg(validName["reason"]);
grpelt.focus();
return;
}
var grpname = validName["grpname"];
}
if (type == 'clone') {
var ogrp = this.$selGroup.val();
$("#modelGrp").val(modelTobeClone);
existingClone = true;
}
$('#basicInfoGrp').show();
if (type == 'new') {
$('#modelGrp').val('none');
$('#modelGrp').removeAttr('disabled');
$('#clonegrp_btn').addClass('buttonPE-disabled');
}
var olen = vm.options.length;
vm.options[olen] = new Option(grpname, grpname);
$('#rnGrpName').html(grpname);
newGrp.push(grpname);
vm.selectedIndex = olen;
$('#delgrp_btn').removeClass('buttonPE-disabled');
$('#delgrp_btn').addClass('buttonPE-active');
this.close();
},
actionCancel : function() {
this.$selGroup = $("#rnpgrp_text");
var ogrp = this.$selGroup.val();
var selgrp = document.getElementById('rnpgrp_text');
if (selgrp.selectedIndex === -1) {
$('#rnpgrp_text').val(selectedGrpName);
}
this.close();
}
},
view : tmpTxt,
modal : true,
width : tmpWidth
})
}
this.DeleteGroup = function() {
var cmd_node_list = "show local-userdb-remote-node";
var xDoc_node_list = WebUtil.execXml(WebUtil.execCommandContextXml+"?"+cmd_node_list);
var dataNode_node_list = (xDoc_node_list) ? WebUtil.getResult(xDoc_node_list) : null;
if(dataNode_node_list == null)
{
return;
}
var cliOPNodeList = WebUtil.parseCliTable(dataNode_node_list);
var cliRowOpNodeList = cliOPNodeList[0].rows;
var renodeNodeLisrArr = [];
for(nl = 0;nl<cliRowOpNodeList.length;nl++){
for(var a=0;a<cliRowOpNodeList[nl].length;a++){
renodeNodeLisrArr.push(cliRowOpNodeList[nl][1]);
break;
}
}
if ($('#delgrp_btn').hasClass('buttonPE-disabled'))
return;
var selgrp = document.getElementById('rnpgrp_text');
if (selgrp.selectedIndex == -1) {
SetupWizard.errmsg("Please select an remote node  group to delete");
return;
}
if($.inArray(selgrp.value, renodeNodeLisrArr)!= -1){
SetupWizard.errmsg("Profile is being used. Remove reference in local-userdb-remote-node before deleting.");
return;
}
if (window.confirm("Are you sure you want remove " + selgrp.value + "  group") == true) {
this.delgrp.push(selgrp.value);
newGrp.splice(newGrp.indexOf(selgrp.value),1);
selgrp.remove(selgrp.selectedIndex);
$('#basicInfoGrp').hide();
}
}
this.validateGroupName = function(vm, vms) {
var __rstr = "Please enter a valid group name (max: 255 chars)";
var flag = false;
var grpname = WebUtil.trimString(vm.value);
if (grpname == "") {
return ({
"flag" : flag,
"reason" : __rstr
});
}
for ( var i = 0; i < vms.options.length; i++) {
if (grpname.toLowerCase() == vms.options[i].value.toLowerCase()) {
return ({
"flag" : flag,
"reason" : "Group name already exists."
});
}
}
flag = true;
return ({
"flag" : flag,
"reason" : "",
"grpname" : grpname
});
}
this.validate = function() {
var selgrp = document.getElementById('rnpgrp_text');
if (selgrp.options.length >0 && selgrp.selectedIndex == -1) {
SetupWizard.errmsg("Please select an remote node  group ");
return false;
}
if (selgrp.options.length == 0 && selgrp.selectedIndex == -1) {
SetupWizard.errmsg("Please create an remote node  group ");
return false;
}
var selmodelgrp = document.getElementById('modelGrp');
if ($('#modelGrp').val() == "none") {
SetupWizard.errmsg("Please select an remote node  group model ");
return false;
}
return true;
}
this.writeDataXML = function() {
grpGlobalArr = [];
var cmdSts = false;
for(var d=0;d<this.delgrp.length;d++){
var rnpGrpDataNode_del = SetupWizard.getDataNode('rnp_basic_info');
var rnpGrp_existing_data_row_del = WebUtil.getChildNodes(rnpGrpDataNode_del);
for(var f=0;f<rnpGrp_existing_data_row_del.length;f++){
var grp = SetupWizard.getDataValue("rngroupname", rnpGrp_existing_data_row_del[f]);
if(this.delgrp[d] == grp && rnpGrp_existing_data_row_del[f].getAttribute("flag") !== "add"){
rnpGrp_existing_data_row_del[f].setAttribute("flag","delete");
}
else if(this.delgrp[d] == grp && rnpGrp_existing_data_row_del[f].getAttribute("flag") === "add"){
rnpGrp_existing_data_row_del[f].remove();
}
}
}
grpGlobalArr.push($('#rnpgrp_text').val());
grpGlobalArr.push($('#modelGrp').val());
var rnpGrpDataNodeArr = [];
rnpGrpDataNodeArr['rngroupname'] = grpGlobalArr[0];
rnpGrpDataNodeArr['rngroupmodel'] = grpGlobalArr[1];
var grpNode = SetupWizard.getDataNode('rnp_basic_info').childNodes;
var existGrpProf = [];
for(var q=0;q<grpNode.length;q++){
existGrpProf.push(grpNode[q].childNodes[0].firstChild.nodeValue);
}
if($.inArray(grpGlobalArr[0], existGrpProf)===-1){
SetupWizard.setRowDataValue(-1, "rnp_basic_info", rnpGrpDataNodeArr);
SetupWizard.setDataValue("newGrpName", grpGlobalArr[0]);
SetupWizard.setDataValue("rn_profile_name", grpGlobalArr[0]);
cmdSts = true;
}else{
var rnpGrpDataRon = SetupWizard.getDataNode('rnpbasicinfo_onlyGrp_noModel');
var DataNodeLenRon = WebUtil.getChildNodes(rnpGrpDataRon).length;
if(DataNodeLenRon>0){
SDModel.removeChildNodes(rnpGrpDataRon);
}
var modelOfGrp = this.getModel(grpGlobalArr[0]);
if(modelOfGrp){
var rnpNewGrpDataNodeArr_onlyGrp_noModel = [];
rnpNewGrpDataNodeArr_onlyGrp_noModel['grpname'] = grpGlobalArr[0];
rnpNewGrpDataNodeArr_onlyGrp_noModel['grp_model'] = "";
SetupWizard.setRowDataValue(-1, "rnpbasicinfo_onlyGrp_noModel", rnpNewGrpDataNodeArr_onlyGrp_noModel);
}else{
var rnpNewGrpDataNodeArr_onlyGrp_noModel = [];
rnpNewGrpDataNodeArr_onlyGrp_noModel['grpname'] = grpGlobalArr[0];
rnpNewGrpDataNodeArr_onlyGrp_noModel['grp_model'] = grpGlobalArr[1];
SetupWizard.setRowDataValue(-1, "rnpbasicinfo_onlyGrp_noModel", rnpNewGrpDataNodeArr_onlyGrp_noModel);
SetupWizard.setDataValue("newGrpName", grpGlobalArr[0]);
}
}
if(cmdSts && $.inArray(grpGlobalArr[0], newGrp)!=-1){
newGrp.splice(newGrp.indexOf(grpGlobalArr[0]),1);
}
for(var ng=0;ng<newGrp.length;ng++){
var rnpNewGrpDataNodeArr = [];
rnpNewGrpDataNodeArr['rngroupname'] = newGrp[ng];
rnpNewGrpDataNodeArr['rngroupmodel'] = "";
SetupWizard.setRowDataValue(-1, "rnp_basic_info", rnpNewGrpDataNodeArr);
}
if ($.inArray(grpGlobalArr[0],rnpGrpArr) == -1) {
var rnpGrpDataNodePort = SetupWizard.getDataNode('geports');
var DataNodePortLen = WebUtil.getChildNodes(rnpGrpDataNodePort).length;
if(DataNodePortLen>0){
SDModel.removeChildNodes(rnpGrpDataNodePort);
}
updateRemoteNodeProf.updatePortDetails(grpGlobalArr[0],grpGlobalArr[1]);
var p = 0;
var rnpGrpDataNodedupOnly = SetupWizard.getDataNode('rnpbasicinfo_onlyGrp_noModel');
var rnpGrpDataNodedupOnlyLen = WebUtil.getChildNodes(rnpGrpDataNodedupOnly).length;
if(rnpGrpDataNodedupOnlyLen >0){
var rnpgrpDupOnly_existing_data_row = WebUtil.getChildNodes(rnpGrpDataNodedupOnly)[0];
if(rnpgrpDupOnly_existing_data_row.getAttribute('flag') == 'add'){
rnpGrpDataNodedupOnly.childNodes[0].remove();
p = 1;
}
}
var rnpGrpDataNodedup = SetupWizard.getDataNode('rnp_basic_info');
var rnpGrpDataNodeDupLen = WebUtil.getChildNodes(rnpGrpDataNodedup).length;
if(rnpGrpDataNodeDupLen >0){
for(var rn1=0;rn1<rnpGrpDataNodeDupLen;rn1++){
var rnpgrp_dup_existing_data_row = WebUtil.getChildNodes(rnpGrpDataNodedup)[rn1];
if(rnpgrp_dup_existing_data_row.getAttribute('flag') ===  'add' && p === 1){
rnpGrpDataNodedup.childNodes[rn1].remove();
var rnpNewGrpDataNodeArr_onlyGrp_noModel1 = [];
rnpNewGrpDataNodeArr_onlyGrp_noModel1['rngroupname'] = grpGlobalArr[0];
rnpNewGrpDataNodeArr_onlyGrp_noModel1['rngroupmodel'] = grpGlobalArr[1];
SetupWizard.setRowDataValue(-1, "rnp_basic_info", rnpNewGrpDataNodeArr_onlyGrp_noModel1);
}
}
}
}
var cmd = "show remote-node-profile "+grpGlobalArr[0];
var xDoc = WebUtil.execXml(WebUtil.execCommandContextXml+"?"+cmd);
var dataNode = (xDoc) ? WebUtil.getResult(xDoc) : null;
if(dataNode == null)
{
return;
}
var node = dataNode.getElementsByTagName("data");
var model = "";
for(var n=0;n<node.length;n++) {
if(node[n].childNodes[0].nodeValue.match('model')){
model = $.trim(node[n].childNodes[0].nodeValue).split(" ")[1];
break;
}
}
if(grpGlobalArr[0] && model === ""){
var rnpGrpDataNodePort = SetupWizard.getDataNode('geports');
var DataNodePortLen = WebUtil.getChildNodes(rnpGrpDataNodePort).length;
if(DataNodePortLen>0){
SDModel.removeChildNodes(rnpGrpDataNodePort);
}
updateRemoteNodeProf.updatePortDetails(grpGlobalArr[0],grpGlobalArr[1]);
}
if(grpGlobalArr[0] != selectedGroup){
updateRemoteNodeProf.updateDataModel(grpGlobalArr[0], grpGlobalArr[1]);
updateRemoteNodeProf.updateRemoteNodeList();
}
SetupWizard.setDataValue("rn_profile_name", grpGlobalArr[0])
}
this.summary = function() {
var str = "";
str = "Group: "+grpGlobalArr[0];
str +="<br />Model: "+grpGlobalArr[1];
return str;
}
}
