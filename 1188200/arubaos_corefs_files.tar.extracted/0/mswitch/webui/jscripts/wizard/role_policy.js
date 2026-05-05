function rolepolicy(){
this.htmlStr = null;
this.roles = new Array();
this.policies = new Array();
this.orderedPolicies = null;
this.format = 0;
this.selRules = new Array();
this.idslicense = false;
this.allowedRoles = null;
this.vTblEvtHandler = null;
this.vlanTblEvtHandler = null;
this.tbladps = new Array();
this.userCreatedRole = new Array();
this.selRole = "";
this.policyOptArr = new Array();
this.predefinedrole = ["authenticated", "default-vpn-role", "logon", "guest-logon", "ap-role", "voice", "guest", "stateful-dot1x"];
this.predefinedpol = ["control", "logon-control", "ap-acl", "allowall", "captiveportal", "cplogout", "vpnlogon", "srcnat", "sip-acl",
"svp-acl", "vocera-acl", "noe-acl", "skinny-acl", "h323-acl", "dhcp-acl", "icmp-acl", "tftp-acl", "dns-acl", "http-acl", "https-acl",
"v6-logon-control", "v6-dhcp-acl", "v6-icmp-acl", "v6-dns-acl", "v6-dns-acl", "v6-http-acl", "v6-https-acl", "v6-allowall", "stateful-dot1x"];
this.init_required = function() {
wzWlanFlow.init();
var wlan=wzWlanFlow.wlan;
return wlan;
}
this.getFwdmode = function(wlan) {
return SetupWizard.getDataValue("fwdmode", wlan);
}
this.init= function(){
this.roles = new Array();
this.policies = new Array();
var wlan = this.init_required();
var cp = SetupWizard.getDataNode("captive_portal", wlan)
var fwdmode = this.getFwdmode(wlan);
var withcp = SetupWizard.getDataValue("enable", cp);
var pre_authroleint = SetupWizard.getDataValue("pre_authroleint", wlan);
var withlic = SetupWizard.isLicInstalled("Policy Enforcement Firewall") || SetupWizard.isLicInstalled("Policy Enforcement Firewall for VPN users");
if(withlic && withcp == 'true') {
var basic = SetupWizard.getDataNode("basic", wlan);
var ssid = SetupWizard.getDataValue("ssid", basic);
if(wzWlanFlow.internalguest == 'guest') {
var ssidguestlogon = ssid + "-guest-logon";
if(!this.isRoleExists(ssidguestlogon)) {
var newrole = this.cloneRole("guest-logon", ssidguestlogon);
SetupWizard.addRowNode("roles", newrole);
}
this.allowedRoles = new Array();
this.allowedRoles.push(ssidguestlogon);
this.allowedRoles.push("guest");
} else {
var ssidguestlogon = pre_authroleint;
if(!this.isRoleExists(ssidguestlogon)) {
var newrole = this.cloneRole("logon", ssidguestlogon);
SetupWizard.addRowNode("roles", newrole);
}
}
}
if(wzWlanFlow.internalguest == 'internal') {
this.allowedRoles = null;
var roleDataNode = SetupWizard.getDataNode('roles');
for(var r=0;r<WebUtil.getChildNodes(roleDataNode).length;r++){
var role_data_row = WebUtil.getChildNodes(roleDataNode)[r];
var roleStr1 = role_data_row.getElementsByTagName("role_name")[0].childNodes[0].nodeValue;
if(role_data_row.getAttribute('flag') == 'add' && roleStr1.match("-guest-logon")){
SetupWizard.removeRowData(r, "roles");
var defRole = document.getElementsByName('default_role')[0];
for(var i=0; i<defRole.options.length; i++) {
if(defRole.options[i].value.match("-guest-logon")) {
defRole.remove(i);
}
}
r--;
}
}
}
if(wzWlanFlow.internalguest == 'guest') {
var roleDataNode = SetupWizard.getDataNode('roles');
for(var r=0;r<WebUtil.getChildNodes(roleDataNode).length;r++){
var role_data_row = WebUtil.getChildNodes(roleDataNode)[r];
var roleStr = role_data_row.getElementsByTagName("role_name")[0].childNodes[0].nodeValue;
if(role_data_row.getAttribute('flag') == 'add' && !roleStr.match("-guest-logon")){
SetupWizard.removeRowData(r, "roles");
r--;
}
}
}
this.initData();
this.idslicense = SetupWizard.isLicInstalled("Intrusion Protection");
this.peflicense = SetupWizard.isLicInstalled("Policy Enforcement Firewall");
SetupWizard.setMainHeader();
var str = "";
str += "<div id = 'roleDiv' style='display:none'>"
if(fwdmode == "bridge") {
str += "<p id='bridge_fwdmode_warning'></p>";
}
str += "<ul style='margin-left: 2px;' id = 'captivetablist'><li><a name = 'roletab' href=# class='active' onclick='rolePol.tabactive(0)'>"
str += "Roles/Policies/Rules</a></li>";
str += "<li><a name = 'roletab' href=# onclick='rolePol.tabactive(1)'>";
str += "Role Details</a></li>";
str += "<li><a name = 'roletab' href=# onclick='rolePol.tabactive(2)'>Policy Details</a></li>";
str += "</ul>";
str +="<div  id = 'displayarea' class='tabcontentscontainer' style ='border : 1px solid #ccc;border-top:0px;margin-left: 2px;' >";
str +=this.showAll();
str +="</div>"
str +="</div>"
var vm = document.getElementById("policy_div");
this.htmlStr = str;
var vmStr = vm.innerHTML;
vmStr += this.getRoleDiv();
vm.innerHTML = vmStr + str;
this.initAll();
this.updateButtonState();
if(fwdmode == "bridge") {
var divid = "bridge_fwdmode_warning";
var txt = SetupWizard.getMenuValue(divid, SetupWizard.menuXMLDoc);
var divc = document.getElementById(divid);
if(divc) {
divc.innerHTML = txt;
divc.style.display = "block";
}
}
if (SetupWizard.deploy == 'remote'){
var header_text  = new wired_access();
header_text.fillHeader();
}
}
this.getRoleDiv = function() {
var styleHeaderCellData = ""
var str =""
str += "<table border=0 cellspacing='5px' width=100% style=\"font-family: Verdana, Arial, 'Microsoft Sans Serif';font-size:11px;font-weight:bold;nowrap;margin-left: -5px;\">";
str += "<tr> <td><img id='imgPolicy' src='/images/gpp_arrow_down.gif' />&nbsp;<a href='#'  onclick='rolePol.clickShowHideRoleTable()'  name='' id='roleContent'>Show Roles & Policies </a></td> </tr>";
str += "<tr><td>";
str += "</td></tr>";
str +="</table>";
return str;
}
this.clickShowHideRoleTable = function() {
var roleDiv = document.getElementById('roleDiv');
var roleContent = document.getElementById('roleContent');
var str = roleContent.innerHTML;
var btn_role = document.getElementById('btn_role');
var imgPolicy = document.getElementById('imgPolicy');
if(str.indexOf('Show') != -1) {
str = str.replace("Show", "Hide");
} else if(str.indexOf('Hide') != -1) {
str = str.replace("Hide", "Show");
}
if(str.indexOf('Show') != -1) {
WebUtil.show('roleDiv', false);
imgPolicy.src='/images/gpp_arrow_down.gif';
$('#mainpanel')[0].style.overflowY = 'auto';
} else if(str.indexOf('Hide') != -1) {
imgPolicy.src='/images/gpp_arrow_up.gif';
WebUtil.show('roleDiv', true);
}
this.tabactive(0);
roleContent.innerHTML = str;
}
this.getRole = function(rolename) {
var m=0;
while(rnd=SetupWizard.getRowData(m++, "roles")) {
var name = SetupWizard.getDataValue("role_name", rnd);
if (name == rolename) {
return rnd;
}
}
return null;
}
this.assocRapAcl = function(rolename, acls) {
var ix=0, nd=null, noacl=0, nvp="", rules=new Array(), key="";
if(nd = this.getRole(rolename)) {
var polnd=null, ixr="", data={};
for(ixr in acls) {
data = {"position":acls[ixr], "policy_name":ixr};
rules.push(data);
}
ixr = 0;
while(nvp = SetupWizard.getRowDataValue(ixr++, "rpolicies", nd)) {
nvp["position"] = (1 + rules.length);
rules.push(nvp);
}
var rpolnd = SetupWizard.getDataNode("rpolicies", nd);
SDModel.removeChildNodes(rpolnd);
for(ixr=0; ixr<rules.length; ixr++) {
SetupWizard.setRowDataValue(-1, "rpolicies", rules[ixr], nd);
}
}
return;
}
this.getWlanVlanFwdmode = function() {
var wlan_nd = SetupWizard.getRowData(SetupWizard.currRowIndex, "wlans");
var wlan_vlan = SetupWizard.getDataValue("wlan_vlan", wlan_nd);
var fwdmode = SetupWizard.getDataValue("fwdmode", wlan_nd);
return {"wlan_vlan":wlan_vlan, "fwdmode":fwdmode};
}
this.isActionAllowed = function(action) {
var apgrp_nd = Util.getAPGroupNode(SetupWizard.currentGroup);
var vlan_dhcp = Util.getRapDhcpVlanId(apgrp_nd);
var d = this.getWlanVlanFwdmode();
var wlan_vlan = d["wlan_vlan"];
var fwdmode = d["fwdmode"];
if(SetupWizard.deploy == "remote") {
if(fwdmode == "split-tunnel") {
if(action.match("dst-nat") || action.match("redirect")) {
return new Array(false, "Action '"+action+"' is not allowed");
}
} else if(fwdmode == "bridge") {
if(action == "permit" || action.match("dst-nat") || action.match("redirect")) {
return new Array(false, "Action '"+action+"' is not allowed");
} else if(action.match("route") && (vlan_dhcp.length > 0 && wlan_vlan.length > 0
&& (parseInt(vlan_dhcp) == parseInt(wlan_vlan)))) {
var vm = document.getElementsByName("src-nats")[0];
if(vm && !vm.checked) {
return new Array(false, "src-nat must be checked");
}
}
}
}
return new Array(true);
}
this.isRoleExists = function(rolename) {
return (this.getRole(rolename) != null);
}
this.cloneRole = function(rolename, newname) {
var role=this.getRole(rolename);
if(!role) {
return null;
}
var clnode= role.cloneNode(true);
for(var t =0; t<clnode.childNodes.length;t++){
if(clnode.childNodes[t].nodeName == 'rpolicies'){
for(var p = 0;p<clnode.childNodes[t].childNodes.length;p++){
var rpoliciesNodes = clnode.childNodes[t].childNodes;
break;
}
}
}
if(rpoliciesNodes){
var cnt = 3;
for(var k=0;k<rpoliciesNodes.length;k++){
rpoliciesNodes[k].getElementsByTagName('position')[0].firstChild.nodeValue = cnt;
cnt++;
}
}
SetupWizard.setDataValue("role_name", newname, clnode);
return clnode;
}
this.initData = function () {
var roleSel = new cRoleSel("roleSel");
roleSel.init();
var roles = roleSel.get();
for (var i=0; i<roles.length; i++) {
this.roles[roles[i]] = new Array();
}
var droles=SDModel.workflowNode.getElementsByTagName("roles")[0];
for(var irole=0;irole<droles.childNodes.length;irole++) {
if(droles.childNodes[irole].nodeType != 1) continue;
var rnd = droles.childNodes[irole];
if(rnd.attributes.length > 0) {
if(rnd.getAttribute("flag") == "delete") continue;
}
var name = SetupWizard.getDataValue("role_name", rnd);
var n=0;
var nd=null;
var tblflag=new Array();
while(nd=SetupWizard.getRowData(n++, "rpolicies", rnd)) {
if(nd.attributes.length > 0) {
if(nd.getAttribute("flag") == "delete") continue;
}
tblflag.push(null);
var nvp = new Array();
nvp["policy_name"] = SetupWizard.getDataValue("policy_name", nd);
nvp["position"] = SetupWizard.getDataValue("position", nd);
if(this.roles[name] != null) {
this.roles[name].push(nvp);
}
}
if(this.roles[name] != null) {
this.roles[name].rowflag=null;
this.roles[name].rpoliciesflag = tblflag;
this.roles[name].role_type = SetupWizard.getDataValue("role_type", rnd);
this.roles[name].role_vlan = SetupWizard.getDataValue("role_vlan", rnd);
this.roles[name].old_role_vlan = SetupWizard.getDataValue("role_vlan", rnd);
this.roles[name].reauth_interval = SetupWizard.getDataValue("reauth_interval", rnd);
}
}
var dpolicies=SDModel.workflowNode.getElementsByTagName("policies")[0];
for(var ipol=0;ipol<dpolicies.childNodes.length;ipol++) {
if(dpolicies.childNodes[ipol].nodeType != 1) continue;
var rnd = dpolicies.childNodes[ipol];
if(rnd.attributes.length > 0) {
if(rnd.getAttribute("flag") == "delete") continue;
}
var name = SetupWizard.getDataValue("policy_name", rnd);
this.policies[name] = new Array();
var tblflag=new Array();
var policyrules=SetupWizard.getDataNode("policyrules", rnd);
for(var ipr=0;ipr<policyrules.childNodes.length;ipr++) {
if(policyrules.childNodes[ipr].nodeType != 1) continue;
var nd = policyrules.childNodes[ipr];
if(nd.getAttribute("flag") == "delete") {
continue;
}
tblflag.push(null);
var children = WebUtil.getChildNodes(nd);
var rules = new Array();
for (var i=0; i<children.length; i++) {
var valnode=children[i].firstChild;
if(valnode.nodeValue == " ")
valnode.nodeValue = "";
rules[children[i].tagName]=(valnode!=null)?valnode.nodeValue:null;
}
this.policies[name].push(rules);
}
this.policies[name].rowflag=null;
this.policies[name].policyrulesflag = tblflag;
}
}
this.initAll = function(){
var self = this;
if (this.format == 0) {
this.initButtonsRole();
}
var $table_rules = $('#table_rules');
this.rulesCellsOptions= [
{
type: 'popUp',
name: 'source',
ellipsis: 9,
popUp_Controller: {
_constructorController: function() {
var popup = this;
this.$select = this.$body.find('.rules_select');
var data  = this.o.initData.split(' ');
this.$select.val (data[0]);
if (data[0] == 'host'){
this.$body.find('.srchostip').val(data[1]);
} else if (data[0] == 'network') {
this.$body.find('.sip').val(data[1]);
this.$body.find('.srcnetmask').val(data[2]);
} else if (data[0] == 'alias') {
this.$body.find('.srcalias').val(data[1]);
}
rolePol.onChangeSelect(this);
this.$select.change(function()
{
rolePol.onChangeSelect(popup);
});
},
actionOk: function() {
var valid = true;
var src = '';
vmsrc = this.$body.find('.rules_select')[0];
if (vmsrc.value == 'any') {
src = "any";
}
else if (vmsrc.value == 'user') {
src = "user";
}
else if (vmsrc.value == 'host') {
var vm = this.$body.find('.srchostip')[0];
var vers="v4";
if(WebUtil.validateIP(vm.value, vers)) {
SetupWizard.errmsg("Invalid Input for Destination Host IP Address.", vm);
vm.select();
valid = false;
}
src = "host " + vm.value;
}
else if (vmsrc.value == 'network') {
var sub = this.$body.find('.sip')[0];
var vers="v4";
if(WebUtil.validateIP(sub.value, vers)) {
SetupWizard.errmsg("Invalid Input for Destination Network IP Address.", sub);
sub.select();
valid = false;
}
src = "network " + sub.value;
var vm = this.$body.find('.srcnetmask')[0];
if(WebUtil.validateIP(vm.value, vers)) {
SetupWizard.errmsg("Invalid Input for Destination Network Mask.", vm);
vm.select();
valid = false;
}
var dsub = sub.value.split('.');
var dnetmask = vm.value.split('.');
var nOctA1=parseInt(dsub[0]) & parseInt(dnetmask[0]);
var nOctA2=parseInt(dsub[1]) & parseInt(dnetmask[1]);
var nOctA3=parseInt(dsub[2]) & parseInt(dnetmask[2]);
var nOctA4=parseInt(dsub[3]) & parseInt(dnetmask[3]);
if(nOctA1 != dsub[0] || nOctA2 != dsub[1] || nOctA3 != dsub[2] || nOctA4 != dsub[3]) {
SetupWizard.errmsg("Invalid IP Address/Network mask.", sub);
sub.select();
valid = false;
}
src += " " + vm.value;
if(vm.value.length==0)
{
SetupWizard.errmsg("Enter a Destination Net Mask", vm);
vm.select();
valid = false;
}
}
else if (vmsrc.value == 'alias') {
var vm = this.$body.find('.srcalias')[0];
src = "alias " + vm.value;
}
if (valid) {
this.o.callback(src);
this.close();
SetupWizard.clearerrmsg();
}
}
},
popUp_View: '#vlan5_8_rules_1_popup',
popUp_modal: true,
popUp_width: 150
},
{
type: 'popUp',
name: 'dest',
ellipsis: 8,
popUp_Controller: {
_constructorController: function() {
var popup = this;
this.$select = this.$body.find('.rules_select');
var data  = this.o.initData.split(' ');
this.$select.val (data[0]);
if (data[0] == 'host'){
this.$body.find('.srchostip').val(data[1]);
} else if (data[0] == 'network') {
this.$body.find('.sip').val(data[1]);
this.$body.find('.srcnetmask').val(data[2]);
} else if (data[0] == 'alias') {
this.$body.find('.srcalias').val(data[1]);
}
rolePol.onChangeSelect(this);
this.$select.change(function()
{
rolePol.onChangeSelect(popup);
});
},
actionOk: function() {
var valid = true;
var dest = '';
vmsrc = this.$body.find('.rules_select')[0];
if (vmsrc.value == 'any') {
dest = "any";
}
else if (vmsrc.value == 'user') {
dest = "user";
}
else if (vmsrc.value == 'host') {
var vm = this.$body.find('.srchostip')[0];
var vers="v4";
if(WebUtil.validateIP(vm.value, vers)) {
SetupWizard.errmsg("Invalid Input for Destination Host IP Address.", vm);
vm.select();
valid = false;
}
dest = "host " + vm.value;
}
else if (vmsrc.value == 'network') {
var sub = this.$body.find('.sip')[0];
var vers="v4";
if(WebUtil.validateIP(sub.value, vers)) {
SetupWizard.errmsg("Invalid Input for Destination Network IP Address.", sub);
sub.select();
valid = false;
}
dest = "network " + sub.value;
var vm = this.$body.find('.srcnetmask')[0];
if(WebUtil.validateIP(vm.value, vers)) {
SetupWizard.errmsg("Invalid Input for Destination Network Mask.", vm);
vm.select();
valid = false;
}
dest += " " + vm.value;
if(vm.value.length==0)
{
SetupWizard.errmsg("Enter a Destination Net Mask", vm);
vm.select();
valid = false;
}
var dsub = sub.value.split('.');
var dnetmask = vm.value.split('.');
var nOctA1=parseInt(dsub[0]) & parseInt(dnetmask[0]);
var nOctA2=parseInt(dsub[1]) & parseInt(dnetmask[1]);
var nOctA3=parseInt(dsub[2]) & parseInt(dnetmask[2]);
var nOctA4=parseInt(dsub[3]) & parseInt(dnetmask[3]);
if(nOctA1 != dsub[0] || nOctA2 != dsub[1] || nOctA3 != dsub[2] || nOctA4 != dsub[3]) {
SetupWizard.errmsg("Invalid IP Address/Network mask.", sub);
sub.select();
valid = false;
}
}
else if (vmsrc.value == 'alias') {
var vm = this.$body.find('.srcalias')[0];
dest = "alias " + vm.value;
}
if (valid) {
this.o.callback(dest);
this.close();
SetupWizard.clearerrmsg();
}
}
},
popUp_View: '#vlan5_8_rules_1_popup',
popUp_modal      : true,
popUp_width: 150
},
{
type: 'popUp',
name: 'service',
ellipsis: 8,
popUp_Controller: {
_constructorController: function() {
var m=0;
var nvp=null;
var str = '';
var popup = this;
while (nvp=SetupWizard.getRowDataValue(m++, "netservices")) {
if(nvp["type"].match("not editable"))
continue;
str += "<option value='"+nvp["name"]+"'>"+nvp["name"]+" ("+nvp["proto"]+" "+nvp["ports"]+")</option>";
}
this.$selectServiceName = this.$body.find('.servicename');
this.$applicationcategoryname_sel = this.$body.find('.applicationcategoryname');
this.$applicationname_sel = this.$body.find('.applicationname');
this.$selectServiceName.append(str);
this.$select = this.$body.find('.service');
this.$select.val(this.o.initData);
var data = $.trim(this.o.initData).split(' ');
if ($.trim(this.o.initData).substring(0,3)=='svc') {
this.$select.val('service');
this.$selectServiceName.val($.trim(this.o.initData));
} else if ($.trim(this.o.initData) >= 0 && $.trim(this.o.initData) < 256){
this.$select.val('protocol');
this.$body.find('.serprotonum').val($.trim(this.o.initData));
} else if (data[0] == 'tcp' || data[0] == 'udp') {
this.$select.val(data[0]);
if(data[1].match('-')){
this.$body.find('.port1').val(data[1].split('-')[0]);
this.$body.find('.port2').val(data[1].split('-')[1]);
}else{
this.$body.find('.port1').val(data[1]);
this.$body.find('.port2').val(data[2]);
}
} else if(data[0] == 'app'){
this.$select.val('application');
this.$applicationname_sel.val(data[1]);
} else if(data[0] == 'appcategory'){
this.$select.val('applicationcategory');
this.$applicationcategoryname_sel.val(data[1]);
} else {
this.$select.val(this.o.initData);
}
rolePol.onServiceChangePE(this,data[1]);
this.$select.change(function() {
rolePol.onServiceChangePE(popup);
});
},
actionOk: function() {
var valid = true;
var intRegexp = new RegExp("^[0-9]+$");
var vmservice = this.$body.find('.service')[0];
var service = '';
if (vmservice.value == 'any')
service = "any";
else if ((vmservice.value == 'tcp') || (vmservice.value == 'udp'))
{
service = vmservice.value;
var vm = this.$body.find('.port1')[0];
if(!vm.value.match(intRegexp) || vm.value < 0) {
SetupWizard.errmsg("Invalid input for Min. Port\nRange: 0-65535", vm);
vm.select();
valid = false
}
var minport = parseInt(vm.value);
service += " " + vm.value;
vm = this.$body.find('.port2')[0];
if(!vm.value.match(intRegexp) || vm.value > 65535) {
SetupWizard.errmsg("Invalid input for Max. Port\nRange: 0-65535", vm);
vm.select();
valid = false;
}
if(minport > parseInt(vm.value)) {
SetupWizard.errmsg("First port range should be less than the last.", vm);
vm.select();
valid = false;
}
service += " " + vm.value;
}
else if (vmservice.value == 'service')
{
var vm = this.$body.find('.servicename')[0];
var index=vm.value.indexOf(' (');
if(index==-1)
service += " " + vm.value;
else
service += " " + vm.value.substring(0,index);
}
else if (vmservice.value == 'application')
{
var vm = this.$body.find('.applicationname')[0];
service += " app " + vm.value;
}
else if (vmservice.value == 'applicationcategory')
{
var vm = this.$body.find('.applicationcategoryname')[0];
service += " appcategory " + vm.value;
}
else
{
var vm = this.$body.find('.serprotonum')[0];
if(!vm.value.match(intRegexp) || vm.value < 0 || vm.value > 255) {
SetupWizard.errmsg("Invalid input for IP Protocol.\nRange: 0-255", vm);
vm.select();
valid = false
}
service += " " + vm.value;
}
if (valid) {
this.o.callback(service);
this.close();
SetupWizard.clearerrmsg();
}
}
},
popUp_View: '#vlan5_8_rules_service_popup',
popUp_modal: true,
popUp_width: 150
},
{
type: 'popUp',
name: 'action',
ellipsis: 8,
popUp_Controller: {
_constructorController: function() {
var popup = this;
this.$select = this.$body.find('.popup_action');
var service = $table_rules.tablePlugin('getDataSelected',true)[0].service;
var type = "";
if(service.indexOf('app')!=-1)
type = "app";
if(type == "app"){
this.$select[0].options.remove(5);
this.$select[0].options.remove(4);
this.$select[0].options.remove(3);
this.$select[0].options.remove(2);
}
var data  = this.o.initData.split(' ');
if (data[0] == 'deny' && data.length == 2) {
this.$select.val (this.o.initData);
} else {
this.$select.val (data[0]);
}
if (data[0]=='route' && data[1] == 'src-nat') {
this.$body.find('.src-nats')[0].checked = true;
}
if (data[0]=='redirect' && data[data.length-1] > 0 && data[data.length-1] <2147483647) {
this.$body.find('.opcodet').val(data[data.length-1]);
}
if (data[0]=='dst-nat' && data[3] >= 0) {
this.$body.find('.ipaddr').val(data[2]);
this.$body.find('.port').val(data[3]);
}
rolePol.onActionChangePE(this);
this.$select.change(function() {
rolePol.onActionChangePE(popup);
});
},
actionOk: function() {
var valid = true;
this.value = this.$select.val();
var intRegexp = new RegExp("^[0-9]+$");
var action ='';
action = this.value;
if (action == "redirect-esi") {
action = "redirect";
}
if (action == 'src-nat' || action == 'dual-nat') {
var vm = this.$body.find('.natpool')[0]
if (vm.value.length != 0) {
action += " pool \"" + vm.value + "\"";
}
}
if (this.value == 'dst-nat') {
var vm = this.$body.find('.ipaddr')[0];
if(WebUtil.validateIP(vm.value)) {
SetupWizard.errmsg("Invalid Input for Action NAT IP Address.", vm);
vm.select();
valid = false;
}
action += " ip " + vm.value;
vm = this.$body.find('.port')[0];
if(!vm.value.match(intRegexp) || vm.value < 0 || vm.value > 65535) {
SetupWizard.errmsg("Invalid input for Action Port.\nRange: 0-65535", vm);
vm.select();
valid = false;
}
action += " " + vm.value;
}
if (this.value == 'dual-nat')
{
vm = this.$body.find('.dualport')[0];
if(!vm.value.match(intRegexp) || vm.value < 0 || vm.value > 65535) {
SetupWizard.errmsg("Invalid input for Action Dual NAT Port.\nRange: 0-65535", vm);
vm.select();
valid = false;
}
action += " " + vm.value;
} else if (this.value == 'redirect-esi') {
var vm = this.$body.find('.esigroup')[0];
var vm2 = this.$body.find('.opcoded')[0];
if (vm.value == "")
{
SetupWizard.errmsg("Please specify an ESI group for redirection.", vm);
valid = false
}
action += " esi-group \"" + vm.value + "\" direction " + vm2.value;
} else if (this.value == 'redirect') {
var vm = this.$body.find('.opcodet')[0];
if(!vm.value.match(intRegexp) || vm.value < 1 || vm.value > 2147483647) {
SetupWizard.errmsg("Invalid input for Action Redirect to Tunnel.\nRange: 1-2147483647", vm);
vm.select();
valid = false;
}
action += " tunnel " + vm.value;
} else if(this.value == 'route') {
var vm = this.$body.find('.src-nats')[0];
if(vm.checked){
action += " src-nat";
}
}
var isActionAllowed = rolePol.isActionAllowed(action);
if(!isActionAllowed[0]) {
SetupWizard.errmsg(isActionAllowed[1]);
valid = false;
}
if (valid) {
this.o.callback(action);
this.close();
SetupWizard.clearerrmsg();
}
}
},
popUp_View: '#vlan5_8_rules_action_popup',
popUp_modal : true,
popUp_width: 150
},
{
type: 'checkbox',
name: 'log'
},
{
type: 'checkbox',
name: 'mirror'
},
{
type: 'popUp',
name: 'queue',
ellipsis: 7,
popUp_Controller: {
_constructorController: function() {
this.$low = this.$body.find('.low');
this.$high = this.$body.find('.high');
if (this.o.initData == 'high') {
this.$high[0].checked = true;
} else {
this.$low[0].checked = true;
}
},
actionOk: function() {
if (this.$high[0].checked) {
this.value = 'high';
} else {
this.value = 'low';
}
this.o.callback(this.value);
this.close();
SetupWizard.clearerrmsg();
}
},
popUp_View: '<div><table><tr><td><input class="low radiocheckbox" type="radio" name="queue_input" /> <span>Low</span>  <input class="high radiocheckbox" type="radio"  name="queue_input" /> <span>High</span></td></tr></table></div>',
modal : true,
popUp_width: 150
},
{
type: 'popUp',
name: 'trange',
ellipsis: 12,
popUp_Controller: {
_constructorController: function() {
this.$select = this.$body.find('.trange');
this.$select.val(this.o.initData);
},
actionOk: function() {
this.value = this.$select.val();
this.o.callback(this.value);
this.close();
SetupWizard.clearerrmsg();
}
},
popUp_View: '<div><select class="trange"><option value="" selected=""> </option><option value="working-hours">working-hours</option><option value="night-hours">night-hours</option><option value="weekend">weekend</option></select></div>',
popUp_modal : true,
popUp_width: 150
},
{
type: 'popUp',
name: 'tos',
ellipsis: 5,
popUp_Controller: {
_constructorController: function() {
this.$select = this.$body.find('.tos');
var str = '';
for(var i=0;i<=63;i++)
str+="<option value="+i+">"+i+"</option>";
this.$select.append(str);
this.$select.val(this.o.initData);
},
actionOk: function() {
this.value = this.$select.val();
this.o.callback(this.value);
this.close();
SetupWizard.clearerrmsg();
}
},
popUp_View: '<div><select class="tos"><option selected="" value=""/></select></div>',
modal : true,
popUp_width: 150
},
{
type: 'popUp',
name: 'dot1p',
ellipsis: 11,
popUp_Controller: {
_constructorController: function() {
this.$select = this.$body.find('.dot1p');
var str = '';
for(var i=0;i<=7;i++)
str+="<option value="+i+">"+i+"</option>";
this.$select.append(str);
this.$select.val(this.o.initData);
},
actionOk: function() {
this.value = this.$select.val();
this.o.callback(this.value);
this.close();
SetupWizard.clearerrmsg();
}
},
popUp_View: '<div><select class="dot1p"><option selected="" value=""/></select></div>',
popUp_modal : true,
popUp_width: 150
}
];
var rulesRowssOptions = {
handlerDisableEdit: function(flagSave) {
if (!flagSave) {
if (this.o.isUserFill) {
$button_add.show();
$button_delete.show();
$button_moveTop.show();
$button_moveBottom.show();
$okcancel_container.hide();
}
SetupWizard.clearerrmsg(document.getElementById("errormsg"));
return true;
}
var isError = false;
var source = this.cells.source.getValueEdit();
var dest = this.cells.dest.getValueEdit();
var service = this.cells.service.getValueEdit();
var action = this.cells.action.getValueEdit();
var isActionAllowed = self.isActionAllowed(action);
if(!isActionAllowed[0]) {
SetupWizard.errmsg(isActionAllowed[1]);
return false;
}
var vm = document.getElementById("policy");
if(vm) {
if (vm.selectedIndex<0) return false;
var polname = vm.value;
if(source == 'user' && dest == 'user'){
SetupWizard.errmsg("Only one of source or destination must be 'user'.");
isError = true;
}
if (this.o.isUserFill) {
for(var i = 0; i < self.policies[polname].length; i++) {
if(self.policies[polname].policyrulesflag[i] == "delete") {
continue;
}
var rule = self.policies[polname][i];
if(!rule) {
continue;
}
if(rule['source'] == source && rule['dest'] == dest && rule['service'] == service ) {
SetupWizard.errmsg("Supplied source/destination/service already exists. Please provide new source/dest/svc or modify existing rule.");
isError = true;
}
}
}
if (!isError) {
var index = self.policies[polname].length;
var rule = null;
if(!this.o.isUserFill) {
var drule;
for(var i = 0; i < self.policies[polname].length; i++) {
if(self.policies[polname].policyrulesflag[i] == "delete") {
continue;
}
if(parseInt(self.policies[polname][i].position) == this.$element[0].rowIndex + 1) {
rule = self.policies[polname][i];
if(self.policies[polname].policyrulesflag[i] == "add") {
break;
}
self.policies[polname].policyrulesflag[i] = "update";
}
};
} else {
rule = [];
self.policies[polname].policyrulesflag[index] = "add";
self.policies[polname][index]=rule;
rule["position"]=index+1;
}
rule["source"]  = source;
rule["dest"]    = dest;
rule["service"] = service;
rule["action"]  = action;
rule["arm_scanning"] = "";
rule["log"]          = this.cells.log.getValue() == 'true' ? 'log':'';
rule["mirror"]       = this.cells.mirror.getValue() == 'true' ? 'mirror':'';
rule["queue"]        = this.cells.queue.getValue();
rule["trange"]       = this.cells.trange.getValue();
rule["blacklist"]    = ( this.cells.blacklist ) ? this.cells.blacklist.getValue() : '';
rule["tos"]          = this.cells.tos.getValue();
rule["dot1p"]        = this.cells.dot1p.getValue();
this.orderedPolicies = [];
for (var i = 0; i < self.policies[polname].length; i++) {
if (self.policies[polname].policyrulesflag[i] == "delete") continue;
var pos = parseInt(self.policies[polname][i].position);
if (pos == isNaN || pos == 0) continue;
self.orderedPolicies[pos-1] = self.policies[polname][i];
}
if (this.o.isUserFill) {
$button_add.show();
$button_delete.show();
$button_moveTop.show();
$button_moveBottom.show();
$okcancel_container.hide();
}
}
}
return !isError;
}
}
this.rulesTableOptions = {
build_title: true,
build_header: true,
zero_spacing: true,
title_text: 'Rules',
height: $.browser.msie ? 112 : 114,
cells_width: ($.browser.msie == true) ? [ 52, 52, 52, 52,  23, 33, 45, 75,30, 87] :(( $.browser.mozilla == true)?[ 52, 52, 52, 52, 23, 33, 45, 72,30, 97]:[53, 53, 53, 51, 23, 33, 45, 72,30, 95]),
header_names:["Source", "Dest", "Service", "Action", "Log", "Mirror", "Queue", "Time Range", "TOS", "802.1p Priority"],
handlerSelectRow: function() {
$('.button_deleteRule')[0].button.setState('active');
$('.button_moveTopRule')[0].button.setState('active');
$('.button_moveBottomRule')[0].button.setState('active');
SetupWizard.clearerrmsg(document.getElementById("errormsg"));
},
handlerDeSelectRow: function() {
if($('.button_addRule')[0])
$('.button_addRule')[0].button.setState('active');
if($('.button_deleteRule')[0])
$('.button_deleteRule')[0].button.setState('disabled');
if($('.button_moveTopRule')[0])
$('.button_moveTopRule')[0].button.setState('disabled');
if($('.button_moveBottomRule')[0])
$('.button_moveBottomRule')[0].button.setState('disabled');
SetupWizard.clearerrmsg(document.getElementById("errormsg"));
}
}
if(this.idslicense && this.format == 2) {
this.rulesCellsOptions.push(
{
type: 'checkbox',
name: 'blacklist'
}
);
this.rulesTableOptions.cells_width.push(52);
this.rulesTableOptions.header_names.push('Blacklist');
}
if (this.format == 0) {
for (var i = 4; i < this.rulesCellsOptions.length; i++) {
this.rulesCellsOptions[i].type = 'hidden';
}
this.rulesTableOptions.cells_width = this.rulesTableOptions.cells_width.slice(0, 4);
this.rulesTableOptions.header_names = this.rulesTableOptions.header_names.slice(0, 4);
}
$table_rules.tablePlugin(this.rulesTableOptions);
$table_rules.tablePlugin('setCellsOptions', this.rulesCellsOptions);
$table_rules.tablePlugin('setRowOptions', rulesRowssOptions);
var $button_add = $('.button_addRule').button().addClass(NOT_DISABLE_TABLE_CLASS).css('padding-right', '15');
var $button_OK = $('.button_OKRule').button().css('margin-right', '5');
var $button_cancel = $('.button_cancelRule').button();
var $okcancel_container = $('.okcancel_cont');
var $rulebuttons = $('#rulebuttons').css('vertical-align','top');
var $button_delete = $('.button_deleteRule').button({init_state: 'disabled'}).addClass(NOT_DISABLE_TABLE_CLASS);
var $button_moveTop = $('.button_moveTopRule').button({init_state: 'disabled'});
var $button_moveBottom = $('.button_moveBottomRule').button({init_state: 'disabled'});
$okcancel_container.hide();
$button_moveTop.addClass('notDisableTable');
$button_moveBottom.addClass('notDisableTable');
var $button_pol_add = $('.newpol_but').button({init_state: 'active'}).css('padding-right', '15');
var $button_pol_delete = $('.delpol_but').button({init_state: 'active'});
var $button_pol_moveTop = $('.movepolup_but').button({init_state: 'active'});
var $button_pol_moveBottom = $('.movepoldn_but').button({init_state: 'active'});
$button_pol_moveTop.addClass('notDisableTable');
$button_pol_moveBottom.addClass('notDisableTable');
$button_pol_add[0].button.addHandler('policy_add', 'active', function() {
var isRulePresent = 0;
var tableData = $('#table_rules').tablePlugin('getAllData');
var currentIndex = $('#table_rules').tablePlugin('getNumSelected');
for (var i = 0; i< tableData.length; i++) {
if(currentIndex.length>0){
if (i != currentIndex[0]) {
var source = tableData[currentIndex[0]][0];
var dest = tableData[currentIndex[0]][1];
var service = tableData[currentIndex[0]][2];
if(tableData[i][0] == source && tableData[i][1] == dest && tableData[i][2] == service ) {
isRulePresent = 1;
SetupWizard.errmsg("Supplied source/destination/service already exists. Please provide new source/dest/svc or modify existing rule.");
break;
}
}
}
}
if(isRulePresent == 0){
var tblSts = $("#tbl").length >= 1 ? typeof($("#tbl").tablePlugin('getDataSelected', true)[0]) : 1;
if(tblSts == 'undefined' || tblSts == 1){
rolePol.showPopUpAddPol();
}
return true;
}
});
$button_pol_moveTop[0].button.addHandler('moveTop', 'active', function() {
rolePol.onMovePolUp();
});
$button_pol_moveBottom[0].button.addHandler('moveBottom', 'active', function() {
rolePol.onMovePolDn();
});
this.cancelRule = function(){
SetupWizard.deletecancel($button_pol_delete[0],$('#table_rules'));
}
$button_pol_delete[0].button.addHandler('policy_delete', 'active', function() {
var tblSts = $("#tbl").length >= 1 ? typeof($("#tbl").tablePlugin('getDataSelected', true)[0]) : 1;
if(tblSts == 'undefined' || tblSts == 1){
$button_pol_delete.popUpComponent({
controller : {
_constructorController: function() {
},
actionOk: function () {
if (self.format==0){
rolePol.onDelPol();
}else if (self.format==2){
rolePol.onRemovePol();
}
this.close();
}
},
view       : '#del_item',
modal      : true,
handlerClose:rolePol.cancelRule
});
}
});
function moveRule(course) {
var i = $table_rules.tablePlugin('getNumSelected')[0];
var pos_new = i - course;
if (pos_new < 0 || pos_new >= self.orderedPolicies.length) {
return;
}
var polname = self.getSelectedPolyicyName();
var tpos = self.orderedPolicies[i]["position"];
self.orderedPolicies[i]["position"] = self.orderedPolicies[pos_new]["position"];
self.orderedPolicies[pos_new]["position"]=tpos;
self.orderedPolicies = [];
self.updateObjFlag(self.policies[polname], self.policies[polname].policyrulesflag, "update", i);
self.updateObjFlag(self.policies[polname], self.policies[polname].policyrulesflag, "update", pos_new);
self.formatOrderedPolicies(polname);
$table_rules.tablePlugin('moveRowSelected', (course == 1) ? true: false);
SetupWizard.clearerrmsg();
}
$button_moveTop[0].button.addHandler('newRow', 'active', function() { moveRule(1); });
$button_moveBottom[0].button.addHandler('rule', 'active', function() { moveRule(-1); });
$button_add[0].button.addHandler('rule', 'active', function() {
var tblSts = $("#tbl").length >= 1 ? typeof($("#tbl").tablePlugin('getDataSelected', true)[0]) : 1;
if(tblSts == 'undefined' || tblSts == 1){
$table_rules.tablePlugin('addRow', ['any', 'any', 'any', 'permit', false, false, 'Low'], false, {isUserFill: true });
$button_add.hide();
$button_delete.hide();
$button_moveTop.hide();
$button_moveBottom.hide();
$okcancel_container.show();
}else{
var selrowCount_attribute = $("#tbl").tablePlugin('getNumSelected')[0];
if($("#tbl").tablePlugin('getDataSelected', true)[0].attribute == ""){
$('.popUp_container').remove();
SetupWizard.errmsg("Please, enter attribute", $('.t_cell_attribute')[selrowCount_attribute]);
return false;
}
else if($("#tbl").tablePlugin('getDataSelected', true)[0].condition == ""){
$('.popUp_container').remove();
SetupWizard.errmsg("Please, select condition", $('.t_cell_condition')[selrowCount_attribute]);
return false;
}
else if($("#tbl").tablePlugin('getDataSelected', true)[0].matchstring == ""){
$('.popUp_container').remove();
SetupWizard.errmsg("Please provide a valid match string value", $('.t_cell_matchstring')[selrowCount_attribute]);
$( ".t_cell_matchstring").find('input').focus();
return false;
}
else if($("#tbl").tablePlugin('getDataSelected', true)[0].assign_role == ""){
$('.popUp_container').remove();
SetupWizard.errmsg("Please, select role", $('.t_cell_assign_role')[selrowCount_attribute]);
return false;
}
else{
$("#tbl").tablePlugin('disableEdit',true);
}
}
});
$button_cancel[0].button.addHandler('rule', 'active', function() {
var tblSts = $("#tbl").length >= 1 ? typeof($("#tbl").tablePlugin('getDataSelected', true)[0]) : 1;
if(tblSts == 'undefined' || tblSts == 1){
$table_rules.tablePlugin('disableEdit',false);
}
});
$button_OK[0].button.addHandler('rule', 'active', function() {
var tblSts = $("#tbl").length >= 1 ? typeof($("#tbl").tablePlugin('getDataSelected', true)[0]) : 1;
if(tblSts == 'undefined' || tblSts == 1){
$table_rules.tablePlugin('disableEdit',true);
}
});
$button_delete[0].button.addHandler('newRow', 'active', function() {
var tblSts = $("#tbl").length >= 1 ? typeof($("#tbl").tablePlugin('getDataSelected', true)[0]) : 1;
if(tblSts == 'undefined' || tblSts == 1){
var rowsel = $table_rules.tablePlugin('getNumSelected');
$button_delete.popUpComponent({
controller : {
_constructorController: function() {
},
actionOk: function () {
var i = rowsel[0];
var polname = self.getSelectedPolyicyName();
for (var j = 0; j < self.policies[polname].length; j++) {
if (self.policies[polname].policyrulesflag[j]=="delete") continue;
var row = self.policies[polname][j];
if (parseInt(row["position"])==(i+1)) {
self.updateObjFlag(self.policies[polname], self.policies[polname].policyrulesflag, "delete", j);
}
if (parseInt(row["position"])>(i+1)) {
row["position"]=""+(parseInt(row["position"])-1);
self.updateObjFlag(self.policies[polname], self.policies[polname].policyrulesflag, "update", j);
}
}
self.orderedPolicies = new Array();
for (var i = 0; i < self.policies[polname].length; i++) {
if (self.policies[polname].policyrulesflag[i] == "delete") continue;
var pos=parseInt(self.policies[polname][i].position);
if (pos==isNaN || pos==0) continue;
self.orderedPolicies[pos-1] = self.policies[polname][i];
}
$table_rules.tablePlugin('deleteRowByNum',rowsel);
this.close();
}
},
view       : '#del_item',
modal      : true,
handlerClose: rolePol.cancelRules
})
}
});
}
this.initRoleGrid = function(){
var self = this;
var sVlanSel = null;
if (isfactoryDefault == true) {
sVlanSel = new cVlanSel("nVlan");
} else {
sVlanSel = new VlanNameOrList("nVlan");
}
sVlanSel.isAll  = false;
sVlanSel.init(true);
var cellsOptions= [
{
type: 'simple',
name: 'role_name',
ellipsis: 64
},
{
type: 'select',
name: 'role_vlan',
allowableValues: sVlanSel.items
},
{
type: 'simple',
name: 'rpolicies',
convertDisplayView : function(newValue, cellObj){
newValue.count = newValue.count ? newValue.count : 0;
return "<a href='#' onclick='rolePol.showRolePolTable(\""+newValue.name+"\")'>"+newValue.count+"</a>";
}
}
];
var rowOptions = {
handlerChangeCell: function(cell) {
var role_vlan = this.cells.role_vlan.getValue();
var role_name = this.cells.role_name.getValue();
if(cell.o.name == 'role_vlan') {
self.roles[role_name].role_vlan = role_vlan;
self.updateObjFlag(self.roles[role_name], self.roles[role_name].rowflag, "update");
}
}
};
var tableData = [];
for (var key in this.roles) {
rowflag = this.roles[key].rowflag;
if(rowflag && rowflag == "delete") continue;
if(this.allowedRoles) {
var skip = true;
for(var acc in this.allowedRoles) {
if(this.allowedRoles[acc] == key) {
skip = false;
break;
}
}
if(skip) {
continue;
};
} else if(wzWlanFlow.internalguest == "guest") {
if(key != "guest" && key != "guest-logon") continue;
}
var row = [];
for (var j=0; j< cellsOptions.length; j++) {
if (cellsOptions[j].name == "rpolicies") {
row[cellsOptions[j].name]= {
name: key,
count: this.roles[key].length
};
} else if (cellsOptions[j].name=="role_name"){
row[cellsOptions[j].name]=key;
}  else {
row[cellsOptions[j].name]=this.roles[key][cellsOptions[j].name];
}
}
tableData.push(row);
}
var $table_roles = $('#t1_table_roles');
this.initButtonsRole();
$table_roles.tablePlugin({
build_title: true,
build_header: true,
zero_spacing: true,
title_text: 'Roles',
height: 128,
cells_width: ($.browser.msie == true) ? [350, 160, 148] :(( $.browser.mozilla == true)?[350, 160, 156]:[355, 162, 163]),
header_names:['Name', 'VLAN', 'Policies'],
handlerSelectRow: function() {
$('.button_deleteRole')[0].button.setState('active');
$('.button_addRole')[0].button.setState('disabled');
SetupWizard.clearerrmsg(document.getElementById("errormsg"));
},
handlerDeSelectRow: function() {
var $delButton = $('.button_deleteRole');
if ($delButton.length) $delButton[0].button.setState('disabled');
if($('.button_addRole')[0])
$('.button_addRole')[0].button.setState('active');
SetupWizard.clearerrmsg(document.getElementById("errormsg"));
}
});
$table_roles.tablePlugin('setCellsOptions', cellsOptions);
$table_roles.tablePlugin('setRowOptions', rowOptions);
$table_roles.tablePlugin('addRows', tableData, false, {status: 'unchanged'});
}
this.initRoleVlanGrid = function(){
var headerkeys = ["role_name", "role_vlan"];
this.tableData = [];
for (var key in this.roles) {
rowflag = this.roles[key].rowflag;
if(rowflag && rowflag == "delete") continue;
if(this.allowedRoles) {
var skip = true;
for(var acc in this.allowedRoles) {
if(this.allowedRoles[acc] == key) {
skip = false;
break;
}
}
if(skip) {
continue;
};
} else if(wzWlanFlow.internalguest == "guest") {
if(key != "guest" && key != "guest-logon") continue;
}
var rowPe = [];
for (var j=0; j<headerkeys.length; j++) {
if (headerkeys[j]=="role_name"){
rowPe[headerkeys[j]]=key;
} else {
rowPe[headerkeys[j]]=this.roles[key][headerkeys[j]];
}
}
this.tableData.push(rowPe);
}
var self = this;
this.$parent_div_vlans = $('<div />');
var $table= $('#roleVlanTable');
$table.append(this.$parent_div_vlans);
var popUpWidth = $.browser.mozilla ? 286 : 276;
if (isfactoryDefault == true) {
var sVlanSel = new cVlanSel("nVlan");
} else {
var sVlanSel = new VlanSelection("nVlan");
}
sVlanSel.isAll  = false
sVlanSel.init();
var cellsOptions= [
{
type: 'simple',
name: 'role_name',
ellipsis: 64
},
{
type: 'select',
name: 'role_vlan',
allowableValues: sVlanSel.items
}
]
var rowOptions = {
handlerChangeCell: function(cell) {
if (cell.isModified) {
var result = this.getData(true);
self.roles[result.role_name].role_vlan = result.role_vlan;
self.updateObjFlag(self.roles[result.role_name], self.roles[result.role_name].rowflag, "update");
}
}
};
this.$parent_div_vlans.tablePlugin({
build_title: true,
build_header: true,
zero_spacing: true,
title_text: 'Vlan Assignments',
scroll: 18,
height: 128,
cells_width:[500, 152],
header_names:['Role', 'VLAN']
});
this.$parent_div_vlans.tablePlugin('setCellsOptions', cellsOptions);
this.$parent_div_vlans.tablePlugin('setRowOptions', rowOptions);
this.$parent_div_vlans.tablePlugin('addRows', this.tableData, false, {status: 'unchanged'});
}
this.initGrid = function(){
var vm = document.getElementById("policy");
if (vm==null) return;
var rules = this.policies[vm.value];
this.dataSrc = [];
this.orderedPolicies = [];
if (rules!=null) {
for (var i=0; i<rules.length; i++) {
if (rules.policyrulesflag[i]=="delete") continue;
var pos=parseInt(rules[i].position)
if (pos==isNaN || pos==0) continue;
this.dataSrc[pos-1]=rules[i];
this.orderedPolicies[pos-1]=rules[i];
}
}
$('#table_rules').tablePlugin('setTitleText', vm.value ? 'Rules for <span style="color: #22C">'+vm.value+'</span>' : 'Rules');
$('#table_rules').tablePlugin('deleteRowAll');
$('#table_rules').tablePlugin('addRows', this.dataSrc);
}
this.initButtonsRole = function(){
var self = this;
var $button_add = $('.button_addRole').button().css('padding-right', '13');
var $button_delete = $('.button_deleteRole').button();
$button_delete.addClass('notDisableTable');
$button_delete[0].button.setState('disabled');
$button_delete[0].button.addHandler('t1', 'active', function() {
SetupWizard.clearerrmsg(document.getElementById("errormsg"));
$button_delete.popUpComponent({
controller : {
_constructorController: function() {
},
actionOk: function () {
if(rolePol.deleteRole() != false){
$('#t1_table_roles').tablePlugin('deleteRowSelected');
$('#policy').empty();
$('#table_rules').tablePlugin('deleteRowAll');
$('#policy_shr').empty();
rolePol.updateButtonState();
this.close();
}
}
},
view       : '#del_item',
modal      : true
})
});
$button_add[0].button.addHandler('t1', 'active', function() {
SetupWizard.clearerrmsg(document.getElementById("errormsg"));
var tblSts = $("#tbl").length >= 1 ? typeof($("#tbl").tablePlugin('getDataSelected', true)[0]) : 1;
if(tblSts == 'undefined' || tblSts == 1){
self.showPopUpAddRole($button_add);
}
return true;
});
if(wzWlanFlow.internalguest == 'guest'){
$button_add[0].button.setState('disabled');
}
}
this.showRoleEditButton = function(show, isnew, index) {
var rulbuttons = ['addrule_but', 'delrole_but', 'newrole_but', 'delpol_but', 'newpol_but', 'movepolup_but', 'movepoldn_but'];
var enablenewrole = (wzWlanFlow.internalguest != "guest");
if(show) {
var str = "<input class='button' id='ruledit_button' type='button' value=' Apply ' "
if(isnew) {
str += "onclick='rolePol.onAddRule()'";
} else {
str += "onclick='rolePol.onAddRule(" + index + ")'";
}
str += "/>&nbsp;";
str += "<input class='button' type='button' onclick='onCancelNewRow(\"ruletable\",rolePol.vTblEvtHandler)' value=' Cancel '/>"
var div = document.getElementById('ruledit_btn');
div.innerHTML = str;
div.style.visibility = 'visible';
Util.enableButtons(false, rulbuttons);
} else {
SetupWizard.clearerrmsg();
var div = document.getElementById('ruledit_btn');
if(div) div.style.visibility = 'hidden';
Util.enableButtons(true, rulbuttons);
Util.enableButton(enablenewrole, 'newrole_but');
}
}
this.getRoleObj = function(rolename, returnNode) {
var i=0, keys="", nvp;
if(!returnNode) {
while(nvp=SetupWizard.getRowDataValue(i++, "roles")) {
if(nvp["role_name"] == rolename)
return nvp;
}
} else {
while(nvp=SetupWizard.getRowData(i++, "roles")) {
var nvpChild = WebUtil.getChildNodes(nvp);
for(var ri=0; ri<nvpChild.length; ri++) {
if((nvpChild[ri].tagName == "role_name") && (nvpChild[ri].firstChild.nodeValue == rolename))
return nvp;
}
}
}
return null;
}
this.delRole = function(name) {
var vm = document.getElementById("rolelist");
for(var i=0; i<vm.options.length; i++) {
if(vm.options[i].value == name) {
vm.remove(i);
return;
}
}
}
this.isRoleOkToDelete = function(rolename, obj, fmt) {
if(document.getElementsByName("pre_auth_role")[0]){
var preAuthRole = document.getElementsByName("pre_auth_role")[0].value;
if(rolename == preAuthRole)
return new Array(false, rolename + " is Pre-authentication role you cannot delete this.");
}
if(document.getElementsByName("default_role")[0]){
var defaultRole = document.getElementsByName("default_role")[0].value;
if(rolename == defaultRole)
return new Array(false, rolename + " is Default role you cannot delete this.");
}
if(fmt && fmt == 0) {
if(obj["role_type"].toLowerCase() != "user") {
return new Array(false, rolename + " role is a system role it cannot be deleted.");
}
}
for(var j=0;j<this.predefinedrole.length;j++) {
if(rolename.toLowerCase() == this.predefinedrole[j]) {
return new Array(false, this.predefinedrole[j] + " is a pre-defined role it cannot be deleted.");
}
}
return new Array(true);
}
this.deleteRole = function(rowsel) {
var rolename = null;
if (this.format==0) {
var vm = this.getSelectedRole();
if (!vm) return;
rolename = vm.value;
var roleObj = this.getRoleObj(vm.value);
var isDelOk = this.isRoleOkToDelete(rolename, roleObj, this.format);
if(!isDelOk[0]) {
SetupWizard.errmsg(isDelOk[1]);
return false;
}
this.delRole(vm.value);
this.updateButtonState();
} else {
rolename = $('#t1_table_roles').tablePlugin('getDataSelected')[0][0];
var isDelOk = this.isRoleOkToDelete(rolename);
if(!isDelOk[0]) {
SetupWizard.errmsg(isDelOk[1]);
return false;
}
}
var defRole = (wzWlanFlow.internalguest == 'guest') ? document.getElementsByName('pre_auth_role')[0] : document.getElementsByName('default_role')[0];
for(var i=0; i<defRole.options.length; i++) {
if(defRole.options[i].value == rolename) {
defRole.remove(i);
}
}
this.roles[rolename].rowflag="delete";
return true;
}
this.showPopUpAddRole = function($parent) {
var self = this;
$parent.popUpComponent({
controller : {
_constructorController: function() {
this.$input = this.$body.find('input');
this.$input.addClass('new-role');
this.$input.val('New-Role');
SetupWizard.focustext();
},
actionOk: function () {
var rolelt = this.$input[0];
var vm = document.getElementById("rolelist");
for (var i in self.roles) {
if(rolelt.value == i &&  (self.roles[i].rowflag != 'delete')) {
SetupWizard.errmsg("Role name already exists.", rolelt);
return;
}
}
if(rolelt.value) {
for(var j = 0; j < self.predefinedrole.length; j++) {
if(rolelt.value.toLowerCase() == self.predefinedrole[j]) {
SetupWizard.errmsg(self.predefinedrole[j] + " is a pre-defined role. A new instance cannot be added.", rolelt);
return;
}
}
}
if(rolelt.value.length > 63) {
SetupWizard.errmsg("Role name cannot exceed 63 characters.", rolelt);
return;
};
if (WebUtil.checkInvalidPasswd(rolelt, true)) {
rolelt.select();
return;
}else if (rolelt) {
var rolename = WebUtil.trimString(rolelt.value);
self.userCreatedRole.push(rolename);
if (self.format==0) {
var vm = document.getElementById("rolelist");
var option=document.createElement('option');
option.value = option.text = rolename;
vm.options.add(option);
} else {
$('#t1_table_roles').tablePlugin('addRow', [rolelt.value, "", {name: rolelt.value, count:0 }]);
}
}
self.roles[rolename] = [];
self.roles[rolename].role_type = "User";
self.roles[rolename].role_vlan = "";
self.roles[rolename].old_role_vlan = "";
self.roles[rolename].reauth_interval = "0";
self.roles[rolename].rpoliciesflag = [];
Util.Kill();
self.updateObjFlag(self.roles[rolename], self.roles[rolename].rowflag, "add");
var defRole = (wzWlanFlow.internalguest == 'guest') ? document.getElementsByName('pre_auth_role')[0] : document.getElementsByName('default_role')[0];
addSelectOption(defRole, rolename, rolename);
this.close();
SetupWizard.clearerrmsg(document.getElementById("errormsg"));
}
},
view       : '<div><input type="text"/></div>',
width      : 162,
modal      : true,
shiftTop   : 20,
handlerClose: function() {
if ($('.button_addRole')[0]){
$('.button_addRole')[0].button.setState('active');
}
}
})
}
function addSelectOption(selectbox, text, value)
{
var optn = document.createElement("OPTION");
optn.text = text;
optn.value = value;
selectbox.options.add(optn);
}
this.updateObjFlag = function (obj, flag, op, idx) {
var objflag = flag;
if (idx!=null) {
objflag = flag[idx];
}
switch (objflag) {
case "add":
switch (op) {
case "delete":
if (idx!=null) {
obj.splice(idx, 1);
flag.splice(idx, 1);
}
break;
}
break;
case "update":
switch (op) {
case "delete":
if (idx!=null) {
flag[idx] = "delete";
} else {
obj.rowflag = "delete";
}
break;
}
break;
case "delete":
switch (op) {
case "add":
case "update":
if (idx!=null) {
flag[idx] = "update";
} else {
obj.rowflag = "update";
}
break;
}
break;
default:
if (idx!=null) {
flag[idx] = op;
} else {
obj.rowflag = op;
}
break;
}
}
this.onChangeAddPolSel = function (elt) {
var vm = document.getElementsByName("popup-polnam")[0];
vm.style.display=(elt.value=="")?'inline':'none';
}
this.showPopUpAddPol = function() {
SetupWizard.clearerrmsg(document.getElementById("errormsg"));
var self = this;
$('.newpol_but').popUpComponent({
controller : {
_constructorController: function() {
this.$input = this.$body.find('input');
this.$input.addClass('add-policy');
var html = "<option value=''>--NEW--</option>";
for (var key in self.policies) {
if (self.policies[key].rowflag == "delete") continue;
if( key == "stateful-dot1x") continue;
html += "<option value='"+key+"'>"+key+"</option>";
}
$('#popup-polsel').html(html);
SetupWizard.focustext();
},
actionOk: function () {
var valid = true;
if (self.format==0) {
valid = self.onAddPol("popup-polsel", "popup-polnam",'policyDropdown', this);
} else {
valid = self.onAddPol2("popup-polnam", "policyDropdown", this);
}
if(valid != false)
this.close();
}
},
view  : "<div><select style='width:145px;display:none;' id='popup-polsel' name='popup-polsel' onchange='rolePol.onChangeAddPolSel(this)'></select><input name='popup-polnam' name='popup-polnam' value='' class='text' id='popup-polnam' style='width:122px;display:none;'><select name='policyDropdown' class='text' id='policyDropdown'onchange='rolePol.DropDownTextToBox(this);' style='width:122px;'></div>",
width : 135,
modal : true,
shiftTop : 20,
handlerClose: function() {
if ($('.newpol_but')[0]){
$('.newpol_but')[0].button.setState('active');
}
}
})
var browsername = SetupWizard.recognizeBrowser();
if(document.getElementsByName("popup-polnam")[0]){
var policiesopt="";
for (var key in self.policies) {
if (self.policies[key].rowflag == "delete") continue;
if( key == "stateful-dot1x") continue;
if(key != "global-sacl" && key !="apprf-"+this.selRole+"-sacl")
policiesopt += "<option value='"+key+"'>"+key+"</option>";
}
var opts = policiesopt+"<option value='--Create a New policy--' style='font-style:italic;font-weight:bold;'>--Create a New policy--</option>";
$("select[name='policyDropdown']").html(opts);
$("select[name='policyDropdown']").addClass("text");
}
}
this.DropDownTextToBox = function(objDropdown) {
if(objDropdown.options[objDropdown.selectedIndex].value == '--Create a New policy--'){
$("#policyDropdown").hide();
objDropdown.options[objDropdown.selectedIndex].value ="";
$("#popup-polnam").show();
$( "#popup-polnam" ).focus();
}else{
$("policyDropdown").show();
$("#popup-polnam").hide();
}
}
this.getSelectedRole = function() {
var vm = document.getElementById("rolelist");
if(!vm) {
return;
}
if (this.selectedRole) {
return this.selectedRole;
} else if(vm.selectedIndex>=0) {
return vm;
}
}
this.onAddPol = function (sname, pname,pdname) {
var selelt = document.getElementsByName(sname)[0];
var polelt1 = document.getElementsByName(pname)[0];
var polelt2 = document.getElementsByName(pdname)[0];
var polelt = polelt1.value=="" ? polelt2:polelt1;
var vm = this.getSelectedRole();
var valid = false;
var validPolName;
if(!vm) {
Util.Kill();
return;
}
var rolename=vm.value;
var polname = null;
var vm = document.getElementById("policy");
if (selelt && selelt.value!="") {
polname = WebUtil.trimString(selelt.value);
validPolName = this.validatePolicyName(polname);
if(!validPolName)
return valid;
} else if (polelt) {
vm.selectedIndex = -1;
polname = WebUtil.trimString(polelt.value);
if(polname==""){
document.getElementById('popup-polnam').value="";
SetupWizard.errmsg("Policy name can not be blank.");
SetupWizard.focustext($('.popup-polnam'));
return valid;
}
if(polname!="") {
for(var j=0;j<vm.length;j++) {
if(vm[j].value == polname) {
SetupWizard.errmsg("Policy name already exists in policy table for Role: "+rolename+".");
return valid;
}
}
if(vm.value) {
for(var j=0;j<this.predefinedpol.length;j++) {
if(vm.value.toLowerCase() == this.predefinedpol[j]) {
SetupWizard.errmsg(this.predefinedpol[j] + " is a pre-defined policy. A new instance cannot be added.");
return valid;
}
}
}
if(polname.length > 63) {
SetupWizard.errmsg("Policy name cannot exceed 63 characters.");
return valid;
}
}
}
if (polname!="") {
var option=document.createElement('option');
option.value = option.text = polname;
vm.options.add(option);
vm.selectedIndex = vm.length - 1;
}
Util.Kill();
var index = this.roles[rolename].length;
if(index>0){
var pos = parseInt(this.roles[rolename][index-1].position);
this.roles[rolename][index]=new Array();
this.roles[rolename][index]["policy_name"]=polname;
this.roles[rolename][index]["position"]= pos+1;
}else{
this.roles[rolename][index]=new Array();
this.roles[rolename][index]["policy_name"]=polname;
this.roles[rolename][index]["position"]=index+3;
}
if (this.policies[polname]==null)  {
this.policies[polname]=new Array();
this.policies[polname].policyrulesflag=new Array();
this.updateObjFlag(this.policies[polname], this.policies[polname].rowflag, "add");
}
this.updateObjFlag(this.roles[rolename], this.roles[rolename].rpoliciesflag, "add", index);
this.updateButtonState();
this.initGrid();
}
this.validatePolicyName = function(polname) {
var valid = true;
if(polname) {
var vm = document.getElementById("policy");
if(vm) {
$.each(vm, function(m) {
if(vm[m].value.toLowerCase() == polname.toLowerCase()) {
SetupWizard.errmsg("Policy name already exists." );
valid = false;
return valid;
}
});
}
}
return valid;
}
this.onAddPol2 = function (pname,pdname) {
var polelt1 = document.getElementsByName(pname)[0];
var polelt2 = document.getElementsByName(pdname)[0];
var polelt = polelt1.value=="" ? polelt2:polelt1;
var polname = null;
var valid = false;
if (polelt) {
polname = polelt.value;
}
if(polname==""){
document.getElementById('popup-polnam').value="";
SetupWizard.errmsg("Policy name can not be blank.");
return valid;
}
if (polname!="") {
for(var j in this.policies) {
if(j == polname) {
SetupWizard.errmsg("Policy name already exists.");
return valid;
}
}
if(polname!="") {
for(var j=0;j<this.predefinedpol.length;j++) {
if(polname.toLowerCase() == this.predefinedpol[j]) {
SetupWizard.errmsg(polname + " is a pre-defined policy. A new instance cannot be added.");
return valid;
}
}
}
var vm = document.getElementById("policy");
var option=document.createElement('option');
option.value = option.text = polname;
vm.options.add(option);
}
Util.Kill();
if (this.policies[polname]==null)  {
this.policies[polname]=new Array();
this.policies[polname].policyrulesflag=new Array();
this.updateObjFlag(this.policies[polname], this.policies[polname].rowflag, "add");
}
}
this.onMovePolUp = function() {
var vm = this.getSelectedRole();
if (!vm) {
return;
}
var rolename=vm.value;
var vm = document.getElementById("policy");
if (vm.selectedIndex<=0) return;
var index = vm.selectedIndex;
var currval = vm.options[index].value;
var currOpt = new Option (currval, currval);
vm.remove(index);
try {
vm.options.add(currOpt,vm.options[index-1]);
} catch (ex) {
vm.options.add(currOpt,index-1);
}
vm.selectedIndex=index-1;
for (var j=0; j<vm.options.length; j++) {
for (var i=0; i<this.roles[rolename].length; i++) {
if (this.roles[rolename][i]["policy_name"]==vm.options[j].value) {
if (this.roles[rolename][i]["position"]!=(j+1)) {
this.roles[rolename][i]["position"]=j+1;
if (this.roles[rolename].rpoliciesflag[i]==null)
this.roles[rolename].rpoliciesflag[i]="update";
}
}
}
}
}
this.onMovePolDn = function() {
var vm = this.getSelectedRole();
if (!vm) return;
var rolename=vm.value;
var vm = document.getElementById("policy");
if (vm.selectedIndex<0 || vm.selectedIndex==(vm.options.length-1)) return;
var index = vm.selectedIndex;
var nextval = vm.options[index].value;
var nextOpt = new Option (nextval, nextval);
vm.remove(index);
if (index == (vm.options.length -1))
vm.options.add(nextOpt);
else {
try {
vm.options.add(nextOpt,vm.options[index+1]);
} catch (ex) {
vm.options.add(nextOpt,index+1);
};
}
vm.selectedIndex=index+1;
for (var j=0; j<vm.options.length; j++) {
for (var i=0; i<this.roles[rolename].length; i++) {
if (this.roles[rolename][i]["policy_name"]==vm.options[j].value) {
if (this.roles[rolename][i]["position"]!=(j+1)) {
this.roles[rolename][i]["position"]=j+1;
if (this.roles[rolename].rpoliciesflag[i]==null)
this.roles[rolename].rpoliciesflag[i]="update";
}
}
}
}
}
this.onDelPol = function () {
var vm = document.getElementById("policy");
if (vm.selectedIndex<0) return;
var polname = vm.value;
vm.remove(vm.selectedIndex);
var vm = this.getSelectedRole();
if (!vm) return;
var rolename=vm.value;
for (var i=0; i<this.roles[rolename].length; i++) {
if (this.roles[rolename][i]["policy_name"]==polname) {
this.roles[rolename].rpoliciesflag[i]="delete";
}
}
$('#table_rules').tablePlugin('deleteRowAll');
this.updateButtonState();
$('#policy_shr').empty();
}
this.onRemovePol = function () {
var vm = document.getElementById("policy");
if (vm.selectedIndex<0) return;
var polname = vm.value;
for(var j=0;j<this.predefinedpol.length;j++) {
if(polname.toLowerCase() == this.predefinedpol[j]) {
SetupWizard.errmsg(this.predefinedpol[j] + " is a pre-defined policy it cannot be deleted.");
return;
}
}
vm.remove(vm.selectedIndex);
this.policies[polname].rowflag="delete";
for (var i in this.roles) {
if(this.roles[i] == null) continue;
for(var j=0;j<this.roles[i].length;j++) {
if(this.roles[i][j]["policy_name"]==polname) {
this.roles[i].rpoliciesflag[j]="delete";
}
}
}
$('#table_rules').tablePlugin('deleteRowAll');
this.updateButtonState();
}
var browserName = SetupWizard.recognizeBrowser();
this.onChangeSelect = function(popup) {
var v = $('.popUp_container .rules_select')[0];
$('.vlan5_8_rules').hide();
switch (v.value)
{
case 'any':
$(".popUp_container").css("width","162px");
popup._setThePositionOfPopup();
break;
case 'user':
$(".popUp_container").css("width","162px");
popup._setThePositionOfPopup();
break;
case 'host':
if(browserName == 'IE'){
$(".popUp_container").css("width","188px");
}else{
$(".popUp_container").css("width","162px");
}
popup._setThePositionOfPopup();
$('.srchostipdiv').show();
break;
case 'network':
if(browserName == 'IE'){
$(".popUp_container").css("width","235px");
}else{
$(".popUp_container").css("width","216px");
}
popup._setThePositionOfPopup();
$('.srcnetworkdiv').show();
break;
case 'alias':
if(browserName == 'IE'){
$(".popUp_container").css("width","134px");
}else{
$(".popUp_container").css("width","162px");
}
$('.srcaliasdiv').show();
popup._setThePositionOfPopup();
break;
default:
break;
}
SetupWizard.clearerrmsg();
SetupWizard.focustext($('.popUp_container'));
}
this.onServiceChangePE = function(popup,appDpiData) {
var v = $('.popUp_container .service')[0];
$('.vlan5_8_service').hide();
switch (v.value)
{
case 'any':
case 'user':
$(".popUp_container").css("width","162px");
popup._setThePositionOfPopup();
break;
case 'tcp':
case 'udp':
if(browserName == 'IE'){
$(".popUp_container").css("width","235px");
}else{
$(".popUp_container").css("width","216px");
}
popup._setThePositionOfPopup();
$('.servicediv').show();
break;
case 'service':
if(browserName == 'IE'){
$(".popUp_container").css("width","285px");
}else{
$(".popUp_container").css("width","265px");
}
popup._setThePositionOfPopup();
$('.servicenamediv').show();
break;
case 'application':
if(browserName == 'IE'){
$(".popUp_container").css("width","285px");
}else{
$(".popUp_container").css("width","265px");
}
popup._setThePositionOfPopup();
if($('.applicationname') && $('.applicationnamediv')){
var applications = "";
var jsonFormat = $.xml2json(SetupWizard.getDataNode('netapplications'));
for(var t=0;t<jsonFormat.row.length;t++){
applications += "<option value='"+jsonFormat.row[t].name+"'>"+jsonFormat.row[t].name+"</option>";
}
if(!appDpiData){
this.$selectApplicationName = $('.applicationname');
this.$selectApplicationName.html(applications);
}
if(appDpiData && $('.applicationname')[0].length==0){
this.$selectApplicationName = $('.applicationname');
this.$selectApplicationName.html(applications);
$('.applicationname').val(appDpiData);
}
$('.applicationnamediv').show();
}
break;
case 'applicationcategory':
if(browserName == 'IE'){
$(".popUp_container").css("width","285px");
}else{
$(".popUp_container").css("width","265px");
}
popup._setThePositionOfPopup();
if($('.applicationcategoryname') && $('.applicationcategorynamediv')){
var applicationgroups = "";
var jsonFormat_cat_group = $.xml2json(SetupWizard.getDataNode('netapplicationcategories'));
for(var c=0;c<jsonFormat_cat_group.row.length;c++){
applicationgroups += "<option value='"+jsonFormat_cat_group.row[c].name+"'>"+jsonFormat_cat_group.row[c].name+"</option>";
}
if(!appDpiData){
this.$selectApplicationcategoriesName = $('.applicationcategoryname');
this.$selectApplicationcategoriesName.html(applicationgroups);
}
if(appDpiData && $('.applicationcategoryname')[0].length==0){
this.$selectApplicationcategoriesName = $('.applicationcategoryname');
this.$selectApplicationcategoriesName.html(applicationgroups);
$('.applicationcategoryname').val(appDpiData);
}
$('.applicationcategorynamediv').show();
}
break;
case 'protocol':
if(browserName == 'IE'){
$(".popUp_container").css("width","229px");
}else{
$(".popUp_container").css("width","162px");
}
popup._setThePositionOfPopup();
$('.serviceprotodiv').show();
break;
default:
break;
}
SetupWizard.clearerrmsg();
SetupWizard.focustext($('.popUp_container'));
}
this.onActionChangePE = function (popup) {
var v = $('.popUp_container .popup_action')[0];
$('.vlan5_8_action').hide();
switch (v.value)
{
case 'permit':
case 'deny':
case 'deny send-deny-response':
if(browserName == 'IE'){
$(".popUp_container").css("width","180px");
}else{
$(".popUp_container").css("width","162px");
}
popup._setThePositionOfPopup();
break;
case 'src-nat':
$('.srcnatdiv').show();
popup._setThePositionOfPopup();
break;
case 'dst-nat':
if(browserName == 'IE'){
$(".popUp_container").css("width","216px");
}else{
$(".popUp_container").css("width","196px");
}
$('.dstnatdiv').show();
popup._setThePositionOfPopup();
break;
case 'dual-nat':
$('.srcnatdiv').show();
$('.dualnatdiv').show();
popup._setThePositionOfPopup();
break;
case 'redirect':
if(browserName == 'IE'){
$(".popUp_container").css("width","180px");
}else{
$(".popUp_container").css("width","162px");
}
$('.opcodediv').show();
popup._setThePositionOfPopup();
break;
case 'redirect-esi':
$('.opcodediv2').show();
popup._setThePositionOfPopup();
break;
case 'route':
if(browserName == 'IE'){
$(".popUp_container").css("width","180px");
}else{
$(".popUp_container").css("width","162px");
}
$('.routediv').show();
popup._setThePositionOfPopup();
break;
default:
break;
}
SetupWizard.clearerrmsg();
SetupWizard.focustext($('.popUp_container'));
}
this.getaliaslist = function() {
var ret = "";
var aliases = SetupWizard.getAliases();
for(var i=0;i<aliases.length;i++) {
ret += "<option value='" + aliases[i] + "'>" + aliases[i] + "</option>";
}
return ret;
}
this.isValidVlanId = function(vlan) {
vid = parseInt(vlan);
if (vid!=vlan)
return false;
if (vid < 1 || vid > 4094)
return false;
return true;
}
this.showSource = function(idx, val, type) {
if(type == "set"){
var str = "<table class='popuptable'><tr><td>";
str +=
"<select name='src" +
"' onChange='rolePol.onSourceChange()'><option value='any'>any</option><option value='user'>user</option><option value='host'>host</option><option value='network'>network</option><option value='alias'>alias</option></select>";
str +=
"<div id='srchostipdiv" +
"' style='display:none'>Host IP<input name='srchostip' length='1'></div>";
str +=
"<div id='srcnetworkdiv" +
"' style='display:none'><table class='layouttable'><tr><td>Host IP</td><td><input name='sip' length='1'></td></tr>";
str +=
"<tr><td>Mask</td><td><input name='srcnetmask' length='1'></td></tr></table></div>";
str +=
"<div id='srcaliasdiv" +
"' style='display:none'>alias <select name='srcalias' length='1'>" + this.getaliaslist() + "</select>";
str += "</div></tr></td></table>";
return str;
} else {
var parent = Util.git[idx];
var source = '';
var vmsrc = document.getElementsByName ('src')[0];
if (vmsrc.value == 'any')
{
source = 'any'}
else if (vmsrc.value == 'user')
{
source = 'user'}
else if (vmsrc.value == 'host')
{
var vm = document.getElementsByName ('srchostip')[0];
var vers="v4";
if(WebUtil.validateIP(vm.value, vers)) {
SetupWizard.errmsg("Invalid Input for Source Host IP Address.", vm);
vm.select();
return;
}
source = 'host ' + vm.value;
}
else if (vmsrc.value == 'network')
{
var sub = document.getElementsByName ('sip')[0];
var vers="v4";
if(WebUtil.validateIP(sub.value, vers)) {
SetupWizard.errmsg("Invalid Input for Source Network IP Address.", sub);
sub.select();
return;
}
source = 'network ' + sub.value + " ";
var vm = document.getElementsByName ('srcnetmask')[0];
if(WebUtil.validateIP(vm.value, vers)) {
SetupWizard.errmsg("Invalid Input for Source Network Mask.", vm);
vm.select();
return;
}
var dsub = sub.value.split('.');
var dnetmask = vm.value.split('.');
var nOctA1=parseInt(dsub[0]) & parseInt(dnetmask[0]);
var nOctA2=parseInt(dsub[1]) & parseInt(dnetmask[1]);
var nOctA3=parseInt(dsub[2]) & parseInt(dnetmask[2]);
var nOctA4=parseInt(dsub[3]) & parseInt(dnetmask[3]);
if(nOctA1 != dsub[0] || nOctA2 != dsub[1] || nOctA3 != dsub[2] || nOctA4 != dsub[3]) {
SetupWizard.errmsg("Invalid IP Address/Network mask.", sub);
sub.select();
return;
}
source += vm.value;
}
else if (vmsrc.value == 'alias')
{
var vm = document.getElementsByName ('srcalias')[0];
source += "alias " + vm.value;
}
this.setValue(parent, source, idx, 'source');
Util.Kill();
}
}
this.showDest = function(idx, val, type) {
if(type == "set") {
var destHTML = "<table class='popuptable'><tr><td>" +
"<select name='dest" +
"' onChange='rolePol.onDestinationChange()'><option value='any'>any</option><option value='user'>user</option><option value='host'>host</option><option value='network'>network</option><option value='alias'>alias</option></select>";
destHTML +=
"<div id='dsthostipdiv" +
"' style='display:none'>Host IP <input name='dsthostip' length='1'></div>";
destHTML +=
"<div id='dstnetworkdiv" +
"' style='display:none'><table class='layouttable'><tr><td>Host IP</td><td><input name='dip' length='1'></td></tr><tr><td>Mask</td><td><input name='dstnetmask' length='1'></td></tr></table></div>";
destHTML +=
"<div id='dstaliasdiv" +
"' style='display:none'>alias <select name='dstalias' length='1'>" + this.getaliaslist() + "</select>";
destHTML += "</div></tr></td></table>";
return destHTML;
} else {
var parent = Util.git[idx];
var dest = '';
vmsrc = document.getElementsByName ('dest')[0];
if (vmsrc.value == 'any')
{
dest = "any";
}
else if (vmsrc.value == 'user')
{
dest = "user";
}
else if (vmsrc.value == 'host')
{
var vm = document.getElementsByName ('dsthostip')[0];
var vers="v4";
if(WebUtil.validateIP(vm.value, vers)) {
SetupWizard.errmsg("Invalid Input for Destination Host IP Address.", vm);
vm.select();
return;
}
dest = "host " + vm.value;
}
else if (vmsrc.value == 'network')
{
var sub = document.getElementsByName ('dip')[0];
var vers="v4";
if(WebUtil.validateIP(sub.value, vers)) {
SetupWizard.errmsg("Invalid Input for Destination Network IP Address.", sub);
sub.select();
return;
}
dest = "network " + sub.value;
var vm = document.getElementsByName ('dstnetmask')[0];
var vers="v4";
if(WebUtil.validateIP(vm.value, vers)) {
SetupWizard.errmsg("Invalid Input for Destination Network Mask.", vm);
vm.select();
return;
}
dest += " " + vm.value;
if(vm.value.length==0)
{
SetupWizard.errmsg("Enter a Destination Net Mask", vm);
vm.select();
return;
}
var dsub = sub.value.split('.');
var dnetmask = vm.value.split('.');
var nOctA1=parseInt(dsub[0]) & parseInt(dnetmask[0]);
var nOctA2=parseInt(dsub[1]) & parseInt(dnetmask[1]);
var nOctA3=parseInt(dsub[2]) & parseInt(dnetmask[2]);
var nOctA4=parseInt(dsub[3]) & parseInt(dnetmask[3]);
if(nOctA1 != dsub[0] || nOctA2 != dsub[1] || nOctA3 != dsub[2] || nOctA4 != dsub[3]) {
SetupWizard.errmsg("Invalid IP Address/Network mask.", sub);
sub.select();
return;
}
}
else if (vmsrc.value == 'alias')
{
var vm = document.getElementsByName ('dstalias')[0];
dest = "alias " + vm.value;
}
this.setValue(parent, dest, idx, 'dest');
Util.Kill();
}
}
this.showService = function(idx, val, type) {
if(type == "set") {
var serviceHTML = "<table class='popuptable'><tr><td>" +
"<select name='service" +
"' onChange='rolePol.onServiceChange()'><option value='any'>any</option><option value='tcp'>tcp</option><option value='udp'>udp</option><option value='service'>service</option><option value='protocol'>protocol</option></select>";
serviceHTML +=
"<div id='servicediv" +
"' style='display:none'><table class='layouttable'><tr><td>Min Port</td><td><input name='port1' length='1'></td></tr><tr><td>Max Port</td><td><input name='port2' length='1'></td></tr></table></div>";
serviceHTML +=
"<div id='servicenamediv" +
"' style='display:none'>Service <select name='servicename' length='1'/>";
var m=0;
var nvp=null;
while (nvp=SetupWizard.getRowDataValue(m++, "netservices")) {
if(nvp["type"].match("not editable"))
continue;
serviceHTML += "<option value='"+nvp["name"]+"'>"+nvp["name"]+" ("+nvp["proto"]+" "+nvp["ports"]+")</option>";
}
serviceHTML += "</select></div>";
serviceHTML +=
"<div id='serviceprotodiv" +
"' style='display:none'>Protocol <input type=\"text\" name='serprotonum' size='3' /></div>";
serviceHTML += "</div></tr></td></table>";
return serviceHTML;
} else {
var parent = Util.git[idx];
var intRegexp = new RegExp("^[0-9]+$");
var vmservice = document.getElementsByName ('service')[0];
var service = '';
if (vmservice.value == 'any')
service = "any";
else if ((vmservice.value == 'tcp') || (vmservice.value == 'udp'))
{
service = vmservice.value;
var vm = document.getElementsByName ('port1')[0];
if(!vm.value.match(intRegexp) || vm.value < 0) {
SetupWizard.errmsg("Invalid input for Min. Port\nRange: 0-65535", vm);
vm.select();
return;
}
var minport = parseInt(vm.value);
service += " " + vm.value;
vm = document.getElementsByName ('port2')[0];
if(!vm.value.match(intRegexp) || vm.value > 65535) {
SetupWizard.errmsg("Invalid input for Max. Port\nRange: 0-65535", vm);
vm.select();
return;
}
if(minport > parseInt(vm.value)) {
SetupWizard.errmsg("First port range should be less than the last.", vm);
vm.select();
return;
}
service += " " + vm.value;
}
else if (vmservice.value == 'service')
{
var vm = document.getElementsByName ('servicename')[0];
var index=vm.value.indexOf(' (');
if(index==-1)
service += " " + vm.value;
else
service += " " + vm.value.substring(0,index);
}
else
{
var vm = document.getElementsByName ('serprotonum')[0];
if(!vm.value.match(intRegexp) || vm.value < 0 || vm.value > 255) {
SetupWizard.errmsg("Invalid input for IP Protocol.\nRange: 0-255", vm);
vm.select();
return;
}
service += " " + vm.value;
}
this.setValue(parent, service, idx, 'service');
Util.Kill();
}
}
this.showAction = function(idx, val, type) {
if(type == "set") {
var actionHTML = "<table class='popuptable'><tr><td>" +
"<select name='action" +
"' onChange='rolePol.onActionChange()'><option value='permit'>permit</option><option value='deny'>drop</option><option value='deny send-deny-response'>reject</option><option value='dst-nat'>dst-nat</option><option value='redirect'>redirect to tunnel</option><option value='route'>route</option>";
actionHTML += "</select>";
actionHTML +=
"<div id='srcnatdiv" +
"' style='display:none'>NAT Pool<select name='natpool'></select></div>";
actionHTML +=
"<div id='dstnatdiv" +
"' style='display:none'><table class='layouttable'><tr><td>IP Address </td><td><input name='ipaddr' length='16'></td></tr><tr><td>Port </td><td><input name='port' length='4'></td></tr></table></div>";
actionHTML +=
"<div id='dualnatdiv" +
"' style='display:none'><table class='layouttable'><tr><td>Port </td><td><input name='dualport' length='4'></td></tr></table></div>";
actionHTML +=
"<div id='opcodediv" +
"' style='display:none'>Tunnel Id <input name='opcodet' size='4'></div>";
actionHTML +=
"<div id='opcodediv2" +
"' style='display:none'>ESI Group<input type='text' name='esigroup' value =\"\" size='10'><input type=\"button\" name=\"esibutton\" value=\"<--\" class=\"button\" onclick=\"rolePol.select_esi_group()\"><select name='opcodeg'></select>";
actionHTML += "<br>Traffic Direction<select name='opcoded'></select></div>";
actionHTML += "<div id='routediv"+
"' style='display:none'> src-nat <input class='radiocheckbox' type='checkbox' name='src-nats'>";
actionHTML += "</div></tr></td></table>";
return actionHTML;
} else {
var parent = Util.git[idx];
var intRegexp = new RegExp("^[0-9]+$");
var vmaction = document.getElementsByName ('action')[0];
var vaction = vmaction.value;
var action = '';
if (vaction == "redirect-esi")
{
vaction = "redirect";
}
action += vaction;
if (vmaction.value == 'src-nat' || vmaction.value == 'dual-nat')
{
var vm = document.getElementsByName ('natpool')[0];
if (vm.value.length != 0) {
action += " pool \"" + vm.value + "\"";
}
}
if (vmaction.value == 'dst-nat')
{
var vm = document.getElementsByName ('ipaddr')[0];
if(WebUtil.validateIP(vm.value)) {
SetupWizard.errmsg("Invalid Input for Action NAT IP Address.", vm);
vm.select();
return;
}
action += " ip " + vm.value;
vm = document.getElementsByName ('port')[0];
if(!vm.value.match(intRegexp) || vm.value < 0 || vm.value > 65535) {
SetupWizard.errmsg("Invalid input for Action Port.\nRange: 0-65535", vm);
vm.select();
return;
}
action += " " + vm.value;
}
if (vmaction.value == 'dual-nat')
{
vm = document.getElementsByName ('dualport')[0];
if(!vm.value.match(intRegexp) || vm.value < 0 || vm.value > 65535) {
SetupWizard.errmsg("Invalid input for Action Dual NAT Port.\nRange: 0-65535", vm);
vm.select();
return;
}
action += " " + vm.value;
}
else if (vmaction.value == 'redirect-esi')
{
var vm = document.getElementsByName ('esigroup')[0];
var vm2 = document.getElementsByName ('opcoded')[0];
if (vm.value == "")
{
SetupWizard.errmsg("Please specify an ESI group for redirection.", vm);
return;
}
action += " esi-group \"" + vm.value + "\" direction " + vm2.value;
}
else if (vmaction.value == 'redirect')
{
var vm = document.getElementsByName ('opcodet')[0];
if(!vm.value.match(intRegexp) || vm.value < 1 || vm.value > 2147483647) {
SetupWizard.errmsg("Invalid input for Action Redirect to Tunnel.\nRange: 1-2147483647", vm);
vm.select();
return;
}
action += " tunnel " + vm.value;
}
else if(vmaction.value == 'route')
{
var vm = document.getElementsByName ('src-nats')[0];
if(vm.checked){
action += " src-nat";
}
}
var isActionAllowed = this.isActionAllowed(action);
if(!isActionAllowed[0]) {
SetupWizard.errmsg(isActionAllowed[1]);
return;
}
this.setValue(parent, action, idx, 'action');
Util.Kill();
}
}
this.showQueue = function(idx, val, type) {
if(type == "set") {
var queueHTML = "<table class='popuptable'><tr><td>" +
"<input type='radio' class='radiocheckbox' name='queue' checked value='low'>Low<input type='radio' class='radiocheckbox' name='queue' value='high'>High";
queueHTML += "</tr></td></table>";
return queueHTML;
} else {
var parent = Util.git[idx];
var queue = '';
var qu = document.getElementsByName ('queue');
if (qu[0].checked)
queue = "low";
if (qu[1].checked)
queue = "high";
this.setValue(parent, queue, idx, 'queue');
Util.Kill();
}
}
this.showTimeRange = function(idx, val, type) {
if(type == "set") {
var tosHTML="<table class='popuptable'><tr><td><select name='trange'>";
tosHTML+="<option value='working-hours' selected>working-hours</option>";
tosHTML+="<option value='night-hours'>night-hours</option>";
tosHTML+="<option value='weekend'>weekend</option>";
tosHTML+="</select></tr></td></table>";
return tosHTML;
} else {
var parent = Util.git[idx];
var trange=document.getElementsByName('trange')[0].value;
this.setValue(parent, trange, idx, 'trange');
Util.Kill();
}
}
this.showTOS = function(idx, val, type) {
if(type == "set") {
var tosHTML="<table class='popuptable'><tr><td><select name='tos'>";
tosHTML+="<option value='' selected></option>";
for(n=0;n<=63;n++)
tosHTML+="<option value="+n+">"+n+"</option>";
tosHTML+="</select></tr></td></table>";
return tosHTML;
} else {
var parent = Util.git[idx];
var tos=document.getElementsByName('tos')[0].value;
this.setValue(parent, tos, idx, 'tos');
Util.Kill();
}
}
this.showDotp = function(idx, val, type) {
if(type == "set") {
var dot1pHTML="<table class='popuptable'><tr><td><select name='dot1p'>";
dot1pHTML+="<option value='' selected></option>";
for(n=0;n<=7;n++)
dot1pHTML+="<option value="+n+">"+n+"</option>";
dot1pHTML+="</select></tr></td></table>";
return dot1pHTML;
} else {
var parent = Util.git[idx];
var dot1p=document.getElementsByName('dot1p')[0].value;
this.setValue(parent, dot1p, idx, 'dot1p');
Util.Kill();
}
}
this.setValueByName = function(name, idx, key) {
var fd = document.getElementsByName(name)[0];
if(!fd) {
return;
}
this.setValue(fd, fd.value, idx, key);
}
this.setValue = function(comp, text, idx, key) {
this.selRules[key] = text;
var hdr = document.getElementById('ruletable_hdr_' + idx);
if(!hdr) {
return;
}
var arrowPadding = 20;
var wd = hdr.offsetWidth;
var textLabel = document.getElementById("uxTextLabel");
if(textLabel==null)
{
textLabel = document.createElement("<span>");
textLabel.id = "uxTextLabel";
document.body.appendChild(textLabel);
}
textLabel.innerHTML = text;
textLabel.style.visibility = "hidden";
textLabel.style.position = "absolute";
textLabel.style.whiteSpace = "nowrap";
if(textLabel.offsetWidth>=wd - arrowPadding)
{
textLabel.innerHTML = "..."+textLabel.innerHTML
while(textLabel.offsetWidth >=(wd-arrowPadding))
{
textLabel.innerHTML = textLabel.innerHTML.substr(0,textLabel.innerHTML.length-1);
}
var retString = textLabel.innerHTML.substr(3,textLabel.innerHTML.length-3)+"...";
comp.value = retString;
} else {
comp.value = text;
}
}
this.getValue = function(inkey, uikey, setval) {
var obj = document.getElementsByName(uikey)[0];
if(!obj) {
return null;
}
var uival = obj.value;
var intval = this.selRules[inkey];
if(intval == null) {
return uival;
}
if(setval != null && setval == true) {
document.getElementsByName(uikey)[0].value = intval;
}
return intval;
}
this.onAddRule = function (modidx) {
var source = this.getValue('source', 'txt_ruletable_Source');
var dest = this.getValue('dest','txt_ruletable_Dest');
var service = this.getValue('service','txt_ruletable_Service');
var action = this.getValue('action','txt_ruletable_Action');
var log='';
var mirror='';
var queue='Low';
var log='';
var blist='';
var tos='';
var dot1p='';
var trange='';
var isActionAllowed = this.isActionAllowed(action);
if(!isActionAllowed[0]) {
SetupWizard.errmsg(isActionAllowed[1]);
return;
}
var vm = document.getElementById("policy");
if (vm.selectedIndex<0) return;
var polname = vm.value;
for(var i=0;i<this.policies[polname].length;i++) {
if(this.policies[polname].policyrulesflag[i] == "delete") {
continue;
}
if(modidx != null && parseInt(this.policies[polname][i].position) == (modidx + 1)) {
continue;
}
var rule = this.policies[polname][i];
if(!rule) {
continue;
}
if(rule['source'] == source && rule['dest'] == dest && rule['service'] == service ) {
SetupWizard.errmsg("Supplied source/destination/service already exists. Please provide new source/dest/svc or modify existing rule.");
return;
}
}
if(this.format == 2) {
queue=this.getValue('queue','txt_ruletable_Queue');
var lg=document.getElementsByName('txt_ruletable_Log')[0];
if(lg.checked)
log = "log";
var mr=document.getElementsByName('txt_ruletable_Mirror')[0];
if(mr.checked)
mirror = "mirror";
blist=document.getElementsByName('txt_ruletable_Blacklist')[0];
if(blist && blist.checked)
blist="blacklist";
else
blist="";
var tos=this.getValue('tos','txt_ruletable_TOS');
var dot1p=this.getValue('dot1p','txt_ruletable_802.1p_Priority');
var trange=this.getValue('trange','txt_ruletable_Time_Range');
}
if(source == '') {
SetupWizard.errmsg("Source not specified"); return;
}
if(dest == '') {
SetupWizard.errmsg("Destination not specified"); return;
}
if(service == '') {
SetupWizard.errmsg("Service not specified"); return;
}
if(action == '') {
SetupWizard.errmsg("Action not specified"); return;
}
this.showRoleEditButton(false);
this.getValue('source', 'txt_ruletable_Source', true);
this.getValue('dest', 'txt_ruletable_Dest', true);
this.getValue('service','txt_ruletable_Service', true);
this.getValue('action','txt_ruletable_Action', true);
this.getValue('queue','txt_ruletable_Queue', true);
this.getValue('tos','txt_ruletable_TOS', true);
this.getValue('dot1p','txt_ruletable_802.1p_Priority', true);
this.getValue('trange','txt_ruletable_Time_Range', true);
var index = this.policies[polname].length;
var rule = null;
if(modidx != null) {
var drule;
for(var i=0;i<this.policies[polname].length;i++) {
if(this.policies[polname].policyrulesflag[i] == "delete") {
continue;
}
if(parseInt(this.policies[polname][i].position) == (modidx + 1)) {
rule = this.policies[polname][i];
if(this.policies[polname].policyrulesflag[i] == "add") {
break;
}
this.policies[polname].policyrulesflag[i] = "update";
}
}
} else {
rule = new Array();
this.policies[polname].policyrulesflag[index] = "add";
this.policies[polname][index]=rule;
rule["position"]=index+1;
}
rule["source"]=source;
rule["dest"]=dest;
rule["service"]=service;
rule["action"]=action;
rule["log"]=log;
rule["mirror"]=mirror;
rule["arm_scanning"]="";
rule["queue"]=queue;
rule["trange"]="";
rule["blacklist"]=blist;
rule["tos"]=tos.replace(/\s/g,'');
rule["dot1p"]=dot1p.replace(/\s/g,'');
rule["trange"]=trange.replace(/\s/g,'');
if(rule["queue"] != "") {
rule["queue"] = "queue "+rule["queue"];
}
if(rule["dot1p"] != "") {
rule["dot1p"] = "dot1p-priority " + rule["dot1p"];
}
if(rule["tos"] != "") {
rule["tos"] = "tos "+rule["tos"];
}
if(rule["trange"] != "") {
rule["trange"] = "time-range "+rule["trange"];
}
this.orderedPolicies = new Array();
for (var i=0; i<this.policies[polname].length; i++) {
if (this.policies[polname].policyrulesflag[i]=="delete")
continue;
var pos=parseInt(this.policies[polname][i].position);
if (pos==isNaN || pos==0) continue;
this.orderedPolicies[pos-1]=this.policies[polname][i];
}
if(modidx == null) {
this.tbladp.tblObj.addRow();
} else {
this.tbladp.tblObj.updateRow(modidx);
}
div = document.getElementById("rule_list");
this.tbladp.tblObj.show(div);
this.tbladp.init();
}
this.cancelAddRule = function () {
var popupdiv = this.tbladp.popupdiv;
popupdiv.close();
}
this.tabactive = function (tab){
var alltab =  document.getElementsByName('roletab');
var display = document.getElementById('displayarea');
for (var i =0 ;i < (alltab.length) ; i++){
if(i == tab){
alltab[i].className = 'active';
}else{
alltab[i].className = 'link';
}
}
this.format = tab;
switch (tab){
case 0:
display.innerHTML = this.showAll();
this.initAll();
break;
case 1:
display.innerHTML = this.showRolesDetails();
this.initRoleGrid();
break;
case 2:
display.innerHTML = this.showAll();
this.initAll();
this.AddOptions();
$('.movepolup_but').css('display', 'none');
$('.movepoldn_but').css('display', 'none');
break;
case 3:
display.innerHTML = this.showRolesVlans();
this.initRoleVlanGrid();
break;
}
this.updateButtonState();
}
this.showAll = function (){
var str = "";
if($.browser.msie)
str +="<table class='datatable' cellspacing=0px width=99.3%>";
else
str +="<table class='datatable' cellspacing=0px width=100%>";
str +="<tr valign='top'>";
if (this.format==null || this.format==0) {
str +="<td width=150px>";
str +="<table border=0 cellspacing=3px width=100% class='container'><tr><td class='wizdatatable_wrapper' style='padding:0'>";
str +="<table cellspacing=0px class='wdatatable' width=100% ><tbody>";
str +="<tr><td class='hdr' style='font-size: 10px !important;'>Roles</td></tr>";
str +="<tr><td><div class=selectContainer><div class='popUpSelectDiv'><select class='popUpSelect' id = 'rolelist' size=10 onchange ='rolePol.AddOptions(this)' >";
for (var key in this.roles) {
if (this.roles[key].rowflag!="delete") {
if(this.allowedRoles) {
var skip = true;
for(var acc in this.allowedRoles) {
if(this.allowedRoles[acc] == key) {
skip = false;
break;
}
}
if(skip) {
continue;
};
} else if(wzWlanFlow.internalguest == "guest") {
if(key != "guest" && key != "guest-logon") continue;
}
str += "<option value='"+key+"'>"+key+"</option>";
}
}
str += "</select></div></div>";
str +="</td></tr></tbody></table>";
str +="</td></tr>";
str +="<tr><td id='rolebuttons'><table cellspacing=3px style='margin-left: -5px;'>";
str +="<tr><td><div class='button_deleteRole'>Delete</div></td></tr>";
str +="<tr><td><div class='button_addRole'>New</div></td></tr>";
str +="</td></tr>";
str +="</tbody></table>";
str +="</td></tr></table></td>";
}
str +="<td id=details width='100%'>";
str +="<table border=0 cellspacing=3px height=100%";
if (this.format==0) {
str +=" style='*margin-left: -1px;' ";
}
str +=">";
str +="<tr><td valign=top width='150px' class='wizdatatable_wrapper' style='padding:0px;'><table class='wdatatable' border=0 cellspacing=0px width=100%><tbody><tr>";
if(this.format==0)
str +="<td class='hdr' style='color:#707273; font-size: 10px !important;' id='hdpolicy'>Policies&nbsp;<span style='color:#000;' id='hdfor'></span><span id='policy_name'></span></td></tr>";
else
str +="<td class='hdr' style='font-size: 10px !important;'>Policies <span id='policy_name'></span></td></tr>";
str +="<tr valign = 'top'>"
str +="<td><div class=selectContainer><div class='popUpSelectDiv'><select class='popUpSelect' id=policy size=10  onchange ='rolePol.AddTable(this)'></select></div></div></td>";
str +="</tr>"
str +="</table></td>";
str +="<td valign=top style='padding:0px;'>";
str +="<div id='table_rules' style='height:99%;'></div>";
str +="</td>";
if (this.format==null || this.format==0) {
str +="<td valign=top width='160px' class='wizdatatable_wrapper' style='padding:0'><table class='wdatatable' border=0 cellspacing=0px width=100% height=100%><tbody><tr>";
str +="<td class='hdr' width='50%' style='color:#707273; font-size: 10px !important;'id='hdrpolicy_shr'>Policy Sharing</td></tr>";
str +="<tr valign = 'top' height=100%>"
str +="<td id = 'policy_shr'></td>";
str +="</tr>"
str +="</table></td>";
}
str +="</tr>";
str +="<tr><td id='policybuttons'><table cellspacing=3px style='margin-left: -5px;'>";
str +="<tr><td><div class='delpol_but'>Delete</div></td>";
str +="<td><div  class='movepolup_but'>&#9650</div></td>";
str +="<td><div class ='movepoldn_but'>&#9660</div></td></tr>";
str +="<tr><td><div class='newpol_but'>Add</div></td></tr>";
str +="</table></td>"
str +="<td id='rulebuttons'><table cellspacing=3px width=100% style='margin-left: -5px;'>";
str += "<tr class='okcancel_cont'><td colspan = 4 ><div class='button_OKRule'>OK</div><div class='button_cancelRule'>Cancel</div></td></tr>";
str +="<tr><td style='width: 63px;'><div class='button_deleteRule'>Delete</div></td>";
str +="<td style='width: 37px;'><div class='button_moveTopRule'>&#9650</div></td>";
str +="<td style='width: 37px;'><div class='button_moveBottomRule'>&#9660</div></td>";
str +="<td align='right' valign='bottom'>" +
"<div id='ruledit_btn' style='visibility:hidden'></div></td></tr>";
str +="<tr><td colspan=4><div class='button_addRule'>Add</div><td></tr>";
str +="</table></td></tr>"
str +="</table></td>";
str +="</tr>";
str +="</tbody></table>";
return str;
}
this.showRolePolTable = function (rolename) {
this.tabactive(0);
var vm = document.getElementById("rolelist");
for (var i=0; i<vm.options.length; i++) {
if (vm.options[i].value==rolename) {
vm.selectedIndex = i;
break;
}
}
this.AddOptions(vm);
}
this.showRuleTable = function (doc){
var td = document.getElementById('details')
if(doc.type == "select-one")
var selected_role_policy = doc.options[doc.selectedIndex].value;
else
var selected_role_policy = document.getElementById('policy_name').innerHTML;
var str ="<table border = 1 cellspacing =10px width = 100% ><tr>";
str +="<td  width = 100%>All rules for"+selected_role_policy+"</td></tr>";
str +="<tr  valign = 'top'>"
str +="<td width = 100%%>Table for rules for policy</td>";
str +="</tr>"
str +="</table>";
td.innerHTML = str;
return str;
}
this.AddTable = function (doc){
var policyspan = document.getElementById('rule_name');
var hdrule = document.getElementById('hdrule');
var hdrfor = document.getElementById('hdrfor');
var policyname = (doc.selectedIndex>=0)?doc.options[doc.selectedIndex].value:"";
var roleList = new Array();
if(document.getElementById("rolelist")){
var vm = document.getElementById("rolelist");
for(var i=0; i<vm.options.length; i++) {
roleList.push(vm.options[i].value);
}
}
if(policyspan)
{
policyspan.innerHTML =policyname;
hdrfor.innerHTML=(doc.selectedIndex>=0)?"for ":"";
hdrule.style.color=(doc.selectedIndex>=0)?"#000":"#707273";
}
this.initGrid();
var str = "";
if (policyname && policyname!="") {
str += "<table cellpadding = 0 cellspacing = 0><tr><td>The policy <span id='policy_name'>"+policyname+"</span> is also used by these roles:</td></tr>";
var role = this.getSelectedRole();
var ropt = '';
if(role) {
ropt = role.value;
}
for (var key in this.roles) {
if (key == ropt || this.roles[key].rowflag=="delete")
continue;
for (var i=0; i<this.roles[key].length; i++) {
if (this.roles[key].rpoliciesflag[i]=="delete")
continue;
if (this.roles[key][i]["policy_name"]==policyname) {
if($.inArray(key,roleList) == -1)
str+="<tr><td style='color: #2222CC;'>" + key + "</td></tr>";
else
str+="<tr><td><a onclick=\"rolePol.showRolePolTable('" + key + "')\" href='#'>" + key + "</a></td></tr>";
break;
}
}
}
str+="</table>";
}
var policyshare = document.getElementById('policy_shr');
var hdrpolicyshare = document.getElementById('hdrpolicy_shr');
if (policyshare)
{
policyshare.innerHTML = str;
hdrpolicyshare.style.color=(str!="")?"#000":"#707273";
}
this.updateButtonState();
if(policyname == "global-sacl" || policyname == "apprf-"+this.selRole+"-sacl"){
$('.delpol_but')[0].button.setState('disabled');
}
}
var selectedRole = null;
this.updateButtonState = function() {
var polbuttons = ['.delpol_but', '.newpol_but', '.movepolup_but', '.movepoldn_but'];
var polselbuttons = ['.delpol_but', '.movepolup_but', '.movepoldn_but'];
var peButtonsRule = ['.button_addRule', '.button_deleteRule', '.button_moveTopRule', '.button_moveBottomRule'];
var hideButtons = ['.button_OKRule', '.button_cancelRule'];
var role = document.getElementById('rolelist');
var policy = document.getElementById('policy');
var delpolbut = $('.delpol_but');
var newpolbut = $('.newpol_but');
$('.okcancel_cont').hide();
$('.button_addRule').show();
$('.button_deleteRule').show();
$('.button_moveTopRule').show();
$('.button_moveBottomRule').show();
if(role) {
if(!this.getSelectedRole()) {
$('.button_deleteRole')[0].button.setState('disabled');
this.setButtonsPeState(polbuttons, 'disabled');
this.setButtonsPeState(peButtonsRule);
} else {
if(role.oldSelectedIndex >= 0 && role.options[role.oldSelectedIndex] && role.selectedIndex == -1) {
role.selectedIndex = role.oldSelectedIndex;
role.oldSelectedIndex = -1;
}
if(this.selectedRole && role.selectedIndex >= 0 && role.options[role.selectedIndex] != this.selectedRole) {
this.selectedRole.style.backgroundColor = 'white';
this.selectedRole = null;
}
$('.button_deleteRole')[0].button.setState('active');
this.setButtonsPeState(polbuttons, 'active');
this.setButtonsPeState(peButtonsRule, 'active');
}
}
if(policy) {
if(policy.selectedIndex < 0) {
this.setButtonsPeState(polselbuttons, 'disabled');
this.setButtonsPeState(peButtonsRule);
} else {
if(role) {
if(role.selectedIndex >= 0) {
this.selectedRole = role.options[role.selectedIndex];
this.selectedRole.style.color = 'black';
this.selectedRole.style.backgroundColor = 'gray';
}
role.oldSelectedIndex = role.selectedIndex;
role.selectedIndex = -1;
}
this.setButtonsPeState(polselbuttons, 'active');
this.setButtonsPeState(peButtonsRule, 'active');
$('.button_deleteRule')[0].button.setState('disabled');
$('.button_moveTopRule')[0].button.setState('disabled');
$('.button_moveBottomRule')[0].button.setState('disabled');
}
}
SetupWizard.clearerrmsg(document.getElementById("errormsg"));
}
this.setButtonsPeState = function(inputArr, state) {
state = state || 'disabled';
$.each(inputArr, function(i) {
var $btn = $(inputArr[i]);
if ($btn[0].button)
$btn[0].button.setState(state);
})
}
this.DisplayButtons = function(inputArr,display) {
var show = display;
$.each(inputArr, function(i) {
var $btn = $(inputArr[i]);
if ($btn[0] && $btn[0].button){
if(show == true)
$btn.button().show();
else
$btn.button().hide();
}
})
}
this.AddOptions= function (doc){
var check_elt = document.getElementById('policy');
var display = document.getElementById('displayarea');
if(!check_elt){
display.innerHTML = this.showAll();
}
var divid =document.getElementById("policy");
if (doc) {
var ropt = doc.options[doc.selectedIndex].value;
this.selRole = ropt;
for (var key in this.roles) {
if (this.roles[key].rowflag=="delete")
continue;
if (key == ropt) {
for (var j=(divid.options.length-1); j>=0; j--){
divid.remove(j);
}
var optionArr = new Array();
this.policyOptArr = new Array();
for (var i=0; i<this.roles[key].length; i++) {
if (this.roles[key].rpoliciesflag[i]=="delete")
continue;
var polname = this.roles[key][i]["policy_name"];
var position = this.roles[key][i]["position"];
optionArr[parseInt(position)-1] = polname;
this.policyOptArr.push(polname);
}
for (var i=0; i<optionArr.length; i++)
{
if (optionArr[i]==null)
continue;
var option=document.createElement('option');
option.value = option.text = optionArr[i];
divid.options.add(option);
}
break;
}
}
var policyspan = document.getElementById('policy_name');
var hdrpolicy = document.getElementById('hdpolicy');
var hdfor = document.getElementById('hdfor');
var oldht = hdrpolicy.offsetHeight;
var txt = doc.options[doc.selectedIndex].value;
policyspan.innerHTML = txt;
hdfor.innerHTML=(doc.selectedIndex>=0)?"for ":"";
hdrpolicy.style.color=(doc.selectedIndex>=0)?"#000":"#707273";
while(hdrpolicy.offsetHeight > oldht) {
txt = txt.substring(0, txt.length-4) + "...";
policyspan.innerHTML = txt;
}
}
else
{
for (var j=(divid.options.length-1); j>=0; j--){
divid.remove(j);
}
for (var key in this.policies) {
if (this.policies[key].rowflag=="delete")
continue;
var polname = key;
var option=document.createElement('option');
option.value = option.text = polname;
divid.options.add(option);
}
}
if (doc) {
var policyshare = document.getElementById('policy_shr');
policyshare.innerHTML = "";
this.AddTable(divid);
}
this.updateButtonState();
}
this.showRolesDetails = function () {
this.selectedRole = null;
var str = "";
str +="<div id='t1_table_roles'></div>";
str +="<div class='buttons_vertical_container'>";
str +="<div class='button_deleteRole'>Delete</div>";
str +="<div class='button_addRole'>New</div>";
str +="</div>";
return str;
}
this.showRolesVlans = function () {
this.selectedRole = null;
var str = "";
str += "<table class='datatable' width=98% cellspacing=0px style='margin-left:6px;margin-right:5px; margin-top:0px'  cellpadding =0><tr height=11px><td></td></tr><tr height=20px class='wizard-labelcell'><td>The VLAN assignments for each role is shown below. Click to edit.</td><tr height=7px><td></td></tr><tr><td id='rolevlan_list' class=''></td></tr>";
str +="</table>";
str +="<div id='roleVlanTable' />";
return str;
}
this.getRowIdx = function(in_str, s_key, tagname, rownode) {
var nvp=new Array(), r_id=0;
if(rownode) {
while((nvp = SetupWizard.getRowDataValue(r_id, tagname, rownode))) {
if(nvp[s_key] == in_str) return r_id;
else r_id++;
}
}
return -1;
}
this.validate = function(){
if(document.getElementById("policy") && this.policyOptArr.length>0){
if(document.getElementById("policy").length>=2 && this.policyOptArr[0] == "global-sacl" && this.policyOptArr[1] == "apprf-"+this.selRole+"-sacl"){
if($("#policy option").eq(0)[0].value != "global-sacl" || $("#policy option").eq(1)[0].value != "apprf-"+this.selRole+"-sacl"){
SetupWizard.errmsg("Cannot delete/modify/change the position of Global & Role default sacl.");
return false;
}
}
}
var error = true;
if (document.getElementById('table_rules'))
error = $('#table_rules').tablePlugin('disableEdit',true);
return error;
}
this.writeDataXML  = function(){
var m = 0;
this.userCreatedRole = new Array();
for (var key in this.roles) {
var rnd=null;
if (this.roles[key].rowflag)  {
var nvp = new Array();
nvp["role_name"]=key;
nvp["role_type"]=this.roles[key].role_type;
nvp["role_vlan"]=this.roles[key].role_vlan;
nvp["reauth_interval"]=this.roles[key].reauth_interval;
if (this.roles[key].rowflag == "add" ||
this.roles[key].rowflag == "delete") {
var tmp_rnd = this.getRoleObj(key, true);
if(tmp_rnd == null) {
if(this.roles[key].rowflag == "add")
rnd = SetupWizard.setRowDataValue(-1, "roles", nvp);
} else {
var tmp_rnd_flag = tmp_rnd.getAttribute("flag");
if(!tmp_rnd_flag || tmp_rnd_flag == "update") {
rnd = tmp_rnd;
if(this.roles[key].rowflag == "delete")
rnd.setAttribute("flag", "delete");
} else if(tmp_rnd_flag == "add") {
if(this.roles[key].rowflag == "delete") {
SDModel.removeChildNodes(tmp_rnd);
tmp_rnd.parentNode.removeChild(tmp_rnd);
}
}
};
} else {
rnd = SetupWizard.setRowDataValue(m, "roles", nvp);
}
}
m++;
if (!rnd) {
var droles=SDModel.workflowNode.getElementsByTagName("roles")[0];
for(var idr=0;idr<droles.childNodes.length;idr++) {
var rnd = droles.childNodes[idr];
if(rnd.nodeType != 1) continue;
var name = SetupWizard.getDataValue("role_name", rnd);
if (name == key) {
break;
}
}
}
if (rnd) {
var rndattr = rnd.getAttribute("flag");
for (var i=0; i<this.roles[key].length; i++) {
if (this.roles[key].rpoliciesflag[i]) {
var nvp = new Array();
for (var nkey in this.roles[key][i]) {
nvp[nkey]=this.roles[key][i][nkey];
}
if (this.roles[key].rpoliciesflag[i]=="add") {
SetupWizard.setRowDataValue(-1, "rpolicies", nvp, rnd);
} else {
var xml_row_id = this.getRowIdx(nvp["policy_name"], "policy_name", "rpolicies", rnd);
if(xml_row_id == -1) continue;
var rAssocPol = SetupWizard.getRowData(xml_row_id, "rpolicies", rnd);
if(this.roles[key].rpoliciesflag[i]=="delete") {
if(rAssocPol) {
var rAssocPolAttr = rAssocPol.getAttribute("flag");
if(rAssocPolAttr == "add" || (rndattr == 'add')){
SetupWizard.removeRowData(xml_row_id, "rpolicies", rnd);
} else if(!rAssocPolAttr || rAssocPolAttr == "update") {
rAssocPol.setAttribute("flag", "delete");
}
}
} else {
SetupWizard.setRowDataValue(i, "rpolicies", nvp, rnd);
rAssocPol.setAttribute("flag", "update");
}
}
}
}
}
}
for (var polkey in this.policies) {
var nd=null;
if (this.policies[polkey].rowflag)  {
if (this.policies[polkey].rowflag != "add") {
var dpolicies=SDModel.workflowNode.getElementsByTagName("policies")[0];
for(var idr=0;idr<dpolicies.childNodes.length;idr++) {
var nd = dpolicies.childNodes[idr];
if(nd.nodeType != 1) continue;
var name = SetupWizard.getDataValue("policy_name", nd);
if (name == polkey) {
nd.setAttribute("flag", this.policies[polkey].rowflag);
break;
}
}
} else {
var nvp = new Array();
nvp["policy_name"]=polkey;
nd = SetupWizard.setRowDataValue(-1, "policies", nvp);
}
}
if (nd==null) {
var dpolicies=SDModel.workflowNode.getElementsByTagName("policies")[0];
for(var idr=0;idr<dpolicies.childNodes.length;idr++) {
var nd = dpolicies.childNodes[idr];
if(nd.nodeType != 1) continue;
var name = SetupWizard.getDataValue("policy_name", nd);
if (name == polkey) {
break;
}
}
}
if (nd) {
var changed = false;
for (var i=0; i<this.policies[polkey].length; i++) {
if(this.policies[polkey].policyrulesflag[i] != null) {
changed = true;
break;
}
}
if(changed) {
var policyrules = SetupWizard.getDataNode("policyrules", nd);
for(var ipr=0;ipr<policyrules.childNodes.length;ipr++) {
if(policyrules.childNodes[ipr].nodeType != 1) continue;
if(policyrules.childNodes[ipr].getAttribute("original") == "true") {
if(policyrules.childNodes[ipr].getAttribute("flag") != "delete") {
var rules = policyrules.childNodes[ipr];
var nvp = SDModel.getRowDataValueNode(rules);
this.cleanuprules(nvp);
for(var k in nvp) {
SDModel.setDataValue(k, nvp[k], rules);
}
policyrules.childNodes[ipr].setAttribute("flag", "delete");
}
continue;
}
policyrules.removeChild(policyrules.childNodes[ipr--]);
}
for(var i=0; i<this.policies[polkey].length;i++) {
if(this.policies[polkey].policyrulesflag[i] == "delete") {
continue;
}
var nvp = new Array();
for (var nkey in this.policies[polkey][i]) {
nvp[nkey]=this.policies[polkey][i][nkey];
}
this.cleanuprules(nvp);
SetupWizard.setRowDataValue(-1, "policyrules", nvp, nd);
}
}
}
}
}
this.checkacltarget = function(acltarget) {
var regpt = new RegExp(/(^any)|(^user)|(^host[\s]+[0-9\.]+$)|(^network[\s]+[0-9\.]+[\s]+[0-9.]+$)|(^alias[\s]*[\w"]+)/);
if(acltarget.match(regpt)) {
return acltarget;
}
var netptrn = new RegExp(/^[\s]*[\d]+\.[\d]+\.[\d]+\.[\d]+[\s]*[\d]+\.[\d]+\.[\d]+\.[\d]+/);
var hostptrn = new RegExp(/^[\s]*[\d]+\.[\d]+\.[\d]+\.[\d]+[\s]*$/);
if(acltarget.match(netptrn)) {
return 'network ' + acltarget;
}
if(acltarget.match(hostptrn)) {
return 'host ' + acltarget;
}
return 'alias \"' + acltarget + '\"';
}
this.cleanuprules = function(nvp) {
var tcpudpptrn = new RegExp(/(^[\s]*tcp)|(^[\s]*udp)/);
if(nvp['service'].match(tcpudpptrn)) {
nvp['service'] = nvp['service'].replace(/-/g,' ');
}
nvp['dest'] = this.checkacltarget(nvp['dest']);
nvp['source'] = this.checkacltarget(nvp['source']);
if(nvp['log'] == 'Yes') {
nvp['log'] = 'log';
}
if(nvp['mirror'] == 'Yes') {
nvp['mirror'] = 'mirror';
}
if(nvp['blacklist'] == 'Yes') {
nvp['blacklist'] = 'blacklist';
}
}
this.summary = function(pWlan){
wzWlanFlow.init();
var m=0, n=0, pnum=0, rnum=0;
var wlanRow=(pWlan)?pWlan:wzWlanFlow.wlan
var internalguestNode = SetupWizard.getDataNode('internal_guest', wlanRow);
var internal_guest = SetupWizard.getDataValue('type', internalguestNode);
if(internal_guest == "internal")
{
while(nd=SetupWizard.getRowData(m++, "policies")) {
if (nd.getAttribute("flag")!="delete")
pnum++;
}
while(nd=SetupWizard.getRowData(n++, "roles")) {
if (nd.getAttribute("flag")!="delete")
rnum++;
}
}
else
{
while(nd=SetupWizard.getRowData(n++, "roles")) {
if (nd.getAttribute("flag")!="delete") {
var ndchildren = WebUtil.getChildNodes(nd);
if(ndchildren[0].firstChild.nodeValue == "guest" ||ndchildren[0].firstChild.nodeValue == "guest-logon") {
rnum++;
pnum += (WebUtil.getChildNodes(ndchildren[5])).length;
}
}
}
}
var str = rnum + " Roles, "+pnum+" Policies";
return str;
}
this.getSelectedPolyicyName = function(){
var vm = document.getElementById("policy");
if (vm.selectedIndex < 0) return null;
return vm.value;
}
this.formatOrderedPolicies = function(polname) {
this.orderedPolicies = [];
for (var i=0; i<this.policies[polname].length; i++) {
if (this.policies[polname].policyrulesflag[i]=="delete") continue;
var pos=parseInt(this.policies[polname][i].position);
if (pos==isNaN || pos==0) continue;
this.orderedPolicies[pos-1]=this.policies[polname][i];
}
}
}
var rolePol = new rolepolicy();
