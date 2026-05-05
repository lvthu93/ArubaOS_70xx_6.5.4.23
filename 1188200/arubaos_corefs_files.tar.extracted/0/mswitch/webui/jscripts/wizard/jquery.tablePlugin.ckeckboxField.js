$.ui.tablePlugin.cellTypeStorage.checkbox = function(value, numb, options) {
if (!value || value == 'false') {
value = false;
}else {
value = true;
};
this._constructor(value, numb, options);
}
extend($.ui.tablePlugin.cellTypeStorage.checkbox, $.ui.tablePlugin.cellTypeStorage.text);
$.extend($.ui.tablePlugin.cellTypeStorage.checkbox.prototype, {
defaults: {
checkboxImg: '/images/checkmark.jpg',
indicateEmptyValue: '--',
resultAsString: true
},
setValueView: function(newValue) {
this.$element.empty();
if (newValue) {
var $img = $( '<img src = "' + this.o.checkboxImg + '" />' );
$img.catchClick({throwToParent: true});
this.$element.append($img);
} else {
this.$element.html(this.o.indicateEmptyValue);
}
},
setValueEdit: function(newValue) {
this.editObj.attr('checked', newValue);
},
getValueEdit: function() {
return this.editObj.attr('checked');
},
getValue: function() {
var originalValue = $.ui.tablePlugin.cellTypeStorage.checkbox.superclass.getValue.apply(this)
var value = originalValue ? true: false;
if (this.o.resultAsString) {
var value = (originalValue) ? 'true' : 'false';
}
return value;
},
_buildEditObj: function() {
var $input = $('<input type="checkbox" value="1" class="input-checkbox"/>');
var self = this;
$input.click(function() {
if(this.value == 1)
this.value=true;
if (this.value != self.getCurrentValue()) {
self.isModified = true;
self.event.changeEdit.deliver(self);
if (self.o.useMultiEditing) {
self.event.multiEditing.deliver('show', self.o.name, this.value);
}
}
})
$input.focus(function(){ self.focus() });
return $input;
}
});
