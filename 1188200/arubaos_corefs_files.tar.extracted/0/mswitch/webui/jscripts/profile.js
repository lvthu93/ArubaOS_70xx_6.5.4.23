var gHashbuf = new Array();
var lastSelectedProfile = null;
var expandedplist = new Array();
var isMaster = WebUtil.isMaster("boolean");
var isMasterEnableString = isMaster?"":"disabled";
var maxLimitReached = false;
var debugProfile = "Wired AP profile"
var debugFlag = false;
var apgroup_invchars = new RegExp(/[\\\/<>|+$&\(\)\;\?\'\"\*]+/);
var ouiRegExp = new RegExp("^[0-9A-Fa-f]{2}:[0-9A-Fa-f]{2}:[0-9A-Fa-f]{2}$");
var macRegExp = new RegExp("^[0-9A-Fa-f]{2}:[0-9A-Fa-f]{2}:[0-9A-Fa-f]{2}:[0-9A-Fa-f]{2}:[0-9A-Fa-f]{2}:[0-9A-Fa-f]{2}$");
var macRegExp2 = new RegExp("^[0-9A-Fa-f]{1,2}:[0-9A-Fa-f]{1,2}:[0-9A-Fa-f]{1,2}:[0-9A-Fa-f]{1,2}:[0-9A-Fa-f]{1,2}:[0-9A-Fa-f]{1,2}$");
var defaultgc = new Array("1", "6", "11");
var defaulthtgc = new Array("1", "7");
var globalEventObj = null;
var oldID = "";
var _oldID = "";
var autoCompleteFieldName = new Array();
var profArrTest = [];
function ArrayIndexOf(arr, val) {
if (!arr)
return -1;
for (var i=0; i<arr.length; i++) {
if (arr[i]==val) {
return i;
}
}
return -1;
}
function escquote(s) {
var _xs = WebUtil.decodeUiValue(s);
if (_xs.match(/\s/g) || _xs.match(/\?/g) || _xs.match(/\$/g) ||
_xs.match(/\"/)) {
if (_xs.match(/\"/))
_xs='\''+_xs+ '\'';
else
_xs="\""+_xs+ "\"";
}
return _xs;
}
function encodeText(s) {
return encodeURIComponent(s).replace(/\'/g,"%27");
}
function decodeText(s) {
return decodeURIComponent(s);
}
function htmltext(s) {
return s.replace(/\"/g,"&quot;").replace(/\</g,"&lt;").replace(/\>/g,"&gt;");
}
function measure(str) {
var vm = document.getElementById("displayArea2");
if (vm) {
vm.style.display = 'block';
vm.innerHTML = str;
swidth=vm.offsetWidth;
vm.style.display = 'none';
return swidth;
} else {
return 12;
}
}
function createFCCDialog(cls){
var companyName = "Aruba",
buf = "",
fccEl = document.getElementById("fcc");
if(fccEl){
if((oem_shortname.toLowerCase()).match("alcatel") || (oem_shortname.toLowerCase()).match("dell")){
companyName = "Company";
}
buf += '<div id="warningModel" class="tranceparent" style="display:none"></div>';
buf += '<div id="fccRules_warning_popup" style="display: none;">';
buf += '<div class="fccRules_warning">WARNING:</div>';
buf += '<div class="fccRulesWarningIcon"><img src="/images/warning-icon-apwizard_large.gif" alt="warning" /></div>';
buf += '<div class="warningcontent">';
buf += '<label for="p-dismiss">The Federal Communications Commission ("FCC") and some third parties have ';
buf += 'alleged that, under certain circumstances, use of containment functionality ';
buf += 'violates 47 U.S.C. Section 333 and/or other FCC rules, regulations or policies. ';
buf += 'Before using any containment functionality, you should determine whether your ';
buf += 'intended use is allowed under the applicable rules, regulations and policies.';
buf += ' '+companyName+' shall not be liable for any claims, sanctions, or other direct, indirect, ';
buf += 'special, consequential or incidental damages related to your use of containment ';
buf += 'functionality.</label></div>';
buf += '<div style="float:left; margin: 0 5px 5px 280px;text-align: right;"><input type="button" id="fccRules_warning_cancel" value="Cancel" onclick="ProfileMgr.closeFccWarning();"/> </div>';
if(cls == "APGroupProfiler"){
buf += '<div style="margin: 0 8px 8px 0;text-align: right;"><input type="button" id="fccRules_warning_ok" value="OK" onclick="APGroup.finalExecuteCommands();"/> </div>';
}else if(cls == "APNameProfiler"){
buf += '<div style="margin: 0 8px 8px 0;text-align: right;"><input type="button" id="fccRules_warning_ok" value="OK" onclick="APName.finalExecuteCommands();"/> </div>';
}else if(cls == "ProfileManager"){
buf += '<div style="margin: 0 8px 8px 0;text-align: right;"><input type="button" id="fccRules_warning_ok" value="OK" onclick="ProfileMgr.finalExecuteCommands();"/> </div>';
}
buf += '</div>';
fccEl.innerHTML = buf;
}
}
function getElementsByClassName(className, elm, tag) {
if (document.getElementsByClassName) {
return elm.getElementsByClassName(className);
}
var testClass = new RegExp("(^|\\s)" + className + "(\\s|$)");
var tag = tag || "*";
var elm = elm || document;
var elements = (tag == "*" && elm.all)? elm.all : elm.getElementsByTagName(tag);
var returnElements = [];
var current;
var length = elements.length;
for(var i=0; i<length; i++){
current = elements[i];
if(testClass.test(current.className)){
returnElements.push(current);
}
}
return returnElements;
}
function getInputElement(name, type) {
var matchtype = (type==null)?"text":type;
var elts = document.getElementsByName(name);
for (var i=0; i<elts.length; i++) {
if (elts[i].type==matchtype) {
return elts[i];
}
}
return null;
}
function mapBoolean(val, selections) {
switch (val) {
case "true":
case "on":
case "yes":
case "enable":
case "1":
return selections[0];
case "false":
case "off":
case "no":
case "disable":
case "0":
return selections[1];
default:
return val;
}
}
function buildValidChannels (name, val, chans, isDisabled, isChanPair,isChanGrp) {
var is_channel_pair = (isChanPair) ? true : false;
var is_channel_group = (isChanGrp) ? true : false;
var buf ="<table cellspacing=0 cellpadding=0 ><tr><td>";
buf += "<input type=hidden name='"+name+"' value='"+val+"'>";
buf += "</td></tr><table>";
buf += "<table width=100%><tr>";
var itemslen=0;
for (var i=0; i<chans.length; i++)
{
var chval = (is_channel_pair) ? chans[i]+"-"+(chans[i]+4) : (is_channel_group) ? (name.indexOf("160mhz_chan_group")!== -1) ? chans[i]+"-"+(chans[i]+28) : chans[i]+"-"+(chans[i]+12): chans[i];
if (itemslen>=3) {
buf+= "</tr><tr>";
itemslen=0;
}
vals = val.split(" ");
if(is_channel_pair || is_channel_group) {
var rangeGap = (is_channel_pair)?4:(name.indexOf("160mhz_chan_group")!== -1)?28:12;
var chvals = chans[i]+"-"+(chans[i]+rangeGap);
var chval1 = chans[i]+"+";
var chval2 = (chans[i]+rangeGap)+"-";
buf += "<td nowrap width='3%' valign=center>";
buf += "<input type=checkbox class=radiocheckbox ";
buf += isDisabled;
buf += " value='"+chvals+"' name='"+name+"_"+val+"' onclick=changeMselect(this,'"+name+"') ";
for (var j=0; j<vals.length; j++) {
if (chvals==vals[j]) {
buf += " CHECKED";
break;
}
}
buf += "></td><td width='30%' nowrap>"+chvals;
buf += "</td>";
++itemslen;
} else {
buf += "<td nowrap width='3%' valign=center>";
buf += "<input type=checkbox class=radiocheckbox ";
buf += isDisabled;
buf += " value='"+chval+"' name='"+name+"_"+val+"' onclick=changeMselect(this,'"+name+"') ";
for (var j=0; j<vals.length; j++) {
if (chval==vals[j]) {
buf += " CHECKED";
break;
}
}
buf += "></td><td width='30%'";
if(name.indexOf("via_client_wlan_profile") == -1)
buf += "nowrap";
buf += ">" + chval + "</td>";
++itemslen;
}
}
buf += "</tr></table>";
return buf;
}
function onChangeCC(srcElt, pobj, pid) {
cc = srcElt.value;
re = /country_code/g;
var gcEltName = srcElt.name.replace(re, "valid_11b_channel");
var acEltName = srcElt.name.replace(re, "valid_11a_channel");
var htgcEltName = srcElt.name.replace(re, "valid_11b_40mhz_chan_pair_nd");
var htacEltName = srcElt.name.replace(re, "valid_11a_40mhz_chan_pair_nd");
var avhtcgEltName = srcElt.name.replace(re, "valid_11a_80mhz_chan_group");
var avht160cgEltName = srcElt.name.replace(re, "valid_11a_160mhz_chan_group");
var gc = RfPlanChannelList.gChannels(cc);
var ac = RfPlanChannelList.aChannels(cc);
var adc = RfPlanChannelList.aDefaultChannels(cc);
var gdc = RfPlanChannelList.gDefaultChannels(cc);
var ahtdc = RfPlanChannelList.ahtDefaultChannels(cc);
var ghtdc = RfPlanChannelList.ghtDefaultChannels(cc);
var htgc = RfPlanChannelList.ghtChannels(cc);
var htac = RfPlanChannelList.ahtChannels(cc);
var avhtcg = RfPlanChannelList.avhtChannels(cc);
var avhtdcg = RfPlanChannelList.avhtDefaultChannels(cc);
var avht160cg = RfPlanChannelList.avht160Channels(cc);
var avht160dcg = RfPlanChannelList.avht160DefaultChannels(cc);
var gcElt = document.getElementById(gcEltName+"-area");
var gcbuf ="";
for (var i=0; i<gdc.length; i++) {
if (gcbuf.length > 0)
gcbuf += " ";
gcbuf += gdc[i];
}
gcElt.innerHTML = buildValidChannels (gcEltName, gcbuf, gc, "", false);
var acElt = document.getElementById(acEltName+"-area");
var acbuf ="";
for (var i=0; i<adc.length; i++) {
if (acbuf.length > 0)
acbuf += " ";
acbuf += adc[i];
}
acElt.innerHTML = buildValidChannels (acEltName, acbuf, ac, "", false);
var htgcElt = document.getElementById(htgcEltName+"-area");
var htgcbuf ="";
for (var i=0; i<ghtdc.length; i++) {
if (htgcbuf.length > 0)
htgcbuf += " ";
htgcbuf += ghtdc[i]+"-"+(parseInt(ghtdc[i])+4);
}
htgcElt.innerHTML = buildValidChannels (htgcEltName, htgcbuf, htgc, "", true);
var htacElt = document.getElementById(htacEltName+"-area");
var htacbuf ="";
for (var i=0; i<ahtdc.length; i++) {
if (htacbuf.length > 0)
htacbuf += " ";
htacbuf += ahtdc[i]+"-"+(parseInt(ahtdc[i])+4);
}
htacElt.innerHTML = buildValidChannels (htacEltName, htacbuf, htac, "", true);
var avhtElt = document.getElementById(avhtcgEltName+"-area");
var avhtbuf ="";
for (var i=0; i<avhtdcg.length; i++) {
if (avhtbuf.length > 0)
avhtbuf += " ";
avhtbuf += avhtdcg[i]+"-"+(parseInt(avhtdcg[i])+12);
}
avhtElt.innerHTML = buildValidChannels (avhtcgEltName, avhtbuf, avhtcg, "", false,true);
var avht160Elt = document.getElementById(avht160cgEltName+"-area");
var avht160buf ="";
for (var i=0; i<avht160dcg.length; i++) {
if (avht160buf.length > 0)
avht160buf += " ";
avht160buf += avht160dcg[i]+"-"+(parseInt(avht160dcg[i])+28);
}
avht160Elt.innerHTML = buildValidChannels (avht160cgEltName, avht160buf, avht160cg, "", false,true);
if (pobj) {
profile=eval(pobj+".proflist.get(\""+pid+"\")");
profile.params["Valid 802.11a channel"].oval=adc;
profile.params["Valid 802.11a channel"].val=adc;
profile.params["Valid 802.11a 40MHz channel pair"].oval=htacbuf.split(" ");
profile.params["Valid 802.11a 40MHz channel pair"].val=htacbuf.split(" ");
profile.params["Valid 802.11g channel"].oval=gdc;
profile.params["Valid 802.11g channel"].val=gdc;
profile.params["Valid 802.11g 40MHz channel pair"].oval=htgcbuf.split(" ");
profile.params["Valid 802.11g 40MHz channel pair"].val=htgcbuf.split(" ");
profile.params["Valid 802.11a 80MHz channel group"].oval=avhtbuf.split(" ");
profile.params["Valid 802.11a 80MHz channel group"].val=avhtbuf.split(" ");
profile.params["Valid 802.11a 160MHz channel group"].oval=avht160buf.split(" ");
profile.params["Valid 802.11a 160MHz channel group"].val=avht160buf.split(" ");
}
}
function verifyMSelect(eltname, condval, condop) {
var elt = document.getElementsByName(eltname)[0];
var val = elt.value;
var matched = val.match(condval);
return ((condop=="ne" && !matched) || (condop=="eq" && matched));
}
function changeMselect(elt, name, pobj, label) {
var nval = "";
var vm=document.getElementsByName(name)[0];
if (vm) {
var found=false;
var vals = new Array()
if (vm.value!=null)
vals = vm.value.split(" ");
for (var i=0; i<vals.length; i++) {
if (vals[i]==elt.value) {
found=true;
if (elt.checked) {
nval += elt.value;
}
} else {
if (nval.length>0) {
nval += " ";
}
nval += vals[i];
}
}
if (!found && elt.checked) {
if (nval.length>0) {
nval += " ";
}
nval += elt.value;
}
}
vm.value = nval;
var eltname = vm.name;
if (pobj) {
var cobj = pobj.params[label];
var selection0 = cobj.selections[0];
var selection1 = cobj.selections[1];
var iflag = false;
for ( var k = 0; k < cobj.condition.length; k++) {
var condval = cobj.condition[k].val;
var condgrp = cobj.condition[k].condgroup;
var condaction = cobj.condition[k].action
var condop = cobj.condition[k].op;
var vm = getElementsByClassName(condgrp, document, "tr");
if (vm && vm.length > 0) {
var condmet = verifyMSelect(eltname, condval, condop);
var profObj = this.curprofile;
if (profObj && profObj.rendercomplete[condgrp]) {
for ( var key1 in profObj.rendercomplete[condgrp]) {
if (key1 != eltname) {
if (condaction == profObj.rendercomplete[condgrp][key1]["action"]) {
condmet = (condmet && eval(profObj.rendercomplete[condgrp][key1]["condfunc"]));
}
}
}
}
if (condaction == "hide") {
for ( var i = 0; i < vm.length; i++) {
vm[i].style.display = (condmet) ? "none" : "";
}
} else if (condaction == "show") {
for ( var i = 0; i < vm.length; i++) {
vm[i].style.display = (condmet) ? "" : "none";
}
}
}
}
}
}
function onChangeCBox(elt,name,pobj,pid,ConfiguredChkBoxVal){
if(name && ConfiguredChkBoxVal){
var nprofPro = pid + 'protect';
var nprofSuspect = pid + 'suspect';
var nprofRogue = pid + 'rogue';
if(ConfiguredChkBoxVal === 'false' && document.getElementsByName(name)[0].checked === true && (
name.match(nprofPro) || name.match(nprofSuspect) || name.match(nprofRogue))){
profArrTest.push(name);
} else if(ConfiguredChkBoxVal === 'false' && document.getElementsByName(name)[0].checked === false && (
name.match(nprofPro) || name.match(nprofSuspect) || name.match(nprofRogue))){
profArrTest.splice( profArrTest.indexOf(name), 1 );
}
}
var profile=eval(pobj+".proflist.get(\""+pid+"\")");
if (profile==null)
return;
var proftype = profile.ptype;
switch (proftype){
case 'VIA Connection Profile':
if(name == 'via_connection_profile'+profile.lastpname+'via_enable_ikev2'){
var suiteb = document.getElementsByName('via_connection_profile'+profile.lastpname+'via_enable_suiteb')[0];
var ikev2_method  = document.getElementsByName('via_connection_profile'+profile.lastpname+'via_ikev2_authmethod')[0];
var elt_list = [suiteb,ikev2_method];
for (var i=0; i< elt_list.length; i++){
elt_list[i].disabled = (!elt.checked);
}
}
}
}
function verifyCBox(eltname, selection0, selection1, condval, condop) {
var elt = document.getElementsByName(eltname)[0];
var val = (elt.checked)?selection0:selection1;
return ((condop=="ne" && val != condval) || ((condop=="eq" || condop=="") && val == condval));
}
function onClickCBox(eltname, pobj, label, exc) {
var cobj = pobj.params[label];
var selection0 = cobj.selections[0];
var selection1 = cobj.selections[1];
var iflag = false;
for (var k=0; k<cobj.condition.length; k++) {
var condval = cobj.condition[k].val;
var condgrp = cobj.condition[k].condgroup;
var condaction = cobj.condition[k].action
var condop = cobj.condition[k].op;
var vm = getElementsByClassName(condgrp, document, "tr");
if (vm && vm.length>0) {
var condmet = verifyCBox(eltname, selection0, selection1, condval, condop);
var profObj = this.curprofile;
if (profObj &&profObj.rendercomplete&& profObj.rendercomplete[condgrp]) {
for (var key in profObj.rendercomplete) {
if (key != condgrp) {
for (var key1 in profObj.rendercomplete[condgrp]) {
if (condaction==profObj.rendercomplete[condgrp][key1]["action"]) {
condmet = (condmet && eval(profObj.rendercomplete[condgrp][key1]["condfunc"]));
}
}
}
}
}
if (condaction=="hide") {
for (var i=0; i<vm.length; i++) {
vm[i].style.display=(condmet)?"none":"";
if (!condmet) {
if (!exc)
exc=[];
if (ArrayIndexOf(exc,eltname)<0)
exc.push(eltname);
renderCondition(profObj, exc);
}
}
} else if (condaction=="show") {
for (var i=0; i<vm.length; i++) {
vm[i].style.display=(condmet)?"":"none";
}
}
}
}
}
function verifyText(eltname, condval, condop) {
var elt = document.getElementsByName(eltname)[0];
var val = elt.value;
return ((condop=="ne" && val != condval) || (condop=="eq" && val == condval));
}
function onChangeText(eltname, pobj, label) {
var cobj = pobj.params[label];
var iflag = false;
var condstate=[];
for (var k=0; k<cobj.condition.length; k++) {
var condval = cobj.condition[k].val;
var condgrp = cobj.condition[k].condgroup;
var condaction = cobj.condition[k].action
var condop = cobj.condition[k].op;
if (condstate[condaction])
continue;
var vm = getElementsByClassName(condgrp, document, "tr");
if (vm && vm.length>0) {
var condmet = verifyText(eltname, condval, condop);
condstate[condaction]=condmet;
var profObj = this.curprofile;
if (profObj && profObj.rendercomplete[condgrp]) {
for (var key1 in profObj.rendercomplete[condgrp]) {
if (key1 != eltname) {
if (condaction==profObj.rendercomplete[condgrp][key1]["action"]) {
condmet = (condmet && eval(profObj.rendercomplete[condgrp][key1]["condfunc"]));
}
}
}
}
if (condaction=="hide") {
for (var i=0; i<vm.length; i++) {
vm[i].style.display=(condmet)?"none":"";
}
} else if (condaction=="show") {
for (var i=0; i<vm.length; i++) {
vm[i].style.display=(condmet)?"":"none";
}
}
}
}
}
function verifySelect(eltname, condval, condop) {
var elt = document.getElementsByName(eltname)[0];
var val = elt.value;
return ((condop=="ne" && val != condval) || (condop=="eq" && val == condval));
}
function onChangeSelect(eltname, pobj, label) {
var cobj = pobj.params[label];
var iflag = false;
for (var k=0; k<cobj.condition.length; k++) {
var condval = cobj.condition[k].val;
var condgrp = cobj.condition[k].condgroup;
var condaction = cobj.condition[k].action
var condop = cobj.condition[k].op;
var vm = getElementsByClassName(condgrp, document, "tr");
if (vm && vm.length>0) {
var condmet = verifySelect(eltname, condval, condop);
var profObj = this.curprofile;
if (profObj && profObj.rendercomplete[condgrp]) {
for (var key1 in profObj.rendercomplete[condgrp]) {
if (key1 != eltname) {
if (condaction==profObj.rendercomplete[condgrp][key1]["action"]) {
condmet = (condmet && eval(profObj.rendercomplete[condgrp][key1]["condfunc"]));
}
}
}
}
if (condaction=="hide") {
for (var i=0; i<vm.length; i++) {
vm[i].style.display=(condmet)?"none":"";
}
} else if (condaction=="show") {
for (var i=0; i<vm.length; i++) {
vm[i].style.display=(condmet)?"":"none";
}
}
}
}
}
function ModifyHTML (ptype, profileobj){
var proftype = (!ptype)?gHashbuf["pobj"].ptype:ptype;
switch (proftype) {
case 'VIA Connection Profile':
var ikev2 = document.getElementsByName('via_connection_profile'+gHashbuf["pobj"].lastpname+'via_enable_ikev2')[0];
var suiteb = document.getElementsByName('via_connection_profile'+gHashbuf["pobj"].lastpname+'via_enable_suiteb')[0];
var ikev2_method  = document.getElementsByName('via_connection_profile'+gHashbuf["pobj"].lastpname+'via_ikev2_authmethod')[0];
var elt_list = [suiteb,ikev2_method];
for (var i=0; i< elt_list.length; i++){
elt_list[i].disabled = (!ikev2.checked);
}
}
if (profileobj==null) {
profileobj=this.pobj;
}
if (profileobj && profileobj.rendercomplete) {
profileobj.labellist={};
renderCondition(profileobj);
}
}
function renderCondition (profileobj, excluded) {
for (var key in profileobj.rendercomplete) {
if (profileobj.rendercomplete[key]) {
for (var key1 in profileobj.rendercomplete[key]) {
if (excluded && ArrayIndexOf(excluded, key1)>=0) continue;
eval(profileobj.rendercomplete[key][key1]["condfunc"]);
var vm=document.getElementsByName(key1)[0];
if (vm) {
if (vm.parentNode && vm.parentNode.parentNode && vm.parentNode.parentNode.nodeName.toLowerCase()=="tr" && vm.parentNode.parentNode.style.display=="none")
continue;
if (vm.type == "checkbox") {
profileobj.labellist[key1] = profileobj.rendercomplete[key][key1]["label"];
vm.onclick = function (e) {
e = e || event;
var target = e.target || e.srcElement;
onClickCBox(target.name, profileobj, profileobj.labellist[target.name]);
};
onClickCBox(key1, profileobj, profileobj.rendercomplete[key][key1]["label"], excluded);
} else if (vm.type == "text") {
profileobj.labellist[key1] = profileobj.rendercomplete[key][key1]["label"];
vm.onkeyup = function (e) {
e = e || event;
var target = e.target || e.srcElement;
onChangeText(target.name, profileobj, profileobj.labellist[target.name]);
};
onChangeText(key1, profileobj, profileobj.rendercomplete[key][key1]["label"]);
} else if (vm.type == "select-one") {
profileobj.labellist[key1] = profileobj.rendercomplete[key][key1]["label"];
vm.onchange = (function (k, k1){
return function (e) {
e = e || event;
var target = e.target || e.srcElement;
onChangeSelect(target.name, profileobj, profileobj.labellist[target.name]);
};
})(key,key1);
onChangeSelect(key1, profileobj, profileobj.rendercomplete[key][key1]["label"]);
} else if (vm.type == "hidden") {
for (var key1 in profileobj.params) {
if (profileobj.params[key1].name == vm.name) {
if (profileobj.params[key1].ctype=="mselect") {
var sels = profileobj.params[key1].selections;
for (var i=0; i<sels.length; i++) {
var vm1 = document.getElementsByName(vm.name+"_"+sels[i].val)[0];
var label = profileobj.rendercomplete[key][vm.name]["label"];
vm1.onclick = (function (vmele,l) {
return function (e) {
changeMselect(this, vmele.name, profileobj, l);
};
})(vm,label);
changeMselect(vm1, vm.name, profileobj, label);
}
}
}
}
}
}
}
}
}
}
function RadiusAttributeSelection (name, rtype) {
this.name = name;
this.items = null;
this.scmd = "show aaa radius-attributes";
this.indexcol = "Attribute";
this.typecol = "Vendor";
this.rtype=rtype;
this.ccmd = "";
}
RadiusAttributeSelection.prototype = new RoleSelection();
function SACLSelection (name, rtype) {
this.name = name;
this.items = null;
this.scmd = "show ip access-list brief";
this.indexcol = null;
this.typecol = null;
this.rtype=rtype;
this.ccmd = "";
this.init = function () {
this.items=new Array();
var xDocs = WebUtil.execXml(WebUtil.execCommandContextXml+"?"+this.scmd);
var dataNode = WebUtil.getResult(xDocs);
var tbl = null;
var tbls = null;
if (dataNode != null) {
if (err = WebUtil.isError (dataNode)){
alert("Error retrieving roles" + err);
return;
}
tbls = WebUtil.parseCliTable(xDocs);
if (tbls && tbls.length > 0) {
tbl = tbls[0];
} else {
alert("Unable to retrieve roles");
return;
}
for (var i = 0; i < tbl.rows.length; i++) {
var strType = tbl.rows[i][1];
if(strType.match("not editable"))
continue;
if(strType.match("session"))
this.items.push(JsspCore.trim(tbl.rows[i][0]));
}
}
}
}
SACLSelection.prototype = new RoleSelection();
function ProfileParm(name, parent, ctype, deflt, subcmd, label, unit, prior, help, unset,feature, sect, condgroup, condition, selections, opts, val)
{
this.name=name;
this.basename = name;
this.parent=parent;
this.ctype=ctype;
this.deflt=deflt;
if (this.ctype=="mselect")
this.deflt=(deflt!=null)?deflt.replace(/\,/g, " "):"";
this.subcmd=subcmd;
this.help=help;
this.label=label;
this.unit=unit;
this.prior=prior;
this.unset=(this.ctype=="mselect")?unset.replace(/\,/g, " "):unset;
this.feature=feature;
this.sect=sect;
this.condgroup=condgroup;
this.condition=condition;
this.selections=selections;
this.opts=opts;
this.val=val;
this.oval=val;
this.parentobj=null;
this.isDisabled = "";
this.isaggregate = false;
this.cliformat = null;
this.clinoword = null;
this.aggobj = null;
this.clone = function (id)
{
var oval=this.oval
profArrTest = [];
var parm = new ProfileParm(id+this.name, this.parent, this.ctype, this.deflt, this.subcmd, this.label, this.unit, this.prior, this.help, this.unset, this.feature, this.sect, this.condgroup, this.condition, this.selections, this.opts, this.val);
parm.basename=this.name;
parm.cliformat = this.cliformat;
parm.clinoword = this.clinoword;
parm.isaggregate = this.isaggregate;
parm.aggregate_type = this.aggregate_type;
parm.aggobj = this.aggobj
parm.oval=oval;
return parm;
}
this.buildAggCommands = function (cmdlist, subcmd) {
if (cmdlist.length==0)
return null;
var newcmd=subcmd;
var newcmd2=subcmd;
var changeflag=false;
re2 = /([\[\\\^\$\.\|\?\*\+\)\(\{\}])/g;
for (var i=0; i<cmdlist.length; i++) {
cmdstr=cmdlist[i].match(new RegExp("(.*) (.*)"));
cmdstr2=cmdlist[i].match(new RegExp("(.*) (.*)"));
if (cmdstr[1]!="no") {
changeflag=true;
matchstr = "$"+cmdstr[1]+"$";
newcmd = newcmd.replace(matchstr,cmdstr[2]);
var cmdval=cmdstr2[2].replace(re2, "\\$&");
newcmd2 = newcmd2.replace(matchstr,cmdval);
} else {
if(subcmd.indexOf("ip-addr-in-redirection-url") != -1) {
return new Array("no ip-addr-in-redirection-url");
}
matchstr = "$"+cmdstr[2]+"$";
newcmd = newcmd.replace(matchstr,"\"\"");
newcmd2 = newcmd2.replace(matchstr,"\"\"");
}
}
re = /\$[a-zA-Z0-9_]+\$/g;
re1 = /[\[\]]/g;
var pattern=newcmd2;
while (pattern.match(re)) {
pattern=pattern.replace(re, "(.*)");
}
newcmd=newcmd.replace(re1, "");
pattern=pattern.replace(re1, "");
ostr = newcmd.match(new RegExp(pattern));
if (ostr) {
if (ostr.length>1) {
for (var i=1; i<ostr.length; i++) {
newcmd = newcmd.replace(ostr[i],"\""+this.aggvallist[ostr[i]]+"\"");
}
} else {
if (!changeflag)
newcmd = "no "+ this.clinoword;
}
}
return new Array(newcmd);
}
this.checkAggFormat = function (val) {
var nlist=new Array();
var ostr=null;
var dstr=null;
if (this.cliformat==null)
return nlist;
pattern = this.cliformat;
pattern = pattern.replace('(', '\\(').replace(')','\\)');
re = /\$[a-zA-Z0-9_]+\$/g;
while (pattern.match(re)) {
pattern=pattern.replace(re, "(.*)");
}
ostr = this.cliformat.match(new RegExp(pattern));
if (val!=null && val.length != 0) {
dstr = val.match(new RegExp(pattern));
}
if (ostr) {
for (var i=1; i<ostr.length; i++) {
if (dstr && ostr.length==dstr.length) {
nlist[ostr[i]]=dstr[i];
} else {
nlist[ostr[i]]="";
}
}
}
return nlist;
}
this.buildCommands = function (id, forDisplay, isExpanded, saveAsMode)
{
var val = "";
var vals = [];
if(this.subcmd == "exclude_attr" && this.parent && this.parent=="radius_mod"){
this.subcmd = "exclude";
}
if (this.ctype == "profile") {
if (saveAsMode) {
if (this.val) {
if (this.val.cls=="mult") {
if (this.val.children) {
var clist = this.val.children.getArray();
var cmd = new Array();
for (var i=0; i<clist.length; i++) {
cmd.push(this.subcmd+" "+clist[i].sprof);
}
return cmd;
}
} else {
if (this.val.sprof && this.val.sprof.length>0) {
return new Array(this.subcmd+" "+this.val.sprof);
}
}
}
}
return null;
}
if (this.ctype != "aggregate_bw_alloc" && this.ctype != "aggregate_ext_server" && this.ctype != "aggregate_routing_prof_type" && this.ctype != "aggregate_ip_addr_port" && this.ctype != "aggregate_loc_spec_ovr" &&
this.ctype != "aggregate_via_split_tunnel_t" && this.ctype != "aggregate_pattern" && this.ctype != "aggregate_via_controller_list_t" && this.ctype != "aggregate_via_whitelist_traffic_t" &&
this.ctype != "aggregate_via_client_wlan_profiles_t" && this.ctype != "aggregate_via_ipsec_cryptomap_t" && this.ctype != "aggregate_via_dn_profiles_t" &&
this.ctype != "aggregate_via_ca_certs_t" && this.ctype != "aggregate_via_auth_profiles_t" &&  this.ctype != "aggregate_ha_prof_type" &&
this.ctype != "aggregate_via_web_auth_profiles_t" && this.ctype != "aggregate_rad_vlan_ipv6_type" &&  this.ctype != "aggregate_ha_prof_type_v6" &&
this.ctype != "aggregate_rtls" && this.ctype != "aggregate_as_rtls" && this.ctype != "aggregate_user_idle_tmo_t" &&
this.ctype != "aggregate_user_idle_tmo_cp_t" && this.ctype != "aggregate_striping_ip_type" && this.ctype != "aggregate_cppm_username_password_type" &&
this.ctype != "aggregate_anqp_roam_cons" && this.ctype != "aggregate_via_block_traffic_profiles_t" && this.ctype != "aggregate_anqp_nai_realm_auth_param_type" && this.ctype!=="aggregate_rad_mod_avp" &&
this.ctype !== "aggregate_ipm_power_reduction_steps_priorities_t" && this.ctype !== "aggregate_svr_vlan_ipv6_type") {
if (ctypestr=this.ctype.match(new RegExp("^aggregate_(.*)"))) {
var buf = "";
if (ctypestr && ctypestr.length>0)
{
var cmdlist = new Array();
var aggobjs = this.aggobj;
for (key in aggobjs) {
cmds = aggobjs[key].buildCommands(id, forDisplay, isExpanded, saveAsMode);
if (cmds)
cmdlist = cmdlist.concat(cmds);
}
return this.buildAggCommands(cmdlist, this.subcmd);
}
}
}
if (this.ctype == "aggregate_anqp_roam_cons" ){
var cmdlist = new Array(),
aggobjs = this.aggobj,
keyElem = new Array(),
oiField = null,
oiVal,
lenField  = null,
lenVal,
aggCmd,
noCmd,
baseNameMap = {"hotspot_roam_cons_1":"hotspot-roam-cons-1", "hotspot_roam_cons_2":"hotspot-roam-cons-2", "hotspot_roam_cons_3":"hotspot-roam-cons-3"};
for (key in aggobjs) {
keyElem.push(key);
}
oiField = document.getElementsByName(aggobjs[keyElem[0]].name)[0];
lenField = document.getElementsByName(aggobjs[keyElem[1]].name)[0];
if (oiField && lenField) {
oiVal = oiField.value;
lenVal = lenField.value;
if (oiVal !== "" && ((aggobjs[keyElem[0]].oval !== oiVal)  || (aggobjs[keyElem[1]].oval != lenVal && aggobjs[keyElem[1]].oval !== "0" )) ) {
if (aggobjs[keyElem[1]].oval != lenVal && lenVal === "0" ) {
noCmd = "no " + baseNameMap[this.basename] + " oi";
return [noCmd];
} else {
for (key in aggobjs) {
cmds = aggobjs[key].buildCommands(id, forDisplay, isExpanded, saveAsMode);
if (cmds)
cmdlist = cmdlist.concat(cmds);
}
return this.buildAggCommands(cmdlist, this.subcmd);
}
}
}
return null;
}
if (this.ctype == 'aggregate_user_idle_tmo_t' || this.ctype == 'aggregate_user_idle_tmo_cp_t'){
var ctypestr = ctype.match(new RegExp("^aggregate_(.*)"));
if (ctypestr && ctypestr.length>0)
{
var resetName=this.name+'reset';
if (document.getElementsByName(resetName)[0]) {
var idleTimeEnabled = document.getElementsByName(resetName)[0].checked;
var cmdlist = new Array();
var aggObjs = this.aggobj;
var seconds = "";
var secOld = "";
for (key in aggObjs) {
if (key == "seconds") {
if (idleTimeEnabled)
seconds = document.getElementsByName(aggObjs[key].name)[0].value;
secOld = aggObjs[key].oval;
}
}
var cmdlist = new Array();
if (saveAsMode) {
if (idleTimeEnabled)
cmdlist.push("user-idle-timeout \"" + parseInt(seconds,10) + "\"");
else
cmdlist.push("no user-idle-timeout");
} else {
if ((seconds != secOld) && idleTimeEnabled) {
if (seconds != "")
cmdlist.push("user-idle-timeout \"" + parseInt(seconds,10) + "\"");
}
if (!idleTimeEnabled && (secOld != "")) {
cmdlist.push("no user-idle-timeout");
}
}
return cmdlist;
}
}
}
if (this.ctype == 'aggregate_rtls' || this.ctype == "aggregate_as_rtls") {
var cmdlist = new Array();
var aggobjs = this.aggobj;
var keyElem = new Array();
for (key in aggobjs) {
keyElem.push(key);
}
var buildAggCmds = true;
var aggElem1="";
var aggElem2="";
if (document.getElementsByName(aggobjs[keyElem[0]].name)[0])
aggElem1=document.getElementsByName(aggobjs[keyElem[0]].name)[0].value;
if(document.getElementsByName(aggobjs[keyElem[1]].name)[0])
aggElem2=document.getElementsByName(aggobjs[keyElem[1]].name)[0].value;
if (aggElem1 == ""||aggElem2 == "") {
buildAggCmds = false;
if(document.getElementsByName(aggobjs[keyElem[0]].name)[0] != undefined)
if(aggobjs[keyElem[0]].oval!="" && aggobjs[keyElem[1]].oval!=""){
var nocmdAgg= "no "+ this.clinoword;
return new Array(nocmdAgg);
}
}
if (buildAggCmds) {
for (key in aggobjs) {
cmds = aggobjs[key].buildCommands(id, forDisplay, isExpanded, saveAsMode);
if (cmds)
cmdlist = cmdlist.concat(cmds);
}
return this.buildAggCommands(cmdlist, this.subcmd);
}
}
if (this.ctype == "aggregate_rad_vlan_ipv6_type" || this.ctype == "aggregate_svr_vlan_ipv6_type") {
var cmdlist = new Array();
var aggObjs = this.aggobj;
var sourceIntfVlanId = "";
var sourceIntfOVlanId = "";
var sourceIntfOIpv6addr = "";
var sourceIntfIpv6addr = "";
if(document.getElementsByName(aggObjs["vlanid"].name)[0]){
for (key in aggObjs) {
if (key == "vlanid") {
sourceIntfVlanId = document.getElementsByName(aggObjs[key].name)[0].value;
sourceIntfOVlanId = aggObjs[key].oval;
}
if (key == "ipv6addr") {
sourceIntfIpv6addr = document.getElementsByName(aggObjs[key].name)[0].value;
sourceIntfOIpv6addr = aggObjs[key].oval;
}
}
if ((sourceIntfIpv6addr != sourceIntfOIpv6addr) || (sourceIntfVlanId != sourceIntfOVlanId)) {
var cmdlist = new Array();
if ((sourceIntfIpv6addr != "") && (sourceIntfVlanId != ""))
cmdlist.push("source-interface vlan " + sourceIntfVlanId + " ip6addr " + sourceIntfIpv6addr);
else if ((sourceIntfIpv6addr == "") && (sourceIntfVlanId != ""))
cmdlist.push("source-interface vlan " + sourceIntfVlanId+ " ip6addr ::");
else if(((sourceIntfIpv6addr == "") || (sourceIntfIpv6addr == "::")) && (sourceIntfVlanId == ""))
cmdlist.push("no source-interface vlan "+sourceIntfOVlanId);
else
cmdlist.push("no source-interface vlan");
return cmdlist;
}
}
}
if (this.ctype == "aggregate_cppm_username_password_type"){
var cmdlist = new Array(),
aggObjs = this.aggobj,
username = aggObjs['cppm_username'].name || null,
password = aggObjs['cppm_password'].name || null,
dirtyFlagName,
uObj,
pObj,
uVal = null,
pVal = null,
cmd = this.subcmd,
dirtyFlagName = document.getElementsByName(aggObjs['cppm_password'].name + "-dirty") || null;
if(username && password && dirtyFlagName && dirtyFlagName[0] && dirtyFlagName[0].value){
uObj = document.getElementsByName(username);
pObj = document.getElementsByName(password);
if(uObj && pObj && dirtyFlagName && dirtyFlagName[0].value == "true"){
uVal = uObj[0].value;
if(uVal){
pVal = (forDisplay)?"******":pObj[0].value;
cmd = cmd.replace('$cppm_username$', uVal);
cmd = cmd.replace('$cppm_password$', pVal);
} else {
cmd = ' no cppm username ';
}
cmdlist.push(cmd);
return cmdlist;
}
}
}
if (isExpanded) {
var vm = document.getElementsByName(encodeText(this.name))[0];
if ((vm==null || vm.value=="" ) && this.ctype == "vlan_name_or_num") {
vm = document.getElementsByName(encodeText(this.name+"_sel"))[0];
}
}
if (vm == null)
return null;
if (this.ctype == "cbox")
{
if (isExpanded) {
if (vm.checked)
val = this.selections[0];
else
val = this.selections[1];
} else {
val = this.val;
}
oval=mapBoolean(this.oval, this.selections);
if (oval != val || saveAsMode)
{
if (val == this.selections[0])
return new Array(this.subcmd);
else
return new Array("no " + this.subcmd);
}
} else if (this.ctype == "select" && this.opts && this.opts["multiple"]) {
cmd = new Array();
if (isExpanded) {
if (vm.value!=null && JsspCore.trim(vm.value)!=null) {
val = JsspCore.trim(vm.value);
}
} else {
for (var i=0; i<this.val.length; i++) {
if (i>0)
val += " ";
val += this.val[i];
}
}
if (this.oval==null) this.oval=new Array();
if (val!=null && val.length>0) {
vals=val.split(" ");
} else {
vals = new Array();
}
var oval = this.oval;
if (saveAsMode) {
if (this.deflt!=null)
oval=new Array(this.deflt);
else
oval=new Array();
}
if (saveAsMode && this.basename == "via_client_wlan_eap_peap") {
cmd.push("no " + this.subcmd + " validate-server-certificate");
cmd.push("no " + this.subcmd + " enable-fast-reconnect");
}
if (saveAsMode && this.basename == "via_client_wlan_eap_cert") {
cmd.push("no " + this.subcmd + " simple-certificate-selection");
cmd.push("no " + this.subcmd + " validate-server-certificate");
}
if (saveAsMode && this.basename == "via_client_wlan_inner_eap") {
cmd.push("no " + this.subcmd + " mschapv2-use-windows-credentials");
cmd.push("no " + this.subcmd + " simple-certificate-selection");
cmd.push("no " + this.subcmd + " validate-server-certificate");
}
for (var i=0; i<vals.length; i++) {
found=false;
for (var j=0; j<oval.length; j++) {
if (oval[j] == vals[i]) {
found = true;
break;
}
}
if ( !found )
{
if(!vm.disabled)
cmd.push(this.subcmd + " " + vals[i]);
}
}
for (var i=0; i<oval.length; i++) {
found=false;
for (var j=0; j<vals.length; j++) {
if (oval[i] == vals[j]) {
found = true;
break;
}
}
if ( !found )
{
if (oval[i]!=null)
cmd.push("no " + this.subcmd + " " + escquote(oval[i]));
}
}
return cmd;
} else if (this.ctype == "select" || this.ctype == "ui_role" ||
this.ctype == "ui_range" || this.ctype == "ui_userrule" ||
this.ctype == "ui_trustedcert" || this.ctype == "ui_mrole" ||
this.ctype == "ui_servercert" || this.ctype == "ui_via_ike_policy" ||
this.ctype == "ui_via_ikev2_policy" || this.ctype == "ui_apgroup") {
if (isExpanded) {
if (vm.selectedIndex != -1)
{
val = vm.options[vm.selectedIndex].value;
}
} else {
val = this.val;
}
if (this.oval != val || saveAsMode)
{
if (val=="") {
return new Array("no "+this.subcmd);
} else {
return new Array(this.subcmd + " \"" + val + "\"");
}
}
} else if (this.ctype == "mselect") {
if (isExpanded) {
if (vm.value!=null && JsspCore.trim(vm.value)!=null) {
val = vm.value;
}
} else {
val = this.val;
}
arr1 = this.oval.split(" ");
arr2 = val.split(" ");
if(this.basename == 'opmode'){
var excludeMixedmodeArray = [
'wpa-tkip',
'wpa-psk-tkip',
'wpa-tkip, wpa-psk-tkip',
'dynamic-wep, wpa-tkip',
'static-wep, wpa-psk-tkip',
'wpa-aes, wpa-tkip',
'wpa-psk-aes, wpa-psk-tkip',
'wpa-aes, wpa2-tkip','wpa-aes, wpa-tkip, wpa2-tkip',
'wpa-psk-aes, wpa-psk-tkip, wpa2-psk-tkip',
'wpa-psk-aes, wpa2-psk-tkip'];
for(var op = 0; op<excludeMixedmodeArray.length; op++) {
var v = vm.value;
if(v.split(' ').sort().join(',') == excludeMixedmodeArray[op].replace(/\s/g,'').split(',').sort().join(',')) {
alert('Invalid Encryption combination');
return null;
}
}
}
if (arr1.sort().toString()!=arr2.sort().toString() || saveAsMode)
{
return new Array(this.subcmd + " " + val);
}
} else if (this.ctype == "country_code") {
if (isExpanded) {
if (vm.selectedIndex != -1)
{
val = vm.options[vm.selectedIndex].value;
}
} else {
val = this.val;
}
if (this.oval != val || saveAsMode)
{
gHashbuf["country_code"] = val;
return new Array(this.subcmd + " \"" + val + "\"");
}
} else if (this.ctype == "aggregate_ip_addr_port") {
if (isExpanded) {
if (vm.value!=null && JsspCore.trim(vm.value)!=null) {
val = JsspCore.trim(vm.value);
} else {
val = "";
}
} else {
val = this.val;
}
if (this.oval != val || saveAsMode)
{
re1= /\$addr\$/g;
re2= /\$port\$/g;
re3= /\$addr\$ port \$port\$/g;
if(this.basename=="controller_config"){
re2= /\[\$port\$\]/g;
re3= /\$addr\$ \[\$port\$\]/g;
}
if (val=="") {
return new Array("no "+this.subcmd.replace(re3, ""));
} else {
vals = val.split(":");
vals[1] = vals[1]?vals[1]:"";
return new Array(this.subcmd.replace(re1, vals[0]).replace(re2, vals[1]));
}
}
} else if (this.ctype == "aggregate_ip_addr_range") {
var valist = [];
if (isExpanded) {
for (var i=0; i<vm.options.length; i++) {
valist.push(vm.options[i].value);
}
} else {
val = this.val;
}
if (this.oval.toString() != valist.toString() || saveAsMode)
{
var cmdlist = [];
re1= /\$start\$/g;
re2= /\$end\$/g;
re3= /\$start\$ \$end\$/g;
for (var i=0; i<valist.length;i++) {
var found = false;
for (var j=0; j<this.oval.length;j++) {
if (valist[i]==this.oval[j]) {
found=true;
break;
}
}
if (!found) {
vals = valist[i].split("-");
cmdlist.push(this.subcmd.replace(re1, vals[0]).replace(re2, vals[1]));
}
}
for (var j=0; j<this.oval.length;j++) {
var found = false;
for (var i=0; i<valist.length;i++) {
if (valist[i]==this.oval[j]) {
found=true;
break;
}
}
if (!found) {
vals = this.oval[j].split("-");
cmdlist.push("no "+this.subcmd.replace(re3, vals[0]+" "+vals[1]));
}
}
return cmdlist;
}
} else if (this.ctype == "aggregate_loc_spec_ovr") {
cmd = new Array();
vals = new Array();
if (isExpanded) {
for (var i=0; i<vm.options.length; i++) {
vals[vals.length]=vm.options[i].value;
}
} else {
vals=this.val;
}
if (this.oval==null)
this.oval=new Array();
for (j=0; j<this.oval.length; j++) {
if (this.oval[j]==null) continue;
found=false;
for (var i=0; i<vals.length; i++) {
val = vals[i];
if (this.oval[j] == val)
{
found=true;
break;
}
}
if (!found && !saveAsMode) {
if (str=this.oval[j].match(/AP (.*) band (.*)/)) {
apname = "\""+str[1]+"\"";
band = "\""+str[2]+"\"";
re1= /\$ap_name\$/g;
re2= /\$spectrum_band\$/g;
cmd[cmd.length]="no " + this.subcmd.replace(re1, apname).replace(re2, band);
}
}
}
for (var i=0; i<vals.length; i++) {
found=false;
val = vals[i];
for (j=0; j<this.oval.length; j++) {
if (this.oval[j] == val)
{
found=true;
break;
}
}
if (!found || saveAsMode) {
if (str=val.match(/AP (.*) band (.*)/)) {
apname = "\""+str[1]+"\"";
band = "\""+str[2]+"\"";
re1= /\$ap_name\$/g;
re2= /\$spectrum_band\$/g;
cmd[cmd.length]=this.subcmd.replace(re1, apname).replace(re2, band);
}
}
}
return cmd;
} else if (this.ctype == "aggregate_anqp_nai_realm_auth_param_type") {
cmd = new Array();
vals = new Array();
if (isExpanded) {
for (var i=0; i<vm.options.length; i++) {
vals[vals.length]=vm.options[i].value;
}
} else {
vals=this.val;
}
if (this.oval==null) {
this.oval=new Array();
}
for (j=0; j<this.oval.length; j++) {
if (this.oval[j]==null) continue;
found=false;
for (var i=0; i<vals.length; i++) {
val = vals[i];
if (this.oval[j] == val) {
found=true;
break;
}
}
if (!found && !saveAsMode) {
if (str=this.oval[j].match(/(.*) (.*)/)) {
id = "\""+str[1]+"\"";
value = "\""+str[2]+"\"";
re1= /\$id\$/g;
re2= /\$value\$/g;
cmd[cmd.length]="no " + this.subcmd.replace(re1, id).replace(re2, value);
}
}
}
for (var i=0; i<vals.length; i++) {
found=false;
val = vals[i];
for (j=0; j<this.oval.length; j++) {
if (this.oval[j] == val) {
found=true;
break;
}
}
if (!found || saveAsMode) {
if (str=val.match(/(.*) (.*)/)) {
id = "\""+str[1]+"\"";
value = "\""+str[2]+"\"";
re1= /\$id\$/g;
re2= /\$value\$/g;
cmd[cmd.length]=this.subcmd.replace(re1, id).replace(re2, value);
}
}
}
return cmd;
} else if (this.ctype == "aggregate_bw_alloc") {
cmd = new Array();
vals = new Array();
if (isExpanded) {
for (var i=0; i<vm.options.length; i++) {
vals[vals.length]=vm.options[i].value;
}
} else {
vals=this.val;
}
if (this.oval==null)
this.oval=new Array();
for (j=0; j<this.oval.length; j++) {
if (this.oval[j]==null) continue;
found=false;
for (var i=0; i<vals.length; i++) {
val = vals[i];
if (this.oval[j] == val)
{
found=true;
break;
}
}
if (!found && !saveAsMode) {
if (this.oval[j].match(new RegExp("(.*) (.*)% (.*)"))) {
pc = RegExp.$2;
vap = "\""+RegExp.$1+"\"";
hlimit=RegExp.$3;
re1= /\$virtual_ap\$/g;
re2= /\$share\$/g;
re3=/\[enforcement \$hard_limit\$\]/g;
cmd[cmd.length]="no " + this.subcmd.replace(re1, vap).replace(re2, pc).replace(re3, "enforcement "+hlimit);
}
}
}
for (var i=0; i<vals.length; i++) {
found=false;
val = vals[i];
for (j=0; j<this.oval.length; j++) {
if (this.oval[j] == val)
{
found=true;
break;
}
}
if (!found || saveAsMode) {
if (val.match(new RegExp("(.*) (.*)% (.*)"))) {
pc = RegExp.$2;
vap = "\""+RegExp.$1+"\"";
hlimit=RegExp.$3;
re1= /\$virtual_ap\$/g;
re2= /\$share\$/g;
re3=/\[enforcement \$hard_limit\$\]/g;
cmd[cmd.length]=this.subcmd.replace(re1, vap).replace(re2, pc).replace(re3,"enforcement "+hlimit);
}
}
}
return cmd;
} else if (this.ctype == "aggregate_ext_server") {
cmd = new Array();
vals = new Array();
var cmd_base = this.basename === 'firewall' ? 'firewall' : 'server';
this.subcmd = cmd_base + " host $host$ port $port$";
if (isExpanded) {
for (var i=0; i<vm.options.length; i++) {
vals[vals.length]=vm.options[i].value;
}
} else {
vals=this.val;
}
if (this.oval==null)
this.oval=new Array();
for (j=0; j<this.oval.length; j++) {
if (this.oval[j]==null) continue;
found=false;
for (var i=0; i<vals.length; i++) {
val = vals[i];
if (this.oval[j] == val)
{
found=true;
break;
}
}
if (!found && !saveAsMode) {
if (this.oval[j].match(new RegExp("(.*):(.*) (.*)/(.*)"))) {
host = "\""+RegExp.$1+"\"";
port= RegExp.$2;
user ="\""+RegExp.$3+"\"";
pwd ="\""+RegExp.$4+"\"";
re_port= /\$port\$/g;
re_host= /\$host\$/g;
re_user=/\[username \$username\$/g;
re_pwd=/\passwd \$passwd\$]/g;
cmd[cmd.length]="no " + this.subcmd.replace(re_host, host).replace(re_port, port).replace(re_user, "username "+user).replace(re_pwd, "passwd"+pwd);
}
}
}
for (var i=0; i<vals.length; i++) {
found=false;
val = vals[i];
for (j=0; j<this.oval.length; j++) {
if (this.oval[j] == val)
{
found=true;
break;
}
}
if (!found || saveAsMode) {
var cmd_base = this.basename === 'firewall' ? 'firewall' : 'server';
this.subcmd = cmd_base + " host $host$ port $port$ [username $username$ passwd $passwd$]";
if (val.match(new RegExp("(.*):(.*) (.*)/(.*)"))) {
host = "\""+RegExp.$1+"\"";
port= RegExp.$2;
user ="\""+RegExp.$3+"\"";
pwd ="\""+RegExp.$4+"\"";
re_port= /\$port\$/g;
re_host= /\$host\$/g;
re_user=/\[username \$username\$/g;
re_pwd=/\passwd \$passwd\$]/g;
cmd[cmd.length]=this.subcmd.replace(re_host, host).replace(re_port, port).replace(re_user, "username "+user).replace(re_pwd, "passwd "+pwd);
}
}
}
return cmd;
} else if (this.ctype == "aggregate_routing_prof_type") {
cmd = new Array();
vals = new Array();
if (isExpanded) {
for (var i=0; i<vm.options.length; i++) {
vals[vals.length]=vm.options[i].value;
}
} else {
vals=this.val;
}
if (this.oval==null)
this.oval=new Array();
for (j=0; j<this.oval.length; j++) {
if (this.oval[j]==null) continue;
found=false;
for (var i=0; i<vals.length; i++) {
val = vals[i];
if (this.oval[j] == val)
{
found=true;
break;
}
}
if (!found && !saveAsMode) {
if (this.oval[j].match(new RegExp("(.*) (.*) (.*) (.*)"))) {
sb = RegExp.$1;
mk = RegExp.$2;
gw = RegExp.$3;
mt = RegExp.$4;
re1= /\$subnet\$/g;
re2= /\$mask\$/g;
re3= /\$gwip\$/g;
re4= /\[\$metric\$\]/g;
cmd[cmd.length]="no " + this.subcmd.replace(re1, sb).replace(re2, mk).replace(re3, gw).replace(re4, mt);
}
}
}
for (var i=0; i<vals.length; i++) {
found=false;
val = vals[i];
for (j=0; j<this.oval.length; j++) {
if (this.oval[j] == val)
{
found=true;
break;
}
}
if (!found || saveAsMode) {
if (val.match(new RegExp("(.*) (.*) (.*) (.*)"))) {
sb = RegExp.$1;
mk = RegExp.$2;
gw = RegExp.$3;
mt = RegExp.$4;
re1= /\$subnet\$/g;
re2= /\$mask\$/g;
re3= /\$gwip\$/g;
re4= /\[\$metric\$\]/g;
cmd[cmd.length]=this.subcmd.replace(re1, sb).replace(re2, mk).replace(re3, gw).replace(re4, mt);
}
}
}
return cmd;
} else if (this.ctype == "aggregate_via_client_wlan_profiles_t" || this.ctype == "aggregate_via_auth_profiles_t" ||
this.ctype == "aggregate_via_web_auth_profiles_t") {
cmd = new Array();
vals = new Array();
var regex = new RegExp("(.*)/(.*)");
if (isExpanded) {
for (var i=0; i<vm.options.length; i++) {
vals[vals.length]=vm.options[i].value;
}
} else {
vals=this.val;
}
if (this.ctype == "aggregate_via_web_auth_profiles_t") {
regex = new RegExp("(.*)/(.*)/(.*)");
for (var i = 0; i < vals.length; i++) {
if (vals[i].match(regex)) {
vals[i] = RegExp.$1 + "/" + RegExp.$2;
}
}
}
if (this.oval==null)
this.oval=new Array();
var nocount = 0;
for (j=0; j<this.oval.length; j++) {
if (this.oval[j]==null) continue;
var ovalue = this.oval[j];
if (ovalue.match(regex)) {
ovalue = RegExp.$1 + "/" + RegExp.$2;
}
found=false;
for (var i=0; i<vals.length; i++) {
val = vals[i];
if (ovalue == val)
{
found=true;
break;
}
}
if (!found && !saveAsMode) {
if (this.oval[j].match(regex)) {
var position = RegExp.$1;
var profile = "\""+RegExp.$2+"\"";
if (nocount > 0) {
position -= nocount;
}
re1= /\$position\$/g;
re2= /\$profile\$/g;
re3= /\[/g;
re4= /\]/g;
cmd[cmd.length]="no " + this.subcmd.replace(re1, position).replace(re2, profile).replace(re3, "").replace(re4, "");
nocount++;
}
}
}
for (var i=0; i<vals.length; i++) {
found=false;
val = vals[i];
for (j=0; j<this.oval.length; j++) {
var ovalue = this.oval[j];
if (ovalue.match(regex)) {
ovalue = RegExp.$1 + "/" + RegExp.$2;
}
if (ovalue == val)
{
found=true;
break;
}
}
if (!found || saveAsMode) {
if (val.match(new RegExp("(.*)/(.*)"))) {
var position = RegExp.$1;
var profile = "\""+RegExp.$2+"\"";
re1= /\$position\$/g;
re2= /\$profile\$/g;
re3= /\[/g;
re4= /\]/g;
cmd[cmd.length]=this.subcmd.replace(re1, position).replace(re2, profile).replace(re3, "").replace(re4, "");
}
}
}
var yescount = 0;
for (var i=0; i<vals.length; i++) {
found=false;
val = vals[i];
for (j=0; j<this.oval.length; j++) {
var ovalue = this.oval[j];
if (ovalue.match(regex)) {
ovalue = RegExp.$1 + "/" + RegExp.$2;
}
if (ovalue == val && i == j)
{
found=true;
break;
}
}
if ((!found || saveAsMode)) {
if (val.match(new RegExp("(.*)/(.*)"))) {
var p = parseInt(RegExp.$1);
if (i + nocount < p) {
var position = i;
var profile = "\""+RegExp.$2+"\"";
re1= /\$position\$/g;
re2= /\$profile\$/g;
re3= /\[/g;
re4= /\]/g;
cmd[cmd.length]=this.subcmd.replace(re1, position).replace(re2, profile).replace(re3, "").replace(re4, "");
yescount++;
}
}
}
}
return cmd;
} else if (this.ctype == "aggregate_via_ca_certs_t") {
cmd = new Array();
vals = new Array();
if (isExpanded) {
for (var i=0; i<vm.options.length; i++) {
vals[vals.length]=vm.options[i].value;
}
} else {
vals=this.val;
}
if (this.oval==null)
this.oval=new Array();
for (j=0; j<this.oval.length; j++) {
if (this.oval[j]==null) continue;
found=false;
for (var i=0; i<vals.length; i++) {
val = vals[i];
if (this.oval[j] == val)
{
found=true;
break;
}
}
if (!found && !saveAsMode) {
if (this.oval[j].match(new RegExp("(.*)"))) {
var cert = RegExp.$1;
re1= /\$cert\$/g;
cmd[cmd.length]="no " + this.subcmd.replace(re1, cert);
}
}
}
for (var i=0; i<vals.length; i++) {
found=false;
val = vals[i];
for (j=0; j<this.oval.length; j++) {
if (this.oval[j] == val)
{
found=true;
break;
}
}
if (!found || saveAsMode) {
if (val.match(new RegExp("(.*)"))) {
var cert = RegExp.$1;
re1= /\$cert\$/g;
cmd[cmd.length]=this.subcmd.replace(re1, cert);
}
}
}
return cmd;
} else if (this.ctype == "aggregate_via_controller_list_t") {
cmd = new Array();
vals = new Array();
if (isExpanded) {
for (var i=0; i<vm.options.length; i++) {
vals[vals.length]=vm.options[i].value;
}
} else {
vals=this.val;
}
if (this.oval==null)
this.oval=new Array();
var nocount = 0;
for (j=0; j<this.oval.length; j++) {
if (this.oval[j]==null) continue;
found=false;
for (var i=0; i<vals.length; i++) {
val = vals[i];
if (this.oval[j] == val)
{
found=true;
break;
}
}
if (!found && !saveAsMode) {
if (this.oval[j].match(new RegExp("(.*)/(.*)/(.*)/(.*)"))) {
var position = RegExp.$1;
var addr = RegExp.$2;
var internal_ip = RegExp.$3;
var desc = "\""+RegExp.$4+"\"";
if (nocount > 0) {
position -= nocount;
}
re1= /\$addr\$/g;
re2= /\$internal_ip\$/g;
re3= /\$description\$/g;
re4= /\$position\$/g;
re5= /\[/g;
re6= /\]/g;
cmd[cmd.length]="no " + this.subcmd.replace(re1, addr).replace(re2, internal_ip).replace(re3, desc).replace(re4, position).replace(re5, "").replace(re6, "");
nocount++;
}
}
}
for (var i=0; i<vals.length; i++) {
found=false;
val = vals[i];
for (j=0; j<this.oval.length; j++) {
if (this.oval[j] == val)
{
found=true;
break;
}
}
if (!found || saveAsMode) {
if (val.match(new RegExp("(.*)/(.*)/(.*)/(.*)"))) {
var position = RegExp.$1;
var addr = RegExp.$2;
var internal_ip = RegExp.$3;
var desc = "\""+RegExp.$4+"\"";
re1= /\$addr\$/g;
re2= /\$internal_ip\$/g;
re3= /\$description\$/g;
re4= /\$position\$/g;
re5= /\[/g;
re6= /\]/g;
cmd[cmd.length]=this.subcmd.replace(re1, addr).replace(re2, internal_ip).replace(re3, desc).replace(re4, position).replace(re5, "").replace(re6, "");
}
}
}
var yescount = 0;
for (var i=0; i<vals.length; i++) {
found=false;
val = vals[i];
for (j=0; j<this.oval.length; j++) {
if (this.oval[j] == val && i == j)
{
found=true;
break;
}
}
if (!found || saveAsMode) {
if (val.match(new RegExp("(.*)/(.*)/(.*)/(.*)"))) {
var p = parseInt(RegExp.$1);
if (i + nocount < p) {
var position = i;
var addr = RegExp.$2;
var internal_ip = RegExp.$3;
var desc = "\""+RegExp.$4+"\"";
re1= /\$addr\$/g;
re2= /\$internal_ip\$/g;
re3= /\$description\$/g;
re4= /\$position\$/g;
re5= /\[/g;
re6= /\]/g;
cmd[cmd.length]=this.subcmd.replace(re1, addr).replace(re2, internal_ip).replace(re3, desc).replace(re4, position).replace(re5, "").replace(re6, "");
yescount++;
}
}
}
}
return cmd;
}  else if (this.ctype == "aggregate_via_dn_profiles_t") {
var cmd = new Array(),
vals = new Array(),
re1= /\$CN\$/g,
re2= /\$ORG\$/g,
re3= /\$OU\$/g,
re4= /\$Country\$/g,
re5= /\[/g,
re6= /\]/g;
if (isExpanded) {
for (var i=0; i<vm.options.length; i++) {
vals[vals.length]=vm.options[i].value;
}
} else {
vals=this.val;
}
if (this.oval==null)
this.oval=new Array();
var nocount = 0;
for (j=0; j<this.oval.length; j++) {
if (this.oval[j]==null) continue;
found=false;
for (var i=0; i<vals.length; i++) {
val = vals[i];
if (this.oval[j] == val)
{
found=true;
break;
}
}
if (!found && !saveAsMode) {
if (this.oval[j].match(new RegExp("(.*)/(.*)/(.*)/(.*)"))) {
var cn = RegExp.$1,
org = RegExp.$2,
ou = RegExp.$3,
country = RegExp.$4;
cmd[cmd.length]="no " + this.subcmd.replace(re1, cn).replace(re2, org).replace(re3, ou).replace(re4, country).replace(re5, "").replace(re6, "");
nocount++;
}
}
}
for (var i=0; i<vals.length; i++) {
found=false;
val = vals[i];
for (j=0; j<this.oval.length; j++) {
if (this.oval[j] == val)
{
found=true;
break;
}
}
if (!found || saveAsMode) {
if (val.match(new RegExp("(.*)/(.*)/(.*)/(.*)"))) {
var cn = RegExp.$1,
org = RegExp.$2,
ou = RegExp.$3,
country = RegExp.$4;
cmd[cmd.length]=this.subcmd.replace(re1, cn).replace(re2, org).replace(re3, ou).replace(re4, country).replace(re5, "").replace(re6, "");
}
}
}
return cmd;
} else if (this.ctype == "aggregate_via_whitelist_traffic_t") {
cmd = new Array();
vals = new Array();
if (isExpanded) {
for (var i=0; i<vm.options.length; i++) {
vals[vals.length]=vm.options[i].value;
}
} else {
vals=this.val;
}
if (this.oval==null)
this.oval=new Array();
var nocount = 0;
for (j=0; j<this.oval.length; j++) {
if (this.oval[j]==null) continue;
found=false;
for (var i=0; i<vals.length; i++) {
val = vals[i];
if (this.oval[j] == val)
{
found=true;
break;
}
}
if (!found && !saveAsMode) {
if (this.oval[j].match(new RegExp("(.*)/(.*)/(.*)/(.*)"))) {
var position = RegExp.$1;
var addr = RegExp.$2;
var netmask = RegExp.$3;
var desc = "\""+RegExp.$4+"\"";
if (nocount > 0) {
position -= nocount;
}
var re1= /\$addr\$/g;
var re2= /\$netmask\$/g;
var re3= /\$description\$/g;
var re4= /\$position\$/g;
var re5= /\[/g;
var re6= /\]/g;
cmd[cmd.length]="no " + this.subcmd.replace(re1, addr).replace(re2, netmask).replace(re3, desc).replace(re4, position).replace(re5, "").replace(re6, "");
nocount++;
}
}
}
for (var i=0; i<vals.length; i++) {
found=false;
val = vals[i];
for (j=0; j<this.oval.length; j++) {
if (this.oval[j] == val)
{
found=true;
break;
}
}
if (!found || saveAsMode) {
if (val.match(new RegExp("(.*)/(.*)/(.*)/(.*)"))) {
var position = RegExp.$1;
var addr = RegExp.$2;
var netmask = RegExp.$3;
var desc = "\""+RegExp.$4+"\"";
var re1= /\$addr\$/g;
var re2= /\$netmask\$/g;
var re3= /\$description\$/g;
var re4= /\$position\$/g;
var re5= /\[/g;
var re6= /\]/g;
cmd[cmd.length]=this.subcmd.replace(re1, addr).replace(re2, netmask).replace(re3, desc).replace(re4, position).replace(re5, "").replace(re6, "");
}
}
}
var yescount = 0;
for (var i=0; i<vals.length; i++) {
found=false;
val = vals[i];
for (j=0; j<this.oval.length; j++) {
if (this.oval[j] == val && i == j)
{
found=true;
break;
}
}
if (!found || saveAsMode) {
if (val.match(new RegExp("(.*)/(.*)/(.*)/(.*)"))) {
var p = parseInt(RegExp.$1);
if (i + nocount < p) {
var position = i;
var addr = RegExp.$2;
var netmask = RegExp.$3;
var desc = "\""+RegExp.$4+"\"";
var re1= /\$addr\$/g;
var re2= /\$netmask\$/g;
var re3= /\$description\$/g;
var re4= /\$position\$/g;
var re5= /\[/g;
var re6= /\]/g;
cmd[cmd.length]=this.subcmd.replace(re1, addr).replace(re2, netmask).replace(re3, desc).replace(re4, position).replace(re5, "").replace(re6, "");
yescount++;
}
}
}
}
return cmd;
} else if (this.ctype == "aggregate_via_ipsec_cryptomap_t") {
cmd = new Array();
if (isExpanded) {
if (vm.selectedIndex != -1)
{
val = vm.options[vm.selectedIndex].value;
}
} else {
val = this.val;
}
if (this.oval != val || saveAsMode)
{
if (val.match(new RegExp("(.*)/(.*)"))) {
var map = "\""+RegExp.$1+"\"";
var number = RegExp.$2;
re1= /\$map\$/g;
re2= /\$number\$/g;
cmd[cmd.length] = this.subcmd.replace(re1, map).replace(re2, number);
}
}
return cmd;
} else if (this.ctype == "aggregate_via_split_tunnel_t" || this.ctype == "aggregate_via_block_traffic_profiles_t" || this.ctype == "aggregate_pattern") {
cmd = new Array();
vals = new Array();
if (isExpanded) {
for (var i=0; i<vm.options.length; i++) {
vals[vals.length]=vm.options[i].value;
}
} else {
vals=this.val;
}
if (this.oval==null)
this.oval=new Array();
for (j=0; j<this.oval.length; j++) {
if (this.oval[j]==null) continue;
found=false;
for (var i=0; i<vals.length; i++) {
val = vals[i];
if (this.oval[j] == val)
{
found=true;
break;
}
}
if (!found && !saveAsMode) {
if(this.ctype == 'aggregate_pattern') {
if (this.oval[j].match(new RegExp("(.*)/(.*)"))) {
var dns = '"' + RegExp.$1 + '"';
var service_prov = '"' + RegExp.$2 + '"';
re1= /\$dns_pattern\$/g;
re2= /\$service_provider\$/g;
cmd[cmd.length]="no " +this.subcmd.replace(re1, dns).replace(re2, service_prov);
}
} else {
if (this.oval[j].match(new RegExp("(.*)/(.*)"))) {
var ip = RegExp.$1;
var mask = RegExp.$2;
re1= /\$addr\$/g;
re2= /\$mask\$/g;
cmd[cmd.length]="no " + this.subcmd.replace(re1, ip).replace(re2, mask);
}
}
}
}
for (var i=0; i<vals.length; i++) {
found=false;
val = vals[i];
for (j=0; j<this.oval.length; j++) {
if (this.oval[j] == val)
{
found=true;
break;
}
}
if (!found || saveAsMode) {
if(this.ctype == 'aggregate_pattern') {
if (val.match(new RegExp("(.*)/(.*)"))) {
var dns = '"' + RegExp.$1 + '"';
var service_prov = '"' + RegExp.$2 + '"';
re1= /\$dns_pattern\$/g;
re2= /\$service_provider\$/g;
cmd[cmd.length]=this.subcmd.replace(re1, dns).replace(re2, service_prov);
}
}else{
if (val.match(new RegExp("(.*)/(.*)"))) {
var ip = RegExp.$1;
var mask = RegExp.$2;
re1= /\$addr\$/g;
re2= /\$mask\$/g;
cmd[cmd.length]=this.subcmd.replace(re1, ip).replace(re2, mask);
}
}
}
}
return cmd;
}  else if (this.ctype == "aggregate_rad_mod_avp"){
cmd = new Array();
vals = new Array();
if (isExpanded) {
var optLength = vm.options.length;
for (var i = 0; i < optLength; i++) {
vals.push(vm.options[i].value);
}
} else {
vals = this.val;
}
if (this.oval == null)
this.oval = new Array();
var oldValueLength = this.oval.length,
valLength = vals.length;
for (j = 0; j < oldValueLength; j++) {
if (this.oval[j] == null) continue;
found = false;
for (var i = 0; i < valLength ; i++) {
val = vals[i];
if (this.oval[j] == val) {
found = true;
break;
}
}
if (!found && !saveAsMode) {
if (this.oval[j].match(new RegExp("(.*) static|dynamic (.*)"))) {
var name = this.oval[j].split(" ")[0];
cmd[cmd.length] = "no include " +name;
}
}
}
for (var i = 0; i < valLength; i++) {
found = false;
val = vals[i];
for (j = 0; j < oldValueLength; j++) {
if (this.oval[j] == val) {
found = true;
break;
}
}
if (!found || saveAsMode) {
if (val.match(new RegExp("(.*) static (.*)"))) {
var name = RegExp.$1,
stringVal = RegExp.$2,
re1 = /\$name\$/g,
re2 = /\$strvalue\$/g;
cmd[cmd.length] = "include "+name+" static "+stringVal;
} else if(val.match(new RegExp("(.*) dynamic (.*)"))){
var name = RegExp.$1,
stringVal = RegExp.$2;
cmd[cmd.length] = "include "+name+" dynamic "+stringVal;
}
}
}
return cmd;
}
else if (this.ctype == "aggregate_ipm_power_reduction_steps_priorities_t"){
cmd = new Array();
vals = new Array();
if (isExpanded) {
var optLength = vm.options.length;
for (var i = 0; i < optLength; i++) {
vals.push(vm.options[i].value);
}
} else {
vals = this.val;
}
if (this.oval == null)
this.oval = new Array();
var oldValueLength = this.oval.length,
valLength = vals.length;
for (j = 0; j < oldValueLength; j++) {
if (this.oval[j] == null) continue;
found = false;
for (var i = 0; i < valLength ; i++) {
val = vals[i];
if (this.oval[j] == val) {
found = true;
break;
}
}
if (!found && !saveAsMode) {
if (this.oval[j].indexOf("/priority:")!==-1) {
var ipmValue = this.oval[j].split("/priority:"),
ipmName = ipmValue[0],
priority = ipmValue[1];
re1 = /\$ipm_step\$/g;
re2 = /\$ipm_step_priority\$/g;
cmd[cmd.length] = "no " +this.subcmd.replace(re1, ipmName).replace(re2,priority);
}
}
}
var ipmStepObj = this.aggregate_type.ipm_step.selections;
if(vm.options.length < 1){
var priority = 1;
for(key in ipmStepObj) {
re1 = /\$ipm_step\$/g;
re2 = /\$ipm_step_priority\$/g;
cmd.push(this.subcmd.replace(re1, ipmStepObj[key].val).replace(re2,priority));
priority ++;
}
}
for (var i = 0; i < valLength; i++) {
found = false;
val = vals[i];
for (j = 0; j < oldValueLength; j++) {
if (this.oval[j] == val) {
found = true;
break;
}
}
if (!found || saveAsMode) {
if (val.indexOf("/priority:")!==-1) {
var ipmValue = val.split("/priority:"),
ipmName = ipmValue[0],
priority = ipmValue[1];
re1 = /\$ipm_step\$/g;
re2 = /\$ipm_step_priority\$/g;
cmd[cmd.length] = this.subcmd.replace(re1, ipmName).replace(re2,priority);
}
}
}
return cmd;
}
else if (this.ctype == "aggregate_striping_ip_type") {
cmd = new Array();
vals = new Array();
if (isExpanded) {
for (var i = 0; i < vm.options.length; i++) {
vals[vals.length] = vm.options[i].value;
}
} else {
vals = this.val;
}
if (this.oval == null)
this.oval = new Array();
for (j = 0; j < this.oval.length; j++) {
if (this.oval[j] == null) continue;
found = false;
for (var i = 0; i < vals.length; i++) {
val = vals[i];
if (this.oval[j] == val) {
found = true;
break;
}
}
if (!found && !saveAsMode) {
if (this.oval[j].match(new RegExp("(.*) LMS (.*)"))) {
var ip = RegExp.$1;
var lms = RegExp.$2;
re1 = /\$ip\$/g;
re2 = /\[lms \$lms\$\]/g;
if (lms != '') {
cmd[cmd.length] = "no " + this.subcmd.replace(re1, ip).replace(re2, 'lms ' + lms);
} else {
cmd[cmd.length] = "no " + this.subcmd.replace(re1, ip).replace(re2, '');
}
}
}
}
for (var i = 0; i < vals.length; i++) {
found = false;
val = vals[i];
for (j = 0; j < this.oval.length; j++) {
if (this.oval[j] == val) {
found = true;
break;
}
}
if (!found || saveAsMode) {
if (val.match(new RegExp("(.*) LMS (.*)"))) {
var ip = RegExp.$1;
var lms = RegExp.$2;
re1 = /\$ip\$/g;
re2 = /\[lms \$lms\$\]/g;
if (lms != '') {
cmd[cmd.length] = this.subcmd.replace(re1, ip).replace(re2, 'lms ' + lms);
} else {
cmd[cmd.length] = this.subcmd.replace(re1, ip).replace(re2, '');
}
}
}
}
return cmd;
} else if (this.ctype == "aggregate_ha_prof_type" || this.ctype == "aggregate_ha_prof_type_v6") {
cmd = new Array();
vals = new Array();
if (isExpanded) {
for (var i=0; i<vm.options.length; i++) {
vals[vals.length]=vm.options[i].value;
}
} else {
vals=this.val;
}
if (this.oval==null)
this.oval=new Array();
for (j=0; j<this.oval.length; j++) {
if (this.oval[j]==null) continue;
found=false;
for (var i=0; i<vals.length; i++) {
this.oval[j] = this.oval[j].replace(" ", "/");
val = vals[i];
if (this.oval[j] == val)
{
found=true;
break;
}
}
if (!found && !saveAsMode) {
if (this.oval[j].match(new RegExp("(.*)/(.*)"))) {
var ip = RegExp.$1;
var role = RegExp.$2;
if(this.ctype == "aggregate_ha_prof_type") {
re1= /\$ip\$/g;
re2= /\$role\$/g;
} else {
re1= /\$ipv6\$/g;
re2= /\$role\$/g;
}
cmd[cmd.length]="no " + this.subcmd.replace(re1, ip).replace(re2, role);
}
}
}
for (var i=0; i<vals.length; i++) {
found=false;
val = vals[i];
for (j=0; j<this.oval.length; j++) {
this.oval[j] = this.oval[j].replace(" ", "/");
if (this.oval[j] == val)
{
found=true;
break;
}
}
if (!found || saveAsMode) {
if (val.match(new RegExp("(.*)/(.*)"))) {
var ip = RegExp.$1;
var role = RegExp.$2;
if(this.ctype == "aggregate_ha_prof_type") {
re1= /\$ip\$/g;
re2= /\$role\$/g;
} else {
re1= /\$ipv6\$/g;
re2= /\$role\$/g;
}
cmd[cmd.length]=this.subcmd.replace(re1, ip).replace(re2, role);
}
}
}
return cmd;
} else if(this.ctype == "nchannel" || this.ctype == "chan_pair" || this.ctype == "chan_group_80mhz"|| this.ctype == "chan_group_160mhz") {
cmd = new Array();
if(this.basename == "valid_11a_80mhz_chan_group" || this.basename == "valid_11a_40mhz_chan_pair_nd" || this.basename == "valid_11b_40mhz_chan_pair_nd"||this.basename == "valid_11a_160mhz_chan_group" ) {
if (isExpanded) {
if (vm.value!=null && JsspCore.trim(vm.value)!=null) {
val = JsspCore.trim(vm.value);
}
} else {
for (var i=0; i<this.val.length; i++) {
if (i>0)
val += " ";
val += this.val[i];
}
}
if (this.oval==null) this.oval=new Array();
if (val!=null && val.length>0) {
vals=val.split(" ");
} else {
vals = new Array();
}
var ix = 0, odval = [], oval = [];
if (saveAsMode) {
if(this.basename == "valid_11a_40mhz_chan_pair_nd") {
odval = RfPlanChannelList.ahtDefaultChannels(gHashbuf["country_code"]);
}else if(this.basename == "valid_11a_80mhz_chan_group") {
odval = RfPlanChannelList.avhtDefaultChannels(gHashbuf["country_code"]);
} else if(this.basename == "valid_11a_160mhz_chan_group") {
odval = RfPlanChannelList.avht160DefaultChannels(gHashbuf["country_code"]);
} else {
odval = RfPlanChannelList.ghtDefaultChannels(gHashbuf["country_code"]);
}
for(ix=0; ix<odval.length; ix++) {
oval.push(odval[ix]+"-"+(odval[ix]+4));
}
} else {
oval = this.oval;
}
for (var i=0; i<oval.length; i++) {
found=false;
for (var j=0; j<vals.length; j++) {
if (oval[i] == vals[j]) {
found = true;
break;
}
}
if ( !found )
{
var toval=oval[i];
if(typeof(oval[i]) == "number")
toval = oval[i].toString();
cmd.push("no " + this.subcmd + " " + escquote(toval));
}
}
for (var i=0; i<vals.length; i++) {
found=false;
for (var j=0; j<oval.length; j++) {
if (oval[j] == vals[i]) {
found = true;
break;
}
}
if ( !found )
{
cmd.push(this.subcmd + " " + vals[i]);
}
}
} else {
var wChan = document.getElementsByName("channelWidth");
var newVal = "";
if (isExpanded) {
if (wChan[1].checked) {
var channelSign = "";
if (document.getElementById("secChanCont") && document.getElementById("secChanCont").style.display != "none"  ) {
var sChan = document.getElementsByName("40schannel");
if (sChan[0].checked){
channelSign = "+" ;
}else{
channelSign = "-" ;
}
}
if(channelSign == "") {
var posChannelAppValues = [1,2,3,4,36,44,52,60,100,108,116,124,132,140,149,157];
var negChannelAppValues = [8,9,10,11,40,48,56,64,104,112,120,128,136,153,161];
for ( var i = 0; i < posChannelAppValues.length; i++) {
if (vm.value == posChannelAppValues[i]) {
channelSign = "+";
break;
}
}
if (channelSign == "") {
for ( var i = 0; i < negChannelAppValues.length; i++) {
if (vm.value == negChannelAppValues[i]) {
channelSign = "-";
break;
}
}
}
}
if (channelSign == "") {
channelSign = "+" ;
}
newVal = vm.value + "" + channelSign;
} else if (wChan[2] && wChan[2].checked) {
newVal = vm.value + "E";
} else if (wChan[3] && wChan[3].checked) {
var secChannel  = document.getElementsByName(this.name + "80mhzsecondary_channel");
if(secChannel && secChannel[0] ){
newVal = vm.value + "E" + "+" + secChannel[0].value + "E";
}
} else if (wChan[4] && wChan[4].checked){
newVal = vm.value + "S";
}else {
newVal = vm.value;
}
} else {
newVal = this.val;
}
if(this.oval != newVal) {
if(vm.value.length == 0)
cmd[cmd.length] = "no "+this.subcmd;
else
cmd[cmd.length] = this.subcmd+" "+newVal;
}
}
return cmd;
} else if(this.basename == "masterclear" && this.ctype == "inttext") {
this.oval = JsspCore.trim(this.val);
if (JsspCore.trim(vm.value) == "1")
return "master clear";
} else if (this.opts && this.opts["multiple"]) {
cmd = new Array();
if (this.basename == "valid_11a_channel" || this.basename == "valid_11b_channel") {
if (isExpanded) {
if (vm.value!=null && JsspCore.trim(vm.value)!=null) {
val = JsspCore.trim(vm.value);
}
} else {
for (var i=0; i<this.val.length; i++) {
if (i>0)
val += " ";
val += this.val[i];
}
}
if (this.oval==null) this.oval=new Array();
if (val!=null && val.length>0) {
vals=val.split(" ");
} else {
vals = new Array();
}
var oval = "";
if (saveAsMode) {
if (this.basename == "valid_11a_channel") {
oval = RfPlanChannelList.aDefaultChannels(gHashbuf["country_code"]);
} else if(this.basename == "valid_11a_40mhz_chan_pair_nd") {
oval = RfPlanChannelList.ahtChannels(gHashbuf["country_code"]);
}else if(this.basename == "valid_11a_80mhz_chan_group") {
oval = RfPlanChannelList.avhtChannels(gHashbuf["country_code"]);
}else if(this.basename == "valid_11a_160mhz_chan_group") {
oval = RfPlanChannelList.avht160Channels(gHashbuf["country_code"]);
}
else {
oval = RfPlanChannelList.gDefaultChannels(gHashbuf["country_code"]);
}
} else {
oval = this.oval;
}
for (var i=0; i<oval.length; i++) {
found=false;
for (var j=0; j<vals.length; j++) {
if (oval[i] == vals[j]) {
found = true;
break;
}
}
if ( !found )
{
if(typeof(oval[i]) == "number")
oval[i] = oval[i].toString();
cmd.push("no " + this.subcmd + " " + escquote(oval[i]));
}
}
for (var i=0; i<vals.length; i++) {
found=false;
for (var j=0; j<oval.length; j++) {
if (oval[j] == vals[i]) {
found = true;
break;
}
}
if ( !found )
{
cmd.push(this.subcmd + " " + vals[i]);
}
}
return cmd;
}
vals = new Array();
if (isExpanded) {
for (var i=0; i<vm.options.length; i++) {
vals[vals.length]=vm.options[i].value;
}
} else {
vals=this.val;
}
for (var i=0; i<vals.length; i++) {
found=false;
val = vals[i];
for (j=0; j<this.oval.length; j++) {
if (this.oval[j] == val)
{
found=true;
break;
}
}
if (!found || saveAsMode)
cmd[cmd.length]=this.subcmd + " " + escquote(val);
}
if (this.oval!=null) {
for (j=0; j<this.oval.length; j++) {
found=false;
for (var i=0; i<vals.length; i++) {
val = vals[i];
if (this.oval[j] == val)
{
found=true;
break;
}
}
if (!found)
{
if(null != this.oval[j])
{
cmd[cmd.length]="no " + this.subcmd + " " + escquote(this.oval[j]);
}
else
{
var tmpArray = this.oval.split("");
cmd[cmd.length]="no " + this.subcmd + " " + escquote(tmpArray[j]);
}
}
}
}
return cmd;
}else if (this.basename == "vht_supported_mcs_map" && this.ctype == "vht_mcs_map") {
cmd = new Array();
var suppMCSDrpDwnObj = document.getElementsByName(this.name);
var suppMCSDrpDwnVal  = [];
for (var i=0;i<suppMCSDrpDwnObj.length;i++) {
suppMCSDrpDwnVal.push(suppMCSDrpDwnObj[i].options[suppMCSDrpDwnObj[i].selectedIndex].value);
}
suppMCSDrpDwnVal = suppMCSDrpDwnVal.toString();
if ( this.oval == suppMCSDrpDwnVal ) {
return cmd;
}
var subcmd = this.subcmd + " \"" + suppMCSDrpDwnVal + "\"";
cmd.push(subcmd);
return cmd;
} else {
if (isExpanded) {
if (vm.value!=null && JsspCore.trim(vm.value)!=null) {
if (forDisplay) {
val = vm.value;
} else {
if(this.basename=="essid")
val = vm.value;
else
val = JsspCore.trim(vm.value);
}
}
} else {
if (this.val!=null && JsspCore.trim(this.val)!=null) {
if (forDisplay) {
val = this.val;
} else {
if(this.basename=="essid") {
if(vm) {
val = vm.value;
}
} else {
val = JsspCore.trim(this.val);
}
}
}
}
var vm4 = document.getElementsByName(this.name+"-dirty")[0];
if(vm4 == undefined)
this.dirty = false;
else
this.dirty = (vm4.value=="true");
if ((opts && opts["encrypt"] && this.dirty) || this.oval != val || saveAsMode) {
if (val == "")
return new Array("no " + this.subcmd);
return new Array(this.subcmd + " " + escquote(val));
}
}
return null;
}
this.saveparm = function ()
{
if (this.ctype == "profile")
return null;
var vm = document.getElementsByName(this.name)[0];
if (vm == null)
return null;
if (this.ctype == "cbox")
{
if (vm.checked)
this.val = this.selections[0];
else
this.val = this.selections[1];
} else if (this.ctype == "select") {
if (vm.selectedIndex != -1)
{
this.val = vm.options[vm.selectedIndex].value;
}
} else if (this.ctype == "select") {
if (vm.selectedIndex != -1)
{
for (var i=vm.selectedIndex; i<vm.options.length; i++) {
if (i!=vm.selectedIndex)
this.val += ",";
this.val += vm.options[i].value;
}
}
} else if (this.ctype == "country_code") {
if (vm.selectedIndex != -1)
{
this.val = vm.options[vm.selectedIndex].value;
}
} else if (this.opts && this.opts["multiple"]) {
this.val = new Array();
for (var i=0; i<vm.options.length; i++) {
this.val[i] = vm.options[i].value;
}
} else {
this.val = vm.value;
}
}
this.validateVlanMap = function (val)
{
if (val.toLowerCase()=="all")
return true;
vranges = val.split(",");
if (vranges.length==0)
return false;
for (var i=0; i<vranges.length; i++) {
vlans = vranges[i].split("-");
if (vlans.length==1) {
v1=parseInt(vlans[0],10);
if (isNaN(v1) || v1<=0 || v1>4096)
return false;
} else if (vlans.length==2) {
v1=parseInt(vlans[0],10);
v2=parseInt(vlans[1],10);
if (isNaN(v1)||isNaN(v2))
return false;
if (!(v1>0 && v2<=4096 && v1<v2))
return false;
} else {
return false;
}
}
return true;
}
this.validatePowerLevel = function (val)
{
pwr = parseFloat(val,10);
if (isNaN(pwr))
return false;
if (pwr==127)
return true;
if (pwr<-51 || pwr>51)
return false;
return true;
}
this.validateCountryCode = function (val)
{
return true;
}
this.validatePercent = function (val)
{
var num = parseInt(val);
if (isNaN(num))
return false;
var numstr = "" + num;
if (numstr != val)
return false;
if (num <0 || num >100)
return false;
return true;
}
this.validate = function (precheck)
{
var val = "";
if (this.ctype == "profile" || this.ctype == "cbox" ||
this.ctype == "select" || this.ctype == "mselect")
return true;
var ctypestr="";
if (this.ctype != "aggregate_bw_alloc" && this.ctype != "aggregate_ip_addr_port" &&
this.ctype != "aggregate_routing_prof_type" &&
this.ctype != "aggregate_via_split_tunnel_t" && this.ctype != "aggregate_pattern" &&this.ctype != "aggregate_via_controller_list_t" && this.ctype != "aggregate_via_whitelist_traffic_t" &&
this.ctype != "aggregate_via_client_wlan_profiles_t" && this.ctype != "aggregate_via_ipsec_cryptomap_t" &&
this.ctype != "aggregate_via_ca_certs_t" && this.ctype != "aggregate_via_auth_profiles_t" &&
this.ctype != "aggregate_via_web_auth_profiles_t" && this.ctype != "aggregate_ha_prof_type" &&
this.ctype != "aggregate_ip_addr_range" && this.ctype != "aggregate_ha_prof_type_v6" &&
this.ctype != "aggregate_user_idle_tmo_t" && this.ctype != "aggregate_user_idle_tmo_cp_t" &&
this.ctype != "aggregate_via_dn_profiles_t" && this.ctype != "aggregate_cppm_username_password_type" && this.ctype != "aggregate_via_block_traffic_profiles_t"
) {
if (ctypestr=this.ctype.match(new RegExp("^aggregate_(.*)"))) {
var buf = "";
if (ctypestr && ctypestr.length>0)
{
var aggobjs = this.aggobj;
for (key in aggobjs) {
if (!aggobjs[key].validate())
return false;
}
}
return true;
}
}
if(this.ctype == "aggregate_cppm_username_password_type"){
var userName = null,
userNameValue = null,
password = null,
confirmPwd = null,
passwordValue,
confPwdValue,
dirtyFlag = null;
if (this.aggobj.cppm_username && this.aggobj.cppm_username.name) {
userName = document.getElementsByName(this.aggobj.cppm_username.name)[0];
userNameValue = (userName && userName.value) ? JsspCore.trim(userName.value) : null;
}
if(this.aggobj.cppm_password && this.aggobj.cppm_password.name){
password = document.getElementsByName(this.aggobj.cppm_password.name);
password = (password && password.length) ? password[0] : null;
confirmPwd = document.getElementsByName(this.aggobj.cppm_password.name + "-confirm");
confirmPwd = (confirmPwd && confirmPwd.length) ? confirmPwd[0] : null;
dirtyFlag = document.getElementsByName(this.aggobj.cppm_password.name + "-dirty");
dirtyFlag = (dirtyFlag && dirtyFlag.length) ? dirtyFlag[0].value : null
passwordValue = (password) ? JsspCore.trim(password.value) : null;
confPwdValue = (confirmPwd) ? JsspCore.trim(confirmPwd.value) : null;
if(dirtyFlag == "true" && userNameValue && !passwordValue && passwordValue !== "") {
alert('Please enter a valid Password.');
password.focus();
return false;
}
if(dirtyFlag == "true" &&  userNameValue && passwordValue && passwordValue.length < 6){
alert(' CPPM Password is less than 6 characters.');
password.focus();
return false;
}
if(dirtyFlag == "true" &&  userNameValue && passwordValue !== confPwdValue){
alert('Password values do not match.');
password.focus();
return false;
}
}
}
var vm = document.getElementsByName(this.name)[0];
if (vm==null || vm.value=="") {
if (this.ctype == "vlan_name_or_num") {
vm = document.getElementsByName(this.name+"_sel")[0];
}
}
if (this.opts && this.opts["multiple"]) {
if (!precheck)
return true;
vm = document.getElementsByName(this.name+"-txt")[0];
}
if (vm == null)
return true;
val = vm.value;
if (this.ctype == "inttext") {
if (val == "")
return true;
var num = parseInt(val, 10);
var intOOB = false;
if (isNaN(val) || num != val ) {
if (val.match(new RegExp("[0-9]+"))) {
intOOB = true;
} else {
alert(this.label + " value should be an integer");
vm.select();
return false;
}
}
if (this.selections!=null) {
if (intOOB || val < this.selections[0] || val > this.selections[1])
{
if (this.basename != "wep_key_size") {
alert(this.label + " value should be between " + this.selections[0] + " and " + this.selections[1]);
vm.select();
return false;
}
}
if (this.basename=="valid_11a_channel") {
re = /valid_11a_channel/g;
ccname = this.name.replace(re, "country_code");
ccElt = document.getElementsByName(ccname)[0];
cc = ccElt.value;
clist=RfPlanChannelList.aChannels(cc);
clist.sort();
for (var i=0; i<clist[i],clist[i]<=val; i++) {
if (clist[i]==val) {
return true;
}
}
alert(this.label + " value is invalid for country code "+cc);
vm.select();
return false;
} else if (this.basename == "valid_11b_channel") {
re = /valid_11g_channel/g;
ccname = this.name.replace(re, "country_code");
ccElt = document.getElementsByName(ccname)[0];
cc = ccElt.value;
clist=RfPlanChannelList.gChannels(cc);
clist.sort();
for (var i=0; i<clist[i],clist[i]<=val; i++) {
if (clist[i]==val) {
return true;
}
}
alert(this.label + " value is invalid for country code "+cc);
vm.select();
return false;
} else if (this.basename == "wep_key_size") {
if (val != "40" && val != "128") {
alert("Error: Invalid " + this.label + " " + val + ". Please enter 40 or 128.");
vm.select();
return false;
}
}
} else {
}
} else if (this.ctype == "iptext") {
if (val == "" )
return true;
if (WebUtil.validateIP(val).length> 0)
{
alert(this.label + " value is not a valid IP address");
vm.select();
return false;
}
} else if (this.ctype == "ip6text") {
if (val == "" )
return true;
if (WebUtil.validateIPv6(val).length> 0)
{
alert(this.label + " value is not a valid IPv6 address");
vm.select();
return false;
}
} else if (this.ctype == "vlan_map") {
if (val == "")
return true;
if (!this.validateVlanMap(val))
{
alert(this.label + " value is not a valid VLAN list format");
vm.select();
return false;
}
} else if (this.ctype == "power_level") {
if (val == "")
return true;
if (!this.validatePowerLevel(val))
{
alert(this.label + " value is not a valid Power Level format");
vm.select();
return false;
}
} else if (this.ctype == "country_code") {
if (!this.validateCountryCode(val))
{
alert(this.label + " value is not a valid country code");
vm.select();
return false;
}
} else if (this.ctype == "nchannel") {
var pint = parseInt(val),
secChannelRadio = document.getElementsByName("channelWidth"),
secChannelValue,
secChannel;
if(val.length > 0 && pint != val) {
alert(this.label+" value is not valid Channel format, i.e. 36, 157.");
vm.select();
return false;
}
if(secChannelRadio[3] && secChannelRadio[3].checked){
secChannel = document.getElementsByName(this.name + "80mhzsecondary_channel")[0];
secChannelValue = secChannel.value;
if((secChannelValue.length === 0  || isNaN(secChannelValue)) &&  val.length > 0){
alert(this.label+" value is not valid Channel format, i.e. 36, 157.");
secChannel.select();
return false;
} else  if(secChannelValue.length > 0  && !isNaN(secChannelValue) &&  val.length === 0){
alert(this.label+" value is not valid Channel format, i.e. 36, 157.");
vm.select();
return false;
}
}
return true;
} else if (this.ctype == "aggregate_bw_alloc") {
if (!this.validatePercent(val))
{
alert(this.label + " value is not a valid percentage format");
vm.select();
return false;
}
} else if (this.ctype == "aggregate_ext_server") {
if (!this.validatePercent(val))
{
alert(this.label + " value is not a valid percentage format");
vm.select();
return false;
}
} else if (this.ctype == "oui_type") {
if (!val.match(ouiRegExp))
{
alert(this.label + " value is not a valid OUI format");
vm.select();
return false;
}
} else if (this.ctype == "mactext") {
if( val == "" ) {
return true;
}
if (!val.match(macRegExp))
{
alert(this.label + " value is not a valid MAC address format");
vm.select();
return false;
}
} else if (this.ctype == "aggregate_ip_addr_port") {
if (val == "" && this.opts && this.opts["optional"])
return true;
if (!val.match(new RegExp("^[0-9]+.[0-9]+.[0-9]+.[0-9]+:[0-9]+$"))&&this.basename !=="controller_config")
{
alert(this.label + " value should be in the form of <ip_address>:<port>");
vm.select();
return false;
}
var vals=val.split(":");
if (WebUtil.validateIP(vals[0]).length> 0)
{
alert(this.label + " value does not have a valid IP address");
vm.select();
return false;
}
if(this.basename !=="controller_config"){
port = parseInt(vals[1]);
if (port<1 || port>65535)
{
alert(this.label + " value does not have a valid port number");
vm.select();
return false;
}
} else if(this.basename=="controller_config"){
port = vals[1]?vals[1].trim():"";
if(port!==""&& (isNaN(parseInt(vals[1]))||(port<1 || port>65535))){
alert(this.label + " value does not have a valid port number");
vm.select();
return false;
}
}
} else if (this.ctype == "aggregate_ip_addr_range") {
if (val == "" && this.opts && this.opts["optional"])
return true;
if (!val.match(new RegExp("^[0-9]+.[0-9]+.[0-9]+.[0-9]+\ *-\ *[0-9]+.[0-9]+.[0-9]+.[0-9]+$")))
{
alert(this.label + " value should be in the form of <ip_address>-<ip_address>");
vm.select();
return false;
}
var vals=val.split("-");
if (WebUtil.validateIP(JsspCore.trim(vals[0])).length> 0)
{
alert(this.label + " value does not have a valid start IP address");
vm.select();
return false;
}
if (WebUtil.validateIP(JsspCore.trim(vals[1])).length> 0)
{
alert(this.label + " value does not have a valid end IP address");
vm.select();
return false;
}
} else if (this.ctype == "aggregate_ha_prof_type") {
vm = document.getElementsByName(this.name+"-txt")[0];
val = vm.value;
if (WebUtil.validateIP(val).length> 0) {
alert(this.label + " value does not have a valid IP address");
vm.select();
return false;
}
} else if (this.ctype == "aggregate_ha_prof_type_v6") {
vm = document.getElementsByName(this.name+"-txt")[0];
val = vm.value;
if (WebUtil.validateIPv6(val).length> 0) {
alert(this.label + " value does not have a valid IP address");
vm.select();
return false;
}
} else if (this.ctype == "aggregate_via_controller_list_t") {
vm = document.getElementsByName(this.name+"-txt")[0];
val = vm.value;
var vm1 = document.getElementsByName(this.name+"-txt")[1];
var vm2 = document.getElementsByName(this.name+"-txt")[2];
val = val + "/" + vm1.value + "/" + vm2.value;
var vals=val.split("/");
if (!WebUtil.validateHostName(vals[0]))
{
alert(this.label + " value does not have a valid IP address/Hostname");
vm.select();
return false;
}
if (WebUtil.validateIP(vals[1]).length> 0)
{
alert(this.label + " value does not have a valid IP address");
vm.select();
return false;
}
if (vm2.value.length <= 0)
{
alert(this.label + " value does not have a valid description");
vm1.select();
return false;
}
if (vm2.value.indexOf("/") != -1)
{
alert(this.label + " value cannot have a '/' in it");
vm1.select();
return false;
}
if(document.getElementsByName(this.name)[0]
&& document.getElementsByName(this.name)[0].options.length >= 16) {
alert("Maximum VIA Servers are already configured.");
vm.value = "";
vm1.value = "";
vm2.value = "";
return false;
}
} else if (this.ctype == "aggregate_via_dn_profiles_t") {
var vm = document.getElementsByName(this.name),
txtFields = document.getElementsByName(this.name+"-txt"),
l = (txtFields)? txtFields.length : 0,
i,
fields = ["CN","ORG","OU","Country"],
empty_flag = [],
strip_val;
for(i=0; i<l; i++){
if(/[\[\]\$]/i.test(txtFields[i].value)){
alert(this.label + " value does not have a valid "+ fields[i] + ".");
txtFields[i].focus();
return false;
}
strip_val = JsspCore.trim(txtFields[i].value);
if(strip_val == "" || strip_val == null){
empty_flag.push(i);
}
}
if(empty_flag.length >=4){
alert(this.label + " cannot have empty field values.");
return false;
}
if(vm && vm[0] && vm[0].options.length >= 8) {
alert("Maximum VIA Domain Name Profiles are already configured.");
for(i=0; i<l; i++){
txtFields[i].value = "";
}
return false;
}
} else if (this.ctype == "aggregate_via_whitelist_traffic_t") {
vm = document.getElementsByName(this.name+"-txt")[0];
val = vm.value;
var vm1 = document.getElementsByName(this.name+"-txt")[1];
var vm2 = document.getElementsByName(this.name+"-txt")[2];
val = val + "/" + vm1.value + "/" + vm2.value;
var vals=val.split("/");
if (!WebUtil.validateHostName(vals[0]))
{
alert(this.label + " value does not have a valid IP address/Hostname");
vm.select();
return false;
}
if (!(vals[1].length == 0 || WebUtil.validateIP(vals[1]).length <= 0))
{
alert(this.label + " value does not have a valid network mask");
vm.select();
return false;
}
if (vm2.value.length <= 0)
{
alert(this.label + " value does not have a valid description");
vm1.select();
return false;
}
if (vm2.value.indexOf("/") != -1)
{
alert(this.label + " value cannot have a '/' in it");
vm1.select();
return false;
}
if(document.getElementsByName(this.name)[0]
&& document.getElementsByName(this.name)[0].options.length >= 16) {
alert("Maximum VIA white list rules are already configured.");
vm.value = "";
vm1.value = "";
vm2.value = "";
return false;
}
} else if (this.ctype == "aggregate_via_ca_certs_t") {
} else if (this.ctype == "aggregate_via_ipsec_cryptomap_t") {
} else if (this.ctype == "aggregate_via_split_tunnel_t" || this.ctype == "aggregate_via_block_traffic_profiles_t") {
vm = document.getElementsByName(this.name+"-txt")[0];
val = vm.value;
var vm1 = document.getElementsByName(this.name+"-txt")[1];
val = val + "/" + vm1.value;
if (!val.match(new RegExp("^[0-9]+.[0-9]+.[0-9]+.[0-9]+/[0-9]+.[0-9]+.[0-9]+.[0-9]+$")))
{
alert(this.label + " value should be in the form of <ip_address>/<netmask>");
vm.select();
return false;
}
var vals=val.split("/");
if (WebUtil.validateIP(vals[0]).length> 0)
{
alert(this.label + " value does not have a valid IP address");
vm.select();
return false;
}
if (WebUtil.validateMask(vals[1]).length> 0)
{
alert(this.label + " value does not have a valid Netmask");
vm1.select();
return false;
}
} else if (this.ctype == "text") {
if (val == "")
if (this.opts && this.opts["optional"]) {
return true;
} else {
alert(this.label + " value cannot be null");
vm.select();
return false;
}
var trimstr = JsspCore.trim(val);
if (this.basename == "essid") {
if ((trimstr == null || trimstr.length != val.length) && this.oval != val) {
if (!confirm("The SSID entered starts or ends with whitespace. Do you want to proceed?")) {
vm.select();
return false;
}
}
} else {
if (trimstr==null || trimstr.length!=val.length) {
alert("Value entered cannot start or end with whitespace");
vm.select();
return false;
}
}
if (this.basename == "wpa_passphrase" &&
this.label    == "WPA Passphrase" &&
this.parent   == "ssid_prof") {
if (WebUtil.checkInvalidPasswd_escquote(vm)) {
return false;
}
} else {
if (WebUtil.checkInvalidPasswd(vm)) {
return false;
}
}
if (this.opts && this.opts["encrypt"]) {
vm2 = document.getElementsByName(this.name+"-confirm")[0];
cval = vm2.value;
if (val != cval) {
alert(this.label + " values do not match");
vm.select();
return false;
}
vm3 = document.getElementsByName(this.name+"-dirty")[0];
if (vm3)
this.dirty = (vm3.value=="true");
}
if (this.selections!=null) {
if (val.length > selections[1])
{
alert(this.label + " value length cannot exceed "+ this.selections[1] + " characters");
vm.select();
return false;
}
}
if (this.name.indexOf("via_support_email_address") != -1) {
if (!WebUtil.validateEmailID(trimstr))
{
alert(this.label + " value is not a valid E-Mail Address");
vm.select();
return false;
}
}
} else if (this.ctype == "vlan_name_or_num") {
if (this.basename == "trunk_native_vlan" ||
this.basename == "lldp_med_vlan" ||
this.basename == "access_vlan" ) {
if (val.match(new RegExp(","))) {
alert(this.label + " value should only have one vlan.");
vm.select();
return false;
}
}
}
if ((this.basename == "rad_host") && (this.parent == "rad_server")) {
var radiv6AenableId = this.parentobj.id + "ipv6_enable";
var enableIPV6 = document.getElementsByName(radiv6AenableId)[0].checked;
if (true == enableIPV6) {
if (vm.value != null && JsspCore.trim(vm.value) != null) {
if (WebUtil.validateIP(vm.value).length == 0) {
alert(this.label + " value is not a valid IPV6 address");
vm.select();
return false;
}
}
} else {
if (vm.value != null && JsspCore.trim(vm.value) != null) {
if (WebUtil.validateIPv6(vm.value).length == 0) {
alert(this.label + " value is not a valid IP address");
vm.select();
return false;
}
}
}
}
if(this.basename == "hotspot_roam_cons_oi_1" || this.basename == "hotspot_roam_cons_oi_2" || this.basename == "hotspot_roam_cons_oi_3")
{
var oi = document.getElementsByName(this.name)[0];
if(oi.value != "")
{
var sixHexDigits = /^[0-9A-Fa-f]{6}$/;
var tenHexDigits = /^[0-9A-Fa-f]{10}$/;
if(!(sixHexDigits.test(oi.value) || tenHexDigits.test(oi.value)))
{
alert("Roaming Consortium OI value. Must be 6 or 10 hex digits. i.e 00506F or 03A40F0405");
oi.focus();
return false;
}
}
}
return true;
}
this.selectsort = function (obj1, obj2) {
var val1=parseInt(obj1.val);
var val2=parseInt(obj2.val);
if (!isNaN(val1) && !isNaN(val2) &&
val1.toString()==obj1.val &&
val2.toString()== obj2.val) {
return WebUtil.compareInt (val1, val2);
} else {
return obj1.val.localeCompare(obj2.val);
}
}
this.ccsort = function (obj1, obj2) {
return obj1.cc.localeCompare(obj2.cc);
}
this.show = function (id, isDisabledFlag, showDefault) {
if (id!=null)
name = id+this.name;
else
name = this.name;
name = encodeText(name);
ctype = this.ctype;
feature = this.feature;
val = this.val;
selections = this.selections;
opts = this.opts;
var local = opts!=null && opts["local"] != null && opts["local"] == true;
isDisabled = (isDisabledFlag && !local ) ? " DISABLED ":"";
if (feature!=null && !WebUtil.isLicenseKeysInstalled(feature, true))
isDisabled = " DISABLED ";
switch (ctype) {
case "mselect":
var buf ="<table cellspacing=0 cellpadding=0 ><tr><td>";
buf += "<input type=hidden name='"+name+"' value='"+val+"'>";
buf += "</td></tr><table>";
buf += "<table width=100%><tr>";
var itemslen=0;
for (var i=0; i<selections.length; i++)
{
if (selections[i].feature!=null) {
if (!WebUtil.isLicenseKeysInstalled(selections[i].feature, true))
continue;
}
if (itemslen>80) {
buf+= "</tr><tr>";
itemslen=0;
}
buf += "<td nowrap width=5 valign=center>";
buf += "<input type=checkbox class=radiocheckbox name='"+name+"_"+selections[i].val+"' value='"+selections[i].val+"' onclick=changeMselect(this,'"+name+"') ";
if (this.condition!=null) {
for (var i=0; i<this.condition.length; i++) {
var cond = this.condition[i];
if (this.parentobj.rendercomplete==null) {
this.parentobj.rendercomplete=[];
}
if (this.parentobj.rendercomplete[cond.condgroup]==null) {
this.parentobj.rendercomplete[cond.condgroup]={};
}
this.parentobj.rendercomplete[cond.condgroup][name]={"action":cond.action,"condfunc":"verifyMSelect(\""+name+"\", \""+cond.val+"\", \""+cond.op+"\")","label":this.label};
}
}
vals = val.split(" ");
for (var j=0; j<vals.length; j++) {
if (selections[i].val==vals[j]) {
buf += " CHECKED";
break;
}
}
buf += " "+isDisabled+"></td><td nowrap>"+selections[i].val;
buf += "</td>";
ilen = measure(selections[i].val);
itemslen+=ilen+5;
}
buf += "</tr></table>";
return buf;
break;
case "select":
var buf = "";
if (this.isaggregate) {
buf += this.label+"</td><td>";
}
if (opts && opts["multiple"]) {
nval = "";
if (val!=null) {
for (var i=0; i<val.length; i++) {
if (val[i]!=null) {
if (nval.length > 0)
nval += " ";
nval += val[i];
}
}
}
var nselections = new Array();
for (var i=0; i<selections.length; i++) {
nselections.push(selections[i].val);
}
buf += buildValidChannels(name, nval, nselections, isDisabled, false);
return buf;
}
buf += "<select name='"+ name + "' ";
if (this.condition!=null) {
for (var i=0; i<this.condition.length; i++) {
var cond = this.condition[i];
if (this.parentobj.rendercomplete==null) {
this.parentobj.rendercomplete=[];
}
if (this.parentobj.rendercomplete[cond.condgroup]==null) {
this.parentobj.rendercomplete[cond.condgroup]={};
}
this.parentobj.rendercomplete[cond.condgroup][name]={"action":cond.action,"condfunc":"verifySelect(\""+name+"\", \""+cond.val+"\", \""+cond.op+"\")","label":this.label};
}
}
buf += isDisabled ;
var prefixrtls_server="";
var prefixrtls_inUnSta=new RegExp("rtls_serverrtlsincludeUnassocSta"+"$").test(name);
if(prefixrtls_inUnSta)
prefixrtls_server= name.substring(0,name.indexOf("rtls_serverrtlsincludeUnassocSta"));
if(prefixrtls_inUnSta)
buf += " onchange='resetKey(\""+prefixrtls_server+"\")' >";
else
buf += " >";
selections.sort(this.selectsort);
for (var i=0; i<selections.length; i++)
{
if (selections[i].feature!=null) {
if (!WebUtil.isLicenseKeysInstalled(selections[i].feature, true))
continue;
}
buf +=       "<option value='"+selections[i].val+"'";
if (selections[i].val==val) {
buf += " SELECTED";
}
buf +=       ">"+selections[i].val+"</option>";
}
buf +=    "</select>";
return buf;
break;
case "ui_via_ike_policy":
var buf = "";
if (this.isaggregate) {
buf += this.label+"</td><td>";
}
L2tpConfig.getL2tpConfigData();
buf += "<select style='width:350px;' name='"+name+"' "+isDisabled+">";
if (this.deflt==null) {
buf += "<option value=\"\" >--NONE--</option>";
}
var found = 0;
for (var i=0; i<L2tpConfig.L2tpObject.ikepolicies.length; i++) {
var ikePolicy = L2tpConfig.L2tpObject.ikepolicies[i];
if (val == ikePolicy.prio) {
found = 1;
}
}
for (var i=0; i<L2tpConfig.L2tpObject.ikepolicies.length; i++) {
var ikePolicy = L2tpConfig.L2tpObject.ikepolicies[i];
if(ikePolicy.version == 'v1'){
var value = ikePolicy.prio + " - " + ikePolicy.encalgo + "/" + ikePolicy.hashalgo + "/" + ikePolicy.authalgo + "/" + ikePolicy.dhgroup + "/" + ((ikePolicy.lifetime == null) ? "[300-86400]" : ikePolicy.lifetime);
buf += "<option title='" + value + "' value=\""+ikePolicy.prio+"\" ";
if (val==ikePolicy.prio || (!found && ikePolicy.prio == "Default")) {
buf += "SELECTED";
}
buf += ">"+value+"</option>";
}
}
buf += "</select>";
return buf;
break;
case "ui_via_ikev2_policy":
var buf = "";
if (this.isaggregate) {
buf += this.label+"</td><td>";
}
SiteToSite.getIkevPolicies('v2');
buf += "<select style='width:200px;' name='"+name+"' "+isDisabled+">";
for(var i=0;i<SiteToSite.S2SObject.ikepolicies.length;i++)
{
var value=null;
var indexDash = SiteToSite.S2SObject.ikepolicies[i].lastIndexOf("-");
var des_ikePolicy = SiteToSite.S2SObject.des_ikepolicies[i];
var valuedisp = des_ikePolicy.prio + " - " + des_ikePolicy.encalgo + "/" + des_ikePolicy.hashalgo + "/" + des_ikePolicy.authalgo + "/" + des_ikePolicy.dhgroup + "/" + ((des_ikePolicy.lifetime == null) ? "[300-86400]" : des_ikePolicy.lifetime);
if(indexDash!=-1)
{
value = SiteToSite.S2SObject.ikepolicies[i].substring(indexDash+2);
}
else
{
value = SiteToSite.S2SObject.ikepolicies[i];
}
if(val == value)
{
buf += "<option value='"+ value +"' selected>" + valuedisp + "</option>";
}
else
{
buf += "<option value='"+ value +"'>" + valuedisp + "</option>";
}
}
buf += "</select>";
return buf;
break;
case "ui_mrole":
var buf = "";
if (this.isaggregate) {
buf += this.label+"</td><td>";
}
var mroles = new Array();
for (var i=0; i<WmsPermissions.roles.length; i++)
mroles[i]=WmsPermissions.roles[i];
mroles.sort();
buf += "<select name='"+name+"' "+isDisabled+">";
if (this.deflt==null) {
buf += "<option value=\"\" >--NONE--</option>";
}
for (var i=0; i<mroles.length; i++) {
buf += "<option value=\""+mroles[i]+"\" ";
if (mroles[i]==val)
buf += "SELECTED";
buf += ">"+mroles[i]+"</option>";
}
buf += "</select>";
return buf;
break;
case "ui_role":
case "ui_urole":
var buf = "";
if (this.isaggregate) {
buf += this.label+"</td><td>";
}
var roleObj = null;
if (ctype=="ui_urole")
roleObj = new RoleSelection(name, "User");
else
roleObj = new RoleSelection(name);
roleObj.deflt = this.deflt;
buf += roleObj.show(val, isDisabled);
return buf;
break;
case "ui_range":
var buf = "";
if (this.isaggregate) {
buf += this.label+"</td><td>";
}
buf += "<select name='"+ name + "' ";
buf += isDisabled + ">";
for (var i=this.selections[0]; i<=this.selections[1]; i++)
{
buf += "<option value='"+i+"'";
if (i==parseInt(val)) {
buf += " SELECTED";
}
buf += ">"+i+"</option>";
}
buf +=    "</select>";
return buf;
break;
case "ui_trange":
var buf = "";
if (this.isaggregate) {
buf += this.label+"</td><td>";
}
var trObj = new TRangeSelection(name);
trObj.deflt = this.deflt;
buf += trObj.show(val, isDisabled);
return buf;
break;
case "ui_sacl":
var buf = "";
if (this.isaggregate) {
buf += this.label+"</td><td>";
}
var saclObj = new SACLSelection(name);
saclObj.deflt = this.deflt;
buf += saclObj.show(val, isDisabled);
return buf;
break;
case "ui_userrule":
var buf = "";
if (this.isaggregate) {
buf += this.label+"</td><td>";
}
var rObj = new RuleSelection(name);
rObj.deflt = this.deflt;
buf += rObj.show(val, isDisabled);
return buf;
break;
case "ui_servercert":
case "ui_trustedcert":
var buf = "";
if (this.isaggregate) {
buf += this.label+"</td><td>";
}
var certType = "TrustedCA";
if (ctype == "ui_servercert") {
certType = "ServerCert";
}
CertMgr.getCertObj(certType, true);
var clist = CertMgr.cList;
buf += "<select name='"+name+"' "+isDisabled+">";
if (this.deflt==null) {
buf += "<option value=\"\" >--NONE--</option>";
}
for (var key in clist) {
buf += "<option value=\""+clist[key].name+"\" ";
if (clist[key].name==val)
buf += "SELECTED";
buf += ">"+clist[key].name+"</option>";
}
buf += "</select>";
return buf;
break;
case "ui_apgroup":
var buf = "";
if (this.isaggregate)
{
buf += this.label+"</td><td>";
}
var apGroupObj = new APGroupSelection(name);
apGroupObj.deflt = this.deflt;
buf += apGroupObj.show(val, isDisabled);
return buf;
break;
case "cbox":
var buf = "";
if (this.isaggregate) {
buf += this.label+"</td><td>";
}
if (this.condition==null) {
buf += "<input name='"+ name + "' type=checkbox onclick='onChangeCBox(this, \""+name+"\", \""+this.parentobj.evt.name+"\", \""+this.parentobj.id+"\", \""+val+"\")' ";
} else {
buf += "<input name='"+ name + "' type=checkbox ";
for (var i=0; i<this.condition.length; i++) {
var cond = this.condition[i];
if (this.parentobj.rendercomplete==null) {
this.parentobj.rendercomplete=[];
}
if (this.parentobj.rendercomplete[cond.condgroup]==null) {
this.parentobj.rendercomplete[cond.condgroup]={};
}
this.parentobj.rendercomplete[cond.condgroup][name]={"action":cond.action, "condfunc":"verifyCBox(\""+name+"\", \""+selections[0]+"\", \""+selections[1]+"\", \""+cond.val+"\",\""+cond.op+"\")","label":this.label};
}
}
buf += isDisabled;
if (val==selections[0] ||
(mapBoolean(val, selections) == selections[0]))
buf += " CHECKED";
buf += ">";
return buf;
break;
case "country_code":
var usTerritory = ["AS","FM","GU","MH","US","PR","VI","MP"];
var xDocs = WebUtil.execXml(WebUtil.execCommandContextXml+"?"+'show country');
var res = WebUtil.getResult(xDocs);
var hardwareRestr = WebUtil.getChildNodes(res)[2].firstChild.nodeValue;
var mariLic = WebUtil.isLicenseKeyInstalled(WebUtil.WLAN_MARITIME_REGULATORY);
var usRestricted = false;
if(hardwareRestr){
var countryStr = hardwareRestr.match(new RegExp("Restricted (.*)"));
usRestricted = countryStr&&usTerritory.indexOf(countryStr[1])!==-1?true:usRestricted;
}
var buf = "<select onchange='onChangeCC(this, \""+this.parentobj.evt.name+"\", \""+this.parentobj.id+"\")' name='"+ name +"'>";
var countryCodeList = new Array();
for (var i=0; i<countryCode.cc.length; i++)
{
if(usRestricted && usTerritory.indexOf(countryCode.cc[i])==-1){
continue;
}
cclen = countryCodeList.length;
countryCodeList[cclen]=new Object();
countryCodeList[cclen].cc = countryCode.cc[i];
countryCodeList[cclen].domains = countryCode.domains[i];
}
countryCodeList.sort(this.ccsort);
for (var i=0; i<countryCodeList.length; i++)
{
var cNc = countryCodeList[i].cc;
var isMariCn = cNc == 'MB' || cNc == 'MI';
if((hardwareRestr == 'Restricted US' && mariLic && !(cNc == 'US' || isMariCn )) || (!mariLic && isMariCn)) {
continue;
}
buf += "<option value='"+countryCodeList[i].cc+"'";
if (countryCodeList[i].cc==val) {
buf += " SELECTED";
gHashbuf["country_code"]=val;
}
buf += ">"+countryCodeList[i].cc+" - "+countryCodeList[i].domains+"</option>";
}
buf +=    "</select>";
return buf;
break;
case "ht_mcs_set":
var ht_mcs = this.deflt.match(/(.*)\-(.*)/);
if(!ht_mcs)
return this.deflt;
var mcsObj = new McsSelection(name);
mcsObj.lo_mcs = parseInt(ht_mcs[1]);
mcsObj.hi_mcs = parseInt(ht_mcs[2]);
var buf = mcsObj.show(this.val,isDisabled);
return buf;
break;
case "aggregate_loc_spec_ovr":
bandlist = ["2ghz", "5ghz"];
var buf = "<table><tr><td rowspan=4>";
buf += "<select multiple name='"+ name + "' " + isDisabled + ">";
var usedbw = 0;
var addopts=new Array();
if (val!=null) {
for (var i=0; i<val.length; i++)
{
if (val[i]==null) continue;
buf += "<option value='"+val[i]+"'";
buf += ">"+val[i]+"</option>";
}
}
buf += "</select>";
buf += "</td><td colspan=2>";
buf += "<input name='"+ name + "-del' " + isDisabled + " value='Delete' type=button class=button onclick=eventHandler.multDeleteEntry(\""+name+"\",true,\"loc_spec_ovr\") >";
buf += "</td></tr><tr><td>";
buf += "Band <select name='"+ name + "-sel' " + isDisabled + ">";
for (var i=0; i<bandlist.length; i++) {
found=false;
for (var j=0; j<addopts.length; j++) {
if (addopts[j] == bandlist[i]) {
found=true;
break;
}
}
if (!found) {
buf += "<option value='"+bandlist[i]+"'>"+bandlist[i]+"</option>";
}
}
buf += "</select>";
buf += "</td></tr><tr><td>";
buf += " AP Name <input name='"+ name + "-txt' " + isDisabled + " size=32 value='' type=text class=text >";
buf += "</td></tr><tr><td>";
buf += "&nbsp;<input name='"+ name + "-add' " + isDisabled + " value='Add' type=button class=button onclick=eventHandler.multAddEntryWith2Fields(\""+name+"\") >";
buf += "</td></tr></table>";
eventHandler.multValidators[name]=this;
return buf;
case "aggregate_bw_alloc":
vaplist = profileHelper.showAll("virtual_ap");
if(isDisabledFlag)
return "&nbsp;";
var buf = "<table><tr><td rowspan=5>";
buf += "<select multiple name='"+ name + "' " + isDisabled + ">";
var usedbw = 0;
var addopts=new Array();
if (val!=null) {
for (var i=0; i<val.length; i++)
{
if (val[i]==null) continue;
buf += "<option value='"+val[i]+"'";
buf += ">"+val[i]+"</option>";
if (val[i].match(new RegExp("(.*) (.*)% (.*)"))) {
usedbw += parseInt(RegExp.$2);
addopts[addopts.length] = RegExp.$1;
}
}
}
buf += "</select>";
buf += "</td><td colspan=2>";
buf += "<input name='"+ name + "-del' " + isDisabled + " value='Delete' type=button class=button onclick=eventHandler.multDeleteEntry(\""+name+"\",true,\"bwcheck\") >";
buf += "</td></tr><tr><td>";
buf += "Virtual AP <select name='"+ name + "-sel' " + isDisabled + ">";
for (var i=0; i<vaplist.length; i++) {
found=false;
for (var j=0; j<addopts.length; j++) {
if (addopts[j] == vaplist[i]) {
found=true;
break;
}
}
if (!found) {
buf += "<option value='"+vaplist[i]+"'>"+vaplist[i]+"</option>";
}
}
buf += "</select>";
buf += "</td></tr><tr><td>";
buf += " Share(%) <input name='"+ name + "-txt' " + isDisabled + " size=5 value='"+(100-usedbw)+"' type=text class=text >";
buf += "</td></tr><tr><td>";
buf += " Enforcement  <select name='"+ name + "-enforcsel' " + isDisabled + "   >";
buf += "<option value='hard'>Hard</option><option value='soft'>Soft</option></select>";
buf += "</td></tr><tr><td>";
buf += "&nbsp;<input name='"+ name + "-add' " + isDisabled + " value='Add' type=button class=button onclick=eventHandler.multAddEntryWith3FieldBwAllocs(\""+name+"\") >";
buf += "</td></tr></table>";
eventHandler.multValidators[name]=this;
return buf;
case "aggregate_ext_server":
var buf = "<table><tr><td rowspan=7>";
buf += "<select multiple name='"+ name + "' " + isDisabled + ">";
var addopts=new Array();
if (val!=null) {
for (var i=0; i<val.length; i++)
{
if (val[i]==null) continue;
buf += "<option value='"+val[i]+"'";
buf += ">"+val[i]+"</option>";
}
}
buf += "</select>";
buf += "</td><td colspan=2>";
buf += "<input name='"+ name + "-del' " + isDisabled + " value='Delete' type=button class=button onclick=eventHandler.multDeleteEntry(\""+name+"\",true,\"ext_server\") >";
buf += "</td></tr><tr><td>";
buf += " Host (IP or hostname) <input name='"+ name + "-host' " + isDisabled + " size=32 value='' type=text class=text >";
buf += "</td></tr><tr><td>";
buf += " Port (1 - 65535) <input name='"+ name + "-port' " + isDisabled + " size=5 value='' type=text class=text >";
buf += "</td></tr><tr><td width=20px>";
buf += " Username <input name='"+ name + "-user' " + isDisabled + " size=32 value='' type=text class=text >";
buf += "</td></tr><tr><td width=20px>";
buf += " Password <input type='password' name='"+ name + "-pwd' " + isDisabled + " size=32 value='' class=text >";
buf += "</td></tr><tr><td width=20px>";
buf += " Retype Password <input type='password' name='"+ name + "-pwd2' " + isDisabled + " size=32 value='' class=text >";
buf += "</td></tr><tr><td>";
buf += "&nbsp;<input name='"+ name + "-add' " + isDisabled + " value='Add' type=button class=button onclick=eventHandler.multAddEntryWith3Fields(\""+name+"\") >";
buf += "</td></tr></table>";
eventHandler.multValidators[name]=this;
return buf;
case "aggregate_routing_prof_type":
var buf = "<table><tr><td rowspan=6>";
buf += "<select multiple name='"+ name + "' " + isDisabled + " style='width:300px;'>";
var addopts=new Array();
if (val!=null) {
for (var i=0; i<val.length; i++)
{
if (val[i]==null) continue;
buf += "<option value='"+val[i]+"'";
buf += ">"+val[i]+"</option>";
}
}
buf += "</select>";
buf += "</td><td colspan=2>";
buf += "<input name='"+ name + "-del' " + isDisabled + " value='Delete' type=button class=button onclick=eventHandler.multDeleteEntry(\""+name+"\",true,\"routing_prof_type\") >";
buf += "</td></tr><tr><td>";
buf += " Subnet</td><td> <input name='"+ name + "-txt1' " + isDisabled + " size=15 value='' type=text class=text >";
buf += "</td></tr><tr><td>";
buf += " Mask</td><td> <input name='"+ name + "-txt2' " + isDisabled + " size=15 value='' type=text class=text >";
buf += "</td></tr><tr><td>";
buf += " Gateway</td><td> <input name='"+ name + "-txt3' " + isDisabled + " size=15 value='' type=text class=text >";
buf += "</td></tr><tr><td>";
buf += " Metric</td><td> <input name='"+ name + "-txt4' " + isDisabled + " size=15 value='' type=text class=text >";
buf += "</td></tr><tr><td>";
buf += "&nbsp;<input name='"+ name + "-add' " + isDisabled + " value='Add' type=button class=button onclick=eventHandler.multAddEntryRoute(\""+name+"\") >";
buf += "</td></tr></table>";
eventHandler.multValidators[name]=this;
return buf;
case "aggregate_via_client_wlan_profiles_t":
var cwlanlist = profileHelper.showAll("via_client_wlan");
var buf = "<table width='100%' border=0><tr>";
buf += "<td width='41%'>Client WLAN Profile:<br /><select style='width:98%;' name='"+ name + "-sel' " + isDisabled + ">";
var addopts=new Array();
if (val!=null) {
for (var i=0; i<val.length; i++) {
if (val[i]==null) continue;
if (val[i].match(new RegExp("(.*)/(.*)"))) {
addopts[addopts.length] = RegExp.$2;
}
}
}
for (var i=0; i<cwlanlist.length; i++) {
found=false;
for (var j=0; j<addopts.length; j++) {
if (addopts[j] == cwlanlist[i]) {
found=true;
break;
}
}
if (!found) {
buf += "<option value='"+cwlanlist[i]+"'>"+cwlanlist[i]+"</option>";
}
}
buf += "</select></td>";
buf += "<td width='16%' align=center><table>";
buf += "<tr><td><input name='"+ name + "-add' " + isDisabled + " value='Add' type=button class=button onclick=eventHandler.multAddEntryVIASelect(\""+name+"\",1) ></td></tr>";
buf += "<tr><td><input name='up' value='&#9650' type=button class=button onclick=eventHandler.multMove(\""+name+"\",-1) >&nbsp;<input name='down' value='&#9660' type=button class=button onclick=eventHandler.multMove(\""+name+"\",+1) ></td></tr>";
buf += "<tr><td><input name='"+ name + "-del' " + isDisabled + " value='Delete' type=button class=button onclick=eventHandler.multDeleteEntry(\""+name+"\",true,\"via_client_wlan\") ></td></tr>";
buf += "</table></td><td width='41%'>";
buf += "<select style='width:98%;' size='4' multiple name='"+ name + "' " + isDisabled + ">";
if (val!=null) {
for (var i=0; i<val.length; i++) {
if (val[i]==null) continue;
buf += "<option value='"+val[i]+"'";
buf += ">"+val[i]+"</option>";
}
}
buf += "</select></td></tr>";
buf += "</table>";
eventHandler.multValidators[name]=this;
return buf;
case "aggregate_via_auth_profiles_t":
case "aggregate_via_web_auth_profiles_t":
var viaauthlist = profileHelper.showAll("via_auth");
var buf = "<table width='100%' border=0><tr>";
buf += "<td width='41%'>VIA Authentication Profile:<br /><select style='width:98%;' name='"+ name + "-sel' " + isDisabled + ">";
var addopts=new Array();
var regex = new RegExp("(.*)/(.*)");
if (ctype == "aggregate_via_web_auth_profiles_t") {
regex = new RegExp("(.*)/(.*)/(.*)");
}
if (val!=null) {
for (var i=0; i<val.length; i++) {
if (val[i]==null) continue;
if (val[i].match(regex)) {
addopts[addopts.length] = RegExp.$2;
}
}
}
for (var i=0; i<viaauthlist.length; i++) {
found=false;
var value = viaauthlist[i];
if (value.match(regex)) {
value = RegExp.$1 + "/" + RegExp.$2;
}
for (var j=0; j<addopts.length; j++) {
if (addopts[j] == value) {
found=true;
break;
}
}
if (!found) {
buf += "<option value='"+value+"'>"+value+"</option>";
}
}
buf += "</select></td>";
buf += "<td width='16%' align=center><table>";
buf += "<tr><td><input name='"+ name + "-add' " + isDisabled + " value='Add' type=button class=button onclick=eventHandler.multAddEntryVIASelect(\""+name+"\",1) ></td></tr>";
buf += "<tr><td><input name='up' value='&#9650' type=button class=button onclick=eventHandler.multMove(\""+name+"\",-1) >&nbsp;<input name='down' value='&#9660' type=button class=button onclick=eventHandler.multMove(\""+name+"\",+1) ></td></tr>";
buf += "<tr><td><input name='"+ name + "-del' " + isDisabled + " value='Delete' type=button class=button onclick=eventHandler.multDeleteEntry(\""+name+"\",true,\"via_auth\") ></td></tr>";
buf += "</table></td><td width='41%'>";
buf += "<select style='width:98%;' size='4' multiple name='"+ name + "' " + isDisabled + ">";
if (val!=null) {
for (var i=0; i<val.length; i++) {
if (val[i]==null) continue;
var value = val[i];
if (value.match(regex)) {
value = RegExp.$1 + "/" + RegExp.$2;
}
buf += "<option value='"+value+"'";
buf += ">"+value+"</option>";
}
}
buf += "</select></td></tr>";
buf += "</table>";
eventHandler.multValidators[name]=this;
return buf;
case "aggregate_via_ca_certs_t":
var buf = "<table border=0 width='100%'><tr>";
buf += "<td width='41%'>CA Certificate:<br /><select style='width:98%;' name='"+ name + "-sel' " + isDisabled + ">";
CertMgr.getCertObj("TrustedCA", true);
var caList = CertMgr.cList;
var addopts=new Array();
if (val!=null) {
for (var i=0; i<val.length; i++) {
if (val[i]==null) continue;
if (val[i].match(new RegExp("(.*)"))) {
addopts[addopts.length] = RegExp.$1;
}
}
}
for(var key in caList) {
var certName = caList[key].name;
found=false;
for (var j=0; j<addopts.length; j++) {
if (addopts[j] == certName) {
found=true;
break;
}
}
if (!found) {
buf += "<option value='"+certName+"'>"+certName+"</option>";
}
}
buf += "</select></td><td align='center' width='16%'>";
buf += "<input name='"+ name + "-add' " + isDisabled + " value='Add' type=button class=button onclick=eventHandler.multAddEntryVIASelect(\""+name+"\") >";
buf += "<br /><br /><input name='"+ name + "-del' " + isDisabled + " value='Delete' type=button class=button onclick=eventHandler.multDeleteEntry(\""+name+"\",true,\"via_cacerts\") >";
buf += "</td><td width='41%'><select style='width:98%;' size='4' multiple name='"+ name + "' " + isDisabled + ">";
if (val!=null) {
for (var i=0; i<val.length; i++) {
if (val[i]==null) continue;
buf += "<option value='"+val[i]+"'";
buf += ">"+val[i]+"</option>";
}
}
buf += "</select></td>";
buf += "</tr></table>";
eventHandler.multValidators[name]=this;
return buf;
case "aggregate_via_controller_list_t":
var buf = "<table width='100%'><tr>";
buf += "<td nowrap width='35%'>Hostname<br /> /IP Address:<br /><input name='"+ name + "-txt' " + isDisabled + " size=16 maxlength=32 value='" + "' type=text class=text >";
buf += "<br />Internal <br />IP Address:<br /><input name='"+ name + "-txt' " + isDisabled + " size=16 maxlength=16 value='" + "' type=text class=text >";
buf += "<br />Description:<br /><input name='"+ name + "-txt' " + isDisabled + " size=16 maxlength=64 value='" + "' type=text class=text ></td>";
buf += "<td align=center width='16%'><table>";
buf += "<tr><td><input name='"+ name + "-add' " + isDisabled + " value='Add' type=button class=button onclick=eventHandler.multAddEntryVIAControllers(\""+name+"\") ></td></tr>";
buf += "<tr><td><input name='up' value='&#9650' type=button class=button onclick=eventHandler.multMove(\""+name+"\",-1) > <input name='down' value='&#9660' type=button class=button onclick=eventHandler.multMove(\""+name+"\",+1) ></td></tr>";
buf += "<tr><td><input name='"+ name + "-del' " + isDisabled + " value='Delete' type=button class=button onclick=eventHandler.multDeleteEntry(\""+name+"\") ></td></tr>";
buf += "</table></td>";
buf += "<td><select style='width:100%;' size='6' multiple name='"+ name + "' " + isDisabled + ">";
if (val!=null) {
for (var i=0; i<val.length; i++)
{
if (val[i]==null) continue;
buf += "<option title='" + val[i] + "' value='"+val[i]+"'";
buf += ">"+val[i]+"</option>";
}
}
buf += "</select></td>";
buf += "</tr></table>";
eventHandler.multValidators[name]=this;
return buf;
case "aggregate_via_dn_profiles_t":
var buf = "<table width='100%'><tr>";
buf += "<td nowrap width='35%'>CN:<br /><input name='"+ name + "-txt' " + isDisabled + " size=16 maxlength=128  value='" + "' type=text class=text >";
buf += "<br />ORG:<br /><input name='"+ name + "-txt' " + isDisabled + " size=16 maxlength=128  value='" + "' type=text class=text >";
buf += "<br />OU:<br /><input name='"+ name + "-txt' " + isDisabled + " size=16 maxlength=128  value='" + "' type=text class=text >";
buf += "<br />Country:<br /><input name='"+ name + "-txt' " + isDisabled + " size=16 maxlength=128  value='" + "' type=text class=text ></td>";
buf += "<td align=center width='16%'><table>";
buf += "<tr><td><input name='"+ name + "-add' " + isDisabled + " value='Add' type=button class=button onclick=eventHandler.multAddEntryVIADnProfiles(\""+name+"\") ></td></tr>";
buf += "<tr><td><input name='"+ name + "-del' " + isDisabled + " value='Delete' type=button class=button onclick=eventHandler.multDeleteEntry(\""+name+"\") ></td></tr>";
buf += "</table></td>";
buf += "<td><select style='width:100%;' size='6' multiple name='"+ name + "' " + isDisabled + ">";
if (val!=null) {
for (var i=0; i<val.length; i++)
{
if (val[i]==null) continue;
buf += "<option title='" + val[i] + "' value='"+val[i]+"'";
buf += ">"+val[i]+"</option>";
}
}
buf += "</select></td>";
buf += "</tr></table>";
eventHandler.multValidators[name]=this;
return buf;
case "aggregate_via_whitelist_traffic_t":
var buf = "<table width='100%'><tr>";
buf += "<td nowrap width='35%'>Hostname<br /> /IP Address:<br /><input name='"+ name + "-txt' " + isDisabled + " size=16 maxlength=32 value='" + "' type=text class=text >";
buf += "<br />Network <br />Mask:<br /><input name='"+ name + "-txt' " + isDisabled + " size=16 maxlength=16 value='" + "' type=text class=text >";
buf += "<br />Description:<br /><input name='"+ name + "-txt' " + isDisabled + " size=16 maxlength=64 value='" + "' type=text class=text ></td>";
buf += "<td align=center width='16%'><table>";
buf += "<tr><td><input name='"+ name + "-add' " + isDisabled + " value='Add' type=button class=button onclick=eventHandler.multAddEntryVIAWhitelistRules(\""+name+"\") ></td></tr>";
buf += "<tr><td><input name='up' value='&#9650' type=button class=button onclick=eventHandler.multMove(\""+name+"\",-1) > <input name='down' value='&#9660' type=button class=button onclick=eventHandler.multMove(\""+name+"\",+1) ></td></tr>";
buf += "<tr><td><input name='"+ name + "-del' " + isDisabled + " value='Delete' type=button class=button onclick=eventHandler.multDeleteEntry(\""+name+"\") ></td></tr>";
buf += "</table></td>";
buf += "<td><select style='width:100%;' size='6' multiple name='"+ name + "' " + isDisabled + ">";
if (val!=null) {
for (var i=0; i<val.length; i++)
{
if (val[i]==null) continue;
buf += "<option title='" + val[i] + "' value='"+val[i]+"'";
buf += ">"+val[i]+"</option>";
}
}
buf += "</select></td>";
buf += "</tr></table>";
eventHandler.multValidators[name]=this;
return buf;
case "aggregate_via_ipsec_cryptomap_t":
var buf = "";
if (this.isaggregate) {
buf += this.label+"</td><td>";
}
buf += "<select style='width:350px;' name='"+name+"' "+isDisabled+">";
var found = 0;
for (var i=0; i<L2tpConfig.L2tpObject.cryptodynamicmaps.length; i++) {
var dynamicMap = L2tpConfig.L2tpObject.cryptodynamicmaps[i];
if (val==(dynamicMap.name + "/" + dynamicMap.number)) {
found = 1;
}
}
for (var i=0; i<L2tpConfig.L2tpObject.cryptodynamicmaps.length; i++) {
var dynamicMap = L2tpConfig.L2tpObject.cryptodynamicmaps[i];
var value = dynamicMap.name + "/" + dynamicMap.number + " - " + dynamicMap.lifetime + "/PFS-" + dynamicMap.pfs + "/" + dynamicMap.transformsets;
buf += "<option title='" + value + "' value=\""+dynamicMap.name+ "/" + dynamicMap.number + "\" ";
if (val==(dynamicMap.name + "/" + dynamicMap.number) || (!found && dynamicMap.name == "default-dynamicmap" && dynamicMap.number == 10000)) {
buf += "SELECTED";
}
buf += ">"+value+"</option>";
}
buf += "</select>";
eventHandler.multValidators[name]=this;
return buf;
case "aggregate_via_block_traffic_profiles_t":
case "aggregate_via_split_tunnel_t":
var buf = "<table width='100%'><tr><td width='35%'>";
buf += "IP Address:<br /><input name='"+ name + "-txt' " + isDisabled + " size=16 maxlength=16 value='" + "' type=text class=text >";
buf += "<br />Network mask:<br /><input name='"+ name + "-txt' " + isDisabled + " size=16 maxlength=16 value='" + "' type=text class=text >";
buf += "</td><td align=center width='16%'>";
buf += "<input name='"+ name + "-add' " + isDisabled + " value='Add' type=button class=button onclick=eventHandler.multAddEntryVIASplitTunnels(\""+name+"\") >";
buf += "<br /><br /><input name='"+ name + "-del' " + isDisabled + " value='Delete' type=button class=button onclick=eventHandler.multDeleteEntry(\""+name+"\") >";
buf += "</td>";
buf += "<td><select style='width:100%;' size='4' multiple name='"+ name + "' " + isDisabled + ">";
if (val!=null) {
for (var i=0; i<val.length; i++)
{
if (val[i]==null) continue;
buf += "<option title='" + val[i] + "' value='"+val[i]+"'";
buf += ">"+val[i]+"</option>";
}
}
buf += "</select></td></tr></table>";
eventHandler.multValidators[name]=this;
return buf;
case "aggregate_pattern":
var buf = "<table width='100%'><tr><td width='35%'>";
buf += "DNS Pattern:<br /><input name='"+ name + "-txt' " + isDisabled + " type=text class=text >";
buf += "<br />Service Provider:<br /><input name='"+ name + "-txt' " + isDisabled + " type=text class=text >";
buf += "</td><td align=center width='16%'>";
buf += "<input name='"+ name + "-add' " + isDisabled + " value='Add' type=button class=button onclick=eventHandler.multAddEntryVoiceDnsPattern(\""+name+"\") >";
buf += "<br /><br /><input name='"+ name + "-del' " + isDisabled + " value='Delete' type=button class=button onclick=eventHandler.multDeleteEntry(\""+name+"\") >";
buf += "</td>";
buf += "<td><select style='width:100%;overflow:auto' size='4' multiple name='"+ name + "' " + isDisabled + ">";
if (val!=null) {
for (var i=0; i<val.length; i++)
{
if (val[i]==null) continue;
buf += "<option title='" + val[i] + "' value='"+val[i]+"'";
buf += ">"+val[i]+"</option>";
}
}
buf += "</select></td></tr></table>";
eventHandler.multValidators[name]=this;
return buf;
case "aggregate_ha_prof_type_v6":
case "aggregate_ha_prof_type":
var buf = "<table width='100%'><tr>";
buf += "<td nowrap width='35%'>IP Address:<br /><input name='"+ name + "-txt' " + isDisabled + " size=16 maxlength=32 value='" + "' type=text class=text >";
buf += "<br />Role:<br /><select name='"+ name + "-sel' " + isDisabled + ">";
var roles = this.aggregate_type.role!=null?this.aggregate_type.role:this.aggregate_type.role_v6;
for (var i=0; i<roles.selections.length; i++) {
buf += "<option value='"+roles.selections[i].val+"'>"+roles.selections[i].val+"</option>";
}
buf += "</select></td>";
buf += "<td align=center width='16%'><table>";
buf += "<tr><td><input name='"+ name + "-add' " + isDisabled + " value='Add' type=button class=button onclick=eventHandler.multAddEntryHAControllers(\""+name+"\") ></td></tr>";
buf += "<tr><td><input name='"+ name + "-del' " + isDisabled + " value='Delete' type=button class=button onclick=eventHandler.multDeleteEntry(\""+name+"\") ></td></tr>";
buf += "</table></td>";
buf += "<td><select style='width:100%;' size='6' multiple name='"+ name + "' " + isDisabled + ">";
if (val!=null) {
for (var i=0; i<val.length; i++)
{
if (val[i]==null) continue;
var values = val[i].split(" ");
var str = values[0] + "/" + values[1];
buf += "<option title='" + str + "' value='"+str+"'";
buf += ">"+str+"</option>";
}
}
buf += "</select></td>";
buf += "</tr></table>";
eventHandler.multValidators[name]=this;
return buf;
case "vlan_name_or_list":
var buf = "";
if (this.isaggregate) {
buf += this.label+"</td><td>";
}
var vlanObj = new VlanNameOrList(name);
buf += vlanObj.showAutoCompleteSection(val, isDisabled,"","");
autoCompleteFieldName.push(name);
return buf;
break;
case "vlan_name_or_num":
var buf = "";
if (this.isaggregate) {
buf += this.label+"</td><td>";
}
var vlanObj;
vlanObj = new VlanNameOrNum(name);
vlanObj.vlanpool = (this.parentobj['ptype'] == "Wired AP profile" &&
(this.basename == "trunk_native_vlan" || this.basename == "access_vlan"))?true:false;
buf += vlanObj.showAutoCompleteSection(val, isDisabled,"","");
var onlyVlanname = name+"^onlyVlan";
autoCompleteFieldName.push(onlyVlanname);
return buf;
break;
case "vlan_map":
var buf = "";
if (this.isaggregate) {
buf += this.label+"</td><td>";
}
var vlanObj = new VlanSelection(name);
buf += vlanObj.show(val, isDisabled)
return buf;
break;
case "ui_vlan":
var buf = "";
if (this.isaggregate) {
buf += this.label+"</td><td>";
}
var vlanObj = new VlanSelection(name);
vlanObj.single=true;
buf += vlanObj.show(val, isDisabled);
return buf;
break;
case "power_level":
case "iptext":
case "ip6text":
case "inttext":
case "chan_pair":
case "oui_type":
case "mactext":
case "aggregate_ip_addr_port":
case "text":
case "chan_group_80mhz":
case "chan_group_160mhz":
case "nchannel":
var buf = "";
if (this.isaggregate) {
buf += this.label+"</td><td>";
}
if (opts && opts["multiple"]) {
if (this.basename == "valid_11a_channel") {
ac = RfPlanChannelList.aChannels(gHashbuf["country_code"]);
nval = "";
if (val!=null) {
for (var i=0; i<val[i]; i++) {
if (nval.length > 0)
nval += " ";
nval += val[i];
}
}
buf += "<div id='"+name+"-area'>";
buf += buildValidChannels(name, nval, ac, isDisabled, false);
buf += "</div>";
return buf;
}
if (this.basename == "valid_11a_40mhz_chan_pair_nd") {
var htadc = [], htac = RfPlanChannelList.ahtChannels(gHashbuf["country_code"]);
nval = "";
if(showDefault == true){
htadc = RfPlanChannelList.ahtDefaultChannels(gHashbuf["country_code"]);
for (var i=0; i<htadc.length; i++) {
if (nval.length > 0)
nval += " ";
nval += htadc[i]+"-"+(parseInt(htadc[i])+4);
}
} else {
if(val != null && val.length > 0) {
for (var i=0; i<val.length; i++) {
if (nval.length > 0)
nval += " ";
nval += val[i];
}
}
}
this.oval=(nval.length>0)?nval.split(" "):[];
buf += "<div id='"+name+"-area'>";
buf += buildValidChannels(name, nval, htac, isDisabled, true);
buf += "</div>";
return buf;
}
if (this.basename == "valid_11a_80mhz_chan_group") {
var avhtdcg = [], avhtcg = RfPlanChannelList.avhtChannels(gHashbuf["country_code"]);
nval = "";
if(showDefault == true){
avhtdcg = RfPlanChannelList.avhtDefaultChannels(gHashbuf["country_code"]);
for (var i=0; i<avhtdcg.length; i++) {
if (nval.length > 0)
nval += " ";
nval += avhtdcg[i]+"-"+(parseInt(avhtdcg[i])+12);
}
} else {
if(val != null && val.length > 0) {
for (var i=0; i<val.length; i++) {
if (nval.length > 0)
nval += " ";
nval += val[i];
}
}
}
this.oval=(nval.length>0)?nval.split(" "):[];
buf += "<div id='"+name+"-area'>";
buf += buildValidChannels(name, nval, avhtcg, isDisabled, false,true);
buf += "</div>";
return buf;
}
if (this.basename == "valid_11a_160mhz_chan_group") {
var avht160dcg = [], avht160cg = RfPlanChannelList.avht160Channels(gHashbuf["country_code"]);
nval = "";
if(showDefault == true){
avht160dcg = RfPlanChannelList.avht160DefaultChannels(gHashbuf["country_code"]);
for (var i=0; i<avht160dcg.length; i++) {
if (nval.length > 0)
nval += " ";
nval += avht160dcg[i]+"-"+(parseInt(avht160dcg[i])+28);
}
} else {
if(val != null && val.length > 0) {
for (var i=0; i<val.length; i++) {
if (nval.length > 0)
nval += " ";
nval += val[i];
}
}
}
this.oval=(nval.length>0)?nval.split(" "):[];
buf += "<div id='"+name+"-area'>";
buf += buildValidChannels(name, nval, avht160cg, isDisabled, false,true);
buf += "</div>";
return buf;
}
if (this.basename == "valid_11b_channel") {
gc = RfPlanChannelList.gChannels(gHashbuf["country_code"]);
nval = "";
if (val!=null) {
for (var i=0; i<val[i]; i++) {
if (nval.length > 0)
nval += " ";
nval += val[i];
}
}
buf += "<div id='"+name+"-area'>";
buf += buildValidChannels(name, nval, gc, isDisabled, false);
buf += "</div>";
return buf;
}
if (this.basename == "valid_11b_40mhz_chan_pair_nd") {
var htgdc = [], htgc = RfPlanChannelList.ghtChannels(gHashbuf["country_code"]);
nval = "";
if(showDefault == true){
htgdc = RfPlanChannelList.ghtDefaultChannels(gHashbuf["country_code"]);
for (var i=0; i<htgdc.length; i++) {
if (nval.length > 0)
nval += " ";
nval += htgdc[i]+"-"+(parseInt(htgdc[i])+4);
}
} else {
if (val != null && val.length > 0) {
for (var i=0; i<val.length; i++) {
if (nval.length > 0)
nval += " ";
nval += val[i];
}
}
}
this.oval=(nval.length>0)?nval.split(" "):[];
buf += "<div id='"+name+"-area'>";
buf += buildValidChannels(name, nval, htgc, isDisabled, true);
buf += "</div>";
return buf;
}
buf += "<table><tr><td rowspan=2>";
buf += "<select multiple name='"+ name + "' " + isDisabled + ">";
if (val!=null) {
for (var i=0; i<val.length; i++)
{
if(null != val[i])
{
buf += "<option value='"+val[i]+"'";
buf += ">"+val[i]+"</option>";
}
else
{
var valArray = val.split("");
buf += "<option value='"+valArray[i]+"'";
buf += ">"+valArray[i]+"</option>";
}
}
}
buf += "</select>";
buf += "</td><td colspan=2>";
buf += "<input name='"+ name + "'-del value='Delete' type=button class=button "+isDisabled+" onclick=eventHandler.multDeleteEntry(\""+name+"\") >";
buf += "</td></tr><tr><td>";
function isMemberPresent(arr, e) {
for(var i = 0; arr.length > i; i++) {
if(null != arr[i]) {
if (arr[i].match(e)) return true;
} else
if (arr.split("")[i].match(e)) return true;
}
return false;
}
if (this.basename == "cp_white_list" || this.basename == "cp_black_list") {
buf += "<select name='"+ name + "-txt' "+isDisabled+" >";
var xDoc =WebUtil.execXml (WebUtil.execCommandContextXml +"?show netdestination");
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode)){
alert ("Error getting destinations");
return;
}
for ( var n = 0; n < dataNode.childNodes.length; n++) {
var destinationnode = dataNode.childNodes[n];
var nameDest = null;
if(destinationnode.firstChild && destinationnode.firstChild.nodeValue != null)
nameDest = (destinationnode.firstChild.nodeValue.match(new RegExp(/Name: (.*)/))!=-1)?RegExp.$1:null;
if (nameDest == null)
continue;
var invert = false;
var nameBkup = nameDest;
if (nameDest.match(new RegExp("(.*) [(]invert"))) {
nameDest = RegExp.$1;
invert = true;
}
var nameTmp = nameDest;
var desIndx;
if (invert) {
desIndx = nameBkup.indexOf("Description");
} else {
desIndx = nameDest.indexOf("Description");
}
if (desIndx != -1) {
nameTmp=WebUtil.trimString(nameDest.substring(0,desIndx-1));
}
buf += "<option value='" + nameTmp + "'>" + nameTmp + "</option>";
}
buf += "</select>";
buf += "&nbsp;<input name='"+ name + "'-add value='Add' type=button class=button "+isDisabled+" onclick=eventHandler.multAddEntry(\""+name+"\") >";
} else if(this.basename=="exclude_attr"){
var radiusAttributeName = WebUtil.getAAARadiusAttribute(),
arrLen = radiusAttributeName.length;
buf +="<select name='" + name + "-txt' " + isDisabled +">";
for(var i=0; i<arrLen; i++){
buf += "<option value='"+radiusAttributeName[i]+"'>"+radiusAttributeName[i]+"</option>";
}
buf += "</select>";
buf += "&nbsp;<input name='"+ name + "'-add value='Add' type=button class=button "+isDisabled+" onclick=eventHandler.multAddEntry(\""+name+"\") >";
} else {
buf += "<input name='"+ name + "-txt' "+isDisabled+" value='' type=text class=text >";
buf += "&nbsp;<input name='"+ name + "'-add value='Add' type=button class=button "+isDisabled+" onclick=eventHandler.multAddEntry(\""+name+"\") >";
}
buf += "</td></tr></table>";
eventHandler.multValidators[name]=this;
return buf;
} else  {
if (opts && opts["encrypt"]) {
buf += "<table cellspacing=0 cellpadding=0 width=100% ><tr><td>";
}
buf += "<input type='text' style='display:none;'><input type='password' style='display:none;'></input>";
buf += "<input name=\""+ name + "\" type=";
if (opts && opts["encrypt"]) {
buf += "password onfocus='var vm=document.getElementsByName(\""+name+"-confirm\")[0]; vm1=document.getElementsByName(\""+name+"-dirty\")[0]; this.value=\"\"; vm.value=\"\"; vm1.value=\"true\";' ";
} else {
buf += "text ";
}
buf += isDisabled;
if (val!=null && val.length>0) {
if(this.ctype == "nchannel") {
buf += "value='"+parseInt(val)+"'";
} else {
buf += "value="+escquote(htmltext(val));
}
}
if (this.ctype == "text" && (this.name.indexOf("tp_client_url") != -1 || this.name.indexOf("ext_download_url") != -1)) {
buf += " size='60' maxlength='128' ";
}
if (this.ctype == "inttext") {
if (this.condition!=null) {
for (var i=0; i<this.condition.length; i++) {
var cond = this.condition[i];
if (this.parentobj.rendercomplete==null) {
this.parentobj.rendercomplete=[];
}
if (this.parentobj.rendercomplete[cond.condgroup]==null) {
this.parentobj.rendercomplete[cond.condgroup]={};
}
this.parentobj.rendercomplete[cond.condgroup][name]={"action":cond.action,"condfunc":"verifyText(\""+name+"\", \""+cond.val+"\", \""+cond.op+"\")","label":this.label};
}
}
var prefixrtls_server="";
var rtlsportExist=new RegExp("rtls_serverrtlsport"+"$").test(name);
if(rtlsportExist)
prefixrtls_server= name.substring(0,name.indexOf("rtls_serverrtlsport"));
var rtlsfrequencyExist=new RegExp("rtls_serverrtlsfrequency"+"$").test(name);
if(rtlsfrequencyExist)
prefixrtls_server= name.substring(0,name.indexOf("rtls_serverrtlsfrequency"));
if(rtlsportExist||rtlsfrequencyExist)
buf += " size='10' onchange='resetKey(\""+prefixrtls_server+"\")' >";
else
buf += " size='10'>";
if (this.unit && this.unit.length>0) {
buf = "<table width=100% cellspacing=0 cellpadding=0 ><tr><td width=60%>" + buf;
buf += "&nbsp;"+this.unit+"</td><td align=left>";
buf += "</td></tr></table>";
}
} else if(this.ctype == "nchannel") {
var valArr = (this.val) ? this.val.match(new RegExp(/\d+(\+|\-|E|S)/)) : null;
var isSelected = false;
var isNone = true;
var channelVal = (this.val) ? this.val.replace(/\d+/g,"") : null,
displaySecChn = "none",
secChannelVal = "";
if(channelVal=="E+E"){
displaySecChn = "block";
secChannelVal = parseInt(this.val.split("+")[1]);
}
if(valArr && (valArr[1]=="+" || valArr[1]!="-"))
isNone = false;
buf += " id='radProfChanInp' onblur='toggleSecondaryChannel(this);' onkeyup='toggleSecondaryChannel(this);' onpaste='toggleSecondaryChannel(this);' oninput='toggleSecondaryChannel(this);' size='10'>";
buf = "<table width='100%' cellspacing='0' cellpadding='0'><tr><td width='40%'>"+buf;
buf += "<br><br><div id='80mhzSecChannelCont' style='display:"+displaySecChn+";width:100px;'>Secondary 80MHz Channel <br> <input type='text' name='"+ this.name +"80mhzsecondary_channel' value='"+ secChannelVal +"' style='width:85px;' /></div>";
buf += "</td><td align='left' nowrap>Channel Width:<br />";
buf += "<label id='20cwidth'><input onclick='toggleSecondaryChannel(this);' value='20MHz' type='radio' class='radiocheckbox' name='channelWidth' "+(!valArr?"checked":"")+" />20MHz</label>";
buf += "&nbsp;<label id='40cwidth'><input onclick='toggleSecondaryChannel(this);' value='40MHz' type='radio' class='radiocheckbox' name='channelWidth' "+(valArr && (valArr[1]=="+"||valArr[1]=="-")?"checked":"")+" />40MHz</label>";
if ( this.parent == "ap_a_radio_prof") {
buf += "&nbsp;<label id='80cwidth'><input value='80MHz' type='radio' class='radiocheckbox' name='channelWidth' "+(channelVal && channelVal=="E"?"checked":"")+"  onclick='toggleSecondaryChannel(this);'/>80MHz</label>";
buf += "&nbsp;<br><br><label id='8080cwidth'><input value='80+80MHz' type='radio' class='radiocheckbox' name='channelWidth' "+(channelVal && channelVal=="E+E"?"checked":"")+" onclick='toggleSecondaryChannel(this);' />80+80MHz</label>";
buf += "&nbsp;<label id='160cwidth'><input value='160MHz' type='radio' class='radiocheckbox' name='channelWidth' "+(valArr && valArr[1]=="S"?"checked":"")+" onclick='toggleSecondaryChannel(this);' />160MHz</label>";
}
buf += "</td>";
if ( this.parent == "ap_g_radio_prof" ) {
var display          = "none";
if (val && parseInt(val,10)>=5 && parseInt(val,10)<=7 && valArr && (valArr[1] == "-" || valArr[1] == "+" ) ) {
display = "";
}
buf +="<td id='secChanCont' align='left' style='display:"+display+"'nowrap>Secondary Channel:<br />";
buf += "<label id='40above'><input type='radio' value='above' class='radiocheckbox' name='40schannel' "+(((valArr && valArr[1]=="+") || valArr == null)?"checked":"")+" />Above</label>";
buf += "&nbsp;<label id='40below'><input type='radio' value='below' class='radiocheckbox' name='40schannel' "+(valArr && valArr[1]=="-"?"checked":"")+" />Below</label></td>";
}
buf += "</tr></table>";
} else  {
var rtlsaddrExist=new RegExp("rtls_serverrtlsIPorDNS"+"$").test(name);
var prefixrtls_server="";
if(rtlsaddrExist)
prefixrtls_server= name.substring(0,name.indexOf("rtls_serverrtlsIPorDNS"));
if(rtlsaddrExist)
buf += " onchange='resetKey(\""+prefixrtls_server+"\")' >";
else
buf += ">";
}
if (opts && opts["encrypt"]) {
buf += "</td></tr><tr><td>Retype:</td></tr><tr><td>";
buf += "<input name='"+ name+"-confirm' type=password ";
buf += isDisabled;
if (val!=null && val.length>0) {
buf += "value='"+val+"'> ";
}
buf += "</td><td><input name='"+ name+"-dirty' type=hidden value='false'>";
buf += "</td></tr></table>";
}
return buf;
}
break;
case "aggregate_striping_ip_type":
var buf = "<table width='100%'><tr><td width='35%'>";
buf += "IP:<br /><input name='" + name + "-txt' " + isDisabled + " size=16 maxlength=16 value='" + "' type=text class=text >";
buf += "<br />LMS:<br /><input name='" + name + "-txt' " + isDisabled + " size=16 maxlength=16 value='" + "' type=text class=text >";
buf += "</td><td align=center width='16%'>";
buf += "<input name='" + name + "-add' " + isDisabled + " value='Add' type=button class=button onclick=eventHandler.multiAddEntryLACPStrippingIP(\"" + name + "\") >";
buf += "<br /><br /><input name='" + name + "-del' " + isDisabled + " value='Delete' type=button class=button onclick=eventHandler.multDeleteEntry(\"" + name + "\") >";
buf += "</td>";
buf += "<td><select style='width:100%;' size='4' multiple name='" + name + "' " + isDisabled + ">";
if (val != null) {
for (var i = 0; i < val.length; i++) {
if (val[i] == null) continue;
buf += "<option title='" + val[i] + "' value='" + val[i] + "'";
buf += ">" + val[i] + "</option>";
}
}
buf += "</select></td></tr></table>";
eventHandler.multValidators[name] = this;
return buf;
break;
case "aggregate_anqp_nai_realm_auth_param_type":
var id_options = ["expanded-eap", "non-eap-inner-auth", "inner-auth-eap", "expanded-inner-eap", "credential-type", "tunneled-eap-credential-type", "reserved"];
var value_options = ["eap-identity", "eap-notification", "eap-one-time-password", "eap-generic-token-card", "eap-method-tls",
"eap-method-sim", "eap-method-aka", "eap-method-ttls", "eap-peap", "eap-crypto-card", "eap-peap-mschapv2", "non-eap-rsvd",
"non-eap-pap", "non-eap-chap", "non-eap-mschap", "non-eap-mschapv2", "cred-sim", "cred-usim", "cred-nfc", "cred-hw-token",
"cred-soft-token", "cred-cert", "cred-user-pass", "cred-none", "cred-rsvd", "cred-vendor-spec", "tun-cred-sim",
"tun-cred-usim", "tun-cred-nfc", "tun-cred-hw-token", "tun-cred-soft-token", "tun-cred-cert", "tun-cred-user-pass",
"tun-cred-rsvd", "tun-cred-anon", "tun-cred-vendor-spec", "reserved"];
var buf = "<table width='100%'><tr><td width='35%'>";
buf += "ID:<br /><select name='" + name + "-id' " + isDisabled + ">";
for (var i=0; i<id_options.length; i++) {
buf += "<option title='" + id_options[i] + "' value='" + id_options[i] + "'";
buf += ">" + id_options[i] + "</option>";
}
buf += "</select>";
buf += "<br />Value:<br /><select name='" + name + "-value' " + isDisabled + ">";
for (var i=0; i<value_options.length; i++) {
buf += "<option title='" + value_options[i] + "' value='" + value_options[i] + "'";
buf += ">" + value_options[i] + "</option>";
}
buf += "</select>";
buf += "</td><td align='center' width='16%'>";
buf += "<input name='" + name + "-add' " + isDisabled + " value='Add' type='button' class='button' onclick='eventHandler.multiAddEntryNAIRealmAuthParam(\"" + name + "\")' >";
buf += "<br /><br /><input name='" + name + "-del' " + isDisabled + " value='Delete' type='button' class='button' onclick='eventHandler.multDeleteEntry(\"" + name + "\")' >";
buf += "</td>";
buf += "<td><select style='width:100%;' size='4' multiple name='" + name + "' " + isDisabled + ">";
if (val != null) {
for (var i = 0; i < val.length; i++) {
if (val[i] == null) continue;
buf += "<option title='" + val[i] + "' value='" + val[i] + "'";
buf += ">" + val[i] + "</option>";
}
}
buf += "</select></td></tr></table>";
eventHandler.multValidators[name] = this;
return buf;
break;
case "aggregate_ipm_power_reduction_steps_priorities_t":
var ipmStepObj = this.aggregate_type.ipm_step.selections;
buf = "<table width='100%'><tr><td width='15%'>";
buf += "IPM Step:<br /><select name='" + name + "-txt' " + isDisabled +">";
buf += "<option value=''> </option>";
for(key in ipmStepObj) {
buf += "<option value='"+ipmStepObj[key].val+"'>"+ipmStepObj[key].val+"</option>";
}
buf += "</select><br/>";
buf += "Priority:<br /><input name='" + name + "-txt' " + isDisabled + " value='" + "' type=text class=text >";
buf += "</td><td align=center width='16%'>";
buf += "<input name='" + name + "-add' " + isDisabled + " value='Add' type=button class=button onclick=eventHandler.multiAddIPMStep(\"" + name + "\")  >";
buf += "<br /><br /><input name='" + name + "-del' " + isDisabled + " value='Delete' type=button class=button onclick=eventHandler.multDeleteEntry(\"" + name + "\") >";
buf += "</td>";
buf += "<td><select style='overflow:auto;width:100%;' multiple name='" + name + "' " + isDisabled + ">";
if (val != null) {
for (var i = 0; i < val.length; i++) {
if (val[i] == null) continue;
buf += "<option title='" + val[i] + "' value='" + val[i] + "'";
buf += ">" + val[i] + "</option>";
}
}
buf += "</select></td></tr></table>";
eventHandler.multValidators[name] = this;
return buf;
break;
case "aggregate_rad_mod_avp":
var radiusAttributeName = WebUtil.getAAARadiusAttribute(),
arrLen = radiusAttributeName.length,
buf = "<table width='100%'><tr><td width='15%'>";
buf += "Name:<br /><select name='" + name + "-txt' " + isDisabled +">";
for(var i=0; i<arrLen; i++){
buf += "<option value='"+radiusAttributeName[i]+"'>"+radiusAttributeName[i]+"</option>";
}
buf += "</select><br/><br/>Data Type:<br/><select  name='" + name + "-txt'" + isDisabled + " id='rad_avp_dataType' onchange='eventHandler.toggleStaticDynamicRad()' id='attrfieldType'><option value = 'static'>Static</option><option value = 'dynamic'>Dynamic</option></select>";
buf += "<br/><br/>";
buf += "<div id='staticDiv'>Static Value:<br /><input name='" + name + "-txt' " + isDisabled + " value='' type=text class=text ></div>";
buf += "<div id='dynamicDiv' style='display:none'>First Dynamic Field:</br>";
buf += "<select id='rad_dynamic_firstOpt' name='" + name + "-txt'"+ isDisabled +"><option value='ap-group1'>AP group</option><option value='ap-macaddr1'>AP mac address</option><option value='ap-name1'>AP name</option><option value='essid1'>essid</option></select>";
buf += "<br/><br/>Second Dynamic Field:</br>";
buf += "<select id='rad_dynamic_secondOpt' name='" + name + "-txt'"+ isDisabled +"><option value=''></option><option value='ap-group2'>AP group</option><option value='ap-macaddr2'>AP mac address</option><option value='ap-name2'>AP name</option><option value='essid2'>essid</option></select>";
buf += "<br/><br/>Delimiter Between Fields:</br>";
buf += "<select id='rad_dynamic_delimiter' name='" + name + "-txt'"+ isDisabled +"><option value = 'space'> </option>";
buf += "<option value = 'at'>@</option>";
buf += "<option value = 'colon'>:</option>";
buf += "<option value = 'dash'>-</option>";
buf += "<option value = 'dollar'>$</option>";
buf += "<option value = 'hash'>#</option>";
buf += "<option value = 'none'>NULL</option>";
buf += "<option value = 'percent'>%</option>";
buf += "<option value = 'semicolon'>;</option>";
buf += "<option value = 'slash'>/</option>";
buf += "</select>";
buf += "</div>";
buf += "</td><td align=center width='16%'>";
buf += "<input name='" + name + "-add' " + isDisabled + " value='Add' type=button class=button onclick=eventHandler.multiAddRadiusRequestModifier(\"" + name + "\")  >";
buf += "<br /><br /><input name='" + name + "-del' " + isDisabled + " value='Delete' type=button class=button onclick=eventHandler.multDeleteEntry(\"" + name + "\") >";
buf += "</td>";
buf += "<td><select style='overflow:auto;width:100%;height:60%' maxlength = '10' multiple name='" + name + "' " + isDisabled + ">";
if (val != null) {
for (var i = 0; i < val.length; i++) {
if (val[i] == null) continue;
buf += "<option title='" + val[i] + "' value='" + val[i] + "'";
buf += ">" + val[i] + "</option>";
}
}
buf += "</select></td></tr></table>";
eventHandler.multValidators[name] = this;
return buf;
break;
case "aggregate_user_idle_tmo_t":
case "aggregate_user_idle_tmo_cp_t":
var buf = "";
ctypestr = ctype.match(new RegExp("^aggregate_(.*)"));
if (ctypestr && ctypestr.length>0)
{
var aggval=this.checkAggFormat(val);
this.aggvallist=aggval;
var aggobjs = this.aggregate_type;
var naggobj = new Array();
var resetName=this.name+'reset';
var secVal= "";
var idleTimeOutParam=[];
for (key in aggobjs) {
var agobj = aggobjs[key].clone();
agobj.val = aggval["$"+agobj.subcmd+"$"];
if(key=="seconds")
secVal=  agobj.val;
var param=name+ctypestr[1]+key;
idleTimeOutParam.push(param);
}
buf +="<table>";
var  checked=' CHECKED ';
var isDisabledParam = "";
if((secVal=="")||(isDisabled)){
isDisabledParam = " DISABLED  style='background-color:#f0f0f0;' ";
}
if(secVal=="")
checked='';
buf +="<tr><td colspan=2><input name='"+resetName+"' type='checkbox' "+checked+ " ";
buf +=" onchange=resetIdleTimeout('"+resetName+"','"+idleTimeOutParam+"')  "+isDisabled+">Enable</td></tr>";
for (key in aggobjs) {
var agobj = aggobjs[key].clone();
agobj.name=name+ctypestr[1]+key;
agobj.val = aggval["$"+agobj.subcmd+"$"];
agobj.oval = aggval["$"+agobj.subcmd+"$"];
buf += "<tr><td title='" + agobj.help.replace(/\'/g, "&#39;") + "'>" +key;
buf += "</td><td><input name='"+agobj.name+"' type=text value='"+ agobj.val +"' size='10' "+isDisabledParam+"></td></tr>";
naggobj[key]=agobj;
}
this.aggobj = naggobj;
buf +="</table>";
return buf;
}
break;
case "aggregate_cppm_username_password_type" :
var buf = "";
ctypestr = ctype.match(new RegExp("^aggregate_(.*)"));
if (ctypestr && ctypestr.length>0)
{
var aggval=this.checkAggFormat(val);
this.aggvallist=aggval;
var aggobjs = this.aggregate_type;
var naggobj = new Array();
var key;
var agobj = {};
var pwdInput;
var confPwdInput;
for (key in aggobjs) {
if(key && aggobjs.hasOwnProperty(key)){
agobj[key] = aggobjs[key].clone();
agobj[key].name=name+ctypestr[1]+key;
agobj[key].val = aggval["$"+agobj[key].subcmd+"$"];
agobj[key].oval = aggval["$"+agobj[key].subcmd+"$"];
}
}
pwdInput = agobj['cppm_password'].name
confPwdInput = pwdInput + "-confirm";
pwdDirtyFlag = pwdInput + "-dirty";
buf +="<table>";
buf += "<tr><td title='" + agobj['cppm_username'].help.replace(/\'/g, "&#39;") + "'>" + agobj['cppm_username'].label + "</td>" ;
buf += "<td>" ;
buf += "<input type='text' value='"+ agobj['cppm_username'].val +"' name='"+ agobj['cppm_username'].name +"'   onfocus=\"var vm=document.getElementsByName('"+ pwdInput +"')[0]; vm1=document.getElementsByName('"+ confPwdInput +"')[0]; vm2=document.getElementsByName('"+ pwdDirtyFlag +"')[0];  vm.value='';  vm1.value=''; vm2.value='true' \" >";
buf += "</td></tr>";
buf += "<tr><td title='" + agobj['cppm_password'].help.replace(/\'/g, "&#39;") + "'>" + agobj['cppm_password'].show() + "</td></tr>";
this.aggobj = agobj;
buf +="</table>";
return buf;
}
break;
default:
var buf = "";
ctypestr = ctype.match(new RegExp("^aggregate_(.*)"));
if (ctypestr && ctypestr.length>0)
{
var aggval=this.checkAggFormat(val);
this.aggvallist=aggval;
var aggobjs = this.aggregate_type;
var naggobj = new Array();
buf +="<table>";
for (key in aggobjs) {
var agobj = aggobjs[key].clone();
agobj.name=name+ctypestr[1]+key;
agobj.val = aggval["$"+agobj.subcmd+"$"];
agobj.oval = aggval["$"+agobj.subcmd+"$"];
buf += "<tr><td title='" + agobj.help.replace(/\'/g, "&#39;") + "'>" + agobj.show()
+ "</td></tr>";
naggobj[key]=agobj;
}
this.aggobj = naggobj;
buf +="</table>";
return buf;
}
break;
}
}
}
this.resetIdleTimeout=function(restElem,paramArr){
var elms=paramArr.split(",");
var elm1=document.getElementsByName(elms[0])[0];
if(!document.getElementsByName(restElem)[0].checked){
WebUtil.disableTextField(elm1);
}else{
WebUtil.enableTextField(elm1);
}
}
this.toggleSecondaryChannel = function() {
var inpVal = document.getElementById("radProfChanInp").value;
var radArr = document.getElementsByName("channelWidth");
var radVal = "";
var secChannel80Cont = document.getElementById('80mhzSecChannelCont');
for ( var i = 0; i < radArr.length; i++) {
if (radArr[i].checked) {
radVal = radArr[i].value;
break;
}
}
if(secChannel80Cont){
if(radArr[3] && radArr[3].checked){
secChannel80Cont.style.display = "block";
} else {
secChannel80Cont.style.display = "none";
}
}
if (document.getElementById("secChanCont")) {
var secChanContObj = document.getElementById("secChanCont");
if (radVal == "40MHz" && inpVal >= 5 && inpVal <= 7) {
secChanContObj.style.display = "block";
} else {
secChanContObj.style.display = "none";
}
}
}
this.resetKey = function(prefixrtls_server){
document.getElementsByName(prefixrtls_server+"rtls_serverrtlskey")[0].value="";
document.getElementsByName(prefixrtls_server+"rtls_serverrtlskey-confirm")[0].value="";
}
function EventHandler()
{
this.multValidators=new Array();
this.multDeleteEntry= function (name, addback, what) {
vm = document.getElementsByName(name)[0];
if (vm) {
if (vm.selectedIndex>=0) {
var opts=new Array();
for (i=0; i<vm.options.length; i++) {
if (!vm.options[i].selected)
opts[opts.length]=vm.options[i];
}
vm.options.length=0;
for (i=0; i<opts.length; i++)
vm.options[vm.options.length]=opts[i];
if (addback) {
switch (what) {
case "via_client_wlan":
this.addViaClientWLAN(name);
break;
case "via_auth":
this.addViaAuth(name);
break;
case "via_cacerts":
this.addViaCACerts(name);
break;
case "bwcheck":
this.bwCheck(name);
break;
default:
case "loc_spec_ovr":
break;
}
}
}
}
}
this.multAddEntry= function (name) {
if (!this.multValidators[name].validate(true))
return;
vm = document.getElementsByName(name)[0];
vm1 = document.getElementsByName(name+"-txt")[0];
var found=false;
for (var i=0; i<vm.options.length; i++) {
if (vm1.value == vm.options[i].value) {
found = true;
break;
}
}
if (found) {
alert("Entry \""+vm1.value+"\" is already in the list");
vm1.select();
return;
} else {
vm.options[vm.options.length]=new Option(vm1.value, vm1.value);
vm1.value="";
}
}
this.addViaClientWLAN = function (name) {
vm = document.getElementsByName(name)[0];
vm2 = document.getElementsByName(name+"-sel")[0];
var cwlanlist = profileHelper.showAll("via_client_wlan");
var addopts = new Array();
for (i=0; i<vm.options.length; i++) {
val = vm.options[i].value;
if (val.match(new RegExp("(.*)/(.*)"))) {
addopts[addopts.length] = RegExp.$2;
}
}
vm2.options.length=0;
for (j=0; j<cwlanlist.length; j++) {
var found=false;
for (i=0; i<addopts.length; i++) {
if ( cwlanlist[j] == addopts[i] ) {
found=true;
break;
}
}
if (!found) {
vm2.options[vm2.options.length]=new Option(cwlanlist[j], cwlanlist[j]);
}
}
}
this.addViaAuth = function (name) {
vm = document.getElementsByName(name)[0];
vm2 = document.getElementsByName(name+"-sel")[0];
var viaauthlist = profileHelper.showAll("via_auth");
var addopts = new Array();
for (i=0; i<vm.options.length; i++) {
val = vm.options[i].value;
if (val.match(new RegExp("(.*)/(.*)"))) {
addopts[addopts.length] = RegExp.$2;
}
}
vm2.options.length=0;
for (j=0; j<viaauthlist.length; j++) {
var found=false;
for (i=0; i<addopts.length; i++) {
if ( viaauthlist[j] == addopts[i] ) {
found=true;
break;
}
}
if (!found) {
vm2.options[vm2.options.length]=new Option(viaauthlist[j], viaauthlist[j]);
}
}
}
this.addViaCACerts = function (name) {
vm = document.getElementsByName(name)[0];
vm2 = document.getElementsByName(name+"-sel")[0];
var addopts = new Array();
for (i=0; i<vm.options.length; i++) {
val = vm.options[i].value;
if (val.match(new RegExp("(.*)"))) {
addopts[addopts.length] = RegExp.$1;
}
}
vm2.options.length=0;
CertMgr.getCertObj("TrustedCA", true);
var caList = CertMgr.cList;
for(var key in caList) {
var certName = caList[key].name;
var found=false;
for (i=0; i<addopts.length; i++) {
if ( certName == addopts[i] ) {
found=true;
break;
}
}
if (!found) {
vm2.options[vm2.options.length]=new Option(certName, certName);
}
}
}
this.multMove = function (name, to) {
vm = document.getElementsByName(name)[0];
var index = vm.selectedIndex;
var selectLength = vm.length - 1;
if (index == -1) return false;
if (to == +1 && index == selectLength) {
return false;
} else if (to == -1 && index == 0) {
return false;
}
vm.options[index].selected = false;
this.swap(index, index+to, name);
return true;
}
this.swap = function (fIndex, sIndex, name) {
vm = document.getElementsByName(name)[0];
fText  = vm.options[fIndex].text;
fValue = vm.options[fIndex].value;
vm.options[fIndex].text  = vm.options[sIndex].text;
vm.options[fIndex].value = vm.options[sIndex].value;
vm.options[fIndex].title = vm.options[sIndex].title;
vm.options[sIndex].text = fText;
vm.options[sIndex].value = fValue;
vm.options[sIndex].title = fText;
vm.options[sIndex].selected = true;
}
this.multAddEntryVIASplitTunnels = function (name) {
vm = document.getElementsByName(name)[0];
vm1 = document.getElementsByName(name+"-txt")[0];
vm2 = document.getElementsByName(name+"-txt")[1];
optval = vm1.value + "/" + vm2.value;
var found=false;
for (var i=0; i<vm.options.length; i++) {
if (optval == vm.options[i].value) {
found = true;
break;
}
}
if (found) {
alert("Entry \""+optval+"\" is already in the list");
vm1.select();
return;
} else {
if (!this.multValidators[name].validate(true))
return;
vm.options[vm.options.length]=new Option(optval, optval);
vm.options[vm.options.length - 1].title = optval;
vm1.value="";
vm2.value="";
}
}
this.multAddEntryVoiceDnsPattern = function (name) {
vm = document.getElementsByName(name)[0];
vm1 = document.getElementsByName(name+"-txt")[0];
vm2 = document.getElementsByName(name+"-txt")[1];
optval = vm1.value.trim() + "/" + vm2.value.trim();
var found=false;
for (var i=0; i<vm.options.length; i++) {
if (optval === vm.options[i].value.trim()) {
found = true;
break;
}
}
if (found) {
alert("Entry \""+optval+"\" is already in the list");
vm1.select();
return;
} else if (vm1.value.trim()==""){
alert("Please enter dns pattern configuration.");
vm1.select();
return;
} else if (vm2.value.trim()==""){
alert("Please enter service provider name for enhanced visibility. Enter NA otherwise.");
vm2.select();
return;
}
else {
if (!this.multValidators[name].validate(true))
return;
vm.options[vm.options.length]=new Option(optval, optval);
vm.options[vm.options.length - 1].title = optval;
vm1.value="";
vm2.value="";
}
}
this.multAddEntryVIAControllers = function (name) {
vm = document.getElementsByName(name)[0];
vm1 = document.getElementsByName(name+"-txt")[0];
vm2 = document.getElementsByName(name+"-txt")[1];
vm3 = document.getElementsByName(name+"-txt")[2];
optval = vm1.value + "/" + vm2.value + "/" + vm3.value;
var found=false;
for (var i=0; i<vm.options.length; i++) {
var xv = vm.options[i].value.substring(vm.options[i].value.indexOf("/")+1);
if (optval == xv) {
found = true;
break;
}
}
if (found) {
alert("Entry \""+optval+"\" is already in the list");
vm1.select();
return;
} else {
if (!this.multValidators[name].validate(true))
return;
optval = (vm.options.length) + "/" + optval;
vm.options[vm.options.length]=new Option(optval, optval);
vm.options[vm.options.length - 1].title = optval;
vm1.value="";
vm2.value="";
vm3.value="";
}
};
this.multAddEntryVIADnProfiles = function (name) {
var vm = document.getElementsByName(name)[0],
text_vals = document.getElementsByName(name+"-txt"),
l = (text_vals)? text_vals.length : 0,
optval = "" ,
trimmed_val = "-",
val_array = [],
found=false,
j;
if (!this.multValidators[name].validate(true)){
return;
}
for(j=0; j<l; j++){
trimmed_val = JsspCore.trim(text_vals[j].value);
trimmed_val =  (trimmed_val == "" || trimmed_val == null)? "-" : trimmed_val;
val_array.push(trimmed_val);
}
if(val_array.length >0 ){
optval = val_array.join("/");
}
for (var i=0; i<vm.options.length; i++) {
var xv = vm.options[i].value;
if (optval == xv) {
found = true;
break;
}
}
if (found) {
alert("Entry \""+optval+"\" is already in the list");
text_vals[0].select();
return;
} else {
vm.options[vm.options.length]=new Option(optval, optval);
vm.options[vm.options.length - 1].title = optval;
for(j=0; j<l; j++){
text_vals[j].value = "";
}
}
};
this.multAddEntryVIAWhitelistRules = function (name) {
vm = document.getElementsByName(name)[0];
vm1 = document.getElementsByName(name+"-txt")[0];
vm2 = document.getElementsByName(name+"-txt")[1];
if (vm2.value.length == 0)
{
vm2.value="255.255.255.255";
}
vm3 = document.getElementsByName(name+"-txt")[2];
optval = vm1.value + "/" + vm2.value + "/" + vm3.value;
var found=false;
for (var i=0; i<vm.options.length; i++) {
var xv = vm.options[i].value.substring(vm.options[i].value.indexOf("/")+1);
if (optval == xv) {
found = true;
break;
}
}
if (found) {
alert("Entry \""+optval+"\" is already in the list");
vm1.select();
return;
} else {
if (!this.multValidators[name].validate(true))
return;
optval = (vm.options.length) + "/" + optval;
vm.options[vm.options.length]=new Option(optval, optval);
vm.options[vm.options.length - 1].title = optval;
vm1.value="";
vm2.value="";
vm3.value="";
}
}
this.multAddEntryVIASelect= function (name, ordered) {
vm = document.getElementsByName(name)[0];
vm1 = document.getElementsByName(name+"-sel")[0];
optval = vm1.value;
if (optval.length == 0) return;
if (ordered) {
optval = (vm.options.length) + "/" + optval;
}
if (!this.multValidators[name].validate(true))
return;
vm.options[vm.options.length]=new Option(optval, optval);
oplist=vm1.options;
noplist = new Array();
for (var i=0; i<oplist.length; i++) {
if (i!=vm1.selectedIndex) {
noplist[noplist.length]=oplist[i].value;
}
}
vm1.options.length=0;
for (var i=0; i<noplist.length; i++) {
vm1.options[vm1.options.length]=new Option(noplist[i], noplist[i]);
vm1.options[vm1.options.length - 1].title = noplist[i];
}
}
this.multAddEntryHAControllers = function (name) {
vm = document.getElementsByName(name)[0];
vm1 = document.getElementsByName(name+"-txt")[0];
vm2 = document.getElementsByName(name+"-sel")[0];
optval = vm1.value + "/" + vm2.value;
var found=false;
for (var i=0; i<vm.options.length; i++) {
var xv = vm.options[i].value.substring(vm.options[i].value.indexOf("/")+1);
if (optval == xv) {
found = true;
break;
}
}
if (found) {
alert("Entry \""+optval+"\" is already in the list");
vm1.select();
return;
} else {
if (!this.multValidators[name].validate(true))
return;
vm.options[vm.options.length]=new Option(optval, optval);
vm.options[vm.options.length - 1].title = optval;
vm1.value="";
vm2.value="";
}
}
this.bwCheck=function(name) {
vm = document.getElementsByName(name)[0];
vm1 = document.getElementsByName(name+"-txt")[0];
vm2 = document.getElementsByName(name+"-sel")[0];
vaplist = profileHelper.showAll("virtual_ap");
var usedbw = 0;
var addopts = new Array();
for (i=0; i<vm.options.length; i++) {
val = vm.options[i].value;
if (val.match(new RegExp("(.*) (.*)% (.*)"))) {
usedbw += parseInt(RegExp.$2);
addopts[addopts.length] = RegExp.$1;
}
}
vm2.options.length=0;
for (j=0; j<vaplist.length; j++) {
var found=false;
for (i=0; i<addopts.length; i++) {
if ( vaplist[j] == addopts[i] ) {
found=true;
break;
}
}
if (!found) {
vm2.options[vm2.options.length]=new Option(vaplist[j], vaplist[j]);
}
}
vm1.value = 100 - usedbw;
}
this.multAddEntryRoute= function (name) {
if (!this.multValidators[name].validate(true))
return;
vm = document.getElementsByName(name)[0];
vm1 = document.getElementsByName(name+"-txt1")[0];
vm2 = document.getElementsByName(name+"-txt2")[0];
vm3 = document.getElementsByName(name+"-txt3")[0];
vm4 = document.getElementsByName(name+"-txt4")[0];
if (WebUtil.validateIP(vm1.value).length> 0)
{
alert("Subnet value is not a valid IP address");
vm1.select();
return false;
}
if (WebUtil.validateIP(vm2.value).length> 0)
{
alert("Mask value is not a valid IP address");
vm2.select();
return false;
}
if (WebUtil.validateIP(vm3.value).length> 0)
{
alert("Gateway value is not a valid IP address");
vm3.select();
return false;
}
if (parseInt(vm4.value)!=vm4.value || vm4.value < 0  || vm4.value > 255) {
alert("Metric value should be between 0 to 255");
vm4.select();
return false;
}
for (i=0; i<vm.options.length; i++) {
val = vm.options[i].value;
if (val.match(new RegExp("(.*) (.*) (.*) (.*)"))) {
if (vm1.value==RegExp.$1) {
alert("Item already exist");
vm1.select();
return false;
}
}
}
optval = vm1.value + " "+ vm2.value + " " + vm3.value + " "+ vm4.value;
vm.options[vm.options.length]=new Option(optval, optval);
vm1.value="";
vm2.value="";
vm3.value="";
vm4.value="";
return true;
}
this.multAddEntryWith3FieldBwAllocs= function (name) {
if (!this.multValidators[name].validate(true))
return;
vm = document.getElementsByName(name)[0];
vm1 = document.getElementsByName(name+"-sel")[0];
vm2 = document.getElementsByName(name+"-txt")[0];
vm3 = document.getElementsByName(name+"-enforcsel")[0];
var usedbw = 0;
for (i=0; i<vm.options.length; i++) {
val = vm.options[i].value;
if (val.match(new RegExp("(.*) (.*)% (.*)"))) {
usedbw += parseInt(RegExp.$2);
}
}
if ((usedbw + parseInt(vm2.value))>100)
{
alert("Total Bandwidth exceeds 100%");
vm2.select();
return;
}
var hardLimit=vm3.value;
optval =  vm1.options[vm1.selectedIndex].value+" "+vm2.value + "% " +hardLimit;
vm.options[vm.options.length]=new Option(optval, optval);
oplist=vm1.options;
noplist = new Array();
for (var i=0; i<oplist.length; i++) {
if (i!=vm1.selectedIndex) {
noplist[noplist.length]=oplist[i].value;
}
}
vm1.options.length=0;
for (var i=0; i<noplist.length; i++) {
vm1.options[vm1.options.length]=new Option(noplist[i], noplist[i]);
}
this.bwCheck(name);
}
this.multAddEntryWith3Fields= function (name) {
if (!this.multValidators[name].validate(true))
return;
var n = name;
if(name.indexOf('pan_prof') >= 0)
n = 'pan_prof';
switch (n) {
case "servers":
case "active_proffirewall":
case "pan_prof" :
vm = document.getElementsByName(name)[0];
vm1 = document.getElementsByName(name + "-host")[0];
if(vm1.value == "") {
alert("Host cannot be empty");
vm1.select();
return;
}
vm2 = document.getElementsByName(name + "-port")[0];
if (vm2.value == "" || parseInt(vm2.value) < 1 || parseInt(vm2.value) > 65535) {
alert("Port value should be between  1 and 65535");
vm2.select();
return;
}
vm3 = document.getElementsByName(name + "-user")[0];
if (vm3.value.length < 1 || vm3.value.length > 256) {
alert("Username length should be between 1 and 256");
vm3.select();
return;
}
vm4 = document.getElementsByName(name + "-pwd")[0];
vm5 = document.getElementsByName(name + "-pwd2")[0];
if (vm4.value.length < 6 || vm4.value.length > 100 ) {
alert("Password length should be between 6 and 100");
vm4.select();
return;
}
if (vm4.value!=vm5.value)
{
alert("Passwords do not match");
vm4.select();
return false;
}
for (i=0; i<vm.options.length; i++) {
val = vm.options[i].value;
if (val.match(new RegExp("(.*):(.*) (.*)/(.*)"))) {
if (vm1.value==RegExp.$1 && vm2.value==RegExp.$2) {
alert("Entry already exist");
return;
}
}
}
var optstr =  vm1.value+":"+vm2.value + " " +vm3.value+"/********";
var optval =  vm1.value+":"+vm2.value + " " +vm3.value+"/"+vm4.value;
vm.options[vm.options.length]=new Option(optstr, optval);
vm1.value='';
vm2.value='';
vm3.value='';
vm4.value='';
vm5.value='';
break;
case "bw_alloc":
vm = document.getElementsByName(name)[0];
vm1 = document.getElementsByName(name+"-sel")[0];
vm2 = document.getElementsByName(name+"-txt")[0];
vm3 = document.getElementsByName(name+"-chk")[0];
var usedbw = 0;
for (i=0; i<vm.options.length; i++) {
val = vm.options[i].value;
if (val.match(new RegExp("(.*) (.*)% (.*)"))) {
usedbw += parseInt(RegExp.$2);
}
}
if ((usedbw + parseInt(vm2.value))>100)
{
alert("Total Bandwidth exceeds 100%");
vm2.select();
return;
}
var hardLimit=vm3.checked?"1":"0";
optval =  vm1.options[vm1.selectedIndex].value+" "+vm2.value + "% " +hardLimit;
vm.options[vm.options.length]=new Option(optval, optval);
oplist=vm1.options;
noplist = new Array();
for (var i=0; i<oplist.length; i++) {
if (i!=vm1.selectedIndex) {
noplist[noplist.length]=oplist[i].value;
}
}
vm1.options.length=0;
for (var i=0; i<noplist.length; i++) {
vm1.options[vm1.options.length]=new Option(noplist[i], noplist[i]);
}
this.bwCheck(name);
break;
}
}
this.multiAddEntryLACPStrippingIP = function (name) {
if (!this.multValidators[name].validate(true))
return;
vm = document.getElementsByName(name)[0];
vm1 = document.getElementsByName(name + "-txt")[0];
vm2 = document.getElementsByName(name + "-txt")[1];
if (vm1.value.length == 0 || JsspCore.trim(vm1.value) == null || JsspCore.trim(vm1.value).length != vm1.value.length) {
alert("IP Cannot be empty");
return;
}
if (WebUtil.validateIP(vm1.value)) {
alert('Invalid IP');
return;
}
if (vm2.value.length != 0 && JsspCore.trim(vm2.value) != null && WebUtil.validateIP(vm2.value)) {
alert('Invalid LMS IP');
return;
}
if (vm2.value.length == 0 || JsspCore.trim(vm2.value) == null || JsspCore.trim(vm2.value).length != vm2.value.length) {
vm2.value = '0.0.0.0';
}
var optval = vm1.value + " LMS " + vm2.value
vm.options[vm.options.length] = new Option(optval, optval);
vm1.value = vm2.value = '';
}
this.multiAddEntryNAIRealmAuthParam = function (name) {
if (!this.multValidators[name].validate(true))
return;
vm = document.getElementsByName(name)[0];
vm1 = document.getElementsByName(name + "-id")[0];
vm2 = document.getElementsByName(name + "-value")[0];
if (vm1.value.length == 0) {
alert("Invalid ID");
return;
}
if (vm2.value.length == 0) {
alert("Invalid Value");
return;
}
var optval = vm1.value + " " + vm2.value
vm.options[vm.options.length] = new Option(optval, optval);
}
this.multiAddRadiusRequestModifier = function(name){
if (!this.multValidators[name].validate(true))
return;
vm = document.getElementsByName(name)[0];
vm1 = document.getElementsByName(name + "-txt")[0];
vm2 = document.getElementsByName(name + "-txt")[1];
vm3 = document.getElementsByName(name + "-txt")[2];
var vm1Val = vm1.value.trim(),
vm2Val = vm2.value.trim(),
vm3Val = vm3.value.trim();
if (vm1Val == "") {
alert("Name can not be empty");
vm1.focus();
return;
}
if(vm2Val == "static"){
if (vm3Val =="") {
alert('Static value can not be empty');
vm3.focus();
return;
}
if(vm3.value!==""){
var optval = vm1.value + " static " + vm3.value;
} else {
var optval = vm1.value;
}
vm.options[vm.options.length] = new Option(optval, optval);
vm1.value = vm3.value = '';
} else if(vm2Val == "dynamic"){
var vm4 = document.getElementsByName(name + "-txt")[3],
vm5 = document.getElementsByName(name + "-txt")[4],
vm6 = document.getElementsByName(name + "-txt")[5];
var vm4Value = vm4.value.trim(),
vm5Value = vm5.value.trim(),
vm6Value = vm6.value.trim();
optval = vm1.value + " dynamic "+vm4Value;
if(vm5Value !==""){
optval += " with "+vm5Value +" delimiter "+vm6Value;
}
vm.options[vm.options.length] = new Option(optval, optval);
}
}
this.toggleStaticDynamicRad = function(){
var vm = document.getElementById('rad_avp_dataType');
if(vm.value =='dynamic'){
WebUtil.show('dynamicDiv', true);
WebUtil.show('staticDiv', false);
}else{
WebUtil.show('staticDiv', true);
WebUtil.show('dynamicDiv', false);
}
}
this.multiAddIPMStep = function(name){
if (!this.multValidators[name].validate(true))
return;
vm = document.getElementsByName(name)[0];
vm1 = document.getElementsByName(name + "-txt")[0];
vm2 = document.getElementsByName(name + "-txt")[1];
var vm1Val = vm1.value.trim(),
vm2Val = vm2.value.trim();
if (vm1Val == "") {
alert("IPM Step can not be empty");
vm1.focus();
return;
}
if (vm2Val =="") {
alert("Priority can not be empty");
vm2.focus();
return;
}
if(Number.isInteger(Number(vm2Val))){
if (Number(vm2Val) < 1 || Number(vm2Val) > 32768){
alert("Priority must be between 1 to 32768");
vm2.focus();
return;
}
} else {
alert("Priority must be integer");
vm2.focus();
return;
}
if(vm2.value!==""){
var optval = vm1.value +"/priority:"+ vm2.value;
} else {
var optval = vm1.value;
}
vm.options[vm.options.length] = new Option(optval, optval);
vm1.value = vm2.value = '';
}
this.multAddEntryWith2Fields= function (name) {
if (!this.multValidators[name].validate(true))
return;
vm = document.getElementsByName(name)[0];
vm1 = document.getElementsByName(name+"-sel")[0];
vm2 = document.getElementsByName(name+"-txt")[0];
if (name=="loc_spec_ovr_entry") {
var apname="";
var band="";
for (i=0; i<vm.options.length; i++) {
val = vm.options[i].value;
if (str=val.match(/AP (.*) band (.*)/)) {
apname = str[1];
band = str[2];
}
}
if (vm2.value.length==0 || JsspCore.trim(vm2.value)==null || JsspCore.trim(vm2.value).length!=vm2.value.length)
{
alert("AP Name value is not valid");
return;
}
if (apname == vm2.value && band == vm1.options[vm1.selectedIndex].value)
{
alert("AP Name "+ vm2.value + " band "+vm1.options[vm1.selectedIndex].value+ " exists already");
return;
}
optval = "AP "+vm2.value + " band "+ vm1.options[vm1.selectedIndex].value;
} else {
var usedbw = 0;
for (i=0; i<vm.options.length; i++) {
val = vm.options[i].value;
if (val.match(new RegExp("(.*)% (.*)"))) {
usedbw += parseInt(RegExp.$1);
}
}
if ((usedbw + parseInt(vm2.value))>100)
{
alert("Total Bandwidth exceeds 100%");
vm2.select();
return;
}
optval = vm2.value + "% "+ vm1.options[vm1.selectedIndex].value;
}
vm.options[vm.options.length]=new Option(optval, optval);
if (name!="loc_spec_ovr_entry") {
oplist=vm1.options;
noplist = new Array();
for (var i=0; i<oplist.length; i++) {
if (i!=vm1.selectedIndex) {
noplist[noplist.length]=oplist[i].value;
}
}
vm1.options.length=0;
for (var i=0; i<noplist.length; i++) {
vm1.options[vm1.options.length]=new Option(noplist[i], noplist[i]);
}
this.bwCheck(name);
}
}
}
eventHandler = new EventHandler();
function ProfileDetail(parent, id)
{
this.parent=parent;
this.id=id;
this.basicMode=new Array();
this.opmodeArray=new Array();
this.authEncArray=new Array();
this.modeStr=new Array("dynamic-wep", "opensystem", "static-wep", "wpa-aes", "wpa-psk-aes", "wpa-psk-tkip", "wpa-tkip", "wpa2-aes", "wpa2-psk-aes", "wpa2-psk-tkip", "wpa2-tkip", "xSec","bSec-128","bSec-256");
this.opmodeArray[this.modeStr[0]] =new Array("802", "WEP");
this.opmodeArray[this.modeStr[1]] =new Array("none", "opensystem");
this.opmodeArray[this.modeStr[2]] =new Array("none", "WEP");
this.opmodeArray[this.modeStr[3]] =new Array("WPA", "AES");
this.opmodeArray[this.modeStr[4]] =new Array("WPAPSK", "AES");
this.opmodeArray[this.modeStr[5]] =new Array("WPAPSK", "TKIP");
this.opmodeArray[this.modeStr[6]] =new Array("WPA", "TKIP");
this.opmodeArray[this.modeStr[7]] =new Array("WPA2", "AES");
this.opmodeArray[this.modeStr[8]] =new Array("WPA2PSK", "AES");
this.opmodeArray[this.modeStr[9]] =new Array("WPA2PSK", "TKIP");
this.opmodeArray[this.modeStr[10]]=new Array("WPA2", "TKIP");
this.opmodeArray[this.modeStr[11]]=new Array("xSec", "AES");
this.opmodeArray[this.modeStr[12]] =new Array("WPA2", "BSEC128");
this.opmodeArray[this.modeStr[13]] =new Array("WPA2", "BSEC256");
this.authEncArray["802,WEP"] = this.modeStr[0];
this.authEncArray["none,opensystem"] = this.modeStr[1];
this.authEncArray["none,WEP"] = this.modeStr[2];
this.authEncArray["WPA,AES"] = this.modeStr[3];
this.authEncArray["WPAPSK,AES"] = this.modeStr[4];
this.authEncArray["WPAPSK,TKIP"] = this.modeStr[5];
this.authEncArray["WPA,TKIP"] = this.modeStr[6];
this.authEncArray["WPA2,AES"] = this.modeStr[7];
this.authEncArray["WPA2PSK,AES"] = this.modeStr[8];
this.authEncArray["WPA2PSK,TKIP"] = this.modeStr[9];
this.authEncArray["WPA2,TKIP"] = this.modeStr[10];
this.authEncArray["xSec,AES"] = this.modeStr[11];
this.authEncArray["WPA2,BSEC128"] = this.modeStr[12];
this.authEncArray["WPA2,BSEC256"] = this.modeStr[13];
this.mmodeArray = new Array();
this.mmodeArray.push(new Array(0,2));
this.mmodeArray.push(new Array(3,6,7));
this.mmodeArray.push(new Array(3,6,7,10));
this.mmodeArray.push(new Array(3,7));
this.mmodeArray.push(new Array(3,7,10));
this.mmodeArray.push(new Array(4,5,8));
this.mmodeArray.push(new Array(4,5,8,9));
this.mmodeArray.push(new Array(4,8));
this.mmodeArray.push(new Array(4,8,9));
this.mmodeArray.push(new Array(5,8));
this.mmodeArray.push(new Array(5,8,9));
this.mmodeArray.push(new Array(5,9));
this.mmodeArray.push(new Array(6,7));
this.mmodeArray.push(new Array(6,10));
this.mmodeArray.push(new Array(6,7,10));
this.mmodeArray.push(new Array(7,10));
this.mmodeArray.push(new Array(8,9));
this.mapOpmodefromAuthEncrypt = function (ntAuthentication, encryption) {
return this.authEncArray[ntAuthentication+","+encryption];
}
this.mapAuthEncryptfromOpmode = function (opmode) {
return this.opmodeArray[opmode];
}
this.showAuthentication = function (ntAuthentication, selectedIndex,isDisabled) {
isDisabled = (isDisabled == " DISABLED ")?isDisabled:"";
var buf = "";
buf +="<input type='radio'  class='radiocheckbox' "+isDisabled+"name='ntAuthentication' value='none' onclick='profileDetail.authChange("+selectedIndex+")' " + (ntAuthentication== 'none' ? 'checked' : '') + ">None &nbsp;";
buf +="<input type='radio'  class='radiocheckbox' "+isDisabled+"name='ntAuthentication' value='802' onclick='profileDetail.authChange("+selectedIndex+")' " + (ntAuthentication== '802' ? 'checked' : '') + ">802.1x/WEP &nbsp;";
buf +="<input type='radio'  class='radiocheckbox' "+isDisabled+"name='ntAuthentication' value='WPA2' onclick='profileDetail.authChange("+selectedIndex+")' " + (ntAuthentication== 'WPA2' ? 'checked' : '') + ">WPA2 &nbsp;";
buf +="<input type='radio'  class='radiocheckbox' "+isDisabled+"name='ntAuthentication' value='WPA2PSK' onclick='profileDetail.authChange("+selectedIndex+")' " + (ntAuthentication== 'WPA2PSK' ? 'checked' : '') + ">WPA2-PSK &nbsp;";
if (WebUtil.isLicenseKeyInstalled(WebUtil.WLAN_XSEC, true))
{
buf +="<input type='radio'  class='radiocheckbox' "+isDisabled+"name='ntAuthentication' value='xSec' onclick='profileDetail.authChange("+selectedIndex+")' " + (ntAuthentication== 'xSec' ? 'checked' : '') + ">xSec &nbsp;";
}
buf +="<table cellspacing=0 cellpadding=0><tr><td nowrap><input type='radio'  class='radiocheckbox' "+isDisabled+"name='ntAuthentication' value='Mixed' onclick='profileDetail.authChange("+selectedIndex+")' " + (ntAuthentication== 'Mixed' ? 'checked' : '') + ">Mixed</td>";
if (ntAuthentication == 'Mixed') {
buf +="<td><div id='mixmode-area'>";
buf +="<select "+isDisabled+"name='mixmode' onchange='profileDetail.encriptionChange()'>";
for (var i=0; i<this.mmodeArray.length; i++) {
buf +="<option value='"+i+"'";
if (i == selectedIndex)
buf += " SELECTED ";
buf += ">";
for (var j=0; j<this.mmodeArray[i].length; j++) {
if (j>0)
buf += ",";
buf += this.modeStr[this.mmodeArray[i][j]];
}
buf +="</option>";
}
buf +="</select>";
buf +="</div>";
}
buf +="</td></tr></table>";
return buf;
}
this.showEncryption = function (ntAuthentication, encryption,isDisabled) {
isDisabled = (isDisabled == " DISABLED ")?isDisabled:"";
opmode = this.mapOpmodefromAuthEncrypt(ntAuthentication, encryption);
if (opmode==null)
opmode="";
var buf = "";
if(ntAuthentication == "none") {
buf +="<input type='radio'  class='radiocheckbox' "+isDisabled+"name='opmode' value='opensystem' onclick='profileDetail.encriptionChange()' " + (encryption == 'opensystem' ? 'checked' : '') + ">Open &nbsp;";
buf +="<input type='radio'  class='radiocheckbox' "+isDisabled+"name='opmode' value='WEP' onclick='profileDetail.encriptionChange()' " + (encryption == 'WEP' ? 'checked' : '') + ">WEP &nbsp;";
} else if (ntAuthentication == "802") {
buf +="<input type='radio'  class='radiocheckbox' "+isDisabled+"name='opmode' value='WEP' onclick='profileDetail.encriptionChange()' " + (encryption == 'WEP' ? 'checked' : '') + ">WEP &nbsp;";
}
else if(ntAuthentication == "WPA2" || ntAuthentication == "WPA2PSK" ) {
buf +="<input type='radio'  class='radiocheckbox' "+isDisabled+"name='opmode' value='AES' onclick='profileDetail.encriptionChange()' " + (encryption == 'AES' ? 'checked' : '') + ">AES &nbsp;";
if(ntAuthentication == "WPA2" && WebUtil.isLicenseKeyInstalled(WebUtil.WLAN_BSEC) ) {
buf +="<input type='radio'  class='radiocheckbox' "+isDisabled+"name='opmode' value='BSEC128' onclick='profileDetail.encriptionChange()' " + (encryption == 'BSEC128' ? 'checked' : '') + ">bSec-128 &nbsp;";
buf +="<input type='radio'  class='radiocheckbox' "+isDisabled+"name='opmode' value='BSEC256' onclick='profileDetail.encriptionChange()' " + (encryption == 'BSEC256' ? 'checked' : '') + ">bSec-256 &nbsp;";
}
}
else if(ntAuthentication == "xSec") {
buf +="<input type='radio'  class='radiocheckbox' "+isDisabled+"name='opmode' value='AES' onclick='profileDetail.encriptionChange()' " + (encryption == 'AES' ? 'checked' : '') + ">AES &nbsp;";
}
else if(ntAuthentication == "Mixed") {
selectedIndex = this.mapEncryptionToIndex(encryption);
if (selectedIndex <0)
selectedIndex = 0;
var om = this.mmodeArray[selectedIndex];
for (var i=0; i<om.length; i++) {
if (i>0)
opmode += " ";
opmode += this.modeStr[om[i]];
}
}
buf += "<input type=hidden name='"+gHashbuf["opmode_fname"]+"' value='"+opmode+"'>";
return buf;
}
this.integerSort = function (a, b) {
if (parseInt(a) < parseInt(b))
return -1;
if (parseInt(a) > parseInt(b))
return 1;
return 0;
}
this.mapEncryptionToIndex = function (encryption) {
var selectedIndex=-1;
var encs=encryption.split(" ");
var elist=new Array();
for (var k=0; k<encs.length; k++) {
for (j=0; j<this.modeStr.length; j++) {
if (encs[k]==this.modeStr[j]) {
elist.push(j);
break;
}
}
}
elist.sort(this.integerSort);
for (var k=0; k<this.mmodeArray.length; k++) {
if (this.mmodeArray[k].toString()==elist.toString()) {
selectedIndex = k;
break;
}
}
return selectedIndex;
}
this.basicMode["SSID Profile"] = function (pobj, isDisabled) {
var ssid = "";
var encryption = "";
var encryption2 = "";
var ntAuthentication = "";
var buf = "";
var selectedIndex=1;
gHashbuf["ssid_profile"]=pobj;
for (var i=0; i<pobj.ctrls.length; i++ ) {
if (pobj.ctrls[i].label == "ESSID") {
essid_fname=pobj.ctrls[i].name;
ssid = pobj.ctrls[i].val;
} else if (pobj.ctrls[i].label == "Encryption") {
var opmode_fname=encodeText(pobj.ctrls[i].name);
var val = pobj.ctrls[i].val;
var arr=profileDetail.mapAuthEncryptfromOpmode(val);
if (arr!=null) {
ntAuthentication=arr[0];
encryption=arr[1];
} else {
ntAuthentication="Mixed";
encryption=val;
selectedIndex = profileDetail.mapEncryptionToIndex(encryption);
}
gHashbuf["opmode_auth"]=ntAuthentication;
gHashbuf["opmode_mmode"]=selectedIndex;
gHashbuf["opmode_fname"]=opmode_fname;
} else if (pobj.ctrls[i].label == "WEP Key 1") {
wepkey1_fname = encodeText(pobj.ctrls[i].name);
gHashbuf["wepkey1"]=pobj.ctrls[i].val;
gHashbuf["wepkey1_fname"]=wepkey1_fname;
} else if (pobj.ctrls[i].label == "WEP Key 2") {
wepkey2_fname = encodeText(pobj.ctrls[i].name);
gHashbuf["wepkey2"]=pobj.ctrls[i].val;
gHashbuf["wepkey2_fname"]=wepkey2_fname;
} else if (pobj.ctrls[i].label == "WEP Key 3") {
wepkey3_fname = encodeText(pobj.ctrls[i].name);
gHashbuf["wepkey3"]=pobj.ctrls[i].val;
gHashbuf["wepkey3_fname"]=wepkey3_fname;
} else if (pobj.ctrls[i].label == "WEP Key 4") {
wepkey4_fname = encodeText(pobj.ctrls[i].name);
gHashbuf["wepkey4"]=pobj.ctrls[i].val;
gHashbuf["wepkey4_fname"]=wepkey4_fname;
} else if (pobj.ctrls[i].label == "WEP Transmit Key Index") {
weptxkey_fname = encodeText(pobj.ctrls[i].name);
gHashbuf["weptxkey"]=pobj.ctrls[i].val;
gHashbuf["weptxkey_fname"]=weptxkey_fname;
} else if (pobj.ctrls[i].label == "WPA Hexkey") {
wpa_hexkey_fname = encodeText(pobj.ctrls[i].name);
gHashbuf["wpa_hexkey"]=pobj.ctrls[i].val;
gHashbuf["wpa_hexkey_fname"]=wpa_hexkey_fname
} else if (pobj.ctrls[i].label == "WPA Passphrase") {
wpa_passphrase_fname = encodeText(pobj.ctrls[i].name);
gHashbuf["wpa_passphrase"]=pobj.ctrls[i].val;
gHashbuf["wpa_passphrase_fname"]=wpa_passphrase_fname;
}
}
opts = this.opts;
var local = opts!=null && opts["local"] != null && opts["local"] == true;
var isDisabledText = (isDisabled && !local ) ? " DISABLED ":"";
buf += "<div class='staticheader' align='left'><h3>Network</h3></div>";
buf += "<div class='genericcontainer'>";
buf += "<table class='datatable'>";
buf +="<tr align='left'> <td class='labelcell'>Network Name (SSID)</td>";
buf +="<td ><input type='text' "+isDisabledText+"name=\""+encodeText(essid_fname)+"\" value=\"" + htmltext(ssid) + "\" ></td></tr>";
buf += "</table></div>";
buf += "<div class='staticheader' align='left'><h3>802.11 Security</h3></div>";
buf += "<div class='genericcontainer'>";
buf += "<table class='datatable'>";
buf +="<tr align='left'> <td class='labelcell'>Network Authentication</td>";
buf +="<td>";
buf +="<div id='authArea'>";
buf +=profileDetail.showAuthentication(ntAuthentication, selectedIndex,isDisabledText);
buf +="</div>";
buf +="</td></tr>";
buf +="<tr align='left'> <td class='labelcell'>Encryption</td>";
buf += "<td>";
buf +="<div id='encryptionArea'>";
buf += profileDetail.showEncryption(ntAuthentication, encryption,isDisabledText);
buf +="</div>";
buf +="</td></tr>";
buf +="</table></div>";
buf += "<DIV class='staticheader'><H3 align=\"left\">Keys</H3></DIV>";
if (ntAuthentication == "Mixed") {
if (selectedIndex>=0) {
encryption = profileDetail.isWepNeeded(selectedIndex)?"WEP":"opensystem";
encryption2 = profileDetail.isPskNeeded(selectedIndex)?"PSK":"opensystem";
} else {
alert("Unable to match Mix opmodes:"+encryption);
}
}
tbuf = profileDetail.showEncryptType(ntAuthentication,encryption,'',isDisabledText);
var dstyle= "block";
if (tbuf.length==0)
dstyle="none";
buf +="<DIV id='insideEncryptTypeDisplayArea' style='height:100px;display:"+dstyle+";'>";
buf += tbuf;
buf += "</div>";
var tbuf = "";
if (ntAuthentication == "Mixed") {
tbuf = profileDetail.showEncryptType(ntAuthentication,encryption2,'',isDisabledText);
dstyle= "block";
if (tbuf.length==0)
dstyle="none";
}
buf +="<DIV id='insideEncryptTypeDisplayArea2' style='height:120px;display:"+dstyle+";'>";
buf += tbuf;
buf += "</div>";
buf += "</div>";
return buf;
}
this.basicMode["VIA Connection Profile"] = function (pobj, isDisabled) {
var buf = "";
var newctrls = new Array();
var mslist = new Array();
var numofcol = 1;
var toDisable = null;
for (var i=0; i<pobj.ctrls.length; i++ ) {
if (pobj.ctrls[i].ctype=="profile" ||
(pobj.ctrls[i].opts && pobj.ctrls[i].opts["web_basic"])) {
newctrls.push(pobj.ctrls[i]);
}
}
buf += "<table width=100% border=1 cellspacing=0 cellpadding=0>";
for (var i=0, j=0, k=0; k<newctrls.length; k++, i++)
{
if (i<newctrls.length) {
if (newctrls[i].ctype == "profile")
continue;
var cobj=newctrls[i];
if ((j%numofcol)==0) {
buf += "<tr align='left'>";
if (mslist.length>0) {
cobj=mslist.pop();
i--;
}
}
} else {
buf += "<tr align='left'>";
if (mslist.length>0) {
cobj=mslist.pop();
}
}
lwidth=30;
dwidth=70;
cspan=1;
buf += "<td width=" + lwidth + "% class='labelcell' title='" + cobj.help.replace(/\'/g, "&#39;") + "'>" + cobj.label + "</td>";
buf += "<td width="+dwidth+"% colspan="+cspan+" >"+profileDetail.showctrl(cobj, isDisabled)+"</td>";
if (((j+1)%numofcol)==0)
buf += "</tr>";
j++;
}
buf += "</table>";
return buf;
}
this.basicMode["802.1X Authentication Profile"] = function (pobj, isDisabled) {
var buf = "";
var newctrls = new Array();
var mslist = new Array();
var numofcol = 1;
var toDisable = null;
for (var i=0; i<pobj.ctrls.length; i++ ) {
if (pobj.ctrls[i].ctype=="profile" ||
(pobj.ctrls[i].opts && pobj.ctrls[i].opts["web_basic"])) {
newctrls.push(pobj.ctrls[i]);
}
}
buf += "<table width=100% border=1 cellspacing=0 cellpadding=0>";
for (var i=0, j=0, k=0; k<newctrls.length; k++, i++)
{
if (i<newctrls.length) {
if (newctrls[i].ctype == "profile")
continue;
var cobj=newctrls[i];
if ((j%numofcol)==0) {
buf += "<tr align='left'>";
if (mslist.length>0) {
cobj=mslist.pop();
i--;
}
}
} else {
buf += "<tr align='left'>";
if (mslist.length>0) {
cobj=mslist.pop();
}
}
lwidth=50/numofcol;
dwidth=lwidth;
cspan=1;
buf += "<td width=" + lwidth + "% class='labelcell' title='" + cobj.help.replace(/\'/g, "&#39;") + "'>"
+ cobj.label + "</td>";
if(cobj.basename == "termination_mode") {
buf += "<td width="+dwidth+"% colspan="+cspan+" >";
buf += "<input type=checkbox class=radiocheckbox name='"+cobj.name+"' onClick='profileDetail.onTermination(this)' ";
if (cobj.val==cobj.selections[0] ||
(mapBoolean(cobj.val, cobj.selections) == cobj.selections[0])) {
buf += " CHECKED";
toDisable = false;
} else
toDisable = true;
buf += "/></td>";
} else {
var keyword = /termination_eaptype|termination_innereaptype/;
if(cobj.basename.match(keyword)) {
if(toDisable != null && !isDisabled)
isDisabled = toDisable;
}
buf += "<td width="+dwidth+"% colspan="+cspan+" >"+profileDetail.showctrl(cobj, isDisabled)+"</td>";
}
if (((j+1)%numofcol)==0)
buf += "</tr>";
j++;
}
buf += "</table>";
return buf;
}
this.onTermination = function(xTermination) {
var keyword = /termination_eaptype|termination_innereaptype/;
var allInput = document.getElementsByTagName("input");
for(var i=0; i<allInput.length; i++) {
if(!allInput[i].name.match(keyword)) continue;
allInput[i].disabled = !xTermination.checked;
}
}
this.isPskNeeded= function (index) {
var mm = this.mmodeArray[index];
for (var i=0; i<mm.length; i++) {
if (mm[i]==5||mm[i]==4||mm[i]==8||mm[i]==9) {
return true;
}
}
return false;
}
this.isWepNeeded= function (index) {
var mm = this.mmodeArray[index];
for (var i=0; i<mm.length; i++) {
if (mm[i]==2) {
return true;
}
}
return false;
}
this.showEncryptType = function (ntAuthentication,encryption,x,isDisabledText)
{
var isDisabled = (isDisabledText == " DISABLED ")?"DISABLED":"enabled";
if(encryption == "WEP") {
if(ntAuthentication == "none" || ntAuthentication == "Mixed") {
return this.insideEncryptTypeWEP(encryption, isDisabled, x);
}
}
else if(encryption == "TKIP" || encryption == "AES" || encryption == "PSK" ) {
if(ntAuthentication == "WPAPSK" || ntAuthentication == "WPA2PSK"|| ntAuthentication == "Mixed") {
return this.insideEncryptTypeWPA2(encryption, isDisabled, x);
}
}
if (x) {
x.innerHTML="";
x.style.display='none';
} else {
return "";
}
}
this.encriptionChange = function() {
var auth = document.getElementsByName('ntAuthentication');
var enc = document.getElementsByName('opmode');
var encryption = "";
var ntAuthentication = "";
var mm = "";
var opmode = "";
for(var i=0; i < auth.length; i++) {
if(auth[i].checked) {
ntAuthentication = auth[i].value;
}
}
if (ntAuthentication == "Mixed") {
mm = document.getElementsByName('mixmode')[0];
encryption = this.isWepNeeded(mm.options[mm.selectedIndex].value)?"WEP":"opensystem";
encryption2 = this.isPskNeeded(mm.options[mm.selectedIndex].value)?"PSK":"opensystem";
if (encryption2=="PSK" && !this.validateAAA("psk"))
return;
} else {
for(var i=0; i < enc.length; i++) {
if(enc[i].checked) {
encryption = enc[i].value;
}
}
}
if (ntAuthentication == "Mixed") {
var om = this.mmodeArray[mm.options[mm.selectedIndex].value];
for (var i=0; i<om.length; i++) {
if (i>0)
opmode += " ";
opmode += this.modeStr[om[i]];
}
if (opmode.match("dynamic-wep") || opmode.match("wpa")) {
if (!this.validateAAA())
return;
}
} else {
opmode = this.mapOpmodefromAuthEncrypt(ntAuthentication, encryption);
}
var vm = document.getElementsByName(gHashbuf["opmode_fname"])[0];
vm.value = opmode;
var x = WebUtil.show('insideEncryptTypeDisplayArea', true);
if (x) {
this.showEncryptType(ntAuthentication,encryption,x);
}
if (ntAuthentication == "Mixed") {
var y = WebUtil.show('insideEncryptTypeDisplayArea2', true);
if (y) {
this.showEncryptType(ntAuthentication,encryption2,y);
}
} else {
WebUtil.show('insideEncryptTypeDisplayArea2', false);
}
}
this.validateWPA = function(Key, Format)
{
if (Format == "wpa-hexkey")
{
var re = new RegExp("[^0-9^A-F^a-f]");
if (Key.match(re)) {
return false;
}
if (Key.length == 64)
return true;
else
return false;
}
else if (Format == "wpa-passphrase")
{
if ((Key.length >= 8) && (Key.length <= 63))
return true;
else
return false;
}
}
this.setKeyData = function(srcElt, toValidate) {
key=document.getElementsByName("pskWPA2")[0];
keyval = key.value;
key2=document.getElementsByName("pskWPA2-confirm")[0];
key2val = key2.value;
keytype=document.getElementsByName("formatName")[0].value;
var aeskey = gHashbuf["wpa_hexkey"];
if (aeskey==null || aeskey == 'N/A')
aeskey = '';
var aespp = gHashbuf["wpa_passphrase"];
if (aespp==null || aespp == 'N/A')
aespp = '';
keyvm = document.getElementsByName(gHashbuf["wpa_hexkey_fname"])[0];
keyvm2 = document.getElementsByName(gHashbuf["wpa_hexkey_fname"]+"-confirm")[0];
ppvm = document.getElementsByName(gHashbuf["wpa_passphrase_fname"])[0];
ppvm2 = document.getElementsByName(gHashbuf["wpa_passphrase_fname"]+"-confirm")[0];
if (srcElt.name == "formatName") {
if (keytype == "wpa-hexkey") {
key.value = keyvm.value;
key2.value = keyvm.value;
ppvm.value = aespp;
ppvm2.value = aespp;
} else {
key.value = ppvm.value;
key2.value = ppvm.value;
keyvm.value = aeskey;
keyvm2.value = aeskey;
}
} else {
if (keytype == "wpa-hexkey") {
if (toValidate) {
if (!this.validateWPA(keyval, keytype)) {
alert("Hex Key value should be 64 hex string");
key.select();
key2.value="";
return;
}
}
keyvm.value=keyval;
keyvm2.value=key2val;
} else {
if (toValidate) {
if (!this.validateWPA(keyval, keytype)) {
alert("Passphrase should be 8-63 ASCII string");
key.select();
key2.value="";
return;
}
}
ppvm.value=keyval;
ppvm2.value=key2val;
}
}
}
this.insideEncryptTypeWPA2 = function(type,enable,area)
{
var tableHTML = "";
var aeskey = gHashbuf["wpa_hexkey"];
var aespp = gHashbuf["wpa_passphrase"];
var pp = "";
var myPhyType = "";
var temp = 0;
var iglobal = true;
if (aeskey == 'N/A')
aeskey = '';
else
pp = false;
if (aespp == 'N/A')
aespp = '';
else
pp = true;
var enableText = enable.toLowerCase() == "disabled"? "disabled" : '';
tableHTML += "<DIV class=genericcontainer id=wlanconfig " +enableText+ " >";
tableHTML += "<table class=\"datatable\">";
tableHTML +=
"<tr class=\"lightrow\" align=\"left\"><td align=\"top\" align=\"left\" class=labelcell>PSK " +type + " Key/Passphrase</td><td colspan=\"3\" align=\"left\">";
if (aeskey == null)
aeskey = '';
if (aespp == null)
aespp = '';
tableHTML += "<input type='hidden' name='"+gHashbuf["wpa_hexkey_fname"]+"' value='"+aeskey+"'>";
tableHTML += "<input type='hidden' name='"+gHashbuf["wpa_hexkey_fname"]+"-confirm' value='"+aeskey+"'>";
tableHTML += "<input type='hidden' name='"+gHashbuf["wpa_passphrase_fname"]+"' value='"+aespp+"'>";
tableHTML += "<input type='hidden' name='"+gHashbuf["wpa_passphrase_fname"]+"-confirm' value='"+aespp+"'>";
var keySelected="", ppSelected="selected", keyval="";
if (aeskey != "")
{
keyval= aeskey;
keySelected = "selected";
ppSelected = "";
} else if (aespp != "") {
keyval= aespp;
ppSelected = "selected";
}
tableHTML += "<input type=\"password\" "+enableText+" name=\"pskWPA2\" onclick='profileDetail.clearPasswd(this)' onchange='profileDetail.setKeyData(this, false)' value=\"" + keyval;
tableHTML += "\" size=\"25\" maxlength=\"64\">";
tableHTML += "</td></tr>";
tableHTML +=
"<tr class=\"lightrow\" align=\"left\"><td align=\"top\" align=\"left\" class=labelcell>Confirm Key/Passphrase</td><td colspan=\"3\" align=\"left\">";
tableHTML += "<input type=\"password\" "+enableText+" name=\"pskWPA2-confirm\" onchange='profileDetail.setKeyData(this, true)' value=\"" + keyval;
tableHTML += "\" size=\"25\" maxlength=\"64\">";
tableHTML += "</td></tr>";
tableHTML +=
"<tr class=\"lightrow\" align=\"left\"><td align=\"top\" align=\"left\" class=labelcell>Format</td><td colspan=\"3\" align=\"left\">";
tableHTML += "<SELECT "+enableText+" name=\"formatName\" size=\"1\" " + ((enable =="disabled")? "disabled" : '')+ "onchange='profileDetail.setKeyData(this, false)'>";
tableHTML += "<option value=\"wpa-hexkey\" "+keySelected;
tableHTML += ">Hex</option><option value=\"wpa-passphrase\" "+ppSelected;
tableHTML += ">PSK Passphrase</option></SELECT>";
tableHTML += "</td></tr>";
tableHTML +=
"<tr class=\"lightrow\" align=\"center\"><td align=\"top\" align=\"center\" class=labelcell colspan=6>The PSK " + type + " Hex Key should be a 64 character hexadecimal string</td></tr>";
tableHTML +=
"<tr class=\"lightrow\" align=\"center\"><td align=\"top\" align=\"center\" class=labelcell colspan=6>The PSK " + type + " Passphrase should be an ASCII string 8-63 characters in length</td></tr>";
tableHTML += "<tr class=\"lightrow\" align=\"center\"><td align=\"top\" align=\"center\" class=labelcell colspan=6>&nbsp;</td></tr>";
tableHTML += "</table></DIV>";
if (area)
area.innerHTML = tableHTML;
else
return tableHTML;
}
this.insideEncryptTypeWEP = function(type,enable,area)
{
var tableHTML = "";
var myLocation="0.0.0";
var myRadio="";
var vm;
var phyType = "";
var essId = "";
var vlanId = "";
var wep =new Array();
var wepTx = gHashbuf["weptxkey"];
var showWepSize = false;
var iglobal = true;
if (wepTx == "N/A" || wepTx == "")
{
wepTx = 1;
}
{
wep[0] = gHashbuf["wepkey1"];
wep[1] = gHashbuf["wepkey2"];
wep[2] = gHashbuf["wepkey3"];
wep[3] = gHashbuf["wepkey4"];
if (wep[wepTx-1]!=null && wep[wepTx-1].length==0)
showWepSize = true;
}
var enableText = enable.toLowerCase() == "disabled"? "disabled" : '';
tableHTML += "<div class='genericcontainer' " +enableText+ " > ";
tableHTML += "<table class=\"datatable\">";
tableHTML +=
"<tr class=\"darkrow\" align=\"left\"><th>Use as Tx Key</th><th colspan=\"2\">WEP Key & Confirm WEP Key</th><th>Size</th></tr>";
if (enable==null)
enable="";
tableHTML +=
"<tr class=\"lightrow\" align=\"left\"><td><select "+enableText+" name='"+gHashbuf["weptxkey_fname"]+"' " + enable + " onchange=\"profileDetail.wepKeyValueDisplay(null,'wepKeyOne')\" >";
tableHTML += "<option value='1' "+(wepTx==1?"selected":"")+">1</option>";
tableHTML += "<option value='2' "+(wepTx==2?"selected":"")+">2</option>";
tableHTML += "<option value='3' "+(wepTx==3?"selected":"")+">3</option>";
tableHTML += "<option value='4' "+(wepTx==4?"selected":"")+">4</option>";
tableHTML += "</select></td><td colspan=\"2\">";
tableHTML += "<div id='wepKeyOne'>";
tableHTML += this.wepKeyValueDisplay(wepTx,null,null,enable);
tableHTML += "</div></td><td id='basic_wepsize'>";
if (wep && wep[wepTx-1] && wep[wepTx-1].length==0) {
tableHTML += this.showWepSize(null,enable);
}
tableHTML += "</td></tr>";
tableHTML +=
"<tr class=\"lightrow\" align=\"left\"><td></td><td colspan=\"3\">Enter 64-bit WEP key as 10 hexadecimal digits(0-9, a-f or A-F)</td></tr>";
tableHTML +=
"<tr class=\"darkrow\" align=\"left\"><td></td><td colspan=\"3\">Enter 128-bit WEP key as 26 hexadecimal digits(0-9, a-f or A-F)</td></tr>";
tableHTML += "</table></div>";
if (area){
area.innerHTML = tableHTML;
}
else
return tableHTML;
}
this.clearPasswd = function (srcElt) {
srcElt.value="";
var vm = document.getElementsByName(srcElt.name+"-confirm")[0];
if (vm)
vm.value="";
}
this.showWepSize = function (len,enable) {
var tableHTML = "";
var sel_10 = (len==10)?"selected":"";
var sel_26 = (len==26)?"selected":"";
tableHTML += "<SELECT name=\"wepKeySize1\" "+enable+" onchange=\"profileDetail.wepKeyValueDisplay(null, 'wepKeyOne', true)\"><option value=\"40\" "+sel_10+">10 Hex</option><option value=\"128\" "+sel_26+">26 Hex</option></SELECT>";
if (len) {
var vm = WebUtil.show("basic_wepsize", true);
vm.innerHTML = tableHTML;
} else
return tableHTML;
}
this.wepKeyValueDisplay = function(txKey, area, clearflag,enable)
{
var x;
var wSize;
var table40 = "";
var table128 = "";
var tableHTML = "";
var selection = "";
if (txKey!=null) {
selection = txKey - 1;
} else {
selection = document.getElementsByName(gHashbuf["weptxkey_fname"])[0].selectedIndex;
}
var wepValue = "", wepfield = "";
var wValues = new Array();
var wkid = new Array();
wValues[0] = gHashbuf["wepkey1"];
wValues[1] = gHashbuf["wepkey2"];
wValues[2] = gHashbuf["wepkey3"];
wValues[3] = gHashbuf["wepkey4"];
wkid[0]=gHashbuf["wepkey1_fname"];
wkid[1]=gHashbuf["wepkey2_fname"];
wkid[2]=gHashbuf["wepkey3_fname"];
wkid[3]=gHashbuf["wepkey4_fname"];
if (wValues[selection]!=null && clearflag==null)
{
wepValue=wValues[selection];
}
wepfield=wkid[selection];
vm1 = document.getElementsByName('wepKeySize1')[0];
if (vm1) {
wSize = vm1.options[vm1.selectedIndex].value;
}
if (wSize == "128")
len=26;
else
len=10;
tableHTML +=
"<input type=\"password\" "+enable+" name=\""+wepfield+"\" onchange=\"profileDetail.validateHex(this)\" " ;
tableHTML +=
"onclick=\"profileDetail.clearPasswd(this)";
if (clearflag==null)
tableHTML += ";profileDetail.showWepSize("+len+")";
tableHTML += "\" value=\"" +
wepValue + "\" size=\"30\" maxlength=\"" + len + "\" ><br>";
tableHTML +=
"<input type=\"password\" "+enable+" name=\""+wepfield+"-confirm\" value=\"" +
wepValue + "\" size=\"30\" maxlength=\"" + len + "\" >";
if (area) {
var vm = document.getElementById(area);
vm.innerHTML = tableHTML;
} else {
return tableHTML;
}
}
this.validateHex = function (ele) {
var hexRegExp = new RegExp("^[0-9a-fA-F]{" + ele.maxLength + "}$");
if (!ele.value.match(hexRegExp)) {
alert("WEP key should be " + ele.maxLength + " hexadecimal digits (0-9, a-f or A-F)");
this.clearPasswd(ele);
return false;
}
return true;
}
this.validateAAA = function (mode) {
var newaaaprof = "default-dot1x";
if (mode=="psk") {
newaaaprof = "default-dot1x-psk";
}
var ssidprof=gHashbuf["ssid_profile"];
var vapprof=ssidprof.parent;
if (vapprof.ptype!="Virtual AP") return true;
var aaaprof=null;
for (var i=0; i<vapprof.ctrls.length; i++) {
if (vapprof.ctrls[i].basename=="aaa_prof")
aaaprof=vapprof.ctrls[i].val;
}
if (!aaaprof) return true;
if (aaaprof.sprof!="default") return true;
if (aaaprof.ctrls==null) {
aaaprof.getData(aaaprof.sprof);
}
var dot1xprof=null
for (var i=0; i<aaaprof.ctrls.length; i++) {
if (aaaprof.ctrls[i].basename=="dot1x_auth_profile")
dot1xprof=aaaprof.ctrls[i].val;
}
if (!dot1xprof || dot1xprof.sprof!="") return true;
if (confirm("You have selected encryption which requires AAA profile "+newaaaprof+". The system can apply this AAA profile for you. Do you want to proceed?")) {
var cmd = vapprof.cmd+" "+escquote(vapprof.sprof);
cmd += " "+aaaprof.acmd+" \""+newaaaprof+"\"";
var profiler = new APProfiler();
profiler.vapprof = vapprof;
profiler.aaaprof = aaaprof;
profiler.commandCB=function() {
this.vapprof.getData(this.vapprof.sprof);
var newaaaprof = null;
for (var i=0; i<this.vapprof.ctrls.length; i++) {
if (this.vapprof.ctrls[i].basename=="aaa_prof")
newaaaprof=this.vapprof.ctrls[i].val;
}
if (newaaaprof) {
newaaaprof = newaaaprof.sprof;
this.aaaprof.refreshlinktext(newaaaprof);
}
}
profiler.executeCommand(cmd);
} else {
var vm=WebUtil.show("authArea", true);
vm.innerHTML = this.showAuthentication(gHashbuf["opmode_auth"], gHashbuf["opmode_mmode"]);
return false;
}
return true;
}
this.authChange = function(index) {
var auth = document.getElementsByName('ntAuthentication');
var enc = document.getElementsByName('opmode');
var encArea = document.getElementById('encryptionArea');
var encryption = "";
var ntAuthentication = "";
for(var i=0; i < enc.length; i++) {
if(enc[i].checked) {
encryption = enc[i].value;
}
}
for(var i=0; i < auth.length; i++) {
if(auth[i].checked) {
ntAuthentication = auth[i].value;
}
}
if(ntAuthentication == "none") {
if(encryption != "WEP")
encryption = "opensystem";
}
else if(ntAuthentication == "802") {
if (!this.validateAAA())
return;
encryption = "WEP";
}
else if(ntAuthentication == "WPA") {
if (!this.validateAAA())
return;
encryption = "TKIP";
} else if(ntAuthentication == "WPAPSK") {
if (!this.validateAAA("psk"))
return;
encryption = "TKIP";
} else if(ntAuthentication == "WPA2") {
if (!this.validateAAA())
return;
encryption = "AES";
} else if(ntAuthentication == "WPA2PSK") {
if (!this.validateAAA("psk"))
return;
encryption = "AES";
}
else if(ntAuthentication == "xSec") {
encryption = "AES";
}
var vm=WebUtil.show("authArea", true);
vm.innerHTML = this.showAuthentication(ntAuthentication, index);
encArea.innerHTML = this.showEncryption(ntAuthentication, encryption);
this.encriptionChange();
}
this.showctrl = function (obj, isDisabled,showDefault)
{
if( obj.opts != null &&  obj.opts["local"] != null && obj.opts["local"]== true){
var applyButton = document.getElementsByName('pageApply')[0];
if(applyButton)
applyButton.disabled = false;
else {
var abtn=document.getElementById("applyArea");
if (abtn) {
abtn.innerHTML = ProfileMgr.getApplyBar();
abtn.style.display = "";
}
}
}
return obj.show(null, isDisabled,showDefault);
}
this.showctrls = function (ctrls, isforProfile, isDisabled, numofcol, isNoEdit,showDefault,mode,condgroup) {
var buf = "";
var mslist = new Array();
if (!isforProfile) {
var advbuf = "";
var basichashbuf = [];
var hasbasic = false;
for (var i=0, j=0, k=0; k<ctrls.length; k++, i++)
{
if (i<ctrls.length) {
if (ctrls[i].ctype == "profile" ||
ctrls[i].ctype == "aggregate_mesh_priority")
continue;
var parmbuf = "";
var cobj=ctrls[i];
if ((j%numofcol)==0) {
if (mode!="advanced" && cobj.condgroup!=null) {
parmbuf += "<tr class='"+cobj.condgroup+"' align='left'>";
} else {
parmbuf += "<tr align='left'>";
}
if (mslist.length>0) {
cobj=mslist.pop();
i--;
}
} else {
if (cobj.ctype == "mselect" || cobj.basename=="valid_11a_channel" || cobj.basename=="valid_11b_channel" || cobj.basename=="valid_11a_40mhz_chan_pair_nd" || cobj.basename=="valid_11b_40mhz_chan_pair_nd" || cobj.basename=="valid_11a_80mhz_chan_group"|| cobj.basename=="valid_11a_160mhz_chan_group") {
mslist.push(cobj);
k--;
continue;
}
}
} else {
parmbuf += "<tr align='left'>";
if (mslist.length>0) {
cobj=mslist.pop();
}
}
lwidth=50/numofcol;
dwidth=lwidth;
cspan=1;
if (cobj.ctype == "mselect" ||  cobj.basename=="valid_11a_channel" || cobj.basename=="valid_11b_channel" || cobj.basename=="valid_11a_40mhz_chan_pair_nd" || cobj.basename=="valid_11b_40mhz_chan_pair_nd" || cobj.basename=="valid_11a_80mhz_chan_group"|| cobj.basename=="valid_11a_160mhz_chan_group") {
lwidth=50/numofcol;
dwidth=100 - lwidth;
cspan=3;
j++;
}
parmbuf += "<td width=" + lwidth + "% class='labelcell' title='" + ((cobj.help.replace(/\'/g, "&#39;")).replace('Controller',WebUtil.switchKeyword)).replace('controller',(WebUtil.switchKeyword).toLowerCase())
+ "'>" + cobj.label + "</td>";
if(cobj.basename=="wireless_containment_debug")
{
parmbuf += "<td width="+dwidth+"% colspan="+cspan+" >"+this.showctrl(cobj, true)+"</td>";
}
else if(cobj.basename=="vht_supported_mcs_map" && cobj.ctype == "vht_mcs_map")
{
if (cobj.oval) {
var selValue = cobj.oval ;
} else {
var selValue = cobj.deflt;
}
parmbuf += "<td width="+dwidth+"% colspan="+cspan+" >"+this.getSupportMCSMap11acDropDown(selValue,cobj.name,isDisabled)+"</td>";
}
else
{
parmbuf += "<td width="+dwidth+"% colspan="+cspan+" >"+this.showctrl(cobj, isDisabled,showDefault)+"</td>";
}
if (((j+1)%numofcol)==0)
parmbuf += "</tr>";
j++;
if (mode!="advanced" && ctrls[i].sect != null) {
if (basichashbuf[ctrls[i].sect] == null) {
basichashbuf[ctrls[i].sect] = { condgroup:[], data:"" };
}
basichashbuf[ctrls[i].sect].data+=parmbuf;
hasbasic = true;
} else if (!hasbasic) {
advbuf += parmbuf;
}
}
if (hasbasic) {
if (condgroup) {
buf="";
for (var key in basichashbuf) {
if (basichashbuf[key].condgroup && basichashbuf[key].condgroup[condgroup]) {
buf += "<table width=100% border=0 cellspacing=0 cellpadding=0>";
buf += basichashbuf[key].condgroup[condgroup];
buf += "</table></td></tr>";
}
}
return buf;
}
for (var key in basichashbuf) {
buf += "<tr><td id=\""+key+"\">";
buf += "<table width=100% border=0 cellspacing=0 cellpadding=0>";
buf += "<tr><td class=containerheader colspan=2 width='100%'><h3 class='profiledetailtitle' >"+key+"</h3></td></tr>";
buf += basichashbuf[key].data;
for (var grp in basichashbuf[key].condgroup) {
buf += "<tr><td id=\""+grp+"\" colspan='2' style='padding:0;border-width:0px;'>";
buf += "<table width=100% border=0 cellspacing=0 cellpadding=0>";
buf += basichashbuf[key].condgroup[grp];
buf += "</table></td></tr>";
}
buf += "</table></td></tr>";
buf += "<tr><td>&nbsp;</td></tr>";
}
this.hasbasic=true;
} else {
buf += advbuf;
}
} else {
if (isNoEdit) {
for (var i=0; i<ctrls.length; i++)
{
var sprof = "";
if (ctrls[i].ctype != "profile")
continue;
buf += "<tr>";
buf += "<td class='labelcell' width=50% >";
buf += ctrls[i].label + "</td>";
if (ctrls[i].val.cls == "mult") {
var vaplist=ctrls[i].val.children.getArray();
if (vaplist.length>0) {
for (var j=0; j<vaplist.length; j++) {
if (j>0)
sprof+="<br>";
sprof += vaplist[j].sprof;
}
}
} else {
sprof = ctrls[i].val.sprof;
}
buf += "<td>"+sprof;
buf += "</td></tr>";
}
} else {
for (var i=0; i<ctrls.length; i++)
{
if (ctrls[i].ctype != "profile")
continue;
buf += "<tr>";
buf += "<td align=left class=profilelabel";
buf += " style='border-bottom:0px;border:0;font-size:10px;'";
buf += " width=100%";
buf += " colspan="+(numofcol*2)+" >";
buf += (ctrls[i].val)? ctrls[i].val.show(null, isDisabled): "";
buf += "</td></tr>";
}
}
}
return buf;
}
this.getSupportMCSMap11acDropDown = function(deflt,name,isDisabledFlag) {
opts = this.opts;
var local = opts!=null && opts["local"] != null && opts["local"] == true;
var isDisabled = (isDisabledFlag && !local ) ? " DISABLED ":"";
var dropDownHtml  = "" ;
var dropDownValue = ["-","7","8","9"];
if(!deflt){
var deflt  = ["","","",""];
}
var defaultValue  = deflt.split(",");
for ( var i=0;i<4;i++) {
dropDownHtml += "<select "+isDisabled+"name='"+name+"'>";
var selected  =  "";
for (var j=0;j<dropDownValue.length;j++ ){
var displayValue = dropDownValue[j] ;
if ( displayValue == defaultValue[i] ) {
selected = "selected" ;
} else {
selected = "";
}
dropDownHtml +="<option "+selected+" value='"+displayValue+"'>"+displayValue+"</option>";
}
dropDownHtml += "</select>";
}
return dropDownHtml;
}
this.basicModefunc=function(mode, pobj, isDisabled, numofcol) {
var buf = "";
gHashbuf["pobj"] = pobj;
gHashbuf["isDisabled"] = isDisabled;
gHashbuf["numofcol"] = numofcol;
if (mode=="basic" && this.basicMode[pobj.ptype]!=null) {
buf += this.basicMode[pobj.ptype](pobj, isDisabled);
} else {
var parambuf = this.showctrls(pobj.ctrls, false, isDisabled, numofcol,null,null,mode);
buf += "<table width=100% border=0 cellspacing=0 cellpadding=0>";
buf += parambuf;
buf += "</table>";
}
return buf;
}
this.show = function(ctrls, showDefault, isDisabled, noIndent)
{
var buf ="";
var numofcol=2;
if (ctrls==null)
return buf;
buf += "<table width=100%><tr>";
if (!noIndent)
buf += "<td width=10></td>";
buf += "<td><table width=100% border=1 cellspacing=0 cellpadding=0>";
buf += this.showctrls(ctrls, false, isDisabled, numofcol);
buf += this.showctrls(ctrls, true, isDisabled, numofcol);
buf += "</table>";
buf += "</td></tr></table>";
return buf;
}
this.showSelection = function(pobj, sprof, noNew, isTable) {
var isLocalDisable = !isMaster;
if (!isMaster && pobj.parent && pobj.parent.ctrls) {
for (var i=0; i<pobj.parent.ctrls.length; i++) {
if (pobj.parent.ctrls[i].basename == pobj.id && pobj.parent.ctrls[i].opts && pobj.parent.ctrls[i].opts["local"]) {
isLocalDisable = false;
break;
}
}
}
if (!isMaster && pobj.params) {
for (var key in pobj.params) {
if (pobj.params[key].opts==null || pobj.params[key].opts["local"]==null) {
noNew=true;
break;
}
}
}
if (!isLocalDisable) {
var applyButton = document.getElementsByName('pageApply')[0];
if (applyButton) {
applyButton.disabled = false;
}
}
var buf="";
if (pobj.plist) {
buf += "<select name='"+pobj.id + "-sel' ";
if ((pobj.noedit && pobj.parent && pobj.parent.noedit) || isLocalDisable) {
buf += "DISABLED";
}
buf += " onChange=\""+pobj.evt.name+".proflist.changeProfile(this, '"+encodeText(pobj.id)+"'";
if (isTable)
buf += ", true";
buf += "); return false;\" ";
buf += ">";
if (this.parent.evt.cls == "APNameProfiler") {
if (this.parent.id == ap_name.name)
buf += "<option value=''>--INHERITED--</option>";
}
if (pobj.isopt) {
buf += "<option value=''>N/A</option>";
}
for (var i=0; i<pobj.plist.length; i++)
{
buf +=       "<option value=\""+htmltext(pobj.plist[i])+"\"";
if (pobj.plist[i]==sprof)
buf += " SELECTED";
buf +=       ">"+htmltext(pobj.plist[i])+"</option>";
}
if (!noNew) {
buf += "<option value='--NEW--'";
if (sprof=="--NEW--")
buf += " SELECTED";
buf += ">--NEW--</option>";
}
buf +=    "</select>";
} else {
buf += htmltext(sprof);
}
return buf;
}
this.showPanel = function (mode) {
profArrTest = [];
if (APGroup) {
if (APGroup.cls=="APNameProfiler")
for (key in APGroup.catlist) {
if (APGroup.catlist[key].buildCommands(false)) {
if (!confirm("Your changes to this profile are not saved. Discard the changes?")) {
return;
}
}
}
if (APGroup.proflist.buildCommands(false).length){
if (!confirm("Your changes to this profile are not saved. Discard the changes?")) {
return;
}
}
}
if (ProfileMgr && ProfileMgr.proflist.buildCommands().length) {
if (!confirm("Your changes to this profile are not saved. Discard the changes?")) {
return;
}
}
var pane = document.getElementById("detailtabpane");
var tab = document.getElementById("detailtab");
tab.innerHTML = this.showToggleBar(mode);
pobj = gHashbuf["pobj"];
isDisabled = gHashbuf["isDisabled"];
numofcol = gHashbuf["numofcol"];
pane.innerHTML = this.basicModefunc(mode, pobj, isDisabled, numofcol);
ModifyHTML();
profileDetail.createAutoComplete(autoCompleteFieldName);
}
this.createAutoComplete = function(){
if(autoCompleteFieldName.length > 0){
for(var p =0;p<autoCompleteFieldName.length;p++){
var fieldStatus= "";
var fieldName = autoCompleteFieldName[p].split('^')[0];
var fieldSts = autoCompleteFieldName[p].split('^')[1];
if(fieldSts){
fieldStatus = fieldSts;
}
if(document.getElementsByName(fieldName)[0]){
WebUtil.getAutoCompleteVlan(fieldName,fieldStatus);
}
}
if(autoCompleteFieldName)
autoCompleteFieldName = [];
}
}
this.showToggleBar = function (mode) {
var buf = "";
buf += "<ul id=tablist>";
buf += "<li><a href='javascript:void(0);' onclick='profileDetail.showPanel(\"basic\");'";
if (mode == "basic" || mode==null)
buf += " class=active";
buf += ">Basic</a></li>";
buf += "<li><a href='javascript:void(0);' onclick='profileDetail.showPanel(\"advanced\");'";
if (mode == "advanced")
buf += " class=active";
gHashbuf["mode"]=mode;
var vm=WebUtil.show('result',true);
vm.innerHTML="";
buf += " >Advanced</a></li>";
buf += "</ul>";
return buf;
}
this.showSplit = function(pobj, sprof, showDefault, isDisabled, noIndent)
{
var buf ="";
var buf2 = "";
var numofcol=1;
ctrls = pobj.ctrls;
buf += "<div id='fcc'></div>";
buf += "<table cellspacing=5 width=97%>";
if (pobj.cls!="stype") {
buf += "<tr>";
buf += "<td width=80% id=\""+htmltext(pobj.id)+"-ccol\">";
if (showDefault) {
if (showDefault || (this.plist.length==0 && !this.isopt)) {
buf += pobj.showNewProfile();
}
} else {
buf += "<h3 class=profiledetailtitle >";
buf += pobj.ptype+" > ";
buf += this.showSelection(pobj, sprof, pobj.nonew);
buf += "</h3>";
}
buf += "</td>";
buf += "<td nowrap align=right>";
buf += "<table width=100%><tr valign='center'><td>";
if(this.parent.id != "vpn_auth_profile" &&
this.parent.id != "via_web_authentication") {
buf += "<input type=button class=button name=\""+htmltext(pobj.id)+"-usedby\" value='Show Reference' ";
if (showDefault || sprof == "") {
buf += "style='display:none' ";
}
buf += "onClick='"+pobj.evt.name+".proflist.showReference(this, \""+encodeText(pobj.id)+"\")'></td><td>";
}
if(!(pobj.noedit)){
if(this.parent.id != "vpn_auth_profile" && this.parent.id != "via_web_authentication") {
buf += "<input " + isMasterEnableString + " type=button class=button ";
if (pobj.noedit) {
buf += "DISABLED";
}
buf += " name=\""+htmltext(pobj.id)+"-saveas\" value='Save As' ";
if (showDefault || sprof == "") {
buf += "style='display:none' ";
}
buf += "onClick='"+pobj.evt.name+".proflist.saveAs(this, \""+encodeText(pobj.id)+"\")'>";
buf += "</td><td>";
}
if (this.parent.id != "via_web_authentication") {
buf += "<input type=button class=button value='Reset' ";
if (pobj.noedit) {
buf += "DISABLED";
}
if (showDefault || sprof == "") {
buf += "style='display:none' ";
}
buf += " onClick='"+pobj.evt.name+".proflist.resetProfile(\""+encodeText(pobj.id)+"\")'>";
}
}
buf += "</td></tr></table>";
buf += "</td></tr>";
}
buf += "<tr><td colspan=3>";
if (pobj.cls != "stype") {
buf += "<div id='spanel5' style='display: none;'></div>";
}
buf2 += "<table width=100% cellspacing=0 cellpadding=0><tr>";
if (!noIndent)
buf2 += "<td width=4></td>";
buf2 += "<td align=left class=profilelabel";
buf2 += " style='border-bottom:0px;border:0;font-size:10px;'";
buf2 += " width=100%>";
buf2 += "<table width=100% cellspacing=0 cellpadding=0>";
if (this.basicMode[pobj.ptype]!=null && (sprof!=null && sprof.length>0)) {
buf += "<div id='detailtab'>";
buf += this.showToggleBar("basic");
buf += "</div>";
}
if (pobj.cls=="stype" || (sprof!=null && sprof.length>0) ) {
if (pobj.noedit || !isMaster) isDisabled = true;
if (pobj.noedit) {
if (pobj.containsChildProfile) {
for (var i=0; i<pobj.ctrls.length; i++) {
if (pobj.ctrls[i].ctype=="profile"
&& pobj.ctrls[i].val
&& (isMaster && !(pobj.ctrls[i].opts && pobj.ctrls[i].opts["local"]))) {
pobj.ctrls[i].val.noedit=true;
}
}
}
}
if ( ! this.notshowingDetailCurrently ) {
if (this.hasbasic==null && this.basicMode[pobj.ptype]!=null) {
buf += "<div id='detailtabpane' class='tabcontentscontainer'>";
buf += this.basicModefunc("basic", pobj, isDisabled, numofcol);
buf += "</div>";
} else {
if (pobj.rendercomplete) {
pobj.rendercomplete=null;
}
var parambuf = this.showctrls(ctrls, false, isDisabled, numofcol, pobj.noedit,showDefault, gHashbuf["mode"]);
if (this.hasbasic) {
gHashbuf["pobj"]=pobj;
gHashbuf["numofcol"]=numofcol;
buf += "<div id='detailtab'>";
buf += this.showToggleBar(gHashbuf["mode"]);
buf += "</div>";
buf += "<div id='detailtabpane' class='tabcontentscontainer'>";
buf += "<table width=100% border=0 cellspacing=0 cellpadding=0>";
buf += parambuf;
buf += "</table>";
buf += "</div>";
} else {
buf += "<table width=100% border=1 cellspacing=0 cellpadding=0>";
buf += parambuf;
buf += "</table>";
}
}
}
}
buf += "</td></tr></table>";
if (pobj.cls=="stype" || (sprof!=null && sprof.length>0) ) {
var profbuf = this.showctrls(ctrls, true, isDisabled, numofcol, pobj.noedit);
buf2 +=profbuf;
}
buf2 += "</table>";
buf2 += "</td></tr></table>";
if (pobj.noedit) {
buf += buf2;
buf2 = "";
}
return new Array(buf, buf2);
}
this.showCustom = function(pobj, sprof, showDefault)
{
var buf ="";
var buf2 = "";
var numofcol=2;
ctrls = pobj.ctrls;
buf += "<table cellspacing=5 width=100%>";
if (pobj.cls!="stype") {
buf += "<tr>";
buf += "<td width=80% id='"+htmltext(pobj.id)+"-ccol'>";
if (showDefault) {
if (showDefault || (this.plist.length==0 && !this.isopt)) {
buf += pobj.showNewProfile();
}
} else {
buf += "<h3 class=profiledetailtitle >";
buf += pobj.ptype+" > ";
buf += this.showSelection(pobj, sprof);
buf += "</h3>";
}
buf += "</td>";
buf += "<td nowrap align=right>";
buf += "<table width=100%><tr valign='center'><td>";
buf += "<input type=button class=button name=\""+htmltext(pobj.id)+"-usedby\" value='Show Reference' ";
if (sprof == "") {
buf += "style='display:none' ";
}
buf += "onClick='"+pobj.evt.name+".proflist.showReference(this, \""+encodeText(pobj.id)+"\")'></td><td>";
if(!(pobj.noedit)){
buf += "<input " + isMasterEnableString + " type=button class=button ";
if (pobj.noedit) {
buf += "DISABLED";
}
buf += " name='"+pobj.id+"-saveas' value='Save As' ";
if (sprof == "") {
buf += "style='display:none' ";
}
buf += "onClick='"+pobj.evt.name+".proflist.saveAs(this, \""+pobj.id+"\")'>";
buf += "</td><td>";
buf += "<input type=button class=button value='Reset' ";
if (pobj.noedit) {
buf += "DISABLED ";
}
if (sprof == "") {
buf += "style='display:none' ";
}
buf += " onClick='"+pobj.evt.name+".proflist.resetProfile(\""+pobj.id+"\")'>";
}
buf += "</td></tr></table>";
buf += "</td></tr>";
}
buf += "<tr><td colspan=3>";
if (pobj.cls=="stype" || (sprof!=null && sprof.length>0) ) {
buf += "<div id=customShow >";
if (pobj.cls != "stype") {
buf += "<div id='spanel5' style='display: none;'></div>";
}
buf += "<table width=100% border=1 cellspacing=0 cellpadding=0>";
buf += pobj.formatter.show(pobj);
buf += "</table>";
buf += "</div>";
}
buf += "</td></tr></table>";
return buf;
}
this.showDefault = function(ctrls)
{
var buf ="";
var numofcol=2;
if (ctrls==null)
return buf;
buf += "<table width=100% ><tr><td width=20></td><td>";
buf += "<table width=100% class='datatable'>";
for (var i=0; i<ctrls.length; i++)
{
if (ctrls[i].ctype == "profile")
continue;
if ((i%numofcol)==0)
buf += "<tr align='left'>";
buf += "<td width=25% class='labelcell'>"+ctrls[i].label+"</td>";
buf += "<td width=25%>"+this.showctrl(ctrls[i])+"</td>";
if (((i+1)%numofcol)==0)
buf += "</tr>";
}
for (var i=0; i<ctrls.length; i++)
{
if (ctrls[i].ctype != "profile")
continue;
buf += "<tr><td colspan="+(numofcol*2)+">";
buf += ctrls[i].val.show();
buf += "</td></tr>";
}
buf += "<tr><td align=right colspan=4>";
buf += "</table>";
buf += "</td></tr></table>";
return buf;
}
}
profileDetail = new ProfileDetail();
function WinHandler (name) {
this.curpanel = null;
this.proflist = new ProfileCollection();
this.proflist.checkChange=false;
this.name = name;
this.closepopup = function (popup) {
var vm = WebUtil.show(popup, false);
vm.innerHTML ="";
WebUtil.show("spanel2", true);
if (this.curpanel) {
this.curpanel.popup=false;
this.curpanel = null;
}
WebUtil.disableApplyButton(false);
}
this.cancelpopup = function (popup) {
var profs = this.proflist.getArray();
for (var i=0; i<profs.length; i++) {
var vm = document.getElementsByName(profs[i].id+"-sel")[0];
if (vm!=null) {
if ( vm.value=="--NEW--") {
for (var j=0; j<vm.options.length; j++) {
if (vm.options[j].value==profs[i].sprof)  {
vm.options[j].selected=true;
break;
}
}
}
profs[i].expctrl.detailstate=0;
}
}
this.closepopup(popup);
}
this.executeCommands = function (popup) {
var cmdlist = this.proflist.buildCommands();
var failmsg="";
for (var i=0; i<cmdlist.length; i++)
{
var myDoc = WebUtil.execXml (WebUtil.execCommandContextXml + "?" + encodeText(cmdlist[i]));
var dataNode = null;
if(myDoc != null)
dataNode = WebUtil.getResult(myDoc);
if (WebUtil.isError(dataNode))
{
failmsg+="<font color='red'>Error processing command '"+htmltext(cmdlist[i])+"':"+ WebUtil.isError (dataNode)+"</font><br>";
}
}
if (failmsg.length>0) {
res = failmsg;
} else {
res = "<font color='blue'>Configuration Updated Successfully</font><br>";
}
vm=WebUtil.show('result',true);
vm.innerHTML=res;
var profs = this.proflist.getArray();
for (var i=0; i<profs.length; i++) {
var vm = document.getElementById(profs[i].id+"-cell");
if (vm) {
var sprof = profs[i].nsprof;
profs[i].getData();
vm.innerHTML = profs[i].detail.showSelection(profs[i], sprof, null, true);
profs[i].expctrl.detailstate=0;
}
}
this.closepopup(popup);
}
}
function SplitExpandable (id,  clickstr, labelstr, isExpanded) {
this.id = id;
this.clickstr = clickstr;
this.labelstr = labelstr;
this.images = new Array("/images/expand.gif", "/images/contract.gif");
this.helps = new Array("Click to show profile detail", "Click to hide profile detail");
this.display = new Array("none","inline");
this.state = (isExpanded)?1:0;
this.detailstate = 0;
this.popup = false;
this.show = function(vm, noimg) {
var buf = "";
buf += "<table width=100% cellspacing='0' cellpadding='0'><tbody>";
buf += "<tr align=left><td width='15' height='10' style='border-bottom:0px;border:0;'>";
if (noimg) {
buf += "&nbsp;&nbsp;";
} else {
buf += "<img id=\""+htmltext(this.id)+"-img\" ";
buf += "src='"+this.images[this.state]+"'";
buf += " width=10 height=10 border=0";
buf += " onClick=\""+this.clickstr+"; return false;\"";
buf += " onkeypress=\""+this.clickstr+"; return false;\"";
buf += ">";
}
buf += "</td>";
buf += "<td style='border-bottom:0px;border:0;font-size:10px;'>"+this.labelstr+"</td>";
buf += "</tr>";
buf += "</tbody></table>";
buf += "<div id='"+htmltext(this.id)+"' style='display:none'></div>";
if (vm) {
vm.innerHTML = buf;
}
else
return buf;
}
this.update = function(content, content2, ignoreflag, ignoreflag2) {
var img = document.getElementById(this.id + "-img");
if (img)
img.src = this.images[this.state];
var exparea2 = document.getElementById(htmltext(this.id));
var exparea = document.getElementById("spanel2");
if (this.popup) {
exparea = WebUtil.show("spanel2", false);
exparea = WebUtil.show("spanel3", true);
winHandler.curpanel = this;
WebUtil.disableApplyButton(true);
}
if (!ignoreflag && exparea) {
var wframe = "";
if (this.popup) {
wframe += "<table cellspacing=0 cellpadding=0 border=0 width=100%>";
wframe += "<tr class='containerheader'><td><h3></h3></td>";
wframe += "<td align=right>";
wframe += "<input type=button value='X' onclick='winHandler.cancelpopup(\"spanel3\")'>&nbsp;";
wframe += "</td></tr><tr><td colspan=2>";
wframe += "<div style='overflow:auto;height:400px;width:590px'>";
wframe += "<table cellspacing=0 cellpadding=0 border=0 width=100%>";
wframe += "<tr><td>";
}
if (content)
wframe +=content;
else
wframe +="";
if (this.popup) {
wframe += "</td></tr></table></div></td></tr>";
wframe += "<tr><td colspan=2 align=right><input type=button value='Apply' onclick='winHandler.executeCommands(\"spanel3\")'>&nbsp;<input type=button value='Cancel' onclick='winHandler.cancelpopup(\"spanel3\")'>&nbsp;</td></tr></table>"
}
exparea.innerHTML = wframe;
}
if (!ignoreflag2 && exparea2) {
if (content2)
exparea2.innerHTML=content2;
else
exparea2.innerHTML="";
}
if (exparea2)
exparea2.style.display=this.display[this.state];
}
this.collapse = function(treeOnly) {
this.state = 0;
this.update(null, null, true, false);
}
this.expandtree = function (treecontent) {
if (this.state==1) {
this.update(null, treecontent, true, false);
} else {
this.state = 1;
this.update(null, treecontent, true, false);
}
}
this.expand = function(content, content2) {
if (this.state==1) {
this.update(content, content2, false, false);
} else {
this.state = 1;
this.update(content, content2);
}
}
}
SplitExpandable.prototype = new TreeExpandable;
function ProfileObject(parent, evt, id, ptype, cmd, acmd, sprof, proffmt, feature, category, isopt, isMaster )
{
this.init = function(parent, evt, id, ptype, cmd, acmd, sprof, proffmt, feature, category, isopt, isMaster )
{
this.parent = parent;
this.evt = evt;
this.id = id;
this.ptype = ptype;
this.category = new Array();
this.params = new Array();
this.cmd = cmd;
this.acmd = acmd;
this.sprof = sprof;
this.nsprof = sprof;
this.formatter = proffmt;
this.multiple = false;
this.detail = new ProfileDetail(parent, null);
if (this.id) {
this.expctrl = new SplitExpandable(this.id, this.evt.name+".proflist.expProfile('"+encodeText(this.id)+"')");
}
this.plist = new Array();
this.ctrls = null;
this.savedProfile = null;
this.copystr = "";
this.paststr = "";
this.feature = feature;
this.cls = "base";
this.lastpname = "";
this.nonew = false;
this.isDisabled = false;
this.isopt = isopt;
this.saveAsMode = false;
this.fromNew = false;
this.execOrder = true;
this.MODE_GROUP = 0;
this.MODE_OVERRIDE = 1;
this.ctime = new Date();
this.noedit = false;
this.noparent = false;
if (category!=null) {
for (key in category) {
for (nkey in category[key]) {
this.params[nkey]=category[key][nkey].clone(id);
if (this.category[key]==null) {
this.category[key]=new Array();
}
this.category[key][nkey] = this.params[nkey];
}
}
}
}
this.init(parent, evt, id, ptype, cmd, acmd, sprof, proffmt, feature, category, isopt, isMaster );
this.getDefaults = function() {
if (this.formatter==null) {
var profiles = new Array();
for (i in this.params) {
if (this.params[i].feature!=null && !WebUtil.isLicenseKeysInstalled(this.params[i].feature, true))
continue;
if (this.params[i].ctype == "profile") {
var bkey=this.params[i].selections[0]
var builder=builders[bkey]
this.params[i].val = builder.buildProfile(this, this.evt, "default", this.params[i]);
this.params[i].val.getData();
this.params[i].oval = this.params[i].val;
} else if (this.params[i].opts && this.params[i].opts["multiple"]) {
if (this.params[i].basename == "valid_11a_channel") {
ac = RfPlanChannelList.aChannels(gHashbuf["country_code"]);
this.params[i].val = ac
this.params[i].oval = this.params[i].val;
} else if(this.params[i].basename == "valid_11a_80mhz_chan_group") {
var avhtcg = RfPlanChannelList.avhtChannels(gHashbuf["country_code"]);
this.params[i].val = avhtcg
this.params[i].oval = this.params[i].val;
}else if(this.params[i].basename == "valid_11a_160mhz_chan_group") {
var avht160cg = RfPlanChannelList.avht160Channels(gHashbuf["country_code"]);
this.params[i].val = avht160cg
this.params[i].oval = this.params[i].val;
}
else if(this.params[i].basename == "valid_11a_40mhz_chan_pair_nd") {
var ahtc = RfPlanChannelList.ahtChannels(gHashbuf["country_code"]);
this.params[i].val = ahtc
this.params[i].oval = this.params[i].val;
} else if (this.params[i].basename == "valid_11b_channel" || this.params[i].basename == "valid_11b_40mhz_chan_pair_nd") {
gc = defaultgc;
this.params[i].val = gc
this.params[i].oval = this.params[i].val;
} else {
if (this.params[i].deflt!=null) {
this.params[i].val = this.params[i].deflt;
this.params[i].oval = this.params[i].deflt;
} else {
this.params[i].val = [];
this.params[i].oval = [];
}
}
} else {
if (this.params[i].basename == "country_code") {
if (this.params[i].deflt==null) {
var cmd = "show country";
var xDocs = WebUtil.execXml(WebUtil.execCommandContextXml + "?" + encodeText(cmd));
var dataNode = WebUtil.getResult(xDocs);
var data=null;
if (dataNode==null || WebUtil.isError (dataNode)) {
alert("Error getting country code");
return;
}
data = dataNode.getElementsByTagName('data');
this.params[i].deflt=data[0].firstChild.nodeValue;
}
gHashbuf["country_code"] = this.params[i].deflt;
}
var ctypestr = null;
if (ctypestr=this.params[i].ctype.match(new RegExp("^aggregate_(.*)"))) {
var pattern = this.params[i].cliformat;
if (this.params[i].aggregate_type) {
for (key in this.params[i].aggregate_type) {
var matchstr = "$"+this.params[i].aggregate_type[key].subcmd+"$";
pattern = pattern.replace(matchstr,this.params[i].aggregate_type[key].deflt);
}
this.params[i].deflt = pattern;
} else {
this.params[i].deflt = "";
}
}
this.params[i].val = this.params[i].deflt;
this.params[i].oval = this.params[i].val;
}
this.params[i].parentobj=this;
profiles[profiles.length]=this.params[i];
}
}
return profiles;
}
this.clearEncryptFields = function() {
if (this.formatter==null) {
for (i in this.params) {
if (this.params[i].ctype == "text") {
if (this.params[i].opts &&
this.params[i].opts["encrypt"]) {
vm = document.getElementsByName(this.params[i].name)[0];
if (vm!=null)
vm.value="";
vm2 = document.getElementsByName(this.params[i].name+"-confirm")[0];
if (vm2!=null)
vm2.value="";
this.params[i].oval = "";
this.params[i].val = "";
}
}
}
}
}
this.parseProfileData = function(tableNode,parentCmd) {
var list = new Array();
for (var m = 0; m < tableNode.childNodes.length; m++)
{
var key=tableNode.childNodes[m].firstChild.firstChild.nodeValue;
var vnode=tableNode.childNodes[m].childNodes;
var value = "",
paramLicense = {
"Accounting-Request Modifier" : "WLAN_SECURITY_GW",
"Access-Request Modifier" : "WLAN_SECURITY_GW"
},
notSupportedParam = false;
if (vnode!=null) {
for (var i=1; i<vnode.length; i++) {
notSupportedParam = false;
if(paramLicense[key] &&  !WebUtil.isLicenseKeysInstalled(paramLicense[key], true)){
notSupportedParam = true;
continue;
}
if (vnode[i].childNodes[0]!=null) {
if (vnode[i].childNodes[0].nodeValue == "N/A") {
value = "";
break;
}
if (i>1)
value += " ";
value += vnode[i].childNodes[0].nodeValue;
} else {
value += "";
}
}
}
if(!notSupportedParam){
var len = list.length;
list[len] = new Object();
list[len].key = WebUtil.decodeUiValue(key);
if(key == "ESSID")
value = WebUtil.parseESSIDwithSpaces(value, true);
list[len].value = value;
}
}
if(parentCmd && (parentCmd == "aaa radius modifier" || parentCmd == "auth-modifier" || parentCmd == "acct-modifier")){
list.push({key:"+Attr",value:""});
list.push({key:"-Attr",value:""});
}
return list;
}
this.parseCustomData = function(tableNode) {
var list = new Array();
var dataNode = tableNode.getElementsByTagName("data");
for (var m = 0; m < dataNode.length; m++)
{
var isPN = false;
var key = null;
var attrlist = dataNode[m].attributes;
for (var i=0; i<attrlist.length; i++) {
if (attrlist[i].name=="pn" && attrlist[i].value=="true") {
isPN = true;
} else if (attrlist[i].name=="name") {
key = attrlist[i].value;
}
}
if (isPN && (key != null)) {
var len = list.length;
list[len] = new Object();
list[len].key=key;
list[len].value=dataNode[m].firstChild.nodeValue;
}
}
return list;
}
this.parseProfileDetails= function(tableNode, noEvent, showDefault) {
var profiles = new Array();
var multarray = new Array();
var clearArray = new Array();
var m = 0;
for (m = 0; m < tableNode.length; m++)
{
var key=tableNode[m].key;
var value=WebUtil.decodeUiValue(tableNode[m].value);
if (key=="best-effort" || key == "background" ||
key == "video" || key == "voice") {
key=key.substr(0,1).toUpperCase()+key.substr(1);
}
if (this.params[key]!=null)
{
if (this.params[key].ctype == "profile" ||
this.params[key].ctype == "aggregate_mesh_priority")
{
var bkey = "";
var priority = null;
if(this.params[key].ctype == "aggregate_mesh_priority") {
bkey = "ap_mesh_domain";
var temp = value.match(new RegExp(/(.*)  priority (.*)/));
if(temp && temp[1])
value = temp[1];
if(temp && temp[2])
priority = parseInt(temp[2]);
} else {
bkey = this.params[key].selections[0];
}
var builder=builders[bkey]
if (this.params[key].feature!=null && !WebUtil.isLicenseKeysInstalled(this.params[key].feature, true))
continue;
if (builder!=null)
{
if (this.params[key].opts==null ||
!this.params[key].opts["multiple"] ||
this.params[key].val==null) {
if (this.params[key].opts!=null && this.params[key].opts["optional"]) {
if (builder.opts==null) {
builder.opts = new Array();
}
}
this.params[key].val = builder.buildProfile(this, this.evt, value, this.params[key], priority);
this.params[key].oval = this.params[key].val;
}
var curprof = this.params[key].val;
curprof.getData();
if (this.params[key].opts!=null && this.params[key].opts["multiple"] ) {
if (!clearArray[key]) {
curprof.children.clear();
curprof.ochildren.clear();
curprof.ochildrenname=new Array();;
clearArray[key]=true;
}
if (value!="") {
var profile = new SingleProfileObject(curprof, curprof.evt, curprof.id+value, curprof.ptype, curprof.cmd, curprof.acmd, value, curprof.formatter, curprof.feature, curprof.params, curprof.isopt, true )
profile.priority = priority;
profile.containsChildProfile = this.containsChildProfile;
profile.noedit = this.noedit;
profile.nonew = this.nonew;
curprof.ochildren.add(profile);
curprof.ochildrenname[curprof.id+value]=value;
}
}
if (!noEvent) {
if (debugFlag && this.params[key].val.ptype==debugProfile)
alert("Debug id1="+this.params[key].val.id+":"+this.params[key].val.ctime.toString());
this.evt.proflist.add(this.params[key].val);
}
}
} else {
this.params[key].parentobj = this;
if (showDefault)
{
if (!this.params[key].deflt) {
this.params[key].val = "";
}
else if (this.params[key].ctype == "cbox") {
if (this.params[key].deflt == "false")
{
this.params[key].val = this.params[key].selections[0];
} else {
this.params[key].val = this.params[key].selections[1];
}
} else {
this.params[key].val = this.params[key].deflt;
}
if (this.params[key].unit &&
this.params[key].unit.length>0) {
var lastIndex=this.params[key].val.lastIndexOf(this.params[key].unit);
if (lastIndex>0) {
this.params[key].val=this.params[key].val.substr(0,lastIndex);
} else if (lastIndex==0) {
this.params[key].val="";
}
}
this.params[key].oval = this.params[key].val;
} else {
if (this.params[key].opts && this.params[key].opts["multiple"])
{
if (this.params[key].val==null || multarray[key]==null) {
this.params[key].oval = new Array();
this.params[key].val = new Array();
}
if (value.length>0) {
index = this.params[key].val.length;
if (this.params[key].unit &&
this.params[key].unit.length>0) {
var lastIndex=value.lastIndexOf(this.params[key].unit);
if (lastIndex>0) {
value=value.substr(0,lastIndex-1);
} else if (lastIndex==0) {
value="";
}
}
this.params[key].val[index] = value;
this.params[key].oval[index] = value;
}
} else {
if (this.params[key].unit &&
this.params[key].unit.length>0) {
var lastIndex=value.lastIndexOf(this.params[key].unit);
if (lastIndex>0) {
value=value.substr(0,lastIndex-1);
} else if (lastIndex==0) {
value="";
}
}
this.params[key].val = value;
this.params[key].oval = this.params[key].val;
}
}
}
if (this.params[key].opts && this.params[key].opts["multiple"] ) {
if (multarray[key]==null ) {
profiles[profiles.length]=this.params[key];
multarray[key]=true;
}
} else {
profiles[profiles.length]=this.params[key];
}
}
}
return profiles;
}
this.init = function() {
this.expctrl.update();
}
this.onUnload = function () {
var abtn=document.getElementById("applyArea");
if (abtn) {
abtn.innerHTML = ProfileMgr.getApplyBar();
abtn.style.display = "";
}
}
this.parseProfileNames= function(tableNode) {
var profiles = new Array();
var m = 0;
for (m = 1; m < tableNode.childNodes.length; m++)
{
var key=tableNode.childNodes[m].firstChild.firstChild;
if (key==null)
profiles[profiles.length]="";
else
profiles[profiles.length]=WebUtil.decodeUiValue(key.nodeValue);
}
return profiles;
}
this.getData= function(pname, noEvent, showDefault, current) {
if (noEvent)
this.sprof=pname;
if (showDefault && this.formatter==null) {
this.ctrls=this.getDefaults();
return;
}
if (pname==""){
this.lastpname = pname;
return;
}
var cmd="show ";
if (pname!=null) {
cmd += this.cmd;
cmd += " "+escquote(pname);
this.lastpname = pname;
} else {
cmd += "profile-list " + this.cmd;
var start=0;
if (current!=null) {
start = current;
}
cmd += " start "+start;
}
var myDoc = WebUtil.execXml(WebUtil.execCommandContextXml + "?" + encodeText(cmd));
var dataNode = null;
if (myDoc != null)
dataNode = WebUtil.getResult(myDoc);
if (dataNode==null || WebUtil.isError(dataNode))
{
alert("Error in getting '" + cmd + "' data: " + WebUtil.isError(dataNode));
return ;
}
var tableNode = dataNode.childNodes[0];
if (pname!=null) {
if (this.formatter!=null) {
this.ctrls=this.parseProfileDetails(this.parseCustomData(dataNode),noEvent, showDefault);
this.ctrls=this.ctrls.concat(this.formatter.parseData(dataNode.childNodes, noEvent, showDefault));
} else {
this.ctrls=this.parseProfileDetails(this.parseProfileData(tableNode,this.acmd||null),noEvent, showDefault);
}
}
else
{
if (current==null) {
this.plist=this.parseProfileNames(tableNode);
} else {
this.plist=this.plist.concat(this.parseProfileNames(tableNode));
}
var morecount = dataNode.getElementsByTagName("mdt")[0];
if (morecount!=null) {
current = parseInt(morecount.firstChild.nodeValue);
this.getData(null, noEvent, showDefault, current);
}
}
}
this.showDetail = function(pname, vm, showDefault)
{
var pd = this.detail;
pd.notshowingDetailCurrently = false;
var buf = null;
if (showDefault) {
pname = "default"
}
this.expctrl.detailstate=1;
if ((pname || pname=='') && pname!="--NEW--") {
this.getData(pname, false, showDefault);
} else {
this.getData(this.sprof, false, showDefault);
}
if (this.formatter) {
if (showDefault)
pname = "--NEW--";
buf1 = pd.showCustom(this, pname, showDefault);
buf = new Array(buf1, null);
} else {
buf = pd.showSplit(this, pname,  showDefault, this.isDisabled);
}
if (vm) {
vm.expand(buf[0], buf[1]);
} else {
return buf[0];
}
var rvm = WebUtil.show("result",true);
ModifyHTML(this.ptype, this);
rvm.innerHTML = "";
profileDetail.createAutoComplete(autoCompleteFieldName);
}
this.showTree = function(pname, vm, showDefault)
{
var pd = this.detail;
pd.notshowingDetailCurrently = true;
var buf = null;
if (showDefault) {
pname = "default"
}
this.expctrl.detailstate=1;
if (pname && pname!="--NEW--") {
this.getData(pname, false, showDefault);
} else {
this.getData(this.sprof, false, showDefault);
}
if (this.formatter) {
if (showDefault)
pname = "--NEW--";
buf1 = pd.showCustom(this, pname, showDefault);
buf = new Array(buf1, null);
} else {
buf = pd.showSplit(this, pname,  showDefault, this.isDisabled, null);
}
if (vm) {
vm.expandtree(buf[1]);
} else {
return buf[0];
}
var rvm = WebUtil.show("result",true);
rvm.innerHTML = "";
}
this.expandProfile = function (treeOnly) {
var pd = this.detail;
var id = this.id;
var sel = document.getElementsByName(id+"-sel")[0];
var sprof = this.sprof;
if (sel)
sprof = sel.options[sel.selectedIndex].value;
vm = this.expctrl;
if (treeOnly) {
this.showTree(sprof, vm, (sprof=="--NEW--"));
} else {
this.showDetail(sprof, vm, (sprof=="--NEW--"));
}
}
this.collapseProfile = function (treeOnly) {
try {
var expanded=this.evt.proflist.expandedProfile;
if (expanded) {
if (expanded.id.match(this.id)) {
this.expandProfile();
this.evt.proflist.expandedProfile=this;
this.refreshlink();
}
}
this.expctrl.collapse(treeOnly);
} catch(e) {
}
}
this.showProfile = function(id) {
return this.show(true);
}
this.showNewProfile = function (vm) {
var buf = "";
buf += "<h3 class=profiledetailtitle >";
buf += this.ptype+" > ";
buf += "</h3>";
if (this.plist!=null) {
buf += this.detail.showSelection(this, "--NEW--");
}
buf += "<input type=text name=\""+htmltext(this.id)+"-new\" value=''>";
if(this.ptype == "Mesh Cluster profile" && this.parent.parent.cls != "ProfileManager") {
var vlist_cont = this.parent.children.profileObjArray;
var vlist = new Array();
for(var l=0; l<vlist_cont.length; l++) {
if(!vlist[vlist_cont[l].priority])
vlist[vlist_cont[l].priority] = vlist_cont[l].priority;
}
buf += "&nbsp;using priority&nbsp;<select name='priority-new'>";
for(var j=1; j<17; j++) {
if(vlist[j] && vlist[j] == j) continue;
buf+= "<option value='"+j+"'>"+j+"</option>";
}
buf += "</select>";
}
if (vm) {
vm.innerHTML = buf;
} else {
return buf;
}
}
this.hideNewProfileNoCopy = function (vm) {
var buf="";
if (vm) {
vm.innerHTML = buf;
} else {
return buf;
}
}
this.hideNewProfile = function (vm) {
var buf = "";
buf += "<h3 class=profiledetailtitle >";
buf += this.ptype+" &gt</h3>";
buf += this.detail.showSelection(this, this.sprof);
if (vm) {
vm.innerHTML = buf;
} else {
return buf;
}
}
this.showClipboard = function (vm) {
var buf = "<img id='"+this.id+"-paste' src='/images/paste.gif'";
buf += " width=20 height=18 border=0";
buf += " alt='Paste this profile'";
buf += " onClick='"+this.evt.name+".proflist.pasteProfile(\""+this.id+"\"); return false;'";
buf += " onkeypress='"+this.evt.name+".proflist.pasteProfile(\""+this.id+"\"); return false;'";
buf += ">";
if (vm) {
vm.innerHTML = buf;
} else {
return buf;
}
}
this.hideClipboard = function (vm) {
var buf = "";
if (vm) {
vm.innerHTML = buf;
} else {
return buf;
}
}
this.refreshProfileList = function (pname) {
vm = document.getElementsByName(this.id+"-sel")[0];
if (vm==null)
return;
vm.options.length=0;
selectedIndex=-1;
if (this.isopt) {
vm.options[0]=new Option("N/A","N/A");
}
if (pname!=null) {
this.sprof=pname;
}
for (var i=0; i<this.plist.length; i++)
{
vm.options[vm.options.length]=new Option(this.plist[i],this.plist[i]);
if (this.plist[i]==this.sprof)
selectedIndex=i;
}
vm.options[vm.options.length]=new Option("--NEW--", "--NEW--");
vm.selectedIndex=selectedIndex;
var ccol = document.getElementById(this.id+"-ccol");
if (ccol) {
this.hideNewProfile(ccol);
var vm = document.getElementsByName(this.id+"-saveas")[0];
if (vm)
vm.style.display='block';
}
}
this.refreshlink = function() {
link = document.getElementById(this.id+"-link");
if (link) {
if (this.expctrl.detailstate==0) {
link.style.backgroundColor="transparent";
} else {
link.style.backgroundColor="#adc3dc";
}
}
}
this.refreshlinktext = function(buf) {
linktxt = document.getElementById(this.id+"-linktxt");
if (linktxt) {
linktxt.innerHTML = htmltext(buf);
}
}
this.show = function(toShowNew, isDisabled) {
var buf = "";
buf += "<table width=100% cellspacing=0 cellpadding=0><tbody><tr>";
buf += "<td align=left class=profilelabel";
buf += " style='border-bottom:0px;border:0;font-size:10px;'";
buf += " width=75%>";
buf += "<a id='"+this.id+"-link' ";
buf += " onmouseover=\"this.style.cursor='pointer';";
buf += "this.style.color='#00f';";
buf += "\" onmouseout=\"this.style.color='#000';\" onclick=\""+this.evt.name+".proflist.expProfile('"+encodeText(this.id)+"', true);\" >" + truncateProfileDisplay(this.ptype) + "</a>";
buf += "</td>"
buf += "<td align=left valign=bottom class=profilelabel";
buf += " style='border-bottom:0px;border:0;font-size:10px;' ";
buf += " width=25%>";
buf += "<a id='"+htmltext(this.id)+"-link'";
buf += " onmouseover=\"this.style.cursor='pointer';this.style.color='#00f';\" onmouseout=\"this.style.color='#000';\" onclick=\""+this.evt.name+".proflist.expProfile('"+encodeText(this.id)+"', true);\" >";
buf += "<div id='"+htmltext(this.id)+"-linktxt' >"+htmltext(this.sprof)+"</div>";
buf += "</a></td>";
buf += "</tr></tbody></table>";
this.expctrl.labelstr=buf;
return this.expctrl.show(null, !this.containsChildProfile);
}
this.showOne = function(toShowNew, isDisabled) {
var buf = "";
buf += "<table width=100% cellspacing=0 cellpadding=0><tbody><tr>";
buf += "<td align=left width=75% class=profilelabel";
buf += " style='border-bottom:0px;border:0;font-size:10px;'>"
buf += "<a id='"+htmltext(this.id)+"-link' ";
buf += " onmouseover=\"this.style.cursor='pointer';this.style.color='#00f';\" onmouseout=\"this.style.color='#000';\" onclick=\""+this.evt.name+".proflist.expProfile('"+encodeText(this.id)+"', true);\" >" + htmltext(this.sprof) + "</a>";
buf += "<td align=left valign=bottom class=profilelabel";
buf += " style='border-bottom:0px;border:0;font-size:10px;' ";
buf += " width=25%>&nbsp;</td>";
buf += "</tr></table>";
this.expctrl.labelstr=buf;
return this.expctrl.show(null, !this.containsChildProfile);
}
this.showMgmt = function(toShowNew) {
var buf = "";
var label = this.ptype;
buf += "<td align=left width=50%><h3>" + label + "</h3></td>"
buf += "<td><input " + isMasterEnableString + " type=button class=button value=New></td>";
this.expctrl.labelstr=buf;
return this.expctrl.show(null, !this.containsChildProfile);
}
this.showOverride = function(grpObj, toShowNew, isDisabled) {
var buf = "";
buf += "<table width=100% cellspacing=0 cellpadding=0><tr>";
buf += "<td align=left class=profilelabel";
buf += " style='border-bottom:0px;border:0;font-size:10px;'";
buf += " width=75%>";
buf += "<a id='"+htmltext(this.id)+"-link' ";
buf += " onmouseover=\"this.style.cursor='pointer';this.style.color='#00f';\" onmouseout=\"this.style.color='#000';\" onclick=\""+this.evt.name+".proflist.expProfile('"+encodeText(this.id)+"', true);\" >" + this.ptype + "</a></td>"
buf += "<td align=left valign=bottom class=profilelabel";
buf += " style='border-bottom:0px;border:0;font-size:10px;' ";
buf += " width=25%>";
buf += "<a id='"+htmltext(this.id)+"-link' ";
buf += " onmouseover=\"this.style.cursor='pointer';this.style.color='#00f';\" onmouseout=\"this.style.color='#000';\" onclick=\""+this.evt.name+".proflist.expProfile('"+encodeText(this.id)+"', true);\" >";
if (grpObj.params[this.ptype].val!=null) {
buf += "<div id='"+htmltext(this.id)+"-linktxt' >"+grpObj.params[this.ptype].val.sprof+"/";
} else {
buf += "<div id='"+htmltext(this.id)+"-linktxt' >&nbsp;-&nbsp;/";
}
if (this.sprof!=null && this.sprof!="") {
buf += this.sprof+"</div>";
} else {
buf += "&nbsp;-&nbsp;</div>";
}
buf += "</a></td></tr></table>";
this.expctrl.labelstr=buf;
return this.expctrl.show(null, !this.containsChildProfile);
}
this.showNew = function(toShow)
{
var buf = "";
buf += "<table width=100% class='datatable'>";
buf += "<tr align=left><td width='20' height='13'>";
buf += "<img id='"+this.id+"-img' src='/images/closed.gif'";
buf += " width=13 height=13 border=0";
buf += " alt='Expand or Collapse this profile'";
buf += " onClick=\""+this.evt.name+".proflist.expProfile(this, '"+this.id+"',"+!toShow+"); return false;\"";
buf += " onkeypress=\""+this.evt.name+".proflist.expProfile(this, '"+this.id+"',"+!toShow+"); return false;\"";
buf += ">";
buf += "</td>";
buf += "<td width=35%><h3>" + this.ptype + " Profile</h3></td>"
buf +=    "<td width=15%>"+sprof+"</td>";
buf +=    "<td width=25%><select name='"+this.ptype + "' onChange=\""+this.evt.name+".proflist.newProfile(this); return false;\"";
if (this.multiple)
buf += "MULTIPLE";
buf += ">";
if (this.isopt) {
buf += "<option value=''>N/A</option>";
}
for (var i=0; i<this.plist.length; i++)
{
buf +=       "<option value='"+this.plist[i]+"'";
if (this.plist[i]==sprof)
buf += " SELECTED";
if (this.plist[i]=="default")
buf += ">inherited from group</option>";
else
buf +=       ">"+this.plist[i]+"</option>";
}
buf +=       "<option value='--NEW--'>--NEW--</option>";
buf +=    "</select></td><td align=right>&nbsp;</td>";
buf += "</tr>";
buf += "</table>";
buf += "<div id="+this.id+" style='display:none'></div>";
return buf;
}
this.validate = function ()
{
var ctrls = this.ctrls;
if (ctrls == null)
return true;
for (var j=0; j<ctrls.length; j++)
{
if(ctrls[j].feature != null && !WebUtil.isLicenseKeysInstalled(ctrls[j].feature, true)) {
continue;
}
if (!ctrls[j].validate()) {
return false;
}
}
if(!this.groupConditionCheck()){
return false;
}
return true;
}
this.groupConditionCheck=function()
{
var ctrls = this.ctrls;
if (ctrls == null) {
return true;
}
for ( var propertyName in ctrls) {
if((ctrls[propertyName].ctype=='aggregate_rtls')||(ctrls[propertyName].ctype == "aggregate_as_rtls")) {
var propLabel=ctrls[propertyName].label;
var propName = ctrls[propertyName].name;
var aggObjs = ctrls[propertyName].aggobj;
var nonEmptyElems = new Object();
var emptyElems = new Object();
var elemExist = false;
for ( var propName in aggObjs) {
if(propName=="includeUnassocSta")
continue;
if (document.getElementsByName(aggObjs[propName].name)[0]) {
elemExist = true;
if (document.getElementsByName(aggObjs[propName].name)[0].value == "") {
emptyElems[aggObjs[propName].name] = aggObjs[propName].basename;
} else {
nonEmptyElems[aggObjs[propName].name] = aggObjs[propName].basename;
}
}
}
if (elemExist && Object.keys != undefined) {
if (!((Object.keys(aggObjs).length-1) == Object.keys(emptyElems).length
|| (Object.keys(aggObjs).length-1) == Object.keys(nonEmptyElems).length)) {
var errElms = new Array();
var errElmsId = new Array();
var propKeyCount = 0;
for ( var propKey in emptyElems) {
errElms.push(emptyElems[propKey]);
errElmsId.push(propKey);
}
var groupNameAddtion="";
if(propLabel){
groupNameAddtion=" in "+propLabel;
}
alert(errElms.join(",") + " cannot be empty"+groupNameAddtion);
document.getElementsByName(errElmsId[0])[0].select();
return false;
}
}
} else if (ctrls[propertyName].ctype == 'aggregate_rad_vlan_ipv6_type'||ctrls[propertyName].ctype == 'aggregate_svr_vlan_ipv6_type') {
var sourceIntfVlanId = "";
var sourceIntfIpv6addr = "";
var sourceIntfVlanidElem;
var aggObjs = ctrls[propertyName].aggobj;
if(document.getElementsByName(aggObjs["vlanid"].name)[0]){
for (var key in aggObjs) {
if (key == "vlanid") {
sourceIntfVlanId = document.getElementsByName(aggObjs[key].name)[0].value;
sourceIntfVlanidElem=document.getElementsByName(aggObjs[key].name)[0];
}
if (key == "ipv6addr") {
sourceIntfIpv6addr = document.getElementsByName(aggObjs[key].name)[0].value;
}
}
if (sourceIntfVlanId == "" && sourceIntfIpv6addr != "" && sourceIntfIpv6addr !="::" ) {
alert("Source Interface vlanid cannot be empty");
sourceIntfVlanidElem.select();
return false;
}
}
} else if (ctrls[propertyName].ctype == 'aggregate_user_idle_tmo_t') {
var aggObjs = ctrls[propertyName].aggobj;
var resetName = ctrls[propertyName].name + 'reset';
if (document.getElementsByName(resetName)[0]) {
var idleTimeEnabled = document.getElementsByName(resetName)[0].checked;
var minutes = "";
var seconds = "";
var secOld = "";
for (key in aggObjs) {
if (key == "seconds") {
if (idleTimeEnabled)
seconds = document.getElementsByName(aggObjs[key].name)[0].value;
secOld = aggObjs[key].oval;
}
}
var validUserTimeout = true;
if (idleTimeEnabled && seconds == "") {
validUserTimeout = false;
alert("Please enter seconds for user idle timeout.Valid range is 0-15300 seconds in multiples of 30 seconds")
document.getElementsByName(aggObjs["seconds"].name)[0].select();
return false;
} else if (idleTimeEnabled && (secOld != seconds)) {
if ((seconds<0) || (seconds> 15300))
validUserTimeout = false;
else if (seconds % 30 != 0)
validUserTimeout = false;
else if(!WebUtil.isIntegerValue(seconds))
validUserTimeout = false;
}
if (!validUserTimeout) {
alert("User idle timeout valid range is 0-15300 seconds in multiples of 30 seconds");
document.getElementsByName(aggObjs["seconds"].name)[0].select();
return false;
}
}
}
}
return true;
}
this.saveparm = function ()
{
var ctrls = this.ctrls;
if (ctrls != null && this.formatter==null)
{
if (!this.validate())
throw "validate failure";
for (var j=0; j<ctrls.length; j++)
{
ctrls[j].saveparm();
}
}
}
this.buildCommands = function (forDisplay, forCheck)
{
this.reprov=false;
var cmd = "";
var cmdlist = new Array();
var sprof =this.sprof;
if (forCheck)
sprof =this.nsprof;
if ((this.cls=="base" || this.cls=="single") && !forCheck) {
if (this.parent.cls != "type" && this.parent.cls != "mult" ) {
var vm = document.getElementsByName(this.id+"-sel")[0];
if (!vm) {
return cmdlist;
}
sprof = vm.options[vm.selectedIndex].value;
}
if (this.saveAsMode || sprof == "--NEW--" || this.plist==null) {
vm = getInputElement(this.id+"-new");
if (vm!=null) {
sprof = vm.value;
if (sprof.length==0) {
alert("Please enter a valid profile name");
vm.select();
return cmdlist;
}
var trimstr = JsspCore.trim(sprof);
if (trimstr==null || trimstr.length!=sprof.length) {
alert( "Profile name cannot start or end with whitespace");
vm.select();
return cmdlist;
}
if (this.plist!=null) {
for (var i=0; i<this.plist.length; i++) {
if (sprof == this.plist[i]) {
alert("Profile '"+ sprof + "' already exists");
vm.select();
return cmdlist;
}
}
} else {
pfs = this.parent.children.getArray();
for (var i=0; i<pfs.length; i++) {
if (sprof == pfs[i].sprof) {
alert("Profile '"+ sprof + "' already exists");
vm.select();
return cmdlist;
}
}
}
this.fromNew=true;
}
}
}
var ctrls = this.ctrls;
var isExpanded = (this.expctrl.detailstate == 1);
if (ctrls != null )
{
if (this.formatter==null) {
if (!this.validate()) {
throw "validate failure";
}
var ncmds = new Array(this.cmd + " \"" + sprof + "\"");
var pcmdlist = new Array();
for (var j=0; j<ctrls.length; j++)
{
var cmd = ctrls[j].buildCommands(this.id, forDisplay, isExpanded, this.saveAsMode);
if (this.cls=="single" && ctrls[j].ctype=="profile" && ctrls[j].val.expctrl.detailstate == 0) {
vm=document.getElementsByName(ctrls[j].val.id+"-sel")[0];
vm1 = getInputElement(ctrls[j].val.id+"-new");
if (vm && !vm1) {
if (vm.value != ctrls[j].val.sprof) {
cmd = new Array(ctrls[j].val.acmd + " \"" + vm.value + "\"");
}
}
}
if (cmd != null && cmd.length>0)
{
for (var i=0; i<cmd.length; i++) {
if (forDisplay)
cmd[i] = "&nbsp;&nbsp;" + cmd[i];
else
cmd[i] = ncmds+" "+ cmd[i];
}
if (this.execOrder) {
if (!pcmdlist[ctrls[j].prior]) {
pcmdlist[ctrls[j].prior] = new Array();
}
if (cmd.join(" ").search(/no wpa-hexkey/i) != -1) {
var curCtrlPrior = parseFloat(ctrls[j].prior);
if (!pcmdlist[curCtrlPrior + 1]) {
pcmdlist[curCtrlPrior + 1] = new Array();
}
pcmdlist[curCtrlPrior + 1] = pcmdlist[curCtrlPrior + 1].concat(cmd);
} else {
pcmdlist[ctrls[j].prior] = pcmdlist[ctrls[j].prior].concat(cmd);
}
} else {
pcmdlist=pcmdlist.concat(cmd);
}
}
}
if (pcmdlist.length>0 ) {
if (this.execOrder) {
ordercmdlist = new Array();
for (var i=0; i<pcmdlist.length; i++) {
if (pcmdlist[i]!=null) {
ordercmdlist=ordercmdlist.concat(pcmdlist[i]);
}
}
cmdlist = cmdlist.concat(ncmds.concat(ordercmdlist));
} else {
cmdlist = cmdlist.concat(ncmds.concat(pcmdlist));
}
} else if (this.fromNew) {
cmdlist = cmdlist.concat(ncmds);
}
} else {
var ncmds = new Array(this.cmd + " \"" + sprof + "\"");
var pcmdlist = new Array();
if (this.formatter.evtHandler!=null && isExpanded) {
var cmd = this.formatter.buildCommands(this.saveAsMode,this);
if ((cmd != null && cmd.length > 0) || this.fromNew) {
for (var i=0; i<cmd.length; i++) {
if (forDisplay)
cmd[i] = "&nbsp;&nbsp;" + cmd[i];
else
cmd[i] = ncmds+" "+ cmd[i];
}
pcmdlist = pcmdlist.concat(cmd);
}
}
if (pcmdlist.length>0 ) {
cmdlist = cmdlist.concat(ncmds.concat(pcmdlist));
} else if (this.fromNew) {
cmdlist = cmdlist.concat(ncmds);
}
}
}
var pcmdlist = new Array();
var noflag = false;
if (this.noparent)
this.nsprof = sprof;
if (this.cls=="base" && this.sprof != sprof && !forCheck && !this.noparent && this.plist!=null) {
var cmd = "";
if (sprof == "")
{
cmd = "no " + this.acmd;
noflag=true;
} else {
cmd = this.acmd + " \"" + sprof + "\"";
}
psprof = this.parent.sprof;
vm=document.getElementsByName(this.parent.id+"-sel")[0];
if (vm)
psprof = vm.options[vm.selectedIndex].value;
if (psprof == "--NEW--") {
psprof = getInputElement(this.parent.id+"-new").value;
}
if (this.parent.cls == "stype" || this.parent.cls == "type")
ncmds = new Array(this.parent.cmd);
else
ncmds = new Array(this.parent.cmd + " \"" + psprof+"\"");
if (cmd != null)
{
if (forDisplay)
cmd = "&nbsp;&nbsp;" + cmd;
else
cmd = ncmds+" "+ cmd;
pcmdlist.push(cmd);
}
if (pcmdlist.length>0 ) {
cmdlist = cmdlist.concat(ncmds.concat(pcmdlist));
}
}
if (cmdlist.length>0 && this.acmd=="provisioning-profile" && !noflag) {
var ncmd = this.cmd + " \"" + sprof + "\"";
var cmd = "reprovision";
if (forDisplay) {
cmdlist.push(ncmd);
cmd = "&nbsp;&nbsp;" + cmd;
} else
cmd = ncmd+" "+ cmd;
cmdlist.push(cmd);
}
if (cmdlist.length > 2) {
if (cmdlist[0].indexOf("aaa authentication-server radius") != -1) {
var ipv6Cmd = "";
for ( var cmdIndx = 1; cmdIndx < cmdlist.length; cmdIndx++) {
if (cmdlist[cmdIndx].indexOf("enable-ipv6") != -1) {
ipv6Cmd = cmdlist[cmdIndx];
cmdlist.splice(cmdIndx, 1);
cmdlist.splice(1, 0, ipv6Cmd);
break;
}
}
}
}
if (cmdlist.length > 2) {
if ((cmdlist[0].indexOf("rf dot11a-radio-profile") != -1)
||(cmdlist[0].indexOf("wlan ht-ssid-profile") != -1)) {
var htIdx=-1;
var vhtIdx=-1;
for ( var cmdIndx = 1; cmdIndx < cmdlist.length; cmdIndx++) {
if (cmdlist[cmdIndx].indexOf("no high-throughput-enable") != -1)
htIdx=cmdIndx;
else if(cmdlist[cmdIndx].indexOf("no very-high-throughput-enable")!= -1)
vhtIdx=cmdIndx;
}
if(htIdx!=-1 && vhtIdx!=-1){
if(vhtIdx>htIdx){
var swapEle =cmdlist[htIdx];
cmdlist[htIdx] = cmdlist[vhtIdx];
cmdlist[vhtIdx] = swapEle;
}
}
var index40=-1;
var index80=-1;
for ( var cmdIndx = 1; cmdIndx < cmdlist.length; cmdIndx++) {
if (cmdlist[cmdIndx].indexOf("no 40MHz-enable") != -1)
index40=cmdIndx;
else if(cmdlist[cmdIndx].indexOf("no 80MHz-enable")!= -1)
index80=cmdIndx;
}
if(index40!=-1 && index80!=-1){
if(index80>index40){
var swapEle =cmdlist[index40];
cmdlist[index40] = cmdlist[index80];
cmdlist[index80] = swapEle;
}
}
var indexVHT=-1;
var index80=-1;
for ( var cmdIndx = 1; cmdIndx < cmdlist.length; cmdIndx++) {
if (cmdlist[cmdIndx].indexOf("no very-high-throughput-enable") != -1)
indexVHT=cmdIndx;
else if(cmdlist[cmdIndx].indexOf("no 80MHz-enable")!= -1)
index80=cmdIndx;
}
if(indexVHT!=-1 && index80!=-1){
if(index80>indexVHT){
var swapEle =cmdlist[indexVHT];
cmdlist[indexVHT] = cmdlist[index80];
cmdlist[index80] = swapEle;
}
}
var indexHT=-1;
var index40=-1;
for ( var cmdIndx = 1; cmdIndx < cmdlist.length; cmdIndx++) {
if (cmdlist[cmdIndx].indexOf("no high-throughput-enable") != -1)
indexHT=cmdIndx;
else if(cmdlist[cmdIndx].indexOf("no 40MHz-enable")!= -1)
index40=cmdIndx;
}
if(indexHT!=-1 && index40!=-1){
if(index40>indexHT){
var swapEle =cmdlist[indexHT];
cmdlist[indexHT] = cmdlist[index40];
cmdlist[index40] = swapEle;
}
}
}
if (cmdlist[0].indexOf("rf dot11a-radio-profile") != -1){
for ( var cmdIndx = 1; cmdIndx < cmdlist.length-1; cmdIndx++) {
var nextIdx=cmdIndx+1;
if ((cmdlist[cmdIndx].indexOf("csa") != -1)
&&(cmdlist[nextIdx].indexOf("dot11h")!= -1)
&&(cmdlist[cmdIndx].indexOf("no csa")== -1)
&&(cmdlist[nextIdx].indexOf("no dot11h")== -1)){
var removedItems=cmdlist.splice(cmdIndx, 2);
cmdlist.splice(cmdIndx, 0,removedItems[1],removedItems[0]);
break;
}
}
} else if (cmdlist[0].indexOf("rf arm-profile") != -1) {
for ( var cmdIndx = 1; cmdIndx < cmdlist.length - 1; cmdIndx++) {
var nextIdx = cmdIndx + 1;
if (((cmdlist[cmdIndx].indexOf("40MHz-allowed-bands \"g-only\"") != -1)
|| (cmdlist[cmdIndx].indexOf("40MHz-allowed-bands \"None\"")!= -1))
&& (cmdlist[nextIdx].indexOf("no 80MHz-support") != -1)) {
var removedItems = cmdlist.splice(cmdIndx, 2);
cmdlist.splice(cmdIndx, 0, removedItems[1], removedItems[0]);
break;
}
}
}
}
return cmdlist;
}
this.executeCommands = function (id, nocollapse) {
var cmdlist=this.buildCommands();
var failmsg="";
for (var i=0; i<cmdlist.length; i++)
{
var myDoc = WebUtil.execXml (WebUtil.execCommandContextXml + "?" + encodeText(cmdlist[i]));
var dataNode = null;
if(myDoc != null)
dataNode = WebUtil.getResult(myDoc);
if (WebUtil.isError(dataNode))
{
failmsg+="<font color='red'>Error processing command '"+htmltext(cmdlist[i])+"':"+ WebUtil.isError (dataNode)+"</font><br>";
}
}
if (failmsg.length>0) {
res = failmsg;
} else {
res = "<font color='blue'>Configuration Updated Successfully</font><br>";
}
vm=WebUtil.show('result',true);
vm.innerHTML=res;
}
}
function ProfileTypeObject(parent, evt, id, ptype, cmd, acmd, sprof, proffmt, feature, category, isopt, isMaster )
{
this.parent = parent;
this.evt = evt;
this.id = id;
this.ptype = ptype;
this.category = category;
this.params = new Array();
this.cmd = cmd;
this.acmd = acmd;
this.sprof = sprof;
this.formatter = proffmt;
this.multiple = false;
this.detail = null;
if (this.id && this.evt!=null)
this.expctrl = new SplitExpandable(this.id, this.evt.name+".proflist.expProfileMgmt('"+encodeText(this.id)+"')");
this.plist = new Array();
this.ctrls = null;
this.savedProfile = null;
this.copystr = "";
this.paststr = "";
this.feature = feature;
this.cls = "type";
this.lastpname = "";
this.isDisabled = false;
this.children = new ProfileCollection();
this.isopt = isopt;
this.MODE_GROUP = 0;
this.MODE_OVERRIDE = 1;
if (category!=null) {
var key = null;
for (key in category) {
var nkey=null;
for (nkey in category[key]) {
this.params[nkey]=category[key][nkey];
}
}
}
this.showDetail = function(pname, vm, showDefault)
{
if (pname) {
var buf = "<table width=100%>";
var nprof = new ProfileObject(this, this.evt, this.id+pname, this.ptype, this.cmd, this.acmd, pname, this.formatter, this.feature, this.category, this.isopt, true);
nprof.containsChildProfile = this.containsChildProfile;
nprof.noedit = this.noedit;
nprof.nonew = this.nonew;
this.children.add(nprof);
this.evt.proflist.add(nprof);
nprof.getData();
nprof.plist=null;
buf += "<tr><td width=20></td>";
buf += "<td>"+nprof.showDetail(pname,false)+"</td>";
buf += "</tr>";
buf += "</table>";
} else {
this.getData();
this.children.clear();
allProfileReference.command = "show reference "+this.cmd;
var buf = "<table width=100%>";
var buf2 ="<table width=100%><tr><td>";
buf2 += "<div class='staticheader'><h3>"+this.ptype+"<h3></div>";
buf2 += "<table class='datatable zebrastrip' border=1 width=100%>";
buf2 += "<tr><th>Instance</th>";
if(this.id=="server_group_prof")
buf2+="<th>Servers out of Service</th>";
buf2 +="<th>Actions</th>";
if(this.id=="server_group_prof"){
var xDoc = WebUtil.execXml("/screens/cmnutil/execCommandReturnResult.xml?show aaa server-group summary ");
if (xDoc != null){
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode)){
alert ("Error executing commands: show aaa server-group summary \n"+WebUtil.isError (dataNode));
return;
}
}
var tbl = WebUtil.parseCliTable(xDoc);
var statuscol;
var servernamecol;
for(var i=0 ; i < tbl[0].th.length; i++){
if(tbl[0].th[i] == "Out-of-service"){
statuscol = i;
}else if (tbl[0].th[i] == "Name")
servernamecol=i;
}
}
for (var j=0; j<this.plist.length; j++) {
nprof = this.evt.proflist.get(this.id+this.plist[j]);
var atime=0;
if (nprof==null)
{
nprof = new ProfileObject(this, this.evt, this.id+this.plist[j], this.ptype, this.cmd, this.acmd, this.plist[j], this.formatter, this.feature, this.category, this.isopt, true);
nprof.plist=null;
nprof.containsChildProfile = this.containsChildProfile;
nprof.noedit = this.noedit;
nprof.nonew = this.nonew;
this.evt.proflist.add(nprof);
}
this.children.add(nprof);
buf += "<tr><td width=20></td>";
buf += "<td>"+nprof.showOne(false,false)+"</td>";
buf += "</tr>";
buf2 += "<tr>";
buf2 += "<td class=profilelabel>";
buf2 += "<a ";
buf2 += "onmouseover=\"this.style.cursor='pointer';this.style.color='#00f';\" onmouseout=\"this.style.color='#000';\" onclick=\""+this.evt.name+".proflist.expProfileMgmt('"+encodeText(nprof.id)+"', true);\" >";
buf2 += "<div>"+htmltext(this.plist[j])+"</div>";
buf2 += "</a></td>";
if(this.id=="server_group_prof"){
for(var k = 0 ; k < tbl[0].rows.length; k++){
if (WebUtil.decodeUiValue(tbl[0].rows[k][servernamecol])== htmltext(this.plist[j])){
buf2 +="<td>"+tbl[0].rows[k][statuscol]+"</td>";
break;
}
}
}
buf2 += "<td align=center>";
if(this.id != "vpn_auth_profile" &&
this.id != "via_web_authentication")
buf2 += "<input class=button type=button value='Show Reference' onClick='allProfileReference.show(\""+encodeText(nprof.sprof)+"\")'>&nbsp;";
if(isMasterEnableString == "" && this.id != "vpn_auth_profile" && this.id != "via_web_authentication")
buf2 += "<input " + isMasterEnableString + " class=button type=button value=Delete onClick='"+this.evt.name+".removeProfile(\""+encodeText(nprof.id)+"\")'>";
buf2 += "</td></tr>";
}
buf += "</table>";
buf2 += "</table>";
buf2 += "</td></tr>";
if(isMasterEnableString == "" && this.id != "vpn_auth_profile" && this.id != "via_web_authentication") {
buf2 += "<tr><td>";
buf2 += "<input type=text name='"+this.id+"-new' value=''>";
buf2 += "&nbsp;<input " + isMasterEnableString + " type=button class=button value='Add' onclick='eval("+this.evt.name+".addProfileType(\""+encodeText(this.id)+"\"))'>";
buf2 += "</td></tr>";
}
buf2 += "</table>";
var avm=document.getElementById("applyArea");
var abtn=document.getElementsByName(WebUtil.applyBtnName)[0];
if (avm && abtn) {
avm.innerHTML = "<div id='result'></div>";
avm.style.display = "";
}
}
if (vm) {
vm.expand(buf2,buf);
}
else {
return buf;
}
for (key in expandedplist) {
var expanded = expandedplist[key];
if (expanded && expanded.id == this.id) {
expanded.expandProfile(true);
}
}
}
this.showTree = function(pname, vm, showDefault)
{
if (pname) {
var buf = "<table width=100%>";
var nprof = new ProfileObject(this, this.evt, this.id+pname, this.ptype, this.cmd, this.acmd, pname, this.formatter, this.feature, this.category, this.isopt, true);
nprof.containsChildProfile = this.containsChildProfile;
nprof.noedit = this.noedit;
nprof.nonew = this.nonew;
this.children.add(nprof);
this.evt.proflist.add(nprof);
nprof.getData();
nprof.plist=null;
buf += "<tr><td width=20></td>";
buf += "<td>"+nprof.showDetail(pname,false)+"</td>";
buf += "</tr>";
buf += "</table>";
} else {
this.getData();
var buf = "<table width=100%>";
for (var j=0; j<this.plist.length; j++) {
var proflist = this.evt.proflist.getArray();
var nprof = null;
for (var i=0; i<proflist.length; i++) {
if (proflist[i].id == (this.id+this.plist[j])) {
nprof = proflist[i];
}
}
if (nprof==null)
{
nprof = new ProfileObject(this, this.evt, this.id+this.plist[j], this.ptype, this.cmd, this.acmd, this.plist[j], this.formatter, this.feature, this.category, this.isopt, true);
nprof.containsChildProfile = this.containsChildProfile;
nprof.noedit = this.noedit;
nprof.nonew = this.nonew;
nprof.plist=null;
this.evt.proflist.add(nprof);
}
this.children.add(nprof);
buf += "<tr><td width=20></td>";
buf += "<td>"+nprof.showOne(false,false)+"</td>";
buf += "</tr>";
}
buf += "</table>";
}
if (vm) {
vm.state = 1;
vm.update(null, buf, true, false);
}
else {
return buf;
}
}
this.expandProfile = function (treeOnly) {
vm = this.expctrl;
if (treeOnly) {
this.showTree(null, vm, (sprof=="--NEW--"));
} else {
this.showDetail(null, vm, (sprof=="--NEW--"));
}
}
this.collapseProfile = function () {
try {
this.saveparm();
this.expctrl.collapse();
} catch(e) {
}
}
this.showProfile = function(id) {
return this.show(true);
}
this.showNewProfile = function () {
var vm = document.getElementById(this.id+"-ccol");
var buf="<input type=text name='"+this.id+"-new' value=''>";
buf += "&nbsp;<input " + isMasterEnableString + " type=button class=button value='Add' onclick='eval("+this.evt.name+".addProfile(\""+this.id+"\"))'>";
vm.innerHTML = buf;
}
this.hideNewProfile = function (vm) {
var vm = document.getElementById(this.id+"-ccol");
var buf = "<input " + isMasterEnableString + " type=button class=button value=New onclick='"
+this.evt.name+".showNew(\""+this.id+"\")'>";
vm.innerHTML = buf;
}
this.show = function(toShowNew, noimg) {
var buf = "";
var label = truncateProfileDisplay(this.ptype);
buf += "<table width=100%><tr>";
buf += "<td align=left class=profilelabel";
buf += " style='border-bottom:0px;border:0;font-size:10px;'";
buf += " width=75%>";
if (noimg) {
buf += "&nbsp;&nbsp;";
} else {
buf += "<a id='"+htmltext(this.id)+"-link' ";
buf += " onmouseover=\"this.style.cursor='pointer';this.style.color='#00f';\" onmouseout=\"this.style.color='#000';\" onclick=\""+this.evt.name+".proflist.expProfileMgmt('"+encodeText(this.id)+"', true);\" >" + label + "</a></td>"
}
buf += "<td align=left valign=bottom class=profilelabel";
buf += " style='border-bottom:0px;border:0;font-size:10px;' ";
buf += " width=25%>&nbsp;</td>";
buf += "</tr></table>";
this.expctrl.labelstr=buf;
return this.expctrl.show();
}
this.buildCommands = function (forDisplay)
{
var cmd = "";
var cmdlist = new Array();
return cmdlist;
}
this.onUnload = function () {
var abtn=document.getElementById("applyArea");
if (abtn) {
abtn.innerHTML = ProfileMgr.getApplyBar();
abtn.style.display = "";
}
}
}
ProfileTypeObject.prototype = new ProfileObject;
function SingleProfileTypeObject(parent, evt, id, ptype, cmd, acmd, sprof, proffmt, feature, category, isopt, isMaster )
{
this.parent = parent;
this.evt = evt;
this.id = id;
this.ptype = ptype;
this.category = category;
this.params = new Array();
this.cmd = cmd;
this.acmd = acmd;
this.sprof = sprof;
this.formatter = proffmt;
this.multiple = false;
this.detail = new ProfileDetail(parent, id);
if (this.id)
this.expctrl = new SplitExpandable(this.id, this.evt.name+".proflist.expProfileMgmt('"+encodeText(this.id)+"')");
this.plist = new Array();
this.ctrls = null;
this.savedProfile = null;
this.copystr = "";
this.paststr = "";
this.feature = feature;
this.cls = "stype";
this.lastpname = "";
this.isDisabled = false;
this.children = new ProfileCollection();
this.isopt = isopt;
this.MODE_GROUP = 0;
this.MODE_OVERRIDE = 1;
if (category!=null) {
var key=null;
for (key in category) {
var nkey=null;
for (nkey in category[key]) {
this.params[nkey]=category[key][nkey];
}
}
}
this.getData= function(pname, noEvent) {
if (noEvent)
this.sprof=pname;
var cmd="show " + this.cmd;
var myDoc = WebUtil.execXml(WebUtil.execCommandContextXml + "?" + encodeText(cmd));
var dataNode = null;
if (myDoc != null)
dataNode = WebUtil.getResult(myDoc);
if (dataNode==null || WebUtil.isError(dataNode))
{
alert("Error in getting '" + cmd + "' data: " + WebUtil.isError(dataNode));
return ;
}
var tableNode = dataNode.childNodes[0];
if (this.formatter!=null) {
this.ctrls=this.formatter.parseData(dataNode.childNodes, noEvent, false);
} else {
this.ctrls=this.parseProfileDetails(this.parseProfileData(tableNode),noEvent, false);
}
}
this.showDetail = function(vm)
{
var pd = this.detail;
var buf = null;
this.getData(false);
if (this.formatter) {
buf1 = pd.showCustom(this, null, false);
buf = new Array(buf1);
} else {
buf = pd.showSplit(this, null, false, this.isDisabled);
}
if (vm) {
vm.expand(buf[0], buf[1]);
} else {
return buf[0];
}
var rvm = WebUtil.show("result",true);
ModifyHTML(this.ptype, this);
rvm.innerHTML = "";
}
this.expandProfile = function () {
if (this.cmd==null || this.cmd=="")
return;
this.expctrl.expand();
vm = this.expctrl;
this.showDetail(vm);
}
this.collapseProfile = function () {
try {
this.saveparm();
this.expctrl.collapse();
} catch(e) {
}
}
this.showProfile = function(id) {
return this.show(true);
}
this.show = function(toShowNew) {
var buf = "";
var label = this.ptype;
buf += "<table width=100%><tr>";
buf += "<td align=left class=profilelabel";
buf += " style='border-bottom:0px;border:0;font-size:10px;'";
buf += " width=75%>";
buf += "<a id='"+htmltext(this.id)+"-link' ";
buf += " onmouseover=\"this.style.cursor='pointer';this.style.color='#00f';\" onmouseout=\"this.style.color='#000';\" onclick=\""+this.evt.name+".proflist.expProfileMgmt('"+encodeText(this.id)+"', true);\" >" +truncateProfileDisplay(this.ptype) + "</a></td>"
buf += "<td align=left valign=bottom class=profilelabel";
buf += " style='border-bottom:0px;border:0;font-size:10px;' ";
buf += " width=25%>&nbsp;</td>";
buf += "</tr></table>";
this.expctrl.labelstr=buf;
return this.expctrl.show();
}
this.buildCommands = function (forDisplay)
{
var cmd = "";
var cmdlist = new Array();
var sprof =this.sprof;
var ctrls = this.ctrls;
var isExpanded = (this.expctrl.state == 1);
if (ctrls != null && this.formatter==null)
{
if (!this.validate())
throw "validate failure";
var ncmds = new Array(this.cmd);
var pcmdlist = new Array();
for (var j=0; j<ctrls.length; j++)
{
var cmd = ctrls[j].buildCommands(this.id, forDisplay, isExpanded);
if (cmd != null)
{
for (var i=0; i<cmd.length; i++) {
if (forDisplay)
cmd[i] = "&nbsp;&nbsp;" + cmd[i];
else
cmd[i] = ncmds+" "+ cmd[i];
}
pcmdlist=pcmdlist.concat(cmd);
}
}
if (pcmdlist.length>0 ) {
cmdlist = ncmds.concat(pcmdlist);
}
}
return cmdlist;
}
}
SingleProfileTypeObject.prototype = new ProfileObject;
function MultProfileObject(parent, evt, id, ptype, cmd, acmd, sprof, proffmt, feature, category, isopt, isMaster )
{
this.init = function(parent, evt, id, ptype, cmd, acmd, sprof, proffmt, feature, category, isopt, isMaster ) {
this.parent = parent;
this.evt = evt;
this.id = id;
this.ptype = ptype;
this.params = new Array();
this.cmd = cmd;
this.acmd = acmd;
this.sprof = sprof;
this.formatter = proffmt;
this.multiple = false;
this.detail = new ProfileDetail(parent, id);
if (this.id)
this.expctrl = new SplitExpandable(this.id, this.evt.name+".proflist.expProfile('"+encodeText(this.id)+"')");
this.plist = null;
this.ctrls = null;
this.savedProfile = null;
this.copystr = "";
this.paststr = "";
this.feature = feature;
this.cls = "mult";
this.children = new ProfileCollection();
this.ochildren = new ProfileCollection();
this.ochildrenname = new Array();
this.isDisabled = false;
this.isopt = isopt;
for (key in category) {
for (nkey in category[key]) {
this.params[nkey]=category[key][nkey];
}
}
}
this.init(parent, evt, id, ptype, cmd, acmd, sprof, proffmt, feature, category, isopt, isMaster );
this.showChildEntries = function () {
var buffer="";
vaplist=this.children.getArray();
if (vaplist.length==0) {
buffer += "&nbsp;&nbsp;none available";
} else {
buffer += "<table class='zebrastrip' border=1 cellspacing=0 cellpadding=0 width=100%>";
buffer += vaplist[0].showTableHeader();
for (var i=0; i<vaplist.length; i++) {
buffer += vaplist[i].showTable();
}
buffer += "</table>";
}
return buffer;
}
this.showContainer = function(isDisabled)
{
var buf = "";
if (!isDisabled) {
buf += "<td align=left width=20%><h3>Add a profile</h3></td>"
buf += "<td width=40% valign=bottom align=left><select name='"+this.id + "-sel' onChange=\""+this.evt.name+".proflist.selectProfile(this, '"+this.id+"'); return false;\"";
buf += ">";
if (this.mode !=null && this.mode == ProfileObject.MODE_OVERIDE)
buf += "<option value='' >------</option>";
for (var i=0; i<this.plist.length; i++)
{
if (this.children.get(id+this.plist[i])) {
continue;
}
buf +=       "<option value=\""+htmltext(this.plist[i])+"\"";
if (this.plist[i]==this.sprof)
buf += " SELECTED";
buf +=       ">"+htmltext(this.plist[i])+"</option>";
}
buf +=       "<option value='--NEW--'>--NEW--</option>";
buf +=    "</select>";
buf += "</td>";
buf += "<td align=left><div id='"+this.id+"-addnew'>";
if(this.id == "ap_namemesh_domain_prof" ||
this.id == "ap_groupmesh_domain_prof") {
buf += "<td nowrap>using priority</td>";
buf += "<td><select name='priority-new'>";
var vlist_cont = this.children.getArray();
var vlist = new Array();
for(var l=0; l<vlist_cont.length; l++) {
if(!vlist[vlist_cont[l].priority])
vlist[vlist_cont[l].priority] = vlist_cont[l].priority;
}
for(var i=1; i<17; i++) {
if(vlist && vlist[i] == i) continue;
buf += "<option value='"+i+"'>"+i+"</option>";
}
buf += "</select></td>";
}
buf += "</div></td>";
buf += "<td align=left><input " + isMasterEnableString + " class=button type=button value='Add' onclick='"+this.evt.name+".addProfile(\""+this.ptype+"\",\""+encodeText(this.id)+"\")'></td>";
buf += "</td>";
}
var displaystr = "";
displaystr+="<div class='mpheader'><h3>"+this.ptype+"s</h3></div>";
displaystr+="<div class='spborder' id='"+htmltext(this.id)+"-list'>";
displaystr+=this.showChildEntries();
displaystr+="</div>";
displaystr+="<div class='mplayer' align='left'>";
displaystr+="<table><tr>"+buf+"</tr></table>";
displaystr+="</div>";
return displaystr;
}
this.showChildNodes = function (noIndent) {
var displaystr = "";
displaystr += "<table cellspacing=0 cellpadding=0 width=100%><tr>";
if (!noIndent)
displaystr += "<td style='border-bottom:0px;border:0;font-size:10px;' width=4></td>";
displaystr += "<td style='border-bottom:0px;border:0;font-size:10px;'>";
vaplist=this.children.getArray();
if (vaplist.length>0) {
for (var i=0; i<vaplist.length; i++) {
displaystr += vaplist[i].show();
}
}
displaystr += "</td></tr></table>";
return displaystr;
}
this.show = function(toShowNew, mode)
{
var buf = "";
buf += "<table width=100% cellspacing=0 cellpadding=0><tr>";
buf += "<td align=left class=profilelabel";
buf += " style='border-bottom:0px;border:0;font-size:10px;'";
buf += " width=75%>";
buf += "<a id='"+htmltext(this.id)+"-link' ";
buf += " onmouseover=\"this.style.cursor='pointer';this.style.color='#00f';\" onmouseout=\"this.style.color='#000';\" onclick=\""+this.evt.name+".proflist.expProfile('"+encodeText(this.id)+"', true);\" >" + truncateProfileDisplay(this.ptype) + "</a></td>"
buf += "<td align=left valign=bottom class=profilelabel";
buf += " style='border-bottom:0px;border:0;font-size:10px;' ";
buf += " width=25%>&nbsp;";
buf += "</td></tr></table>";
this.expctrl.labelstr=buf;
return this.expctrl.show();
}
this.showOverride = function (toShowNew) {
return this.show(toShowNew, ProfileObject.MODE_OVERRIDE)
}
this.expandProfile = function(treeOnly) {
vm = this.expctrl;
var isDisabled = (this.noedit && this.parent && this.parent.noedit);
var buf0 = this.showContainer(isDisabled);
buf1 = this.showChildNodes();
if (treeOnly) {
vm.expandtree(buf1);
} else {
vm.expand(buf0, buf1);
if (!isDisabled){
elt=document.getElementsByName(this.id+"-sel")[0];
this.evt.proflist.selectProfile(elt, this.id);
}
}
}
this.refreshProfileList = function (pname) {
vm = document.getElementsByName(this.id+"-sel")[0];
vm.options.length=0;
selectedIndex=-1;
if (pname) {
this.sprof=pname;
}
for (var i=0; i<this.plist.length; i++)
{
vm.options[vm.options.length]=new Option(this.plist[i],this.plist[i]);
if (this.plist[i]==this.sprof)
selectedIndex=i;
}
vm.options[vm.options.length]=new Option("--NEW--", "--NEW--");
vm.selectedIndex=selectedIndex;
var ccol = document.getElementById(this.id+"-ccol");
if (ccol) {
this.hideNewProfile(ccol);
var vm = document.getElementsByName(this.id+"-saveas")[0];
if (vm)
vm.style.display='block';
}
}
this.buildCommands = function (forDisplay)
{
var evt_mdp = (this.id == "ap_groupmesh_domain_prof" || this.id == "ap_namemesh_domain_prof");
var mdp_patt = "$mesh_mdp$";
var pri_patt = "$priority$";
var cmdlist = new Array();
var vaplist = this.children.getArray();
var sbuf = "";
for (j in this.ochildrenname) {
var found=false;
for (var i=0; i<vaplist.length; i++) {
if (vaplist[i].sprof == this.ochildrenname[j]) {
found=true;
break;
}
}
if (!found) {
var psprof = this.parent.sprof;
var pcmdlist = new Array();
var ncmds = (psprof != null) ? new Array(this.parent.cmd + " \"" + psprof+"\"") : new Array(this.parent.cmd);
var cmd = "";
if(evt_mdp) {
var t_cmd = this.acmd.match(new RegExp(/mesh-domain-profile (.*) priority (.*)/));
cmd = this.acmd.replace(mdp_patt, "\""+this.ochildrenname[j]+"\"");
cmd = cmd.replace(pri_patt, this.ochildren.profileObjArray[this.ochildren.pmap[j]].priority);
cmd = "no "+cmd;
} else {
cmd = "no " + this.acmd + " \"" + this.ochildrenname[j] + "\"";
}
if (forDisplay)
cmd = "&nbsp;&nbsp;" + cmd;
else
cmd = ncmds+" "+ cmd;
pcmdlist.push(cmd);
cmdlist = cmdlist.concat(ncmds.concat(pcmdlist));
}
}
for (var i=0; i<vaplist.length; i++) {
if (!this.ochildrenname[vaplist[i].id] || vaplist[i].saveAsMode){
var psprof = this.parent.sprof;
var pcmdlist = new Array();
var ncmds = (psprof != null) ? new Array(this.parent.cmd + " \"" + psprof+"\"") : new Array(this.parent.cmd);
var cmd = "";
if(evt_mdp) {
var t_cmd = this.acmd.match(new RegExp(/mesh-domain-profile (.*) priority (.*)/));
if(vaplist[i].saveAsMode) {
vm = getInputElement(vaplist[i].id+"-new");
var new_prio = document.getElementsByName("priority-new")[0];
cmd = this.acmd.replace(mdp_patt, "\""+vm.value+"\"");
cmd = cmd.replace(pri_patt, new_prio.value);
} else {
cmd = this.acmd.replace(mdp_patt, "\""+vaplist[i].sprof+"\"");
cmd = cmd.replace(pri_patt, vaplist[i].priority);
}
var xxx = 0;
} else if (vaplist[i].saveAsMode) {
vm = getInputElement(vaplist[i].id+"-new");
cmd = this.acmd + " \"" + vm.value + "\"";
} else {
cmd = this.acmd + " \"" + vaplist[i].sprof + "\"";
}
if (forDisplay)
cmd = "&nbsp;&nbsp;" + cmd;
else
cmd = ncmds+" "+ cmd;
pcmdlist.push(cmd);
cmdlist = cmdlist.concat(ncmds.concat(pcmdlist));
}
var cmds = vaplist[i].buildCommands(forDisplay);
cmdlist=cmds.concat(cmdlist);
}
if (this.formatter!=null) {
}
return cmdlist;
}
}
MultProfileObject.prototype = new ProfileObject;
var multheaders = new Array();
multheaders["Virtual AP"]=new Array("AAA Profile", "SSID Profile", "VLAN", "Forward mode", "Virtual AP enable");
multheaders["SNMP user"]=new Array("User name", "Authentication protocol");
multheaders["SNMP server"]=new Array("IP Address", "SNMP Version", "Community", "UDP Port");
multheaders["Mesh Cluster profile"] = new Array();
function SingleProfileObject(parent, evt, id, ptype, cmd, acmd, sprof, proffmt, feature, params, isopt, isMaster, fromNew )
{
this.parent = parent;
this.evt = evt;
this.id = id;
this.ptype = ptype;
this.params = new Array();
this.cmd = cmd;
this.acmd = acmd;
this.sprof = sprof;
this.formatter = proffmt;
this.multiple = false;
this.detail = new ProfileDetail(parent, id);
if (this.id) {
this.expctrl = new SplitExpandable(this.id, this.evt.name+".proflist.get('"+parent.id+"').children.expProfile('"+encodeText(this.id)+"')");
}
this.plist = null;
this.ctrls = null;
this.savedProfile = null;
this.copystr = "";
this.paststr = "";
this.feature = feature;
this.cls = "single";
this.fromNew = fromNew;
this.lastpname = "";
this.isDisabled = false;
this.isopt = isopt;
parent.children.add(this);
for (var j in params)
{
this.params[j]=params[j].clone(this.id);
if (this.params[j].ctype=="profile")
this.params[j].val=null;
}
this.show = function(toShowNew) {
var buf = "";
buf += "<table width=100% cellspacing=0 cellpadding=0><tr>";
buf += "<td align=left class=profilelabel";
buf += " style='border-bottom:0px;border:0;font-size:10px;'";
buf += " width=75%>";
found=false;
for (i in this.parent.ochildrenname) {
if (this.parent.ochildrenname[i]==this.sprof) {
found=true;
break;
}
}
if (found) {
buf += "<a id='"+htmltext(this.id)+"-link' ";
buf += " onmouseover=\"this.style.cursor='pointer';this.style.color='#00f';\" onmouseout=\"this.style.color='#000';\" onclick=\""+this.evt.name+".proflist.get('"+this.parent.id+"').children.expProfile('"+encodeText(this.id)+"',true);\" >" + htmltext(this.sprof) + "</a></td>"
} else {
buf += htmltext(this.sprof) + "</td>"
}
buf += "<td align=left valign=bottom class=profilelabel";
buf += " style='border-bottom:0px;border:0;font-size:10px;' ";
buf += " width=25%>&nbsp;</td>";
buf += "</tr></table>";
this.expctrl.labelstr=buf;
return this.expctrl.show();
}
this.showTableHeader = function(toShowNew) {
headers = new Array();
if (!this.fromNew) {
this.getData(this.sprof);
}
if (multheaders[this.ptype]!=null) {
for (var j=0; j<multheaders[this.ptype].length; j++) {
headers[headers.length]=multheaders[this.ptype][j];
}
}
var buf = "";
buf += "<tr>";
buf += "<th>Name</th>";
for (var i=0; i<headers.length; i++) {
buf += "<th style='white-space:normal'>"+headers[i]+"</th>";
}
if(this.priority)
buf += "<th>Priority</th>";
buf += "<th>Actions</th>";
buf += "</tr>";
return buf;
}
this.showTable = function(toShowNew) {
var buf = "";
if (!this.fromNew) {
this.getData(this.sprof);
}
buf += "<tr>";
buf += "<td class=profilelabel id='"+htmltext(this.id)+"-link'>";
found=false;
for (i in this.parent.ochildrenname) {
if (this.parent.ochildrenname[i]==this.sprof) {
found=true;
break;
}
}
if (found) {
buf += "<a ";
buf += " onmouseover=\"this.style.cursor='pointer';this.style.color='#00f';\" onmouseout=\"this.style.color='#000';\" onclick=\""+this.evt.name+".proflist.get('"+this.parent.id+"').children.expProfile('"+encodeText(this.id)+"', true);\" >";
buf += "<div>"+htmltext(this.sprof)+"</div>";
buf += "</a></td>";
} else {
buf += htmltext(this.sprof)+"</td>";
}
if (this.fromNew || this.ctrls==null || this.ctrls.length==0) {
if (multheaders[this.ptype]!=null) {
for (var j=0; j<multheaders[this.ptype].length; j++) {
var nprof = this.params[multheaders[this.ptype][j]].val;
if (nprof==null) {
buf += "<td>N/A</td>";
} else {
nprof.getData();
var noNew=null;
if (nprof.ptype=="AAA Profile")
noNew=true;
var sprof = (nprof.lastpname.length>0)?nprof.lastpname:nprof.nsprof;
buf += "<td id="+htmltext(nprof.id)+"-cell>"+nprof.detail.showSelection(nprof, sprof, noNew, true)+"</td>";
var found = false;
for (var i=0; i<this.ctrls.length; i++) {
if (this.ctrls[i].val.id == nprof.id)
found = true;
}
if (!found)
this.ctrls.push(this.params[multheaders[this.ptype][j]]);
}
}
}
if(this.priority)
buf += "<td>"+this.priority+"</td>";
} else {
if (multheaders[this.ptype]!=null) {
for (var j=0; j<multheaders[this.ptype].length; j++) {
for (var i=0; i<this.ctrls.length; i++) {
if (multheaders[this.ptype][j]==this.ctrls[i].label) {
if (this.ctrls[i].ctype=="profile") {
if (this.fromNew==null) {
buf += "<td class=profilelabel id='"+this.ctrls[i].val.id+"-link'>";
buf += "<a ";
buf += " onmouseover=\"this.style.cursor='pointer';this.style.color='#00f';\" onmouseout=\"this.style.color='#000';\" onclick=\""+this.evt.name+".proflist.expProfile('"+encodeText(this.ctrls[i].val.id)+"', true);\" >";
buf += "<div>"+htmltext(this.ctrls[i].val.sprof)+"</div>";
buf += "</a></td>";
} else {
var nprof = this.params[multheaders[this.ptype][j]].val;
if (nprof==null) {
buf += "<td>N/A</td>";
} else {
nprof.getData();
var noNew=null;
if (nprof.ptype=="AAA Profile")
noNew=true;
buf += "<td id="+htmltext(nprof.id)+"-cell>"+nprof.detail.showSelection(nprof, nprof.sprof, noNew, true)+"</td>";
var found = false;
for (var i=0; i<this.ctrls.length; i++) {
if (this.ctrls[i].val.id == nprof.id)
found = true;
}
if (!found)
this.ctrls.push(this.params[multheaders[this.ptype][j]]);
}
}
} else {
buf += "<td>";
if (this.ctrls[i].val.length==0) {
buf += "&nbsp;"
} else {
buf += this.ctrls[i].val;
}
buf += "</td>"
}
}
}
}
if(this.priority)
buf += "<td>"+this.priority+"</td>";
}
}
buf += "<td align=center><input " + isMasterEnableString + " class=button type=button value=Delete onClick='"+this.evt.name+".delProfile(\""+this.ptype+"\",\""+encodeText(this.parent.id)+"\",\""+encodeText(this.id)+"\")'></td>";
buf += "</tr>";
return buf;
}
this.showOverride = function(toShowNew) {
return this.show(toShowNew);
}
}
SingleProfileObject.prototype = new ProfileObject;
function ProfileCollection()
{
this.dlist=new Array();
this.profileObjArray= new Array();
this.pmap=new Array();
this.discardMsg = "Your changes to this profile are not saved. Discard the changes?"
this.expandedProfile = null;
this.cb=null;
this.checkChange=true;
this.size = function() {
return this.profileObjArray.length;
}
this.clear = function () {
this.profileObjArray = new Array();
this.pmap=new Array();
}
this.add = function (elt) {
index = this.profileObjArray.length;
if (this.pmap[elt.id]!=null) {
index = this.pmap[elt.id];
}
this.pmap[elt.id]=index;
this.profileObjArray[index]=elt;
}
this.del = function (id) {
var profile = null;
var len = this.profileObjArray.length;
index = this.pmap[id];
if (index != null) {
profile = this.profileObjArray[index];
for (var i=index; i<len; i++) {
this.profileObjArray[i]=this.profileObjArray[i+1];
}
this.profileObjArray.length=len-1;
this.pmap[id]=null;
for (key in this.pmap) {
if (this.pmap[key]!=null && this.pmap[key]>index) {
this.pmap[key]=this.pmap[key]-1;
}
}
}
return profile;
}
this.delByType = function (ptype) {
var found=false;
var len = this.profileObjArray.length;
var profile = null;
for (var i=0; i<len; i++)
{
if (this.profileObjArray[i].ptype == ptype)
{
found=true;
profile = this.profileObjArray[i];
}
if (found)
this.profileObjArray[i]=this.profileObjArray[i+1];
}
if (found) {
this.profileObjArray.length=len-1;
this.pmap[profile.id]=null;
}
return profile;
}
this.getByType = function (ptype) {
for (var i=0; i<this.profileObjArray.length; i++)
{
if (this.profileObjArray[i].ptype == ptype)
{
return this.profileObjArray[i];
}
}
return null;
}
this.get = function (id) {
index = this.pmap[id];
if (index == null)
return null;
return this.profileObjArray[index];
}
this.getIndex = function (id) {
return this.pmap[id];
}
this.getArray = function () {
return this.profileObjArray;
}
this.refreshProfile = function() {
for (var i=0; i<this.profileObjArray.length; i++)
{
id = this.profileObjArray[i].id;
var vm = document.getElementById(id);
if (!vm || vm.style.display=="none")
continue;
vm = document.getElementsByName(id+"-sel")[0];
sprof = vm.options[vm.selectedIndex].value;
this.profileObjArray[i].getData(sprof);
}
}
this.selectProfile = function(srcElt, id) {
var prof = srcElt.options[srcElt.selectedIndex].value;
var area = document.getElementById(id+"-addnew");
if (prof == "--NEW--") {
if (area) {
area.innerHTML = "<input name='"+id+"-new' type=text/>";
}
} else {
if (area) {
area.innerHTML = "";
}
}
}
this.changeProfile = function(srcElt, id, isTable) {
id = decodeText(id);
var prof = srcElt.options[srcElt.selectedIndex].value;
var showDefault=false;
var profObj = null;
var vm = null;
for (var i=0; i<this.profileObjArray.length; i++)
{
if (this.profileObjArray[i].id == id)
{
profObj = this.profileObjArray[i];
break;
}
}
if (prof == "--NEW--")
{
showDefault=true;
}
if (profObj && !isTable) {
oprof=profObj.nsprof;
if (this.checkChange && lastSelectedProfile!=null) {
var cmds=new Array();
try {
cmds=lastSelectedProfile.buildCommands(true, true);
} catch (e) {
}
if (cmds.length>0) {
if (!confirm(this.discardMsg)) {
for (var i=0; i<srcElt.options.length; i++) {
if (srcElt.options[i].value==oprof) {
srcElt.selectedIndex=i;
break;
}
}
profObj.nsprof=oprof;
return;
}
}
this.revertProfile();
lastSelectedProfile.expctrl.detailstate=0;
lastSelectedProfile.refreshlink();
}
profObj.saveAsMode=false;
vm = profObj.expctrl;
profObj.showDetail(prof, vm, showDefault);
if(id == "mgmt_server_group")
initdragdrop();
profObj.nsprof = prof;
profObj.expctrl.detailstate=1;
profObj.refreshlink();
if (profObj.evt.cls == "APNameProfiler" && profObj.parent.id==ap_name.name) {
pgrpObj = null;
if (profObj.evt.pgrpObj.params[profObj.ptype]) {
pgrpObj = profObj.evt.pgrpObj.params[profObj.ptype].val;
}
if (pgrpObj!=null) {
buf = pgrpObj.sprof+"/";
} else {
buf = "&nbsp;-&nbsp;/";
}
if (prof == "") {
buf += "&nbsp;-&nbsp;";
} else {
buf += prof;
}
profObj.refreshlinktext(buf);
} else {
profObj.refreshlinktext(prof);
}
if (this.checkChange)
lastSelectedProfile=profObj;
} else {
var children = null;
if (profObj==null)
children = this.expandedProfile.children.getArray();
else
children = profObj.parent.parent.children.getArray();
for (var i=0; i<children.length; i++ ){
for (var j=0; j<children[i].ctrls.length; j++) {
if (id == children[i].ctrls[j].name) {
var newprof = children[i].ctrls[j].val;
newprof.evt=winHandler;
vm = newprof.expctrl;
vm.popup=true;
newprof.showDetail(prof, vm, showDefault);
newprof.parent = children[i];
newprof.noparent=isTable;
winHandler.proflist.add(newprof);
break;
}
}
}
}
}
this.copyProfile = function(id) {
for (var i=0; i<this.profileObjArray.length; i++)
{
if (this.profileObjArray[i].id == id)
{
var pname = null;
if (this.profileObjArray[i].parent.cls == 'type'){
pname=this.profileObjArray[i].sprof;
this.profileObjArray[i].parent.savedProfile = pname;
alert("Profile '"+pname+"' is copied into clipboard");
this.profileObjArray[i].parent.expandProfile();
} else {
vm = document.getElementsByName(id+"-sel")[0];
pname=vm.value;
this.profileObjArray[i].savedProfile = pname;
alert("Profile '"+pname+"' is copied into clipboard");
vm = document.getElementById(id+"-dcol");
this.profileObjArray[i].showClipboard(vm);
}
}
}
}
this.pasteProfile = function (pname) {
var newflag=false;
var sname = null;
cmdlist=new Array();
for (var i=0; i<this.profileObjArray.length; i++)
{
if (this.profileObjArray[i].id == pname)
{
if (this.profileObjArray[i].parent.cls == 'type'){
this.profileObjArray[i].savedProfile = this.profileObjArray[i].parent.savedProfile;
sname = this.profileObjArray[i].sprof;
} else {
vm = document.getElementsByName(pname+"-sel")[0];
sname=vm.value;
if (sname == "--NEW--" )
{
vm1 = getInputElement(pname+"-new");
sname = vm1.value;
if (sname.length==0) {
alert("Please enter the new profile name");
vm1.select();
return;
}
newflag=true;
}
}
if (confirm("Are you sure you want to clone '"+this.profileObjArray[i].savedProfile+"' into '"+sname+"'?")) {
ncmd = this.profileObjArray[i].cmd + " \"" + sname + "\"";
cmdlist[cmdlist.length]=ncmd;
cmdlist[cmdlist.length]=ncmd + " clone \"" + this.profileObjArray[i].savedProfile + "\"";
cmdpassed=true;
for (var j=0; j<cmdlist.length; j++) {
cmd = cmdlist[j];
var myDoc = WebUtil.execXml (WebUtil.execCommandContextXml + "?" + encodeText(cmd));
var dataNode = null;
if(myDoc != null)
dataNode = WebUtil.getResult(myDoc);
if (WebUtil.isError(dataNode))
{
cmdpassed=false;
res="<font color='red'>Error processing command '"+htmltext(cmd)+"':"+ WebUtil.isError (dataNode)+"</font><br>";
}
}
if (cmdpassed)
res="<font color='blue'>Profile is cloned successfully</font><br>";
vm=WebUtil.show('result',true);
vm.innerHTML=res;
if (newflag) {
this.profileObjArray[i].getData();
this.profileObjArray[i].refreshProfileList(sname);
}
if (this.profileObjArray[i].parent.cls != 'type'){
this.profileObjArray[i].expandProfile();
}
break;
}
}
}
}
this.expandAll = function (toShow) {
for (var i=0; i<this.profileObjArray.length; i++)
{
var expctrl = this.profileObjArray[i].expctrl;
if (toShow)
{
if (expctrl.state==0)
{
this.profileObjArray[i].expandProfile();
}
} else {
if (expctrl.state==1)
{
this.profileObjArray[i].collapseProfile();
}
}
}
}
this.runExpProfile=function (i, nocollapse) {
var expctrl = this.profileObjArray[i].expctrl;
curprofile = this.profileObjArray[i];
delete gHashbuf["mode"];
if (expctrl.state==0)
{
this.expandedProfile = this.profileObjArray[i];
if (lastSelectedProfile!=null) {
var cmds = new Array();
try {
cmds=lastSelectedProfile.buildCommands(true, false);
} catch(e) {
}
if (cmds.length>0) {
if (!confirm(this.discardMsg)) {
return;
}
this.revertProfile();
}
lastSelectedProfile.expctrl.detailstate=0;
lastSelectedProfile.refreshlink();
if (this.expandedProfile.id != lastSelectedProfile.id)
lastSelectedProfile.onUnload();
if (this.expandedProfile.cls=="single" && lastSelectedProfile.id == this.expandedProfile.parent.id) {
pchildren=this.expandedProfile.parent.children.getArray();
found = false;
for (var j=0; j<pchildren.length; j++) {
if (pchildren[j].id == this.expandedProfile.id){
this.expandedProfile=pchildren[j];
found = true;
break;
}
}
if (!found) {
alert("selected profile no longer exist");
return;
}
}
}
this.expandedProfile.expctrl.detailstate=1;
if (nocollapse) {
this.expandedProfile.refreshlink();
}
lastSelectedProfile=this.expandedProfile;
this.expandedProfile.expandProfile(!nocollapse);
for (key in expandedplist) {
var expanded = expandedplist[key];
if (expanded && expanded.id.match(this.expandedProfile.id) && expanded.id != this.expandedProfile.id
&& expanded.parent != this.expandedProfile.parent) {
expanded.expandProfile(true);
}
}
expandedplist[this.expandedProfile.id]=this.expandedProfile;
} else {
if (!nocollapse) {
if (lastSelectedProfile) {
lastSelectedProfile.expctrl.detailstate=0;
lastSelectedProfile.refreshlink();
}
this.profileObjArray[i].collapseProfile(!nocollapse);
expandedplist[this.profileObjArray[i].id]=null;
} else {
if (lastSelectedProfile!=null) {
var cmds=lastSelectedProfile.buildCommands(true, false);
if (cmds.length>0) {
if (!confirm(this.discardMsg)) {
return;
}
this.revertProfile();
}
lastSelectedProfile.expctrl.detailstate=0;
lastSelectedProfile.refreshlink();
}
this.profileObjArray[i].expctrl.detailstate=1;
this.profileObjArray[i].refreshlink();
lastSelectedProfile=this.profileObjArray[i];
lastSelectedProfile.onUnload();
this.profileObjArray[i].expandProfile();
for (key in expandedplist) {
var expanded = expandedplist[key];
if (expanded && expanded.id.match(this.profileObjArray[i].id) && expanded.id != this.profileObjArray[i].id
&& expanded.parent != this.profileObjArray[i].parent) {
expanded.expandProfile(true);
}
}
expandedplist[this.profileObjArray[i].id]=this.profileObjArray[i];
}
}
(document.getElementById('t1'))?initT1Tbl():"";
(document.getElementById('t2'))?initT2Tbl():"";
return;
}
this.expProfile = function (id, nocollapse) {
profArrTest = [];
id = decodeText(id);
if (this.cb) {
this.cb()
}
for (var i=0; i<this.profileObjArray.length; i++)
{
if (WebUtil.decodeUiValue(this.profileObjArray[i].id) == id)
{
var vm = document.getElementById(id+"-img");
if (vm) {
vm.src="/images/busy.gif";
}
globalEventObj=this;
setTimeout("globalEventObj.runExpProfile("+i+","+nocollapse+")", 1000);
}
}
}
this.expandAllMgmt = function (toShow) {
for (var i=0; i<this.profileObjArray.length; i++)
{
var expctrl = this.profileObjArray[i].expctrl;
if (toShow)
{
if (expctrl.state==0)
{
this.profileObjArray[i].expandProfile();
}
} else {
if (expctrl.state==1)
{
this.profileObjArray[i].collapseProfile();
}
}
}
}
this.revertProfile = function () {
if (lastSelectedProfile.cls=="mult") {
lastSelectedProfile.children=new ProfileCollection();
if (this.expandedProfile.cls=="single" && this.expandedProfile.parent.id == lastSelectedProfile.id) {
ochildren = lastSelectedProfile.ochildren.getArray();
for (var i=0; i<ochildren.length; i++) {
lastSelectedProfile.children.add(ochildren[i]);
}
}
lastSelectedProfile.ochildrenname=new Array();
pprof = lastSelectedProfile.parent;
pprof.getData(pprof.sprof, false, false);
lastSelectedProfile.collapseProfile();
lastSelectedProfile.expandProfile();
} else {
evt = lastSelectedProfile.evt;
if (evt.cls == "APNameProfiler" && lastSelectedProfile.parent.id == ap_name.name) {
pgrpObj = null;
if (lastSelectedProfile.evt.pgrpObj.params[lastSelectedProfile.ptype]) {
pgrpObj=lastSelectedProfile.evt.pgrpObj.params[lastSelectedProfile.ptype].val;
}
buf="";
if (pgrpObj!=null) {
if (lastSelectedProfile.sprof=="")
buf = pgrpObj.sprof+"/&nbsp;-&nbsp;";
else
buf = pgrpObj.sprof+"/"+lastSelectedProfile.sprof;
} else {
if (lastSelectedProfile.sprof=="")
buf = "&nbsp;-&nbsp/&nbsp;-&nbsp;";
else
buf = "&nbsp;-&nbsp/"+lastSelectedProfile.sprof;
}
lastSelectedProfile.refreshlinktext(buf);
} else {
lastSelectedProfile.refreshlinktext(lastSelectedProfile.sprof);
}
}
}
this.expProfileMgmt = function (id, nocollapse) {
id = decodeText(id);
if (this.cb) {
this.cb()
}
for (var i=0; i<this.profileObjArray.length; i++)
{
if (WebUtil.decodeUiValue(this.profileObjArray[i].id) == id)
{
if (this.profileObjArray[i].expctrl.state==0)
{
this.expandedProfile = this.profileObjArray[i];
evt = this.profileObjArray[i].evt;
id = this.profileObjArray[i].id;
if (evt.custDisplayStr && evt.custDisplayStr[id]) {
if (lastSelectedProfile!=null) {
var cmds=new Array();
try {
lastSelectedProfile.buildCommands(true, false);
} catch(e) {}
if (cmds.length>0) {
if (!confirm(this.discardMsg)) {
return;
}
}
this.revertProfile();
lastSelectedProfile.expctrl.detailstate=0;
if (id != lastSelectedProfile.id)
lastSelectedProfile.onUnload();
lastSelectedProfile.refreshlink();
}
mplist = evt.mplist;
var mpfound = false;
for (var j=0; j<mplist.length; j++) {
if (this.profileObjArray[i].id == mplist[j].id){
mpfound = true;
break;
}
}
if (mpfound) {
eval(evt.custDisplayStr[this.profileObjArray[i].id]);
this.profileObjArray[i].expandProfile(true);
lastSelectedProfile = this.profileObjArray[i];
lastSelectedProfile.expctrl.detailstate=1;
}
} else {
curprofile = this.profileObjArray[i];
if (lastSelectedProfile!=null) {
var cmds=new Array();
try {
cmds=lastSelectedProfile.buildCommands(true, false);
} catch(e) {}
if (cmds.length>0) {
if (!confirm(this.discardMsg)) {
return;
}
}
this.revertProfile();
lastSelectedProfile.expctrl.detailstate=0;
if (id != lastSelectedProfile.id)
lastSelectedProfile.onUnload();
lastSelectedProfile.refreshlink();
}
curprofile.expandProfile(!nocollapse);
lastSelectedProfile = curprofile;
lastSelectedProfile.expctrl.detailstate=1;
}
for (key in expandedplist) {
var expanded = expandedplist[key];
if (expanded && expanded.id.match(this.expandedProfile.id) && expanded.id != this.expandedProfile.id
&& expanded.parent != this.expandedProfile.parent) {
expanded.expandProfile(!nocollapse);
}
}
expandedplist[this.expandedProfile.id]=this.expandedProfile;
} else {
if (!nocollapse) {
if (lastSelectedProfile) {
lastSelectedProfile.expctrl.detailstate=0;
lastSelectedProfile.refreshlink();
if (this.profileObjArray[i].id != lastSelectedProfile.id)
lastSelectedProfile.onUnload();
lastSelectedProfile=null;
}
this.profileObjArray[i].collapseProfile(!nocollapse);
expandedplist[this.profileObjArray[i].id]=null;
} else {
if (lastSelectedProfile!=null) {
var cmds=new Array();
try {
cmds = lastSelectedProfile.buildCommands(true, false);
} catch(e) {}
if (cmds.length>0) {
if (!confirm(this.discardMsg)) {
return;
}
this.revertProfile();
}
lastSelectedProfile.expctrl.detailstate=0;
lastSelectedProfile.refreshlink();
if (this.profileObjArray[i].id != lastSelectedProfile.id)
lastSelectedProfile.onUnload();
lastSelectedProfile=null;
}
if (evt.custDisplayStr && evt.custDisplayStr[id]) {
if (lastSelectedProfile!=null) {
var cmds=lastSelectedProfile.buildCommands(true, false);
if (cmds.length>0) {
if (!confirm(this.discardMsg)) {
return;
}
}
this.revertProfile();
lastSelectedProfile.expctrl.detailstate=0;
if (id != lastSelectedProfile.id)
lastSelectedProfile.onUnload();
lastSelectedProfile.refreshlink();
}
mplist = evt.mplist;
var mpfound = false;
for (var j=0; j<mplist.length; j++) {
if (this.profileObjArray[i].id == mplist[j].id){
mpfound = true;
break;
}
}
if (mpfound) {
eval(evt.custDisplayStr[this.profileObjArray[i].id]);
this.profileObjArray[i].expandProfile(true);
lastSelectedProfile = this.profileObjArray[i];
lastSelectedProfile.expctrl.detailstate=1;
}
} else {
this.profileObjArray[i].expctrl.detailstate=1;
this.profileObjArray[i].refreshlink();
lastSelectedProfile=this.profileObjArray[i];
delete gHashbuf["mode"];
this.profileObjArray[i].expandProfile();
}
for (key in expandedplist) {
var expanded = expandedplist[key];
if (expanded && expanded.id == this.profileObjArray[i].id && expanded.id != this.profileObjArray[i].id
&& expanded.parent != this.profileObjArray[i].parent) {
expanded.expandProfile(true);
}
}
expandedplist[this.profileObjArray[i].id]=this.profileObjArray[i];
}
}
(document.getElementById('t1'))?initT1Tbl():"";
(document.getElementById('t2'))?initT2Tbl():"";
return;
}
}
}
this.buildCommands = function (forDisplay) {
var sbuf = "";
var cmdlist = new Array();
var proflist = this.getArray();
try {
for (var i=0; i<proflist.length; i++)
{
if(proflist[i]=="") continue;
cmd = proflist[i].buildCommands(forDisplay);
if (forDisplay) {
for (var j=0; j<cmd.length; j++)
{
sbuf += htmltext(cmd[j]) + "<br>";
}
} else {
if (cmd.length>0) {
cmdlist = cmdlist.concat(cmd);
}
}
}
} catch (e) {
if (e.toString().match("Please select one of the management roles"))
alert(e);
else if (e!="validate failure")
throw(e);
sbuf = "";
}
if (forDisplay)
return sbuf;
else
return cmdlist;
}
this.saveAs = function (elt, id) {
id = decodeText(id);
var prof=null;
index = this.getIndex(id);
plist = this.getArray();
for (var i=0; i<plist.length; i++) {
if (plist[i].children!=null) {
var child = plist[i].children.get(id)
if (child!=null) {
pprof = plist[i];
prof = child;
break;
}
}
if (plist[i].id == id) {
prof=plist[i];
break;
}
}
if (prof) {
var ccol = document.getElementById(id+"-ccol");
prof.showNewProfile(ccol);
prof.clearEncryptFields();
prof.expctrl.state = 0;
prof.saveAsMode=true;
elt.style.display="none";
vm=document.getElementsByName(htmltext(id)+"-sel")[0];
if (vm) {
vm.selectedIndex=vm.options.length-1;
}
}
}
this.showReference = function (elt, id) {
id = decodeText(id);
if (elt.value=="Show Reference") {
var prof=null;
index = this.getIndex(id);
plist = this.getArray();
for (var i=0; i<plist.length; i++) {
if (plist[i].children!=null) {
var child = plist[i].children.get(id)
if (child!=null) {
pprof = plist[i];
prof = child;
break;
}
}
if (plist[i].id == id) {
prof=plist[i];
break;
}
}
elt.value="Hide Reference";
if (prof) {
profileReference.command = "show reference "+prof.cmd;
var vm = document.getElementsByName(htmltext(id)+"-sel")[0];
var val=null;
if (vm==null)
val=prof.sprof;
else
val=vm.value;
profileReference.show(val);
}
} else {
elt.value="Show Reference";
profileReference.cancel();
}
}
this.resetProfile = function (id) {
id = decodeText(id);
var prof = null;
var plist = this.getArray();
for (var i = 0; i < plist.length; i++) {
if (plist[i].id == id) {
prof = plist[i];
break;
} else if (plist[i].cls == "mult" && plist[i].children) {
plist[i].children.resetProfile(id);
}
}
if (prof) {
prof.saveAsMode = false;
vm = document.getElementsByName(id + "-sel")[0];
if (vm) {
pname = vm.options[vm.selectedIndex].value;
if (pname == "--NEW--" ) {
if (!prof.saveAsMode) {
prof.showDetail(null, prof.expctrl, true);
} else {
prof.showDetail(prof.sprof, prof.expctrl, false);
}
} else {
prof.showDetail(pname, prof.expctrl, false);
}
} else {
prof.showDetail(prof.sprof, prof.expctrl, false);
}
}
(document.getElementById('t1'))?initT1Tbl():"";
(document.getElementById('t2'))?initT2Tbl():"";
}
}
var builders=new Array();
function TabularCustomObj(name, command) {
this.name = name;
this.tbl = null;
this.overrrideAdd = null;
this.command = command;
this.parseData = function (dataNode, noEvent, showDefault) {
return this.parse(dataNode, noEvent, showDefault);
}
this.parse = function (dataNode, noEvent, showDefault) {
var tableNode=new Array();
for (var i=0; i<dataNode.length; i++) {
if (dataNode[i].tagName!="t") continue;
tableNode[tableNode.length]=dataNode[i];
}
var tables = new Array();
for (var i=0; i<tableNode.length; i++) {
tables[i]=new Object();
tables[i].header = new Array();
tables[i].data = new Array();
for (var j=0; j<tableNode[i].childNodes.length; j++) {
var tNodes = tableNode[i].childNodes[j].childNodes;
if (j==0) {
for (var k=0; k<tNodes.length; k++)
{
if (tNodes[k].firstChild) {
tables[i].header[k]=tNodes[k].firstChild.nodeValue;
}
}
} else {
if (showDefault)
break;
tables[i].data[j-1]=new Array();
for (var k=0; k<tNodes.length; k++)
{
if (tNodes[k].firstChild) {
nodeval = tNodes[k].firstChild.nodeValue;
re = new RegExp("Offset=[0-9]*");
if (tNodes[k].firstChild.nodeValue.match(re)) {
re2 = new RegExp("Pattern=");
index = tNodes[k].firstChild.nodeValue.search(re2);
if (index >= 0 ) {
nodeval=tNodes[k].firstChild.nodeValue.substr(index) + " " + tNodes[k].firstChild.nodeValue.substr(0, index-1);
}
}
if (tables[i].header[k]=="Match-Str" &&
nodeval!=null && nodeval.length>0) {
var fqdnlist="";
darr=JsspCore.trim(nodeval).split(" ");
for (var m=0; m<darr.length; m++) {
if (fqdnlist.length>0) {
fqdnlist += " ";
}
if (darr[m].match("^\"(.*)\"$")) {
fqdnlist += RegExp.$1;
} else {
fqdnlist += darr[m];
}
}
tables[i].data[j-1][tables[i].header[k]]=fqdnlist;
} else {
tables[i].data[j-1][tables[i].header[k]]=nodeval;
}
} else {
tables[i].data[j-1][tables[i].header[k]]="";
}
}
}
}
}
return tables;
}
this.add = function () {
this.tbl.addRow();
buf = this.showContent(this.tbl.show());
var vm = WebUtil.show("customShow", true);
if (vm)
vm.innerHTML = buf;
}
this.mod = function (index) {
alert("row " + index + " is modified.");
}
this.del = function (index) {
this.tbl.delRow(index);
buf = this.showContent(this.tbl.show());
var vm = WebUtil.show("customShow", true);
if (vm)
vm.innerHTML = buf;
}
this.cancel = function(index) {
buf = this.showContent(this.tbl.show());
var vm = WebUtil.show("customShow", true);
if (vm)
vm.innerHTML = buf;
}
this.set = function() {
alert("hello");
}
this.showContent = function(content) {
var buf = "<table width=100%><tr><td>";
buf += content;
buf += "</td></tr></table>";
return buf;
}
this.show = function (pObj) {
handler = new Array();
handler['modify']="customMethods[\""+this.name+"\"].mod";
handler['delete']="customMethods[\""+this.name+"\"].del";
handler['add']="customMethods[\""+this.name+"\"].add";
handler['set']="customMethods[\""+this.name+"\"].set";
handler['cancel']="customMethods[\""+this.name+"\"].cancel";
flags = new Array();
flags['add']=isMaster;
flags['modify']=false;
flags['delete']=isMaster;
var ctrls = pObj.ctrls;
addable = new Array (true, true, true, true);
var tbl=new lightTableObj(this.name, "master", ctrls[0].header, flags, handler, addable, ctrls[0].data)
tbl.evtHandler = this.evtHandler;
var tblObj=tbl.tableObj;
this.evtHandler.init(tblObj.id, tblObj.header, tblObj.addable, tblObj.handler, tblObj.colWidth);
this.tbl = tbl;
this.pObj = pObj;
return this.showContent(tbl.show());
}
this.buildCommands = function(saveAsMode, pObj) {
var cmds = new Array();
if (this.tbl==null) {
return cmds;
}
if (this.pObj.id != pObj.id) {
return cmds;
}
if (saveAsMode) {
addedRows = this.tbl.getData();
deletedRows = new Array();
} else {
deletedRows = this.tbl.getDeleted();
addedRows = this.tbl.getInserted();
}
for (var i=0; i<deletedRows.length; i++) {
var cmd = "";
for (keys in deletedRows[i]) {
if (this.evtHandler!=null) {
cmd += " " +this.evtHandler.findCommands(deletedRows[i][keys], keys, true);
} else {
cmd += " " +deletedRows[i][keys];
}
}
cmds = cmds.concat("no "+cmd);
}
for (var i=0; i<addedRows.length; i++) {
var cmd = "";
for (keys in addedRows[i]) {
cmd += " " +this.evtHandler.findCommands(addedRows[i][keys], keys, false);
}
cmds = cmds.concat(cmd);
}
return cmds;
}
}
function SGRRoleSelection(name, rtype) {
this.name = name;
this.items = null;
this.scmd = "show rights";
this.scmd1 = "show mgmt-role";
this.indexcol = "Name";
this.indexcol1 = "Role";
this.typecol = "Type";
this.rtype=rtype;
this.ccmd = "";
this.init = function () {
this.items=new Array();
var xDocs = WebUtil.execXml(WebUtil.execCommandContextXml+"?"+this.scmd);
var dataNode = WebUtil.getResult(xDocs);
var tbl = null;
if (dataNode != null) {
if (err=WebUtil.isError (dataNode)) {
alert("Error retrieving roles" + err);
return;
}
tbls = WebUtil.parseCliTable(xDocs);
if (tbls && tbls.length>0) {
tbl = tbls[0];
} else {
alert("Unable to retrieve roles");
return;
}
var index = 0;
var index1 = 0;
for (var i=0; i<tbl.th.length; i++){
if (tbl.th[i]==this.indexcol) {
index=i;
} else if (tbl.th[i]==this.typecol) {
index1=i;
}
}
for (var i=0; i< tbl.rows.length; i++) {
if (this.rtype && tbl.rows[i][index1]!=this.rtype)
continue;
var strType = tbl.rows[i][index1];
if(strType.match("not editable"))
continue;
this.items.push(JsspCore.trim(tbl.rows[i][index]));
}
}
var xDocs = WebUtil.execXml(WebUtil.execCommandContextXml+"?"+this.scmd1);
var dataNode = WebUtil.getResult(xDocs);
var tbl = null;
if (dataNode != null) {
if (err=WebUtil.isError (dataNode)) {
alert("Error retrieving roles" + err);
return;
}
tbls = WebUtil.parseCliTable(xDocs);
if (tbls && tbls.length>0) {
tbl = tbls[0];
} else {
alert("Unable to retrieve roles");
return;
}
var index = 0;
for (var i=0; i<tbl.th.length; i++){
if (tbl.th[i]==this.indexcol) {
index=i;
}
}
for (var i=0; i< tbl.rows.length; i++) {
this.items.push(JsspCore.trim(tbl.rows[i][index]));
}
}
}
}
SGRRoleSelection.prototype = new RoleSelection();
function McsSelection(name, rtype) {
this.name    = name;
this.items   = null;
this.scmd    = "";
this.typecol = "Type";
this.rtype   = rtype;
this.ccmd    = "";
this.single  = false;
this.isAll   = false;
this.items   = null;
this.init = function() {
if(this.items!=null) return;
this.items = new Array();
for(var i=this.lo_mcs; i<=this.hi_mcs; i++)
this.items.push(i);
}
}
McsSelection.prototype = new VlanSelection();
function authServerMatchChange(elt, name) {
var vm = document.getElementsByName(name+"_matchop")[0];
if (elt.value=="Authstring") {
vm.selectedIndex=-1;
vm.disabled=false;
} else {
for (var i=0; i<vm.options.length; i++) {
if (vm.options[i].value=="equals")
break;
}
vm.selectedIndex=i;
vm.disabled=true;
}
}
function xlateAuthServerData(data) {
var ndata = new Array();
var htable = new Array();
for (var i=0; i<data.length; i++) {
if (data[i]["Name"].length>0) {
htable=new Array();
ndata[ndata.length]=htable;
for (var key in data[i]) {
if (key.match("Match-"))
continue;
htable[key]=data[i][key];
}
htable["Match-Rule"]="";
}
if (htable["Match-Rule"].length>0)
htable["Match-Rule"]+=",";
var mtype=escape(data[i]["Match-Type"]);
var mop=escape(data[i]["Match-Op"]);
var mstr=escape(data[i]["Match-Str"]);
if (mtype.length==0)
continue;
htable["Match-Rule"]+=mtype+":"+mop+":"+mstr;
}
return ndata;
}
function xlateAuthServerHeader(data) {
var ndata = new Array();
for (var i=0; i<data.length; i++) {
if (data[i].match("Match-"))
continue;
ndata.push(data[i]);
}
ndata.push("Match-Rule");
return ndata;
}
function buildMatchRuleTable(data, name) {
var buf = "";
rules=data.split(",");
buf += "<table class='datatable' bgcolor=#ffffff width=100%><tr>";
if (name!=null)
buf += "<th>select</th><th>Match Type</th><th>Operator</th><th>Match String</th>";
var hasEntry=false;
for (var i=0; i<rules.length; i++) {
var rule=rules[i].split(":");
if (rule.length>1) {
hasEntry=true;
buf += "<tr>";
if (name!=null) {
buf += "<td><input name='"+name+"' type=checkbox unchecked/></td>";
}
for (var k=0; k<rule.length; k++) {
buf += "<td nowrap";
if (k<(rule.length-1))
buf += " width='100px'";
buf += ">"+unescape(rule[k])+"</td>";
}
buf += "</tr>";
}
}
buf += "</table>";
if (!hasEntry)
buf = "";
return buf;
}
function addMatchRule(name) {
var vm = document.getElementsByName(name+"_matchtype")[0];
var vm1 = document.getElementsByName(name+"_matchop")[0];
var vm2 = document.getElementsByName(name+"_matchstr")[0];
var vm3 = document.getElementsByName(name+"_matchrule")[0];
var area = document.getElementById("matchruletable");
var row=JsspCore.trim(vm.value);
if (vm.value == "Authstring" ) {
row += ":"+JsspCore.trim(vm1.value);
} else {
row += ":equals";
}
var tmp=JsspCore.trim(vm2.value);
if(tmp==null)
{
alert("please input Match String !");
return;
}
row += ":"+tmp;
if (vm3.value.match(row)) {
return;
}
if (vm3.value.length>0)
vm3.value += ",";
vm3.value += row;
area.rowspan=3;
area.innerHTML = buildMatchRuleTable(vm3.value, name+"_matchrulesel");
vm2.value="";
}
function delMatchRule(name) {
var vm = document.getElementsByName(name+"_matchrulesel");
var vm3 = document.getElementsByName(name+"_matchrule")[0];
var area = document.getElementById("matchruletable");
var rules = vm3.value.split(",");
var nrules = "";
for (var i=0; i<rules.length; i++) {
if (!vm[i].checked) {
if (nrules.length>0)
nrules+=",";
nrules += rules[i];
}
}
vm3.value=nrules;
area.rowspan=3;
area.innerHTML = buildMatchRuleTable(vm3.value, name+"_matchrulesel");
}
function MTabularCustomObj(name, command) {
this.name = name;
this.tbl = new Array();
this.overrrideAdd = null;
this.command = command;
this.evtHandler = new Array();
this.title = new Array();
this.addbtmflag = new Array();
this.pObj = null;
this.parseData = function (dataNode, noEvent, showDefault) {
var ctrl = new Array();
ctrl=ctrl.concat(this.parse(dataNode, noEvent, showDefault));
return ctrl;
}
this.add = function (tid) {
if (!this.evtHandler[tid].showData()) {
return;
}
this.tbl[tid].addRow(this.addbtmflag[tid]);
this.evtHandler[tid].callback(this.tbl[tid].getData());
this.refresh();
}
this.mod = function (tabid, tid, name) {
var vm = document.getElementById( (tabid+"_div") );
pos2 = function (){
for(var k=0;k<customMethods["server_group_prof"].tbl[2].tableObj.dataArr.length;k++){
if(customMethods["server_group_prof"].tbl[2].tableObj.dataArr[k].Name == name)
return k;
}
}
vm.innerHTML = this.evtHandler[tid].editRow(tabid, tid, parseInt(pos2()), this.tbl[tid].getData()[parseInt(pos2())]);
vm.style.display = 'block';
this.evtHandler[tid].postAddNewRow(null);
}
this.update = function (tid, index) {
if (!this.evtHandler[tid].showData()) {
return;
}
this.tbl[tid].updateRow(index);
this.evtHandler[tid].callback(this.tbl[tid].getData());
this.refresh();
}
this.del = function (tid,_this) {
this.tbl[tid].delRow(parseInt(_this.rowIndex) - 2);
this.evtHandler[tid].callback(this.tbl[tid].getData());
this.refresh();
}
this.set = function (vm, name) {
var div = document.getElementById(name+"_div");
if (vm && vm.options[vm.selectedIndex].value=="set role") {
var roleObj = new SGRRoleSelection(name+"_value");
if (div) {
div.innerHTML = roleObj.show();
}
} else {
var vlanObj = new VlanNameOrNum(name + "_value");
vlanObj.vlanpool = (this.name == 'server_group_prof')?true:false;
if (div) {
div.innerHTML = vlanObj.showAutoCompleteSection("","","","");
var onlyVlanname_ServerGroup = name+"_value^ServerGroup";
autoCompleteFieldName.push(onlyVlanname_ServerGroup);
}
profileDetail.createAutoComplete(autoCompleteFieldName);
}
}
this.selectrow = function (t,tid){
if(tid == 2){
if(typeof(oldID).style != "undefined"){
oldID.className="";
oldID.style.cssText = "cursor:n-resize";
}
t.className="selectedtr";
oldID = t;
var totalRows = document.getElementById ('t1').rows.length - 2;
}
else{
if(typeof(_oldID).style != "undefined"){
_oldID.className="";
_oldID.style.cssText = "cursor:n-resize";
}
t.className="selectedtr";
_oldID = t;
var totalRows = document.getElementById ('t2').rows.length - 2;
}
if(t.rowIndex == 2 && document.getElementById('upbtn'+tid))
document.getElementById('upbtn'+tid).disabled = true;
else if(document.getElementById('upbtn'+tid))
document.getElementById('upbtn'+tid).disabled = false;
if(t.rowIndex == (totalRows + 1) && document.getElementById('downbtn'+tid))
document.getElementById('downbtn'+tid).disabled = true;
else if(document.getElementById('downbtn'+tid))
document.getElementById('downbtn'+tid).disabled = false;
if(document.getElementById('delserver'+tid)){
document.getElementById('delserver'+tid).disabled = false;
document.getElementById('delserver'+tid).onclick = function() { customMethods["server_group_prof"].del(tid,t); };
document.getElementById('upbtn'+tid).onclick = function() { customMethods["server_group_prof"].moveup(tid,t); };
document.getElementById('downbtn'+tid).onclick = function() { customMethods["server_group_prof"].movedn(tid,t); };
}
}
this.moveup = function (tid,_this) {
this.tbl[tid].moveup(parseInt(_this.rowIndex) - 2);
var rowIndexVal = _this.rowIndex;
this.refresh();
if(!rowMoved){
if(JsxwUserAgent.isIE()){
this.selectrow(document.getElementById(document.getElementById(_this.id).previousSibling.id),tid);
}
else
this.selectrow(document.getElementById(''+_this.previousSibling.id),tid);
}
else
this.selectrow(document.getElementById('s'+(tid-1)+(rowIndexVal-3)),tid);
}
this.movedn = function (tid,_this) {
this.tbl[tid].movedn(parseInt(_this.rowIndex) - 2);
var rowIndexVal = _this.rowIndex;
this.refresh();
if(!rowMoved){
if(JsxwUserAgent.isIE()){
this.selectrow(document.getElementById(document.getElementById(_this.id).nextSibling.id),tid);
}
else
this.selectrow(document.getElementById(''+_this.nextSibling.id),tid);
}
else
this.selectrow(document.getElementById('s'+(tid-1)+(rowIndexVal-1)),tid);
}
this.refresh = function() {
var buf="";
for (var i=0; i<this.tbl.length; i++) {
if (this.tbl[i]!=null) {
buf += this.showContent(this.tbl[i].show());
}
}
var vm = WebUtil.show("customTableShow", true);
if (vm)
vm.innerHTML = buf;
(document.getElementById('t1'))?initT1Tbl():"";
(document.getElementById('t2'))?initT2Tbl():"";
}
this.show = function (pObj) {
var server_rule = false;
if (index==null) {
index=0;
}
handler = new Array();
handler['update']="customMethods[\""+this.name+"\"].update";
handler['modify']="customMethods[\""+this.name+"\"].mod";
handler['delete']="customMethods[\""+this.name+"\"].del";
handler['add']="customMethods[\""+this.name+"\"].add";
handler['set']="customMethods[\""+this.name+"\"].set";
handler['moveup']="customMethods[\""+this.name+"\"].moveup";
handler['movedn']="customMethods[\""+this.name+"\"].movedn";
handler['cancel']="customMethods[\""+this.name+"\"].refresh";
flags = new Array();
flags['add']=(isMaster&&!pObj.noedit);
flags['modify']=(isMaster&&!pObj.noedit);
flags['update']=(isMaster&&!pObj.noedit);
flags['delete']=(isMaster&&!pObj.noedit);
flags['moveup']=(isMaster&&!pObj.noedit);
flags['movedn']=(isMaster&&!pObj.noedit);
this.pObj = pObj;
var ctrls = pObj.ctrls;
var buf = "";
addable = new Array();
for (var i=0; i<ctrls.length; i++) {
if (ctrls[i].ctype!=null) {
var cobj=ctrls[i];
buf += "<tr><td width=50% class='labelcell' title='" + cobj.help.replace(/\'/g, "&#39;") + "'>"
+ cobj.label + "</td>";
buf += "<td width=50% >"+profileDetail.showctrl(cobj, false)+"</td></tr>";
}
}
buf += "<tr><td id='customTableShow' colspan=2>";
for (var i=0; i<ctrls.length; i++) {
if (ctrls[i].header && ctrls[i].header.length>0) {
for (var k=0; k<ctrls[i].header.length; k++) {
addable[addable.length]=true;
}
if (pObj.ptype.match(/Server Group$/) && i==2) {
ctrls[i].data = xlateAuthServerData(ctrls[i].data);
ctrls[i].header = xlateAuthServerHeader(ctrls[i].header);
}
var tbl=new lightTableObj(this.name+"_"+(i-1), "master", ctrls[i].header, flags, handler, addable, ctrls[i].data)
tbl.title=this.title[i];
tbl.tid=i-1;
var tblObj=tbl.tableObj;
this.evtHandler[i].init(tblObj.id, tblObj.header, tblObj.addable, tblObj.handler, tblObj.colWidth);
this.tbl[i] = tbl;
tbl.evtHandler = this.evtHandler[i];
tbl.evtHandler.callback(tbl.getData());
tbl.show = function() {
var tableHTML = "";
tableHTML += "<table class='datatable zebrastrip' width=100% border=0 id='t"+this.tid+"'><tbody>";
numofCol = this.tableObj.header.length;
if (this.tableObj.actionCol)
numofCol++;
tableHTML += "<tr DontDrag='true' DontDrop='true' class='datatableplaintr'><td colspan="+numofCol+"><div class='staticheader'><h3>"+this.title+"</h3></div></td></tr><tr DontDrag='true' DontDrop='true'>";
for( var hIndex = 0; hIndex < this.tableObj.header.length; hIndex++ )  {
tableHTML += "<th width='"+(100/this.colWidth)+"%'>"+this.tableObj.header[hIndex]+"</th>";
}
tableHTML += "</tr>";
var dataLength = this.tableObj.dataArr.length;
maxLimitReached = (dataLength==255 && this.tableObj.id=="server_group_prof_2");
for( var index = 0; index < dataLength; index++ ) {
tableHTML += "<tr id=\'s"+this.tid+index+"\' title=\'Drag Row to change priority\' onClick=\"customMethods[\'server_group_prof\'].selectrow(this,"+(parseInt(this.tid)+1)+")\">";
for( var subIndex = 0; subIndex < this.tableObj.header.length; subIndex++ ) {
var header = this.tableObj.header[subIndex];
var dataArr = this.tableObj.dataArr;
var fqdnlist = "";
if (this.tableObj.header[subIndex]=="Match-Rule") {
tableHTML += "<td>"+buildMatchRuleTable(this.tableObj.dataArr[index][this.tableObj.header[subIndex]])+"</td>";
} else
tableHTML += "<td valign=top>"+((this.tableObj.switchRole.toLowerCase() == 'master' && this.tableObj.flags['modify'] && this.tid==1 && this.tableObj.header[subIndex]=="Name")?"<a href='javascript:void(0);' onClick='customMethods[\"server_group_prof\"].mod(\""+this.evtHandler.handlerObj.id+"\","+(parseInt(this.tid)+1)+",\""+this.tableObj.dataArr[index][this.tableObj.header[subIndex]]+"\")'>":"")+this.tableObj.dataArr[index][this.tableObj.header[subIndex]]+((this.tableObj.switchRole.toLowerCase() == 'master' && this.tableObj.flags['modify'] && this.tid==1 && this.tableObj.header[subIndex]=="Name")?"</a>":"")+"</td>";
}
tableHTML += "</tr>";
}
tableHTML += "</tbody>";
tableHTML += "</table>";
if( this.tableObj.flags['add'] && this.tableObj.switchRole.toLowerCase() == 'master' ) {
if(!maxLimitReached)
tableHTML += "<div id='"+ this.tableObj.id +"_div'>" + this.Btn( 5, "onAddNewRow(\""+this.tableObj.id+"\", \""+this.tableObj.header[0]+"\","+this.evtHandler.name+")" ) + " &nbsp; ";
tableHTML += "<input type='button' disabled='disabled' value=' &#9650 ' class='button' id='upbtn"+(parseInt(this.tid)+1)+"'> &nbsp; ";
tableHTML += "<input type='button' disabled='disabled' value=' &#9660 ' class='button' id='downbtn"+(parseInt(this.tid)+1)+"'> &nbsp; ";
tableHTML += "<input type='button' disabled='disabled' value=' Delete ' class='button' id='delserver"+(parseInt(this.tid)+1)+"'>";
tableHTML += "</div>";
}
return tableHTML;
}
buf += tbl.show();
}
}
buf += "</td></tr>";
this.pObj = pObj;
return this.showContent(buf);
}
this.buildCommands = function(saveAsMode) {
var xDocs = WebUtil.execXml(WebUtil.execCommandContextXml+"?"+"show rights");
var dataNode = WebUtil.getResult(xDocs);
var role_tbl = new Array()
var tbl = null;
if (dataNode != null) {
if (err=WebUtil.isError (dataNode)) {
alert("Error retrieving roles" + err);
return;
}
tbls = WebUtil.parseCliTable(xDocs);
if (tbls && tbls.length>0) {
tbl = tbls[0];
} else {
alert("Unable to retrieve roles");
return;
}
var index = 0;
var index1 = 0;
for (var i=0; i<tbl.th.length; i++){
if (tbl.th[i]==this.indexcol) {
index=i;
} else if (tbl.th[i]==this.typecol) {
index1=i;
}
}
for (var i=0; i< tbl.rows.length; i++) {
role_tbl.push(JsspCore.trim(tbl.rows[i][index]));
}
}
var cmds = new Array();
for (var k=0; k<this.pObj.ctrls.length; k++) {
if (this.pObj.ctrls[k].ctype!=null) {
var cmd = this.pObj.ctrls[k].buildCommands(this.pObj.id, false, true);
if (cmd!=null) {
cmds.push(cmd);
}
}
}
for (var k=0; k<this.evtHandler.length; k++) {
if (this.evtHandler[k]==null)
continue;
newRows = this.tbl[k].getData();
if (saveAsMode) {
oldRows = new Array();
} else {
oldRows = this.pObj.ctrls[k].data;
}
for (var i=0; i<oldRows.length; i++) {
var found = false;
for (var j=0; j<newRows.length; j++) {
if (this.tbl[k].compareRow(oldRows[i], newRows[j])) {
found=true;
break;
}
}
if (!found) {
cmds = cmds.concat(this.evtHandler[k].showCommand(oldRows[i], true));
}
}
tcmds = new Array();
for (var i=0; i<newRows.length; i++) {
var found = false;
for (var j=0; j<oldRows.length; j++) {
if (this.tbl[k].compareRow(newRows[i], oldRows[j])) {
if (i==j)
found=true;
break;
}
}
if (!found) {
if (this.pObj.id == "mgmt_server_group") {
if (newRows[i]["Action"]=="set role" && newRows[i]["Operation"] !='value-of') {
var rolefound=false;
for (var m=0; m<WmsPermissions.roles.length; m++) {
if (newRows[i]["Value"] == WmsPermissions.roles[m]) {
rolefound = true;
}
}
for (var m=0; m<role_tbl.length; m++) {
if (newRows[i]["Value"] == role_tbl[m]) {
rolefound = true;
}
}
if (!rolefound) {
var errmsg="Please select one of the management roles ("+role_tbl+","+WmsPermissions.roles+") when defining server rule";
throw(errmsg);
}
}
}
cmds = cmds.concat(this.evtHandler[k].showCommand(newRows[i], false, i+1));
}
}
if (this.addbtmflag[k])
cmds = cmds.concat(tcmds);
}
return cmds;
}
}
MTabularCustomObj.prototype = new TabularCustomObj();
function STabularCustomObj(name, command) {
this.name = name;
this.tbl = null;
this.overrrideAdd = null;
this.command = command;
this.showContent = function(content) {
var buf = "<table width=100% ><tr><td colspan=2>";
buf += "<h2>Edit Profile > " + this.command + "</h2>";
buf += "</td></tr>";
buf +="<tr><td>";
buf += content;
buf += "</td></tr></table>";
return buf;
}
this.add = function () {
this.evtHandler.showData(this.evtHandler.cmdtree);
this.tbl.addRow();
buf += this.showContent(this.tbl.show());
this.pObj.expctrl.expand(buf);
}
}
STabularCustomObj.prototype = new TabularCustomObj;
function cmdObjOnSelect(vm, custObj) {
if (vm.selectedIndex >= 0) {
cmd = vm.options[vm.selectedIndex].value;
custObj.showNewCtrl(cmd);
}
}
function CmdObjXor(e, name) {
var vm = document.getElementsByName(name)[0];
if (e.checked) {
vm.disabled=true;
vm.value="";
} else {
vm.disabled=false;
}
}
function CmdObj(parent, ctype, cmd, multmode, param, displayname, shownvp, range) {
this.parent = parent;
this.ctype = ctype;
this.cmd = cmd;
this.multmode = multmode;
this.param = param;
this.displayname = displayname;
this.shownvp=shownvp;
this.range = range;
this.name = this.parent.name+"_"+cmd;
this.cmdsort = function (obj1, obj2) {
return obj1.cmd.localeCompare(obj2.cmd);
}
this.showctrl= function (lvl) {
var buf = "";
if (this.ctype == "select") {
buf += "<SELECT name='"+this.name+"' onchange='cmdObjOnSelect(this,"+this.parent.name+")'>";
if (this.param!=null && this.param.length>0) {
this.param.sort(this.cmdsort);
for (var i=0; i<this.param.length; i++) {
buf += "<OPTION value='"+this.param[i].cmd+"'>"
+this.param[i].cmd+"</OPTION>";
}
}
buf += "</SELECT>";
} else if (this.ctype == "text" ||
this.ctype == "mactext" ||
this.ctype == "pattext" ||
this.ctype == "inttext" ||
this.ctype == "ssidlentext" ||
this.ctype == "ssidtext") {
buf += "&nbsp;"+this.cmd+"&nbsp;<input type=text name='"+this.name+"' length=10 value=''>";
} else if (this.ctype == "multi") {
if (this.param!=null) {
buf += "<table cellspacing=0 cellpadding=0>";
for (var i=0; i<this.param.length; i++) {
buf += "<tr><td>"+this.param[i].showctrl()+"</td></tr>";
}
buf += "</table>";
}
} else if (this.ctype == "cboxOrMac") {
if (this.param!=null) {
buf += "<table cellspacing=0 cellpadding=0>";
buf += "<tr><td>";
buf += "<input name='"+ this.param[0].name + "' type=checkbox onclick='CmdObjXor(this,\""+this.param[1].name+"\")'>&nbsp;";
if (this.param[0].displayname) {
buf += this.param[0].displayname;
}
buf += "</br>";
buf += "&nbsp;"+this.param[1].displayname+"&nbsp;<input type=text name='"+this.param[1].name+"' length=10 value=''>";
buf += "</td></tr>";
buf += "</table>";
}
}
return buf;
}
this.validatedata = function (val) {
switch (this.ctype) {
case "mactext":
if (!val.match(macRegExp2)) {
alert("MAC Address should be in the form of XX:XX:XX:XX:XX:XX where X is a hex character.");
return false;
} else {
return true;
}
case "ssidlentext":
case "inttext":
if (isNaN(val)) {
alert(this.displayname+" value should be an integer.");
return false;
} else {
if (this.range && (val < this.range[0] || val > this.range[1])) {
alert("Valid range for "+this.displayname+" should be between "+this.range[0]+" and "+this.range[1]);
return false;
}
return true;
}
case "pattext":
var trimstr = JsspCore.trim(val);
if (trimstr==null || trimstr.length!=val.length) {
alert(this.displayname+" value cannot start or end with whitespace");
return false;
}
if (val.length>32) {
alert(this.displayname+" value exceed Pattern maximum length of 32.");
return false;
} else {
return true;
}
default:
return true;
}
}
this.showdata = function (parent) {
if (this.ctype=="option") {
return "";
} else {
var vm = document.getElementsByName(this.name);
if (this.ctype == "select") {
if (vm != null && vm.length>0) {
val=vm[0].options[vm[0].selectedIndex].value;
if (parent==null || parent.ctype=="root") {
for (var i=0; i<this.param.length; i++) {
if (this.param[i].cmd == val &&
this.param[i].displayname)
return this.param[i].displayname;
}
}
return val;
}
} else if (this.ctype == "text" ||
this.ctype == "mactext" ||
this.ctype == "pattext" ||
this.ctype == "inttext" ||
this.ctype == "ssidlentext" ||
this.ctype == "ssidtext") {
if (vm != null && vm.length>0) {
val=vm[0].value;
if (!this.validatedata(val)) {
vm[0].select;
throw "validate failure";
}
if (val.length==0)
return null;
if (!this.shownvp) {
return val;
} else {
return this.displayname+"="+val;
}
}
} else if (this.ctype == "multi") {
if (this.param!=null) {
for (var i=0; i<this.param.length; i++) {
var tval = this.param[i].showdata();
if (tval!=null) {
if (val.length>0) {
val += " ";
}
val += tval;
}
}
}
return "";
} else if (this.ctype == "cboxOrMac") {
if (this.param!=null) {
for (var i=0; i<this.param.length; i++) {
var tval = this.param[i].showdata();
if (tval!="") {
return tval;
}
}
}
return "";
} else if (this.ctype == "cbox") {
var vm = document.getElementsByName(this.name)[0];
return (vm.checked)?this.displayname:"";
}
}
return null;
}
this.buildCommand = function (value, valflag) {
if (this.ctype == "ssidlentext" || this.ctype == "ssidtext") {
return this.cmd + " " + escquote(value);
} else  {
if (!valflag){
return this.cmd;
} else {
return escquote(value);
}
}
}
}
function SignatureCustomObj(name) {
this.name=name;
this.handlerObj = null;
this.hiddendata = new Array();
this.lvl=0;
this.divid=null;
this.totallvl=3;
cmdArray3 = new Array(new CmdObj(this, "ssidlentext", "ssid-length", false, null, "SSID Length",true),
new CmdObj(this, "ssidtext", "ssid", false, null,"SSID",true));
cmdArray2 = new Array(
new CmdObj(this, "option","assoc", false),
new CmdObj(this, "option","auth", false),
new CmdObj(this, "multi","beacon", false,cmdArray3),
new CmdObj(this, "option","control", false),
new CmdObj(this, "option","data", false),
new CmdObj(this, "option","deauth", false),
new CmdObj(this, "option","disassoc", false),
new CmdObj(this, "option","mgmt", false),
new CmdObj(this, "multi","probe-request", false, cmdArray3),
new CmdObj(this, "multi","probe-response", false, cmdArray3)
);
cmdArray1 = new Array (
new CmdObj(this,"multi","payload", true, new Array(new CmdObj(this, "pattext","pattern", true, null, "Pattern", true),new CmdObj(this,"inttext","offset", true, null, "Offset",true)), "Payload"),
new CmdObj(this,"inttext","seq-num", false, null, "Sequence Number", false, new Array(0, 65535)),
new CmdObj(this,"select","frame-type", false,cmdArray2, "Frame Type"),
new CmdObj(this,"cboxOrMac","src-mac", false, new Array(new CmdObj(this, "cbox","match", false, null, "Match Valid AP BSSID", true),new CmdObj(this,"mactext","macaddr", false, null, "MAC address")), "Source MAC"),
new CmdObj(this,"cboxOrMac","dst-mac", false, new Array(new CmdObj(this, "cbox","match", false, null, "Match Valid AP BSSID", true),new CmdObj(this,"mactext","macaddr", false, null, "MAC address")), "Dest MAC"),
new CmdObj(this,"cboxOrMac","bssid", false, new Array(new CmdObj(this, "cbox","match", false, null, "Match Valid AP BSSID", true),new CmdObj(this,"mactext","macaddr", false, null, "MAC address")), "BSSID")
);
this.cmdtree = new CmdObj(this,"select", "root", true, cmdArray1);
this.locateObj = function (cmd, subtree) {
if (subtree!=null) {
this.lvl++;
if (subtree.cmd == "root")
this.lvl=0;
if (subtree.cmd == cmd)
return subtree;
if (subtree.param!=null) {
for (var i=0; i<subtree.param.length; i++)
{
var obj = this.locateObj(cmd, subtree.param[i]);
if (obj != null) {
return obj;
}
}
}
this.lvl--;
}
return null;
}
this.showData = function (subtree, parent) {
if (subtree!=null) {
this.lvl++;
var nval = subtree.showdata(parent);
if (nval!=null) {
if (subtree.cmd == "root"){
this.lvl=0;
this.toAppend=false;
this.hiddendata[0].value=nval;
} else {
if (this.hiddendata[1].value!=null &&
this.hiddendata[1].value.length>0)
this.hiddendata[1].value+=" ";
if (subtree.ctype=="multi") {
this.toAppend=true;
}
if (this.toAppend) {
this.hiddendata[1].value+=nval;
} else {
if(nval == "probe-request" || nval == "probe-response" || nval == "beacon"){
var ssidLength = document.getElementsByName("sCustomObj6_ssid-length")[0].value;
var ssid = document.getElementsByName("sCustomObj6_ssid")[0].value;
var ssidLenCmd = (ssidLength=="")?"":" SSID Length = "+ssidLength;
var ssidCmd = (ssid=="")?"":" SSID = "+ssid;
nval += ssidLenCmd+ssidCmd;
}
this.hiddendata[1].value=nval;
return;
}
}
if (subtree.param!=null) {
for (var i=0; i<subtree.param.length; i++)
{
if (subtree.ctype=="select" &&
(subtree.param[i].cmd!=nval &&
subtree.param[i].displayname!=nval))
continue;
this.showData(subtree.param[i], subtree);
}
}
this.lvl--;
}
}
}
this.locateObjbyName = function (name, subtree) {
if (subtree!=null) {
this.lvl++;
if (subtree.cmd == "root")
this.lvl=0;
if (subtree.displayname!=null) {
if (subtree.displayname == name)
return subtree;
} else {
if (subtree.cmd == name)
return subtree;
}
if (subtree.param!=null) {
for (var i=0; i<subtree.param.length; i++)
{
var obj = this.locateObjbyName(name, subtree.param[i]);
if (obj != null) {
return obj;
}
}
}
this.lvl--;
}
return null;
}
this.findCommands = function (colData, col, noflag) {
var cmd ="";
if(col=="rowId")
return "";
var subcmdlist=new Array();
subcmd = ""+colData;
var re = new RegExp("^(.*) SSID Length=(.*) SSID=(.*)");
var re1 = new RegExp("^(.*) SSID Length = (.*) SSID = (.*)");
var ssidExp = new RegExp("^(.*) SSID=(.*)");
var ssidExp1 = new RegExp("^(.*) SSID = (.*)");
var ssidLenExp = new RegExp("^(.*) SSID Length=(.*)");
var ssidLenExp1 = new RegExp("^(.*) SSID Length = (.*)");
if (mobj=subcmd.match(re1)) {
subcmdlist.push(mobj[1]);
subcmdlist.push("SSID="+mobj[3]);
subcmdlist.push("SSID Length="+mobj[2]);
} else if (mobj=subcmd.match(re)) {
subcmdlist.push(mobj[1]);
subcmdlist.push("SSID="+mobj[3]);
subcmdlist.push("SSID Length="+mobj[2]);
}
else if (mobj=subcmd.match(ssidExp1)) {
subcmdlist.push(mobj[1]);
subcmdlist.push("SSID="+mobj[2]);
} else if (mobj=subcmd.match(ssidExp)) {
subcmdlist.push(mobj[1]);
subcmdlist.push("SSID="+mobj[2]);
}
else if (mobj=subcmd.match(ssidLenExp1)) {
subcmdlist.push(mobj[1]);
subcmdlist.push("SSID Length="+mobj[2]);
} else if (mobj=subcmd.match(ssidLenExp)) {
subcmdlist.push(mobj[1]);
subcmdlist.push("SSID Length="+mobj[2]);
}
else if (subcmd.match("Match Valid AP BSSID")) {
subcmdlist.push("valid-ap");
} else {
if (col=="Value") {
subcmdlist = subcmd.split(" ");
} else {
subcmdlist = new Array(subcmd);
}
}
for (var i=0; i<subcmdlist.length; i++) {
if (mobj=subcmdlist[i].match(new RegExp("(.*)=(.*)"))) {
var obj=this.locateObjbyName(mobj[1], this.cmdtree);
if (obj!=null) {
if (!noflag || obj.multmode) {
cmd += " " + obj.buildCommand(mobj[2], true);
}
}
} else {
var obj=this.locateObjbyName(subcmdlist[i], this.cmdtree);
if (obj!=null) {
if (!noflag || col == "Parameter" || obj.multmode) {
cmd += " " + obj.buildCommand(subcmdlist[i], (col=="Value") );
}
} else {
if (!noflag || col == "Parameter") {
cmd += " " + subcmdlist[i];
}
}
}
}
return cmd;
}
this.showNewCtrl = function (cmd) {
var buf = "";
obj = this.locateObj(cmd, this.cmdtree);
if (obj!=null) {
buf += obj.showctrl(this.lvl);
}
var vm = document.getElementById(this.divid+"_"+this.lvl);
vm.innerHTML = buf;
for (var i=(this.lvl+1); i<this.totallvl; i++) {
var vm = document.getElementById(this.divid+"_"+i);
vm.innerHTML = "";
}
}
this.addNewRow = function (id) {
var iHandler = this.handlerObj;
this.divid = this.name;
var buf = "";
buf += "<table class='datatable zebrastrip' width=100%><tr>";
for (var j=0; j<=this.totallvl; j++) {
buf += "<td id='"+this.divid+"_"+j+"'>";
if (j==0) {
buf += this.cmdtree.showctrl();
}
buf += "</td>";
}
buf += "<td><input " + isMasterEnableString + " type='button' class='button' value=' Add ' ";
buf += "onClick='";
buf += ( iHandler.handler['add'] != null ) ? iHandler.handler['add']+"()" : "";
buf += "'";
buf += "> &nbsp; ";
buf += "<input type='button' class='button' value=' Cancel ' ";
buf += "onClick='";
buf += ( iHandler.handler['cancel'] != null ) ? iHandler.handler['cancel']+"()" : "";
buf += "' >";
buf += "</td>";
buf += "</tr></table>";
for (var i=0; i<iHandler.header.length; i++) {
buf += "<input type=hidden value='' name='txt_"+id+"_"+WebUtil.rSpace(iHandler.header[i])+"'>";
}
return buf;
}
this.postAddNewRow = function (fieldname) {
var vm = document.getElementsByName(this.name+"_root")[0];
cmdObjOnSelect(vm, this);
for (var i=0; i<this.handlerObj.header.length; i++) {
this.hiddendata[i] = document.getElementsByName("txt_"+this.handlerObj.id+"_"+WebUtil.rSpace(this.handlerObj.header[i]))[0];
}
}
this.init = function( id, headerArr, addableArr, handlerArr, colWidth ) {
this.handlerObj = new Object();
this.handlerObj.header  = new Array();
this.handlerObj.addable = new Array();
this.handlerObj.handler = new Array();
this.handlerObj.id       = id;
this.handlerObj.colWidth = colWidth;
this.handlerObj.header   = headerArr;
this.handlerObj.addable  = addableArr;
this.handlerObj.handler  = handlerArr;
}
}
SignatureCustomObj.prototype = new tableEventHandler;
function authsrvObj(name, type) {
this.name=name;
this.type=type;
this.fqname = name + " (" + type + ")";
}
function ServerGroupCustomObj(name, tid) {
this.name = name;
this.tid = tid;
this.hiddendata = new Array();
this.serverlist = new Array();
this.header = new Array("Name", "Server-Type", "trim-FQDN", "Match-Rule");
this.init = function( id, headerArr, addableArr, handlerArr, colWidth ) {
this.handlerObj = new Object();
this.handlerObj.header  = new Array();
this.handlerObj.addable = new Array();
this.handlerObj.handler = new Array();
this.handlerObj.id       = id;
this.handlerObj.colWidth = colWidth;
this.handlerObj.header   = headerArr;
this.handlerObj.addable  = addableArr;
this.handlerObj.handler  = handlerArr;
this.mserverlist = this.getServers();
this.serverlist = this.getServers();
}
this.callback = function (dataArr) {
this.serverlist = new Array();
for (var i=0; i<this.mserverlist.length; i++) {
var found = false;
for (var j=0; j<dataArr.length; j++) {
if ((this.mserverlist[i].name == dataArr[j]["Name"] &&
this.mserverlist[i].type == dataArr[j]["Server-Type"])||
this.mserverlist[i].type == "Local" &&
dataArr[j]["Server-Type"] == "Internal" ) {
found = true;
break;
}
}
if (!found) {
this.serverlist.push(this.mserverlist[i]);
}
}
}
this.getServers=function() {
var srvlist = new Array(new authsrvObj("Internal", "Local"));
var srvs = profileHelper.showAll("rad_server_profile");
for (var i=0; i<srvs.length; i++) {
srvlist[srvlist.length]=new authsrvObj(srvs[i], "Radius");
}
var srvs = profileHelper.showAll("ldap_server_profile");
for (var i=0; i<srvs.length; i++) {
srvlist[srvlist.length]=new authsrvObj(srvs[i], "LDAP");
}
var srvs = profileHelper.showAll("tacacs_server_profile");
for (var i=0; i<srvs.length; i++) {
srvlist[srvlist.length]=new authsrvObj(srvs[i], "TACACS");
}
var srvs = profileHelper.showAll("windows_server_profile");
for (var i=0; i<srvs.length; i++) {
srvlist[srvlist.length]=new authsrvObj(srvs[i], "Windows");
}
return srvlist;
}
this.addNewRow = function (id) {
var iHandler = this.handlerObj;
this.divid = this.name;
var buf = "";
buf += "<table class='datatable' bgcolor=#FFDE7A width=100%><tr>";
buf += "<th>Server Name</th><th>Trim FQDN</th><th>Match Rules</th>";
buf += "</tr><tr valign=top>";
buf += "<td><select name='"+this.name+"_authserver' >";
for (var i=0; i<this.serverlist.length; i++) {
buf += "<option value='"+this.serverlist[i].name+"'>"+this.serverlist[i].fqname+"</option>";
}
buf += "</td>";
buf += "<td><input type='checkbox' ";
buf += " class='checkbox' name='"+this.name+"_trimfqdn' ></td>";
buf += "<td><table width=100% cellspacing=0 cellpadding=0>";
buf += "<tr valign=top><td>Match Type<br><select name='"+this.name+"_matchtype' onchange='authServerMatchChange(this,\""+name+"\")' ><option value='Authstring'>Authstring</option><option value='FQDN'>FQDN</option></select></td>";
buf += "<td id=authserverMatchOp >Operator<br><select name='"+this.name+"_matchop' ><option value='contains'>contains</option><option value='equals'>equals</option><option value='starts-with'>starts-with</option></select></td>";
buf += "<td>Match String<br><input type='text' class='text' name='"+name+"_matchstr' ></td><td><input type=hidden name='"+this.name+"_matchrule' value=\"\"/></td></tr>";
buf += "<tr><td><input type=button class=button value='Add Rule' onclick='addMatchRule(\""+this.name+"\")' /></td>"
buf += "<td><input type=button class=button value='Delete Rule' onclick='delMatchRule(\""+this.name+"\")'/></td></tr>"
buf += "<tr><td id='matchruletable' colspan=3></td></tr>";
buf+= "</table></td>";
buf += "</tr></table>";
buf += "<table width=100%><tr><td align=right valign=bottom nowrap><input " + isMasterEnableString + " type='button' class='button' value=' Add Server' ";
buf += "onClick='";
buf += ( iHandler.handler['add'] != null ) ? iHandler.handler['add']+"("+tid+","+index+")" : "";
buf += "'";
buf += "> &nbsp; ";
buf += "<input type='button' class='button' value=' Cancel ' ";
buf += "onClick='";
buf += ( iHandler.handler['cancel'] != null ) ? iHandler.handler['cancel']+"("+tid+")" : "";
buf += "' >";
buf += "</td>";
buf += "</tr></table>";
for (var i=0; i<iHandler.header.length; i++) {
buf += "<input type=hidden value='' name='txt_"+id+"_"+WebUtil.rSpace(iHandler.header[i])+"'>";
}
return buf;
}
this.editRow = function (id, tid, index, dataArr) {
var iHandler = this.handlerObj;
this.divid = this.name;
var buf = "";
tbuf = "";
for (key in dataArr) {
tbuf += "Key="+key+" Value"+dataArr[key];
}
buf += "<table class='datatable' bgcolor=#FFDE7A width=100%><tr>";
buf += "<th>Server Name</th><th>Trim FQDN</th><th>Match Rules</th>";
buf += "<th>Actions</th></tr><tr valign=top>";
buf += "<td>"+dataArr["Name"];
buf += "</td>";
var checkstr = "";
if (dataArr["trim-FQDN"]=="Yes") {
checkstr=" CHECKED ";
}
buf += "<td><input type='checkbox' "+ checkstr;
buf += " class='checkbox' name='"+this.name+"_trimfqdn' ></td>";
buf += "<td><table width=100% cellspacing=0 cellpadding=0>";
buf += "<tr valign=top><td>Match Type<br><select name='"+this.name+"_matchtype' onchange='authServerMatchChange(this, \""+this.name+"\")' ><option value='Authstring'>Authstring</option><option value='FQDN'>FQDN</option></select></td>";
buf += "<td id=authserverMatchOp >Operator<br><select name='"+this.name+"_matchop' ><option value='contains'>contains</option><option value='equals'>equals</option><option value='starts-with'>starts-with</option></select></td>";
buf += "<td>Match String<br><input type='text' class='text' name='"+this.name+"_matchstr' ></td><td><input type=hidden name='"+this.name+"_matchrule' value=\""+dataArr["Match-Rule"]+"\"/></td></tr>";
buf += "<tr><td><input type=button class=button value='Add Rule' onclick='addMatchRule(\""+this.name+"\")' /></td>"
buf += "<td><input type=button class=button value='Delete Rule' onclick='delMatchRule(\""+this.name+"\")'/></td></tr>"
buf += "<tr><td id='matchruletable' colspan=3>"+buildMatchRuleTable(dataArr["Match-Rule"], this.name+"_matchrulesel")+"</td></tr>";
buf+= "</table></td>";
buf += "</tr></table>";
buf += "<table width=100%><tr><td align=right nowrap valign=bottom><input " + isMasterEnableString + " type='button' class='button' value=' Update Server' ";
buf += "onClick='";
buf += ( iHandler.handler['update'] != null ) ? iHandler.handler['update']+"("+tid+","+index+")" : "";
buf += "'";
buf += "> &nbsp; ";
buf += "<input type='button' class='button' value=' Cancel ' ";
buf += "onClick='";
buf += ( iHandler.handler['cancel'] != null ) ? iHandler.handler['cancel']+"("+tid+")" : "";
buf += "' >";
buf += "</td>";
buf += "</tr></table>";
for (var i=0; i<iHandler.header.length; i++) {
buf += "<input type=hidden name='txt_"+id+"_"+WebUtil.rSpace(iHandler.header[i])+"' ";
buf += "value='"+dataArr[iHandler.header[i]]+"'";
buf += ">";
}
return buf;
}
this.showData = function () {
var sel=document.getElementsByName(this.name+"_authserver")[0];
if (sel && sel.selectedIndex>=0) {
this.hiddendata[0].value = this.serverlist[sel.selectedIndex].name;
this.hiddendata[1].value = this.serverlist[sel.selectedIndex].type;
}
var cb=document.getElementsByName(this.name+"_trimfqdn")[0];
this.hiddendata[2].value = (cb.checked)?"Yes":"No";
var tf=document.getElementsByName(this.name+"_matchrule")[0];
this.hiddendata[3].value = tf.value;
return true;
}
this.showCommand = function(row, noflag, pos) {
var cmds = new Array();
var cmd = "";
cmd += "auth-server \"" +  row["Name"] + "\"";
if (noflag)
return new Array("no " + cmd);
else {
if (row["trim-FQDN"] == "Yes") {
cmd += " trim-fqdn";
}
var rules = row["Match-Rule"].split(",");;
var rulecmdflag=false;
for (var i=0; i<rules.length; i++) {
var rcmd = "";
var rule = rules[i].split(":");
if (rule==null || rule.length<3)
continue;
rcmd += " match-"+rule[0].toLowerCase();
if (rule[0].toLowerCase()=="authstring") {
rcmd += " "+rule[1];
}
rcmd += " \""+rule[2]+"\" position " + pos;
cmds.push(unescape(cmd+rcmd));
rulecmdflag=true;
}
if (!rulecmdflag)
cmds.push(unescape(cmd + " position " + pos));
return cmds;
}
}
this.postAddNewRow = function (fieldname) {
for (var i=0; i<this.handlerObj.header.length; i++) {
var vm = document.getElementsByName("txt_"+this.handlerObj.id+"_"+WebUtil.rSpace(this.handlerObj.header[i]))[0];
if (vm) {
this.hiddendata[i] = vm;
}
}
}
}
ServerGroupCustomObj.prototype = new tableEventHandler;
function onClickHelper (elt, name1, name2) {
if (elt.value=="...") {
var vm2 = document.getElementsByName(name2)[0];
vm2.style.display="block";
elt.value="<-";
} else {
var vm1 = document.getElementsByName(name1)[0];
var vm2 = document.getElementsByName(name2)[0];
if (vm1!=null && vm2!=null) {
vm1.value = vm2.value;
}
vm2.style.display="none";
elt.value="...";
}
}
function onChangeOperation(elt, name1, name2) {
var vm1 = document.getElementsByName(name1)[0];
var vm2 = document.getElementsByName(name2)[0];
if (elt.value=="value-of") {
vm1.value="";
vm2.value="";
vm1.disabled = true;
vm2.disabled = true;
} else {
vm1.disabled = false;
vm2.disabled = false;
}
}
function ServerGroupRuleCustomObj(name, tid) {
this.name = name;
this.tid = tid;
this.hiddendata = new Array();
this.header = new Array("Priority", "Attribute", "Operation", "Operand", "Type", "Action", "Value", "Valid");
this.init = function( id, headerArr, addableArr, handlerArr, colWidth ) {
this.handlerObj = new Object();
this.handlerObj.header  = new Array();
this.handlerObj.addable = new Array();
this.handlerObj.handler = new Array();
this.handlerObj.id       = id;
this.handlerObj.colWidth = colWidth;
this.handlerObj.header   = headerArr;
this.handlerObj.addable  = addableArr;
this.handlerObj.handler  = handlerArr;
}
this.addNewRow = function (id) {
var server_rule = true;
var iHandler = this.handlerObj;
this.divid = this.name;
var buf = "";
buf += "<table class='datatable' width=100%><tr>";
buf += "<td>Condition</td>";
buf += "<td>&nbsp;</td>";
buf += "<td>&nbsp;</td>";
buf += "<td>Set</td>";
buf += "<td>Value</td>";
buf += "</td></tr><tr valign=top>";
var radiusAttributeSelection = new RadiusAttributeSelection(name+"_attribute_helper");
radiusAttributeSelection.deflt=true;
radiusAttributeSelection.isShown=false;
buf += "<td><input type=text name=\""+name+"_attribute\" value=\"\">";
buf += "<input type=button value=\"...\" onclick=\"onClickHelper(this, '"+name+"_attribute', '"+name+"_attribute_helper')\" >";
buf += radiusAttributeSelection.show()+"</td>";
buf += "<td><select style='width:80;' name='"+name+"_operation' ";
buf += "onChange=\"onChangeOperation(this, '"+name+"_operand', '"+name+"_value')\" >";
buf += "<option value='contains'>contains</option>";
buf += "<option value='ends-with'>ends-with</option>";
buf += "<option value='equals'>equals</option>";
buf += "<option value='not-equals'>not-equals</option>";
buf += "<option value='starts-with'>starts-with</option>";
buf += "<option value='value-of'>value-of</option>";
buf += "</select></td>";
buf += "<td><input type='text' class='text' size=8 name='"+name+"_operand' ></td>";
buf += "<td><select style='width:80;' name='"+name+"_action' onchange='"+iHandler.handler['set']+"(this, \""+name+"\")'>";
buf += "<option value='set role'>set role</option>";
buf += "<option value='set vlan'>set vlan</option>";
buf += "</select></td>";
var roleObj = new SGRRoleSelection(name+"_value");
roleObj.deflt=null;
buf += "<td id='"+name+"_div' >"+roleObj.show()+"</td>";
buf += "<td><input " + isMasterEnableString + " type='button' class='button' value=' Add ' ";
buf += "onClick='";
buf += ( iHandler.handler['add'] != null ) ? iHandler.handler['add']+"("+tid+","+server_rule+")" : "";
buf += "'";
buf += "></td><td>";
buf += "<input type='button' class='button' value=' Cancel ' ";
buf += "onClick='";
buf += ( iHandler.handler['cancel'] != null ) ? iHandler.handler['cancel']+"("+tid+")" : "";
buf += "' >";
buf += "</td>";
buf += "</tr></table>";
for (var i=0; i<iHandler.header.length; i++) {
buf += "<input type=hidden value='' name='txt_"+id+"_"+WebUtil.rSpace(iHandler.header[i])+"'>";
}
return buf;
}
this.callback = function (dataArr) {
}
this.showData = function () {
var vm=document.getElementsByName(this.name+"_action")[0];
this.hiddendata[5].value = vm.options[vm.selectedIndex].value;
var vm=document.getElementsByName(this.name+"_attribute")[0];
this.hiddendata[1].value = vm.value;
var vm=document.getElementsByName(this.name+"_operation")[0];
this.hiddendata[2].value = vm.options[vm.selectedIndex].value;
var vm=document.getElementsByName(this.name+"_operand")[0];
this.hiddendata[3].value = vm.value;
var vm=document.getElementsByName(this.name+"_value")[0];
this.hiddendata[6].value = vm.value;
return true;
}
this.showCommand = function(row, noflag, pos) {
var cmd = "";
cmd +=row["Action"] + " condition";
cmd += " \"" + row["Attribute"] + "\" " + row["Operation"];
if (row["Operation"] != "value-of") {
cmd += " \"" + row["Operand"] + "\"";
cmd += " set-value " + row["Value"];
}
if (noflag)
return new Array("no " + cmd);
else {
if (pos!=null)
return new Array(cmd + " position " + pos);
return new Array(cmd);
}
}
this.postAddNewRow = function (fieldname) {
for (var i=0; i<this.handlerObj.header.length; i++) {
this.hiddendata[i] = document.getElementsByName("txt_"+this.handlerObj.id+"_"+WebUtil.rSpace(this.handlerObj.header[i]))[0];
}
}
}
ServerGroupRuleCustomObj.prototype = new tableEventHandler;
customMethods = new Array();
var cm=new MTabularCustomObj("server_group_prof");
sg0CustomObj = new ServerGroupCustomObj("sg0CustomObj", 2);
sg1CustomObj = new ServerGroupRuleCustomObj("sg1CustomObj", 3);
cm.evtHandler[2] = sg0CustomObj;
cm.evtHandler[3] = sg1CustomObj;
cm.title[2]="Servers";
cm.title[3]="Server Rules";
cm.addbtmflag[2]=true;
cm.addbtmflag[3]=false;
cm.comp_rules  = function(r1, r2, cv) {
if(!cv) return true;
var cr1 = new Array(), cr2 = new Array(), key="";
for(var j=0; j<cv.length; j++) {
var cid = cv[j];
cr1[cid] = r1[cid];
cr2[cid] = WebUtil.trimString(r2[cid]);
}
for(key in cr1) {
if(cr1[key] != cr2[key])
return false;
}
return true;
}
cm.rules_exist = function(r, t) {
var h         = t.tableObj.header;
var comp_vals = new Array(h[1], h[2], h[3], h[4]);
var e_data    = t.getData();
var flag      = new Array(false);
var cflag     = false;
for(var i=0; i<e_data.length && !cflag; i++) {
cflag = this.comp_rules(r, e_data[i], comp_vals)
if(cflag) {
return new Array(cflag, i);
}
}
return flag;
}
cm.add = function (tid,serverrule) {
if(serverrule != true){
if (!this.evtHandler[tid].showData()) {
return;
}
this.tbl[tid].addRow(this.addbtmflag[tid]);
this.evtHandler[tid].callback(this.tbl[tid].getData());
this.refresh();
}else{
var rowData = new Array();
var t = this.tbl[tid];
var h = t.tableObj.header;
var tn, tn_div, rflag=-1;
if (!this.evtHandler[tid].showData()) {
return;
}
for(var i=0; i<h.length; i++) {
tn = "txt_"+t.tableObj.id+"_"+WebUtil.rSpace(h[i]);
tn_div = document.getElementsByName(tn)[0];
if(tn_div) {
rowData[h[i]] = tn_div.value;
} else {
rowData[h[i]] = "";
}
}
if(rowData[h[1]] == ''){
alert("Please provide a valid attribute");
return;
}
if(rowData[h[2]] != "value-of") {
if(rowData[h[3]].length == 0) {
alert("Please provide a valid operand value.");
return;
}
if(rowData[h[5]] == "set role" && rowData[h[6]].length == 0) {
alert("Please select a valid role value.");
return;
} else if(rowData[h[4]] == "set vlan" && rowData[h[5]].length == 0) {
alert("Please select a valid VLAN value.");
return;
}
}
rflag = this.rules_exist(rowData, t);
if(!rflag[0]) {
t.addRow(this.addbtmflag[tid]);
} else if(rflag[0]) {
alert("Server rule is already present.\nPlease remove the duplicate rule before adding another one.");
return;
}
this.evtHandler[tid].callback(this.tbl[tid].getData());
this.refresh();
}
}
customMethods[cm.name]=cm;
var cm1 = new STabularCustomObj("ids_nw_probing_signature_prof","ids network-probing-signature");
sCustomObj1 = new SignatureCustomObj("sCustomObj1");
cm1.evtHandler = sCustomObj1;
customMethods[cm1.name]=cm1;
cm2 = new TabularCustomObj("ids_dos_signature_prof","ids dos-signature");
sCustomObj2 = new SignatureCustomObj("sCustomObj2");
cm2.evtHandler = sCustomObj2;
cm2.add = function () {
this.evtHandler.showData(this.evtHandler.cmdtree);
this.tbl.addRow();
buf = this.showContent(this.tbl.show());
var vm = WebUtil.show("customShow", true);
if (vm)
vm.innerHTML = buf;
};
customMethods[cm2.name]=cm2;
cm3 = new TabularCustomObj("ids_impersonation_signature_prof","ids impersonation-signature");
sCustomObj3 = new SignatureCustomObj("sCustomObj3");
cm3.evtHandler = sCustomObj3;
cm3.add = function () {
this.evtHandler.showData(this.evtHandler.cmdtree);
this.tbl.addRow();
buf = this.showContent(this.tbl.show());
var vm = WebUtil.show("customShow", true);
if (vm)
vm.innerHTML = buf;
};
customMethods[cm3.name]=cm3;
cm4 = new TabularCustomObj("ids_unauth_dev_signature_prof","ids unauthorized-device-signature");
sCustomObj4 = new SignatureCustomObj("sCustomObj4");
cm4.evtHandler = sCustomObj4;
cm4.add = function () {
this.evtHandler.showData(this.evtHandler.cmdtree);
this.tbl.addRow();
buf = this.showContent(this.tbl.show());
var vm = WebUtil.show("customShow", true);
if (vm)
vm.innerHTML = buf;
};
customMethods[cm4.name]=cm4;
cm5 = new TabularCustomObj("ids_atmpt_intrusion_signature_prof","ids attempted-intrusion-signature");
sCustomObj5 = new SignatureCustomObj("sCustomObj5");
cm5.evtHandler = sCustomObj5;
cm5.add = function () {
this.evtHandler.showData(this.evtHandler.cmdtree);
this.tbl.addRow();
buf = this.showContent(this.tbl.show());
var vm = WebUtil.show("customShow", true);
if (vm)
vm.innerHTML = buf;
};
customMethods[cm5.name]=cm5;
cm6 = new TabularCustomObj("ids_signature_prof","ids signature-profile");
sCustomObj6 = new SignatureCustomObj("sCustomObj6");
cm6.evtHandler = sCustomObj6;
cm6.add = function () {
try {
this.evtHandler.showData(this.evtHandler.cmdtree);
} catch (e) {
return;
}
var cname = "txt_"+this.tbl.tableObj.id+"_"+WebUtil.rSpace("Parameter");
var vm = document.getElementsByName(cname)[0];
if (vm) {
var parm = vm.value;
var multmode = false;
for (var i=0; i<sCustomObj6.cmdtree.param.length; i++) {
if (parm==sCustomObj6.cmdtree.param[i].displayname) {
multmode = sCustomObj6.cmdtree.param[i].multmode;
break;
}
}
if (!multmode) {
for (var i=0; i<=this.tbl.tableObj.dataArr.length; i++) {
if (this.tbl.tableObj.dataArr[i] && this.tbl.tableObj.dataArr[i].Parameter == parm) {
alert("Only single entry for " + parm + " is allowed");
return;
}
}
}
}
this.tbl.addRow();
buf = this.showContent(this.tbl.show());
var vm = WebUtil.show("customShow", true);
if (vm)
vm.innerHTML = buf;
};
customMethods[cm6.name]=cm6;
function SSOTabularCustomObj(name) {
this.name = name;
this.tbl = null;
this.overrrideAdd = null;
this.evtHandler = null;
this.title = null;
this.header = new Array("Number", "URL Name", "URL");
this.pObj = null;
this.parseData = function (dataNode, noEvent, showDefault) {
var ctrl = new Array();
ctrl = ctrl.concat(this.parse(dataNode, noEvent, showDefault));
return ctrl;
}
this.add = function () {
if (!this.evtHandler.validateData(this.tbl.getData())) {
return;
}
this.tbl.addRow();
this.sortTableData();
this.refresh();
}
this.modify = function(item, index){
var tbl = document.getElementById('customTableShow').getElementsByTagName('table')[0];
var active_row = tbl.rows.item(index + 2);
var colmn = active_row.cells.item(2);
var value = colmn.innerHTML;
colmn.innerHTML = '<input type = "text" style = "width: 90%" id="'+item+'_txt_'+index+'" value = "'+ value +'"/>'
var input_txt = document.getElementById(item+'_txt_'+index);
input_txt.focus();
var othis = this;
input_txt.onblur = function() {
if(this.value == '' ) {
colmn.innerHTML = value;
} else {
colmn.innerHTML = this.value;
othis.tbl.tableObj.dataArr[index].URL = this.value;
}
}
}
this.del = function (index) {
this.tbl.delRow(index);
this.sortTableData();
this.refresh();
}
this.refresh = function () {
var buf = "";
if (this.tbl != null) {
buf += this.showContent(this.tbl.show());
}
var vm = WebUtil.show("customTableShow", true);
if (vm) {
vm.innerHTML = buf;
}
}
this.show = function (pObj) {
if (index == null) {
index = 0;
}
handler = new Array();
handler['add'] = "customMethods['" + this.name + "'].add";
handler['delete'] = "customMethods[\"" + this.name + "\"].del";
handler['modify'] = "customMethods[\"" + this.name + "\"].modify";
handler['cancel'] = "customMethods['" + this.name + "'].refresh";
flags = new Array();
flags['add'] = (isMaster && !pObj.noedit);
flags['delete'] = (isMaster && !pObj.noedit);
flags['modify'] = (isMaster && !pObj.noedit);
flags['cancel'] = (isMaster && !pObj.noedit);
this.pObj = pObj;
var ctrls = pObj.ctrls;
var buf = "";
var addable = null;
buf += "<tr><td id=\"customTableShow\" colspan=2>";
if(!ctrls || ctrls.lenth <= 0){
buf+= '<div> No configuration available </div> </td></tr>';
return this.showContent(buf);
}
for (var i = 0; i < ctrls.length; i++) {
if (ctrls[i].header && ctrls[i].header.length > 0) {
var tbl = new lightTableObj(this.name + "_" + i, "master", ctrls[i].header, flags, handler, addable, ctrls[i].data);
tbl.title = this.title;
var tblObj = tbl.tableObj;
this.evtHandler.init(tblObj.id, tblObj.header, tblObj.addable, tblObj.handler, tblObj.colWidth);
this.tbl = tbl;
tbl.evtHandler = this.evtHandler;
this.sortTableData();
tbl.show = function () {
var tableHTML = "";
tableHTML += "<table class=\"datatable zebrastrip\" width=100% border=0><tbody>";
numofCol = this.tableObj.header.length;
if (this.tableObj.actionCol) {
numofCol++;
}
tableHTML += "<tr class='datatableplaintr'><td colspan=" + numofCol + "><div class=\"staticheader\"><h3>" + this.title + "</h3></div></td></tr><tr>";
for (var hIndex = 0; hIndex < this.tableObj.header.length; hIndex++) {
tableHTML += "<th width=\"" + (100 / this.colWidth) + "%\">" + this.tableObj.header[hIndex] + "</th>";
}
if (this.tableObj.actionCol) {
tableHTML += "<th width=\"" + (100 / this.colWidth) + "%\">Actions</th>";
}
tableHTML += "</tr>";
var dataLength = this.tableObj.dataArr.length;
if (dataLength == 0) {
tableHTML += "<tr><td valign=top colspan=" + numofCol + ">No configuration available</td></tr>";
}
for (var index = 0; index < dataLength; index++) {
tableHTML += "<tr>";
for (var subIndex = 0; subIndex < this.tableObj.header.length; subIndex++) {
var header = this.tableObj.header[subIndex];
var dataArr = this.tableObj.dataArr;
var fqdnlist = "";
tableHTML += "<td valign=top>" + this.tableObj.dataArr[index][this.tableObj.header[subIndex]] + "</td>";
}
if (this.tableObj.actionCol) {
tableHTML += "<td nowrap valign=top>";
var modifyHandler = (this.tableObj.handler['modify'] != null) ? this.tableObj.handler['modify'] : "";
var deleteHandler = (this.tableObj.handler['delete'] != null) ? this.tableObj.handler['delete'] : "";
if (this.tableObj.switchRole.toLowerCase() == 'master') {
if (this.tableObj.flags['modify']) {
tableHTML += this.Btn(2, modifyHandler + "(\"" + this.evtHandler.handlerObj.id + "\"," + index + ")") + "&nbsp;";
}
if (this.tableObj.flags['delete']) {
tableHTML += this.Btn(4, deleteHandler + "(" + index + ")");
}
} else {
if (this.tableObj.flags['modify']) {
tableHTML += this.Btn(3, modifyHandler + "(" + index + ")");
}
}
tableHTML += "</td>";
}
tableHTML += "</tr>";
}
tableHTML += "</tbody></table>";
if (this.tableObj.flags['add'] && this.tableObj.switchRole.toLowerCase() == 'master' && this.tableObj.dataArr.length < 20) {
tableHTML += "<div id='" + this.tableObj.id + "_div'>" + this.Btn(5, "onAddNewRow(\"" + this.tableObj.id + "\", \"" + this.tableObj.header[0] + "\"," + this.evtHandler.name + ")") + "</div>";
}
return tableHTML;
}
buf += tbl.show();
}
}
buf += "</td></tr>";
this.pObj = pObj;
return this.showContent(buf);
}
this.buildCommands = function (saveAsMode) {
var cmds = new Array();
var newRows = this.tbl.getData();
var oldRows = saveAsMode ? new Array() : this.pObj.ctrls[0].data;
for (var i = 0; i < oldRows.length; i++) {
var found = false;
for (var j = 0; j < newRows.length; j++) {
if (this.tbl.compareRow(oldRows[i], newRows[j])) {
found = true;
break;
}
}
if (!found) {
cmds = cmds.concat(this.evtHandler.showCommand(oldRows[i], true));
}
}
for (var i = 0; i < newRows.length; i++) {
var found = false;
for (var j = 0; j < oldRows.length; j++) {
if (this.tbl.compareRow(newRows[i], oldRows[j])) {
found = true;
break;
}
}
if (!found) {
cmds = cmds.concat(this.evtHandler.showCommand(newRows[i], false));
}
}
return cmds;
}
this.getSequences = function () {
var sequenceArr = new Array();
var dataArr = this.tbl.getData();
for (var i = 0; i < dataArr.length; i++) {
sequenceArr.push(parseInt(dataArr[i][this.header[0]]));
}
return sequenceArr;
}
this.sortTableData = function (dataArr) {
var dataArr = this.tbl.getData();
var seqArr = this.getSequences();
var nDataArr = new Array();
var seqOrderMap = new Array();
seqArr.sort(WebUtil.compareInt);
for (var i = 0; i < seqArr.length; i++) {
seqOrderMap[seqArr[i]] = i;
}
for (var i = 0; i < dataArr.length; i++) {
var seq = dataArr[i][this.header[0]];
nDataArr[seqOrderMap[seq]] = dataArr[i];
}
this.tbl.tableObj.dataArr = nDataArr;
}
}
SSOTabularCustomObj.prototype = new TabularCustomObj();
function SSOCustomObj(name, header) {
this.name = name;
this.hiddendata = new Array();
this.header = header;
this.init = function (id, headerArr, addableArr, handlerArr, colWidth) {
this.handlerObj = new Object();
this.handlerObj.id = id;
this.handlerObj.colWidth = colWidth;
this.handlerObj.header = headerArr;
this.handlerObj.addable = addableArr;
this.handlerObj.handler = handlerArr;
}
this.addNewRow = function (id) {
var iHandler = this.handlerObj;
this.divid = this.name;
var len = customMethods['sso_profile'].tbl.tableObj.dataArr.length + 1;
var buf = "";
buf += "<table class=\"datatable\" width=100%><tr>";
buf += "<td>URL Name</td>";
buf += "<td>URL</td>";
buf += "</tr><tr valign=top>";
buf += "<td><input type=\"text\" class=\"text\" name=\"" + this.name + "_url_name\"></td>";
buf += "<td><input type=\"text\" class=\"text\" name=\"" + this.name + "_url\"></td>";
buf += "<td><input " + isMasterEnableString + " type=\"button\" class=\"button\" value=\" Add \" ";
buf += "onclick=\"";
buf += (iHandler.handler['add'] != null) ? iHandler.handler['add'] + "()" : "";
buf += "\"></td>";
buf += "<td><input type='button' class='button' value=' Cancel ' ";
buf += "onclick=\"";
buf += (iHandler.handler['cancel'] != null) ? iHandler.handler['cancel'] + "()" : "";
buf += "\"></td>";
buf += "</tr></table>";
for (var i = 0; i < iHandler.header.length; i++) {
buf += "<input type=hidden value=\"\" name=\"txt_" + id + "_" + WebUtil.rSpace(iHandler.header[i]) + "\">";
}
return buf;
}
this.validateData = function (dataArr) {
var errMsg = "";
var errNum = 1;
var number = dataArr.length + 1;
var url_name = JsspCore.trim(document.getElementsByName(this.name + "_url_name")[0].value);
var url = JsspCore.trim(document.getElementsByName(this.name + "_url")[0].value);
this.hiddendata[0].value = number;
if (url_name) {
this.hiddendata[1].value = url_name;
} else {
errMsg += errNum+++". URL Name cannot be blank";
}
if (url) {
this.hiddendata[2].value = url;
} else {
errMsg += errNum+++". URL cannot be blank";
}
if (errMsg.length > 0) {
alert(errMsg);
return false;
} else {
return true;
}
}
this.showCommand = function (row, noflag) {
var cmd = "idp" + " " + row[header[1]] + " " + row[header[2]];
return noflag ? new Array("no idp" + " " + row[header[1]]) : new Array(cmd);
}
this.postAddNewRow = function (fieldname) {
for (var i = 0; i < this.handlerObj.header.length; i++) {
this.hiddendata[i] = document.getElementsByName("txt_" + this.handlerObj.id + "_" + WebUtil.rSpace(this.handlerObj.header[i]))[0];
}
}
}
SSOCustomObj.prototype = new tableEventHandler;
var cmSSO = new SSOTabularCustomObj("sso_profile");
var ssoProfCustomObj = new SSOCustomObj("ssoProfCustomObj", cmSSO.header);
cmSSO.evtHandler = ssoProfCustomObj;
cmSSO.title = "SSO Profiles";
customMethods[cmSSO.name] = cmSSO;
function DialplanTabularCustomObj(name) {
this.name = name;
this.tbl = null;
this.overrrideAdd = null;
this.evtHandler = null;
this.title = null;
this.header = new Array("Sequence #", "Pattern", "Action");
this.pObj = null;
this.parseData = function (dataNode, noEvent, showDefault) {
var ctrl = new Array();
ctrl = ctrl.concat(this.parse(dataNode, noEvent, showDefault));
return ctrl;
}
this.add = function () {
if (!this.evtHandler.validateData(this.tbl.getData())) {
return;
}
this.tbl.addRow();
this.sortTableData();
this.refresh();
}
this.del = function (index) {
this.tbl.delRow(index);
this.sortTableData();
this.refresh();
}
this.refresh = function() {
var buf = "";
if (this.tbl != null) {
buf += this.showContent(this.tbl.show());
}
var vm = WebUtil.show("customTableShow", true);
if (vm) {
vm.innerHTML = buf;
}
}
this.show = function (pObj) {
if (index == null) {
index = 0;
}
handler = new Array();
handler['add'] = "customMethods['" + this.name + "'].add";
handler['delete'] = "customMethods[\"" + this.name + "\"].del";
handler['cancel'] = "customMethods['" + this.name + "'].refresh";
flags = new Array();
flags['add'] = (isMaster && !pObj.noedit);
flags['delete'] = (isMaster && !pObj.noedit);
flags['cancel'] = (isMaster && !pObj.noedit);
this.pObj = pObj;
var ctrls = pObj.ctrls;
var buf = "";
var addable = null;
buf += "<tr><td id=\"customTableShow\" colspan=2>";
for (var i = 0; i < ctrls.length; i++) {
if (ctrls[i].header && ctrls[i].header.length > 0) {
if (pObj.ptype.match(/^Dialplan Profile$/)) {
ctrls[i].header = this.xlateDialplanHeader(ctrls[i].header);
ctrls[i].data = this.xlateDialplanData(ctrls[i].data, ctrls[i].header);
}
var tbl = new lightTableObj(this.name + "_" + i, "master", ctrls[i].header, flags, handler,
addable, ctrls[i].data);
tbl.title = this.title;
var tblObj = tbl.tableObj;
this.evtHandler.init(tblObj.id, tblObj.header, tblObj.addable, tblObj.handler, tblObj.colWidth);
this.tbl = tbl;
tbl.evtHandler = this.evtHandler;
this.sortTableData();
tbl.show = function() {
var tableHTML = "";
tableHTML += "<table class=\"datatable zebrastrip\" width=100% border=0><tbody>";
numofCol = this.tableObj.header.length;
if (this.tableObj.actionCol) {
numofCol++;
}
tableHTML += "<tr class='datatableplaintr'><td colspan=" + numofCol + "><div class=\"staticheader\"><h3>"
+ this.title + "</h3></div></td></tr><tr>";
for (var hIndex = 0; hIndex < this.tableObj.header.length; hIndex++)  {
tableHTML += "<th width=\"" + (100 / this.colWidth) + "%\">" + this.tableObj.header[hIndex] + "</th>";
}
if (this.tableObj.actionCol) {
tableHTML += "<th width=\"" + (100 / this.colWidth) + "%\">Actions</th>";
}
tableHTML += "</tr>";
var dataLength = this.tableObj.dataArr.length;
if (dataLength == 0) {
tableHTML += "<tr><td valign=top colspan=" + numofCol + ">Dialplan not available</td></tr>";
}
for (var index = 0; index < dataLength; index++) {
tableHTML += "<tr>";
for (var subIndex = 0; subIndex < this.tableObj.header.length; subIndex++) {
var header = this.tableObj.header[subIndex];
var dataArr = this.tableObj.dataArr;
var fqdnlist = "";
tableHTML += "<td valign=top>" + this.tableObj.dataArr[index][this.tableObj.header[subIndex]] + "</td>";
}
if (this.tableObj.actionCol) {
tableHTML += "<td nowrap valign=top>";
var modifyHandler = (this.tableObj.handler['modify'] != null) ? this.tableObj.handler['modify'] : "";
var deleteHandler = (this.tableObj.handler['delete'] != null) ? this.tableObj.handler['delete'] : "";
if (this.tableObj.switchRole.toLowerCase() == 'master') {
if (this.tableObj.flags['modify']) {
tableHTML += this.Btn(2, modifyHandler + "(\"" + this.evtHandler.handlerObj.id
+ "\"," + index + ")") + "&nbsp;";
}
if (this.tableObj.flags['delete']) {
tableHTML += this.Btn(4, deleteHandler + "(" + index + ")");
}
} else {
if (this.tableObj.flags['modify']) {
tableHTML += this.Btn(3, modifyHandler + "(" + index + ")");
}
}
tableHTML += "</td>";
}
tableHTML += "</tr>";
}
tableHTML += "</tbody></table>";
if (this.tableObj.flags['add'] && this.tableObj.switchRole.toLowerCase() == 'master'
&& this.tableObj.dataArr.length < 20) {
tableHTML += "<div id='" + this.tableObj.id + "_div'>"
+ this.Btn(5, "onAddNewRow(\"" + this.tableObj.id + "\", \""
+ this.tableObj.header[0] + "\"," + this.evtHandler.name + ")" ) + "</div>";
}
return tableHTML;
}
buf += tbl.show();
}
}
buf += "</td></tr>";
this.pObj = pObj;
return this.showContent(buf);
}
this.buildCommands = function(saveAsMode) {
var cmds = new Array();
var newRows = this.tbl.getData();
var oldRows = saveAsMode ? new Array() : this.pObj.ctrls[0].data;
for (var i = 0; i < oldRows.length; i++) {
var found = false;
for (var j = 0; j < newRows.length; j++) {
if (this.tbl.compareRow(oldRows[i], newRows[j])) {
found = true;
break;
}
}
if (!found) {
cmds = cmds.concat(this.evtHandler.showCommand(oldRows[i], true));
}
}
for (var i = 0; i < newRows.length; i++) {
var found = false;
for (var j = 0; j < oldRows.length; j++) {
if (this.tbl.compareRow(newRows[i], oldRows[j])) {
found = true;
break;
}
}
if (!found) {
cmds = cmds.concat(this.evtHandler.showCommand(newRows[i], false));
}
}
return cmds;
}
this.getSequences = function () {
var sequenceArr = new Array();
var dataArr = this.tbl.getData();
for (var i = 0; i < dataArr.length; i++) {
sequenceArr.push(parseInt(dataArr[i][this.header[0]]));
}
return sequenceArr;
}
this.xlateDialplanData = function (data, hdr) {
var ndata = new Array();
if (data.length == 1 && data[0]["Value"] == "N/A") {
return ndata;
}
for (var i = 0; i < data.length; i++) {
if (data[i]["Value"].length > 0 && data[i]["Value"] != "N/A") {
var tokens = data[i]["Value"].split(" ");
var dtable = new Array();
ndata[ndata.length] = dtable;
for (var k = 0; k < hdr.length; k++) {
dtable[hdr[k]] = k == 0 ? parseInt(tokens[k]) : tokens[k];
}
}
}
return ndata;
}
this.xlateDialplanHeader = function (hdr) {
var nhdr = new Array();
nhdr.push(this.header[0]);
nhdr.push(this.header[1]);
nhdr.push(this.header[2]);
return nhdr;
}
this.sortTableData = function (dataArr) {
var dataArr = this.tbl.getData();
var seqArr = this.getSequences();
var nDataArr = new Array();
var seqOrderMap = new Array();
seqArr.sort(WebUtil.compareInt);
for (var i = 0; i < seqArr.length; i++) {
seqOrderMap[seqArr[i]] = i;
}
for (var i = 0; i < dataArr.length; i++) {
var seq = dataArr[i][this.header[0]];
nDataArr[seqOrderMap[seq]] = dataArr[i];
}
this.tbl.tableObj.dataArr = nDataArr;
}
}
DialplanTabularCustomObj.prototype = new TabularCustomObj();
function DialplanCustomObj(name, header) {
this.name = name;
this.hiddendata = new Array();
this.header = header;
this.init = function (id, headerArr, addableArr, handlerArr, colWidth) {
this.handlerObj = new Object();
this.handlerObj.id = id;
this.handlerObj.colWidth = colWidth;
this.handlerObj.header = headerArr;
this.handlerObj.addable = addableArr;
this.handlerObj.handler = handlerArr;
}
this.addNewRow = function (id) {
var iHandler = this.handlerObj;
this.divid = this.name;
var buf = "";
buf += "<table class=\"datatable\" width=100%><tr>";
buf += "<td>Sequence #</td>";
buf += "<td>Pattern</td>";
buf += "<td>Action</td>";
buf += "</tr><tr valign=top>";
buf += "<td><input type=\"text\" class=\"text\" name=\"" + this.name + "_sequence\"></td>";
buf += "<td><input type=\"text\" class=\"text\" name=\"" + this.name + "_pattern\"></td>";
buf += "<td><input type=\"text\" class=\"text\" name=\"" + this.name + "_action\"></td>";
buf += "<td><input " + isMasterEnableString + " type=\"button\" class=\"button\" value=\" Add \" ";
buf += "onclick=\"";
buf += (iHandler.handler['add'] != null) ? iHandler.handler['add'] + "(" + index + ")" : "";
buf += "\"></td>";
buf += "<td><input type='button' class='button' value=' Cancel ' ";
buf += "onclick=\"";
buf += (iHandler.handler['cancel'] != null) ? iHandler.handler['cancel'] + "()" : "";
buf += "\"></td>";
buf += "</tr></table>";
for (var i = 0; i < iHandler.header.length; i++) {
buf += "<input type=hidden value=\"\" name=\"txt_" + id + "_" + WebUtil.rSpace(iHandler.header[i]) + "\">";
}
return buf;
}
this.validateData = function (dataArr) {
var errMsg = "";
var errNum = 1;
var sequence = parseInt(JsspCore.trim(document.getElementsByName(this.name + "_sequence")[0].value));
var pattern = JsspCore.trim(document.getElementsByName(this.name + "_pattern")[0].value);
var action = JsspCore.trim(document.getElementsByName(this.name + "_action")[0].value);
var found = false;
for (var i = 0; i < dataArr.length; i++) {
if (dataArr[i][this.header[1]] == pattern) {
found = true;
break;
}
}
if (found) {
errMsg += errNum++ + ". Pattern already exists\n";
}
if (!isNaN(sequence) && sequence >= 100 && sequence <= 65535) {
for (var i = 0; i < dataArr.length; i++) {
found = false;
if (dataArr[i][this.header[0]] == sequence) {
found = true;
break;
}
}
if (!found) {
this.hiddendata[0].value = sequence;
} else {
errMsg += errNum++ + ". Sequence number already exists";
}
} else {
errMsg += errNum++ + ". Sequence number should be in the range 100-65535";
}
var REGEX_FOR_RANGE = new RegExp(/\[([0-9]-[0-9])\]/g);
if (pattern && pattern.match(new RegExp(/^[+XZN\.\[0-9][XZN\.\[\]0-9-]{0,31}$/))
&& pattern.match(new RegExp(/\..+$/))==null
&& pattern.replace(/^[+]/, "").match(new RegExp(/^[XZN\.\[\]0-9-]{1,31}$/))
&& pattern.replace(/^[+]/, "").replace(REGEX_FOR_RANGE, "").match(new RegExp(/^[XZN\.0-9]*$/))) {
var passed = true;
var tokens = pattern.match(REGEX_FOR_RANGE);
for (var i in tokens) {
var regex = tokens[i].match(new RegExp(/\[([0-9])-([0-9])\]/));
if (!regex) {
errMsg += (errMsg.length > 0 ? "\n" : "") + errNum++ + ". Pattern has an improper range";
passed = false;
break;
} else if (regex[1] >= regex[2]) {
errMsg += (errMsg.length > 0 ? "\n" : "") + errNum++ + ". Pattern has an improper range";
passed = false;
break;
}
}
if (passed) {
this.hiddendata[1].value = pattern;
}
} else {
errMsg += (errMsg.length > 0 ? "\n" : "") + errNum++ + ". Pattern should not be more than 32 character,"
+ " must start with '+', 'X', 'Z', 'N', '.', '[', or '0-9' and the rest must not have characters other"
+ " than 'X', 'Z', 'N', '.', '[', '-', ']' and '0-9',"
+ " and no characters after '.'";
}
if (action && action.match(new RegExp(/^[0-9]{0,30}%e$/))) {
this.hiddendata[2].value = action;
} else {
errMsg += (errMsg.length > 0 ? "\n" : "") + errNum++ + ". Action should not be more than 32 character,"
+ " must end with '%e' and must not have non-numerical characters";
}
if (errMsg.length > 0) {
alert(errMsg);
return false;
} else {
return true;
}
}
this.showCommand = function (row, noflag) {
var cmd = "dialplan " + row[header[0]] + " " + row[header[1]] + " " + row[header[2]];
return noflag ? new Array("no " + cmd) : new Array(cmd);
}
this.postAddNewRow = function (fieldname) {
for (var i = 0; i < this.handlerObj.header.length; i++) {
this.hiddendata[i] = document.getElementsByName("txt_" + this.handlerObj.id + "_"
+ WebUtil.rSpace(this.handlerObj.header[i]))[0];
}
}
}
DialplanCustomObj.prototype = new tableEventHandler;
var cm7 = new DialplanTabularCustomObj("dialplan_prof");
var dpCustomObj = new DialplanCustomObj("dpCustomObj", cm7.header);
cm7.evtHandler = dpCustomObj;
cm7.title = "Dialplans";
customMethods[cm7.name] = cm7;
function ProfileBuilder(name, cmd, display, feature, params, opts)
{
this.name = name;
this.cmd = cmd;
this.display = display;
this.params = params;
this.feature = feature;
this.opts = opts;
this.buildProfile= function(parent, evt, selval, inst, priority)
{
var pname = this.name;
if (parent.id)
pname = parent.id + pname;
var pdisplay = this.display;
var pcmd = this.cmd;
var acmd = this.cmd;
var pfmt = null;
var isopt = false;
var noedit = false;
var nonew = false;
if (this.opts && this.opts["custom_show"]) {
pfmt = customMethods[this.name];
}
if (inst != null && inst.opts!=null) {
if (inst.opts["optional"]) {
isopt = true;
}
} else {
if (this.opts && this.opts["optional"]) {
isopt = true;
}
}
if (parent.params && parent.params[pdisplay]) {
var profopts = parent.params[pdisplay].opts;
if (profopts && profopts["noedit"]) {
noedit = true;
}
if (profopts && profopts["nonew"]) {
nonew = true;
}
}
if (inst!=null)
{
acmd = inst.subcmd;
pname = inst.name;
pdisplay = inst.label;
if (inst.opts!=null && inst.opts["multiple"])
{
var prof = new MultProfileObject(parent, evt, pname, pdisplay, pcmd, acmd, selval, pfmt, this.feature, this.params, isopt, true);
prof.priority = priority;
prof.containsChildProfile = false;
prof.noedit = noedit;
prof.nonew = nonew;
if (this.params && this.params[""]) {
for (i in this.params[""]) {
if (this.params[""][i].ctype=="profile") {
prof.containsChildProfile = true;
break;
}
}
}
return prof;
}
}
if (debugFlag && pdisplay==debugProfile)
alert("Debug building profile:"+pname);
if (evt && evt.proflist)  {
var prof = evt.proflist.get(pname);
if (prof) {
if (debugFlag && prof.ptype==debugProfile)
alert("Debug Returning prof:"+prof.ptype+":"+prof.ctime.toString());
prof.sprof = selval;
return prof;
}
}
var prof = new ProfileObject(parent, evt, pname, pdisplay, pcmd, acmd, selval, pfmt, this.feature, this.params, isopt, true);
prof.containsChildProfile = false;
prof.noedit = noedit;
prof.nonew = nonew;
if (this.params && this.params[""]) {
var i=null;
for (i in this.params[""]) {
if (this.params[""][i].ctype=="profile") {
prof.containsChildProfile = true;
break;
}
}
}
return prof;
}
this.buildProfileType = function(parent, evt, selval, inst)
{
var pname = this.name;
if (parent && parent.id)
pname = parent.id + pname;
var pdisplay = this.display;
var pcmd = this.cmd;
var acmd = this.cmd;
var pfmt = null;
var isopt = false;
if (this.opts && this.opts["custom_show"]) {
pfmt = customMethods[this.name];
}
if (this.opts && this.opts["optional"]) {
isopt = true;
}
if (this.opts && this.opts["single"]) {
var prof = new SingleProfileTypeObject(parent, evt, pname, pdisplay, pcmd, acmd, null, pfmt, this.feature, this.params, isopt, true);
prof.containsChildProfile = false;
if (this.params && this.params[""]) {
for (i in this.params[""]) {
if (this.params[""][i].ctype=="profile") {
prof.containsChildProfile = true;
}
}
}
return prof;
}
if (inst!=null) {
acmd = inst.subcmd;
pname = inst.name;
if (parent.id)
pname = parent.id + pname;
pdisplay = inst.label;
if (inst.opts!=null && inst.opts["multiple"]) {
var prof = new ProfileObject(parent, evt, pname, pdisplay, pcmd, acmd, selval, pfmt, this.feature, this.params, isopt, true);
prof.containsChildProfile = false;
if (this.params && this.params[""]) {
for (i in this.params[""]) {
if (this.params[""][i].ctype=="profile") {
prof.containsChildProfile = true;
break;
}
}
}
return prof;
}
}
if (debugFlag && pdisplay==debugProfile)
alert("Debug building profile:"+pname);
if (evt && evt.proflist)  {
var prof = evt.proflist.get(pname);
if (prof) {
if (debugFlag && prof.ptype==debugProfile)
alert("Debug Returning prof:"+prof.ptype+":"+prof.ctime.toString());
prof.sprof = selval;
return prof;
}
}
var prof = new ProfileTypeObject(parent, evt, pname, pdisplay, pcmd, acmd, selval, pfmt, this.feature, this.params, isopt, true);
prof.containsChildProfile = false;
if (this.params && this.params[""]) {
for (i in this.params[""]) {
if (this.params[""][i].ctype=="profile") {
prof.containsChildProfile = true;
}
}
}
return prof;
}
}
function APProfiler(name)
{
this.apgroups = new Array("default");
this.cls = "APProfiler";
this.grpObj = null;
this.name = name;
this.proflist = new ProfileCollection();
this.mplist = new Array();
this.profileset = null;
this.changedProfiles = new Array();
this.summarytabs=new Array();
this.summarytabs["APGroup"]="AP Group";
this.summarytabs["APName"]="AP Specific";
this.catlist = new Array();
this.spage=null;
with (ProfileObject) {
this.getAll = function () {
return new Array();
}
this.updateProfile = function (ptype, id, fromNew) {
var area=document.getElementById(id+"-list");
var master = this.proflist.getByType(ptype);
var buffer=master.showChildEntries();;
area.innerHTML=buffer;
}
this.addProfile = function (ptype, id) {
var vm=document.getElementsByName(id+"-sel")[0];
var area=document.getElementById(id+"-list");
var prio_vm=document.getElementsByName("priority-new")[0];
var priority = (prio_vm && prio_vm.options.length > 0) ? parseInt(prio_vm.options[prio_vm.selectedIndex].value) : null;
if(priority == null && ptype == "Mesh Cluster profile") {
alert("Maximum of 16 Mesh Cluster Profiles have been added, please delete one or more Mesh Cluster Profiles to proceed.");
return;
}
id = decodeText(id);
var m = this.proflist.get(id);
pname = vm.value;
var fromNew = false;
if (vm.value == "--NEW--") {
vm = getInputElement(id+"-new");
pname = vm.value;
if (pname.length==0) {
alert("Please enter a valid profile name");
vm.select();
return;
}
var trimstr = JsspCore.trim(pname);
if (trimstr==null || trimstr.length!=pname.length) {
alert( "Profile name cannot start or end with whitespace");
vm.select();
return;
}
fromNew = true;
}
var profile = new SingleProfileObject(m, m.evt, m.id+pname, m.ptype, m.cmd, m.acmd, pname, m.formatter, m.feature, m.params, m.isopt, true, fromNew )
profile.priority = priority;
profile.containsChildProfile = this.containsChildProfile;
profile.noedit = this.noedit;
paramlist = profile.params;
for (key in paramlist) {
if (paramlist[key].ctype=="profile" && paramlist[key].val==null) {
paramlist[key].val=builders[paramlist[key].selections[0]].buildProfile(m, m.evt, "default", paramlist[key], priority);
}
}
if (fromNew) {
profile.ctrls=new Array();
profile.lastpname = pname;
}
m.expandProfile();
}
this.delProfile = function (ptype, pid, id) {
id = decodeText(id);
pid = decodeText(pid);
var m = this.proflist.get(pid);
var profile = m.children.del(id);
m.expandProfile();
}
this.cancel = function () {
this.getSummary();
}
this.checkMode = function () {
}
this.showNewGroup = function() {
var tableHTML = "<INPUT " + isMasterEnableString + " class=button type=button value='Add' onclick='";
tableHTML += this.name;
tableHTML += ".addNewEntry()'>&nbsp;";
tableHTML += "<INPUT class=button type=button value='Cancel' onclick='";
tableHTML += this.name;
tableHTML += ".cancelNewGroup()'>";
var vm = document.getElementById("btmcell1");
vm.innerHTML = "<INPUT type=text name='newgroup' value=''>";
var vm = document.getElementById("btmcell2");
vm.innerHTML = tableHTML;
}
this.cancelNewGroup = function() {
var tableHTML = "<INPUT " + isMasterEnableString + " class=button type=button value='New' onclick='";
tableHTML += this.name;
tableHTML += ".showNewGroup()'>";
var vm = document.getElementById("btmcell1");
vm.innerHTML = tableHTML;
var vm = document.getElementById("btmcell2");
vm.innerHTML = "";
}
this.addNewEntry = function() {
var value=null;
var txt = document.getElementsByName("newgroup")[0];
var sel = document.getElementsByName("newgroupsel")[0];
var minSize_apGroup = 1;
var maxSize_apGroup = 63;
if (!txt || txt.value.length==0 || JsspCore.trim(txt.value)==null || JsspCore.trim(txt.value).length!=txt.value.length) {
if (!sel || sel.selectedIndex==0) {
alert("Please enter a valid Name");
return;
} else {
for (var i=0; i<this.grpObj.plist.length; i++) {
if (this.grpObj.plist[i] == sel.value) {
alert("Entry '"+ sel.value + "' already exists");
return;
}
}
value = sel.value;
}
} else {
if(txt.value == "" || (txt.value).length < minSize_apGroup || (txt.value).length > maxSize_apGroup){
alert("Please enter a valid name (max: "+maxSize_apGroup+" chars).");
txt.select();
return;
}
for (var i=0; i<this.grpObj.plist.length; i++) {
if (this.grpObj.plist[i] == txt.value) {
alert("Entry '"+ txt.value + "' already exists");
txt.select();
return;
}
}
value = txt.value;
}
cmd = this.grpObj.cmd + " " + escquote(value);
this.executeCommand(cmd, this.getSummary);
}
this.commandCB = function() {
this.getSummary();
}
this.executeCommand = function (cmd, cb) {
var ret = false;
var vm=WebUtil.show('result',true);
vm.innerHTML="";
var myDoc = WebUtil.execXml (WebUtil.execCommandContextXml + "?" + encodeText(cmd));
var dataNode = null;
if(myDoc != null)
dataNode = WebUtil.getResult(myDoc);
var errmsg = WebUtil.isError(dataNode);
var warnflag = (errmsg!=null)?(errmsg.match(/^Warning:/)):null;
if (errmsg!=null && !warnflag)
{
res="<font color='red'>Error processing command '"+htmltext(cmd)+"':"+ errmsg +"</font><br>";
} else {
if (warnflag)
res="<font color='red'>"+errmsg+"</font><br>";
else
res="<font color='blue'>Configuration Updated Successfully</font><br>";
this.commandCB();
ret = true;
}
vm=WebUtil.show('result',true);
vm.innerHTML=res;
return ret;
}
this.deleteEntry = function (entry) {
if(this.grpObj.cmd == "ap-group" && !confirm("Are you sure you want to delete "+decodeText(entry)+"?")) {
return;
}
if (entry!=null && entry.length>0)
cmd = "no " + this.grpObj.cmd + " " + escquote(decodeText(entry));
this.executeCommand(cmd);
}
this.getSummary = function () {
var query = new JsxwQuery();
var entries = this.getAll();
var tableHTML = this.getSHeaderHTML();
var APgroup_APsp = (query.getValue("cls") == null || query.getValue("cls").match('APGroup|APName'));
tableHTML += this.getTabHTML();
tableHTML += "<div id='tabcontentscontainer'>"
tableHTML += "<div id='sectioncontent' class='genericcontainer'>";
if(APgroup_APsp)
tableHTML += "<TABLE class='datatable zebrastrip' style='width:29%'><TBODY>";
else
tableHTML += "<TABLE class=datatable ><TBODY><TR><TH>Name</TH><TH width=25%>Action</TH></TR>";
if(entries.length == 0 && APgroup_APsp ){
tableHTML += "<TR><TD>None Found</TD</TR>";
}else {
for (var i=0; i<entries.length; i++) {
tableHTML += "<TR><TD >"
if(APgroup_APsp ){
tableHTML += "<a href ='#' onclick='"+this.name+".editEntry(\""+encodeText(entries[i])+"\")'>"+htmltext(entries[i]) ;
tableHTML += "</a></TD>";
tableHTML += "<TD style = 'width:10px'><INPUT style='float:right' " + isMasterEnableString + " class=button type=button value='Delete' onclick='"+this.name+".deleteEntry(\""+encodeText(entries[i])+"\")'>";
}else{
tableHTML += htmltext(entries[i]) + "</TD><TD>";
tableHTML += "<INPUT class=button type=button value='Edit' onclick='"+this.name+".editEntry(\""+encodeText(entries[i])+"\")'>&nbsp;";
tableHTML += "<INPUT " + isMasterEnableString + " class=button type=button value='Delete' onclick='"+this.name+".deleteEntry(\""+encodeText(entries[i])+"\")'>";
}
tableHTML += "</TD></TR>";
}
}
tableHTML += "</TBODY></TABLE>";
tableHTML += "</div>";
tableHTML += "<TABLE cellspacing=0 width=100% ><TBODY><TR><TD id=btmcell1>";
tableHTML += "</TD><TD id=btmcell2 width=25%>&nbsp;</TD></TR></TBODY></TABLE>";
tableHTML += "<div id='result'></div>";
tableHTML += "</div>";
var x = document.getElementById ('displayArea');
if(x) {
x.innerHTML = tableHTML;
}
this.cancelNewGroup();
}
this.getSHeaderHTML = function () {
var tableHTML="<h2 class='sectiontitle'><em>Configuration > </em>";
tableHTML += this.summarytabs[this.name];
return WebUtil.headerWithHelp(tableHTML, "help_basic.html#wlan");
}
this.getHeaderHTML = function(apgroup) {
var tableHTML="<h2 class='sectiontitle'><em>Configuration > ";
tableHTML += this.summarytabs[this.name];
tableHTML += "  > </em> ";
if (apgroup==null)
tableHTML+="New </h2>";
else
tableHTML+="Edit \"" + htmltext(apgroup) + "\"</h2>";
return WebUtil.headerWithHelp(tableHTML, "help_basic.html#wlan");
}
this.manage = function (pObj, category)
{
if (pObj!=null)
{
if (pObj.feature && !WebUtil.isLicenseKeysInstalled(pObj.feature, true))
return;
this.catlist[category].manage(pObj);
this.proflist.add(pObj);
} else {
for (i in this.catlist) {
this.catlist[i].manage();
}
this.proflist.clear();
}
}
this.showPanel = function ()
{
var buf = "";
for (key in this.catlist)
{
buf += this.catlist[key].show();
}
return buf
}
this.showTabPanelContent = function (groupname) {
}
this.init = function() {
for (var i=0; i<this.mplist.length; i++)
{
this.mplist[i].init();
}
}
this.editEntry = function(groupname)
{
this.getDetail(decodeText(groupname));
}
this.getDetail = function(groupname) {
var entries = this.getAll();
var q = new JsxwQuery();
if (!groupname) {
groupname=q.getValue("group");
if (groupname==null)
groupname="default";
}
this.groupname = groupname;
this.profileset=q.getValue("profileset");
if (this.profileset==null)
this.profileset="Wireless LAN";
var tableHTML = "";
var hide = "style='display:none'";
var display = "style='display:'";
var disabled = "disabled";
var check = display;
var advAuthDisplay = true;
tableHTML += this.showTabPanelContent(groupname);
var x = WebUtil.show("displayArea", true );
if(x) {
x.innerHTML = tableHTML;
this.spage.setSize();
}
this.init();
}
}
this.toggleCommands = function (srcElt)
{
elt=document.getElementById('commands');
if(elt.style.display=='block')
{
elt.style.display='none';
srcElt.innerHTML='View Commands';
}
else
{
elt.innerHTML="";
elt.style.display='block';
srcElt.innerHTML='Hide Commands';
var buf = "";
var cbuf = "";
var cmdlist = new Array();
buf += "<table>"
buf += "<tr><td>";
if (this.cls=="APNameProfiler") {
for (key in this.catlist) {
cmds = this.catlist[key].buildCommands(true);
cmdlist = cmdlist.concat(cmds);
}
}
for (var j=0; j<cmdlist.length; j++)
{
cbuf += cmdlist[j] + "<br>";
}
sbuf = this.proflist.buildCommands(true);
if (sbuf.length==0 && cbuf.length==0)
sbuf = WebUtil.noChangeMsg;
buf += sbuf + cbuf;
buf += "</td></tr>";
buf += "</table>";
elt.innerHTML = buf;
var vm=WebUtil.show('result',true);
vm.innerHTML="&nbsp;";
}
}
this.executeCommandsCB = function ()
{
if (this.cls!="ProfileManager" && this.cls!="ProfileHelper") {
var apgroup=this.grpObj;
apgroup.getData();
apgroup.getData(this.groupname,true);
for (key in apgroup.category) {
var ctrls = new Array();
var plist = apgroup.category[key]
if (this.catlist[key]==null) {
continue;
}
for (i in plist) {
if (plist[i].ctype != "profile") {
ctrls[ctrls.length] = plist[i];
}
}
this.catlist[key].ctrls = ctrls;
}
}
for (var i=0; i<this.changedProfiles.length; i++) {
if (this.changedProfiles[i].cls!="mult"){
var sprof = this.changedProfiles[i].parent.sprof;
pprof = this.changedProfiles[i].parent;
if (typeof(pprof.ptype)!="undefined") {
pprof.getData(sprof, false);
}
} else {
this.changedProfiles[i].ochildrenname=new Array();
pprof = this.changedProfiles[i].parent;
pprof.getData(pprof.sprof, false, false);
if (lastSelectedProfile.cls=="single" && lastSelectedProfile.parent.id==this.changedProfiles[i].id) {
cprof = this.changedProfiles[i].children.get(lastSelectedProfile.id);
if (cprof)
cprof.expandProfile();
}
}
this.changedProfiles[i].fromNew = false;
this.changedProfiles[i].saveAsMode = false;
this.changedProfiles[i].nsprof = this.changedProfiles[i].sprof;
if (this.changedProfiles[i].cls!="mult"){
this.changedProfiles[i].refreshProfileList();
}
profObj = this.changedProfiles[i];
if (this.cls == "APNameProfiler" && profObj.parent.id == ap_name.name) {
pgrpObj = null;
if (profObj.evt.pgrpObj.params[profObj.ptype]) {
pgrpObj=profObj.evt.pgrpObj.params[profObj.ptype].val;
}
if (pgrpObj!=null) {
buf = pgrpObj.sprof+"/";
} else {
buf = "&nbsp;-&nbsp/";
}
if (profObj.sprof=="")
buf += "&nbsp;-&nbsp;";
else
buf += profObj.sprof;
profObj.refreshlinktext(buf);
} else {
profObj.refreshlinktext(profObj.sprof);
}
}
if (lastSelectedProfile) {
lastSelectedProfile.expandProfile();
lastSelectedProfile.nsprof = lastSelectedProfile.sprof;
lastSelectedProfile.fromNew = false;
lastSelectedProfile.saveAsMode = false;
}
this.changedProfiles.length=0;
}
this.executeCommands = function () {
createFCCDialog(this.cls);
var sts = 0;
for(var p = 0; p < profArrTest.length; p++){
if(profArrTest.length > 0) {
sts++;
}
}
if(sts > 0){
var height = document.body.clientHeight/2;
var width = document.body.clientWidth/2;
var container = document.getElementById("tabcontentscontainer");
if(container){
container.style.position = 'static';
}
document.getElementById("warningModel").style.display = "";
document.getElementById("warningModel").style.height = document.body.clientHeight+"px";
document.getElementById("warningModel").style.width = document.body.clientWidth+"px";
document.getElementById("warningModel").style.left = "0px";
document.getElementById("warningModel").style.top = "0px";
document.getElementById("fccRules_warning_popup").style.display = "";
var warnDivHeight = document.getElementById("fccRules_warning_popup").clientHeight;
var warnDivWidth = document.getElementById("fccRules_warning_popup").clientWidth;
document.getElementById("fccRules_warning_popup").style.left = (width-(warnDivWidth/2))+"px";
document.getElementById("fccRules_warning_popup").style.top = (height-(warnDivHeight/2))+"px";
}else{
this.finalExecuteCommands();
}
}
this.closeFccWarning = function(){
document.getElementById("fccRules_warning_popup").style.display = "none";
document.getElementById("warningModel").style.display = "none";
var container = document.getElementById("tabcontentscontainer");
if(container){
container.style.position = 'relative';
}
}
this.finalExecuteCommands = function (){
profArrTest = [];
var cmdlist = new Array();
var res = "";
var proflist = this.proflist.getArray();
try {
var vm=WebUtil.show('result',true);
if (this.cls=="APNameProfiler") {
for (key in this.catlist) {
var cmds = this.catlist[key].buildCommands(false);
if (cmds.length > 0) {
cmdlist=cmdlist.concat(cmds);
}
}
}
for (var i=0; i<proflist.length; i++)
{
if(proflist[i]=="") continue;
var cmds = new Array();
cmds = proflist[i].buildCommands(false);
if (cmds.length > 0) {
this.changedProfiles[this.changedProfiles.length]=proflist[i];
cmdlist=cmdlist.concat(cmds);
}
}
var failmsg="";
for (var i=0; i<cmdlist.length; i++)
{
var myDoc = WebUtil.execXml (WebUtil.execCommandContextXml + "?" + encodeText(WebUtil.decodeUiValue(cmdlist[i])));
var dataNode = null;
if(myDoc != null)
dataNode = WebUtil.getResult(myDoc);
var errmsg = WebUtil.isError(dataNode);
var warnflag = (errmsg!=null)?(errmsg.match(/^Warning:/)):null;
if (errmsg!=null && !warnflag)
{
if (errmsg.match(/^Warning:/))
failmsg+="<font color='red'>"+errmsg+"</font><br>";
else if(errmsg.match(/^Info\s?:/))
failmsg+="<font color='red'>"+htmltext(cmdlist[i])+"  "+errmsg+"</font><br>";
else
failmsg+="<font color='red'>Error processing command '"+htmltext(cmdlist[i])+"':"+ errmsg +"</font><br>";
} else {
if(warnflag && !errmsg.match("The Federal Communications Commission")) {
failmsg+="<font color='red'>"+ errmsg +"</font><br>";
}
}
}
if (cmdlist.length > 0) {
if (failmsg.length>0) {
res = failmsg;
} else {
res = "<font color='blue'>Configuration Updated Successfully</font><br>";
}
this.executeCommandsCB();
}
} catch (e) {
if (e!="validate failure")
throw(e);
} finally {
WebUtil.stopWait();
vm=WebUtil.show('result',true);
vm.innerHTML=res;
WebUtil.show('commands',false);
}
}
this.getTabHTML = function(pgroup, gname) {
var activeClause = "";
var tableHTML="<UL id=tablist>";
if (pgroup==null) {
for (key in this.summarytabs) {
if (key == this.name) {
activeClause = "class=active";
}
tableHTML += "<LI><A " + activeClause + " href=\"config_apgroup.html?cls="+key+"\" >" + this.summarytabs[key] + "</A></LI>";
activeClause = "";
}
} else {
for (var grp in this.grpObj.category)
{
if (pgroup == grp)
activeClause = "class=active";
var url = "config_apgroup.html?cls="+this.name+"&mode=detail&groupname="+gname+"&profileset="+ grp ;
url = WebUtil.appendSessionId(url);
tableHTML += "<LI><A " + activeClause + " href='javascript:"+this.name+".checkCommand(\""+url+"\")' >" + grp + "</A></LI>";
activeClause = "";
}
}
tableHTML += "</UL>";
return tableHTML;
}
this.checkCommand = function(url) {
var cmd = this.proflist.buildCommands();
if (cmd.length==0 || confirm(this.proflist.discardMsg)) {
location.replace(url);
}
}
}
function APGroupProfiler (name) {
this.name = name;
this.cls = "APGroupProfiler";
this.proflist = new ProfileCollection();
this.getAll = function()
{
this.grpObj.getData();
return this.grpObj.plist;
}
this.getApplyCancelBar = function ()  {
return WebUtil.showApplyCancelCommandBar("", "APGroup.toggleCommands(this)", "WebUtil.startWait(\"APGroup.executeCommands()\")", "APGroup.cancel()", WebUtil.isMaster());
}
this.getApplyBar = function ()  {
return WebUtil.showApplyCommandBar("", "APGroup.toggleCommands(this)", "WebUtil.startWait(\"APGroup.executeCommands()\")", WebUtil.isMaster());
}
this.checkMode = function () {
var q = new JsxwQuery();
var mode=q.getValue("mode");
var group=q.getValue("group");
var UIDFlag = "";
if(mode == "detail") {
UIDFlag = WebUtil.checkUID();
}
if(UIDFlag === false){
WebUtil.loadLandingPage();
}else{
this.grpObj=ap_group.buildProfile(this, this, group);
if (mode == "detail")
this.getDetail();
else {
this.getSummary();
}
}
}
this.showTabPanelContent = function (groupname) {
var tableHTML = "<div>";
var apgroup=this.grpObj;
apgroup.getData();
apgroup.getData(groupname,true);
this.manage();
for (key in apgroup.category) {
var plist = apgroup.category[key]
if (this.catlist[key]==null) {
this.catlist[key]=new Category(key, this);
}
for (i in plist) {
pObj=plist[i].val;
if (pObj!=null) {
this.manage(pObj, key);
}
}
}
var vObj = new Array();
vObj[0] = new Object();
vObj[0].id = "spanel1";
vObj[0].isBorder = false;
vObj[0].height   = 100;
vObj[0].width    = 35;
vObj[0].theader   = "Profiles";
vObj[0].content  = this.showPanel();
vObj[1] = new Object();
vObj[1].id = "spanel2";
vObj[1].isBorder = true;
vObj[1].height   = 100;
vObj[1].width    = 65;
vObj[1].theader    = "Profile Details";
this.spage = new scrollable( vObj, null, true );
tableHTML = this.getHeaderHTML(groupname);
tableHTML += "<div id='tabcontentscontainer' style='position:relative;'>"
tableHTML += this.spage.show();
tableHTML += "</div>";
tableHTML += "<div id='tabcontentscontainer'>"
tableHTML += this.getApplyBar();
tableHTML += "</div>";
tableHTML += "<div id='spanel3' style='display:none;z-index:5000;background-color:#fff;position:absolute;border:1px solid black;";
tableHTML += "top:160px;";
tableHTML += "left:200px;height:450px;width:600px'></div>";
return tableHTML;
}
this.editEntry = function(groupname)
{
location.replace(WebUtil.appendSessionId("config_apgroup.html?mode=detail&group="+groupname,"data"));
}
this.cancel = function()
{
location.replace("config_apgroup.html");
}
this.expandCat = function(catname) {
if (this.catlist[catname].expctrl.state==0) {
this.catlist[catname].showDetail();
} else {
this.catlist[catname].expctrl.collapse();
}
}
}
APGroupProfiler.prototype = new APProfiler;
APGroup = new APGroupProfiler("APGroup");
function APNameProfiler (name) {
this.name = name;
this.cls = "APNameProfiler";
this.apname = null;
this.apgroup = null;
this.proflist = new ProfileCollection();
this.getAll = function () {
this.grpObj.getData();
return this.grpObj.plist;
}
this.getApplyCancelBar = function ()  {
return WebUtil.showApplyCancelCommandBar("", "APName.toggleCommands(this)", "WebUtil.startWait(\"APName.executeCommands()\")", "APName.cancel()", WebUtil.isMaster());
}
this.getApplyBar = function ()  {
return WebUtil.showApplyCommandBar("", "APName.toggleCommands(this)", "WebUtil.startWait(\"APName.executeCommands()\")", WebUtil.isMaster());
}
this.checkMode = function () {
var q = new JsxwQuery();
var mode=q.getValue("mode");
this.grpObj=ap_name.buildProfile(this, this, "default");
this.pgrpObj=ap_group.buildProfile(this, this, "default");
if (mode == "detail") {
if(WebUtil.checkUID()) {
this.apname = q.getValue("group");
var apobj=ApUtil.searchListFor("name",this.apname);
if (apobj!=null && apobj.length>0) {
this.apgroup = apobj[0].apgroup;
this.pgrpObj.getData(this.apgroup, true);
}
this.getDetail(this.apname);
}else{
WebUtil.loadLandingPage();
}
}
else
this.getSummary();
}
this.showTabPanelContent = function (groupname) {
var tableHTML = "";
var apgroup=this.grpObj;
apgroup.getData();
apgroup.getData(groupname,true);
this.manage();
for (key in apgroup.category) {
var ctrls = new Array();
var plist = apgroup.category[key]
if (this.catlist[key]==null) {
this.catlist[key]=new Category(key, this);
}
for (i in plist) {
if(plist[i].ctype == "aggregate_mesh_priority") {
pObj=plist[i].val;
if (pObj!=null) {
this.manage(pObj, key);
}
} else if (plist[i].ctype != "profile") {
ctrls[ctrls.length] = plist[i];
} else {
pObj=plist[i].val;
if (pObj!=null) {
this.manage(pObj, key);
}
}
}
this.catlist[key].ctrls = ctrls;
}
var vObj = new Array();
vObj[0] = new Object();
vObj[0].id = "spanel1";
vObj[0].isBorder = false;
vObj[0].height   = 100;
vObj[0].width    = 35;
var headerstr = "Profiles (";
if (this.apgroup != null)
headerstr += "\""+this.apgroup+"\"";
headerstr += " group / AP specifc value)";
vObj[0].theader   = headerstr;
vObj[0].content  = this.showPanel();
vObj[1] = new Object();
vObj[1].id = "spanel2";
vObj[1].isBorder = true;
vObj[1].height   = 100;
vObj[1].width    = 65;
vObj[1].theader    = "Profile Details";
this.spage = new scrollable( vObj, null, true );
tableHTML = this.getHeaderHTML(groupname);
tableHTML += "<div id='tabcontentscontainer'>"
tableHTML += this.spage.show();
tableHTML += "</div>";
tableHTML += "<div id='tabcontentscontainer'>"
tableHTML += this.getApplyBar();
tableHTML += "</div>";
tableHTML += "<div id='spanel3' style='display:none;z-index:5000;background-color:#fff;position:absolute;border:1px solid black;";
tableHTML += "top:160px;";
tableHTML += "left:200px;height:450px;width:600px'></div>";
return tableHTML;
}
this.showPanel = function ()
{
var buf = "";
for (key in this.catlist)
{
buf += this.catlist[key].show();
}
return buf
}
this.editEntry = function(groupname)
{
location.replace(WebUtil.appendSessionId("config_apname.html?mode=detail&group="+groupname,"data"));
}
this.cancel = function () {
location.replace("config_apname.html");
}
this.showNewGroup = function() {
var tableHTML = "<INPUT " + isMasterEnableString + " class=button type=button value='Add' onclick='";
tableHTML += this.name;
tableHTML += ".addNewEntry()'>&nbsp;";
tableHTML += "<INPUT " + isMasterEnableString + " class=button type=button value='Cancel' onclick='";
tableHTML += this.name;
tableHTML += ".cancelNewGroup()'>";
var vm = document.getElementById("btmcell1");
var buf  = "Enter AP Name <INPUT type=text name='newgroup' value='' onclick='"+this.name+".onChangeNewGroup()'>";
buf += " or <select name=newgroupsel onChange='"
+this.name+".onChangeNewGroupSel()'>";
buf += "<option value=''>--select one from here--</option>";
var aplist = ApUtil.getAll();
for (var i=0; i<aplist.length; i++) {
buf += "<option value='"+aplist[i].name+"'>"+aplist[i].name+"</option>";
}
buf += "</select>";
vm.innerHTML = buf;
var vm = document.getElementById("btmcell2");
vm.innerHTML = tableHTML;
}
this.onChangeNewGroup = function () {
var vm = document.getElementsByName("newgroupsel")[0];
vm.selectedIndex=0;
}
this.onChangeNewGroupSel = function () {
var vm = document.getElementsByName("newgroup")[0];
vm.value="";
}
this.expandCat = function(catname) {
if (this.catlist[catname].expctrl.state==0) {
this.catlist[catname].showOverride(this.pgrpObj, false);
} else {
this.catlist[catname].expctrl.collapse();
}
}
}
APNameProfiler.prototype = new APProfiler;
APName = new APNameProfiler("APName");
function ProfileManager(name)
{
this.name = name;
this.cls = "ProfileManager";
this.pset = null;
this.mplist = new Array();
this.proflist = new ProfileCollection();
this.catlist = new Array()
this.getHeaderHTML = function() {
var tableHTML="<h2 class='sectiontitle'><em>Advanced Services > ";
tableHTML += "</em>All Profile Management";
return WebUtil.headerWithHelp(tableHTML, "help_basic.html#wlan");
}
this.getApplyBar = function ()  {
return WebUtil.showApplyCommandBar("", "ProfileMgr.toggleCommands(this)", "WebUtil.startWait(\"ProfileMgr.executeCommands()\")", WebUtil.isMaster());
}
this.getTabHTML = function(pgroup) {
var activeClause = "";
var tableHTML="<UL id=tablist>";
var proflist = this.proflist.getArray();
proflist.sort(this.sortFunction);
for (var i=0; i<proflist.length; i++)
{
if (pgroup == proflist[i].ptype)
activeClause = "class=active";
tableHTML += "<LI><A " + activeClause + " href=\"config_profmgmt.html?profileset="+ proflist[i].ptype + "\">" + proflist[i].ptype + "</A></LI>";
activeClause = "";
}
tableHTML += "</UL>";
return tableHTML;
}
this.sortFunction = function(obj1, obj2)
{
return obj1.ptype.localeCompare(obj1.ptype);
}
this.showProfile = function()
{
var buf="";
var proflist = this.proflist.getArray();
for (var i=0; i<proflist.length; i++)
{
buf += "<table width=100%><tbody>";
buf += "<tr>";
var profiles = proflist[i];
buf += "<td width=50%>"+profiles.show(false)+"</td>";
buf += "</tr>";
buf += "</tbody></table>";
}
return buf;
}
this.expandCat = function(catname) {
if (this.catlist[catname].expctrl.state==0) {
this.catlist[catname].showMgmt(false);
} else {
this.catlist[catname].expctrl.collapse();
}
}
this.manage = function (pObj, category)
{
if (pObj!=null)
{
if (pObj.feature && !WebUtil.isLicenseKeysInstalled(pObj.feature, true))
return;
if (category) {
this.catlist[category].manage(pObj);
} else {
this.mplist.push(pObj);
}
this.proflist.add(pObj);
} else {
if (this.catlist) {
for (i in this.catlist) {
this.catlist[i].manage();
}
}
if (this.mplist) {
this.mplist.length=0;
}
this.proflist.clear();
}
}
this.getData = function()
{
var i=0;
this.manage();
for (key in categories) {
if (key=="")
continue;
var ctrls = new Array();
var builders = categories[key];
if (this.catlist[key]==null) {
this.catlist[key]=new Category(key, this);
}
for (pkey in builders) {
if (builders[pkey].name == ap_group.name ||
builders[pkey].name == ap_name.name )
continue;
pObj=builders[pkey].buildProfileType(this, this,"default");
this.manage(pObj, key);
}
}
}
this.getDetail = function()
{
this.getData();
var q = new JsxwQuery();
this.pset=q.getValue("profileset");
var tableHTML = "";
var hide = "style='display:none'";
var display = "style='display:'";
var disabled = "disabled";
var check = display;
var vObj = new Array();
vObj[0] = new Object();
vObj[0].id = "spanel1";
vObj[0].isBorder = false;
vObj[0].height   = 100;
vObj[0].width    = 35;
vObj[0].theader   = "Profiles";
vObj[0].content  = this.showPanel();
vObj[1] = new Object();
vObj[1].id = "spanel2";
vObj[1].isBorder = true;
vObj[1].height   = 100;
vObj[1].width    = 65;
vObj[1].theader    = "Profile Details";
var spage = new scrollable( vObj, null, true );
tableHTML = this.getHeaderHTML();
tableHTML += "<div id='tabcontentscontainer'>"
tableHTML += spage.show();
tableHTML += "<div id='spanel4' style='display:none;";
tableHTML += "'></div>";
tableHTML += "</div>";
tableHTML += "<div id='tabcontentscontainer'>"
tableHTML += "<div id='applyArea'>"
tableHTML += this.getApplyBar();
tableHTML += "</div>";
tableHTML += "</div>";
var x = document.getElementById ('displayArea');
if(x) {
x.innerHTML = tableHTML;
spage.setSize();
}
}
this.checkMode = function () {
var q = new JsxwQuery();
this.getDetail();
}
this.removeProfile = function(id) {
id = decodeText(id);
var prof = this.proflist.get(id);
if (confirm("Are you sure you want to remove profile "+WebUtil.decodeUiValue(prof.sprof)+"?")) {
pprof = prof.parent;
for (var key in expandedplist) {
if (expandedplist[key] && expandedplist[key].id==id)
expandedplist[key]=null;
}
cmd = "no " + pprof.cmd + " " + escquote(prof.sprof);
if (this.executeCommand(cmd)) {
this.proflist.del(id);
pprof.expandProfile();
}
}
}
this.showNew = function (id) {
var vm = document.getElementById(id+"-ccol")
proflist = this.proflist.getArray();
for (var i=0; i<proflist.length; i++) {
if (proflist[i].id == id)
proflist[i].showNewProfile();
}
}
this.addProfileType = function(id) {
id = decodeText(id);
var vm = getInputElement(id+"-new");
var sprof = vm.value;
if (sprof.length==0) {
alert("Please enter a valid profile name");
vm.select();
return;
}
if (sprof.match(apgroup_invchars)) {
alert("The following characters are not allowed \\/\"\'<>|+\$&()?*; .");
vm.select();
return;
}
var trimstr = JsspCore.trim(sprof);
if (trimstr==null || trimstr.length!=sprof.length) {
alert( "Profile name cannot start or end with whitespace");
vm.select();
return;
}
proflist = this.proflist.getArray();
for (var i=0; i<proflist.length; i++) {
if (proflist[i].id == id) {
for (var j=0; j<proflist[i].plist.length; j++) {
if (proflist[i].plist[j]==sprof) {
alert("Profile '"+ sprof + "' already exists");
vm.select();
return;
}
}
var pprof = proflist[i];
cmd = pprof.cmd + " " + escquote(sprof);
this.executeCommand(cmd);
pprof.expandProfile();
return;
}
}
}
this.commandCB = function() {
}
this.executeCommandsCB = function ()
{
for (var i=0; i<this.changedProfiles.length; i++) {
var noSelect=false;
if (this.changedProfiles[i].cls!="mult"){
var pname = this.changedProfiles[i].sprof;
var vm = document.getElementsByName(this.changedProfiles[i].id+"-sel")[0];
noSelect = (vm==null);
var vm = getInputElement(this.changedProfiles[i].id+"-new");
if (vm) {
pname = vm.value;
}
var sprof = this.changedProfiles[i].parent.sprof;
pprof = this.changedProfiles[i].parent;
if (pprof.cls!="type" && pprof.cls!="ProfileManager") {
pprof.getData(sprof, false);
}
} else {
this.changedProfiles[i].ochildrenname=new Array();
pprof = this.changedProfiles[i].parent;
if (pprof.cls!="type" && pprof.cls!="ProfileManager") {
pprof.getData(pprof.sprof, false, false);
}
}
if (this.changedProfiles[i].saveAsMode) {
if (noSelect) {
pprof.expandProfile();
pprof.onUnload();
}
plist = this.proflist.getArray();
for (var j=0; j<plist.length; j++) {
if (plist[j].ptype == this.changedProfiles[i].ptype &&
plist[j].sprof == pname) {
lastSelectedProfile = plist[j];
}
}
}
this.changedProfiles[i].fromNew = false;
this.changedProfiles[i].saveAsMode = false;
this.changedProfiles[i].nsprof = this.changedProfiles[i].sprof;
if (this.changedProfiles[i].cls!="mult" || noSelect){
this.changedProfiles[i].refreshProfileList();
}
profObj = this.changedProfiles[i];
profObj.refreshlinktext(profObj.sprof);
}
lastSelectedProfile.expandProfile();
lastSelectedProfile.expctrl.detailstate=1;
lastSelectedProfile.refreshlink();
lastSelectedProfile.fromNew=false;
this.changedProfiles.length=0;
(document.getElementById('t1'))?initT1Tbl():"";
(document.getElementById('t2'))?initT2Tbl():"";
}
}
ProfileManager.prototype = new APProfiler;
ProfileMgr = new ProfileManager("ProfileMgr");
function APProfilerSelector () {
this.checkMode = function () {
var query = new JsxwQuery();
var s = query.getValue("cls");
switch (s) {
case "ProfileMgr":
ArciHelper.setTitle("All Profiles");
ArciNavList.setActive("All Profiles");
ProfileMgr.checkMode();
break;
case "APName":
ArciHelper.setTitle("AP Specific");
ArciNavList.setActive("AP Config");
APName.checkMode();
break;
case "APGroup":
default:
ArciHelper.setTitle("AP Group");
ArciNavList.setActive("AP Config");
APGroup.checkMode();
break;
}
}
}
APProfilerSelector = new APProfilerSelector();
function Category(name, evt)
{
this.name = name
this.evt = evt;
this.ctrls = null;
var re = /(\s+)/g
var id = this.name.replace(re, "");
var clickstr=""+this.evt.name+".expandCat('"+name+"')";
var linkname= "<a onmouseover=\"this.style.cursor='pointer';this.style.color='#00f';\" onmouseout=\"this.style.color='#000';\" onclick=\""+clickstr+"\" >" +truncateProfileDisplay(name)+ "</a>"
this.expctrl = new SplitExpandable(id, clickstr, linkname);
this.mplist = new Array();
this.filled = false;
this.manage = function (pobj) {
if (pobj)
this.mplist.push(pobj);
else
this.mplist=new Array();
}
this.show = function () {
var buf="";
buf += this.expctrl.show();
return buf;
}
this.showMgmt = function () {
var buf="";
for (var i=0; i<this.mplist.length; i++) {
buf += "<table width=100% cellpadding='0' cellspacing='0'>";
buf += "<tr><td ";
buf += " style='border-bottom:0px;border:0;font-size:10px;' ";
buf += " width=4></td>";
buf += "<td ";
buf += " style='border-bottom:0px;border:0;font-size:10px;' ";
buf += ">";
buf += this.mplist[i].show(false);
buf += "</td></tr></table>";
}
this.expctrl.expand(null, buf);
for (var i=0; i<this.mplist.length; i++) {
for (key in expandedplist) {
var expanded = expandedplist[key];
if (expanded && expanded.id.match(this.mplist[i].id)) {
expanded.expandProfile(true);
}
}
}
}
this.showOverride = function (pgrp) {
var buf="";
for (var i=0; i<this.mplist.length; i++) {
buf += "<table width=100% cellpadding='0' cellspacing='0'>";
buf += "<tr><td ";
buf += " style='border-bottom:0px;border:0;font-size:10px;' ";
buf += " width=4></td>";
buf += "<td ";
buf += " style='border-bottom:0px;border:0;font-size:10px;' ";
buf += ">";
buf += this.mplist[i].showOverride(pgrp, false);
buf += "</td></tr></table>";
}
var dbuf="";
dbuf += this.evt.grpObj.detail.show(this.ctrls, false, this.evt.grpObj.isDisabled, true);
this.expctrl.expand(dbuf, buf);
for (var i=0; i<this.mplist.length; i++) {
for (key in expandedplist) {
var expanded = expandedplist[key];
if (expanded && expanded.id.match(this.mplist[i].id)) {
expanded.expandProfile(true);
}
}
}
}
this.showDetail = function () {
var buf="";
for (var i=0; i<this.mplist.length; i++) {
buf += "<table width=100% cellpadding='0' cellspacing='0'>";
buf += "<tr><td ";
buf += " style='border-bottom:0px;border:0;font-size:10px;' ";
buf += " width=4></td>";
buf += "<td ";
buf += " style='border-bottom:0px;border:0;font-size:10px;' ";
buf += ">";
buf += this.mplist[i].show(false);
buf += "</td></tr></table>";
}
this.expctrl.expand(null, buf);
for (var i=0; i<this.mplist.length; i++) {
for (key in expandedplist) {
var expanded = expandedplist[key];
if (expanded && expanded.id.match(this.mplist[i].id)) {
expanded.expandProfile(true);
}
}
}
}
this.buildCommands = function (forDisplay) {
var ncmds = new Array(this.evt.grpObj.cmd + " \"" + this.evt.grpObj.sprof + "\"");
var isExpanded = (this.expctrl.state == 1);
var pcmdlist=new Array();
for (var j=0; j<this.ctrls.length; j++)
{
var cmd = this.ctrls[j].buildCommands(this.name, forDisplay, isExpanded, false);
if (cmd != null)
{
for (var i=0; i<cmd.length; i++) {
if (forDisplay)
cmd[i] = "&nbsp;&nbsp;" + cmd[i];
else
cmd[i] = ncmds+" "+ cmd[i];
}
pcmdlist=pcmdlist.concat(cmd);
}
if (pcmdlist.length>0)
pcmdlist=ncmds.concat(pcmdlist);
}
return pcmdlist;
}
}
function ProfileHelper () {
this.name = "profileHelper";
this.cls = "ProfileHelper";
this.showAll = function (name) {
var vapbuilder = builders[name];
if (vapbuilder!=null) {
vaphelper=vapbuilder.buildProfileType(this, this, "default");
vaphelper.getData();
return vaphelper.plist;
} else {
alert("Unknown profile type " + name);
return new Array();
}
}
this.getAPGroupObject = function (gname) {
var apgroup=ap_group.buildProfile(this, this, "default");
apgroup.getData(gname, true);
return apgroup;
}
this.getAPGroupProfileObject = function (apgroup, pname) {
if (apgroup==null || apgroup.params[pname]==null)
return null;
pobj = apgroup.params[pname].val;
if (pobj.cls == "mult") {
var mobjs = pobj.children.getArray();
for (var i=0; i<mobjs.length; i++) {
mobjs[i].getData(mobjs[i].sprof, true);
}
return mobjs;
} else {
pobj.getData(pobj.sprof, true);
return new Array(pobj);
}
}
this.getAPGroupSSIDProfile = function (apgroup) {
var ssidplist = new Array();
var vaps = profileHelper.getAPGroupProfileObject(apgroup, "Virtual AP");
if (vaps!=null && vaps.length>0) {
for (var i=0; i<vaps.length; i++ ) {
vap=vaps[i];
for (var j=0; j<vap.ctrls.length; j++) {
if (vap.ctrls[j].ctype == "profile" &&
vap.ctrls[j].label == "SSID Profile") {
ssid = vap.ctrls[j].val;
ssid.getData(ssid.sprof, true);
ssidplist[ssidplist.length]=ssid;
}
}
}
}
return ssidplist;
}
this.getProfileObject = function(pname, sprof) {
pbuilder = builders[pname];
if (pbuilder!=null) {
prof = pbuilder.buildProfileType(this, this, sprof);
prof.getData(sprof, true);
return prof;
}
return null;
}
this.manage = function (pObj)
{
if (pObj!=null)
{
if (pObj.feature && !WebUtil.isLicenseKeysInstalled(pObj.feature, true))
return;
this.mplist.push(pObj);
this.proflist.add(pObj);
} else {
this.mplist.length=0;
this.proflist.clear();
}
}
}
function truncateProfileDisplay(profileLabelTxt) {
var labelTmp = profileLabelTxt;
var profileLabelTxtArr = profileLabelTxt.split(" ");
if (WebUtil.trimString(profileLabelTxtArr[profileLabelTxtArr.length - 1]).toLowerCase() == "profile") {
labelTmp = profileLabelTxt.substring(0, profileLabelTxt.length - 7);
}
if(WebUtil.trimString(labelTmp) == "Controller"){
return WebUtil.switchKeyword;
}else{
return labelTmp;
}
}
ProfileHelper.prototype = new APProfiler;
profileHelper = new ProfileHelper();
winHandler = new WinHandler("winHandler");
