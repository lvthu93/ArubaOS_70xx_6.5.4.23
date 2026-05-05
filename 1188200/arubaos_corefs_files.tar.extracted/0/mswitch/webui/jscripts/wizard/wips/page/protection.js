
function Page_Protection() {
var struct_list;
var clients_list;
var clients_data;
var struct_data;
var $warningPopup 	   		= $('#protection_warning_popup');
var $warningPopupOkBtn 		= $('#protection_warning_ok');
var $fccRulesWarningPopup 	   		= $('#fccRules_warning_popup');
var $fccRulesWarningOkBtn 		= $('#fccRules_warning_ok');
var $fccRulesWarningCancelBtn 		= $('#fccRules_warning_cancel');
var protection_struct_rlist;
var protection_clients_rlist;
var structManualSelection;
var clientsManualSelection;
var checkDependency = true;
var detectionDependentList = [];
var fccRules = true;
var protection_struct_features_list  = [];
var protection_clients_features_list = [];
var self = this;
self.show = function() {
this.initCopy();
}
self.hide = function () {
var isError = false;
structManualSelection = self.$t.hasClass('edit_mode');
WIPS.cp().protection.isCustom = structManualSelection;
WIPS.cp().protection.vsMode = self.$t.find('.vertical_slider_component .vertical_slider_item.active').text();
clientsManualSelection = self.$table_clients.hasClass('edit_mode');
WIPS.cp().protection.clients_isCustom = clientsManualSelection;
WIPS.cp().protection.clients_vsMode = self.$table_clients.find('.vertical_slider_component .vertical_slider_item.active').text();
struct_list = $.map(
self.$sl.find('.settings_list_item.on'), function(el){
return $(el).attr('rel');
}).join(':');
WIPS.cp().protection.list = struct_list;
clients_list = $.map(
self.$s2.find('.settings_list_item.on'), function(el){
return $(el).attr('rel');
}).join(':');
WIPS.cp().protection.clients_list = clients_list;
if (self.$special_ssid_offer_tbl.parents(".settings_list_item").hasClass('on')) {
var rows = self.$special_ssid_offer_tbl.tablePlugin('getAllData');
WIPS.cp().protection.ssid = clone(rows);
} else {
self.$special_ssid_offer_tbl.tablePlugin('deleteRowAll');
WIPS.cp().protection.ssid = clone([]);
}
protection_struct_rlist = $.map(
self.$sl.find('.settings_list_item'), function(el){
var $div_with_text = $(el).find('.settings_list_label_wrapper');
$div_with_text.children().remove().end();
var dependency_val;
var value;
$.each(struct_data, function(sd, s_data) {
if (s_data.display_str == $div_with_text.text()) {
dependency_val = s_data.detection_dependency;
value = s_data.value;
return false;
}
});
return {
name:$div_with_text.text(),
checked:$(el).hasClass('on'),
detection_dependency:dependency_val,
value:value
};
});
WIPS.cp().protection.rlist = protection_struct_rlist;
protection_clients_rlist = $.map(
self.$s2.find('.settings_list_item'), function(el){
var $div_with_text = $(el).find('.settings_list_label_wrapper');
$div_with_text.children().remove().end();
var dependency_val;
$.each(clients_data, function(sd, c_data) {
if (c_data.display_str == $div_with_text.text()) {
dependency_val = c_data.detection_dependency;
return false;
}
});
return {
name:$div_with_text.text(),
checked:$(el).hasClass('on'),
detection_dependency:dependency_val
};
});
WIPS.cp().protection.clients_rlist = protection_clients_rlist;
WIPS.cp().protection.containment_unfolded =
self.$c.find('div.wips_protection_div_link').hasClass('unfolded');
WIPS.cp().protection.containment_wired =
self.$c.find('select.wips_protection_containment_wired').val();
WIPS.cp().protection.containment_wireless =
self.$c.find('select.wips_protection_containment_wireless').val();
WIPS.Page.setMenuTextLittle(
'Infrastructure: ' +
((WIPS.cp().protection.isCustom) ? "Custom" : WIPS.cp().protection.vsMode) +
'<br />' +
'Clients: ' +
((WIPS.cp().protection.clients_isCustom) ? "Custom" : WIPS.cp().protection.clients_vsMode));
if (checkDependency)
isError = this.dependencyValidation();
if(fccRules) {
isError = this.fccRulsWarning();
}
return !isError;
}
self.fillData = function () {
if (defined(WIPS.cp().protection.ssid))
self.$special_ssid_offer_tbl.tablePlugin('addRows', WIPS.cp().protection.ssid);
if (defined(WIPS.cp().protection.vsMode)) {
self.slider_vs_select(self.$t
.find('.vertical_slider_component .vertical_slider_item:contains("' +
WIPS.cp().protection.vsMode + '")').click());
}
if ($.browser.msie) {
self.$sl.find('.settings_list_item input[type="checkbox"]').bind( 'click', function() {
$(this).trigger( 'change' );
})
}
if (defined(WIPS.cp().protection.isCustom) &&
WIPS.cp().protection.isCustom) {
self.$t.find('.protection_title').click();
self.$sl.find('.settings_list_item').removeClass('on');
self.$sl.find('.settings_list_item input[type="checkbox"]').each(function() {
$(this)[0].checked = false;
$(this).change();
})
if (defined(WIPS.cp().protection.list) && WIPS.cp().protection.list.length > 0)
$.each(WIPS.cp().protection.list.split(':'), function(i, val) {
self.$sl.find('.settings_list_item[rel="'  + val + '"]"').addClass('on');
var $cb = self.$sl.find('.settings_list_item[rel="'  + val + '"] input[type="checkbox"]');
$cb[0].checked = true;
$cb.change();
});
}
if (defined(WIPS.cp().protection.clients_vsMode)) {
self.clients_vs_select(self.$table_clients
.find('.vertical_slider_component .vertical_slider_item:contains("' +
WIPS.cp().protection.clients_vsMode + '")').click());
}
if (defined(WIPS.cp().protection.clients_isCustom) &&
WIPS.cp().protection.clients_isCustom) {
self.$table_clients.find('.protection_title').click();
self.$s2.find('.settings_list_item').removeClass('on');
self.$s2.find('.settings_list_item input[type="checkbox"]').each(function() {
$(this)[0].checked = false;
$(this).change();
})
if (defined(WIPS.cp().protection.clients_list) &&
WIPS.cp().protection.clients_list.length > 0)
$.each(WIPS.cp().protection.clients_list.split(':'), function(i, val) {
self.$s2.find('.settings_list_item[rel="'  + val + '"]"').addClass('on');
var $cb = self.$s2.find('.settings_list_item[rel="'  + val + '"] input[type="checkbox"]');
$cb[0].checked = true;
$cb.change();
});
}
if (defined(WIPS.cp().protection.containment_unfolded) &&
WIPS.cp().protection.containment_unfolded) {
self.$c.find('.wips_protection_div_link').click();
}
if (defined(WIPS.cp().protection.containment_wired)) {
self.$c.find('select.wips_protection_containment_wired').val(WIPS.cp().protection.containment_wired);
}
if (defined(WIPS.cp().protection.containment_wireless)) {
self.$c.find('select.wips_protection_containment_wireless').val(WIPS.cp().protection.containment_wireless);
}
self.containment_restore_check();
}
self.initCopy = function () {
WIPS.Page.disableNavButtons();
WIPS.App.profilesProxy = new WIPS.Model.ProfileListProxy();
WIPS.App.featuresProxy = new WIPS.Model.DPFeaturesProxy(self.start, self.failedLoadAjax);
}
self.failedLoadAjax = function() {
alert('Epic fail');
}
self.dependencyValidation = function (selection) {
var isError = false;
detectionDependentList = [];
var policy = WIPS.App.Storage.currentPolicy;
var intrusion_rlist = WIPS.App.Storage.changedPolicies[policy].intrusion.struct_rlist;
for (var q = 0; q < protection_struct_rlist.length; q++) {
for(var w = 0; w < intrusion_rlist.length; w++) {
var dependency	= protection_struct_rlist[q].detection_dependency;
var protectionEnabled = protection_struct_rlist[q].checked;
var feature 	= intrusion_rlist[w].value;
var enabled		= intrusion_rlist[w].checked;
if (dependency.length == 0)
break;
if (dependency == feature && !enabled && protectionEnabled) {
protection_struct_features_list.push({
intrusion_value:intrusion_rlist[w].value,
protection_name:protection_struct_rlist[q].name,
protection_value:protection_struct_rlist[q].value
});
detectionDependentList.push(intrusion_rlist[w].name);
}
}
}
if (detectionDependentList.length != 0) {
var errorDiv = '';
$.each(detectionDependentList, function(e, name) {
errorDiv += '<div class="feature-name">' + name + '</div>';
});
$warningPopupOkBtn.bind("click", function() {
var val = $("#protection_warning_popup input[name='protection_warning']:checked").val()
self.whatToDo(val);
});
$.blockUI({ message: $warningPopup, css: {width: 396 + 'px', border:"none", cursor:"auto", top: 30 + '%', left: 38 + '%'}, overlayCSS: {opacity: 0} });
$('#protection_warning_list').html(errorDiv);
$warningPopup.dropShadow();
isError = true;
}
return isError;
}
self.fccRulsWarning = function () {
var isError = false;
var conf_task_list = [];
conf_task_list.push({list_name: "clients_list", rlist_name: "clients_rlist", data_source: self.clients_data, mode: "clients_vsMode", custom: "clients_isCustom"});
conf_task_list.push({rlist_name: "rlist", data_source: self.data, mode: "vsMode", custom: "isCustom"});
var configTask = WIPS.App.profilesProxy.getIntrusionData(conf_task_list);
if(WIPS.cp().protection.rlist && WIPS.cp().protection.rlist.length > 0) {
for(var d = 0; d < WIPS.cp().protection.rlist.length; d++) {
if(WIPS.cp().protection.rlist[d].checked === true && configTask.rlist[d].checked === false){
$.blockUI({ message: $fccRulesWarningPopup, css: {width: 396 + 'px', border:"none", cursor:"auto", top: 30 + '%', left: 38 + '%'}, overlayCSS: {opacity: 0} });
$fccRulesWarningPopup.dropShadow();
isError = true;
break;
}
}
}
if(WIPS.cp().protection.clients_rlist && WIPS.cp().protection.clients_rlist.length > 0) {
for(var d = 0; d < WIPS.cp().protection.clients_rlist.length; d++) {
if(WIPS.cp().protection.clients_rlist[d].checked === true && configTask.clients_rlist[d].checked === false){
$.blockUI({ message: $fccRulesWarningPopup, css: {width: 396 + 'px', border:"none", cursor:"auto", top: 30 + '%', left: 38 + '%'}, overlayCSS: {opacity: 0} });
$fccRulesWarningPopup.dropShadow();
isError = true;
break;
}
}
}
$fccRulesWarningOkBtn.bind("click", function() {
self.closeFccRulesWarning();
});
$fccRulesWarningCancelBtn.bind("click", function() {
self.cancelFccRulesWarning();
});
return isError;
}
self.closeFccRulesWarning = function() {
fccRules = false;
$fccRulesWarningPopup.hide();
$fccRulesWarningPopup.removeShadow();
$.unblockUI();
$fccRulesWarningOkBtn.unbind();
isError = this.dependencyValidation();
if(isError == false) {
WIPS.Page.openNextPage();
self.hidePopupDependency();
}
}
self.cancelFccRulesWarning = function () {
$fccRulesWarningPopup.hide();
$fccRulesWarningPopup.removeShadow();
$.unblockUI();
}
self.whatToDo = function(value) {
checkDependency = false;
switch(value) {
case 'continue-enabled':
self.hidePopupDependency();
self.turnOnDependencyIntrusion();
WIPS.Page.openNextPage();
break;
case 'continue-disabled':
self.hidePopupDependency();
self.turnOffDependencyProtection();
WIPS.Page.openNextPage();
break;
case 'dismiss':
self.hidePopupDependency();
break;
}
$warningPopupOkBtn.unbind();
}
self.hidePopupDependency = function() {
$warningPopup.hide();
$warningPopup.removeShadow();
$.unblockUI();
}
self.turnOffDependencyProtection = function() {
if (!WIPS.cp().protection.isCustom) {
self.$t.addClass('edit_mode')
}
$.each(protection_struct_features_list, function() {
self.$sl.children('div[rel="' + this.protection_value  + '"]').removeClass('on');
})
}
self.turnOnDependencyIntrusion = function() {
var policy = WIPS.App.Storage.currentPolicy;
var intrusion_rlist = WIPS.App.Storage.changedPolicies[policy].intrusion.struct_rlist;
$.each(protection_struct_features_list, function() {
for (var i = 0; i < intrusion_rlist.length; i++) {
if (intrusion_rlist[i].value == this.intrusion_value) {
intrusion_rlist[i].checked = true;
WIPS.App.Storage.changedPolicies[policy].intrusion.struct_list += (':' +  intrusion_rlist[i].value);
break;
}
}
})
}
self.additionalDirection = function(value) {
switch(value) {
case 'continue-enabled':
self.hidePopupAdditionalDirection();
turnOnConformance = true;
WIPS.Page.openNextPage();
break;
case 'continue-disabled':
self.hidePopupAdditionalDirection();
withConformance = false;
WIPS.Page.openNextPage();
break;
case 'dismiss':
self.hidePopupAdditionalDirection();
break;
}
$warningPopupOkBtn.unbind();
}
self.hidePopupAdditionalDirection = function() {
$warningPopup.hide();
$warningPopup.removeShadow();
$.unblockUI();
}
self.start = function () {
WIPS.Page.enableNavButtons();
self.$c = $("#content-wrapper #wips_protection");
self.$t = self.$c.find('.layout-table.protection');
self.$table_clients = self.$c.find('.layout-table.protection_clients');
struct_data  = struct_data  || WIPS.App.featuresProxy.getFeatureList("infrastructure_protection");
clients_data = clients_data || WIPS.App.featuresProxy.getFeatureList("client_protection");
self.data			= struct_data;
self.clients_data	= clients_data;
self.manage_slider();
self.$sl = self.$t.find('.custom_settings_list_component');
self.manage_clients_slider();
self.$s2 = self.$table_clients.find('.custom_settings_list_component');
self.$sl.settingsList({
items: self.data,
selectors: {
name: WIPS.App.featuresProxy.slItemNameSelector,
level: WIPS.App.featuresProxy.slItemLevelSelector,
rel: WIPS.App.featuresProxy.slItemRelSelector
}
});
self.$sl[0].settingsList.setLevel(2);
self.$s2.settingsList({
items: self.clients_data,
selectors: {
name: WIPS.App.featuresProxy.slItemNameSelector,
level: WIPS.App.featuresProxy.slItemLevelSelector,
rel: WIPS.App.featuresProxy.slItemRelSelector
}
});
self.$s2[0].settingsList.setLevel(1);
self.$c.find('.wips_protection_div_link').click(function () {
$(this).toggleClass('unfolded');
self.$c.find('.wips_protection_containment').toggle();
self.$c.find('.wips_protection_containment_restore').toggle();
});
special_ssid_offer(self, "protect-ssid");
self.containment_defs = {
wired: "true",
wireless: "tarpit-non-valid-sta"
};
self.$c.find('.wips_protection_containment_wired')
.add('.wips_protection_containment_wireless')
.change(self.containment_restore_check);
var $rbtn = self.$c.find('.wips_protection_containment_restore')
.find('.wips_protection_containment_restore_btn').button({});
$rbtn[0].button.clickHandler(self.containment_restore_click);
if (WIPS.cp().protection == undefined || WIPS.App.isObjectEmpty(WIPS.cp().protection)) {
WIPS.cp().protection = {};
if (WIPS.App.profilesProxy.containsData()) self.updateData();
}
self.fillData();
self.$c.show();
if(self.$t){
self.$t.toggleClass('edit_mode');
}
if(self.$table_clients){
self.$table_clients.toggleClass('edit_mode');
}
}
self.updateData = function() {
var task_list = [];
task_list.push({list_name: "clients_list", rlist_name: "clients_rlist", data_source: self.clients_data, mode: "clients_vsMode", custom: "clients_isCustom"});
task_list.push({list_name: "list", rlist_name: "rlist", data_source: self.data, mode: "vsMode", custom: "isCustom"});
WIPS.cp().protection = WIPS.App.profilesProxy.getIntrusionData(task_list);
if(WIPS.cp().protection.clients_vsMode == "Medium")
WIPS.cp().protection.clients_vsMode = "High";
WIPS.cp().protection.containment_wired = WIPS.App.profilesProxy.getValue("Wired Containment")[0];
WIPS.cp().protection.containment_wireless = WIPS.App.profilesProxy.getValue("Wireless Containment")[0];
WIPS.cp().protection.containment_unfolded = WIPS.App.profilesProxy.getValue("Debug Wireless Containment") == "true" ? true : false;
}
self.manage_slider = function() {
self.levels = [
{
caption: 'High',
level: 3,
action: self.slider_vs_select
},
{
caption: 'Medium',
level: 2,
selected: true,
action: self.slider_vs_select
},
{
caption: 'Low',
level: 1,
action: self.slider_vs_select
},
{
caption: 'Off',
level: 0,
action: self.slider_vs_select
}];
self.$t.find('.vertical_slider_component').verticalSlider({
items: self.levels
});
self.$t.find('.protection_custom_title').
add(self.$t.find('.protection_title')).click(function () {
self.$t.find('tr:last').find('td:first').find('*').each (function (i, el) {
el.disabled = self.$t.hasClass('edit_mode');
});
self.slider_vs_select(self.$t.find('.vertical_slider_component .vertical_slider_item.active'));
});
}
self.manage_clients_slider = function() {
self.c_levels = [
{
caption: 'High',
level: 3,
action: self.clients_vs_select
},
{
caption: 'Low',
level: 1,
selected: true,
action: self.clients_vs_select
},
{
caption: 'Off',
level: 0,
action: self.clients_vs_select
}];
self.$table_clients.find('.vertical_slider_component').verticalSlider({
items: self.c_levels
});
self.$table_clients.find('.protection_custom_title').
add(self.$table_clients.find('.protection_title')).click(function () {
self.$table_clients.find('tr:last').find('td:first').find('*').each (function (i, el) {
el.disabled = self.$table_clients.hasClass('edit_mode');
});
self.clients_vs_select(self.$table_clients.find('.vertical_slider_component .vertical_slider_item.active'));
});
}
self.slider_vs_select = function (sender) {
self.$sl[0].settingsList.setLevel(sender.data('item').level);
}
self.clients_vs_select = function (sender) {
self.$s2[0].settingsList.setLevel(sender.data('item').level);
}
self.containment_restore_check = function () {
var wired = self.$c.find('.wips_protection_containment_wired').val();
var wless = self.$c.find('.wips_protection_containment_wireless').val();
var $rblock = self.$c.find('.wips_protection_containment_restore_btn');
if (wired == self.containment_defs.wired && wless == self.containment_defs.wireless)
$rblock.hide();
else
$rblock.show();
}
self.containment_restore_click = function () {
self.$c.find('.wips_protection_containment_wired').val(self.containment_defs.wired);
self.$c.find('.wips_protection_containment_wireless').val(self.containment_defs.wireless);
self.containment_restore_check();
}
}
