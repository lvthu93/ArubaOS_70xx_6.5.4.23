
function Page_Infrastructure() {
var self = this;
self.show = function() {
this.initCopy();
}
self.hide = function () {
var isError = false;
var mv = self.$c.find("input[name='winf'][type='radio']:checked");
WIPS.Page.setMenuTextLittle(mv.is('.winf_multi') ? 'Multi-vendor' : 'Aruba only');
WIPS.cp().winf.multi_vendor = mv.is('.winf_multi');
WIPS.cp().winf.encryption_method = {
WPA2: false,
WPA: false,
WEP: false,
open: false
};
self.$mw.find('input.winf_encmethod:checked').each(function(){
WIPS.cp().winf.encryption_method[this.name.split('_')[2]] = true;
});
WIPS.cp().winf.n11_active = self.$mw.find('input.winf_11n')[0].checked;
WIPS.cp().winf.a_channel = $.map(
self.$mw.find('input.winf_channel_a:checked'), function(el){
return el.name.split('_')[3];
}).join(':');
WIPS.cp().winf.g_channel = $.map(
self.$mw.find('input.winf_channel_g:checked'), function(el){
return el.name.split('_')[3];
}).join(':');
var rows = self.$tblSSID.tablePlugin('getAllData');
WIPS.cp().winf.assign_ssid = clone(rows);
return !isError;
}
self.initCopy = function () {
if (WIPS.cp().winf == undefined || WIPS.App.isObjectEmpty(WIPS.cp().winf)) {
WIPS.cp().winf = {};
WIPS.App.profilesProxy = new WIPS.Model.ProfileListProxy();
if (WIPS.App.profilesProxy.containsData()) self.updateData();
}
self.start();
}
self.updateData = function() {
var data = WIPS.cp().winf;
data.multi_vendor = false;
data.a_channel = WIPS.App.profilesProxy.getValue("Valid 802.11a channel for policy enforcement").join(":");
data.g_channel = WIPS.App.profilesProxy.getValue("Valid 802.11g channel for policy enforcement").join(":");
data.assign_ssid = $.map(WIPS.App.profilesProxy.getValue("Valid and Protected SSIDs"), function(val) {if (val != "N/A") return [[val]];});
data.encryption_method = {};
if (WIPS.App.profilesProxy.getValue("Require WPA")[0]=="true") {
if (WIPS.App.profilesProxy.getValue("Detect TKIP replay Attack")[0] == "false") {
data.encryption_method.WPA2 = true;
} else {
data.encryption_method.WPA = true;
}
}
if (WIPS.App.profilesProxy.getValue("Detect Unencrypted Valid Clients")[0]=="true") {
data.encryption_method.open = false;
}
if (WIPS.App.profilesProxy.getValue("Detect Bad WEP")[0]=="true") {
data.encryption_method.WEP = true;
}
if (data.encryption_method.WPA ||
data.encryption_method.WPA2 || data.encryption_method.WEP ||
(WIPS.App.profilesProxy.getValue("Privacy")[0]=="true" && !data.encryption_method.open)){
data.n11_active = true;
}
if ((data.a_channel.length > 0 && data.a_channel!="N/A") ||
(data.g_channel.length > 0 && data.g_channel!="N/A") ||
(WIPS.App.profilesProxy.getValue("Detect Misconfigured AP")[0] == true)) {
data.multi_vendor = true;
}
if (WIPS.App.profilesProxy.getValue("Privacy")[0]=="true") {
data.multi_vendor = true;
data.encryption_method.WEP = true;
}
if (WIPS.App.profilesProxy.getValue("Require WPA")[0]=="true") {
data.multi_vendor = true;
if (WIPS.App.profilesProxy.getValue("Detect TKIP replay Attack")[0] == "false") data.encryption_method.WPA2 = true;
data.encryption_method.WPA = true;
}
}
self.start = function () {
self.$c = $("#content-wrapper #wips_infrastructure");
self.$mw    = self.$c.find(".winf_multi_wrapper");
self.$c.find("input[name='winf'][type='radio']").click(self.radioClick);
self.$tblSSID = self.$mw.find(".winf_ssid_list");
self.$tblSSID.tablePlugin({
build_title: true,
build_header: false,
zero_spacing: true,
cells_width:[120],
useRichSelection: false,
usePersistentSelection: false,
scroll: 18,
height: 60,
title_text: 'SSIDs:',
handlerAddRow: function() {
},
handlerDeleteRow: function() {
self.winf_ssid_rmBtn[0].button.setState('disabled');
},
handlerSelectRow: function() {
self.winf_ssid_rmBtn[0].button.setState('active');
},
handlerDeSelectRow: function() {
self.winf_ssid_rmBtn[0].button.setState('disabled');
}
});
var cellsOptions = [
{
type: 'simple',
name: 'ssid',
ellipsis: 18
}];
self.$tblSSID.tablePlugin('setCellsOptions', cellsOptions);
self.$c.show();
self.winf_ssid_rmBtn = self.$mw.find('.winf_ssid_remove');
self.winf_ssid_addBtn = self.$mw.find('.winf_ssid_add');
self.winf_ssid_rmBtn.button({
init_state: "disabled"
});
self.winf_ssid_addBtn.button({});
self.winf_ssid_rmBtn[0].button.clickHandler(function () {
self.$tblSSID.tablePlugin('deleteRowSelected');
});
self.winf_ssid_addBtn[0].button.clickHandler(self.ssidNewDialog);
self.$tblSSID.tablePlugin('deleteAllRows');
self.fillData();
}
self.fillData = function() {
if (typeof WIPS.cp().winf.multi_vendor != 'undefinded' &&
WIPS.cp().winf.multi_vendor == true) {
self.$c.find(".winf_multi").attr("checked", "checked");
self.$mw.show();
}
else
self.$c.find(".winf_aruba").attr("checked", "checked");
if (typeof WIPS.cp().winf.encryption_method != 'undefined')
$.each(WIPS.cp().winf.encryption_method, function(i, val) {
self.$mw.find("input.winf_encmethod[name='winf_encmethod_" + i + "']")[0].checked = val;
});
self.$mw.find("input.winf_channel_a").each(function (){
this.checked = false;
});
if (typeof WIPS.cp().winf.a_channel != 'undefined' &&
WIPS.cp().winf.a_channel.length > 0 && WIPS.cp().winf.a_channel != "N/A")
$.each(WIPS.cp().winf.a_channel.split(':'), function(i, val) {
self.$mw.find("input.winf_channel_a[name='winf_channel_a_" + val + "']")[0].checked = true;
});
self.$mw.find("input.winf_channel_g").each(function (){
this.checked = false;
});
if (typeof WIPS.cp().winf.g_channel != 'undefined' &&
WIPS.cp().winf.g_channel.length > 0 && WIPS.cp().winf.g_channel != "N/A")
$.each(WIPS.cp().winf.g_channel.split(':'), function(i, val) {
self.$mw.find("input.winf_channel_g[name='winf_channel_g_" + val + "']")[0].checked = true;
});
self.$mw.find("input.winf_11n")[0].checked = false;
if (typeof WIPS.cp().winf.n11_active != 'undefined')
self.$mw.find("input.winf_11n")[0].checked = WIPS.cp().winf.n11_active;
if (typeof WIPS.cp().winf.assign_ssid != 'undefined')
self.$tblSSID.tablePlugin('addRows', WIPS.cp().winf.assign_ssid);
}
self.radioClick = function() {
(this.className == "winf_multi") ? self.$mw.show() : self.$mw.hide();
}
self.showPopUpNewRefactor = function($parent) {
$parent.popUpComponent({
controller : {
_constructorController: function() {
WIPS.Page.focustext(this.$body);
},
actionOk:       self.winf_ssid_addOK
},
view       : '#winf_ssid_new',
width      : 162,
shiftTop   : 20,
handlerClose: self.winf_ssid_addCancel
})
}
self.ssidNewDialog = function () {
self.hideDialogs();
self.showPopUpNewRefactor(self.winf_ssid_addBtn);
return true;
}
self.hideDialogs = function () {
if ($.ui.popUpComponent.activePopUp) {
$.ui.popUpComponent.activePopUp.close();
}
}
self.winf_ssid_addOK = function () {
var result = [];
var valid = true;
var validateMaxChar = 32;
var alphanumRegxp = /^[0-9a-zA-Z]*$/;
var input = this.$body.children('input:text')[0];
var value = $(input).val();
if (value.length > validateMaxChar) {
$(input).markAsErrorElement();
$.errorPopup.show('SSID can be max ' + validateMaxChar + ' characters');
valid = false;
}
if (value.length == 0) {
$(input).markAsErrorElement();
$.errorPopup.show('SSID can not be blank');
valid = false;
}
if (!valid) {
return;
}
var resultInArray = [ value ];
self.$tblSSID.tablePlugin('addRow', resultInArray);
this.close();
}
self.winf_ssid_addCancel = function () {
$.fn.unMarkAllErrorElements();
self.winf_ssid_addBtn[0].button.setState("active");
}
}
