;(function ($) {
$.ui = $.ui || {};
var calArr = new Array();
var calArr_import = new Array();
var calArr_edit = new Array();
$.fn.GppDialogWindow = function(panelData, fieldData, options) {
return this.each(function() {
if (options.typeWindow == 'New') {
new $.ui.GppNewDialogWindow(this, options || {}, panelData, fieldData);
} else if (options.typeWindow == 'View') {
new $.ui.GppViewDialogWindow(this, options || {}, panelData, fieldData);
} else if (options.typeWindow == 'Modify') {
new $.ui.GppModifyDialogWindow(this, options || {}, panelData, fieldData);
} else if (options.typeWindow == 'Print') {
new $.ui.GppPrintDialogWindow(this, options || {}, panelData, fieldData);
} else if (options.typeWindow == 'Import') {
new $.ui.GppImportDialogWindow(this, options || {}, panelData, fieldData);
}
});
};
$.ui.GppDialogWindow = function(element, options, panelData, fieldData) {
this.fieldsList = [];
this.guestObjData == null;
};
$.ui.GppDialogWindow.defaults = {
typeWindow                 : 'New',
title                      : "Title Dialog Window",
handler_close              : null,
class_wrapContainer        : 'new_guest_wrap',
class_headerContainer      : 'new-guest-header',
class_bodyContainer        : 'new_guest_c',
class_panelContainer       : 'guest_add' ,
class_dottedContainer      : 'dotted',
class_panelHeaderContainer : 'new-guest-subheader',
class_fieldsContainer      : 'guest_add_table',
class_footerContainer      : 'new_guest_f',
class_close                : 'close',
src_icon_default           : '/images/gpp_guest-icon.gif',
icon_close                 : '/images/gpp_close.gif',
panel_header_show                : true,
header_name	               : 'guest_username',
header_show_close          : false,
header_show_icon           : true,
class_collapse: 'collapse',
class_collapse_down: 'collapse-down',
img_collaps: '/images/gpp_arrow_up.gif',
img_collaps_down: '/images/gpp_arrow_down.gif'
};
$.extend($.ui.GppDialogWindow.prototype, {
init: function(element, options, panelData, fieldData) {
this.$element = $(element);
this.o = $.extend({}, $.ui.GppDialogWindow.defaults, options);
this.panelData = panelData;
this.fieldData = fieldData;
element.GppDialogWindow = this;
this.build();
},
build: function() {
this.buildSkeleton();
this.processPanels();
this.buildFooter();
this.generationButtons();
},
buildSkeleton: function() {
var self = this;
this.$wrapContainer = $('<div></div>').addClass(this.o.class_wrapContainer);
this.$headerIcon = null;
if (this.o.header_show_icon) this.$headerIcon = $("<img src="+this.o.src_icon_default+" />");
this.$headerText = $("<span>"+this.o.title+"</span>");
this.$headerClose = null;
if (this.o.header_show_close) {
this.$headerClose = $("<img class=" + this.o.class_close + " src=" + this.o.icon_close + " />");
this.$headerClose.bind('click', function(){self.close();} );
}
this.$headerContainer = $('<div></div>').addClass(this.o.class_headerContainer);
this.$headerContainer.append(this.$headerIcon);
this.$headerContainer.append(this.$headerText);
this.$headerContainer.append(this.$headerClose)
this.$headerContainer.appendTo(this.$wrapContainer);
this.$bodyContainer = $('<div></div>').addClass(this.o.class_bodyContainer).appendTo(this.$wrapContainer);
this.$element.append(this.$wrapContainer);
},
processPanels: function() {
for (var namePanel in this.panelData) {
var panelFieldsContainer = null;
if (this.panelData[namePanel].detail.substr(3, 1) == 1) {
for (var i in this.panelData[namePanel].fieldsList) {
var _fieldData = this.fieldData[this.panelData[namePanel].fieldsList[i]];
var field = $.ui.panelFieldFactory(this.o.typeWindow,  _fieldData,{}, this);
if (field) {
this.fieldsList[_fieldData.id] = field;
if (!panelFieldsContainer)  panelFieldsContainer = this.buildPanel(this.panelData[namePanel]);
var fieldContainers = field.build();
for( var i = 0 ; i < fieldContainers.length ; i++ ){
panelFieldsContainer.append(fieldContainers[i]);
}
}
}
}
if (panelFieldsContainer) {
this.panelCustomization(panelFieldsContainer, namePanel);
}
}
},
panelCustomization: function(panelFieldsContainer, namePanel) {
return true;
},
buildPanel: function(panelData) {
var panel = $('<div></div>').addClass(this.o.class_panelContainer);
if (this.o.panel_header_show) {
var dottedContainer = $('<div></div>').addClass(this.o.class_dottedContainer);
panel.append(dottedContainer);
var header = $('<span></span>').addClass(this.o.class_panelHeaderContainer);
header.text(panelData.label);
dottedContainer.append(header);
var colapseImg = $('<img class="' + this.o.class_collapse + '" src="' + this.o.img_collaps + '" alt="^" />');
dottedContainer.append(colapseImg);
var self = this;
colapseImg.toggle(function() {
$(this).attr('src', self.o.img_collaps_down).addClass(self.o.class_collapse_down);
fieldsContainer.hide();
}, function() {
$(this).attr('src', self.o.img_collaps).removeClass(self.o.class_collapse_down);
fieldsContainer.show();
});
}
var fieldsContainer = $('<table cellspacing="0"></table>').addClass(this.o.class_fieldsContainer);
panel.append(fieldsContainer);
this.$bodyContainer.append(panel);
return fieldsContainer;
},
buildFooter: function() {
this.$footerContainer = $('<div></div>').addClass(this.o.class_footerContainer);
this.$errorContainer = $('<div id="' + this.o.typeWindow + '_error"></div>').addClass('error_message');
this.$footerContainer.append(this.$errorContainer);
this.$wrapContainer.append(this.$footerContainer);
},
generationButtons: function() {
var self = this;
this.$buttonCancel = $('<a class="b_guest_cancel" href="javascript://"></a>');
this.$buttonCancel.click(function() {
self.close();
});
this.$footerContainer.append(this.$buttonCancel);
this.$buttonOkPrint = $( '<a class="b_create_print" href="javascript://"></a>' );
this.$buttonOkPrint.click(function() {
var result = ok();
if (result.isValid) {
GppPage.printGuest(self.o.typeWindow, result.guest);
}
})
this.$footerContainer.append(this.$buttonOkPrint);
this.$buttonOK = $( '<a class="b_guest_create" href="javascript://"></a>' );
this.$buttonOK.click(function() {
ok()
})
this.$footerContainer.append(this.$buttonOK);
var ok = function() {
var isValid = false;
var errors = self.isValid();
if (errors[0]) {
self.processErrors(errors);
} else {
var newGuest = self.getValue();
var r =g.addGuest(newGuest);
if (r[0] == false) {
alert('Error: ' + r[1]) ;
}else {
DataManager.Guest.updateData();
GppPage.maintable.gppGrid.refresh(DataManager.Guest);
self.close();
isValid = true;
};
}
return {
isValid: isValid,
guest: newGuest
}
}
},
processErrors: function(errors) {
this.toggleMarkFieldError(errors[0].field, true);
this.showErrorMessage(errors[0].message);
},
toggleMarkFieldError: function(nameField, isError) {
this.fieldsList[nameField].toggleMarkError(isError);
},
showErrorMessage: function(message) {
if (this.$errorContainer.is(":visible")) {
var errorCont = this.$errorContainer;
var fadeSpeed = 500;
this.$errorContainer.fadeOut(fadeSpeed , function() {
errorCont.text(message);
errorCont.fadeIn(fadeSpeed);
});
} else {
this.$errorContainer.text(message);
this.$errorContainer.show();
}
var onceLineHeight = 13;
var height = this.$errorContainer.height();
if (height > onceLineHeight) {
var addHeight = height - onceLineHeight;
this.$bodyContainer.data('defaultBottom', this.$bodyContainer.css('bottom'));
var bottomCss = parseInt( this.$bodyContainer.css('bottom') );
bottomCss = (typeof  bottomCss == 'number' && !isNaN(bottomCss)) ? bottomCss : 0;
var bcHeigt =  bottomCss + addHeight + 'px';
this.$bodyContainer.css('bottom',  bcHeigt);
this.$footerContainer.data('defaultBottom', this.$footerContainer.css('bottom'));
var fcHeight = parseInt( this.$footerContainer.css('bottom') ) + addHeight + 'px';
this.$footerContainer.css('bottom', fcHeight);
this.$buttonCancel.css('bottom', '-' + addHeight + 'px');
}
this.$buttonOK.hide();
if (this.$buttonOkPrint) this.$buttonOkPrint.hide();
},
hideErrorMessage: function() {
var height = this.$errorContainer.height();
var onceLineHeight = 13;
var height = this.$errorContainer.height();
if (height > onceLineHeight || height == 0) {
var bcHeigt = this.$bodyContainer.data('defaultBottom');
this.$bodyContainer.css('bottom',  bcHeigt);
var fcHeight = this.$footerContainer.data('defaultBottom');
this.$footerContainer.css('bottom', fcHeight);
this.$buttonCancel.css('bottom', 'auto');
}
this.$buttonOK.show();
if (this.$buttonOkPrint) this.$buttonOkPrint.show();
var i = this.$errorContainer.remove();
i.hide();
this.$footerContainer.prepend(i);
},
isValid: function() {
for (var fieldName in this.fieldsList) {
var errorField =  this.fieldsList[fieldName].isValid();
if (errorField.length > 0) {
return  errorField;
}
}
return [];
},
getValue: function() {
var GuestObject = {};
for (var fieldName in this.fieldsList) {
GuestObject[fieldName] = this.fieldsList[fieldName].getValue();
}
return GuestObject;
},
showGuest: function(guestObj) {
this.guestObjData = $.extend({},guestObj);
for (var fieldName in this.fieldsList) { this.fieldsList[fieldName].setValue(guestObj[fieldName]); }
},
showGuestEx: function (guestObj, header_text, image_src) {
this.showGuest(guestObj);
this.setHeaderImg(image_src);
this.setHeaderText(header_text);
},
setCurDateValue: function () {
for (var fieldName in this.fieldsList) {
if (this.fieldsList[fieldName].fieldData.type.toLowerCase() == 'date') {
this.fieldsList[fieldName].setDateValue();
}
}
},
setHeaderImg: function (image_src) {
if (this.o.header_show_icon) {
this.$headerIcon.show();
if (typeof(image_src) != 'undefined')
this.$headerIcon.attr('src', image_src);
} else {
this.$headerIcon.hide();
}
},
setHeaderText: function (header_text) {
this.$headerText.html(header_text);
},
getCurrentGuest: function() {
return this.guestObjData;
},
close: function() {
if (this.o.handler_close==null || this.o.handler_close()) {
this.$element.hide();
this.clear();
return true;
} else  {
return false;
}
},
show: function() {
this.$element.show();
var headerElementsLen =$('#title a,#title input:visible').length;
if(document.getElementById('new_guest').style.display !="none"){
var a=$('#new_guest input:visible,#new_guest textarea,#new_guest a');
var b =headerElementsLen+1;
for(var p=0;p<a.length;p++){
$(a[p]).attr('tabindex',b);
if($(a[p]).attr('class').split(' ')[0] == "datepicker"){
$(a[p]).attr('id','d'+p);
calArr.push(p);
}
b++;
}
$('#new_guest .b_guest_create').attr('tabindex',b-2);
$('#new_guest .b_create_print').attr('tabindex',b-1);
$('#new_guest .b_guest_cancel').attr('tabindex',b);
}
if(document.getElementById('sidebar-edit').style.display !="none"){
var c=$('#sidebar-edit input:visible,#sidebar-edit textarea,#sidebar-edit a');
var d =headerElementsLen+1;
for(var q=0;q<c.length;q++){
$(c[q]).attr('tabindex',d);
if($(c[q]).attr('class').split(' ')[0] == "datepicker"){
$(c[q]).attr('id','cal_edit'+q);
calArr_edit.push(q);
}
d++;
}
$('#sidebar-edit .b_save').attr('tabindex',d-2);
$('#sidebar-edit .b_save_and_print').attr('tabindex',d-1);
$('#sidebar-edit .b_cancel').attr('tabindex',d);
}
if(document.getElementById('new_import').style.display !="none"){
var e=$('#new_import input:visible,#new_import textarea,#new_import a');
var f =headerElementsLen+1;
for(var s=0;s<e.length;s++){
$(e[s]).attr('tabindex',f);
if($(e[s]).attr('class').split(' ')[0] == "datepicker"){
$(e[s]).attr('id','cal_import'+s);
calArr_import.push(s);
}
f++;
}
$('#new_import #import_ok_button').attr('tabindex',f-1);
$('#new_import .b_guest_cancel').attr('tabindex',f);
}
var firstInputField = $('input:first', this.$element);
if (firstInputField.length > 0 && firstInputField.is(':enabled')) firstInputField[0].focus();
},
clear: function () {
this.clearFields();
this.hideErrorMessage();
},
clearFields: function() {
for (var fieldName in this.fieldsList) {
this.fieldsList[fieldName].clear();
}
}
});
$.ui.GppNewDialogWindow = function(element, options, panelData, fieldData) {
this.fieldsList = [];
this.init(element, options, panelData, fieldData);
}
$.ui.GppNewDialogWindow.prototype = new $.ui.GppDialogWindow();
$.ui.GppNewDialogWindow.prototype.show= function() {
this.setCurDateValue();
this.constructor.prototype.show.call(this);
var cal1 = "d"+calArr[0];
var cal2 = "d"+calArr[1];
$('#'+cal1).blur(function(e) {
$('#'+cal1).next('input').focus();
e.preventDefault();
});
$('#'+cal2).blur(function(e) {
$('#'+cal2).next('input').focus();
e.preventDefault();
});
}
$.ui.GppImportDialogWindow = function(element, options, panelData, fieldData) {
this.init(element, options, panelData, fieldData);
this.initDateFields = false;
this.isImportButtonDisable = true;
}
$.ui.GppImportDialogWindow.prototype = new $.ui.GppDialogWindow();
$.extend($.ui.GppImportDialogWindow.prototype, {
generationButtons: function() {
var self = this;
this.$buttonCancel = $('<a class="b_guest_cancel" href="javascript://"></a>');
this.$buttonCancel.click(function() {
self.hideErrorMessage();
self.clearImportFields();
self.close();
location.reload();
});
this.$footerContainer.append(this.$buttonCancel);
this.$buttonOK = $( '<a class="b_import b_import_disable" id="import_ok_button" href="javascript://"></a>' );
this.$buttonOK.click(function(){
ok_import();
});
this.$footerContainer.append(this.$buttonOK);
this.$iframe = $('#importIframe');
this.$iframe.bind('load', function(e) {
self.processCallBackFromIframe();
})
var ok_import = function() {
if (self.isImportButtonDisable) {
return;
}
var isValid = true;
var guest = {};
var import_file = $('#input_import').val();
if (import_file.length == 0) {
self.showErrorMessage("Please, select file first");
$('#input_import').addClass('input-error');
$('#input_import').change(function() {
self.hideErrorMessage();
$('#input_import').removeClass('input-error');
});
return false;
}
var err =  gppValidation.check('start_date', self.$start_date.val(), self.$end_date.val());
if (err.length > 0) {
self.showErrorMessage(err[0].message);
isValid = false;
self.$start_date.add(self.$end_date)
.addClass('input-error')
.one('keydown', function(e){
self.hideErrorMessage();
self.$start_date.add(self.$end_date).removeClass('input-error').unbind('keydown');
});
}
var $suffixInput = $('#suffixval');
var invalidChars = $suffixInput.val().match('[^0-9]');
if (invalidChars) {
isValid = false;
$suffixInput.addClass('input-error').one('keydown', function(e){
self.hideErrorMessage();
$suffixInput.removeClass('input-error');
});
self.showErrorMessage('The suffix field can take only a sequence of digits');
}
if (isValid) {
self.convertDate();
document.importForm.submit();
}
return {
isValid: isValid
}
}
},
convertDate: function() {
this.$start_date_formated.val(convertDate(this.$start_date.val(), XML_DATE_FORMAT, "xml"));
this.$end_date_formated.val(convertDate(this.$end_date.val(), XML_DATE_FORMAT, "xml"));
},
clearImportFields: function() {
$('#import_file_holder').html('<span>File:&nbsp;</span><input id="input_import" name="importfile" type="file" size="40" />');
$('#suffixval').val('0000000');
this.setImportButtonState(false);
},
processCallBackFromIframe: function() {
var iframeContent = (this.$iframe[0].contentWindow || this.$iframe[0].contentDocument);
if (iframeContent.document) {
iframeContent = iframeContent.document;
if ($(iframeContent.body).text().length > 0) {
window.location = window.location.href;
}
}
},
setImportButtonState: function (isEnabled) {
this.isImportButtonDisable = !isEnabled;
if (isEnabled)  {
this.$buttonOK.removeClass('b_import_disable')
} else {
this.$buttonOK.addClass('b_import_disable')
}
},
show: function() {
$('#import-dialog-body').appendTo(this.$bodyContainer).show();
this.clearImportFields();
var self = this;
$('#input_import').change(function() {
self.setImportButtonState(true);
});
var d = new controller_date();
this.$start_date = $('#import-dialog-body').find('.start_date');
this.$end_date = $('#import-dialog-body').find('.end_date');
var minDate = new Date (d.getFullYear(), d.getMonth()-1, d.getDate(), d.getHours(), d.getMinutes());
var start_date_options = {
minDate: null
};
this.$start_date.val(convertDate(minDate, USER_DATE_FORMAT));
var maxDate = new Date(d.getFullYear(), d.getMonth()-1, d.getDate(), d.getHours()+8, d.getMinutes());
this.$end_date.val(convertDate(maxDate, USER_DATE_FORMAT));
var end_date_options = {
maxDate: maxDate
};
this.$start_date_formated = $('#import-dialog-body').find('.start_date_formated');
this.$end_date_formated = $('#import-dialog-body').find('.end_date_formated');
this.$start_date.calendar(start_date_options);
this.$end_date.calendar(start_date_options);
this.initDateFields = true;
this.constructor.prototype.show.call(this);
this.$start_date.change(
function(val){
var end_date = $('#import-dialog-body').find('[name=end_date]');
var d = new controller_date();
var currentTime = new Date (d.getFullYear(), d.getMonth()-1, d.getDate(), d.getHours(), d.getMinutes());
var startDate = new Date(this.value);
var endDate   = new Date(end_date.val());
var new_endDate = startDate - currentTime > 0 ? startDate : currentTime;
var display_new_endDate = new Date(new_endDate.getFullYear(), new_endDate.getMonth(), new_endDate.getDate(), new_endDate.getHours()+8, new_endDate.getMinutes());
end_date.val(convertDate(display_new_endDate, USER_DATE_FORMAT));
});
var cal1_import = "cal_import"+calArr_import[0];
var cal2_import = "cal_import"+calArr_import[1];
$('#'+cal1_import).blur(function(e) {
$('#'+cal1_import).next('input').focus();
e.preventDefault();
});
$('#'+cal2_import).blur(function(e) {
$('#'+cal2_import).next('a').focus();
e.preventDefault();
});
}
});
$.ui.GppViewDialogWindow = function(element, options, panelData, fieldData) {
this.fieldsList = [];
this.init(element, options, panelData, fieldData);
}
$.ui.GppViewDialogWindow.prototype = new $.ui.GppDialogWindow();
$.ui.GppViewDialogWindow.prototype.generationButtons = function() {
return true;
}
$.ui.GppViewDialogWindow.prototype.panelCustomization = function(panelFieldsContainer, namePanel) {
if (namePanel == 'guest_category' || namePanel == 'sponsor_category') {
var tr = $('<tr></tr>').append('<td></td>');
var td = $('<td><br/></td>');
tr.append(td);
var button = $('<a class="b-send-email" href="javascript://">Send Email Now</a>');
td.append(button);
button.click(function() {
GppPage.sendEmail(namePanel);
});
panelFieldsContainer.append(tr);
}
return true;
},
$.ui.GppModifyDialogWindow = function(element, options, panelData, fieldData) {
this.fieldsList = [];
this.init(element, options, panelData, fieldData);
this.o.class_buttonOK_active = 'b_save_active';
this.o.class_buttonOK_disable = 'b_save_disable';
this.o.class_buttonSavePrint_disable = 'b_save_print_disable';
this.o.class_buttonSavePrint_active = 'b_save_print_active';
this.processFirstChange = function(addBinding) {
if (addBinding) {
var self = this;
this.$element.find('input').not('input:radio').bind('keydown', function() {self.toggleButtonOK(true)});
this.$element.find('input:radio').bind('change', function() {self.toggleButtonOK(true)});
this.$element.find('textarea').bind('keydown', function() {self.toggleButtonOK(true)});
this.$element.find('select').bind('change', function() {self.toggleButtonOK(true)});
} else {
this.$element.find('input').not('input:radio').unbind('keydown');
this.$element.find('input:radio').unbind('change');
this.$element.find('textarea').unbind('keydown');
this.$element.find('select').unbind('change');
}
};
this.toggleButtonOK= function(active) {
this.processFirstChange(!active);
if (active) {
this.$buttonOK.removeClass(this.o.class_buttonOK_disable).addClass(this.o.class_buttonOK_active);
this.$buttonOkPrint.removeClass(this.o.class_buttonSavePrint_disable).addClass(this.o.class_buttonSavePrint_active);
} else {
this.$buttonOK.removeClass(this.o.class_buttonOK_active).addClass(this.o.class_buttonOK_disable);
this.$buttonOkPrint.removeClass(this.o.class_buttonSavePrint_active).addClass(this.o.class_buttonSavePrint_disable);
}
};
};
$.ui.GppModifyDialogWindow.prototype = new $.ui.GppDialogWindow();
$.extend($.ui.GppModifyDialogWindow.prototype, {
generationButtons: function() {
var self = this;
this.$buttonCancel = $('<a class="b_cancel" href="javascript://"></a>');
this.$buttonCancel.click(function() {
self.close();
});
this.$footerContainer.append(this.$buttonCancel);
this.$buttonOkPrint = $( '<a class="b_save_and_print" href="javascript://"></a>' );
this.$buttonOkPrint.click(function() {
var result = ok();
if (result.isValid) {
GppPage.printGuest(self.o.typeWindow, result.guest);
}
})
this.$footerContainer.append(this.$buttonOkPrint);
this.$buttonOK = $( '<a class="b_save" href="javascript://"></a>' );
this.$buttonOK.click(function(){
ok()
})
this.$footerContainer.append(this.$buttonOK);
var ok = function() {
var isValid = false;
var guest = {};
if (self.$buttonOK.is('.' + self.o.class_buttonOK_active)) {
var errors = self.isValid();
if (errors[0]) {
self.processErrors(errors);
} else {
guest = self.getValue();
var r =g.modifyGuest(guest,self.guestObjData);
if (r[0] == false) {
alert('Error: ' + r[1]) ;
}else {
DataManager.Guest.updateData();
GppPage.maintable.gppGrid.refresh(DataManager.Guest);
self.close();
isValid = true;
};
}
}
return {
isValid: isValid,
guest: guest
}
}
},
show: function() {
this.toggleButtonOK(false);
this.constructor.prototype.show.call(this);
var cal1_edit = "cal_edit"+calArr_edit[0];
var cal2_edit = "cal_edit"+calArr_edit[1];
$('#'+cal1_edit).blur(function(e) {
$('#'+cal1_edit).next('input:visible').focus();
e.preventDefault();
});
$('#'+cal2_edit).blur(function(e) {
e.preventDefault();
});
$(".radio_button").bind("focus", function(){popUpCal.hideCalendar();});
}
});
$.ui.GppPrintDialogWindow = function(element, options, panelData, fieldData) {
this.mode;
this.fieldsList = [];
this.init(element, options, panelData, fieldData);
}
$.ui.GppPrintDialogWindow.prototype = new $.ui.GppDialogWindow();
$.extend($.ui.GppPrintDialogWindow.prototype, {
generationButtons: function() {
var self = this;
this.$buttonCancel = $('<a class="b_guest_cancel" href="javascript://"></a>');
this.$buttonCancel.click(function() {
self.close();
});
this.$footerContainer.append(this.$buttonCancel);
this.$buttonOK = $( '<a class="b_guest_print" href="javascript://"></a>' );
this.$buttonOK.click(function(){
if (self.mode != 'New' && self.$passwordCheckbox.attr('checked')) {
var errors = self.isValid();
if (errors[0]) {
self.processErrors(errors);
} else {
var r = g.modifyGuest($.extend({}, self.guestObjData, self.getValue()), self.guestObjData);
if (r[0] == false) {
alert('Error: ' + r[1]) ;
}else {
DataManager.Guest.updateData();
GppPage.maintable.gppGrid.refresh(DataManager.Guest);
self.print();
self.close();
};
};
} else {
self.print();
self.close();
}
});
this.$footerContainer.append(this.$buttonOK);
},
panelCustomization: function(panelFieldsContainer, namePanel) {
var self = this;
$('#print-dialog-body').appendTo(this.$bodyContainer).show();
this.$element.find('.guest_add_table').appendTo($('#print-dialog-password-fields'));
this.$previewBody = $('#preview-body');
this.$previewCheckbox = $('#toggle-preview');
this.$previewCheckbox.toggle(
function () {
$(this).text('Hide preview');
self.updatePreviewInfo();
self.$previewBody.show();
var smallHeight = parseInt(self.$element.css('height')) ;
self.$element.data('smallHeight', smallHeight);
var bigHeight = smallHeight + parseInt (self.$previewBody.css('height') ) + parseInt (self.$previewBody.css('margin-top')) * 2 ;
self.$element.css('height', bigHeight + 'px');
},
function () {
$(this).text('Show preview');
self.$previewBody.hide();
self.$element.css('height', self.$element.data('smallHeight') + 'px');
}
);
this.$passwordCheckbox = $('#print-dialog-password-checkbox');
this.$passwordCheckbox.click(function(){
if (this.checked) {
if (!self.isPasswordDisabled) {
self.disablePassword(false);
}
} else {
self.disablePassword(true);
}
});
this.preparePreview();
return true;
},
preparePreview: function() {
var text_poltext = this.o.policy_text.replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&");
this.$previewBody.find('img.p-header').attr('src',this.o.banner_img);
this.$previewBody.find('.p-user-policy-text').html(text_poltext);
},
updatePreviewInfo: function() {
this.$previewBody.find('.p-guest-full-name').html(this.guestObjData.guest_fullname);
this.$previewBody.find('.p-username').find('td:eq(0)').html(DataManager.Field.data.guest_username.label+": ");
this.$previewBody.find('.p-username').find('td:eq(1)').html(this.guestObjData.guest_username);
this.$previewBody.find('.p-password').find('td:eq(0)').html(DataManager.Field.data.guest_password.label+": ");
if ($('#print-dialog-password-checkbox')[0].checked) {
this.$previewBody.find('.p-password').find('td:eq(1)').html(this.fieldsList.guest_password.getRealValueWrittenField());
$('.p-password').show();
} else {
$('.p-password').hide();
}
this.$previewBody.find('.p-company').find('td:eq(0)').html(DataManager.Field.data.guest_company.label+": ");
this.$previewBody.find('.p-company').find('td:eq(1)').html(this.guestObjData.guest_company);
this.$previewBody.find('.p-start').find('td:eq(0)').html(DataManager.Field.data.start_date.label+": ");
this.$previewBody.find('.p-start').find('td:eq(1)').html(convertDate (this.guestObjData.start_date, USER_DATE_FORMAT) );
this.$previewBody.find('.p-end').find('td:eq(0)').html(DataManager.Field.data.end_date.label+": ");
this.$previewBody.find('.p-end').find('td:eq(1)').html(convertDate (this.guestObjData.end_date, USER_DATE_FORMAT) );
if ($('#print-dialog-policy-checkbox')[0].checked) {
$('.p-user-policy').show();
} else {
$('.p-user-policy').hide();
}
},
print: function() {
this.updatePreviewInfo();
this.printWebPart("preview-body");
},
printWebPart: function(tagid){
if (tagid) {
var head = "";
var html = "<HTML>\n<HEAD>\n"+
head+
"\n</HEAD>\n<BODY>\n"+
$("#"+tagid).html()+
"\n</BODY>\n</HTML>";
var printWP = window.open("","printWebPart");
if(printWP){
printWP.document.open();
printWP.document.write(html);
printWP.document.close();
printWP.print();
printWP.close();
}
}
},
disablePassword: function(isDisabled) {
if (isDisabled) {
this.$bodyContainer.find('td.c1').addClass('row_disabled');
this.$bodyContainer.find('.b-generate')[0].button.setState('disabled');
this.fieldsList['guest_password'].toggleMarkError(false);
this.hideErrorMessage();
} else {
this.$bodyContainer.find('td.c1').removeClass('row_disabled');
this.$bodyContainer.find('.b-generate')[0].button.setState('active');
}
var state = isDisabled == true ? "disabled"  : "";
this.fieldsList.guest_password.field.attr("disabled", state);
this.fieldsList.guest_password.field2.attr("disabled", state);
},
showGuestEx: function (guestObj, header_text, image_src, mode) {
this.mode = mode || 'Print';
this.$passwordCheckbox.check('on')
this.$previewCheckbox.check('off');
if (this.$previewCheckbox.text() == 'Hide preview') {
this.$previewCheckbox.click();
}
if (this.mode == 'New' || (this.mode == 'Modify' && guestObj.guest_password != '') ) {
this.isPasswordDisabled = true;
this.disablePassword(true);
} else {
this.isPasswordDisabled = false;
this.disablePassword(false);
}
if (!this.$element.data('beginHeight')) {
this.$element.data('beginHeight',  parseInt (this.$element.height()))
}
if (this.mode == 'Print' || (this.mode == 'Modify' && guestObj.guest_password == '') ) {
var printDialogNote = $('.print-dialog-note');
printDialogNote.show();
var smallHeight = this.$element.data('beginHeight');
this.$element.data('smallHeight', smallHeight);
var newHeight = smallHeight + parseInt(printDialogNote.css('height')) + parseInt(printDialogNote.css('margin-bottom'));
if (isNaN(newHeight)) newHeight = smallHeight + printDialogNote.height();
this.$element.height(newHeight);
} else {
$('.print-dialog-note').hide();
this.$element.height(this.$element.data('beginHeight'));
}
if (this.mode == 'Print') {
guestObj.guest_password = '';
}
this.constructor.prototype.showGuestEx.apply(this, [guestObj, header_text, image_src]);
}
});
})(jQuery);
