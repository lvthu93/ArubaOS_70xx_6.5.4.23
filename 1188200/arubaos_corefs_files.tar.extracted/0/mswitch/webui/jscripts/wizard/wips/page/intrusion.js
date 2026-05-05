
function Page_Intrusion() {
var self = this;
var errorList 		   		= [];
var withConformance    		= true;
var struct_list;
var clients_list;
var structManualSelection 	= false;
var clientsManualSelection  = false;
var turnOnConformance  		= false;
var $warningPopup 	   		= $('#intrusion_warning_popup');
var $warningPopupOkBtn 		= $('#intrusion_warning_ok')
var clients_data;
var struct_data;
self.show = function() {
this.initCopy();
}
self.hide = function () {
var isError = false;
structManualSelection = self.$t_struct.hasClass('edit_mode');
WIPS.cp().intrusion.struct_isCustom = structManualSelection;
WIPS.cp().intrusion.struct_vsMode =
self.$t_struct.find('.vertical_slider_component .vertical_slider_item.active').text();
struct_list = $.map(
self.$sl_struct.find('.settings_list_item.on'), function(el){
return $(el).attr('rel');
}).join(':');
if (self.$special_ssid_offer_tbl.parents(".settings_list_item").hasClass('on')) {
var rows = self.$special_ssid_offer_tbl.tablePlugin('getAllData');
WIPS.cp().intrusion.ssid = clone(rows);
} else {
self.$special_ssid_offer_tbl.tablePlugin('deleteRowAll');
WIPS.cp().intrusion.ssid = clone([]);
}
WIPS.cp().intrusion.struct_list = struct_list;
WIPS.cp().intrusion.struct_rlist = $.map(
self.$sl_struct.find('.settings_list_item'), function(el){
var $div_with_text = $(el).find('.settings_list_label_wrapper');
$div_with_text.children().remove().end();
var value;
$.each(struct_data, function(sd, s_data) {
if (s_data.display_str == $div_with_text.text()) {
value = s_data.value;
return false;
}
});
return {
name:$div_with_text.text(),
checked:$(el).hasClass('on'),
value:value
};
});
clientsManualSelection = self.$t_clients.hasClass('edit_mode');
WIPS.cp().intrusion.clients_isCustom = clientsManualSelection;
WIPS.cp().intrusion.clients_vsMode =
self.$t_clients.find('.vertical_slider_component .vertical_slider_item.active').text();
clients_list = $.map(
self.$sl_clients.find('.settings_list_item.on'), function(el){
return $(el).attr('rel');
}).join(':');
WIPS.cp().intrusion.clients_list = clients_list;
WIPS.cp().intrusion.clients_rlist = $.map(
self.$sl_clients.find('.settings_list_item'), function(el){
var clients_name = $(el).find('.settings_list_label_wrapper').text()
var value;
$.each(clients_data, function(cd, c_data) {
if (c_data.display_str == clients_name) {
value = c_data.value;
return false;
}
});
return {
name:clients_name,
checked:$(el).hasClass('on'),
value:value
};
});
WIPS.Page.setMenuTextLittle(
'Infrastructure: ' +
((WIPS.cp().intrusion.struct_isCustom) ? "Custom" : WIPS.cp().intrusion.struct_vsMode) +
'<br />' +
'Clients: ' +
((WIPS.cp().intrusion.clients_isCustom) ? "Custom" : WIPS.cp().intrusion.clients_vsMode));
if (withConformance) isError = this.validation();
withConformance   = true;
turnOnConformance = false;
return !isError;
}
self.fillData = function () {
if (defined(WIPS.cp().intrusion.ssid))
self.$special_ssid_offer_tbl.tablePlugin('addRows', WIPS.cp().intrusion.ssid);
if (defined(WIPS.cp().intrusion.struct_vsMode)) {
self.struct_vs_select(self.$t_struct
.find('.vertical_slider_component .vertical_slider_item:contains("' +
WIPS.cp().intrusion.struct_vsMode + '")').click());
}
if ($.browser.msie) {
self.$sl_struct.find('.settings_list_item input[type="checkbox"]').bind( 'click', function() {
$(this).trigger( 'change' );
})
}
if (defined(WIPS.cp().intrusion.struct_isCustom) &&
WIPS.cp().intrusion.struct_isCustom) {
self.$t_struct.find('.intrusion_title').click();
self.$sl_struct.find('.settings_list_item').removeClass('on');
self.$sl_struct.find('.settings_list_item input[type="checkbox"]').each(function() {
$(this)[0].checked = false;
$(this).change();
})
if (defined(WIPS.cp().intrusion.struct_list) &&
WIPS.cp().intrusion.struct_list.length > 0)
$.each(WIPS.cp().intrusion.struct_list.split(':'), function(i, val) {
self.$sl_struct.find('.settings_list_item[rel="'  + val + '"]"').addClass('on');
var $cb = self.$sl_struct.find('.settings_list_item[rel="'  + val + '"] input[type="checkbox"]');
$cb[0].checked = true;
$cb.change();
});
}
if (defined(WIPS.cp().intrusion.clients_vsMode)) {
self.clients_vs_select(self.$t_clients
.find('.vertical_slider_component .vertical_slider_item:contains("' +
WIPS.cp().intrusion.clients_vsMode + '")').click());
}
if (defined(WIPS.cp().intrusion.clients_isCustom) &&
WIPS.cp().intrusion.clients_isCustom) {
self.$t_clients.find('.intrusion_title').click();
self.$sl_clients.find('.settings_list_item').removeClass('on');
self.$sl_clients.find('.settings_list_item input[type="checkbox"]').each(function() {
$(this)[0].checked=false;
$(this).change();
})
if (defined(WIPS.cp().intrusion.clients_list) &&
WIPS.cp().intrusion.clients_list.length > 0)
$.each(WIPS.cp().intrusion.clients_list.split(':'), function(i, val) {
self.$sl_clients.find('.settings_list_item[rel="'  + val + '"]"').addClass('on');
var $cb = self.$sl_clients.find('.settings_list_item[rel="'  + val + '"] input[type="checkbox"]');
$cb[0].checked = true;
$cb.change();
});
}
}
self.initCopy = function () {
WIPS.Page.disableNavButtons();
WIPS.App.profilesProxy = new WIPS.Model.ProfileListProxy();
WIPS.App.featuresProxy = new WIPS.Model.DPFeaturesProxy(self.start, self.failedLoadAjax);
}
self.failedLoadAjax = function() {
alert('Epic fail');
}
self.setValidationError = function(errMessage) {
if ($.inArray(errMessage, errorList) == -1) {
errorList.push(errMessage);
}
}
self.validation = function (selection) {
errorList = [];
var val = {
'High'   : 3,
'Medium' : 2,
'Low'    : 1,
'Off'    : 0
}
var policy 		 = WIPS.App.Storage.currentPolicy;
var isError   = false;
var turnOn    = false;
var check_next;
var settings_level;
var clients_sel  = self.$t_clients.find('.vertical_slider_component .vertical_slider_item.active').text();
var clientsManualSelectionArray = clients_list.split(':');
$.each(clients_data, function(ck, data) {
check_next = true;
settings_level = clients_data[ck].settings;
if (clientsManualSelection) {
if ($.inArray(data.value, clientsManualSelectionArray) == -1) {
settings_level = 0;
} else {
check_next = false;
}
} else {
check_next = false;
}
if (check_next && data.applicable)
result = self.checkApplicable(data.applicable, settings_level, policy, val, clients_sel, clients_data[ck].display_str);
if (check_next && data.notapplicable)
result = self.checkNotapplicable(data.notapplicable, settings_level, policy, val, clients_sel, clients_data[ck].display_str);
});
var struct_sel   = self.$t_struct.find('.vertical_slider_component .vertical_slider_item.active').text();
var structManualSelectionArray  = struct_list.split(':');
$.each(struct_data, function(sk, data) {
check_next = true;
settings_level = struct_data[sk].settings;
if (structManualSelection) {
if ($.inArray(data.value, structManualSelectionArray) == -1) {
settings_level = 0;
} else {
check_next = false;
}
} else {
check_next = false;
}
if (check_next && data.applicable)
result = self.checkApplicable(data.applicable, settings_level, policy, val, struct_sel, struct_data[sk].display_str);
if (check_next && data.notapplicable)
result = self.checkNotapplicable(data.notapplicable, settings_level, policy, val, struct_sel, struct_data[sk].display_str);
});
if ((errorList.length > 0) && !(errorList.length == 1 && errorList[0] == "")) {
var errorDiv = '';
$.each(errorList, function(e, name) {
errorDiv += '<div class="feature-name">' + name + '</div>';
});
$warningPopupOkBtn.bind("click", function() {
var val = $("#intrusion_warning_popup input[name='intrusion_warning']:checked").val()
self.additionalDirection(val);
});
$.blockUI({ message: $warningPopup, css: {width: 396 + 'px', border:"none", cursor:"auto", top: 30 + '%', left: 38 + '%'}, overlayCSS: {opacity: 0} });
$('#intrusion_warning_list').html(errorDiv);
$warningPopup.dropShadow();
isError = true;
}
return isError;
}
self.setDependentFeatures = function() {
var policy = WIPS.App.Storage.currentPolicy;
var tasks = [{table: self.$sl_struct, data: struct_data},{table: self.$sl_clients, data: clients_data}]
for (var taskIdx = 0; taskIdx< tasks.length; taskIdx++) {
for (var i = 0; i<errorList.length; i++) {
for (var j = 0; j<tasks[taskIdx].data.length; j++) {
if (errorList[i] == tasks[taskIdx].data[j].display_str) {
var tableItems = tasks[taskIdx].table.find('.settings_list_item');
$.each(tableItems, function(ind, item){
if ($(item).text()==tasks[taskIdx].data[j].display_str) $(item).addClass("on");
});
}
}
}
}
}
self.additionalDirection = function(value) {
switch(value) {
case 'continue-enabled':
self.hidePopupAdditionalDirection();
turnOnConformance = true;
self.setDependentFeatures();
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
self.checkApplicable = function(applicable, settings, policy, val, struct, display_str) {
var r = true;
$.each(applicable.split(','), function(a, app) {
if (val[struct] >= settings) {
switch(app) {
case 'WEP':
r = (turnOnConformance) ? true : (!WIPS.App.Storage.changedPolicies[policy].winf.encryption_method.WEP);
break;
case 'MV':
r = (turnOnConformance) ? true : (!WIPS.App.Storage.changedPolicies[policy].winf.multi_vendor);
break;
case 'WPA':
r = (turnOnConformance) ? true : (!WIPS.App.Storage.changedPolicies[policy].winf.encryption_method.WPA);
break;
case '11n':
r = (turnOnConformance) ? true : (!WIPS.App.Storage.changedPolicies[policy].winf.n11_active);
break;
}
}
if (!r) self.setValidationError(display_str);
});
return !r;
}
self.checkNotapplicable = function(notapplicable, settings, policy, val, struct, display_str) {
var r = false;
$.each(notapplicable.split(','), function(a, notapp) {
if (val[struct] >= settings) {
switch(notapp) {
case 'OPEN':
r = (turnOnConformance) ? false : WIPS.App.Storage.changedPolicies[policy].winf.encryption_method.open;
break;
}
}
if (r) self.setValidationError(display_str);
});
return r;
}
self.start = function () {
WIPS.Page.enableNavButtons();
self.$c = $("#content-wrapper #wips_intrusion");
self.$t_struct = self.$c.find('.layout-table.intrusion_struct');
self.$t_clients = self.$c.find('.layout-table.intrusion_clients');
clients_data = clients_data || WIPS.App.featuresProxy.getFeatureList("client_detection");
struct_data  = struct_data  || WIPS.App.featuresProxy.getFeatureList("infrastructure_detection");
self.struct_data  = struct_data;
self.clients_data = clients_data;
self.manage_struct_slider();
self.$sl_struct = self.$t_struct.find('.custom_settings_list_component');
self.$sl_struct.settingsList({
items: self.struct_data,
selectors: {
name: WIPS.App.featuresProxy.slItemNameSelector,
level: WIPS.App.featuresProxy.slItemLevelSelector,
rel: WIPS.App.featuresProxy.slItemRelSelector
}
});
self.$sl_struct[0].settingsList.setLevel(2);
self.manage_client_slider();
self.$sl_clients = self.$t_clients.find('.custom_settings_list_component');
self.$sl_clients.settingsList({
items: self.clients_data,
selectors: {
name: WIPS.App.featuresProxy.slItemNameSelector,
level: WIPS.App.featuresProxy.slItemLevelSelector,
rel: WIPS.App.featuresProxy.slItemRelSelector
}
});
self.$sl_clients[0].settingsList.setLevel(2);
special_ssid_offer(self, "detect-adhoc-using-valid-ssid");
if (WIPS.cp().intrusion == undefined || WIPS.App.isObjectEmpty(WIPS.cp().intrusion)) {
WIPS.cp().intrusion = {};
if (WIPS.App.profilesProxy.containsData()) self.updateData();
}
self.fillData();
self.$c.show();
}
self.updateData = function() {
var task_list = [];
task_list.push({list_name: "clients_list", rlist_name: "clients_rlist", data_source: self.clients_data, mode: "clients_vsMode", custom: "clients_isCustom"});
task_list.push({list_name: "struct_list", rlist_name: "struct_rlist", data_source: self.struct_data, mode: "struct_vsMode", custom: "struct_isCustom"});
WIPS.cp().intrusion = WIPS.App.profilesProxy.getIntrusionData(task_list);
}
self.manage_struct_slider = function() {
self.struct = [
{
caption: 'High',
level: 3,
action: self.struct_vs_select
},
{
caption: 'Medium',
level: 2,
selected: true,
action: self.struct_vs_select
},
{
caption: 'Low',
level: 1,
action: self.struct_vs_select
},
{
caption: 'Off',
level: 0,
action: self.struct_vs_select
}];
self.$t_struct.find('.vertical_slider_component').verticalSlider({
items: self.struct
});
self.$t_struct.find('.intrusion_custom_title').
add(self.$t_struct.find('.intrusion_title')).click(function () {
self.$t_struct.toggleClass('edit_mode');
self.struct_vs_select(self.$t_struct.find('.vertical_slider_component .vertical_slider_item.active'));
});
}
self.manage_client_slider = function() {
self.clients = [
{
caption: 'High',
level: 3,
action: self.clients_vs_select
},
{
caption: 'Medium',
level: 2,
selected: true,
action: self.clients_vs_select
},
{
caption: 'Low',
level: 1,
action: self.clients_vs_select
},
{
caption: 'Off',
level: 0,
action: self.clients_vs_select
}];
self.$t_clients.find('.vertical_slider_component').verticalSlider({
items: self.clients
});
self.$t_clients.find('.intrusion_custom_title').
add(self.$t_clients.find('.intrusion_title')).click(function () {
self.$t_clients.toggleClass('edit_mode');
self.clients_vs_select(self.$t_clients.find('.vertical_slider_component .vertical_slider_item.active'));
});
}
self.struct_vs_select = function(sender) {
self.$sl_struct[0].settingsList.setLevel(sender.data('item').level);
}
self.clients_vs_select = function (sender) {
self.$sl_clients[0].settingsList.setLevel(sender.data('item').level);
}
}
