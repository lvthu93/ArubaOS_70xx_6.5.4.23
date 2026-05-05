
WIPS.Model.DPFeaturesProxy = function(callbackSuccess, callbackError, options) {
var settings = $.extend({}, WIPS.Model.DPFeaturesProxy.defaults, options);
WIPS.Model.DPFeaturesProxy.superclass.constructor.apply(this, [ callbackSuccess, callbackError, settings ]);
}
WIPS.Model.DPFeaturesProxy.defaults = {
url      : WIPS.Globals.xml_path + 'wips_detection_protection_features.xml'
};
extend(WIPS.Model.DPFeaturesProxy, WIPS.Model.BasicProxy);
$.extend(WIPS.Model.DPFeaturesProxy.prototype, {
getData: function() {
return this._data;
},
getFeatureList: function(tag) {
var list = [];
var src = this.xmlTojson($(tag, this._data), false);
for (i in src.d) {
var node = src.d[i];
if      (node.settings == 'low')
node.settings = 1;
else if (node.settings == 'medium')
node.settings = 2;
else if (node.settings == 'high')
node.settings = 3;
else
node.settings = 0;
list.push(node);
}
return list;
},
slItemNameSelector: function(item) {
return item.display_str;
},
slItemRelSelector: function(item) {
return item.value;
},
slItemLevelSelector: function(item) {
return item.settings;
}
})
