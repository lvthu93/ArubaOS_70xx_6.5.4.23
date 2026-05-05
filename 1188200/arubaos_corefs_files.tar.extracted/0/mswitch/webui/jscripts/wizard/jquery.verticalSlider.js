(function ($) {
$.ui = $.ui || {};
$.fn.verticalSlider = function(options) {
return this.each(function() {
new $.ui.verticalSlider(this, options || {});
});
};
$.ui.verticalSlider = function(element, options) {
this.o = $.extend({}, $.ui.verticalSlider.defaults, options);
this.$element = $(element);
element.verticalSlider = this;
this.init();
};
$.ui.verticalSlider.defaults = {
css_class: {
component: "vertical_slider",
cap_top: "vertical_slider_cap_top",
cap_bottom: "vertical_slider_cap_bottom",
body: "vertical_slider_body",
disable_mask: "vertical_slider_disable_mask",
item: "vertical_slider_item"
},
width: 200,
line_height: 25,
items: []
}
$.extend($.ui.verticalSlider.prototype, {
init: function(){
var $e = this.$element;
$e.addClass(this.o.css_class.component);
$e.append('<div class = "' + this.o.css_class.disable_mask + '" style="display:none;" />');
$e.append('<div class = "' + this.o.css_class.cap_top + '" />');
$e.append('<div class = "' + this.o.css_class.body + '" />');
$e.append('<div class = "' + this.o.css_class.cap_bottom + '" />');
this.$disable_mask = $e.find('.' + this.o.css_class.disable_mask);
this.$body         = $e.find('.' + this.o.css_class.body);
this.addItems(this.o.items);
},
addItems: function (items) {
var self = this;
this.o.items = items;
var itms = this.o.items;
var cnt = itms.length;
var w = this.o.width;
var h = this.o.line_height * cnt + 18;
this.$element.width(w).height(h);
this.$disable_mask.width(w).height(h);
this.$body.height(this.o.line_height * cnt + 10);
var item_empty = {};
var item_defs = {
caption: '',
selected: false,
action: function() {}
}
for(var i in itms) {
var item = $.extend(item_empty, item_defs, items[i]);
this.$body.append('<div class = "' + this.o.css_class.item + '" />');
var $item = this.$body.find('.' + this.o.css_class.item + ':last')
$item.height(this.o.line_height);
$item._selectItem = function() {
var $this = $(this);
$this.parent().find('.' + self.o.css_class.item + '.active').removeClass('active');
$this.addClass('active');
$this.data('item').action($this);
}
$item.text(item.caption);
$item.click($item._selectItem);
$item.clickMadeChange();
if (typeof item.selected != 'undefined' && item.selected == true)
$item.addClass('active');
this.o.items[i].$item = $item;
$item.data('item', this.o.items[i]);
}
}
});
})(jQuery);
