;(function ($) {
$.ui = $.ui || {};
$.ui.panelFieldFactory = function(typeDialogWindows, fieldData, options, parent) {
var DialogWindowTypes = {
'New'    : 1,
'Modify' : 2,
'View'   : 3,
'Print'  : 1
}
var init=true;
var fieldData = $.extend({},fieldData);
if (fieldData.detail.substr(3, 1) == 0) return false;
fieldData._viewMode = fieldData.mode.substr(DialogWindowTypes[typeDialogWindows] + 1, 1);
if (fieldData._viewMode == '3') return false;
if (fieldData.id == 'guest_username') {
var field =  new $.ui.panelField['username'](fieldData, options, parent);
}else {
var field =  new $.ui.panelField[fieldData.type](fieldData, options, parent);
}
return field;
};
$.ui.panelFieldFactory.pattern = function(fieldData, options, parent) {
this.name = 'pattern';
this.o;
this.fieldData;
this.mainContainer;
this.labelContainer;
this.fieldContainer;
this.init(fieldData, options, parent);
};
$.ui.panelFieldFactory.pattern.defaults = {
class_generationButton    : 'b-generate',
class_radio_text          : 'radio_text',
class_radio_button        : 'radio_button',
radio_enabled             : 'Yes',
radio_disabled            : 'No',
empty_value               : '--',
mainContainer             : '<tr></tr>',
labelContainer            : '<td></td>',
fieldContainer            : '<td></td>'
};
$.extend($.ui.panelFieldFactory.pattern.prototype, {
init: function(fieldData, options, parent) {
this.parent = parent;
this.o = $.extend({}, $.ui.panelFieldFactory.pattern.defaults, options || {});
this.fieldData = $.extend({},fieldData);
this.mainContainer = $(this.o.mainContainer);
this.labelContainer = $(this.o.labelContainer).addClass('c1');
this.fieldContainer = $(this.o.fieldContainer);
},
build: function() {
this.buildSkeleton();
this.setLable();
this.buildField();
return new Array( this.mainContainer );
},
buildSkeleton: function() {
this.mainContainer.append(this.labelContainer);
this.mainContainer.append(this.fieldContainer);
},
setLable: function(){
var requiredLabel='';
if(this.fieldData.id == 'guest_username' || this.fieldData.id == 'guest_password') {
requiredLabel='*';
}
this.labelContainer.html(this.fieldData.label + ":" + requiredLabel);
},
buildField: function() {
if (this.fieldData._viewMode == '1') {
this.buildWrittenField();
} else if (this.fieldData._viewMode == '2') {
this.buildReadOnlyField();
}
},
buildReadOnlyField: function() {
},
setValue: function(value) {
if (this.fieldData._viewMode == '1') {
this.setValueWrittenField(value);
} else if (this.fieldData._viewMode == '2') {
this.setValueReadOnlyField(value);
}
},
setValueReadOnlyField:function (value) {
if (value == null || value == '') value = this.o.empty_value;
this.fieldContainer.text(value);
},
setValueWrittenField:  function(value) {
if (this.field) this.field.val(value);
},
getValue: function() {
if (this.fieldData._viewMode == '1') {
var value = this.getValueWrittenField();
} else if (this.fieldData._viewMode == '2') {
var value = this.getValueReadOnlyField(value);
}
return value;
},
getValueReadOnlyField: function() {
return this.fieldContainer.text();
},
getValueWrittenField : function() {
return this.field.val();
},
clear: function() {
this.setValue('');
this.toggleMarkError(false);
},
isValid: function(){
return gppValidation.check(this.fieldData.id, this.getValue());
},
toggleMarkError: function(isError) {
if ( isError && this.field){
this.field.addClass('input-error');
var self = this;
this.field.one('keydown', function(e){
self.parent.hideErrorMessage();
self.toggleMarkError(false);
});
this.field[0].focus();
} else if (this.field){
this.field.removeClass('input-error');
this.field.unbind('keydown');
}
}
});
var panelFieldPattern = new $.ui.panelFieldFactory.pattern();
$.ui.panelField = {};
$.ui.panelField.text = function(fieldData, options, parent) {
this.init(fieldData, options, parent);
};
$.ui.panelField.text.prototype = panelFieldPattern;
$.ui.panelField.text.prototype.buildWrittenField = function() {
this.field = $('<input type="text" />');
this.fieldContainer.append(this.field);
};
$.ui.panelField.username = function(fieldData, options, parent) {
this.init(fieldData, options, parent);
};
$.ui.panelField.username.prototype = new $.ui.panelFieldFactory.pattern();
$.ui.panelField.username.prototype.buildWrittenField = function() {
var self = this;
this.field = $('<input type="text" />');
this.fieldContainer.append(this.field);
var generationButton = $('<a href="javascript://">Generate</a>');
$(generationButton).button({
class_button: this.o.class_generationButton,
handlerClickActive: function() {
var randomName = GppUtility.generate('username');
self.setValue(randomName);
self.field.trigger('keydown');
}
});
this.fieldContainer.append(generationButton);
};
$.ui.panelField.textArea = function(fieldData, options, parent) {
this.init(fieldData, options, parent);
};
$.ui.panelField.textArea.prototype = new $.ui.panelFieldFactory.pattern();
$.ui.panelField.textArea.prototype.buildWrittenField = function() {
this.field = $('<textarea></textarea>');
this.fieldContainer.append(this.field);
};
$.ui.panelField.password = function(fieldData, options, parent) {
this.flag_change = false;
this.retypeContainer = null;
this.init(fieldData, options, parent);
};
$.ui.panelField.password.prototype = new $.ui.panelFieldFactory.pattern();
$.ui.panelField.password.prototype.build = function() {
var result = this.constructor.prototype.build.call(this);
if (this.retypeContainer) result.push(this.retypeContainer);
return result;
};
$.ui.panelField.password.prototype.buildWrittenField = function() {
var self = this;
this.field = $('<input type="password"/>');
this.field.change(function() {
self.flag_change = true;
})
this.fieldContainer.append(this.field);
this.retypeContainer = $(this.o.mainContainer);
this.retypelabelContainer = $(this.o.labelContainer).addClass('c1').text('Retype:*');
this.retypefieldContainer = $(this.o.fieldContainer);
this.retypeContainer.append(this.retypelabelContainer);
this.retypeContainer.append(this.retypefieldContainer);
this.field2 = $('<input type="password"/>');
this.retypefieldContainer.append(this.field2);
var generationButton = $('<a href="javascript://">Generate</a>');
$(generationButton).button({
class_button: this.o.class_generationButton,
handlerClickActive: function() {
var randomPassword = GppUtility.generate('password');
self.setValue(randomPassword);
self.field.trigger('keydown');
self.flag_change = true;
}
});
this.fieldContainer.append(generationButton);
};
$.ui.panelField.password.prototype.setValueWrittenField = function(value) {
this.flag_change = false;
this.field.val(value);
this.field2.val(value);
};
$.ui.panelField.password.prototype.getValueWrittenField = function() {
return (this.flag_change) ? this.getRealValueWrittenField() : '';
};
$.ui.panelField.password.prototype.getRealValueWrittenField = function() {
return  this.field.val();
};
$.ui.panelField.password.prototype.isValid = function() {
return gppValidation.check(this.fieldData.id, this.field.val(), this.field2.val());
};
$.ui.panelField.password.prototype.toggleMarkError = function(isError) {
if ( isError && this.field){
this.field.addClass('input-error');
this.field2.addClass('input-error');
var self = this;
this.field.one('keydown', function(e){
self.parent.hideErrorMessage();
self.toggleMarkError(false);
});
this.field2.one('keydown', function() {
self.field.trigger('keydown');
})
this.field[0].focus();
} else if (this.field){
this.field.removeClass('input-error');
this.field2.removeClass('input-error');
this.field.unbind('keydown');
this.field2.unbind('keydown');
}
}
$.ui.panelField.date = function(fieldData, options, parent) {
this.init(fieldData, options, parent);
};
$.ui.panelField.date.prototype = new $.ui.panelFieldFactory.pattern();
$.ui.panelField.date.prototype.buildWrittenField = function() {
var d = new controller_date();
var minDate = new Date (d.getFullYear(), d.getMonth()-1, d.getDate()-1, d.getHours(), d.getMinutes());
this.field = $('<input class="datepicker" maxlength="128" type="text" />').calendar({
minDate: minDate,
yearRange: '-5:+5'
});
this.field.val(convertDate(d, USER_DATE_FORMAT));
this.fieldContainer.append(this.field);
if (this.fieldData.id.toLowerCase() == 'start_date') {
var self = this;
this.field.bind('change', function() {
if (self.parent.o.typeWindow.toLowerCase() == 'new' && init==true) {
var d = new Date(self.field.val());
d.setHours(d.getHours()+1);
init=false;
self.parent.fieldsList['end_date'].field.val(convertDate(d, USER_DATE_FORMAT));
}
});
}
};
$.ui.panelField.date.prototype.setValueWrittenField = function(value) {
if (value == '') {
this.field.val('');
return;
}
var d = new Date(value);
this.field.val(convertDate(d, USER_DATE_FORMAT));
};
$.ui.panelField.date.prototype.setValueReadOnlyField = function(value) {
this.fieldContainer.text(convertDate(value, USER_DATE_FORMAT));
}
$.ui.panelField.date.prototype.getValueWrittenField = function() {
return convertDate(this.field.val(), '', 'xml');
};
$.ui.panelField.date.prototype.setDateValue = function() {
if (this.field) {
var d = new controller_date();
var cd = new Date(d.getFullYear(), d.getMonth()-1, d.getDate(), d.getHours(), d.getMinutes());
if (this.parent.o.typeWindow.toLowerCase() == 'new') {
if (this.fieldData.id.toLowerCase() == 'end_date') {
cd = new Date(d.getFullYear(), d.getMonth()-1, d.getDate(), d.getHours()+8, d.getMinutes());
}
}
this.field.val(convertDate(cd, USER_DATE_FORMAT));
}
};
$.ui.panelField.date.prototype.toggleMarkError = function(isError) {
if ( isError) {
this.field.addClass('input-error');
this.parent.fieldsList['end_date'].field.addClass('input-error');
var self = this;
this.field.one('click', function(e){
self.parent.hideErrorMessage();
self.toggleMarkError(false);
});
this.parent.fieldsList['end_date'].field.one('click', function(e){
self.parent.hideErrorMessage();
self.toggleMarkError(false);
});
} else if (this.field){
this.field.removeClass('input-error');
if (this.parent.fieldsList['end_date'])
this.parent.fieldsList['end_date'].field.removeClass('input-error');
this.field.unbind('click');
if (this.parent.fieldsList['end_date'])
this.parent.fieldsList['end_date'].field.unbind('click');
}
return true;
};
$.ui.panelField.date.prototype.isValid = function () {
var end_date = this.parent.fieldsList['end_date'] && this.parent.fieldsList['end_date'].getValue();
if (!end_date) {
if (this.parent.o.typeWindow.toLowerCase() == 'new')
end_date = "";
else
end_date = this.parent.guestObjData['end_date'];
}
return gppValidation.check(this.fieldData.id, this.getValue(), end_date);
};
$.ui.panelField.radio2 = function(fieldData, options, parent) {
this.init(fieldData, options, parent);
};
$.ui.panelField.radio2.prototype = new $.ui.panelFieldFactory.pattern();
$.ui.panelField.radio2.prototype.buildWrittenField = function() {
this.field1 = $('<input type="radio" name="radion2"/>').addClass(this.o.class_radio_button);
this.field2 = $('<input type="radio" name="radion2"/>').addClass(this.o.class_radio_button);
this.span1 = $('<span>' + this.fieldData.displayStr1 + '</span>').addClass(this.o.class_radio_text);
this.span2 = $('<span>' + this.fieldData.displayStr2 + '</span>').addClass(this.o.class_radio_text);
this.fieldContainer.append(this.span1).append(this.field1);
this.fieldContainer.append(this.span2).append(this.field2);
};
$.ui.panelField.radio2.prototype.setValueWrittenField = function(value) {
value==this.o.radio_enabled ? this.field1.check() : this.field2.check();
};
$.ui.panelField.radio2.prototype.getValueWrittenField = function() {
if (this.field1[0].checked) return this.o.radio_enabled;
else return this.o.radio_disabled;
};
$.ui.panelField.radio2.prototype.clear = function() {
}
$.ui.panelField.radio2.prototype.toggleMarkError = function() {
return true;
}
})(jQuery);
