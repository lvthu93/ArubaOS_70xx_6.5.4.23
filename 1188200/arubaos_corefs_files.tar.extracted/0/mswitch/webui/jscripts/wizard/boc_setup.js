function bocbasicinfo() {
this.basicFunc = new basicinfo();
this.init = function() {
this.basicFunc.hide_adminpwd = true;
this.basicFunc.init();
}
this.changeDateTimeOpt = function(val, isInit) {
this.basicFunc.changeDateTimeOpt(val, isInit);
}
this.validate = function() {
result = this.basicFunc.validate();
return result;
}
this.writeDataXML = function(){
this.basicFunc.writeDataXML();
}
this.summary = function(){
return this.basicFunc.summary();
}
}
function bocmasterinfo() {
this.init = function() {
var str =SetupWizard.getHeader();
str += "\
<style type='text/css'>\
<!--\
.lbl1 { clear:both;float:left; margin-top:20px }\
.content { float:left }\
.label { clear:both;float:left;width:175px }\
.content, .label {margin-top:5px}\
input {margin-left:0px;}\
-->\
</style>\
<form style='margin:0px;'><table border=0 class='wizard-datatable' cellspacing=0px cellpadding=0 ><tbody>\
<tr height='35px' class='wizard-labelcell'><td valign='bottom'>"+SetupWizard.getMenuValue('boc_master_ip', null)+"</td></tr>\
<tr height='27px' class='wizard-labelcell'><td valign='bottom'><input class='next' type='text' value='" + SetupWizard.getDataValue('boc_master_ip') + "' name='bocip' maxlength='50'></input></td></tr>\
<tr height='45px' class='wizard-labelcell'><td  valign='bottom'> \
<div class='lbl1'>\
<div class='label'>Secured communication:</div>\
<div class='content'>\
<div class='rad'><input class='radiocheckbox' type='radio' id='cert' onclick='SetupWizard.currPanelFunc.setSecure(\"cert\")'>Factory cert-based</div>\
<div class='rad'><input class='radiocheckbox' type='radio' id='skey'  onclick='SetupWizard.currPanelFunc.setSecure(\"skey\")'>Shared key</div>\
</div>\
</div>\
</td></tr>\
<tr><td>\
<div id='preshared'>\
<table border=0 class='wizard-datatable' cellspacing=0px cellpadding=0 ><tbody>\
<tr height='25px' class='wizard-labelcell'><td  valign='bottom'>"+SetupWizard.getMenuValue('boc_shared', null)+"</td></tr>\
<tr height='27px' class='wizard-labelcell'><td  valign='bottom'><input class='next' type='password' value='" + SetupWizard.getDataValue('boc_preshare_key') + "' name='sharedkey' maxlength='65' size=50></input></td></tr>\
<tr height='25px' class='wizard-labelcell'><td  valign='bottom'>Retype "+SetupWizard.getMenuValue('boc_shared', null)+"</td></tr>\
<tr height='27px' class='wizard-labelcell'><td  valign='bottom'><input class='next' type='password' value='" + SetupWizard.getDataValue('boc_preshare_key') + "' name='sharedkey2' maxlength='65' size=50></input></td></tr>\
</tbody></table></div></table></td></tr></tbody></form>";
var vm = SetupWizard.getMainPanel();
vm.innerHTML = str;
$(document).ready(
function(){
sectype = SetupWizard.getDataValue("boc_sectype");
if(sectype == '') sectype='cert';
SetupWizard.currPanelFunc.setSecure(sectype);
});
}
this.validate = function() {
var vm1=document.getElementsByName('bocip')[0];
if(WebUtil.validateIPv4(vm1.value).length>0) {
SetupWizard.errmsg("Invalid IP Address", vm1);
vm1.select();
return false;
}
if($('#skey').attr('checked')) {
var vm2=document.getElementsByName('sharedkey')[0];
if(vm2.value == '') {
SetupWizard.errmsg("Missing pre-shared key", vm2);
vm2.select();
return false;
}
var vm3=document.getElementsByName('sharedkey2')[0];
if(vm3.value == '') {
SetupWizard.errmsg("Please re-enter the pre-shared key", vm3);
vm3.select();
return false;
}
if(vm2.value != vm3.value) {
SetupWizard.errmsg("Pre-shared key doesn't match", vm3);
vm2.select();
return false;
}
}
return true;
}
this.writeDataXML = function(){
var sectype = "skey";
if($('#cert').attr('checked')) {
sectype = "cert";
}
SetupWizard.setDataValue("boc_sectype", sectype);
var vm1=document.getElementsByName('bocip')[0];
SetupWizard.setDataValue("boc_master_ip", vm1.value);
var vm2=document.getElementsByName('sharedkey')[0];
SetupWizard.setDataValue("boc_preshare_key", vm2.value);
}
this.summary = function(){
var str = "IP: " + SetupWizard.getDataValue("boc_master_ip") + "<br/>";
if(SetupWizard.getDataValue("boc_sectype")=="cert") {
str += "Factory cert based IPSec";
} else {
str += "Shared key: ********";
}
return str;
}
this.setSecure = function(e) {
if(e=='cert') {
$('#preshared').hide();
$('#cert').attr('checked', true);
$('#skey').attr('checked', false);
} else {
$('#preshared').show();
$('#cert').attr('checked', false);
$('#skey').attr('checked', true);
}
return;
}
}
function bocuplink() {
this.init = function() {
wireip = SetupWizard.getDataValue("boc_wiredip");
wireport = SetupWizard.getDataValue("boc_wiredport");
wirenmask = SetupWizard.getDataValue("boc_wirednmask");
wiregway = SetupWizard.getDataValue("boc_wiredgway");
pppoe_name = SetupWizard.getDataValue("boc_pppoeuname");
pppoe_pwd = SetupWizard.getDataValue("boc_pppoepwd");
var portoptions="";
i=0;
while(Nvp=SetupWizard.getRowDataValue(i++, "feports")) {
dval = "fe " + Nvp['slotport'];
portoptions+="<option value='"+dval+"'"+((dval==wireport)?" selected":" ")+">"+dval+"</option>\n";
}
i=0;
while(Nvp=SetupWizard.getRowDataValue(i++, "geports")) {
dval = "ge " + Nvp['slotport'];
portoptions+="<option value='"+dval+"'"+((dval==wireport)?" selected":" ")+">"+dval+"</option>\n";
}
var str =SetupWizard.getHeader();
str += "<form style='margin:0px;'>  \
<style type='text/css'>\
<!--\
.lbl1 { clear:both;float:left; margin-top:20px }\
.content { float:left }\
.label { clear:both;float:left;width:115px }\
.content, .label {margin-top:5px}\
input {margin-left:0px;}\
-->\
</style>\
<div class='lbl1'>\
<div class='label'>Uplink:</div>\
<div class='content'>\
<div class='rad'><input class='radiocheckbox' type='radio' id='wired' onclick='SetupWizard.currPanelFunc.setRad(\"wired\")'>Wired</div>\
<div class='rad'><input class='radiocheckbox' type='radio' id='cell'  onclick='SetupWizard.currPanelFunc.setRad(\"cell\")'>Cell</div>\
</div>\
</div>\
<div class='lbl1' id='wiredinfo'>\
<div class='label'>Uplink type:</div>\
<div class='content'>\
<div class='rad'><input class='radiocheckbox' type='radio' id='static'  onclick='SetupWizard.currPanelFunc.setRad(\"static\")'>Static</div>\
<div class='rad'><input class='radiocheckbox' type='radio' id='pppoe'  onclick='SetupWizard.currPanelFunc.setRad(\"pppoe\")'>PPPoE</div>\
<div class='rad'><input class='radiocheckbox' type='radio' id='dhcp'  onclick='SetupWizard.currPanelFunc.setRad(\"dhcp\")'>DHCP</div>\
</div>\
</div>\
<div class='lbl1' id='wireduplink'>\
<div class='lbl2'>\
<div class='label'>Uplink port:</div>\
<div class='content'><select id='wiredport'>"+portoptions+"</select></div>\
</div>\
<div class='dstatic'>\
<div class='label'>IP:</div>\
<div class='content'><input type='text' maxlength=50 id='staticip' value='" + wireip + "'></input></div>\
</div>\
<div class='dstatic'>\
<div class='label'>Netmask:</div>\
<div class='content'><input type='text' maxlength=50 id='staticnmask'  value='" + wirenmask + "'></input></div>\
</div>\
<div class='dstatic'>\
<div class='label'>Default gateway:</div>\
<div class='content'><input type='text' maxlength=50 id='staticgway'  value='" + wiregway + "'></input></div>\
</div>\
<div class='dppoe'>\
<div class='label'>Username:</div>\
<div class='content'><input type='text' maxlength=80 id='pppoename' value='" + pppoe_name + "'></input></div>\
</div>\
<div class='dppoe'>\
<div class='label'>Password:</div>\
<div class='content'><input type='password'  maxlength=80 id='pppoepwd' value='" + pppoe_pwd + "'></input></div>\
</div>\
<div class='dppoe'>\
<div class='label'>Retype password:</div>\
<div class='content'><input type='password'  maxlength=80 id='pppoepwd2' value='" + pppoe_pwd + "'></input></div>\
</div>\
</div></form>\
";
var vm = SetupWizard.getMainPanel();
vm.innerHTML = str;
$(document).ready(
function(){
uptype = SetupWizard.getDataValue("boc_uptype");
if(uptype=="") uptype = "wired";
wiretype = SetupWizard.getDataValue("boc_wiredtype");
if(wiretype=="") wiretype = "dhcp";
SetupWizard.currPanelFunc.setRad(uptype);
SetupWizard.currPanelFunc.setRad(wiretype);
});
}
this.validate = function() {
if($('#cell').is(':checked')){
return true;
}
if($('#static').is(':checked')) {
ip = document.getElementById("staticip");
nmask = document.getElementById("staticnmask");
gway = document.getElementById("staticgway");
if(ip.value == "" || WebUtil.validateIP(ip.value).length>0) {
SetupWizard.errmsg("Invalid IP Address", ip);
ip.select();
return false;
}
if(nmask.value == "" || WebUtil.validateIP(nmask.value).length>0) {
SetupWizard.errmsg("Invalid Netmask", ip);
ip.select();
return false;
}
if(gway.value == "" || WebUtil.validateIP(gway.value).length>0) {
SetupWizard.errmsg("Invalid Gateway", ip);
ip.select();
return false;
}
}
if($('#pppoe').is(':checked')) {
uname = document.getElementById("pppoename");
pwd = document.getElementById("pppoepwd");
pwd2 = document.getElementById("pppoepwd2");
if(uname.value == "") {
SetupWizard.errmsg("Missing username", uname);
uname.select();
return false;
}
if(pwd.value == "") {
SetupWizard.errmsg("Missing password", pwd);
pwd.select();
return false;
}
if(pwd2.value == "") {
SetupWizard.errmsg("Please re-type password", pwd2);
pwd2.select();
return false;
}
if(pwd.value != pwd2.value) {
SetupWizard.errmsg("Password doesn't match", pwd);
pwd.select();
return false;
}
}
return true;
}
this.writeDataXML = function(){
var uptype = "wired";
if($('#cell').attr('checked')) {
uptype = "cell";
}
var wiretype = "static";
if($('#pppoe').attr('checked')) {
wiretype = "pppoe";
} else if($('#dhcp').attr('checked')) {
wiretype = "dhcp";
}
SetupWizard.setDataValue("boc_uptype", uptype);
SetupWizard.setDataValue("boc_wiredtype", wiretype);
SetupWizard.setDataValue("boc_wiredip", $('#staticip').val());
SetupWizard.setDataValue("boc_wiredport", $('#wiredport').val());
SetupWizard.setDataValue("boc_wirednmask", $('#staticnmask').val());
SetupWizard.setDataValue("boc_wiredgway", $('#staticgway').val());
SetupWizard.setDataValue("boc_pppoeuname", $('#pppoename').val());
SetupWizard.setDataValue("boc_pppoepwd", $('#pppoepwd').val());
}
this.summary = function(){
uptype = SetupWizard.getDataValue("boc_uptype");
wireip = SetupWizard.getDataValue("boc_wiredip");
wiretype = SetupWizard.getDataValue("boc_wiredtype");
wireport = SetupWizard.getDataValue("boc_wiredport");
wirenmask = SetupWizard.getDataValue("boc_wirednmask");
wiregway = SetupWizard.getDataValue("boc_wiredgway");
pppoe_name = SetupWizard.getDataValue("boc_pppoeuname");
pppoe_pwd = SetupWizard.getDataValue("boc_pppoepwd");
var str = "";
str = "Uplink type: " + uptype;
if(uptype == "wired") {
str += "," + wiretype;
}
str += "<br/>";
if(uptype == "wired") {
str += "Uplink port: " + wireport + "<br/>";
if(wiretype == "pppoe") {
str += "PPPoE Username: " + pppoe_name + "<br/>";
} else if(wiretype == "static") {
str += "IP: " + wireip + "<br/>";
str += "Netmask: " + wirenmask + "<br/>";
str += "Default gateway: " + wiregway + "<br/>";
}
}
return str;
}
this.setRad = function(e) {
if(e=='wired') {
$('#wiredinfo').show();
$('#wireduplink').show();
$('#cell').attr('checked', false);
$('#wired').attr('checked', true);
} else if(e=='cell') {
$('#wiredinfo').hide();
$('#wireduplink').hide();
$('#wired').attr('checked', false);
$('#cell').attr('checked', true);
} else if(e=='static') {
$("div[class='dstatic']").show();
$("div[class='dppoe']").hide();
$('#static').attr('checked', true);
$('#pppoe').attr('checked', false);
$('#dhcp').attr('checked', false);
} else if(e=='pppoe') {
$("div[class='dstatic']").hide();
$("div[class='dppoe']").show();
$('#static').attr('checked', false);
$('#pppoe').attr('checked', true);
$('#dhcp').attr('checked', false);
} else if(e=='dhcp') {
$("div[class='dstatic']").hide();
$("div[class='dppoe']").hide();
$('#static').attr('checked', false);
$('#pppoe').attr('checked', false);
$('#dhcp').attr('checked', true);
}
return;
}
}
function bocfinish() {
this.init = function() {
var str =SetupWizard.getHeader();
finishtext = SetupWizard.getMenuValue('finishtext', null);
str += "\
<style type='text/css'>\
<!--\
.summaryboc { height:300px;width:600px;overflow:auto;overflow-x:hidden;background-color:white }\
.sumheaderdt { font-family:verdana,sans-serif;font-size:10pt; } \
.sumheader { width:98%;float:left;margin-left:4px;margin-bottom:7px;border-bottom:3px solid #424242 }\
.sumheaderlft { float:left;margin-top:5px}\
.sumheaderdt { float:left;margin-left:30px;margin-top:7px }\
.sumheaderlogo { float:right }\
.suma { clear:both;margin-top:15px;margin-bottom:4px }\
.sumb,.suma { margin-left:6px; }\
.sumbottom { margin-top:15px; }\
.suma { color:#7B8694;font-size:11px;font-family:Verdana,Helvetica,Arial,sans-serif;font-weight:bold } \
.sumb { background-color:transparent;font-family:verdana,sans-serif;font-size:10px;font-weight:normal; }\
-->\
</style>\
<div class=summaryboc>\
<div class=sumheader>\
<div id=fsumtitle class=sumheaderlft>Mobility Controller Setup Summary</div>\
<div class=sumheaderdt></div>\
<div class=sumheaderlogo><img src='/images/setup-wizard-logo.gif'/></div>\
</div>\
<div id=sumcontent>\
<div class=suma>Deployment Scenario</div>\
<div class=sumb>Remote-Node</div>\
</div>\
</div>\
<div id=status_box class=sumbottom>\
</div>";
var vm = SetupWizard.getMainPanel();
vm.innerHTML = str;
$(document).ready(
function(){
$('#sumcontent').append('<div class=suma>Basic Info</div>');
$('#sumcontent').append($('#summary_0').clone().attr('id','tempidboc'));
$('#sumcontent').append('<div class=suma>Remote-Node Master Controller</div>');
$('#sumcontent').append($('#summary_1').clone().attr('id','tempidboc'));
$('#sumcontent').append('<div class=suma>Uplink</div>');
$('#sumcontent').append($('#summary_2').clone().attr('id','tempidboc'));
$('[id*=tempidboc]').wrap('<div class=sumb/>');
$('[class=sumheaderdt]').html((new Date()).toDateString());
$('#status_box').html(SetupWizard.getMenuValue('finishtext') + " " + SetupWizard.getDataValue('boc_master_ip') + ".");
});
}
this.finish = function() {
ntp_server = ""; SetupWizard.getDataValue("ntp_server");
dtopt = SetupWizard.getDataValue("datetime_opt");
ddate = SetupWizard.getDataValue("date") + " " + SetupWizard.getDataValue("time");
if(dtopt == "1") {
ntp_server = SetupWizard.getDataValue("ntp_server");
}
ccode = SetupWizard.getDataValue("countrycode");
hostname = SetupWizard.getDataValue("name");
timezone = SetupWizard.getDataValue("timezone");
bocip = SetupWizard.getDataValue("boc_master_ip");
bocshare = SetupWizard.getDataValue("boc_preshare_key");
uptype = SetupWizard.getDataValue("boc_uptype");
wiredip = SetupWizard.getDataValue("boc_wiredip");
wiredtype = SetupWizard.getDataValue("boc_wiredtype");
wiredport = SetupWizard.getDataValue("boc_wiredport");
wirednmask = SetupWizard.getDataValue("boc_wirednmask");
wiredgway = SetupWizard.getDataValue("boc_wiredgway");
pppoeuname = SetupWizard.getDataValue("boc_pppoeuname");
pppoepwd = SetupWizard.getDataValue("boc_pppoepwd");
sectype = SetupWizard.getDataValue("boc_sectype");
$('#btn_finish').attr('disabled','disabled');
$.ajax({
type: 'POST',
url: '/screens/cmnutil/saveBocReboot.html',
data: {
ntp_server : ntp_server,
hostname : hostname,
setclock : ddate,
timezone : timezone,
masterip : bocip,
prekey : bocshare,
uptype : uptype,
wiredtype : wiredtype,
sectype : sectype,
wiredport : wiredport,
pppoeuname : pppoeuname,
pppoepwd : pppoepwd,
wiredip : wiredip,
wirednmask : wirednmask,
wiredgway : wiredgway,
cc : ccode
},
success: function(data) {SetupWizard.updateScreen(2);},
error: function(data) {SetupWizard.updateScreen(3, 'Unable to send configuration');}
});
}
this.submit = function() {
}
this.validate = function() {
}
this.writeDataXML = function(){
}
this.summary = function(){
}
}
