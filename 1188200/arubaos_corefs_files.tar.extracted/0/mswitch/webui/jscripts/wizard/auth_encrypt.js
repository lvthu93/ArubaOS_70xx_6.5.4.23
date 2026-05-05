function authencrypt(){
this.wlan = SetupWizard.getRowData(SetupWizard.currRowIndex, "wlans");
this.fips_mode = SetupWizard.getDataValue("en_fips_mode");
var internalguestNode = SetupWizard.getDataNode('internal_guest', this.wlan);
this.int_guest = SetupWizard.getDataValue("type", internalguestNode);
if(this.int_guest == "") this.int_guest = "internal";
if(this.fips_mode == "") this.fips_mode = "Disabled";
this.oldnvp = {};
this.img_src = new Array();
if(this.fips_mode == "Enabled" && this.int_guest == "internal") {
this.img_src = new Array("/images/auth-slider-FIPS-1.gif", "/images/auth-slider-FIPS-2.gif",
"", "/images/auth-slider-FIPS-3.gif");
} else {
this.img_src = new Array("/images/first_level.jpg", "/images/sec_level.jpg",
"/images/third_level.jpg", "/images/fourth_level.jpg");
}
this.init = function(){
var internal_guest = "";
SetupWizard.setMainHeader();
var  str =SetupWizard.getHeader();
str += "<div style='margin:0px'><table class='wizard-datatable' cellpadding=0 cellspacing=0><tbody>";
if(this.fips_mode == "Enabled") {
str += "<tr><td colspan='2' style='padding-bottom:6px;'>"+SetupWizard.getMenuValue("fips_additional_headerText")+"</td></tr>";
}
str +="<tr><td style='padding-bottom:6px;'><span class='summary'>More</span> </br><span class='summary'>Secure</span></span></td></tr> ";
str += "<tr class='wizard-labelcell'><td style='width:18px' valign='top'><div style='display:inline;width:7px; height:100%' >";
str += "<img id ='bar' src='";
str += this.img_src[0];
str += "' usemap ='#level' border =0></div></td>";
if(internalguestNode) {
if((this.internal_guest = SetupWizard.getDataValue("type", internalguestNode)) == "") {
this.internal_guest = "internal";
}
}
if (this.internal_guest == 'guest'){
str += "<td valign='top'>";
str += "<table class='wizard-datatable' cellpadding='0' cellspacing='0' width='575px'>";
str += "<tr><td class ='wizard-datatable-cell-doubleline'>Captive portal with authentication via credentials(username and password) provided by user.</td></tr>";
str += "<tr><td class ='wizard-datatable-cell-doubleline'>Captive Portal with email registration. User's email is required but not verified.</td></tr>";
str += "<tr><td class ='wizard-datatable-cell-singleline'>Captive Portal with no authentication or registration.</td></tr>";
str += "<tr><td class ='wizard-datatable-cell-singleline'>Direct access to Internet (no Captive Portal).</td></tr>";
str += "</table></td></tr>";
}else{
str += "<td valign='top'><table class='wizard-datatable' cellpadding='0' cellspacing='0' width='375px'>";
str += "<tr><td class ='wizard-datatable-cell-doubleline'>Strong encryption with 802.1x authentication.</td></tr>";
str += "<tr><td class ='wizard-datatable-cell-doubleline'>Strong encryption with shared-key authentication.</td></tr>";
if(this.fips_mode == "Disabled") {
str += "<tr><td class ='wizard-datatable-cell-singleline'>Weak encryption, with optional authentication.</td></tr>";
}
str += "<tr><td class ='wizard-datatable-cell-singleline'>Open - no authentication or encryption.</td></tr>";
str += "</table></td></tr>";
}
str +="<tr><td style='padding-top:2px;'><span class='summary'>Less </span></br><span class='summary'>Secure </span></td></tr>";
str += "</tbody></table></div>";
str += "<div id ='auth_encryption' style='margin-top:10px'>";
str +="</div>"
str += "<map id ='level'name='level'>";
str += "<area shape ='rect' coords ='0,0,22,30' onmousedown='SetupWizard.currPanelFunc.cursor(0)' >";
str += "<area shape ='rect' coords ='0,30,22,65' onmousedown='SetupWizard.currPanelFunc.cursor(1)'>";
str += "<area shape ='rect' coords ='0,65,22,105'onmousedown='SetupWizard.currPanelFunc.cursor("+((this.fips_mode == "Enabled" && this.int_guest == "internal") ? "3" : "2")+")'>";
if(this.fips_mode == "Disabled" || this.int_guest == "guest") {
str += "<area shape ='rect' coords ='0,105,22,140' onmousedown='SetupWizard.currPanelFunc.cursor(3)'>";
}
str += "</map> ";
var vm = SetupWizard.getMainPanel();
vm.innerHTML = str;
var authset = SetupWizard.getDataValue("authentication", this.wlan)
var internalNode = SetupWizard.getDataNode(this.internal_guest, this.wlan);
var securityLvl = SetupWizard.getDataValue("security_level", internalNode);
switch(securityLvl) {
case "level3":
default: this.cursor(0, authset); break;
case "level2": this.cursor(1, authset); break;
case "level1": this.cursor(2, authset); break;
case "level0": this.cursor(3, authset); break;
}
SetupWizard.focustext();
}
this.getlabel = function (type, lvl, val) {
var key = "";
if(type == "internal") {
if(lvl == "l3auth") lvl = "level3";
else if(lvl == "l2auth") lvl = "level2";
else if(lvl == "l1auth") lvl = "level1";
else if(!lvl.match("level")) lvl = "level0";
key = lvl+"_"+val;
switch(key) {
case "level3_wpa2": return "WPA-2 Enterprise"; break;
case "level3_wpa":  return "WPA Enterprise"; break;
case "level2_wpa2-psk": return "WPA-2 Personal"; break;
case "level2_wpa-psk": return "WPA Personal"; break;
case "level1_static-wep": return "Static WEP"; break;
case "level1_dynamic-wep": return "Dynamic WEP with 802.1x"; break;
default: return "Open System"; break;
}
} else {
return "Guest";
}
}
this.getLvlAuth = function(lvl, name, chkStr, onClickStr) {
var str = "", isChecked = "", nodeVal="";
var auth_fips_filter = (this.fips_mode == "Enabled") ? {"wpa":true, "wpa-psk":true} : new Array();
var lvlNodes = WebUtil.getChildNodes(SetupWizard.getDataSrcNode(lvl));
var n_lvlNodes = this.getFilteredDataOutput(lvlNodes, auth_fips_filter);
if(n_lvlNodes.length == 1) {
nodeVal = n_lvlNodes[0].firstChild.nodeValue;
str += "<table> <tr> <td> ";
str += "<label id='"+nodeVal+"' class='alignlabel'>";
str += "&nbsp;<input type='radio' class = 'radio' name='"+name+"' ";
if(onClickStr && onClickStr.length > 0)
str += "onClick='"+onClickStr+"()' ";
str += "checked style='display:none' />";
str += this.getlabel(this.internal_guest, lvl, nodeVal);
str += "</label>";
str += "</td> </tr> <table>";
} else {
str +="<table>";
for(var i=0; i<lvlNodes.length; i++) {
isChecked = "";
nodeVal = lvlNodes[i].firstChild.nodeValue;
if(chkStr)
isChecked = (chkStr == nodeVal) ? "checked" : "";
else
isChecked = (i == 0) ? "checked" : "";
str += "<tr> <td>";
str += "<label id='"+nodeVal+"' class='alignlabel'>";
str += "&nbsp;<input type='radio' class = 'radio' name='"+name+"' ";
if(onClickStr && onClickStr.length > 0)
str += "onClick='"+onClickStr+"()' ";
str += isChecked+" />";
str += this.getlabel(this.internal_guest, lvl, nodeVal);
str += "</label>";
str += "</td> </tr>";
if (isChecked)
this.oldnvp.authentication = this.oldnvp.authentication || nodeVal;
}
str += "</table>";
}
return str;
}
this.getEncryption = function(tagname, name, chkStr) {
var encrypt_fips_filter = (this.fips_mode == "Enabled") ? {"tkip":true, "aes_tkip":true} : new Array();
var hide_str = (this.fips_mode == "Enabled") ? "style='display:none'" : "";
var encryptionXml = WebUtil.getChildNodes(SetupWizard.getDataSrcNode(tagname));
var n_encryptionXml = this.getFilteredDataOutput(encryptionXml, encrypt_fips_filter);
var str = "";
if(n_encryptionXml.length == 1) {
var tmpValue = encryptionXml[0].firstChild.nodeValue;
str = "<select name='"+name+"' "+hide_str+" id='encrypt' onChange='SetupWizard.currPanelFunc.showTkipWarning();'>";
str += "<option value='"+tmpValue+"'";
str += isChecked+">"+tmpValue+"</option>";
str += "</select>";
str += "<label id='"+tmpValue+"' style='margin-left:8px;'>";
str += "<span class='alignlabel'>"+tmpValue+"</span></label>";
} else {
str = "<select name='"+name+"' id='encrypt' onChange='SetupWizard.currPanelFunc.showTkipWarning();'>";
for(var i=0;i<encryptionXml.length;i++){
var isChecked = "";
var tmpValue = encryptionXml[i].firstChild.nodeValue;
var dispVal  = (tmpValue == "aes_tkip") ? "aes,tkip" : tmpValue;
if(chkStr)
isChecked = (chkStr == tmpValue) ? " selected " : "";
else
isChecked = (i == 0) ? " selected " : "";
str += "<option value='"+tmpValue+"'";
str += isChecked+">"+dispVal+"</option>";
}
str += "</select>";
}
return str;
}
this.showTkipWarning = function(){
var elmTkip = document.getElementById('encrypt');
var selIndex = elmTkip.selectedIndex;
var elmValue = elmTkip.options[selIndex].value;
if(elmValue=="tkip"){
SetupWizard.openWarningPopup("TKIP has known security vulnerabilities and is not recommended");
$('#encrypt').position()
$('#warning_popup').css('top', $('#encrypt').position().top);
$('#warning_popup').css('left', $('#encrypt').position().left);
}else{
$('#msg_tip').html('');
}
return;
}
this.getFilteredDataOutput = function(old_d, filter_d) {
var __new_d = new Array();
for(var i=0; i<old_d.length; i++) {
if(filter_d[old_d[i].firstChild.nodeValue]) continue;
__new_d[__new_d.length] = old_d[i];
}
return __new_d;
}
this.cursor=function(pos, authStr)
{
SetupWizard.clearerrmsg(document.getElementById("errormsg"));
this.level = 0;
var auth_tag=SetupWizard.getDataNode("authentication_encryption", this.wlan);
var internal_guest = auth_tag.getElementsByTagName(this.internal_guest)[0];
var auth_encrypt = document.getElementById('auth_encryption');
var img = document.getElementById('bar');
img.src = this.img_src[pos];
var styleTop = '5px';
switch(pos){
case 0:
this.level =1;
if (this.internal_guest != 'guest'){
var selEncryptNode = internal_guest.getElementsByTagName("encryption")[0];
var selEncrypt = (selEncryptNode.hasChildNodes()) ? selEncryptNode.firstChild.nodeValue : "";
var str_level0 ="<table class='wizard-datatable' cellpadding=0 cellspacing=0><tbody>";
str_level0 += "<tr class='wizard-labelcell' height='30px'><td>Authentication:</td><td colspan=3 style='padding-top:"+styleTop+";'>";
str_level0 += this.getLvlAuth("l3auth", "wpa_enterprise", authStr);
str_level0 += "</td></tr>";
str_level0 += "<tr height='5px'> <td> </td></tr>";
str_level0 += "<tr class='wizard-labelcell' height='25px'><td><label class='alignlabel'>Encryption:</label></td><td>";
str_level0 += this.getEncryption("encryption", "encrypt", selEncrypt);
str_level0 += "</td><td width='5%'></td><td class='wizard-errorcell'><span id='msg_tip'></span></td></tr>";
str_level0 += "</tbody></table>";
auth_encrypt.innerHTML=str_level0;
SetupWizard.focustext();
}
break;
case 1:
this.level =2;
if (this.internal_guest != 'guest'){
var selEncryptNode = internal_guest.getElementsByTagName("encryption")[0];
var selEncrypt = (selEncryptNode.hasChildNodes()) ? selEncryptNode.firstChild.nodeValue : "";
var selPassNode = internal_guest.getElementsByTagName("passphrase")[0];
var selPass = (selPassNode.hasChildNodes()) ? selPassNode.firstChild.nodeValue : "";
var str_level1 = "<table class='wizard-datatable' cellpadding=0 cellspacing=0 width='50%'><tbody>";
str_level1 += "<tr class='wizard-labelcell' height='30px'><td>Authentication:</td><td style='padding-top:"+styleTop+";'>";
str_level1 += this.getLvlAuth("l2auth", "wpa_enterprise", authStr);
str_level1 += "</td></tr>";
str_level1 += "<tr height='5px'> <td> </td></tr>";
str_level1 += "<tr class='wizard-labelcell' height='25px'><td><label class='alignlabel'>Encryption:</label></td><td>";
str_level1 += this.getEncryption("encryption", "encrypt", selEncrypt);
str_level1 += "</td><td width='5%'></td><td class='wizard-errorcell'><span id='msg_tip'></span></td></tr>";
str_level1 += "<tr class='wizard-labelcell' height='25px' width=50%><td><label class='alignlabel'>Passphrase:</label></td><td width=100%><input type = 'password' value='"+selPass+"' id = 'passphrase'><label class='alignlabel'> &nbsp;8-63 characters </label></td></tr>";
str_level1 += "<tr class='wizard-labelcell' height='25px'><td><label class='alignlabel'>Retype Passphrase:</label></td><td><input type = 'password' value='"+selPass+"'  id = 're_passphrase'></td></tr>";
str_level1 += "</tbody></table>";
auth_encrypt.innerHTML=str_level1;
SetupWizard.focustext();
}
break;
case 2:
this.level =3;
if (this.internal_guest != 'guest') {
var str_level2 = "<table class='wizard-datatable' cellpadding=0 cellspacing =0  ><tbody>";
str_level2 += "<tr class='wizard-labelcell' height='30px'><td> Authentication:</td><td style='padding-top:"+styleTop+";'>";
str_level2 += this.getLvlAuth("l1auth", "wpa_enterprise", authStr, "SetupWizard.currPanelFunc.onChangel1Auth");
str_level2 += "</td></tr>";
str_level2 += "<tr height='5px'> <td> </td></tr>";
str_level2 += "<tr id='r0' class='wizard-labelcell' height='23px'><td><label class='alignlabel'>Tx Key:</label></td><td><select name = 'txkeySel' onchange = 'SetupWizard.currPanelFunc.onChangetxkey(this)'><option value='1'>1</option><option value='2'>2</option><option value='3'>3</option><option value='4'>4</option></select><td></tr>";
str_level2 += "<tr id='r1' class='wizard-labelcell' height='23px'><td width=5%><label class='alignlabel'>WEP Key Size:</label></td><td><select name = 'wepkeysizeSel' onchange = 'SetupWizard.currPanelFunc.changeHexSize()'><option value='64bit'>64-bit</option><option value='128bit'>128-Bit</option></select><td></tr>";
str_level2 += "<tr id='r2' class='wizard-labelcell' height='23px'><td><label class='alignlabel'>WEP Key:</label></td><td> <input type = 'password' value='' name = 'wepkey'>&nbsp;&nbsp;Enter <span id='hexsize'>10</span> Hex digits (0-9, a-f, A-F)</td></tr>";
str_level2 += "<tr id='r3' class='wizard-labelcell' height='23px'><td><label class='alignlabel'>Retype WEP Key:</label></td><td><input type = 'password' value='' name ='re_wepkey'></td></tr>";
str_level2 += "</tbody></table>";
auth_encrypt.innerHTML=str_level2;
this.onChangel1Auth();
this.setStaticWepValues(internal_guest);
SetupWizard.focustext();
}
break;
case 3:
this.level = 4;
auth_encrypt.innerHTML="";
SetupWizard.focustext();
break;
}
}
this.setStaticWepValues = function(n) {
var txkeyNode  = n.getElementsByTagName("txkey")[0];
var txkey = (txkeyNode.hasChildNodes())?txkeyNode.firstChild.nodeValue:"";
var wepkeyNode = n.getElementsByTagName("wepkey")[0];
var wepkey = (wepkeyNode.hasChildNodes())?wepkeyNode.firstChild.nodeValue:"";
var wepkeydiv = document.getElementsByName("wepkey")[0];
var rwepkeydiv = document.getElementsByName("re_wepkey")[0];
wepkeydiv.value = wepkey;
rwepkeydiv.value = wepkey;
this.oldnvp.wepkey = this.oldnvp.wepkey || wepkey;
this.oldnvp.txkey = this.oldnvp.txkey || txkey;
var txkeydiv = document.getElementsByName("txkeySel")[0];
for(var i=0; i<txkeydiv.options.length; i++) {
if(txkeydiv.options[i].value == txkey)
txkeydiv.options[i].selected = true;
}
var wepkeysizediv = document.getElementsByName("wepkeysizeSel")[0];
if(wepkey.length > 0 && wepkey.length == 26)
wepkeysizediv.options[1].selected = true;
else
wepkeysizediv.options[0].selected = true;
}
this.onChangel1Auth = function() {
SetupWizard.clearerrmsg(document.getElementById("errormsg"));
var vm = document.getElementsByName("wpa_enterprise");
var rArr = new Array("r0", "r1", "r2", "r3");
for(var i=0; i<rArr.length; i++) {
var dispStr = (vm[0].checked) ? "" : "none";
var dispDiv = document.getElementById(rArr[i]);
dispDiv.style.display = dispStr;
}
}
this.onChangetxkey = function(ctrl){
var auth_encrypt = SetupWizard.getDataNode("authentication_encryption", this.wlan);
var internalauth = SetupWizard.getDataNode("internal", auth_encrypt);
var levelnode = SetupWizard.getDataNode("level", internalauth);
var wepKey_node = SetupWizard.getDataValue("wepkey", levelnode);
var txkey_node = SetupWizard.getDataNode("txkey", levelnode).firstChild.nodeValue;
if(ctrl.value != txkey_node){
wepKey_node = "";
}
document.getElementsByName("wepkey")[0].value = wepKey_node;
document.getElementsByName("re_wepkey")[0].value = wepKey_node;
}
this.changeHexSize = function() {
SetupWizard.clearerrmsg(document.getElementById("errormsg"));
var encrypt = document.getElementsByName("wepkeysizeSel")[0];
var hexsize = document.getElementById('hexsize');
if (encrypt.selectedIndex == 0)
hexsize.innerHTML = '10';
else
hexsize.innerHTML = '26';
}
this.validate = function(){
if(!this.level)
this.level= 1;
switch(this.level){
case 1:
this.secure_level = "level3";
this.nvp=new Array();
if (this.internal_guest != 'guest'){
var encrypt = document.getElementsByName("encrypt")[0];
var l3auth = WebUtil.getChildNodes(SetupWizard.getDataSrcNode("l3auth"));
var selRadio = document.getElementsByName("wpa_enterprise");
if(selRadio[0].checked)
this.nvp["authentication"] = l3auth[0].firstChild.nodeValue;
else
this.nvp["authentication"] = l3auth[1].firstChild.nodeValue;
this.nvp ["encryption"] = encrypt.options[encrypt.selectedIndex].value;
}
break;
case 2:
this.secure_level= "level2";
if (this.internal_guest != 'guest'){
var pass = document.getElementById('passphrase');
var repass = document.getElementById('re_passphrase');
var max =SetupWizard.getMaxSize('passphrase');
var min =SetupWizard.getMinSize('passphrase');
if(pass.value == "" || pass.value.length < min || pass.value.length > max){
SetupWizard.errmsg("Passphrase should be at least "+ min +" characters or maximum "+max+" characters", pass);
pass.focus();
return false;
} else if(pass.value != repass.value){
SetupWizard.errmsg("Passphrase do not match", pass);
pass.focus();
return false;
} else if(WebUtil.checkInvalidPasswd(pass, true)) {
return false;
}
this.nvp = new Array();
var encrypt = document.getElementsByName("encrypt")[0];
var l2auth = WebUtil.getChildNodes(SetupWizard.getDataSrcNode("l2auth"));
var selRadio = document.getElementsByName("wpa_enterprise");
if(selRadio[0].checked)
this.nvp["authentication"] = l2auth[0].firstChild.nodeValue;
else
this.nvp["authentication"] = l2auth[1].firstChild.nodeValue;
this.nvp ["encryption"] = encrypt.options[encrypt.selectedIndex].value;
this.nvp["passphrase"] = pass.value;
}
break;
case 3:
this.secure_level = "level1"
this.nvp = new Array();
var secLvl = document.getElementsByName("wpa_enterprise");
var swDataSrc = WebUtil.getChildNodes(SetupWizard.getDataSrcNode("l1auth"));
if (this.internal_guest != 'guest'){
if(secLvl[0].checked) {
var wep = document.getElementsByName('wepkey')[0];
var max =SetupWizard.getMaxSize('wepkey');
var min =SetupWizard.getMinSize('wepkey');
var rewep = document.getElementsByName('re_wepkey')[0];
var encrypt = document.getElementsByName("wepkeysizeSel")[0];
if (encrypt.selectedIndex == 0)
var checkdigits = '10';
else
var checkdigits = '26';
if(wep.value == "" || wep.value.length < checkdigits || wep.value.length > checkdigits){
SetupWizard.errmsg("WEP Key should be "+ checkdigits+" digits", wep);
wep.focus();
return false;
} else if (wep.value != rewep.value){
SetupWizard.errmsg("WEP do not match", wep);
wep.focus();
return false;
} else if(!wep.value.match(new RegExp(/^[a-fA-F0-9]+$/))) {
SetupWizard.errmsg("Please provide a valid WEP key", wep);
wep.focus();
return false;
}
var txkey = document.getElementsByName("txkeySel")[0];
var weptxkey =  document.getElementsByName("wepkeysizeSel")[0];
var auth_encrypt = SetupWizard.getDataNode("authentication_encryption", this.wlan);
var internalauth = SetupWizard.getDataNode("internal", auth_encrypt);
var levelnode = SetupWizard.getDataNode("level", internalauth);
var wepkeynode = SetupWizard.getDataNode("wepkey", levelnode);
wepkeynode = wepkeynode.childNodes[0] ? wepkeynode.childNodes[0].nodeValue:"";
this.nvp["authentication"]= swDataSrc[0].firstChild.nodeValue;
this.nvp ["txkey"] = txkey.options[txkey.selectedIndex].value;
this.nvp ["wepkey"] = wep.value;
} else {
this.nvp["authentication"] = swDataSrc[1].firstChild.nodeValue;
}
}
break;
case 4:
this.secure_level = "level0"
this.nvp = new Array();
this.nvp ["encryption"] = "opensystem";
break;
}
return true;
}
this.setNavigation = function() {
var cpReqCode = wzWlanFlow.getCpReq();
if(cpReqCode[0] == wzWlanFlow.NOT_REQUIRED) {
SetupWizard.wlan["Authentication and Encryption"] = this.summary();
SetupWizard.wlan["Captive Portal"] = "Disabled";
SetupWizard.currSubtaskID++;
}
}
this.writeDataXML = function(){
var auth_tag=SetupWizard.getDataNode("authentication_encryption", this.wlan);
var internal_guest = auth_tag.getElementsByTagName(this.internal_guest)[0];
var keys = "";
var modified = false;
for (keys in this.oldnvp){
if (this.oldnvp[keys] !== this.nvp[keys])
modified = true;
};
if(this.internal_guest != "guest") {
for(keys in this.nvp) {
if (this.oldnvp[keys] && this.oldnvp.authentication === 'static-wep'){
if (modified) {
SetupWizard.setDataValue(keys, this.nvp[keys], internal_guest);
}  else {
SetupWizard.setDataValue(keys, this.nvp[keys], internal_guest,false);
}
} else {
SetupWizard.setDataValue(keys, this.nvp[keys], internal_guest);
}
}
}
SetupWizard.setDataValue("security_level",this.secure_level,internal_guest)
var intguestNode = SetupWizard.getDataNode("internal_guest", this.wlan);
var intguest = SetupWizard.getDataValue("type", intguestNode);
var auth_encrypt = SetupWizard.getDataNode("authentication_encryption", this.wlan);
var internalauth = SetupWizard.getDataNode("internal", auth_encrypt);
var levelnode = SetupWizard.getDataNode("level", internalauth);
var cp = SetupWizard.getDataNode("captive_portal", this.wlan);
var withcapoption=true;
if(intguest == "internal") {
if(this.secure_level == "level3") {
SetupWizard.setDataValue("enable", "false", cp, true);
withcapoption=false;
}
if(this.secure_level == "level0") {
SetupWizard.setDataValue("authentication", "", levelnode, true);
}
if(this.secure_level == "level1") {
var auth = SetupWizard.getDataValue("authentication", levelnode);
if(auth == "dynamic-wep") {
SetupWizard.setDataValue("enable", "false", cp, true);
SetupWizard.setDataValue("txkey", "", levelnode, true);
SetupWizard.setDataValue("wepkey", "", levelnode, true);
withcapoption=false;
}
SetupWizard.setDataValue("encryption", "", levelnode);
}
} else {
if(this.secure_level == "level0") {
SetupWizard.setDataValue("enable", "false", cp, true);
withcapoption=false;
}
}
if(d_oldenablevalue != null) {
var newenable = SetupWizard.getDataValue("enable", cp);
if(newenable != d_oldenablevalue) {
var ennode = SetupWizard.getDataNode("enable", cp);
var newflag = ennode.getAttribute("flag");
if(newflag == null) {
ennode.setAttribute("flag", "update");
}
}
}
if(!withcapoption) {
var profilenames = SetupWizard.getDataNode("profilenames", this.wlan);
if(SetupWizard.getDataValue("cp_prof", profilenames)==null || SetupWizard.getDataValue("cp_prof", profilenames) == "") {
SetupWizard.setDataValue("cp_cleanup", "false", cp);
}
}
}
this.summary = function(pWlan){
wzWlanFlow.init();
var wlanRow = (pWlan) ? pWlan : wzWlanFlow.wlan;
var intguestNode = SetupWizard.getDataNode("internal_guest", wlanRow);
var intguest = SetupWizard.getDataValue("type", intguestNode);
var node = SetupWizard.getDataNode(intguest, wlanRow);
var level   = SetupWizard.getDataValue("security_level", node);
var authset="";
if(intguest == "internal") {
authset = SetupWizard.getDataValue("authentication", node);
}
return this.getlabel(intguest, level, authset);
}
}
