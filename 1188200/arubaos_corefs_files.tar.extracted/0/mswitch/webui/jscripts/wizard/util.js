function Util() {
this.git = [];
this.popparent = null;
this.div = null;
this.blurheader = null;
this.randomStr = new RandomStr();
this.dflt_ssid = oem_shortname.toLowerCase() + "-ap";
this.loadXMLDoc = function(dname)
{
var xmlDoc;
if (window.ActiveXObject)
{
xmlDoc=new ActiveXObject("Microsoft.XMLDOM");
}
else if (document.implementation && document.implementation.createDocument)
{
xmlDoc=document.implementation.createDocument("","",null);
}
else
{
alert('Your browser cannot handle this script');
}
xmlDoc.async=false;
xmlDoc.load(dname);
return(xmlDoc);
}
this.findOffset = function(vm, div) {
var offset = new Object;
offset.left = vm.offsetLeft;
offset.top = vm.offsetTop;
var parent = div.offsetParent;
while ((vm=vm.offsetParent).tagName!="BODY") {
if (JsxwUserAgent.isIE() && vm==parent)
break;
offset.left += (vm.offsetLeft);
offset.top += (vm.offsetTop);
if (vm.parentNode && vm.parentNode.tagName=="DIV")
offset.top -= vm.parentNode.scrollTop;
}
return offset;
}
this.installMessage = function (id, headers, funclist) {
var str = "<table cellspacing=2><tr><td id='popupcontent'>";
str += "</td></tr><tr><td>";
str += "<input type='button' value='OK' name='popupOKbutton'/>";
str += "<input type='button' value='Cancel' onclick='Util.Kill()'/> ";
str += "</td></tr></table>";
for (var i=0; i<funclist.length; i++) {
if (funclist[i]==null)
continue;
var inputText = document.getElementsByName("txt_"+id+"_"+headers[i])[0];
var funcObj = "Util.ShowMessage(\""+funclist[i]+"\",\""+str+"\","+i+")";
inputText.onclick = new Function (funcObj);
}
}
this.ShowMessage = function(func, text,idx)
{
this.popparent = this.git[idx];
var cell=this.popparent.offsetParent;
var table=cell.offsetParent;
var left_pos = cell.offsetLeft+table.offsetLeft+'px';
var top_pos = cell.offsetTop+table.offsetTop+'px';
div = document.createElement('div');
div.setAttribute("id", "popup");
div.style.position = "absolute";
div.style.top = top_pos;
div.style.left = left_pos;
div.style.zIndex = "5000";
div.style.backgroundColor = "#e0effa";
div.style.border="1px solid black";
div.innerHTML = text;
document.body.appendChild(div);
var str = eval(func+"("+idx+",'','set')");
var vm=document.getElementById("popupcontent");
vm.innerHTML=str;
var vm=document.getElementsByName("popupOKbutton")[0];
vm.onclick=new Function (func+"("+idx+",'"+id+"','get')");
}
this.hlightTableColumn = function(table_header)
{
if(!table_header) {
return;
}
var vm=document.getElementById(table_header);
if(!vm) {
return;
}
vm.style.cssText = "background-color:#fafcd8";
}
this.blurTableColumn = function(table_header)
{
if(!table_header) {
return;
}
if(this.div) {
this.blurheader = table_header;
return;
}
var vm=document.getElementById(table_header);
if(!vm) {
return;
}
vm.style.cssText = "";
}
this.setVerticalScrollBar = function(self) {
var display_panel_id = document.getElementById('mainpanel');
if(display_panel_id == null) {
if(document.getElementById('c-body'))
display_panel_id = $('#c-body');
else
display_panel_id = $('body');
}
else
display_panel_id = $('#mainpanel');
if(self.$e.offset().top + self.$wrapper.height() < (display_panel_id.height()+display_panel_id.offset().top)) {
display_panel_id.css({'overflow-y': 'hidden'});
} else {
display_panel_id.css({'overflow-y': 'auto'});
}
}
this.ieIssueFixes = function(id) {
if (jQuery.browser.msie) {
jQuery(id).css("width", "100%").css('width', 'auto');
$(id).mouseover(function(){
$(this)
.data("origWidth", $(this).css("width"))
.css("width", "auto");
})
.mouseout(function(){
$(this).css("width", $(this).data("origWidth"));
});
}
}
this.ShowPMessage = function(func, idx, strAppend)
{
var wlanlist = document.getElementById('wlanlist');
if(wlanlist.selectedIndex == -1 && func == "SetupWizard.currPanelFunc.onShare") {
SetupWizard.errmsg("Please select a WLAN.");
return false;
}
this.popparent = this.git[idx];
var dhcpclient = document.getElementsByName('txt_vlan_table_IP_Address/Netmask')[0]
if("txt_vlan_table_DHCP_Settings" == this.popparent.name && dhcpclient.value == 'dhcp-client' ){
var vm = document.getElementsByName("txt_vlan_table_DHCP_Settings")[0];
if(vm)     vm.value = 'None';
}else{
var str = "<table class='popuptable'><tr><td id='popupcontent'>";
str += "</td></tr><tr>";
str += "<td id='popupbuttons'>";
str += "<table width='140px'><tr valign='middle'><td valign=bottom><div id='errormsg_pop' style='padding-left:8px;' class='wizard-errorcell'></div></td> </tr>";
str += "<tr> <td align='center'>";
str += "<input type='button' class='popup_button' value='OK'  style='float:none' name='popupOKbutton'/> &nbsp";
str += "<input type='button' class='popup_button' style='float:none' value='Cancel' name='popupCancelbutton' onclick='Util.Kill()'/>";
str += "</td></tr></table>"
str += "</td></tr></table>";
var left_pos_deduct_val = 0;
var top_pos_deduct_val = 0;
if("txt_vlan_table_DHCP_Settings" == this.popparent.name)
{
if("Act as server" == this.popparent.value)
{
left_pos_deduct_val = 135;
}
else if("Relay to external" == this.popparent.value)
{
left_pos_deduct_val = 75;
}
}
if("txt_authServers_Shared_Key" == this.popparent.name)
{
left_pos_deduct_val = 50;
}
if("txt_authServers_Name" == this.popparent.name)
{
top_pos_deduct_val = 110;
}
this.div = new PopupWin();
this.div.modal = true;
this.div.init();
var div = this.div.div;
elt = this.popparent;
var bHeight=0, buttonHeight = (elt != undefined && elt.id !="" )?document.getElementById(elt.id):null;
if(buttonHeight == null) {
buttonHeight = document.getElementsByName(elt.name)[0];
}
if(buttonHeight != null && buttonHeight.className.match('button')) {
bHeight = buttonHeight.offsetHeight;
}
var offset = Util.findOffset(elt, div);
offset.left = offset.left - left_pos_deduct_val;
offset.top = offset.top + top_pos_deduct_val + bHeight;
if(strAppend == 'appendPX'){
if((offset.left.toString()).match("px")){
var offLeft = offset.left
}else{
var offLeft = offset.left+"px";
}
if((offset.top.toString()).match("px")){
var offTop = offset.top
}else{
var offTop = offset.top+"px";
}
this.div.show(offLeft, offTop);
}else{
this.div.show(offset.left, offset.top);
}
var vm=document.getElementById("popup");
vm.innerHTML=str;
var str = eval(func+"("+idx+",'','set')");
var vm=document.getElementById("popupcontent");
if(vm == null) return;
vm.innerHTML=str;
SetupWizard.focustext(vm);
var vm=document.getElementsByName("popupOKbutton")[0];
vm.onclick=new Function (func+"("+idx+",'','get')");
if(PopupHelper) PopupHelper.ensureVisibility();
}
this.popparent.className='button-pressed';
}
this.forceWrap = function(vm, width) {
var regexp = /[,|\b]/;
var savestr = vm.innerHTML;
var str = savestr.split(regexp);
vm.innerHTML = "";
var tmpstr = "";
var index=0;
for (var i=0; i<str.length; i++) {
if (tmpstr.length>0) {
tmpstr += savestr.substr(index,1);
index++;
vm.innerHTML = tmpstr + str[i];
} else {
vm.innerHTML = str[i];
}
if (vm.offsetWidth > width) {
tmpstr+="<br/>";
}
tmpstr+=str[i];
index+=str[i].length;
}
}
this.ShowToolTip = function(e, message)
{
var str = "<table cellspacing=2><tr><td id='ttipcontent'>";
str += message;
str += "</td></tr>";
str += "</table>";
var body = document.getElementsByTagName("body")[0];
var left_pos = e.clientX;
var top_pos = e.clientY;
this.div = new PopupWin("qpop");
this.div.modal = false;
this.div.init();
this.div.show(left_pos, top_pos);
var vm=document.getElementById("qpop");
vm.innerHTML=str;
var vm2=document.getElementById("ttipcontent");
this.forceWrap(vm, 100);
}
this.HideToolTip = function(e) {
var vm=document.getElementById("qpop");
if(vm) {
vm.innerHTML="";
}
}
this.Kill = function ()
{
if(this.popparent)
this.popparent.className='button';
if (this.div)
this.div.close();
var f_elt = (this.git[0] != undefined && this.git[0].id != "")?document.getElementById(this.git[0].id):null;
if(f_elt != null) {
f_elt.style.backgroundColor = "";
}
this.div=null;
if (this.blurheader) {
this.blurTableColumn(this.blurheader);
this.blurheader = null;
}
}
this.enableButtons = function(enable, arr) {
for(i in arr) {
this.enableButton(enable, arr[i]);
}
}
this.enableButton = function(enable, butid) {
var obj = document.getElementById(butid);
if(!obj) {
return;
}
if(enable) {
obj.disabled = false;
obj.className = 'button';
} else {
obj.disabled = true;
obj.className = 'button_disabled';
}
}
this.getAPGroupNode = function(grpname) {
if(!grpname || grpname.length == 0) {
if(SetupWizard.currentGroup == "") return null;
grpname = SetupWizard.currentGroup;
}
var n = null, ix=0, apgrp="";
while(n=SetupWizard.getRowData(ix++, "apgroups", SetupWizard.getDataNode("config_apgroup"))) {
apgrp = SetupWizard.getDataValue("grpname", n);
if(apgrp != grpname) continue;
return n;
}
return null;
}
this.getRapDhcpVlanId = function(grpnode) {
if(grpnode == null) return null;
var d=null;
d = SetupWizard.getDataNode("rap_dhcp", grpnode);
return SetupWizard.getDataValue("dhcp_vlan", d);
}
this.matchApSysNativeVlanID = function(vlan_id, grpnode) {
var apsys_prof="", apsys_nvlan="", flag=false;
if(grpnode == null) {
grpnode = this.getAPGroupNode(SetupWizard.currentGroup);
}
if(vlan_id == null || vlan_id == "")
return flag;
apsys_prof = SetupWizard.getDataNode("apsys_prof", grpnode);
apsys_nvlan = apsys_prof.getAttribute("native_vlan");
flag = (apsys_nvlan && apsys_nvlan.length > 0 && parseInt(apsys_nvlan) == parseInt(vlan_id)) ? true : false;
return flag;
}
this.jumpForwardTo = function(taskName,currtaskid) {
var currTaskId = (currtaskid)?currtaskid:SetupWizard.currTaskID;
var wtask = WebUtil.getChildNodes(SetupWizard.menuData[currTaskId]);
var currentTask = (wtask[0] && wtask[0].tagName) ? wtask[0].tagName : "undefined";
if(currentTask == "config_apgroup" || currentTask == "install_licence") {
if(taskName == "config_wlan") {
SetupWizard.skipwired = true;
SetupWizard.skipwireless = false;
} else if(taskName == "config_raps") {
SetupWizard.skipwired = true;
SetupWizard.skipwireless = true;
}else if(taskName == "config_ap") {
SetupWizard.skipwireless = true;
}
} else if(currentTask == "config_wiredlan") {
if(taskName == "config_raps") {
SetupWizard.skipwired = false;
SetupWizard.skipwireless = true;
}
}
var jumpIx = SetupWizard.getCurrSubtaskIdByName(taskName, SetupWizard.menuData);
SetupWizard.currTaskID = jumpIx-1;
SetupWizard.chknavigate('NEXT');
}
this.resetWlanRow = function(newUsage, newFwdmode, fromFwdMode) {
var nvp = new Array();
var wlan = wzWlanFlow.wlan;
var clone_nd = new Array();
nvp["ssid"]      = SetupWizard.getDataValue("ssid",wlan);
nvp["type"]      = newUsage;
if(!fromFwdMode) {
clone_nd["radiotype"] = SetupWizard.getDataNode("radiotype", wlan).cloneNode(true);
clone_nd["wlan_vlan"] =SetupWizard.getDataNode("wlan_vlan", wlan).cloneNode(true)
}
var basic = SetupWizard.getDataNode("basic", wlan);
var oldapgrplist = SetupWizard.getDataNode("apgroup", basic).cloneNode(true);
var authservers = SetupWizard.getDataNode("authentication_servers", wlan);
var roleassign = SetupWizard.getDataNode("role_assignment", wlan);
var oldauthservers = SetupWizard.getDataNode("servers", authservers).cloneNode(true);
var oldpreauthint = SetupWizard.getDataValue("pre_authroleint", roleassign);
var oldpreauth = SetupWizard.getDataValue("pre_authRole", roleassign);
var oldservertype = SetupWizard.getDataValue("is_internal_auth", authservers);
var d_oldenablevalue = SetupWizard.getDataValue("enable", wlan);
var old_authsrv_code = SetupWizard.getDataValue("o_authsrv_code", authservers);
var new_authsrv_code = SetupWizard.getDataValue("authsrv_code", authservers);
var oldprofilenames = SetupWizard.getDataNode("profilenames", wlan).cloneNode(true);
var tdWlan = SDModel.typedefNode.getElementsByTagName("wlan")[0];
var fwdmodeval= newFwdmode;
if(!fromFwdMode)
fwdmodeval = SetupWizard.getDataValue("fwdmode", wlan);
var tdWlanChildren = WebUtil.getChildNodes(tdWlan);
this.removeNode(wlan);
for(var i=0; i<tdWlanChildren.length; i++) {
wlan.appendChild(tdWlanChildren[i].cloneNode(true));
}
basic =  SetupWizard.getDataNode("basic", wlan);
var apgrplist = SetupWizard.getDataNode("apgroup", basic);
SDModel.removeChildNodes(apgrplist);
for(var i=0;i<oldapgrplist.childNodes.length;i++) {
apgrplist.appendChild(oldapgrplist.childNodes[i--]);
}
authservers = SetupWizard.getDataNode("authentication_servers", wlan);
roleassign = SetupWizard.getDataNode("role_assignment", wlan);
var servers = SetupWizard.getDataNode("servers", authservers);
var _wl_flag = wlan.getAttribute("flag");
if(_wl_flag == null) {
for(var i=0;i<oldauthservers.childNodes.length;i++) {
var srvnd = servers.appendChild(oldauthservers.childNodes[i--]);
srvnd.setAttribute("flag", "delete");
}
}
SetupWizard.setDataValue("o_authsrv_code", old_authsrv_code, authservers, false);
if(_wl_flag == null) {
SetupWizard.setDataValue("authsrv_code", "-1", authservers, false);
} else {
SetupWizard.setDataValue("authsrv_code", "-1", authservers, false);
}
var wrflag = eval(d_oldenablevalue);
if(newUsage == "guest") {
SetupWizard.setDataValue("enable", d_oldenablevalue, wlan, false);
} else if(newUsage == "internal") {
var write_flag = (wrflag == true) ? null : false;
var en_nd = SetupWizard.getDataNode("enable", wlan);
if(newFwdmode == "bridge") {
SetupWizard.setDataValue("enable", "false", wlan);
if(en_nd) {
en_nd.setAttribute("flag", "update");
}
} else {
SetupWizard.setDataValue("enable", d_oldenablevalue, wlan, write_flag);
}
}
if(newUsage == "internal" && !oldpreauth.match(/^guest-logon$/)
&& oldpreauth.match(/guest-logon$/)) {
var droles=SDModel.workflowNode.getElementsByTagName("roles")[0];
for(var irole=0;irole<droles.childNodes.length;irole++) {
if(droles.childNodes[irole].nodeType != 1) continue;
var rnd = droles.childNodes[irole];
var name = SetupWizard.getDataValue("role_name", rnd);
if(name == oldpreauth) {
droles.removeChild(rnd);
break;
}
}
}
SetupWizard.setDataValue("fwdmode", fwdmodeval, wlan);
for (var key in clone_nd) {
var oldnode = SetupWizard.getDataNode(key, wlan);
basic.replaceChild(clone_nd[key], oldnode);
}
SetupWizard.setRowDataValue(SetupWizard.currRowIndex, "wlans", nvp);
var profilenames = SetupWizard.getDataNode("profilenames", wlan);
SDModel.removeChildNodes(profilenames);
for(var i=0;i<oldprofilenames.childNodes.length;i++) {
profilenames.appendChild(oldprofilenames.childNodes[i--]);
}
SetupWizard.setDataValue("pre_authRole", oldpreauth, roleassign, false);
SetupWizard.setDataValue("pre_authroleint", oldpreauthint, roleassign, false);
var internal_guest = SetupWizard.getDataNode("internal_guest", wlan);
var type = SetupWizard.getDataNode("type", internal_guest);
type.setAttribute("flag", "update");
return;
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
this.genClonedName = function(name) {
var _wnd = null, _wix = 0, _wlan = "", _cache = [];
var ix = -1, npattern = new RegExp(name+" \(([0-9]+)\)");
while(_wnd = SetupWizard.getRowData(_wix++, "wlans",
SetupWizard.getDataNode("config_wlan"))) {
_wlan = SetupWizard.getDataValue("ssid", _wnd);
if(_wlan.match(/(.*) \((.*)\)$/)) {
var wlanname = RegExp.$1;
var curindex = RegExp.$2;
if(_cache[_wlan] != null && !isNaN(curindex)) {
if(_cache[_wlan] < parseInt(curindex)) {
_cache[_wlan] = parseInt(curindex);
}
} else {
_cache[_wlan] = parseInt(curindex);
}
} else {
if(_cache[_wlan] == null) {
_cache[_wlan] = 1;
}
}
}
}
this.setAuthsrvCode = function(nd, wflag) {
var _srvnp = null, _srvix = 0, _code = 0;
var _flag = {"internal":false, "radius":false, "ldap":false};
while(_srvnp = SetupWizard.getRowDataValue(_srvix++, "servers", nd)) {
var stype = _srvnp["server_type"];
if(stype.length > 0) {
if(_flag[stype.toLowerCase()] == false) {
_flag[stype.toLowerCase()] = true;
}
}
}
if(_flag["internal"] == false && _flag["radius"] == false &&
_flag["ldap"] == false) {
SetupWizard.setDataValue("authsrv_code", "-1", nd, wflag);
return;
}
for(_srvnp in _flag) {
switch(_srvnp) {
case "internal":
_code += (_flag[_srvnp] == true) ? 1 : 0;
break;
case "radius":
_code += (_flag[_srvnp] == true) ? 2 : 0;
break;
case "ldap":
_code += (_flag[_srvnp] == true) ? 4 : 0;
break;
}
}
SetupWizard.setDataValue("authsrv_code", _code, nd, wflag);
return;
}
}
var Util = new Util();
function conformance_check() {
this.data = {"roles":(new Array()),
"srvgrp":(new Array())};
this.license = null;
this._PEF        = "Policy Enforcement Firewall";
this._VPN_SERVER = "VPN Server";
this._REMOTE_AP  = "Remote APs";
this.build_data = function() {
return (new Object());
}
this.store_data = function() {
return true;
}
this.errorString = {
"1000":"This is Wireless LAN Conformance check error message",
"1001":"Virtual AP (<vap_prof>) is not referenced by any AP group",
"1002":"SSID Profile  (<ssid_prof>) is also referenced by another Virtual AP Profile (<vap_prof>)",
"1003":"AAA Profile (<aaa_prof>) is also referenced by another Virtual AP Profile (<vap_prof>)",
"1004":"802.1x Profile (<dot1x_auth_prof>) is also referenced by another AAA Profile (<aaa_prof>)",
"1005":"Initial role (<default_role>) is also referenced by another WLAN (<essid>)",
"1006":"Duplicate ESSID (<essid>) with another WLAN in a different AP group (<apgroup>)",
"1007":"Missing required SSID or Profile",
"1008":"Unknown role <initial_role> (no PEF)",
"1009":"Dot1x profile illegaly specified for guest branch",
"1010":"Dot1x server group illegaly specified for guest branch",
"1011":"Captive Portal should not be enabled for guest/direct access to internet",
"1012":"Required CP Profile is missing",
"1013":"Dot1x profile illegaly specified for guest branch (no PEF)",
"1014":"Dot1x server group illegaly specified for guest branch (no PEF)",
"1015":"Invalid WEP tx key and key combination",
"1016":"Dot1x profile should be enable for <opmode>",
"1017":"Dot1x profile or server group does not exist for AES/TKIP opmode",
"1018":"Captive Portal should not be enabled",
"1019":"Unsupported opmode AES/TKIP pair",
"1020":"Dot1x profile or passphrase does not exist for PSK-AES/TKIP opmode",
"1021":"Captive Portal should not be enabled for <opmode>",
"1022":"Unsupported or Invalid Opmode",
"1023":"Ambigious server-group derivation rules",
"1024":"Required server-group <server_grp> is not found",
"1025":"Invalid radio type",
"1026":"Max. number (8) of supported WLAN is reached in AP group (<apgroup>)",
"1027":"SSID name cannot exceed 32 characters",
"1028":"Dot1x termination mode needs to be enabled",
"1029":"Internal unknown error :: <funcname>",
"1030":"Forwarding mode <fwdmode> is not supported in Campus WLAN",
"2000":"This is Wired LAN Conformance check error message."
};
this.getNodeString = function(i, is_lower_case) {
if(i.hasChildNodes()) {
var str = i.firstChild.nodeValue;
if(str.toLowerCase() == "n/a") {
return "";
}
if(is_lower_case) return str.toLowerCase();
return str;
}
return "";
}
this.getHeaderList = function(thead) {
var i=0, count=0, header = new Array();
for(i=thead.firstChild, count=0; i != null; i=i.nextSibling, count++) {
if(i.hasChildNodes()) {
header[i.firstChild.nodeValue] = count;
}
}
return header;
}
this.parseData = function(node, header, is_lower_case) {
var headerkey = "", res = new Array();
for(headerkey in header) {
is_lower_case = (headerkey.match("role"))?false:true;
res[headerkey] = this.getNodeString(node.childNodes[header[headerkey]], is_lower_case);
}
return res;
}
this.isInitRoleInAllowedList = function(rolename) {
switch(rolename) {
case "guest":
case "guest-logon":
case "logon":
case "authenticated":
return {"flag":true};
break;
default:
return {"flag":false};
break;
}
}
this.retrieveLicenses = function(forceinit) {
if(forceinit == null && this.license != null) return;
if(forceinit) {
this.license = {};
}
var ix=0, licenses = new Array(this._PEF);
for(ix=0; ix<licenses.length; ix++) {
this.license[licenses[ix]] = SetupWizard.isLicInstalled(licenses[ix]);
}
return;
}
this.getErrorString = function(obj) {
if(obj["flag"] == true) return "";
var ix = 0, rcode = obj["rcode"], str = this.errorString[rcode];
var rpat = null, patterns = WebUtil.getPattern(this.errorString[rcode]);
for(ix=0; ix<patterns.length; ix++) {
rpat = patterns[ix].replace("<", "").replace(">", "").replace("(", "").replace(")", "");
str = str.replace(new RegExp(patterns[ix], "g"), obj[rpat]);
}
if(str) {
return str+".";
}
return "Unknown error string";
}
this.set_error_msg = function(_obj, _err) {
try {
var obj = this.getDataByKeyVal(this.data["essids"][_obj["essid"]],
"grp", _obj["apgrp"]);
obj["conforming"] = _err;
} catch(e) {
alert("set_error_msg() :: "+e);
}
return;
}
this.retrieve_data_set = function(obj) {
var _apgrp = obj["apgrp"], _essid = obj["essid"], res = {};
var _ix=0, _tmp = this.data["apgroup"][_apgrp];
if(_tmp.length == 1) {
return _tmp[0];
}
for(_ix=0; _ix<_tmp.length; _ix++) {
if(_tmp[_ix]["essid"] == _essid) {
return _tmp[_ix];
}
}
return null;
}
this.getDataObj = function(_proftype, _profname, _key, _val, _data) {
var _d = null, _ix = 0;
try {
if(_data == null) {
_d = this.data[_proftype][_profname];
} else {
_d = _data[_profname];
}
for(_ix=0; _ix<_d.length; _ix++) {
if(_d[_ix][_key] == _val) {
return _d[_ix];
}
}
return null;
} catch(e) {
alert("getDataObj :: " + e);
}
}
this.getDataByKeyVal = function(_data, _key, _val) {
var _ix=0, _rslt={};
try {
if(_data.length == 1) {
return _data[0]
}
for(_ix=0; _ix<_data.length; _ix++) {
if(_data[_ix][_key] == _val) {
return _data[_ix];
}
}
} catch(e) {
alert("getDataByKeyVal() :: "+e);
}
}
this.getSelectedValue = function(_vm) {
var _ix=0, _rslt={};
try {
for(_ix=0; _ix<_vm.options.length; _ix++) {
if(_vm.options[_ix].selected) {
return {"flag":true, "val":_vm.options[_ix].value, "ix":_ix};
}
}
} catch(e) { alert("getSelectedValue() :: "+e); }
return {"flag":false};
}
this.is_internal_associated = function(_obj) {
var _ix=0, is_internal=false;;
while(_ix < _obj["assoc"].length) {
if(_obj["assoc"][_ix]["type"].toLowerCase() == "internal") {
return {"flag":true};
}
}
return {"flag":false};
}
this.store_cp_data = function(node) {
var d = SDModel.getRowDataValueNode(node);
var name = d["name"];
if(this.data["cp-prof"][name] == null) {
this.data["cp-prof"][name] = new Array();
}
this.data["cp-prof"][name] = d;
return;
}
this.store_roles = function() {
if(this.data["roles"] && this.data["roles"].length > 0) {
return;
}
this.data["roles"] = new Array();
var _ix=0, nvp={};
while(nvp = SetupWizard.getRowDataValue(_ix++, "roles")) {
if(this.data["roles"][nvp["role_name"]] == null) {
this.data["roles"][nvp["role_name"]] = nvp;
}
}
}
this.store_srvgrps = function() {
try {
if(this.data["srvgrp"] && this.data["srvgrp"].length > 0) {
return;
}
this.data["srvgrp"] = new Array();
var _ix=0, _aix=0, _srvgrp_nd=null, nvp={}, assoc_nvp={}, rules_nvp={};
while(_srvgrp_nd = SetupWizard.getRowData(_ix++, "srvgroups", SDModel.datasrcNode)) {
var srvgrp_name = SetupWizard.getDataValue("name", _srvgrp_nd);
var _d_srvgrp=null;
if(this.data["srvgrp"][srvgrp_name] == null) {
this.data["srvgrp"][srvgrp_name] = {"assoc":(new Array()),
"rules":(new Array())};
_d_srvgrp = this.data["srvgrp"][srvgrp_name];
_aix=0;
while(assoc_nvp = SetupWizard.getRowDataValue(_aix++, "authsrvs", _srvgrp_nd)) {
_d_srvgrp["assoc"].push({
"name":assoc_nvp["sname"], "type":assoc_nvp["stype"]});
}
_aix=0;
while(rules_nvp = SetupWizard.getRowDataValue(_aix++, "rules", _srvgrp_nd)) {
_d_srvgrp["rules"].push(rules_nvp);
}
}
}
} catch(e) {
alert( "store_srvgrps :: "+e);
}
}
this.retrieveCPbyUserRole = function(rolename) {
if(this.data["roles"][rolename] == null) {
return {"flag":false};
}
var cpkey=null, cpprof_name=this.data["roles"][rolename]["cp_profile"];
var cpprof = this.data["cp-prof"];
if(cpprof_name.length == 0 || cpprof_name == "") {
return {"flag":false};
}
for(cpkey in cpprof) {
if(cpprof[cpkey]["name"] == cpprof_name) {
return {"flag":true, "cpprof":cpprof[cpkey]};
}
}
return {"flag":false};
}
this.writeCpToDataModel = function(cp_nd, cpprof, _role_assign_nd, nflag) {
if(cpprof == null) return;
SetupWizard.setDataValue("enable", cpprof["flag"], cp_nd, nflag);
if(cpprof["flag"] == true) {
var _cp_prof = cpprof["cpprof"];
srvgrp = this.data["srvgrp"][_cp_prof["srvgrp"]];
SetupWizard.setDataValue("default_role", _cp_prof["drole"], _role_assign_nd, nflag);
if(_cp_prof["lpage"] == "/auth/index.html" &&
_cp_prof["wpage"] == "/auth/welcome.html") {
SetupWizard.setDataValue("cptype", "template", cp_nd, nflag);
SetupWizard.setDataValue("logo", _cp_prof["logo"], cp_nd, nflag);
if(_cp_prof["bg"] != "") {
SetupWizard.setDataValue("background", _cp_prof["bg"], cp_nd, nflag);
} else if(_cp_prof["color"] != "" && _cp_prof["color"] != "000" && _cp_prof["color"] != "#000" ) {
SetupWizard.setDataValue("background", "customcolor", cp_nd, nflag);
} else {
SetupWizard.setDataValue("background", "defaultimage1", cp_nd, nflag);
}
SetupWizard.setDataValue("image", _cp_prof["bg"], cp_nd, nflag);
SetupWizard.setDataValue("bgcolor", _cp_prof["color"], cp_nd, nflag);
SetupWizard.setDataValue("welcometext", _cp_prof["ltxt"], cp_nd, nflag);
SetupWizard.setDataValue("policytext", _cp_prof["ptxt"], cp_nd, nflag);
} else {
SetupWizard.setDataValue("cptype", "custom", cp_nd, nflag);
var _custom_nd = SetupWizard.getDataNode("customhtml", cp_nd);
SetupWizard.setDataValue("loginpage", _cp_prof["lpage"], _custom_nd, nflag);
SetupWizard.setDataValue("welcomepage", _cp_prof["wpage"], _custom_nd, nflag);
}
}
}
this.writeSrvRulesToDataModel = function(srvgrp, _role_assign_nd, nflag) {
var is_filter_id = false, method="", _rule_nd=null;
if(srvgrp != null && srvgrp["rules"].length > 0) {
SetupWizard.setDataValue("server_derivedrole", "true", _role_assign_nd, nflag);
var _six = 0;
for(_six=0; _six<srvgrp["rules"].length; _six++) {
var rule_row_nd = null, tsr = srvgrp["rules"][_six];
if((rule_row_nd = SetupWizard.setRowDataValue(-1, "rolerules",
{"priority":(_six+1),
"attribute":tsr["attr"],
"condition":tsr["op"],
"matchstring":tsr["oprnd"],
"assign_role":tsr["val"]},
_role_assign_nd, nflag)) != null) {
rule_row_nd.setAttribute("original", "true");
}
if((tsr["attr"] == "role" || tsr["attr"] =="filter-id") &&
tsr["op"] == "value-of" && tsr["op"] == "set role") {
is_filter_id = true;
}
}
method = "user-defined";
if(is_filter_id) {
method = "filter-id";
_six = 0;
while(_rule_nd = SetupWizard.getRowData(_six++, "rolerules", _role_assign_nd)) {
if(_rule_nd) {
_rule_nd.setAttribute("flag", "delete");
}
}
}
SetupWizard.setDataValue("derivationMethod", method, _role_assign_nd, nflag);
} else {
SetupWizard.setDataValue("server_derivedrole", "false", _role_assign_nd, nflag);
}
}
this.writeOldAuthSrvCode = function(obj, nflag) {
var t=obj["termination_mode"], et=obj["termination_eaptype"], iet=obj["termination_innereaptype"];
var code = 0;
if(t == "enabled") {
code += 1;
if(et == "eap-peap") {
code += 2;
}
if(iet == "eap-mschapv2") {
code += 4;
} else if(iet == "eap-gtc") {
code += 8;
}
}
SetupWizard.setDataValue("o_authsrv_code", code, obj["node"],false);
return "";
}
this.writeAuthSrvToDataModel = function(srvgrp, nd, nflag) {
var auth_srv_nd = SetupWizard.getDataNode("authentication_servers", nd);
if(srvgrp != null && srvgrp["assoc"].length > 0) {
var _six=0;
for(_six=0; _six<srvgrp["assoc"].length; _six++) {
var assoc_row_nd = null, tar = srvgrp["assoc"][_six];
if(tar["type"].toLowerCase() == "internal") {
SetupWizard.setDataValue("is_internal_auth", "true", auth_srv_nd, nflag);
}
SetupWizard.setRowDataValue(-1, "servers",
{
"position":(_six+1),
"name":tar["name"],
"server_type":tar["type"]
},
auth_srv_nd,
nflag);
}
}
}
this.getSrvGrp = function(_aaa_obj, _initrole) {
var _srvgrp = null, _defrole = "", _type = "";
var _cp_obj = this.retrieveCPbyUserRole(_initrole);
if(!_aaa_obj) {
return {"flag":false};
}
if(_aaa_obj["dot1x_prof"] != "" && _aaa_obj["dot1x_srvgrp"] != "") {
_srvgrp = this.data["srvgrp"][_aaa_obj["dot1x_srvgrp"]];
_defrole = _aaa_obj["dot1x_default_role"];
_type = "dot1x";
} else if(_aaa_obj["mac_prof"] != "" && _aaa_obj["mac_srvgrp"] != "") {
_srvgrp = this.data["srvgrp"][_aaa_obj["mac_srvgrp"]];
_defrole = _aaa_obj["mac_default_role"];
_type = "mac";
} else if(_cp_obj["flag"] == true && _cp_obj["cpprof"]["srvgrp"] != "") {
_srvgrp = this.data["srvgrp"][_cp_obj["cpprof"]["srvgrp"]];
_defrole = _cp_obj["cpprof"]["drole"];
_type = "captive-portal";
}
return {"flag":true, "srvgrp":_srvgrp, "defrole":_defrole, "type":_type};
}
}
function WlanConfCheck() {
this.data = {
"apgroup":(new Array()),
"essids":(new Array()),
"virtual-ap":(new Array()),
"ssid-prof":(new Array()),
"aaa":(new Array()),
"dot1x":(new Array()),
"user-role":(new Array()),
"cp-prof":(new Array())
};
this.wlan_nd = new Array();
this.count = {
"apgroup":0};
this.header = null;
this.MAX_SUPP_WLAN = 8;
this.init_conform_check = function() {
var _apgrp="", _ix=0, _obj=null;
for(_apgrp in this.data["apgroup"]) {
_obj = this.data["apgroup"][_apgrp];
if(_obj) {
for(_ix=0; _ix<_obj.length; _ix++) {
this.conform_check(_obj[_ix]);
}
}
}
return;
}
this.conform_check = function(obj) {
try {
var _obj = null, _check_res=null, _err_str="";
var vap_prof=null, ssid_prof=null, aaa_prof=null, dot1x_prof=null, rolename=null;
var _ix=0, _data = this.retrieve_data_set(obj);
_check_res = this.isVapProfRef(_data["vap_prof"]);
if((_err_str = this.getErrorString(_check_res)) != "") {
this.set_error_msg(obj, _err_str);
return {"flag":_check_res["flag"]};
}
_check_res = this.checkSsidReference(obj["essid"], obj["apgrp"]);
if((_err_str = this.getErrorString(_check_res)) != "") {
this.set_error_msg(obj, _err_str);
return {"flag":_check_res["flag"]};
}
_check_res = this.checkFwdMode(_data["vap_prof"], obj["apgrp"]);
if((_err_str = this.getErrorString(_check_res)) != "") {
this.set_error_msg(obj, _err_str);
return {"flag":_check_res["flag"]};
}
_check_res = this.checkAaaReference(_data["aaa_prof"], _data["vap_prof"]);
if((_err_str = this.getErrorString(_check_res)) != "") {
this.set_error_msg(obj, _err_str);
return {"flag":_check_res["flag"]};
}
_check_res = this.checkDot1xReference(_data["dot1x_auth_profile"], _data["aaa_prof"]);
if((_err_str = this.getErrorString(_check_res)) != "") {
this.set_error_msg(obj, _err_str);
return {"flag":_check_res["flag"]};
}
_check_res = this.checkInitialRoleReference(_data["aaa_prof"], _data["vap_prof"]);
if((_err_str = this.getErrorString(_check_res)) != "") {
this.set_error_msg(obj, _err_str);
return {"flag":_check_res["flag"]};
}
_check_res = this.isDuplicateEssid(obj["essid"], obj["apgrp"]);
if((_err_str = this.getErrorString(_check_res)) != "") {
this.set_error_msg(obj, _err_str);
return {"flag":_check_res["flag"]};
}
_check_res = this.isOpmodeSupported(_data["ssid_prof"], obj["apgrp"]);
if((_err_str = this.getErrorString(_check_res)) != "") {
this.set_error_msg(obj, _err_str);
return {"flag":_check_res["flag"]};
}
_check_res = this.isAuthConforming(_data);
if((_err_str = this.getErrorString(_check_res)) != "") {
this.set_error_msg(obj, _err_str);
return {"flag":_check_res["flag"]};
}
return {"flag":true};
} catch(e) {
alert("perform_check() :: " + e);
}
}
this.getWlanIdx = function(nd) {
if(nd == null) return -1;
var _ix=0, _nvp = null, _wssid = "", _ssid = SetupWizard.getDataValue("ssid", nd);
while((_nvp = SetupWizard.getRowData(_ix, "wlans"))) {
_wssid = SetupWizard.getDataValue("ssid", _nvp);
if(_wssid == _ssid) {
return _ix;
}
_ix++;
}
return -1;
}
this.getWlanData = function(mode, in_obj) {
var obj = {};
var _is_create = document.getElementById("createname");
var _essid=null, _wlan_list=null, _grp_list=null;
switch(mode) {
case "new":
case "update":
if(in_obj == null) {
return {"flag":false, "reason":"Missing input in getWlanData(new)!!"};
}
var _tmp_essid = in_obj["essid"];
var _tmp_grp   = in_obj["grp"];
var idx = this.prepareDataModel(true, in_obj);
return idx;
break;
case "share":
if(in_obj == null) {
return {"flag":false, "reason":"Missing input in getWlanData(share)!!"};
}
var _user_apgroup = document.getElementById("shareopt");
var _tmp_essid = in_obj["essid"];
var _tmp_grp   = in_obj["grp"];
var _tmp_newgrp= in_obj["newgrp"];
obj["essid"] = "";
var _tmp_data=null, _grp_nd=null, _wlan_nd=null, basic=null;
if(_tmp_essid["flag"] == true) {
_tmp_data = this.get_essid_by_grp(_tmp_grp["val"]);
if(_tmp_data["flag"] == false) {
return {"flag":false, "reason":("WLAN ("+_tmp_data["val"]+
") is not found!!")};
} else if(this.data["essids"][_tmp_data["val"]]) {
var _confom = this.data["essids"][_tmp_data["val"]]["conforming"];
if(_conform != null && _conform.length > 0) {
return {"flag":false, "reason":_conform};
}
} else if(_tmp_data["count"] >= this.MAX_SUPP_WLAN) {
return {"flag":false,
"reason":("Maximum number("+this.MAX_SUPP_WLAN+
") of supported WLANs is reached")};
}
_wlan_nd = this.get_wlan_node(_tmp_essid["val"]);
if(!this.is_value_in_node(_tmp_newgrp["val"], _wlan_nd, "apgroup",
"grpname")) {
basic = SetupWizard.getDataNode("basic", _wlan_nd);
SDModel.setRowDataValue(-1,
"apgroup",
{
"grpname":_tmp_newgrp["val"]
},
basic);
this.add_node_for_update({"node":_wlan_nd, "apgrp":_tmp_newgrp});
}
_grp_nd = Util.getAPGroupNode(_tmp_newgrp["val"]);
if(!this.is_value_in_node(_tmp_essid["val"], _grp_nd, "wlans", "wlan_name")) {
SDModel.setRowDataValue(-1,
"wlans",
{
"wlan_name":_tmp_essid["val"]
},
_grp_nd);
}
this.update_data();
}
return {"flag":true};
break;
case "delete":
if(in_obj == null) {
return {"flag":false, "reason":"Missing input in getWlanData(delete)!!"};
}
var _tmp_essid = in_obj["essid"];
var _tmp_grp   = in_obj["apgrp"];
var _flag = null, _nd,_wlan_node = this.get_wlan_node(_tmp_essid["val"], true);
_nd = SetupWizard.getDataNode("config_wlan");
_flag = _wlan_node["node"].getAttribute("flag");
if(_flag && _flag == "add") {
SetupWizard.removeRowData(_wlan_node["ix"], "wlans", _nd);
} else {
_wlan_node["node"].setAttribute("flag", "delete");
}
this.remove_all_wlan_ref({"apgrp":_tmp_grp["val"], "essid":_tmp_essid["val"]});
break;
case "clone":
break;
case "remove":
var _wlan_nd = this.get_wlan_node(in_obj["essid"]);
var _essid   = in_obj["essid"];
var _ix = 0, _node=null, _grp_name="", _wlan_name="", _flag="";
while((_node = SetupWizard.getRowData(_ix, "apgroup", _wlan_nd))) {
_grp_name = SetupWizard.getDataValue("grpname", _node);
_flag = _node.getAttribute("flag");
if(_grp_name == in_obj["apgrp"]) {
if(_flag && _flag == "add") {
SetupWizard.removeRowData(_ix, "apgroup", _wlan_nd);
} else {
_node.setAttribute("flag", "delete");
}
break;
}
_ix++;
}
this.remove_all_wlan_ref(in_obj);
return {"flag":false};
default:
;
break;
}
return obj;
}
this.remove_all_wlan_ref = function(in_obj) {
var _ix = 0;
var _cfg_grp=null, _ixx=0, _group_name="", _essid = in_obj["essid"];
var _cfg_group_node = SetupWizard.getDataNode("config_apgroup");
while((_cfg_grp = SetupWizard.getRowData(_ixx++, "apgroups", _cfg_group_node))) {
_group_name = SetupWizard.getDataValue("grpname", _cfg_grp);
while((_node = SetupWizard.getRowData(_ix, "wlans", _cfg_grp))) {
_wlan_name = SetupWizard.getDataValue("wlan_name", _node);
if(_wlan_name == _essid) {
_flag = _node.getAttribute("flag");
if(_flag && _flag == "add") {
SetupWizard.removeRowData(_ix, "wlans", _cfg_grp);
} else {
_node.setAttribute("flag", "delete");
}
var _grp_obj = this.data["apgroup"][_group_name];
if(_grp_obj.length) {
for(_ix=0; _ix<_grp_obj.length; _ix++) {
if(_grp_obj[_ix]["essid"] == in_obj["essid"]) {
this.data["apgroup"][_group_name].splice(_ix, 1);
break;
}
}
}
break;
}
_ix++;
}
}
var _essid_obj = this.data["essids"][in_obj["essid"]];
if(_essid_obj.length) {
for(_ix=0; _ix<_essid_obj.length; _ix++) {
if(_essid_obj["grp"] == in_obj["apgrp"]) {
this.data["essids"][in_obj["essid"]].splice(_ix, 1);
break;
}
}
}
return;
}
this.add_node_for_update = function(obj) {
if(obj != null) {
this.wlan_nd.push(obj);
}
return;
}
this._parse_wlan_node = function(nd) {
var data = new Array(), _prof_nd=null, _ix=0, _cnode="";
_prof_nd = SetupWizard.getDataNode("profilenames", nd);
for(_ix=0; _ix<_prof_nd.childNodes.length; _ix++) {
_cnode = _prof_nd.childNodes[_ix];
if(data[_cnode.tagName] == null) {
data[_cnode.tagName] = _cnode.hasChildNodes() ? _cnode.firstChild.nodeValue : "";
}
}
data["essid"] = SetupWizard.getDataValue("ssid", nd);
return data;
}
this._update_stored_data = function(d, grp) {
var _wlans=null, _ix=0;
if(this.data["apgroup"][grp["val"]] == null) {
this.data["apgroup"][grp["val"]] = new Array();
} else {
if(this.data["apgroup"]["essid"] != d["essid"]) {
this.data["apgroup"][grp["val"]].push({
"apgrp":grp["val"],
"vap_prof":d["vap_prof"],
"ssid_prof":d["ssid_prof"],
"ht_ssid_prof":d["htssid_prof"],
"aaa_prof":d["aaa_prof"],
"dot1x_auth_profile":d["dot1x_prof"],
"dot1x_server_group":"",
"essid":d["essid"],
"conforming":null,
"node":null
});
}
}
if(this.data["essids"][d["essid"]] == null) {
this.data["essids"][d["essid"]] = new Array();
} else {
if(this.data["essids"]["grp"] != grp["val"]) {
this.data["essids"][d["essid"]].push({
"grp":grp["val"],
"vap_prof":d["vap_prof"],
"conforming":null,
"node":null
});
}
}
}
this.update_data = function() {
var _ix=0;
try {
for(_ix=0; _ix < this.wlan_nd.length; _ix++) {
var _tmp = this._parse_wlan_node(this.wlan_nd[_ix]["node"]);
this._update_stored_data(_tmp, this.wlan_nd[_ix]["apgrp"]);
}
this.wlan_nd = new Array();
} catch(e) {
alert("update_data() :: "+e);
}
}
this.build_data = function() {
try {
if(this.license == null) {
this.retrieveLicenses(true);
}
var i=0, j=0, key=null, apgroup=null;
var srcrootnode = SetupWizard.getDataSrcNode("apgroups");
var rootnode = srcrootnode.getElementsByTagName("row");
for(i=0; i<rootnode.length; i++) {
var rownode=null, name=null, detail=null, tdata=null;
var trows=null, thead=null, headerkey=null;
rownode = rootnode[i];
name = rownode.getElementsByTagName("name")[0];
detail = rownode.getElementsByTagName("details")[0];
var apgroup_name = name.hasChildNodes() ? name.firstChild.nodeValue : "";
if(apgroup_name == "NoAuthApGroup") continue;
if(this.data["apgroup"][apgroup_name] == null) {
this.data["apgroup"][apgroup_name] = new Array();
this.count["apgroup"] += 1;
}
if(this.header == null) {
this. header = this.getHeaderList(detail.getElementsByTagName("th")[0]);
}
var rwnodes = detail.getElementsByTagName("r");
for(j=0; j<rwnodes.length; j++) {
this.store_data(rwnodes[j], apgroup_name);
}
}
this.store_roles();
this.store_srvgrps();
srcrootnode = SetupWizard.getDataSrcNode("cp_profiles");
rootnode = srcrootnode.getElementsByTagName("row");
for(j=0; j<rootnode.length ;j++) {
this.store_cp_data(rootnode[j]);
}
for(key in this.data["apgroup"]) {
var _ixx=0, _apgrp_obj = this.data["apgroup"][key];
for(_ixx=0; _ixx<_apgrp_obj.length; _ixx++) {
this.prepareDataModel(null, _apgrp_obj[_ixx]);
}
}
} catch(e) { alert("build_data() :: "+e); }
}
this.store_data = function(nd, apgroup, is_obj) {
var ndata = null, node = null, h = this.header;
if(is_obj == null) {
ndata = this.parseData(nd, h);
node = nd;
} else {
ndata = nd;
}
if(ndata["essid"] == "aruba-ap") return;
var val = "";
this.data["apgroup"][apgroup].push({
"apgrp":apgroup,
"vap_prof":ndata["virtual_ap"],
"ssid_prof":ndata["ssid_prof"],
"ht_ssid_prof":ndata["ht_ssid_prof"],
"aaa_prof":ndata["aaa_prof"],
"dot1x_auth_profile":ndata["dot1x_auth_profile"],
"ht_ssid_prof":ndata["ht_ssid_prof"],
"dot1x_server_group":ndata["dot1x_server_group"],
"essid":ndata["essid"],
"conforming":null,
"node":node
});
val = ndata["essid"];
if(this.data["essids"][val] == null) {
this.data["essids"][val] = new Array();
}
this.data["essids"][val].push({"grp":apgroup,
"vap_prof":ndata["virtual_ap"],
"conforming":null,
"node":node
});
val = ndata["virtual_ap"];
if(this.data["virtual-ap"][val] == null) {
this.data["virtual-ap"][val] = new Array();
}
this.data["virtual-ap"][val].push({"apgroup":apgroup,
"vlan":ndata["vlan"],
"forward_mode":ndata["forward_mode"],
"vap_rf_band":ndata["vap_rf_band"],
"ssid_prof":ndata["ssid_prof"],
"aaa_prof":ndata["aaa_prof"],
"node":node
});
val = ndata["ssid_prof"];
if(this.data["ssid-prof"][val] == null) {
this.data["ssid-prof"][val] = new Array();
}
this.data["ssid-prof"][val].push({"apgroup":apgroup,
"vap_prof":ndata["virtual_ap"],
"essid":ndata["essid"],
"opmode":ndata["opmode"],
"vap_rf_band":ndata["vap_rf_band"],
"weptxkey": ndata["weptxkey"],
"wpa_passphrase":ndata["wpa_passphrase"],
"wepkey1":ndata["wepkey1"],
"wepkey2":ndata["wepkey2"],
"wepkey3":ndata["wepkey3"],
"wepkey4":ndata["wepkey4"],
"ht_ssid_prof":ndata["ht_ssid_prof"],
"ssid_ht_enable":ndata["ssid_ht_enable"],
"dot1x":ndata["dot1x_auth_profile"],
"branch":"",
"node":node
});
val = ndata["aaa_prof"];
if(this.data["aaa"][val] == null) {
this.data["aaa"][val] = new Array();
}
this.data["aaa"][val].push({"apgroup":apgroup,
"vap_prof":ndata["virtual_ap"],
"dot1x_auth_profile":ndata["dot1x_auth_profile"],
"dot1x_default_role":ndata["dot1x_default_role"],
"dot1x_server_group":ndata["dot1x_server_group"],
"termination_mode":ndata["termination_mode"],
"default_user_role":ndata["default_user_role"],
"node":node
});
val = ndata["dot1x_auth_profile"];
if(this.data["dot1x"][val] == null) {
this.data["dot1x"][val] = new Array();
}
this.data["dot1x"][val].push({"apgroup":apgroup,
"vap_prof":ndata["virtual_ap"],
"aaa_prof":ndata["aaa_prof"],
"dot1x_prof":ndata["dot1x_auth_profile"],
"dot1x_default_role":ndata["dot1x_default_role"],
"dot1x_server_group":ndata["dot1x_server_group"],
"termination_mode":ndata["termination_mode"],
"node":node
});
val = ndata["default_user_role"];
if(this.data["user-role"][val] == null) {
this.data["user-role"][val] = new Array();
}
this.data["user-role"][val].push({
"aaa_prof":ndata["aaa_prof"],
"vap_prof":ndata["virtual_ap"],
"essid":ndata["essid"],
"node":node
});
return;
}
this.is_value_in_node = function(value, node, tagname, tag_value) {
var _ix=0, _nvp = null;
while((_nvp = SetupWizard.getRowDataValue(_ix++, tagname, node))) {
if(_nvp[tag_value] == value) return true;
}
return false;
}
this.get_wlan_node = function(ssid, complete) {
var _ix=0, _nd=null, _essid;
while((_nd = SetupWizard.getRowData(_ix, "wlans"))) {
_essid = SetupWizard.getDataValue("ssid", _nd);
if(_essid == ssid) {
if(complete) {
return {"node":_nd, "ix":_ix};
}
return _nd;
}
_ix++;
}
return null;
}
this.get_all_apgrp = function(_exclude_list) {
var key = "", d = new Array();
for(key in this.data["apgroup"]) {
if(!_exclude_list || _exclude_list[key] == null) {
d.push(key);
}
}
return d;
}
this.get_all_essid = function(_exclude_list) {
var key = "", d = new Array(), tmp = {};
for(key in this.data["essids"]) {
var _data = this.data["essids"][key];
if(!_exclude_list || tmp[key] == null) {
tmp[key] = true;
d.push({"key":key, "data":_data[0]});
}
}
return d;
}
this.get_specific_essid = function(apgroup, essid) {
var _ix=0, data = this.data["essids"][essid];
if(data) {
if(data.length == 1) {
if(data[0]["grp"] == apgroup) {
return {"flag":true, "result":data[0]};
}
} else {
for(_ix=0; _ix<data.length; _ix++) {
if(data[_ix]["grp"] == apgroup) {
return {"flag":true, "result":data[_ix]};
}
}
}
}
return {"flag":false};
}
this.get_essid_by_grp = function(apgroup) {
var key="", data=this.data["apgroup"][apgroup];
if(data != null) {
return {"flag":true, "result":data, "count":data.length};
}
return {"flag":false};
}
this.get_grp_by_essid = function(_excl_list, essid) {
var _result = new Array(), _ix=0, _tmp = {}, _essid = this.data["essids"][essid];
if(essid.length == 0 || essid == "" || _essid == null) {
return _result;
}
for(_ix=0; _ix<_essid.length; _ix++) {
var _apgroup = _essid[_ix]["grp"];
if((!_excl_list || _excl_list[_apgroup] == null) && _tmp[_apgroup] == null) {
_tmp[_apgroup] = true;
_result.push(_apgroup);
}
}
return _result;
}
this.get_grp_in_data_model = function() {
var _ix=0, _nd = null, _apgroup_nd = SetupWizard.getDataNode("config_apgroup");
var _grpname = "", _rslt = new Array();
while((_nd = SetupWizard.getRowData(_ix++, "apgroups", _apgroup_nd))) {
_grpname = SetupWizard.getDataValue("grpname", _nd);
if(_grpname && _grpname.length > 0) {
_rslt.push(_grpname);
}
}
return _rslt;
}
this.isVapProfRef = function(vap_prof) {
var wobj=this.data["virtual-ap"][vap_prof];
var ssidprof=null, aaaprof=null;
if(wobj.length == 0) {
return {"flag":false, "rcode":"1001", "vap_prof":vap_prof};
}
return {"flag":true};
}
this.checkSsidReference = function(essid, apgroup) {
var ix=0, _cnt=0, apgrpobj = this.getDataObj("apgroup", apgroup, "essid", essid);
var wobj = this.data["essids"][essid];
for(ix=0; ix<wobj.length; ix++) {
if(wobj[ix]["essid"] == essid &&
wobj[ix]["vap_prof"] != apgrpobj["vap_prof"] &&
wobj[ix]["grp"] == apgroup) {
_cnt+=1;
if(_cnt > 1) {
return {"flag":false, "rcode":"1002", "ssid_prof":wobj[ix]["ssid_prof"],
"vap_prof":wobj[ix]["vap_prof"]};
}
}
}
return {"flag":true};
}
this.checkFwdMode = function(vap_prof, apgrp) {
if(SetupWizard.deploy == "remote") {
return {"flag":true};
}
var _ix=0, wobj = this.data["virtual-ap"][vap_prof];
for(_ix=0; _ix<wobj.length; _ix++) {
if(wobj[_ix]["apgroup"] == apgrp) {
if(wobj[_ix]["forward_mode"] != "tunnel") {
return {"flag":false, "rcode":"1030", "fwdmode":wobj[_ix]["forward_mode"]};
} else {
return {"flag":true};
}
}
}
return {"flag":false, "rcode":"1029", "funcname":"checkFwdMode"};
}
this.checkAaaReference = function(aaa_prof, vapprof) {
var ix=0, _aaa_prof=new Array();
var aaaobj=this.getDataObj("aaa", aaa_prof, "vap_prof", vapprof);
var wobj = this.data["aaa"][aaa_prof];
if(wobj == null && aaaobj == null) {
return {"flag":true};
}
for(ix=0; ix<wobj.length; ix++) {
if(aaaobj["vap_prof"] != wobj[ix]["vap_prof"]) {
return {"flag":false, "rcode":"1003", "aaa_prof":aaa_prof,
"vap_prof":wobj[ix]["vap_prof"]};
}
}
return {"flag":true};
}
this.checkDot1xReference = function(dot1x_profname, aaaprof) {
if(dot1x_profname == "") {
return {"flag":true};
}
var ix=0, dot1x_prof=new Array();
var dot1xobj = this.getDataObj("dot1x", dot1x_profname, "aaa_prof", aaaprof);
var wobj=this.data["dot1x"][dot1x_profname];
if(wobj == null && dot1xobj == null) {
return {"flag":true};
}
for(ix=0; ix<wobj.length; ix++) {
if(wobj[ix]["aaa_prof"] != dot1xobj["aaa_prof"]) {
return {"flag":false, "rcode":"1004", "dot1x_auth_profile":dot1x_prof,
"aaa_prof":wobj[ix]["aaa_prof"]};
}
}
return {"flag":true};
}
this.checkInitialRoleReference = function(aaaprof, vapprof) {
var aaaobj = this.getDataObj("aaa", aaaprof, "vap_prof", vapprof);
var rolename = (aaaobj) ? aaaobj["default_user_role"] : null;
if(rolename == null) {
return {"flag":false, "rcode":"1029", "funcname":"checkInitialRoleReference()"};
}
var is_allowed = this.isInitRoleInAllowedList(rolename);
if(is_allowed["flag"] == false) {
var roleobj = this.getDataObj("user-role", rolename, "vap_prof", vapprof);
var ix=0, d=this.data["user-role"][rolename];
for(ix=0; ix<d.length; ix++) {
if(roleobj["vap_prof"] != d[ix]["vap_prof"]) {
return {"flag":false, "rcode":"1005", "essid":d[ix]["essid"]};
}
}
}
return {"flag":true};
}
this.isDuplicateEssid = function(essid, grp) {
var ix=0, essid_apgrp=new Array(), wobj=this.getDataObj("essids", essid, "grp", grp);
if(wobj != null) {
return {"flag":true};
}
return {"flag":false, "rcode":"1006", "essid":essid, "apgroup":wobj[0]["grp"]};
}
this.getBranchMode = function(obj) {
var apgrp=obj["apgrp"], ssidprof=obj["ssid_prof"], aaaprof=obj["aaa_prof"];
var cpprof=null, initial_role=aaaprof["default_user_role"];
var r_branch = "internal";
var nopefroleregex = new RegExp("(.*-cp_prof$)|(.*-captive-portal$)");
var guestroleregex = new RegExp("-guest-logon$");
if(ssidprof["opmode"] == "opensystem") {
if(this.license[this._PEF] == false) {
if(initial_role != "guest-logon" && initial_role != "logon") {
if((cpprof = this.retrieveCPbyUserRole(initial_role)) == null) {
return {"flag":false, "rcode":"1008", "initial_role":initial_role};
}
}
if(initial_role.match(nopefroleregex) && cpprof["srvgrp"] != "default"
&& cpprof["drole"] != "guest-logon") {
r_branch = "internal";
} else if(initial_role == "guest-logon" || initial_role.match(nopefroleregex)) {
r_branch = "guest";
}
} else {
if(initial_role == "guest" || initial_role.match(guestroleregex)) {
r_branch = "guest";
}
}
} else {
switch(ssidprof["opmode"]) {
case "wpa-aes":
case "wpa2-aes":
case "wpa-tkip":
case "wpa2-tkip":
case "dynamic-wep":
case "wpa-psk-aes":
case "wpa2-psk-aes":
case "wpa-psk-tkip":
case "wpa2-psk-tkip":
case "static-wep":
r_branch = "internal";
break;
default:
break;
}
}
return {"flag":true, "branch":r_branch};
}
this.isOpmodeSupported = function(ssid_prof_name, apgrp_name) {
var ssidprof = null, apgrp = null;
if((ssidprof = this.getDataObj("ssid-prof", ssid_prof_name, "apgroup", apgrp_name))!=null) {
apgrp = this.getDataObj("apgroup", apgrp_name, "vap_prof", ssidprof["vap_prof"]);
}
if(apgrp == null) {
return {"flag":false};
}
var aaaprof  = this.getDataObj("aaa", apgrp["aaa_prof"], "vap_prof", ssidprof["vap_prof"]);
var cpprof   = null;
var nopefroleregex = new RegExp("(.*-cp_prof$)|(.*-captive-portal$)");
var initial_role = aaaprof["default_user_role"];
var cp_def_role = null;
var nopef_isinternalopen = false;
switch(ssidprof["opmode"]) {
case "wpa-aes":
case "wpa2-aes":
case "wpa-tkip":
case "wpa2-tkip":
case "dynamic-wep":
case "wpa-psk-aes":
case "wpa2-psk-aes":
case "wpa-psk-tkip":
case "wpa2-psk-tkip":
case "static-wep":
case "opensystem":
return {"flag":true};
break;
default:
return {"flag":false, "rcode":"1022"};
break;
}
if(ssidprof["vap_rf_band"] != "g" &&
ssidprof["vap_rf_band"] != "a" &&
ssidprof["vap_rf_band"] != "all") {
return {"flag":false, "rcode":"1025"};
}
}
this.isAuthConforming = function(obj) {
var apgrp    = this.getDataObj("apgroup", obj["apgrp"], "vap_prof", obj["vap_prof"]);
var ssidprof = this.getDataObj("ssid-prof", obj["ssid_prof"], "vap_prof", obj["vap_prof"]);
var aaaprof  = this.getDataObj("aaa", obj["aaa_prof"], "vap_prof", obj["vap_prof"]);
var int_obj = this.getBranchMode({"apgrp":apgrp, "ssid_prof":ssidprof, "aaa_prof":aaaprof});
var initial_role = aaaprof["default_user_role"];
var br=null, cpprof=null;
ssidprof["branch"] = int_obj["branch"];
br = int_obj["branch"];
if(br == "guest") {
if(ssidprof["opmode"] == "opensystem") {
if(aaaprof["dot1x_auth_profile"] != "") {
return {"flag":false, "rcode":"1009"};
}
if(aaaprof["dot1x_server_group"] != "") {
return {"flag":false, "rcode":"1010"};
}
if((cpprof = this.retrieveCPbyUserRole(aaaprof["default_user_role"])) == null) {
return {"flag":false, "rcode":"1012"};
}
}
} else {
switch(ssidprof["opmode"]) {
case "wpa-aes":
case "wpa2-aes":
case "wpa-tkip":
case "wpa2-tkip":
if((cpprof = this.retrieveCPbyUserRole(aaaprof["default_user_role"])) != null) {
return {"flag":false, "rcode":"1021", "opmode":ssidprof["opmode"]};
} else {
if(aaaprof["dot1x_auth_profile"] == "" ||
aaaprof["dot1x_server_group"] == "") {
return {"flag":false, "rcode":"1017"};
}
var dot1xprof = this.getDataObj("dot1x", aaaprof["dot1x_auth_profile"],
"aaa_prof", obj["aaa_prof"]);
if(dot1xprof != null) {
var srvgrp = this.data["srvgrp"][dot1xprof["dot1x_server_group"]];
if(srvgrp) {
var is_internal = this.is_internal_associated(srvgrp);
if(is_internal["flag"] &&
dot1xprof["termination_mode"].toLowerCase() != "enabled") {
return {"flag":false, "rcode":"1028"};
}
}
}
}
return {"flag":true};
break;
case "wpa-psk-aes":
case "wpa2-psk-aes":
case "wpa-psk-tkip":
case "wpa2-psk-tkip":
var srvgrp = null;
if((cpprof = this.retrieveCPbyUserRole(aaaprof["default_user_role"])) != null) {
if(cpprof["srvgrp"] == "") {
return {"flag":false, "rcode":"1024", "server_grp":""};
}
} else {
if(aaaprof["dot1x_auth_profile"] == "") {
return {"flag":false, "rcode":"1016", "opmode":ssidprof["opmode"]};
} else if(ssidprof["wpa_passphrase"] == "") {
return {"flag":false, "rcode":"1020"};
} else if(aaaprof["dot1x_auth_profile"] != "" &&
aaaprof["dot1x_server_group"] =="") {
return {"flag":false, "rcode":"1017"};
}
}
return {"flag":true};
break;
case "static-wep":
if(ssidprof["weptxkey"] == "" || ssidprof["wepkey1"] == "" ||
ssidprof["wepkey2"] == "" || ssidprof["wepkey3"] == "" ||
ssidprof["wepkey4"] == "") {
return {"flag":false, "rcode":"1015"};
} else if(aaaprof["dot1x_auth_profile"] == "") {
return {"flag":false, "rcode":"1016", "opmode":ssidprof["opmode"]};
}
var srvgrp = null;
if((cpprof = this.retrieveCPbyUserRole(aaaprof["default_user_role"])) != null) {
if(cpprof["srvgrp"] == "") {
return {"flag":false, "rcode":"1024", "server_grp":""};
}
} else {
if(aaaprof["dot1x_auth_profile"] == "") {
return {"flag":false, "rcode":"1016", "opmode":ssidprof["opmode"]};
} else if(ssidprof["wpa_passphrase"] == "") {
return {"flag":false, "rcode":"1020"};
} else if(aaaprof["dot1x_auth_profile"] != "" &&
aaaprof["dot1x_server_group"] =="") {
return {"flag":false, "rcode":"1017"};
}
}
return {"flag":true};
break;
case "dynamic-wep":
if((cpprof = this.retrieveCPbyUserRole(aaaprof["default_user_role"])) != null) {
return {"flag":false, "rcode":"1021", "opmode":ssidprof["opmode"]};
} else {
if(aaaprof["dot1x_auth_profile"] == "" ||
aaaprof["dot1x_server_group"] == "") {
return {"flag":false, "rcode":"1017"};
}
var dot1xprof = this.getDataObj("dot1x", aaaprof["dot1x_auth_profile"],
"aaa_prof", obj["aaa_prof"]);
if(dot1xprof != null) {
var srvgrp = this.data["srvgrp"][dot1xprof["dot1x_server_group"]];
if(srvgrp) {
var is_internal = this.is_internal_associated(srvgrp);
if(is_internal["flag"] &&
dot1xprof["termination_mode"].toLowerCase() != "enabled") {
return {"flag":false, "rcode":"1028"};
}
}
}
}
return {"flag":true};
break;
case "opensystem":
return {"flag":true};
break;
default:
return {"flag":false, "rcode":"1022"};
break;
}
}
}
this.prepareDataModel = function(uinput, obj) {
var nvp = new Array();
var nflag = uinput ? true : false;
if(uinput) {
var wlan_nd = null, tmpkey=null;
nvp["ssid"] = obj["essid"];
nvp["radiotype"] = "all";
nvp["type"] = "internal";
nvp["htssid_prof"] = "";
nvp["fwdmode"] = (SetupWizard.deploy == "remote") ? "split-tunnel" : "tunnel";
wlan_nd = this.get_wlan_node(obj["essid"]);
if(wlan_nd != null) {
return wlan_nd;
}
wlan_nd = SetupWizard.setRowDataValue(-1,
"wlans",
nvp);
tmpkey = SetupWizard.getDataNode("basic", wlan_nd);
SDModel.removeChildNodes(SetupWizard.getDataNode("apgroup", tmpkey));
SetupWizard.setRowDataValue(-1,
"apgroup",
{
"grpname":obj["grp"]["val"]
},
tmpkey,
false);
return wlan_nd;
} else {
if(obj == null) return;
var tmpkey="", setupprof={}, wlan_nd=null;
var apgrp    = obj;
var ssidprof = this.getDataObj("ssid-prof", obj["ssid_prof"], "vap_prof", obj["vap_prof"]);
var vapprof  = this.getDataObj("virtual-ap", obj["vap_prof"], "apgroup", obj["apgrp"]);
var aaaprof  = this.getDataObj("aaa", obj["aaa_prof"], "vap_prof", obj["vap_prof"]);
var initrole = aaaprof["default_user_role"];
var cpprof   = this.retrieveCPbyUserRole(initrole);
var srvgrp   = null;
var _role_assign_nd = null;
nvp["ssid"] = ssidprof["essid"];
if(ssidprof["vap_rf_band"] == "g") {
nvp["radiotype"] = "b/g";
} else if(ssidprof["vap_rf_band"] == "a" || ssidprof["vap_rf_band"] == "all") {
nvp["radiotype"] = ssidprof["vap_rf_band"];
} else {
nvp["radiotype"] = "all";
}
if(ssidprof["vap_rf_band"] != "all" && ssidprof["ssid_ht_enable"] == "Enabled") {
nvp["radiotype"] += " + n";
}
nvp["wlan_vlan"] = vapprof["vlan"];
nvp["fwdmode"] = vapprof["forward_mode"];
wlan_nd = SetupWizard.setRowDataValue(-1, "wlans", nvp, null, nflag);
tmpkey = SetupWizard.getDataNode("basic", wlan_nd);
SDModel.removeChildNodes(SetupWizard.getDataNode("apgroup", tmpkey));
_role_assign_nd = SetupWizard.getDataNode("role_assignment", wlan_nd);
setupprof = {"vap_prof":"virtual_ap", "ssid_prof":"ssid_prof", "aaa_prof":"aaa_prof"};
for(tmpkey in setupprof) {
SetupWizard.setDataValue(tmpkey, apgrp[tmpkey], wlan_nd, nflag);
}
SetupWizard.setDataValue("htssid_prof", apgrp["ht_ssid_profile"], wlan_nd, nflag);
SetupWizard.setDataValue("dot1x_prof", apgrp["dot1x_auth_profile"], wlan_nd, nflag);
if(apgrp["dot1x_server_group"] != "") {
SetupWizard.setDataValue("srvgrp", apgrp["dot1x_server_group"], wlan_nd, nflag);
srvgrp = this.data["srvgrp"][apgrp["dot1x_server_group"]];
} else if(cpprof && cpprof["flag"] == true && cpprof["srvgrp"] != "") {
srvgrp = this.data["srvgrp"][cpprof["srvgrp"]];
}
if(apgrp["dot1x_default_role"] != "") {
SetupWizard.setDataValue("default_role", apgrp["dot1x_default_role"],
_role_assign_nd, nflag);
}
var br = this.getBranchMode({"apgrp":apgrp, "ssid_prof":ssidprof,
"aaa_prof":aaaprof});
if(br["flag"] == true) {
SetupWizard.setDataValue("type", br["branch"], wlan_nd, nflag);
} else {
this.data["essids"][ssidprof["essid"]]["conforming"] = br;
return;
}
var cp_nd = SetupWizard.getDataNode("captive_portal", wlan_nd);
if(ssidprof["branch"] == "guest") {
if(initrole == "guest") {
SetupWizard.setDataValue("security_level", "level0", wlan_nd, nflag);
}
if(cpprof != null) {
SetupWizard.setDataValue("cp_prof", cpprof["name"], wlan_nd, nflag);
if(cpprof["ulogin"] == "Enabled") {
SetupWizard.setDataValue("security_level", "level3", wlan_nd, nflag);
} else {
if(cpprof["glogin"] == "Enabled") {
SetupWizard.setDataValue("security_level", "level2", wlan_nd, nflag);
} else {
SetupWizard.setDataValue("security_level", "level1", wlan_nd, nflag);
}
}
SetupWizard.setDataValue("auth_role", "guest", _role_assign_nd, nflag);
}
} else {
var int_nd = SetupWizard.getDataNode("internal", wlan_nd);
var lvl_nd = SetupWizard.getDataNode("level", int_nd);
switch(ssidprof["opmode"]) {
case "static-wep":
SetupWizard.setDataValue("security_level", "level1", int_nd, nflag);
SetupWizard.setDataValue("txkey", ssidprof["weptxkey"], lvl_nd, nflag);
SetupWizard.setDatavalue("wepkey", "1111111111", lvl_nd, nflag);
break;
case "opensystem":
SetupWizard.setDataValue("security_level", "level0", int_nd, nflag);
SetupWizard.setDataValue("encryption", ssidprof["opmode"], lvl_nd, nflag);
break;
case "wpa-aes":
case "wpa2-aes":
case "wpa-tkip":
case "wpa2-tkip":
SetupWizard.setDataValue("security_level", "level3", int_nd, nflag);
var a_e = ssidprof["opmode"].split("-");
SetupWizard.setDataValue("authentication", a_e[0], lvl_nd, nflag);
SetupWizard.setDataValue("encryption", a_e[1], lvl_nd, nflag);
break;
case "wpa-psk-aes":
case "wpa2-psk-aes":
case "wpa-psk-tkip":
case "wpa2-psk-tkip":
SetupWizard.setDataValue("security_level", "level2", int_nd, nflag);
var a_e = ssidprof["opmode"].split("-");
SetupWizard.setDataValue("authentication", a_e[0]+"-psk", lvl_nd, nflag);
SetupWizard.setDataValue("encryption", a_e[2], lvl_nd, nflag);
SetupWizard.setDataValue("passphrase", ssidprof["wpa_passphrase"], lvl_nd, nflag);
break;
case "dynamic-wep":
SetupWizard.setDataValue("security_level", "level1", int_nd, nflag);
SetupWizard.setDataValue("encryption", ssidprof["opmode"], lvl_nd, nflag);
break;
default:
break;
}
}
this.writeCpToDataModel(cp_nd, cpprof, _role_assign_nd, nflag);
if(ssidprof["branch"] == "guest") {
SetupWizard.setDataValue("pre_authRole", initrole, wlan_nd, nflag);
} else {
SetupWizard.setDataValue("pre_authroleint", initrole, wlan_nd, nflag);
}
this.writeSrvRulesToDataModel(srvgrp, _role_assign_nd, nflag);
this.writeAuthSrvToDataModel(srvgrp, wlan_nd, nflag);
}
}
}
WlanConfCheck.prototype = new conformance_check;
function WiredLanConfCheck() {
this.init = null;
this.data = {"apgroup":(new Array()),
"ports":(new Array()),
"wport":(new Array()),
"wap":(new Array()),
"elink":(new Array()),
"aaa":(new Array()),
"cp-prof":(new Array()),
"conform_check":(new Array())};
this.count = {
"apgroup":0,
"wport":0,
"wap":0,
"elink":0,
"aaa":0
};
this.build_data = function() {
try {
var i=0, srcrootnode=null, rootnode=null;
srcrootnode = SetupWizard.getDataSrcNode("wiredports");
rootnode    = srcrootnode.getElementsByTagName("row");
for(i=0; i<rootnode.length; i++) {
var rownode=null, name=null, detail=null;
var _apgroup=null, _ix=0;
name = rootnode[i].getElementsByTagName("name")[0];
detail = rootnode[i].getElementsByTagName("details")[0];
_apgroup = name.hasChildNodes() ? name.firstChild.nodeValue : "";
if(_apgroup == "NoAuthApGroup") continue;
if(this.data["apgroup"][_apgroup] == null) {
this.data["apgroup"][_apgroup] = new Array();
this.count["apgroup"] += 1;
}
if(this.header == null) {
this.header = this.getHeaderList(detail.getElementsByTagName("th")[0]);
}
rownode = detail.getElementsByTagName("r");
for(_ix=0; _ix<rownode.length; _ix++) {
this.store_data(rownode[_ix], _apgroup);
}
}
this.store_roles();
this.store_srvgrps();
srcrootnode = SetupWizard.getDataSrcNode("cp_profiles");
rootnode = srcrootnode.getElementsByTagName("row");
for(j=0; j<rootnode.length ;j++) {
this.store_cp_data(rootnode[j]);
}
this.init = true;
} catch(e) {
alert("WiredLanWz:build_data()::"+e);
}
}
this.store_data = function(nd, apgroup) {
var ndata = null, key = "", val = "", ref = "";
ndata = this.parseData(nd, this.header, true);
CommandBuilder.setProfileName(ndata["wired_port"]);
CommandBuilder.setProfileName(ndata["wired_aaa_prof"]);
CommandBuilder.setProfileName(ndata["enet_profile"]);
CommandBuilder.setProfileName(ndata["secure_access_prof"]);
CommandBuilder.setProfileName(ndata["dot1x_auth_profile"]);
CommandBuilder.setProfileName(ndata["dot1x_server_group"]);
CommandBuilder.setProfileName(ndata["mac_auth_profile"]);
CommandBuilder.setProfileName(ndata["mba_server_group"]);
if(this.data["ports"][apgroup] == null) {
this.data["ports"][apgroup] = new Array();
}
if(this.data["conform_check"][apgroup] == null) {
this.data["conform_check"][apgroup] = new Array();
}
this.data["conform_check"][apgroup][ndata["index"]] = new Array();
this.data["ports"][apgroup][ndata["index"]] = new Array();
for(key in this.header) {
this.data["ports"][apgroup][ndata["index"]][key] = ndata[key];
}
this.data["conform_check"][apgroup][ndata["index"]]["value"] =true;
this.data["conform_check"][apgroup][ndata["index"]]["reason"] ="";
val = ndata["wired_port"];
if(this.data["wport"][val] == null) {
this.data["wport"][val] = {
"apgroup":apgroup,
"wap_prof":ndata["secure_access_prof"],
"aaa_prof":ndata["wired_aaa_prof"],
"elink_prof":ndata["enet_profile"],
"dot1x_prof":ndata["dot1x_auth_profile"],
"port_shutdown":ndata["port_shutdown"],
"rap_backup":(ndata["rap_backup"] == "enabled" ? "true" : "false"),
"node":null,
"reference":(new Array())
};
}
ref = ndata["index"]+":"+apgroup;
this.data["wport"][val]["reference"].push(ref);
val = ndata["secure_access_prof"];
if(this.data["wap"][val] == null) {
this.data["wap"][val] = {
"apgroup":apgroup,
"adminstate":ndata["sacc_enable"],
"fwdmode":ndata["sacc_forward_mode"],
"portmode":ndata["switchport_mode"],
"native_vlan":ndata["trunk_native_vlan"],
"trunkvlan":ndata["trunk_allowed_vlans"],
"trusted":ndata["trusted"],
"method":"static",
"elink":ndata["enet_profile"],
"node":null,
"reference":(new Array())
};
}
ref = ndata["index"]+":"+ndata["wired_port"];
this.data["wap"][val]["reference"].push(ref);
val = ndata["enet_profile"];
if(this.data["elink"][val] == null) {
this.data["elink"][val] = {
"apgroup":apgroup,
"wap":ndata["secure_access_prof"],
"enet_speed":ndata["enet_speed"],
"enet_duplex":ndata["enet_duplex"],
"reference":(new Array())
};
}
ref = ndata["index"]+":"+ndata["secure_access_prof"];
this.data["elink"][val]["reference"].push(ref);
val = ndata["wired_aaa_prof"];
if(val != "" || val.length > 0) {
if(this.data["aaa"][val] == null) {
this.data["aaa"][val] = {
"apgroup":apgroup,
"pre_authroleint":ndata["default_user_role"],
"dot1x_prof":ndata["dot1x_auth_profile"],
"dot1x_srvgrp":ndata["dot1x_server_group"],
"dot1x_default_role":ndata["dot1x_default_role"],
"mac_prof":ndata["mac_auth_profile"],
"mac_srvgrp":ndata["mba_server_group"],
"mac_default_role":ndata["mac_default_role"],
"termination_mode":ndata["termination_mode"],
"termination_eaptype":ndata["termination_eaptype"],
"termination_innereaptype":ndata["termination_innereaptype"],
"node":null,
"reference":(new Array())
};
}
ref = [ndata["index"]+":"+ndata["wired_port"],"apgroup:"+apgroup];
if(this.data["aaa"][val]["dot1x_prof"]!="" &&this.data["aaa"][val]["mac_prof"] != ""){
this.data["conform_check"][apgroup][ndata["index"]]["value"] = false;
this.data["conform_check"][apgroup][ndata["index"]]["reason"] = "More than one authenticatio method is associated to the profile";
}
if(this.data["aaa"][val]["termination_mode"] == "Enabled") {
var _t_et = "", _t_iet = "", reason = "", flag = true;
var _t_et = this.data["aaa"][val]["termination_eaptype"];
var _t_iet = this.data["aaa"][val]["termination_innereaptype"];
if((_t_et.split(" ")).length > 1) {
flag = false;
reason = "Configured EAP-Type is not supported";
} else if((_t_iet.split(" ")).length > 1) {
flag = false;
reason = "Configured Inner-EAP-Type is not supported";
} else if(_t_et == "eap-tls") {
flag = false;
reason = "EAP-Type eap-tls is not supported";
}
if(flag == false) {
this.data["conform_check"][apgroup][ndata["index"]]["value"] = false;
this.data["conform_check"][apgroup][ndata["index"]]["reason"] = reason;
}
}
this.data["aaa"][val]["reference"].push(ref);
}
}
this.set_profiles_link = function(nflag) {
var _apgrp = "", _apgrp_nd = null, _port_obj = null;
var _wiredlan_nd = SetupWizard.getDataNode("config_wiredlan");
var _wcfg = null, _port_ix=0, _cwcfg = null;
var _wiredlan_name = "", _wiredlan_cnt=1;
var _basic_id = 2000, _port_id = 1000;
for(_apgrp in this.data["ports"]) {
_port_obj = this.data["ports"][_apgrp];
_wiredlan_name = "wired_"+_wiredlan_cnt++;
_apgrp_nd = Util.getAPGroupNode(_apgrp);
SetupWizard.setRowDataValue(-1,
"wiredlans",
{
"wiredlan_name":_wiredlan_name
},
_apgrp_nd,
nflag);
_wcfg = SetupWizard.setRowDataValue(-1,
"wiredlans",
{
"wiredid":_wiredlan_name,
"numofports":4
},
_wiredlan_nd,
nflag);
for(_port_ix=0; _port_ix<_port_obj.length; _port_ix++) {
var _portcfg=null, _basiccfg=null, _portcfgid=null, _basiccfgid=null, _srvs=null;
_portcfg = this.data["aaa"][_port_obj[_port_ix]["wired_aaa_prof"]];
if(_portcfg) {
if((_portcfgid = SetupWizard.getDataValue("portcfgid", _portcfg["node"])) == "") {
_portcfgid= _port_id++;
SetupWizard.setDataValue("portcfgid", _portcfgid,
_portcfg["node"], nflag);
}
} else {
_portcfgid = "";
}
_basiccfg = this.data["wap"][_port_obj[_port_ix]["secure_access_prof"]];
if(_basiccfg) {
if (_port_ix == 0){
if (!_basiccfg["uplink_node"]) {
_basiccfg["uplink_node"] = _basiccfg["node"].cloneNode(true);
SetupWizard.getDataNode("basiccfgs", _wiredlan_nd).appendChild(
_basiccfg["uplink_node"]);
SetupWizard.setDataValue("uplink_port", "true", _basiccfg["uplink_node"], nflag);
SetupWizard.setDataValue("basiccfgid", _basic_id++, _basiccfg["uplink_node"], nflag);
}
_basiccfgid = SetupWizard.getDataValue("basiccfgid", _basiccfg["uplink_node"]);
} else {
if((_basiccfgid = SetupWizard.getDataValue("basiccfgid", _basiccfg["node"])) == "")
_basiccfgid = _basic_id++;
SetupWizard.setDataValue("basiccfgid", _basiccfgid, _basiccfg["node"], nflag);
}
if(_portcfg) {
_srvs = this.getSrvGrp(_portcfg, _portcfg["pre_authroleint"]);
if(_srvs["flag"] == true && _srvs["srvgrp"] &&
_srvs["srvgrp"]["assoc"].length > 0) {
SetupWizard.setDataValue("method", "user-auth",
_basiccfg["node"], nflag);
}
}
} else {
_basiccfgid = "";
}
_cwcfg = SetupWizard.setRowDataValue(-1,
"selectedports",
{
"wport_prof":_port_obj[_port_ix]["wired_port"],
"portnum":_port_ix,
"rap_backup":(_port_obj[_port_ix]["rap_backup"] == "enabled" ? "true" : "false"),
"portcfgid":_portcfgid,
"basiccfgid":_basiccfgid
},
_wcfg,
nflag);
}
}
}
this.set_basic_cfg = function(nflag) {
var _wap = "", _wap_obj = null, _elink_obj = null, _wiredlan_nd = null;
var _aaa_obj = null, _srvgrp = null, _cp_obj = null;
try {
for(_wap in this.data["wap"]) {
_wap_obj = this.data["wap"][_wap];
_elink_obj = this.data["elink"][_wap_obj["elink"]];
_wiredlan_nd = SetupWizard.getDataNode("config_wiredlan");
if(_wap_obj["trusted"] == "trusted") {
_wap_obj["method"] = _wap_obj["trusted"];
}
_wap_obj["node"] = SetupWizard.setRowDataValue(-1,
"basiccfgs",
{
"elink_prof":_wap_obj["elink"],
"wap_prof":_wap,
"fwdmode":_wap_obj["fwdmode"],
"method":_wap_obj["method"],
"adminstate":_wap_obj["adminstate"],
"portspeed":_elink_obj["enet_speed"],
"portduplex":_elink_obj["enet_duplex"],
"portmode":_wap_obj["portmode"],
"native_vlan":_wap_obj["native_vlan"],
"trunkvlan":_wap_obj["trunkvlan"]
},
_wiredlan_nd,
nflag);
}
} catch(e) {
alert("WiredlanWz.set_basic_cfg() :: "+e);
}
}
this.set_port_cfg = function(nflag) {
var _aaa = "", _aaa_obj = null, _initrole = "", _cp_obj = null, _role_assign_nd = null;
var _wiredlan_nd = null, _cp = null, _srvgrp = null, _cp_nd = null, _defrole = "", tmp=null;
try {
_wiredlan_nd = SetupWizard.getDataNode("config_wiredlan");
for(_aaa in this.data["aaa"]) {
if(!_aaa || _aaa.length == 0) continue;
_aaa_obj = this.data["aaa"][_aaa];
_initrole = _aaa_obj["pre_authroleint"];
_aaa_obj["node"] = SetupWizard.setRowDataValue(-1,
"portcfgs",
{
"aaa_prof":_aaa,
"dot1x_prof":_aaa_obj["dot1x_prof"],
"dot1x_srvgrp":_aaa_obj["dot1x_srvgrp"],
"mac_prof":_aaa_obj["mac_prof"],
"mac_srvgrp":_aaa_obj["mac_srvgrp"]
},
_wiredlan_nd,
nflag);
_role_assign_nd = SetupWizard.getDataNode("role_assignment", _aaa_obj["node"]);
this.writeOldAuthSrvCode(_aaa_obj, nflag);
tmp = this.getSrvGrp(_aaa_obj, _initrole);
if(tmp["flag"] == true) {
_srvgrp = tmp["srvgrp"];
_defrole = tmp["defrole"];
this.writeAuthSrvToDataModel(_srvgrp, _aaa_obj["node"], nflag);
SetupWizard.setDataValue("method", tmp["type"], _aaa_obj["node"], nflag);
if(SetupWizard.currentGroup == _aaa_obj.apgroup)
SetupWizard.setSelectedMethod = _aaa_obj.node;
Util.setAuthsrvCode( _aaa_obj["node"], nflag);
if (tmp["type"]=="captive-portal") {
var cpprof   = this.retrieveCPbyUserRole(_initrole);
if(cpprof != null) {
_cp_nd = SetupWizard.getDataNode("captive_portal", _aaa_obj["node"]);
SetupWizard.setDataValue("cp_prof", cpprof["cpprof"]["name"], _aaa_obj["node"], nflag);
SetupWizard.setDataValue("cp_srvgrp", cpprof["cpprof"]["srvgrp"], _aaa_obj["node"], nflag);
CommandBuilder.setProfileName(cpprof["cpprof"]["name"]);
CommandBuilder.setProfileName(cpprof["cpprof"]["srvgrp"]);
this.writeCpToDataModel(_cp_nd, cpprof, _role_assign_nd, nflag);
}
}
SetupWizard.setDataValue("pre_authroleint", _initrole, _aaa_obj["node"], nflag);
SetupWizard.setDataValue("default_role", _defrole, _aaa_obj["node"], nflag);
this.writeSrvRulesToDataModel(_srvgrp, _role_assign_nd, nflag);
}
}
} catch(e) {
alert("WiredlanWz.set_port_cfg() :: "+e);
}
}
this.wire_aaa_conform = function(){
var msg = "Same aaa profile refered by more than one AP group";
var key=""; var ports=new Array();
for (key in  this.data["aaa"]){
var valid=true;
var grpfound="";
if(this.data["aaa"][key]["reference"].length > 1){
for(var i= 0; i < this.data["aaa"][key]["reference"].length ; i++){
var index = (this.data["aaa"][key]["reference"][i][0].split(':'));
var refapgrp = (this.data["aaa"][key]["reference"][i][1].split(':'));
if (valid) {
if (grpfound!="" && grpfound!=refapgrp[1]) {
valid=false;
} else {
grpfound=refapgrp[1];
ports.push(index[0]);
}
}
this.data["conform_check"][refapgrp[1]][index[0]]["value"] =valid;
this.data["conform_check"][refapgrp[1]][index[0]]["reason"] = (valid)?"":msg;
}
if (!valid) {
for (var i=0; i<ports.length; i++) {
this.data["conform_check"][grpfound][ports[i]]["value"] =valid;
this.data["conform_check"][grpfound][ports[i]]["reason"] = msg;
}
}
}
}
}
this.wire_conform_check = function(){
var ports = this.data["ports"][SetupWizard.currentGroup];
if(typeof(ports)!="undefined"){
for(var i=1;i<ports.length;i++){
var msg="";
var basiccfg = this.data["wap"][ports[i]["secure_access_prof"]];
var fwdmode = SetupWizard.getDataValue("fwdmode",basiccfg.node);
var method = SetupWizard.getDataValue("method",basiccfg.node);
if((fwdmode=="bridge" || fwdmode=="split-tunnel") && (method=="static") && (ports[i]["wired_aaa_prof"]=="N/A" || ports[i]["wired_aaa_prof"]=="" )){
msg = "Not supported settings: ";
msg += "&nbsp;&nbsp;&nbsp;" + fwdmode + " forwarding mode, ";
msg += "&nbsp;&nbsp;&nbsp;no AAA profile ";
if(this.data["conform_check"][SetupWizard.currentGroup][i]["value"] == true){
this.data["conform_check"][SetupWizard.currentGroup][i]["value"] = false;
this.data["conform_check"][SetupWizard.currentGroup][i]["reason"] = msg;
}
msg="";
}
var aaa_obj = this.data["aaa"][ports[i]["wired_aaa_prof"]];
if(typeof(aaa_obj) != "undefined"){
var initrole = aaa_obj["pre_authroleint"];
var tmp = this.getSrvGrp(aaa_obj, initrole);
if(fwdmode=="bridge" && method=="user-auth"){
msg = "Not supported settings: ";
if(fwdmode)
msg += "&nbsp;&nbsp;&nbsp; " + fwdmode + " forwarding mode, ";
if(tmp["type"])
msg += "&nbsp;&nbsp;&nbsp; user authentication " + tmp["type"];
if(this.data["conform_check"][SetupWizard.currentGroup][i]["value"] == true){
this.data["conform_check"][SetupWizard.currentGroup][i]["value"] = false;
this.data["conform_check"][SetupWizard.currentGroup][i]["reason"] = msg;
}
msg = "";
}
if(tmp["srvgrp"]){
var srvgrp = tmp["srvgrp"]["assoc"];
var isNotSerType = "";
var authserver = "";
for(j=0;j<srvgrp.length;j++){
if(srvgrp[j].type=="Internal"){
authserver = srvgrp[j].type;
break;
}
}
}
var cp_obj = this.retrieveCPbyUserRole(initrole);
var isMultProf = false;
if(aaa_obj["dot1x_prof"] != "" && aaa_obj["mac_prof"] != "" && cp_obj["flag"] == true) {
isMultProf = true;
} else if(aaa_obj["dot1x_prof"] != "" && aaa_obj["mac_prof"] != "") {
isMultProf = true;
} else if(aaa_obj["dot1x_prof"] != "" && cp_obj["flag"] == true) {
isMultProf = true;
} else if(aaa_obj["mac_prof"] != "" && cp_obj["flag"] == true) {
isMultProf = true;
}
if(isMultProf){
msg = "Not supported settings:&nbsp;&nbsp;Multiple authentication methods";
if(this.data["conform_check"][SetupWizard.currentGroup][i]["value"] == true){
this.data["conform_check"][SetupWizard.currentGroup][i]["value"] = false;
this.data["conform_check"][SetupWizard.currentGroup][i]["reason"] = msg;
}
msg = "";
}
if(ports[i]["trusted"] == "trusted" && tmp["type"] == "mac"){
msg = "Not supported settings:&nbsp;&nbsp;Trusted setting is enabled in Wired AP profile, MAC authentication";
if(this.data["conform_check"][SetupWizard.currentGroup][i]["value"] == true){
this.data["conform_check"][SetupWizard.currentGroup][i]["value"] = false;
this.data["conform_check"][SetupWizard.currentGroup][i]["reason"] = msg;
}
msg = "";
}
if(ports[i]["enet_speed"]=="auto" && ports[i]["enet_duplex"]!="auto"){
msg = "Not supported settings:&nbsp;&nbsp;Speed is auto, duplex is not auto";
if(this.data["conform_check"][SetupWizard.currentGroup][i]["value"] == true){
this.data["conform_check"][SetupWizard.currentGroup][i]["value"] = false;
this.data["conform_check"][SetupWizard.currentGroup][i]["reason"] = msg;
}
msg = "";
}else if(ports[i]["enet_speed"]!="auto" && ports[i]["enet_duplex"]=="auto"){
msg = "Not supported settings:&nbsp;&nbsp;Speed is not auto, duplex is auto";
if(this.data["conform_check"][SetupWizard.currentGroup][i]["value"] == true){
this.data["conform_check"][SetupWizard.currentGroup][i]["value"] = false;
this.data["conform_check"][SetupWizard.currentGroup][i]["reason"] = msg;
}
msg = "";
}
}
}
}
}
this.isConforming = function() {
this.wire_aaa_conform();
this.wire_conform_check();
var port_conform= this.data["conform_check"][SetupWizard.currentGroup];
var conform_result= new Array();
if(!port_conform){
conform_result =[
{"value":true,"reason":""},
{"value":true,"reason":""},
{"value":true,"reason":""},
{"value":true,"reason":""},
{"value":true,"reason":""},
];
}else{
for(var i =0 ; i < port_conform.length ; i++){
conform_result[i] ={"value":port_conform[i]["value"],"reason":port_conform[i]["reason"]};
}
}
return conform_result
}
this.update = function() {
if(isfactoryDefault) return;
var nflag = false;
if(this.init == null) {
this.build_data();
this.set_basic_cfg(nflag);
this.set_port_cfg(nflag);
this.set_profiles_link(nflag);
}
return;
}
}
WiredLanConfCheck.prototype = new conformance_check;
var WiredLanWz = new WiredLanConfCheck();
function RandomStr() {
this.charCol = new Array();
this.init = function() {
var numbId = 48;
var numeId = 57;
var charbId = 97;
var chareId = 122;
var charCollection = new Array();
var numCollection = new Array();
for(var i=numbId; i<= numeId; i++)
numCollection = numCollection.concat(String.fromCharCode(i));
for(i=charbId; i<= chareId; i++)
charCollection = charCollection.concat(String.fromCharCode(i));
return new Array(charCollection, numCollection);
}
this.generate = function(maximum, type) {
var index = 0;
var max = (maximum == null) ? 7 : maximum;
if(type && type == "num") index = 1;
if(this.charCol.length == 0) this.charCol = this.init();
var random = "";
for(var i=0; i<max; i++) {
var id = Math.floor(Math.random()*this.charCol[index].length);
random += this.charCol[index][id];
}
return random;
}
this.genProfileIdStr = function(max, type) {
var RAND_NUM = 2;
var profname = "";
profname = this.generate((max-RAND_NUM));
profname += this.generate(RAND_NUM, "num");
return profname;
}
}
function wzWiredlanFlow(){
this.NOT_REQUIRED = 0;
this.REQUIRED     = 1;
this.USER_INPUT   = 2;
this.C_ENABLED    = 3;
this.C_DISABLED   = 4;
this.FINISH = 5;
this.wlan = SetupWizard.cfgnode;
this.authmeth = "";
this.getCpReq = function(){
if(this.authmeth == "") {
var node =  SetupWizard.portcdgnode;
this.authmeth = SetupWizard.getDataValue("method",node);
}
switch(this.authmeth){
case "dot1x":
case "mac":
return new Array(this.NOT_REQUIRED, this.C_DISABLED);
case "captive-portal":
return new Array(this.REQUIRED, this.C_DISABLED);
default:
return new Array(this.USER_INPUT, this.C_ENABLED);
}
}
this.getAsReq = function(){
var basiccfgs = SetupWizard.basiccfgnode;
var accessctrl = SetupWizard.getDataNode("accessctrl", basiccfgs);
var accmethod = SetupWizard.getDataValue("method", accessctrl);
switch (accmethod){
case "static":
case "trusted":
return this.NOT_REQUIRED;
case "user-auth":
return this.REQUIRED;
default:
return this.REQUIRED;
}
}
this.getRoleReq = function(){
var basiccfgs = SetupWizard.basiccfgnode;
var accessctrl = SetupWizard.getDataNode("accessctrl", basiccfgs);
var accmethod = SetupWizard.getDataValue("method", accessctrl);
var node = SetupWizard.basiccfgnode;
var fwdmodeval = SetupWizard.getDataValue("fwdmode", node);
if(accmethod == "trusted" && fwdmodeval == "tunnel")
return this.NOT_REQUIRED;
else
return this.REQUIRED;
}
}
WiredlanFlow = new wzWiredlanFlow();
function wlanFlow() {
this.cpReq = false;
this.asReq = false;
this.wlan  = null;
this.internalguest = null;
this.secLvl = null;
this.authType = null;
this.cp_enabled = null;
this.FWD_BRIDGE = 0;
this.vlan="";
this.apgrp="";
this.NOT_REQUIRED = 0;
this.REQUIRED     = 1;
this.USER_INPUT   = 2;
this.C_ENABLED    = 3;
this.C_DISABLED   = 4;
this.init = function(isAuthServer, in_wlan) {
var fwdmodend;
this.wiredtab = SetupWizard.titletabId['config_wiredlan'] == SetupWizard.currTaskID;
if(this.wiredtab == true){
if (SetupWizard.subtaskTagname.tagName=="wired_captiveportal")
this.wlan = SetupWizard.portcdgnode;
else
this.wlan = SetupWizard.cfgnode;
this.authmeth = SetupWizard.getDataValue("method", this.wlan);
}
else{
this.wlan = (in_wlan) ? in_wlan : SetupWizard.getRowData(SetupWizard.currRowIndex, "wlans");
var branchNode = SetupWizard.getDataNode("internal_guest", this.wlan);
this.internalguest = SetupWizard.getDataValue("type", branchNode);
var node = SetupWizard.getDataNode(this.internalguest, this.wlan);
this.secLvl = SetupWizard.getDataValue("security_level", node);
this.authType = SetupWizard.getDataValue("authentication", this.wlan);
}
var rtwlansnd = SetupWizard.getDataNode("config_wlan");
var tbl=rtwlansnd.getElementsByTagName("wlans")[0];
var idx =SetupWizard.currRowIndex;
if(SetupWizard.titletabId['config_wiredlan'] == SetupWizard.currTaskID){
var node = SetupWizard.basiccfgnode;
fwdmodend = SetupWizard.getDataNode("fwdmode", node);
}else{
var rtwlansnd = SetupWizard.getDataNode("config_wlan");
var tbl=rtwlansnd.getElementsByTagName("wlans")[0];
var idx =SetupWizard.currRowIndex;
if (tbl !=null || idx < WebUtil.getChildNodes(tbl).length)
this.wlansnd=WebUtil.getChildNodes(tbl)[idx];
fwdmodend = SetupWizard.getDataNode("fwdmode", this.wlansnd);
}
this.fwdmodeval="";
if(fwdmodend.hasChildNodes())
this.fwdmodeval = fwdmodend.firstChild.nodeValue
if(isAuthServer) {
var cpnode = SetupWizard.getDataNode("captive_portal", this.wlan);
this.cp_enabled = eval(SetupWizard.getDataValue("enable", cpnode));
}
}
this.getCpReq = function(in_wlan) {
this.init(false, in_wlan);
var secAuth = this.secLvl+"_"+this.authType;
if (this.fwdmodeval && this.fwdmodeval == 'bridge'){
return new Array(this.NOT_REQUIRED, this.C_DISABLED,this.FWD_BRIDGE);
} else if(this.internalguest == "internal") {
switch(secAuth) {
case "level3_wpa2":
case "level3_wpa":
case "level1_dynamic-wep":
return new Array(this.NOT_REQUIRED, this.C_DISABLED);
break;
case "level2_wpa2-psk":
case "level2_wpa-psk":
case "level1_static-wep":
default:
return new Array(this.USER_INPUT, this.C_ENABLED);
break;
}
}
else {
switch(this.secLvl) {
case "level3":
case "level2":
case "level1":
return new Array(this.REQUIRED, this.C_DISABLED);
break;
case "level0":
default:
return new Array(this.NOT_REQUIRED, this.C_DISABLED);
break;
}
}
}
this.getAsReq = function(in_wlan) {
this.init(true, in_wlan);
var secAuth = this.secLvl+"_"+this.authType;
if(this.internalguest == "internal") {
switch(secAuth) {
case "level3_wpa2":
case "level3_wpa":
case "level1_dynamic-wep":
return this.REQUIRED;
break;
case "level2_wpa2-psk":
case "level2_wpa-psk":
case "level1_static-wep":
default:
return this.USER_INPUT;
break;
}
} else {
switch(this.secLvl) {
case "level3":
return this.REQUIRED;
break;
case "level2":
case "level1":
case "level0":
return this.NOT_REQUIRED;
break;
}
}
}
}
var wzWlanFlow = new wlanFlow();
function CustomDataSource()
{
this.lastGeneratedId = 0;
this.data = new Array();
this.flags = new Array();
this.columnheaders = new Array()
this.columnkeys = new Array();
this.init = function()
{
for (var i=0; i<this.flags.length; i++) {
this.flags[i]=0;
}
}
this.getFlags = function() {
return this.flags;
}
this.getColumnKeys = function() {
return this.columnkeys;
}
this.getNewId = function()
{
return ++this.lastGeneratedId;
}
this.getData = function()
{
return this.data;
}
this.removeRow = function(rowId)
{
for(var index=0;index<this.data.length; index++)
{
if(this.data[index].id==rowId)
{
this.data.splice(index,1);
break;
}
}
this.flags[index]=3;
}
this.getRowIndex = function(rowId)
{
for(var index=0;index<this.data.length; index++)
{
if(this.data[index].id==rowId)
{
return index;
}
}
return -1;
}
this.moveRowDown = function (selectedId) {
for(var i=0; i<this.data.length; i++) {
if (this.data[i].id==selectedId) {
if ((i+1)<this.data.length) {
var nextrow=this.data[i+1];
this.data[i+1]=this.data[i];
this.data[i+1].id=nextrow.id;
this.data[i] = nextrow;
this.data[i].id = selectedId;
nextrow = this.flags[i+1];
this.flags[i+1]=this.flags[i];
this.flags[i] = nextrow;
if (this.flags[i]==0)
this.flags[i]=2;
if (this.flags[i+1]==0)
this.flags[i+1]=2;
return true;
}
}
}
return false;
}
this.moveRowUp = function (selectedId) {
var prevrow = null;
for(var i=0; i<this.data.length; i++) {
if (this.data[i].id==selectedId) {
if (prevrow==null)
return false;
else {
this.data[i-1]=this.data[i];
this.data[i-1].id=prevrow.id;
this.data[i] = prevrow;
this.data[i].id = selectedId;
prevrow = this.flags[i-1];
this.flags[i-1]=this.flags[i];
this.flags[i] = prevrow;
if (this.flags[i-1]==0)
this.flags[i-1]=2;
if (this.flags[i]==0)
this.flags[i]=2;
return true;
}
}
prevrow = this.data[i];
}
return false;
}
this.addRowItem = function(arr)
{
arr.id = this.getNewId()
this.data[this.data.length]=arr;
this.flags[this.data.length-1]=1;
}
this.updateRow = function(rowId, arr)
{
for(var index=0;index<this.data.length; index++)
{
if(this.data[index].id==rowId)
{
for(var index1=0; index1<this.data[index].length; index1++)
{
this.data[index][index1] = arr[index1];
}
break;
}
}
if (this.flags[index]==0)
this.flags[index]=2;
}
}
function cVlanSel(name, rtype, vlantag) {
this.name = name;
this.items = null;
this.scmd =  null;
this.typecol = "Type";
this.rtype = rtype;
this.ccmd = "";
this.single = false;
this.isAll = true;
this.vlantag = vlantag;
this.init = function() {
if(this.items != null) return;
this.items = new Array();
var nvp=null, keys="", i=0;
if(!this.vlantag) {
this.vlantag = "vlans";
}
var UpdatedVlanRow_util = SetupWizard.getUpdatedVlanRow();
for(var g=0;g<UpdatedVlanRow_util.length;g++){
nvp = SetupWizard.syncVlanData(g,UpdatedVlanRow_util)
for(keys in nvp) {
if(keys == "vlan_id")
this.items[this.items.length] = nvp[keys];
}
}
}
}
cVlanSel.prototype = new VlanSelection();
function cRoleSel(name, rtype) {
this.name = name;
this.items = null;
this.scmd = null;
this.typecol = "Type";
this.rtype = rtype;
this.ccmd = "";
this.deflt = null;
this.inc_flag = false;
this.inc_list = new Array();
this.excl_flag = false;
this.excl_list = new Array();
this.init = function() {
this.items = new Array();
var nvp=null, keys="", i=0;
var wlan = SetupWizard.getRowData(SetupWizard.currRowIndex, "wlans");
while(nvp = SetupWizard.getRowData(i++, "roles")) {
var flagAttr = null;
if(nvp.attributes.length > 0)
flagAttr = nvp.getAttribute("flag");
if(flagAttr && flagAttr == "delete") continue;
var strType= (nvp.childNodes[1].hasChildNodes()) ? nvp.childNodes[1].firstChild.nodeValue : "";
if(strType.match("not editable"))
continue;
var childnodes = WebUtil.getChildNodes(nvp);
for(var ci=0; ci<childnodes.length; ci++) {
if(childnodes[ci].tagName == "role_name") {
var crolename = childnodes[ci].firstChild.nodeValue;
if(this.inc_flag) {
if(this.isIn_inc_list(crolename))
this.items[this.items.length] = crolename;
} else if(this.excl_flag) {
if(!this.isIn_excl_list(crolename))
this.items[this.items.length] = crolename;
} else {
this.items[this.items.length] = crolename;
}
}
}
}
}
this.isIn_inc_list = function(rname) {
for(var i=0; i<this.inc_list.length; i++) {
if(this.inc_list[i] == rname) return true;
}
return false;
}
this.isIn_excl_list = function(rname) {
for(var i=0; i<this.excl_list.length; i++) {
if(this.excl_list[i] == rname) return true;
}
return false;
}
}
cRoleSel.prototype = new RoleSelection();
function wtableEventHandler (name) {
this.name = name;
this.handlerObj = new Array();
this.header = new Array();
this.colfunc = new Array();
this.coltype = new Array();
this.rowIndex=-1;
this.editColor="#0483c6";
this.inlineMode=true;
this.inlineEdit=true;
this.clearColumnHandler = function () {
this.header.length=0;
this.coltype.length=0;
this.colfunc.length=0;
}
this.addColumnHandler = function (header, colType, colsr) {
this.header.push(header);
this.coltype.push(colType);
this.colfunc.push(colsr);
}
this.addNewRow = function( id ) {
Util.git=new Array();
var tbladp = null;
if (SetupWizard.currPanelFunc.tbladps)
tbladp = SetupWizard.currPanelFunc.tbladps[id];
if (tbladp==null)
tbladp = SetupWizard.currPanelFunc.tbladp;
if (tbladp.newMode==false)
tbladp.isDisable=true;
var iHandler = this.handlerObj[id];
var rowdiv = document.createElement("TR");
for( var newIndex = 0; newIndex < iHandler.header.length; newIndex++ ) {
var ocell = document.createElement("TD");
if(iHandler.headerWidth) {
ocell.width = (iHandler.headerWidth[newIndex])+"px";
} else {
ocell.width = (100/iHandler.header.length) + "%";
}
ocell.style.textIndent='0px';
var iHTML = "";
if ( !iHandler.addable[newIndex] )
iHTML += '&nbsp;';
else {
var blurObj = "Util.blurTableColumn(\"" + id + "_hdr_" + newIndex + "\")";
switch  (this.coltype[newIndex]) {
case "Text":
var txtname = "txt_"+iHandler.id+"_"+WebUtil.rSpace( iHandler.header[newIndex] );
iHTML += "<input type='text' class='tableInput' name='"+txtname+"' onblur='" + blurObj + "' onfocus='Util.hlightTableColumn(\"" + id + "_hdr_" + newIndex + "\")' />";
break;
case "AuthServ":
var txtname = "txt_"+iHandler.id+"_"+WebUtil.rSpace( iHandler.header[newIndex] );
iHTML += "<input type='text' name='"+txtname+"' onblur='" + blurObj + "' onfocus='Util.hlightTableColumn(\"" + id + "_hdr_" + newIndex + "\");this.select()'+ />";
break;
case "PopUp":
case "passwdPopUp":
var txtname = "txt_"+iHandler.id+"_"+WebUtil.rSpace( iHandler.header[newIndex] );
var funcObj = "Util.hlightTableColumn(\"" + id + "_hdr_" + newIndex + "\");Util.ShowPMessage(\""+this.colfunc[newIndex]+"\","+newIndex+")";
iHTML += "<input class = 'popuptextval tablePopapTextVal' type='";
iHTML += (this.coltype[newIndex] == "passwdPopUp" ? "password" : "button");
iHTML += "' name='"+txtname+"' readonly onblur='" + blurObj + "' onfocus='"+funcObj+"' />";
break;
case "ReadOnly":
iHTML += '&nbsp;';
break;
case "Checkbox":
var txtname = "txt_"+iHandler.id+"_"+WebUtil.rSpace( iHandler.header[newIndex] );
iHTML += "<div style='width: 100%;text-align: center;'><input type='checkbox' class='tableCheckBox' name='"+txtname+"' ";
if(this.colfunc[newIndex] != null)
iHTML += "onClick=\""+this.colfunc[newIndex]+"('"+txtname+"')\"";
iHTML += " onblur='" + blurObj + "' onfocus='Util.hlightTableColumn(\"" + id + "_hdr_" + newIndex + "\")' /></div>";
break;
}
}
ocell.innerHTML = iHTML;
rowdiv.appendChild(ocell);
}
rowdiv.style.backgroundColor=this.editColor;
var RowID = "rownum_" + document.getElementById(id).rows.length;
rowdiv.id = RowID;
document.getElementById(id).firstChild.appendChild(rowdiv);
}
this.modifyNewRow = function( id, index ) {
Util.HideToolTip();
if(index < 0) {
return;
}
var tbladp = null;
if (SetupWizard.currPanelFunc.tbladps)
tbladp = SetupWizard.currPanelFunc.tbladps[id];
if (tbladp==null)
tbladp = SetupWizard.currPanelFunc.tbladp;
if (tbladp.newMode==false)
tbladp.isDisable=true;
this.rowIndex = index;
var vm = document.getElementById( (id+"_div") );
vm.style.display="none";
rowdiv = document.getElementById(id).childNodes[0].rows[index];
if(!rowdiv) {
return;
}
while (rowdiv.firstChild) {
rowdiv.removeChild(rowdiv.firstChild);
}
Util.git=new Array();
var iHandler = this.handlerObj[id];
var row = iHandler.parent.dataArr[index];;
for( var newIndex = 0; newIndex < iHandler.header.length; newIndex++ ) {
var iHTML = "";
var val = row[iHandler.header[newIndex]];
var ocell = document.createElement("TD");
var headercell = document.getElementById(id + "_hdr_" + newIndex );
ocell.width = headercell.offsetWidth+"px";
ocell.style.textIndent='0px';
if ( !iHandler.addable[newIndex] )
iHTML += '&nbsp;';
else {
var blurObj = "Util.blurTableColumn(\"" + id + "_hdr_" + newIndex + "\")";
var focusObj = "Util.hlightTableColumn(\"" + id + "_hdr_" + newIndex + "\")";
switch  (this.coltype[newIndex]) {
case "Text":
var txtname = "txt_"+iHandler.id+"_"+WebUtil.rSpace( iHandler.header[newIndex] );
iHTML += "<input type='text' class='tableInput' name='"+txtname+"' value='"+val+"' onblur='" + blurObj + "' onfocus='Util.hlightTableColumn(\"" + id + "_hdr_" + newIndex + "\")'/>";
break;
case "Select":
var sVlanSel =  null;
if(isfactoryDefault) {
sVlanSel = new cVlanSel("nVlan");
} else {
sVlanSel = new VlanSelection("nVlan");
}
sVlanSel.init();
var txtname = "txt_"+iHandler.id+"_"+WebUtil.rSpace( iHandler.header[newIndex] );
iHTML += "<select style='width:80%;margin-left: -1px;' name='"+txtname+"' value='"+val+"' onblur='" + blurObj + "' onfocus='Util.hlightTableColumn(\"" + id + "_hdr_" + newIndex + "\")'/>";
iHTML += "<option value=''>--</option>";
for(var i=0; i<sVlanSel.items.length; i++)
{
var sel_val = (sVlanSel.items[i] == val) ? " selected" : "";
iHTML += "<option value='"+sVlanSel.items[i]+"'"+sel_val+">"+sVlanSel.items[i]+"</option>";
}
iHTML += "</select>";
break;
case "AuthServ":
var txtname = "txt_"+iHandler.id+"_"+WebUtil.rSpace( iHandler.header[newIndex] );
iHTML += "<input type='text' class='tableInput' name='"+txtname+"' value='"+val+"' readonly onblur='" + blurObj + "' onfocus='Util.hlightTableColumn(\"" + id + "_hdr_" + newIndex + "\");this.select()'/>";
break;
case "PopUp":
case "passwdPopUp":
var txtname = "txt_"+iHandler.id+"_"+WebUtil.rSpace( iHandler.header[newIndex] );
var funcObj = "Util.hlightTableColumn(\"" + id + "_hdr_" + newIndex + "\");Util.ShowPMessage(\"" + this.colfunc[newIndex]+"\","+newIndex+")";
iHTML += "<input class = 'popuptextval tablePopapTextVal' type='";
iHTML += (this.coltype[newIndex] == "passwdPopUp" ? "password" : "button");
iHTML += "' name='"+txtname+"' readonly onclick='"+funcObj+"' onblur='" + blurObj + "'value='"+val+"'/>";
break;
case "Checkbox":
var txtname = "txt_"+iHandler.id+"_"+WebUtil.rSpace( iHandler.header[newIndex] );
var checkStr = (val.length && val != "&nbsp;" && val != ' ') ? "checked" : "";
iHTML += "<div style='width: 100%;text-align: center;'><input type='checkbox'  class='tableCheckBox' name='"+txtname+"' ";
if(this.colfunc[newIndex] != null)
iHTML += "onClick=\""+this.colfunc[newIndex]+"('"+txtname+"')\"";
iHTML += checkStr+ " onblur='" + blurObj + "' onfocus='Util.hlightTableColumn(\"" + id + "_hdr_" + newIndex + "\")' /></div>";
break;
case "ReadOnly":
var txtname = "txt_"+iHandler.id+"_"+WebUtil.rSpace( iHandler.header[newIndex] );
iHTML += "<input type='text' class='tableInput' name='"+txtname+"' value='"+val+"' readonly/>";
break;
}
}
ocell.innerHTML = iHTML;
rowdiv.appendChild(ocell);
rowdiv.style.backgroundColor=this.editColor;
}
}
this.postAddNewRow = function(txtFieldName, divId, op) {
for (var i=0; i<this.header.length; i++) {
if (this.coltype[i]=="PopUp" || this.coltype[i] == "passwdPopUp" || this.coltype[i] == "AuthServ") {
var txtname = "txt_"+divId+"_"+WebUtil.rSpace(this.header[i] );
Util.git[i] = document.getElementsByName(txtname)[0];
} else if(this.coltype[i]=="Checkbox" && this.colfunc[i] != null) {
var txtname = "txt_"+divId+"_"+WebUtil.rSpace(this.header[i] );
eval(this.colfunc[i]+"('"+txtname+"')");
}
}
if (op != "add") {
this.displayInline(divId);
} else {
this.displayInline(divId, true);
}
var txtFname = document.getElementsByName(txtFieldName)[0];
if(txtFname)
txtFname.select();
}
this.cancelNewRow = function (id) {
var tbladp = null;
if (SetupWizard.currPanelFunc.tbladps) {
tbladp = SetupWizard.currPanelFunc.tbladps[id];
}
if (tbladp==null) {
tbladp = SetupWizard.currPanelFunc.tbladp;
}
var tbldiv = document.getElementById(id);
tbladp.tblObj.showTableData(tbldiv.parentNode);
this.rowIndex = -1;
var row = tbladp.getSelectedIndex();
tbladp.init();
if (!this.inlineEdit)
tbladp.setSelectedIndex(row);
if(this.cancelNewRowExtra) {
this.cancelNewRowExtra();
}
var iHTML = "";
if(this.handlerObj[id].handler['add'])
iHTML += "<input type='button' class='button' value='"+this.handlerObj[id].parent.btnArray[5]+"' onClick='onAddNewRow(\""+this.handlerObj[id].id+"\",\""+this.handlerObj[id].header[0]+"\","+this.name+")' />";
return iHTML;
}
this.onSelectRow = function (id, row) {
var vm = document.getElementById(id+"_btndiv");
if (vm) {
if (this.inlineEdit) {
this.showAllButtons(id, row);
} else {
vm.innerHTML = this.showAllButtons(id, row);
}
}
}
this.cancelUpdateRow = function (id) {
}
this.showAllButtons = function( id, row ) {
var iHandler = this.handlerObj[id];
var iHTML = "";
if (iHandler.handler['add']) {
iHTML += "<input type='button' class='button' value=' New ' onClick='onAddNewRow(\""+this.handlerObj[id].id+"\",\""+this.handlerObj[id].header[0]+"\","+this.name+")' />&nbsp;";
}
if (row>=0) {
if (iHandler.handler['modify']) {
if (this.inlineEdit) {
onModifyNewRow(this.handlerObj[id].id,this.handlerObj[id].header[0],this,row);
} else {
iHTML += "<input type='button' class='button' value=' Modify ' onClick='onModifyNewRow(\""+this.handlerObj[id].id+"\",\""+this.handlerObj[id].header[0]+"\","+this.name+","+row+")' />&nbsp;";
}
}
if (iHandler.handler['delete']) {
iHTML += "<input type='button' class='button' value=' Delete ' onClick='"+iHandler.handler['delete']+"()' />&nbsp;";
}
}
return iHTML;
}
this.displayEditButton = function(divId, isNew, index) {
var vm = document.getElementById(divId+"_btndiv");
var iHandler = this.handlerObj[divId];
if (vm) {
var iHandler = this.handlerObj[divId];
var iHTML = "";
if (isNew) {
iHTML += "<input type='button' class='button' value=' Add ' ";
iHTML += "onClick='";
iHTML += ( iHandler.handler['add'] != null ) ? iHandler.handler['add']+"()" : "";
iHTML += "' /> &nbsp; ";
iHTML += "<input type='button' class='button' value=' Cancel ' onClick='onCancelNewRow(\""+iHandler.id+"\","+this.name+")' />";
} else {
if (iHandler.handler['delete']) {
iHTML += "<input type='button' class='button' value='"+iHandler.parent.btnArray[4]+"' onClick='"+iHandler.handler['delete']+"()' />&nbsp;&nbsp;";
if(this.handlerObj.authServers){
iHTML +="<input type='button' id='moveruleup_but' class='button' value='&#9650' onclick='SetupWizard.currPanelFunc.onMoveRuleUp()'>&nbsp;&nbsp;";
iHTML +="<input type='button' id='moveruledn_but' class='button' value='&#9660' onclick='SetupWizard.currPanelFunc.onMoveRuleDn()'>&nbsp;&nbsp;";
}
}
iHTML += "<input type='button' class='button' value=' Update ' ";
iHTML += "onClick='";
iHTML += ( iHandler.handler['modify'] != null ) ? iHandler.handler['modify']+"("+index+")" : "";
iHTML += "' /> &nbsp; ";
iHTML += "<input type='button' class='button' value=' Cancel ' onClick='onCancelNewRow(\""+iHandler.id+"\","+this.name+")' />";
}
vm.innerHTML = iHTML;
vm.style.display="block";
if(this.handlerObj.authServers){
SetupWizard.currPanelFunc.enableMoveRuleButtons();
}
}
}
this.displayInline = function (divId, isNew) {
var row=null;
if (!isNew) {
var tbladp = null;
if ( SetupWizard.currPanelFunc.tbladps) {
tbladp = SetupWizard.currPanelFunc.tbladps[divId];
}
if (tbladp==null) {
tbladp = SetupWizard.currPanelFunc.tbladp;
}
var index = tbladp.getSelectedIndex();
row = document.getElementById(divId).childNodes[0].rows[index];
} else {
var tbl = document.getElementById(divId).childNodes[0];
if (tbl.rows.length>0) {
row = tbl.rows[tbl.rows.length-1];
} else {
row = tbl.parentNode.parentNode;
}
}
if (tbladp==null || tbladp.newMode==false)
this.displayEditButton(divId, isNew, index);
}
}
wtableEventHandler.prototype = new tableEventHandler;
var wtableEvtHandler = new wtableEventHandler("wtableEvtHandler");
