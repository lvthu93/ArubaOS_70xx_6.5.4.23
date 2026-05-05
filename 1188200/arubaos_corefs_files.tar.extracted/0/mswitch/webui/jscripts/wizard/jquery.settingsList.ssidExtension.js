
function special_ssid_offer(handler, value) {
handler.special_ssid_offer_click = function(el) {
var handler = (this.type== 'checkbox') ? $(this) : $(el);
var $ssid = $(handler.parents('.settings_list_item')[0]);
var $sc = $ssid.find('#special_ssid_offer');
var $div = $sc.parent();
if ($ssid.hasClass('on')) {
$sc.show();
$div.height(92);
}
else {
$sc.hide();
$div.height(16);
}
}
handler.showPopUpNewRefactor = function($parent) {
$parent.popUpComponent({
controller : {
_constructorController: function() {
WIPS.Page.focustext(this.$body);
},
actionOk:       handler.ssid_addOK
},
view       : '#special_ssid_offer_dialog',
width      : 162,
shiftTop   : 20,
handlerClose: handler.ssid_addCancel
})
}
handler.ssidNewDialog = function () {
handler.hideDialogs();
handler.showPopUpNewRefactor(handler.$ssid_addBtn);
return true;
}
handler.hideDialogs = function () {
if ($.ui.popUpComponent.activePopUp) {
$.ui.popUpComponent.activePopUp.close();
}
}
handler.ssid_addOK = function () {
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
handler.$special_ssid_offer_tbl.tablePlugin('addRow', resultInArray);
this.close();
}
handler.ssid_addCancel = function () {
$.fn.unMarkAllErrorElements();
handler.$ssid_addBtn[0].button.setState("active");
}
var $ssid = handler.$c.find('.settings_list .settings_list_item[rel="' + value + '"]');
if (typeof $ssid == "undefined")
return;
var $offer = $('#pclist').find('#special_ssid_offer');
var $div = $ssid.find('.settings_list_label_wrapper');
var $cb = $ssid.find('input[type="checkbox"]');
$div.append($offer.clone());
$offer = $ssid.find('#special_ssid_offer');
$offer.checkShouldMadeChange();
$cb.change(handler.special_ssid_offer_click);
handler.special_ssid_offer_click($cb);
handler.$special_ssid_offer_tbl = $offer.find('.ssid_offer.css_wips_list');
handler.$special_ssid_offer_tbl.tablePlugin({
build_title: false,
build_header: false,
zero_spacing: true,
cells_width:[120],
useRichSelection: false,
usePersistentSelection: false,
scroll: 18,
height: 50,
handlerAddRow: function() {
},
handlerDeleteRow: function() {
handler.$ssid_rmBtn[0].button.setState('disabled');
},
handlerSelectRow: function() {
handler.$ssid_rmBtn[0].button.setState('active');
},
handlerDeSelectRow: function() {
handler.$ssid_rmBtn[0].button.setState('disabled');
}
});
var cellsOptions = [
{
type: 'simple',
name: 'ssid',
ellipsis: 18
}];
handler.$special_ssid_offer_tbl.tablePlugin('setCellsOptions', cellsOptions);
handler.$ssid_rmBtn = $offer.find('.ssid_offer.ssid_btn_remove');
handler.$ssid_addBtn = $offer.find('.ssid_offer.ssid_btn_add');
handler.$ssid_rmBtn.button({
init_state: "disabled"
});
handler.$ssid_addBtn.button({});
handler.$ssid_rmBtn[0].button.clickHandler(function () {
handler.$special_ssid_offer_tbl.tablePlugin('deleteRowSelected');
});
handler.$ssid_addBtn[0].button.clickHandler(handler.ssidNewDialog);
handler.$special_ssid_offer_tbl.tablePlugin('deleteAllRows');
}
