var Monitor = {};
Monitor.Model = {};
Monitor.Page = {};
Monitor.App = {
init: function () {
Monitor.App.pageDescrProxy = new Monitor.Model.PageDescrProxy(Monitor.App.start, Monitor.App.faultLoadAjax);
$(document).preventSelection();
$.blockUI.defaults.css.border = '1px solid #BCCDE1';
$.blockUI.defaults.css.width = '25%';
$.blockUI.defaults.css.backgroundColor = '#EFF3F5';
$.blockUI.defaults.overlayCSS.backgroundColor = '#ccc';
$.blockUI.defaults.overlayCSS.opacity = '0.3';
},
start: function() {
Monitor.App.AQSProxy = new Monitor.Model.AQSProxy();
Monitor.App.guiFactory = new GUIFactory(Monitor.App.pageDescrProxy, Monitor.App.AQSProxy);
Monitor.App.eventFactory = new EventFactory(Monitor.App.guiFactory);
Monitor.App.Page = new Monitor.Page.Controller();
var self = this;
Monitor.App.PageHelper.init(Monitor.App.openPage, Monitor.App.defaults.defaultPage);
},
openPage: function (basename, filters) {
Monitor.App.Page.open(basename, filters);
},
faultLoadAjax: function(fileName, status, XMLHttpRequest) {
alert('Ajax error when load ' + fileName + ' ! Status:' + status);
}
}
Monitor.App.defaults = {
defaultPage: 'nwpf'
}
Monitor.App.PageHelper = {
init: function(callbackMethod, defaultPage) {
var self = Monitor.App.PageHelper;
self.ParamsChangedByEvent = false;
self.pageOptions = {containers:{}, pageFilters:{}};
self.currentPage = '';
self.historyURL = '';
self.defaultPage = '';
self.onURLChanged = callbackMethod;
self.defaultPage = defaultPage;
self.historyURL = window.location.hash;
setInterval(self.historyCheck, 100);
self.parsePageOptions(self.historyURL);
callbackMethod(self.currentPage, self.pageOptions);
},
initPageOptions: function(pageId, pageOptions) {
var self = Monitor.App.PageHelper;
self.pageOptions = pageOptions;
self.currentPage = pageId;
self.refreshURL();
},
modifyPageOptions: function(containerName, filterObj) {
var self = Monitor.App.PageHelper;
var containers = self.pageOptions.containers || {};
if(!containers[containerName]) {
containers[containerName] = {filters:filterObj};
} else if (!containers[containerName].filters) {
containers[containerName].filters = filterObj;
} else {
$.extend(containers[containerName].filters, filterObj);
}
self.pageOptions.containers = containers;
self.refreshURL();
},
refreshURL: function() {
var self = Monitor.App.PageHelper;
var hash = '#' + self.currentPage + '/' + $.json.serialize(self.pageOptions);
self.ParamsChangedByEvent = true;
window.location.hash = hash;
},
parsePageOptions: function(URL) {
var self = Monitor.App.PageHelper;
var URLParamsArray = URL.substring(1).split('/');
self.currentPage = URLParamsArray[0] || self.defaultPage;
self.pageOptions = URLParamsArray[1] ? $.json.deserialize(URLParamsArray[1]) : {containers:{}, pageFilters:{}};
return;
},
historyCheck: function() {
var self = Monitor.App.PageHelper;
var currentURL = location.hash;
if (currentURL != self.historyURL) {
self.historyURL = currentURL;
if(self.ParamsChangedByEvent) {
self.ParamsChangedByEvent = false;
} else {
self.parsePageOptions(currentURL);
self.onURLChanged(self.currentPage, self.pageOptions);
}
}
}
};
