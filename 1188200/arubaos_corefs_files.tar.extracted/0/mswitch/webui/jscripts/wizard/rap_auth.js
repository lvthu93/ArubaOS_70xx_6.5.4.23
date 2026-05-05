function rap_auth() {
this.htmlStr = null;
$.ui.popUpComponent.defaults.errormsg_id = 'errormsg_pop';
this.showmethod = function(){
var str="";
var text= [];
var methodval = WebUtil.getChildNodes(SetupWizard.getDataSrcNode("authmethod"));
str +="<div id ='auth_method' class='wizard-labelcell'>";
str +="Authentiation method: ";
str +="<select id='method_text' onchange = 'SetupWizard.currPanelFunc.resetsrvlist()'>";
for (var i=0; i < methodval.length;i++){
text[i]=methodval[i].firstChild.nodeValue
str +="<option value = '"+text[i]+"'";
var setval = SetupWizard.getDataValue("method",SetupWizard.portcdgnode);
var optionValue = this.convertAuthMethod(text[i]);
if(setval == text[i])
str +=" selected ";
str += ">"+ optionValue +"</option>";
}
str +="</select></div>";
return str;
}
this.resetsrvlist  = function(){
SetupWizard.clearerrmsg(document.getElementById("errormsg"));
var mthval = document.getElementById('method_text').value;
var configmthval = SetupWizard.getDataValue("method",SetupWizard.portcdgnode);
if(mthval != configmthval)
this.serversList.tablePlugin('deleteRowAll');
else
this.getKnownServersList();
}
this.convertAuthMethod = function(method) {
var convertIn = ['dot1x', 'mac', 'captive-portal'];
var convertOut = ['802.1x', 'MAC', 'Captive Portal'];
return $.inArray(method, convertIn) >=0 ? convertOut[$.inArray(method, convertIn)] : SetupWizard.capWords(method);
}
this.SetAuthMethod= function(){
var mthval = document.getElementById('method_text');
var cp = SetupWizard.getDataNode("captive_portal", SetupWizard.portcdgnode);
SetupWizard.setDataValue("method", mthval.value,SetupWizard.portcdgnode);
if(mthval.value !="captive-portal")
SetupWizard.setDataValue("enable", "false", cp);
}
this.getCurrentWizard = function() {
var curWiz = WebUtil.getChildNodes(SetupWizard.menuData[SetupWizard.currTaskID])[0].nodeName;
if (curWiz == 'config_wiredlan') {
this.currentWizard = 'wired';
} else if (curWiz == 'config_wlan') {
this.currentWizard = 'wireless';
} else if (curWiz == 'config_raps') {
this.currentWizard = 'raps';
}
}
this.htmlInit = function () {
this.getCurrentWizard();
var str = '';
if (!(this.currentWizard == 'raps')) {
SetupWizard.setMainHeader();
str = SetupWizard.getHeader();
}
str += '<div id = "auth">';
if (this.currentWizard == 'wired') {
str +=this.showmethod();
}
var hideCheckbox = !(this.currentWizard == 'raps') ? 'style="display:none;"' : '';
str += '<span ' +  hideCheckbox + '><input class="step3_checkbox input-checkbox" name="step3" type="checkbox" checked><label for="step3">Require user authentication at initial setup time</label><br /></span>';
str += '<span class="switchable_3">Ordered list of Authentication servers: </span>';
str += '<table class="switchable_3" style="margin-left:-3px">';
str += '<tr>';
str += '<td>';
str += '<div class="step3_serversList"></div>';
str += '</td>';
str += '<td width="33px">';
str += '<div class="buttonPE step3_button_up" >Up</div><br />';
str += '<div class="buttonPE step3_button_down">Down</div>';
str += '</td>';
str += '</tr>';
str += '<tr>';
str += '<td>';
str += '<div class="buttonPE step3_button_add">Add</div>';
str += '<div class="buttonPE step3_button_edit" >Edit</div>';
str += '<div class="buttonPE step3_button_remove">Remove</div>';
str += '</td>';
str += '<td/>';
str += '</tr>';
str += '</table>';
str += '</div>';
var vm = SetupWizard.getMainPanel();
if (this.currentWizard == 'raps') {
vm = $(vm).find('.c-body .step3')[0];
utilRappPE.showPage (3);
}
vm.innerHTML = str;
this.pagedisplay = true;
if (SetupWizard.deploy == 'remote'){
var header_text  = new wired_access();
header_text.fillHeader();
}
}
this.init = function() {
this.htmlInit();
if (this.currentWizard == 'wireless') {
this.elt = SetupWizard.getRowData(SetupWizard.currRowIndex, "wlans");
this.serversListName = 'servers';
} else if (this.currentWizard == 'raps') {
this.elt = SetupWizard.getDataNode("config_cmn");
this.serversListName = 'auth_server_name';
} else if (this.currentWizard == 'wired') {
this.elt =SetupWizard.portcdgnode;
this.serversListName = 'servers';
$('.rap_grpdiv').text(SetupWizard.currentGroup);
}
this.eltCmn = SetupWizard.getDataNode("config_cmn");
var buttons_state = [];
var self = this;
this.buttonUp = $("#auth .step3_button_up").notDisableTablePlugin();
this.buttonDown = $("#auth .step3_button_down").notDisableTablePlugin();
this.buttonEdit = $("#auth .step3_button_edit").notDisableTablePlugin();
this.buttonRemove = $("#auth .step3_button_remove");
this.buttonAdd = $("#auth .step3_button_add");
this.knownServersList = $( '#auth .step3_known_servers_list' );
this.serversList = $( '#auth .step3_serversList' );
this.radiusServers = [];
this.ldapServers = [];
this.getServersData();
this.authWarningShown = false;
this.buttonUp.button({init_state: "disabled"});
this.buttonDown.button({init_state: "disabled"});
this.buttonAdd.button({});
this.buttonEdit.button({init_state: "disabled"});
this.buttonRemove.button({init_state: "disabled"});
this.buttonRemove.addClass("notDisableTable");
$("#auth .step3_checkbox").click(function() {
SetupWizard.clearerrmsg();
if (this.checked) {
$('.switchable_3').show();
} else {
$('.switchable_3').hide();
}
});
this.buttonAdd[0].button.addHandler('add', 'active', function() {
self.showPopUpAddServer(self.buttonAdd);
SetupWizard.clearerrmsg(document.getElementById("errormsg"));
});
this.buttonEdit[0].button.addHandler('edit', 'active', function() {
self.showEditDialog(self.buttonEdit);
});
this.knownServersList.tablePlugin();
this.serversList.tablePlugin({
handlerAddRow: function() {
},
handlerDeleteRow: function() {
},
handlerSelectRow: function() {
self.buttonUp[0].button.setState('active');
self.buttonDown[0].button.setState('active');
self.buttonRemove[0].button.setState('active');
var currentServerName = self.serversList.tablePlugin('getDataSelected')[0][0];
if (currentServerName.toLowerCase() != "internal") {
self.buttonEdit[0].button.setState('active');
}
self.buttonAdd[0].button.setState('disabled');
SetupWizard.clearerrmsg(document.getElementById("errormsg"));
},
handlerDeSelectRow: function() {
self.buttonAdd[0].button.setState('active');
self.buttonUp[0].button.setState('disabled');
self.buttonDown[0].button.setState('disabled');
self.buttonEdit[0].button.setState('disabled');
self.buttonRemove[0].button.setState('disabled');
SetupWizard.clearerrmsg(document.getElementById("errormsg"));
}
});
var cellsOptions = [
{
type: 'simple',
name: 'name',
ellipsis: 22
},
{
type: 'hidden',
name: 'server_type'
}
];
this.serversList.tablePlugin('setCellsOptions', cellsOptions);
this.knownServersList.tablePlugin('setCellsOptions', cellsOptions);
this.getKnownServersList();
this.buttonUp[0].button.addHandler('moveUP', 'active', function() {
self.serversList.tablePlugin('moveRowSelected', true);
});
this.buttonDown[0].button.addHandler('moveDown', 'active', function() {
self.serversList.tablePlugin('moveRowSelected', false);
});
this.buttonRemove[0].button.addHandler('remove', 'active', function() {
SetupWizard.DelPopUp(self.buttonRemove,self.serversList,true)
});
this.cancel = function(){
SetupWizard.deletecancel(self.buttonRemove[0],self.serversList);
}
if($.browser.msie) {
$("#auth .step3_button_up")[0].style.width = $("#auth .step3_button_down")[0].clientWidth;
$("#auth .step3_serversList").width($("#auth .step3_serversList").width()+5);
}
}
this.getServersData = function () {
var self = this;
var result = utilRappPE.getDataRows("auth_rad_servers", this.eltCmn);
$.each(result, function(i) {
self.radiusServers.push(result[i]);
})
result = utilRappPE.getDataRows("auth_ldap_servers", this.eltCmn);
$.each(result, function(i) {
self.ldapServers.push(result[i]);
})
}
this.getKnownServersList = function () {
var k = 0;
var np = [];
var result = [];
while (np = SetupWizard.getRowData(k++, this.serversListName, this.elt)) {
var nvp = SDModel.getRowDataValueNode(np);
if (np.getAttribute("flag")!="delete") {
result.push(nvp);
if (this.elt.getAttribute("flag") == 'add' && np.getAttribute("flag")==null && this.currentWizard == 'wired'){
np.setAttribute("flag",'add');
}
}
}
var newArr = [];
$.each(result, function(i){
var position = result[i].position ? result[i].position : i+1;
newArr[position-1] = result[i];
});
delete result;
this.serversList.tablePlugin('addRows', newArr, false, {status: 'unchanged'});
}
this.showPopUpAddServer = function($parent) {
var $parentThis = this;
var radWidth = $.browser.msie ? 245 : 225;
var knownWidth = $.browser.msie ? 321 : 300;
$parent.popUpComponent({
controller : {
_constructorController: function() {
this.close = function() {
if(this.$e[0].className.indexOf('buttonPE') != -1) {
var className = this.$e[0].className.replace("pressed", "active");
this.$e[0].className = className;
}
this.$container.remove();
this.$wrapper.remove();
$(window).data('activeTable', null);
$parentThis.authWarningShown = false;
document.getElementById('mainpanel').style.overflowY='auto';
}
var self = this;
this.authKnownRadio = this.$body.find('.auth_known');
this.authNewRadio = this.$body.find('.auth_new');
this.authNewRadio[0].checked = true;
this.newList = this.$body.find(".new_server");
this.knownList = this.$body.find(".known");
this.radiusRadio = this.$body.find('.auth_type');
this.radiusRadio[0].checked = true;
this.ldapRadio = this.$body.find('.auth_typeLDAP');
this.knownServersListPopUp = this.$body.find('.step3_known_servers_list');
this.knownServersListPopUp.tablePlugin({
catchClickOption: {
cancelBubble: true
}
});
this.authKnownRadio.click(function() {
var serverLists_count = $('.step3_known_servers_list').tablePlugin('getCountRows')
if(serverLists_count == 1){
$('.step3_known_servers_list').tablePlugin('selectRowByNum',serverLists_count - 1);
}
SetupWizard.clearerrmsg();
self.newList.hide();
self.knownList.show();
self.$container.width(radWidth);
Util.setVerticalScrollBar(self);
});
this.authNewRadio.click(function() {
SetupWizard.clearerrmsg();
self.knownList.hide();
self.newList.show();
Util.setVerticalScrollBar(self);
if (self.radiusRadio[0].checked) {
self.$container.width(radWidth)
} else {
self.$container.width(knownWidth)
}
SetupWizard.focustext(self.$body[0]);
});
this.radiusRadio.click(function() {
SetupWizard.clearerrmsg();
self.$container.width(radWidth);
self.newList.find('.ldap').hide();
self.newList.find('.radius').show();
SetupWizard.focustext(self.$body[0]);
Util.setVerticalScrollBar(self);
});
this.ldapRadio.click(function() {
self.$container.width(knownWidth)
SetupWizard.clearerrmsg();
self.newList.find('.radius').hide();
self.newList.find('.ldap').show();
SetupWizard.focustext(self.$body[0]);
Util.setVerticalScrollBar(self);
});
this.ldapRadio.disable = function(value) {
self.ldapRadio[0].disabled = value;
if (value) {
self.ldapRadio.parent("label").addClass("disabled");
self.radiusRadio[0].click();
} else {
self.ldapRadio.parent("label").removeClass("disabled");
}
}
this.radiusRadio.disable = function(value) {
self.radiusRadio[0].disabled = value;
if (value) {
self.radiusRadio.parent("label").addClass("disabled");
self.ldapRadio[0].click();
} else {
self.radiusRadio.parent("label").removeClass("disabled");
}
}
var cellsOptions = [
{
type: 'simple',
name: 'name',
ellipsis: 30
},
{
type: 'hidden',
name: 'server_type'
}
];
this.knownServersListPopUp.tablePlugin('setCellsOptions', cellsOptions);
var result = ["Internal"];
this.knownServersListPopUp.tablePlugin('addRow', result);
$.each($parentThis.radiusServers, function(i){
$.extend($parentThis.radiusServers[i], {server_type: 'radius'});
});
this.knownServersListPopUp.tablePlugin('addRows', $parentThis.radiusServers);
$.each($parentThis.ldapServers, function(i){
$.extend($parentThis.ldapServers[i], {server_type: 'ldap'});
});
this.knownServersListPopUp.tablePlugin('addRows', $parentThis.ldapServers);
var dataSrcNode = SetupWizard.getDataSrcNode("ldap_filter").parentNode;
var radiusServersPresent = false;
var ldapServersPresent = false;
$.each($parentThis.serversList.tablePlugin('getAllData', true), function() {
switch (this["server_type"].toUpperCase()) {
case "RADIUS":
radiusServersPresent = true;
break;
case "LDAP":
ldapServersPresent = true;
break;
}
});
this.ldapRadio.disable(radiusServersPresent);
this.radiusRadio.disable(ldapServersPresent);
this.$body.find('tr.radius .authport').val(SetupWizard.getDataValue('authport', dataSrcNode));
this.$body.find('tr.radius .accport').val(SetupWizard.getDataValue('accport', dataSrcNode));
this.$body.find('tr.ldap .authport').val(SetupWizard.getDataValue('ldap_authport', dataSrcNode));
this.$body.find('tr.ldap .key_attr').val(SetupWizard.getDataValue('ldap_keyattr', dataSrcNode));
this.$body.find('tr.ldap .filter').val(SetupWizard.getDataValue('ldap_filter', dataSrcNode));
this.$body.find('tr.ldap .admin_passwd').val(SetupWizard.getDataValue('ldap_adminpasswd', dataSrcNode));
this.$body.find('tr.ldap .admin_passwd_retype').val(SetupWizard.getDataValue('ldap_adminpasswd', dataSrcNode));
SetupWizard.focustext(this.$body[0]);
Util.setVerticalScrollBar(this);
},
actionOk: function () {
var valid = true;
if (this.authNewRadio[0].checked) {
var result = [];
var $inputs = this.$body.find('tr:visible input:text, tr:visible input:password');
var serverType = this.radiusRadio[0].checked ? 'radius' : 'ldap';
SetupWizard.clearerrmsg();
$.each($inputs, function() {
var node_name = $.trim($(this).attr("class").replace(/text-input/i, ""));
value = $(this).val();
if (valid) {
if (node_name == "ip") {
value = $.trim(value);
if (WebUtil.validateIP(value)) {
SetupWizard.errmsg("Invalid IP Address. It should be in the format '12.34.56.78'", this);
valid = false;
}
} else if (node_name == "name") {
valid = authentication_ldap(value, this);
if ( valid && (value.length < 1 || value.length > 32)) {
SetupWizard.errmsg("Name must be set and shouldn't be longer than 32 characters", this);
valid = false;
}
else {
var duplicate = false;
$.each($parentThis.serversList.tablePlugin('getAllData', true), function() {
if (this['name'] == value) {
duplicate = true;
}
});
if (duplicate) {
SetupWizard.errmsg("Server already in the list", this);
valid = false;
}
}
} else if (node_name == "base_dn"){
value = $.trim(value);
valid = authentication_ldap(value, this);
if ( valid && (value.length < 1)) {
SetupWizard.errmsg("Base Distinguished name must be set", this);
valid = false;
}
}else if (node_name == "admin_dn"){
value = $.trim(value);
valid = authentication_ldap(value, this);
if (valid && (value.length < 1)) {
SetupWizard.errmsg("Admin Distinguished name must be set", this);
valid = false;
}
}else if (node_name == "admin_passwd") {
valid = authentication_ldap(value, this);
if (valid && (value.length < 1 || value.length > 64)) {
SetupWizard.errmsg("Please, specify Admin password (1-64 chars long)", this);
valid = false;
}
}
else if (node_name == "authport") {
if (!(value >= 1 && value <= 65535)) {
SetupWizard.errmsg("Auth port must be between 1 and 65535", this);
valid = false;
}
} else if (node_name == "accport") {
if (!(value >= 1 && value <= 65535)) {
SetupWizard.errmsg("Acct port must be between 1 and 65535", this);
valid = false;
}
} else if (node_name == "sharedkey") {
if ((value.length < 1 || value.length > 256)) {
SetupWizard.errmsg("Please, specify shared key (1-256 chars long)", this);
valid = false;
}else if (value.match(/([^\\]["])/)){
valid = false;
SetupWizard.errmsg("Please prefix double quote with backslash",this);
} else if (value.match(/([\\][^"])|[\\]$/ )){
valid = false;
SetupWizard.errmsg("Trailing backslash is not allowed",this);
}
}
}
result[node_name] = value;
});
if (valid && result["sharedkey"] &&  result["sharedkey"] != result["sharedkey_retype"]) {
SetupWizard.errmsg("Shared key and Retype key do not match", this.$body.find('.sharedkey_retype')[0]);
valid = false;
}
if (valid && result["admin_passwd"] &&  result["admin_passwd"] != result["admin_passwd_retype"]) {
SetupWizard.errmsg("Admin password and retype do not match", this.$body.find('.admin_passwd_retype')[0]);
valid = false;
}
if (valid && result["name"] && result["name"].toLowerCase() == "internal") {
SetupWizard.errmsg("Cannot add Internal server", this.$body.find('.name')[0]);
valid = false;
}
if (valid) {
var res = $parentThis.radiusServers;
var resLDAP = $parentThis.ldapServers;
for (var i = 0; i<res.length; i++) {
if (result["name"].toLowerCase() == res[i]['name'].toLowerCase()) {
SetupWizard.errmsg("Server already exists", this.$body.find('.name')[0]);
valid = false;
}
}
for (var i = 0; i<resLDAP.length; i++) {
if (result["name"] == resLDAP[i]['name']) {
SetupWizard.errmsg("Server already exists", this.$body.find('.name')[0]);
valid = false;
}
}
}
if (!valid) {
return;
}
var srvlist = [];
srvlist['name'] = result['name'];
srvlist['server_type'] = serverType.toUpperCase();
$parentThis.serversList.tablePlugin('addRow', srvlist);
SetupWizard.currPanelFunc[serverType+'Servers'].push(result);
this.close();
} else {
var result = this.knownServersListPopUp.tablePlugin('getDataSelected', true);
if (result.length == 0) {
SetupWizard.errmsg("Please, select at least one server");
valid = false;
} else {
var target = $parentThis.serversList.tablePlugin('getAllData', true);
$.each(target, function(i) {
$.each(result, function (j) {
if (target[i]['name']==result[j]['name']) {
valid = false;
SetupWizard.errmsg("Server already in the list");
}
if (((target[i]['server_type'].toLowerCase() == "radius") && (result[j]['server_type'].toLowerCase() == "ldap")) ||
((target[i]['server_type'].toLowerCase() == "ldap") && (result[j]['server_type'].toLowerCase() == "radius"))) {
valid = false;
SetupWizard.errmsg("You cannot configure a Radius and LDAP server in the same group from the wizard – please use the WebUI if this is required", this);
}
});
});
}
if (!valid) {
return;
}
$parentThis.serversList.tablePlugin('addRow', result[0]);
this.close();
}
}
},
view       : '#auth_dialog',
modal      : true,
width      : $.browser.mozilla ? radWidth+20 :radWidth
})
}
this.showEditDialog = function($parent) {
var self = this;
$parent.popUpComponent({
controller : {
_constructorController: function() {
var dataFull = self.serversList.tablePlugin('getDataSelected', true);
this.$body.find('.name').text(dataFull[0]['name']);
this.$body.find('.server_type').text(dataFull[0]['server_type']);
var data = [];
var serverType = dataFull[0]['server_type'].toLowerCase();
if (serverType == 'radius') {
this.$body.find('.ldap').hide();
this.$body.find('.radius').show();
SetupWizard.focustext(this.$body[0]);
} else {
this.$container.width(300);
this.$body.find('.radius').hide();
this.$body.find('.ldap').show();
SetupWizard.focustext(this.$body[0]);
}
for (var i=0; i<self[serverType+"Servers"].length; i++) {
if (self[serverType+"Servers"][i]['name']== dataFull[0]['name']) {
data = self[serverType+"Servers"][i];
break;
}
}
for (name in data) {
this.$body.find('.'+name).val(data[name] || "");
if (name == 'sharedkey' || name == 'admin_passwd') {
this.$body.find('.'+name+'_retype').val(data[name] || "");
}
}
SetupWizard.focustext(this.$body[0]);
},
actionOk: function () {
var self = SetupWizard.currPanelFunc;
SetupWizard.clearerrmsg();
var valid  = true;
var result = [];
var $inputs = this.$body.find('tr:visible input:text, tr:visible input:password');
$.each($inputs, function() {
var node_name = $.trim($(this).attr("class").replace(/text-input/i, ""));
value = $(this).val();
if (valid) {
if (node_name == "ip") {
value = $.trim(value);
if (WebUtil.validateIP(value)) {
SetupWizard.errmsg("Invalid IP Address. It should be in the format '12.34.56.78'", this);
valid = false;
}
} else if (node_name == "authport") {
if (!(value >= 1 && value <= 65535)) {
SetupWizard.errmsg("Auth port must be between 1 and 65535", this);
valid = false;
}
} else if (node_name == "accport") {
if (!(value >= 1 && value <= 65535)) {
SetupWizard.errmsg("Auth port must be between 1 and 65535", this);
valid = false;
}
} else if (node_name == "sharedkey") {
if ((value.length < 1 || value.length > 256)) {
SetupWizard.errmsg("Please, specify shared key (1-256 chars long)", this);
valid = false;
}else if (value.match(/([^\\]["])/)){
valid = false;
SetupWizard.errmsg("Please prefix double quote with backslash",this);
} else if (value.match(/([\\][^"])|[\\]$/ )){
valid = false;
SetupWizard.errmsg("Trailing backslash is not allowed",this);
}
}
result[node_name] = $(this).val();
}
});
if (valid && result["sharedkey"] != result["sharedkey_retype"]) {
SetupWizard.errmsg("Shared key and Retype key do not match", $('#edit_dialog .sharedkey_retype')[0]);
valid = false;
}
if (!valid) {
return;
}
var server = self.serversList.tablePlugin('getDataSelected', true);
for (node in server[0]) {
result[node] = server[0][node];
}
var currArrayName = server[0]['server_type'].toLowerCase()+'Servers';
for (var i=0; i<self[currArrayName].length; i++) {
if(self[currArrayName][i]['name']==server[0]['name']) {
self[currArrayName][i]=result;
}
}
this.close();
}
},
view       : '#edit_dialog',
modal      : true,
width      : 245
});
}
function authentication_ldap(value,self){
valid = true;
if (value.match(/([^\\]["])/)){
valid = false;
SetupWizard.errmsg("Please prefix double quote with backslash",self);
}
else if (value.match(/([\\][^"])|[\\]$/ )){
valid = false;
SetupWizard.errmsg("Trailing backslash is not allowed",self);
}
return valid;
}
this.determineAuthCode = function (newData) {
var radiusCode = 0;
var ldapCode = 0;
var internalCode = 0;
var serversData = this.serversList.tablePlugin('getAllData', true);
if (newData) serversData.push(newData);
$.each(serversData, function() {
switch (this["server_type"].toUpperCase()) {
case "RADIUS":
radiusCode = 2;
break;
case "LDAP":
ldapCode = 4;
break;
default: internalCode = 1;
break;
}
});
return radiusCode + ldapCode + internalCode;
}
this.showAuthWarning = function(value) {
var _auth = "", authCode = this.determineAuthCode(value);
if (this.currentWizard == "wireless") {
_auth = SetupWizard.getDataValue("authentication", this.elt);
if (wzWlanFlow.internalguest == "guest")
return false;
else if (_auth != "wpa2" && _auth != "wpa" && _auth != "dynamic-wep")
return false;
} else if (this.currentWizard == "wired") {
if (SetupWizard.getDataValue("method", SetupWizard.basiccfgnode) != "user-auth")
return false;
else if ($("#method_text").val() != "dot1x")
return false;
}
if (authCode > 0 && authCode != 2) {
var warningMessageEAPType;
switch (authCode) {
case 1:
case 3:
warningMessageEAPType = "eap-peap/eap-mschapV2";
break;
case 4:
case 5:
warningMessageEAPType = "eap-peap/eap-gtc";
break;
}
var warningMessage = $("#method_text").val() == "dot1x" ? '802.1x termination on the controller has been Enabled/Disabled.<br />' : '';
warningMessage += 'EAP-type '+ warningMessageEAPType +' has been selected.<br />\
To change the EAP-Type please use the advanced UI';
SetupWizard.warnmsg(warningMessage, this);
this.authWarningShown = true;
return true;
}
}
this.summary = function(rap) {
this.getCurrentWizard();
var elt = SetupWizard.getDataNode("config_cmn");
var sName = "auth_server_name";
if (rap) {
var rapsAuth = SetupWizard.getDataValue("auth_enable", rap);
if (rapsAuth) {
elt = SetupWizard.getDataNode("config_cmn");
sName = "auth_server_name";
} else {
elt = rap.parentNode.parentNode;
sName = "servers";
}
if (this.currentWizard == 'wireless') {
elt = rap;
sName = "servers";
}
} else {
if (this.currentWizard == 'wired') {
elt = SetupWizard.portcdgnode;
sName = "servers";
} else if (this.currentWizard == 'wireless') {
elt = SetupWizard.getRowData(SetupWizard.currRowIndex, "wlans");
sName = "servers";
}
}
var str = "N/A";
var cpelt = SetupWizard.getDataNode("captive_portal", elt);
var cpen = SetupWizard.getDataValue("enable", cpelt);
var authsrv_code_val=SetupWizard.getDataValue("authsrv_code", elt);
if (authsrv_code_val != -1  || (authsrv_code_val == -1 && cpen == 'true')) {
var servers = [];
var k = 0, np = [];
while (np = SetupWizard.getRowData(k++, sName, elt)) {
if (np.getAttribute("flag")!="delete")
servers.push(SDModel.getRowDataValueNode(np));
}
var authMethod = this.convertAuthMethod(SetupWizard.getDataValue('method' , elt));
str = authMethod.length > 0 ? authMethod + "<br />" : "";
str += this.getSummary(servers);
}
return str;
}
this.getSummary = function(servers) {
var str = "";
var slist = {"radius": 0, "ldap": 0, internal: 0};
var radiusServerName;
var ldapServerName;
$.each(servers, function(i, list){
switch (list["server_type"].toUpperCase()) {
case "RADIUS":
slist["radius"]++;
radiusServerName = list["name"];
break;
case "LDAP":
slist["ldap"]++;
ldapServerName = list["name"];
break;
default:
slist["internal"]++;
break;
}
});
if (slist["internal"] > 0) str+= "Internal <br/>" ;
if (slist["radius"] > 0) str+= slist["radius"] == 1 ? "Radius: " + radiusServerName +"<br/>" : "Radius: " + slist["radius"]+"<br/>";
if (slist["ldap"] > 0) str+= slist["ldap"] == 1 ?  "LDAP: " + ldapServerName : "LDAP: " + slist["ldap"];
if (str.length == 0) str+="None";
return str;
}
this.validate = function() {
if ($("#auth .step3_checkbox")[0].checked) {
if (this.serversList.tablePlugin('getCountRows') == 0) {
SetupWizard.errmsg("Please, specify at least one server");
return false;
}
}
return true;
}
this.writeDataXML = function() {
var self = this;
var tableData = this.serversList.tablePlugin('getFullDataWithOptions');
this.radiusServersDM = utilRappPE.getDataRows('auth_rad_servers', this.eltCmn);
this.ldapServersDM = utilRappPE.getDataRows('auth_ldap_servers', this.eltCmn);
var mthval = "";var configmthval = "";
if (this.currentWizard == 'wired'){
mthval = document.getElementById('method_text').value;
configmthval = SetupWizard.getDataValue("method",SetupWizard.portcdgnode);
}
var isInternal = false;
var currentPosition = 0;
var oldauthCode = SetupWizard.getDataValue("o_authsrv_code", this.elt);
$.each(tableData, function(i) {
if (tableData[i].data.name.toLowerCase() == 'internal' && tableData[i].options.status != 'deleted') isInternal = true;
var data = tableData[i].data;
var idx = tableData[i].options.initSerialNumber;
var k = 0;
var np = [];
while (np = SetupWizard.getRowData(k++, self.serversListName, self.elt)) {
var nvp = SDModel.getRowDataValueNode(np);
if (data.name == nvp.name && (mthval == configmthval)) {
idx = k-1;
break;
}
}
if (tableData[i].options.status != 'deleted') {
data.position = currentPosition+1;
var el = SetupWizard.setRowDataValue(idx, self.serversListName, data, self.elt, true);
if (el.getAttribute("flag")== "delete") {
el.removeAttribute("flag");
}
if(self.serversListName!='auth_server_name')
el.setAttribute("execlater", "yes");
currentPosition++;
var serverRowIdx = -1;
var serverDataIdx = 0;
var same = true;
$.each(self.radiusServers, function (f) {
if (self.radiusServers[f]['sharedkey_retype']) delete self.radiusServers[f]['sharedkey_retype'];
if (self.radiusServers[f]['server_type']) delete self.radiusServers[f]['server_type'];
});
$.each(self.ldapServers, function (f) {
if (self.ldapServers[f]['server_type']) delete self.ldapServers[f]['server_type'];
if (self.ldapServers[f]['admin_passwd_retype']) delete self.ldapServers[f]['admin_passwd_retype'];
});
if (data.server_type.toLowerCase()=='radius' || data.server_type.toLowerCase()=='ldap') {
var sType = data.server_type.toLowerCase();
var dmArray = self[sType+'ServersDM'];
var serverData = self[sType+'Servers'];
$.each(serverData, function (qi){
if (data.name == serverData[qi].name) {
serverDataIdx = qi;
$.each(dmArray, function (di){
if (serverData[qi].name == dmArray[di].name) {
serverRowIdx = di;
for (node in serverData[qi]) {
if (serverData[qi][node] != dmArray[di][node]) {
same = false;
}
}
}
})
}
});
if (!same || serverRowIdx < 0) {
SetupWizard.setRowDataValue(serverRowIdx, data.server_type.toLowerCase() == 'radius' ? 'auth_rad_servers' : 'auth_ldap_servers', serverData[serverDataIdx], self.eltCmn, true);
}
}
} else {
var found = false;
$.each(tableData, function(j){
if ((tableData[j].options.status != 'deleted') && (tableData[j].data.name == data.name) && (mthval == configmthval)) {
found = true;
return false;
}
});
if (!found) {
var rowid = SetupWizard.getRowIdx(data.name,'name',self.serversListName,self.elt)
var el =  SetupWizard.getRowData(rowid, self.serversListName, self.elt);
if (el.getAttribute("flag")== "add" || (mthval != configmthval)) {
SetupWizard.removeRowData(rowid, self.serversListName, self.elt)
} else {
el.setAttribute("flag", "delete");
}
}
}
});
var authCode = this.determineAuthCode();
var toldap_int = (String(authCode).match(new RegExp(/^[1,4,5]$/)) && (String(oldauthCode).match("7")));
var torad_int = (String(authCode).match(new RegExp(/^[1,2,3]$/)) && (String(oldauthCode).match("1")));
var torad = (String(authCode).match(new RegExp(/^[2,3]$/)) && (String(oldauthCode).match(new RegExp(/[1,7,3]/))));
var tonondot1x = (String(authCode).match(new RegExp(/^[-1]$/)) && (String(oldauthCode).match(new RegExp(/[1,7]/))))
var toldap = (String(authCode).match(new RegExp(/^[4,5]$/)) && ((String(oldauthCode)=="1" || (String(oldauthCode)=="7"))));
var newnondot1x = false;
var authtype = SetupWizard.getDataValue('authentication',this.elt);
var newwlan = (this.elt.getAttribute("flag") == 'add');
var nondot1x = ['static-wep','opensystem','wpa2-psk','wpa-psk','','guest'];
if(newwlan == true && this.currentWizard == 'wireless'){
for (var i=0; i < nondot1x.length; i++){
if(authtype == nondot1x[i]){
newnondot1x = true;
authCode = -1;
break;
}
}
}
if (this.currentWizard == 'wireless' || this.currentWizard == 'wired') {
SetupWizard.setDataValue("is_internal_auth", isInternal ? "true" : "false", this.elt, true);
SetupWizard.setDataValue("authsrv_code", authCode, this.elt, true);
var internaltypeNode = SetupWizard.getDataNode("is_internal_auth",this.elt);
var authsrvcodeNode = SetupWizard.getDataNode("authsrv_code",this.elt);
var oldauthcodeNode = SetupWizard.getDataNode("o_authsrv_code",this.elt);
if((toldap_int || torad_int || torad || toldap || tonondot1x || oldauthCode == 0 || oldauthCode == 101 || oldauthCode == 100 ) && !newnondot1x){
if((this.currentWizard == 'wired' && mthval == 'dot1x' && this.elt.getAttribute('flag') != 'add') || this.currentWizard == 'wireless' )
oldauthcodeNode.setAttribute("flag",'update');
}else
authsrvcodeNode.removeAttribute("flag");
if (this.currentWizard == 'wired') {
this.SetAuthMethod();
}
}
if (this.currentWizard == 'raps') {
SetupWizard.setDataValue("auth_enable", $("#auth .step3_checkbox")[0].checked ? "true" : "false", SetupWizard.getDataNode("raps"), true);
SetupWizard.setDataValue("authcp_enable", currentPosition > 0 ? "true" : "false", this.eltCmn, true);
}
}
}
