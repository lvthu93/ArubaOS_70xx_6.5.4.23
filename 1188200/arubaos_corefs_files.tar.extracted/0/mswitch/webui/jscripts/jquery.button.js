;(function ($) {
$.ui = $.ui || {};
$.fn.button = function(options) {
return this.each(function() {
new $.ui.button(this, options || {});
});
};
$.ui.button = function(element, options) {
this.o = $.extend({}, $.ui.button.defaults, options);
this.$element = $(element);
this.state = this.o.init_state;
element.button = this;
this.init();
};
$.ui.button.defaults = {
class_button: 'button',
class_active: 'button-active',
class_pressed: 'button-pressed',
class_disabled: 'button-disabled',
init_state: 'active',
handlerClickActive: null,
handlerClickPressed: null
};
$.extend($.ui.button.prototype, {
init: function(){
this.$element.addClass(this.o.class_button);
switch (this.o.init_state) {
case ('pressed'):
this.setState('pressed')
break;
case ('disabled'):
this.setState('disabled')
break;
default:
this.setState('active');
}
var self = this;
this.$element.click(function() {
self.processClick();
})
},
setState: function (newState) {
this.state = newState;
var states = ['active', 'pressed', 'disabled'];
for (var i = 0; i < states.length; i++) {
if (newState == states[i]) {
this.$element.addClass(this.o['class_' + states[i]]);
} else {
this.$element.removeClass(this.o['class_' + states[i]]);
}
}
},
processClick: function() {
if (this.state == 'disabled') return;
if (this.state == 'pressed') {
if (!this.o.handlerClickPressed){
this.setState('active');
} else if (this.o.handlerClickPressed()){
this.setState('active');
}
} else {
if (!this.o.handlerClickActive) {
this.setState('pressed');
} else if (this.o.handlerClickActive()){
this.setState('pressed');
}
}
}
});
})(jQuery);
