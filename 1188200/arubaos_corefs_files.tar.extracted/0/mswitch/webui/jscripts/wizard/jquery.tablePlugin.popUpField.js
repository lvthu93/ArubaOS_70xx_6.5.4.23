$.ui.tablePlugin.cellTypeStorage.popUp = function(value, numb, options) {
this._constructor(value, numb, options);
}
extend($.ui.tablePlugin.cellTypeStorage.popUp, $.ui.tablePlugin.cellTypeStorage.text);
$.extend($.ui.tablePlugin.cellTypeStorage.popUp.prototype, {
defaults: {
popUp_Controller : null,
popUp_View       : null,
popUp_width      : 300,
class_popUpInput : 't_cell_popUp_input',
class_popUpInputImageHolder : 't_cell_popUp_input_image_holder'
},
focus: function() {
if (this.getParentRow().isSelect()) {
if (this.o.isEditable) {
var self = this;
this.$element.popUpComponent({
controller : this.o.popUp_Controller,
view       : this.o.popUp_View,
width      : this.o.popUp_width,
initData   : this.value.popUp,
align      : 'center',
countIgnoreClickAway: 1,
callback   : function(value) {
self.setValue(value);
self.value.popUp = value;
}
})
}
this.event.focus.deliver(this.$element[0].cellIndex);
}
},
enableEdit: function() {
if (this.o.isEditable) {
var self = this;
$.ui.tablePlugin.cellTypeStorage.popUp.superclass.enableEdit.apply(this);
this.editObj.attr('readonly', 'true');
this.editObj.addClass(this.o.class_popUpInput);
this.$imagePlacer = $('<div/>').css('position', 'relative');
this.$imagePlacer.insertAfter(this.editObj);
this.$imagePlacer.click(function(){self.editObj.focus()});
this.$imageHolder = $('<div/>').css('position', 'absolute');
this.$imageHolder.appendTo(this.$imagePlacer);
this.$imageHolder.addClass(this.o.class_popUpInputImageHolder);
this.$downArrow = $('<img src="/images/down_arrow.gif"/>');
this.$downArrow.appendTo(this.$imageHolder);
this.value.popUp = this.getCurrentValue();
}
},
getValueEdit: function(){
return this.value.popUp;
},
setCurrentValue: function(value){
this.value.popUp = value;
$.ui.tablePlugin.cellTypeStorage.popUp.superclass.setCurrentValue.apply(this, [value]);
}
});
