;(function ($) {
$.ui = $.ui || {};
$.fn.gppGrid = function(options) {
return this.each(function() {
new $.ui.gppGrid(this, options || {});
});
};
$.ui.gppGrid = function(element, options) {
this.o = $.extend({}, $.ui.gppGrid.defaults, options);
this.element = element;
element.gppGrid = this;
this.init();
};
$.ui.gppGrid.defaults = {
class_selected: "selected-row",
selectKey: 'guest_username',
dateConversionNodes: ['start_date', 'end_date', 'creation_date'],
handlerSelectRow: null,
handlerDeselectRow: null
};
$.extend($.ui.gppGrid.prototype, {
init: function(init) {
var self = this, o = this.options;
},
getOptions: function (options) {
var settings = {
label_node: 'label',
col_node: 'col',
detail_node: 'detail',
fieldsList_node: 'fieldsList',
tr_element: 'tr',
td_element: 'td',
tbody: 'tbody',
thead: 'thead',
tfoot: 'tfoot',
class_thead: 'thead',
class_pattern: 'pattern',
class_footer_pattern: 'tfoot_pattern',
class_selected_row: 'selected-row',
class_right_separate: 'right-separate',
class_bottom_separate: 'bottom-separate',
class_icon: 'icon_td',
class_icon_enabled: 'icon_enabled',
class_icon_disabled: 'icon_disabled',
class_disabled_row : 'row_disabled',
prefix_thead_td: 'c',
prefix_td: 'sc',
xml_status_field: 'guest_status',
xml_status_enabled: 'Yes',
event_click: 'click'
};
return settings = jQuery.extend(settings, options);
},
refresh: function (data, options) {
var settings = this.getOptions (options);
var selectedKeyValue  = this.getSelectedRowKeyValue();
var guestData = data['data'];
$(this.element).find(settings.tbody).find(settings.tr_element).not('.'+settings.class_pattern).remove();
for (var guest_index = 0; guest_index < guestData.length; guest_index++ ){
var $tr = $(this.element).find(settings.tr_element+'.'+settings.class_pattern).clone().removeClass(settings.class_pattern);
for(var node_name in guestData[guest_index])
{
if ($.inArray(node_name, this.o.dateConversionNodes) >= 0) {
$tr.find('.'+node_name).text(convertDate(guestData[guest_index][node_name], USER_DATE_FORMAT));
} else {
$tr.find('.'+node_name).text(guestData[guest_index][node_name]);
}
if (node_name==settings.xml_status_field) {
guestData[guest_index][node_name]==settings.xml_status_enabled ? $tr.find('.'+settings.class_icon).addClass(settings.class_icon_enabled) : $tr.addClass(settings.class_disabled_row).find('.'+settings.class_icon).addClass(settings.class_icon_disabled);
}
}
$(this.element).append($tr);
}
this.addPager(data, options);
this.selectRow(this.o.selectKey, selectedKeyValue) ? this.o.handlerSelectRow() : this.o.handlerDeselectRow();
},
construct: function (data, panels, options) {
var settings = this.getOptions (options);
var thead = document.createElement(settings.thead);
var tfoot = document.createElement(settings.tfoot);
var tr = document.createElement(settings.tr_element);
var tr_pattern = $(tr).clone();
var tr_footer_pattern = $(tr).clone();
$(tr_footer_pattern).addClass(settings.class_footer_pattern);
$(tfoot).append(tr_footer_pattern);
$(tr).addClass(settings.class_thead);
$(tr).addClass("datatableplaintr");
$(tr).css({"background-color":"#EEEEEE"});
var tr_cat_header = $(tr).clone();
$(tr_pattern).addClass(settings.class_pattern);
$(thead).append(tr_cat_header);
$(thead).append(tr);
$(this.element).append(thead).append(tr_pattern).append(tfoot);
if (typeof(data[settings.xml_status_field]['id'])!='undefined') {
var icon_td = document.createElement(settings.td_element);
$(icon_td).addClass(settings.class_icon);
var icon_td_head_second = $(icon_td).clone().addClass(settings.class_right_separate);
var icon_td_head_first = $(icon_td_head_second).clone().addClass(settings.class_bottom_separate);
$(tr_pattern).append(icon_td);
$(tr_cat_header).append(icon_td_head_first);
$(tr).append(icon_td_head_second);
}
var i=0;
for (panel_name in panels) {
var panel_col = panels[panel_name][settings.detail_node];
if (typeof(panel_col)!='undefined' &&panel_col.substr(3,1)=='1') {
var panel_label = panels[panel_name][settings.label_node];
var td_cat_header = document.createElement(settings.td_element);
$(td_cat_header).text(panel_label);
for (field_num in panels[panel_name][settings.fieldsList_node]) {
var field_name = panels[panel_name][settings.fieldsList_node][field_num];
var col = data[field_name][settings.col_node];
var label = data[field_name][settings.label_node];
if(typeof(col) != 'undefined' && col.substr(3,1) == '1'){
i++;
var td = document.createElement(settings.td_element);
var td_pattern = $(td).clone();
$(td).addClass(settings.class_right_separate).addClass(settings.prefix_thead_td+i).text(label);
$(tr).append(td);
$(td_pattern).addClass(settings.prefix_td+i).addClass(field_name);
$(tr_pattern).append(td_pattern);
}
}
if (i>0) {
$(td_cat_header).attr('colSpan',i).addClass(settings.class_right_separate).addClass(settings.class_bottom_separate);
$(tr_cat_header).append(td_cat_header);
}
i=0;
}
}
this.rowSelection(options);
$(this.element).show();
},
rowSelection: function (options) {
var self = this;
var settings = this.getOptions (options);
$(this.element).unbind(settings.event_click).bind(settings.event_click, function(e) {
var $target = $(e.target);
if ($target.parent().parent().is(settings.tbody)) {
if ($target.parent().is('.' + settings.class_selected_row)) {
$target.parent().removeClass(settings.class_selected_row);
self.o.handlerDeselectRow();
} else {
$(this.element).find(settings.tr_element + '.' + settings.class_selected_row).removeClass(settings.class_selected_row);
$target.parent(settings.tr_element).addClass(settings.class_selected_row);
self.o.handlerSelectRow();
}
}
});
},
addPager: function (data, options) {
var settings = this.getOptions (options);
$(this.element).find(settings.tfoot).find(settings.tr_element).find(settings.td_element).remove();
if (GppPage.CONST.pagerTreshold >= data['totalGuest']) return;
this.firstPage =  function () {
if ($(this).is('.tfirst')) {
self.updateTable();
}
}
this.prevPage =  function () {
if ($(this).is('.tprev')) {
self.updateTable(start - GppPage.CONST.pagerTreshold < 0 ? 0 : start - GppPage.CONST.pagerTreshold);
}
}
this.nextPage =  function () {
if ($(this).is('.tnext')) {
self.updateTable(end);
}
}
this.lastPage =  function () {
if ($(this).is('.tlast')) {
self.updateTable(totalGuest - GppPage.CONST.pagerTreshold);
}
}
this.updateTable =  function (startRow) {
if (typeof(startRow)!='undefined') var data = DataManager.Guest.updateData(startRow)
else var data = DataManager.Guest.updateData();
GppPage.maintable.gppGrid.refresh(DataManager.Guest);
}
var self = this;
var TdNum = $(this.element).find('.' + settings.class_pattern).find('td').length;
var td = document.createElement(settings.td_element);
var totalGuest = parseInt(data['totalGuest']);
var start = parseInt(data['startGuest']);
if ((start + GppPage.CONST.pagerTreshold) > totalGuest) var end = totalGuest;
else var end = parseInt(start) + parseInt(GppPage.CONST.pagerTreshold);
var a = document.createElement('a');
var tgrey;
start > 0 ? tgrey = '' : tgrey = '-grey';
var first = $(a).clone().addClass('tfirst' + tgrey).bind(settings.event_click, self.firstPage);
var prev =$(a).clone().addClass('tprev' + tgrey).bind(settings.event_click, self.prevPage);
end < totalGuest ? tgrey = '' : tgrey = '-grey';
var next = $(a).clone().addClass('tnext' + tgrey).bind(settings.event_click, self.nextPage);
var last =  $(a).clone().addClass('tlast'+ tgrey).bind(settings.event_click, self.lastPage);
var pager_span = document.createElement('span');
var pager = (start+1) + ' - ' + (end) + ' of ' + totalGuest;
$(pager_span).addClass('pager_span').append(pager);
$(td).attr('colSpan', TdNum).append(first).append(prev).append(pager_span).append(next).append(last);
$(this.element).find(settings.tfoot).find(settings.tr_element).append(td);
},
selectRow: function (key, value) {
var self = this;
var result = false;
if (typeof(key)!='undefined' && typeof(value)!='undefined') {
var keyTds = $(this.element).find('td.' + key);
$.each(keyTds, function(){
if ($(this).text() == value) {
$(this).parent('tr').addClass(self.o.class_selected);
result = true;
}
});
}
return result;
},
getSelectedRow: function () {
var result = $(this.element).find('tr.' + this.o.class_selected);
return result.length ? result : null;
},
getSelectedRowIndex: function () {
var selectedRow = this.getSelectedRow();
return selectedRow ? selectedRow[0].sectionRowIndex - 1 : null;
},
getSelectedRowKeyValue: function () {
var selectedRow = this.getSelectedRow();
return selectedRow ? $(selectedRow[0]).find('.'+this.o.selectKey).text() :  null;
}
})
})(jQuery);
