(function($) {
$.widget("ui.popUpComponent", {
_init: function() {
$.ui.popUpComponent.activePopUp = this;
this.$element = this.$e  =  this.element;
this.defaultController = $.extend({}, $.ui.popUpComponent.defaultController);
this.o = this.options;
this._createPopUp();
this._initView();
this._initButtons();
$('.popUp_Wrapper').remove();
this.$wrapper = $('<div class="popUp_Wrapper"/>');
this._initHandler();
this.$wrapper.catchClick({cancelBubble: true});
this.$wrapper.append(this.$container);
var display_panel_id = document.getElementById('mainpanel');
if(display_panel_id == null) {
if(document.getElementById('c-body'))
display_panel_id = $('#c-body');
else
display_panel_id = $('body');
}
else
display_panel_id = $('#mainpanel');
display_panel_id.append(this.$wrapper);
this._initController();
this._fixVerticalPosition();
this._setThePositionOfPopup();
$('.popUp_body').find('input[type=text]:visible:first').focus();
$('.popUp_body').find('input[type=text]:visible:first').select();
var offset = this.$e.offset()
var elementHeight = (this.$e.hasClass('buttonPE'))?this.$e[0].offsetHeight:0;
var offHeight =  offset.top - display_panel_id.offset().top;
var popupHeight = ($('.popUp_Wrapper').height());
var totHeight =  elementHeight + offHeight + popupHeight;
if(totHeight > display_panel_id.height()){
var heightDiff = totHeight - display_panel_id.height();
if($('.popUp_Wrapper').offset()){
var poptop1 =  elementHeight + offset.top - 10  - $('.popUp_Wrapper').offset().top;
var poptop  = poptop1-heightDiff;
$('.popUp_container').css('top', poptop);
}
display_panel_id.css({'overflow-y': 'hidden'});
}else{
if($('.popUp_Wrapper').offset()){
var poptop  =  elementHeight + offset.top - $('.popUp_Wrapper').offset().top;
$('.popUp_container').css('top', poptop);
}
display_panel_id.css({'overflow-y': 'hidden'});
}
},
_createPopUp: function() {
this.$container = $('<div/>').addClass(this.o.class_container);
this.startInnerWidth = this.$container.innerWidth()
if (this.o.width) {
this.setWidth(this.o.width);
}
this.$body = $('<div />').addClass(this.o.class_body);
this.$footer = $('<div />').addClass(this.o.class_footer);
this.$errormsg = $('<div />').addClass(this.o.class_errormsg);
if (this.o.errormsg_id) this.$errormsg.attr('id', this.o.errormsg_id);
this.$button = $('<div />').addClass(this.o.class_button);
this.$footer.append(this.$errormsg);
this.$footer.append(this.$button);
this.$container.append(this.$body);
this.$container.append(this.$footer);
},
_initView: function() {
this.$body.append($(this.o.view).children().clone());
},
_initController: function() {
var controller = $.extend({}, this.defaultController, this.o.controller);
Interface.ensureImplements(controller, $.ui.popUpComponent.controllerInterface);
$.extend(this, controller);
this._constructorController();
},
_initButtons: function() {
this.addButton('Cancel');
this.addButton('OK', 'Ok');
},
_initHandler: function() {
var self = this;
if (this.o.useClickAway) {
this.$container.clickAway();
this.$container.bind('clickAway', function(){
self.o.countIgnoreClickAway == 0 ? self.close() : self.o.countIgnoreClickAway --;
})
}
if (this.o.modal) {
this.$wrapper.addClass(this.o.class_modal);
this.$container.cancelEventBubble();
this.$wrapper.cancelEventBubble();
this.$wrapper.bind('click', function(){
self.$container.addClass(self.o.class_blink);
setTimeout(function() { self.$container.removeClass(self.o.class_blink) }, self.o.blinkTime)
})
}
this.$container.bind('remove', function() {
self._destructor();
})
},
_setPositionPopUp: function() {
var offset = this.$e.offset();
var left = offset.left;
var top = offset.top;
switch (this.o.align) {
case 'center':
left += Math.ceil(( this.$e.width() - this.o.width )/2);
break;
case 'right':
left += this.$e.width();
break;
default:
break;
}
left += this.o.shiftLeft;
top += this.o.shiftTop;
if (left < 0) left = 0;
if (top < 0) top = 0;
var windowWidth = $(window).width();
if ((left + this.o.width) >= windowWidth) {
var shift = 4;
left -=  (left + this.o.width) - windowWidth + shift;
}
this.$container
.css('left', left)
.css('top', top)
},
_fixVerticalPosition: function() {
var offset = this.$e.offset();
var left = offset.left;
var top = offset.top;
var elementHeight = (this.$e.hasClass('buttonPE'))?this.$e[0].offsetHeight:0;
if (document.getElementById('mainpanel')){
var dataPanel = $('#mainpanel');
}else if(document.getElementById('c-body')){
var dataPanel = $('#c-body');
}else{
var dataPanel = $('body');
}
$(".popUp_button > .buttonPE , .popUp_container .radio").click(function(e) {
var display_panel_id = document.getElementById('mainpanel');
var offHeight =  offset.top - dataPanel.offset().top;
var popupHeight = ($('.popUp_Wrapper').height());
var totHeight =  elementHeight + offHeight + popupHeight;
if(totHeight > dataPanel.height()){
var heightDiff = totHeight - dataPanel.height();
if($('.popUp_Wrapper').offset()){
var poptop1 =  elementHeight + offset.top - 10  - $('.popUp_Wrapper').offset().top;
var poptop  = poptop1-heightDiff;
}
}else{
if($('.popUp_Wrapper').offset()){
var poptop  =  elementHeight + offset.top - $('.popUp_Wrapper').offset().top;
}
}
if(poptop!="")
$('.popUp_container').css('top', poptop);
if($('.popUp_Wrapper').offset()){
if(display_panel_id != null){
display_panel_id = dataPanel;
display_panel_id.css({'overflow-y': 'hidden'});
}
}
});
var offHeight =  offset.top - dataPanel.offset().top;
var popupHeight = $(this.$container[0].parentElement).height();
var totHeight =  elementHeight +  elementHeight + offHeight + popupHeight;
var poptop =  elementHeight + offset.top - this.$container.offset().top;
if(this.$e[0].className.indexOf('buttonPE') != -1) {
var className = this.$e[0].className.replace("active", "pressed");
this.$e[0].className = className;
}
var clickElementLeftWidth = this.$e.width();
var popupWidth = this.$container.outerWidth();
if(popupWidth < clickElementLeftWidth){
if ($.browser.msie) {
this.$container.width(clickElementLeftWidth);
}else{
this.$container.width(clickElementLeftWidth-20);
}
}
this.$container
.css('top', poptop)
},
_setThePositionOfPopup: function()
{
var display_panel_id = document.getElementById('mainpanel');
if(display_panel_id == null) {
if(document.getElementById('c-body'))
display_panel_id = $('#c-body');
else
display_panel_id = $('body');
}
else
display_panel_id = $('#mainpanel');
display_panel_id.append(this.$wrapper);
var offset = this.$e.offset();
var clickElementLeftWidth = this.$e.width();
var popupWidth = this.$container.outerWidth();
var match = /buttonPE/.test(this.$e.attr('class'));
if(match || this.$e.attr('class') == ''){
var left = offset.left - this.$container.offset().left;
this.$container.css('left', left);
}
else if(document.getElementById('table_rules') && $(".t_container").offset().left <=0){
var left_Position_popup_container = $("#table_rules").offset().left;
var width_popup_container = $("#table_rules").width();
var right_position_popup_container = (left_Position_popup_container + width_popup_container) - 17;
var width_popup = this.$container.outerWidth();
var left_position_click_component = this.$e.position().left;
if((left_position_click_component + width_popup) > right_position_popup_container){
var left = (right_position_popup_container - width_popup)-($("#mainpanel").offset().left);
this.$container.css('left', left);
}
else if(left_Position_popup_container == (left_position_click_component-1)){
left = left_Position_popup_container - $("#mainpanel").offset().left;
this.$container.css('left', left);
}
else{
var diff = popupWidth - clickElementLeftWidth;
var left = this.$e.position().left - (diff/2) - $("#mainpanel").offset().left;
this.$container.css('left', left+1);
}
}
else
{
var left_Position_popup_container = $(".t_container").offset().left;
var width_Mainpanel = $(".t_container").width();
var right_position_Mainpanel =  (left_Position_popup_container + width_Mainpanel) - $(".scroll_cell").width();
var left_position_click_component = this.$e.position().left;
var width_popup = this.$container.outerWidth();
var right_position_popup = left_position_click_component + width_popup;
var left = 0;
this.$container.css('left', left);
if(left_Position_popup_container == (left_position_click_component-1)){
var left = left_Position_popup_container - $("#mainpanel").offset().left;
this.$container.css('left', left);
}
else{
var diff = popupWidth - clickElementLeftWidth;
var left = this.$e.position().left - (diff/2) - $("#mainpanel").offset().left;
this.$container.css('left', left);
}
}
if(document.URL.match('monitoring.html')){
if(document.getElementById('table_rules')){
var width_popup = this.$container.outerWidth();
var left_position_click_component = this.$e.position().left;
this.$container.css('left', left_position_click_component-11);
var popuprightPos = this.$container.offset().left + this.$container.outerWidth();
var left_Position_popup_container = $("#table_rules").offset().left;
var width_popup_container = $("#table_rules").width();
var right_position_popup_container = (left_Position_popup_container + width_popup_container) - 17;
if(popuprightPos > right_position_popup_container){
var diff = popuprightPos - right_position_popup_container;
this.$container.css('left', left_position_click_component - diff - 11);
}
}
}
},
_destructor: function() {
this.destroy();
},
setWidth: function(width) {
this.o.width = width
if ($.browser.mozilla) {
width = width - this.startInnerWidth;
}
this.$container.width(width);
},
addButton: function(name, id) {
var id = id || name;
var $button = $('<div>'+ name + '</div>').button();
var self = this;
$button[0].button.addHandler('buttonPopUp','active', function() {
self['action' + id]()
if (self.o.handler[id]) {
self.o.handler[id](self);
}
} );
this.$button.append($button);
},
close: function() {
if(this.$e[0].className.indexOf('buttonPE') != -1) {
var className = this.$e[0].className.replace("pressed", "active");
this.$e[0].className = className;
}
if (this.o.handlerClose) {
this.o.handlerClose();
}
this.$container.remove();
this.$wrapper.remove();
var display_panel_id = document.getElementById('mainpanel');
if(display_panel_id != null){
display_panel_id = $('#mainpanel');
display_panel_id.css({'overflow-y': 'auto'});
}
}
});
$.ui.popUpComponent.getter = "getData ";
$.ui.popUpComponent.controllerInterface = new Interface('popUpController', [
'_constructorController',
'actionOk',
'actionCancel'
]);
$.ui.popUpComponent.defaultController = {
actionCancel: function() {
this.close();
}
}
$.ui.popUpComponent.defaults = {
controller           : null,
view                 : null,
useClickAway         : true,
modal                : false,
countIgnoreClickAway : 1,
blinkTime            : 100,
processEsq           : true,
width                : '200',
align                : 'left',
shiftLeft            : 0,
shiftTop             : 0,
handler              : {},
handlerClose         : null,
callback             : null,
errormsg_id          : null,
class_container      : 'popUp_container',
class_body           : 'popUp_body',
class_footer         : 'popUp_footer',
class_errormsg       : 'popUp_errormsg',
class_button         : 'popUp_button',
class_blink          : 'popUp_blink',
class_modal          : 'popUp_modal'
};
$.ui.popUpComponent.activePopUp = null;
$(document).keypress(function(e) {
if (e.keyCode == 27) {
if ($.ui.popUpComponent.activePopUp && $.ui.popUpComponent.activePopUp.o.processEsq) {
$.ui.popUpComponent.activePopUp.close();
}
}
});
$.fn.cancelEventBubble = function (options) {
return this.each(function() {
$(this).click(function(oEvent){
if(oEvent && oEvent.stopPropagation)
oEvent.stopPropagation();
else
window.event.cancelBubble = true;
});
});
};
})(jQuery);
