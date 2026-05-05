;(function ($) {
$.ui = $.ui || {};
$.fn.warning = function(options) {
return this.each(function() {
new $.ui.warning(this, options || {});
});
};
$.ui.warning = function(element, options) {
this.o = $.extend({}, $.ui.warning.defaults, options);
this.$element = $(element);
element.warning = this;
this.init();
};
$.ui.warning.defaults = {
class_element: 'warning',
class_header: 'warning-header',
class_text: 'warning-text',
class_button_container: 'warning-button-container',
class_button: 'b-warning',
class_button_OK: 'b-warning-ok',
header_icon: '/images/gpp_warning-icon.gif',
header_text: 'Warning',
callbackOK: function() {return true;},
callbackCancel: function() {return false;}
};
$.extend($.ui.warning.prototype, {
init: function(){
this.build();
},
build: function() {
this.$element.addClass(this.o.class_element);
this.$header = this.buildContainer(this.o.class_header);
this.$headerIcon = $('<img src="' + this.o.header_icon + '" />');
this.$header.append(this.$headerIcon);
this.$headerText = $('<span></span>').text(this.o.header_text);;
this.$header.append(this.$headerText);
this.$element.append(this.$header);
this.$text = this.buildContainer(this.o.class_text);
this.$element.append(this.$text);
this.$buttonContainer = this.buildContainer(this.o.class_button_container);
var self = this;
this.$buttonOK = this.buildButton('Ok', this.o.class_button_OK);
this.$buttonOK.click(function() {
self.processOK();
})
this.$buttonContainer.append(this.$buttonOK);
this.$buttonCancel = this.buildButton('Cancel');
this.$buttonCancel.click(function() {
self.processCancel();
})
this.$buttonContainer.append(this.$buttonCancel);
this.$element.append(this.$buttonContainer);
},
buildContainer: function(className) {
var container = $('<div></div>');
if (className) container.addClass(className)
return container;
},
buildButton: function(text, className) {
var button = $( '<a href="javascript://" class="'+ this.o.class_button + '">' + text + '</a>' );
if (className) button.addClass(className);
return button;
},
processOK: function() {
$.unblockUI();
this.o.callbackOK(true);
},
processCancel: function() {
$.unblockUI();
this.o.callbackCancel(false);
},
show: function(text, callbackOK, callbackCancel) {
if (callbackOK) {
this.o.callbackOK = callbackOK;
} else {
this.o.callbackOK = function() {return true};
}
if (callbackCancel) {
this.$buttonCancel.show();
this.o.callbackCancel = callbackCancel;
} else {
this.$buttonCancel.hide();
}
this.setText(text);
$.blockUI({ message: this.$element, css: {
border    : '0',
cursor    : 'default',
textAlign : 'left',
width     : '280px'
}
});
},
setText: function(text) {
this.$text.html(text);
}
});
})(jQuery);
