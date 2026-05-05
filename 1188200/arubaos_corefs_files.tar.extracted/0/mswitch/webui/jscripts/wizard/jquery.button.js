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
this.handlersHash = [];
element.button = this;
this.init();
};
$.ui.button.defaults = {
class_button    : 'buttonPE',
class_active    : 'buttonPE-active',
class_pressed   : 'buttonPE-pressed',
class_disabled  : 'buttonPE-disabled',
class_highlight : 'buttonPE-highlight',
init_state      : 'active'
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
this.$element.hover(
function() {
if (self.state == 'active') {
$(this).addClass(self.o.class_highlight);
}
},
function( ){
$(this).removeClass(self.o.class_highlight);
}
);
this.$element.mousedown(function() {
if (self.state == 'active') {
$(this).addClass(self.o.class_pressed);
$(this).removeClass(self.o.class_highlight);
}
})
this.$element.mouseup(function() {
if (self.state == 'active') {
$(this).removeClass(self.o.class_pressed);
}
})
},
addHandler: function (tag, state, handler) {
var tmp = [];
tmp['tag'] = tag;
tmp['state'] = state;
tmp['handler'] = handler;
this.handlersHash.push(tmp);
},
clickHandler: function (handler) {
this.addHandler('commonHandler', 'active', handler)
},
removeHandler: function (tag) {
var len = this.handlersHash.length;
for (var k = 0; k < len; k++) {
for (var i in this.handlersHash) {
if (this.handlersHash[i]['tag'] == tag) {
this.handlersHash.splice(i,1);
}
}
}
},
runHandler: function(state) {
var result = false;
$.each(this.handlersHash, function() {
if (this['state'] == state) {
result = true ? this['handler']() : false;
}
})
return result;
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
if (this.runHandler('pressed')){
this.setState('active');
}
} else if (this.state == 'active') {
if (this.runHandler('active')){
this.setState('pressed');
}
}
}
});
})(jQuery);
