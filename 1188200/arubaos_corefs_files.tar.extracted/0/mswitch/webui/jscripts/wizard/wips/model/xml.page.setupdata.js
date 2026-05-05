
WIPS.Model.SetupDataProxy = function(callbackSuccess, callbackError, options) {
var settings = $.extend({}, WIPS.Model.SetupDataProxy.defaults, options);
WIPS.Model.SetupDataProxy.superclass.constructor.apply(this, [ callbackSuccess, callbackError, settings ]);
}
extend(WIPS.Model.SetupDataProxy, WIPS.Model.BasicProxy);
WIPS.Model.SetupDataProxy.defaults = {
url      : WIPS.Globals.xml_path + 'wips_setupdata.xml'
};
$.extend(WIPS.Model.SetupDataProxy.prototype, {
getData: function() {
return this._data;
},
getWorkflow: function() {
var list = [];
var aruba = this.xmlTojson($("aruba", this._data), true);
for (var i in aruba.cli) {
}
return list;
}
})
