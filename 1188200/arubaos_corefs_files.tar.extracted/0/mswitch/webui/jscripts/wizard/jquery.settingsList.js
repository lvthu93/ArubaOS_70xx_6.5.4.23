(function ($) {
$.ui = $.ui || {};
$.fn.settingsList = function(options) {
return this.each(function() {
new $.ui.settingsList(this, options || {});
});
};
$.ui.settingsList = function(element, options) {
this.o = $.extend({}, $.ui.settingsList.defaults, options);
this.$element = $(element);
element.settingsList = this;
this.init();
};
$.ui.settingsList.defaults = {
css_class: {
component: "settings_list",
item: "settings_list_item",
label: "settings_list_label_wrapper",
control: "settings_list_control_wrapper",
checkbox: "settings_list_item_switch"
},
selectors: {
name:  null,
level: null,
rel:   null
},
width: 300,
height: 118,
label_padding: 48,
items: []
}
$.extend($.ui.settingsList.prototype, {
init: function(){
var $e = this.$element;
$e.addClass(this.o.css_class.component);
$e.width(this.o.width).height(this.o.height);
this.addItems(this.o.items);
},
addItems: function (items) {
var self = this;
this.o.items = items;
var itms = this.o.items;
for(var i in itms) {
var item = items[i];
var $e = this.$element;
var nameSel = this.o.selectors.name || this._selMock;
var relSel = this.o.selectors.rel || this._selMock;
if (nameSel(item) == '')
continue;
$e.append('<div class = "' + this.o.css_class.item + '" />');
var $item = $e.find('.' + this.o.css_class.item + ':last');
$item.attr('rel', relSel(item));
$item.append('<div class="' + this.o.css_class.control + '">' +
'<input type="checkbox" class="' + this.o.css_class.checkbox + '"/></div>' +
'<div class="' + this.o.css_class.label + '"></div><div style="clear:both;" />');
$item.find('.' + this.o.css_class.label).width(this.o.width - this.o.label_padding);
$item.find('.' + this.o.css_class.label).text(nameSel(item));
$item.data('item', item);
}
$e.find('input[type="checkbox"]').click(function () {
$i = $(this).parents('.' + self.o.css_class.item);
(this.checked) ? $i.addClass('on') : $i.removeClass('on');
$i.clickMadeChange();
});
},
setLevel: function (level) {
var self = this;
this.$element.find('.' + self.o.css_class.item).each(function(i, el) {
var $item = $(el);
var item  = $item.data('item');
var levelSel = self.o.selectors.level;
var on = levelSel(item) > 0 && levelSel(item) <= level;
if (on) $item.addClass('on');
else $item.removeClass('on');
var $cb = $item.find('input.' + self.o.css_class.checkbox);
$cb[0].checked = on;
$cb.change();
});
},
_selMock: function(item) {
return item.toString();
}
});
})(jQuery);
