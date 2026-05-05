(function($) {
$.widget("ui.tablePlugin", {
_init: function() {
this.$element = this.element;
this.rowOptions = {};
this.cellsOptions = {};
this.isActive = false;
this.initRows = [];
this._getTableWidth();
this._buildTitle();
this._buildHeader();
this._createTable();
this._addHandlerr();
},
_createTable: function() {
this.$table = $('<table/>')
.addClass(this._getData('class_table'))
.addClass('t_table_content');
if (this._getData('zero_spacing')) this.$table.attr('cellspacing', 0).attr('cellpadding',0);
if (this._getData('build_header') || this._getData('build_title')) {
this.$wrapper = $('<div/>').addClass(this._getData('class_wrapper'));
if (this._getData('height')) this.$wrapper.height(this._getData('height'));
this.$wrapper.append(this.$table.width(this.options.width-this._getData('scroll_width')));
this.element.append(this.$wrapper);
} else {
this.element.append(this.$table);
}
},
_buildTitle: function() {
if (this._getData('build_title')) {
this.$title = $('<div />')
.addClass(this._getData('class_title'))
.width(this.options.width);
this.$titleText = $('<span />')
.html(this._getData('title_text'));
this.$title.append(this.$titleText);
if (this._getData('showResetButton')) {
var self = this
this.$resetButton = $('<div>Reset</div>')
.addClass(this._getData('class_resetButton'))
.hide()
.click(function() {
self.reset()
$(this).hide();
self.$textEdited.hide();
})
.hover(
function () { $(this).addClass(self._getData('class_resetButtonActive')); },
function () { $(this).removeClass(self._getData('class_resetButtonActive')); }
);
this.$textEdited = $('<span>&nbsp;(edited)</span>').hide();
this.$title.append(this.$textEdited);
this.$title.append(this.$resetButton);
}
this.element.append(this.$title);
}
},
_showResetButton:function() {
if (this._getData('showResetButton')) {
this.$textEdited.show();
this.$resetButton.show();
}
},
_buildHeader: function() {
if (this._getData('build_header')) {
var $tr = $('<tr />');
this.element.addClass('t_container').width(this.options.width);
this.$header = $('<table/>')
.addClass(this._getData('class_header'))
.append($tr);
if (this._getData('zero_spacing')) this.$header.attr('cellspacing', 0).attr('cellpadding', 0);
this.$header.width(this.options.width);
for (var i=0; i<this.options.header_names.length; i++) {
if (this.options.header_names) {
var $td = $('<td />').addClass(this._getData('class_header') + '_' + i);
$tr.append($td
.width(this._getData('cells_width')[i] ? this._getData('cells_width')[i] - 1 : 0)
.html(this._getData('header_names')[i]));
}
}
this.$header.find('tr').append($('<td />').html('&nbsp;').addClass(this.options.class_scroll).width(this.options.scroll_width));
this.element.append(this.$header);
}
},
_getTableWidth: function() {
var self = this;
$.each(this._getData('cells_width'), function (){
self.options.width+=this;
})
if (this.options.width) this.options.width+=this._getData('scroll_width');
},
_addHandlerr: function() {
var self = this;
this.$table.click(function(e) {
self._click(e);
});
this.$table.catchClick(this.options.catchClickOption);
},
setRowOptions: function(options) {
this.rowOptions = options;
},
getRowOptions: function() {
return $.extend({}, this.rowOptions);
},
setCellsOptions: function(options) {
this.cellsOptions = options;
},
setTitleText: function(text) {
this.$titleText.html(text);
},
getCellsOptions: function() {
return this.cellsOptions;
},
addRow: function(data, typeOfRow, rowOptions, cellsOptions, isMultiAdd) {
var currentRowType = typeOfRow || this._getData('rowType')
var currentRowOptions = $.extend(this.getRowOptions(), rowOptions || {} );
currentRowOptions.tableOptions = this.options;
var currentCellsOptions = cellsOptions || this.getCellsOptions() ;
if (currentRowOptions.status == 'unchanged' || currentRowOptions.status == 'modified') {
if (!currentRowOptions.initSerialNumber) {
currentRowOptions.initSerialNumber = this.initRows.length;
}
this.initRows.push({
serviceInfo: {
typeOfRow: typeOfRow
},
options: currentRowOptions,
data: data
});
} else {
if ( !currentRowOptions.isUserFill ) this._showResetButton();
}
var rowElement = new $.ui.tablePlugin.rowTypeStorage[currentRowType](data, currentRowOptions, currentCellsOptions);
Interface.ensureImplements(rowElement, rowInterface );
if (this._getData('rowHeight') == null) {
var tableHeightStart = this.$table.height();
}
this.$table.append(rowElement.$element);
if (this._getData('rowHeight') == null) {
this.options.rowHeight = this.$table.height() - tableHeightStart;
}
this._updateWrapperHeight(true);
if (!isMultiAdd) {
this._trigger('handlerAddRow');
}
this._runHandlerSelectRow.subscribe(rowElement.event.select, this);
this._runHandlerDeSelectRow.subscribe(rowElement.event.deSelect, this);
this._runHandlerChangeRow.subscribe(rowElement.event.change, this);
this._runHandlerFocusCell.subscribe(rowElement.event.focusCell, this);
this.disableEdit.subscribe(rowElement.event.saveCell, this);
this._updateWrapperHeight.subscribe(rowElement.event.destroy, this);
this._processDisableEditRow.subscribe(rowElement.event.disableEdit, this);
this._processMultiEditing.subscribe(rowElement.event.multiEditing, this);
if (currentRowOptions.isUserFill == true) {
this.clickOnRow (rowElement);
}
},
addRows: function(data, typeOfRow, rowOptions, cellsOptions) {
for (var i = 0; i < data.length; i++) {
this.addRow(data[i], typeOfRow, rowOptions, cellsOptions, true);
}
this._trigger('handlerAddRow');
},
setDataByNum: function(num, data, isNotCurrent) {
var num = num || 0;
this.setData(this._getRowByNum(num), data, isNotCurrent);
},
setDataSelected: function(data, isNotCurrent) {
var selectedRows = this._getRowSelected();
for (var i = 0; i < selectedRows.length; i++) {
this.setData(selectedRows[i], data, isNotCurrent);
}
},
setData: function(row, data, isNotCurrent) {
if(row)
row.setData(data, isNotCurrent);
},
deleteRowByNum: function(num) {
var num = num || 0;
if (typeof num == "number") {
num = [num];
}
var rowsObjArray = [];
for (var i = 0; i < num.length; i++) {
rowsObjArray.push(this._getRowByNum(num[i]));
}
for (var i = 0; i < rowsObjArray.length; i++) {
this.deleteRow(rowsObjArray[i]);
}
},
deleteRowSelected: function() {
var selectedRows = this._getRowSelected();
for (var i = 0; i < selectedRows.length; i++) {
this.deleteRow(selectedRows[i]);
}
},
deleteRowAll: function() {
for (var i = this.$table[0].rows.length - 1; i >= 0 ; i--) {
this.deleteRow( $(this.$table[0].rows[i]).data('row') );
}
},
deleteRow: function(row) {
if (row.isActive) this._unHeiglightHeader();
row.destroy();
this._trigger('handlerDeleteRow');
this._showResetButton();
},
getDataByNum: function (num, resultAsHash) {
var num = num || 0;
var row = this._getRowByNum(num);
return this.getData(row, resultAsHash);
},
getAllData: function(resultAsHash) {
var result = [];
for (var i = 0; i < this.$table[0].rows.length; i++) {
result.push(this.getDataByNum(i, resultAsHash));
}
return result;
},
getDataSelected: function(resultAsHash) {
var result = [];
var selectedRows = this._getRowSelected();
for (var i = 0; i < selectedRows.length; i++) {
result.push( this.getData(selectedRows[i], resultAsHash) );
}
return result;
},
getFullDataWithOptions: function() {
var result = [];
var notDeletedRowsId = [];
notDeletedRowsId.length = this.initRows.length;
for (var i = 0; i < this.$table[0].rows.length; i++) {
var row = this._getRowByNum(i);
result.push(row.getFullData());
if (row.o.status == 'unchanged' || row.o.status == 'modified') {
notDeletedRowsId[row.o.initSerialNumber] = true;
}
}
for (var i = 0; i < notDeletedRowsId.length; i++) {
if (!notDeletedRowsId[i]) {
var deletedRow = $.extend({}, this.initRows[i]);
deletedRow.options.status = 'deleted';
result.push(deletedRow);
}
}
return result;
},
getData: function(row, resultAsHash) {
var resultAsHash = resultAsHash ? true :  false ;
return row.getData(resultAsHash);
},
moveRowByNum: function(num, up) {
this.moveRow(this._getRowByNum(num), up);
},
moveRowSelected: function(up) {
var selectedRows = this._getRowSelected();
for (var i = 0; i < selectedRows.length; i++) {
this.moveRow(selectedRows[i],up);
}
},
moveRow: function(row, up) {
if (up) {
row.$element.prev().before(row.$element);
} else {
row.$element.next().after(row.$element);
}
this._showResetButton();
},
getCountRows: function() {
return this.$table[0].rows.length;
},
getCountSelectedRows: function() {
return this._getRowSelected().length;
},
getNumSelected: function() {
var result = [];
var selectedRows = this._getRowSelected();
for (var i = 0; i < selectedRows.length; i++) {
result.push(selectedRows[i].$element[0].rowIndex);
}
return result;
},
clickOnRowByNum: function(num, isPressShift, isPressCtrl, cellName) {
this.clickOnRow(this._getRowByNum(num), isPressShift, isPressCtrl, cellName);
},
setAsInActive: function() {
this.isActive = false;
$(window).data('activeTable', null);
},
setAsActive: function() {
var previosActiveTable = $(window).data('activeTable');
var result = true;
if (previosActiveTable && !previosActiveTable.tablePlugin('disableEdit')) {
result = false;
}
if (result) {
this.isActive = true;
$(window).data('activeTable', this.$element);
}
return result;
},
selectRowByNum: function(rowNum) {
if (typeof rowNum != 'undefined')
this._getRowByNum(rowNum).selectRow();
return this;
},
clickOnRow: function(row, isPressShift, isPressCtrl, cellName) {
if (this._getData('useSelection')) {
if (this.isActive || this.setAsActive()) {
if (this._getData('useRichSelection') && (isPressCtrl || isPressShift) ) {
if (isPressShift) {
if (row.isActive) {
this._deSelectAllRows(row);
} else {
var activeRow = this._getActiveRow();
if (activeRow) {
this._deSelectAllRows();
var indexActiveRow = activeRow.$element[0].rowIndex;
var indexRow = row.$element[0].rowIndex;
var first, last;
if (indexActiveRow > indexRow) {
first = indexActiveRow;
last  = indexRow;
} else {
first = indexRow;
last = indexActiveRow;
}
for (i = last; i <= first; i++ ) {
$( this.$table[0].rows[i] ).data('row').selectRow();
}
} else {
row.selectRow();
this._editRow(row, cellName);
}
};
} else {
var isSelected = row.isSelect();
if (isSelected) {
if (row.isActive) {
if (row.disableEdit()) {
row.deSelectRow();
var selectedRows = this._getRowSelected();
if (selectedRows.length > 1) {
this._editRow(selectedRows[0], cellName);
};
};
} else {
row.deSelectRow();
};
} else {
if (this._editRow(row, cellName)) {
row.selectRow();
};
};
}
} else {
var isSelected = row.isSelect();
var selectedRows = this._getRowSelected();
if (isSelected) {
if (selectedRows.length > 1) {
if (row.isActive) {
this._deSelectAllRows(row);
} else {
if (this._editRow(row, cellName)) {
this._deSelectAllRows(row);
};
};
} else {
if (row.disableEdit() && !this._getData('usePersistentSelection')) {
this._deSelectAllRows();
};
};
} else {
if (this._editRow(row, cellName)) {
this._deSelectAllRows();
row.selectRow();
};
};
};
};
}
},
disableEdit: function(flagSave) {
var isError = false;
if (this._getData('useSelection') && !this._getData('usePersistentSelection')) {
var activeRow = this._getActiveRow();
if (activeRow) {
if ( activeRow.disableEdit(flagSave) ) {
this._deSelectAllRows();
} else {
isError = true;
}
}
if (!isError) {
this.setAsInActive();
}
}
return !isError;
},
reset: function() {
var initRows = this.initRows;
this.clearInitData();
this.deleteRowAll()
for (var i = 0; i < initRows.length - 1; i++) {
this.addRow(initRows[i].data, initRows[i].serviceInfo.typeOfRow, initRows[i].options, false, true)
}
var i = initRows.length - 1;
if (i > -1) {
this.addRow(initRows[i].data, initRows[i].serviceInfo.typeOfRow, initRows[i].options);
}
},
clearInitData: function() {
this.initRows = [];
},
_updateWrapperHeight: function(scrollBottom) {
if (this.$wrapper && !this._getData('height')) {
var countRows = this.getCountRows();
var rowHeight = this._getData('rowHeight');
if (countRows >= this._getData('showMinRow') && countRows <= this._getData('showMaxRow')) {
this.$wrapper.height(countRows * rowHeight);
}
if (scrollBottom) {
this.$wrapper[0].scrollTop = countRows * rowHeight;
}
}
},
_editRow: function(row, cellName) {
var result = true;
var activeRow = this._getActiveRow();
if ( activeRow == null || activeRow.disableEdit()) {
row.edit(cellName);
} else {
result = false;
}
return result;
},
_deSelectAllRows: function(exept) {
if (typeof exept == 'undefined') {
var exept = [];
} else if (!exept.length) {
exept = [exept];
}
var selectRow = this._getRowSelected();
for (var i = 0; i < selectRow.length; i++) {
var isExept = false
for (var j = 0; j < exept.length; j++) {
if (selectRow[i].$element[0].rowIndex == exept[j].$element[0].rowIndex) {
isExept = true;
}
}
if (!isExept) {
selectRow[i].deSelectRow();
}
}
},
_getActiveRow: function() {
var activeRow = null;
for (var i = 0; i < this.$table[0].rows.length; i++) {
var row = $( this.$table[0].rows[i] ).data('row');
if (row.isActive) {
activeRow = row;
break;
}
}
return activeRow;
},
_getRowSelected: function(handler) {
var result = [];
for (var i = 0; i < this.$table[0].rows.length; i++) {
var row = $( this.$table[0].rows[i] ).data('row');
if (row.isSelect()) {
result.push(row);
if (handler) {
handler.call(this, row);
}
}
}
return result;
},
_getRowByNum: function(num) {
return $( this.$table[0].rows[num] ).data('row');
},
_click: function (e) {
if (e.target.tagName == "TD") {
var cellName = $( e.target ).data('cell').getOption('name');
var tr = e.target.parentNode;
} else if ( e.target.tagName == "TR" )  {
var tr = e.target;
}
if (tr) {
this.clickOnRow($(tr).data('row'), e.shiftKey, e.ctrlKey, cellName );
}
},
_processMultiEditing: function(action, cellName, newValue) {
var selectedRows = this._getRowSelected();
if (selectedRows.length > 1) {
$.each(selectedRows, function(i, row) {
if (!row.isActive) {
if (action == 'show') {
row.cells[cellName].setValue(newValue);
} else if (action == 'save') {
row.cells[cellName].setCurrentValue(newValue);
} else {
row.cells[cellName].resetValue();
}
}
})
}
},
_processDisableEditRow: function() {
this._unHeiglightHeader();
},
_runHandlerSelectRow: function() {
this._trigger('handlerSelectRow');
},
_runHandlerDeSelectRow: function() {
this._trigger('handlerDeSelectRow');
if($('.popUp_Wrapper'))
$('.popUp_Wrapper').remove();
},
_runHandlerChangeRow: function() {
this._showResetButton();
},
_runHandlerFocusCell: function(cellIndex) {
this._heiglightHeader(cellIndex);
},
_heiglightHeader: function(cellIndex) {
if (this._getData('build_header')) {
this._unHeiglightHeader();
this.$header.find('tr:last').find('td:eq(' + cellIndex + ')').addClass(this._getData('class_headerHighlight'));
}
},
_unHeiglightHeader: function() {
if (this._getData('build_header')) {
this.$header.find('.' + this._getData('class_headerHighlight')).removeClass(this._getData('class_headerHighlight'));
}
}
});
$.ui.tablePlugin.getter = "getData getDataByNum getAllData getDataSelected getFullDataWithOptions getCountRows getCountSelectedRows disableEdit getNumSelected getCellsOptions getRowOptions";
$.ui.tablePlugin.defaults = {
rowType                 : 'defaultRow',
class_table             : 't_table',
class_header            : 't_header',
class_headerHighlight   : 't_headerHighlight',
class_title             : 't_title',
class_resetButton       : 't_resetButton',
class_resetButtonActive : 't_resetButton_active',
class_container         : 't_container',
class_wrapper           : 't_wrapper',
class_scroll            : 'scroll_cell',
cells_width             : [],
scroll_width            : 18,
width                   : 0,
zero_spacing            : null,
title_text              : 'title text',
showResetButton         : false,
build_header            : false,
build_title             : false,
useSelection            : true,
usePersistentSelection  : false,
useRichSelection        : false,
height                  : 0,
showMaxRow              : 8,
showMinRow              : 0,
rowHeight               : null,
catchClickOption        : {
}
};
var rowInterface = new Interface ('row', [
'addCells',
'destroy',
'getData',
'setData',
'click',
'selectRow',
'deSelectRow',
'edit',
'disableEdit',
'isSelect'
]);
$.ui.tablePlugin.rowTypeStorage = {};
$.ui.tablePlugin.rowTypeStorage.defaultRow = function(data, options, cellsOptions) {
var defaults = {
class_row           : 't_row',
class_marked        : 't_row_marked',
isUserFill          : false,
initSerialNumber    : -1,
status              : 'new',
handlerChangeCell   : null,
handlerChangeCellEdit : null,
preEditingCondition : null,
handlerDisableEdit  : null
}
this.objName = 'row';
this.o = $.extend(defaults, options || {});
this.cells = {};
this.$element = this._createRow();
this.$element.data(this.objName, this);
this.isActive = false;
this.event = {
change       : new Publisher(),
select       : new Publisher(),
deSelect     : new Publisher(),
destroy      : new Publisher(),
disableEdit  : new Publisher(),
focusCell    : new Publisher(),
saveCell     : new Publisher(),
multiEditing : new Publisher()
}
this.addCells(data, cellsOptions);
};
$.extend($.ui.tablePlugin.rowTypeStorage.defaultRow.prototype, {
addCells: function(data, options) {
var isHash = (data.length) ? false : true;
for (var i = 0; i < options.length; i++) {
var index = (isHash) ? options[i].name : i ;
var currData = data[index] || '';
this._addCell(currData, options[i]);
}
},
destroy: function () {
for (i in this.cells) {
this.cells[i].destroy();
this.cells[i] = null;
}
this.$element.removeData(this.objName);
this.$element.remove();
if (this.isSelect()) {
this.event.deSelect.deliver();
}
this.event.destroy.deliver();
this.event = null;
},
setData: function (data, isNotCurrent) {
if (data.length > 0 ) {
var j = 0;
for (i in this.cells) {
this.cells[i].setValue(data[j]);
if (!isNotCurrent) {
this.cells[i].setCurrentValue(data[j]);
}
j++;
}
} else {
for(i in data) {
this.cells[i].setValue(data[i]);
if (!isNotCurrent) {
this.cells[i].setCurrentValue(data[i]);
}
}
}
},
getData: function(resultAsHash) {
var result = [];
if (resultAsHash) result = {};
for (i in this.cells) {
if (resultAsHash) {
result[i] = this.cells[i].getValue();
} else {
result.push( this.cells[i].getValue() );
}
}
return result;
},
getFullData: function() {
return {
options: this.o,
data: this.getData(true)
}
},
click: function() {
if (this.isSelect()) {
this.deSelectRow();
} else {
this.selectRow();
}
},
selectRow: function() {
this.$element.addClass(this.o.class_marked);
this.event.select.deliver();
},
deSelectRow: function() {
this.$element.removeClass(this.o.class_marked);
this.event.deSelect.deliver();
},
isSelect: function() {
return this.$element.hasClass(this.o.class_marked);
},
edit: function(cellName) {
this.isActive = true;
if (this.o.preEditingCondition) {
this.o.preEditingCondition.apply(this);
}
var focused = false;
$.each(this.cells, function(name, cell) {
cell.enableEdit();
if (cellName) {
if (name == cellName) {
cell.focus();
}
} else if (!focused){
if (cell.getOption('type') == 'text' && cell.getOption('isEditable')) {
cell.focus();
focused = true;
}
}
})
},
disableEdit: function(flagSave) {
var isError = false;
var flagSave = (typeof flagSave == 'undefined' || flagSave) ? true : false;
if (flagSave) {
for (var i in this.cells) {
if (!this.cells[i].isValid()) {
isError = true;
break;
}
}
}
if (!isError) {
if (this.o.handlerDisableEdit && this.o.handlerDisableEdit.apply(this, [ flagSave ]) === false) {
if (flagSave) isError = true;
}
}
if (!isError) {
this.event.disableEdit.deliver();
if (this.o.isUserFill && !flagSave) {
this.destroy();
} else {
this.o.isUserFill = false;
$.each(this.cells, function(name, cell) {
cell.disableEdit(flagSave);
});
}
this.isActive = false;
}
return !isError;
},
_addCell: function(data, options) {
if (!$.ui.tablePlugin.cellTypeStorage[options.type]) {
alert('Error: not found cell`s type='+ options.type + ' in $.ui.tablePlugin.cellTypeStorage');
return false;
}
options.rowOptions = this.o;
var n = this.$element[0].childNodes.length ;
var cell = new $.ui.tablePlugin.cellTypeStorage[options.type](data, n, options) ;
Interface.ensureImplements(cell, cellInterface );
if (cell.event) {
if (cell.event.changeEdit) {
this._handlerChangeCellEdit.subscribe(cell.event.changeEdit, this);
}
if (cell.event.change) {
this._handlerChangeCell.subscribe(cell.event.change, this);
}
if (cell.event.save) {
this._handlerSaveCell.subscribe(cell.event.save, this);
}
if (cell.event.focus) {
this._handlerFocusCell.subscribe(cell.event.focus, this);
}
if (cell.getOption( 'useMultiEditing' )) {
this._handlerMultiEditCell.subscribe(cell.event.multiEditing, this);
}
}
this.cells[options.name] = cell;
this.$element.append(cell.$element);
},
_handlerChangeCell: function(cell) {
if (this.o.status != 'new') this.o.status = 'modified';
if (this.o.handlerChangeCell) {
this.o.handlerChangeCell.apply(this, [cell])
}
this.event.change.deliver();
},
_handlerChangeCellEdit: function(cell) {
if (this.o.handlerChangeCellEdit) {
this.o.handlerChangeCellEdit.apply(this, [cell])
}
},
_handlerMultiEditCell: function(action, cellName, value) {
this.event.multiEditing.deliver(action, cellName, value );
},
_handlerSaveCell: function(cell) {
this.event.saveCell.deliver(true);
},
_handlerFocusCell: function(cellIndex) {
this.event.focusCell.deliver(cellIndex);
},
_createRow: function() {
var el = document.createElement('TR');
el.className = (this.o.class_row);
return $(el);
}
});
var cellInterface = new Interface ('cell', [
'getValue',
'setValue',
'getCurrentValue',
'setCurrentValue',
'resetValue',
'getOption',
'getParentRow',
'destroy',
'focus'
]);
$.ui.tablePlugin.cellTypeStorage = {}
$.ui.tablePlugin.cellDefaults = {
class_cell         : 't_cell',
ellipsis           : 0       ,
indicateEmptyValue : '--'    ,
isEditable         : true    ,
useMultiEditing    : false,
validation         : null,
convertDisplayView : null,
convertDisplayEdit : null
}
$.ui.tablePlugin.cellTypeStorage.hidden = function(value, numb, options) {
this.value = {
init    : value,
current : value
};
var defaults = {};
this.o = $.extend(defaults, options);
this._initEvent();
this.setValue(value);
}
$.extend($.ui.tablePlugin.cellTypeStorage.hidden.prototype, {
_initEvent: function() {
this.event = {
change       : new Publisher(),
save         : new Publisher()
}
},
setCurrentValue: function(newValue) {
if (this.value.current != newValue) {
this.value.current = newValue;
this.event.change.deliver(this);
}
},
getCurrentValue: function(newValue) {
return this.value.current;
},
getValue: function() {
return this.getCurrentValue();
},
setValue: function(value) {
this.setCurrentValue(value);
},
resetValue: function() {
this.setValue(this.getCurrentValue());
},
getOption: function(optionName) {
return this.o[optionName];
},
getParentRow: function() {
if (!this._parentRow) {
this._parentRow = this.$element.parent().data('row');
}
return this._parentRow;
},
destroy     : function() {
this._parentRow = null;
},
isValid     : function() {return true},
enableEdit  : function() {},
focus       : function() {},
disableEdit : function(flagSave) {},
_createCell : function() {}
});
$.ui.tablePlugin.cellTypeStorage.simple = function(value, numb, options) {
this._constructor(value, numb, options);
}
extend($.ui.tablePlugin.cellTypeStorage.simple, $.ui.tablePlugin.cellTypeStorage.hidden);
$.extend($.ui.tablePlugin.cellTypeStorage.simple.prototype, {
defaults: {
},
_constructor: function(value, numb, options) {
this._initEvent();
this._initOption(options);
this._initialization(value, numb, options.name);
this.setValue(value);
},
_initialization: function(value, numb, name) {
this.value = {
init    : value,
current : value
};
this.objName = 'cell';
this.state = 'view';
this.$element = this._createCell(numb, name);
this.$element.data(this.objName, this);
},
_initOption: function(options) {
var defaults = $.extend({}, $.ui.tablePlugin.cellDefaults, this.defaults || {});
this.o = $.extend(defaults, options);
},
setValue: function(newValue) {
this.setValueView(newValue);
},
getValue: function() {
return this.getValueView();
},
setValueView: function(newValue) {
var viewValue = newValue;
if (this.o.convertDisplayView) {
viewValue = this.o.convertDisplayView(viewValue, this) || viewValue;
}
if (this.$element[0].innerHTML != '') {
this.$element.empty();
}
if (this.$element[0].title) {
this.$element.attr('title', '');
}
var value = this._ellipsis(viewValue, this.$element);
value = this._processEmptyValue(value);
this.$element[0].innerHTML = value;
},
getValueView: function() {
return this.getCurrentValue();
},
destroy: function (){
this.$element.removeData(this.objName);
this.$element.remove();
this.event = null;
$.ui.tablePlugin.cellTypeStorage.simple.superclass.destroy.apply(this);
},
_ellipsis: function(value, $objForTitle) {
var ellipsisValue = value;
if (this.o.ellipsis > 0 && typeof(value) != 'undefined') {
if (value.length > this.o.ellipsis) {
ellipsisValue = value.substr(0, this.o.ellipsis - 3) + '...';
if ($objForTitle) {
$objForTitle.attr('title', value);
}
}
}
return ellipsisValue;
},
_processEmptyValue: function(value) {
if (!value && this.o.indicateEmptyValue) {
return this.o.indicateEmptyValue;
} else {
return value;
}
},
_createCell: function(numb, name) {
var el = document.createElement('TD');
el.className = (this.o.class_cell + '_' + name);
if (this.o.rowOptions.tableOptions.cells_width[numb]) {
el.style.width = this.o.rowOptions.tableOptions.cells_width[numb] + 'px';
}
return $(el);
}
});
$.ui.tablePlugin.cellTypeStorage.text = function(value, numb, options) {
this._constructor(value, numb, options);
}
extend($.ui.tablePlugin.cellTypeStorage.text, $.ui.tablePlugin.cellTypeStorage.simple);
$.extend($.ui.tablePlugin.cellTypeStorage.text.prototype, {
defaults: {
isPassword: false
},
_constructor: function(value, numb, options) {
$.ui.tablePlugin.cellTypeStorage.text.superclass._constructor.apply(this, [ value, numb, options ] );
},
_initEvent: function() {
this.event = {
change       : new Publisher(),
changeEdit   : new Publisher(),
save         : new Publisher(),
focus        : new Publisher(),
multiEditing : new Publisher()
}
},
_initialization: function(value, numb, name) {
this.isModified = false;
$.ui.tablePlugin.cellTypeStorage.text.superclass._initialization.apply(this, [ value, numb, name] );
},
isViewState: function() {
return this.state == 'view';
},
isEditState: function() {
return this.state == 'edit';
},
setValueView: function(newValue) {
if (this.o.isPassword && newValue) {
var newValue = '*****';
}
$.ui.tablePlugin.cellTypeStorage.text.superclass.setValueView.apply(this, [newValue] );
},
setValue: function(newValue) {
if (this.isViewState()) {
this.setValueView(newValue);
} else {
this.setValueEdit(newValue);
}
},
getValue: function() {
return this.isViewState() ? this.getValueView() : this.getValueEdit();
},
focus: function() {
if (this.editObj && this.editObj[0].select) {
this.editObj[0].select();
}
this.event.focus.deliver(this.$element[0].cellIndex);
},
enableEdit: function() {
if (this.o.isEditable) {
this.state = 'edit';
this.editObj = this._buildEditObj();
this.$element.empty();
this.$element.append(this.editObj);
this.setValue(this.getCurrentValue());
}
},
disableEdit: function(flagSave) {
if (this.o.isEditable) {
this.state = 'view';
var newValue = this.getValueEdit();
if (typeof flagSave == 'undefined' || flagSave) {
this.setCurrentValue(newValue);
this.setValue(newValue);
if ( this.o.useMultiEditing && this.isModified ) {
this.event.multiEditing.deliver('save', this.o.name, newValue);
}
} else {
this.setValue(this.getCurrentValue());
if ( this.o.useMultiEditing ) this.event.multiEditing.deliver('notSave', this.o.name);
}
this.isModified = false;
}
},
setValueEdit: function(newValue) {
var viewValue = newValue;
if (this.o.convertDisplayEdit) {
viewValue = this.o.convertDisplayEdit(viewValue, this) || viewValue;
}
this.editObj.val(viewValue);
this.editObj.keyup();
},
getValueEdit: function() {
return this.editObj.val();
},
isValid: function() {
var isValid = true;
if (this.o.validation) {
var isValid = this.o.validation.apply(this, [this.getValue(), this.editObj]);
}
return isValid;
},
_buildEditObj: function() {
var type = this.o.isPassword ? 'password' : 'text';
var $input = $('<input type="' + type + '" />');
$input.width(this.$element.width() - 4 );
var self = this;
$input.keyup(function(e) {
if (e.keyCode == 13) {
self.event.save.deliver(self);
} else{
if (this.value != self.getCurrentValue()) {
self.isModified = true;
self.event.changeEdit.deliver(self);
if ( self.o.useMultiEditing ) {
self.event.multiEditing.deliver('show', self.o.name, this.value);
}
}
}
})
$input.focus( function() { self.focus();} );
return $input;
}
});
NOT_DISABLE_TABLE_CLASS = 'notDisableTable';
DEPEND_ON_TABLE_CLASS = 'dependOnTAble';
DEPEND_ON_TABLE_CLICK = 'dependOnTAbleClick';
$(document).click(function(e, target) {
var activeTable = $(window).data('activeTable');
var target = target || e.target
var $targetElement = $(target);
if (activeTable) {
if (target != activeTable.find('table.t_table_content')[0]) {
if ($targetElement.hasClass(NOT_DISABLE_TABLE_CLASS)) {
} else if ($targetElement.hasClass(DEPEND_ON_TABLE_CLASS)) {
if (activeTable.tablePlugin('disableEdit')) {
$targetElement.trigger(DEPEND_ON_TABLE_CLICK);
};
} else {
if(!$targetElement.parent().hasClass('popUp_button'))
activeTable.tablePlugin('disableEdit');
}
};
} else {
$targetElement.trigger(DEPEND_ON_TABLE_CLICK);
}
});
$(document).keypress(function(e) {
if (e.keyCode == 27) {
var activeTable = $(window).data('activeTable');
if (activeTable) {
activeTable.tablePlugin('disableEdit', false);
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
$.fn.notDisableTablePlugin = function() {
return this.each(function() {
$(this).addClass(NOT_DISABLE_TABLE_CLASS);
})
};
})(jQuery);
