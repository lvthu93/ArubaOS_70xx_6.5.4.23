function install(){
this.htmlStr = null;
this.$parent_div = $('<div />');
this.cancelMsg = "Canceling the wizard will NOT revert the installed license key.";
$.ui.popUpComponent.defaults.errormsg_id = 'errormsg_pop';
this.init = function(){
var styleHeaderCellData = "font-family: Verdana, Arial, 'Microsoft Sans Serif';font-size:11px;font-weight:bold;nowrap;"
SetupWizard.setMainHeader();
var str =SetupWizard.getHeader();
str +="<div id='licenseTable'></div>";
str +="<br/> <p style='line-height: 19px' class='vlan2_1_license_key_span'>";
str+="<span>To install a new service you will need:</span>";
str+="<br />";
str+="<span><img src='/images/wizard-green-checkmark.gif' /> "+SetupWizard.getMenuValue('serialnum')+" "+serno+"</span>";
str+="<br />";
str+="<img src='/images/wizard-green-checkmark.gif' /> The license Key from: <a href='javascript:void(window.open(\""+oem_licensesite+"\", \"license\"))'>"+oem_licensesite+"</a>";
str+="<br />";
str+="<br />";
str+="<table>";
str+="<tr> <td>";
str+="<span>Enter License Key:</span>";
str+="</td><td>";
str+="<input class='vlan2_1_key_input' type='text' size='70' />";
str+="</td>";
str+="<td> <span class='licenseInput'> <span>";
str+="</tr> </table>";
str+="</p>";
var vm = SetupWizard.getMainPanel();
this.htmlStr = str;
vm.innerHTML = this.htmlStr;
if (SetupWizard.deploy == 'remote'){
$('.rap_licdiv').html("&nbsp;&nbsp;NOTE: AP license is mandatory to deploy Remote Access Points.");
}
this.initGrid();
this.fnExpiredLic();
}
this.fnExpiredLic = function() {
var t_table_content = $('#licenseTable .t_table_content');
for(var i=0;i < t_table_content.length; i++) {
var t_row = $(t_table_content[i]).find('.t_row');
for(var j=0;j<t_row.length; j++) {
var expContent = $(t_row[j]).find('.t_cell_expires').html();
if(expContent.indexOf('Expired') != -1)
$(t_row[j]).css('color', 'gray');
}
}
}
this.initGrid = function(){
var self = this;
var $table= $('#licenseTable');
$table.append(this.$parent_div);
var cellsOptions= [
{
type: 'simple',
name: 'service_type'
},
{
type: 'simple',
name: 'capacity',
ellipsis: 23
},
{
type: 'simple',
name: 'installed',
ellipsis: 20
},
{
type: 'simple',
name: 'expires',
ellipsis: 20
}
]
this.$parent_div.tablePlugin({
build_title: true,
build_header: true,
zero_spacing: true,
title_text: 'Installed licenses <span id="liccount"> </span> ',
scroll: 18,
cells_width: [310,60,150,150],
header_names:['Description', 'Capacity', 'Installation Date','Duration'],
handlerSelectRow: function() {
fnClear();
}
});
this.$parent_div.tablePlugin('setCellsOptions', cellsOptions);
function str2date(str) {
return new Date(str.replace(/((?:A|P)M)/, " $1"))
}
this.$parent_div.tablePlugin('addRows',
SetupWizard.dataSrc.slice().sort(function (licenseArr1,licenseArr2){
var licenseArr_date1 = str2date(licenseArr1.installed);
var licenseArr_date2 = str2date(licenseArr2.installed);
if (licenseArr_date1.getTime() == licenseArr_date2.getTime()) {
return 0;
}
else
return licenseArr_date1 < licenseArr_date2 ? 1 : -1;
}),
false, {status: 'unchanged'});
$('.t_wrapper').scrollTop(0);
var $containerButtons = $('<div/>');
var $buttonAdd = $('<div>Add</div>')
.addClass(NOT_DISABLE_TABLE_CLASS)
.button()
.css('margin-left', '6px')
.css('height', '16px')
.css('line-height', '15px');
$buttonAdd[0].button.addHandler('newRow', 'active', function() {
var valid = true;
$input = $('.vlan2_1_key_input');
var key = WebUtil.trimString($input.val());
if(key.length ==0 || !self.isValidKey(key)) {
SetupWizard.errmsg("Please enter a valid license key", $input[0]);
valid = false;
}
if (valid) {
$input.val('');
var nvp = [];
nvp["key"] = key;
SetupWizard.setRowDataValue(-1, "licenses", nvp);
var cmdError = CommandBuilder.sendCmd("licenses");
if(cmdError.length > 0) {
SetupWizard.openWarningPopup(cmdError);
}
SetupWizard.getLicData();
self.$parent_div.tablePlugin('deleteRowAll');
self.$parent_div.tablePlugin('addRows', SetupWizard.dataSrc, false);
self.fnExpiredLic();
fnAddCount();
}
});
$containerButtons.append($buttonAdd);
$('.licenseInput').append($containerButtons);
fnAddCount();
}
function fnAddCount() {
if(SetupWizard.dataSrc.length > 0)
$('#liccount').html("(" + SetupWizard.dataSrc.length + ")");
}
function fnClear() {
SetupWizard.clearerrmsg(document.getElementById("errormsg"));
}
this.isValidKey = function(in_str) {
var tmp_in = WebUtil.trimString(in_str);
if (tmp_in.length >= 48 && !tmp_in.match(new RegExp(/[\s]+/))) {
return true
}
return false;
}
this.validate = function(){
return true;
}
this.writeDataXML = function(){
}
this.summary = function(){
var licensestr = "";
var nvp=null;
var i=0;
while(nvp=SetupWizard.getRowDataValue(i++, "licenses")) {
licensestr += nvp["service_type"]+"<br/>";
}
var noOfLicense = SetupWizard.dataSrc.length;
if (noOfLicense>0)
return "License Installed:"+noOfLicense;
else
return "No License Installed";
}
}
function install_license_finish(){
this.htmlStr = null;
this.rebootNeeded = false;
this.noRebootNeeded = false;
this.cancelMsg = "Canceling the wizard will NOT revert the installed license key.";
this.init = function(){
SetupWizard.setMainHeader();
var str = "<span id='ff_header_title'>"+SetupWizard.getHeader()+"</span>";
if(SetupWizard.currTaskID == (SetupWizard.menuData.length-1) ||
SetupWizard.getDataValue("mode") == "local")
if (isfactoryDefault ) {
if(SetupWizard.deploy == 'remote'){
str += "<p>To complete the mobility controller setup wizard click the <b>Finish</b> button below.</p>";
}else {
str += "<p>To go on to the AP step, click the <b>Continue</b> button below.</p>";
str += "<p>If you do not wish to complete the rest of setup, click <a href=#  onClick=\"SetupWizard.chknavigate('FINISH')\">finish now</a>.</p>";
}
} else {
str+="<p><br>License changes made during this Wizard session will take effect the next time the "+WebUtil.switchKeyword+" is rebooted.</p>";
str+="<p><br>You can finish this Wizard and reboot later, or finish and reboot now.</p>";
str+="<p><br>Note: Clicking the <b>Finish & Reboot Now</b> button will cause all pending configuration changes to be saved.</p>";
str +="<div id='status_box'></div>";
}
else {
if (SetupWizard.deploy == 'remote'  && !SetupWizard.isLicInstalled("Remote APs") ) {
str += "<div style='float:left;padding-top:5px;'><img src='/images/warning-icon-large.gif'/></div>";
str += "<div style='padding-left:30px;'>";
str += "<p>WARNING: AP license is required to configure the parameters in Wizards 3-6.</p>";
if (SetupWizard.getRowDataValue(0, "l2tppools")!=null && !SetupWizard.isLicInstalled("VPN Server")) {
str += "<p>AP or VPN Server licenses have been installed.</p>";
str += "<p>The IP address pool configuration in Wizard 1, Step 5 requires a AP or VPN Server license. <br>The settings you specified will not be applied in the absence of such a license.</p>";
}
str += "</div>";
}
str +="<p style='margin-top:50px;'>If you do not wish to complete the rest of setup, click <a href=#  onClick=\"SetupWizard.chknavigate('FINISH')\">finish now</a>.</p>";
}
var vm = SetupWizard.getMainPanel();
vm.innerHTML = str;
if (!isfactoryDefault) {
SetupWizard.run_command = true;
this.rebootNeeded = true;
this.noRebootNeeded = true;
}
}
this.validate = function(){
return true;
}
this.writeDataXML = function(){
}
this.summary = function(){
}
}
