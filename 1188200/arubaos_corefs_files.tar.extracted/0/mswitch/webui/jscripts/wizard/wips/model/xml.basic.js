
WIPS.Model.BasicProxy = function(callbackSuccess, callbackError, options) {
this._data;
this.callbackSuccess = callbackSuccess;
this.callbackError = callbackError;
this.o = $.extend({}, WIPS.Model.BasicProxy.defaults, options);
this.load();
}
WIPS.Model.BasicProxy.defaults = {
url      : ''
};
WIPS.Model.BasicProxy.prototype = {
load: function() {
var delegate = new WIPS.Model.LoadAjaxDelegate(this, this.o);
delegate.load();
},
result: function(xmlHttpRequest) {
this._data = xmlHttpRequest;
this.callbackSuccess();
},
fault: function(fileName, status, XMLHttpRequest){
if (this.callbackError) this.callbackError(fileName, status, XMLHttpRequest);
},
xmlTojson: function(xml, extentMode) {
if (xml.jquery && xml.length) {
xml = xml[0];
}
return $.xml2json(xml, extentMode)
}
};
