var previewprofile="cp-preview";
var writeStarted=false;
function captiveportal(){
this.htmlStr = null;
this.d_logo = null;
this.d_image = null;
this.d_background = null;
this.d_bgcolor = null;
this.d_logintext = null;
this.d_policytext = null;
this.d_loginpage = null;
this.d_welcomepage = null;
this.imgpath = location.protocol + "//"+location.host+"/";
this.changebgover= function(doc){
var tempclass = doc.className;
if(tempclass != 'button-pressed' )
doc.className = 'button-hover';
}
this.changebgout=function(doc){
var tempclass = doc.className;
if(tempclass != 'button-pressed')
doc.className = 'button';
}
this.init= function(){
wzWlanFlow.init();
SetupWizard.setMainHeader();
var str =SetupWizard.getHeader();
var wl_cp = SetupWizard.getDataNode("captive_portal", wzWlanFlow.wlan)
this.d_cptype = SetupWizard.getDataValue("cptype", wl_cp);
if(this.d_cptype == "") this.d_cptype = "template";
var tab_id = (this.d_cptype == "template") ? 0 : 1;
var t_clzz = (this.d_cptype == "template") ? "class='active'" : "";
var c_clzz = (this.d_cptype == "custom") ? "class='active'" : "";
str += "<iframe name='refresh_frame' id='refresh_frame' style='display:none' src=''></iframe>";
str +="<table width='100%' cellpadding=0 cellspacing=0 class='captivemargin' ><tr height='19'><td></td></tr><tr class='wizard-labelcell height' style='padding-top:6px'><td ><input type='checkbox' class = 'radiocheckbox-next' value = 'enable' name= 'enablecaptive' onclick='SetupWizard.currPanelFunc.showcaptiveportal()'>";
str +="<span class='wizard-labelcell'>&nbsp;"+SetupWizard.getMenuValue('captive_enable')+"<span></td></tr>";
if(navigator.appName!="Microsoft Internet Explorer" && navigator.vendor.indexOf("Apple Computer")!=-1) str +="<tr height='25'><td></td></tr>";
str +="<tr class='wizard-labelcell' style='padding-top:8px'><td>";
str += "<div class=fixdiv' id = 'captive_portal' style='display:none;'>";
str += "<div><ul id = 'captivetablist'><li ><a name = 'captivetab' href=# "+t_clzz+" onclick='SetupWizard.currPanelFunc.showTemplateCustomHTML(0)'>";
str += SetupWizard.getMenuValue('templateTitle')+"</a></li>";
str += "<li><a name = 'captivetab' href=# onclick='SetupWizard.currPanelFunc.showTemplateCustomHTML(1)' "+c_clzz+">";
str += SetupWizard.getMenuValue('customTitle')+"</a></li></ul></div>";
str +="<form id='cp-image-form' method='POST' action='/screens/auth/wizard-cp.html' enctype='multipart/form-data' target='refresh_frame' style='display:block;margin-top:0px'>";
str += "<div id='template' class='captivetabcontentscontainer'>";
str += "<table  cellspacing =0 cellpadding =0 border=0 class = wizard-labelcell' width=100% valign='top'>";
str +="<tr height=7px colspan=2><td></td></tr>";
str+="<tr class='wizard-labelcell'><td valign='top'><input type = 'button' class='button-pressed' value='"+SetupWizard.getMenuValue('pagedesignTitle')+"'";
str += " name ='templateButton' style='height:21px;margin:0px' Onclick='SetupWizard.currPanelFunc.pressed(0)' onmouseout='SetupWizard.currPanelFunc.changebgout(this)' onmouseover='SetupWizard.currPanelFunc.changebgover(this)'>";
str += "<input type = 'button' name ='templateButton' class='button' style='height:21px;margin:0px' value='"+SetupWizard.getMenuValue('welcomeText')+"'";
str += " Onclick='SetupWizard.currPanelFunc.pressed(1)' onmouseout='SetupWizard.currPanelFunc.changebgout(this)' onmouseover='SetupWizard.currPanelFunc.changebgover(this)'>";
var internal_guest_node = SetupWizard.getDataNode('internal_guest', wzWlanFlow.wlan)
var internal_guest = SetupWizard.getDataValue("type", internal_guest_node);
if (internal_guest == 'guest'){
str += "<input type = 'button' name ='templateButton' class='button' style='height:21px;margin:0px'  value='"+SetupWizard.getMenuValue('policyText')+"'";
str += " Onclick='SetupWizard.currPanelFunc.pressed(2)'onmouseout='SetupWizard.currPanelFunc.changebgout(this)' onmouseover='SetupWizard.currPanelFunc.changebgover(this)'>";
}
str +="</td>";
str += "<td  rowspan=2 id='preview-image' align='center' width='392px' height='170px' style='padding-bottom:7px'><img id='pimg' src='"+this.imgpath+"/images/cpthumb_default1.jpg'><img id='cplogoimg' style='position:relative;top:-135px;left:0px;display:none' height=10px ></td>";
str +="<tr class='wizard-labelcell height' valign = 'top'><td>";
str +="<div id = 'templatediv0'style ='display:inline'>";
str += "<table class = 'wizard-labelcell' width=100% cellspacing =0  cellpadding = 0 style='vertical-align:top;'><tr class='wizard-labelcell'><td valign = 'top'>";
str +="<input type=hidden name='cb' value='showpics' />";
str +="<input type=hidden name='profile' />";
str +="<input type=hidden name='defaultchoice' />";
str +="<input type=hidden name='enable_cp' value='0' />";
str += "<table class='wizard-datatable' cellpaddig =0 cellspacing =0 border='0'><tbody>";
str += "<tr height='15px'><td colspan='3'></td></tr>";
str += "<tr class='wizard-labelcell height' ><td>"+SetupWizard.getMenuValue('background')+"</td><td colspan='2' width='300px'><select id='custom' style='width:180px;' onchange='SetupWizard.currPanelFunc.showcustom()'>";
var captiveportal=SetupWizard.getDataNode("captive_portal");
var backgroundList = SetupWizard.getDataValue('background', captiveportal);
str += "<option value='customcolor'>Custom Color</option>";
str += "<option value='customimage'>Custom Image</option>";
str += "<option value='defaultimage1' selected>Default Image</option>";
str += "</select>";
str += "</td></tr>";
str +="<tr height='11px'><td colspan='3'></td></tr>";
str += "<tr height='25px'><td id='imagelabel'></td><td id='imageinput' width='300px' colspan='2'></td></tr>";
str += "<tr><td id='teditcell'></td><td colspan='2'></td></tr>";
str += "<tr><td align=right valign='top' colspan='3'><input type=button class='button' value='Refresh >>' onclick='SetupWizard.currPanelFunc.refreshPage()'/></td></tr>"
str += "</tbody></table>";
str += "</td>";
str += "</tr></tbody></table></div>";
str += "<div id = 'templatediv1' style ='display :none;'>";
str += "<br/><span >"+SetupWizard.getMenuValue('welcomeTitle')+"</span><br/>";
str += "<textarea  name='logintext' rows='8' class='captivetextarea' onkeyUp='SetupWizard.currPanelFunc.countChar(this, 16000, \"wcharcount\")'></textarea><div id='wcharcount'></div>";
str += "</div>";
str += "<div id = 'templatediv2' style ='display :none;'>";
str += "<br/><span >"+SetupWizard.getMenuValue('policyTitle')+"</span><br/>";
str += "<textarea  name='policytext' rows='8'class='captivetextarea' onkeyUp='SetupWizard.currPanelFunc.countChar(this, 32000, \"pcharcount\")'></textarea><div id='pcharcount'></div>";
str += "</div>";
str += "</td></tr></table></div>";
str += "<div id = 'customhtml'class='captivetabcontentscontainer' style='display:none;height:100%;padding-top:4px;padding-bottom:10px'>";
str += "<p>"+SetupWizard.getMenuValue('customtext')+"</p>";
str +="<table cellpadding =0 cellspacing=0 style='margin-top:-5px'><tr height='22px;'><td><span class='wizard-labelcell'>"+SetupWizard.getMenuValue('loginpage')+"</span></td></tr>";
var loginbuf = "";
str +="<tr height='22px'><td class='wizard-labelcell' id='loginpagecell'>"+loginbuf+"</td></tr>";
str +="<tr height='11px'><td></td></tr>";
str += "<tr height='22px'><td><span class='wizard-labelcell'>"+SetupWizard.getMenuValue('ccwelcomepage')+"</span></td></tr>";
var welcomebuf = "";
str +="<tr height='22px'><td class='wizard-labelcell' id='welcomepagecell'>"+welcomebuf+"</td></tr>";
str +="<tr height='22px'><td id='editcell'><input type ='button' name ='edit' class='button' value='Edit' onclick='SetupWizard.currPanelFunc.onEditCustom(this)'></td></tr>";
str +="<tr height='11px'><td></td></tr></table>";
str +="</div>";
str += "</form>"
str +="<div><a href='javascript:SetupWizard.currPanelFunc.previewPage()'>Preview current settings</a></div>";
var vm = SetupWizard.getMainPanel();
this.htmlStr = str;
vm.innerHTML = this.htmlStr;
this.getData();
this.onEditCustom();
if(navigator.appName == 'Microsoft Internet Explorer'){
var template = document.getElementById('template')
if(template)
template.style.height = vm.offsetHeight - 290;
var custom = document.getElementById('customhtml');
if(custom)
custom.style.height=vm.offsetHeight - 290;
}
this.showTemplateCustomHTML(tab_id);
if (isfactoryDefault || (this.wired_lan && SetupWizard.deploy == 'remote')){
var header_text  = new wired_access();
header_text.fillHeader();
}
}
this.onEdit = function(elt) {
if (elt && elt.value=="Edit") {
elt.value="Cancel";
} else {
if (elt)
elt.value="Edit";
}
this.showcustom();
}
this.onEditCustom = function(elt) {
var loginbuf = this.d_loginpage;
if (loginbuf == "/auth/index.html") {
loginbuf = "[Default Page]";
} else if (loginbuf.length>0 && loginbuf.lastIndexOf("/")>=0) {
loginbuf = loginbuf.substr(loginbuf.lastIndexOf("/")+1);
}
var welcomebuf = this.d_welcomepage;
if (welcomebuf == "/auth/welcome.html") {
welcomebuf = "[Default Page]";
} else if (welcomebuf.length>0 && welcomebuf.lastIndexOf("/")>=0) {
welcomebuf = welcomebuf.substr(welcomebuf.lastIndexOf("/")+1);
}
if ((this.d_loginpage==null && this.d_welcomepage==null)||(this.d_loginpage=="" && this.d_welcomepage=="") || (elt && elt.value=="Edit")) {
loginbuf = "<input type ='file' name ='loginpage' size='40' class='next'>";
welcomebuf = "<input type ='file' name ='welcomepage' size='40' class='next'>";
if ((this.d_loginpage==null && this.d_welcomepage==null)||(this.d_loginpage=="" && this.d_welcomepage=="")) {
var editcell = document.getElementById("editcell");
editcell.innerHTML = "";
} else {
if (elt)
elt.value="Cancel";
}
} else {
if (elt)
elt.value="Edit";
}
var loginpagevm = document.getElementById("loginpagecell");
var welcomepagevm = document.getElementById("welcomepagecell");
if (loginpagevm) {
loginpagevm.innerHTML = loginbuf;
}
if (welcomepagevm) {
welcomepagevm.innerHTML = welcomebuf;
}
}
this.setEnableCpReq = function(cpvm) {
var enable = document.getElementsByName("enablecaptive")[0];
var cpReqCode = wzWlanFlow.getCpReq();
if(cpReqCode[0] == wzWlanFlow.REQUIRED) {
enable.checked = true;
enable.disabled = (cpReqCode[1] == wzWlanFlow.C_DISABLED);
} else if(cpReqCode[0] == wzWlanFlow.USER_INPUT) {
enable.checked = this.d_enable;
enable.disabled = (cpReqCode[1] == wzWlanFlow.C_DISABLED);
} else if(cpReqCode[0] == wzWlanFlow.NOT_REQUIRED) {
enable.checked = false;
enable.disabled = (cpReqCode[1] == wzWlanFlow.C_DISABLED);
}
}
this.getProfPrefix = function (wlan) {
return SetupWizard.getDataValue("ssid", wlan);
}
this.getProfName = function (prefix) {
return escape(prefix)+"-cp_prof";
}
this.getData = function () {
var wlan=wzWlanFlow.wlan;
if (wlan) {
this.d_ssid = this.getProfPrefix(wlan);
var cp = SetupWizard.getDataNode("captive_portal", wlan)
this.d_enable = eval(SetupWizard.getDataValue("enable", cp));
this.d_cptype = SetupWizard.getDataValue("cptype", cp);
this.d_logo = SetupWizard.getDataValue("logo", cp);
this.d_image = SetupWizard.getDataValue("image", cp);
this.d_background = SetupWizard.getDataValue("background", cp);
this.d_bgcolor = SetupWizard.getDataValue("bgcolor", cp);
this.d_logintext = SetupWizard.getDataValue("welcometext", cp);
this.d_policytext = SetupWizard.getDataValue("policytext", cp);
this.d_loginpage = SetupWizard.getDataValue("loginpage", cp);
this.d_welcomepage = SetupWizard.getDataValue("welcomepage", cp);
this.setEnableCpReq();
this.showcaptiveportal();
var custom = document.getElementById("custom");
if (custom) {
for (var i=0; i<custom.options.length; i++) {
if (custom.options[i].value==this.d_background) {
custom.options[i].selected=true;
break;
}
}
}
var logintext = document.getElementsByName("logintext")[0];
if (logintext) {
logintext.value=this.d_logintext;
}
var policytext = document.getElementsByName("policytext")[0];
if (policytext) {
policytext.value=this.d_policytext;
}
this.showcustom();
var bgcolor = document.getElementsByName("bgcolor")[0];
if (bgcolor) {
bgcolor.value=this.d_bgcolor;
}
this.submitForm("startConfig");
}
}
this.previewPage = function() {
if (document.getElementById('customhtml').style.display=='block') {
this.submitForm("showpreviewimport");
} else {
this.submitForm("showpreview");
}
}
this.countChar = function(vm, max, dname) {
var len=vm.value.length;
if (len>max-1) {
vm.value=vm.value.slice(0, 15999);
}
var d = document.getElementById(dname);
d.innerHTML="("+vm.value.length+" chars)";
}
this.submitForm=function(arg1) {
var f = document.getElementById("cp-image-form");
f.elements["cb"].value = arg1;
if (arg1=="showpreview" || arg1=="showpreviewimport" || arg1=="showpics" ) {
f.elements["profile"].value = previewprofile;
} else {
f.elements["profile"].value = this.getProfName(this.d_ssid);
}
var vm=document.getElementById('custom');
if (vm) {
f.elements["defaultchoice"].value = vm.value;
}
var vm=document.getElementsByName('enablecaptive')[0];
if (vm) {
f.elements["enable_cp"].value = (vm.checked)?1:0;
}
f.submit();
}
this.refreshPage=function() {
SetupWizard.clearerrmsg(document.getElementById('errormsg'));
if (document.getElementById('custom').selectedIndex == 0){
var bgcolor=document.getElementsByName("bgcolor")[0].value;
var intRegexp = new RegExp("^[a-f,0-9,A-F]+$");
if(!bgcolor.match(intRegexp)){
SetupWizard.errmsg("Please enter a valid Hex digits for color.")
return;
}
if (bgcolor.length == 3 || bgcolor.length == 6) ;
else {
SetupWizard.errmsg("Background color has to be either 3 or 6 Hex Digits.");
return ;
}
var bgvm=document.getElementById("colorbg");
bgvm.style.backgroundColor="#"+bgcolor;
}
if(document.getElementById("loadingMsg")){
document.getElementById("pimg").style.display='none';
document.getElementById("loadingMsg").style.display='block';
}
this.submitForm("showpics");
}
this.showTemplateCustomHTML=function(tab){
if(tab == 0){
document.getElementById('template').style.display='block';
document.getElementById('customhtml').style.display='none';
document.getElementsByName('captivetab')[0].className = 'active';
document.getElementsByName('captivetab')[1].className = 'link';
} else {
document.getElementById('template').style.display='none';
document.getElementById('customhtml').style.display='block';
document.getElementsByName('captivetab')[0].className = 'link';
document.getElementsByName('captivetab')[1].className = 'active';
}
}
this.showcaptiveportal=function(){
if (document.getElementsByName('enablecaptive')[0].checked==true)
document.getElementById('captive_portal').style.display = 'block';
else
document.getElementById('captive_portal').style.display = 'none';
}
this.showcustom=function(){
if (document.getElementById('custom').selectedIndex == 1){
var buffer = "<div id='loadingMsg' style='display:none;'>Rendering...</div><img id='pimg' ";
buffer += "src='"+this.d_image+"'";
if (this.d_image == null || this.d_image.length == 0)
buffer += " style='display:none;'";
buffer += " />";
document.getElementById('imagelabel').innerHTML=SetupWizard.getMenuValue('backgroundImage');
var buf = this.d_image;
if (buf.length>0 && buf.lastIndexOf("/")>=0) {
buf = buf.substr(buf.lastIndexOf("/")+1);
}
var vm = document.getElementsByName('cedit')[0];
if (buf=="" || buf==null || (vm && vm.value=="Edit")) {
buf = "<input name='imagefile' type='file' value='image' size ='40'>";
if (vm)
vm.value="Cancel";
} else {
document.getElementById('teditcell').innerHTML = "<input type=button class='button' name='cedit' value='Edit' onclick='SetupWizard.currPanelFunc.onEdit()'>";
}
document.getElementById('imageinput').innerHTML=buf;
document.getElementById('preview-image').innerHTML = buffer;
}else if (document.getElementById('custom').selectedIndex == 0){
var buffer = "<div id='colorbg' style='width:150px;height:150px;";
if (this.d_bgcolor && this.d_bgcolor.length>0)
buffer += "background-color:#"+this.d_bgcolor+";";
buffer += "' ></div>";
document.getElementById('imagelabel').innerHTML = SetupWizard.getMenuValue('backgroundColor');
document.getElementById('imageinput').innerHTML = "<input type='text' name='bgcolor' value='' size ='6' maxlength='6' class = 'textcolor'>&nbsp;"+SetupWizard.getMenuValue('hexcolor');
document.getElementById('preview-image').innerHTML = buffer;
}else{
var buffer= "<img id='pimg' src='"+this.imgpath+"/images/cpthumb_default1.jpg'><img id='cplogoimg' style='position:relative;top:-135px;left:0px;float;";
buffer += "height:10px;";
buffer += (this.d_logo==null || this.d_logo.length==0) ? "display:none;' " : "' ";
buffer += "src='"+this.d_logo+"' />";
document.getElementById('imagelabel').innerHTML = SetupWizard.getMenuValue('logo');
var buf = this.d_logo;
if (buf.length>0 && buf.lastIndexOf("/")>=0) {
buf = buf.substr(buf.lastIndexOf("/")+1);
}
var vm = document.getElementsByName('tedit')[0];
if (buf=="" || buf==null || (vm && vm.value=="Edit")) {
buf = "<input name='logo' type='file' value='image' size ='28'>";
if (vm)
vm.value="Cancel";
} else {
document.getElementById('teditcell').innerHTML = "<input type=button name='tedit' class='button' value='Edit' onclick='SetupWizard.currPanelFunc.onEdit()'>";
}
document.getElementById('imageinput').innerHTML = buf;
document.getElementById('preview-image').innerHTML = buffer;
}
}
this.getTemplateDiv = function () {
var retdivs = new Array();
var selected_button = document.getElementsByName('templateButton');
var selected_div = document.getElementsByTagName('div');
for (var j=0; j<selected_button.length; j++) {
for (var i = 0; i < selected_div.length; i++){
if (selected_div[i].id==("templatediv"+j)) {
retdivs.push(selected_div[i]);
}
}
}
return retdivs;
}
this.pressed = function(id){
var selected_button = document.getElementsByName('templateButton');
var selected_div = this.getTemplateDiv();
var tdimage= document.getElementById('preview-image');
for (var i = 0; i < selected_button.length; i++){
if(id == 0 )
tdimage.style.display='';
else
tdimage.style.display='none';
if (i == id){
selected_button[id].className='button-pressed';
selected_div[id].style.display='inline';
}
else{
selected_div[i].style.display='none';
selected_button[i].className='button';
}
}
}
this.validate = function(){
var bgcolor = document.getElementsByName("bgcolor")[0];
if (bgcolor && bgcolor.value.length>0)
if (!bgcolor.value.match(new RegExp("^[0-9a-fA-F]+$"))){
SetupWizard.errmsg("Please enter a valid Hex digits for color.",bgcolor)
return false;
}
else {
if (bgcolor.value.length == 3 || bgcolor.value.length == 6)
return true;
else
return false;
}
return true;
}
this.setauthroleint = function(wlan){
var role_assignment = SetupWizard.getDataNode("role_assignment", wlan);
var legacyctrls = "Policy Enforcement Firewall";
var isPefInstalled = SetupWizard.isLicInstalled(legacyctrls);
var mssid = SetupWizard.getDataValue("ssid", wlan);
if(isPefInstalled) {
SetupWizard.setDataValue("pre_authroleint", mssid + "-logon", role_assignment, false);
} else {
SetupWizard.setDataValue("pre_authroleint", mssid + "-cp_prof", role_assignment, false);
}
}
this.writeDataXML  = function(){
wzWlanFlow.init();
var wlan=wzWlanFlow.wlan;
if (wlan) {
var cp = SetupWizard.getDataNode("captive_portal", wlan);
var capenab = SetupWizard.getDataNode("enable", cp);
var enable = document.getElementsByName("enablecaptive")[0];
var curWiz = WebUtil.getChildNodes(SetupWizard.menuData[SetupWizard.currTaskID])[0].nodeName;
var legacyctrls = "Policy Enforcement Firewall";
var isPefInstalled = SetupWizard.isLicInstalled(legacyctrls);
var role_assignment = SetupWizard.getDataNode("role_assignment", wlan);
var internalroleassign = SetupWizard.getDataNode("internal", role_assignment);
var profilenames = SetupWizard.getDataNode("profilenames", wlan);
var internal_guest_node = SetupWizard.getDataNode('internal_guest', wlan)
var internal_guest = SetupWizard.getDataValue("type", internal_guest_node);
var chkwiz=(curWiz == 'config_wlan'&& internal_guest == 'internal')||(curWiz == 'config_wiredlan');
if(enable.checked &&  SetupWizard.getDataValue("pre_authroleint", wlan) == "" && chkwiz){
this.setauthroleint(wlan)
}else if(!isfactoryDefault && SetupWizard.getDataValue("pre_authroleint", wlan)!="" ){
var xDoc = CommandBuilder.execCmdReturnResult("show references user-role \""+SetupWizard.getDataValue("pre_authroleint", wlan))+ "\"";
if(xDoc[0] == true && xDoc[1].childNodes.length > 2)
this.setauthroleint(wlan);
}
if(!enable.checked ) {
SetupWizard.setDataValue("cp_cleanup", "false", cp);
}
if((enable.checked && capenab.getAttribute("original") == "true") ||
(!enable.checked && capenab.getAttribute("original") == null)) {
var _ocp_enabled = eval(SetupWizard.getDataValue("enable", cp));
SetupWizard.setDataValue("enable", enable.checked, cp);
if(enable.checked == _ocp_enabled) {
capenab.removeAttribute("flag");
}
} else {
SetupWizard.setDataValue("enable", enable.checked, cp);
}
if (document.getElementById('customhtml').style.display=='block') {
this.submitForm("doWriteImportData");
return true;
} else {
var custom_sel = document.getElementById("custom");
SetupWizard.setDataValue("background", custom_sel.options[custom_sel.selectedIndex].value, cp);
var cpform = document.getElementById("cp-image-form");
if(custom_sel.options[custom_sel.selectedIndex].value == "defaultimage1") {
var logovm= document.getElementsByName("logo")[0];
if (logovm) {
var logo   = logovm.value
if(logo.length > 0) {
var logoArr = logo.split("/");
SetupWizard.setDataValue("logo", logoArr[logoArr.length-1], cp);
}
}
} else if(custom_sel.options[custom_sel.selectedIndex].value == "customimage") {
var cimg = document.getElementsByName("imagefile")[0];
if(cimg && cimg.value.length > 0) {
var cimgArr = cimg.value.split("/");
SetupWizard.setDataValue("image", cimgArr[cimgArr.length-1], cp);
}
} else if(custom_sel.options[custom_sel.selectedIndex].value == "customcolor") {
var bgcolor = document.getElementsByName("bgcolor")[0];
if (bgcolor.value.length > 0) {
SetupWizard.setDataValue("bgcolor", bgcolor.value, cp);
}
}
var logintext = document.getElementsByName("logintext")[0];
if (logintext)
SetupWizard.setDataValue("welcometext", logintext.value, cp);
var policytext = document.getElementsByName("policytext")[0];
if (policytext)
SetupWizard.setDataValue("policytext", policytext.value, cp);
this.submitForm("doWriteData");
return true;
}
}
}
this.summary  = function(pWlan){
var wlan=(pWlan)?pWlan:SetupWizard.getRowData(SetupWizard.currRowIndex, "wlans");
if (wlan) {
var cp = SetupWizard.getDataNode("captive_portal", wlan)
var enable = SetupWizard.getDataValue("enable", cp);
var enableStr = (enable=="true")?"Enabled":"Disabled";
return enableStr;
}
return "";
}
}
function startConfig() {
}
function doWriteData(logo, image) {
wzWlanFlow.init();
var wlan=wzWlanFlow.wlan;
if (wlan) {
var cp = SetupWizard.getDataNode("captive_portal", wlan)
if (logo && logo.length>0)
SetupWizard.setDataValue("logo", logo, cp);
if (image && image.length>0)
SetupWizard.setDataValue("image", image, cp);
SetupWizard.setDataValue("cptype", "template", cp);
}
SetupWizard.nav_controls("NEXT");
}
function doWriteImportData(logo, image) {
var wlan=SetupWizard.getRowData(SetupWizard.currRowIndex, "wlans");
if (wlan) {
var cp = SetupWizard.getDataNode("captive_portal", wlan)
if (logo && logo.length>0)
SetupWizard.setDataValue("loginpage", logo, cp);
if (image && image.length>0)
SetupWizard.setDataValue("welcomepage", image, cp);
SetupWizard.setDataValue("cptype", "custom", cp);
}
SetupWizard.nav_controls("NEXT");
}
function showpreviewimport() {
var l=location;
window.open(l.protocol+"//"+l.hostname+"/cgi-bin/login?profile="+previewprofile, "captiveportal");
}
function showpreview() {
var l=location;
window.open(l.protocol+"//"+l.hostname+"/cgi-bin/login?profile="+previewprofile, "captiveportal");
}
function showpics(logo, cbg) {
if(document.getElementById("loadingMsg")){
document.getElementById("pimg").style.display='block';
document.getElementById("loadingMsg").style.display='none';
}
if (cbg && cbg.length>0) {
var vm=document.getElementById("pimg");
if (vm){
vm.src=cbg;
vm.style.display='block'
var oImage = new Image();
oImage.src = cbg;
oImage.onload = function(){
var actualHeight = this.height;
var actualWidth = this.width;
if(actualHeight < 150 && actualWidth < 150){
vm.style.height = actualHeight;
vm.style.width = actualWidth;
}
else if((actualHeight > 150 && actualWidth >150) && actualHeight > actualWidth){
vm.style.height = 150;
var reduceHeight = actualHeight - 150;
var Width_ratio = (reduceHeight/actualHeight)*actualWidth;
vm.style.width = actualWidth - Width_ratio;
}
else if((actualWidth > 150 && actualHeight >150) && actualWidth > actualHeight){
vm.style.width = 150;
var reduceWidth = actualWidth - 150;
var Height_ratio = (reduceWidth/actualWidth)*actualHeight;
vm.style.height = actualHeight - Height_ratio;
}
}
}
}
if (logo && logo.length>0) {
var vm=document.getElementById("cplogoimg");
if (vm) {
vm.src=logo;
vm.style.display='block';
}
}
}
