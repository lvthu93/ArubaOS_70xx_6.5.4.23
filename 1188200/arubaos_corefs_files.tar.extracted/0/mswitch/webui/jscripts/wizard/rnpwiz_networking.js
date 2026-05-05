function rnpwizNetworking() {
this.$parent_div = $('<div />');
this.$parent_div_tunnel = $('<div />');
this.vlanDataArr = null;
var NETDB = [];
var NET_AREA_IDX = 1;
this.init = function() {
rnpNetworkingInfo = this;
var tunnelSourcePopup = '<div style="display: none;" id="source_popup">';
tunnelSourcePopup += '<table style="clear:left">';
tunnelSourcePopup += '<tr><td><input type="radio" class="radio" name="tunnelsource" id="radioIpAddress" value="sip" onclick="rnpNetworkingInfo.openTextFld(this)"/>IP Address</td></tr>';
tunnelSourcePopup += '<tr><td id="ipaddress" style="display:none;padding-left:18px;"><input type="text" id="textSipaddress"/></td></tr>';
tunnelSourcePopup += '<tr><td><input type="radio" class="radio" name="tunnelsource" id="radioScIpAddress" checked="checked" value="scip" onclick="rnpNetworkingInfo.openTextFld(this)" />Controller IP Address</td></tr>';
tunnelSourcePopup += '<tr><td></td></tr>';
tunnelSourcePopup += '<tr><td><input type="radio" class="radio" name="tunnelsource" id="RadioScvlan" value="svlan" onclick="rnpNetworkingInfo.openTextFld(this)" />Vlan</td></tr>';
tunnelSourcePopup += '<tr><td id="scvlan" style="display:none;padding-left:18px;"><select id="selectScVlan"/></select></td></tr>';
tunnelSourcePopup += '<tr><td><input type="radio" class="radio" name="tunnelsource" id="radioSourceNone" value="sourceNone" onclick="rnpNetworkingInfo.openTextFld(this)" />None</td></tr>';
tunnelSourcePopup += '<tr><td></td></tr>';
tunnelSourcePopup += '</td></tr></table></div>';
var tunnelDestPopup = '<div style="display: none;" id="destination_popup">';
tunnelDestPopup += '<table style="clear:left">';
tunnelDestPopup += '<tr><td><input type="radio" class="radio" name="tunneldest" id="radioIpDest" value="dip" onclick="rnpNetworkingInfo.openTextFldDest(this)"/>IP Address</td></tr>';
tunnelDestPopup += '<tr><td id="ipaddressdest" style="display:none;padding-left:18px;"><input type="text" id="textDipaddress"/></td></tr>';
tunnelDestPopup += '<tr><td><input type="radio" class="radio" name="tunneldest" id="radioDeIpAddress" checked="checked" value="destip" onclick="rnpNetworkingInfo.openTextFldDest(this)" />Remote Node master IP</td></tr>';
tunnelDestPopup += '<tr><td></td></tr>';
tunnelDestPopup += '<tr><td><input type="radio" class="radio" name="tunneldest" id="radioDestNone" checked="checked" value="destNone" onclick="rnpNetworkingInfo.openTextFldDest(this)" />None</td></tr>';
tunnelDestPopup += '<tr><td></td></tr>';
tunnelDestPopup += '</td></tr></table></div>';
SetupWizard.setMainHeader("Specify Networking Info for <span style='color:2222cc' class='saucetxt'>"+grpGlobalArr[0]+"</span>");
var str = SetupWizard.getHeader();
str +="<table><tr><td>";
str +="<div id='rnVlanTable'></div></td><td style='width:30px;'></td><td>";
str += "<div id='tunnelId'></div></td>";
str +="</tr></table>";
str += this.createSpanningTree();
str += tunnelSourcePopup;
str += tunnelDestPopup;
var vm = SetupWizard.getMainPanel();
this.htmlStr = str;
vm.innerHTML = this.htmlStr;
this.initVlanTable();
this.initTunnelTable();
this.createVlansTable();
this.createTunnelTable();
this.populateSpanningTreeData();
if($("#enablespantree").is(':checked') == false){
document.getElementById("spm").style.display = "none";
}else{
document.getElementById("spm").style.display = "block";
}
}
this.openTextFld = function(id){
if(id.id === "radioIpAddress"){
$(".popUp_body").find("#ipaddress").show();
$(".popUp_body").find("#scvlan").hide();
}
else if(id.id === "RadioScvlan"){
var allVlans = [];
$(".popUp_body").find("#ipaddress").hide();
$(".popUp_body").find("#scvlan").show();
var vlanIds = this.$parent_div.tablePlugin('getFullDataWithOptions');
for(var v=0;v<vlanIds.length;v++){
if(vlanIds[v].data.vlan_id.match('-')){
var rangeLowVal = parseInt(vlanIds[v].data.vlan_id.split('-')[0]);
var rangeUpVal = parseInt(vlanIds[v].data.vlan_id.split('-')[1]);
for(var w = rangeLowVal; w <= rangeUpVal; w++){
allVlans.push(w.toString()) ;
}
}else{
allVlans.push(vlanIds[v].data.vlan_id.toString()) ;
}
}
$(".popUp_body").find("#selectScVlan").empty();
$(".popUp_body").find("#selectScVlan").append('<option></option>');
for(var y=0;y<allVlans.length;y++){
$(".popUp_body").find("#selectScVlan").append('<option value='+allVlans[y]+'>'+allVlans[y]+'</option>');
}
}
else if(id.id === "radioScIpAddress"){
$(".popUp_body").find("#ipaddress").hide();
$(".popUp_body").find("#scvlan").hide();
}
else if(id.id === "radioSourceNone"){
$(".popUp_body").find("#ipaddress").hide();
$(".popUp_body").find("#scvlan").hide();
}
}
this.openTextFldDest = function(id){
if(id.id === "radioIpDest"){
$(".popUp_body").find("#ipaddressdest").show();
}
else if(id.id === "radioDeIpAddress"){
$(".popUp_body").find("#ipaddressdest").hide();
}
else if(id.id === "radioDestNone"){
$(".popUp_body").find("#ipaddressdest").hide();
}
}
this.showspm = function() {
if($("#enablespantree").is(':checked') == false){
document.getElementById("spm").style.display = "none";
}else{
document.getElementById("spm").style.display = "block";
}
}
this.populateSpanningTreeData = function() {
if(SetupWizard.getDataValue("rnmode") === 'rapid'){
$('#rapid').attr("checked", "checked");
}
else if(SetupWizard.getDataValue("rnmode") === 'rapid-pvst'){
$('#rapidpvst').attr("checked", "checked");
}
if(SetupWizard.getDataValue("spanningTree") === 'true'){
$('#enablespantree').attr('checked', 'checked');
}
else if(SetupWizard.getDataValue("spanningTree") === 'false'){
$('#enablespantree').attr('checked', false);
}
else if(SetupWizard.getDataValue("spanningTree") === ''){
$('#enablespantree').attr('checked', false);
}
var fwtime = "";
if(SetupWizard.getDataNode("forward_time").getAttribute('flag') != 'delete')
var fwtime = SetupWizard.getDataValue("forward_time");
$("#forwardtime").val(fwtime);
var hllotime = "";
if(SetupWizard.getDataNode("hello_time").getAttribute('flag') != 'delete')
var hllotime = SetupWizard.getDataValue("hello_time");
$("#hellotime").val(hllotime);
var mxage = "";
if(SetupWizard.getDataNode("maxage").getAttribute('flag') != 'delete')
var mxage = SetupWizard.getDataValue("maxage");
$("#maxage").val(mxage);
var prio = "";
if(SetupWizard.getDataNode("priority").getAttribute('flag') != 'delete')
var prio = SetupWizard.getDataValue("priority");
$("#priority").val(prio);
}
this.initVlanTable = function(get_cnt) {
var headerkeys = new Array("vlan_name", "vlan_id", "vlan_name_del", "vlan_id_del");
var ix=0, cnt=0, nv=null, nd=null;
this.vlanDataArr = new Array();
var indexfound = false;
nd = SetupWizard.getDataNode("rnp_networking");
while(nv = SetupWizard.getRowData(ix++, "rnp_networking_vlanspool", nd)) {
if(nv.getAttribute("flag") == "delete") continue;
if(!get_cnt) {
var nvp = SDModel.getRowDataValueNode(nv);
var nvpJs = this.convXml(nvp,headerkeys);
this.vlanDataArr.push(nvpJs);
}
cnt++;
}
if(get_cnt) {
return (cnt);
}
var i = 0;
while (netWorking = SetupWizard.getRowData(i, "rnp_networking_vlanspool")) {
if (netWorking.getAttribute("flag") == "delete" || netWorking.getAttribute("flag") == "add") {
i++;
continue;
}
var networkingData = SetupWizard.getRowDataValue(i, "rnp_networking_vlanspool");
if($.trim(networkingData.group) == grpGlobalArr[0] || netWorking.getAttribute('flag') == 'add'){
var vlanname = WebUtil.trimString(networkingData["vlan_name"]);
NETDB[vlanname] = [ ''];
NETDB[vlanname][NET_AREA_IDX] = networkingData["vlan_name"];
}
i++;
}
}
this.initTunnelTable = function(get_cnt) {
var headerkeys_tunnel = new Array("tunnel_id", "tunnel_source", "tunnel_dest", "ospf_area");
var ix=0, cnt=0, nv=null, nd=null;
this.tunnelDataArr = new Array();
var indexfound = false;
nd = SetupWizard.getDataNode("rnp_networking");
while(nv = SetupWizard.getRowData(ix++, "rnp_networking_tunnel", nd)) {
if(nv.getAttribute("flag") == "delete") continue;
if(!get_cnt) {
var nvp = SDModel.getRowDataValueNode(nv);
var nvpJs = this.convXml(nvp,headerkeys_tunnel);
this.tunnelDataArr.push(nvpJs);
}
cnt++;
}
if(get_cnt) {
return (cnt);
}
}
this.convXml = function(o,hk) {
var ix=0, ro = [];
for(ix=0; ix<hk.length; ix++) {
ro.push(o[hk[ix]]);
}
return ro;
}
this.createVlansTable = function() {
var self = this;
$('#rnVlanTable').append(this.$parent_div);
var cellsOptions= [
{
type: 'text',
name: 'vlan_name',
ellipsis: 15,
validation : function(newValue, editObj) {
var valid = true;
if(newValue.length == 0){
editObj[0].select();
SetupWizard.errmsg("Please enter Vlan Name.", editObj[0], this);
valid = false;
}else if(typeof (parseInt(newValue)) === 'number' && !isNaN(parseInt(newValue))){
editObj[0].select();
SetupWizard.errmsg("Please enter valid vlan name (VLAN Name should not start with number).", editObj[0], this);
valid = false;
}
return valid;
}
},
{
type: 'text',
name: 'vlan_id',
ellipsis: 15,
validation : function(newValue, editObj) {
var valid = true;
if (newValue.length == 0) {
editObj[0].select();
SetupWizard.errmsg("Please enter a valid ", editObj[0]);
valid = false;
}
if(newValue!="" && newValue!="--") {
var finalVlanStr = "";
if(newValue.match('-')) {
finalVlanStr = newValue.replace("-", ",").split(',');
}
else {
finalVlanStr = newValue.split(',');
}
for(var p=0;p<finalVlanStr.length;p++){
if (!((parseInt(finalVlanStr[p]) >= 1) && (parseInt(finalVlanStr[p]) < 4095)))
{
SetupWizard.errmsg("Please enter a valid vlan between 1-4094", editObj[0], this);
valid = false;
}
}
}
return valid;
}
}
]
this.$parent_div.tablePlugin({
build_title: true,
build_header: true,
zero_spacing: true,
title_text : 'VLANs',
scroll : 40,
height : 100,
cells_width : [150,80],
header_names : [ "Name","VLAN ID" ],
handlerSelectRow: function() {
if (self.$parent_div.tablePlugin('getDataSelected')[0][0] != 1 ) $buttonDelete[0].button.setState('active');
SetupWizard.clearerrmsg(document.getElementById("errormsg"));
},
handlerDeSelectRow: function() {
$buttonDelete[0].button.setState('disabled');
$buttonNew[0].button.setState('active');
$buttonNew.show();
$buttonDelete.show();
$buttonCancel.hide();
$buttonOK.hide();
SetupWizard.clearerrmsg(document.getElementById("errormsg"));
}
});
var rowOptions = {
preEditingCondition : function() {
var vlanname = this.cells.vlan_name.getValue();
if (NETDB[vlanname])
this.cells.vlan_name.o.isEditable = false;
},
handlerDisableEdit: function() {
var allVlanData = self.$parent_div.tablePlugin('getAllData');
for(var md=0;md<allVlanData.length;md++){
var selectedLineNo = self.$parent_div.tablePlugin('getNumSelected')[0];
if(selectedLineNo !=  md){
var vlanID = allVlanData[md][1];
var selVlanID = allVlanData[selectedLineNo][1];
var vlanName = allVlanData[md][0];
var selVlanName = allVlanData[selectedLineNo][0];
if(selVlanName === vlanName){
SetupWizard.errmsg("Named VLAN already exists.",this.cells.vlan_name.$element[0]);
return false;
}
}
}
}
};
this.$parent_div.tablePlugin('setRowOptions', rowOptions);
this.$parent_div.tablePlugin('setCellsOptions', cellsOptions);
this.$parent_div.tablePlugin('addRows', this.vlanDataArr, false, {status: 'unchanged'});
var $containerButtons = $('<div/>');
var $buttonNew = $('<div>New</div>')
.addClass(NOT_DISABLE_TABLE_CLASS)
.button()
.css('margin-right', '12px');
var $buttonCancel = $('<div>Cancel</div>').button().hide();
var $buttonOK = $('<div>OK</div>').button().hide().css('margin-right', '12px');
$buttonNew[0].button.addHandler('newRow', 'active', function() {
self.$parent_div.tablePlugin('addRow', ['',''], false, {
isUserFill: true
});
$buttonNew.hide();
$buttonCancel.show();
$buttonOK.show();
$buttonDelete.hide();
});
$buttonCancel[0].button.addHandler('newRow', 'active', function() {
self.$parent_div.tablePlugin('disableEdit',false);
SetupWizard.clearerrmsg(document.getElementById("errormsg"));
});
$buttonOK[0].button.addHandler('newRow', 'active', function() {
self.$parent_div.tablePlugin('disableEdit',true);
SetupWizard.clearerrmsg(document.getElementById("errormsg"));
});
var $buttonDelete = $('<div>Delete</div>').button();
$buttonDelete[0].button.setState('disabled');
$buttonDelete.addClass("notDisableTable");
$containerButtons.append($buttonNew);
$containerButtons.append($buttonOK);
$containerButtons.append($buttonCancel);
$containerButtons.append($buttonDelete);
$('#rnVlanTable').append('<br/>');
$('#rnVlanTable').append($containerButtons);
$buttonDelete[0].button.addHandler('newRow', 'active',function() {
SetupWizard.DelPopUp($buttonDelete,self.$parent_div,true);
$('.layout-table').css('display','inline');
});
this.cancel = function(){
SetupWizard.deletecancel($buttonDelete[0],self.$parent_div);
}
}
this.createTunnelTable = function() {
var self = this;
var cellsOptions= [
{
type: 'text',
name: 'tunnel_id',
ellipsis: 10,
validation : function(newValue, editObj) {
var valid = true;
if (newValue.length == 0) {
editObj[0].select();
SetupWizard.errmsg("Please enter a tunnel id ", editObj[0]);
valid = false;
}
if(newValue!=""){
if(newValue!="--" && (parseInt(newValue) <1 || parseInt(newValue) > 2147483647)){
SetupWizard.errmsg("Please enter a valid tunnel id between 1-2147483647", editObj[0], this);
valid = false;
}
}
return valid;
}
},
{
type : 'popUp',
name : 'tunnel_source',
ellipsis : 30,
validation : function(newValue, editObj) {
var valid = true;
return valid;
},
popUp_Controller : {
_constructorController : function() {
if(this.o.initData)
{
if(this.o.initData === ""){
$('input:radio[name=tunnelsource][value=scip]').attr('checked', true);
}
else{
if(this.o.initData.match("controller-ip")){
$('input:radio[name=tunnelsource][value=scip]').attr('checked', true);
}else if(this.o.initData.match("vlan")){
$('input:radio[name=tunnelsource][value=svlan]').attr('checked', true);
$(".popUp_body").find("#ipaddress").hide();
$(".popUp_body").find("#scvlan").show();
var allVlanIds = [];
var vlanIds = self.$parent_div.tablePlugin('getFullDataWithOptions');
for(var v=0;v<vlanIds.length;v++){
if(vlanIds[v].data.vlan_id.match('-')){
var rangeLowVal = parseInt(vlanIds[v].data.vlan_id.split('-')[0]);
var rangeUpVal = parseInt(vlanIds[v].data.vlan_id.split('-')[1]);
for(var w = rangeLowVal; w <= rangeUpVal; w++){
allVlanIds.push(w.toString()) ;
}
}else{
allVlanIds.push(vlanIds[v].data.vlan_id.toString()) ;
}
}
$(".popUp_body").find("#selectScVlan").empty();
$(".popUp_body").find("#selectScVlan").append('<option></option>');
for(var y=0;y<allVlanIds.length;y++){
$(".popUp_body").find("#selectScVlan").append('<option value='+allVlanIds[y]+'>'+allVlanIds[y]+'</option>');
}
$(".popUp_body").find("#selectScVlan").val(this.o.initData.split(" ")[1]);
}
else{
$('input:radio[name=tunnelsource][value=sip]').attr('checked', true);
$(".popUp_body").find("#ipaddress").show();
$(".popUp_body").find("#scvlan").hide();
$(".popUp_body").find("#textSipaddress").val(this.o.initData);
}
}
}else{
$('input:radio[name=tunnelsource][value=sourceNone]').attr('checked', true);
}
},
actionOk : function() {
var valid = true;
var result = [];
if($('input:radio[name=tunnelsource][value=sip]').is(':checked') === true){
result["tunnel_source"] = $(".popUp_body").find("#textSipaddress").val();
}
else if($('input:radio[name=tunnelsource][value=svlan]').is(':checked') === true){
result["tunnel_source"] = $(".popUp_body").find("#selectScVlan").val() === "" ? $(".popUp_body").find("#selectScVlan").val() : "vlan "+$(".popUp_body").find("#selectScVlan").val();
}
else if($('input:radio[name=tunnelsource][value=scip]').is(':checked') === true){
result["tunnel_source"] = "controller-ip";
}
else if($('input:radio[name=tunnelsource][value=sourceNone]').is(':checked') === true){
result["tunnel_source"] = "";
}
if (valid) {
if($('input:radio[name=tunnelsource][value=sip]').is(':checked') === true){
if($(".popUp_body").find("#textSipaddress").val() === ""){
SetupWizard.errmsg("Please enter IP Address", $(".popUp_body").find("#textSipaddress"));
valid = false;
}else{
if (WebUtil.validateIP($(".popUp_body").find("#textSipaddress").val())) {
$(".popUp_body").find("#textSipaddress").select();
SetupWizard.errmsg("Invalid IP Address. It should be in the format 'A.B.C.D'", $(".popUp_body").find("#textSipaddress"));
valid = false;
}
}
}
}
if (!valid)
return;
this.value = result["tunnel_source"];
this.o.callback(this.value);
this.close();
}
},
popUp_View : '#source_popup',
popUp_width : 201
},
{
type : 'popUp',
name : 'tunnel_dest',
ellipsis : 30,
validation : function(newValue, editObj) {
var valid = true;
return valid;
},
popUp_Controller : {
_constructorController : function() {
if(this.o.initData){
if(this.o.initData === ""){
$('input:radio[name=tunneldest][value=destip]').attr('checked', true);
}else{
if(this.o.initData.match("remote-node-master-ip")){
$('input:radio[name=tunneldest][value=destip]').attr('checked', true);
$(".popUp_body").find("#ipaddressdest").hide();
}else{
$('input:radio[name=tunneldest][value=dip]').attr('checked', true);
$(".popUp_body").find("#ipaddressdest").show();
$(".popUp_body").find("#textDipaddress").val(this.o.initData);
}
}
}else{
$('input:radio[name=tunneldest][value=destNone]').attr('checked', true);
}
},
actionOk : function() {
var valid = true;
var result = [];
if($('input:radio[name=tunneldest][value=dip]').is(':checked') === true){
result["tunnel_dest"] = $(".popUp_body").find("#textDipaddress").val();
}
else if($('input:radio[name=tunneldest][value=destip]').is(':checked') === true){
result["tunnel_dest"] = "remote-node-master-ip";
}
if($('input:radio[name=tunneldest][value=destNone]').is(':checked') === true){
result["tunnel_dest"] = "";
}
if (valid) {
if($('input:radio[name=tunneldest][value=dip]').is(':checked') === true){
if($(".popUp_body").find("#textDipaddress").val() === ""){
SetupWizard.errmsg("Please enter IP Address", $(".popUp_body").find("#textDipaddress"));
valid = false;
}else{
if (WebUtil.validateIP($(".popUp_body").find("#textDipaddress").val())) {
$(".popUp_body").find("#textDipaddress").select();
SetupWizard.errmsg("Invalid IP Address. It should be in the format 'A.B.C.D'", $(".popUp_body").find("#textDipaddress"));
valid = false;
}
}
}
}
if (!valid)
return;
this.value = result["tunnel_dest"];
this.o.callback(this.value);
this.close();
}
},
popUp_View : '#destination_popup',
popUp_width : 201
},
{
type: 'text',
name: 'ospf_area',
validation : function(newValue, editObj) {
var valid = true;
if ($.trim(newValue) !== "" && WebUtil.validateIP(newValue)) {
editObj[0].select();
SetupWizard.errmsg("Please enter OSPF area ID ", editObj[0]);
valid = false;
}
return valid;
}
}
];
this.$parent_div_tunnel.tablePlugin({
build_title: true,
build_header: true,
zero_spacing: true,
title_text : 'Tunnels',
scroll : 40,
height : 100,
cells_width : [80,200,200,100],
header_names : ["Tunnel ID", "Source", "Destination", "OSPF Area"],
handlerSelectRow: function() {
if (self.$parent_div_tunnel.tablePlugin('getDataSelected')[0][0] != 1 )
$buttonDelete[0].button.setState('active');
SetupWizard.clearerrmsg(document.getElementById("errormsg"));
},
handlerDeSelectRow: function() {
$buttonDelete[0].button.setState('disabled');
$buttonNew[0].button.setState('active');
$buttonNew.show();
$buttonDelete.show();
$buttonCancel.hide();
$buttonOK.hide();
SetupWizard.clearerrmsg(document.getElementById("errormsg"));
}
});
var rowOptions = {
preEditingCondition : function() {
if(this.cells.tunnel_id.getValue()){
this.cells.tunnel_id.o.isEditable = true;
}
},
handlerDisableEdit: function() {
var allTunnelData = self.$parent_div_tunnel.tablePlugin('getFullDataWithOptions');
for(var mdt=0;mdt<allTunnelData.length;mdt++){
var selectedTunnelNo = self.$parent_div_tunnel.tablePlugin('getNumSelected')[0];
if(selectedTunnelNo !=  mdt){
var extTunnelId = allTunnelData[mdt].data.tunnel_id;
var seltunnelID = allTunnelData[selectedTunnelNo].data.tunnel_id;
if(seltunnelID === extTunnelId){
SetupWizard.errmsg("Tunnel id already exists.",this.cells.tunnel_id.$element[0]);
return false;
}
}
}
}
};
this.$parent_div_tunnel.tablePlugin('setRowOptions', rowOptions);
this.$parent_div_tunnel.tablePlugin('setCellsOptions', cellsOptions);
this.$parent_div_tunnel.tablePlugin('addRows', this.tunnelDataArr, false, {status: 'unchanged'});
$('#tunnelId').empty();
$('#tunnelId').append(this.$parent_div_tunnel);
var $containerButtons = $('<div/>');
var $buttonNew = $('<div>New</div>')
.addClass(NOT_DISABLE_TABLE_CLASS)
.button()
.css('margin-right', '12px');
var $buttonCancel = $('<div>Cancel</div>').button().hide();
var $buttonOK = $('<div>OK</div>').button().hide().css('margin-right', '12px');
$buttonNew[0].button.addHandler('newRow', 'active', function() {
self.$parent_div_tunnel.tablePlugin('addRow', [''], false, {
isUserFill: true
});
$buttonNew.hide();
$buttonCancel.show();
$buttonOK.show();
$buttonDelete.hide();
});
$buttonCancel[0].button.addHandler('newRow', 'active', function() {
self.$parent_div_tunnel.tablePlugin('disableEdit',false);
SetupWizard.clearerrmsg(document.getElementById("errormsg"));
});
$buttonOK[0].button.addHandler('newRow', 'active', function() {
self.$parent_div_tunnel.tablePlugin('disableEdit',true);
SetupWizard.clearerrmsg(document.getElementById("errormsg"));
});
var $buttonDelete = $('<div>Delete</div>').button();
$buttonDelete[0].button.setState('disabled');
$buttonDelete.addClass("notDisableTable");
$containerButtons.append($buttonNew);
$containerButtons.append($buttonOK);
$containerButtons.append($buttonCancel);
$containerButtons.append($buttonDelete);
$('#tunnelId').append('<br/>');
$('#tunnelId').append($containerButtons);
$buttonDelete[0].button.addHandler('newRow', 'active',function() {
SetupWizard.DelPopUp($buttonDelete,self.$parent_div_tunnel,true);
$('.layout-table').css('display','inline');
});
this.cancel = function(){
SetupWizard.deletecancel($buttonDelete[0],self.$parent_div_tunnel);
}
}
this.createSpanningTree = function() {
var str = '<div style="height:50px;"></div><div style="width:100%;mragin-top:5px;">';
str+='<table border="0" style="width:350px;" >';
str+='<tr><td colspan="2"><input  class="radio" style="margin-left: -1px;" id="enablespantree" type="checkbox" onclick="rnpNetworkingInfo.showspm()">Enable Spanning Tree</td>';
str+='</tr><table border="0" style="width:350px;" >';
str+='<table id="spm">';
str+='<tr><td colspan="2" height="8px"></tr><tr><td style="width:90px;">Mode :</td>';
str+='<td><input type="radio" checked=""  value="rapid" class="radiocheckbox" id="rapid" name="modeType">&nbsp;Rapid';
str+='&nbsp;&nbsp;&nbsp;<input type="radio" value="rapid-pvst" class="radiocheckbox" id="rapidpvst"  name="modeType">&nbsp;Rapid-PVST</td></tr>';
str+='<tr><td colspan="2" height="8px"></tr><tr align="left">';
str+='<td>Forward Time :</td>';
str+='<td><input type="text" size="10" id="forwardtime" title="Set a Spanning Tree FORWARD Interval &lt;4-30&gt;" onkeydown="SetupWizard.clearerrmsg()"></td>';
str+='</tr><tr align="left"><td>Hello Time :</td>';
str+='<td><input type="text" size="10" id="hellotime" title="Set a Spanning Tree Hello Interval &lt;1-10&gt;" onkeydown="SetupWizard.clearerrmsg()"></td></tr>';
str+='<tr align="left"><td>Max Age :</td>';
str+='<td><input type="text" size="10" id="maxage" title="Set a Spanning Tree MAX AGE Interval &lt;6-40&gt;" onkeydown="SetupWizard.clearerrmsg()"></td></tr>';
str+='<tr align="left"><td>Priority :</td>';
str+='<td><input type="text" size="10" id="priority" title="Set a Spanning Tree Priority &lt;0-65535&gt;" onkeydown="SetupWizard.clearerrmsg()"></td>';
str+='</tr></table>';
str += '</div>';
return str;
}
this.validate = function() {
if(this.$parent_div.tablePlugin('getAllData', true).length === 0){
SetupWizard.errmsg("Please create at least one vlan.");
return false;
}
if(this.$parent_div_tunnel.tablePlugin('getAllData', true).length === 0){
SetupWizard.errmsg("Please create at least one tunnel.");
return false;
}
if ($(window).data('activeTable')) {
if (!$(window).data('activeTable').tablePlugin('disableEdit')) {
return;
}
}
var helloTime 	= $.trim($("#hellotime").val());
var forwardTime = $.trim($("#forwardtime").val());
var maxAge 		= $.trim($("#maxage").val());
var priority 	= $.trim($("#priority").val());
if(forwardTime && (isNaN(forwardTime) || forwardTime<4 || forwardTime>30)){
SetupWizard.errmsg("Please enter FORWARD Interval <4-30>.");
$("#forwardtime").select();
return false;
}
if(helloTime && (isNaN(helloTime) || helloTime<1 || helloTime>10)){
SetupWizard.errmsg("Please enter HELLO Interval <1-10>.");
$("#hellotime").select();
return false;
}
if(maxAge && (isNaN(maxAge) || maxAge<6 || maxAge>40)){
SetupWizard.errmsg("Please enter  MAX AGE Interval <6-40>.");
$("#maxage").select();
return false;
}
if(priority && (isNaN(priority) || priority<0 || priority>65535)){
SetupWizard.errmsg("Please enter Priority <0 - 65535>.");
$("#priority").select();
return false;
}
return true;
}
this.writeDataXML = function() {
this.writeDataXMLVlans();
this.writeDataSpannTree();
this.writeDataTunnelTable();
}
this.writeDataSpannTree = function() {
if(sptArr.spanningTree === 'false' && $("#enablespantree").is(':checked') === true){
SetupWizard.setDataValue("spanningTree",'true');
}
if(sptArr.spanningTree === 'true' && $("#enablespantree").is(':checked') === false){
SetupWizard.setDataValue("spanningTree",'false');
}
if($("#enablespantree").is(':checked').toString() == sptArr.spanningTree){
SetupWizard.setDataValue("spanningTree",$("#enablespantree").is(':checked').toString());
SetupWizard.getDataNode("spanningTree").removeAttribute('flag');
}
if(sptArr.spanningTree === undefined && $("#enablespantree").is(':checked') === true){
SetupWizard.setDataValue("spanningTree",$("#enablespantree").is(':checked').toString());
}
if(sptArr.spanningTree === undefined && $("#enablespantree").is(':checked') === false){
SetupWizard.setDataValue("spanningTree",$("#enablespantree").is(':checked').toString());
SetupWizard.getDataNode("spanningTree").removeAttribute('flag');
}
if($('input[type=radio][name=modeType]:checked').val() === sptArr.rnmode){
SetupWizard.setDataValue("rnmode",$('input[type=radio][name=modeType]:checked').val());
SetupWizard.getDataNode("rnmode").removeAttribute('flag');
}
if($('input[type=radio][name=modeType]:checked').val() != sptArr.rnmode && $("#enablespantree").is(':checked') === true){
SetupWizard.setDataValue("rnmode",$('input[type=radio][name=modeType]:checked').val());
}
if($('input[type=radio][name=modeType]:checked').val() != sptArr.rnmode && $("#enablespantree").is(':checked') === false){
SetupWizard.setDataValue("rnmode",$('input[type=radio][name=modeType]:checked').val());
SetupWizard.getDataNode("rnmode").removeAttribute('flag');
}
if(sptArr.forward_time === $.trim($("#forwardtime").val())){
SetupWizard.setDataValue("forward_time",$.trim($("#forwardtime").val()));
SetupWizard.getDataNode("forward_time").removeAttribute('flag');
SetupWizard.getDataNode("forward_time_del").removeAttribute('flag');
}
if($.trim($("#forwardtime").val()) !="" && sptArr.forward_time != $.trim($("#forwardtime").val())){
SetupWizard.setDataValue("forward_time",$.trim($("#forwardtime").val()));
SetupWizard.setDataValue("forward_time_del",$.trim($("#forwardtime").val()));
}
if(sptArr.forward_time != undefined && $.trim($("#forwardtime").val()) === "" && sptArr.forward_time != $.trim($("#forwardtime").val())){
SetupWizard.setDataValue("forward_time_del","");
SetupWizard.setDataValue("forward_time",sptArr.forward_time);
SetupWizard.getDataNode("forward_time").setAttribute('flag','delete');
SetupWizard.getDataNode("forward_time_del").setAttribute('flag','update');
}
if(sptArr.hello_time === $.trim($("#hellotime").val())){
SetupWizard.setDataValue("hello_time",$.trim($("#hellotime").val()));
SetupWizard.getDataNode("hello_time").removeAttribute('flag');
SetupWizard.getDataNode("hello_time_del").removeAttribute('flag');
}
if($.trim($("#hellotime").val()) !="" && sptArr.hello_time != $.trim($("#hellotime").val())){
SetupWizard.setDataValue("hello_time",$.trim($("#hellotime").val()));
SetupWizard.setDataValue("hello_time_del",$.trim($("#hellotime").val()));
}
if(sptArr.hello_time != undefined && $.trim($("#hellotime").val()) === "" && sptArr.hello_time != $.trim($("#hellotime").val())){
SetupWizard.setDataValue("hello_time_del","");
SetupWizard.setDataValue("hello_time",sptArr.hello_time);
SetupWizard.getDataNode("hello_time").setAttribute('flag','delete');
SetupWizard.getDataNode("hello_time_del").setAttribute('flag','update');
}
if(sptArr.maxage === $.trim($("#maxage").val())){
SetupWizard.setDataValue("maxage",$.trim($("#maxage").val()));
SetupWizard.getDataNode("maxage").removeAttribute('flag');
SetupWizard.getDataNode("maxage_del").removeAttribute('flag');
}
if($.trim($("#maxage").val()) !="" && sptArr.maxage != $.trim($("#maxage").val())){
SetupWizard.setDataValue("maxage",$.trim($("#maxage").val()));
SetupWizard.setDataValue("maxage_del",$.trim($("#maxage").val()));
}
if(sptArr.maxage != undefined && $.trim($("#maxage").val()) === "" && sptArr.maxage != $.trim($("#maxage").val())){
SetupWizard.setDataValue("maxage_del","");
SetupWizard.setDataValue("maxage",sptArr.maxage);
SetupWizard.getDataNode("maxage").setAttribute('flag','delete');
SetupWizard.getDataNode("maxage_del").setAttribute('flag','update');
}
if(sptArr.priority === $.trim($("#priority").val())){
SetupWizard.setDataValue("priority",$.trim($("#priority").val()));
SetupWizard.getDataNode("priority").removeAttribute('flag');
SetupWizard.getDataNode("priority_del").removeAttribute('flag');
}
if($.trim($("#priority").val()) !="" && sptArr.priority != $.trim($("#priority").val())){
SetupWizard.setDataValue("priority",$.trim($("#priority").val()));
SetupWizard.setDataValue("priority_del",$.trim($("#priority").val()));
}
if(sptArr.priority != undefined && $.trim($("#priority").val()) === "" && sptArr.priority != $.trim($("#priority").val())){
SetupWizard.setDataValue("priority_del","");
SetupWizard.setDataValue("priority",sptArr.priority);
SetupWizard.getDataNode("priority").setAttribute('flag','delete');
SetupWizard.getDataNode("priority_del").setAttribute('flag','update');
}
}
this.writeDataXMLVlans = function() {
var VlansIdsPresentInTable = [];
var vlansNeedToDelete = [];
this.$parent_div.tablePlugin('disableEdit', true);
var tableData = this.$parent_div.tablePlugin('getFullDataWithOptions');
var deletedRows = 0;
var valnTabData = this.$parent_div.tablePlugin('getAllData');
for (var i = 0; i< valnTabData.length; i++) {
var vvlanidArr1  = (valnTabData[i][1]).split(",");
for(var d1 = 0; d1 < vvlanidArr1.length; d1++){
if(vvlanidArr1[d1].match('-')){
var rangeLowVal1 = parseInt(vvlanidArr1[d1].split('-')[0]);
var rangeUpVal1 = parseInt(vvlanidArr1[d1].split('-')[1]);
for(var w1 = rangeLowVal1; w1 <= rangeUpVal1; w1++){
VlansIdsPresentInTable.push(w1.toString()) ;
}
}else{
VlansIdsPresentInTable.push(vvlanidArr1[d1].toString()) ;
}
}
}
for (var i = 0; i< tableData.length; i++) {
var status = tableData[i].options.status;
tableData[i].data.group = grpGlobalArr[0];
tableData[i].data.vlan_name = tableData[i].data.vlan_name;
var sn = tableData[i].options.initSerialNumber;
var id = sn;
if (sn >= 0) {
id = sn + deletedRows;
var nd = SetupWizard.getRowData(id, "rnp_networking_vlanspool");
while (nd.getAttribute("flag") == "delete") {
deletedRows++;
id++;
nd = SetupWizard.getRowData(id, "rnp_networking_vlanspool");
}
}
if (status == 'new' || status == 'modified') {
var vlanidArr  = tableData[i].data.vlan_id.split(",");
var copyVlanArr = [];
for(var d = 0; d < vlanidArr.length; d++){
if(vlanidArr[d].match('-')){
var rangeLowVal = parseInt(vlanidArr[d].split('-')[0]);
var rangeUpVal = parseInt(vlanidArr[d].split('-')[1]);
for(var w = rangeLowVal; w <= rangeUpVal; w++){
copyVlanArr.push(w.toString()) ;
}
}else{
copyVlanArr.push(vlanidArr[d].toString()) ;
}
}
var uniqueVlanArr = copyVlanArr.filter(function(itm,i,copyVlanArr){
return i == copyVlanArr.indexOf(itm);
});
var sortedVlanArr = uniqueVlanArr.sort(function(a,b){
return parseInt(a)-parseInt(b)
});
var finalVlanArr = updateRemoteNodeProf.getConsecutiveArrayElement(sortedVlanArr);
var vlanFinalStrToArr = finalVlanArr.toString().split(",");
var vlanDataNode = SetupWizard.getDataNode('rnp_networking_vlansid');
var vlanDataNodeLen = WebUtil.getChildNodes(vlanDataNode).length;
var vlansToConf = [];
for(var vln=0;vln<vlanDataNodeLen;vln++){
var vlan_existing_data_row = WebUtil.getChildNodes(vlanDataNode)[vln];
if(vlan_existing_data_row.hasChildNodes())
var vlanIds = vlan_existing_data_row.childNodes[2].firstChild.nodeValue;
vlansToConf.push(vlanIds)
}
var vlanDifference = [];
$.grep(vlanFinalStrToArr, function(el) {
if (jQuery.inArray(el, vlansToConf) == -1) vlanDifference.push(el);
});
var rnpGrpDataNodeArrNet1 = [];
for(var g=0;g<vlanDifference.length;g++){
rnpGrpDataNodeArrNet1['group'] = tableData[i].data.group;
rnpGrpDataNodeArrNet1['vlanname'] = tableData[i].data.vlan_name;
rnpGrpDataNodeArrNet1['vlanid'] = parseInt(vlanDifference[g]);
SetupWizard.setRowDataValue(-1, "rnp_networking_vlansid", rnpGrpDataNodeArrNet1);
}
var rnpGrpDataNodeArrNet = [];
var vlanStr = [];
for(var f = 0;f<finalVlanArr.length; f++){
if(finalVlanArr[f].length > 1){
var UpVal = finalVlanArr[f][finalVlanArr[f].length-1];
var LowVal = finalVlanArr[f][0];
vlanStr.push(LowVal+"-"+UpVal);
}else{
vlanStr.push(finalVlanArr[f]);
}
}
rnpGrpDataNodeArrNet['group'] = tableData[i].data.group;
rnpGrpDataNodeArrNet['vlan_name'] = tableData[i].data.vlan_name;
rnpGrpDataNodeArrNet['vlan_id'] = vlanStr.toString();
rnpGrpDataNodeArrNet['vlan_name_id'] = tableData[i].data.vlan_name+" "+vlanStr.toString();
rnpGrpDataNodeArrNet['vlan_id_del'] = vlanStr.toString();
rnpGrpDataNodeArrNet['vlan_name_del'] = tableData[i].data.vlan_name;
var vlanPoolDataNode = SetupWizard.getDataNode('rnp_networking_vlanspool');
var vlanPoolDataNodeLen = WebUtil.getChildNodes(vlanPoolDataNode).length;
for(var vlnPl=0;vlnPl<vlanPoolDataNodeLen;vlnPl++){
var vlan_pool_existing_data_row = WebUtil.getChildNodes(vlanPoolDataNode)[vlnPl];
if(vlan_pool_existing_data_row.hasChildNodes()){
var grp = vlan_pool_existing_data_row.childNodes[0].firstChild.nodeValue;
var namedVln = vlan_pool_existing_data_row.childNodes[2].firstChild.nodeValue;
if(rnpGrpDataNodeArrNet['group'] === grp && rnpGrpDataNodeArrNet['vlan_name'] === namedVln){
vlan_pool_existing_data_row.remove();
vlanPoolDataNodeLen -=1;
}
}
}
SetupWizard.setRowDataValue(-1, "rnp_networking_vlanspool", rnpGrpDataNodeArrNet);
}
else if (status == 'deleted') {
var nd = SetupWizard.getRowData(id, "rnp_networking_vlanspool");
if(nd.getAttribute("flag") == "add") {
var vlanPoolDataNodeDel = SetupWizard.getDataNode('rnp_networking_vlanspool');
var vlan_pool_existing_data_row_del = WebUtil.getChildNodes(vlanPoolDataNodeDel)[id];
SetupWizard.removeRowData(id, "rnp_networking_vlanspool");
tableData.length -=1;
} else {
var vlanIdsToBeDel = nd.childNodes[1].firstChild.nodeValue;
var vlanidArr2  = vlanIdsToBeDel.split(",");
var copyVlanArr2 = [];
for(var d2 = 0; d2 < vlanidArr2.length; d2++){
if(vlanidArr2[d2].match('-')){
var rangeLowVal2 = parseInt(vlanidArr2[d2].split('-')[0]);
var rangeUpVal2 = parseInt(vlanidArr2[d2].split('-')[1]);
for(var w2 = rangeLowVal2; w2 <= rangeUpVal2; w2++){
copyVlanArr2.push(w2.toString()) ;
}
}else{
copyVlanArr2.push(vlanidArr2[d2].toString()) ;
}
}
for(var p=0; p< copyVlanArr2.length;p++){
vlansNeedToDelete.push(copyVlanArr2[p]);
}
nd.setAttribute("flag","delete");
}
}
}
var vlanDifference = [];
$.grep(vlansNeedToDelete, function(el) {
if (jQuery.inArray(el, VlansIdsPresentInTable) == -1) vlanDifference.push(el);
});
for(var s = 0; s < vlanDifference.length; s++){
var vlanDataNode = SetupWizard.getDataNode('rnp_networking_vlansid');
var vlanDataNodeLen = WebUtil.getChildNodes(vlanDataNode).length;
var vlansToConf = [];
for(var vln=0;vln<vlanDataNodeLen;vln++){
var vlan_existing_data_row = WebUtil.getChildNodes(vlanDataNode)[vln];
if(vlan_existing_data_row.hasChildNodes())
var vlanIds = vlan_existing_data_row.childNodes[2].firstChild.nodeValue;
if(vlanIds == vlanDifference[s]){
vlan_existing_data_row.setAttribute("flag", "delete")
}
}
}
}
this.removeduplicate = function(arr){
var tmp = [];
for(var i = 0; i < arr.length; i++){
if(tmp.indexOf(arr[i]) == -1){
tmp.push(arr[i]);
}
}
return tmp;
}
this.writeDataTunnelTable = function() {
this.$parent_div_tunnel.tablePlugin('disableEdit', true);
var tableData = this.$parent_div_tunnel.tablePlugin('getFullDataWithOptions');
var deletedRows = 0;
for (var i = 0; i< tableData.length; i++) {
var status = tableData[i].options.status;
tableData[i].data.group = grpGlobalArr[0];
var sn = tableData[i].options.initSerialNumber;
var id = sn;
if (sn >= 0) {
id = sn + deletedRows;
var nd = SetupWizard.getRowData(id, "rnp_networking_tunnel");
while (nd.getAttribute("flag") == "delete") {
deletedRows++;
id++;
nd = SetupWizard.getRowData(id, "rnp_networking_tunnel");
}
}
if (status == 'new' || status == 'modified') {
confTunnelId.push(tableData[i].data.tunnel_id);
tableData[i].data.tunnel_source_del = "";
tableData[i].data.tunnel_dest_del = "";
tableData[i].data.ospf_area_del = "";
SetupWizard.setRowDataValue(id, "rnp_networking_tunnel", tableData[i].data);
} else if (status == 'deleted') {
var nd = SetupWizard.getRowData(id, "rnp_networking_tunnel");
if(nd.getAttribute("flag") == "add") {
SetupWizard.removeRowData(id, "rnp_networking_tunnel");
} else {
nd.setAttribute("flag","delete");
var delTunnelId = nd.childNodes[1].firstChild.nodeValue;
if(confTunnelId.indexOf(delTunnelId) !=-1)
confTunnelId.splice($.inArray(delTunnelId, confTunnelId),1);
}
}
}
}
this.summary = function() {
var str = "";
var sp = "";
var dn = WebUtil.getChildNodes(SetupWizard.getDataNode('rnp_networking_vlanspool'));
var vlanLen = 0;
for(var su = 0; su < dn.length; su++){
if(dn[su].childNodes[1].firstChild.nodeValue){
vlanLen++;
}
}
str = "VLANs: "+vlanLen;
if(SetupWizard.getDataNode('spanningTree').firstChild)
sp = SetupWizard.getDataNode('spanningTree').firstChild.nodeValue === 'true' ? 'Enabled' : 'Disabled';
str +="<br />Spanning tree: "+sp;
return str;
}
}
