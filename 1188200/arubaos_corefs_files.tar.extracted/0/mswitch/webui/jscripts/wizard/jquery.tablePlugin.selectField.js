$.ui.tablePlugin.cellTypeStorage.select = function(value, numb, options) {
this._constructor(value, numb, options);
}
extend($.ui.tablePlugin.cellTypeStorage.select, $.ui.tablePlugin.cellTypeStorage.text);
$.extend($.ui.tablePlugin.cellTypeStorage.select.prototype, {
defaults: {
showEmptyField: true,
allowableValues: []
},
_buildEditObj: function() {
var $select = $('<select/>');
if (this.o.showEmptyField) {
$select.append('<option value="">' + this.o.indicateEmptyValue + '</option>');
}
for (var i = 0; i < this.o.allowableValues.length; i++) {
$select.append('<option value="' + this.o.allowableValues[i] + '">' + this.o.allowableValues[i] + '</option>');
}
var self = this;
$select.click(function() {
if (this.value != self.getCurrentValue()) {
self.isModified = true;
if (self.o.useMultiEditing) {
self.event.multiEditing.deliver('show', self.o.name, this.value);
}
}
self.event.change.deliver(self);
})
$select.focus(function(){ self.focus() });
return $select;
}
});
