
WIPS.Model.LoadAjaxDelegate = function(responder, options, queueName) {
try {
var responderInterface = new Interface('responderInterface', ['result', 'fault']);
Interface.ensureImplements(responder, responderInterface);
} catch (e) {
alert(e);
}
this.responder = responder;
this.queueName = queueName || 'default';
this.o = $.extend({}, WIPS.Model.LoadAjaxDelegate.defaults, options);
};
WIPS.Model.LoadAjaxDelegate.defaults = {
url      : ''
,type     : 'GET'
,dataType : 'xml'
,async    : true
};
WIPS.Model.LoadAjaxDelegate.prototype = {
load: function() {
var o = this.o;
var self = this;
function ajaxSuccess (XMLHttpRequest, status) {
if (status == 'success') {
self.responder.result(XMLHttpRequest);
} else {
ajaxError(XMLHttpRequest, status);
}
}
function ajaxError (XMLHttpRequest, status) {
if (self.responder.fault) self.responder.fault(o.url, status, XMLHttpRequest);
}
o.success = ajaxSuccess;
o.error = ajaxError;
$.ajaxq(this.queueName, o);
}
};
