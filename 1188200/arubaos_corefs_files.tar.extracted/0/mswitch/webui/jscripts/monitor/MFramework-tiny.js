var MFRAMEWORK_VERSION = 'Windows Dev build';
var MFRAMEWORK_INTEGRATION_DATE = 'Date: 04/19/18 04:44:00';
var MFRAMEWORK_BRANCH = 'trunk';
goog.provide("MonitoringWips");
var MonitoringWips = function(options) {
this.initialization(options)
};
MonitoringWips.prototype.MFramework = null;
MonitoringWips.prototype.delayResize = null;
MonitoringWips.prototype.googHandler_ = null;
MonitoringWips.prototype.main = function() {
this.configuration();
this.run()
};
MonitoringWips.prototype.initialization = function(options) {
var paramsHash = this.getURLParameters();
var allOptions = {"guiFactoryClass":mf.GUIFactory, "usedComponents":{"link_table":"LinkTableComponent"}, "pageOptions":{"defaultPage":AQS.getDefaultPage()}};
$.extend(allOptions, options);
if(paramsHash["proto"] && paramsHash["proto"] === "1") {
allOptions["pageDescrURL"] = paramsHash["pd_path"]
}
this.MFramework = mf.core.getInstance(allOptions);
this.getHandler().listen(window, goog.events.EventType.UNLOAD, this.dispose, false, this)
};
MonitoringWips.prototype.dispose = function() {
if(this.googHandler_) {
this.googHandler_.removeAll();
this.googHandler_.dispose();
delete this.googHandler_
}
if(this.delayResize) {
this.delayResize.dispose();
this.delayResize = null
}
};
MonitoringWips.prototype.getHandler = function() {
return this.googHandler_ || (this.googHandler_ = new goog.events.EventHandler(this))
};
MonitoringWips.prototype.configuration = function() {
this.getHandler().listen(this.MFramework, mf.commands.OpenPopupCommand.Events.CREATE, function(e) {
if(e.target.targetName == "pg_ap_mwipsl" || e.target.targetName == "pg_cl_mwipsl") {
e.target.isCentered = true;
mf.ui.Positioning.locatePopupContainer(e.target)
}
if(e.target.targetName == "squished_histogram_drilldown_popup") {
var popupContainer = e.target;
var dataField = e._eventElement;
var parentComponent = mf.Utils.getParentByRole(dataField, "component");
popupContainer.setTitleText(parentComponent.getTitleText());
var columnList = parentComponent.getDatasrc().popup_column_list;
var newDeviceType = parentComponent.getDeviceType();
var newFieldName = parentComponent.getFieldName();
if(columnList) {
popupContainer.forEachComponent(function(component) {
if(component.getType() == "single_row_table" || component.getType() == "single_row_table_pagination") {
component.getDatasrc().columns = columnList;
component.getDatasrc().sort_col_by = columnList.column[0]
}else {
component.setFieldName(newFieldName)
}
component.setDeviceType(newDeviceType)
})
}
}
}, false, this);
this.getHandler().listen(this.MFramework, mf.ui.component.Component.Event.COMPONENT_CREATE, function(e) {
var comp;
if(e.target.name == "wips_comp_inactive") {
comp = e.target;
goog.style.setStyle(comp.getElement(), "margin", "5px 13px 0px 38px");
var widget = comp.getWidget();
widget._customFontSize = 11
}
if(e.target.name == "comp_mwips_locate_probe") {
comp = e.target;
var locateTable = comp.getWidget();
locateTable._deleteTextFrom = true
}
}, false, this);
this.getHandler().listen(this.MFramework, mf.commands.UpdateContainerCommand.Events.UPDATE_CONTAINER, function(e) {
this._processEventsOnWlansPage(e)
}, false, this);
this.getHandler().listen(this.MFramework, mf.commands.ReplaceContainerCommand.Events.REPLACE_CONTAINER, function(e) {
this._processEventsOnWlansPage(e)
}, false, this);
ZeroClipboard.setMoviePath("../../third_party/ZeroClipboard10.swf")
};
MonitoringWips.prototype._processEventsOnWlansPage = function(e) {
var detailsContainer = e.target;
var frozeColumnView = e._eventElement;
if(e.target.name == "cont_aps_summary" || e.target.name == "cont_aps_down_summary") {
var rowNumber = frozeColumnView.getcurrentSelectedRowsNumbers()[0];
var firstCellValue = frozeColumnView.model.getCellValue(rowNumber, 0);
detailsContainer.setTitleText(firstCellValue)
}
if(e.target.name == "cont_sta_details_instance" || e.target.name == "cont_radios_details_instance" || e.target.name == "cont_wlan_details_instance") {
var rowFilters = e._drillDownFilters;
if(frozeColumnView.isSelectedRows()) {
var tableComponent = mf.Utils.getParentByRole(frozeColumnView, "component");
var device_type = tableComponent.getDeviceType();
detailsContainer.forEachComponent(function(component) {
component.setDeviceType(device_type)
});
detailsContainer.setInternalFilters(rowFilters);
var rowNumber = frozeColumnView.getcurrentSelectedRowsNumbers()[0];
var firstCellValue = frozeColumnView.model.getCellValue(rowNumber, 0);
if(e.target.name == "cont_radios_details_instance") {
var SecCellValue = frozeColumnView.model.getCellValue(rowNumber, 1);
detailsContainer.setTitleText(firstCellValue + " : " + SecCellValue)
}else {
detailsContainer.setTitleText(firstCellValue)
}
}else {
detailsContainer.forEachComponent(function(component) {
component.restoreOriginalDeviceType()
});
detailsContainer.removeInternalFilters();
detailsContainer.restoreOriginalText()
}
}
};
MonitoringWips.prototype.run = function() {
this.MFramework.run()
};
MonitoringWips.prototype.customFunc = function(data) {
mf.ui.widget.ScatterPlotWidget.setDataInfoPanel(data)
};
MonitoringWips.prototype.getURLParameters = function() {
var params = window.location.search;
var paramsHash = {};
if(params) {
params = params.substring(1).split("&");
for(var par in params) {
var p = params[par].split("=");
if(p[0]) {
paramsHash[p[0]] = p[1]
}
}
}
return paramsHash
};
goog.exportSymbol("MonitoringWips", MonitoringWips);
goog.exportProperty(MonitoringWips.prototype, "main", MonitoringWips.prototype.main);
goog.provide("mf.FilterManager");
mf.FilterManager = function() {
};
goog.addSingletonGetter(mf.FilterManager);
mf.FilterManager.prototype.containers = {};
mf.FilterManager.prototype.filters = {};
mf.FilterManager.prototype.addFilter = function(filter, source) {
var affectsToSourceContainer = true;
if(!(filter instanceof mf.ChainFilter)) {
filter = new mf.ChainFilter(filter)
}
if(goog.isDef(filter.apply_filter_to_containers)) {
if(!filter.isEmpty()) {
for(var i = 0;i < filter.filter_list.length;i++) {
filter.filter_list[i].apply_filter_to_containers = filter.apply_filter_to_containers
}
if(!goog.string.contains(filter.apply_filter_to_containers, source)) {
affectsToSourceContainer = false
}
}
}
filter.source = source;
filter = this.defineBreadCrumbPositions(filter, source);
if(!this.filters[source]) {
this.filters[source] = new mf.ChainFilter
}
this.filters[source].filter_prop.operator = filter.filter_prop.operator;
this.filters[source] = mf.ChainFilter.concatChains(this.filters[source], filter);
if(affectsToSourceContainer) {
this.setAffectedContainers(source, true)
}
};
mf.FilterManager.prototype.addPageFilter = function(filter, source) {
if(!(filter instanceof mf.ChainFilter)) {
filter = new mf.ChainFilter(filter)
}
filter.apply_filter_to_containers = "*";
this.addFilter(filter, source);
this.setAffectedContainers("*", true)
};
mf.FilterManager.prototype.changeSource = function(oldSource, newSource) {
if(oldSource != newSource && this.filters[oldSource]) {
this.filters[newSource] = this.filters[oldSource];
delete this.filters[oldSource]
}
this.containers[newSource] = {needUpdate:false};
goog.object.remove(this.containers, oldSource)
};
mf.FilterManager.prototype.clearFilters = function() {
goog.object.clear(this.filters)
};
mf.FilterManager.prototype.clearNonDrillDownFilters = function() {
var removedFilters = new mf.ChainFilter;
for(var source in this.filters) {
for(var j = 0;j < this.filters[source].filter_list.length;j++) {
if(!this.filters[source].filter_list[j].isDrillDown) {
removedFilters.addFilter(this.filters[source].filter_list[j]);
goog.array.removeAt(this.filters[source].filter_list, j);
this.setAffectedContainers(source, true)
}
}
}
return removedFilters
};
mf.FilterManager.prototype.getAffectedContainers = function() {
var affectedList = [];
for(var name in this.containers) {
if(this.containers[name].needUpdate === true) {
affectedList.push(name)
}
}
return affectedList
};
mf.FilterManager.prototype.defineBreadCrumbPositions = function(filter, source) {
var position = this.getBreadCrumbsCount(source);
for(var i = 0;i < filter.filter_list.length;i++) {
if(goog.isDefAndNotNull(filter.filter_list[i].disp_string) && !goog.isDefAndNotNull(filter.filter_list[i].breadcrumbs_pos)) {
filter.filter_list[i].breadcrumbs_pos = position++
}
}
return filter
};
mf.FilterManager.prototype.getBreadCrumbsCount = function(source) {
var breadcrumb = this.getBreadcrumbFilters(source);
return breadcrumb.filter_list.length
};
mf.FilterManager.prototype.getBreadcrumbFilters = function(source, pos) {
var sourceFilters = this.getFilters(source);
var breadCrumbFilters = new mf.ChainFilter;
for(var i = 0;i < sourceFilters.filter_list.length;i++) {
var currentFilter = sourceFilters.filter_list[i];
if(goog.isDefAndNotNull(currentFilter.breadcrumbs_pos) && (!goog.isDef(pos) || currentFilter.breadcrumbs_pos == pos)) {
breadCrumbFilters.addFilter(currentFilter)
}
}
return breadCrumbFilters
};
mf.FilterManager.prototype.getFilterByProperty = function(source, filterProperty, propertyValue) {
var filters = this.getFilters(source);
var result = goog.array.find(filters.filter_list, function(filter) {
return filter[filterProperty] == propertyValue
});
return result || new mf.ChainFilter
};
mf.FilterManager.prototype.getFilters = function(key) {
var result = new mf.ChainFilter;
for(var source in this.filters) {
for(var j = 0;j < this.filters[source].filter_list.length;j++) {
var apply_to;
var applyList = this.filters[source].filter_list[j].apply_filter_to_containers;
if(goog.isDefAndNotNull(applyList)) {
apply_to = goog.string.contains(applyList, key) || applyList === "*"
}else {
apply_to = key == source
}
if(apply_to) {
result.addFilter(this.filters[source].filter_list[j])
}
}
if(key == source) {
result.filter_prop.operator = this.filters[source].filter_prop.operator
}
}
return result
};
mf.FilterManager.prototype.getFiltersBySource = function(source) {
return this.filters[source]
};
mf.FilterManager.prototype.getInheritedFilters = function(key) {
var result = this.getFilters(key);
for(var j = result.getCountFilters() - 1;j >= 0;j--) {
if(!goog.isDefAndNotNull(result.filter_list[j].apply_filter_to_containers) || result.filter_list[j].apply_filter_to_containers == "*") {
goog.array.removeAt(result.filter_list, j)
}
}
return result
};
mf.FilterManager.prototype.hasLocalFilters = function(key) {
var result = false;
if(this.filters[key]) {
result = !this.filters[key].isEmpty()
}
return result
};
mf.FilterManager.prototype.removeFilter = function(filter, source) {
var filters = this.filters && this.filters[source] ? this.filters[source] : new mf.ChainFilter;
var applyTo = null;
filters.filter_list = goog.array.filter(filters.filter_list, function(filterItem) {
applyTo = filterItem.name == filter.name && filterItem.apply_filter_to_containers;
return filterItem.name != filter.name
});
this.setFilter(filters, source);
var affectedContainers = goog.isString(applyTo) ? applyTo.split(",") : source;
this.setAffectedContainers(affectedContainers, true)
};
mf.FilterManager.prototype.removeFiltersBySource = function(source, group_by_name) {
if(group_by_name) {
for(var _i = 0;_i < this.filters[source].filter_list.length;_i++) {
if(this.filters[source].filter_list[_i].name == group_by_name) {
this.filters[source].filter_list.splice(_i, 1);
_i--
}
}
if(!this.filters[source].filter_list.length) {
delete this.filters[source]
}
}else {
delete this.filters[source]
}
this.setAffectedContainers(source, true)
};
mf.FilterManager.prototype.removeInheritedFilters = function(key) {
for(var containerName in this.filters) {
if(!key || containerName == key) {
for(var i = this.filters[containerName].filter_list.length - 1;i >= 0;i--) {
var applyTo = this.filters[containerName].filter_list[i].apply_filter_to_containers;
if(goog.isDefAndNotNull(applyTo) && applyTo != "*") {
goog.array.removeAt(this.filters[containerName].filter_list, i);
this.setAffectedContainers(applyTo.split(","), true)
}
}
}
}
};
mf.FilterManager.prototype.removeLocalFilters = function() {
for(var containerName in this.filters) {
for(var i = this.filters[containerName].filter_list.length - 1;i >= 0;i--) {
var applyTo = this.filters[containerName].filter_list[i].apply_filter_to_containers;
if(goog.isNull(applyTo)) {
goog.array.removeAt(this.filters[containerName].filter_list, i);
this.setAffectedContainers(containerName, true)
}
}
}
};
mf.FilterManager.prototype.removePageFilters = function() {
for(var containerName in this.filters) {
for(var i = this.filters[containerName].filter_list.length - 1;i >= 0;i--) {
if(this.filters[containerName].filter_list[i].apply_filter_to_containers == "*") {
goog.array.removeAt(this.filters[containerName].filter_list, i);
this.setAffectedContainers("*", true)
}
}
}
};
mf.FilterManager.prototype.removePageFilterByName = function(filterName, isSortingFilter) {
if(!this.filters["page"]) {
return
}
var pageFilters = this.filters["page"].filter_list;
var oldLength = pageFilters.length;
this.filters["page"].filter_list = goog.array.filter(pageFilters, function(filterItem) {
var removeFilterItem;
if(isSortingFilter) {
removeFilterItem = filterItem.name == filterName && filterItem.isOnlySortFilter()
}else {
removeFilterItem = filterItem.name == filterName
}
return!removeFilterItem
});
if(this.filters["page"].filter_list.length < oldLength && !isSortingFilter) {
this.setAffectedContainers("*", true)
}
};
mf.FilterManager.prototype.removePageSortingFilterByName = function(filterName) {
this.removePageFilterByName(filterName, true)
};
mf.FilterManager.prototype.setAffectedContainers = function(name, state) {
if(name === "*") {
name = goog.object.getKeys(this.containers)
}
if(!goog.isArray(name)) {
name = [name]
}
for(var i = 0;i < name.length;i++) {
if(goog.isDef(this.containers[name[i]])) {
this.containers[name[i]].needUpdate = state
}
}
};
mf.FilterManager.prototype.setFilter = function(filter, source) {
this.removeFiltersBySource(source);
this.addFilter(filter, source);
this.setAffectedContainers(source, true)
};
mf.FilterManager.prototype.setFiltersFromAQS = function(filter, source) {
if(!filter || this.filters[source]) {
return
}
var existingFilters = this.getFilters(source);
var newFilters = new mf.ChainFilter;
newFilters.setFilterFromAQS(filter);
var addedFilters = new mf.ChainFilter;
for(var i = 0;i < newFilters.getCountFilters();i++) {
var filterExists = false;
for(var j = 0;j < existingFilters.getCountFilters();j++) {
if(newFilters.filter_list[i].name == existingFilters.filter_list[j].name) {
filterExists = true;
break
}
}
if(!filterExists && goog.isDefAndNotNull(newFilters.filter_list[i].value)) {
addedFilters.filter_list.push(newFilters.filter_list[i])
}
}
this.addFilter(addedFilters, source)
};
mf.FilterManager.prototype.setInheritedFilter = function(filter, source, target) {
if(!(filter instanceof mf.ChainFilter)) {
filter = new mf.ChainFilter(filter)
}
filter.apply_filter_to_containers = target.join(",");
this.removeInheritedFilters(source);
this.addFilter(filter, source);
this.setAffectedContainers(target, true)
};
mf.FilterManager.prototype.setInitialState = function(containersList, activeFilters) {
goog.object.clear(this.containers);
this.clearFilters();
for(var i = 0;i < containersList.length;i++) {
this.containers[containersList[i]] = {needUpdate:false};
if(activeFilters[containersList[i]]) {
this.addFilter(activeFilters[containersList[i]], containersList[i])
}
}
};
mf.FilterManager.prototype.truncateBreadcrumbFilters = function(pos, source) {
pos = parseInt(pos, 10);
for(var j = this.filters[source].filter_list.length - 1;j >= 0;j--) {
var currentFilter = this.filters[source].filter_list[j];
if(goog.isDefAndNotNull(currentFilter.breadcrumbs_pos) && currentFilter.breadcrumbs_pos >= pos) {
goog.array.removeAt(this.filters[source].filter_list, j);
this.setAffectedContainers(source, true)
}
}
};
mf.FilterManager.prototype.addContainer = function(contName) {
this.containers[contName] = {needUpdate:false}
};
mf.FilterManager.prototype.removeContainer = function(contName) {
goog.object.remove(this.containers, contName)
};
goog.provide("mf.Utils");
goog.require("goog.color");
mf.Utils.EMPTY_VALUE = "--";
mf.Utils.adjustmentLongString = function(value, maxLength) {
if(goog.isNumber(value)) {
value = value.toString()
}
if(!goog.isString(value)) {
throw new Error("Value is not string");
}
maxLength = parseInt(maxLength, 10);
if(!goog.isNumber(maxLength)) {
throw new Error("maxLength is not number");
}
var charToDisplay = Math.floor(maxLength / 2) - 2;
if(value.length - maxLength > 2) {
return value.substr(0, charToDisplay) + "..." + value.substr(value.length - 1 - charToDisplay)
}else {
return value
}
};
mf.Utils.blockElement = function(element) {
$(element).block()
};
mf.Utils.blockAll = function() {
this.blockElement("#" + mf.ui.Page.defaults.dashBoardId)
};
mf.Utils.unblockAll = function() {
this.unblockElement("#" + mf.ui.Page.defaults.dashBoardId)
};
mf.Utils.bulkUpdateGroupBy = function(target, groupBy) {
if(!goog.isArray(target)) {
target = [target]
}
for(var i = 0;i < target.length;i++) {
var container = this.getContainerByName(target[i]);
if(container) {
for(var componentName in container.components) {
var component = container.components[componentName];
if(component.datasrc && component.datasrc.group_by) {
component.datasrc.group_by = groupBy
}
}
mf.core.getInstance().getFilterManager().setAffectedContainers(target[i], true)
}
}
};
mf.Utils.callCoreMethodByName = function(name) {
if(goog.isFunction(mf.core.getInstance()[name])) {
return mf.core.getInstance()[name]()
}else {
return null
}
};
mf.Utils.executeMethod = function(scope, methodName, args) {
var calledFunction = mf.Utils.findMethod(methodName);
var result = null;
if(goog.isFunction(calledFunction)) {
result = calledFunction.apply(scope, [args])
}
return result
};
mf.Utils.findMethod = function(methodName) {
var calledFunction = null;
if(goog.isDefAndNotNull(methodName)) {
var splitNameOfFunc = methodName.split(".");
var _window = window;
for(var i = 0;i < splitNameOfFunc.length;i++) {
calledFunction = _window[splitNameOfFunc[i]];
if(typeof calledFunction === "function") {
break
}
_window = calledFunction
}
}
return calledFunction
};
mf.Utils.getAQSProxy = function() {
return mf.Utils.callCoreMethodByName("getAQSProxy")
};
mf.Utils.getCommandFactory = function() {
return mf.Utils.callCoreMethodByName("getCommandFactory")
};
mf.Utils.getComponentByName = function(name) {
var page = mf.Utils.getCore().getPage();
var dashBoard;
if(!page || !(dashBoard = page.getDashBoard())) {
return null
}
var containers = dashBoard.getContainersAsHash();
for(var contKey in containers) {
var container = containers[contKey];
for(var compKey in container.components) {
var component = container.components[compKey];
if(component.getName() == name) {
return component
}
}
}
return null
};
mf.Utils.getContainerByGroupId = function(groupId) {
var page = mf.Utils.getCore().getPage();
var dashBoard;
if(!page || !(dashBoard = page.getDashBoard())) {
return null
}
var containers = dashBoard.getContainersAsHash();
for(var contKey in containers) {
var container = containers[contKey];
if(container.getGroupId() == groupId) {
return container
}
}
return null
};
mf.Utils.getContainerByName = function(name) {
var page = mf.Utils.getCore().getPage();
var dashBoard;
if(!page || !(dashBoard = page.getDashBoard())) {
return null
}
var containers = dashBoard.getContainersAsHash();
for(var contKey in containers) {
var container = containers[contKey];
if(container.getName() == name) {
return container
}
}
return null
};
mf.Utils.getCore = function() {
return mf.core.getInstance()
};
mf.Utils.getFlyweightData = function(node) {
var removeSpace = /\s+/g;
var result = {};
var compress, elements, pair, i;
if(node && typeof node.getElement == "function") {
node = node.getElement()
}
while(node && node != document.documentElement) {
if(node.flyweightData && (compress = node.flyweightData.replace(removeSpace, "")).length) {
elements = compress.split(";");
for(i = 0;i < elements.length;i++) {
pair = elements[i].split(":");
if(pair[0].length) {
result[pair[0]] = pair.length > 1 ? pair[1] : ""
}
}
}
if(node.flyweightTrap && (compress = node.flyweightTrap.replace(removeSpace, "")).length) {
pair = compress.split(":");
if(pair[0].length && pair[0] in result) {
if(pair.length == 1) {
return result
}
elements = pair[1].split(",");
for(i = 0;i < elements.length;i++) {
if(elements[i] == result[pair[0]]) {
return result
}
}
}
}
node = node.parentNode
}
return result
};
mf.Utils.getFlyweightParams = function(node) {
var result = [];
if(node && typeof node.getElement == "function") {
node = node.getElement()
}
while(node && node != document.documentElement) {
if(node.flyweightObject) {
result.push(node.flyweightObject)
}
}
return result
};
mf.Utils.getPageDescrProxy = function() {
return mf.Utils.callCoreMethodByName("getPageDescrProxy")
};
mf.Utils.getImgByValue = function(type, value) {
return mf.Utils.getPageDescrProxy().getImgByValue(type, value)
};
mf.Utils.getParentByRole = function(object, parentRole) {
if(!object) {
return null
}
var parent = object.getParent();
while(parent) {
if(parent.getRole && parent.getRole() == parentRole) {
return parent
}
parent = parent.getParent()
}
return null
};
mf.Utils.getPathValue = function(path, obj, opt_errorMessage) {
if(!path) {
return obj
}
var value = goog.getObjectByName(path, obj);
if(goog.isNull(value) && opt_errorMessage) {
throw new Error(opt_errorMessage);
}else {
return value
}
};
mf.Utils.getTextSize = function(text) {
var str = goog.dom.createTextNode(text);
var obj = goog.dom.createElement("a");
goog.dom.appendChild(obj, str);
goog.dom.appendChild(document.body, obj);
var size = {"width":obj.offsetWidth, "height":obj.offsetHeight};
goog.dom.removeNode(obj);
return size
};
mf.Utils.getUserActionInfo = function(action, eventElement) {
var result = null;
var parent = eventElement;
var chain = ["component", "container", "page"];
if(!parent._user_actions) {
for(var i = 0;i < chain.length;i++) {
var tempParent = this.getParentByRole(eventElement, chain[i]);
if(tempParent && tempParent._user_actions) {
parent = tempParent;
break
}
}
}
if(parent._user_actions) {
var actions = parent._user_actions.user_action;
if(!goog.isArray(actions)) {
actions = [actions]
}
for(var i = 0;i < actions.length;i++) {
if(actions[i].type == action) {
result = actions[i];
break
}
}
}
return result
};
mf.Utils.inherits = function(childCtor, parentCtor) {
childCtor.creator = childCtor.prototype;
function tempCtor() {
}
tempCtor.prototype = parentCtor.prototype;
childCtor.superClass_ = parentCtor.prototype;
childCtor.prototype = new tempCtor;
childCtor.prototype.constructor = childCtor
};
mf.Utils.existsAndIsTrue = function(value) {
return value && mf.Utils.isTrue(value)
};
mf.Utils.isTrue = function(value) {
return value === true || value.toString().toLowerCase() === "true"
};
mf.Utils.existsAndIsFalse = function(value) {
return value && mf.Utils.isFalse(value)
};
mf.Utils.isFalse = function(value) {
return value === false || value.toString().toLowerCase() === "false"
};
mf.Utils.setAttributesForSelenium = function(element, role, opt_name) {
element.setAttribute("appRole", role);
if(opt_name) {
element.setAttribute("appName", opt_name)
}
};
mf.Utils.setHistory = function(key, value) {
var pageOptions = {};
pageOptions[key] = value;
var historyHelper = mf.core.getInstance().getHistoryHelper();
if(historyHelper) {
var page = mf.Utils.getCore().getPage();
if(page) {
historyHelper.preparePageOptions(page.getName(), pageOptions);
historyHelper.updateURL()
}
}
};
mf.Utils.getHistoryValueByKey = function(key) {
var historyHelper = mf.core.getInstance().getHistoryHelper();
return historyHelper.getValueByKey(key)
};
mf.Utils.simpleHash = function(value) {
var hash = value.length;
for(var i = 0;i < value.length;i++) {
var charCode = value.charCodeAt(i);
charCode = charCode * (i + 1);
charCode += 1E3;
hash = charCode ^ hash
}
return hash
};
mf.Utils.unblockElement = function(element) {
if(element) {
$(element).unblock()
}else {
$.unblockUI()
}
};
mf.Utils.executeComponentsClickFuncFromPageDescr = function(child) {
var component = this.getParentByRole(child, "component");
if(component && component.clickFunction) {
var clickFunction = component.clickFunction;
var aqsProxy = mf.core.getInstance().getAQSProxy();
if(aqsProxy && aqsProxy.aqs[clickFunction]) {
aqsProxy.aqs[clickFunction]()
}
}
};
mf.Utils.hideElement = function(element) {
if(element) {
goog.style.setStyle(element, "display", "none")
}
};
mf.Utils.showElement = function(element) {
if(element) {
goog.style.setStyle(element, "display", "")
}
};
mf.Utils.getRealWidthOfElements = function(elements) {
var totalWidth = 0;
for(var i = 0;i < elements.length;i++) {
if(elements[i] && typeof elements[i] != "undefined") {
var margins = goog.style.getMarginBox(elements[i]);
margins = margins.left + margins.right;
var borders = goog.style.getBorderBox(elements[i]);
borders = borders.left + borders.right;
totalWidth += goog.style.getSize(elements[i]).width + margins + borders
}
}
if(goog.userAgent.IE) {
totalWidth += elements.length
}
return totalWidth
};
mf.Utils.getRealHeightOfElements = function(elements) {
var totalHeight = 0;
for(var i = 0;i < elements.length;i++) {
if(elements[i] && typeof elements[i] != "undefined") {
var margins = goog.style.getMarginBox(elements[i]);
margins = margins.top + margins.bottom;
var paddings = goog.style.getPaddingBox(elements[i]);
paddings = paddings.top + paddings.bottom;
var borders = goog.style.getBorderBox(elements[i]);
borders = borders.top + borders.bottom;
totalHeight += goog.style.getSize(elements[i]).height + paddings + margins + borders
}
}
return totalHeight
};
mf.Utils.applyProperWidthToColumnForHeader = function(columnInfo, colEl, parent) {
var setWidth = false;
var hasMaxWidth = !!columnInfo.max_width && columnInfo.max_width.length > 0;
var hasMinWidth = !!columnInfo.min_width && columnInfo.min_width.length > 0;
switch(hasMaxWidth && hasMinWidth) {
case true:
if(parseInt(columnInfo.min_width) > 0) {
goog.style.setStyle(colEl, "min-width", parseInt(columnInfo.min_width).toString() + "%");
setWidth = true
}
if(parseInt(columnInfo.max_width) > 0) {
goog.style.setStyle(colEl, "max-width", parseInt(columnInfo.max_width).toString() + "%");
setWidth = true
}
if(!setWidth) {
goog.style.setStyle(parent._textEl, {"padding":"2px 20px"})
}
break;
case false:
var width = parseInt(columnInfo.width, 10).toString() + "%";
if(columnInfo.setFixedWidth) {
width = (parseInt(columnInfo.width, 10) * 12).toString() + "px"
}
if(columnInfo.width && parseInt(columnInfo.width, 10) > 0) {
goog.style.setStyle(colEl, {"width":width});
setWidth = true
}
if(!setWidth) {
goog.style.setStyle(parent._textEl, {"padding":"2px 20px"})
}
break
}
};
mf.Utils.generateTabsData = function(requestData, pageTabs, parentContOrCompName) {
var tabsName = requestData[0].name;
var activeGroupBy = requestData[0].group_by;
var activeContOrCompName = requestData[0].shown_cont_or_comp;
var hasItemName = pageTabs.items.item[0].item_name ? true : false;
var defaultSelectedItem;
if(hasItemName) {
var selected;
for(var i = 0;i < pageTabs.items.item.length;i++) {
var value = pageTabs.items.item[i].value;
var sepVal = value.split(",")[0];
if(pageTabs.selected == pageTabs.items.item[i].item_name) {
selected = sepVal
}
if(activeContOrCompName == pageTabs.items.item[i].item_name) {
activeContOrCompName = sepVal
}
}
defaultSelectedItem = selected
}else {
defaultSelectedItem = pageTabs.selected || pageTabs.items.item[0].value
}
var containers = [];
var items = [];
var itemsNameValueCont = [];
var wasSelected = false;
var defaultIndex = 0;
var j = 0;
for(var i = 0;i < pageTabs.items.item.length;i++) {
var curItem = pageTabs.items.item[i];
var curItemValue;
if(curItem.value.indexOf(",") >= 0) {
var severalContNames = curItem.value.split(",");
itemsNameValueCont.push(severalContNames);
curItemValue = severalContNames[0]
}else {
curItemValue = curItem.value;
itemsNameValueCont.push(curItemValue)
}
if(curItem.dependencies && mf.Utils.getAQSProxy() && !mf.Utils.getAQSProxy().isDependencyOk(curItem.dependencies)) {
continue
}
containers.push(curItemValue);
var addItem = {"cont_or_page_or_comp_name":curItemValue, "display_string":curItem.label, "selected":false, "item_name":curItem.item_name ? curItem.item_name : "", "prefix_by":curItem.prefix_by ? curItem.prefix_by : "", "img_path":curItem.img_path ? curItem.img_path : ""};
if(curItemValue == activeGroupBy || curItemValue == activeContOrCompName) {
wasSelected = true;
addItem.selected = true
}
if(curItemValue == defaultSelectedItem) {
defaultIndex = j
}
items.push(addItem);
j++
}
if(!wasSelected) {
items[defaultIndex].selected = true
}
var data = {name:tabsName, result:"SUCCESS", type:"tabs", data_type:"", component_title:"", containers:containers, namesOfContainersToReplace:itemsNameValueCont, data:items, use_parent_filters:pageTabs.use_parent_filters, tabContainerPlacement:pageTabs.tabContainerPlacement, hasItemName:hasItemName, event:{left_click:{ability:true, event_type:pageTabs.type || "replaceContainer", target_id:pageTabs.type ? items[defaultIndex].cont_or_page_or_comp_name : parentContOrCompName, source_id:""}}};
return data
};
mf.Utils.getMergedTabsData = function(generatedData, aqsData) {
for(var i in generatedData.data) {
for(var j in aqsData.data) {
if(generatedData.data[i].item_name == aqsData.data[j].name && generatedData.data[i].prefix_by == "pie") {
generatedData.data[i].chartData = aqsData.data[j]
}
}
}
aqsData.data = generatedData.data;
aqsData.containers = generatedData.containers;
aqsData.event = generatedData.event;
return aqsData
};
mf.Utils.opensTabsPopup = function(eventElement) {
if(eventElement && eventElement.leftClickInfo) {
var leftClick = eventElement.leftClickInfo;
if(leftClick.trendable || leftClick.distributable && leftClick.distributable.ability) {
return true
}
}
return false
};
mf.Utils.getNewTabsPopupIndex = function() {
var dataKey = mf.commands.OpenTabsPopupCommand.constants.TABS_POPUP_INDEX;
var dataStorage = mf.core.getInstance().getDataStorage();
var currentIndex = dataStorage.getData(dataKey);
currentIndex = goog.isDefAndNotNull(currentIndex) ? ++currentIndex : 0;
dataStorage.setData(dataKey, currentIndex);
return currentIndex
};
mf.Utils.processTabsPopupClosing = function() {
var dataKey = mf.commands.OpenTabsPopupCommand.constants.TABS_POPUP_INDEX;
var dataStorage = mf.core.getInstance().getDataStorage();
var currentIndex = dataStorage.getData(dataKey);
dataStorage.setData(dataKey, goog.isDefAndNotNull(currentIndex) && currentIndex > 0 ? --currentIndex : null)
};
mf.Utils.createHole = function(top, right, bottom, left) {
var newHole = {top:top, right:right, bottom:bottom, left:left};
return newHole
};
mf.Utils.applyColorToElement = function(element, color, colorText) {
if(!color || !element) {
return
}
if(colorText) {
element.style.color = color
}else {
element.style.backgroundColor = color;
var border_color = color;
if(color == "#FFFFFF") {
border_color = "#DEDDDD"
}
goog.style.setStyle(element, {"border-style":"solid", "border-width":"1px", "border-color":border_color})
}
};
mf.Utils.checkElementHasComponentNameField = function(dataField) {
if(dataField && dataField.getFieldName) {
var parentComp = dataField.parentComp ? dataField.parentComp : mf.Utils.getParentByRole(dataField, "component");
if(parentComp) {
var nameFields = mf.core.getInstance().getPageDescrProxy().getComponentNamedFields(parentComp.getName());
if(goog.isDefAndNotNull(nameFields) && !goog.array.isEmpty(nameFields)) {
var elemFieldName = dataField.getFieldName();
for(var i = 0;i < nameFields.length;i++) {
if(elemFieldName == nameFields[i]) {
return true
}
}
}
}
}
return false
};
mf.Utils.extend = function(first, second) {
for(var key in second) {
var element = second[key];
if(goog.isObject(element)) {
if(!first[key]) {
if(goog.isArray(second[key])) {
first[key] = []
}else {
first[key] = {}
}
}
mf.Utils.extend(first[key], second[key])
}else {
first[key] = second[key]
}
}
};
mf.Utils.getRGBAColor = function(color, opacity) {
var rgba = null;
var rgb = null;
if(goog.isDef(goog.color.names[color])) {
rgb = goog.color.hexToRgb(goog.color.names[color])
}else {
if(goog.color.isValidColor(color)) {
rgb = goog.color.hexToRgb(color)
}
}
if(goog.isDefAndNotNull(rgb)) {
rgba = "rgba(" + rgb.join(",") + "," + (opacity || "1") + ")"
}
return rgba
};
mf.Utils.buildLinearGradient = function(colorsData, range_divider, opacity) {
opacity = opacity || 1;
var gradient = {linearGradient:[0, "100%", 0, 0], stops:[]};
var rangeKeys = goog.object.getKeys(colorsData);
for(var i = 0;i < rangeKeys.length;i++) {
var rangeArray = rangeKeys[i].split("-");
for(var j = 0;j < rangeArray.length;j++) {
var color = colorsData[rangeKeys[i]];
var stop = [rangeArray[j] / parseInt(range_divider), mf.Utils.getRGBAColor(color, opacity)];
gradient.stops.push(stop)
}
}
return gradient
};
mf.Utils.refreshPage = function() {
mf.Utils.callCoreMethodByName("refreshPage")
};
mf.Utils.blockPage = function() {
mf.Utils.callCoreMethodByName("blockPage")
};
mf.Utils.unblockPage = function() {
mf.Utils.callCoreMethodByName("unblockPage")
};
goog.provide("mf.filter.FilterBuildingStrategy");
mf.filter.FilterBuildingStrategy = function() {
};
goog.addSingletonGetter(mf.filter.FilterBuildingStrategy);
mf.filter.FilterBuildingStrategy.prototype.getFilterForRequest = function(parent, commandType, opt_isSelfTarget, opt_useDataSrc, opt_useParentFilter) {
var drillDownFilters = this.getDrillDownFilter(parent, commandType, opt_isSelfTarget, opt_useDataSrc);
if(opt_useParentFilter) {
var parentFilter = this.getParentsFilters(parent);
drillDownFilters = mf.ChainFilter.concatChains(drillDownFilters, parentFilter)
}
drillDownFilters = mf.ChainFilter.concatChains(drillDownFilters, this.getInternalFilters(parent));
return drillDownFilters
};
mf.filter.FilterBuildingStrategy.prototype.getDrillDownFilter = function(parent, commandType, opt_isSelfTarget, opt_useDataSrc) {
return new mf.ChainFilter
};
mf.filter.FilterBuildingStrategy.prototype.getParentsFilters = function(parent) {
return parent.getParentsFilters ? parent.getParentsFilters() : new mf.ChainFilter
};
mf.filter.FilterBuildingStrategy.prototype.getInternalFilters = function(parent) {
return parent.getInternalFilters ? parent.getInternalFilters() : new mf.ChainFilter
};
goog.provide("mf.FilterStorage");
mf.FilterStorage = function(filterData) {
if(filterData.name) {
this.name = filterData.name
}
if(filterData.dtype) {
this.dtype = filterData.dtype
}
if(typeof filterData.value != "undefined") {
this.value = filterData.value
}
if(typeof filterData.value2 != "undefined") {
this.value2 = filterData.value2
}
if(filterData.sort_by) {
this.sort_by = filterData.sort_by
}
if(filterData.operator) {
this.operator = filterData.operator
}
if(filterData.global_operator) {
this.global_operator = filterData.global_operator
}
if(goog.isDefAndNotNull(filterData.disp_string)) {
this.disp_string = filterData.disp_string
}
if(goog.isDefAndNotNull(filterData.breadcrumbs_pos)) {
this.breadcrumbs_pos = filterData.breadcrumbs_pos
}
if(goog.isDefAndNotNull(filterData.isDrillDown)) {
this.isDrillDown = filterData.isDrillDown
}
if(goog.isDefAndNotNull(filterData.apply_filter_to_containers)) {
this.apply_filter_to_containers = filterData.apply_filter_to_containers
}
};
mf.FilterStorage.concatFilters_old = function(filters1, filters2) {
if(filters2 && goog.isArray(filters2) && filters1 && goog.isArray(filters1)) {
var filters1Copy = goog.array.clone(filters1);
var filters2Copy = goog.array.clone(filters2);
filters2Copy = mf.FilterStorage.removeDuplicate_old(filters2Copy, filters1Copy);
filters1Copy = goog.array.concat(filters1Copy, filters2Copy);
return filters1Copy
}else {
if(filters1 && goog.isArray(filters1)) {
return filter1
}else {
if(filters2 && goog.isArray(filters2)) {
return filter2
}
}
}
return[]
};
mf.FilterStorage.removeDuplicate_old = function(filters1, filters2, _bIgnoreDuplicateNames) {
var bIgnoreDuplicateNames = _bIgnoreDuplicateNames || false;
if(filters2 && goog.isArray(filters2) && filters1 && goog.isArray(filters1) && !goog.array.isEmpty(filters1) && !goog.array.isEmpty(filters2)) {
var filters1Copy = goog.array.clone(filters1);
var filters2Copy = goog.array.clone(filters2);
for(var i = 0;i < filters2Copy.length;i++) {
var filter2 = filters2Copy[i];
for(var j = 0;j < filters1Copy.length;j++) {
var filter1 = filters1Copy[j];
var bNeedToRemove = bIgnoreDuplicateNames ? filter2.isNameAndBreadCrumbEqual(filter1) : filter2.isEqual(filter1);
if(bNeedToRemove) {
goog.array.removeAt(filters1Copy, j);
break
}
}
}
return filters1Copy
}else {
if(filters1 && goog.isArray(filters1)) {
return goog.array.clone(filters1)
}
}
return[]
};
mf.FilterStorage.getDrillDownFilters_old = function(filters) {
var drillDownFilters = [];
for(var key in filters) {
if(filters[key].isDrillDown) {
drillDownFilters.push(filters[key])
}
}
if(drillDownFilters.length > 0) {
return drillDownFilters
}
return null
};
mf.FilterStorage.convertFiltersToRequest = function(filters, mod_filter) {
for(var i = 0;i < filters.length;i++) {
if(filters[i].getFilterForRequest) {
filters[i] = filters[i].getFilterForRequest(mod_filter)
}
}
return filters
};
mf.FilterStorage.convertFiltersFromRequest = function(aqsFilters) {
var filters = [];
for(var key in aqsFilters) {
var filter = aqsFilters[key];
filters.push(new mf.FilterStorage({name:filter.name, dtype:filter.dtype, value:filter.value, value2:filter.value2, sort_by:filter.sort_by, operator:filter.operator, global_operator:filter.global_operator, disp_string:filter.disp_string, breadcrumbs_pos:filter.breadcrumbs_pos, isDrillDown:filter.isDrillDown}))
}
return filters
};
mf.FilterStorage.prototype.name = null;
mf.FilterStorage.prototype.dtype = null;
mf.FilterStorage.prototype.sort_by = null;
mf.FilterStorage.prototype.operator = null;
mf.FilterStorage.prototype.value = null;
mf.FilterStorage.prototype.value2 = null;
mf.FilterStorage.prototype.displayValue = null;
mf.FilterStorage.prototype.isDrillDown = null;
mf.FilterStorage.prototype.apply_filter_to_containers = null;
mf.FilterStorage.prototype.disp_string = null;
mf.FilterStorage.prototype.breadcrumbs_pos = null;
mf.FilterStorage.prototype.isDrillDown = null;
mf.FilterStorage.prototype.global_operator = null;
mf.FilterStorage.prototype.getFilterForRequest = function(mod_filter) {
var filter = {};
if(this.name) {
filter.name = this.name
}
if(this.dtype) {
filter.dtype = this.dtype
}
if(typeof this.value != "undefined" && this.value != null) {
filter.value = this.value
}
if(typeof this.value2 != "undefined" && this.value2 != null) {
filter.value2 = this.value2
}
if(this.sort_by) {
filter.sort_by = this.sort_by
}
if(this.operator) {
filter.operator = this.operator
}
if(this.global_operator) {
filter.global_operator = this.global_operator
}
if(this.disp_string) {
filter.disp_string = this.disp_string
}
if(goog.isDefAndNotNull(this.breadcrumbs_pos)) {
filter.breadcrumbs_pos = this.breadcrumbs_pos
}
if(goog.isDefAndNotNull(this.isDrillDown)) {
filter.isDrillDown = this.isDrillDown
}
if(this.apply_filter_to_containers) {
filter.apply_filter_to_containers = this.apply_filter_to_containers
}
for(var key in mod_filter) {
if(filter[key]) {
filter[key] = mod_filter[key]
}
}
return filter
};
mf.FilterStorage.prototype.isEqual = function(filter) {
if(this.name == filter.name && this.dtype == filter.dtype && this.operator == filter.operator && this.value == filter.value && this.value2 == filter.value2 && this.sort_by == filter.sort_by && this.disp_string == filter.disp_string && this.breadcrumbs_pos == filter.breadcrumbs_pos) {
return true
}
return false
};
mf.FilterStorage.prototype.isNameEqual = function(filter) {
if(this.name == filter.name) {
return true
}
return false
};
mf.FilterStorage.prototype.isNameAndBreadCrumbEqual = function(filter) {
if(this.name == filter.name && this.disp_string == filter.disp_string) {
return true
}
return false
};
mf.FilterStorage.prototype.isPageFilter = function() {
if(this.apply_filter_to_containers == "*") {
return true
}
return false
};
mf.FilterStorage.prototype.isOnlySortFilter = function() {
if(this.sort_by && this.value === null) {
return true
}
return false
};
mf.FilterStorage.prototype.isInheritedAndDoesNotBelongToCont = function(containerName) {
var appToCont = this.apply_filter_to_containers;
if(appToCont && appToCont.indexOf(",") != -1 && (appToCont.indexOf(containerName) == -1 || appToCont.indexOf(containerName) > 0)) {
return true
}
return false
};
goog.provide("mf.filter.FilterActionBarButtonBuildingStrategy");
goog.require("mf.filter.FilterBuildingStrategy");
goog.require("mf.FilterStorage");
mf.filter.FilterActionBarButtonBuildingStrategy = function() {
};
goog.inherits(mf.filter.FilterActionBarButtonBuildingStrategy, mf.filter.FilterBuildingStrategy);
goog.addSingletonGetter(mf.filter.FilterActionBarButtonBuildingStrategy);
mf.filter.FilterActionBarButtonBuildingStrategy.prototype.getDrillDownFilter = function(parent, commandType, opt_isSelfTarget, opt_useDataSrc) {
var filters = new mf.ChainFilter;
var table = mf.Utils.getParentByRole(parent, "table");
if(commandType == "updateContainer") {
var container = mf.Utils.getParentByRole(table, "container");
return mf.core.getInstance().getFilterManager().getFilters(container.getName())
}else {
if(commandType != "openPopup" && commandType != "modalDialog") {
return filters
}
}
var selectedRowsId = table.view.getcurrentSelectedRowsIds();
if(selectedRowsId.length === 0) {
return filters
}
var selectedRowId = selectedRowsId[0];
var columnName = table.model.tblKey.field_name;
var component = mf.Utils.getParentByRole(table, "component");
if(component) {
var filterObj = new mf.FilterStorage({name:columnName, dtype:component.getDatasrc().device_type, value:selectedRowId});
filterObj.isDrillDown = true;
filters.addFilter(filterObj)
}
return filters
};
goog.provide("mf.ui.BaseComponentRenderer");
mf.ui.BaseComponentRenderer = function() {
};
goog.addSingletonGetter(mf.ui.BaseComponentRenderer);
mf.ui.BaseComponentRenderer.prototype.createDom = function(parent) {
var dom = parent.getDomHelper();
var element = dom.createDom("div");
return element
};
mf.ui.BaseComponentRenderer.prototype.decorate = function(parent, element) {
return element
};
goog.provide("mf.ui.BaseComponent");
goog.require("goog.ui.Component");
goog.require("mf.ui.BaseComponentRenderer");
mf.ui.BaseComponent = function(opt_renderer, opt_domHelper) {
goog.base(this, opt_domHelper);
this.renderer_ = opt_renderer ? opt_renderer : mf.ui.BaseComponentRenderer.getInstance()
};
goog.inherits(mf.ui.BaseComponent, goog.ui.Component);
mf.ui.BaseComponent.prototype.renderer_ = null;
mf.ui.BaseComponent.prototype.getRenderer = function() {
return this.renderer_
};
mf.ui.BaseComponent.prototype.createDom = function() {
var element = this.getRenderer().createDom(this);
this.setElementInternal(element);
return element
};
mf.ui.BaseComponent.prototype.decorateInternal = function(element) {
element = this.getRenderer().decorate(this, element);
goog.base(this, "decorateInternal", element)
};
mf.ui.BaseComponent.prototype.disposeInternal = function() {
goog.base(this, "disposeInternal");
delete this.renderer_
};
mf.ui.BaseComponent.prototype.getGUIFactory = function() {
return mf.GUIFactory.getInstance()
};
mf.ui.BaseComponent.prototype.forEachChildRight = function(f, opt_obj) {
if(this.children_) {
goog.array.forEachRight(this.children_, f, opt_obj)
}
};
goog.provide("mf.ui.dialog.ModalDialogRenderer");
mf.ui.dialog.ModalDialogRenderer = function() {
};
goog.addSingletonGetter(mf.ui.dialog.ModalDialogRenderer);
mf.ui.dialog.ModalDialogRenderer.prototype.createDom = function(parent) {
var dom = parent.getDomHelper();
var element = dom.createDom("div", "b-modal-dialog g-shadow", parent._titleHeader = dom.createDom("div", "b-modal-dialog-title", parent._titleCommonEl = dom.createDom("span"), parent._titleInfoEl = dom.createDom("span", "b-modal-dialog-title-info")), parent._contentEl = dom.createDom("div", "b-modal-dialog-content"), parent._buttonsEl = dom.createDom("div", "b-filter-table-buttons"));
return element
};
goog.provide("mf.constants");
mf.constants.cursorStyle = {WAIT:"wait", BUSY:"wait", AUTO:"auto", NORMAL:"auto", POINTER:"pointer", LINK:"pointer", DEFAULT:"default"};
mf.constants.SHOW = {ON:true, OFF:false};
mf.constants.showStates = {COLLAPSE:"1", NORMAL:"2", EXPAND:"3", HIDDEN:"4"};
mf.constants.direction = {TOP:1, RIGHT:2, BOTTOM:3, LEFT:4};
mf.constants.sorting = {ASC:"asc", DESC:"desc", NOT_SORTING:"not-sorting", RESTRICT_SORTING:"restrict-sorting"};
mf.constants.vizualization = {GREENBAR:"greenbar", PERCENTBAR:"percentbar", FIXED_DISTRIBUTION:"fixed_distribution", SQUISHED_HISTOGRAM:"squished_histogram", DEFAULT:"default"};
mf.constants.ADD_UPDATE_FILTER_ON_HIGHLIGHTED_ROW = "ADD_UPDATE_FILTER_ON_HIGHLIGHTED_ROW";
mf.constants.REMOVE_FILTER_ON_UNHIGHLIGHTED_ROW = "REMOVE_FILTER_ON_UNHIGHLIGHTED_ROW";
mf.constants.TAB_VALUE_CHANGED = "TAB_VALUE_CHANGED";
mf.constants.COLUMN_FILTER_CHANGED = "COLUMN_FILTER_CHANGED";
mf.constants.ADD_UPDATE_FILTER = "ADD_UPDATE_FILTER";
mf.constants.ADD_UPDATE_PAGE_FILTER = "ADD_UPDATE_PAGE_FILTER";
mf.constants.REMOVE_FILTER = "REMOVE_FILTER";
mf.constants.MF_APPEND_INHERITED_FILTER = "MF_APPEND_INHERITED_FILTER";
mf.constants.MF_UPDATE_INHERITED_FILTER = "MF_UPDATE_INHERITED_FILTER";
mf.constants.MF_REMOVE_INHERITED_FILTERS = "MF_REMOVE_INHERITED_FILTERS";
mf.constants.MF_REMOVE_LOCAL_FILTERS = "MF_REMOVE_LOCAL_FILTERS";
mf.constants.MF_UPDATE_PAGE_FILTER = "MF_UPDATE_PAGE_FILTER";
mf.constants.MF_SET_DATASRC_GROUP_BY = "MF_SET_DATASRC_GROUP_BY";
mf.constants.QUERY_NAME_DELIMITER = "-";
goog.provide("mf.ui.dialog.ModalDialog");
goog.require("mf.constants");
goog.require("mf.ui.BaseComponent");
goog.require("mf.ui.dialog.ModalDialogRenderer");
goog.require("goog.events.EventType");
goog.require("goog.events.Event");
mf.ui.dialog.ModalDialog = function(opt_renderer) {
goog.base(this, opt_renderer || mf.ui.dialog.ModalDialogRenderer.getInstance())
};
goog.inherits(mf.ui.dialog.ModalDialog, mf.ui.BaseComponent);
mf.ui.dialog.ModalDialog.Events = {OK:"modal-dialog-ok", CANCEL:"modal-dialog-cancel"};
mf.ui.dialog.ModalDialog.ButtonTypes = {OK:"button-type-ok", CANCEL:"button-type-cancel"};
mf.ui.dialog.ModalDialog.prototype._role = "modaldialog";
mf.ui.dialog.ModalDialog.prototype._buttons = null;
mf.ui.dialog.ModalDialog.prototype._width = 400;
mf.ui.dialog.ModalDialog.prototype._height = 200;
mf.ui.dialog.ModalDialog.prototype._isShowed = false;
mf.ui.dialog.ModalDialog.prototype.addButton = function(type, text) {
var buttonRenderer = goog.ui.ControlRenderer.getCustomRenderer(goog.ui.ButtonRenderer, "b-button-modal-dialog");
var uiButton = new goog.ui.Button(text, buttonRenderer);
this.addChild(uiButton);
uiButton.render(this._buttonsEl);
var button = uiButton.getContentElement();
button.mfType = type;
this.getHandler().listen(button, goog.events.EventType.CLICK, this._onButtonClick);
if(!this._buttons) {
this._buttons = []
}
this._buttons.push(button)
};
mf.ui.dialog.ModalDialog.prototype._onButtonClick = function(e) {
var button = e.target;
var buttonType = button.mfType;
if(buttonType && this.clickHandlerInternal(buttonType, e) !== false) {
this.hide();
var eventType = buttonType == mf.ui.dialog.ModalDialog.ButtonTypes.CANCEL ? mf.ui.dialog.ModalDialog.Events.CANCEL : mf.ui.dialog.ModalDialog.Events.OK;
var event = new goog.events.Event(eventType);
event.buttonType = buttonType;
this.dispatchEvent(event);
this.dispose()
}
};
mf.ui.dialog.ModalDialog.prototype.clickHandlerInternal = function(buttonType, e) {
return true
};
mf.ui.dialog.ModalDialog.prototype.setWidth = function(width) {
this._width = width
};
mf.ui.dialog.ModalDialog.prototype.setHeight = function(height) {
this._height = height
};
mf.ui.dialog.ModalDialog.prototype.show = function() {
$.blockUI({message:this.getElement(), css:{width:this._width, cursor:mf.constants.cursorStyle.AUTO, border:""}, centerX:true, centerY:true});
var self = this;
$(".blockOverlay").click(function() {
self.blink(self.getElement())
});
this._afterShow();
this._isShowed = true
};
mf.ui.dialog.ModalDialog.prototype._afterShow = function() {
if(goog.userAgent.IE && goog.userAgent.determineVersion_() == "7.0") {
goog.style.setStyle(this._titleHeader, "width", goog.style.getSize(this._contentEl).width + "px")
}
};
mf.ui.dialog.ModalDialog.prototype.hide = function() {
$.unblockUI();
this._isShowed = false
};
mf.ui.dialog.ModalDialog.prototype.isShowed = function() {
return this._isShowed
};
mf.ui.dialog.ModalDialog.prototype.blink = function(el) {
goog.style.setStyle(el, "border", "1px solid #F7F9FD");
setTimeout(function() {
goog.style.setStyle(el, "border", "1px solid #000000")
}, 100)
};
mf.ui.dialog.ModalDialog.prototype.disposeInternal = function() {
goog.base(this, "disposeInternal");
this._titleHeader = null;
this._titleCommonEl = null;
this._titleInfoEl = null;
this._contentEl = null;
this._buttonsEl = null
};
goog.provide("mf.ui.dialog.ActionBarModalDialog");
goog.require("mf.ui.dialog.ModalDialog");
mf.ui.dialog.ActionBarModalDialog = function(opt_renderer) {
goog.base(this, opt_renderer)
};
goog.inherits(mf.ui.dialog.ActionBarModalDialog, mf.ui.dialog.ModalDialog);
mf.ui.dialog.ActionBarModalDialog.prototype.getDataForRequest = function() {
var requestData = {"src":{"mode":"", "classification":"", "clear":false}};
return requestData
};
mf.ui.dialog.ActionBarModalDialog.prototype.getTitleStrings = function(keyIds, componentName, action) {
var titleCommonText;
if(keyIds.length < 2) {
titleCommonText = action + " " + componentName + ": "
}else {
titleCommonText = action + " " + keyIds.length + " " + componentName + "s: "
}
return titleCommonText
};
goog.provide("mf.ui.dialog.WarningModalDialogRenderer");
mf.ui.dialog.WarningModalDialogRenderer = function() {
};
goog.inherits(mf.ui.dialog.WarningModalDialogRenderer, mf.ui.dialog.ModalDialogRenderer);
goog.addSingletonGetter(mf.ui.dialog.WarningModalDialogRenderer);
mf.ui.dialog.WarningModalDialogRenderer.prototype.createDom = function(parent) {
var dom = parent.getDomHelper();
var element = goog.base(this, "createDom", parent);
parent._contentDataEl = dom.createDom("table", null, dom.createDom("tbody", null, dom.createDom("tr", null, dom.createDom("td", {"valign":"top"}, dom.createDom("img", {"src":"/images/warning-icon-large.gif", "class":"b-modal-dialog-warning-img"})), parent._messageTextEl = dom.createDom("td", {"valign":"top"}))));
parent._contentEl.appendChild(parent._contentDataEl);
return element
};
goog.provide("mf.ui.dialog.WarningModalDialog");
goog.require("mf.ui.dialog.ActionBarModalDialog");
goog.require("mf.ui.dialog.WarningModalDialogRenderer");
mf.ui.dialog.WarningModalDialog = function(opt_renderer) {
goog.base(this, mf.ui.dialog.WarningModalDialogRenderer.getInstance())
};
goog.inherits(mf.ui.dialog.WarningModalDialog, mf.ui.dialog.ActionBarModalDialog);
mf.ui.dialog.WarningModalDialog.prototype.setData = function(titleCommonText, titleInfoText, contentText) {
goog.dom.setTextContent(this._titleCommonEl, titleCommonText);
goog.dom.setTextContent(this._titleInfoEl, titleInfoText);
this._messageTextEl.innerHTML = contentText
};
goog.provide("mf.ui.dialog.ExportAllModalDialog");
goog.require("mf.ui.dialog.WarningModalDialog");
mf.ui.dialog.ExportAllModalDialog = function() {
mf.ui.dialog.WarningModalDialog.call(this)
};
goog.inherits(mf.ui.dialog.ExportAllModalDialog, mf.ui.dialog.WarningModalDialog);
mf.ui.dialog.ExportAllModalDialog.prototype.setData = function() {
var titleStrings = "Warning";
var txt = "";
var messageTextEl = "Export all may take a long time. Continue?";
goog.base(this, "setData", titleStrings, txt, messageTextEl);
this.addButton(mf.ui.dialog.ModalDialog.ButtonTypes.OK, "Ok");
this.addButton(mf.ui.dialog.ModalDialog.ButtonTypes.CANCEL, "Cancel")
};
goog.provide("mf.ui.dialog.DeleteModalDialog");
goog.require("mf.ui.dialog.WarningModalDialog");
mf.ui.dialog.DeleteModalDialog = function() {
mf.ui.dialog.WarningModalDialog.call(this)
};
goog.inherits(mf.ui.dialog.DeleteModalDialog, mf.ui.dialog.WarningModalDialog);
mf.ui.dialog.DeleteModalDialog.prototype.setData = function(keyIds, componentName, filters) {
var multiple = keyIds.length > 1;
var titleStrings = this.getTitleStrings(keyIds, componentName, "Delete");
if(componentName != "Event") {
componentName = "Discovered " + componentName
}
var messageTextEl = "Delete the " + (multiple ? keyIds.length : "") + " selected " + componentName.toLowerCase() + (multiple ? "s" : "") + "?";
if(keyIds.length == 1) {
var txt = mf.ui.table.formatContainerTitleChain(filters)
}
if(keyIds.length != 1 || goog.string.isEmpty(txt)) {
titleStrings = titleStrings.substr(0, titleStrings.length - 2)
}
mf.ui.dialog.DeleteModalDialog.superClass_.setData.call(this, titleStrings, txt, messageTextEl);
this.addButton(mf.ui.dialog.ModalDialog.ButtonTypes.OK, "Delete");
this.addButton(mf.ui.dialog.ModalDialog.ButtonTypes.CANCEL, "Cancel")
};
mf.ui.dialog.DeleteModalDialog.prototype.getDataForRequest = function() {
var requestData = {"src":{"mode":"", "classification":"", "clear":true}};
return requestData
};
goog.provide("mf.ui.control.InputFieldMultipartRenderer");
goog.require("mf.Utils");
mf.ui.control.InputFieldMultipartRenderer = function() {
};
goog.addSingletonGetter(mf.ui.control.InputFieldMultipartRenderer);
mf.ui.control.InputFieldMultipartRenderer.prototype.createDom = function(parent) {
var dom = parent.getDomHelper();
var element = dom.createDom("div", null, parent._inputRootEl = dom.createDom("span", "b-filter-table-ip-input"), parent._errorPaneEl = dom.createDom("div", "b-filter-table-invalid-text", parent._errorText));
goog.style.setElementShown(parent._errorPaneEl, false);
var fieldOptions = {"class":"b-filter-table-ip-cell", "type":"text", "size":parent._fieldSize, "maxLength":parent._fieldSize};
parent._fields = [];
for(var i = 0;i < parent._fieldCount;i++) {
var inputField = dom.createDom("input", fieldOptions);
mf.Utils.setAttributesForSelenium(inputField, "inputField", "inputField");
inputField.mfNumber = i;
parent._fields.push(inputField);
parent._inputRootEl.appendChild(inputField);
if(i + 1 != parent._fieldCount) {
var separator = dom.createDom("span", "b-filter-table-ip-cell-divider", dom.htmlToDocumentFragment(parent._fieldSeparator));
parent._inputRootEl.appendChild(separator)
}
}
return element
};
goog.provide("mf.ui.control.InputFieldBase");
goog.require("mf.ui.BaseComponent");
mf.ui.control.InputFieldBase = function(opt_renderer) {
goog.base(this, opt_renderer)
};
goog.inherits(mf.ui.control.InputFieldBase, mf.ui.BaseComponent);
mf.ui.control.InputFieldBase.prototype.validateKeyCode = function(keyCode) {
return true
};
goog.provide("mf.ui.control.InputFieldMultipart");
goog.require("mf.ui.control.InputFieldBase");
goog.require("mf.ui.control.InputFieldMultipartRenderer");
goog.require("goog.userAgent.product");
goog.require("goog.dom.selection");
goog.require("goog.events.EventType");
mf.ui.control.InputFieldMultipart = function(opt_renderer) {
goog.base(this, opt_renderer || mf.ui.control.InputFieldMultipartRenderer.getInstance())
};
goog.inherits(mf.ui.control.InputFieldMultipart, mf.ui.control.InputFieldBase);
mf.ui.control.InputFieldMultipart.Event = {CHANGE_FIELD_VALUE:"input-field-multipart_change-field-value"};
mf.ui.control.InputFieldMultipart.prototype._fieldCount = 0;
mf.ui.control.InputFieldMultipart.prototype._fields = null;
mf.ui.control.InputFieldMultipart.prototype._fieldSeparator = "";
mf.ui.control.InputFieldMultipart.prototype._fieldSize = 0;
mf.ui.control.InputFieldMultipart.prototype._errorText = "Error";
mf.ui.control.InputFieldMultipart.prototype._processingBlur = false;
mf.ui.control.InputFieldMultipart.prototype._focusCounter = 0;
mf.ui.control.InputFieldMultipart.prototype._defaultValue = "0";
mf.ui.control.InputFieldMultipart.prototype.enterDocument = function() {
if(this._fields) {
for(var i = 0;i < this._fieldCount;i++) {
this.getHandler().listen(this._fields[i], goog.events.EventType.KEYUP, this._onKeyUp);
this.getHandler().listen(this._fields[i], goog.events.EventType.KEYDOWN, this._onKeyDown);
this.getHandler().listen(this._fields[i], goog.events.EventType.BLUR, this._onBlur);
this.getHandler().listen(this._fields[i], goog.events.EventType.FOCUS, this._onFocus);
if(goog.userAgent.IE || goog.userAgent.product.SAFARI) {
this.getHandler().listen(this._fields[i], "paste", this._onPaste)
}
}
}
};
mf.ui.control.InputFieldMultipart.prototype._onPaste = function(e) {
var pastedText = goog.userAgent.IE ? window.clipboardData.getData("Text") : e.clipboardData.getData("text/plain");
if(pastedText) {
this.setValue(pastedText)
}
e.preventDefault();
return false
};
mf.ui.control.InputFieldMultipart.prototype._onKeyDown = function(e) {
var returnValue;
if(e.ctrlKey && e.keyCode == 86 || e.shiftKey && e.keyCode == 45) {
return returnValue
}
switch(e.keyCode) {
case 8:
if(e.target.value.length == 0 && e.target.mfNumber > 0) {
this._fields[e.target.mfNumber - 1].focus()
}
;
case 9:
;
case 13:
;
case 27:
;
case 35:
;
case 36:
;
case 37:
;
case 39:
;
case 46:
return returnValue;
default:
var modifyKeys = {shift:e.shiftKey, ctrl:e.ctrlKey, alt:e.altKey};
returnValue = this._onKeyDownInternal(e.keyCode, e.target, e.target.mfNumber, modifyKeys);
break
}
if(returnValue === false) {
e.preventDefault()
}
return returnValue
};
mf.ui.control.InputFieldMultipart.prototype._onKeyUp = function(e) {
if(e.target.value.length == this._fieldSize && goog.dom.selection.getStart(e.target) == goog.dom.selection.getEnd(e.target) && this.validateValue(e, e.target, e.target.value) && e.target.mfNumber + 1 < this._fieldCount) {
this._fields[e.target.mfNumber + 1].focus()
}
};
mf.ui.control.InputFieldMultipart.prototype._onKeyDownInternal = function(keyCode, field, fieldNumber, modifyKeys) {
return this.validateKeyCode(keyCode, modifyKeys.shift)
};
mf.ui.control.InputFieldMultipart.prototype._onBlur = function(e) {
this._focusCounter--;
if(this._processingBlur || !e.target.value) {
return
}
this._processingBlur = true;
var returnResult = this.validateValue(e, e.target, e.target.value);
return returnResult
};
mf.ui.control.InputFieldMultipart.prototype._onFocus = function(e) {
this._focusCounter++
};
mf.ui.control.InputFieldMultipart.prototype.validateValue = function(e, field, value) {
var returnValue = this.validateValueInternal(value);
this.showError(!returnValue);
if(!returnValue) {
var self = this;
setTimeout(function() {
field.focus();
field.select();
self._processingBlur = false
}, 0)
}else {
this._processingBlur = false;
this.dispatchEvent(mf.ui.control.InputFieldMultipart.Event.CHANGE_FIELD_VALUE)
}
return returnValue
};
mf.ui.control.InputFieldMultipart.prototype.validateValueInternal = function(value) {
return true
};
mf.ui.control.InputFieldMultipart.prototype.getValue = function() {
var returnValue = "";
if(this._fields) {
for(var i = 0;i < this._fieldCount;i++) {
if(!this._fields[i].value) {
this._fields[i].value = this._defaultValue
}
returnValue += this._fields[i].value;
if(i + 1 != this._fieldCount) {
returnValue += this._fieldSeparator
}
}
}
return returnValue
};
mf.ui.control.InputFieldMultipart.prototype.setValue = function(value) {
var fieldValues = this.parseValue(value);
if(!fieldValues) {
return
}
for(var key in this._fields) {
if(fieldValues[key]) {
this._fields[key].value = fieldValues[key]
}else {
this._fields[key].value = ""
}
}
};
mf.ui.control.InputFieldMultipart.prototype.parseValue = function(value) {
var reg = this.getRegexpForParsing();
var result = [];
var resArray;
while((resArray = reg.exec(value)) != null) {
if(resArray[1]) {
if(!this.validateValueInternal(resArray[1])) {
continue
}
if(resArray[1].length > this._fieldSize) {
resArray[1] = resArray[1].substring(0, this._fieldSize)
}
result.push(resArray[1])
}
}
return result.length ? result : null
};
mf.ui.control.InputFieldMultipart.prototype.getRegexpForParsing = goog.abstractMethod;
mf.ui.control.InputFieldMultipart.prototype.getExtendedValue = function() {
return""
};
mf.ui.control.InputFieldMultipart.prototype.nextElementFocus = function(fieldIndex) {
if(!this._fields) {
return
}
fieldIndex++;
if(fieldIndex != this._fields.length) {
this._fields[fieldIndex].focus();
this._fields[fieldIndex].select()
}
};
mf.ui.control.InputFieldMultipart.prototype.setFocus = function() {
if(!this._fields) {
return
}
this._fields[0].focus();
this._fields[0].select()
};
mf.ui.control.InputFieldMultipart.prototype.showError = function(isError) {
if(!this._errorPaneEl) {
return
}
this._errorPaneEl.style.display = isError ? "" : "none";
if(isError) {
goog.dom.classes.add(this._inputRootEl, "b-filter-table-input-red")
}else {
goog.dom.classes.remove(this._inputRootEl, "b-filter-table-input-red")
}
};
mf.ui.control.InputFieldMultipart.prototype.isEmpty = function() {
for(var key in this._fields) {
if(this._fields[key].value) {
return false
}
}
return true
};
mf.ui.control.InputFieldMultipart.prototype.isFocused = function() {
return this._focusCounter > 0
};
mf.ui.control.InputFieldMultipart.prototype.getFieldValues = function() {
var values = [];
for(var key in this._fields) {
values.push(this._fields[key].value)
}
return values
};
goog.provide("mf.ui.control.InputFieldNumericRenderer");
goog.require("mf.Utils");
mf.ui.control.InputFieldNumericRenderer = function() {
};
goog.addSingletonGetter(mf.ui.control.InputFieldNumericRenderer);
mf.ui.control.InputFieldNumericRenderer.prototype.createDom = function(parent) {
var dom = parent.getDomHelper();
parent._fields = [];
var fieldOptions = {"class":"b-filter-table-input-text-normal", "type":"text", "size":parent._fieldSize, "maxLength":parent._maxLength};
var inputField = dom.createDom("input", fieldOptions);
mf.Utils.setAttributesForSelenium(inputField, "inputField", "inputField");
parent._fields.push(inputField);
return inputField
};
goog.provide("mf.ui.control.InputFieldNumeric");
goog.require("mf.ui.control.InputFieldMultipart");
goog.require("mf.ui.control.InputFieldNumericRenderer");
mf.ui.control.InputFieldNumeric = function(minValue, maxValue, fractDigits) {
goog.base(this, mf.ui.control.InputFieldNumericRenderer.getInstance());
if(minValue) {
this._minValue = minValue
}
if(maxValue) {
this._maxValue = maxValue
}
if(fractDigits) {
this._fractDigits = fractDigits
}
};
goog.inherits(mf.ui.control.InputFieldNumeric, mf.ui.control.InputFieldMultipart);
mf.ui.control.InputFieldNumeric.prototype._fieldCount = 1;
mf.ui.control.InputFieldNumeric.prototype._fieldSize = 3;
mf.ui.control.InputFieldNumeric.prototype._maxLength = 3;
mf.ui.control.InputFieldNumeric.prototype._errorText = "";
mf.ui.control.InputFieldNumeric.prototype._minValue = 0;
mf.ui.control.InputFieldNumeric.prototype._maxValue = 100;
mf.ui.control.InputFieldNumeric.prototype._fractDigits = 0;
mf.ui.control.InputFieldNumeric.prototype._onKeyDownInternal = function(keyCode, field, fieldNumber, modifyKeys) {
var isValidChar = !modifyKeys.shift && this.validateKeyCode(keyCode);
if(isValidChar) {
var isDigitKey = keyCode >= 48 && keyCode <= 57 || keyCode >= 96 && keyCode <= 105;
var isPointKey = keyCode == 190 || keyCode == 110;
var isMinusKey = keyCode == 109 || keyCode == 173;
var currentValue = this._fields[0].value;
var inputChar = "";
if(isDigitKey) {
inputChar = keyCode % 48 % 96
}else {
if(isPointKey) {
inputChar = "."
}else {
if(isMinusKey) {
inputChar = "-"
}
}
}
var newValue = currentValue + inputChar;
if(newValue == "-") {
newValue = "0"
}
newValue = newValue * 1;
isValidChar = this.validateValueInternal(newValue)
}
return isValidChar
};
mf.ui.control.InputFieldNumeric.prototype.validateKeyCode = function(keyCode) {
var isDigitKey = keyCode >= 48 && keyCode <= 57 || keyCode >= 96 && keyCode <= 105;
var isPointKey = keyCode == 190 || keyCode == 110;
var isMinusKey = keyCode == 109 || keyCode == 173;
return isMinusKey || isDigitKey || this.isFractional() && isPointKey
};
mf.ui.control.InputFieldNumeric.prototype.validateValueInternal = function(value) {
var bInLimits = value >= this._minValue && value <= this._maxValue;
var result;
if(!this.isFractional()) {
result = bInLimits
}else {
var re = new RegExp("^-?[0-9]*.[0-9]{0," + this._fractDigits + "}$");
var bCorrectFractionalDigits = !!("" + value).match(re);
result = bInLimits && bCorrectFractionalDigits
}
return result
};
mf.ui.control.InputFieldNumeric.prototype.setSelected = function() {
this._fields[0].select()
};
mf.ui.control.InputFieldNumeric.prototype.getRegexpForParsing = function() {
return/\d+/ig
};
mf.ui.control.InputFieldNumeric.prototype.setValue = function(value) {
this._fields[0].value = value
};
mf.ui.control.InputFieldNumeric.prototype.setMinValue = function(val) {
this._minValue = val
};
mf.ui.control.InputFieldNumeric.prototype.setMaxValue = function(val) {
this._maxValue = val
};
mf.ui.control.InputFieldNumeric.prototype.setFieldSize = function(val) {
this._fieldSize = val
};
mf.ui.control.InputFieldNumeric.prototype.setMaxLength = function(val) {
this._maxLength = val
};
mf.ui.control.InputFieldNumeric.prototype.validateValue = function(e, field, value) {
var returnValue = this.validateValueInternal(value);
this.showError(!returnValue);
if(!returnValue) {
setTimeout(function() {
field.focus();
field.select()
}, 0)
}else {
this.dispatchEvent(mf.ui.control.InputFieldMultipart.Event.CHANGE_FIELD_VALUE)
}
return returnValue
};
mf.ui.control.InputFieldNumeric.prototype.isFractional = function() {
return this._fractDigits > 0
};
goog.provide("mf.ui.dialog.FormModalDialogRenderer");
mf.ui.dialog.FormModalDialogRenderer = function() {
};
goog.inherits(mf.ui.dialog.FormModalDialogRenderer, mf.ui.dialog.ModalDialogRenderer);
goog.addSingletonGetter(mf.ui.dialog.FormModalDialogRenderer);
mf.ui.dialog.FormModalDialogRenderer.prototype.createDom = function(parent) {
var dom = parent.getDomHelper();
var element = goog.base(this, "createDom", parent);
parent._contentDataEl = dom.createDom("div", null, parent._introTextEl = dom.createDom("div", {"padding-bottom":"2px"}));
parent._contentEl.appendChild(parent._contentDataEl);
return element
};
mf.ui.dialog.FormModalDialogRenderer.prototype.createOptionRoot = function(parent, optionInfo, id, optionKey, value, label) {
var dom = parent.getDomHelper();
var elOptions = {"type":"radio", "name":id, "id":optionKey, "value":value, "class":"reclassify-row-input"};
var labelElOptions = {"class":"b-modal-dialog-radio-label", "for":optionKey, "class":"reclassify-row-label"};
var element = dom.createDom("div", {"class":"reclassify-row"}, optionInfo.optionEl = dom.createDom("input", elOptions), optionInfo.labelEl = dom.createDom("label", labelElOptions, dom.htmlToDocumentFragment(label)));
return element
};
mf.ui.dialog.FormModalDialogRenderer.prototype.createOptionDiv = function(parent, parentEl) {
var dom = parent.getDomHelper();
var element = dom.createDom("div", "option-data");
parentEl.appendChild(element);
return element
};
mf.ui.dialog.FormModalDialogRenderer.prototype.createPostfixEl = function(parent, parentEl, content) {
var dom = parent.getDomHelper();
var element = dom.createDom("span", "reclassify-row-span", dom.htmlToDocumentFragment(content));
parentEl.appendChild(element);
return element
};
goog.provide("mf.ui.table.FormatContainerTitle");
goog.require("goog.object");
mf.ui.table.resultString = "";
mf.ui.table.SEPARATOR_AND = " and ";
mf.ui.table.SEPARATOR_OR = " or ";
mf.ui.table.allResultData = {};
mf.ui.table.formatContainerTitle = function(filters, addFromText) {
if(filters && filters.filter_list) {
mf.ui.table.allResultData = [];
goog.object.forEach(filters.filter_list, function(filterInfo) {
var resultArray = mf.ui.table.isKeyFilter(filterInfo);
var name = "";
var operator = "";
var value = "";
var value2 = "";
if(goog.isArray(resultArray) && !goog.array.isEmpty(resultArray)) {
for(var i = 0;i < resultArray.length;i++) {
name = mf.ui.table.receivingName(resultArray[i]);
if(name) {
operator = mf.ui.table.receivingOperator(resultArray[i]);
value = mf.ui.table.valueWithFormattingRule(resultArray[i]);
if(resultArray[i].value2) {
value2 = resultArray[i].value2
}
mf.ui.table.makeDataArray(name, operator, value, value2, filters.filter_prop.operator)
}
}
name = ""
}else {
name = mf.ui.table.receivingName(filterInfo);
if(name) {
operator = mf.ui.table.receivingOperator(filterInfo);
value = mf.ui.table.valueWithFormattingRule(filterInfo);
if(filterInfo.value2) {
value2 = filterInfo.value2
}
mf.ui.table.makeDataArray(name, operator, value, value2, filters.filter_prop.operator)
}
}
});
return mf.ui.table.decorateTitle(addFromText, false)
}else {
return""
}
};
mf.ui.table.formatContainerTitleChain = function(chain, addFromText) {
var resultStr = "";
if(chain && chain.filter_list && chain.filter_list.length > 0) {
var count = chain.getChainsCount();
var resultArr = [];
for(var i = 0;i <= count;i++) {
var result = chain.getChainByDepth(i);
resultArr.push(mf.ui.table.formatContainerTitle(result, i == 0 ? addFromText : false));
if(i == count) {
resultArr[i] = mf.ui.table.decorateTitle(false, true, resultArr[i])
}
}
for(i = resultArr.length - 1;i >= 0;i--) {
if(i > 0) {
resultStr = "(" + resultArr[i] + resultStr + ")"
}else {
resultStr = resultArr[i] + resultStr
}
}
}
return resultStr
};
mf.ui.table.decorateTitle = function(addFrom, trunkate, str) {
mf.ui.table.makeString();
var inputString = str || mf.ui.table.resultString;
var resultMessage = "";
if(inputString) {
if(addFrom) {
resultMessage = "From " + inputString
}else {
resultMessage = inputString
}
mf.ui.table.resultString = "";
if(trunkate) {
resultMessage = mf.ui.table.truncateString(resultMessage, mf.ui.table.countOfDelete(resultMessage))
}
return resultMessage
}
return""
};
mf.ui.table.truncateString = function(str, cutCount) {
var result = str.substr(0, str.length - cutCount);
return result
};
mf.ui.table.makeString = function() {
goog.object.forEach(mf.ui.table.allResultData, function(item) {
if(!item.operator2) {
if(item.value2) {
mf.ui.table.resultString = mf.ui.table.resultString + item.name + " " + item.operator + " " + item.value + item.separator + item.value2 + item.separator
}else {
mf.ui.table.resultString = mf.ui.table.resultString + item.name + " " + item.operator + " " + item.value + item.separator
}
}else {
mf.ui.table.resultString = mf.ui.table.resultString + item.name + " " + item.operator + " " + item.value + " & " + item.operator2 + " " + item.value2 + item.separator
}
})
};
mf.ui.table.makeDataArray = function(name, operator, value, value2, separator) {
var localSeparator;
if(separator && separator.toLowerCase() == "or") {
localSeparator = mf.ui.table.SEPARATOR_OR
}else {
localSeparator = mf.ui.table.SEPARATOR_AND
}
var findName = goog.object.findKey(mf.ui.table.allResultData, function(resultName) {
if(resultName.name == name) {
return true
}
return false
});
if(!findName) {
goog.object.add(mf.ui.table.allResultData, name, {"name":name, "value":value, "operator":operator, "separator":localSeparator});
if(value2) {
goog.object.set(mf.ui.table.allResultData[name], "value2", value2)
}
}else {
var findOperator = goog.object.findKey(mf.ui.table.allResultData, function(result) {
if(result.name == name && result.operator == operator) {
return true
}
return false
});
if(!findOperator) {
goog.object.set(mf.ui.table.allResultData[name], "operator2", operator);
goog.object.set(mf.ui.table.allResultData[name], "value2", value)
}
}
};
mf.ui.table.countOfDelete = function(text) {
var separators = [mf.ui.table.SEPARATOR_OR, mf.ui.table.SEPARATOR_AND];
for(var i = 0;i < separators.length;i++) {
if(text.lastIndexOf(separators[i]) == text.length - separators[i].length) {
return separators[i].length
}
}
return 0
};
mf.ui.table.valueWithFormattingRule = function(item) {
var formatting = null;
var resultValue = mf.core.getInstance().getAQSProxy().getFilterValue(item.name, item.value, item.dtype);
if(!item.formatting) {
formatting = mf.core.getInstance().getAQSProxy().getFilterFormatting(item.name, item.filterType)
}else {
formatting = item.formatting
}
if(formatting || item.filterType) {
resultValue = mf.core.getInstance().getDataTypeConverter().convert(item.filterType, formatting, resultValue)
}
return resultValue
};
mf.ui.table.receivingName = function(item) {
var name = mf.core.getInstance().getAQSProxy().getFilterLabel(item.name);
return name
};
mf.ui.table.receivingOperator = function(item) {
var operator = mf.core.getInstance().getAQSProxy().getOperator(item.operator);
return operator
};
mf.ui.table.isKeyFilter = function(item) {
if(mf.core.getInstance().getAQSProxy().isKeyFilter(item.dtype, item.name)) {
return mf.core.getInstance().getAQSProxy().getDisplayKeyFilter(item.dtype, item.name, item.value)
}
return null
};
mf.ui.table.setTotalRowsToTitleText = function(table_prop) {
var txt = "";
if(table_prop.filtered_rows && table_prop.total_rows) {
if(table_prop.filtered_rows < table_prop.total_rows) {
txt = " (" + table_prop.filtered_rows + " of " + table_prop.total_rows + ")"
}else {
txt = " (" + table_prop.total_rows + ")"
}
return txt
}else {
return""
}
};
mf.ui.table.ConvertNamesFieldToTitle = function(name_field, name_field_value) {
mf.ui.table.allResultData = [];
var nameFieldValues = name_field_value ? name_field_value : null;
for(var fieldId in nameFieldValues) {
var data = {"name":name_field[fieldId]};
var name = mf.ui.table.receivingName(data);
mf.ui.table.resultString = mf.ui.table.resultString + name + ": " + WebUtil.decodeUiValue(nameFieldValues[fieldId]) + mf.ui.table.SEPARATOR_AND
}
if(nameFieldValues) {
return mf.ui.table.decorateTitle(true, true)
}
return""
};
goog.provide("mf.ui.dialog.FormModalDialog");
goog.require("mf.ui.dialog.ActionBarModalDialog");
goog.require("mf.ui.dialog.FormModalDialogRenderer");
goog.require("mf.ui.control.InputFieldNumeric");
goog.require("mf.ui.table.FormatContainerTitle");
goog.require("goog.events.EventType");
mf.ui.dialog.FormModalDialog = function() {
goog.base(this, mf.ui.dialog.FormModalDialogRenderer.getInstance())
};
goog.inherits(mf.ui.dialog.FormModalDialog, mf.ui.dialog.ActionBarModalDialog);
mf.ui.dialog.FormModalDialog.id = 0;
mf.ui.dialog.FormModalDialog.prototype._options = null;
mf.ui.dialog.FormModalDialog.prototype._checkedId = null;
mf.ui.dialog.FormModalDialog.prototype.buildOptions = function(data) {
mf.ui.dialog.FormModalDialog.id++;
var id = mf.ui.dialog.FormModalDialog.id + "";
this._options = {};
for(var key in data) {
var optionKey = id + "_" + key;
var optionData = data[key];
var optionInfo = {"value":optionData.value};
var optionRootEl = this.getRenderer().createOptionRoot(this, optionInfo, id, optionKey, optionData.value, optionData.label);
if(optionData.input === true) {
optionInfo.inputEl = new mf.ui.control.InputFieldNumeric;
this.addChild(optionInfo.inputEl, false);
optionInfo.inputEl.render(this.getRenderer().createOptionDiv(this, optionRootEl));
this.getHandler().listen(optionInfo.optionEl, goog.events.EventType.FOCUS, this._onRadioFocus)
}
if(optionData.input_postfix) {
this.getRenderer().createPostfixEl(this, optionRootEl, optionData.input_postfix)
}
this._options[optionKey] = optionInfo;
this._contentDataEl.appendChild(optionRootEl)
}
};
mf.ui.dialog.FormModalDialog.prototype._afterShow = function(e) {
mf.ui.dialog.FormModalDialog.superClass_._afterShow.call(this);
$("radio:first", this.getElement()).attr("checked", "checked");
for(var key in this._options) {
this._options[key].optionEl.checked = true;
break
}
};
mf.ui.dialog.FormModalDialog.prototype._onRadioFocus = function(e) {
var optionKey = e.target.id;
if(!this._options[optionKey]) {
return
}
this._options[optionKey].inputEl.setFocus()
};
mf.ui.dialog.FormModalDialog.prototype.setData = function(keyIds, componentName, filters) {
var titleStrings = this.getTitleStrings(keyIds, componentName, "OK");
if(keyIds.length == 1) {
var txt = mf.ui.table.formatContainerTitleChain(filters);
goog.dom.setTextContent(this._titleInfoEl, txt)
}else {
titleStrings = titleStrings.substr(0, titleStrings.length - 2)
}
goog.dom.setTextContent(this._titleCommonEl, titleStrings);
this.addButton(mf.ui.dialog.ModalDialog.ButtonTypes.OK, "OK");
this.addButton(mf.ui.dialog.ModalDialog.ButtonTypes.CANCEL, "Cancel")
};
mf.ui.dialog.FormModalDialog.prototype.clickHandlerInternal = function(buttonType, e) {
if(buttonType == mf.ui.dialog.ModalDialog.ButtonTypes.OK) {
this._checkedId = $("input:checked", this.getElement()).attr("id")
}
return true
};
mf.ui.dialog.FormModalDialog.prototype.getDataForRequest = function() {
var id = this._checkedId;
var mode = this._options ? this._options[id].value : "";
var classification = this._options && this._options[id].inputEl ? this._options[id].inputEl.getValue() : "";
var textClassification = this._options[id].labelEl.textContent ? this._options[id].labelEl.innerHTML : "";
var requestData = {"src":{"mode":mode, "classification":classification, "clear":false, "text":textClassification}};
return requestData
};
goog.provide("mf.ui.dialog.RefresherModalDialog");
goog.require("mf.ui.dialog.WarningModalDialog");
mf.ui.dialog.RefresherModalDialog = function() {
mf.ui.dialog.WarningModalDialog.call(this)
};
goog.inherits(mf.ui.dialog.RefresherModalDialog, mf.ui.dialog.WarningModalDialog);
mf.ui.dialog.RefresherModalDialog.prototype.setData = function(titleCommonText, titleInfoText, contentText) {
mf.ui.dialog.RefresherModalDialog.superClass_.setData.call(this, titleCommonText, titleInfoText, contentText);
if(!(this._buttons && this._buttons.length)) {
this.addButton(mf.ui.dialog.ModalDialog.ButtonTypes.OK, "Update Now");
this.addButton(mf.ui.dialog.ModalDialog.ButtonTypes.CANCEL, "Close")
}
};
goog.provide("mf.ui.dialog.ContainManuallyModalDialog");
goog.require("mf.ui.dialog.WarningModalDialog");
mf.ui.dialog.ContainManuallyModalDialog = function() {
mf.ui.dialog.WarningModalDialog.call(this)
};
goog.inherits(mf.ui.dialog.ContainManuallyModalDialog, mf.ui.dialog.WarningModalDialog);
mf.ui.dialog.ContainManuallyModalDialog.prototype.classificationType = "Contain Manually";
mf.ui.dialog.ContainManuallyModalDialog.prototype.classificationText = "";
mf.ui.dialog.ContainManuallyModalDialog.prototype.setData = function(keyIds, componentName, filters) {
var multiple = keyIds.length > 1;
var titleStrings;
if(this.classificationText == "") {
titleStrings = this.getTitleStrings(keyIds, componentName, "Contain Manually for")
}else {
titleStrings = this.getTitleStrings(keyIds, componentName, this.classificationText + " for")
}
if(keyIds.length == 1) {
var txt = mf.ui.table.formatContainerTitleChain(filters)
}
titleStrings = titleStrings.substr(0, titleStrings.length - 2);
var messageTextEl = "Are you sure you want to change the classification of " + (multiple ? " these " + keyIds.length + " " : " this ") + componentName.toLowerCase() + (multiple ? "s" : "") + " to <i>" + this.classificationType + "</i>?";
mf.ui.dialog.ContainManuallyModalDialog.superClass_.setData.call(this, titleStrings, txt, messageTextEl);
this.addButton(mf.ui.dialog.ModalDialog.ButtonTypes.OK, "Reclassify");
this.addButton(mf.ui.dialog.ModalDialog.ButtonTypes.CANCEL, "Cancel")
};
mf.ui.dialog.ContainManuallyModalDialog.prototype.getDataForRequest = function() {
var requestData = {"src":{"mode":"manually-contain", "classification":"", "clear":false}};
return requestData
};
goog.provide("mf.ui.dialog.ReclassifyModalDialogRenderer");
mf.ui.dialog.ReclassifyModalDialogRenderer = function() {
};
goog.inherits(mf.ui.dialog.ReclassifyModalDialogRenderer, mf.ui.dialog.ModalDialogRenderer);
goog.addSingletonGetter(mf.ui.dialog.ReclassifyModalDialogRenderer);
mf.ui.dialog.ReclassifyModalDialogRenderer.prototype.createDom = function(parent) {
var dom = parent.getDomHelper();
var element = goog.base(this, "createDom", parent);
parent._contentDataEl = dom.createDom("div", null, parent._introTextEl = dom.createDom("div", {"padding-bottom":"2px"}, "Classification:"));
parent._contentEl.appendChild(parent._contentDataEl);
return element
};
mf.ui.dialog.ReclassifyModalDialogRenderer.prototype.createOptionRoot = function(parent, optionInfo, id, optionKey, value, label) {
var dom = parent.getDomHelper();
var elOptions = {"type":"radio", "name":id, "id":optionKey, "value":value, "class":"reclassify-row-input"};
var labelElOptions = {"class":"b-modal-dialog-radio-label", "for":optionKey, "class":"reclassify-row-label"};
var element = dom.createDom("div", {"class":"reclassify-row"}, optionInfo.optionEl = dom.createDom("input", elOptions), optionInfo.labelEl = dom.createDom("label", labelElOptions, dom.htmlToDocumentFragment(label)));
return element
};
mf.ui.dialog.ReclassifyModalDialogRenderer.prototype.createOptionDiv = function(parent, parentEl) {
var dom = parent.getDomHelper();
var element = dom.createDom("div", "option-data");
parentEl.appendChild(element);
return element
};
mf.ui.dialog.ReclassifyModalDialogRenderer.prototype.createPostfixEl = function(parent, parentEl, content) {
var dom = parent.getDomHelper();
var element = dom.createDom("span", "reclassify-row-span", dom.htmlToDocumentFragment(content));
parentEl.appendChild(element);
return element
};
goog.provide("mf.ui.dialog.ReclassifyModalDialog");
goog.require("mf.ui.dialog.ActionBarModalDialog");
goog.require("mf.ui.dialog.ReclassifyModalDialogRenderer");
goog.require("mf.ui.control.InputFieldNumeric");
goog.require("mf.ui.table.FormatContainerTitle");
goog.require("goog.events.EventType");
mf.ui.dialog.ReclassifyModalDialog = function() {
goog.base(this, mf.ui.dialog.ReclassifyModalDialogRenderer.getInstance())
};
goog.inherits(mf.ui.dialog.ReclassifyModalDialog, mf.ui.dialog.ActionBarModalDialog);
mf.ui.dialog.ReclassifyModalDialog.id = 0;
mf.ui.dialog.ReclassifyModalDialog.prototype._options = null;
mf.ui.dialog.ReclassifyModalDialog.prototype._checkedId = null;
mf.ui.dialog.ReclassifyModalDialog.prototype.buildOptions = function(data) {
mf.ui.dialog.ReclassifyModalDialog.id++;
var id = mf.ui.dialog.ReclassifyModalDialog.id + "";
this._options = {};
for(var key in data) {
var optionKey = id + "_" + key;
var optionData = data[key];
var optionInfo = {"value":optionData.value};
var optionRootEl = this.getRenderer().createOptionRoot(this, optionInfo, id, optionKey, optionData.value, optionData.label);
if(optionData.input === true) {
optionInfo.inputEl = new mf.ui.control.InputFieldNumeric;
this.addChild(optionInfo.inputEl, false);
optionInfo.inputEl.render(this.getRenderer().createOptionDiv(this, optionRootEl));
this.getHandler().listen(optionInfo.optionEl, goog.events.EventType.FOCUS, this._onRadioFocus)
}
if(optionData.input_postfix) {
this.getRenderer().createPostfixEl(this, optionRootEl, optionData.input_postfix)
}
this._options[optionKey] = optionInfo;
this._contentDataEl.appendChild(optionRootEl)
}
};
mf.ui.dialog.ReclassifyModalDialog.prototype._afterShow = function(e) {
mf.ui.dialog.ReclassifyModalDialog.superClass_._afterShow.call(this);
$("radio:first", this.getElement()).attr("checked", "checked");
for(var key in this._options) {
this._options[key].optionEl.checked = true;
break
}
};
mf.ui.dialog.ReclassifyModalDialog.prototype._onRadioFocus = function(e) {
var optionKey = e.target.id;
if(!this._options[optionKey]) {
return
}
this._options[optionKey].inputEl.setFocus()
};
mf.ui.dialog.ReclassifyModalDialog.prototype.setData = function(keyIds, componentName, filters) {
var titleStrings = this.getTitleStrings(keyIds, componentName, "Reclassify");
if(keyIds.length == 1) {
var txt = mf.ui.table.formatContainerTitleChain(filters);
goog.dom.setTextContent(this._titleInfoEl, txt)
}
if(keyIds.length != 1 || goog.string.isEmpty(txt)) {
titleStrings = titleStrings.substr(0, titleStrings.length - 2)
}
goog.dom.setTextContent(this._titleCommonEl, titleStrings);
this.addButton(mf.ui.dialog.ModalDialog.ButtonTypes.OK, "Reclassify");
this.addButton(mf.ui.dialog.ModalDialog.ButtonTypes.CANCEL, "Cancel")
};
mf.ui.dialog.ReclassifyModalDialog.prototype.clickHandlerInternal = function(buttonType, e) {
if(buttonType == mf.ui.dialog.ModalDialog.ButtonTypes.OK) {
this._checkedId = $("input:checked", this.getElement()).attr("id")
}
return true
};
mf.ui.dialog.ReclassifyModalDialog.prototype.getDataForRequest = function() {
var id = this._checkedId;
var mode = this._options ? this._options[id].value : "";
var classification = this._options && this._options[id].inputEl ? this._options[id].inputEl.getValue() : "";
var textClassification = this._options[id].labelEl.textContent ? this._options[id].labelEl.innerHTML : "";
var requestData = {"src":{"mode":mode, "classification":classification, "clear":false, "text":textClassification}};
return requestData
};
goog.provide("mf.ui.dialog.ModalDialogFactory");
goog.require("mf.ui.dialog.FormModalDialog");
goog.require("mf.ui.dialog.DeleteModalDialog");
goog.require("mf.ui.dialog.ReclassifyModalDialog");
goog.require("mf.ui.dialog.ContainManuallyModalDialog");
goog.require("mf.ui.dialog.RefresherModalDialog");
goog.require("mf.ui.dialog.ExportAllModalDialog");
mf.ui.dialog.ModalDialogFactory.DialogTypes = {DELETE:"delete_dialog", RECLASSIFY:"reclassify_dialog", FORM:"form_dialog", CONTAIN_MANUALLY:"cont_manually_dialog", REFRESHER:"refresher_dialog", EXPORT_ALL:"export_all_dialog"};
mf.ui.dialog.ModalDialogFactory.getDialog = function(dialogType) {
var dialog = null;
switch(dialogType) {
case mf.ui.dialog.ModalDialogFactory.DialogTypes.DELETE:
dialog = new mf.ui.dialog.DeleteModalDialog;
break;
case mf.ui.dialog.ModalDialogFactory.DialogTypes.FORM:
dialog = new mf.ui.dialog.FormModalDialog;
break;
case mf.ui.dialog.ModalDialogFactory.DialogTypes.RECLASSIFY:
dialog = new mf.ui.dialog.ReclassifyModalDialog;
break;
case mf.ui.dialog.ModalDialogFactory.DialogTypes.CONTAIN_MANUALLY:
dialog = new mf.ui.dialog.ContainManuallyModalDialog;
break;
case mf.ui.dialog.ModalDialogFactory.DialogTypes.REFRESHER:
dialog = new mf.ui.dialog.RefresherModalDialog;
break;
case mf.ui.dialog.ModalDialogFactory.DialogTypes.EXPORT_ALL:
dialog = new mf.ui.dialog.ExportAllModalDialog;
break;
default:
alert("Unknown dialog type: " + dialogType);
break
}
return dialog
};
goog.provide("mf.ui.actionBar.ActionBarButton");
goog.require("goog.ui.Button");
goog.require("mf.ui.dialog.ModalDialog");
goog.require("mf.ui.dialog.ModalDialogFactory");
goog.require("mf.filter.FilterActionBarButtonBuildingStrategy");
goog.require("mf.Utils");
mf.ui.actionBar.ActionBarButton = function(opt_renderer) {
goog.ui.Button.call(this, null, opt_renderer)
};
goog.inherits(mf.ui.actionBar.ActionBarButton, goog.ui.Button);
mf.ui.actionBar.ActionBarButton.prototype._data = null;
mf.ui.actionBar.ActionBarButton.prototype._role = "actionbarbutton";
mf.ui.actionBar.ActionBarButton.prototype._command = null;
mf.ui.actionBar.ActionBarButton.prototype._popup = null;
mf.ui.actionBar.ActionBarButton.prototype._filter = {};
mf.ui.actionBar.ActionBarButton.prototype._titleLabel = null;
mf.ui.actionBar.ActionBarButton.prototype.hasHelpMode = false;
mf.ui.actionBar.ActionBarButton.prototype.isSupportsMultiselection = true;
mf.ui.actionBar.ActionBarButton.prototype.isAlwaysEnabled = false;
mf.ui.actionBar.ActionBarButton.prototype.createDom = function() {
this.decorateInternal(this.dom_.createElement("div"))
};
mf.ui.actionBar.ActionBarButton.prototype.decorateInternal = function(element) {
mf.ui.actionBar.ActionBarButton.superClass_.decorateInternal.call(this, element)
};
mf.ui.actionBar.ActionBarButton.prototype.setData = function(data) {
this._data = data;
if(this._titleLabel) {
this._titleLabel.dispose();
this._titleLabel = null
}
this._titleLabel = new mf.ui.LabelField(this._data.label);
var helpData = null;
var hasHelp = false;
if(data.field_name && data.name) {
helpData = mf.core.getInstance().getHelpDescrProxy().getElementHelp(data.field_name, data.name);
hasHelp = this._hasHelp(data.field_name, data.name)
}
if(this._titleLabel && hasHelp && helpData) {
this._titleLabel.setHelpTitle(helpData.help_header);
this._titleLabel.setHelpData(helpData.help_content)
}
this.addChild(this._titleLabel);
if(this.element_) {
this._titleLabel.decorate(this.element_)
}
};
mf.ui.actionBar.ActionBarButton.prototype.setHelpState = function(state) {
if(this.hasHelpMode) {
if(state) {
this._titleLabel.setAsHelp()
}else {
this._titleLabel.setAsDefault()
}
}
};
mf.ui.actionBar.ActionBarButton.prototype._hasHelp = function(fieldName, helpId) {
this.hasHelpMode = false;
if(mf.core.getInstance().getHelpDescrProxy().hasHelpForElement && !goog.string.isEmpty(fieldName)) {
this.hasHelpMode = mf.core.getInstance().getHelpDescrProxy().hasHelpForElement(fieldName, helpId)
}
return this.hasHelpMode
};
mf.ui.actionBar.ActionBarButton.prototype._onClick = function(e) {
var requestData = {"method":this._data.event.left_click.renderfunc, "filter":mf.Utils.existsAndIsTrue(this._data.event.left_click.send_filters) ? this._filter : {}};
var aqsProxy = mf.core.getInstance().getAQSProxy();
var result = aqsProxy.execMethod(requestData)
};
mf.ui.actionBar.ActionBarButton.prototype.setEnabled = function(enable, forced) {
if(!this.isAlwaysEnabled || enable || forced) {
mf.ui.actionBar.ActionBarButton.superClass_.setEnabled.call(this, enable)
}
};
mf.ui.actionBar.ActionBarButton.prototype.setFilter = function(filter) {
this._filter = filter
};
mf.ui.actionBar.ActionBarButton.prototype._onPopupApply = function(e) {
if(this._popup) {
var requestData = this._popup.getDataForRequest();
requestData.method = this._data.event.left_click.methodName;
var aqsProxy = mf.core.getInstance().getAQSProxy();
var result = aqsProxy.execMethod(requestData);
if(!result.flag) {
alert("Error occurs when AQS executes a method: " + result.error);
return
}
}
this._executeCommand()
};
mf.ui.actionBar.ActionBarButton.prototype._executeCommand = function() {
if(!this._command) {
this._command = mf.core.getInstance().getCommandFactory().getCommand(this._data.event.left_click)
}
this._command.execute(this)
};
mf.ui.actionBar.ActionBarButton.prototype.getName = function() {
return this._data.name
};
mf.ui.actionBar.ActionBarButton.prototype.enterDocument = function() {
goog.base(this, "enterDocument");
this.addEventListener(goog.ui.Component.EventType.ACTION, this._onClick)
};
mf.ui.actionBar.ActionBarButton.prototype.exitDocument = function() {
goog.base(this, "exitDocument");
this.getHandler().removeAll()
};
mf.ui.actionBar.ActionBarButton.prototype.getRole = function() {
return this._role
};
mf.ui.actionBar.ActionBarButton.prototype.disposeInternal = function() {
goog.base(this, "disposeInternal");
this._data = null;
this._command = null;
if(this._titleLabel) {
this._titleLabel.dispose()
}
this._titleLabel = null
};
mf.ui.actionBar.ActionBarButton.prototype.getFilterForRequest = function(commandType, opt_isSelfTarget, opt_useDataSrc) {
return mf.filter.FilterActionBarButtonBuildingStrategy.getInstance().getFilterForRequest(this, commandType, opt_isSelfTarget, opt_useDataSrc)
};
goog.provide("mf.ui.actionBar.ActionBar");
goog.require("goog.ui.Component");
goog.require("mf.ui.actionBar.ActionBarButton");
goog.require("goog.ui.ControlRenderer");
mf.ui.actionBar.ActionBar = function() {
goog.base(this)
};
goog.inherits(mf.ui.actionBar.ActionBar, goog.ui.Component);
mf.ui.actionBar.ActionBar.prototype._role = "actionbar";
mf.ui.actionBar.ActionBar.prototype._buttons = null;
mf.ui.actionBar.ActionBar.prototype._rowIds = null;
mf.ui.actionBar.ActionBar.prototype._method = null;
mf.ui.actionBar.ActionBar.prototype._isBarEnabled = false;
mf.ui.actionBar.ActionBar.prototype._titleEl = null;
mf.ui.actionBar.ActionBar.prototype._pageName = "";
mf.ui.actionBar.ActionBar.prototype._clickedFilterNames = [];
mf.ui.actionBar.ActionBar.prototype._filters = null;
mf.ui.actionBar.ActionBar.prototype._buttonsEl = null;
mf.ui.actionBar.ActionBar.prototype._contentElement = null;
mf.ui.actionBar.ActionBarButton.prototype._data = null;
mf.ui.actionBar.ActionBarButton.prototype._pageDataSrc = null;
mf.ui.actionBar.ActionBarButton.prototype._fieldName = "";
mf.ui.actionBar.ActionBarButton.ROW_PADDING_AND_BORDER = 13;
mf.ui.actionBar.ActionBar.prototype.createDom = function() {
var element = this.dom_.createDom("div", null, this._titleEl = this.dom_.createDom("div", null), this._buttonsEl = this.dom_.createDom("div", null));
this.decorateInternal(element)
};
mf.ui.actionBar.ActionBar.prototype.decorateInternal = function(element) {
goog.base(this, "decorateInternal", element);
goog.dom.classes.add(element, "b-page-actionBar");
goog.dom.classes.add(this._titleEl, "b-page-actionBar_title");
goog.dom.classes.add(this._buttonsEl, "b-page-actionBar_btn-container")
};
mf.ui.actionBar.ActionBar.prototype.processResize = function() {
if(this._buttonsEl && !goog.array.isEmpty(this._buttonsEl.childNodes)) {
goog.style.setWidth(this._titleEl, this.getWidthOfTitleElem())
}
var actionBarHeight = goog.style.getSize(this.element_).height;
var btnElHeight = goog.style.getSize(this._buttonsEl).height;
var topCalculation = (actionBarHeight - btnElHeight) / 2 - 1.5;
goog.style.setStyle(this._buttonsEl, {"position":"absolute", "top":topCalculation + "px", "right":"6px"});
if(goog.userAgent.IE && goog.userAgent.isVersionOrHigher("9")) {
this._buttonsEl.style.top = topCalculation + 1 + "px"
}
};
mf.ui.actionBar.ActionBar.prototype.getWidthOfTitleElem = function() {
var tWidth = goog.style.getSize(this._contentElement).width - goog.style.getSize(this._buttonsEl).width - mf.ui.actionBar.ActionBarButton.ROW_PADDING_AND_BORDER;
return tWidth
};
mf.ui.actionBar.ActionBar.prototype.disposeInternal = function() {
goog.base(this, "disposeInternal");
this._buttons = null;
this._titleEl = null;
this._buttonsEl = null;
this._contentElement = null
};
mf.ui.actionBar.ActionBar.prototype.setTitleText = function(text) {
if(this._titleEl) {
goog.dom.setTextContent(this._titleEl, text)
}
};
mf.ui.actionBar.ActionBar.prototype.setData = function(data, pageDataSrcObj, pageName) {
this._data = data;
this._pageName = pageName;
this._pageDataSrc = pageDataSrcObj;
this._clickedFilterNames = [];
var buttonRenderer = goog.ui.ControlRenderer.getCustomRenderer(goog.ui.ButtonRenderer, "b-buttonAb");
this._buttons = [];
this._contentElement = this._buttonsEl;
for(var key in data) {
var button, buttonData = data[key];
data[key]["field_name"] = this.getFieldName();
button = new mf.ui.actionBar.ActionBarButton(buttonRenderer);
button.setSupportedState(goog.ui.Component.State.FOCUSED, false);
this.addChild(button, true);
this._buttons.push(button);
button.setData(buttonData);
button.setEnabled(true);
button["enable_state"] = true
}
this._contentElement = this.getElement()
};
mf.ui.actionBar.ActionBar.prototype.setHelpState = function(state) {
if(!goog.array.isEmpty(this._buttons)) {
for(var i in this._buttons) {
if(this._buttons[i].hasHelpMode) {
this._buttons[i].setHelpState(state);
if(state) {
this._buttons[i].setEnabled(false)
}else {
this._buttons[i].setEnabled(this._buttons[i].enable_state)
}
}
}
}
};
mf.ui.actionBar.ActionBar.prototype.setFieldName = function(fieldName) {
this._fieldName = fieldName
};
mf.ui.actionBar.ActionBar.prototype.getFieldName = function() {
return this._fieldName
};
mf.ui.actionBar.ActionBar.prototype.setDataForTitle = function() {
if(goog.isDefAndNotNull(this._pageDataSrc) && !goog.string.isEmpty(this._pageName)) {
requestData = {"datasrc":this._pageDataSrc, "filter":goog.isDefAndNotNull(this._filters) ? this._filters : new mf.ChainFilter, "name":this._pageName + "_filter_text", "type":"filter_text"};
var self = this;
mf.core.getInstance().getAQSProxy().getDataForComponents([requestData], function(status, result, key) {
var isDisposed = self.isDisposed();
if(!isDisposed) {
if(status) {
self.setTitle(result[0].data[0])
}
}
})
}else {
this.setTitleText("Title for action bar")
}
};
mf.ui.actionBar.ActionBar.prototype.setTitle = function(data) {
var text = "";
if(this._titleEl && !goog.object.isEmpty(data) && goog.array.isEmpty(this._clickedFilterNames)) {
if(data.totalValue) {
var formatting = mf.DataTypeConverter.convert(data.data_type, data.formatting, data.totalValue);
var formatText = formatting ? formatting : "Unknown format";
text = "Total traffic: " + formatText
}else {
text = "Total traffic: 0"
}
}else {
if(this._titleEl && !goog.object.isEmpty(data) && !goog.array.isEmpty(this._clickedFilterNames) && data.filteredValue && data.totalValue) {
var percent = mf.DataTypeConverter.convert(data.data_type, mf.DataTypeConverter.SHORT_FORM_PERCENT, [data.filteredValue, data.totalValue]);
var formatText = percent ? percent : "Unknown format";
var filters = clone(this._filters);
if(data.display_non_zero_filter) {
for(var _i = 0;_i < filters.filter_list.length;_i++) {
if(filters.filter_list[_i].value && !isNaN(filters.filter_list[_i].value) && parseInt(filters.filter_list[_i].value) == "0") {
filters.filter_list.splice(_i, 1);
_i--
}
}
}
var concatText = this.getConcatString(filters);
var formattedFilteredValue = mf.DataTypeConverter.convert(data.data_type, data.formatting, data.filteredValue);
var formattedTotalValue = mf.DataTypeConverter.convert(data.data_type, data.formatting, data.totalValue);
text = concatText + " (" + formatText + " of total traffic, " + formattedFilteredValue + " / " + formattedTotalValue + ")"
}
}
goog.dom.setTextContent(this._titleEl, text);
this.processResize()
};
mf.ui.actionBar.ActionBar.prototype.getRole = function() {
return this._role
};
mf.ui.actionBar.ActionBar.prototype.setBarEnabled = function() {
this._isBarEnabled = true
};
mf.ui.actionBar.ActionBar.prototype.setBarDisabled = function(forced) {
this._isBarEnabled = false;
for(var key in this._buttons) {
this._buttons[key].setEnabled(false, forced)
}
};
mf.ui.actionBar.ActionBar.prototype.refreshActionBar = function() {
var filters = this.getPageFilter();
this.setDataForTitle();
for(var key in this._data) {
this._buttons[key].setSupportedState(goog.ui.Component.State.FOCUSED, false);
this._buttons[key].setEnabled(true);
this._buttons[key]["enable_state"] = true;
this._buttons[key].setData(this._data[key]);
var result = new mf.ChainFilter;
var enabled = true;
goog.object.forEach(filters.filter_list, function(filter) {
if(filter && enabled && !filter.sort_by && !goog.string.isEmpty(filter) && this._data[key].enable_for) {
var enableCompFilters = this._data[key].enable_for.split(",");
var idxFilterName = enableCompFilters.indexOf(filter.name);
if(idxFilterName != -1) {
this._buttons[key].setEnabled(true);
this._buttons[key]["enable_state"] = true;
var filterObj = new mf.FilterStorage({name:filter.name, value:filter.value, disp_string:filter.disp_string, operator:"and"});
result.addFilter(filterObj);
if(goog.isDefAndNotNull(this._data[key].filtered_label)) {
this._buttons[key].setCaption(this._data[key].filtered_label)
}
}else {
enabled = false;
this._buttons[key].setEnabled(false);
this._buttons[key]["enable_state"] = false;
if(goog.isDefAndNotNull(this._data[key].filtered_label)) {
this._buttons[key].setCaption(this._data[key].label)
}
}
}
}, this);
this._buttons[key].setFilter(result)
}
};
mf.ui.actionBar.ActionBar.prototype.isBarEnabled = function() {
return this._isBarEnabled
};
mf.ui.actionBar.ActionBar.prototype.getContentElement = function() {
return this._contentElement
};
mf.ui.actionBar.ActionBar.prototype.getPageFilter = function() {
var filter = mf.core.getInstance().getFilterManager().getFilters("page");
return filter
};
mf.ui.actionBar.ActionBar.prototype.setFiltersByClick = function(contName) {
var filterManager = mf.core.getInstance().getFilterManager();
if(filterManager && contName) {
var idxOfExistName = this._clickedFilterNames.indexOf(contName);
if(idxOfExistName == -1) {
this._clickedFilterNames.push(contName)
}
this._filters = new mf.ChainFilter;
for(var _i = 0;_i < this._clickedFilterNames.length;_i++) {
var filter = filterManager.getFiltersBySource(this._clickedFilterNames[_i]);
this._filters = mf.ChainFilter.concatChains(this._filters, filter);
if(!filter.filter_list.length && this._clickedFilterNames[_i] == contName) {
this._clickedFilterNames.splice(idxOfExistName, 1);
_i--
}
}
}
};
mf.ui.actionBar.ActionBar.prototype.getConcatString = function(filter) {
var pageDescrProxy = mf.core.getInstance().getPageDescrProxy();
var concatStrings = [];
for(var i = 0;i < filter.filter_list.length;i++) {
if(filter.filter_list[i]["sort_by"]) {
continue
}
var titleTextByFilterName = pageDescrProxy.getTitleStringByFilterName(filter.filter_list[i].name, this._pageName);
var valueOfClickedSlice = filter.filter_list[i].disp_string ? filter.filter_list[i].disp_string : filter.filter_list[i].value;
var titleTextStructure = titleTextByFilterName + " = " + valueOfClickedSlice;
if(concatStrings.indexOf(titleTextStructure) < 0 && titleTextByFilterName != "") {
concatStrings.push(titleTextStructure)
}
}
var resultString = concatStrings.join(" & ");
return resultString
};
goog.provide("mf.ui.page.PageDashBoard");
goog.require("goog.ui.Component");
mf.ui.page.PageDashBoard = function(page, element) {
goog.base(this);
this._page = page;
this._element = element
};
goog.inherits(mf.ui.page.PageDashBoard, goog.ui.Component);
mf.ui.page.PageDashBoard.Types = {CUSTOM:"_custom_page"};
mf.ui.page.PageDashBoard.prototype._element = null;
mf.ui.page.PageDashBoard.prototype._contentElement = null;
mf.ui.page.PageDashBoard.prototype._role = "dashboard";
mf.ui.page.PageDashBoard.prototype.init = goog.abstractMethod;
mf.ui.page.PageDashBoard.prototype._setContentElement = function(element) {
this._contentElement = element
};
mf.ui.page.PageDashBoard.prototype.getContentElement = function() {
return this._contentElement
};
mf.ui.page.PageDashBoard.prototype.update = function(filters) {
this.updateInternal(filters)
};
mf.ui.page.PageDashBoard.prototype.updateInternal = function(filters) {
};
mf.ui.page.PageDashBoard.prototype.dispose = function() {
var title = document.title;
this.clear();
goog.base(this, "dispose");
document.title = title
};
mf.ui.page.PageDashBoard.prototype.clear = function() {
if(this._element) {
while(this._element.hasChildNodes()) {
this._element.removeChild(this._element.lastChild)
}
}
};
mf.ui.page.PageDashBoard.prototype.block = function(opts) {
$(this._element).block(opts)
};
mf.ui.page.PageDashBoard.prototype.unblock = function() {
$(this._element).unblock()
};
mf.ui.page.PageDashBoard.prototype.getElement = function() {
return this._element
};
mf.ui.page.PageDashBoard.prototype.getContainer = function() {
return null
};
mf.ui.page.PageDashBoard.prototype.getRole = function() {
return this._role
};
mf.ui.page.PageDashBoard.prototype.refresh = function() {
};
mf.ui.page.PageDashBoard.prototype.getFilterForRequest = function() {
return this.getParent().getFilterForRequest()
};
goog.provide("mf.ui.page.PageCommonDashBoard");
goog.require("mf.constants");
goog.require("mf.Utils");
goog.require("mf.ui.page.PageDashBoard");
goog.require("goog.events");
goog.require("goog.events.EventType");
mf.ui.page.PageCommonDashBoard = function(page, element) {
goog.base(this, page, element)
};
goog.inherits(mf.ui.page.PageCommonDashBoard, mf.ui.page.PageDashBoard);
mf.ui.page.PageCommonDashBoard.events = {CHANGE_SHOW_STATE:"change show state"};
mf.ui.page.PageCommonDashBoard.prototype.refresher = null;
mf.ui.page.PageCommonDashBoard.prototype._refreshInfo = null;
mf.ui.page.PageCommonDashBoard.prototype._maximizedContainer = null;
mf.ui.page.PageCommonDashBoard.prototype._architect = null;
mf.ui.page.PageCommonDashBoard.prototype._layoutInfo = null;
mf.ui.page.PageCommonDashBoard.prototype.init = function(activeFilters, layoutInfo, containersInfo, containerStates) {
this._layoutInfo = layoutInfo;
this._containersInfo = containersInfo;
this._containerStates = containerStates;
this._activeFilters = activeFilters;
this._architect = this._page.guiFactory.createPageLayout(this, this._layoutInfo, this.getPage().guiFactory.getContainersState(this._containersInfo), this._containerStates);
this.getArchitect().createDom(this.getArchitect());
this.getDomHelper().appendChild(this.getElement(), this.getArchitect().getElement());
mf.core.getInstance().getFilterManager().setInitialState(this._containersInfo, this._activeFilters);
if(activeFilters instanceof mf.ChainFilter && !activeFilters.isEmpty) {
mf.core.getInstance().getFilterManager().addPageFilter(this._activeFilters, "page")
}
for(var i = 0;i < this._containersInfo.length;i++) {
var contName = this._containersInfo[i];
var filters = this._activeFilters[contName] || {};
var container = this.getPage().guiFactory.createContainer(contName);
var contData = this.getPage().guiFactory.getContainerInfo(contName);
var showStateInfo = mf.Utils.getPathValue("details.states", contData);
var initState = mf.constants.showStates.NORMAL;
var hideTabsOnMaximized = false;
if(showStateInfo) {
if(showStateInfo.state_on_page_load) {
switch(showStateInfo.state_on_page_load.toLowerCase()) {
case "minimized":
;
case "minimize":
;
case "collapse":
;
case "collapsed":
initState = mf.constants.showStates.COLLAPSE;
break;
case "maximized":
;
case "maximize":
;
case "expand":
;
case "expanded":
initState = mf.constants.showStates.EXPAND;
break
}
}
hideTabsOnMaximized = !!showStateInfo.hide_tabs_on_maximize && showStateInfo.hide_tabs_on_maximize.toLowerCase() == "true" || !!showStateInfo.hide_tabs_on_expand && showStateInfo.hide_tabs_on_maximize.toLowerCase() == "true"
}
var isActive = !!container;
if(isActive) {
this.addChild(container);
container.render(this.getArchitect().getElement());
container.setShowState(initState);
container.init(filters)
}
this._containerStates.createElement(i, contName, initState, hideTabsOnMaximized, isActive)
}
this._setContentElement(this.getElement());
this.getHandler().listen(this, mf.ui.page.PageCommonDashBoard.events.CHANGE_SHOW_STATE, this.changeShowStateListener, false, this);
this.constructAndDrawingPage()
};
mf.ui.page.PageCommonDashBoard.prototype.changeShowStateListener = function(e) {
var flyData = mf.Utils.getFlyweightData(e.target);
var containerName = flyData.container;
var container = this.getContainer(containerName);
this._containerStates.changeStateByName(containerName, flyData.command);
var newState = this._containerStates.getStateByName(containerName);
container.setShowState(newState);
if(this._page.getPageBar()) {
this._page.getPageBar().showHide(this._containerStates.getTabsIsVisible())
}
this.constructAndDrawingPage();
if(newState != mf.constants.showStates.COLLAPSE && newState != mf.constants.showStates.HIDDEN) {
this.updateSingleContainer(container, this.getPage().getFilterForRequest())
}
};
mf.ui.page.PageCommonDashBoard.prototype.rename = function(oldName, newName) {
this._containerStates.rename(oldName, newName);
this.processResize()
};
mf.ui.page.PageCommonDashBoard.prototype.constructAndDrawingPage = function() {
var title = document.title;
this.processResize();
document.title = title
};
mf.ui.page.PageCommonDashBoard.prototype.getPage = function() {
return this._page
};
mf.ui.page.PageCommonDashBoard.prototype.getArchitect = function() {
return this._architect
};
mf.ui.page.PageCommonDashBoard.prototype.updateInternal = function(filters) {
this.block();
this.numWaitingContainers = 0;
var parent = this;
this.forEachChild(function(container, index) {
var allowUpdate = container.setContStateForUpdate(container);
if(allowUpdate) {
this.updateSingleContainer(container, filters)
}
}, this)
};
mf.ui.page.PageCommonDashBoard.prototype.updateSingleContainer = function(container, filters) {
if(container.getShowState() != mf.constants.showStates.COLLAPSE) {
var aqsCallback = function(currentContainer) {
return function(status, result) {
if(!currentContainer.isDisposed()) {
if(status) {
currentContainer.setData(result, true)
}else {
currentContainer.showErrorFailedAQSResponse(result)
}
}
self.numWaitingContainers--;
if(self.numWaitingContainers == 0) {
self.unblock()
}
}
};
var containerName = container.getName();
var activeFilters = filters[containerName] ? filters[containerName].filters : {};
container.updateFilters(activeFilters);
var requestData = container.getDataForRequest();
while(goog.array.indexOf(requestData, null) != -1) {
goog.array.remove(requestData, null)
}
if(goog.array.isEmpty(requestData)) {
return
}
var pageFilters = mf.core.getInstance().getFilterManager().getFilters(container.getName());
for(var i = 0;i < requestData.length;i++) {
requestData[i].filter = mf.ChainFilter.concatChains(requestData[i].filter, pageFilters);
if(requestData[i].datasrc && requestData[i].datasrc.filters && requestData[i].datasrc.filters.global_operator) {
requestData[i].datasrc.filters.filter_prop = requestData[i].datasrc.filters.global_operator
}
}
this.numWaitingContainers++;
var self = this;
mf.Utils.getAQSProxy().getDataForComponents(requestData, aqsCallback(container))
}
};
mf.ui.page.PageCommonDashBoard.prototype.enterDocument = function() {
goog.base(this, "enterDocument");
this.getHandler().listen(this, [mf.ui.Container.Events.MAXIMIZED, mf.ui.Container.Events.MINIMIZED], this._onChangeContainerShowState, false, this);
var doc = this.getDomHelper().getOwnerDocument(this.getElement());
var helpManager = mf.core.getInstance().getHelpManager();
this.getHandler().listen(doc, goog.events.EventType.MOUSEDOWN, function(e) {
if(helpManager.isEnabled() && !helpManager.isHighlighted() && !goog.dom.getAncestorByClass(e.target, "b-help-box")) {
helpManager.closeHelpBox()
}
}, false, this)
};
mf.ui.page.PageCommonDashBoard.prototype.exitDocument = function() {
goog.base(this, "exitDocument");
goog.events.removeAll(this)
};
mf.ui.page.PageCommonDashBoard.prototype.processResize = function() {
this.getArchitect().reconstruct();
this.forEachChild(function(container) {
if(container.processResize) {
container.processResize()
}
})
};
mf.ui.page.PageCommonDashBoard.prototype._onChangeContainerShowState = function(e) {
if(e.type == mf.ui.Container.Events.MINIMIZED && this._refreshInfo && this._maximizedContainer) {
var skipContainer = this._maximizedContainer;
this._maximizedContainer = null;
this.refresh(null, skipContainer);
return
}
this._maximizedContainer = e.target
};
mf.ui.page.PageCommonDashBoard.prototype.disposeInternal = function() {
goog.base(this, "disposeInternal");
if(this._architect) {
this._architect.dispose()
}
if(this.refresher) {
this.refresher.dispose()
}
this.refresher = null;
this._maximizedContainer = null
};
mf.ui.page.PageCommonDashBoard.prototype.getContainer = function(name) {
return this.getChild(name)
};
mf.ui.page.PageCommonDashBoard.prototype.getContainersAsHash = function() {
var allContainers = goog.object.clone(this.childIndex_);
var self = this;
this.forEachChild(function(container) {
self.includeAllPopup(container, allContainers)
});
return allContainers
};
mf.ui.page.PageCommonDashBoard.prototype.includeAllPopup = function(container, allContainers) {
var popupContainer = container.getPopupObj();
if(popupContainer) {
allContainers[popupContainer.getName()] = popupContainer;
this.includeAllPopup(popupContainer, allContainers)
}
return allContainers
};
mf.ui.page.PageCommonDashBoard.prototype.getRefresher = function() {
return this.refresher
};
mf.ui.page.PageCommonDashBoard.prototype.setRefresher = function(refresher) {
if(this.refresher) {
this.refresher.dispose()
}
this.refresher = refresher
};
mf.ui.page.PageCommonDashBoard.prototype.refresh = function(opt_Refresher, opt_skipContainer) {
goog.base(this, "refresh");
this._refreshInfo = {status:true, result:null, pendingRequests:0, opt_Refresher:opt_Refresher};
if(this._maximizedContainer) {
this._refreshInfo.pendingRequests++;
this._maximizedContainer.refresh(this);
return
}
this.forEachChild(function(container) {
if(opt_skipContainer && opt_skipContainer.name == container.getName() || container.getShowState() == mf.constants.showStates.COLLAPSE) {
return
}
this._refreshInfo.pendingRequests++;
container.refresh(this)
}, this);
var actionBar = this.getPage().getActionBar();
if(actionBar) {
actionBar.refreshActionBar()
}
var pageTabs = this.getPage().getPageLevelTabs();
if(pageTabs) {
this.getPage().refreshPageTabsComponent()
}
};
mf.ui.page.PageCommonDashBoard.prototype.onAfterRefresh = function(status, result, isDisposed) {
this._refreshInfo.pendingRequests--;
if(!status) {
this._refreshInfo.status = false;
this._refreshInfo.result = result
}
if(this._refreshInfo.pendingRequests === 0 && this._refreshInfo.opt_Refresher) {
this._refreshInfo.opt_Refresher.onAfterRefresh(this._refreshInfo.status, this._refreshInfo.result, isDisposed)
}
};
mf.ui.page.PageCommonDashBoard.prototype.getLayout = function() {
return this._architect
};
mf.ui.page.PageCommonDashBoard.prototype.closeAllPopups = function() {
if(goog.isDefAndNotNull(this.children_)) {
var containers = this.children_;
for(var i = 0;i < containers.length;i++) {
var popup = containers[i].getPopupObj();
if(goog.isDefAndNotNull(popup)) {
popup.closeContainer()
}
}
}
};
mf.ui.page.PageCommonDashBoard.prototype.getConatinerStates = function() {
return this._containerStates
};
goog.provide("mf.ui.Size");
goog.require("goog.dom.classes");
goog.require("goog.style");
goog.require("goog.Disposable");
goog.require("goog.math.Size");
mf.ui.Size = function(sizeFromXML) {
goog.base(this);
if(sizeFromXML != undefined) {
this.size = {width:sizeFromXML.width ? sizeFromXML.width.text : null, height:sizeFromXML.height ? sizeFromXML.height.text : null, maxWidth:sizeFromXML.max_width ? sizeFromXML.max_width : null, maxHeight:sizeFromXML.max_height ? sizeFromXML.max_height : null, minWidth:sizeFromXML.min_width ? sizeFromXML.min_width : null, minHeight:sizeFromXML.min_height ? sizeFromXML.min_height : null, widthMetric:sizeFromXML.width ? sizeFromXML.width.metric : null, heightMetric:sizeFromXML.height ? sizeFromXML.height.metric :
null}
}
};
goog.inherits(mf.ui.Size, goog.Disposable);
mf.ui.Size.prototype.size = null;
mf.ui.Size.prototype.isResize = false;
mf.ui.Size.prototype.setSize = function(element, parentSize, className, isPopup, noStretchCss) {
if(this.size) {
if(!noStretchCss) {
this.setClassStyle(element, className, isPopup)
}
if(this.size.width && this.size.width != "null") {
if(this.size.widthMetric == "pct") {
this.setSizeInPercent(element, parentSize)
}else {
goog.style.setWidth(element, this.size.width + "px");
this.isResize = true
}
}
if(this.size.height && this.size.height != "null") {
if(this.size.heightMetric == "pct") {
this.setSizeInPercent(element, parentSize)
}else {
goog.style.setHeight(element, this.size.height + "px");
this.isResize = true
}
}
if(this.size.minWidth && this.size.maxWidth) {
goog.style.setStyle(element, {"min-width":this.size.minWidth + "px", "max-width":this.size.maxWidth + "px"});
this.isResize = true
}
if(this.size.minHeight && this.size.maxHeight) {
goog.style.setStyle(element, {"min-height":this.size.minHeight + "px", "max-height":this.size.maxHeight + "px"});
this.isResize = true
}
}
};
mf.ui.Size.prototype.setClassStyle = function(element, className, isPopup) {
var metricIsPercent = false;
if(this.size.width && this.size.width != "null") {
if(this.size.widthMetric == "pct") {
metricIsPercent = true
}
}
if(this.size.height && this.size.height != "null") {
if(this.size.heightMetric == "pct") {
if(metricIsPercent) {
goog.dom.classes.add(element, className)
}
}
}
if(isPopup) {
goog.dom.classes.add(element, className)
}
};
mf.ui.Size.prototype.setSizeInPercent = function(element, parentSize) {
var marginBox = goog.style.getMarginBox(element);
if(this.size.widthMetric == "pct") {
var width = Math.floor(parentSize.width * this.size.width / 100);
width -= marginBox.left + marginBox.right;
width = Math.max(width, 0);
width += "px";
goog.style.setWidth(element, width);
this.isResize = true
}
if(this.size.heightMetric == "pct") {
var height = Math.floor(parentSize.height * this.size.height / 100);
height -= marginBox.top + marginBox.bottom;
height = Math.max(height, 0);
height += "px";
goog.style.setHeight(element, height);
this.isResize = true
}
};
mf.ui.Size.prototype.needResize = function() {
if(this.size) {
if(this.size.width || this.size.height) {
if(this.size.widthMetric == "pct" || this.size.heightMetric == "pct") {
return true
}else {
return false
}
}else {
return false
}
}
};
mf.ui.Size.prototype.isResized = function() {
return this.isResize
};
mf.ui.Size.prototype.disposeInternal = function() {
goog.base(this, "disposeInternal");
this.size = null;
this.isResize = null
};
mf.ui.Size.prototype.getWidthMetric = function() {
return this.size.widthMetric
};
mf.ui.Size.prototype.getHeightMetric = function() {
return this.size.heightMetric
};
goog.provide("mf.ui.page.PageSize");
goog.require("mf.ui.Size");
mf.ui.page.PageSize = function(sizeFromXML) {
goog.base(this, sizeFromXML)
};
goog.inherits(mf.ui.page.PageSize, mf.ui.Size);
mf.ui.page.PageSize.prototype.setSize = function(element) {
if(this.size) {
var options = ["minWidth", "minHeight"];
var styleOptions = {};
for(var i = 0;i < options.length;i++) {
if(goog.isDefAndNotNull(this.size[options[i]])) {
styleOptions[options[i]] = this.size[options[i]].text ? this.size[options[i]].text : this.size[options[i]];
styleOptions[options[i]] += "px"
}
}
goog.style.setStyle(element, styleOptions)
}
};
mf.ui.page.PageSize.prototype.getMinHeight = function() {
if(this.size && goog.isDefAndNotNull(this.size.minHeight)) {
return parseInt(this.size.minHeight)
}
};
mf.ui.page.PageSize.prototype.pageResize = function(page) {
var bodycontainer = goog.dom.getElement("bodycontainer");
if(goog.userAgent.IE && goog.userAgent.determineVersion_() == "7.0") {
goog.style.setStyle(bodycontainer, "overflow", "hidden")
}
var MIN_DISPLAY_AREA_HEIGHT = this.getMinHeight() || 472;
var bodytable = goog.dom.getElement("bodytable");
var viewSize = goog.dom.getViewportSize();
var display_area_wrapper = goog.dom.getElement("displayAreaWrapper");
var separator = goog.dom.getElement("separator");
goog.style.setHeight(separator, 0);
goog.style.setHeight(display_area_wrapper, 0);
var bodyH = bodycontainer.scrollHeight;
var visibleH = goog.style.getSize(bodycontainer).height;
var maxH = Math.min(bodyH, visibleH);
var actionH = 0;
var pageBar = page.getPageBar();
if(pageBar) {
actionH = goog.dom.getElement(pageBar.getName()).scrollHeight + mf.ui.Page.PADDING_BETWEEN_CONTAINERS
}
var actionBar = page.getActionBar();
if(actionBar) {
actionH = goog.style.getSize(actionBar.getElement()).height + mf.ui.Page.PADDING_BETWEEN_CONTAINERS
}
var pageTabs = page.getPageLevelTabs();
if(pageTabs) {
actionH += goog.style.getSize(pageTabs.getElement()).height + mf.ui.Page.PADDING_BETWEEN_CONTAINERS
}
var displayH = maxH - mf.ui.Page.PADDING_BETWEEN_CONTAINERS - actionH;
var separatorH = displayH + actionH;
if(displayH > visibleH - mf.ui.Page.PADDING_BETWEEN_CONTAINERS - actionH) {
displayH = visibleH - mf.ui.Page.PADDING_BETWEEN_CONTAINERS - actionH
}
if(displayH < MIN_DISPLAY_AREA_HEIGHT) {
displayH = MIN_DISPLAY_AREA_HEIGHT
}
if(goog.userAgent.IE && goog.userAgent.determineVersion_() == "7.0") {
var widthFix = viewSize.width - goog.style.getScrollbarWidth();
goog.style.setWidth(bodytable, widthFix);
var heightFix = goog.style.getSize(bodytable).height;
goog.style.setHeight(bodytable, heightFix);
goog.style.setStyle(bodycontainer, "overflow", "auto")
}
var height = displayH;
if(height < 0) {
height = 0
}
if(height % 2) {
height = height - 1
}
goog.style.setHeight(display_area_wrapper, height);
goog.style.setHeight(separator, Math.max(separatorH, height + actionH))
};
goog.provide("mf.ui.page.containerStates");
goog.require("mf.constants");
goog.require("goog.object");
mf.ui.page.containerStates = function() {
this._containers = [];
this._holes = []
};
mf.ui.page.containerStates.flags = {IN_MAIN_AREA:"isInMainArea", IN_MINIMIZED_AREA:"isInMinimizedArea", WORK:"isWork", ANY:false};
mf.ui.page.containerStates.Descriptor = function(elName, state) {
this.elName = elName;
this.state = state;
this.isLive = true;
this.isActive = this.isInMinimizedArea = this.isInMainArea = false
};
mf.ui.page.containerStates.Descriptor.prototype.elName = null;
mf.ui.page.containerStates.Descriptor.prototype.index = null;
mf.ui.page.containerStates.Descriptor.prototype.state = null;
mf.ui.page.containerStates.Descriptor.prototype.hidePageBarOnExpand = null;
mf.ui.page.containerStates.Descriptor.prototype.width = 0;
mf.ui.page.containerStates.Descriptor.prototype.widthPct = 0;
mf.ui.page.containerStates.Descriptor.prototype.widthMetric = "%";
mf.ui.page.containerStates.Descriptor.prototype.height = 0;
mf.ui.page.containerStates.Descriptor.prototype.heightPct = 0;
mf.ui.page.containerStates.Descriptor.prototype.heightMetric = "%";
mf.ui.page.containerStates.Descriptor.prototype.top = null;
mf.ui.page.containerStates.Descriptor.prototype.left = null;
mf.ui.page.containerStates.Descriptor.prototype.bottom = null;
mf.ui.page.containerStates.Descriptor.prototype.right = null;
mf.ui.page.containerStates.Descriptor.prototype.isVerticalResizable = null;
mf.ui.page.containerStates.Descriptor.prototype.isHorizontalResizable = null;
mf.ui.page.containerStates.Descriptor.prototype.isActive = null;
mf.ui.page.containerStates.Descriptor.prototype.isInMainArea = null;
mf.ui.page.containerStates.Descriptor.prototype.isInMinimizedArea = null;
mf.ui.page.containerStates.Descriptor.prototype.isWork = null;
mf.ui.page.containerStates.Descriptor.prototype.isLive = null;
mf.ui.page.containerStates.Descriptor.prototype.rowspan = 1;
mf.ui.page.containerStates.Descriptor.prototype.colspan = 1;
mf.ui.page.containerStates.Descriptor.prototype.X = null;
mf.ui.page.containerStates.Descriptor.prototype.Y = null;
mf.ui.page.containerStates.prototype._noMaximizedElement = true;
mf.ui.page.containerStates.prototype.extremeExpand = true;
mf.ui.page.containerStates.prototype._containers = null;
mf.ui.page.containerStates.prototype.cleanUp = function() {
this._containers = []
};
mf.ui.page.containerStates.prototype.createElement = function(index, elName, state, hideTabsOnMaximize, isActive) {
if(goog.isDef(this._containers[index])) {
this._containers[index].state = state;
this._containers[index].elName = elName
}else {
this._containers[index] = new mf.ui.page.containerStates.Descriptor(elName, state);
this._containers[index].index = index
}
this._containers[index].hidePageBarOnExpand = hideTabsOnMaximize;
this._containers[index].isActive = !!isActive;
this.refreshStates()
};
mf.ui.page.containerStates.prototype.newHolesList = function() {
var holes = [];
for(var i = 0;i < this._containers.length;i++) {
var descriptor = this._containers[i];
if(!descriptor.isInMainArea) {
var newHole = {top:descriptor.top, left:descriptor.left, right:descriptor.left + descriptor.width, bottom:descriptor.top + descriptor.height};
holes.push(newHole)
}
}
return holes
};
mf.ui.page.containerStates.prototype.getIndexByName = function(name) {
for(var i = 0;i < this._containers.length;i++) {
if(this._containers[i].elName == name) {
return i
}
}
return-1
};
mf.ui.page.containerStates.prototype.refreshStates = function() {
var descriptor, isVisible, isExpand, isNormal, isHidden;
this._pageBarIsVisible = true;
this.isMaximizedElementPresent();
for(var i = 0;i < this._containers.length;i++) {
descriptor = this._containers[i];
isHidden = descriptor.state === mf.constants.showStates.HIDDEN;
isVisible = descriptor.isActive && descriptor.isLive && !isHidden;
isExpand = descriptor.state === mf.constants.showStates.EXPAND;
isNormal = descriptor.state === mf.constants.showStates.NORMAL;
descriptor.isInMainArea = isVisible && (isExpand || this._noMaximizedElement && isNormal);
descriptor.isInMinimizedArea = isVisible && !descriptor.isInMainArea;
this._pageBarIsVisible = this._pageBarIsVisible && !(isVisible && isExpand && descriptor.hidePageBarOnExpand)
}
};
mf.ui.page.containerStates.prototype.getTabsIsVisible = function() {
return this._pageBarIsVisible
};
mf.ui.page.containerStates.prototype.rename = function(oldName, newName) {
for(var i = 0;i < this._containers.length;i++) {
if(this._containers[i].elName == oldName) {
this._containers[i].elName = newName;
break
}
}
};
mf.ui.page.containerStates.prototype.getStateByName = function(name) {
index = this.getIndexByName(name);
if(index < 0) {
throw new Error("Not found container's data");
}
return this._containers[index].state
};
mf.ui.page.containerStates.prototype.changeStateByName = function(name, inputState) {
index = this.getIndexByName(name);
if(index < 0) {
throw new Error("Not found container's data");
}
var prevState = this._containers[index].state;
if(inputState == mf.constants.showStates.EXPAND) {
for(var i = 0;i < this._containers.length;i++) {
if(this._containers[i].state == mf.constants.showStates.EXPAND) {
this._containers[i].state = mf.constants.showStates.NORMAL
}
}
}
this._containers[index].state = inputState == prevState ? mf.constants.showStates.NORMAL : inputState;
this.refreshStates()
};
mf.ui.page.containerStates.prototype.setGeometry = function(index, isActive, sizes, Y, X) {
var descriptor = this._containers[index];
descriptor.isActive = isActive;
descriptor.height = sizes.height ? parseInt(sizes.height, 10) : 0;
if(sizes.heightMetric === "pct" || typeof sizes.heightMetric === "undefined") {
descriptor.heightMetric = "%";
descriptor.isVerticalResizable = true;
descriptor.heightPct = descriptor.height
}else {
descriptor.heightMetric = "px";
descriptor.isVerticalResizable = false;
descriptor.heightPct = 0
}
descriptor.width = sizes.width ? parseInt(sizes.width, 10) : 0;
if(sizes.widthMetric === "pct" || typeof sizes.widthMetric === "undefined") {
descriptor.widthMetric = "%";
descriptor.isHorizontalResizable = true;
descriptor.widthPct = descriptor.width
}else {
descriptor.widthMetric = "px";
descriptor.isHorizontalResizable = false;
descriptor.widthPct = 0
}
descriptor.rowspan = sizes.rowspan ? parseInt(sizes.rowspan) : 1;
descriptor.colspan = sizes.colspan ? parseInt(sizes.colspan) : 1;
descriptor.Y = Y;
descriptor.X = X;
return goog.object.clone(descriptor)
};
mf.ui.page.containerStates.prototype.correctGeometry = function(index) {
this._containers[index].height = this._containers[index].bottom - this._containers[index].top;
this._containers[index].width = this._containers[index].right - this._containers[index].left
};
mf.ui.page.containerStates.prototype.forEachWhich = function(criterion, func, opt_obj) {
var count = 0;
for(var i = 0;i < this._containers.length;i++) {
if(this._containers[i].isLive && (!criterion || this._containers[i][criterion])) {
func.call(opt_obj, goog.object.clone(this._containers[i]), i, this);
count++
}
}
return count
};
mf.ui.page.containerStates.prototype.numberWhich = function(criterion) {
var count = 0;
for(var i = 0;i < this._containers.length;i++) {
if(this._containers[i].isLive && (!criterion || this._containers[i][criterion])) {
count++
}
}
return count
};
mf.ui.page.containerStates.prototype.getAnyWhich = function(criterion) {
var descriptorCopy;
for(var i = 0;i < this._containers.length;i++) {
if(this._containers[i].isLive && (!criterion || this._containers[i][criterion])) {
descriptorCopy = goog.object.clone(this._containers[i]);
return descriptorCopy
}
}
return false
};
mf.ui.page.containerStates.prototype.markAsByCriterion = function(criterion, flag, value) {
for(var i = 0;i < this._containers.length;i++) {
if(this._containers[i].isLive && (!criterion || this._containers[i][criterion])) {
this._containers[i][flag] = value
}else {
this._containers[i][flag] = !value
}
}
return false
};
mf.ui.page.containerStates.prototype.markAsByIndex = function(index, flag, value) {
this._containers[index][flag] = value
};
mf.ui.page.containerStates.prototype.setValue = function(index, propName, value) {
this._containers[index][propName] = value
};
mf.ui.page.containerStates.prototype.setMultiValue = function(index, options) {
for(var i in options) {
this._containers[index][i] = options[i]
}
};
mf.ui.page.containerStates.prototype.drop = function(index) {
this._containers[index].isLive = false
};
mf.ui.page.containerStates.prototype.___dump = function() {
var container, props;
var dump = "";
for(var i = 0;i < this._containers.length;i++) {
dump += "[" + i + "] - ";
props = "";
container = this._containers[i];
for(var k in container) {
props += (props.length ? ", " : "") + k + ": " + container[k]
}
dump += props + "\n"
}
return dump
};
mf.ui.page.containerStates.prototype.isMaximizedElementPresent = function() {
this._noMaximizedElement = true;
for(var i = 0;i < this._containers.length;i++) {
descriptor = this._containers[i];
if(descriptor.isLive && descriptor.state == mf.constants.showStates.EXPAND) {
this._noMaximizedElement = false;
break
}
}
};
mf.ui.page.containerStates.prototype.extremeExpandOn = function() {
return this._noMaximizedElement && this.extremeExpand
};
mf.ui.page.containerStates.prototype.getAllContainers = function() {
return this._containers
};
mf.ui.page.containerStates.prototype.getNoMaximizedElement = function() {
return this._noMaximizedElement
};
goog.provide("mf.ui.title.BarRenderer");
goog.require("goog.dom");
goog.require("mf.Utils");
mf.ui.title.BarRenderer = function() {
};
goog.addSingletonGetter(mf.ui.title.BarRenderer);
mf.ui.title.BarRenderer.prototype.createDom = function(parent) {
var dom = parent.getDomHelper();
var element = dom.createDom("div", "b-title-bar", parent._leftSideEl = dom.createDom("div", "b-title-left-box"), parent._rightSideEl = dom.createDom("div", "b-title-right-box"), dom.createDom("div", "clear"));
goog.style.setWidth(parent._leftSideEl, 1);
mf.Utils.setAttributesForSelenium(element, parent.getRole(), parent.getName());
return element
};
mf.ui.title.BarRenderer.prototype.getBarWidth = function(parent) {
return goog.style.getContentBoxSize(parent.getElement()).width
};
mf.ui.title.BarRenderer.prototype.getBarWidthWithoutPadding = function(parent) {
return goog.style.getContentBoxSize(parent.getElement()).width - goog.style.getPaddingBox(parent.getElement()).left
};
mf.ui.title.BarRenderer.prototype.getBarLeftSideWidth = function(parent) {
return goog.style.getSize(parent._leftSideEl).width - goog.style.getPaddingBox(parent.getElement()).left
};
mf.ui.title.BarRenderer.prototype.getBarRightSideWidth = function(parent) {
return goog.style.getSize(parent._rightSideEl).width
};
mf.ui.title.BarRenderer.prototype.getLeftBox = function(parent) {
return parent._leftSideEl
};
mf.ui.title.BarRenderer.prototype.getRightBox = function(parent) {
return parent._rightSideEl
};
mf.ui.title.BarRenderer.prototype.pageBar = function(parent) {
goog.dom.classes.add(parent.getElement(), "b-page-title-bar")
};
mf.ui.title.BarRenderer.prototype.deletePadding = function(parent) {
goog.dom.classes.add(parent.getElement(), "b-container-title_object-property-sheet")
};
goog.provide("mf.ui.title.items.LinkRenderer");
goog.require("goog.ui.ControlRenderer");
goog.require("mf.Utils");
mf.ui.title.items.LinkRenderer = function() {
goog.ui.ControlRenderer.call(this)
};
goog.inherits(mf.ui.title.items.LinkRenderer, goog.ui.ControlRenderer);
goog.addSingletonGetter(mf.ui.title.items.LinkRenderer);
mf.ui.title.items.LinkRenderer.prototype.createDom = function(parent) {
var dom = parent.getDomHelper();
var element = dom.createDom("span", "b-title-panel", parent._labelEl = dom.createDom("span", "b-title-link datafield-pointer datafield-link", parent.getContent()), dom.createDom("span", "b-title-link-icon", ">"));
mf.Utils.setAttributesForSelenium(element, parent.getRole());
return element
};
goog.provide("mf.ui.title.items.Item");
goog.require("mf.ui.BaseComponent");
mf.ui.title.items.Item = function(renderer, opt_domHelper) {
goog.base(this, renderer, opt_domHelper)
};
goog.inherits(mf.ui.title.items.Item, mf.ui.BaseComponent);
mf.ui.title.items.Item.prototype._role = "item";
mf.ui.title.items.Item.prototype._position = null;
mf.ui.title.items.Item.prototype._content = null;
mf.ui.title.items.Item.prototype.setPosition = function(pos) {
this._position = pos
};
mf.ui.title.items.Item.prototype.getPosition = function() {
return this._position
};
mf.ui.title.items.Item.prototype.getRole = function() {
return this._role
};
mf.ui.title.items.Item.prototype.getContent = function() {
return this._content
};
mf.ui.title.items.Item.prototype.disposeInternal = function() {
goog.base(this, "disposeInternal");
this._position = null;
this._content = null
};
goog.provide("mf.ui.title.items.Link");
goog.require("mf.ui.title.items.Item");
goog.require("mf.ui.title.items.LinkRenderer");
goog.require("goog.events.EventType");
mf.ui.title.items.Link = function(data, opt_renderer, opt_domHelper) {
goog.base(this, opt_renderer || mf.ui.title.items.LinkRenderer.getInstance(), opt_domHelper);
this._content = data.value;
if(mf.core) {
this._commandResponder = mf.core.getInstance().getCommandFactory().getCommand(data.event.left_click)
}
};
goog.inherits(mf.ui.title.items.Link, mf.ui.title.items.Item);
mf.ui.title.items.Link.prototype._role = "link";
mf.ui.title.items.Link.prototype.enterDocument = function() {
goog.base(this, "enterDocument");
this.getHandler().listen(this.getElement(), goog.events.EventType.CLICK, this._leftClickHandler)
};
mf.ui.title.items.Link.prototype._leftClickHandler = function(e) {
this._commandResponder.execute(this);
return true
};
mf.ui.title.items.Link.prototype.disposeInternal = function() {
goog.base(this, "disposeInternal");
this.getHandler().removeAll();
this._commandResponder = null;
this._renderer = null
};
goog.provide("mf.ui.title.icons.IconRenderer");
mf.ui.title.icons.IconRenderer = function() {
};
goog.addSingletonGetter(mf.ui.title.icons.IconRenderer);
mf.ui.title.icons.IconRenderer.prototype._advancedClassName = null;
mf.ui.title.icons.IconRenderer.prototype.createDom = function(parent) {
var dom = parent.getDomHelper();
var elCssClass = "b-title-panel";
if(this._advancedClassName) {
elCssClass += " " + this._advancedClassName
}
var icon = dom.createDom("span", {"class":elCssClass, "flyweightData":this._flyweightData}, dom.htmlToDocumentFragment("&nbsp;"));
return icon
};
goog.provide("mf.ui.title.icons.Icon");
goog.require("mf.ui.BaseComponent");
goog.require("mf.ui.title.icons.IconRenderer");
mf.ui.title.icons.Icon = function(opt_renderer, opt_domHelper) {
goog.base(this, opt_renderer || mf.ui.title.icons.IconRenderer.getInstance(), opt_domHelper)
};
goog.inherits(mf.ui.title.icons.Icon, mf.ui.BaseComponent);
mf.ui.title.icons.Icon.prototype._position = null;
mf.ui.title.icons.Icon.prototype.setPosition = function(pos) {
this._position = pos
};
mf.ui.title.icons.Icon.prototype.getPosition = function() {
return this._position
};
mf.ui.title.icons.Icon.prototype.disposeInternal = function() {
goog.base(this, "disposeInternal");
this._position = null
};
goog.provide("mf.ui.title.icons.CloseRenderer");
goog.require("mf.ui.title.icons.IconRenderer");
mf.ui.title.icons.CloseRenderer = function() {
goog.base(this);
this._advancedClassName = "img-close"
};
goog.inherits(mf.ui.title.icons.CloseRenderer, mf.ui.title.icons.IconRenderer);
goog.addSingletonGetter(mf.ui.title.icons.CloseRenderer);
goog.provide("mf.ui.title.icons.Close");
goog.require("mf.ui.title.icons.Icon");
goog.require("mf.ui.title.icons.CloseRenderer");
goog.require("mf.Utils");
goog.require("goog.events");
goog.require("goog.events.EventType");
mf.ui.title.icons.Close = function(opt_renderer, opt_domHelper) {
goog.base(this, opt_renderer || mf.ui.title.icons.CloseRenderer.getInstance(), opt_domHelper)
};
goog.inherits(mf.ui.title.icons.Close, mf.ui.title.icons.Icon);
mf.ui.title.icons.Close.CLOSE_ICON_CLICK = "click-icon-close";
mf.ui.title.icons.Close.prototype.enterDocument = function() {
mf.Utils.setAttributesForSelenium(this.getElement(), "title.icons", "close");
goog.events.listen(this.getElement(), goog.events.EventType.CLICK, this._onCloseClick, false, this)
};
mf.ui.title.icons.Close.prototype._onCloseClick = function() {
this.dispatchEvent(mf.ui.title.icons.Close.CLOSE_ICON_CLICK);
mf.core.getInstance().getHighlightManager().clearHighlight()
};
goog.provide("mf.ui.title.icons.HelpRenderer");
goog.require("mf.ui.title.icons.IconRenderer");
mf.ui.title.icons.HelpRenderer = function() {
goog.base(this);
this._advancedClassName = "img-question"
};
goog.inherits(mf.ui.title.icons.HelpRenderer, mf.ui.title.icons.IconRenderer);
goog.addSingletonGetter(mf.ui.title.icons.HelpRenderer);
goog.provide("mf.ui.title.icons.Help");
goog.require("mf.ui.title.icons.Icon");
goog.require("mf.ui.title.icons.HelpRenderer");
goog.require("goog.events");
goog.require("goog.events.EventType");
mf.ui.title.icons.Help = function(opt_renderer, opt_domHelper) {
goog.base(this, opt_renderer || mf.ui.title.icons.HelpRenderer.getInstance(), opt_domHelper)
};
goog.inherits(mf.ui.title.icons.Help, mf.ui.title.icons.Icon);
mf.ui.title.icons.Help.HELP_ICON_CLICK = "click-icon-help";
mf.ui.title.icons.Help.prototype.enterDocument = function() {
goog.events.listen(this.getElement(), goog.events.EventType.CLICK, this._onHelpClick, false, this)
};
mf.ui.title.icons.Help.prototype._onHelpClick = function() {
this.dispatchEvent(mf.ui.title.icons.Help.HELP_ICON_CLICK)
};
goog.provide("mf.ui.title.icons.BusyRenderer");
goog.require("mf.ui.title.icons.IconRenderer");
mf.ui.title.icons.BusyRenderer = function() {
goog.base(this);
this._advancedClassName = "img-busy"
};
goog.inherits(mf.ui.title.icons.BusyRenderer, mf.ui.title.icons.IconRenderer);
goog.addSingletonGetter(mf.ui.title.icons.BusyRenderer);
mf.ui.title.icons.BusyRenderer.prototype._prevStateDisplay = null;
mf.ui.title.icons.BusyRenderer.prototype.show = function(element) {
if(element && element.style.display === "none") {
element.style.display = this._prevStateDisplay || ""
}
};
mf.ui.title.icons.BusyRenderer.prototype.hide = function(element) {
if(element && element.style.display !== "none") {
if(element.style.display) {
this._prevStateDisplay = element.style.display
}
element.style.display = "none"
}
};
goog.provide("mf.ui.title.icons.Busy");
goog.require("mf.ui.title.icons.Icon");
goog.require("mf.ui.title.icons.BusyRenderer");
mf.ui.title.icons.Busy = function(opt_renderer, opt_domHelper) {
goog.base(this, opt_renderer || mf.ui.title.icons.BusyRenderer.getInstance(), opt_domHelper)
};
goog.inherits(mf.ui.title.icons.Busy, mf.ui.title.icons.Icon);
mf.ui.title.icons.Busy.prototype.enterDocument = function() {
};
mf.ui.title.icons.Busy.prototype.setVisible = function(show) {
if(show) {
this.getRenderer().show(this.getElement())
}else {
this.getRenderer().hide(this.getElement())
}
};
mf.ui.title.icons.Busy.prototype.show = function() {
this.getRenderer().show(this.getElement())
};
mf.ui.title.icons.Busy.prototype.hide = function() {
this.getRenderer().hide(this.getElement())
};
goog.provide("mf.ui.title.items.PullDownMenuRenderer");
goog.require("goog.ui.ControlRenderer");
goog.require("goog.dom.classes");
goog.require("mf.Utils");
mf.ui.title.items.PullDownMenuRenderer = function() {
goog.base(this)
};
goog.inherits(mf.ui.title.items.PullDownMenuRenderer, goog.ui.ControlRenderer);
goog.addSingletonGetter(mf.ui.title.items.PullDownMenuRenderer);
mf.ui.title.items.PullDownMenuRenderer.prototype.createDom = function(parent) {
var dom = parent.getDomHelper();
var element = dom.createDom("span", "b-field-categories", parent._caption = dom.createDom("span", "b-field-categories-caption"), parent._activeItem = dom.createDom("span", "b-field-categories-item"));
mf.Utils.setAttributesForSelenium(parent._activeItem, "categoriesItem", "memberCompItem");
goog.dom.htmlToDocumentFragment(parent._caption, "&nbsp;");
goog.dom.htmlToDocumentFragment(parent._activeItem, "&nbsp;");
return element
};
mf.ui.title.items.PullDownMenuRenderer.prototype.setActiveItemText = function(parent, text, opt_changestyling) {
if(opt_changestyling) {
goog.dom.classes.set(parent._activeItem, "b-field-categories-item-selector")
}
goog.dom.setTextContent(parent._activeItem, text)
};
mf.ui.title.items.PullDownMenuRenderer.prototype.setCaptionText = function(parent, text) {
goog.dom.setTextContent(parent._caption, text)
};
goog.provide("mf.ui.title.items.ActionsPulldownMenuRenderer");
goog.require("mf.ui.title.items.PullDownMenuRenderer");
mf.ui.title.items.ActionsPulldownMenuRenderer = function() {
goog.base(this)
};
goog.inherits(mf.ui.title.items.ActionsPulldownMenuRenderer, mf.ui.title.items.PullDownMenuRenderer);
goog.addSingletonGetter(mf.ui.title.items.ActionsPulldownMenuRenderer);
mf.ui.title.items.ActionsPulldownMenuRenderer.prototype.createDom = function(parent) {
var dom = parent.getDomHelper();
var elementItem = dom.createDom("span", "b-field-categories-item");
parent._activeItem = elementItem;
return elementItem
};
mf.ui.title.items.ActionsPulldownMenuRenderer.prototype.setActiveItemText = function(parent, text) {
};
mf.ui.title.items.ActionsPulldownMenuRenderer.prototype.setCaptionText = function(parent, text) {
};
goog.provide("mf.ui.Positioning");
goog.require("goog.Disposable");
goog.require("goog.math.Coordinate");
goog.require("goog.positioning.AbsolutePosition");
goog.require("goog.positioning.AnchoredViewportPosition");
goog.require("goog.positioning.Corner");
goog.require("goog.positioning.CornerBit");
goog.require("goog.positioning.Overflow");
goog.require("goog.positioning.OverflowStatus");
goog.require("goog.positioning.ViewportPosition");
goog.require("goog.positioning.ViewportClientPosition");
mf.ui.Positioning = function() {
goog.Disposable.call(this)
};
goog.inherits(mf.ui.Positioning, goog.Disposable);
mf.ui.Positioning.Margin = function(left, right, top, bottom) {
this.left = left;
this.right = right;
this.top = top;
this.bottom = bottom
};
mf.ui.Positioning.getElementPosition = function(element) {
var curX = 0;
var curY = 0;
if(element.offsetParent) {
curX = element.offsetLeft;
curY = element.offsetTop;
while(element = element.offsetParent) {
curX += element.offsetLeft;
curY += element.offsetTop
}
}
return new goog.positioning.ViewportClientPosition(curX, curY)
};
mf.ui.Positioning.moveElementIntoWindow = function(element, opt_margin) {
var margin = typeof opt_margin == "undefined" ? new mf.ui.Positioning.Margin(9, 9, 9, 9) : opt_margin;
var elemPosition = new goog.positioning.ViewportPosition(goog.style.getPosition(element));
var newPosition = mf.ui.Positioning.correctElementPosition(elemPosition, goog.style.getSize(element), margin);
newPosition.reposition(element)
};
mf.ui.Positioning.correctElementPosition = function(position, elementSize, margin) {
var docSize = goog.dom.getViewportSize();
var posX = position.coordinate.x;
var posY = position.coordinate.y;
if(position.coordinate.x < margin.left) {
posX = margin.left
}
if(position.coordinate.y < margin.top) {
posY = margin.top
}
if(elementSize.width + position.coordinate.x + margin.right > docSize.width) {
posX = docSize.width - elementSize.width - margin.right
}
if(elementSize.height + position.coordinate.y + margin.bottom > docSize.height) {
posY = docSize.height - elementSize.height - margin.bottom
}
return new goog.positioning.ViewportClientPosition(posX, posY)
};
mf.ui.Positioning.showWithElement = function(anchorElement, anchorCorner, movableElement, opt_movableCorner) {
var movableCorner = typeof opt_movableCorner != "undefined" ? opt_movableCorner : goog.positioning.Corner.TOP_START;
goog.style.setElementShown(movableElement, true);
var newPosition = new goog.positioning.AnchoredViewportPosition(anchorElement, anchorCorner, true);
newPosition.reposition(movableElement, movableCorner);
return mf.ui.Positioning.getElementPosition(movableElement)
};
mf.ui.Positioning.showWithCoordinateUnderElement = function(x, y, anchorElement, movableElement, opt_movableCorner) {
goog.style.setElementShown(movableElement, true);
var pos = {x:x - goog.style.getClientPosition(anchorElement).x, y:-3};
goog.positioning.positionAtAnchor(anchorElement, opt_movableCorner, movableElement, null, pos);
return mf.ui.Positioning.getElementPosition(movableElement)
};
mf.ui.Positioning.showWithCoordinate = function(x, y, movableElement, opt_movableCorner) {
var movableCorner = typeof opt_movableCorner != "undefined" ? opt_movableCorner : goog.positioning.Corner.TOP_START;
goog.style.setElementShown(movableElement, true);
var newPosition = new goog.positioning.ViewportPosition(x, y);
newPosition.reposition(movableElement, movableCorner);
return mf.ui.Positioning.getElementPosition(movableElement)
};
mf.ui.Positioning.locatePopupContainer = function(popupContainer, eventElem, eventElemOption) {
if(popupContainer.isCentered) {
this.locatePopupInScreenCenter(popupContainer.getElement())
}else {
if(eventElem) {
this.locatePopupNearEventElement(popupContainer.getElement(), eventElem, eventElemOption)
}
}
};
mf.ui.Positioning.locatePopupInScreenCenter = function(popupElem) {
var height = goog.dom.getViewportSize().height;
var width = goog.dom.getViewportSize().width;
var left = width / 2 - goog.style.getSize(popupElem).width / 2;
var top = height / 2 - goog.style.getSize(popupElem).height / 2;
var newPosition = new goog.positioning.AbsolutePosition(Math.round(left), Math.round(top));
newPosition.reposition(popupElem)
};
mf.ui.Positioning.locatePopupNearEventElement = function(popupElem, eventElem, eventElemOption) {
var screenSize = goog.dom.getViewportSize();
var eventElemRect = goog.positioning.getVisiblePart_(eventElem);
if(eventElemRect.height == 0 || eventElemRect.width == 0 && eventElemOption) {
if(eventElemOption.event) {
eventElem = eventElemOption.event.currentTarget.container;
eventElemRect = goog.positioning.getVisiblePart_(eventElem)
}
}
var popupEl = popupElem;
var popupElemRect = goog.style.getSize(popupEl);
var popupShift = Math.round((eventElemRect.width - popupElemRect.width) / 2);
var popupBorder = new goog.math.Box(0, 0, 0, 0);
var stepForShift = 15;
var preserveSize = goog.style.getScrollbarWidth() + 2;
var cornerEvent = 0;
var cornerPopup = goog.positioning.CornerBit.BOTTOM;
var leftCornerValue = eventElemRect.left + eventElemRect.width / 2 + popupElemRect.width / 2 + preserveSize;
if(screenSize.width < leftCornerValue) {
popupShift -= Math.round(leftCornerValue - screenSize.width)
}
goog.positioning.positionAtAnchor(eventElem, cornerEvent, popupEl, cornerPopup, new goog.math.Coordinate(popupShift, this.OFFSET_BETWEEN_POPUP_AND_PARENT));
var popupOffset = new goog.math.Coordinate(popupShift, this.OFFSET_BETWEEN_POPUP_AND_PARENT);
var overflowStatus = goog.positioning.positionAtAnchor(eventElem, goog.positioning.Corner.TOP_LEFT, popupEl, goog.positioning.Corner.BOTTOM_LEFT, popupOffset, popupBorder, goog.positioning.Overflow.FAIL_Y);
if(overflowStatus & goog.positioning.OverflowStatus.FAILED_TOP) {
cornerEvent = goog.positioning.CornerBit.BOTTOM;
cornerPopup = 0
}else {
cornerEvent = 0;
cornerPopup = goog.positioning.CornerBit.BOTTOM
}
while(goog.positioning.OverflowStatus.FAILED_LEFT & goog.positioning.positionAtAnchor(eventElem, cornerEvent, popupEl, cornerPopup, popupOffset, popupBorder, goog.positioning.Overflow.FAIL_X)) {
popupShift += stepForShift;
popupOffset = new goog.math.Coordinate(popupShift, this.OFFSET_BETWEEN_POPUP_AND_PARENT)
}
goog.positioning.positionAtAnchor(eventElem, cornerEvent, popupEl, cornerPopup, new goog.math.Coordinate(popupShift, this.OFFSET_BETWEEN_POPUP_AND_PARENT))
};
mf.ui.Positioning.setTopLeftCoordinates = function(popup, top, left) {
var popupSize = goog.style.getSize(popup.getElement());
var totalLeft = left + popupSize.width;
var totalHeight = top + popupSize.height;
var screenSize = goog.dom.getViewportSize();
var screenWidth = screenSize.width;
var screenHeight = screenSize.height;
var pagePadding = 10;
if(totalLeft > screenWidth && screenWidth > popupSize.width) {
left -= totalLeft - screenWidth + pagePadding
}
if(totalHeight > screenHeight && screenHeight > popupSize.height) {
top -= totalHeight - screenHeight
}
var style = {"position":"absolute", "top":top + "px", "left":left + "px"};
goog.style.setStyle(popup.getElement(), style)
};
goog.provide("mf.ui.menu.PopupMenu");
goog.require("goog.ui.PopupMenu");
goog.require("mf.ui.Positioning");
mf.ui.menu.PopupMenu = function(opt_domHelper, opt_renderer) {
goog.ui.PopupMenu.call(this, opt_domHelper, opt_renderer)
};
goog.inherits(mf.ui.menu.PopupMenu, goog.ui.PopupMenu);
mf.ui.menu.PopupMenu.prototype.rightClickManager = null;
mf.ui.menu.PopupMenu.prototype.simpleShow = function(element, e) {
var target = this.createAttachTarget(element);
var popupEl = goog.style.getSize(this.getElement());
var elemPosition;
if(!element.isContainer && !element.isCellHeader) {
elemPosition = mf.ui.Positioning.showWithCoordinateUnderElement(e.clientX, e.clientY, element, this.getElement(), goog.positioning.Corner.BOTTOM_LEFT)
}else {
elemPosition = mf.ui.Positioning.showWithCoordinate(e.clientX, e.clientY, this.getElement(), goog.positioning.Corner.BOTTOM_END)
}
var newPosition = mf.ui.Positioning.correctElementPosition(elemPosition, popupEl, new mf.ui.Positioning.Margin(9, 9, 9, 9));
this.showMenu(target, newPosition.coordinate.x, newPosition.coordinate.y)
};
mf.ui.menu.PopupMenu.prototype.show = function(element, x, y) {
var target = this.createAttachTarget(element);
this.showMenu(target, x, y)
};
mf.ui.menu.PopupMenu.prototype.render = function(opt_parentElement) {
mf.ui.menu.PopupMenu.superClass_.render.call(this, opt_parentElement);
goog.dom.classes.add(this.getElement(), "g-shadow");
goog.style.setStyle(this.getElement(), "z-index", "1100")
};
mf.ui.menu.PopupMenu.prototype.setRightClickManager = function(manager) {
this.rightClickManager = manager
};
mf.ui.menu.PopupMenu.prototype.hide = function() {
if(this.rightClickManager) {
this.rightClickManager.showing = false
}
mf.ui.menu.PopupMenu.superClass_.hide.call(this)
};
mf.ui.menu.PopupMenu.prototype.handleBlur = function(e) {
return
};
goog.provide("mf.ui.title.items.PullDownMenu");
goog.require("mf.ui.title.items.Item");
goog.require("mf.ui.menu.PopupMenu");
goog.require("goog.ui.MenuItem");
goog.require("goog.dom.DomHelper");
goog.require("goog.math.Box");
goog.require("goog.ui.MenuSeparator");
goog.require("goog.positioning.Corner");
goog.require("mf.ui.title.items.PullDownMenuRenderer");
goog.require("mf.Utils");
mf.ui.title.items.PullDownMenu = function(opt_renderer, opt_domHelper) {
goog.base(this, opt_renderer || mf.ui.title.items.PullDownMenuRenderer.getInstance(), opt_domHelper)
};
goog.inherits(mf.ui.title.items.PullDownMenu, mf.ui.title.items.Item);
mf.ui.title.items.PullDownMenu.prototype._popupMenu = null;
mf.ui.title.items.PullDownMenu.prototype._data = null;
mf.ui.title.items.PullDownMenu.prototype._activeMenuItem = null;
mf.ui.title.items.PullDownMenu.prototype._caption = null;
mf.ui.title.items.PullDownMenu.prototype._activeItem = null;
mf.ui.title.items.PullDownMenu.prototype._selector = null;
mf.ui.title.items.PullDownMenu.prototype._isColumnsMenu = null;
mf.ui.title.items.PullDownMenu.MENU_ITEM_HEIGHT = 24;
mf.ui.title.items.PullDownMenu.MENU_ITEM_MARGIN_LEFT = -2;
mf.ui.title.items.PullDownMenu.prototype.setData = function(data) {
var lastFieldCategory;
var infoFromAdp = [];
var uniqueTableKey = "";
if(goog.isDefAndNotNull(this._tableWidget)) {
lastFieldCategory = this._tableWidget.getFieldCategory();
infoFromAdp = goog.array.clone(this._tableWidget.getComponent()._allInfoFromADP);
uniqueTableKey = this._tableWidget.getComponent().getUniqueName()
}
var defaultMenuItemIndex = 0;
this._data = data;
this._isColumnsMenu = data == null || data[0] == undefined ? true : false;
if(this._isColumnsMenu) {
if(goog.isDefAndNotNull(data)) {
this._createDefaultItems("Custom Columns", false)
}else {
this._data = {};
this._createDefaultItems("Default Columns", true)
}
}
this._popupMenu = new mf.ui.menu.PopupMenu;
var self = this, defOption = null;
var i = 0;
var keys = goog.object.getKeys(this._data);
goog.object.forEach(this._data, function(option) {
if(option.display_string == "_hr") {
var menuItem = new goog.ui.MenuSeparator
}else {
if(option.is_default && !goog.isDefAndNotNull(lastFieldCategory) && this._isColumnsMenu) {
defaultMenuItemIndex = i;
defOption = option;
var menuItem = new goog.ui.MenuItem(goog.dom.createDom("div", null, goog.dom.createDom("span", {"class":"b-field-categories-item-default"}, option.display_string), goog.dom.createDom("span", {"class":"b-field-categories-item-default-icon"})))
}else {
if(option.is_default) {
var menuItem = new goog.ui.MenuItem(goog.dom.createDom("div", {"class":"b-field-categories-item-nondefault"}, option.display_string));
defaultMenuItemIndex = i;
defOption = option
}else {
var menuItem = new goog.ui.MenuItem(goog.dom.createDom("div", {"class":"b-field-categories-item-nondefault"}, option.display_string))
}
}
}
if(goog.array.isEmpty(infoFromAdp)) {
if(menuItem instanceof goog.ui.MenuItem) {
menuItem.setValue(option.field)
}
}else {
var findAny = false;
for(var y = 0;y < infoFromAdp.length;y++) {
if(goog.isDefAndNotNull(infoFromAdp[y].columns) && infoFromAdp[y].key == uniqueTableKey + "|" + keys[i]) {
menuItem.setValue(infoFromAdp[y].columns.join(" "));
findAny = true
}
}
if(!findAny && menuItem instanceof goog.ui.MenuItem) {
menuItem.setValue(option.field)
}
}
menuItem.setId(keys[i]);
this._popupMenu.addItem(menuItem);
i++
}, this);
if(this._popupMenu.getItemAt(0)) {
this._popupMenu.getElement().style.zIndex = "10";
if(goog.isDefAndNotNull(defOption)) {
this.setActiveCaptionText(defOption.display_string, this._isColumnsMenu)
}
var activeMenuItem;
if(!goog.isDefAndNotNull(lastFieldCategory)) {
activeMenuItem = goog.object.findKey(this._data, function(dataItem) {
if(dataItem.is_default) {
return true
}
return false
}, this)
}else {
activeMenuItem = lastFieldCategory
}
this.setActiveMenuItem(activeMenuItem);
if(this._isColumnsMenu) {
var popupMargin = new goog.math.Box(-1 * defaultMenuItemIndex * mf.ui.title.items.PullDownMenu.MENU_ITEM_HEIGHT - (6 - defaultMenuItemIndex), 0, 0, mf.ui.title.items.PullDownMenu.MENU_ITEM_MARGIN_LEFT)
}else {
var popupMargin = new goog.math.Box(0, 0, 0, 0)
}
this._popupMenu.render(document.body);
this._attachThePopup(popupMargin);
this.getHandler().listen(this._popupMenu, goog.ui.Component.EventType.ACTION, this._onPopupClick)
}
};
mf.ui.title.items.PullDownMenu.prototype._attachThePopup = function(popupMargin) {
this._popupMenu.attach(this._activeItem, goog.positioning.Corner.TOP_LEFT, goog.positioning.Corner.TOP_LEFT, null, popupMargin)
};
mf.ui.title.items.PullDownMenu.prototype._createDefaultItems = function(itemText, isDefault) {
this._data.customColumns = {display_string:itemText, field:"", is_default:isDefault};
this._data._hr = {display_string:"_hr", field:"", is_default:false};
this._data._showhide = {display_string:"Edit Current View", field:"", is_default:false}
};
mf.ui.title.items.PullDownMenu.prototype.enterDocument = function() {
goog.base(this, "enterDocument")
};
mf.ui.title.items.PullDownMenu.prototype.getActiveMenuItem = function() {
return this._activeMenuItem
};
mf.ui.title.items.PullDownMenu.prototype.setActiveMenuItem = function(activeMenuItemName) {
this._activeMenuItem = activeMenuItemName
};
mf.ui.title.items.PullDownMenu.prototype._onPopupClick = function(e) {
var targetText = goog.dom.getTextContent(e.target.content_);
if(targetText == "Edit Current View") {
var commandInfo = {type:"openPopup", targetID:"pg_ap_cdp", modal:true, centerScreen:true, useLocalData:true, componentData:this._tableWidget};
var command = mf.core.getInstance().getCommandFactory().getCommand(commandInfo);
command.execute(this);
e.preventDefault();
e.stopPropagation();
return false
}
this._oldActiveMenuItem = this._activeMenuItem;
var activeMenuItem = goog.object.findKey(this._data, function(dataItem) {
if(dataItem.display_string == targetText) {
return true
}
return false
}, this);
this.setActiveMenuItem(activeMenuItem);
if(this._oldActiveMenuItem == this._activeMenuItem) {
e.preventDefault();
e.stopPropagation();
return false
}
this.setActiveCaptionText(targetText, this._isColumnsMenu);
this.setSelectedItem(this._activeMenuItem, targetText)
};
mf.ui.title.items.PullDownMenu.prototype.setActiveCaptionText = function(caption, isColumn) {
if(goog.isDefAndNotNull(this._popupMenu)) {
this.getRenderer().setActiveItemText(this, caption, isColumn)
}
};
mf.ui.title.items.PullDownMenu.prototype.setSelectedItem = function(child_key, child_caption) {
if(goog.isDefAndNotNull(this._popupMenu)) {
var element;
this._popupMenu.getChild(child_key).setContent(goog.dom.createDom("span", null, element = goog.dom.createDom("span", {"class":"b-field-categories-item-default"}, child_caption), goog.dom.createDom("span", {"class":"b-field-categories-item-default-icon"})));
mf.Utils.setAttributesForSelenium(element, "selectedMenuItem", "memberCompItem");
var keys = goog.object.getKeys(this._data);
var oldCaption = "";
for(var i = 0;i < keys.length;i++) {
if(keys[i] == this._oldActiveMenuItem) {
oldCaption = this._data[keys[i]].display_string;
break
}
}
if(goog.isDefAndNotNull(this._oldActiveMenuItem)) {
this._popupMenu.getChild(this._oldActiveMenuItem).setContent(goog.dom.createDom("div", {"class":"b-field-categories-item-nondefault"}, oldCaption))
}
var activeMenuItemIndex = goog.array.indexOf(keys, child_key);
if(this._isColumnsMenu) {
var popupMargin = new goog.math.Box(-1 * activeMenuItemIndex * mf.ui.title.items.PullDownMenu.MENU_ITEM_HEIGHT - (6 - activeMenuItemIndex), 0, 0, mf.ui.title.items.PullDownMenu.MENU_ITEM_MARGIN_LEFT)
}else {
var popupMargin = new goog.math.Box(0, 0, 0, 0)
}
this._popupMenu.detach(this._activeItem);
this._attachThePopup(popupMargin)
}
};
mf.ui.title.items.PullDownMenu.prototype.disposeInternal = function() {
goog.base(this, "disposeInternal");
this._data = null;
this._renderer = null;
this._position = null;
this._caption = null;
this._selector = null;
this._activeItem = null;
this._activeMenuItem = null;
if(goog.isDefAndNotNull(this._tableWidget)) {
this._tableWidget = null
}
if(this._popupMenu) {
this._popupMenu.dispose()
}
this._popupMenu = null;
this.getHandler().removeAll()
};
goog.provide("mf.ui.title.items.ActionsPulldownMenu");
goog.require("mf.ui.title.items.ActionsPulldownMenuRenderer");
goog.require("mf.ui.title.items.PullDownMenu");
mf.ui.title.items.ActionsPulldownMenu = function(opt_renderer, opt_domHelper) {
goog.base(this, opt_renderer || mf.ui.title.items.ActionsPulldownMenuRenderer.getInstance(), opt_domHelper)
};
goog.inherits(mf.ui.title.items.ActionsPulldownMenu, mf.ui.title.items.PullDownMenu);
mf.ui.title.items.ActionsPulldownMenu.prototype._dataFromXML = null;
mf.ui.title.items.ActionsPulldownMenu.prototype.leftClickCommand = null;
mf.ui.title.items.ActionsPulldownMenu.prototype.role = "ActionsPulldownMenuComponent";
mf.ui.title.items.ActionsPulldownMenu.prototype.setData = function(data, items) {
this._dataFromXML = data;
var dataQuery = {};
if(goog.isArray(this._dataFromXML.menu_item)) {
for(var i = 0;i < this._dataFromXML.menu_item.length;i++) {
goog.object.add(dataQuery, i, this.createItem(this._dataFromXML.menu_item[i]))
}
}else {
goog.object.add(dataQuery, 0, this.createItem(this._dataFromXML.menu_item))
}
goog.base(this, "setData", dataQuery);
this._popupMenu.detach(this._activeItem);
this._popupMenu.attach(this._activeItem, goog.positioning.Corner.BOTTOM_LEFT, goog.positioning.Corner.TOP_LEFT)
};
mf.ui.title.items.ActionsPulldownMenu.prototype.createItem = function(data) {
var item = {display_string:data.label};
return item
};
mf.ui.title.items.ActionsPulldownMenu.prototype._onPopupClick = function(e) {
goog.base(this, "_onPopupClick", e);
var item = null;
if(goog.isArray(this._dataFromXML.menu_item)) {
item = goog.array.find(this._dataFromXML.menu_item, function(item) {
return item.label == e.target.content_
}, this)
}else {
item = this._dataFromXML.menu_item
}
this.createEventCommand(item);
this.leftClickCommand.execute(this)
};
mf.ui.title.items.ActionsPulldownMenu.prototype.createEventCommand = function(item) {
var commandInfo = {event_type:item.event.left_click.type, target_id:item.event.left_click.targetID, cstmDialog:item.event.left_click.cstmDialog, methodName:item.event.left_click.methodName};
this.leftClickCommand = mf.core.getInstance().getCommandFactory().getAQSCommand(commandInfo)
};
mf.ui.title.items.ActionsPulldownMenu.prototype.disposeInternal = function() {
goog.base(this, "disposeInternal");
this._dataFromXML = null;
this.leftClickCommand = null
};
goog.provide("mf.ui.title.items.FloorsPulldownMenuRenderer");
goog.require("mf.ui.title.items.PullDownMenuRenderer");
mf.ui.title.items.FloorsPulldownMenuRenderer = function() {
goog.base(this)
};
goog.inherits(mf.ui.title.items.FloorsPulldownMenuRenderer, mf.ui.title.items.PullDownMenuRenderer);
goog.addSingletonGetter(mf.ui.title.items.FloorsPulldownMenuRenderer);
goog.provide("mf.ui.title.items.FloorsPulldownMenu");
goog.require("mf.ui.title.items.FloorsPulldownMenuRenderer");
goog.require("mf.ui.title.items.PullDownMenu");
mf.ui.title.items.FloorsPulldownMenu = function(opt_renderer, opt_domHelper) {
goog.base(this, opt_renderer || mf.ui.title.items.FloorsPulldownMenuRenderer.getInstance(), opt_domHelper)
};
goog.inherits(mf.ui.title.items.FloorsPulldownMenu, mf.ui.title.items.PullDownMenu);
mf.ui.title.items.FloorsPulldownMenu.prototype.role = "FloorsPulldownMenuComponent";
mf.ui.title.items.FloorsPulldownMenu.prototype.setData = function(items) {
var dataQuery = {};
this._callback = items.callback;
var itemsData = items.data;
for(var i = 0;i < itemsData.length;i++) {
var item = {display_string:itemsData[i].floor_name, field:{floor_id:itemsData[i].floor_id}, is_default:items.selectedFloorName == itemsData[i].floor_name};
goog.object.add(dataQuery, i, item)
}
goog.base(this, "setData", dataQuery)
};
mf.ui.title.items.FloorsPulldownMenu.prototype._onPopupClick = function(e) {
goog.base(this, "_onPopupClick", e);
var item = null;
this._callback.call(this, e.target.model_.floor_id)
};
mf.ui.title.items.FloorsPulldownMenu.prototype.enterDocument = function() {
goog.base(this, "enterDocument");
goog.dom.classes.add(this.getElement(), "b-filter-pull-down");
this.getRenderer().setCaptionText(this, " Show:")
};
mf.ui.title.items.FloorsPulldownMenu.prototype.disposeInternal = function() {
goog.base(this, "disposeInternal");
this._callback = null
};
goog.provide("mf.ui.title.icons.MinimizeRenderer");
goog.require("mf.ui.title.icons.IconRenderer");
goog.require("mf.Utils");
goog.require("mf.constants");
goog.require("mf.ui.page.PageCommonDashBoard");
mf.ui.title.icons.MinimizeRenderer = function() {
goog.base(this);
this._advancedClassName = "img-minimize";
this._flyweightData = "command: " + mf.constants.showStates.COLLAPSE + "; eventGroup:" + mf.ui.page.PageCommonDashBoard.events.CHANGE_SHOW_STATE
};
goog.inherits(mf.ui.title.icons.MinimizeRenderer, mf.ui.title.icons.IconRenderer);
goog.addSingletonGetter(mf.ui.title.icons.MinimizeRenderer);
mf.ui.title.icons.MinimizeRenderer.prototype.createDom = function(parent) {
var element = goog.base(this, "createDom", parent);
mf.Utils.setAttributesForSelenium(element, "titleButton", "minimize_button");
return element
};
goog.provide("mf.ui.title.icons.Minimize");
goog.require("mf.ui.title.icons.Icon");
goog.require("mf.ui.title.icons.MinimizeRenderer");
goog.require("goog.events");
goog.require("goog.events.EventType");
mf.ui.title.icons.Minimize = function(opt_renderer, opt_domHelper) {
goog.base(this, opt_renderer || mf.ui.title.icons.MinimizeRenderer.getInstance(), opt_domHelper)
};
goog.inherits(mf.ui.title.icons.Minimize, mf.ui.title.icons.Icon);
mf.ui.title.icons.Minimize.MINIMIZE_ICON_CLICK = "click-icon-minimized";
mf.ui.title.icons.Minimize.prototype.enterDocument = function() {
goog.events.listen(this.getElement(), goog.events.EventType.CLICK, this._onMinOrMaxClick, false, this)
};
mf.ui.title.icons.Minimize.prototype._onMinOrMaxClick = function() {
this.dispatchEvent(mf.ui.page.PageCommonDashBoard.events.CHANGE_SHOW_STATE)
};
goog.provide("mf.ui.title.icons.MaximizeRenderer");
goog.require("mf.ui.title.icons.IconRenderer");
goog.require("mf.Utils");
goog.require("mf.constants");
goog.require("mf.ui.page.PageCommonDashBoard");
mf.ui.title.icons.MaximizeRenderer = function() {
goog.base(this);
this._advancedClassName = "img-maximize";
this._flyweightData = "command: " + mf.constants.showStates.EXPAND + "; eventGroup:" + mf.ui.page.PageCommonDashBoard.events.CHANGE_SHOW_STATE
};
goog.inherits(mf.ui.title.icons.MaximizeRenderer, mf.ui.title.icons.IconRenderer);
goog.addSingletonGetter(mf.ui.title.icons.MaximizeRenderer);
mf.ui.title.icons.MaximizeRenderer.prototype.createDom = function(parent) {
var element = goog.base(this, "createDom", parent);
mf.Utils.setAttributesForSelenium(element, "titleButton", "maximize_button");
return element
};
goog.provide("mf.ui.title.icons.Maximize");
goog.require("mf.ui.title.icons.Icon");
goog.require("mf.ui.title.icons.MaximizeRenderer");
goog.require("goog.events");
goog.require("goog.events.EventType");
mf.ui.title.icons.Maximize = function(opt_renderer, opt_domHelper) {
goog.base(this, opt_renderer || mf.ui.title.icons.MaximizeRenderer.getInstance(), opt_domHelper)
};
goog.inherits(mf.ui.title.icons.Maximize, mf.ui.title.icons.Icon);
mf.ui.title.icons.Maximize.MAXIMIZE_ICON_CLICK = "click-icon-maximized";
mf.ui.title.icons.Maximize.prototype.enterDocument = function() {
goog.events.listen(this.getElement(), goog.events.EventType.CLICK, this._onMinOrMaxClick, false, this)
};
mf.ui.title.icons.Maximize.prototype._onMinOrMaxClick = function() {
this.dispatchEvent(mf.ui.page.PageCommonDashBoard.events.CHANGE_SHOW_STATE)
};
goog.provide("mf.ui.title.items.PaginationRenderer");
goog.require("goog.ui.ControlRenderer");
mf.ui.title.items.PaginationRenderer = function() {
goog.ui.ControlRenderer.call(this)
};
goog.inherits(mf.ui.title.items.PaginationRenderer, goog.ui.ControlRenderer);
goog.addSingletonGetter(mf.ui.title.items.PaginationRenderer);
mf.ui.title.items.PaginationRenderer.prototype.createDom = function(parent) {
var dom = parent.getDomHelper();
var element = dom.createDom("span", "b-title-panel", parent._prevEl = dom.createDom("span", "table-pagination-buttons-item"), parent._nextEl = dom.createDom("span", "table-pagination-buttons-item"));
parent._paginationWraper = element;
goog.dom.classes.add(element, "table-pagination-buttons-wrapper");
goog.dom.setTextContent(parent._prevEl, "Prev " + mf.ui.table.Table.SHOW_ROWS_ON_PAGE);
goog.dom.setTextContent(parent._nextEl, "Next " + mf.ui.table.Table.SHOW_ROWS_ON_PAGE);
this.setVisibleItem(parent, "none");
return element
};
mf.ui.title.items.PaginationRenderer.prototype.updatePaginationCount = function(parent, rowsCount) {
if(parent._prevEl) {
goog.dom.setTextContent(parent._prevEl, "Prev " + rowsCount)
}
if(parent._nextEl) {
goog.dom.setTextContent(parent._nextEl, "Next " + rowsCount)
}
};
mf.ui.title.items.PaginationRenderer.prototype.setVisibleItem = function(parent, style) {
if(parent._prevEl) {
goog.style.setStyle(parent._prevEl, "display", style)
}
if(parent._nextEl) {
goog.style.setStyle(parent._nextEl, "display", style)
}
if(parent._paginationWraper) {
goog.style.setStyle(parent._paginationWraper, "display", style)
}
var parentTitle = parent.getParent();
if(parentTitle && parentTitle.isCreatedForPagination && goog.string.isEmpty(style)) {
parentTitle.processShowingOfPaginationButtons()
}
};
mf.ui.title.items.PaginationRenderer.prototype.disablePrevItem = function(parent) {
if(parent._prevEl) {
goog.dom.classes.remove(parent._prevEl, "table-pagination-buttons-item-disabled")
}
};
mf.ui.title.items.PaginationRenderer.prototype.enablePrevItem = function(parent) {
if(parent._prevEl) {
goog.dom.classes.add(parent._prevEl, "table-pagination-buttons-item-disabled")
}
};
mf.ui.title.items.PaginationRenderer.prototype.enableNextItem = function(parent) {
if(parent._nextEl) {
goog.dom.classes.add(parent._nextEl, "table-pagination-buttons-item-disabled")
}
};
mf.ui.title.items.PaginationRenderer.prototype.disableNextItem = function(parent) {
if(parent._nextEl) {
goog.dom.classes.remove(parent._nextEl, "table-pagination-buttons-item-disabled")
}
};
mf.ui.title.items.PaginationRenderer.prototype.getPrevItem = function(parent) {
if(parent._prevEl) {
return parent._prevEl
}
return null
};
mf.ui.title.items.PaginationRenderer.prototype.getNextItem = function(parent) {
if(parent._nextEl) {
return parent._nextEl
}
return null
};
mf.ui.title.items.PaginationRenderer.prototype.setInformStringTitle = function(parent, txt) {
if(parent._subTitleTextEl) {
parent._subTitleTextEl.title = txt
}
};
goog.provide("mf.ui.title.items.Pagination");
goog.require("mf.ui.title.items.Item");
goog.require("mf.ui.title.items.PaginationRenderer");
goog.require("goog.events.EventType");
mf.ui.title.items.Pagination = function(opt_renderer, opt_domHelper) {
goog.base(this, opt_renderer || mf.ui.title.items.PaginationRenderer.getInstance(), opt_domHelper)
};
goog.inherits(mf.ui.title.items.Pagination, mf.ui.title.items.Item);
mf.ui.title.items.Pagination.Events = {PREV_CLICKED:"container-pagination-prev", NEXT_CLICKED:"container-pagination-next", MODIFY_TABLE_PAGINATION:"container-modify-table-pagination"};
mf.ui.title.items.Pagination.prototype._onModifyTablePagination = function(e) {
this._setPaginationState(e.paginationStatus);
e.preventDefault();
e.stopPropagation()
};
mf.ui.title.items.Pagination.prototype._setPaginationState = function(paginationStatus) {
this.getRenderer().updatePaginationCount(this, paginationStatus.rowsCount);
if(!paginationStatus.prev && !paginationStatus.next) {
this.getRenderer().setVisibleItem(this, "none")
}else {
this.getRenderer().setVisibleItem(this, "")
}
this._setOrUnsetListenOnItems(paginationStatus)
};
mf.ui.title.items.Pagination.prototype._setOrUnsetListenOnItems = function(paginationStatus) {
var handler = this.getHandler();
if(paginationStatus.prev) {
handler.listen(this.getRenderer().getPrevItem(this), goog.events.EventType.CLICK, this._onPrevClick, false, this);
this.getRenderer().disablePrevItem(this)
}else {
handler.unlisten(this.getRenderer().getPrevItem(this), goog.events.EventType.CLICK, this._onPrevClick, false, this);
this.getRenderer().enablePrevItem(this)
}
if(paginationStatus.next) {
handler.listen(this.getRenderer().getNextItem(this), goog.events.EventType.CLICK, this._onNextClick, false, this);
this.getRenderer().disableNextItem(this)
}else {
handler.unlisten(this.getRenderer().getNextItem(this), goog.events.EventType.CLICK, this._onNextClick, false, this);
this.getRenderer().enableNextItem(this)
}
};
mf.ui.title.items.Pagination.prototype._onPrevClick = function(e) {
this.dispatchEvent(mf.ui.title.items.Pagination.Events.PREV_CLICKED)
};
mf.ui.title.items.Pagination.prototype._onNextClick = function(e) {
this.dispatchEvent(mf.ui.title.items.Pagination.Events.NEXT_CLICKED)
};
mf.ui.title.items.Pagination.prototype.listenChangesFromTable = function(container) {
this.getHandler().listen(container, mf.ui.title.items.Pagination.Events.MODIFY_TABLE_PAGINATION, this._onModifyTablePagination, false, this)
};
mf.ui.title.items.Pagination.prototype.disposeInternal = function() {
goog.base(this, "disposeInternal");
this.getHandler().removeAll();
this._renderer = null
};
goog.provide("mf.ui.title.items.MemberRenderer");
goog.require("mf.ui.title.items.PullDownMenuRenderer");
mf.ui.title.items.MemberRenderer = function() {
goog.base(this)
};
goog.inherits(mf.ui.title.items.MemberRenderer, mf.ui.title.items.PullDownMenuRenderer);
goog.addSingletonGetter(mf.ui.title.items.MemberRenderer);
goog.provide("mf.ui.title.items.Member");
goog.require("mf.ui.title.items.MemberRenderer");
goog.require("mf.ui.title.items.PullDownMenu");
mf.ui.title.items.Member = function(opt_renderer, opt_domHelper) {
goog.base(this, opt_renderer || mf.ui.title.items.MemberRenderer.getInstance(), opt_domHelper)
};
goog.inherits(mf.ui.title.items.Member, mf.ui.title.items.PullDownMenu);
mf.ui.title.items.Member.prototype._dataFromXML = null;
mf.ui.title.items.Member.prototype.leftClickCommand = null;
mf.ui.title.items.Member.prototype.role = "MemberComponent";
mf.ui.title.items.Member.prototype.filter = null;
mf.ui.title.items.Member.prototype.enterDocument = function() {
goog.base(this, "enterDocument");
this.getRenderer().setCaptionText(this, " Member:")
};
mf.ui.title.items.Member.prototype.setData = function(data, items) {
this._dataFromXML = data.event.select_value;
var dataQuery = {};
if(!this.leftClickCommand) {
this.createEventCommand()
}
var all = {display_string:"ALL", field:{member_id:null, member_role:null}, is_default:true};
goog.object.add(dataQuery, "99", all);
var itemsData = items[0].data;
for(var i = 0;i < itemsData.length;i++) {
var item = {display_string:itemsData[i].member_role, field:{member_id:itemsData[i].member_id, member_role:itemsData[i].member_role}, is_default:false};
goog.object.add(dataQuery, itemsData[i].member_id, item)
}
goog.base(this, "setData", dataQuery)
};
mf.ui.title.items.Member.prototype._onPopupClick = function(e) {
goog.base(this, "_onPopupClick", e);
this.createFilter(e);
this.leftClickCommand.execute(this)
};
mf.ui.title.items.Member.prototype.createEventCommand = function() {
var commandInfo = {event_type:this._dataFromXML.type, target_id:this._dataFromXML.targetID};
this.leftClickCommand = mf.core.getInstance().getCommandFactory().getAQSCommand(commandInfo)
};
mf.ui.title.items.Member.prototype.createFilter = function(e) {
this.filter = null;
if(!goog.isNull(e.target.model_.member_role)) {
var obj = {dtype:this._dataFromXML.datasrc.device_type, name:this._dataFromXML.datasrc.field_name, operator:"equals", value:e.target.model_.member_id};
var chain = {filter_prop:{operator:"and"}, filter_list:[obj]};
this.filter = new mf.ChainFilter(chain)
}else {
this.filter = new mf.ChainFilter
}
};
mf.ui.title.items.Member.prototype.getFilterForRequest = function() {
return this.filter
};
mf.ui.title.items.Member.prototype.disposeInternal = function() {
goog.base(this, "disposeInternal");
this._dataFromXML = null;
this.filter = null
};
goog.provide("mf.ui.title.items.LinkButtonRenderer");
goog.require("goog.ui.LinkButtonRenderer");
mf.ui.title.items.LinkButtonRenderer = function() {
goog.ui.LinkButtonRenderer.call(this)
};
goog.inherits(mf.ui.title.items.LinkButtonRenderer, goog.ui.LinkButtonRenderer);
goog.addSingletonGetter(mf.ui.title.items.LinkButtonRenderer);
mf.ui.title.items.LinkButtonRenderer.CSS_CLASS = goog.getCssName("b-tab-panel-button");
mf.ui.title.items.LinkButtonRenderer.prototype.getCssClass = function() {
return mf.ui.title.items.LinkButtonRenderer.CSS_CLASS
};
mf.ui.title.items.LinkButtonRenderer.prototype.setText = function(element, text) {
goog.dom.setTextContent(element, text)
};
goog.provide("mf.ui.title.items.GroupButtonsRenderer");
goog.require("goog.ui.ControlRenderer");
mf.ui.title.items.GroupButtonsRenderer = function() {
goog.base(this)
};
goog.inherits(mf.ui.title.items.GroupButtonsRenderer, goog.ui.ControlRenderer);
goog.addSingletonGetter(mf.ui.title.items.GroupButtonsRenderer);
mf.ui.title.items.GroupButtonsRenderer.prototype.createDom = function(parent) {
var dom = parent.getDomHelper();
var element = dom.createDom("span", "b-title-panel");
goog.dom.classes.add(element, parent._delimiterClass);
return element
};
goog.provide("mf.ui.title.items.ButtonRenderer");
goog.require("goog.ui.CustomButtonRenderer");
mf.ui.title.items.ButtonRenderer = function() {
goog.ui.CustomButtonRenderer.call(this)
};
goog.inherits(mf.ui.title.items.ButtonRenderer, goog.ui.CustomButtonRenderer);
goog.addSingletonGetter(mf.ui.title.items.ButtonRenderer);
mf.ui.title.items.ButtonRenderer.CSS_CLASS = goog.getCssName("b-filter-panel-button");
mf.ui.title.items.ButtonRenderer.prototype.getCssClass = function() {
return mf.ui.title.items.ButtonRenderer.CSS_CLASS
};
mf.ui.title.items.ButtonRenderer.prototype.createDom = function(parent) {
var dom = parent.getDomHelper();
var element = dom.createElement("span");
return element
};
mf.ui.title.items.ButtonRenderer.prototype.setText = function(element, text) {
goog.dom.setTextContent(element, text)
};
goog.provide("mf.ui.menu.RightClickManager");
goog.require("goog.events.EventHandler");
goog.require("goog.events.EventType");
mf.ui.menu.RightClickManager = function() {
goog.Disposable.call(this)
};
goog.inherits(mf.ui.menu.RightClickManager, goog.Disposable);
mf.ui.menu.RightClickManager.disableBubbleForComponent = function(component, element) {
if(!element) {
element = component.getElement()
}
component.getHandler().listen(element, goog.events.EventType.CONTEXTMENU, function(e) {
e.preventDefault();
e.stopPropagation();
return false
})
};
mf.ui.menu.RightClickManager.prototype._element = null;
mf.ui.menu.RightClickManager.prototype._items = null;
mf.ui.menu.RightClickManager.prototype.rightClickMenu = null;
mf.ui.menu.RightClickManager.prototype._eventHandler = null;
mf.ui.menu.RightClickManager.prototype.showing = false;
mf.ui.menu.RightClickManager.prototype._name = "";
mf.ui.menu.RightClickManager.prototype.attach = function(element) {
this._element = element;
this.getHandler().listen(this._element, goog.events.EventType.CONTEXTMENU, this.rightClickHandler_, false, this)
};
mf.ui.menu.RightClickManager.prototype.flyweightAttach = function(element) {
this._element = element;
mf.delegateListeners.listen(this._element, goog.events.EventType.CONTEXTMENU, this.rightClickHandler_, false, this)
};
mf.ui.menu.RightClickManager.prototype.haveMenuItems = function(element) {
if(this._items && this._items.length > 0) {
return true
}
return false
};
mf.ui.menu.RightClickManager.prototype.showMenuInPosition = function(x, y) {
var rightClickMenu = this._getRightClickMenu();
this.showing = true;
rightClickMenu.setRightClickManager(this);
rightClickMenu.show(this._element, x, y)
};
mf.ui.menu.RightClickManager.prototype.rightClickHandler_ = function(e) {
var rightClickMenu = this._getRightClickMenu();
if(rightClickMenu) {
this.showing = true;
rightClickMenu.setRightClickManager(this);
rightClickMenu.simpleShow(this._element, e);
e.preventDefault();
e.stopPropagation();
return
}
};
mf.ui.menu.RightClickManager.prototype.push = function(menuItemManager, positionOfMenu) {
if(!this._items) {
this._items = []
}
var itIsDuplicate = goog.array.find(this._items, function(tesst) {
if(tesst._label == menuItemManager._label) {
return true
}
return false
}, this);
if(itIsDuplicate) {
return
}
if(goog.isNumber(positionOfMenu)) {
goog.array.insertAt(this._items, menuItemManager, positionOfMenu)
}else {
this._items.push(menuItemManager)
}
};
mf.ui.menu.RightClickManager.prototype._getRightClickMenu = function() {
if(!this.rightClickMenu) {
if(this._items && this._items.length) {
this.rightClickMenu = new mf.ui.menu.PopupMenu;
this.rightClickMenu.setFocusable(false);
goog.array.forEach(this._items, function(item) {
var menuItem = item.createMenuItem();
this.rightClickMenu.addItem(menuItem);
this.getHandler().listen(menuItem.getElement(), goog.events.EventType.CLICK, item.execute, false, item)
}, this);
this.rightClickMenu.render(document.body)
}
if(this.rightClickMenu && this.rightClickMenu.getElement()) {
this.rightClickMenu.getElement().logicalParentDOM = this._element
}
}
return this.rightClickMenu
};
mf.ui.menu.RightClickManager.prototype.getHandler = function() {
return this._eventHandler || (this._eventHandler = new goog.events.EventHandler(this))
};
mf.ui.menu.RightClickManager.prototype.setName = function(name) {
this._name = name
};
mf.ui.menu.RightClickManager.prototype.getName = function() {
return this._name
};
mf.ui.menu.RightClickManager.prototype.deleteAllItems = function() {
if(this._items) {
goog.array.forEach(this._items, function(item) {
item.dispose()
})
}
this._items = null
};
mf.ui.menu.RightClickManager.prototype.disposeInternal = function() {
if(this.rightClickMenu) {
this.rightClickMenu.dispose()
}
this.rightClickMenu = null;
if(this._eventHandler) {
this._eventHandler.removeAll();
this._eventHandler.dispose();
delete this._eventHandler
}
this.deleteAllItems();
this._element = null;
mf.ui.menu.RightClickManager.superClass_.disposeInternal.call(this)
};
goog.provide("mf.ui.title.items.Button");
goog.require("mf.ui.title.items.ButtonRenderer");
goog.require("goog.ui.ToggleButton");
goog.require("mf.ui.menu.RightClickManager");
goog.require("mf.Utils");
mf.ui.title.items.Button = function(label, value, content, opt_renderer, opt_domHelper) {
goog.ui.ToggleButton.call(this, content, opt_renderer || mf.ui.title.items.ButtonRenderer.getInstance(), opt_domHelper);
if(!label) {
throw new Error("Data not passed.");
}
this._label = label;
this._value = value
};
goog.inherits(mf.ui.title.items.Button, goog.ui.ToggleButton);
mf.ui.title.items.Button.prototype._label = null;
mf.ui.title.items.Button.prototype._role = "button";
mf.ui.title.items.Button.prototype._value = null;
mf.ui.title.items.Button.prototype._rightClickManager = null;
mf.ui.title.items.Button.prototype.createDom = function() {
var element = this.getRenderer().createDom(this);
this.decorateInternal(element)
};
mf.ui.title.items.Button.prototype.decorateInternal = function(element) {
mf.ui.title.items.Button.superClass_.decorateInternal.call(this, element);
this.getRenderer().setText(this.getElement(), this._label);
mf.Utils.setAttributesForSelenium(element, this.getRole())
};
mf.ui.title.items.Button.prototype.enterDocument = function() {
mf.ui.title.items.Button.superClass_.enterDocument.call(this);
mf.Utils.setAttributesForSelenium(this.getElement(), this.getRole());
mf.ui.menu.RightClickManager.disableBubbleForComponent(this)
};
mf.ui.title.items.Button.prototype.getValue = function() {
return this._value
};
mf.ui.title.items.Button.prototype.getRole = function() {
return this._role
};
mf.ui.title.items.Button.prototype.setActivity = function(isActive) {
this.setChecked(isActive)
};
mf.ui.title.items.Button.prototype.setRightClickManager = function(rightClickManager) {
this._rightClickManager = rightClickManager;
this._rightClickManager.attach(this.getElement())
};
mf.ui.title.items.Button.prototype.disposeInternal = function() {
goog.base(this, "disposeInternal");
if(this._rightClickManager) {
this._rightClickManager.dispose();
this._rightClickManager = null
}
this._renderer = null
};
goog.provide("mf.filter.FilterFilterBarBuildingStrategy");
goog.require("mf.filter.FilterBuildingStrategy");
goog.require("mf.FilterStorage");
mf.filter.FilterFilterBarBuildingStrategy = function() {
};
goog.inherits(mf.filter.FilterFilterBarBuildingStrategy, mf.filter.FilterBuildingStrategy);
goog.addSingletonGetter(mf.filter.FilterFilterBarBuildingStrategy);
mf.filter.FilterFilterBarBuildingStrategy.prototype.getDrillDownFilter = function(parent, commandType, opt_isSelfTarget, opt_useDataSrc) {
var filterBar = parent;
var result = new mf.ChainFilter;
if(filterBar.isActionButton()) {
if(commandType == "openPage") {
var page = mf.Utils.getParentByRole(filterBar, "page");
result = page.getFilterForRequest();
var pageFiltersFromFilterManager = mf.core.getInstance().getFilterManager().getFilters("page");
result = mf.ChainFilter.concatChains(result, pageFiltersFromFilterManager)
}
}else {
if(filterBar.hasSelectedButton() && filterBar.getDatasrc()) {
var datasrc = filterBar.getDatasrc();
var filterObj = new mf.FilterStorage({name:datasrc.field_name, dtype:datasrc.device_type, value:filterBar.getValue()});
if(datasrc.operator) {
filterObj.operator = datasrc.operator
}
var container = mf.Utils.getParentByRole(parent, "container");
var parentName = container ? mf.Utils.getParentByRole(parent, "container").getName() : "page";
if(filterBar.getValue()) {
result.addFilter(filterObj);
mf.core.getInstance().getFilterManager().addFilter(result, parentName)
}else {
mf.core.getInstance().getFilterManager().removeFilter(filterObj, parentName)
}
}
}
return result
};
goog.provide("mf.ui.title.items.GroupButtons");
goog.require("mf.ui.title.items.GroupButtonsRenderer");
goog.require("mf.ui.title.items.Button");
goog.require("goog.array");
goog.require("goog.dom");
goog.require("mf.ui.title.items.Item");
goog.require("mf.filter.FilterFilterBarBuildingStrategy");
mf.ui.title.items.GroupButtons = function(name, isSetDelimiter, opt_renderer, opt_domHelper) {
goog.base(this, opt_renderer || mf.ui.title.items.GroupButtonsRenderer.getInstance(), opt_domHelper);
if(!name) {
throw new Error("Filter name is required.");
}
this._name = name;
this._delimiterClass = isSetDelimiter ? "b-title-panel-with-vert-delimiter" : "";
this._buttons = [];
this._selectedButtonIndex = -1
};
goog.inherits(mf.ui.title.items.GroupButtons, mf.ui.title.items.Item);
mf.ui.title.items.GroupButtons.prototype._delimiterClass = null;
mf.ui.title.items.GroupButtons.prototype._role = "filterbar";
mf.ui.title.items.GroupButtons.prototype._name = null;
mf.ui.title.items.GroupButtons.prototype._datasrc = null;
mf.ui.title.items.GroupButtons.prototype._buttons = null;
mf.ui.title.items.GroupButtons.prototype._defaultButton = -1;
mf.ui.title.items.GroupButtons.prototype._selectedButtonIndex = -1;
mf.ui.title.items.GroupButtons.prototype._isActionButton = false;
mf.ui.title.items.GroupButtons.prototype.textForTitlebar = "";
mf.ui.title.items.GroupButtons.prototype.enterDocument = function() {
goog.base(this, "enterDocument");
this.getHandler().listen(this, goog.ui.Component.EventType.ACTION, this._onButtonClicking)
};
mf.ui.title.items.GroupButtons.prototype.setData = function(data, opt_renderer) {
var eventInfo = data.event.left_click;
if(mf.core) {
var command = mf.core.getInstance().getCommandFactory().getCommand(eventInfo);
this._commandResponder = command
}
this._datasrc = eventInfo ? eventInfo.datasrc : null;
this.addMany(data.items.item, opt_renderer);
this.setDefaultButton(data.selected);
this.setActiveButton(data.default_selected || data.selected);
if(data.actionButton) {
this.setIsActionButton()
}
};
mf.ui.title.items.GroupButtons.prototype.addButton = function(data, opt_renderer) {
var button = new mf.ui.title.items.Button(data.label, data.value, null, opt_renderer);
button.setSupportedState(goog.ui.Component.State.HOVER, false);
button.setSupportedState(goog.ui.Component.State.FOCUSED, false);
this.addChild(button, true);
this._buttons.push(button);
if(!this.hasSelectedButton()) {
this._setActiveButton(0)
}
return button
};
mf.ui.title.items.GroupButtons.prototype.addMany = function(buttons, opt_renderer) {
if(!buttons) {
throw new Error("Buttons data is not specified");
}
goog.object.forEach(buttons, function(button) {
this.addButton(button, opt_renderer)
}, this)
};
mf.ui.title.items.GroupButtons.prototype._onButtonClicking = function(e) {
var button = e.target;
if(button == this || !button.getValue) {
return false
}
var checkedButton = this.getActiveButton();
if(button == checkedButton) {
button.setChecked(true);
return false
}
checkedButton.setChecked(false);
this._selectedButtonIndex = goog.array.indexOf(this._buttons, button);
if(!this.hasSelectedButton()) {
this._setActiveButton(0)
}
button.setChecked(true);
var historyValue = mf.Utils.getHistoryValueByKey("titleBarValue");
this.textForTitlebar = goog.isDefAndNotNull(historyValue) ? historyValue : "";
this._commandResponder.execute(this);
return true
};
mf.ui.title.items.GroupButtons.prototype._setActiveButton = function(index) {
this._checkIndex(index);
if(this.hasSelectedButton()) {
this._buttons[this._selectedButtonIndex].setActivity(false)
}
this._selectedButtonIndex = index;
var button = this._buttons[index];
button.setActivity(true)
};
mf.ui.title.items.GroupButtons.prototype.setActiveButton = function(value) {
if(this.getActiveButton().getValue() != value) {
for(var i = 0;i < this._buttons.length;i++) {
if(this._buttons[i].getValue() == value) {
this._setActiveButton(i);
break
}
}
}
};
mf.ui.title.items.GroupButtons.prototype.setDefaultButton = function(value) {
this._defaultButton = value
};
mf.ui.title.items.GroupButtons.prototype.setDefaultState = function() {
this.setActiveButton(this._defaultButton)
};
mf.ui.title.items.GroupButtons.prototype.getActiveButton = function() {
return this.hasSelectedButton() ? this._buttons[this._selectedButtonIndex] : null
};
mf.ui.title.items.GroupButtons.prototype.hasSelectedButton = function() {
return this._selectedButtonIndex >= 0 ? true : false
};
mf.ui.title.items.GroupButtons.prototype._checkIndex = function(index) {
if(index >= this._buttons.length || index < 0) {
throw new Error("Invalid index " + index);
}
};
mf.ui.title.items.GroupButtons.prototype.getValue = function() {
return this.hasSelectedButton() ? this._buttons[this._selectedButtonIndex].getValue() : null
};
mf.ui.title.items.GroupButtons.prototype.getName = function() {
return this._name
};
mf.ui.title.items.GroupButtons.prototype.getDatasrc = function() {
return this._datasrc
};
mf.ui.title.items.GroupButtons.prototype.getFilterForRequest = function(commandType, opt_isSelfTarget, opt_useDataSrc) {
return mf.filter.FilterFilterBarBuildingStrategy.getInstance().getFilterForRequest(this, commandType, opt_isSelfTarget, opt_useDataSrc)
};
mf.ui.title.items.GroupButtons.prototype.setIsActionButton = function() {
this._isActionButton = true
};
mf.ui.title.items.GroupButtons.prototype.isActionButton = function() {
return this._isActionButton
};
mf.ui.title.items.GroupButtons.prototype.disposeInternal = function() {
goog.base(this, "disposeInternal");
for(var i = 0;i < this._buttons.length;i++) {
this._buttons[i].dispose()
}
goog.array.clear(this._buttons);
this.getHandler().removeAll();
this._selectedButtonIndex = -1;
this._commandResponder = null;
this._renderer = null
};
goog.provide("mf.ui.title.items.FilterPullDown");
goog.require("mf.ui.title.items.MemberRenderer");
goog.require("mf.ui.title.items.PullDownMenu");
mf.ui.title.items.FilterPullDown = function(opt_renderer, opt_domHelper) {
goog.base(this, opt_renderer || mf.ui.title.items.MemberRenderer.getInstance(), opt_domHelper)
};
goog.inherits(mf.ui.title.items.FilterPullDown, mf.ui.title.items.PullDownMenu);
mf.ui.title.items.FilterPullDown.prototype.leftClickCommand = null;
mf.ui.title.items.FilterPullDown.prototype.role = "FilterPullDown";
mf.ui.title.items.FilterPullDown.prototype.filter = null;
mf.ui.title.items.FilterPullDown.prototype._datasrc = null;
mf.ui.title.items.FilterPullDown.prototype.titleText = null;
mf.ui.title.items.FilterPullDown.prototype.setData = function(data) {
var dataQuery = {};
if(!this.leftClickCommand && data.event && data.event.left_click) {
var left_click = data.event.left_click;
this.createEventCommand(left_click);
this._datasrc = left_click.datasrc
}
if(data.title) {
this.titleText = data.title
}
var itemsData = data.items.item;
for(var i = 0;i < itemsData.length;i++) {
var item = {display_string:itemsData[i].label, field:{member_id:i, member_role:itemsData[i].value}, is_default:i == 0 ? true : false};
goog.object.add(dataQuery, i, item)
}
goog.base(this, "setData", dataQuery)
};
mf.ui.title.items.FilterPullDown.prototype._onPopupClick = function(e) {
goog.base(this, "_onPopupClick", e);
this.createFilter(e);
this.leftClickCommand.execute(this)
};
mf.ui.title.items.FilterPullDown.prototype.createEventCommand = function(commandInfo) {
this.leftClickCommand = mf.core.getInstance().getCommandFactory().getCommand(commandInfo)
};
mf.ui.title.items.FilterPullDown.prototype.createFilter = function(e) {
this.filter = null;
if(!goog.isNull(e.target.model_.member_role)) {
var filterStorageObj = new mf.FilterStorage({name:this._datasrc.field_name, dtype:this._datasrc.device_type, value:e.target.model_.member_role, operator:"equals"});
this.filter = new mf.ChainFilter;
this.filter.addFilter(filterStorageObj)
}
};
mf.ui.title.items.FilterPullDown.prototype.getFilterForRequest = function() {
return this.filter
};
mf.ui.title.items.FilterPullDown.prototype.enterDocument = function() {
goog.base(this, "enterDocument");
goog.dom.classes.add(this.getElement(), "b-filter-pull-down")
};
mf.ui.title.items.FilterPullDown.prototype.setActiveCaptionText = function(caption, isColumn) {
if(this.titleText && this.titleText.length > 0) {
if(this.titleText.indexOf("%1") != -1) {
caption = this.titleText.replace("%1", caption)
}else {
caption = this.titleText + "(" + caption + ")"
}
}
if(goog.isDefAndNotNull(this._popupMenu)) {
this.getRenderer().setActiveItemText(this, caption, isColumn)
}
};
mf.ui.title.items.FilterPullDown.prototype._attachThePopup = function(popupMargin) {
this._popupMenu.attach(this._activeItem, goog.positioning.Corner.TOP_RIGHT, goog.positioning.Corner.TOP_RIGHT, null, popupMargin)
};
goog.provide("mf.ui.title.items.ButtonsPanelRenderer");
goog.require("goog.ui.ControlRenderer");
mf.ui.title.items.ButtonsPanelRenderer = function() {
goog.base(this)
};
goog.inherits(mf.ui.title.items.ButtonsPanelRenderer, goog.ui.ControlRenderer);
goog.addSingletonGetter(mf.ui.title.items.ButtonsPanelRenderer);
mf.ui.title.items.ButtonsPanelRenderer.prototype.createDom = function(parent) {
var dom = parent.getDomHelper();
var element = dom.createDom("span", "b-title-panel");
element.innerHTML = "&nbsp;";
return element
};
goog.provide("mf.ui.title.items.ButtonsPanel");
goog.require("mf.ui.title.items.GroupButtons");
goog.require("mf.ui.title.items.ButtonsPanelRenderer");
goog.require("mf.ui.title.items.Item");
goog.require("mf.ui.title.items.FilterPullDown");
goog.require("mf.ui.title.items.LinkButtonRenderer");
mf.ui.title.items.ButtonsPanel = function(opt_renderer, opt_domHelper) {
goog.base(this, opt_renderer || mf.ui.title.items.ButtonsPanelRenderer.getInstance(), opt_domHelper)
};
goog.inherits(mf.ui.title.items.ButtonsPanel, mf.ui.title.items.Item);
mf.ui.title.items.ButtonsPanel.prototype._role = "buttonspanel";
mf.ui.title.items.ButtonsPanel.prototype._filters = null;
mf.ui.title.items.ButtonsPanel.prototype._getFilters = function() {
if(!this._filters) {
this._filters = {}
}
return this._filters
};
mf.ui.title.items.ButtonsPanel.prototype.setData = function(buttonsInfo) {
var delimiter = false;
for(var i = 0;i < buttonsInfo.length;i++) {
var filterInfo = buttonsInfo[i];
if(filterInfo.presentation == "dropdown") {
var filterPullDown = new mf.ui.title.items.FilterPullDown;
this.addChild(filterPullDown, true);
filterPullDown.setData(filterInfo)
}else {
var filterBar = new mf.ui.title.items.GroupButtons(filterInfo.name, delimiter);
goog.object.set(this._getFilters(), filterBar.getName(), filterBar);
this.addChild(filterBar, true);
var opt_renderer;
if(filterInfo.presentation == "link") {
opt_renderer = mf.ui.title.items.LinkButtonRenderer.getInstance()
}
filterBar.setData(filterInfo, opt_renderer)
}
delimiter = true
}
};
mf.ui.title.items.ButtonsPanel.prototype.getFilterForRequest = function() {
var filters = new mf.ChainFilter;
for(var filterId in this._filters) {
var filterInfo = this._filters[filterId].getFilterForRequest();
if(filterInfo) {
filters = mf.ChainFilter.concatChains(filters, filterInfo)
}
}
return filters
};
mf.ui.title.items.ButtonsPanel.prototype.updateFilters = function(filters) {
for(var filterName in this._filters) {
if(filters[filterName]) {
this._filters[filterName].setActiveButton(filters[filterName])
}else {
this._filters[filterName].setDefaultState()
}
}
};
mf.ui.title.items.ButtonsPanel.prototype.getFilterState = function() {
var filterState = {};
for(var filterId in this._filters) {
var filter = this._filters[filterId];
filterState[filter.getName()] = filter.getValue()
}
return filterState
};
mf.ui.title.items.ButtonsPanel.prototype.disposeInternal = function() {
goog.base(this, "disposeInternal");
this._renderer = null
};
goog.provide("mf.ui.title.items.BreadcrumbRenderer");
goog.require("goog.ui.ControlRenderer");
goog.require("mf.Utils");
mf.ui.title.items.BreadcrumbRenderer = function() {
goog.ui.ControlRenderer.call(this)
};
goog.inherits(mf.ui.title.items.BreadcrumbRenderer, goog.ui.ControlRenderer);
goog.addSingletonGetter(mf.ui.title.items.BreadcrumbRenderer);
mf.ui.title.items.BreadcrumbRenderer.prototype.createDom = function(parent) {
var dom = parent.getDomHelper();
var element = dom.createDom("span", "b-title-panel");
mf.Utils.setAttributesForSelenium(element, parent.getRole());
return element
};
mf.ui.title.items.BreadcrumbRenderer.prototype.createItem = function(parent, value, id, is_static) {
var dom = parent.getDomHelper();
var display_value = value.toString() !== "" ? value.toString() : mf.Utils.EMPTY_VALUE;
var classes = "b-title-link datafield-pointer b-title-breadcrumb-link";
var element = dom.createDom("span", {"class":classes, "breadCrumbId":id}, display_value);
mf.Utils.setAttributesForSelenium(element, parent.getRole(), "breadcrumbElement");
element.is_static = mf.Utils.isTrue(is_static) ? true : false;
return element
};
mf.ui.title.items.BreadcrumbRenderer.prototype.createStaticItem = function(parent, info) {
return this.createItem(parent, info.disp_string, info.breadcrumb_pos, info.is_static)
};
mf.ui.title.items.BreadcrumbRenderer.prototype.drawItems = function(parent, childs) {
var dom = parent.getDomHelper();
var count = 0;
var allSize = childs.length - 1;
goog.array.forEach(childs, function(child) {
parent.getElement().appendChild(child);
if(count !== allSize) {
parent.getElement().appendChild(dom.createDom("span", "b-title-breadcrumb-icon", ">"))
}else {
var classes = "b-title-breadcrumb-icon b-title-breadcrumb-icon-last";
parent.getElement().appendChild(dom.createDom("span", {"class":classes}, ">"))
}
count++
}, this)
};
mf.ui.title.items.BreadcrumbRenderer.prototype.clearItems = function(parent) {
var dom = parent.getDomHelper();
dom.removeChildren(parent.getElement())
};
goog.provide("mf.ui.title.items.Breadcrumb");
goog.require("mf.ui.title.items.Item");
goog.require("mf.ui.title.items.BreadcrumbRenderer");
goog.require("goog.events.EventType");
mf.ui.title.items.Breadcrumb = function(opt_renderer, opt_domHelper) {
goog.base(this, opt_renderer || mf.ui.title.items.BreadcrumbRenderer.getInstance(), opt_domHelper)
};
goog.inherits(mf.ui.title.items.Breadcrumb, mf.ui.title.items.Item);
mf.ui.title.items.Breadcrumb.prototype._role = "breadcrumb";
mf.ui.title.items.Breadcrumb.prototype.container = null;
mf.ui.title.items.Breadcrumb.prototype.filterManager = null;
mf.ui.title.items.Breadcrumb.prototype.parentName = null;
mf.ui.title.items.Breadcrumb.prototype.previousFilter = null;
mf.ui.title.items.Breadcrumb.prototype.enterDocument = function() {
goog.base(this, "enterDocument");
this.getHandler().listen(this.getElement(), goog.events.EventType.CLICK, this._leftClickHandler);
this.parent = mf.Utils.getParentByRole(this, "container") || mf.Utils.getParentByRole(this, "page");
var container = mf.Utils.getParentByRole(this, "container");
this.isContainer = !!container;
this.filterManager = mf.core.getInstance().getFilterManager();
var filter = mf.core.getInstance().getPage().getFilterForRequest();
var pos = 0;
for(var i = 0;i < filter.filter_list.length;i++) {
if(filter.filter_list[i].disp_string && filter.filter_list[i].isDrillDown) {
filter.filter_list[i].breadcrumbs_pos = pos++
}
}
if(container && container._internalFilters) {
for(var _i = 0;_i < container._internalFilters.filter_list.length;_i++) {
filter.filter_list.push(goog.object.clone(container._internalFilters.filter_list[_i]))
}
}
var breadcrumbs = mf.ChainFilter.getBreadcrumbs(filter);
this.parentName = this.isContainer ? this.parent.getName() : "page";
this.filterManager.setFilter(breadcrumbs, this.parentName)
};
mf.ui.title.items.Breadcrumb.prototype.updateBreadcrumbs = function(name) {
this.getRenderer().clearItems(this);
var items = [];
var staticBreadCrumbsInfo = this.parent.getBreadCrumbInfo ? this.parent.getBreadCrumbInfo() : null;
if(goog.isDefAndNotNull(staticBreadCrumbsInfo) && goog.isDefAndNotNull(staticBreadCrumbsInfo[0])) {
var bar = mf.Utils.getParentByRole(this, "title.bar");
bar.hasStaticBreadCrumbs = true;
var staticBreadCrumbsData = this.createStaticBreadcrumbData(staticBreadCrumbsInfo);
for(var i = 0;i < staticBreadCrumbsData.length;i++) {
items[i] = this.getRenderer().createStaticItem(this, staticBreadCrumbsData[i])
}
}else {
var breadcrumbFilters = this.filterManager.getBreadcrumbFilters(name);
for(var i = 0;i < breadcrumbFilters.filter_list.length;i++) {
items[breadcrumbFilters.filter_list[i].breadcrumbs_pos] = this.getRenderer().createItem(this, breadcrumbFilters.filter_list[i].disp_string, breadcrumbFilters.filter_list[i].breadcrumbs_pos, false)
}
}
this.getRenderer().drawItems(this, items)
};
mf.ui.title.items.Breadcrumb.prototype.createStaticBreadcrumbData = function(breadcrumbs) {
var staticBreadCrumbsData = [];
for(var i = 0, length = breadcrumbs.length;i < length;i++) {
staticBreadCrumbsData.push({disp_string:breadcrumbs[i].title, breadcrumb_pos:i, is_static:true})
}
return staticBreadCrumbsData
};
mf.ui.title.items.Breadcrumb.prototype._leftClickHandler = function(e) {
if(goog.isDefAndNotNull(e.target.breadCrumbId)) {
var breadCrumbClickPosition = e.target.breadCrumbId;
this.previousFilter = this.filterManager.getBreadcrumbFilters(this.parentName, breadCrumbClickPosition);
if(this.filterManager.hasLocalFilters("page") && breadCrumbClickPosition === 0) {
this.filterManager.removePageFilterByName(this.filterManager.filters["page"].filter_list[0].name)
}
var breadCrumbIsStatic = e.target.is_static;
this.filterManager.truncateBreadcrumbFilters(breadCrumbClickPosition, this.parentName);
var leftClickInfo;
var eventInfo = this.getProperEvent(breadCrumbClickPosition);
if((!this.previousFilter.isEmpty() || breadCrumbIsStatic) && goog.isDefAndNotNull(eventInfo) && goog.isDefAndNotNull(eventInfo.event) && goog.isDefAndNotNull(eventInfo.event.left_click)) {
leftClickInfo = eventInfo.event.left_click;
if(goog.isDefAndNotNull(this.previousFilter.filter_list[0])) {
leftClickInfo.group_by = this.previousFilter.filter_list[0].name
}
}else {
leftClickInfo = {type:"userAction", targetID:this.parentName, user_action:mf.constants.ADD_UPDATE_PAGE_FILTER}
}
var container = mf.Utils.getParentByRole(this, "container");
if(container && container.name == "cont_webcnt_popup") {
leftClickInfo = {type:"replaceComponent", event_type:"replaceComponent", source_id:"comp_webcnt_popup", sourceID:"comp_webcnt_popup", target_id:"comp_webcnt_popup_users", targetID:"comp_webcnt_popup"}
}
var update_history = true;
update_history = container && container.containerData && container.containerData.details && container.containerData.details.update_history ? eval(container.containerData.details.update_history) : update_history;
if(update_history) {
var historyHelper = mf.core.getInstance().getHistoryHelper();
historyHelper.preparePageFilter({});
historyHelper.updateURL()
}
var commandResponder = mf.core.getInstance().getCommandFactory().getCommand(leftClickInfo);
commandResponder.execute(this)
}
return true
};
mf.ui.title.items.Breadcrumb.prototype.getProperEvent = function(position) {
var eventInfo = this.parent.getTitleRules();
if(goog.isArray(eventInfo)) {
eventInfo = this.parent.getTitleRules(position)
}
return eventInfo
};
mf.ui.title.items.Breadcrumb.prototype.getFilterForRequest = function() {
if(!this.getParent().hasStaticBreadCrumbs) {
return this.filterManager.getBreadcrumbFilters(this.parentName)
}else {
return new mf.ChainFilter
}
};
mf.ui.title.items.Breadcrumb.prototype.refreshGroupBy = function() {
};
mf.ui.title.items.Breadcrumb.prototype.getGroupBy = function() {
if(!goog.array.isEmpty(this.previousFilter.filter_list)) {
return this.previousFilter.filter_list[this.previousFilter.filter_list.length - 1].name
}else {
return""
}
};
mf.ui.title.items.Breadcrumb.prototype.disposeInternal = function() {
goog.base(this, "disposeInternal");
this.getHandler().removeAll();
this._renderer = null
};
goog.provide("mf.ui.title.items.FieldCategoriesRenderer");
goog.require("mf.ui.title.items.PullDownMenuRenderer");
mf.ui.title.items.FieldCategoriesRenderer = function() {
goog.base(this)
};
goog.inherits(mf.ui.title.items.FieldCategoriesRenderer, mf.ui.title.items.PullDownMenuRenderer);
goog.addSingletonGetter(mf.ui.title.items.FieldCategoriesRenderer);
goog.provide("mf.ui.title.items.FieldCategories");
goog.require("mf.ui.title.items.FieldCategoriesRenderer");
goog.require("mf.ui.title.items.PullDownMenu");
mf.ui.title.items.FieldCategories = function(opt_renderer, opt_domHelper) {
goog.base(this, opt_renderer || mf.ui.title.items.FieldCategoriesRenderer.getInstance(), opt_domHelper)
};
goog.inherits(mf.ui.title.items.FieldCategories, mf.ui.title.items.PullDownMenu);
mf.ui.title.items.FieldCategories.prototype._tableWidget = null;
mf.ui.title.items.FieldCategories.prototype.setTableWidget = function(tableWidget) {
this._tableWidget = tableWidget
};
mf.ui.title.items.FieldCategories.prototype.setData = function(data) {
goog.base(this, "setData", data);
this.initInitialColumns();
this.getPreviousDataFromADP()
};
mf.ui.title.items.FieldCategories.prototype.setNewColumnFields = function(columns) {
this._popupMenu.getChild(this._activeMenuItem).setValue(columns.join(" "))
};
mf.ui.title.items.FieldCategories.prototype.getPreviousDataFromADP = function() {
if(!this._tableWidget) {
return false
}
var lastFieldCategory = this._tableWidget.getFieldCategory();
if(lastFieldCategory) {
this._activeCategory = lastFieldCategory;
var fieldCaption = this._data[this._activeCategory].display_string;
if(fieldCaption) {
this.getRenderer().setActiveItemText(this, fieldCaption, true);
this.setSelectedItem(this._activeCategory, fieldCaption)
}
}
this._replaceDepenedContainer()
};
mf.ui.title.items.FieldCategories.prototype.getActiveCategory = function() {
return this.getActiveMenuItem()
};
mf.ui.title.items.FieldCategories.prototype.setActiveMenuItem = function(activeMenuItemName) {
goog.base(this, "setActiveMenuItem", activeMenuItemName);
this._updateEditMenuEnableState(activeMenuItemName)
};
mf.ui.title.items.FieldCategories.prototype._updateEditMenuEnableState = function(activeMenuItemName) {
var editViewMenuItem = this._popupMenu.getChild("_showhide");
if(editViewMenuItem) {
var actimeMenuItem = this._popupMenu.getChild(activeMenuItemName);
if(actimeMenuItem) {
var targetText = goog.dom.getTextContent(actimeMenuItem.content_);
var enabled = !(targetText == "Default Columns");
editViewMenuItem.setEnabled(enabled)
}
}
};
mf.ui.title.items.FieldCategories.prototype._onPopupClick = function(e) {
goog.base(this, "_onPopupClick", e);
if(!e.propagationStopped_) {
var columns = this._popupMenu.getChild(e.target.id_).getValue() === "" ? [] : this._popupMenu.getChild(e.target.id_).getValue().split(" ");
this._tableWidget.setVisibleColumns(goog.array.clone(columns));
this._tableWidget.setInitialColumns(goog.array.clone(columns));
this._tableWidget.dispatchEventForChangeColumns();
this._replaceDepenedContainer()
}
};
mf.ui.title.items.FieldCategories.prototype._replaceDepenedContainer = function() {
var eventInfo = this._tableWidget.getEventSelectRowFromXML(this._activeMenuItem);
var oldEventInfo = this._tableWidget.getEventSelectRowFromXML(this._oldActiveMenuItem);
if(!eventInfo || eventInfo.event_type != mf.commands.Commands.UPDATE_OR_REPLACE_CONTAINER) {
return
}
var sourceID, targetID;
if(this._tableWidget.isSelectedRows()) {
targetID = oldEventInfo.target_id_for_update;
sourceID = eventInfo.target_id_for_update
}else {
targetID = oldEventInfo.target_id_for_replace;
sourceID = eventInfo.target_id_for_replace
}
if(sourceID == targetID) {
return
}
var commandInfo = {type:mf.commands.Commands.REPLACE_CONTAINER, targetID:targetID, sourceID:sourceID};
var replaceCommand = mf.core.getInstance().getCommandFactory().getCommand(commandInfo);
replaceCommand.execute(this._tableWidget.getObjWichGenerateRowCommand())
};
mf.ui.title.items.FieldCategories.prototype.disposeInternal = function() {
goog.base(this, "disposeInternal");
this.getHandler().removeAll();
this._tableWidget = null
};
mf.ui.title.items.FieldCategories.prototype.initInitialColumns = function() {
if(this._tableWidget && this._data && goog.array.isEmpty(this._tableWidget.getInitialColumns())) {
var self = this;
goog.object.forEach(this._data, function(option) {
if(option.is_default) {
var columns = option.field.split(" ");
self._tableWidget.setInitialColumns(goog.array.clone(columns))
}
})
}
};
mf.ui.title.items.FieldCategories.prototype.getActiveCategoryString = function() {
var result = "";
var activeCat = this.getActiveCategory();
if(this._data && activeCat && this._data[activeCat]) {
result = this._data[activeCat].display_string
}
return result
};
goog.provide("mf.ui.title.items.TextRenderer");
goog.require("goog.ui.ControlRenderer");
goog.require("goog.dom");
goog.require("mf.Utils");
mf.ui.title.items.TextRenderer = function() {
goog.ui.ControlRenderer.call(this)
};
goog.inherits(mf.ui.title.items.TextRenderer, goog.ui.ControlRenderer);
goog.addSingletonGetter(mf.ui.title.items.TextRenderer);
mf.ui.title.items.TextRenderer.prototype.createDom = function(parent) {
var dom = parent.getDomHelper();
var element = dom.createDom("span", "b-title-panel b-title-panel-empty", parent._textEl = dom.createDom("span", "b-title-text"), parent._informEl = dom.createDom("span", "b-title-inform"));
parent._informEl._role = "titleBarItem";
mf.Utils.setAttributesForSelenium(parent._informEl, "titleInform", "titleInform");
mf.Utils.setAttributesForSelenium(parent._textEl, "titleText", "titleText");
return element
};
mf.ui.title.items.TextRenderer.prototype.setText = function(parent, txt) {
var dom = parent.getDomHelper();
if(parent._textEl) {
dom.setTextContent(parent._textEl, txt)
}
};
mf.ui.title.items.TextRenderer.prototype.setInform = function(parent, txt) {
var dom = parent.getDomHelper();
if(parent._informEl) {
dom.setTextContent(parent._informEl, txt)
}
};
mf.ui.title.items.TextRenderer.prototype.setInformTitle = function(parent, txt) {
if(parent._informEl) {
parent._informEl.title = txt
}
};
mf.ui.title.items.TextRenderer.prototype.setInformElWidth = function(parent, width) {
if(parent._informEl) {
goog.style.setWidth(parent._informEl, width)
}
};
mf.ui.title.items.TextRenderer.prototype.getSizeOfInform = function(parent) {
if(parent._informEl) {
return goog.style.getSize(parent._informEl).width
}
return 0
};
mf.ui.title.items.TextRenderer.prototype.deleteInformWidth = function(parent) {
if(parent._informEl) {
parent._informEl.style.width = "0px"
}
};
mf.ui.title.items.TextRenderer.prototype.getTextElWidth = function(parent) {
if(parent._textEl) {
var margins = goog.style.getMarginBox(parent._textEl);
return goog.style.getSize(parent._textEl).width + margins.right + margins.left
}
return 0
};
goog.provide("mf.ui.title.items.Text");
goog.require("mf.ui.title.items.Item");
goog.require("mf.ui.title.items.TextRenderer");
mf.ui.title.items.Text = function(opt_renderer, opt_domHelper) {
goog.base(this, opt_renderer || mf.ui.title.items.TextRenderer.getInstance(), opt_domHelper)
};
goog.inherits(mf.ui.title.items.Text, mf.ui.title.items.Item);
mf.ui.title.items.Text.prototype._text = null;
mf.ui.title.items.Text.prototype._baseStr = null;
mf.ui.title.items.Text.prototype._inform = null;
mf.ui.title.items.Text.prototype._role = "text";
mf.ui.title.items.Text.prototype.setText = function(value, checkEllipsis) {
value = this._trim(value);
if(!this._baseStr) {
this._baseStr = value
}
this._text = value;
this.getRenderer().setText(this, value);
if(this._inform && this._inform.length > 0) {
this.setInform(this._inform, checkEllipsis)
}else {
this.checkAndSetEllipsisForInform(checkEllipsis)
}
};
mf.ui.title.items.Text.prototype.addText = function(txt, checkEllipsis) {
if(this._text) {
this.getRenderer().setText(this, this._text + " " + this._trim(txt));
this.checkAndSetEllipsisForInform(checkEllipsis)
}else {
this.setText(txt, checkEllipsis)
}
};
mf.ui.title.items.Text.prototype.restoreOriginalText = function(checkEllipsis) {
this.getRenderer().setText(this, this._baseStr);
this.checkAndSetEllipsisForInform(checkEllipsis)
};
mf.ui.title.items.Text.prototype.checkAndSetEllipsisForInform = function(checkEllipsis) {
if(checkEllipsis === false || !this._inform || this._inform.length === 0) {
return
}
this.getRenderer().deleteInformWidth(this);
var sizeOfBar = this.getParent().getBarWidthWithSide();
var difference = sizeOfBar.barLeftWidth + sizeOfBar.barRightWidth - sizeOfBar.barWidth;
if(difference !== 0 && this._inform) {
var titleWidth = this.getRenderer().getTextElWidth(this);
var size = sizeOfBar.barWidth - sizeOfBar.barRightWidth - sizeOfBar.barLeftWidth - titleWidth;
size = Math.max(size, 1);
this.getRenderer().setInformElWidth(this, size);
var text = this._inform;
if(this._text) {
text = " " + text
}
this.getRenderer().setInformTitle(this, this._inform);
this.getRenderer().setInform(this, text)
}
};
mf.ui.title.items.Text.prototype.setInform = function(txt, checkEllipsis) {
txt = this._trim(txt);
this._inform = txt;
if(txt !== "" && this._text) {
txt = " " + txt;
var _txt = this._trim(this.getDomHelper().getTextContent(this._textEl));
if(_txt.substr(_txt.length - 1) != ":") {
_txt = _txt + ":"
}
this.getRenderer().setText(this, _txt)
}
this.getRenderer().setInform(this, txt);
this.checkAndSetEllipsisForInform(checkEllipsis)
};
mf.ui.title.items.Text.prototype.checkWidth = function(text) {
var el = goog.dom.createElement("font");
goog.dom.setTextContent(el, text);
document.body.appendChild(el);
var textWidth = goog.style.getSize(el).width;
document.body.removeChild(el);
return textWidth
};
mf.ui.title.items.Text.prototype._trim = function(str) {
if(str.length > 0) {
return str.replace(/\s*$/, "").replace(/^\s*/, "")
}
return str
};
mf.ui.title.items.Text.prototype.disposeInternal = function() {
goog.base(this, "disposeInternal");
this._baseStr = null;
this._text = null;
this._inform = null
};
mf.ui.title.items.Text.prototype.getText = function() {
return this._text || ""
};
goog.provide("mf.ui.title.items.NoFieldCategoriesRenderer");
goog.require("mf.ui.title.items.PullDownMenuRenderer");
mf.ui.title.items.NoFieldCategoriesRenderer = function() {
goog.base(this)
};
goog.inherits(mf.ui.title.items.NoFieldCategoriesRenderer, mf.ui.title.items.PullDownMenuRenderer);
goog.addSingletonGetter(mf.ui.title.items.NoFieldCategoriesRenderer);
mf.ui.title.items.NoFieldCategoriesRenderer.prototype.createDom = function(parent) {
var dom = parent.getDomHelper();
var element = dom.createElement("a");
element.innerHTML = "<u>Columns</u>";
goog.style.setStyle(element, "margin", "0 0 0 2px");
goog.style.setStyle(element, "font-size", "10px");
return element
};
goog.provide("mf.ui.title.items.NoFieldCategories");
goog.require("mf.ui.title.items.NoFieldCategoriesRenderer");
goog.require("mf.ui.title.items.PullDownMenu");
mf.ui.title.items.NoFieldCategories = function(opt_renderer, opt_domHelper) {
goog.base(this, opt_renderer || mf.ui.title.items.NoFieldCategoriesRenderer.getInstance(), opt_domHelper)
};
goog.inherits(mf.ui.title.items.NoFieldCategories, mf.ui.title.items.PullDownMenu);
mf.ui.title.items.NoFieldCategories.prototype._tableWidget = null;
mf.ui.title.items.NoFieldCategories.prototype.setTableWidget = function(tableWidget) {
this._tableWidget = tableWidget
};
mf.ui.title.items.NoFieldCategories.prototype.enterDocument = function() {
goog.base(this, "enterDocument");
this.getHandler().listen(this.getElement(), goog.events.EventType.CLICK, this.getCollumnDialog, false, this)
};
mf.ui.title.items.NoFieldCategories.prototype.getCollumnDialog = function() {
var commandInfo = {type:"openPopup", targetID:"pg_ap_cdp", modal:true, centerScreen:true, useLocalData:true, componentData:this._tableWidget};
var command = mf.core.getInstance().getCommandFactory().getCommand(commandInfo);
command.execute(this);
return false
};
mf.ui.title.items.NoFieldCategories.prototype.setNewColumnFields = function(columns) {
};
mf.ui.title.items.NoFieldCategories.prototype.disposeInternal = function() {
goog.base(this, "disposeInternal");
this._tableWidget = null
};
goog.provide("mf.ui.title.Bar");
goog.require("mf.ui.BaseComponent");
goog.require("mf.ui.title.BarRenderer");
goog.require("mf.ui.title.items.Text");
goog.require("mf.ui.title.items.ButtonsPanel");
goog.require("mf.ui.title.icons.Maximize");
goog.require("mf.ui.title.icons.Minimize");
goog.require("mf.ui.title.icons.Help");
goog.require("mf.ui.title.icons.Busy");
goog.require("mf.ui.title.icons.Close");
goog.require("mf.ui.title.items.FieldCategories");
goog.require("mf.ui.title.items.NoFieldCategories");
goog.require("mf.ui.title.items.Member");
goog.require("mf.ui.title.items.Pagination");
goog.require("mf.ui.title.items.Link");
goog.require("mf.ui.title.items.Breadcrumb");
goog.require("mf.ui.title.items.ActionsPulldownMenu");
goog.require("mf.ui.title.items.FloorsPulldownMenu");
mf.ui.title.Bar = function(name, opt_renderer) {
goog.base(this, opt_renderer || mf.ui.title.BarRenderer.getInstance());
this._name = name
};
goog.inherits(mf.ui.title.Bar, mf.ui.BaseComponent);
mf.ui.title.Bar.constants = {TITLE_TEXT_DEF_POSITION:-1, BREADCRUMBS_POSITION:-2, ACTIONS_PULL_DOWN_MENU_POSITION:10};
mf.ui.title.Bar.prototype._itemsLeft = null;
mf.ui.title.Bar.prototype._itemsRight = null;
mf.ui.title.Bar.prototype._name = null;
mf.ui.title.Bar.prototype._role = "title.bar";
mf.ui.title.Bar.prototype._buttonsPanel = null;
mf.ui.title.Bar.prototype._breadcrumbs = null;
mf.ui.title.Bar.prototype._text = null;
mf.ui.title.Bar.prototype._ifExistPagination = false;
mf.ui.title.Bar.prototype.hasStaticBreadCrumbs = false;
mf.ui.title.Bar.prototype.showHide = function(visible) {
this.getElement().style.display = visible ? "block" : "none"
};
mf.ui.title.Bar.prototype.pushLeft = function(item, position) {
this.pushItem(item, position, "left")
};
mf.ui.title.Bar.prototype.pushRight = function(item, position) {
this.pushItem(item, position, "right")
};
mf.ui.title.Bar.prototype.pushInToExistItem = function(item, existItem, position) {
this.addChild(item);
item.renderBefore(existItem.getElement().childNodes[position])
};
mf.ui.title.Bar.prototype.pushItem = function(item, position, side) {
this.addChild(item);
side = side || "left";
var items, prevItem, itemsBox;
if(side == "left") {
items = this._itemsLeft ? this._itemsLeft : this._itemsLeft = [];
itemsBox = this.getRenderer().getLeftBox(this)
}else {
items = this._itemsRight ? this._itemsRight : this._itemsRight = [];
itemsBox = this.getRenderer().getRightBox(this)
}
item.setPosition(position);
var renderBefore = false;
if(items.length > 0) {
for(var i = 0;i < items.length;i++) {
if(position < items[i].getPosition()) {
renderBefore = true;
prevItem = items[i];
break
}
}
if(renderBefore) {
item.renderBefore(prevItem.getElement())
}else {
item.render(itemsBox)
}
}else {
item.render(itemsBox)
}
if(this._text) {
this._text.checkAndSetEllipsisForInform()
}
if(goog.isNumber(position)) {
goog.array.insertAt(items, item, position)
}
};
mf.ui.title.Bar.prototype.getBarWidthWithSide = function() {
var width = {barWidth:this.getRenderer().getBarWidthWithoutPadding(this), barLeftWidth:this.getRenderer().getBarLeftSideWidth(this), barRightWidth:this.getRenderer().getBarRightSideWidth(this)};
return width
};
mf.ui.title.Bar.prototype.getRenderer = function() {
return this.renderer_
};
mf.ui.title.Bar.prototype._setContentElement = function(element) {
this._contentElement = element
};
mf.ui.title.Bar.prototype.getContentElement = function() {
return this._contentElement
};
mf.ui.title.Bar.prototype.deletePadding = function() {
this.getRenderer().deletePadding(this)
};
mf.ui.title.Bar.prototype.getChildWidth = function() {
var leftSide = this.getLeftSideChildWidth();
return leftSide.text + leftSide.other + this.getRightSideChildWidth()
};
mf.ui.title.Bar.prototype.getRightSideChildWidth = function() {
var rightSize = 0;
if(this._itemsRight) {
for(var y = 0;y < this._itemsRight.length;y++) {
rightSize += goog.style.getSize(this._itemsRight[y].getElement()).width
}
}
return rightSize
};
mf.ui.title.Bar.prototype.getLeftSideChildWidth = function() {
var leftSize = {text:0, other:0};
if(this._itemsLeft) {
for(var y = 0;y < this._itemsLeft.length;y++) {
if(this._itemsLeft[y] instanceof mf.ui.title.items.Text) {
leftSize.text += goog.style.getSize(this._itemsLeft[y].getElement()).width
}else {
leftSize.other += goog.style.getSize(this._itemsLeft[y].getElement()).width
}
}
leftSize.other -= this.getRenderer().getBarWidthWithoutPadding(this)
}
return leftSize.text + leftSize.other
};
mf.ui.title.Bar.prototype.setPageBar = function() {
this.getRenderer().pageBar(this)
};
mf.ui.title.Bar.prototype.getName = function() {
return this._name
};
mf.ui.title.Bar.prototype.getRole = function() {
return this._role
};
mf.ui.title.Bar.prototype.setFiltersData = function(filtersInfo) {
if(!this._buttonsPanel && filtersInfo.length > 0) {
this._getFilterPanel().setData(filtersInfo)
}
};
mf.ui.title.Bar.prototype.updateFilters = function(filters) {
this.forEachChild(function(children) {
if(children.getName) {
if(filters[children.getName()]) {
children.setActiveValue(filters[children.getName()])
}else {
children.setDefaultState()
}
}
});
this._getFilterPanel().updateFilters(filters)
};
mf.ui.title.Bar.prototype.getFilterState = function() {
var filterState = this._getFilterPanel().getFilterState();
this.forEachChild(function(children) {
if(children.getName) {
filterState[children.getName()] = children.getValue()
}
});
return filterState
};
mf.ui.title.Bar.prototype.getFilterForRequest = function() {
var filters = this._getFilterPanel().getFilterForRequest();
this.forEachChild(function(children) {
if(children.getFilterForRequest) {
var filterInfo = children.getFilterForRequest();
if(filterInfo) {
filters = mf.ChainFilter.concatChains(filters, filterInfo)
}
}
}, this);
return filters
};
mf.ui.title.Bar.prototype._getFilterPanel = function() {
if(!this._buttonsPanel) {
this._buttonsPanel = new mf.ui.title.items.ButtonsPanel;
this.pushRight(this._buttonsPanel, 5)
}
return this._buttonsPanel
};
mf.ui.title.Bar.prototype._getText = function(position) {
var pos = goog.isDefAndNotNull(position) ? position : mf.ui.title.Bar.constants.TITLE_TEXT_DEF_POSITION;
if(!this._text) {
this._text = new mf.ui.title.items.Text;
this.pushLeft(this._text, pos)
}
goog.dom.classes.remove(this._text.getElement(), "b-title-panel-empty");
return this._text
};
mf.ui.title.Bar.prototype.setText = function(value, checkEllipsis, position) {
if(goog.isObject(value)) {
this.setLink(value, checkEllipsis);
return
}
var titleText = this._getText(position);
titleText.setText(value, checkEllipsis)
};
mf.ui.title.Bar.prototype.addText = function(value, checkEllipsis) {
var titleText = this._getText();
titleText.addText(value, checkEllipsis)
};
mf.ui.title.Bar.prototype.setInform = function(value, checkEllipsis) {
var titleText = this._getText();
titleText.setInform(value, checkEllipsis)
};
mf.ui.title.Bar.prototype.setLink = function(data, checkEllipsis) {
if(!this._link) {
this._link = new mf.ui.title.items.Link(data);
this.pushLeft(this._link, 0)
}
};
mf.ui.title.Bar.prototype.showBreadCrumbs = function() {
if(!this._breadcrumbs) {
this._breadcrumbs = new mf.ui.title.items.Breadcrumb;
this.pushLeft(this._breadcrumbs, mf.ui.title.Bar.constants.BREADCRUMBS_POSITION)
}
var container = mf.Utils.getParentByRole(this, "container");
var name = container ? container.getName() : "page";
this._breadcrumbs.updateBreadcrumbs(name);
this.processResize();
if(this.hasStaticBreadCrumbs) {
var filters = mf.core.getInstance().getFilterManager().getFilters("page");
var resultString = filters.getDispString();
this.setInform(resultString)
}
};
mf.ui.title.Bar.prototype.restoreOriginalText = function() {
var titleText = this._getText();
titleText.restoreOriginalText()
};
mf.ui.title.Bar.prototype.createTablePagination = function(container) {
if(!this._ifExistPagination) {
var pagination = new mf.ui.title.items.Pagination;
this.pushRight(pagination, 0);
pagination.listenChangesFromTable(container);
this._ifExistPagination = true;
this.processResize()
}
};
mf.ui.title.Bar.prototype.processResize = function() {
if(this._text) {
this._text.checkAndSetEllipsisForInform()
}
};
mf.ui.title.Bar.prototype.disposeInternal = function() {
goog.base(this, "disposeInternal");
this._buttonsPanel = null;
this._breadcrumbs = null;
this._text = null;
this._itemsLeft = null;
this._itemsRight = null
};
mf.ui.title.Bar.prototype.enterDocument = function() {
goog.base(this, "enterDocument");
goog.events.listen(this.getElement(), goog.events.EventType.CLICK, this.changeContainerState, false, this);
this.getElement()._role = "titleBar"
};
mf.ui.title.Bar.prototype.changeContainerState = function(e) {
var container = mf.Utils.getParentByRole(this, "container");
var targetElement = e.target;
if(targetElement._role && (targetElement._role === "titleBar" || targetElement._role === "titleBarItem") && container && container.hasMaximizeButton()) {
this.getElement().flyweightData = "command: " + mf.constants.showStates.EXPAND + "; eventGroup:" + mf.ui.page.PageCommonDashBoard.events.CHANGE_SHOW_STATE;
this.dispatchEvent(mf.ui.page.PageCommonDashBoard.events.CHANGE_SHOW_STATE);
this.getElement().flyweightData = ""
}
};
mf.ui.title.Bar.prototype.getBarText = function() {
if(this._text) {
return this._text.getText()
}
return""
};
goog.provide("mf.ui.page.PageCustomDashBoard");
goog.require("mf.ui.page.PageDashBoard");
mf.ui.page.PageCustomDashBoard = function(page, element) {
mf.ui.page.PageDashBoard.call(this, page, element)
};
goog.inherits(mf.ui.page.PageCustomDashBoard, mf.ui.page.PageDashBoard);
mf.ui.page.PageCustomDashBoard.prototype._executionString = null;
mf.ui.page.PageCustomDashBoard.prototype.init = function(activeFilters, executionString) {
this._executionString = executionString
};
mf.ui.page.PageCustomDashBoard.prototype.updateInternal = function(filters) {
this.dispose();
var data = eval(this._executionString);
this._element.innerHTML = data
};
mf.ui.page.PageCustomDashBoard.prototype.refresh = function() {
mf.ui.page.PageCustomDashBoard.superClass_.refresh.call(this)
};
goog.provide("mf.ui.PageLeftMenu");
mf.ui.PageLeftMenu = function(aqsProxy) {
this._aqsProxy = aqsProxy
};
mf.ui.PageLeftMenu.prototype._cssClassName = "";
mf.ui.PageLeftMenu.prototype._element = null;
mf.ui.PageLeftMenu.prototype._elementRestore = null;
mf.ui.PageLeftMenu.prototype._aqsProxy = null;
mf.ui.PageLeftMenu.prototype.init = function(element, info) {
this._element = element;
this._cssClassName = $(element).attr("class");
var ul = goog.dom.createElement("ul");
goog.object.forEach(info, function(menuItem) {
var link, item;
item = goog.dom.createDom("li", null, link = goog.dom.createElement("a"));
if(menuItem["link"] !== "") {
link.setAttribute("href", menuItem["link"])
}else {
if(menuItem["click_fn"] !== "") {
link.setAttribute("href", "javascript:void(0);");
var dataObject = {link:link, menuItem:menuItem, item:item, parentScope:this};
goog.events.listen(link, goog.events.EventType.CLICK, this.menuItemClickListener, true, dataObject)
}
}
goog.dom.setTextContent(link, menuItem["label"]);
ul.appendChild(item)
}, this);
this._element.appendChild(ul)
};
mf.ui.PageLeftMenu.prototype.menuItemClickListener = function(event) {
var valueFromAQS = this.parentScope._aqsProxy.evalMethod(this.menuItem["click_fn"]);
window.document.location.href = "#" + valueFromAQS
};
mf.ui.PageLeftMenu.prototype.selectMenuItem = function(href) {
var el = $(this._element).find("a.selected");
el.parent("li").removeClass("selected");
el.removeClass("selected");
if(goog.isNumber(href)) {
el = $(this._element).find("a:eq(" + href + ")")
}else {
el = $(this._element).find("a[href=#" + href + "]")
}
el.parent("li").addClass("selected");
el.addClass("selected")
};
mf.ui.PageLeftMenu.prototype.getElement = function() {
return this._element
};
mf.ui.PageLeftMenu.prototype.detachStyles = function() {
$(this._element).removeClass(this._cssClassName)
};
mf.ui.PageLeftMenu.prototype.attachStyles = function() {
$(this._element).addClass(this._cssClassName)
};
mf.ui.PageLeftMenu.prototype.saveMenu = function() {
this._elementRestore = $(this._element).clone();
if(goog.userAgent.IE && goog.userAgent.determineVersion_() == "7.0") {
this._elementRestore = $(this._element).clone()
}
};
mf.ui.PageLeftMenu.prototype.restoreMenu = function() {
if(this._elementRestore) {
var el = document.getElementById(mf.core.getInstance().getPage()._options["leftMenuId"]);
var parentEl = el.parentNode;
goog.dom.removeNode(el);
$(parentEl).append(this._elementRestore);
this._element = this._elementRestore
}
};
goog.provide("mf.ui.Page");
goog.require("mf.ui.page.PageCommonDashBoard");
goog.require("mf.ui.page.PageCustomDashBoard");
goog.require("mf.ui.PageLeftMenu");
goog.require("mf.ui.actionBar.ActionBar");
goog.require("mf.ui.title.Bar");
goog.require("mf.ui.page.PageSize");
goog.require("mf.ui.page.containerStates");
goog.require("mf.Utils");
goog.require("goog.object");
goog.require("goog.async.Delay");
goog.require("goog.events");
mf.ui.Page = function(options, guiFactory) {
goog.base(this);
this.guiFactory = guiFactory;
this._options = $.extend({}, mf.ui.Page.defaults, options);
this._LeftMenuInfo = mf.Utils.getPageDescrProxy().getLeftMenuInfo();
this._containerStates = new mf.ui.page.containerStates;
this._checkDependenciesInMenu();
if(!this._options["defaultPage"] && this._LeftMenuInfo && this._LeftMenuInfo[0]) {
this._options["defaultPage"] = this._LeftMenuInfo[0]["link"].substr(1)
}
};
goog.inherits(mf.ui.Page, goog.ui.Component);
mf.ui.Page.Event = {RESIZE:"mf.ui.Page.Event_resize"};
mf.ui.Page.PADDING_BETWEEN_CONTAINERS = 8;
mf.ui.Page.defaults = {"dashBoardId":"displayArea", "pageBarId":"pageBarWrapper", "leftMenuId":"sidenavcontainer", "titleId":"b_hostname", "refresherId":"refresh_bar", "helpId":"pageheader", "defaultPage":""};
mf.ui.Page.prototype._hooks = {openPage:null};
mf.ui.Page.prototype._name = null;
mf.ui.Page.prototype._pageBar = null;
mf.ui.Page.prototype._pageActionBar = null;
mf.ui.Page.prototype._DashBoard = null;
mf.ui.Page.prototype._LeftMenu = null;
mf.ui.Page.prototype._role = "page";
mf.ui.Page.prototype.filters = null;
mf.ui.Page.prototype.delayResize = null;
mf.ui.Page.prototype._pageSize = null;
mf.ui.Page.prototype.hasBreadcrumbs = null;
mf.ui.Page.prototype.breadCrumbEvent = null;
mf.ui.Page.prototype.staticBreadCrumbsInfo = [];
mf.ui.Page.prototype._user_actions = null;
mf.ui.Page.prototype.detailsComp = null;
mf.ui.Page.prototype._pageTabs = null;
mf.ui.Page.prototype._pageTabsData = null;
mf.ui.Page.prototype.setTitle = function(title) {
if(!oem_shortname.toLowerCase().match("dell")) {
document.getElementById(this._options["titleId"]).innerHTML = title
}
};
mf.ui.Page.prototype.addHook = function(name, hookFunction) {
this._hooks[name] = hookFunction
};
mf.ui.Page.prototype.addHooks = function(hooks) {
this._hooks = hooks
};
mf.ui.Page.prototype._checkDependenciesInMenu = function() {
var tempArray = [];
for(var i = 0;i < this._LeftMenuInfo.length;i++) {
var link = this._LeftMenuInfo[i]["link"].substr(1);
var click_fn = this._LeftMenuInfo[i]["click_fn"];
if(this.checkDependencies(link, click_fn)) {
tempArray.push(this._LeftMenuInfo[i])
}
}
this._LeftMenuInfo = tempArray
};
mf.ui.Page.prototype.checkDependencies = function(link, click_fn) {
var isDependencyOk = false;
var pageName = link;
if(pageName === "" && click_fn !== "") {
pageName = mf.core.getInstance().getAQSProxy().evalMethod(click_fn)
}
var pageInfo = mf.core.getInstance().getPageDescrProxy().getPageInfo(pageName);
if(!goog.isNull(pageInfo)) {
isDependencyOk = mf.core.getInstance().getAQSProxy().isDependencyOk(pageInfo.dependencies)
}
return isDependencyOk
};
mf.ui.Page.prototype.init = function() {
this._initLeftMenu();
var self = this;
this.semaphore = true;
this.getHandler().listen(window, goog.events.EventType.RESIZE, self.windowsResizeHandler, true, this);
this.getHandler().listen(this, mf.commands.OpenPopupCommand.Events.CLOSE_ALL_POPUPS, this.closeAllPopups)
};
mf.ui.Page.prototype._uiHooks = function() {
this.windowsResizeHandler()
};
mf.ui.Page.prototype.windowsResizeHandler = function() {
if(this.semaphore) {
this.semaphore = false;
if(this._pageSize) {
this._pageSize.pageResize(this)
}
if(this.getDashBoard() && goog.isFunction(this.getDashBoard().processResize)) {
this.getDashBoard().processResize()
}
this.dispatchEvent(mf.ui.Page.Event.RESIZE);
this.semaphore = true
}
return true
};
mf.ui.Page.prototype._initLeftMenu = function() {
this._LeftMenu = new mf.ui.PageLeftMenu(mf.Utils.getAQSProxy());
var menuElement = document.getElementById(this._options["leftMenuId"]);
this._LeftMenu.init(menuElement, this._LeftMenuInfo)
};
mf.ui.Page.prototype._initPageBar = function(name, pageInfo) {
var pageBarEl = document.getElementById(this._options["pageBarId"]);
if(name === "pageBar") {
this._pageBar = new mf.ui.title.Bar("pageBar")
}else {
if(name === "actionBar") {
this._pageActionBar = new mf.ui.actionBar.ActionBar;
var actionBarData = mf.Utils.getPathValue("details.actionbars", pageInfo);
var dataSrcFilterTextForActionBar = mf.Utils.getPathValue("details.filter_text.datasrc", pageInfo);
this._pageActionBar.render(pageBarEl);
this._pageActionBar.setParent(this);
var actionBarButtonsElem = goog.isDefAndNotNull(actionBarData) ? mf.core.getInstance().getGUIFactory().createActionButtons(actionBarData) : null;
var actionBarButtonsData = actionBarButtonsElem ? actionBarData["actionbar"] : null;
if(actionBarButtonsElem) {
this._pageActionBar.setFieldName(actionBarData.field_name)
}
this._pageActionBar.setData(actionBarButtonsData, dataSrcFilterTextForActionBar, this.getName());
this._pageActionBar.setDataForTitle();
this._pageActionBar.getElement().id = name
}else {
if(name === "pageTabs") {
this._pageTabsData = mf.Utils.getPathValue("details.tabs", pageInfo);
this.generateCompDataForTabsComponent();
this.pageTabsRequest();
this._pageTabs.render(pageBarEl)
}else {
this._pageBar = new mf.ui.title.Bar("pageTab", mf.ui.title.TabRenderer.getInstance())
}
}
}
if(this._pageBar) {
this._pageBar.render(pageBarEl);
this._pageBar.setParent(this);
this._pageBar.setText("");
this._pageBar.setPageBar();
this._pageBar.getElement().id = name
}
if(name === "pageBar") {
var title = "";
if(pageInfo.details.updateTitle && goog.isDefAndNotNull(pageInfo.details.updateTitle.aqsFunc)) {
title = mf.core.getInstance().getAQSProxy().evalMethod(pageInfo.details.updateTitle.aqsFunc)
}else {
if(goog.isDefAndNotNull(pageInfo.details.title)) {
title = pageInfo.details.title
}
}
this._pageBar.setText(title);
var filtersInfo = mf.Utils.getPageDescrProxy().getFiltersInfoForPage(this.getName());
this._pageBar.setFiltersData(filtersInfo);
var historyValue = mf.Utils.getHistoryValueByKey("titleBarValue");
var valueToSet = goog.isDefAndNotNull(historyValue) ? historyValue : "";
this._pageBar.setInform(valueToSet);
var tabsInfo = mf.Utils.getPageDescrProxy().getTabsInfoForPage(this.getName());
if(tabsInfo && !goog.array.isEmpty(tabsInfo)) {
this.addLinkInTitle(tabsInfo)
}
}
};
mf.ui.Page.prototype.generateCompDataForTabsComponent = function() {
if(this._pageTabsData && this._pageTabsData.tab) {
var _tabs = goog.cloneObject(this._pageTabsData.tab);
_tabs = goog.isArray(_tabs) ? _tabs : [_tabs];
for(var _i = 0;_i < _tabs.length;_i++) {
var curComponentName = "";
if(_tabs[_i]) {
if(_tabs[_i].optional_style === "prefix_by_pie_image_tab" || _tabs[_i].optional_style === "global_tab") {
curComponentName = _tabs[_i].name
}
}
if(!curComponentName) {
continue
}
var componentData = {"name":curComponentName, "type":"pageTabs", "details":{"optional_style":_tabs[_i].optional_style}, "items":_tabs[_i].items.item};
this._pageTabs = new mf.ui.component.TabsComponent(componentData)
}
}else {
throw new Error("Page tabs data is empty");
}
};
mf.ui.Page.prototype.pageTabsRequest = function() {
if(this._pageTabsData && this._pageTabsData.tab) {
var _tabs = goog.cloneObject(this._pageTabsData.tab);
_tabs = goog.isArray(_tabs) ? _tabs : [_tabs];
for(var _i = 0;_i < _tabs.length;_i++) {
var curComponentName = "";
if(_tabs[_i]) {
if(_tabs[_i].optional_style === "prefix_by_pie_image_tab" || _tabs[_i].optional_style === "global_tab") {
curComponentName = _tabs[_i].name
}
}
if(!curComponentName) {
continue
}
var requestData = [this._pageTabs.getDataForRequest()];
var tabsData = mf.Utils.generateTabsData(requestData, _tabs[_i], this.getName());
var self = this;
mf.core.getInstance().getAQSProxy().getDataForComponents(requestData, function(status, result, key) {
var isDisposed = self.isDisposed();
if(!isDisposed) {
if(status) {
var pageTabsData = mf.Utils.getMergedTabsData(tabsData, result[0]);
self._pageTabs.setData(pageTabsData)
}
}
})
}
}else {
throw new Error("Page tabs data is empty");
}
};
mf.ui.Page.prototype.refreshPageTabsComponent = function() {
this.pageTabsRequest()
};
mf.ui.Page.prototype.addLinkInTitle = function(tabsInfo) {
if(!this.detailsComp) {
var curItem = tabsInfo[0].items.item ? tabsInfo[0].items.item : null;
if(!goog.isArray(curItem)) {
curItem = [curItem]
}
for(var key in curItem) {
var curItemEvent = curItem[key] ? curItem[key] : null;
if(!curItemEvent.event) {
return
}
var leftClickInfo = {"event_type":curItemEvent.event.left_click.type, "target_id":curItemEvent.event.left_click.targetID};
if(curItemEvent.event.left_click.centerScreen) {
leftClickInfo.centerScreen = curItemEvent.event.left_click.centerScreen
}
if(!goog.object.isEmpty(leftClickInfo)) {
this.detailsLinkComponentData["name"] = "comp_details_link_" + key;
this.detailsComp = new mf.ui.component.NameValuePairComponent(this.detailsLinkComponentData);
this.detailsComp.getWidget().createDom();
leftClickInfo["ability"] = true;
var data = [{"color":"default", "formatting":"", "label":"", "left_click":leftClickInfo, "value":curItemEvent.label}];
this.detailsLinkComponentInfo["data"] = data;
this._pageBar.pushRight(this.detailsComp, 0);
this.detailsComp.setData(this.detailsLinkComponentInfo);
goog.dom.classes.add(this.detailsComp.getElement(), "title-link-component")
}
}
}
};
mf.ui.Page.prototype._initDashBoard = function(pageInfo, activeFilters) {
var dashBoardElement = document.getElementById(this._options["dashBoardId"]);
this._pageSize = new mf.ui.page.PageSize(pageInfo["details"]);
if(pageInfo["details"]) {
AQS.setWebCatGlobalVars(pageInfo["details"]["default_web_category"], pageInfo["details"]["web_category_comp_count"])
}
this._pageSize.setSize(dashBoardElement);
this._pageSize.pageResize(this);
var initPageTabBar = false;
var hasFilterBar = pageInfo["details"]["filters"] || pageInfo["details"]["title_tab"] ? true : false;
var hasActionBar = pageInfo["details"]["actionbars"] || pageInfo["details"]["filter_text"] ? true : false;
var hasTabBar = pageInfo["details"]["tabs"] ? true : false;
if(hasTabBar) {
var pgInfo = goog.cloneObject(pageInfo["details"]["tabs"]);
if(pgInfo) {
pgInfo.tab = !goog.isArray(pgInfo.tab) ? [pgInfo.tab] : pgInfo.tab;
if(pgInfo.tab) {
for(var i = 0;i < pgInfo.tab.length;i++) {
if(pgInfo.tab[i]) {
if(pgInfo.tab[i].optional_style == "prefix_by_pie_image_tab" || pgInfo.tab[i].optional_style == "global_tab") {
initPageTabBar = true
}
}
}
}
}
}
hasTabBar = false;
this.hasBreadcrumbs = pageInfo["details"]["breadcrumbs"] || pageInfo["details"]["show_breadcrumbs"] && pageInfo["details"]["show_breadcrumbs"] == "true";
if(pageInfo["details"] && pageInfo["details"]["breadcrumbs"]) {
this.breadCrumbEvent = pageInfo["details"]["breadcrumbs"]["breadcrumb"]
}
if(this._DashBoard) {
this._DashBoard.dispose()
}
if(this._pageBar) {
this._pageBar.dispose();
this._pageBar = null
}
if(this._pageTabs) {
this._pageTabs.dispose();
this._pageTabs = null
}
if(this._pageActionBar) {
this._pageActionBar.dispose();
this._pageActionBar = null
}
if(this.detailsComp) {
this.detailsComp.disposeInternal();
this.detailsComp = null
}
if((hasFilterBar || this.hasBreadcrumbs) && !hasTabBar) {
this._initPageBar("pageBar", pageInfo)
}
if(!hasFilterBar && !this.hasBreadcrumbs && hasTabBar) {
this._initPageBar("pageTab", pageInfo)
}
if(initPageTabBar) {
this._initPageBar("pageTabs", pageInfo)
}
if(hasActionBar) {
this._initPageBar("actionBar", pageInfo)
}
mf.core.getInstance().getHelpManager().createGlobalHelp();
var type = pageInfo["details"]["presentation"];
if(type && type == mf.ui.page.PageDashBoard.Types.CUSTOM) {
this._DashBoard = new mf.ui.page.PageCustomDashBoard(this, dashBoardElement);
this._DashBoard.decorate(dashBoardElement);
var executionString = pageInfo["container_layout"]["datasrc"]["entry_fn"];
this._DashBoard.init(activeFilters, executionString)
}else {
if(!mf.Utils.getAQSProxy().isDependencyOk(pageInfo["dependencies"])) {
throw new Error("Dependencies is not OK for page.name=" + pageInfo["name"]);
}
this._DashBoard = new mf.ui.page.PageCommonDashBoard(this, dashBoardElement);
this._DashBoard.setParent(this);
this._DashBoard.decorate(dashBoardElement);
var layoutInfo = mf.Utils.getPageDescrProxy().getPageLayoutInfo(this._name);
var containersInfo = mf.Utils.getPageDescrProxy().getContainersInfoInPage(this._name);
this.guiFactory.createRefresher(pageInfo, this._DashBoard, this.getRefresherElement());
this._containerStates.cleanUp();
this._DashBoard.init(activeFilters, layoutInfo, containersInfo, this._containerStates)
}
};
mf.ui.Page.prototype.update = function(name, pageOptions, filters) {
mf.core.getInstance().getFilterManager().clearFilters();
var activeFilters = pageOptions["containers"] || new mf.ChainFilter;
if(activeFilters.isEmpty && activeFilters.isEmpty() && !mf.ChainFilter.getBreadcrumbs(filters).isEmpty()) {
activeFilters = filters;
mf.core.getInstance().getFilterManager().addPageFilter(filters, "page")
}
if(!this._name || this._name != name || goog.object.isEmpty(pageOptions)) {
if(!name) {
name = this._options["defaultPage"]
}
this._name = name;
var pageInfo = mf.Utils.getPageDescrProxy().getPageInfo(name);
this._user_actions = pageInfo.user_actions;
if(!pageInfo) {
if(this._DashBoard) {
this._DashBoard.dispose();
this._DashBoard = null
}
this._LeftMenu.selectMenuItem(null);
alert('You try open page with basename="' + name + "\", but page_descr.xml doesn't have info for page with this basename !");
return
}
this._initDashBoard(pageInfo, activeFilters);
if(this._hooks.openPage) {
this._hooks.openPage.apply(this)
}
var menuItemIndex = this._getMenuItemLinkIndexByName(pageInfo);
var menuItemLink = menuItemIndex >= 0 ? menuItemIndex : name;
this._LeftMenu.selectMenuItem(menuItemLink);
mf.core.getInstance().getFilterManager().addPageFilter(filters, "page")
}
this._uiHooks();
this._DashBoard.update(activeFilters);
if(this.hasBreadcrumbs) {
this._pageBar.showBreadCrumbs()
}
};
mf.ui.Page.prototype._getMenuItemLinkIndexByName = function(pageInfo) {
var menuItemLinkIndex = -1;
if(this._LeftMenuInfo) {
var info = this._LeftMenuInfo;
var navStr = mf.Utils.getPathValue("details.nav_str", pageInfo);
if(goog.isDefAndNotNull(navStr)) {
menuItemLinkIndex = goog.array.findIndex(info, function(arrElem) {
return arrElem["label"] === navStr
})
}
}
return menuItemLinkIndex
};
mf.ui.Page.prototype.disposeInternal = function() {
if(this.delayResize) {
this.delayResize.dispose();
this.delayResize = null
}
this.globalHelpEl = null;
this.guiFactory = null;
this._options = null;
if(this._pageBar) {
this._pageBar.dispose()
}
this._pageBar = null;
if(this._pageTabs) {
this._pageTabs.dispose()
}
this._pageTabs = null;
if(this._pageActionBar) {
this._pageActionBar.dispose()
}
this._pageActionBar = null;
if(this.detailsComp) {
this.detailsComp.disposeInternal()
}
this.detailsComp = null;
this._containersSubTitleText = null;
this._containerDestiny = null;
if(this._pageSize) {
this._pageSize.dispose()
}
this._pageSize = null;
this._pageInfo = null;
goog.base(this, "disposeInternal")
};
mf.ui.Page.prototype.getContainer = function(name) {
return this._DashBoard.getContainer(name)
};
mf.ui.Page.prototype.getName = function() {
return this._name
};
mf.ui.Page.prototype.getRole = function() {
return this._role
};
mf.ui.Page.prototype.getLeftMenu = function() {
return this._LeftMenu
};
mf.ui.Page.prototype.getPageBar = function() {
return this._pageBar
};
mf.ui.Page.prototype.getPageLevelTabs = function() {
return this._pageTabs
};
mf.ui.Page.prototype.getActionBar = function() {
return this._pageActionBar
};
mf.ui.Page.prototype.getDashBoard = function() {
return this._DashBoard
};
mf.ui.Page.prototype.getRefresherElement = function() {
return document.getElementById(this._options["refresherId"])
};
mf.ui.Page.prototype.setFilters = function(filters) {
this.filters = filters
};
mf.ui.Page.prototype.getTitleFromDataStorage = function(name) {
var dataFromStorage = mf.core.getInstance().getDataStorage().getData("containers");
if(dataFromStorage && !goog.object.isEmpty(dataFromStorage)) {
if(dataFromStorage.container == name || dataFromStorage.container == "ALL") {
return dataFromStorage.text
}
}
return""
};
mf.ui.Page.prototype.getFilterForRequest = function() {
var actionBarFiltres = this._pageBar ? this._pageBar.getFilterForRequest() : new mf.ChainFilter;
if(!this.filters) {
this.filters = new mf.ChainFilter
}
var result = mf.ChainFilter.concatChains(this.filters, actionBarFiltres);
var pageFilters = mf.core.getInstance().getFilterManager().getFilters("page");
result = mf.ChainFilter.concatChains(result, pageFilters);
return result
};
mf.ui.Page.prototype.getTitleRules = function(position) {
return goog.isDefAndNotNull(position) ? this.breadCrumbEvent[position] : this.breadCrumbEvent
};
mf.ui.Page.prototype.getBreadCrumbInfo = function() {
return goog.isArray(this.hasBreadcrumbs.breadcrumb) ? this.hasBreadcrumbs.breadcrumb : [this.hasBreadcrumbs.breadcrumb]
};
mf.ui.Page.prototype.closeAllPopups = function(e) {
if(goog.isDefAndNotNull(this._DashBoard)) {
this._DashBoard.closeAllPopups()
}
};
mf.ui.Page.prototype.detailsLinkComponentInfo = {"component_title":"", "data":[], "data_type":"CASE_INSENSITIVE_STRING", "label":"", "name":"comp_details_link", "result":"SUCCESS", "type":"name_value_pair"};
mf.ui.Page.prototype.detailsLinkComponentData = {"name":"comp_details_link", "type":"name_value_pair", "presentation":{"row_threshold":0, "height":{"metric":"px", "text":"18"}}};
goog.provide("mf.ui.component.ComponentRenderer");
mf.ui.component.ComponentRenderer = function() {
};
goog.addSingletonGetter(mf.ui.component.ComponentRenderer);
mf.ui.component.ComponentRenderer.prototype.createDom = function(parent) {
var dom = parent.getDomHelper();
var container = mf.Utils.getParentByRole(parent, "container");
var compClass = "b-mfComponent";
if(parent.is_highcharts) {
compClass += " b-mfComponent-hasChart"
}
if(goog.isDefAndNotNull(parent.isTable) && parent.isTable) {
compClass += " b-mfComponent-hasTable"
}
if(container && container.getOptionalStyle(mf.ui.Container.Constants.Style.PERFORMANCE_PAGE)) {
compClass += " performance"
}
if(parent.getOptionalStyle(mf.ui.component.Component.constants.STYLES.DETAILS_LINK_BOTTOM_PANE)) {
compClass += " b-mfComponent-details-link"
}
var element = dom.createDom("div", compClass);
return element
};
goog.provide("mf.ui.component.SingleWidgetComponentRenderer");
goog.require("mf.ui.component.ComponentRenderer");
mf.ui.component.SingleWidgetComponentRenderer = function() {
};
goog.inherits(mf.ui.component.SingleWidgetComponentRenderer, mf.ui.component.ComponentRenderer);
goog.addSingletonGetter(mf.ui.component.SingleWidgetComponentRenderer);
mf.ui.component.SingleWidgetComponentRenderer.prototype.createDom = function(parent) {
var element = goog.base(this, "createDom", parent);
if(parent._presentation && parent._presentation.is_group) {
goog.dom.classes.add(element, "b-mfComponent-grouped")
}
return element
};
goog.provide("mf.ui.component.ComponentBodyRenderer");
goog.require("mf.Utils");
mf.ui.component.ComponentBodyRenderer = function() {
};
goog.addSingletonGetter(mf.ui.component.ComponentBodyRenderer);
mf.ui.component.ComponentBodyRenderer.prototype.createDom = function(parent) {
var dom = parent.getDomHelper();
var element = dom.createDom("div", "b-mfComponent-body");
mf.Utils.setAttributesForSelenium(element, "Component-body", "Component-body");
return element
};
goog.provide("mf.ui.component.ComponentBody");
goog.require("mf.ui.component.ComponentBodyRenderer");
goog.require("mf.ui.BaseComponent");
mf.ui.component.ComponentBody = function() {
goog.base(this, mf.ui.component.ComponentBodyRenderer.getInstance())
};
goog.inherits(mf.ui.component.ComponentBody, mf.ui.BaseComponent);
goog.provide("mf.ui.component.ComponentTitleRenderer");
goog.require("mf.Utils");
mf.ui.component.ComponentTitleRenderer = function() {
};
goog.addSingletonGetter(mf.ui.component.ComponentTitleRenderer);
mf.ui.component.ComponentTitleRenderer.prototype.createDom = function(parent) {
var dom = parent.getDomHelper();
var container = mf.Utils.getParentByRole(parent, "container");
var titleClass = "b-mfComponent-title-";
if(container && container.isPopup()) {
titleClass = "b-mfComponent-title-popup b-mfComponent-title-"
}
var transparent_title = "";
if(container && container.getOptionalStyle(mf.ui.Container.Constants.Style.COMPONENT_TRANSPARENT_TITLE)) {
transparent_title = "-transparent"
}
var element = dom.createDom("div", titleClass + parent.titlePosition, parent.titleTextEl = dom.createDom("span", "b-mfComponent-title-" + parent.titlePosition + transparent_title + "-text"));
mf.Utils.setAttributesForSelenium(parent.titleTextEl, "titleText", "titleTextHolder");
mf.Utils.setAttributesForSelenium(element, "compTitle", "compTitle" + parent.titlePosition);
if(parent.canBeMinimized) {
parent.minimizeButton = dom.createDom("div", "b-mfComponent-title-arrow");
mf.Utils.setAttributesForSelenium(parent.minimizeButton, "titleButton", "hide_button");
dom.appendChild(element, parent.minimizeButton)
}
return element
};
goog.provide("mf.ui.component.ComponentTitle");
goog.require("mf.ui.component.ComponentTitleRenderer");
goog.require("mf.ui.BaseComponent");
goog.require("goog.events.Event");
goog.require("goog.events.EventType");
mf.ui.component.ComponentTitle = function(text, helpName, canBeMinimized) {
goog.base(this, mf.ui.component.ComponentTitleRenderer.getInstance());
this.canBeMinimized = canBeMinimized;
this.text = text;
this._helpName = helpName
};
goog.inherits(mf.ui.component.ComponentTitle, mf.ui.BaseComponent);
mf.ui.component.ComponentTitle.prototype.titlePosition = "top";
mf.ui.component.ComponentTitle.prototype._containsPagination = false;
mf.ui.component.ComponentTitle.prototype.isCreatedForPagination = false;
mf.ui.component.ComponentTitle.prototype._role = "componentTitle";
mf.ui.component.ComponentTitle.EventType = {SHOW_BODY:"show_body", HIDE_BODY:"hide_body", COMPONENT_CHANGE_STATE:"component_change_state"};
mf.ui.component.ComponentTitle.prototype.canBeMinimized = false;
mf.ui.component.ComponentTitle.prototype.text = null;
mf.ui.component.ComponentTitle.prototype._isVisible = true;
mf.ui.component.ComponentTitle.prototype._helpName = null;
mf.ui.component.ComponentTitle.prototype.titleTextEl = null;
mf.ui.component.ComponentTitle.prototype._titleLabel = null;
mf.ui.component.ComponentTitle.prototype.minimizeButton = null;
mf.ui.component.ComponentTitle.prototype._isBodyMinimized = false;
mf.ui.component.ComponentTitle.prototype.setLabelText = function(text) {
this._titleLabel = new mf.ui.LabelField(text);
if(this._helpName && this._hasHelp()) {
this._titleLabel.setHelpId(0);
this._titleLabel.setHelpName(this._helpName)
}
this.addChild(this._titleLabel);
if(this.getElement()) {
this._titleLabel.decorate(this.titleTextEl)
}
};
mf.ui.component.ComponentTitle.prototype.makeUnvisible = function() {
if(this.getElement()) {
this.getElement().className += "-unvisible"
}
this._isVisible = false
};
mf.ui.component.ComponentTitle.prototype.isVisible = function() {
return this._isVisible
};
mf.ui.component.ComponentTitle.prototype.enterDocument = function() {
goog.base(this, "enterDocument");
this.setLabelText(this.text);
var objectPropertySheet = mf.Utils.getParentByRole(this, "objectPropertySheet");
var container = mf.Utils.getParentByRole(this, "container");
var component = mf.Utils.getParentByRole(this, "component");
if(component && component.highchartComponent && component._presentation && mf.Utils.existsAndIsFalse(component._presentation.display_title)) {
this.makeUnvisible()
}
if(container && container.getOptionalStyle(mf.ui.Container.Constants.Style.SUMMARY_PANE) || objectPropertySheet && objectPropertySheet.getOptionalStyle(mf.ui.Container.Constants.Style.SUMMARY_PANE)) {
this.getHandler().listen(this.getElement(), goog.events.EventType.CLICK, this.onSpecialMinimizeClicking, false, this)
}else {
if(this.minimizeButton) {
this.getHandler().listen(this.minimizeButton, goog.events.EventType.CLICK, this.onMinimizeClicking, false, this)
}
}
};
mf.ui.component.ComponentTitle.prototype.onMinimizeClicking = function() {
this._isBodyMinimized = !this._isBodyMinimized;
var eventType = this._isBodyMinimized ? mf.ui.component.ComponentTitle.EventType.HIDE_BODY : mf.ui.component.ComponentTitle.EventType.SHOW_BODY;
this.changeTitleClass(this._isBodyMinimized);
this.dispatchEvent(new goog.events.Event(eventType))
};
mf.ui.component.ComponentTitle.prototype.changeTitleClass = function(_isBodyMinimized) {
var className = "b-mfComponent-title-arrow" + (_isBodyMinimized ? " b-mfComponent-title-arrow-closed" : "");
this.minimizeButton.className = className;
this._isBodyMinimized = _isBodyMinimized
};
mf.ui.component.ComponentTitle.prototype.onSpecialMinimizeClicking = function() {
var event = new goog.events.Event(mf.ui.component.ComponentTitle.EventType.COMPONENT_CHANGE_STATE);
event.itemName = this.getParent().getName();
var dataStorage = mf.core.getInstance().getDataStorage();
var container = mf.Utils.getParentByRole(this, "container") || mf.Utils.getParentByRole(this, "objectPropertySheet");
dataStorage.setData("nameValuePareExpanded_" + container.getName(), event.itemName);
this.dispatchEvent(event)
};
mf.ui.component.ComponentTitle.prototype.getText = function() {
return this.titleTextEl.innerHTML
};
mf.ui.component.ComponentTitle.prototype.getOuterHeight = function() {
return $(this.getElement()).outerHeight(true)
};
mf.ui.component.ComponentTitle.prototype.setHelpState = function(state) {
if(state) {
if(!goog.isNull(this._titleLabel._helpName)) {
this._titleLabel.setAsHelp()
}
}else {
this._titleLabel.setAsDefault()
}
};
mf.ui.component.ComponentTitle.prototype._hasHelp = function() {
var hasHelp = null;
if(mf.core.getInstance().getHelpDescrProxy().hasHelpForElement) {
hasHelp = mf.core.getInstance().getHelpDescrProxy().hasHelpForElement(this._helpName, 0)
}
return hasHelp
};
mf.ui.component.ComponentTitle.prototype.disposeInternal = function() {
goog.base(this, "disposeInternal");
if(this.minimizeButton) {
this.getHandler().removeAll()
}
this.titleTextEl = null;
if(this._titleLabel) {
this._titleLabel.dispose();
this._titleLabel = null
}
this.minimizeButton = null
};
mf.ui.component.ComponentTitle.prototype.createTablePagination = function(parentComponent) {
if(!this._containsPagination) {
var pagination = new mf.ui.title.items.Pagination;
this.addChild(pagination, pagination.getRenderer());
pagination.listenChangesFromTable(parentComponent);
this._containsPagination = true
}
};
mf.ui.component.ComponentTitle.prototype.processShowingOfPaginationButtons = function() {
var parentComponent = this.getParent();
if(parentComponent && parentComponent.checkIfLayoutWasModified) {
goog.style.setStyle(this.getElement(), "height", "18px");
parentComponent.setLayoutWasModifiedFlag(false);
parentComponent.correctTableLayout()
}
};
mf.ui.component.ComponentTitle.prototype.getRole = function() {
return this._role
};
goog.provide("mf.ui.component.ComponentTitleLeft");
goog.require("mf.ui.component.ComponentTitle");
mf.ui.component.ComponentTitleLeft = function(text, helpName) {
goog.base(this, text, helpName, false)
};
goog.inherits(mf.ui.component.ComponentTitleLeft, mf.ui.component.ComponentTitle);
mf.ui.component.ComponentTitleLeft.prototype.titlePosition = "left";
goog.provide("mf.ui.component.Component");
goog.require("mf.ui.component.ComponentRenderer");
goog.require("mf.ui.component.ComponentTitle");
goog.require("mf.ui.component.ComponentTitleLeft");
goog.require("mf.ui.component.ComponentBody");
goog.require("mf.ui.Size");
goog.require("goog.object");
goog.require("mf.ui.BaseComponent");
goog.require("goog.dom.classes");
goog.require("mf.Utils");
goog.require("goog.events.EventHandler");
mf.ui.component.Component = function(componentData, opt_renderer) {
if(!componentData) {
throw new Error("Can not create the component without its data.");
}
goog.base(this, opt_renderer || mf.ui.component.ComponentRenderer.getInstance());
if(componentData[mf.ui.component.Component.constants.IN_LIST_TAB]) {
this.isInListTab()
}
this.titleTabsName = mf.Utils.getPathValue("details.title_tabs", componentData);
if(componentData.is_highcharts) {
this.is_highcharts = true
}else {
this.is_highcharts = false
}
this.name = componentData.name;
this.datasrc = componentData.datasrc;
this.type = componentData.type;
this._details = componentData.details;
this._presentation = componentData.presentation;
this._user_actions = componentData.user_actions;
this._canBeMinimized = mf.Utils.getPathValue("presentation.can_be_minimized", componentData) == "true" || false;
this.setId(this.name);
this._hideBodyOnStart = false;
if(mf.Utils.getPathValue("presentation.category_is_minimized", componentData) == "true") {
this._hideBodyOnStart = true
}
this.body = new mf.ui.component.ComponentBody;
this._size = new mf.ui.Size(componentData.presentation);
if(componentData.click_fn) {
this.clickFunction = componentData["click_fn"]
}
this._initializeOptionalStylesObject();
this._processOptionalStyles(componentData);
this.eventHandler = new goog.events.EventHandler(this)
};
goog.inherits(mf.ui.component.Component, mf.ui.BaseComponent);
mf.ui.component.Component.prototype._initializeOptionalStylesObject = function() {
var styles = mf.ui.component.Component.constants.STYLES;
this._optionalStyle = {};
for(var key in styles) {
this._optionalStyle[styles[key]] = false
}
};
mf.ui.component.Component.prototype._processOptionalStyles = function(componentData) {
var optStyles = mf.Utils.getPathValue("details.optional_style", componentData);
if(optStyles) {
var options = optStyles.split(",");
for(var i = 0;i < options.length;i++) {
var opt = options[i].toLowerCase();
this._optionalStyle[opt] = true
}
}
};
mf.ui.component.Component.prototype._details = null;
mf.ui.component.Component.prototype._optionalStyle = {};
mf.ui.component.Component.Event = {COMPONENT_CHANGE_HEIGHT:"mf.ui.component.Component_changeHeight", COMPONENT_CREATE:"mf.ui.component.Component_createElement"};
mf.ui.component.Component.constants = {IN_LIST_TAB:"in_list_tab", STYLES:{SHOW_COMPONENT_HEADER:"show-component-header", PUSH_BUTTON_TABS:"push-button-tabs", DETAILS_LINK_BOTTOM_PANE:"details_link_bottom_pane", PREFIX_BY_PIE_IMAGE_TAB:"prefix_by_pie_image_tab", GLOBAL_TAB:"global_tab", VALUE_ALIGN_LEFT:"value_align_left", ERROR_CONTENT:"error_content", INTERNAL_TABS:"internal_tabs", NO_RIGHT_SPACING:"no_right_spacing"}};
mf.ui.component.Component.prototype.clickFunction = null;
mf.ui.component.Component.prototype.showBodyState = null;
mf.ui.component.Component.prototype.container = null;
mf.ui.component.Component.TITLE_POSITION_LEFT = "left";
mf.ui.component.Component.TITLE_POSITION_TOP = "top";
mf.ui.component.Component.prototype._role = "component";
mf.ui.component.Component.prototype._size = null;
mf.ui.component.Component.prototype._user_actions = null;
mf.ui.component.Component.prototype.body = null;
mf.ui.component.Component.prototype.name = "";
mf.ui.component.Component.prototype.type = null;
mf.ui.component.Component.prototype._presentation = null;
mf.ui.component.Component.prototype.datasrc = null;
mf.ui.component.Component.prototype._originalDeviceType = null;
mf.ui.component.Component.prototype.dependencies = {};
mf.ui.component.Component.prototype.isActive = true;
mf.ui.component.Component.prototype.title = null;
mf.ui.component.Component.prototype._contentElement = null;
mf.ui.component.Component.prototype._canBeMinimized = false;
mf.ui.component.Component.prototype._hideBodyOnStart = false;
mf.ui.component.Component.prototype.drillDownFilters = null;
mf.ui.component.Component.prototype.titleTabsName = null;
mf.ui.component.Component.prototype._titleTabs = null;
mf.ui.component.Component.prototype._numberInContainer = null;
mf.ui.component.Component.prototype.listTabComp = false;
mf.ui.component.Component.prototype.getDataForRequest = function() {
if(!this._originalDeviceType) {
this._originalDeviceType = this.getDeviceType()
}
var data = {};
data.name = this.name;
data.type = this.type;
data.datasrc = this.getDatasrc();
data.filter = this.drillDownFilters;
if(data.filter instanceof mf.ChainFilter) {
data.filter = mf.ChainFilter.concatChains(this.drillDownFilters, this.getPageDescrFilters())
}else {
data.filter = this.getPageDescrFilters()
}
if(this.checkIfInListTab()) {
if(!data.datasrc) {
data.datasrc = {}
}
data.datasrc["list_tab"] = true
}
return data
};
mf.ui.component.Component.prototype.getPageDescrFilters = function() {
var result = new mf.ChainFilter;
if(this.datasrc && this.datasrc.filters && !goog.object.isEmpty(this.datasrc.filters)) {
var pageDescrFilters = this.datasrc.filters.filter;
if(!goog.isArray(pageDescrFilters)) {
pageDescrFilters = [pageDescrFilters]
}
for(var j = 0;j < pageDescrFilters.length;j++) {
result.addFilter(new mf.FilterStorage(pageDescrFilters[j]))
}
}
return result
};
mf.ui.component.Component.prototype.setData = function(data, isUpdate) {
this._processComponentTitle(data);
this._processContainerTitle(data);
this._createTabsInTitle()
};
mf.ui.component.Component.prototype.setAutosize = function() {
this.getElement().style.width = "auto";
this.getElement().style.height = "auto"
};
mf.ui.component.Component.prototype.setErrorMessage = function(data) {
if(!this.element_) {
return
}
while(this.element_.hasChildNodes()) {
this.element_.removeChild(this.element_.lastChild)
}
var resultText = data && data.data && data.data.text ? data.data.text : "Some error";
goog.dom.setTextContent(this.element_, resultText)
};
mf.ui.component.Component.prototype._createTabsInTitle = function() {
if(this.titleTabsName) {
var container = mf.Utils.getParentByRole(this, "container");
var pageName = container.getPage().getName();
var pageTabs = mf.Utils.getPageDescrProxy().getPageTabs(pageName, this.titleTabsName);
if(pageTabs && !this._titleTabs) {
var componentData = {"name":this.titleTabsName, "type":"tabs", "details":{"optional_style":pageTabs.optional_style}};
this._titleTabs = new mf.ui.component.TabsComponent(componentData);
this._titleTabs.parentComponentName = this.getName();
var requestData = [this._titleTabs.getDataForRequest()];
var tabsData = mf.Utils.generateTabsData(requestData, pageTabs, this.getName());
this.title.addChild(this._titleTabs, this._titleTabs.getRenderer());
if(pageTabs.title) {
this._titleTabs.setTitleText(pageTabs.title)
}
var noTitle = goog.string.isEmpty(this.title.getText());
if(noTitle && this.title.titleTextEl) {
this.title.getElement().removeChild(this.title.titleTextEl)
}
var self = this;
setTimeout(function() {
self._titleTabs.setData(tabsData)
}, 0);
if(this.setLayoutWasModifiedFlag) {
this.setLayoutWasModifiedFlag(false)
}
}
}
};
mf.ui.component.Component.prototype._processComponentTitle = function(data) {
var titleText = data.component_title || "";
if(titleText == "" && this._presentation && this._presentation.title) {
titleText = this._presentation.title
}
var titlePosition = data.title_position || mf.ui.component.Component.TITLE_POSITION_TOP;
if(titleText == "" && this._presentation && this._presentation.category) {
titleText = this._presentation.category
}
if(this.titleTabsName) {
titlePosition = mf.ui.component.Component.TITLE_POSITION_TOP;
titleText = titleText ? titleText : " "
}
this._createTitle(titleText, titlePosition)
};
mf.ui.component.Component.prototype._createTitle = function(titleText, titlePosition) {
if(!this.title && titleText) {
if(titlePosition == mf.ui.component.Component.TITLE_POSITION_TOP) {
this.title = new mf.ui.component.ComponentTitle(titleText, this.getName(), this._canBeMinimized)
}else {
this.title = new mf.ui.component.ComponentTitleLeft(titleText, this.getName());
this.body.getElement().style.marginLeft = "20%"
}
this.addChildAt(this.title, 0, true);
if(this._canBeMinimized) {
this.eventHandler.listen(this.title, [mf.ui.component.ComponentTitle.EventType.SHOW_BODY, mf.ui.component.ComponentTitle.EventType.HIDE_BODY], this._onMinimizeClicking);
if(this._hideBodyOnStart) {
this.title.onMinimizeClicking()
}
}
}else {
if(!this.title) {
goog.dom.classes.add(this.body.getElement(), "b-mfComponent-body-without-title")
}
}
};
mf.ui.component.Component.prototype._processContainerTitle = function(data) {
if(data.container_title) {
var title = data.container_title;
this._setContainerTitleText(title);
var parentCont = this.container;
if(parentCont && parentCont.isTabsPopup) {
parentCont.setLinkComponentData(null, title)
}
}
};
mf.ui.component.Component.prototype._setContainerTitleText = function(txt) {
var container = mf.Utils.getParentByRole(this, "container");
if(container) {
container.setTitleText(txt)
}
};
mf.ui.component.Component.prototype.enterDocument = function() {
goog.base(this, "enterDocument");
this.addChild(this.body, true);
this.container = mf.Utils.getParentByRole(this, "container");
if(this.container) {
var stretchCss = !this.container.getOptionalStyle(mf.ui.Container.Constants.Style.NO_STRETCH_CSS)
}
if(this._size) {
this._size.setSize(this.getElement(), this._getContainerContentSize(), "b-mfComponent-stretch", this.container && this.container.isPopup(), stretchCss)
}
mf.Utils.setAttributesForSelenium(this.getElement(), this.getRole(), this.getName());
this.dispatchEvent(mf.ui.component.Component.Event.COMPONENT_CREATE)
};
mf.ui.component.Component.prototype.getRole = function() {
return this._role
};
mf.ui.component.Component.prototype.getDatasrc = function() {
if(goog.isArray(this.datasrc)) {
return this.getDatasrcBaseOnFilter()
}else {
return this.datasrc
}
};
mf.ui.component.Component.prototype.getDatasrcBaseOnFilter = function() {
var container = mf.Utils.getParentByRole(this, "container");
var parentsFilters = container.getFilterForRequest();
var targetFilterName = this.datasrc[0].filter_name;
var targetFilter = goog.array.find(parentsFilters.filter_list, function(filter, index) {
return filter.name == targetFilterName ? true : false
});
var currentFilterValue = "";
if(targetFilter) {
currentFilterValue = targetFilter.value
}
var currentDatasrc = goog.array.find(this.datasrc, function(datasrc) {
return datasrc.filter_value == currentFilterValue ? true : false
});
return currentDatasrc
};
mf.ui.component.Component.prototype.getDeviceType = function(dataField) {
var deviceType = "";
if(dataField) {
deviceType = dataField.getDeviceType()
}
if(this.getDatasrc() && !deviceType) {
deviceType = this.getDatasrc().device_type
}
return deviceType
};
mf.ui.component.Component.prototype.getFieldName = function(dataField) {
var fieldName = "";
if(dataField) {
fieldName = dataField.getFieldName()
}
if(this.getDatasrc() && !fieldName) {
fieldName = this.getDatasrc().field_name;
if(!fieldName && this.getDatasrc().view) {
var aqsProxy = mf.core.getInstance().getAQSProxy();
fieldName = aqsProxy.getFieldnameByView(this.getDeviceType(), this.getDatasrc().view)
}
}
return fieldName
};
mf.ui.component.Component.prototype.getFieldNameForHelp = function(dataField) {
var SEPARATOR_IN_FIELD_NAME = " ";
var result = this.getFieldName(dataField);
if(goog.isString(result)) {
result = result.split(SEPARATOR_IN_FIELD_NAME)[0]
}
return result
};
mf.ui.component.Component.prototype.getName = function() {
return this.name
};
mf.ui.component.Component.prototype.getType = function() {
return this.type
};
mf.ui.component.Component.prototype.setDeviceType = function(deviceType) {
this.getDatasrc().device_type = deviceType
};
mf.ui.component.Component.prototype.restoreOriginalDeviceType = function() {
this.getDatasrc().device_type = this._originalDeviceType
};
mf.ui.component.Component.prototype.setFieldName = function(fieldName) {
this.getDatasrc().field_name = fieldName
};
mf.ui.component.Component.prototype._onMinimizeClicking = function(e) {
var showBody = e.type == mf.ui.component.ComponentTitle.EventType.SHOW_BODY;
this.showBodyComponent(showBody)
};
mf.ui.component.Component.prototype.showBodyComponent = function(needToShow) {
this.showBodyState = needToShow;
this.body.getElement().style.display = needToShow ? "" : "none"
};
mf.ui.component.Component.prototype.exitDocument = function() {
mf.ui.component.Component.superClass_.exitDocument.call(this);
if(this.title) {
this.eventHandler.removeAll()
}
};
mf.ui.component.Component.prototype.disposeInternal = function() {
this.eventHandler.dispose();
this._size.disposeInternal();
mf.ui.component.Component.superClass_.disposeInternal.call(this)
};
mf.ui.component.Component.prototype.update = function(newFilters, extraOptions) {
this.drillDownFilters = new mf.ChainFilter;
var requestData = this.getDataForRequest();
var filters = new mf.ChainFilter;
var parentsFilters = mf.Utils.getParentByRole(this, "container").getFilterForRequest();
if(newFilters) {
filters = mf.ChainFilter.concatChains(parentsFilters, newFilters)
}
requestData.filter = filters;
if(goog.isDefAndNotNull(extraOptions)) {
goog.object.extend(requestData, extraOptions)
}
var component = this;
mf.core.getInstance().getAQSProxy().getDataForComponents([requestData], function(status, result) {
if(!component.isDisposed()) {
if(status) {
component.setDrillDownFilter(mf.ChainFilter.getDrillDownFilters(newFilters));
for(var key in result) {
if(result[key].name == component.getName()) {
component.setData(result[key], true);
return
}
}
}else {
alert("Internal error while executing query.\n (component: " + component.getName() + ")")
}
}
})
};
mf.ui.component.Component.prototype.clearDrillDownFilter = function() {
this.drillDownFilters = null
};
mf.ui.component.Component.prototype.setDrillDownFilter = function(filter) {
this.drillDownFilters = filter
};
mf.ui.component.Component.prototype.getTitleText = function() {
if(this.hasTitle()) {
return this.title.getText()
}
return""
};
mf.ui.component.Component.prototype.processResize = function() {
if(this._size !== null && this._size.needResize()) {
this._size.setSizeInPercent(this.getElement(), this._getContainerContentSize())
}
};
mf.ui.component.Component.prototype._getContainerContentSize = function() {
var container = mf.Utils.getParentByRole(this, "container");
var width = 0;
var height = 0;
if(container) {
width = Math.max(1, container.getContentWidth());
height = Math.max(1, container.getContentHeight() - mf.ui.Page.PADDING_BETWEEN_CONTAINERS - 2)
}
return new goog.math.Size(width, height)
};
mf.ui.component.Component.prototype.removeOldFilters = function(oldFilters) {
};
mf.ui.component.Component.prototype.isSizeChanged = function() {
if(this._size) {
return this._size.isResized()
}else {
return false
}
};
mf.ui.component.Component.prototype.setHelpState = function(state) {
if(this._widget) {
this._widget.setHelpState(state)
}
if(this.title) {
this.title.setHelpState(state)
}
};
mf.ui.component.Component.prototype.getAvailableBodyHeight = function() {
var height = 0;
var domNode = this.getElement();
if(domNode.height) {
return domNode.height
}
if(domNode.style.height) {
return domNode.style.height
}
if(this.container) {
var containerHeight = this.container.getContentHeight();
var margins = goog.style.getMarginBox(domNode);
var componentMargineHeight = margins.top + margins.bottom;
var componentTitleHeight = 0;
if(this.title) {
componentTitleHeight = this.title.getOuterHeight()
}
height = containerHeight - (componentMargineHeight + componentTitleHeight);
if(height < 0) {
height = 0
}
}
return height
};
mf.ui.component.Component.prototype.getPresentation = function() {
return this._presentation
};
mf.ui.component.Component.prototype.hasTitle = function() {
return!!this.title
};
mf.ui.component.Component.prototype.hasVisibleTitle = function() {
var result = this.title && this.title.isVisible();
return result
};
mf.ui.component.Component.prototype.setNumberInContainer = function(number) {
this._numberInContainer = number
};
mf.ui.component.Component.prototype.getNumberInContainer = function() {
return this._numberInContainer || null
};
mf.ui.component.Component.prototype.isInListTab = function() {
this.listTabComp = true
};
mf.ui.component.Component.prototype.checkIfInListTab = function() {
return this.listTabComp
};
mf.ui.component.Component.prototype.getBody = function() {
return this.body
};
mf.ui.component.Component.prototype.getTitle = function() {
return this.title
};
mf.ui.component.Component.prototype.getOptionalStyle = function(param) {
return this._optionalStyle[param]
};
mf.ui.component.Component.prototype.getDetails = function() {
return this._details
};
goog.provide("mf.ui.component.SingleWidgetComponent");
goog.require("mf.ui.component.Component");
goog.require("mf.ui.component.SingleWidgetComponentRenderer");
mf.ui.component.SingleWidgetComponent = function(componentData, opt_renderer) {
goog.base(this, componentData, opt_renderer || mf.ui.component.SingleWidgetComponentRenderer.getInstance());
this._eventInfo = componentData.event
};
goog.inherits(mf.ui.component.SingleWidgetComponent, mf.ui.component.Component);
mf.ui.component.SingleWidgetComponent.prototype._widget = null;
mf.ui.component.SingleWidgetComponent.prototype._eventInfo = null;
mf.ui.component.SingleWidgetComponent.prototype.enterDocument = function() {
goog.base(this, "enterDocument");
this.body.addChild(this._widget, true)
};
mf.ui.component.SingleWidgetComponent.prototype.setData = function(data, isUpdate) {
goog.base(this, "setData", data, isUpdate);
this._widget.setData(data, isUpdate)
};
mf.ui.component.SingleWidgetComponent.prototype.setErrorMessage = function(data) {
goog.base(this, "setErrorMessage", data)
};
mf.ui.component.SingleWidgetComponent.prototype.getWidget = function() {
return this._widget
};
mf.ui.component.SingleWidgetComponent.prototype._processEventInXML = function(data) {
if(data.data.columns && this._eventInfo && this._eventInfo.left_click) {
for(var key in data.data.columns) {
var column = data.data.columns[key];
if(column.left_click && column.left_click.ability && (column.left_click.ability === "true" || column.left_click.ability === true)) {
if(this._eventInfo.left_click.type && this._eventInfo.left_click.type !== "") {
column.left_click.event_type = this._eventInfo.left_click.type
}
if(this._eventInfo.left_click.targetID && this._eventInfo.left_click.targetID !== "") {
column.left_click.target_id = this._eventInfo.left_click.targetID
}
if(this._eventInfo.left_click.sourceID && this._eventInfo.left_click.sourceID !== "") {
column.left_click.source_id = this._eventInfo.left_click.sourceID
}
}
}
}
};
goog.provide("mf.ui.widget.SquishedHistogramWidgetRenderer");
goog.require("goog.ui.ControlRenderer");
goog.require("goog.style");
mf.ui.widget.SquishedHistogramWidgetRenderer = function() {
};
goog.addSingletonGetter(mf.ui.widget.SquishedHistogramWidgetRenderer);
mf.ui.widget.SquishedHistogramWidgetRenderer.prototype.createDom = function(parent) {
var dom = parent.getDomHelper();
var element = dom.createDom("div", "b-squished null b-squished-table-wrapper");
return element
};
mf.ui.widget.SquishedHistogramWidgetRenderer.prototype.clearElement = function(parent, minTableWidth, isOnPerformance) {
var dom = parent.getDomHelper();
var element = parent.getElement();
dom.removeChildren(element);
var table = dom.createDom("table", "b-squished-table", dom.createDom("tbody", null, parent._trValue = dom.createDom("tr")));
goog.style.setStyle(table, "minWidth", minTableWidth + "px");
dom.appendChild(element, table);
var legendHolderClass = isOnPerformance ? "b-squished-table performance" : "b-squished-table";
var tableRange = dom.createDom("table", legendHolderClass, dom.createDom("tbody", null, parent._trRange = dom.createDom("tr")));
dom.appendChild(element, tableRange);
var tableUnit = dom.createDom("table", "b-squished-table", dom.createDom("tbody", null, parent._trUnit = dom.createDom("tr")));
dom.appendChild(element, tableUnit)
};
mf.ui.widget.SquishedHistogramWidgetRenderer.prototype.createCellEl = function(parent, parentElement, width, opt_content) {
var dom = parent.getDomHelper();
var td = dom.createDom("td");
goog.style.setWidth(td, width);
if(opt_content) {
dom.setTextContent(td, opt_content)
}
dom.appendChild(parentElement, td)
};
mf.ui.widget.SquishedHistogramWidgetRenderer.prototype.createSquishedCell = function(parent, width, isSelected) {
var dom = parent.getDomHelper();
var elemClass = mf.Utils.existsAndIsTrue(isSelected) ? "b-squished-cell b-squished-cell-selected" : "b-squished-cell";
var td = dom.createDom("td", elemClass);
goog.style.setWidth(td, width);
dom.appendChild(parent._trValue, td);
return td
};
mf.ui.widget.SquishedHistogramWidgetRenderer.prototype.createEmptySquishedCell = function(parent, width, color) {
var dom = parent.getDomHelper();
var std2, stable;
var td = dom.createDom("td", "b-squished-cellEmpty", stable = dom.createDom("table", null, dom.createDom("tbody", null, dom.createDom("tr", null, dom.createDom("td", null, dom.htmlToDocumentFragment("&nbsp;"))), dom.createDom("tr", null, std2 = dom.createDom("td", null)))));
goog.style.setWidth(stable, "100%");
goog.style.setStyle(stable, "borderCollapse", "collapse");
goog.style.setHeight(std2, "2px");
if(color) {
goog.style.setStyle(std2, "backgroundColor", color)
}
goog.style.setWidth(td, width);
dom.appendChild(parent._trValue, td)
};
mf.ui.widget.SquishedHistogramWidgetRenderer.prototype.createUnit = function(parent, unit, width) {
var dom = parent.getDomHelper();
var td = dom.createDom("td", "unit");
goog.dom.setTextContent(td, unit);
dom.appendChild(parent._trUnit, td);
this.createCellEl(parent, parent._trUnit, width)
};
goog.provide("mf.ui.Field");
goog.require("goog.ui.Component");
goog.require("goog.events.EventType");
mf.ui.Field = function() {
goog.ui.Component.call(this)
};
goog.inherits(mf.ui.Field, goog.ui.Component);
mf.ui.Field.prototype._field_name = null;
mf.ui.Field.prototype._helpId = null;
mf.ui.Field.prototype._helpName = null;
mf.ui.Field.prototype._helpTitle = null;
mf.ui.Field.prototype._helpData = null;
mf.ui.Field.prototype._helpDeviceType = null;
mf.ui.Field.prototype._showHelpOrNot = false;
mf.ui.Field.prototype.setFieldName = function(value) {
this._field_name = value
};
mf.ui.Field.prototype.getFieldName = function() {
return this._field_name
};
mf.ui.Field.prototype.setHelpId = function(id) {
this._helpId = id
};
mf.ui.Field.prototype.setHelpTitle = function(text) {
this._helpTitle = text
};
mf.ui.Field.prototype.setHelpData = function(text) {
this._helpData = text
};
mf.ui.Field.prototype.setHelpName = function(name) {
this._helpName = name
};
mf.ui.Field.prototype.setHelpDeviceType = function(deviceType) {
this._helpDeviceType = deviceType
};
mf.ui.Field.prototype.mouseOverHandler = function(e) {
if(!mf.core.getInstance().getHelpManager().isStickHelpBox()) {
this.setHelpState();
mf.core.getInstance().getHelpManager().showHelpBox(this, e)
}
};
mf.ui.Field.prototype.mouseOutHandler = function(e) {
if(!mf.core.getInstance().getHelpManager().isStickHelpBox()) {
mf.core.getInstance().getHelpManager().closeHelpBox();
this.removeHelpState()
}
mf.core.getInstance().getHelpManager().unHighlight()
};
mf.ui.Field.prototype.mouseClickHandler = function(e) {
mf.core.getInstance().getHelpManager().unStickHelpBox();
mf.core.getInstance().getHelpManager().showHelpBox(this, e);
mf.core.getInstance().getHelpManager().stickHelpBox(this);
this.setHelpState();
e.preventDefault();
e.stopPropagation()
};
mf.ui.Field.prototype.setAsHelp = function() {
goog.dom.classes.add(this.getElement(), "data_help_style");
this.getHandler().listen(this.getElement(), goog.events.EventType.MOUSEOVER, this.mouseOverHandler, false, this);
this.getHandler().listen(this.getElement(), goog.events.EventType.MOUSEOUT, this.mouseOutHandler, false, this);
this.getHandler().listen(this.getElement(), goog.events.EventType.CLICK, this.mouseClickHandler, false, this)
};
mf.ui.Field.prototype.setAsHelpFromPreviousState = function() {
var helpManager = mf.core.getInstance().getHelpManager();
if(helpManager.isStickHelpBox()) {
mf.core.getInstance().getHelpManager().stickHelpBox(this)
}
this.setHelpState()
};
mf.ui.Field.prototype.setAsDefault = function() {
var element = this.getElement();
if(element) {
goog.dom.classes.remove(element, "data_help_style");
this.getHandler().unlisten(this.getElement(), goog.events.EventType.MOUSEOVER, this.mouseOverHandler, false, this);
this.getHandler().unlisten(this.getElement(), goog.events.EventType.MOUSEOUT, this.mouseOutHandler, false, this);
this.getHandler().unlisten(this.getElement(), goog.events.EventType.CLICK, this.mouseClickHandler, false, this)
}
};
mf.ui.Field.prototype.setHelpState = function() {
this._showHelpOrNot = true;
this.setHelpStateActive()
};
mf.ui.Field.prototype.removeHelpState = function() {
this._showHelpOrNot = false;
var helpEl = this.getElement() || goog.dom.getElementByClass(mf.HelpManager.HELP_ACTIVE_STYLE);
if(helpEl) {
goog.dom.classes.remove(helpEl, mf.HelpManager.HELP_ACTIVE_STYLE)
}
};
mf.ui.Field.prototype.isHelpState = function() {
return this._showHelpOrNot
};
mf.ui.Field.prototype.setHelpStateActive = function() {
goog.dom.classes.add(this.getElement(), mf.HelpManager.HELP_ACTIVE_STYLE)
};
mf.ui.Field.prototype.disposeInternal = function() {
mf.ui.Field.superClass_.disposeInternal.call(this);
this.getHandler().removeAll();
this._helpId = null;
this._helpName = null;
this._helpDeviceType = null;
this._helpData = null;
this._helpTitle = null
};
goog.provide("mf.ui.LabelField");
goog.require("mf.ui.Field");
mf.ui.LabelField = function(label) {
goog.base(this);
this.label = label
};
goog.inherits(mf.ui.LabelField, mf.ui.Field);
mf.ui.LabelField.prototype.label = null;
mf.ui.LabelField.prototype._role = "labelField";
mf.ui.LabelField.prototype.decorateInternal = function(element) {
mf.ui.LabelField.superClass_.decorateInternal.call(this, element);
if(this.label) {
goog.dom.setTextContent(element, this.label)
}
};
mf.ui.LabelField.prototype.enterDocument = function() {
mf.ui.LabelField.superClass_.enterDocument.call(this)
};
mf.ui.LabelField.prototype.disposeInternal = function() {
this.label = null;
mf.ui.LabelField.superClass_.disposeInternal.call(this)
};
goog.provide("mf.filter.FilterCommonComponentBuildingStrategy");
goog.require("mf.filter.FilterBuildingStrategy");
goog.require("mf.FilterStorage");
mf.filter.FilterCommonComponentBuildingStrategy = function() {
};
goog.inherits(mf.filter.FilterCommonComponentBuildingStrategy, mf.filter.FilterBuildingStrategy);
goog.addSingletonGetter(mf.filter.FilterCommonComponentBuildingStrategy);
mf.filter.FilterCommonComponentBuildingStrategy.prototype.getDrillDownFilter = function(parent, commandType, opt_isSelfTarget, opt_useDataSrc) {
var filters = new mf.ChainFilter;
if(!opt_useDataSrc) {
return filters
}
var dataField = parent;
var component = mf.Utils.getParentByRole(parent, "component");
var filterObj = new mf.FilterStorage({name:component.getFieldName(), dtype:component.getDeviceType(), value:dataField.filterValue});
filterObj.isDrillDown = true;
filters.addFilter(filterObj);
return filters
};
goog.provide("mf.ui.menu.menuItemManager");
goog.require("goog.Disposable");
mf.ui.menu.MenuItemManager = function() {
goog.Disposable.call(this)
};
goog.inherits(mf.ui.menu.MenuItemManager, goog.Disposable);
mf.ui.menu.MenuItemManager.prototype._label = null;
mf.ui.menu.MenuItemManager.prototype._parent = null;
mf.ui.menu.MenuItemManager.prototype.getLabel = function() {
return this._label
};
mf.ui.menu.MenuItemManager.prototype._menuItem = null;
mf.ui.menu.MenuItemManager.prototype.getParent = function() {
return this._parent
};
mf.ui.menu.MenuItemManager.prototype.setParent = function(parent) {
this._parent = parent
};
mf.ui.menu.MenuItemManager.prototype.execute = goog.abstractMethod;
mf.ui.menu.MenuItemManager.prototype.createMenuItem = function() {
this._menuItem = new goog.ui.MenuItem(this.getLabel());
return this._menuItem
};
mf.ui.menu.MenuItemManager.prototype.disposeInternal = function() {
if(this._menuItem) {
this._menuItem.dispose();
this._menuItem = null
}
this._label = null;
this._parent = null
};
goog.provide("mf.ui.menu.TrendMenuItemManager");
goog.require("mf.ui.menu.menuItemManager");
goog.require("mf.Utils");
mf.ui.menu.TrendMenuItemManager = function(rightClickInfo) {
goog.base(this);
this._label = "Trend";
this._rightClickInfo = rightClickInfo
};
goog.inherits(mf.ui.menu.TrendMenuItemManager, mf.ui.menu.MenuItemManager);
mf.ui.menu.TrendMenuItemManager.prototype._AQSOptions = {name:"comp_generic_trend_chart_popup", type:"2d_line", qtype:"trend", target_id:"Trend_page"};
mf.ui.menu.TrendMenuItemManager.prototype._rightClickInfo = null;
mf.ui.menu.TrendMenuItemManager.prototype.execute = function(optionalPopupPageName, opt_eventElement, opt_openBreakDownPage, opt_popupContainerIndex, opt_openDistributionPage) {
var field_name;
var device_type;
var requestForAQS;
var cell = opt_eventElement && opt_eventElement.parentCell ? opt_eventElement.parentCell : mf.Utils.getParentByRole(this, "cell");
if(cell) {
requestForAQS = this.getRequestFromCell(cell, opt_eventElement)
}else {
var cellHeader = mf.Utils.getParentByRole(this, "cellHeader");
if(cellHeader) {
requestForAQS = this.getRequestFromCell(cell, opt_eventElement, true)
}else {
var objectPropertySheet = mf.Utils.getParentByRole(this, "objectPropertySheet");
if(objectPropertySheet) {
field_name = objectPropertySheet.getFieldName(this.getParent());
device_type = objectPropertySheet.getDeviceType(this.getParent());
requestForAQS = this.generateRequestForAQS(device_type, field_name)
}else {
var component = null;
if(opt_eventElement && opt_eventElement.parentComp) {
component = opt_eventElement.parentComp
}else {
component = mf.Utils.getParentByRole(this, "component")
}
field_name = component.getFieldName(this.getParent());
device_type = this._getDeviceType(component);
var filters = this.getParent().getFilters();
requestForAQS = this.generateRequestForAQS(device_type, field_name, filters)
}
}
}
if(opt_eventElement) {
opt_eventElement["optDeviceType"] = device_type;
opt_eventElement["optFieldName"] = field_name
}
if(this.setOptFildNameAndFilter && opt_eventElement) {
this.setOptFildNameAndFilter(opt_eventElement, requestForAQS)
}
var rightClickCommand = mf.core.getInstance().getCommandFactory().getAQSCommand({event_type:"openPopup", target_id:this._AQSOptions.target_id, no_request:opt_openBreakDownPage});
if(opt_eventElement) {
component = opt_eventElement.parentComp || mf.Utils.getParentByRole(this, "component")
}else {
component = mf.Utils.getParentByRole(this, "component")
}
if(!optionalPopupPageName && !opt_openBreakDownPage && !opt_openDistributionPage && component) {
var dataSrc = component.getDatasrc();
if(dataSrc && mf.Utils.existsAndIsTrue(dataSrc.no_instance)) {
requestForAQS[0]["datasrc"]["no_instance"] = true
}
}
optionalPopupPageName = typeof optionalPopupPageName != "string" ? null : optionalPopupPageName;
rightClickCommand.execute(this.getParent(), requestForAQS, optionalPopupPageName, true, opt_popupContainerIndex)
};
mf.ui.menu.TrendMenuItemManager.prototype._getDeviceType = function(component) {
return component.getDeviceType(this.getParent())
};
mf.ui.menu.TrendMenuItemManager.prototype._getDeviceTypeForCell = function(cell) {
return cell.getDeviceType()
};
mf.ui.menu.TrendMenuItemManager.prototype._getFilterName = function(cell) {
return cell.getFieldName()
};
mf.ui.menu.TrendMenuItemManager.prototype.getRequestFromCell = function(cell, opt_eventElement, isHeader) {
var field_name = cell.getFieldName();
var device_type = this._getDeviceTypeForCell(cell);
var filterChain = new mf.ChainFilter;
if(!isHeader) {
var filterDType;
var filterName;
if(this._rightClickInfo.use_key_row) {
if(cell.model) {
filterDType = cell.model.tblKey.device_type;
filterName = cell.model.tblKey.field_name
}else {
filterDType = mf.core.getInstance().getAQSProxy().getDeviceType(field_name);
filterName = mf.core.getInstance().getAQSProxy().getDeviceKeyField(device_type)
}
}else {
filterDType = mf.core.getInstance().getAQSProxy().getDeviceType(field_name);
filterName = this._getFilterName(cell)
}
var filter = new mf.FilterStorage({dtype:filterDType, name:filterName, operator:"equals", value:cell.getKeyFieldValue()});
filterChain.addFilter(filter)
}
if(opt_eventElement && !opt_eventElement.parentCell) {
opt_eventElement.parentCell = jQuery.extend({}, cell)
}
return this.generateRequestForAQS(device_type, field_name, filterChain)
};
mf.ui.menu.TrendMenuItemManager.prototype.generateRequestForAQS = function(device_type, field_name, filter) {
return[{"name":this._AQSOptions.name, "type":this._AQSOptions.type, "qtype":this._AQSOptions.qtype, "cont_title_override":true, "datasrc":{"device_type":device_type, "field_name":field_name}, "filter":filter || new mf.ChainFilter}]
};
goog.provide("mf.ui.menu.DistributionMenuItemManager");
goog.require("mf.ui.menu.TrendMenuItemManager");
mf.ui.menu.DistributionMenuItemManager = function(secondPartLabel, deviceType, rightClickInfo) {
goog.base(this, rightClickInfo);
this._label = "Breakdown by " + secondPartLabel;
this._deviceType = deviceType;
this._AQSOptions = {};
this._AQSOptions.qtype = "list";
if(rightClickInfo && rightClickInfo.distributable && rightClickInfo.distributable.is_table) {
this._AQSOptions.target_id = "Distribution_table_page";
this._AQSOptions.name = "comp_generic_distribution_table_popup";
this._AQSOptions.type = "single_row_table_pagination";
this._opensTable = true
}else {
this._AQSOptions.target_id = "Distribution_page";
this._AQSOptions.name = "comp_generic_distribution_chart_popup";
this._AQSOptions.type = "2d_pie"
}
};
goog.inherits(mf.ui.menu.DistributionMenuItemManager, mf.ui.menu.TrendMenuItemManager);
mf.ui.menu.DistributionMenuItemManager.constants = {LIST_TAB_COLS:"list_tab_cols"};
mf.ui.menu.DistributionMenuItemManager.prototype._deviceType = null;
mf.ui.menu.DistributionMenuItemManager.prototype._AQSOptions = null;
mf.ui.menu.DistributionMenuItemManager.prototype._opensTable = false;
mf.ui.menu.DistributionMenuItemManager.prototype._getDeviceType = function(component) {
return this._deviceType || component.getDeviceType(this.getParent())
};
mf.ui.menu.DistributionMenuItemManager.prototype._getDeviceTypeForCell = function() {
return this._deviceType
};
mf.ui.menu.DistributionMenuItemManager.prototype._getFilterName = function(cell) {
if(cell.model) {
return cell.model.tblKey.field_name
}else {
return cell.getFieldName()
}
};
mf.ui.menu.DistributionMenuItemManager.prototype.getRequestFromCell = function(cell, opt_eventElement, isHeader) {
var dataField = cell.getDataField();
var requestForAQS = goog.base(this, "getRequestFromCell", cell, opt_eventElement, isHeader);
this.setOptFildNameAndFilter(dataField, requestForAQS);
return requestForAQS
};
mf.ui.menu.DistributionMenuItemManager.prototype.setOptFildNameAndFilter = function(dataField, requestForAQS) {
var optFieldName = dataField.getOptBreakDownField();
var optFilters = dataField.getOptBreakDownFilters();
if(optFieldName) {
requestForAQS[0].datasrc.field_name = optFieldName;
if(optFilters) {
requestForAQS[0].filter = optFilters;
requestForAQS[0]["useAQSFilter"] = true
}
}
};
mf.ui.menu.DistributionMenuItemManager.prototype.generateRequestForAQS = function(device_type, field_name, filter) {
var requestForAQS = goog.base(this, "generateRequestForAQS", device_type, field_name, filter);
if(this._opensTable) {
requestForAQS[0]["pagination"] = {"num_rows":mf.ui.table.Table.SHOW_ROWS_ON_PAGE_IN_POPUP, "start_row_index":0};
requestForAQS[0]["datasrc"]["view"] = mf.ui.menu.DistributionMenuItemManager.constants.LIST_TAB_COLS
}
return requestForAQS
};
goog.provide("mf.ui.menu.ProcessRightClickInfo");
goog.require("mf.ui.menu.DistributionMenuItemManager");
goog.require("mf.ui.menu.TrendMenuItemManager");
mf.ui.menu.ProcessRightClickInfo = function() {
goog.Disposable.call(this)
};
goog.inherits(mf.ui.menu.ProcessRightClickInfo, goog.Disposable);
mf.ui.menu.ProcessRightClickInfo.prototype.run = function(dataField, rightClickManager, rightClickInfo) {
if(rightClickInfo && rightClickInfo.ability) {
var menuPosition = -1;
if(rightClickInfo.trendable) {
var trendMenuItemManager = new mf.ui.menu.TrendMenuItemManager(rightClickInfo);
trendMenuItemManager.setParent(dataField);
menuPosition++;
rightClickManager.push(trendMenuItemManager, menuPosition)
}
if(rightClickInfo.distributable.ability) {
if(typeof rightClickInfo.distributable.dist_by == "object") {
for(var menuItem in rightClickInfo.distributable.dist_by) {
var trendMenuItemManager = new mf.ui.menu.DistributionMenuItemManager(rightClickInfo.distributable.dist_by[menuItem].display_name, rightClickInfo.distributable.dist_by[menuItem].device_type, rightClickInfo);
trendMenuItemManager.setParent(dataField);
menuPosition++;
rightClickManager.push(trendMenuItemManager, menuPosition)
}
}else {
var trendMenuItemManager = new mf.ui.menu.DistributionMenuItemManager(rightClickInfo.distributable.dist_by, rightClickInfo);
trendMenuItemManager.setParent(dataField);
menuPosition++;
rightClickManager.push(trendMenuItemManager, menuPosition)
}
}
}
};
goog.provide("mf.delegateListeners");
mf.delegateListeners.listen = function(node, eventTypes, listener, opt_phase, obj) {
if(!obj) {
throw new Error("obj is a mandatory parameter");
}
var flyweightParams = obj.flyweightParams = obj.flyweightParams || {nodes:[], listeners:{}};
if(mf.delegateListeners._nodeIsNotPresent(node, flyweightParams)) {
mf.delegateListeners._pushReferenceByObjectIntoNodeOnce(node, obj);
flyweightParams.nodes.push(node);
if(obj.disposeInternal && obj.disposeInternal != mf.delegateListeners._runBeforeDisposeInternal) {
flyweightParams.nativeDisposeInternal = obj.disposeInternal;
obj.disposeInternal = mf.delegateListeners._runBeforeDisposeInternal
}
}
eventTypes = mf.delegateListeners._wrapIntoArray(eventTypes);
for(var i = 0;i < eventTypes.length;i++) {
if(!flyweightParams.listeners[eventTypes[i]]) {
flyweightParams.listeners[eventTypes[i]] = []
}
flyweightParams.listeners[eventTypes[i]].push({node:node, func:listener, phase:!!opt_phase, obj:obj})
}
};
mf.delegateListeners._runBeforeDisposeInternal = function() {
var i, k, listObjects;
for(i = 0;i < this.flyweightParams.nodes.length;i++) {
listObjects = this.flyweightParams.nodes[i].flyweightObjects;
for(k = 0;k < listObjects.length;k++) {
if(listObjects[i] == this) {
listObjects.splice(i, 1);
break
}
}
}
var nativeDisposeInternal = this.flyweightParams.nativeDisposeInternal;
this.flyweightParams = null;
nativeDisposeInternal.call(this)
};
mf.delegateListeners._pushReferenceByObjectIntoNodeOnce = function(node, obj) {
var notFind = true;
var flyweightObjects;
if(!node.flyweightObjects) {
node.flyweightObjects = []
}else {
flyweightObjects = node.flyweightObjects;
for(var i = 0;i < flyweightObjects.length;i++) {
if(flyweightObjects[i] == node) {
notFind = false;
break
}
}
}
if(notFind) {
node.flyweightObjects.push(obj)
}
};
mf.delegateListeners.rootListener = function(e) {
var objList, listenersForEventType, i, k;
var rootTarget = e.currentTarget;
var target = e.target;
var eventType = e.type;
var chainNodes = [];
var sectionByEventType = [];
var needContinue = true;
while(target != rootTarget) {
chainNodes.push(target);
objList = target.flyweightObjects;
if(objList) {
for(k = 0;k < objList.length;k++) {
listenersForEventType = objList[k].flyweightParams.listeners[eventType];
if(listenersForEventType) {
for(i = 0;i < listenersForEventType.length;i++) {
sectionByEventType.push(listenersForEventType[i])
}
}
}
}
target = target.parentNode
}
for(i = chainNodes.length - 1;i >= 0 && needContinue;i--) {
e.currentTarget = chainNodes[i];
needContinue = mf.delegateListeners._fireListeners(e, chainNodes[i], sectionByEventType, true)
}
for(i = 0;i < chainNodes.length && needContinue;i++) {
e.currentTarget = chainNodes[i];
needContinue = mf.delegateListeners._fireListeners(e, chainNodes[i], sectionByEventType, false)
}
e.preventDefault();
e.stopPropagation();
return false
};
mf.delegateListeners.addMark = function(e, mark) {
if(!e.marks) {
e.marks = []
}
e.marks.push(mark)
};
mf.delegateListeners.checkMark = function(e, mark) {
if(!e.marks) {
return false
}
for(var i = 0;i < e.marks.length;i++) {
if(e.marks[i] == mark) {
return true
}
}
return false
};
mf.delegateListeners.findInDOM = function(fromNode, toNode, propertieName) {
var currNode = fromNode;
var needContinue = true;
while(needContinue) {
if(propertieName in currNode) {
return currNode[propertieName]
}
needContinue = currNode != toNode;
currNode = currNode.parentNode
}
return false
};
mf.delegateListeners._fireListeners = function(e, target, listenersForEventType, phase) {
var listenerElt;
var retCode = true;
for(var i = 0;i < listenersForEventType.length && retCode;i++) {
listenerElt = listenersForEventType[i];
if(listenerElt.node == target && listenerElt.phase == phase) {
retCode = listenerElt.func.call(listenerElt.obj, e);
if(!retCode) {
return false
}
}
}
return retCode
};
mf.delegateListeners._wrapIntoArray = function(data) {
if(goog.isArray(data)) {
return data
}
var arr = [];
arr.push(data);
return arr
};
mf.delegateListeners._nodeIsNotPresent = function(node, flyParams) {
var nodes = flyParams.nodes;
for(var i = 0;i < nodes.length;i++) {
if(nodes[i] == node) {
return false
}
}
return true
};
goog.provide("mf.ui.DataField");
goog.require("mf.ui.Field");
goog.require("goog.ui.Component");
goog.require("goog.events.EventType");
goog.require("goog.dom.classes");
goog.require("mf.ui.menu.PopupMenu");
goog.require("mf.constants");
goog.require("mf.delegateListeners");
goog.require("goog.ui.MenuItem");
goog.require("mf.filter.FilterCommonComponentBuildingStrategy");
goog.require("mf.ui.menu.RightClickManager");
goog.require("mf.ui.menu.ProcessRightClickInfo");
mf.ui.DataField = function(basicData) {
goog.base(this);
if(arguments.length > 1) {
basicData = {"value":arguments[0], "dataType":arguments[1], "opt_formatting":arguments[2], "opt_color":arguments[3], "opt_colorText":arguments[4], "opt_leftClickInfo":arguments[5], "opt_rightClickInfo":arguments[6], "opt_filters":arguments[7], "opt_filtersStrategy":arguments[8], "opt_display":arguments[9], "opt_img":arguments[10], "opt_key_field_value":arguments[11], "opt_breakdown_field":arguments[12], "opt_breakdown_filter":arguments[13]}
}
this.value = basicData.value;
this.dataType = basicData.dataType;
this.formatting = basicData.opt_formatting;
if(basicData.opt_display) {
this._display = basicData.opt_display
}else {
this._display = mf.constants.vizualization.DEFAULT
}
if(basicData.opt_filtersStrategy) {
this._filtersStrategy = basicData.opt_filtersStrategy
}else {
this._filtersStrategy = mf.filter.FilterCommonComponentBuildingStrategy.getInstance()
}
if(basicData.opt_filters) {
this._internalFilters = new mf.ChainFilter(basicData.opt_filters)
}
if(basicData.opt_key_field_value) {
this._key_field_value = basicData.opt_key_field_value
}
if(basicData.opt_rightClickInfo) {
this.rightClickInfo = basicData.opt_rightClickInfo
}
if(basicData.opt_leftClickInfo) {
this.leftClickInfo = basicData.opt_leftClickInfo
}
if(basicData.opt_breakdown_field) {
this._optBreakDownField = basicData.opt_breakdown_field
}
if(basicData.opt_breakdown_filter) {
this._optBreakDownFilter = new mf.ChainFilter(basicData.opt_breakdown_filter)
}
if(basicData.opt_leftClickInfo && basicData.opt_leftClickInfo.ability && mf.core && mf.core.getInstance().getCommandFactory) {
this.leftClickCommand = mf.core.getInstance().getCommandFactory().getAQSCommand(basicData.opt_leftClickInfo)
}
if(basicData.opt_color && mf.core && mf.core.getInstance().getPageDescrProxy().getColorHEX) {
this.color = mf.core.getInstance().getPageDescrProxy().getColorHEX(basicData.opt_color)
}
if(basicData.opt_img) {
this.img = this.getImg(basicData.opt_img, basicData.value)
}
if(basicData.opt_show_image_only) {
this.show_image_only = basicData.opt_show_image_only
}
if(basicData.opt_no_wrap) {
this.no_wrap = basicData.opt_no_wrap
}
if(basicData.opt_data_css) {
this.data_css = basicData.opt_data_css
}
this.colorText = goog.isBoolean(basicData.opt_colorText) ? basicData.opt_colorText : this.colorText
};
goog.inherits(mf.ui.DataField, mf.ui.Field);
mf.ui.DataField.PERCENT_PART_WIDTH_PX = 31;
mf.ui.DataField.Events = {LEFT_CLICKED:"mf.ui.DataField-left_clicked", RIGHT_CLICKED:"mf.ui.DataField-right_clicked"};
mf.ui.DataField.prototype._internalFilters = null;
mf.ui.DataField.prototype.actualNumber = null;
mf.ui.DataField.prototype._filtersStrategy = null;
mf.ui.DataField.prototype.color = null;
mf.ui.DataField.prototype.colorText = true;
mf.ui.DataField.prototype.value = null;
mf.ui.DataField.prototype._title = null;
mf.ui.DataField.prototype.visibleValue = "";
mf.ui.DataField.prototype.dataType = null;
mf.ui.DataField.prototype.formatting = null;
mf.ui.DataField.prototype.isShowValue = true;
mf.ui.DataField.prototype.leftClickCommand = null;
mf.ui.DataField.prototype.rightClickInfo = null;
mf.ui.DataField.prototype.leftClickInfo = null;
mf.ui.DataField.prototype.filterValue = null;
mf.ui.DataField.prototype._rightClickManager = null;
mf.ui.DataField.prototype._display = null;
mf.ui.DataField.prototype.img = null;
mf.ui.DataField.prototype._role = "datafield";
mf.ui.DataField.prototype._device_type = null;
mf.ui.DataField.prototype._field_name_value = null;
mf.ui.DataField.prototype._key_field_value = null;
mf.ui.DataField.prototype._rightClickDomElement = null;
mf.ui.DataField.prototype._listenersSet = false;
mf.ui.DataField.prototype._innerDiv = null;
mf.ui.DataField.prototype.childPopup = null;
mf.ui.DataField.prototype.parentComp = null;
mf.ui.DataField.prototype.parentCont = null;
mf.ui.DataField.prototype._optBreakDownField = null;
mf.ui.DataField.prototype._optBreakDownFilter = null;
mf.ui.DataField.prototype._useOldContainerFilters = false;
mf.ui.DataField.prototype.decorateInternal = function(element) {
this.element_ = element;
mf.Utils.setAttributesForSelenium(element, this.getRole());
mf.Utils.applyColorToElement(element, this.color, this.colorText);
var widget = null;
switch(this._display.toLowerCase()) {
case mf.constants.vizualization.GREENBAR:
;
case mf.constants.vizualization.PERCENTBAR:
widget = new mf.ui.widget.PercentBarWidget;
break;
case mf.constants.vizualization.FIXED_DISTRIBUTION:
widget = new mf.ui.widget.FixedDistributionWidget;
break;
case mf.constants.vizualization.SQUISHED_HISTOGRAM:
widget = new mf.ui.widget.SquishedHistogramWidget;
break
}
if(widget) {
this.addChild(widget, true);
widget.setData(this.value)
}else {
if(mf.core) {
var convertor = mf.core.getInstance().getDataTypeConverter();
this.visibleValue = convertor.convert(this.dataType, this.formatting, typeof this.visibleValue != "undefined" && this.visibleValue != "" ? this.visibleValue : this.value);
var component = mf.Utils.getParentByRole(this, "component");
var row = mf.Utils.getParentByRole(this, "row");
if(component && (component.isTable || component.isLinkTable) || row) {
if(this.formatting) {
switch(this.formatting.toLowerCase()) {
case "kmg":
var isFormatSymbolsPresent = /[^\d\s]/.test(this.visibleValue);
if(!isFormatSymbolsPresent) {
this.visibleValue = goog.dom.htmlToDocumentFragment(this.visibleValue + "<span class='kmg-formatter-separator' />")
}
break;
case "long_form_percent":
var perc_pos = this.visibleValue.indexOf("%");
if(perc_pos >= 0) {
this.setTitleIfTruncated(this.visibleValue);
this.visibleValue = goog.dom.htmlToDocumentFragment("<div class='b-datafield-centerDiv'>" + "<span class='b-datafield-centerSpan1'>" + this.visibleValue.substr(0, perc_pos) + "</span><span class='b-datafield-centerSpan2'>" + this.visibleValue.substr(perc_pos) + "</span></div>")
}else {
this.visibleValue = goog.dom.htmlToDocumentFragment("<div class='b-datafield-centerDiv'>" + "<span class='b-datafield-centerSpan1'>" + "--" + "</span><span class='b-datafield-centerSpan2'>" + "</span></div>")
}
break
}
}
}
}
if(this.isShowValue) {
goog.dom.removeChildren(element);
if(this.img && this.img.length > 0) {
var imgEl = this.dom_.createDom("img", {"src":this.img});
if(!this.show_image_only) {
var text = goog.dom.isNodeLike(this.visibleValue) ? this.visibleValue : goog.dom.createTextNode(this.visibleValue);
var textEl = this.dom_.createDom("label");
goog.style.setStyle(textEl, "vertical-align", "middle");
goog.dom.appendChild(textEl, text)
}else {
goog.style.setStyle(element, {"text-align":"center"})
}
if(textEl) {
goog.style.setStyle(imgEl, "padding-right", "4px");
goog.style.setStyle(imgEl, "vertical-align", "middle")
}
goog.dom.appendChild(element, imgEl);
if(!this.show_image_only) {
goog.dom.appendChild(element, textEl)
}
}else {
if(this.leftClickCommand && !this.isZero() || this.leftClickCommand && this.leftClickInfo.trendable) {
var textEl = goog.dom.isNodeLike(this.visibleValue) ? this.visibleValue : goog.dom.createTextNode(this.visibleValue);
this._innerDiv = goog.dom.createDom("div", "b-datafield-link", textEl);
mf.Utils.setAttributesForSelenium(this._innerDiv, "multCellLink", "multCellLink");
goog.dom.appendChild(element, this._innerDiv)
}else {
this._innerDiv = goog.dom.createDom("div", "b-datafield-text");
if(goog.dom.isNodeLike(this.visibleValue)) {
goog.dom.appendChild(this._innerDiv, this.visibleValue)
}else {
goog.dom.setTextContent(this._innerDiv, this.visibleValue)
}
if(this.no_wrap) {
goog.dom.classes.add(this._innerDiv, "no_text_wrap")
}
if(this.data_css && this.visibleValue) {
goog.dom.classes.add(this._innerDiv, this.data_css)
}
}
mf.Utils.applyColorToElement(this._innerDiv, this.color, this.colorText);
goog.dom.appendChild(element, this._innerDiv)
}
}
}
};
mf.ui.DataField.prototype.enterDocument = function() {
if(this._listenersSet) {
return
}
this._recalculateView();
var processRightClickInfo = new mf.ui.menu.ProcessRightClickInfo;
if(this.rightClickInfo) {
processRightClickInfo.run(this, this.getRightClickManager(), this.rightClickInfo)
}
if(this._rightClickManager) {
var needFly = this.getParent() && this.getParent().flyWeightPattern;
if(needFly) {
this.getRightClickManager().flyweightAttach(this.getDomElementForRightClick())
}else {
this.getRightClickManager().attach(this.getDomElementForRightClick())
}
}
this._listenersSet = true
};
mf.ui.DataField.prototype.mouseOverListener = function(e) {
var element = this._innerDiv || this.getElement();
var croppedElement = element;
if(this.formatting == "long_form_percent") {
croppedElement = e.target
}
var offsetWidth = Math.ceil(parseFloat(goog.style.getComputedStyle(croppedElement, "width")));
if(offsetWidth < croppedElement.scrollWidth && this._title) {
croppedElement.title = this._title
}
};
mf.ui.DataField.prototype.leftClickHandler = function(e) {
mf.Utils.executeComponentsClickFuncFromPageDescr(this);
this.dispatchEvent(mf.ui.DataField.Events.LEFT_CLICKED);
this.leftClickCommand.execute(this);
return false
};
mf.ui.DataField.prototype.setRightClickManager = function(rightClickManager) {
this._rightClickManager = rightClickManager
};
mf.ui.DataField.prototype.setDomElementForRightClick = function(node) {
this._rightClickDomElement = node
};
mf.ui.DataField.prototype.getDomElementForRightClick = function(node) {
return this._rightClickDomElement || this.getElement()
};
mf.ui.DataField.prototype.addMenuItem = function(menuItem) {
if(menuItem) {
menuItem.setParent(this);
this.getRightClickManager().push(menuItem)
}
};
mf.ui.DataField.prototype.getRightClickManager = function() {
return this._rightClickManager || (this._rightClickManager = new mf.ui.menu.RightClickManager)
};
mf.ui.DataField.prototype.setFilterValue = function(value) {
this.filterValue = value
};
mf.ui.DataField.prototype.getFilters = function() {
var filters = this.getParentsFilters();
var internalFilters = this.getInternalFilters();
filters = mf.ChainFilter.concatChains(filters, internalFilters);
return filters
};
mf.ui.DataField.prototype.getParentsFilters = function() {
var filters = new mf.ChainFilter;
var container = mf.Utils.getParentByRole(this, "container");
if(container) {
filters = container.getFilterForRequest()
}
return filters
};
mf.ui.DataField.prototype.getInternalFilters = function() {
return this._internalFilters || new mf.ChainFilter
};
mf.ui.DataField.prototype.getFilterForRequest = function(commandType, opt_isSelfTarget, opt_useDataSrc, opt_useParentFilter) {
var filters = this._filtersStrategy.getFilterForRequest(this, commandType, opt_isSelfTarget, opt_useDataSrc, opt_useParentFilter);
return filters
};
mf.ui.DataField.prototype.getNameField = function() {
return this.getFieldNameValue()
};
mf.ui.DataField.prototype.getKeyFieldValue = function() {
return this._key_field_value
};
mf.ui.DataField.prototype.refreshGroupBy = function() {
var newGroupBy = this.getGroupBy();
var datasrc = null;
var component = mf.Utils.getParentByRole(this, "component");
if(component && component.getDatasrc) {
datasrc = component.getDatasrc()
}
if(datasrc && datasrc.group_by && newGroupBy != "undefined") {
datasrc.group_by = newGroupBy
}
};
mf.ui.DataField.prototype.getGroupBy = function() {
var groupBy = this.leftClickInfo ? this.leftClickInfo.group_by : null;
if(!groupBy) {
var pageOptions = mf.core.getInstance().getHistoryHelper().pageOptions;
if(pageOptions && pageOptions["group_by"] && !groupBy) {
groupBy = pageOptions["group_by"]
}
}
return groupBy || "undefined"
};
mf.ui.DataField.prototype.isSelected = function(param) {
if(this.leftClickCommand) {
var element = this._innerDiv || this.getElement();
if(param) {
goog.dom.classes.add(element, "datafield-link-selected")
}else {
goog.dom.classes.remove(element, "datafield-link-selected")
}
}
};
mf.ui.DataField.prototype._updateWithImg = function() {
var element = this.getElement();
if(this.img && this.img.length > 0) {
var imgEl = this.dom_.createDom("img", {"src":this.img});
var textEl = goog.dom.createTextNode(goog.dom.getTextContent(element));
goog.dom.removeChildren(element);
goog.dom.appendChild(element, imgEl);
goog.dom.appendChild(element, textEl)
}
};
mf.ui.DataField.prototype._recalculateView = function() {
var needFly = this.getParent() && this.getParent().flyWeightPattern;
var element = this._innerDiv || this.getElement();
var leftClick = goog.events.EventType.CLICK;
if(this.leftClickCommand && !this.isZero() || this.leftClickCommand && this.leftClickInfo.trendable) {
goog.dom.classes.add(element, "datafield-pointer", "datafield-link");
this.flagPointerClass = true;
if(needFly) {
mf.delegateListeners.listen(element, leftClick, this.leftClickHandler, false, this)
}else {
this.getHandler().listen(element, leftClick, this.leftClickHandler)
}
}else {
if(this.flagPointerClass) {
goog.dom.classes.remove(element, "datafield-pointer", "datafield-link");
this.flagPointerClass = false
}
if(needFly) {
element.flyweightData = {}
}else {
this.getHandler().unlisten(element, leftClick, this.leftClickHandler)
}
}
};
mf.ui.DataField.prototype.isZero = function() {
if(this.value == "" || this.value == mf.Utils.EMPTY_VALUE) {
return true
}
if(!this.dataType) {
return false
}
var dataType = this.dataType.toUpperCase();
return(dataType == "SIGNED_NUMBER" || dataType == "UNSIGNED_NUMBER") && (this.value === 0 || this.value === "0")
};
mf.ui.DataField.prototype.getRole = function() {
return this._role
};
mf.ui.DataField.prototype.getValue = function() {
return this.value
};
mf.ui.DataField.prototype.setDeviceType = function(value) {
this._device_type = value
};
mf.ui.DataField.prototype.setFieldNameValue = function(value) {
this._field_name_value = value
};
mf.ui.DataField.prototype.getFieldNameValue = function() {
return this._field_name_value
};
mf.ui.DataField.prototype.setTitle = function(title) {
this._innerDiv ? this._innerDiv.title = title : this.getElement().title = title;
this._title = title
};
mf.ui.DataField.prototype.setTitleIfTruncated = function(title) {
var element = this._innerDiv || this.getElement();
if(title && typeof title == "string") {
this._title = title;
mf.delegateListeners.listen(element, goog.events.EventType.MOUSEOVER, this.mouseOverListener, false, this)
}else {
this._title = null
}
};
mf.ui.DataField.prototype.setMaxWidth = function(maxWidth) {
if(this._innerDiv) {
this._innerDiv.style.maxWidth = maxWidth + "px";
this._setPercentFormattedWidth(maxWidth)
}
};
mf.ui.DataField.prototype._setPercentFormattedWidth = function(maxWidth) {
if(this.formatting && this.formatting.toLowerCase() == "long_form_percent" && this.visibleValue) {
var tmpArray = goog.dom.getElementsByClass("b-datafield-centerSpan2", this.visibleValue);
if(tmpArray && tmpArray.length == 1) {
var rightSpan = tmpArray[0];
rightSpan.style.maxWidth = maxWidth - mf.ui.DataField.PERCENT_PART_WIDTH_PX + "px"
}
}
};
mf.ui.DataField.prototype.setWidth = function(width) {
if(this._innerDiv) {
this._innerDiv.style.width = width + "px"
}
};
mf.ui.DataField.prototype.getImg = function(opt_img, value) {
var result = "";
if(opt_img) {
if(opt_img.indexOf(".") == -1) {
result = mf.Utils.getImgByValue(opt_img, value)
}else {
result = opt_img
}
}
return result
};
mf.ui.DataField.prototype.getDeviceType = function() {
return this._device_type
};
mf.ui.DataField.prototype.getOptBreakDownField = function() {
return this._optBreakDownField
};
mf.ui.DataField.prototype.getOptBreakDownFilters = function() {
return this._optBreakDownFilter
};
mf.ui.DataField.prototype.disposeInternal = function() {
goog.base(this, "disposeInternal");
if(this._rightClickManager) {
this._rightClickManager.dispose();
this._rightClickManager = null
}
this._filtersStrategy = null;
this.leftClickCommand = null;
this.value = null;
this.dataType = null;
this.formatting = null;
this._internalFilters = null;
this.leftClickInfo = null;
this.rightClickInfo = null;
this.color = null;
this.visibleValue = null;
this.filterValue = null;
this.img = null;
this._field_name = null;
this._device_type = null;
this._rightClickDomElement = null;
this._innerDiv = null
};
mf.ui.DataField.prototype.setUseOldContainerFilters = function(value) {
this._useOldContainerFilters = value
};
mf.ui.DataField.prototype.getUseOldContainerFilters = function() {
return this._useOldContainerFilters
};
goog.provide("mf.ui.widget.Widget");
goog.require("mf.ui.BaseComponent");
goog.require("mf.ui.DataField");
goog.require("mf.ui.LabelField");
mf.ui.widget.Widget = function(opt_renderer, opt_domHelper) {
goog.base(this, opt_renderer, opt_domHelper)
};
goog.inherits(mf.ui.widget.Widget, mf.ui.BaseComponent);
mf.ui.widget.Widget.prototype._dataFields = null;
mf.ui.widget.Widget.prototype._labelFields = null;
mf.ui.widget.Widget.prototype._role = "widget";
mf.ui.widget.Widget.prototype._savedPreviousParentHelpBox = null;
mf.ui.widget.Widget.prototype.setData = goog.abstractMethod;
mf.ui.widget.Widget.prototype.forEachArray = function(array, f, opt_obj) {
if(array) {
goog.array.forEach(array, f, opt_obj)
}
};
mf.ui.widget.Widget.prototype.exitDocument = function() {
this.forEachArray(this._dataFields, function(dataField) {
if(dataField.isInDocument()) {
dataField.exitDocument()
}
});
this.forEachArray(this._labelFields, function(labelField) {
if(labelField.isInDocument()) {
labelField.exitDocument()
}
});
mf.ui.widget.Widget.superClass_.exitDocument.call(this)
};
mf.ui.widget.Widget.prototype.disposeInternal = function() {
this.disposeDataFields();
this.disposeLabelFields();
mf.ui.widget.Widget.superClass_.disposeInternal.call(this)
};
mf.ui.widget.Widget.prototype.disposeDataFields = function() {
this.forEachArray(this._dataFields, function(dataField) {
dataField.dispose()
});
this._dataFields = null
};
mf.ui.widget.Widget.prototype.getParentOfStickedHelpBox = function(data) {
var result = null;
if(!data) {
data = this._labelFields
}
this.forEachArray(data, function(labelField) {
if(labelField.isHelpState()) {
result = labelField.getFieldName()
}
}, this);
this._savedPreviousParentHelpBox = result;
return result
};
mf.ui.widget.Widget.prototype.createDataField = function(dataFieldData) {
return new mf.ui.DataField(dataFieldData)
};
mf.ui.widget.Widget.prototype.buildDataField = function(element, value, dataType, opt_formatting, opt_color, opt_colorText, opt_leftClickCommand, opt_rightClickCommand, opt_img) {
var dataField = new mf.ui.DataField(value, dataType, opt_formatting, opt_color, opt_colorText, opt_leftClickCommand, opt_rightClickCommand, null, null, null, opt_img);
dataField.decorate(element);
this.addDataField(dataField);
return dataField
};
mf.ui.widget.Widget.prototype.addDataField = function(dataField, actualNumber) {
if(!this._dataFields) {
this._dataFields = []
}
dataField.actualNumber = actualNumber;
this._dataFields.push(dataField);
dataField.setParent(this)
};
mf.ui.widget.Widget.prototype.addLabelField = function(labelField) {
if(!this._labelFields) {
this._labelFields = []
}
this._labelFields.push(labelField);
labelField.setParent(this)
};
mf.ui.widget.Widget.prototype.setHelpState = function(param) {
if(this._labelFields) {
for(var i = 0;i < this._labelFields.length;i++) {
if(param) {
if(!goog.isNull(this._labelFields[i]._helpName) || !goog.isNull(this._labelFields[i]._helpTitle)) {
this._labelFields[i].setAsHelp()
}
}else {
this._labelFields[i].setAsDefault()
}
}
}
if(this._dataFields) {
for(var i = 0;i < this._dataFields.length;i++) {
if(param) {
if(!goog.isNull(this._dataFields[i]._helpName) || !goog.isNull(this._dataFields[i]._helpTitle)) {
this._dataFields[i].setAsHelp()
}
}else {
this._dataFields[i].setAsDefault()
}
}
}
};
mf.ui.widget.Widget.prototype.createLabelField = function(label) {
var labelField = new mf.ui.LabelField(label);
return labelField
};
mf.ui.widget.Widget.prototype.disposeLabelFields = function() {
this.forEachArray(this._labelFields, function(labelField) {
labelField.dispose()
});
this._labelFields = null
};
mf.ui.widget.Widget.prototype.getRole = function() {
return this._role
};
mf.ui.widget.Widget.prototype.hasHelp = function(helpId) {
var component = this.getComponent();
var name = component ? component.getFieldNameForHelp() : null;
if(!name) {
return false
}
var device_type = component.getDeviceType();
var hasHelp = mf.core.getInstance().getHelpDescrProxy().hasHelpForElement(name, helpId, device_type);
return hasHelp
};
mf.ui.widget.Widget.prototype._getHelpData = function() {
var result = {helpName:this.getComponent().getFieldNameForHelp(), deviceType:this.getComponent().getDeviceType()};
return result
};
mf.ui.widget.Widget.prototype.getComponent = function() {
var component = mf.Utils.getParentByRole(this, "component");
return component
};
mf.ui.widget.Widget.prototype.getHeight = function() {
return this.getElement().offsetHeight
};
goog.provide("mf.ui.widget.SquishedHistogramWidget");
goog.require("mf.ui.widget.Widget");
goog.require("mf.ui.widget.SquishedHistogramWidgetRenderer");
mf.ui.widget.SquishedHistogramWidget = function(opt_renderer, opt_domHelper) {
goog.base(this, opt_renderer || mf.ui.widget.SquishedHistogramWidgetRenderer.getInstance(), opt_domHelper)
};
goog.inherits(mf.ui.widget.SquishedHistogramWidget, mf.ui.widget.Widget);
mf.ui.widget.SquishedHistogramWidget.prototype.realColor = null;
mf.ui.widget.SquishedHistogramWidget.prototype.setData = function(data) {
var container = mf.Utils.getParentByRole(this, "container");
var onPerformancePage = false;
if(goog.isDefAndNotNull(container)) {
onPerformancePage = container.getOptionalStyle(mf.ui.Container.Constants.Style.PERFORMANCE_PAGE)
}
this.disposeDataFields();
if(data && data.data) {
var buckets = data.data.length;
var cellWidth = parseInt(100 / (buckets + 1), 10);
var halfCellWidth = cellWidth / 2 + "%";
cellWidth = cellWidth + "%";
var minwidth = buckets * 15
}
this.getRenderer().clearElement(this, minwidth, onPerformancePage);
if(data && data.data) {
this._setValueData(data, cellWidth, halfCellWidth)
}
if(data.chart_prop) {
for(var r = 0;r < data.chart_prop.legends.length;r++) {
var legendText = data.chart_prop.legends[r];
if(mf.core && data.chart_prop.formatting) {
legendText = mf.core.getInstance().getDataTypeConverter().convert("", data.chart_prop.formatting, legendText)
}
this.getRenderer().createCellEl(this, this._trRange, cellWidth, legendText)
}
}
var unit = data.unit_of_measurement;
if(unit) {
this.getRenderer().createUnit(this, unit, halfCellWidth)
}
};
mf.ui.widget.SquishedHistogramWidget.prototype._setValueData = function(data, cellWidth, halfCellWidth) {
var container = mf.Utils.getParentByRole(this, "container");
if(data.chart_prop && !container.getOptionalStyle(mf.ui.Container.Constants.Style.PERFORMANCE_PAGE)) {
this.getRenderer().createCellEl(this, this._trValue, halfCellWidth)
}
var component = mf.Utils.getParentByRole(this, "component");
if(goog.isDefAndNotNull(component)) {
var selectedFieldNumber = component.actualFieldNumber
}
for(var i = 0;i < data.data.length;i++) {
var value = data.data[i].value;
var color = null;
if(mf.core) {
color = mf.core.getInstance().getPageDescrProxy().getColorHEX(data.data[i].color)
}
if(value > 0) {
var dataField = this.createDataField({value:data.data[i].value, dataType:data.data_type, opt_formatting:data.data[i].formatting, opt_color:data.data[i].color, opt_colorText:false, opt_leftClickInfo:data.data[i].left_click, opt_rightClickInfo:data.data[i].right_click, opt_filters:data.data[i].filter, opt_filtersStrategy:null, opt_display:null, opt_img:null});
dataField.setFilterValue(i);
this.addDataField(dataField, i);
var isSelected = goog.isDefAndNotNull(selectedFieldNumber) && selectedFieldNumber === i ? true : false;
dataField.decorate(this.getRenderer().createSquishedCell(this, cellWidth, isSelected))
}else {
this.getRenderer().createEmptySquishedCell(this, cellWidth, color)
}
}
if(data.chart_prop) {
this.getRenderer().createCellEl(this, this._trValue, halfCellWidth)
}
};
mf.ui.widget.SquishedHistogramWidget.prototype._onValueClick = function(e) {
var component = mf.Utils.getParentByRole(this, "component");
for(var i = 0;i < this._dataFields.length;i++) {
var df = this._dataFields[i];
if(df === e.target) {
if(goog.isDefAndNotNull(component.selectedFieldNumber)) {
component.hasOpenedPopup = true
}
component.selectedFieldNumber = i;
component.actualFieldNumber = df.actualNumber;
goog.dom.classes.add(df.element_, "b-squished-cell-selected")
}else {
goog.dom.classes.remove(df.element_, "b-squished-cell-selected")
}
}
};
mf.ui.widget.SquishedHistogramWidget.prototype._onPopupClose = function() {
var component = mf.Utils.getParentByRole(this, "component");
var fieldNum = component.selectedFieldNumber;
if(goog.isDefAndNotNull(fieldNum) && goog.isDefAndNotNull(this._dataFields[fieldNum].element_) && !component.hasOpenedPopup) {
goog.dom.classes.remove(this._dataFields[fieldNum].element_, "b-squished-cell-selected");
component.selectedFieldNumber = null;
component.actualFieldNumber = null
}
component.hasOpenedPopup = false
};
mf.ui.widget.SquishedHistogramWidget.prototype.disposeInternal = function() {
goog.base(this, "disposeInternal");
this._trValue = null;
this._trRange = null;
this._trUnit = null
};
goog.provide("mf.ui.component.SquishedHistogramComponent");
goog.require("mf.ui.component.SingleWidgetComponent");
goog.require("mf.ui.widget.SquishedHistogramWidget");
mf.ui.component.SquishedHistogramComponent = function(componentData) {
mf.ui.component.SingleWidgetComponent.call(this, componentData);
this._widget = new mf.ui.widget.SquishedHistogramWidget
};
goog.inherits(mf.ui.component.SquishedHistogramComponent, mf.ui.component.SingleWidgetComponent);
mf.ui.component.SquishedHistogramComponent.prototype.selectedFieldNumber = null;
mf.ui.component.SquishedHistogramComponent.prototype.actualFieldNumber = null;
mf.ui.component.SquishedHistogramComponent.prototype.hasOpenedPopup = false;
mf.ui.component.SquishedHistogramComponent.prototype.enterDocument = function() {
goog.base(this, "enterDocument");
this.getHandler().listen(this, mf.ui.DataField.Events.LEFT_CLICKED, this._onValueClick);
this.getHandler().listen(this, mf.ui.title.icons.Close.CLOSE_ICON_CLICK, this._onPopupClose, true, this)
};
mf.ui.component.SquishedHistogramComponent.prototype._onPopupClose = function() {
this._widget._onPopupClose()
};
mf.ui.component.SquishedHistogramComponent.prototype._onValueClick = function(e) {
this._widget._onValueClick(e)
};
goog.provide("mf.ui.widget.PercentageBarWidgetRenderer");
mf.ui.widget.PercentageBarWidgetRenderer = function() {
};
goog.addSingletonGetter(mf.ui.widget.PercentageBarWidgetRenderer);
mf.ui.widget.PercentageBarWidgetRenderer.prototype.createDom = function(parent) {
var createDom = goog.dom.createDom;
parent._wrapperEl = createDom("TABLE", "b-percentagebar-table", createDom("TBODY", null, parent._tableRowEl = createDom("TR", "b-percentagebar-tr", parent._cellGraph = createDom("TD", "b-percentagebar-graph-td", parent._valueGraph = createDom("DIV", "b-percentagebar-graph-value")), parent._cellText = createDom("TD", "b-percentagebar-text-td", parent._valueText = createDom("DIV", "b-percentagebar-text-value")))));
parent._valueText.innerHTML = "&nbsp;&nbsp;&nbsp;";
parent._valueGraph.innerHTML = "&nbsp;";
return parent._wrapperEl
};
mf.ui.widget.PercentageBarWidgetRenderer.prototype.setGraphWidth = function(parent, value) {
parent._cellGraph.style.width = value + "px";
parent._valueGraph.style.width = value + "px"
};
mf.ui.widget.PercentageBarWidgetRenderer.prototype.setTextWidth = function(parent, textWidth) {
parent._cellText.style.width = textWidth + "px"
};
mf.ui.widget.PercentageBarWidgetRenderer.prototype.setTextValue = function(parent, textValue) {
parent._valueText.innerHTML = "&nbsp;" + goog.string.htmlEscape(textValue)
};
mf.ui.widget.PercentageBarWidgetRenderer.prototype.setGraphColor = function(parent, color) {
parent._valueGraph.style.background = color
};
mf.ui.widget.PercentageBarWidgetRenderer.prototype.setTextColor = function(parent, color) {
parent._valueText.style.color = color
};
goog.provide("mf.ui.widget.PercentageBarWidget");
goog.require("mf.ui.widget.PercentageBarWidgetRenderer");
goog.require("mf.ui.widget.Widget");
mf.ui.widget.PercentageBarWidget = function() {
goog.base(this, mf.ui.widget.PercentageBarWidgetRenderer.getInstance())
};
goog.inherits(mf.ui.widget.PercentageBarWidget, mf.ui.widget.Widget);
mf.ui.widget.PercentageBarWidget.prototype.value = null;
mf.ui.widget.PercentageBarWidget.prototype.displayText = null;
mf.ui.widget.PercentageBarWidget.TOTAL_COMPONENT_WIDTH = 100;
mf.ui.widget.PercentageBarWidget.DISPLAY_TEXT_WIDTH = 66;
mf.ui.widget.PercentageBarWidget.prototype.calculateRelativeValue = function() {
this.relativeValue = Math.round(Math.min((mf.ui.widget.PercentageBarWidget.TOTAL_COMPONENT_WIDTH - mf.ui.widget.PercentageBarWidget.DISPLAY_TEXT_WIDTH) * (this.value / 100)))
};
mf.ui.widget.PercentageBarWidget.prototype.convertWidthFromPctToPx = function(sizeValue) {
var tableWidth = goog.style.getSize(this._tableRowEl).width;
var convertedValue = Math.round(Math.min(tableWidth * (sizeValue / 100)));
return convertedValue
};
mf.ui.widget.PercentageBarWidget.prototype.showData = function(data) {
if(data && goog.isDefAndNotNull(data.value) && goog.isDefAndNotNull(data.display_text)) {
this.value = data.value;
this.displayText = data.display_text;
this.calculateRelativeValue();
this.setBarWidth();
this.getRenderer().setTextValue(this, this.displayText);
var color = this.getColor(data.color);
this.getRenderer().setTextColor(this, color);
this.getRenderer().setGraphColor(this, color)
}
};
mf.ui.widget.PercentageBarWidget.prototype.setBarWidth = function() {
var graphWidthInPx = this.convertWidthFromPctToPx(this.relativeValue);
this.getRenderer().setGraphWidth(this, graphWidthInPx);
var textWidth = mf.ui.widget.PercentageBarWidget.TOTAL_COMPONENT_WIDTH - this.relativeValue;
var textWidthInPx = this.convertWidthFromPctToPx(textWidth);
this.getRenderer().setTextWidth(this, textWidthInPx)
};
mf.ui.widget.PercentageBarWidget.prototype.getColor = function(colorCode) {
var pd_proxy = mf.core.getInstance().getPageDescrProxy();
var color = null;
if(colorCode) {
color = pd_proxy.getColorHEX(colorCode)
}
return color
};
mf.ui.widget.PercentageBarWidget.prototype.setData = function(data) {
if(goog.isObject(data) && "data" in data) {
data = data.data[0]
}
if(!goog.isObject(data) || !goog.isDefAndNotNull(data.value) || !goog.isDefAndNotNull(data.display_text) || goog.string.isEmpty(data.display_text)) {
throw new Error("Data should be object with mandatory" + ' properties "value" and "display_text"');
}
this.showData(data)
};
goog.provide("mf.ui.widget.PercentBarWidgetRenderer");
mf.ui.widget.PercentBarWidgetRenderer = function() {
};
goog.addSingletonGetter(mf.ui.widget.PercentBarWidgetRenderer);
mf.ui.widget.PercentBarWidgetRenderer.prototype.createDom = function(parent) {
var createDom = goog.dom.createDom;
parent._wrapperEl = createDom("TABLE", "b-progressbar-table", createDom("TBODY", null, parent._tableRowEl = createDom("TR", "b-progressbar-tr", parent._cellGraph = createDom("TD", "b-progressbar-graph-td", createDom("DIV", "b-progressbar-graph-scale", parent._valueGraph = createDom("DIV", "b-progressbar-graph-value"))), parent._cellText = createDom("TD", "b-progressbar-text-td", parent._valueText = createDom("DIV", "b-progressbar-text-value")))));
parent._valueText.innerHTML = "&nbsp;&nbsp;&nbsp;";
parent._valueGraph.innerHTML = "&nbsp;";
return parent._wrapperEl
};
mf.ui.widget.PercentBarWidgetRenderer.prototype.setGraphValue = function(parent, value) {
parent._valueGraph.style.width = value + "%"
};
mf.ui.widget.PercentBarWidgetRenderer.prototype.setTextValue = function(parent, value) {
parent._valueText.innerHTML = "&nbsp;" + goog.string.htmlEscape(value)
};
goog.provide("mf.DataTypeConverter");
goog.require("mf.Utils");
mf.DataTypeConverter = {PATTERN_GROUPING_SEPARATOR:",", LONG_FORM_PERCENT:"long_form_percent", SHORT_FORM_PERCENT:"short_form_percent", convert:function(dataType, _formatting, value) {
var formatting, result;
if(goog.isString(_formatting)) {
formatting = _formatting || mf.DataTypeConverter._getDefaultFormatting(dataType)
}else {
formatting = _formatting && _formatting.formatting || mf.DataTypeConverter._getDefaultFormatting(dataType)
}
formatting = formatting.toLowerCase();
result = mf.DataTypeConverter._formattingRule[formatting](value);
if(goog.isDefAndNotNull(_formatting) && goog.isDefAndNotNull(_formatting.unit)) {
result = this.addUnit(result, _formatting.unit)
}
return result
}, addUnit:function(data, unit) {
var delimiter = "";
if(!goog.string.contains(data, " ")) {
delimiter = " "
}
return data + delimiter + unit
}, isPercentType:function(formatting) {
if(formatting == mf.DataTypeConverter.LONG_FORM_PERCENT || formatting == mf.DataTypeConverter.SHORT_FORM_PERCENT) {
return true
}
return false
}, _getDefaultFormatting:function(dataType) {
dataType = dataType ? dataType.toLowerCase() : null;
switch(dataType) {
case "ip_address":
;
case "mac_address":
;
case "case_sensitive_string":
;
case "case_insensitive_string":
return"string";
case "unsigned_int_8":
;
case "unsigned_int_16":
;
case "unsigned_int_32":
;
case "unsigned_int_64":
;
case "unsigned_number":
return"integer";
case "signed_int_8":
;
case "signed_int_16":
;
case "signed_int_32":
;
case "signed_int_64":
;
case "signed_number":
return"string";
case "bitmask":
return"bitmask";
case "enum":
return"string";
case "percent":
return"percent";
case "prepercent":
return"prepercent";
case "short_form_percent":
return"short_form_percent";
case "long_form_percent":
return"long_form_percent";
case "fixed_size_array":
return"string";
case "time":
return"time";
case "watt":
return"watt";
case "decimal2":
return"decimal2";
default:
return"string"
}
}, _convertBytes:function(value, params) {
var options = {abbreviation:[" bps", " Kbps", " Mbps", " Gbps", " Tbps"]};
$.extend(options, params);
return mf.DataTypeConverter._convertLongNumber(value, options)
}, _convertLongInt:function(value, params) {
var options = {abbreviation:["", " K", " M", " G", " T"]};
$.extend(options, params);
return mf.DataTypeConverter._convertLongNumber(value, options)
}, _convertLongNumber:function(value, params) {
var prefix = "", tmp, rate, options;
if(typeof value == "string") {
tmp = null;
if(!isNaN(parseInt(value, 10))) {
value = parseInt(value, 10)
}else {
if(tmp = value.match(/(.*)\ (.*)/)) {
prefix = tmp[1] + " ";
value = parseInt(tmp[2], 10)
}
}
}
if(typeof value != "number") {
return value
}
rate = 0;
options = {digitsAfterDot:1, additionalRules:null};
$.extend(options, params);
while(value >= 1E3) {
value = value / 1E3;
rate++
}
if(options.additionalRules == "kmg_rate") {
if(value < 10) {
options.digitsAfterDot = 1
}else {
value = parseInt(value, 10)
}
}
if(value != Math.round(value)) {
value = value.toFixed(options.digitsAfterDot)
}
return prefix + value + options.abbreviation[rate]
}, _formattingRule:{string:function(value) {
return typeof value == "string" ? value : value.toString()
}, integer:function(number, _step, _separator) {
var step = _step || 3;
var separator = _separator || mf.DataTypeConverter.PATTERN_GROUPING_SEPARATOR;
var re = new RegExp("\\B(?=(\\d{" + step + "})+(?!\\d))", "g");
var result = number.toString().replace(re, ",");
return result
}, kmg:function(data) {
return mf.DataTypeConverter._convertLongInt(data)
}, kmg_rate:function(data) {
return mf.DataTypeConverter._convertBytes(data, {additionalRules:"kmg_rate"})
}, bitmask:function(data) {
var r = data.replace(/ /g, "").split("OR");
r = r[0] | r[1];
return r.toString()
}, percent:function(data) {
return mf.DataTypeConverter.long_form_percent(data)
}, prepercent:function(data) {
return data + "%"
}, watt:function(data) {
var decPart = parseInt(data / 1E3, 10);
var resultArr = [decPart > 0 ? mf.DataTypeConverter._formattingRule.integer(decPart) : ""];
var fixedPart = data % 1E3;
if(fixedPart > 0) {
var prefixZeros = "";
while((prefixZeros + fixedPart).length < 3) {
prefixZeros += "0"
}
while(fixedPart % 10 === 0) {
fixedPart = fixedPart / 10
}
resultArr.push(prefixZeros + fixedPart)
}
return resultArr.join(".")
}, decimal2:function(data) {
if(data == mf.Utils.EMPTY_VALUE) {
return mf.Utils.EMPTY_VALUE
}
var decPart = parseInt(data / 100, 10);
var resultArr = [decPart != 0 ? mf.DataTypeConverter._formattingRule.integer(decPart) : "0"];
var fixedPart = Math.abs(data % 100);
if(fixedPart > 0) {
var prefixZeros = fixedPart > 9 ? "" : "0";
while(fixedPart % 10 === 0) {
fixedPart = fixedPart / 10
}
resultArr.push(prefixZeros + fixedPart)
}
return resultArr.join(".")
}, short_form_percent:function(data) {
if(data !== "") {
var position1 = 0;
var position2 = data.length == 2 ? 1 : 2;
var value1 = parseInt(data[position1], 10);
var value2 = parseInt(data[position2], 10);
var ratio = value2 === 0 || value1 === 0 ? 0 : value1 / value2 * 100;
return ratio > 0 && ratio < 1 ? "< 1%" : ratio.toFixed() + "%"
}else {
return""
}
}, long_form_percent:function(data) {
var result = "";
if(data !== "") {
if(data.length > 1) {
var position1 = 0;
var position2 = data.length == 2 ? 1 : 2;
var value1 = parseInt(data[position1], 10);
var value2 = parseInt(data[position2], 10);
if(value2 == 0) {
return mf.Utils.EMPTY_VALUE
}
var brackets = "";
if(data.length == 4) {
var formatting1 = data[position1 + 1].toLowerCase();
if(formatting1 == "kmg") {
value1 = mf.DataTypeConverter._convertLongInt(value1, {additionalRules:"kmg_rate"})
}else {
value1 = mf.DataTypeConverter._formattingRule[formatting1](value1)
}
var formatting2 = data[position2 + 1].toLowerCase();
if(formatting2 == "kmg") {
value2 = mf.DataTypeConverter._convertLongInt(value2, {additionalRules:"kmg_rate"})
}else {
value2 = mf.DataTypeConverter._formattingRule[formatting2](value2)
}
brackets = "(" + value1 + "/" + value2 + ")";
if(value2 == 0) {
brackets = ""
}
}else {
brackets = "(" + mf.DataTypeConverter._formattingRule.integer(value1) + "/" + mf.DataTypeConverter._formattingRule.integer(value2) + ")"
}
var shortFormat = mf.DataTypeConverter._formattingRule.short_form_percent(data);
result = shortFormat + " " + brackets
}else {
result = data + "%"
}
return result
}else {
return""
}
}, time:function(data) {
var timeArray = [];
var days = Math.floor(data / (60 * 60 * 24));
if(days > 0) {
timeArray.push(days + "d")
}
var hours = Math.floor(data / (60 * 60)) % 24;
if(hours > 0) {
timeArray.push(hours + "h")
}
var minutes = Math.floor(data / 60) % 60;
if(minutes > 0) {
timeArray.push(minutes + "m")
}
var seconds = data % 60;
if(seconds > 0) {
timeArray.push(seconds + "s")
}
return timeArray.join(":")
}}};
goog.provide("mf.ui.widget.PercentBarWidget");
goog.require("mf.ui.widget.PercentBarWidgetRenderer");
goog.require("mf.ui.widget.Widget");
goog.require("mf.DataTypeConverter");
mf.ui.widget.PercentBarWidget = function() {
goog.base(this, mf.ui.widget.PercentBarWidgetRenderer.getInstance())
};
goog.inherits(mf.ui.widget.PercentBarWidget, mf.ui.widget.Widget);
mf.ui.widget.PercentBarWidget.prototype.value = null;
mf.ui.widget.PercentBarWidget.prototype.totalValue = null;
mf.ui.widget.PercentBarWidget.prototype.calculateRelativeValue = function() {
this.relativeValue = Math.round(Math.min(this.value * 100 / this.totalValue, 100))
};
mf.ui.widget.PercentBarWidget.prototype.showData = function(data) {
if(data && goog.isDefAndNotNull(data.value) && goog.isDefAndNotNull(data.total_value)) {
this.value = parseInt(data.value, 10);
this.totalValue = parseInt(data.total_value, 10);
if(!isNaN(this.value) && !isNaN(this.totalValue)) {
this.calculateRelativeValue();
this.getRenderer().setGraphValue(this, this.relativeValue);
this.formattingValue = goog.isDefAndNotNull(data.data_type) && goog.isDefAndNotNull(data.formatting) ? mf.DataTypeConverter.convert(data.data_type, data.formatting, this.value) : this.value;
this.getRenderer().setTextValue(this, this.formattingValue)
}
}
};
mf.ui.widget.PercentBarWidget.prototype.setData = function(data) {
if(goog.isObject(data) && "data" in data) {
data = data.data
}
if(!goog.isObject(data) || !goog.isDefAndNotNull(data.value) || !goog.isDefAndNotNull(data.total_value)) {
throw new Error("Value or value.data for the greenbar should be object with mandatory" + ' properties "value" and "total_value"');
}
this.showData(data)
};
goog.provide("mf.ui.component.PercentBarComponent");
goog.require("mf.ui.component.SingleWidgetComponent");
goog.require("mf.ui.widget.PercentBarWidget");
goog.require("mf.ui.widget.PercentageBarWidget");
mf.ui.component.PercentBarComponent = function(componentData) {
mf.ui.component.SingleWidgetComponent.call(this, componentData);
var barType = this.getType();
switch(barType) {
case "percentage_bar":
this._widget = new mf.ui.widget.PercentageBarWidget;
break;
default:
this._widget = new mf.ui.widget.PercentBarWidget
}
};
goog.inherits(mf.ui.component.PercentBarComponent, mf.ui.component.SingleWidgetComponent);
mf.ui.component.PercentBarComponent.prototype.processResize = function() {
goog.base(this, "processResize");
if(this._widget && goog.isFunction(this._widget.setBarWidth)) {
this._widget.setBarWidth()
}
};
goog.provide("mf.ui.ContainerRenderer");
goog.require("mf.Utils");
goog.require("mf.ui.page.PageCommonDashBoard");
mf.ui.ContainerRenderer = function() {
};
goog.addSingletonGetter(mf.ui.ContainerRenderer);
mf.ui.ContainerRenderer.prototype.createDom = function(parent) {
var bodyElemClass = "b-container-content";
var wrapperElemClass = "b-container";
if(parent.getOptionalStyle(mf.ui.Container.Constants.Style.HIDE_HEADER) || parent.getOptionalStyle(mf.ui.Container.Constants.Style.NO_HEADER_NO_BORDER) || parent.getOptionalStyle(mf.ui.Container.Constants.Style.COMPONENT_ALIGN_VERTICAL_CENTER)) {
bodyElemClass += " b-container-content-no-header";
wrapperElemClass = "b-container-no-header"
}
if(parent.getOptionalStyle(mf.ui.Container.Constants.Style.NO_BORDER)) {
wrapperElemClass = "b-container-no-border"
}
if(parent.getOptionalStyle(mf.ui.Container.Constants.Style.HEADER_TITLE_NO_DOTTED_LINE)) {
bodyElemClass += " b-container-header-title-no-dotted-line"
}
var dom = parent.getDomHelper();
var element = dom.createDom("div", "b-container-wrapper", parent._wrapperEl = dom.createDom("div", {"class":wrapperElemClass, flyweightData:"container: " + parent.getId(), flyweightTrap:"eventGroup: " + mf.ui.page.PageCommonDashBoard.events.CHANGE_SHOW_STATE}, parent._bodyEl = dom.createDom("div", bodyElemClass)));
mf.Utils.setAttributesForSelenium(element, parent.getRole(), parent.getName());
return element
};
mf.ui.ContainerRenderer.prototype.setStyle = function(parent, attributes) {
var node = parent.getElement();
for(var key in attributes) {
node.style[key] = attributes[key]
}
};
goog.provide("mf.commands.Command");
goog.require("mf.Utils");
goog.require("mf.ui.Positioning");
mf.commands.Command = function(commandInfo) {
this._commandInfo = commandInfo;
this.targetId = commandInfo.targetID
};
mf.commands.Command.OFFSET_BETWEEN_POPUP_AND_PARENT = -3;
mf.commands.Command.selfTergetId = "_this";
mf.commands.Command.prototype.commandType = "Unknown";
mf.commands.Command.prototype._commandInfo = null;
mf.commands.Command.prototype.targetId = null;
mf.commands.Command.prototype.execute = function(eventElement) {
};
mf.commands.Command.prototype.saveContainerTitleToPage = function(eventElement, container, keysFromTable) {
if(keysFromTable) {
var fieldNameValue = this.getNameField(eventElement);
var subTitle = mf.ui.table.ConvertNamesFieldToTitle(keysFromTable, fieldNameValue)
}else {
var text = "";
if(eventElement.formatting && goog.isDefAndNotNull(eventElement.formatting.label)) {
text = eventElement.formatting.label
}
var subTitle = "From " + text + " " + eventElement.value
}
subTitle = goog.isFunction(eventElement.getSubTitle) ? eventElement.getSubTitle() : subTitle;
var data = {"container":container, "text":subTitle};
mf.core.getInstance().getDataStorage().setData("containers", data)
};
mf.commands.Command.prototype.getCommandType = function() {
return this.commandType
};
mf.commands.Command.prototype.getComponentName = function(obj) {
var parent = obj.getParent();
while(parent) {
if(parent.getRole && parent.getRole() == "component") {
return parent.getName()
}
parent = parent.getParent()
}
return null
};
mf.commands.Command.prototype.getComponentByName = function(obj, componentName) {
if(componentName == mf.commands.Command.selfTergetId) {
return mf.Utils.getParentByRole(obj, "component")
}
return mf.Utils.getComponentByName(componentName)
};
mf.commands.Command.prototype.getContainerByName = function(obj, containerName) {
if(containerName == mf.commands.Command.selfTergetId) {
return mf.Utils.getParentByRole(obj, "container")
}
return mf.Utils.getContainerByName(containerName)
};
mf.commands.Command.prototype.getContainerByGroupId = function(groupId) {
return mf.Utils.getContainerByGroupId(groupId)
};
mf.commands.Command.prototype.openPopupWindow = function(popupElem, eventElem, modal, popupContainer) {
popupElem.css("display", "");
popupElem.css("position", "absolute");
var centerScreen = this._commandInfo.centerScreen;
popupContainer.isCentered = goog.isDefAndNotNull(centerScreen) ? centerScreen : false;
if(eventElem.childPopupCoord && eventElem.childPopupCoord.top && eventElem.childPopupCoord.left && mf.Utils.opensTabsPopup(eventElem)) {
mf.ui.Positioning.setTopLeftCoordinates(popupContainer, eventElem.childPopupCoord.top, eventElem.childPopupCoord.left)
}else {
mf.ui.Positioning.locatePopupContainer(popupContainer, eventElem.getElement(), eventElem)
}
$.blockUI({message:"", css:""});
popupElem.addClass("g-shadow");
popupElem.css("z-index", "1004");
if(modal) {
var self = this;
$(".blockOverlay").click(function() {
self.blink(popupElem[0])
})
}
};
mf.commands.Command.prototype.blink = function(popupElem) {
var el = goog.dom.getFirstElementChild(popupElem);
goog.style.setStyle(el, "border", "1px solid #000000");
setTimeout(function() {
goog.style.setStyle(el, "border-color", "#D1DAE5 #BCCDE1 #BCCDE1 #D1DAE5")
}, 100)
};
mf.commands.Command.prototype.closePopupWindow = function(popupObj) {
if(popupObj && goog.isFunction(popupObj.closePopup)) {
popupObj.closePopup()
}else {
$.unblockUI();
return false
}
};
mf.commands.Command.prototype.useDatasrc = function() {
return typeof this._commandInfo.use_datasrc !== "undefined" && (this._commandInfo.use_datasrc === true || this._commandInfo.use_datasrc == "true")
};
mf.commands.Command.prototype.isSelfTarget = function() {
return this.targetId == mf.commands.Command.selfTergetId
};
mf.commands.Command.prototype._useParentFilter = function() {
return!this._commandInfo.not_use_parent_filter
};
mf.commands.Command.prototype.getDrillDownFilters = function(eventElement) {
var filter = new mf.ChainFilter;
if(mf.Utils.checkElementHasComponentNameField(eventElement)) {
filter = this.getNamedFieldFilter(eventElement);
if(goog.isFunc(eventElement.getInternalFilters)) {
filter = mf.ChainFilter.concatChains(filter, eventElement.getInternalFilters())
}
return filter
}
if(eventElement.getFilterForRequest) {
filter = eventElement.getFilterForRequest(this.commandType, this.isSelfTarget(), this.useDatasrc(), this._useParentFilter())
}
return filter
};
mf.commands.Command.prototype.getNamedFieldFilter = function(eventElement) {
var filter = new mf.ChainFilter;
var filterObj = new mf.FilterStorage({name:eventElement.getFieldName(), value:eventElement.getValue(), operator:"and"});
filter.addFilter(filterObj);
return filter
};
mf.commands.Command.prototype.getNameField = function(eventElement) {
if(eventElement.getNameField) {
return eventElement.getNameField()
}
};
mf.commands.Command.prototype.getMemberId = function(eventElement) {
var memberId = null;
if(goog.isFunction(eventElement.getMemberId)) {
memberId = {instance:eventElement.getMemberId()}
}
return memberId
};
goog.provide("mf.commands.OpenPopupCommand");
goog.require("mf.commands.Command");
goog.require("goog.events.Event");
mf.commands.OpenPopupCommand = function(commandInfo, guiFactory) {
goog.base(this, commandInfo);
this.commandType = "openPopup";
this._guiFactory = guiFactory;
var openPopupWithBreakdown = commandInfo.no_request;
if(mf.Utils.existsAndIsTrue(openPopupWithBreakdown)) {
this._commandInfo.no_request = openPopupWithBreakdown
}
};
goog.inherits(mf.commands.OpenPopupCommand, mf.commands.Command);
mf.commands.OpenPopupCommand.Events = {CREATE:"create-openPopup", CLOSE_ALL_POPUPS:"close-all-popups"};
mf.commands.OpenPopupCommand.prototype._guiFactory = null;
mf.commands.OpenPopupCommand.prototype.execute = function(eventElement, opt_requestForAQS, optionalPopupPageName, openTabsPopup, opt_popupContainerIndex) {
goog.base(this, "execute", arguments);
mf.core.getInstance().loadExtraJS(this.executeAfterLoad, this, eventElement, opt_requestForAQS, optionalPopupPageName, openTabsPopup, opt_popupContainerIndex)
};
mf.commands.OpenPopupCommand.prototype.executeAfterLoad = function(eventElement, opt_requestForAQS, optionalPopupPageName, openTabsPopup, opt_popupContainerIndex) {
var container = mf.Utils.getParentByRole(eventElement, "container");
if(container && !container.isPopup()) {
var page = mf.Utils.getCore().getPage();
page.dispatchEvent(mf.commands.OpenPopupCommand.Events.CLOSE_ALL_POPUPS)
}
var drillDownFilters;
try {
drillDownFilters = opt_requestForAQS && opt_requestForAQS[0].useAQSFilter ? opt_requestForAQS[0].filter : this.getDrillDownFilters(eventElement);
mf.core.getInstance().getFilterManager().setFilter(drillDownFilters, mf.commands.OpenTabsPopupCommand.constants.TABS_POPUP_NAME + opt_popupContainerIndex)
}catch(err) {
if(mf.Utils.opensTabsPopup(eventElement)) {
drillDownFilters = mf.core.getInstance().getFilterManager().getFilters(mf.commands.OpenTabsPopupCommand.constants.TABS_POPUP_NAME + opt_popupContainerIndex);
if(!drillDownFilters && opt_requestForAQS && opt_requestForAQS[0] && opt_requestForAQS[0].filter) {
drillDownFilters = opt_requestForAQS[0].filter
}
}
}
var parentElementComponent = eventElement instanceof mf.ui.component.Component ? eventElement : mf.Utils.getParentByRole(eventElement, "component");
var showParentComponent = this._commandInfo.showParentComponent;
showParentComponent = goog.isDefAndNotNull(showParentComponent) ? showParentComponent : false;
var popupContainer = this._guiFactory.createPopup(this.targetId, drillDownFilters, parentElementComponent, showParentComponent, optionalPopupPageName, openTabsPopup, opt_popupContainerIndex);
var view = popupContainer.getElement();
popupContainer.targetName = this.targetId;
var parentalContainer = mf.Utils.getParentByRole(eventElement, "container") || eventElement.parentCont;
if(!parentalContainer) {
var pageName = mf.Utils.getCore().getPage().getName();
var temporaryParentalContainer = mf.Utils.getPageDescrProxy().getContainersInfoInPage(pageName);
parentalContainer = mf.Utils.getContainerByName(temporaryParentalContainer[0])
}
if(parentalContainer) {
parentalContainer.setPopupObj(popupContainer)
}
popupContainer.getElement().logicalParentDOM = parentalContainer.getElement();
var parentalComponent = mf.Utils.getParentByRole(eventElement, "component");
if(goog.isDefAndNotNull(parentalComponent)) {
popupContainer.setParentalComponentName(parentalComponent.getName())
}
if(opt_requestForAQS && !optionalPopupPageName) {
popupContainer.setInternalRequestForAqs(opt_requestForAQS)
}
var modal = goog.isDefAndNotNull(this._commandInfo.modal) ? this._commandInfo.modal : false;
popupContainer.setModality(modal);
this.openPopupWindow($(view), eventElement, modal, popupContainer);
var eventObj = new goog.events.Event(mf.commands.OpenPopupCommand.Events.CREATE, popupContainer);
eventObj._eventElement = eventElement;
popupContainer.dispatchEvent(eventObj);
eventElement.dispatchEvent(mf.ui.component.Component.Event.COMPONENT_CREATE);
var update_history = true;
update_history = popupContainer.containerData.details && popupContainer.containerData.details.update_history ? eval(popupContainer.containerData.details.update_history) : update_history;
if(update_history) {
mf.core.getInstance().getHistoryHelper().modifyFlagIsActionOnPage()
}
if(mf.Utils.existsAndIsTrue(this._commandInfo.no_request)) {
popupContainer.setInternalRequestForAqs([])
}
var requestData = popupContainer.getDataForRequest();
if(parentElementComponent && parentElementComponent._details && parentElementComponent._details.popup_use_parent_title && popupContainer._id == "custom_chart_popup") {
for(var _i = 0;_i < requestData.length;_i++) {
requestData[_i].cont_title_override = true
}
}
if(popupContainer._showsListTab) {
for(var _i = 0;_i < requestData.length;_i++) {
requestData[_i].filter.filter_list = goog.cloneObject(popupContainer._internalFilters.filter_list);
for(var _j = 0;_j < requestData[_i].filter.filter_list.length;_j++) {
if(requestData[_i].filter.filter_list[_j] && requestData[_i].filter.filter_list[_j].apply_filter_to_containers) {
requestData[_i].filter.filter_list.splice(_j, 1);
_j--
}
}
}
}
if(this._commandInfo && this._commandInfo.remove_page_filter) {
for(var _i = 0;_i < requestData.length;_i++) {
for(var _j = 0;_j < requestData[_i].filter.filter_list.length;_j++) {
if(requestData[_i].filter.filter_list[_j] && requestData[_i].filter.filter_list[_j].apply_filter_to_containers) {
requestData[_i].filter.filter_list.splice(_j, 1);
_j--
}
}
}
}
eventElement.childPopup = popupContainer;
var popupLocation = goog.style.getClientPosition(popupContainer.getElement());
if(popupLocation && popupLocation.x && popupLocation.y && !eventElement.childPopupCoord) {
eventElement.childPopupCoord = {"top":popupLocation.y, "left":popupLocation.x}
}
if(!(eventElement instanceof mf.ui.component.Component) && !eventElement.parentComp) {
eventElement.parentComp = parentElementComponent;
eventElement.parentCont = container
}
popupContainer.parentElement = jQuery.extend({}, eventElement);
if(goog.array.isEmpty(requestData)) {
return
}
var self = this;
var useLocalData = goog.isDefAndNotNull(this._commandInfo.useLocalData) ? this._commandInfo.useLocalData : false;
if(!useLocalData) {
mf.core.getInstance().getAQSProxy().getDataForComponents(requestData, function(status, result) {
if(!popupContainer.isDisposed()) {
if(status) {
popupContainer.setData(result);
self._updateParentComponent(parentElementComponent)
}else {
popupContainer.showErrorFailedAQSResponse(result)
}
}
})
}else {
var result = [{name:requestData[0].name, type:requestData[0].type, filter:requestData[0].filter, data:this._commandInfo.componentData}];
popupContainer.setData(result);
this._updateParentComponent(parentElementComponent)
}
};
mf.commands.OpenPopupCommand.prototype._updateParentComponent = function(parentElementComponent) {
if(parentElementComponent) {
var details = parentElementComponent.getDetails();
if(details) {
var shouldUpdate = mf.Utils.getPathValue("update_on_popup", details);
if(mf.Utils.existsAndIsTrue(shouldUpdate)) {
var parentFilters = mf.Utils.getParentByRole(parentElementComponent, "container").getFilterForRequest();
parentElementComponent.update(parentFilters)
}
}
}
};
goog.provide("mf.commands.OpenTabsPopupCommand");
goog.require("goog.dom.classes");
goog.require("mf.commands.OpenPopupCommand");
mf.commands.OpenTabsPopupCommand = function(commandInfo, guiFactory) {
goog.base(this, commandInfo, guiFactory);
this.guiFactory = guiFactory;
this.commandType = "openTabsPopup"
};
goog.inherits(mf.commands.OpenTabsPopupCommand, mf.commands.OpenPopupCommand);
mf.commands.OpenTabsPopupCommand.constants = {TREND_PAGE:"Trend_page", BREAK_DOWN_PAGE:"comp_usage_breakdown", ADDITION_TO_PAGE_NAME:"_addition_to_page_name", TAB_COMPONENT_NAME:"comp_custom_popup_tabs", LINK_COMPONENT_NAME:"comp_go_to_listing", TABS_POPUP_INDEX:"tabs_popup_index", TABS_POPUP_NAME:"tabs_popup", GO_TO_COMMAND:"goto"};
mf.commands.OpenTabsPopupCommand.prototype.tabsComponentInfo = {"spike":true, "component_title":"", "containers":[], "data":[], "data_type":"", "event":{"left_click":{"ability":true, "event_type":"replaceContainer", "source_id":"", "target_id":"2"}}, "name":"comp_custom_popup_tabs", "result":"SUCCESS", "type":"tabs"};
mf.commands.OpenTabsPopupCommand.prototype.execute = function(eventElement, opt_popupContainerIndex) {
mf.core.getInstance().loadExtraJS(this.executeAfterLoad, this, eventElement, opt_popupContainerIndex)
};
mf.commands.OpenTabsPopupCommand.prototype.executeAfterLoad = function(eventElement, opt_popupContainerIndex) {
var tabComponentName = mf.commands.OpenTabsPopupCommand.constants.TAB_COMPONENT_NAME;
var linkComponentName = mf.commands.OpenTabsPopupCommand.constants.LINK_COMPONENT_NAME;
var breakDownPageName = mf.commands.OpenTabsPopupCommand.constants.BREAK_DOWN_PAGE;
var comInfo = this._commandInfo;
var trendable = comInfo.trendable ? true : false;
var distributable = comInfo.distributable && comInfo.distributable.ability ? true : false;
var containsPopup = comInfo.event_type == mf.commands.Commands.OPEN_POPUP ? true : false;
var containsOpenPage = comInfo.event_type == mf.commands.Commands.OPEN_PAGE ? true : false;
var containsBreakDown = comInfo.event_type == mf.commands.Commands.OPEN_BREAK_DOWN_POPUP ? true : false;
var optionalPopupPageName = null;
var openBreakDownPage = false;
var openDistributionPage = false;
var clickInfo = {"ability":true, "distributable":comInfo.distributable, "trendable":comInfo.trendable, "use_key_row":comInfo.use_key_row};
var menuItemManager;
var target = comInfo.target_id;
if(target && target.substring(0, target.length - 1) == "Distribution_page") {
var target_num = parseInt(target.charAt(target.length - 1), 10);
menuItemManager = new mf.ui.menu.DistributionMenuItemManager(clickInfo.distributable.dist_by[target_num].display_name, clickInfo.distributable.dist_by[target_num].device_type, clickInfo);
openDistributionPage = true
}else {
if(trendable) {
menuItemManager = new mf.ui.menu.TrendMenuItemManager(clickInfo)
}else {
menuItemManager = new mf.ui.menu.DistributionMenuItemManager(clickInfo.distributable.dist_by[0].display_name, clickInfo.distributable.dist_by[0].device_type, clickInfo);
openDistributionPage = true
}
}
menuItemManager.setParent(eventElement);
if((containsPopup || containsOpenPage) && comInfo.target_id == comInfo.targetID) {
optionalPopupPageName = comInfo.target_id;
if(containsOpenPage) {
optionalPopupPageName += mf.commands.OpenTabsPopupCommand.constants.ADDITION_TO_PAGE_NAME
}
}
if(comInfo.target_id == comInfo.targetID && comInfo.target_id == breakDownPageName) {
openBreakDownPage = true
}
opt_popupContainerIndex = goog.isDefAndNotNull(opt_popupContainerIndex) ? opt_popupContainerIndex : mf.Utils.getNewTabsPopupIndex();
menuItemManager.execute(optionalPopupPageName, eventElement, openBreakDownPage, opt_popupContainerIndex, openDistributionPage);
var popupCont = eventElement.childPopup;
popupCont.setConatinerIndex(opt_popupContainerIndex);
if(popupCont) {
var popupComponents = popupCont.getContainerComponents();
var popupComponentsCount = popupCont.getComponentCount();
var size = goog.style.getSize(popupCont.getElement());
var lastKey = null;
var counter = 1;
for(var key in popupComponents) {
popupCont.setComponentWidth(popupComponents[key].getElement(), size.width);
if(key == tabComponentName) {
continue
}
if(key == linkComponentName) {
break
}
goog.dom.classes.add(popupComponents[key].getElement(), "b-tabsBar2-body");
if(counter == popupComponentsCount - 2) {
lastKey = key;
break
}
counter++
}
if(lastKey) {
goog.dom.classes.add(popupComponents[lastKey].getElement(), "b-tabsBar2-bottom")
}
var tabsComponent = popupComponents[tabComponentName];
goog.dom.classes.add(tabsComponent.getElement(), "b-tabsBar2");
this.prepareTabsData(tabsComponent, comInfo, trendable, distributable, target_num, containsPopup || containsOpenPage, containsBreakDown);
var self = this;
setTimeout(function() {
tabsComponent.setData(self.tabsComponentInfo)
}, 0);
var openPageLinkComp = popupComponents[linkComponentName];
if((containsOpenPage || mf.Utils.existsAndIsTrue(comInfo["go_to_command"])) && !(parseInt(eventElement.getValue(), 10) == 0)) {
popupCont.setLinkComponentData(comInfo)
}else {
goog.style.setStyle(openPageLinkComp.getElement(), {"display":"none"})
}
var popupSize = goog.style.getSize(popupCont.getElement());
if(popupSize && popupSize.height && popupComponentsCount > 2 && (containsPopup || containsOpenPage)) {
var compCountExceptTabAndLink = popupComponentsCount - 2;
var margins = 10 * compCountExceptTabAndLink;
var popupHeight = popupSize.height;
var tabCompAndLinkCompEl = [tabsComponent.getElement(), openPageLinkComp.getElement()];
var popupTitleBar = popupCont._getTitleBar();
if(popupTitleBar) {
tabCompAndLinkCompEl.push(popupTitleBar.getElement())
}
var availableHeight = popupHeight - mf.Utils.getRealHeightOfElements(tabCompAndLinkCompEl) - margins;
for(var key in popupComponents) {
if(key == tabComponentName || key == linkComponentName) {
continue
}
goog.style.setHeight(popupComponents[key].getElement(), availableHeight / compCountExceptTabAndLink)
}
}
}
if(openBreakDownPage) {
var centerComponent;
for(var key in popupCont.components) {
if(key != tabComponentName && key != linkComponentName) {
centerComponent = popupCont.components[key];
break
}
}
delete popupCont.components[centerComponent.getName()];
this.createBreakDown(eventElement, centerComponent, popupCont)
}
};
mf.commands.OpenTabsPopupCommand.prototype.prepareTabsData = function(tabsComponent, comInfo, trendable, distributable, target_num, containsListTab, containsBreakDown) {
var tabs = [];
var containsExtraTab = containsBreakDown || containsListTab;
this.tabsComponentInfo.containers = [];
if(containsBreakDown) {
tabs.push(tabsComponent.createSingleTabData("Breakdown", "fw_breakdown"));
this.tabsComponentInfo.containers.push(mf.commands.OpenTabsPopupCommand.constants.BREAK_DOWN_PAGE)
}
if(containsListTab) {
tabs.push(tabsComponent.createSingleTabData("List", "fw_list"));
this.tabsComponentInfo.containers.push(comInfo.targetID)
}
if(trendable) {
tabs.push(tabsComponent.createSingleTabData("Trend", "fw_trend"));
this.tabsComponentInfo.containers.push("Trend_page")
}
if(distributable) {
var distData = comInfo.distributable.dist_by;
for(var i = 0;i < distData.length;i++) {
tabs.push(tabsComponent.createSingleTabData("Breakdown by " + distData[i].display_name, "fw_" + distData[i].display_name));
this.tabsComponentInfo.containers.push("Distribution_page" + i)
}
}
if(tabs[0]) {
var selectedIndex = 0;
if(goog.isDefAndNotNull(target_num)) {
var offset = trendable || containsExtraTab ? 1 : 0;
offset = trendable && containsExtraTab ? 2 : offset;
selectedIndex = target_num + offset
}else {
if(containsExtraTab && comInfo.target_id == mf.commands.OpenTabsPopupCommand.constants.TREND_PAGE) {
selectedIndex = 1
}
}
tabs[selectedIndex]["selected"] = true
}
this.tabsComponentInfo.data = tabs
};
mf.commands.OpenTabsPopupCommand.prototype.createBreakDown = function(eventElement, parentComponent, parentContainer) {
var device_type;
var field_name;
var key_field;
var value;
var component = mf.Utils.getParentByRole(eventElement, "component");
if(component) {
component.container.forceRefresh()
}else {
component = eventElement.parentComp
}
var cell = eventElement && eventElement.parentCell ? eventElement.parentCell : mf.Utils.getParentByRole(eventElement, "cell");
if(cell) {
device_type = cell.getDeviceType();
field_name = goog.isFunction(cell.getFieldName) ? cell.getFieldName() : null;
key_field = cell.getKeyFieldValue()
}else {
device_type = component.getDeviceType(eventElement);
field_name = component.getFieldName(eventElement);
key_field = ""
}
value = eventElement.getValue();
var show_breakdown = this._commandInfo.show_breakdown;
var breakDownPopUp = this.guiFactory.createBreakDownPopup();
breakDownPopUp.setParent(eventElement);
breakDownPopUp.createDom();
var elementPosition = new goog.positioning.ViewportClientPosition(0, 0);
breakDownPopUp.parentCont = parentContainer;
breakDownPopUp.parentComp = parentComponent;
breakDownPopUp.setData(device_type, field_name, key_field, value, elementPosition, show_breakdown);
breakDownPopUp.setVisible(true, parentComponent);
breakDownPopUp.getElement().style.visibility = "hidden";
breakDownPopUp.isInPopup();
goog.dom.classes.add(breakDownPopUp.getElement(), "in-popup-breakdown");
goog.dom.classes.remove(breakDownPopUp.getElement(), "g-shadow");
var centerCompEl = parentComponent.getElement();
centerCompEl.appendChild(breakDownPopUp.getElement());
var parentSize = goog.style.getSize(centerCompEl);
var style = {"width":parentSize.width + "px", "min-width":parentSize.width + "px", "max-width":parentSize.width + "px"};
goog.style.setStyle(breakDownPopUp.getElement(), style);
goog.style.setStyle(breakDownPopUp.content, style)
};
goog.provide("mf.ui.LayoutContainerRenderer");
mf.ui.LayoutContainerRenderer = function() {
};
goog.addSingletonGetter(mf.ui.LayoutContainerRenderer);
mf.ui.LayoutContainerRenderer.prototype.createDom = function(parent) {
parent.element_ = parent._table = goog.dom.createDom("TABLE", {"cellPadding":"0", "cellSpacing":"0", "class":"content-table", "border":"0"}, parent._tbody = goog.dom.createDom("TBODY", null));
return parent.element_
};
mf.ui.LayoutContainerRenderer.prototype.cleanTable = function(parent) {
goog.dom.removeChildren(parent._tbody)
};
mf.ui.LayoutContainerRenderer.prototype.createTitleRow = function(parent, title, colspan) {
var newRow, newCell;
newRow = goog.dom.createDom("TR", null, newCell = goog.dom.createDom("TD", {colspan:colspan}));
title.render(newCell);
var titleEl = title.getElement();
goog.dom.classes.add(titleEl, "b-mfComponent-title-top-for-row");
goog.dom.classes.add(titleEl, "b-mfComponent");
goog.dom.appendChild(parent._tbody, newRow)
};
mf.ui.LayoutContainerRenderer.prototype.createRow = function(parent, isTitleRow) {
var classList = isTitleRow ? "b-mfComponent-body-for-container-with-grouped-title" : "";
var newRow = goog.dom.createDom("TR", classList);
return newRow
};
mf.ui.LayoutContainerRenderer.prototype.createRowForMinimizedContainer = function(parent) {
var newRow = goog.dom.createDom("TR", "");
return newRow
};
mf.ui.LayoutContainerRenderer.prototype.createAndAppendCell = function(parent, tr, cellFromGrid, columnsCount, isPage) {
var classCell = isPage ? "page-layout-cell" : "layout-cell";
var td = goog.dom.createDom("TD", classCell);
goog.dom.appendChild(tr, td);
if(cellFromGrid.width) {
td.style.width = cellFromGrid.width + cellFromGrid.widthMetric
}
if(cellFromGrid.height) {
td.style.height = cellFromGrid.height + cellFromGrid.heightMetric
}
if(cellFromGrid.rowspan > 1 && columnsCount > 1) {
td.rowSpan = cellFromGrid.rowspan
}
if(cellFromGrid.colspan > 1) {
td.colSpan = cellFromGrid.colspan
}
return td
};
mf.ui.LayoutContainerRenderer.prototype.appendRowToTable = function(parent, tr) {
goog.dom.appendChild(parent._tbody, tr)
};
goog.provide("mf.ui.LayoutElementGrid");
mf.ui.LayoutElementGrid = function() {
this._name = "";
this.width = 0;
this.widthMetric = "%";
this.height = null;
this.heightMetric = "%";
this.verticalResized = true;
this.horizontalResized = true;
this.showState = mf.constants.showStates.NORMAL;
this.rowspan = 1;
this.colspan = 1;
this.isActive = true;
this.isDraw = false;
this.orderNumber = null
};
mf.ui.LayoutElementGrid.prototype.setWidth = function(width, widthMetric) {
this.width = width ? parseInt(width, 10) : this.width;
if(widthMetric === "pct" || typeof widthMetric === "undefined") {
this.widthMetric = "%";
this.horizontalResized = true
}else {
this.widthMetric = "px";
this.horizontalResized = false
}
};
mf.ui.LayoutElementGrid.prototype.setHeight = function(height, heightMetric) {
this.height = height ? parseInt(height, 10) : this.height;
if(heightMetric === "pct" || typeof heightMetric === "undefined") {
this.heightMetric = "%";
this.verticalResized = true
}else {
this.heightMetric = "px";
this.verticalResized = false
}
};
mf.ui.LayoutElementGrid.prototype.setBounds = function(curElementInfo) {
this.setWidth(curElementInfo.width, curElementInfo.widthMetric);
this.setHeight(curElementInfo.height, curElementInfo.heightMetric);
this.setRowspan(curElementInfo.rowspan);
this.setColspan(curElementInfo.colspan)
};
mf.ui.LayoutElementGrid.prototype.setRowspan = function(value) {
this.rowspan = value || this.rowspan
};
mf.ui.LayoutElementGrid.prototype.setColspan = function(value) {
this.colspan = value || this.colspan
};
mf.ui.LayoutElementGrid.prototype.isVerticalResize = function() {
return this.verticalResized
};
mf.ui.LayoutElementGrid.prototype.isHorizontallyResize = function() {
return this.horizontalResized
};
goog.provide("mf.ui.LayoutContainer");
goog.require("goog.dom");
goog.require("mf.ui.LayoutContainerRenderer");
goog.require("mf.ui.LayoutElementGrid");
goog.require("mf.constants");
mf.ui.LayoutContainer = function(layoutData, elementsInfo) {
goog.base(this);
this.renderer_ = mf.ui.LayoutContainerRenderer.getInstance();
this.layoutData = layoutData;
this.elementsInfo = elementsInfo;
this.grid = [];
this.cells = [];
this.elements = [];
this._isMaximizedElementPresent = false;
this.view = null
};
goog.inherits(mf.ui.LayoutContainer, goog.Disposable);
mf.ui.LayoutContainer.prototype._title = null;
mf.ui.LayoutContainer.prototype.build = function() {
this._generateMathematicalModel();
this._processDisabledElements();
this._draw()
};
mf.ui.LayoutContainer.prototype.getView = function() {
return this.view
};
mf.ui.LayoutContainer.prototype.getCells = function() {
return this.cells
};
mf.ui.LayoutContainer.prototype.getRenderer = function() {
return this.renderer_
};
mf.ui.LayoutContainer.prototype._generateMathematicalModel = function() {
var orderNumber = 0;
for(var i = 0;i < this.layoutData.row.length;i++) {
this.grid.push([])
}
for(var rowN = 0;rowN < this.layoutData.row.length;rowN++) {
for(var cellN = 0;cellN < this.layoutData.row[rowN].cell.length;cellN++) {
var curElementInfo = this.layoutData.row[rowN].cell[cellN];
var element = new mf.ui.LayoutElementGrid;
element.setBounds(curElementInfo);
element.isActive = this.elementsInfo[orderNumber];
element.orderNumber = orderNumber;
element._name = "e" + orderNumber;
this.elements.push(element);
var availableCellX = cellN;
while(this.grid[rowN][availableCellX]) {
availableCellX++
}
for(var j = 0;j < element.rowspan;j++) {
this.grid[rowN + j][availableCellX] = element
}
for(var x = 1;x < element.colspan;x++) {
this.grid[rowN][availableCellX + x] = element
}
orderNumber++
}
}
};
mf.ui.LayoutContainer.prototype._processDisabledElements = function() {
var emptyCells = this._findEmptyCell();
var continueDisabledElements = false;
for(var i = 0;i < emptyCells.length;i++) {
var neighboring = this._getNeighboringElemtsCoords(emptyCells[i]);
for(var x = 0;x < neighboring.length;x++) {
if(this._merge(emptyCells[i], neighboring[x])) {
continueDisabledElements = true;
break
}
}
}
this._cleanMergedElements();
if(continueDisabledElements) {
this._processDisabledElements()
}
};
mf.ui.LayoutContainer.prototype._merge = function(emptyCell, neighboring) {
var result = true;
var emptyEl = this.grid[emptyCell.Y][emptyCell.X];
var neighboringEl = this.grid[neighboring.Y][neighboring.X];
var i;
if(emptyCell.Y != neighboring.Y) {
if(emptyEl.colspan < neighboringEl.colspan) {
result = false
}else {
neighboringEl.rowspan++;
neighboringEl.height += emptyEl.height;
neighboringEl.isMerged = true;
for(i = 0;i < neighboringEl.colspan;i++) {
this.grid[emptyCell.Y][emptyCell.X + i] = neighboringEl;
emptyEl.colspan -= i
}
}
}else {
if(emptyEl.rowspan < neighboringEl.rowspan) {
result = false
}else {
neighboringEl.colspan++;
neighboringEl.width += emptyEl.width;
neighboringEl.isMerged = true;
for(i = 0;i < neighboringEl.rowspan;i++) {
this.grid[emptyCell.Y + i][emptyCell.X] = neighboringEl;
emptyEl.rowspan -= i
}
}
}
return result
};
mf.ui.LayoutContainer.prototype._cleanMergedElements = function() {
for(var rowN = 0;rowN < this.grid.length;rowN++) {
for(var cellN = 0;cellN < this.grid[rowN].length;cellN++) {
if(this.grid[rowN][cellN].isMerged) {
delete this.grid[rowN][cellN].isMerged
}
}
}
};
mf.ui.LayoutContainer.prototype._getNeighboringElemtsCoords = function(cellPosition) {
var result = [];
var neighborX, neighborY, neighborElement;
var targetElement = this.grid[cellPosition.Y][cellPosition.X];
var neighboringCells = [{shiftX:0, shiftY:-1}, {shiftX:1, shiftY:0}, {shiftX:0, shiftY:1}, {shiftX:-1, shiftY:0}];
for(var i = 0;i < neighboringCells.length;i++) {
neighborX = cellPosition.X + neighboringCells[i].shiftX;
neighborY = cellPosition.Y + neighboringCells[i].shiftY;
if(this.grid[neighborY] && this.grid[neighborY][neighborX]) {
neighborElement = this.grid[neighborY][neighborX]
}
if(neighborElement && neighborElement.isVerticalResize() && neighborElement._name !== targetElement._name && !neighborElement.isMerged && !targetElement.isMerged) {
result.push({Y:neighborY, X:neighborX})
}
}
return result
};
mf.ui.LayoutContainer.prototype._findEmptyCell = function() {
var emptyCells = [];
this._minimizedElements = [];
for(var rowN = 0;rowN < this.grid.length;rowN++) {
for(var cellN = 0;cellN < this.grid[rowN].length;cellN++) {
if(!this.grid[rowN][cellN].isActive) {
emptyCells.push({Y:rowN, X:cellN})
}
}
}
return emptyCells
};
mf.ui.LayoutContainer.prototype._draw = function() {
var rowInfoFromLayoutData, tr, rowN, cellN, isTitle, tdEnumerator, trEnumerator;
var rowFromGrid, cellFromGrid, title, titleTr, titleTd, titleEl, rowClass;
this.getRenderer().createDom(this);
trEnumerator = 0;
for(rowN = 0;rowN < this.grid.length;rowN++) {
rowInfoFromLayoutData = this.layoutData.row[rowN];
rowFromGrid = this.grid[rowN];
if(rowInfoFromLayoutData && rowInfoFromLayoutData.title) {
title = new mf.ui.component.ComponentTitle(rowInfoFromLayoutData.title, rowInfoFromLayoutData.helpId);
this.getRenderer().createTitleRow(this, title, rowInfoFromLayoutData.cell.length);
isTitle = true;
this.addTitleToDispose(title)
}else {
isTitle = false
}
tr = this.getRenderer().createRow(this, isTitle);
tdEnumerator = 0;
for(cellN = 0;cellN < rowFromGrid.length;cellN++) {
cellFromGrid = rowFromGrid[cellN];
if(cellFromGrid.isActive && !cellFromGrid.isDraw) {
var td = this.getRenderer().createAndAppendCell(this, tr, cellFromGrid, rowFromGrid.length, false);
tdEnumerator++;
this.cells[cellFromGrid.orderNumber] = td;
cellFromGrid.isDraw = true;
if(tdEnumerator == 1) {
this.getRenderer().appendRowToTable(this, tr)
}
}
}
if(tdEnumerator) {
trEnumerator++
}
}
this.view = this._table
};
mf.ui.LayoutContainer.prototype.addTitleToDispose = function(title) {
if(goog.isNull(this._title)) {
this._title = []
}
this._title.push(title)
};
mf.ui.LayoutContainer.prototype.disposeInternal = function() {
if(this._title) {
if(goog.isArray(this._title)) {
goog.array.forEach(this._title, function(title) {
title.dispose()
})
}
delete this._title
}
goog.base(this, "disposeInternal")
};
goog.provide("mf.ui.Container");
goog.require("goog.object");
goog.require("mf.ui.BaseComponent");
goog.require("mf.ui.LayoutContainer");
goog.require("mf.ui.ContainerRenderer");
goog.require("goog.dom.classes");
goog.require("mf.ui.title.Bar");
goog.require("mf.ui.title.items.ButtonsPanel");
goog.require("mf.Utils");
goog.require("goog.events");
goog.require("mf.commands.OpenTabsPopupCommand");
mf.ui.Container = function(name) {
goog.base(this, mf.ui.ContainerRenderer.getInstance());
if(!name) {
throw new Error("Name not passed.");
}
this.name = name;
this.setId(name);
this.firstComponent = 0;
this._initializeOptionalStylesObject();
if(name != null && name != "___") {
this._getDataForContainer(name);
this._user_actions = this.containerData.user_actions;
this._processOptionalStyles();
if(this.containerData.details.display_column_filter_text != null && !eval(this.containerData.details.display_column_filter_text)) {
this._noTitleText = false
}else {
this._noTitleText = true
}
}
};
goog.inherits(mf.ui.Container, mf.ui.BaseComponent);
mf.ui.Container.prototype._initializeOptionalStylesObject = function() {
var styles = mf.ui.Container.Constants.Style;
this._optionalStyle = {};
for(var key in styles) {
var value = styles[key];
if(value === styles.SINGLE_COMPONENT_ALIGN) {
this._optionalStyle[value] = {"is_enabled":false, "value":""};
continue
}
this._optionalStyle[value] = false
}
};
mf.ui.Container.prototype._processOptionalStyles = function() {
if(this.containerData.details.optional_style != null) {
var options = this.containerData.details.optional_style.split(",");
for(var i = 0;i < options.length;i++) {
var opt = options[i].toLowerCase();
if(goog.string.contains(opt, "single_component_align_")) {
var componentAlign = opt.substr(opt.lastIndexOf("_") + 1);
opt = mf.ui.Container.Constants.Style.SINGLE_COMPONENT_ALIGN;
this._setSingleComponentAlign(componentAlign);
continue
}
if(opt == mf.ui.Container.Constants.Style.SIMPLE_SUMMARY_PANE) {
this._optionalStyle[mf.ui.Container.Constants.Style.SUMMARY_PANE] = true
}
this._optionalStyle[opt] = true
}
}
};
mf.ui.Container.prototype._setSingleComponentAlign = function(componentAlign) {
this._optionalStyle[mf.ui.Container.Constants.Style.SINGLE_COMPONENT_ALIGN]["is_enabled"] = true;
this._optionalStyle[mf.ui.Container.Constants.Style.SINGLE_COMPONENT_ALIGN]["value"] = componentAlign
};
mf.ui.Container.Events = {MAXIMIZED:"container-maximized", MINIMIZED:"container-minimized"};
mf.ui.Container.Constants = {TITILE_HEIGHT:20, SUMMARY_PANE_CLASS:"Summary-Pane", Style:{SUMMARY_PANE:"summary-pane", SIMPLE_SUMMARY_PANE:"simple-summary-pane", VALUE_PAIR_TITLE_TAB:"value-pair-title-tab", FPANEL_TITLE_CONT:"fpanel-title-cont", HIDE_HEADER:"hide-header", PERFORMANCE_PAGE:"performance-page", TAB_BAR_USUAL_COLOR:"tab-bar-usual-color", SINGLE_COMPONENT_ALIGN:"single_component_align", SHOW_TITLE_AND_TAB:"show-title-and-tab", HIDE_TITLE_FILTER:"hide-title-filter", DO_NOT_COLLAPSE:"do-not-collapse",
ADJUST_SIZE_TO_DATA:"adjust-size-to-data", NO_HEADER_NO_BORDER:"no-header-no-border", NO_BORDER:"no-border", COMPONENT_ALIGN_CENTER:"component_align_center", COMPONENT_ALIGN_VERTICAL_CENTER:"component_align_vertical_center", COMPONENT_TRANSPARENT_TITLE:"comp-transparent-title", SHOW_ALL_COMPONENT:"show-all-component", NO_STRETCH_CSS:"no-stretch-css", HEADER_TITLE_NO_DOTTED_LINE:"header-title-no-dotted-line"}};
mf.ui.Container.busyDelay = 2 * 1E3;
mf.ui.Container.prototype.name = null;
mf.ui.Container.prototype._id = null;
mf.ui.Container.prototype._role = "container";
mf.ui.Container.prototype._isPopup = false;
mf.ui.Container.prototype._titleRules = null;
mf.ui.Container.prototype.components = null;
mf.ui.Container.prototype._internalFilters = null;
mf.ui.Container.prototype._needToSaveInternalRequestForAqs = true;
mf.ui.Container.prototype._contentElement = null;
mf.ui.Container.prototype._disableCommandAndshowTitleFromAnotherPage = false;
mf.ui.Container.prototype._maximizeIcon = null;
mf.ui.Container.prototype._minimizeIcon = null;
mf.ui.Container.prototype._isMaximized = false;
mf.ui.Container.prototype._groupId = null;
mf.ui.Container.prototype.refresher = null;
mf.ui.Container.prototype._popupObj = null;
mf.ui.Container.prototype._breakDownPopUp = null;
mf.ui.Container.prototype._breakDownPopUpData = null;
mf.ui.Container.prototype._isRefreshing = false;
mf.ui.Container.prototype._busyTimerId = null;
mf.ui.Container.prototype._lastRefreshTime = null;
mf.ui.Container.prototype._internalRequestForAQS = null;
mf.ui.Container.prototype._oldFiltersForRequest = null;
mf.ui.Container.prototype._popupSize = null;
mf.ui.Container.prototype.showState = null;
mf.ui.Container.prototype._user_actions = null;
mf.ui.Container.prototype._buttonsPanel = null;
mf.ui.Container.prototype.replacedComponentLayouts = [];
mf.ui.Container.prototype.getShowState = function() {
return this.showState
};
mf.ui.Container.prototype.setShowState = function(state) {
this.showState = state
};
mf.ui.Container.prototype.getId = function() {
return this._id
};
mf.ui.Container.prototype.setId = function(_id) {
this._id = _id
};
mf.ui.Container.prototype.getComponentCount = function() {
return this.components ? goog.object.getCount(this.components) : 0
};
mf.ui.Container.prototype.getDataForRequest = function(filter, opt_isRefresh, opt_componentName) {
if(this._internalRequestForAQS) {
return this._internalRequestForAQS
}
var data = [];
var filters = this.getFilterForRequest();
if(filter) {
filters = mf.ChainFilter.concatChains(filters, filter)
}
var drillDownFilters = new mf.ChainFilter;
if(filter) {
drillDownFilters = mf.ChainFilter.getDrillDownFilters(filter)
}
if(opt_componentName) {
data.push(this.prepareDataForSingleComponentByName(opt_componentName, opt_isRefresh, filters, drillDownFilters))
}else {
for(var name in this.components) {
if(name == mf.commands.OpenTabsPopupCommand.constants.TAB_COMPONENT_NAME || name == mf.commands.OpenTabsPopupCommand.constants.LINK_COMPONENT_NAME) {
continue
}
var filter_modified = goog.cloneObject(filters);
if(this.components[name].listTabComp) {
for(var i = filter_modified.filter_list.length - 1;i >= 0;i--) {
if(filter_modified.filter_list[i].apply_filter_to_containers) {
filter_modified.filter_list.splice(i, 1)
}
}
if(this.components[name]._dataForRequest && this.components[name]._dataForRequest.filter) {
for(var i = this.components[name]._dataForRequest.filter.filter_list.length - 1;i >= 0;i--) {
if(this.components[name]._dataForRequest.filter.filter_list[i].apply_filter_to_containers) {
this.components[name]._dataForRequest.filter.filter_list.splice(i, 1)
}
}
}
}
var tempData = this.prepareDataForSingleComponentByName(name, opt_isRefresh, filter_modified, drillDownFilters);
if(tempData) {
data.push(tempData)
}
}
if(this._titleTabs) {
var tempData = this._titleTabs.getDataForRequest(opt_isRefresh);
if(tempData.itemsData.length > 0) {
goog.array.extend(data, tempData.itemsData)
}
}
}
this._oldFiltersForRequest = filters;
return data
};
mf.ui.Container.prototype.fixedBreadcrumbs = function(filterList) {
for(var i = 0;i < filterList.length;i++) {
var cFilter = filterList[i];
if(goog.isDefAndNotNull(cFilter.disp_string) && !goog.isNumber(cFilter.breadcrumbs_pos)) {
cFilter.breadcrumbs_pos = 0
}
}
};
mf.ui.Container.prototype.setContStateForUpdate = function(container) {
var needUpdate = true;
var historyHelper = mf.core.getInstance().getHistoryHelper();
var tabsName = container && container.containerData && container.containerData.details && container.containerData.details.title_tabs ? container.containerData.details.title_tabs : "";
var tabData = mf.Utils.getPageDescrProxy().getPageTabs(this.getPage().getName(), tabsName);
var loadedItemName = historyHelper ? historyHelper.pageOptions["cont_to_show-" + tabsName] : null;
var pageName = this.getPage().getName();
if(container && container.containerData && container.containerData.details && container.containerData.details.page_load_query && container.containerData.details.page_load_query == pageName) {
needUpdate = false
}
if(goog.isDefAndNotNull(tabData) && tabData.items && tabData.items.item && goog.isDefAndNotNull(loadedItemName)) {
var itemName = "";
var items = tabData.items.item;
var contName = container.getName();
goog.array.forEach(items, function(item) {
if(goog.array.indexOf(item.value.split(","), contName) > -1) {
itemName = contName
}
}, this);
needUpdate = itemName == loadedItemName ? true : false
}
return needUpdate
};
mf.ui.Container.prototype.prepareDataForSingleComponentByName = function(componentName, opt_isRefresh, globalFilters, globalDrillDownFilters) {
var component = this.components[componentName];
if(!opt_isRefresh) {
component.clearDrillDownFilter()
}
component.removeOldFilters(this._oldFiltersForRequest);
var componentData = component.getDataForRequest(opt_isRefresh);
if(componentData) {
var componentDataFilter;
if(componentData.filter) {
componentDataFilter = mf.ChainFilter.concatChains(componentData.filter, globalFilters)
}else {
componentDataFilter = globalFilters
}
componentData.filter = goog.object.clone(componentDataFilter);
var container = mf.Utils.getParentByRole(component, "container");
if(container && (!goog.isFunction(container.checkIfShowsListTab) || !container.checkIfShowsListTab())) {
var containerFilters = mf.core.getInstance().getFilterManager().getFilters(container.getName());
componentData.filter = mf.ChainFilter.concatChains(componentData.filter, containerFilters)
}
if(!opt_isRefresh) {
component.setDrillDownFilter(globalDrillDownFilters)
}
this.fixedBreadcrumbs(componentData.filter.filter_list)
}
if(!goog.isNull(componentData)) {
if(goog.isString(componentData.datasrc)) {
componentData.datasrc = {}
}
if(componentData.datasrc.group_by === "custom") {
var pageOptions = mf.core.getInstance().getHistoryHelper().pageOptions;
if(pageOptions && pageOptions["group_by"]) {
goog.object.set(componentData.datasrc, "group_by", pageOptions["group_by"])
}
}
}
return componentData
};
mf.ui.Container.prototype.getFilterForRequest = function() {
var filters = this.isTitleBar() ? this._getFilterPanel().getFilterForRequest() : new mf.ChainFilter;
if(this._internalFilters) {
filters = mf.ChainFilter.concatChains(filters, this._internalFilters)
}
if(!this._disableCommandAndshowTitleFromAnotherPage) {
var pageFilters = this.getParent().getFilterForRequest();
if(pageFilters) {
filters = mf.ChainFilter.concatChains(filters, pageFilters)
}
}
this.fixedBreadcrumbs(filters.filter_list);
return filters
};
mf.ui.Container.prototype.getFilterState = function() {
if(!this.getOptionalStyle(mf.ui.Container.Constants.Style.HIDE_HEADER) && !this.getOptionalStyle(mf.ui.Container.Constants.Style.NO_HEADER_NO_BORDER)) {
return this._getFilterPanel().getFilterState()
}
};
mf.ui.Container.prototype.getPage = function() {
return mf.Utils.getParentByRole(this, "page")
};
mf.ui.Container.prototype.setData = function(data, isUpdate) {
if(!this.components) {
return
}
var showDefaultTitle = true;
for(var compName in this.components) {
if(this.components[compName]._details && this.components[compName]._details.no_default_filter_title) {
showDefaultTitle = false;
break
}
}
if(!this._disableCommandAndshowTitleFromAnotherPage && !this.getOptionalStyle(mf.ui.Container.Constants.Style.HIDE_HEADER) && !this.getOptionalStyle(mf.ui.Container.Constants.Style.NO_HEADER_NO_BORDER) && showDefaultTitle) {
this.setSubTitleText(this.getContainerTitle(this.name))
}
for(var i = 0;i < data.length;i++) {
var componentName = data[i].name.split(mf.constants.QUERY_NAME_DELIMITER)[0];
var component = this.components[componentName];
if(component) {
if(this.getOptionalStyle(mf.ui.Container.Constants.Style.SUMMARY_PANE)) {
var max_width = this.getLongestText(data[i].data, "a");
this.addWidthData(data[i], max_width)
}
if(component._presentation && mf.Utils.existsAndIsTrue(component._presentation.display_title)) {
data[i].component_title = component._presentation.title;
component._presentation.title = ""
}
if(component._presentation && component._presentation.title && !component._presentation.display_title) {
data[i].component_title = component._presentation.title;
component._presentation.title = ""
}
if(!this.isPopup() && component._presentation && mf.Utils.existsAndIsFalse(component._presentation.display_title)) {
if(data[i].component_title == "" || data[i].component_title == null) {
data[i].component_title = " "
}
}
if(component.container && component.container._id && component.container._id == "custom_chart_popup") {
data[i].component_title = ""
}
var filterManager = mf.core.getInstance().getFilterManager();
filterManager.setFiltersFromAQS(data[i].filter, this.getName());
if(data[i].result_type == "errorMessage") {
component.setErrorMessage(data[i])
}else {
component.setData(data[i], isUpdate)
}
if(this.isPopup() && mf.core.getInstance().getHelpManager().isEnabled()) {
component.setHelpState(true)
}
if(mf.core.getInstance().getHelpManager().isEnabled()) {
mf.core.getInstance().getHelpManager().setHelpStateForComponent(true, component.name);
mf.core.getInstance().getHelpManager().setHelpStateForActionBar(true)
}
}else {
if(data[i].type == "tab_count" && this._titleTabs) {
this._titleTabs.setDataForItemCount(data[i], isUpdate)
}else {
if(data[i].type == "tab_text_update" && this._titleTabs) {
this._titleTabs.setDataForItemText(data[i], isUpdate)
}
}
}
}
var title = this._getTitleBar();
if(title && this.getOptionalStyle(mf.ui.Container.Constants.Style.COMPONENT_ALIGN_VERTICAL_CENTER)) {
this.alignTitleBarVerticalCenter(title)
}
if(title) {
title.processResize()
}
};
mf.ui.Container.prototype.findLongestLabelInSummarypaneMenu = function(data) {
var max_width = 0;
for(var i = 0;i < data.length;i++) {
var componentName = data[i].name.split(mf.constants.QUERY_NAME_DELIMITER)[0];
var component = this.components[componentName];
if(component) {
var maxSize = this.getLongestText(data[i].data, "a");
if(maxSize > max_width) {
max_width = maxSize
}
}
}
return max_width
};
mf.ui.Container.prototype.addWidthData = function(data, max_width) {
for(var i = 0;i < data.data.length;i++) {
data.data[i]._width = max_width
}
};
mf.ui.Container.prototype.getLongestText = function(children, spaceCharacter) {
var max = 0;
var size = null;
for(var j = 0;j < children.length;j++) {
if(children[j].label) {
size = mf.Utils.getTextSize(children[j].label + ":" + spaceCharacter);
if(size.width > max) {
max = size.width
}
}
}
return max
};
mf.ui.Container.prototype.getContainerTitle = function(name) {
var page = this.getPage();
if(!page.getPageBar()) {
var value = mf.Utils.getHistoryValueByKey("titleBarValue");
return goog.isDefAndNotNull(value) ? value : ""
}else {
return""
}
};
mf.ui.Container.prototype.hideErrorLayout = function() {
if(this.errorLayoutEl) {
this.errorLayoutEl.style.display = "none"
}
};
mf.ui.Container.prototype.showErrorLayout = function() {
var dom = this.getDomHelper();
if(!this.errorLayoutEl) {
this.errorLayoutEl = dom.createDom("div", "b-container-errorlayout", this.errorMessageEl = dom.createElement("div"));
goog.dom.classes.add(this.errorMessageEl, "b-container-errorlayout-message");
this.getDomHelper().appendChild(this._bodyEl, this.errorLayoutEl)
}else {
this.errorLayoutEl.style.display = ""
}
goog.dom.setTextContent(this.errorMessageEl, "Unable to update this component");
if(this._lastRefreshTime) {
this.errorMessageEl.innerHTML += " since " + this._lastRefreshTime
}
};
mf.ui.Container.prototype.processResize = function(e) {
this.forEachChild(function(child) {
if(child.processResize) {
child.processResize()
}
});
var page = this.getPage();
if(page && goog.isDefAndNotNull(page.getActionBar())) {
page.getActionBar().processResize()
}
};
mf.ui.Container.prototype.createTablePagination = function() {
this._getTitleBar().createTablePagination(this)
};
mf.ui.Container.prototype.createTableFieldCategory = function(data, tableWidget) {
if(!this._fieldCategories && !this.isPopup()) {
this._fieldCategories = new mf.ui.title.items.FieldCategories;
this._fieldCategories.setTableWidget(tableWidget);
this._getTitleBar().pushRight(this._fieldCategories, 10);
this._fieldCategories.setData(data)
}
};
mf.ui.Container.prototype.createSimpleTableFieldCategory = function(tableWidget) {
if(!this._fieldCategories && !this.isPopup()) {
this._fieldCategories = new mf.ui.title.items.NoFieldCategories;
this._fieldCategories.setTableWidget(tableWidget);
this._getTitleBar().pushRight(this._fieldCategories, 10)
}
};
mf.ui.Container.prototype.createMemberComponent = function(data) {
if(!this._memberComponent && !this.isPopup()) {
var aqsQuery = [{datasrc:{device_type:data.event.select_value.datasrc.device_type, field_name:data.event.select_value.datasrc.field_name}, name:data.name, type:"dynamic_filter"}];
var items = mf.core.getInstance().getAQSProxy().getDataForMemberComponent(aqsQuery);
this._memberComponent = new mf.ui.title.items.Member;
this._getTitleBar().pushRight(this._memberComponent, 9);
this._memberComponent.setData(data, items)
}
};
mf.ui.Container.prototype.createActionsPulldownMenu = function(data) {
if(!this._actionsPulldownMenu && !this.isPopup()) {
this._actionsPulldownMenu = new mf.ui.title.items.ActionsPulldownMenu;
this._getTitleBar().pushLeft(this._actionsPulldownMenu, mf.ui.title.Bar.constants.ACTIONS_PULL_DOWN_MENU_POSITION);
this._actionsPulldownMenu.setData(data)
}
};
mf.ui.Container.prototype.createFloorsPulldownMenu = function(data) {
if(!this._floorsPulldownMenu) {
this._floorsPulldownMenu = new mf.ui.title.items.FloorsPulldownMenu;
this._getTitleBar().pushRight(this._floorsPulldownMenu, 10)
}
this._floorsPulldownMenu.setData(data)
};
mf.ui.Container.prototype.getCurrentFieldCategory = function() {
if(this._fieldCategories && this._fieldCategories.getActiveCategory) {
return this._fieldCategories.getActiveCategory()
}else {
return"default"
}
};
mf.ui.Container.prototype.addLayout = function(layout) {
this.layout = layout;
if(this._bodyEl && layout) {
this.dom_.appendChild(this._bodyEl, layout.getView())
}
};
mf.ui.Container.prototype.addComponent = function(component, addToBody) {
if(!this.components) {
this.components = {}
}
goog.object.set(this.components, component.getId(), component);
this.addChild(component);
if(addToBody) {
component.render(this._bodyEl)
}else {
var cc = component.getNumberInContainer() || this.getComponentCount();
component.setNumberInContainer(cc);
var cells = this.layout.getCells();
var cell = cells[cc - 1];
component.render(cell)
}
};
mf.ui.Container.prototype.getComponentByAdditionalRole = function(role) {
var component = null;
goog.object.forEach(this.components, function(comp) {
if(goog.isFunction(comp.getAdditionalRole)) {
if(role == comp.getAdditionalRole()) {
component = comp
}
}
}, this);
return component
};
mf.ui.Container.prototype.setFiltersData = function(filtersInfo) {
if(!this._buttonsPanel && filtersInfo.length > 0) {
this._getFilterPanel().setData(filtersInfo)
}
};
mf.ui.Container.prototype.updateFilters = function(filters) {
if(this.isTitleBar()) {
this._getFilterPanel().updateFilters(filters)
}
};
mf.ui.Container.prototype._getFilterPanel = function() {
var filterPresentation, titleText;
if(!this._buttonsPanel) {
this._buttonsPanel = new mf.ui.title.items.ButtonsPanel;
titleText = mf.Utils.getPathValue("details.title", this.containerData);
if(goog.isDefAndNotNull(this.containerData.details.filters)) {
filterPresentation = this.containerData.details.filters.filter.presentation
}
if(titleText == "" && goog.isDefAndNotNull(filterPresentation) && this.getOptionalStyle(mf.ui.Container.Constants.Style.FPANEL_TITLE_CONT)) {
if(filterPresentation == "dropdown") {
this._getTitleBar().pushLeft(this._buttonsPanel, 0);
goog.dom.classes.add(this.element_, "for-container-title")
}
}else {
this._getTitleBar().pushRight(this._buttonsPanel, 5)
}
}
return this._buttonsPanel
};
mf.ui.Container.prototype.showMaximizeButton = function() {
if(!this._maximizeIcon && !this.getOptionalStyle(mf.ui.Container.Constants.Style.HIDE_HEADER) && !this.getOptionalStyle(mf.ui.Container.Constants.Style.NO_HEADER_NO_BORDER)) {
this._maximizeIcon = new mf.ui.title.icons.Maximize;
this._getTitleBar().pushRight(this._maximizeIcon, 20)
}
};
mf.ui.Container.prototype.showMinimizeButton = function() {
if(!this._minimizeIcon && !this.getOptionalStyle(mf.ui.Container.Constants.Style.HIDE_HEADER) && !this.getOptionalStyle(mf.ui.Container.Constants.Style.NO_HEADER_NO_BORDER)) {
this._minimizeIcon = new mf.ui.title.icons.Minimize;
this._getTitleBar().pushRight(this._minimizeIcon, 20)
}
};
mf.ui.Container.prototype._onMaximizeClick = function() {
if(this._isMaximized) {
goog.dom.classes.remove(this.getElement(), "b-container-wrapper-maximize")
}else {
goog.dom.classes.add(this.getElement(), "b-container-wrapper-maximize")
}
this._isMaximized = !this._isMaximized;
this.dispatchEvent(this._isMaximized ? mf.ui.Container.Events.MAXIMIZED : mf.ui.Container.Events.MINIMIZED)
};
mf.ui.Container.prototype.showHelpButton = function() {
if(!this._helpIcon) {
this._helpIcon = new mf.ui.title.icons.Help;
this._getTitleBar().pushRight(this._helpIcon, 19)
}
};
mf.ui.Container.prototype.showBusyIcon = function(show) {
if(!this._busyIcon && this._getTitleBar()) {
this._busyIcon = new mf.ui.title.icons.Busy;
this._getTitleBar().pushRight(this._busyIcon, 21)
}
if(this._busyIcon) {
this._busyIcon.setVisible(show)
}
};
mf.ui.Container.prototype._setContentElement = function(element) {
this._contentElement = element
};
mf.ui.Container.prototype.getContentElement = function() {
return this._contentElement
};
mf.ui.Container.prototype.setTitleText = function(txt) {
var title = this._getTitleBar();
if(title && (!this._titleTabs || this.getOptionalStyle(mf.ui.Container.Constants.Style.SHOW_TITLE_AND_TAB)) && !goog.string.isEmpty(txt)) {
title.setText(txt)
}
};
mf.ui.Container.prototype.alignTitleBarVerticalCenter = function(title) {
var height = this.getContentHeight();
goog.style.setStyle(title.getElement(), {top:height / 2 - 15 + "px"})
};
mf.ui.Container.prototype.addTitleText = function(txt) {
var title = this._getTitleBar();
if(title && (!this._titleTabs || this.getOptionalStyle(mf.ui.Container.Constants.Style.SHOW_TITLE_AND_TAB)) && !goog.string.isEmpty(txt)) {
title.addText(txt)
}
};
mf.ui.Container.prototype.showBreadCrumbs = function() {
this._getTitleBar().showBreadCrumbs()
};
mf.ui.Container.prototype.setSubTitleText = function(txt) {
if(!this._noTitleText || this._titleTabs && !this.getOptionalStyle(mf.ui.Container.Constants.Style.SHOW_TITLE_AND_TAB) || this.getOptionalStyle(mf.ui.Container.Constants.Style.HIDE_TITLE_FILTER)) {
txt = ""
}
if(!goog.string.isEmpty(txt)) {
this._getTitleBar().setInform(txt)
}
};
mf.ui.Container.prototype.exitDocument = function() {
goog.base(this, "exitDocument");
if(this._maximizeButton) {
goog.events.removeAll(this._maximizeButton)
}
};
mf.ui.Container.prototype.getRole = function() {
return this._role
};
mf.ui.Container.prototype.getName = function() {
return this.name
};
mf.ui.Container.prototype.getUniqueName = function() {
return this.getName()
};
mf.ui.Container.prototype.setGroupId = function(groupId) {
this._groupId = groupId
};
mf.ui.Container.prototype.getGroupId = function() {
return this._groupId
};
mf.ui.Container.prototype.getRefresher = function() {
return this.refresher
};
mf.ui.Container.prototype.setRefresher = function(refresher) {
if(this.refresher) {
this.refresher.dispose()
}
this.refresher = refresher
};
mf.ui.Container.prototype.refresh = function(refresher, forceRefresh) {
forceRefresh = mf.Utils.existsAndIsTrue(forceRefresh) ? true : false;
var requestData = this.showState == mf.constants.showStates.COLLAPSE ? [] : this.getDataForRequest(null, true);
if(this._popupObj && !this._popupObj.isDisposed()) {
this._popupObj.refresh(null)
}
this._isRefreshing = true;
if(goog.array.isEmpty(requestData)) {
this._isRefreshing = false;
if(refresher) {
refresher.onAfterRefresh(true)
}
return
}
this._lastRefreshTime = refresher ? refresher.getRefresher().getTimestampString() : null;
var self = this;
this._busyTimerId = setTimeout(function() {
if(self._isRefreshing) {
self.showBusyIcon(true)
}
}, mf.ui.Container.busyDelay);
var countComponentsForRefresh = requestData.length;
mf.core.getInstance().getAQSProxy().getDataForComponents(requestData, function(status, result) {
var isDisposed = self.isDisposed();
if(!isDisposed) {
if(status) {
if(result.length < countComponentsForRefresh) {
self.showErrorLayout()
}else {
self.hideErrorLayout();
self.setData(result, true)
}
}else {
self.showErrorFailedAQSResponse(result)
}
clearTimeout(self._busyTimerId);
if(!self.getOptionalStyle(mf.ui.Container.Constants.Style.HIDE_HEADER) && !self.getOptionalStyle(mf.ui.Container.Constants.Style.NO_HEADER_NO_BORDER)) {
self.showBusyIcon(false)
}
}
if(refresher) {
refresher.onAfterRefresh(status, result, isDisposed)
}
self._isRefreshing = false
});
if(goog.isDefAndNotNull(this._breakDownPopUp) && !forceRefresh) {
this._breakDownPopUp.setDataOnRefresh(this._breakDownPopUpData)
}
};
mf.ui.Container.prototype.setBreakDownPopUp = function(popup, popupData) {
this._breakDownPopUp = popup;
this._breakDownPopUpData = popupData
};
mf.ui.Container.prototype.removeBreakDownPopUp = function() {
this.setBreakDownPopUp(null, null)
};
mf.ui.Container.prototype.getBreakDownPopUp = function() {
return this._breakDownPopUp
};
mf.ui.Container.prototype.forceRefresh = function() {
this.refresh(this.getRefresher(), true)
};
mf.ui.Container.prototype.getPopupObj = function() {
return this._popupObj
};
mf.ui.Container.prototype.setPopupObj = function(popupObj) {
if(this._popupObj) {
this._popupObj.dispose()
}
this._popupObj = popupObj;
this._popupObj.setParent(this)
};
mf.ui.Container.prototype.setStyle = function(attributes) {
this.getRenderer().setStyle(this, attributes)
};
mf.ui.Container.prototype.getContentHeight = function() {
return goog.style.getSize(this._bodyEl).height
};
mf.ui.Container.prototype.getContentWidth = function() {
return goog.style.getSize(this._bodyEl).width
};
mf.ui.Container.prototype.getLayoutHeight = function() {
return goog.style.getSize(this.layout.getView()).height
};
mf.ui.Container.prototype.setInternalRequestForAqs = function(request) {
if(this._needToSaveInternalRequestForAqs) {
this._internalRequestForAQS = request
}
};
mf.ui.Container.prototype.setInternalFilters = function(filtersChain) {
this._internalFilters = filtersChain
};
mf.ui.Container.prototype.removeInternalFilters = function(filters) {
this._internalFilters = null
};
mf.ui.Container.prototype.forEachComponent = function(f, opt_obj) {
if(this.components) {
goog.object.forEach(this.components, f, opt_obj)
}
};
mf.ui.Container.prototype.showErrorFailedAQSResponse = function(result) {
alert("Internal error while executing query.\n (container: " + this.getName() + ")\n\nReason: " + result["reason"])
};
mf.ui.Container.prototype.setAsPopup = function() {
this._isPopup = true
};
mf.ui.Container.prototype.isPopup = function() {
return this._isPopup
};
mf.ui.Container.prototype.getBackgroundColor = function() {
return goog.style.getBackgroundColor(this._wrapperEl)
};
mf.ui.Container.prototype.disableOpenPageCommandRespond = function() {
this._disableCommandAndshowTitleFromAnotherPage = true
};
mf.ui.Container.prototype.saveTitleRules = function(rule) {
this._titleRules = rule
};
mf.ui.Container.prototype.getTitleRules = function() {
return this._titleRules
};
mf.ui.Container.prototype.restoreOriginalText = function() {
this._getTitleBar().restoreOriginalText()
};
mf.ui.Container.prototype.getFirstComponent = function() {
return this.getChildAt(this.firstComponent)
};
mf.ui.Container.prototype.init = function(filtersState) {
this._getDataForContainer(this.getName());
var page = mf.core.getInstance().getPage();
this.GUIFactory.createRefresher(this.containerData, this, page.getRefresherElement());
this._populate(this.containerData, filtersState);
var containerOptions = {"details.help.show":"showHelpButton", "details.states.can_be_minimized":"showMinimizeButton", "details.states.can_be_collapsed":"showMinimizeButton", "details.states.can_be_maximized":"showMaximizeButton", "details.states.can_be_expanded":"showMaximizeButton", "details.disableOpenPageComandRespond":"disableOpenPageCommandRespond"};
if(this.getOptionalStyle(mf.ui.Container.Constants.Style.SUMMARY_PANE)) {
goog.dom.classes.add(this.element_, mf.ui.Container.Constants.SUMMARY_PANE_CLASS)
}
var self = this;
goog.object.forEach(containerOptions, function(option, key) {
var currOpt = mf.Utils.getPathValue(key, self.containerData);
if(currOpt && currOpt.toLowerCase() == "true") {
self[option]()
}
});
if(goog.isDefAndNotNull(this.containerData.details.title_rule)) {
this.saveTitleRules(this.containerData.details.title_rule)
}
};
mf.ui.Container.prototype.getOptionalStyle = function(param) {
return this._optionalStyle[param]
};
mf.ui.Container.prototype._getTitleBar = function() {
if(!this._titleBar && !this.getOptionalStyle(mf.ui.Container.Constants.Style.HIDE_HEADER) && !this.getOptionalStyle(mf.ui.Container.Constants.Style.NO_HEADER_NO_BORDER)) {
this._titleBar = new mf.ui.title.Bar;
this.addChild(this._titleBar);
this._titleBar.renderBefore(this._bodyEl);
if(this.indexOfChild(this._titleBar) == this.firstComponent) {
this.firstComponent++
}
}
return this._titleBar
};
mf.ui.Container.prototype.isTitleBar = function() {
return this._titleBar ? true : false
};
mf.ui.Container.prototype._populate = function(containerData, filtersState) {
var GUIFactory = this.getGUIFactory();
filtersState = filtersState ? filtersState : {};
var containerName = this.getName();
var layoutInfo = mf.Utils.getPageDescrProxy().getContainerLayoutInfo(containerName);
var componentsInfo = this.createComponentsInfo(containerName);
var components = [];
var componentsIsActive = [];
var component = null;
var isInListTab = this.checkIfShowsListTab ? this.checkIfShowsListTab() : false;
for(var i = 0;i < componentsInfo.length;i++) {
var compInfo = componentsInfo[i];
compInfo[mf.ui.component.Component.constants.IN_LIST_TAB] = isInListTab;
component = GUIFactory.createComponent(compInfo);
if(component) {
components.push(component);
componentsIsActive.push(component.isActive)
}
}
var layout = GUIFactory.createContainerLayout(layoutInfo, componentsIsActive);
this.addLayout(layout);
for(var j = 0;j < components.length;j++) {
this.addComponent(components[j])
}
var filtersInfo = mf.Utils.getPageDescrProxy().getFiltersInfoForContainer(containerName);
var data = GUIFactory.getMemberComponent(filtersInfo);
filtersInfo = data.filtersInfo;
if(filtersInfo.length > 0) {
this.setFiltersData(filtersInfo)
}
if(!goog.isNull(data.memberData)) {
this.createMemberComponent(data.memberData)
}
if(containerData.details) {
var titleTabComponentName = mf.Utils.getPathValue("details.title_tabs", containerData);
if(titleTabComponentName && !this._titleTabs) {
this.createTabsInTitle(titleTabComponentName)
}
if(containerData.details.display_menu && containerData.details.display_menu === "true") {
this.createActionsPulldownMenu(containerData.details.menu_items)
}
}
if(this.getOptionalStyle(mf.ui.Container.Constants.Style.VALUE_PAIR_TITLE_TAB)) {
var usageElements = goog.dom.getElementsByTagNameAndClass("div", "b-name-value_pair");
for(var i = 0;i < usageElements.length;i++) {
goog.dom.classes.add(usageElements[i], "for-title")
}
}
if(containerData.groupId && containerData.groupId !== "") {
this.setGroupId(containerData.groupId)
}
for(var i = 0;i < componentsInfo.length;i++) {
if(componentsInfo[i].presentation && componentsInfo[i].presentation.menu_items && componentsInfo[i].presentation.display_menu === "true") {
this.createActionsPulldownMenu(componentsInfo[i].presentation.menu_items);
break
}
}
var error = "Container name=" + containerName + " must has title text in node details.title";
var titleText = mf.Utils.getPathValue("details.title", containerData, error);
var updateTitle = containerData.details.updateTitle;
if(updateTitle && updateTitle.aqsFunc) {
titleText = mf.core.getInstance().getAQSProxy().evalMethod(updateTitle.aqsFunc)
}
if(titleText != "" && !this.getOptionalStyle(mf.ui.Container.Constants.Style.HIDE_HEADER) && !this.getOptionalStyle(mf.ui.Container.Constants.Style.NO_HEADER_NO_BORDER)) {
this.setTitleText(titleText)
}
if(this.isPopup() && this.getOptionalStyle(mf.ui.Container.Constants.Style.ADJUST_SIZE_TO_DATA)) {
this.setAutoSizeForComponents(components);
this.setAutosize()
}
};
mf.ui.Container.prototype.createComponentsInfo = function(containerName) {
var componentsInfo = mf.Utils.getPageDescrProxy().getComponentsInfoInContainer(containerName);
return componentsInfo
};
mf.ui.Container.prototype.disposeInternal = function() {
goog.base(this, "disposeInternal");
if(this.refresher) {
this.refresher.dispose()
}
if(this.layout) {
this.layout.dispose()
}
this._titleBar = null;
this._fieldCategories = null;
this._memberComponent = null;
this._actionsPulldownMenu = null;
this._floorsPulldownMenu = null;
this._maximizeIcon = null;
this._helpIcon = null;
this._busyIcon = null;
this._titleRules = null;
this._titleTabs = null;
if(this._popupObj) {
mf.Utils.unblockElement();
this._popupObj.dispose();
this._popupObj = null
}
if(this._breakDownPopUp) {
this._breakDownPopUp.dispose();
this.removeBreakDownPopUp()
}
this._popupSize = null;
this._internalRequestForAQS = null;
this._oldFiltersForRequest = null;
var title = document.title;
document.title = title;
if(this.getOptionalStyle(mf.ui.Container.Constants.Style.SUMMARY_PANE)) {
var dataStorage = mf.core.getInstance().getDataStorage();
dataStorage.setData("nameValuePareExpanded_" + this.getName(), undefined)
}
if(this.parentElementComponent && goog.isDefAndNotNull(this.parentElementComponent)) {
this.parentElementComponent.dispatchEvent(mf.ui.title.icons.Close.CLOSE_ICON_CLICK)
}
};
mf.ui.Container.prototype._getDataForContainer = function(name) {
this.GUIFactory = this.getGUIFactory();
this.containerData = this.GUIFactory.getContainerInfo(name)
};
mf.ui.Container.prototype.enterDocument = function() {
goog.base(this, "enterDocument");
var componentAlign = this.getOptionalStyle(mf.ui.Container.Constants.Style.SINGLE_COMPONENT_ALIGN);
var additionalClass = "";
if(componentAlign && componentAlign["is_enabled"]) {
additionalClass = "b-container-with-component-" + componentAlign["value"]
}
if(this.isPopup()) {
additionalClass += " b-highchart-popup-container"
}
goog.dom.classes.add(this.getElement(), additionalClass)
};
mf.ui.Container.prototype.hasMaximizeButton = function() {
return goog.isDefAndNotNull(this._maximizeIcon)
};
mf.ui.Container.prototype.setAutosize = function() {
this.getElement().style.width = "auto";
this._wrapperEl.style.width = "auto";
this._wrapperEl.style.position = "relative";
this._bodyEl.style.position = "relative";
this._bodyEl.style.top = "0px";
this._bodyEl.style.overflowX = "hidden";
if(this._id == "column_dialog_popup_container") {
this.getElement().style.height = "auto";
this._bodyEl.style.overflowX = "auto"
}
};
mf.ui.Container.prototype.setAutoSizeForComponents = function(components) {
goog.array.forEach(components, function(component) {
if(component && goog.isFunction(component.setAutosize)) {
component.setAutosize()
}
}, this)
};
mf.ui.Container.prototype.createTabsInTitle = function(componentName) {
var pageName = this.getPage().getName();
var componentNames = componentName.split(" ");
for(var i in componentNames) {
var curComponentName = componentNames[i];
var pageTabs = mf.Utils.getPageDescrProxy().getPageTabs(pageName, curComponentName);
if(pageTabs) {
var componentData = {"name":curComponentName, "type":"tabs", "details":{"optional_style":pageTabs.optional_style}, "items":pageTabs.items.item};
this._titleTabs = pageTabs.optional_style == "dropdown" ? new mf.ui.component.TabsComponentPullDown(componentData) : new mf.ui.component.TabsComponent(componentData);
var requestData = [this._titleTabs.getDataForRequest()];
var tabsData = mf.Utils.generateTabsData(requestData, pageTabs, this.getName());
var self = this;
setTimeout(function() {
self._titleTabs.setData(tabsData)
}, 0);
if(pageTabs.optional_style == "dropdown" || pageTabs.optional_style == "push-button-tabs") {
this._getTitleBar().pushRight(this._titleTabs, 0)
}else {
this._getTitleBar().pushLeft(this._titleTabs, 0)
}
return true
}
}
return false
};
mf.ui.Container.prototype.getContainerComponents = function() {
return this.components
};
mf.ui.Container.prototype.getComponentLayout = function() {
return this.containerData.component_layout
};
mf.ui.Container.prototype.addReplacedComponentLayouts = function(oldCompLayout) {
if(!goog.array.contains(this.replacedComponentLayouts, oldCompLayout)) {
this.replacedComponentLayouts.push(oldCompLayout)
}
};
mf.ui.Container.prototype.getReplacedComponentLayout = function(componentName) {
for(var key in this.replacedComponentLayouts) {
if(this.replacedComponentLayouts[key].name == componentName) {
return this.replacedComponentLayouts[key]
}
}
return null
};
mf.ui.Container.prototype.getContainerTitleText = function() {
var text = "";
var titleBar = this._getTitleBar();
if(titleBar) {
text = titleBar.getBarText()
}
return text
};
mf.ui.Container.prototype.getFieldCategory = function() {
return this._fieldCategories
};
mf.ui.Container.prototype.getComponents = function() {
return this.components
};
goog.provide("mf.ui.PopupContainer");
goog.require("mf.ui.Container");
goog.require("goog.math.Coordinate");
goog.require("goog.events");
mf.ui.PopupContainer = function(name) {
mf.ui.Container.call(this, name);
this.setAsPopup();
this.checkIfShowWhenReady();
this._countOutsideClicks = 0;
this._modality = false;
this._autoClose = true
};
goog.inherits(mf.ui.PopupContainer, mf.ui.Container);
mf.ui.PopupContainer.prototype._parentalComponentName = null;
mf.ui.PopupContainer.prototype._countOutsideClicks = null;
mf.ui.PopupContainer.prototype.parentElementComponent = null;
mf.ui.PopupContainer.prototype.parentElement = null;
mf.ui.PopupContainer.prototype.isCentered = null;
mf.ui.PopupContainer.prototype.showParentComponent = false;
mf.ui.PopupContainer.prototype.showWhenReady = false;
mf.ui.PopupContainer.prototype.SIZE_OF_SHADOW = 15;
mf.ui.PopupContainer.prototype._isPositionedByTable = false;
mf.ui.PopupContainer.prototype.setModality = function(modal) {
this._modality = modal
};
mf.ui.PopupContainer.prototype.init = function(filtersState, pageData, opt_popupContainerIndex) {
this.setInternalFilters(filtersState);
this.render();
goog.style.setStyle(this.getElement(), "visibility", "hidden");
var view = this.getElement();
var path = "details.popup_property.";
var error = "Width parameter is not specified for popup page " + name;
var autosize = mf.Utils.getPathValue(path + "autosize", pageData);
if(mf.Utils.existsAndIsTrue(autosize)) {
this.setAutosize()
}else {
view.style.width = mf.Utils.getPathValue(path + "width", pageData, error).text + "px";
view.style.height = mf.Utils.getPathValue(path + "height", pageData, error).text + "px"
}
if(this.containerData.details && mf.Utils.existsAndIsTrue(this.containerData.details.disableOpenPageComandRespond)) {
this.disableOpenPageCommandRespond()
}
var containerData = mf.Utils.getPageDescrProxy().getContainerInfo(this.getName());
this._populate(containerData);
if(this.isTabsPopup) {
this.name = mf.commands.OpenTabsPopupCommand.constants.TABS_POPUP_NAME + opt_popupContainerIndex
}
mf.core.getInstance().getFilterManager().setFilter(filtersState, this.getName());
var showCloseButton = mf.Utils.getPathValue("details.popup_property.show_close_button", pageData);
var showCloseX = mf.Utils.getPathValue("details.popup_property.show_x_link", pageData);
var self = this;
this.showCloseButton(showCloseX && showCloseX == "true", showCloseButton && showCloseButton == "true", function() {
self.closeContainer()
});
var commonView = this.getDomHelper().$$(null, "b-container", view)[0];
if(goog.isDefAndNotNull(commonView)) {
commonView.style.right = "0";
commonView.style.top = "0"
}
if(!this.showWhenReady) {
goog.style.setStyle(this.getElement(), "visibility", "visible")
}
};
mf.ui.PopupContainer.prototype.antimodal = function(e) {
if(this._modality) {
return false
}
if(!this._countOutsideClicks++) {
return
}
var node = e.target;
if(node && !node.parentNode) {
return true
}
var el = this.getElement();
while(node && node != document.documentElement) {
if(node == el || goog.isDefAndNotNull(node.className) && node.className.indexOf("modal") != -1) {
return true
}
node = node.logicalParentDOM ? node.logicalParentDOM : node.parentNode
}
mf.core.getInstance().getHighlightManager().clearHighlight();
this.closeContainer();
return false
};
mf.ui.PopupContainer.prototype.closeContainer = function() {
mf.Utils.unblockElement();
mf.core.getInstance().getFilterManager().removeFiltersBySource(this.getName());
if(this.name == "cont_webcnt_popup") {
mf.core.getInstance().getFilterManager().removeFiltersBySource("tabs_popupundefined")
}
if(mf.Utils.existsAndIsTrue(this.isTabsPopup)) {
mf.Utils.processTabsPopupClosing()
}
this.dispose()
};
mf.ui.PopupContainer.prototype.showCloseButton = function(showClose, showButton, callback) {
if(this._closeButton || this._footerCloseButton || !callback) {
return
}
var eventHandler = this.getHandler();
var self = this;
if(showClose && !this.getOptionalStyle(mf.ui.Container.Constants.Style.HIDE_HEADER) && !self.getOptionalStyle(mf.ui.Container.Constants.Style.NO_HEADER_NO_BORDER)) {
this._closeButton = new mf.ui.title.icons.Close;
this._getTitleBar().pushRight(this._closeButton, 100);
eventHandler.listen(this._closeButton, mf.ui.title.icons.Close.CLOSE_ICON_CLICK, function() {
return callback(self)
})
}
if(showButton) {
var dom = this.getDomHelper();
var footerWrapper = dom.createDom("div", "b-container_popup-container_footer-wrapper");
var buttonRenderer = goog.ui.ControlRenderer.getCustomRenderer(goog.ui.ButtonRenderer, "b-button-modal-dialog");
this._footerCloseButton = new goog.ui.Button("Close", buttonRenderer);
this.addChild(this._footerCloseButton);
this._footerCloseButton.render(footerWrapper);
this._footerEl = dom.createDom("div", "b-container_popup-container_footer", footerWrapper);
this._wrapperEl.appendChild(this._footerEl);
goog.dom.classes.add(this._bodyEl, "b-container_popup-container_content");
eventHandler.listen(this._footerCloseButton.getContentElement(), goog.events.EventType.CLICK, function() {
return callback(self)
})
}
};
mf.ui.PopupContainer.prototype.enterDocument = function() {
goog.base(this, "enterDocument");
if(this._autoClose) {
goog.events.listen(document.documentElement, "click", this.antimodal, false, this)
}
goog.dom.classes.add(this.getElement(), "popup-container")
};
mf.ui.PopupContainer.prototype.exitDocument = function() {
goog.base(this, "exitDocument");
if(this._autoClose) {
goog.events.unlisten(document.documentElement, "click", this.antimodal, false, this)
}
};
mf.ui.PopupContainer.prototype.setParentalComponentName = function(name) {
this._parentalComponentName = name
};
mf.ui.PopupContainer.prototype.getUniqueName = function() {
return this.getParent().getUniqueName() + "|" + this._parentalComponentName + "|" + this.getName()
};
mf.ui.PopupContainer.prototype.setTitleText = function(txt) {
this._getTitleBar().setText(txt, false);
this.changePopupWidth()
};
mf.ui.PopupContainer.prototype.addTitleText = function(txt) {
this._getTitleBar().addText(txt, false);
this.changePopupWidth()
};
mf.ui.PopupContainer.prototype.setSubTitleText = function(txt) {
this._getTitleBar().setInform(txt, false);
this.changePopupWidth()
};
mf.ui.PopupContainer.prototype.createTableFieldCategory = function(data, tableWidget) {
mf.ui.PopupContainer.superClass_.createTableFieldCategory.call(this, data, tableWidget);
this.changePopupWidth()
};
mf.ui.PopupContainer.prototype.changePopupWidth = function() {
if(this.isPopup()) {
var sizeOfAllChilds = this.getTitleChildsSize(this._getTitleBar());
var parentContainerEl = this.getElement();
if(sizeOfAllChilds > goog.style.getSize(parentContainerEl).width) {
goog.style.setWidth(parentContainerEl, sizeOfAllChilds);
var currPosition = goog.style.getPosition(parentContainerEl);
var resolutionWidth = goog.dom.getViewportSize().width;
if(currPosition.x + sizeOfAllChilds > resolutionWidth) {
var newCoord = new goog.math.Coordinate(resolutionWidth - sizeOfAllChilds - this.SIZE_OF_SHADOW, currPosition.y + this.SIZE_OF_SHADOW);
goog.style.setPosition(parentContainerEl, newCoord)
}
}
}
};
mf.ui.PopupContainer.prototype.setData = function(data, isUpdate) {
mf.ui.PopupContainer.superClass_.setData.call(this, data, isUpdate);
if(this.isPopup() && this.getOptionalStyle(mf.ui.Container.Constants.Style.ADJUST_SIZE_TO_DATA)) {
this.changePopupPosition();
if(this.isCentered) {
mf.ui.Positioning.locatePopupContainer(this)
}
}
};
mf.ui.PopupContainer.prototype.changePopupPosition = function() {
var widthOfPopupContainer = goog.style.getSize(this.getElement()).width;
var heightOfPopupContainer = goog.style.getSize(this.getElement()).height;
var containerEl = this.getElement();
var currPosition = goog.style.getPosition(containerEl);
var resolutionWidth = goog.dom.getViewportSize().width;
var resolutionHeight = goog.dom.getViewportSize().height;
if(currPosition.y + heightOfPopupContainer > resolutionHeight && currPosition.x + widthOfPopupContainer > resolutionWidth) {
var allCoord = new goog.math.Coordinate(resolutionWidth - widthOfPopupContainer - this.SIZE_OF_SHADOW, resolutionHeight - heightOfPopupContainer - this.SIZE_OF_SHADOW);
goog.style.setPosition(containerEl, allCoord)
}else {
if(currPosition.x + widthOfPopupContainer > resolutionWidth) {
var xCoord = new goog.math.Coordinate(resolutionWidth - widthOfPopupContainer - this.SIZE_OF_SHADOW, currPosition.y + this.SIZE_OF_SHADOW);
goog.style.setPosition(containerEl, xCoord)
}else {
if(currPosition.y + heightOfPopupContainer > resolutionHeight) {
var yCoord = new goog.math.Coordinate(currPosition.x + this.SIZE_OF_SHADOW, resolutionHeight - heightOfPopupContainer - this.SIZE_OF_SHADOW);
goog.style.setPosition(containerEl, yCoord)
}
}
}
};
mf.ui.PopupContainer.prototype.disposeInternal = function() {
goog.base(this, "disposeInternal");
this._footerCloseButton = null;
if(this.parentElement && this.parentElement.parentCont) {
this.parentElement.parentCont._popupObj = null
}
};
mf.ui.PopupContainer.prototype.getTitleChildsSize = function(parent) {
var sizeOfAllChilds = parent.getChildWidth();
sizeOfAllChilds += 30;
return sizeOfAllChilds
};
mf.ui.PopupContainer.prototype.checkIfShowWhenReady = function() {
var rows = mf.Utils.getPathValue("containerData.component_layout.row", this);
if(rows) {
if(!goog.isArray(rows)) {
rows = [rows]
}
for(var i = 0;i < rows.length;i++) {
var type = mf.Utils.getPathValue("cell.type", rows[i]);
if(type == "link_table") {
type = "link"
}
if(type && type.indexOf("table") != -1) {
this.showWhenReady = true;
break
}
}
}
};
mf.ui.PopupContainer.prototype.getFooterEl = function() {
return this._footerEl
};
mf.ui.PopupContainer.prototype.checkIfIsPositionedByTable = function() {
return this._isPositionedByTable
};
mf.ui.PopupContainer.prototype.setIsPositionedByTable = function(value) {
this._isPositionedByTable = value
};
mf.ui.PopupContainer.prototype.getParentElement = function() {
return this.parentElement
};
mf.ui.PopupContainer.prototype.getParentComponent = function() {
return this.parentElementComponent
};
mf.ui.PopupContainer.prototype.createComponentsInfo = function(containerName) {
var componentsInfo;
if(this.isPopup() && this.parentElementComponent && this.showParentComponent) {
var parentContainer = mf.Utils.getParentByRole(this.parentElementComponent, "container");
this._updateTitleUsingParentElement(parentContainer);
componentsInfo = this._getParentContainerInfo(parentContainer);
this._needToSaveInternalRequestForAqs = false
}else {
componentsInfo = goog.base(this, "createComponentsInfo", containerName)
}
return componentsInfo
};
mf.ui.Container.prototype._updateTitleUsingParentElement = function(parentContainer) {
var parentComponentName = this.parentElementComponent.getName();
if(this.parentElementComponent.title) {
var parentComponentTitle = this.parentElementComponent.getTitleText();
this.setTitleText(parentComponentTitle)
}
if(mf.Utils.existsAndIsFalse(parentContainer.components[parentComponentName]._presentation.display_title)) {
var presentationTitle = parentContainer.components[parentComponentName]._presentation.title;
this.setTitleText(presentationTitle)
}
};
mf.ui.PopupContainer.prototype._getParentContainerInfo = function(parentContainer) {
var parentContainerName = parentContainer.getName();
var parentComponentName = this.parentElementComponent.getName();
var componentsInfo = mf.Utils.getPageDescrProxy().getComponentsInfoInContainer(parentContainerName);
if(!goog.array.isEmpty(componentsInfo)) {
for(key in componentsInfo) {
if(componentsInfo[key].name == parentComponentName) {
componentsInfo = [componentsInfo[key]];
break
}
}
}
var size = {"metric":"pct", "text":"100"};
componentsInfo[0].presentation.height = size;
componentsInfo[0].presentation.width = size;
if(mf.Utils.existsAndIsFalse(componentsInfo[0].presentation.display_title)) {
componentsInfo[0].presentation.title = ""
}
return componentsInfo
};
goog.provide("mf.ui.TabsPopupContainer");
goog.require("mf.ui.PopupContainer");
mf.ui.TabsPopupContainer = function(name, showsListTab) {
goog.base(this, name);
if(showsListTab) {
this._showsListTab = true
}
};
goog.inherits(mf.ui.TabsPopupContainer, mf.ui.PopupContainer);
mf.ui.TabsPopupContainer.prototype.isTabsPopup = true;
mf.ui.TabsPopupContainer.prototype._comInfo = null;
mf.ui.TabsPopupContainer.prototype._linkText = null;
mf.ui.TabsPopupContainer.prototype._popupContainerIndex = null;
mf.ui.TabsPopupContainer.prototype._showsListTab = false;
mf.ui.TabsPopupContainer.prototype.linkComponentInfo = {"component_title":"", "data":[], "data_type":"CASE_INSENSITIVE_STRING", "label":"", "name":"comp_go_to_listing", "result":"SUCCESS", "type":"name_value_pair"};
mf.ui.TabsPopupContainer.prototype.prepareOpenPageLinkData = function(comInfo, opt_text) {
var text = this._linkText || opt_text || this.getContainerTitleText();
if(this.parentElement) {
if(this.parentElement.opt_tabsPopupTitle) {
text = this.parentElement.opt_tabsPopupTitle
}else {
this.parentElement.opt_tabsPopupTitle = text
}
}
if(!comInfo) {
comInfo = this._comInfo
}else {
this._comInfo = comInfo
}
var leftClick = {"ability":true, "event_type":comInfo.event_type, "group_by":comInfo.group_by, "target_id":comInfo.targetID, "source_id":comInfo.source_id};
var data = [{"color":"default", "formatting":"", "label":"", "left_click":leftClick, "value":"Go to listing for these " + text, "go_to_listing":true}];
this.linkComponentInfo.data = data
};
mf.ui.TabsPopupContainer.prototype.setLinkComponentData = function(comInfo, opt_text) {
if(opt_text) {
this._linkText = opt_text
}
if(!comInfo && !this._comInfo) {
return
}
this.prepareOpenPageLinkData(comInfo, opt_text);
var openPageLinkComp = this.components[mf.commands.OpenTabsPopupCommand.constants.LINK_COMPONENT_NAME];
var self = this;
setTimeout(function() {
openPageLinkComp.setData(self.linkComponentInfo)
}, 0)
};
mf.ui.TabsPopupContainer.prototype.getContainerIndex = function() {
return this._popupContainerIndex
};
mf.ui.TabsPopupContainer.prototype.setConatinerIndex = function(value) {
this._popupContainerIndex = value
};
mf.ui.TabsPopupContainer.prototype.setShowsListTab = function() {
this._showsListTab = true
};
mf.ui.TabsPopupContainer.prototype.checkIfShowsListTab = function() {
return this._showsListTab
};
mf.ui.TabsPopupContainer.prototype.setComponentWidth = function(compElement, width) {
var reducer = 12;
goog.style.setWidth(compElement, width - reducer)
};
goog.provide("mf.ui.page.PageArchitectRenderer");
mf.ui.page.PageArchitectRenderer = function() {
};
goog.addSingletonGetter(mf.ui.page.PageArchitectRenderer);
mf.ui.page.PageArchitectRenderer.prototype.createDom = function(parent) {
var dom = goog.dom.createDom;
parent._globalWrapperDIV = dom("DIV", "b-pageArchitect-globalWrapper");
return parent._globalWrapperDIV
};
mf.ui.page.PageArchitectRenderer.prototype.measuringSize = function(parent) {
parent._globalWrapperDIV.style.display = "none";
var contentSize = goog.style.getContentBoxSize(document.getElementById("displayArea"));
parent._globalWrapperDIV.style.display = "block";
return contentSize
};
goog.provide("mf.ui.page.PageArchitect");
goog.require("goog.object");
goog.require("goog.dom");
goog.require("mf.ui.page.PageArchitectRenderer");
goog.require("mf.constants");
goog.require("goog.Disposable");
mf.ui.page.PageArchitect = function(dashboard, layoutData, elementsInfo, showStates) {
goog.base(this);
this.renderer_ = mf.ui.page.PageArchitectRenderer.getInstance();
this._dashboard = dashboard;
this.layoutData = layoutData;
this.elementsInfo = elementsInfo;
this.showStates = showStates
};
goog.inherits(mf.ui.page.PageArchitect, goog.Disposable);
mf.ui.page.PageArchitect.MIN_RESIZING_WIDTH = 50;
mf.ui.page.PageArchitect.MIN_RESIZING_HEIGHT = 50;
mf.ui.page.PageArchitect.MINIMIZED_CONTAINER_HEIGHT = 28;
mf.ui.page.PageArchitect.prototype.holes = null;
mf.ui.page.PageArchitect.prototype.colsShiftX = null;
mf.ui.page.PageArchitect.prototype.rowsShiftY = null;
mf.ui.page.PageArchitect.prototype.colsFixedWidth = null;
mf.ui.page.PageArchitect.prototype.colsPercentWidth = null;
mf.ui.page.PageArchitect.prototype.rowsFixedHeight = null;
mf.ui.page.PageArchitect.prototype.rowsPercentHeight = null;
mf.ui.page.PageArchitect.prototype._title = null;
mf.ui.page.PageArchitect.prototype._availableSize = null;
mf.ui.page.PageArchitect.prototype._maxRowSpan = 1;
mf.ui.page.PageArchitect.prototype._maxColSpan = 1;
mf.ui.page.PageArchitect.prototype._containerNamesForMultReplace = null;
mf.ui.page.PageArchitect.prototype.reconstruct = function() {
this._clean();
this._processingInputData();
var allContainers = this.showStates.getAllContainers();
this._preCalculatingSizes(allContainers);
this._calculatingSummarySizes();
var availableSize = this.getRenderer().measuringSize(this);
var haveExtreme = this.showStates.extremeExpandOn();
if(haveExtreme) {
var heightOfMinimizedDepo = mf.ui.page.PageArchitect.MINIMIZED_CONTAINER_HEIGHT * this.showStates.numberWhich(mf.ui.page.containerStates.flags.IN_MINIMIZED_AREA)
}else {
var heightOfMinimizedDepo = 0
}
var heightOfActiveDepo = availableSize.height - heightOfMinimizedDepo;
this._transformPercentsToPixels(availableSize.width, heightOfActiveDepo);
this.showStates.forEachWhich(mf.ui.page.containerStates.flags.ANY, this._calculateCellMetrics, this);
if(!this.showStates.getNoMaximizedElement()) {
this._processSpecialMax = true;
this._processSpecialMaximization()
}
goog.array.extend(this.holes, this.showStates.newHolesList());
this._contractionOfTheHolesInActiveDepo();
if(goog.isDefAndNotNull(this._containerNamesForMultReplace) && this._containerNamesForMultReplace.length > 0) {
var containerNames = this._containerNamesForMultReplace;
var arrContOfMultReplace = [];
var isContExists = false;
for(var j = 0;j < allContainers.length;j++) {
if(allContainers[j].elName == containerNames[0]) {
isContExists = true
}
if(isContExists) {
arrContOfMultReplace.push(allContainers[j]);
allContainers[j].hasTab = true
}
}
this._plotMultReplaceWithActiveDepo(arrContOfMultReplace)
}else {
this._plotActiveDepo()
}
this._hideUnactiveDepo();
this._plotMinimizedDepo(availableSize.width, heightOfActiveDepo);
this._processSpecialMax = false
};
mf.ui.page.PageArchitect.prototype._plotMultReplaceWithActiveDepo = function(contMultReplace) {
var numOfContName = contMultReplace.length;
var topContWithTab = contMultReplace[0];
this.showStates.forEachWhich(mf.ui.page.containerStates.flags.IN_MAIN_AREA, function(descriptor) {
var container = this._dashboard.getContainer(descriptor.elName);
if(container) {
this._addStateClass(container);
var styles = {left:(descriptor.left + mf.ui.Page.PADDING_BETWEEN_CONTAINERS | 0) + "px", top:(descriptor.top + mf.ui.Page.PADDING_BETWEEN_CONTAINERS | 0) + "px", width:(descriptor.width - mf.ui.Page.PADDING_BETWEEN_CONTAINERS | 0) + "px", height:(descriptor.height - mf.ui.Page.PADDING_BETWEEN_CONTAINERS | 0) + "px", display:""};
var calculatedHeight = false;
if(container.containerData.details && container.containerData.details.presentation && container.containerData.details.presentation.height) {
calculatedHeight = true
}
if(!calculatedHeight) {
for(var i = 0;i < contMultReplace.length;i++) {
if(descriptor.elName == contMultReplace[i].elName) {
styles.height = (descriptor.height / numOfContName - mf.ui.Page.PADDING_BETWEEN_CONTAINERS | 0) + "px";
if(i) {
styles = {left:(topContWithTab.left + mf.ui.Page.PADDING_BETWEEN_CONTAINERS | 0) + "px", top:(topContWithTab.height / numOfContName * i + mf.ui.Page.PADDING_BETWEEN_CONTAINERS | 0) + "px", width:(topContWithTab.width - mf.ui.Page.PADDING_BETWEEN_CONTAINERS | 0) + "px", height:(topContWithTab.height / numOfContName - mf.ui.Page.PADDING_BETWEEN_CONTAINERS | 0) + "px", display:""}
}
}
}
}
container.setStyle(styles)
}
}, this)
};
mf.ui.page.PageArchitect.prototype.setContainerNamesForMultReplace = function(contName) {
this._containerNamesForMultReplace = contName
};
mf.ui.page.PageArchitect.prototype._hideUnactiveDepo = function() {
if(mf.Utils.existsAndIsTrue(this._processSpecialMax)) {
this.showStates.forEachWhich(false, function(descriptor) {
var container = this._dashboard.getContainer(descriptor.elName);
if(container && !descriptor.isInMainArea) {
var styles = {display:"none"};
container.setStyle(styles)
}
}, this)
}
this.showStates.forEachWhich(mf.ui.page.containerStates.flags.ANY, function(descriptor) {
var container = this._dashboard.getContainer(descriptor.elName);
if(container && descriptor.state === mf.constants.showStates.HIDDEN) {
var styles = {display:"none"};
container.setStyle(styles)
}
}, this)
};
mf.ui.page.PageArchitect.prototype._processSpecialMaximization = function() {
var descriptors = this.showStates.getAllContainers();
var expanded = {};
for(var i = 0;i < descriptors.length;i++) {
if(!(descriptors[i].state == mf.constants.showStates.COLLAPSE)) {
descriptors[i].isInMainArea = true;
descriptors[i].isInMinimizedArea = false
}
if(descriptors[i].state == mf.constants.showStates.EXPAND) {
expanded = descriptors[i]
}
}
for(i = 0;i < descriptors.length;i++) {
var current = descriptors[i];
var container = this._dashboard.getContainer(current.elName);
if(container && container.getOptionalStyle(mf.ui.Container.Constants.Style.DO_NOT_COLLAPSE)) {
continue
}
if(current.elName != expanded.elName) {
var curLeft = current.left | 0;
var curRight = current.right | 0;
var expLeft = expanded.left | 0;
var expRight = expanded.right | 0;
if(curLeft < expLeft && curRight > expLeft) {
var newWidth = current.width - current.right + expanded.left;
if(newWidth < mf.ui.page.PageArchitect.MIN_RESIZING_WIDTH) {
current.isInMainArea = false
}
this.holes.push(mf.Utils.createHole(current.top, current.right, current.bottom, expanded.left));
current.width = newWidth;
current.right = expanded.left;
continue
}
if(curLeft >= expLeft && curRight <= expRight) {
current.isInMainArea = false;
continue
}
if(curLeft >= expLeft && curLeft < expRight && curRight > expRight) {
var dif = expanded.right - current.left;
if(current.width - dif < mf.ui.page.PageArchitect.MIN_RESIZING_WIDTH) {
current.isInMainArea = false;
continue
}
this.holes.push(mf.Utils.createHole(current.top, expanded.right, current.bottom, current.left));
current.left += dif;
current.width -= dif
}
}
}
};
mf.ui.page.PageArchitect.prototype._specialHoleProcessor = function() {
if(goog.isArray(this.holes) && !goog.array.isEmpty(this.holes) && this.holes.length > 1) {
for(var i = 0;i < this.holes.length - 1;i++) {
var currentHole = this.holes[i];
for(var k = i + 1;k < this.holes.length;k++) {
var nextHole = this.holes[k];
if((currentHole.top | 0) == (nextHole.top | 0) && (currentHole.bottom | 0) == (nextHole.bottom | 0)) {
if((currentHole.right | 0) == (nextHole.left | 0)) {
currentHole.right = nextHole.right;
goog.array.remove(this.holes, nextHole);
this._specialHoleProcessor()
}
if((currentHole.left | 0) == (nextHole.right | 0)) {
currentHole.left = nextHole.left;
goog.array.remove(this.holes, nextHole);
this._specialHoleProcessor()
}
}
}
}
}
};
mf.ui.page.PageArchitect.prototype._clean = function() {
this.colsFixedWidth = [];
this.colsPercentWidth = [];
this.rowsFixedHeight = [];
this.rowsPercentHeight = [];
this.colsShiftX = [];
this.rowsShiftY = [];
this.summaryFixedWidth = this.summaryPercentWidth = 0;
this.summaryFixedHeight = this.summaryPercentHeight = 0;
this.holes = [];
this._maxRowSpan = 1;
this._maxColSpan = 1
};
mf.ui.page.PageArchitect.prototype._plotActiveDepo = function() {
this.showStates.forEachWhich(mf.ui.page.containerStates.flags.IN_MAIN_AREA, function(descriptor) {
var container = this._dashboard.getContainer(descriptor.elName);
if(container) {
this._addStateClass(container);
var styles = {left:(descriptor.left + mf.ui.Page.PADDING_BETWEEN_CONTAINERS | 0) + "px", top:(descriptor.top + mf.ui.Page.PADDING_BETWEEN_CONTAINERS | 0) + "px", width:(descriptor.width - mf.ui.Page.PADDING_BETWEEN_CONTAINERS | 0) + "px", height:(descriptor.height - mf.ui.Page.PADDING_BETWEEN_CONTAINERS | 0) + "px", display:""};
container.setStyle(styles)
}
}, this)
};
mf.ui.page.PageArchitect.prototype._addStateClass = function(container) {
if(goog.isDefAndNotNull(descriptor)) {
var element = container.getElement();
goog.dom.classes.remove(element, "normal-state", "collapsed-state", "expanded-state");
var states = mf.constants.showStates;
switch(descriptor.state) {
case states.COLLAPSE:
goog.dom.classes.add(element, "collapsed-state");
break;
case states.NORMAL:
goog.dom.classes.add(element, "normal-state");
break;
case states.EXPAND:
goog.dom.classes.add(element, "expanded-state");
break
}
}
};
mf.ui.page.PageArchitect.prototype._plotMinimizedDepo = function(availableWidth, shiftFromTop) {
var haveExtreme = this.showStates.extremeExpandOn();
this.showStates.forEachWhich(mf.ui.page.containerStates.flags.IN_MINIMIZED_AREA, function(descriptor) {
var container = this._dashboard.getContainer(descriptor.elName);
if(container) {
var styles = {left:mf.ui.Page.PADDING_BETWEEN_CONTAINERS + "px", top:shiftFromTop + mf.ui.Page.PADDING_BETWEEN_CONTAINERS + "px", width:availableWidth - mf.ui.Page.PADDING_BETWEEN_CONTAINERS + "px", height:mf.ui.page.PageArchitect.MINIMIZED_CONTAINER_HEIGHT - mf.ui.Page.PADDING_BETWEEN_CONTAINERS + "px"};
if(!haveExtreme) {
styles.display = "none"
}else {
styles.display = ""
}
container.setStyle(styles);
shiftFromTop += mf.ui.page.PageArchitect.MINIMIZED_CONTAINER_HEIGHT
}
}, this)
};
mf.ui.page.PageArchitect.prototype._processingInputData = function() {
var rowN, cellN, numDefinesInThisRow, metrics, cells, isActive;
var descriptorCopy, availableCellX, X, Y, spanes;
var orderNumberInData = 0;
var alreadyBusy = [];
var numRowsInData = this.layoutData.row.length;
this.numOfHoles = 0;
for(rowN = 0;rowN < numRowsInData;rowN++) {
cells = this.layoutData.row[rowN].cell;
numDefinesInThisRow = cells.length;
if(!alreadyBusy[rowN]) {
alreadyBusy[rowN] = []
}
for(cellN = 0;cellN < numDefinesInThisRow;cellN++) {
availableCellX = cellN;
while(alreadyBusy[rowN][availableCellX]) {
availableCellX++
}
descriptorCopy = this.showStates.setGeometry(orderNumberInData, this.elementsInfo[orderNumberInData], cells[cellN], rowN, availableCellX);
var currentRowSpan = descriptorCopy.rowspan;
this._maxRowSpan = Math.max(currentRowSpan, this._maxRowSpan);
var currentColSpan = descriptorCopy.colspan;
this._maxColSpan = Math.max(currentColSpan, this._maxColSpan);
for(Y = rowN;Y < rowN + currentRowSpan;Y++) {
if(!goog.isDef(alreadyBusy[Y])) {
alreadyBusy[Y] = []
}
for(X = availableCellX;X < availableCellX + currentColSpan;X++) {
alreadyBusy[Y][X] = true
}
}
orderNumberInData++
}
}
};
mf.ui.page.PageArchitect.prototype._preCalculatingSizes = function(descriptors) {
var heightBeenProcessed = [];
var widthBeenProcessed = [];
for(var i = 1;i <= this._maxRowSpan;i++) {
for(var j = 0;j < descriptors.length;j++) {
var descriptor = descriptors[j];
var sizePerOneCell = descriptor.rowspan == i ? Math.floor(descriptor.height / descriptor.rowspan) : 0;
if(descriptor.isVerticalResizable) {
this._saveCellMaxSize(this.rowsPercentHeight, descriptor.Y, descriptor.Y + descriptor.rowspan, sizePerOneCell, heightBeenProcessed)
}else {
this._saveCellMaxSize(this.rowsFixedHeight, descriptor.Y, descriptor.Y + descriptor.rowspan, sizePerOneCell, heightBeenProcessed)
}
}
var maxArrayLength = Math.max(this.rowsPercentHeight.length, this.rowsFixedHeight.length);
for(var n = 0;n < maxArrayLength;n++) {
heightBeenProcessed[n] = !!(heightBeenProcessed[n] || this.rowsPercentHeight[n] || this.rowsFixedHeight[n])
}
}
for(var i = 1;i <= this._maxColSpan;i++) {
for(var j = 0;j < descriptors.length;j++) {
var descriptor = descriptors[j];
if(this._containerNamesForMultReplace && descriptor.isHorizontalResizable) {
descriptor.width = descriptor.widthPct
}
sizePerOneCell = descriptor.colspan == i ? Math.floor(descriptor.width / descriptor.colspan) : 0;
if(descriptor.isHorizontalResizable) {
this._saveCellMaxSize(this.colsPercentWidth, descriptor.X, descriptor.X + descriptor.colspan, sizePerOneCell, widthBeenProcessed)
}else {
this._saveCellMaxSize(this.colsFixedWidth, descriptor.X, descriptor.X + descriptor.colspan, sizePerOneCell, widthBeenProcessed)
}
}
var maxArrayLength = Math.max(this.colsPercentWidth.length, this.colsFixedWidth.length);
for(var n = 0;n < maxArrayLength;n++) {
widthBeenProcessed[n] = !!(widthBeenProcessed[n] || this.colsPercentWidth[n] || this.colsFixedWidth[n])
}
}
};
mf.ui.page.PageArchitect.prototype._calculatingSummarySizes = function() {
for(var cellN = 0;cellN < this.colsFixedWidth.length;cellN++) {
this.summaryFixedWidth += this.colsFixedWidth[cellN] || 0
}
for(cellN = 0;cellN < this.colsPercentWidth.length;cellN++) {
this.summaryPercentWidth += this.colsPercentWidth[cellN] || 0
}
for(cellN = 0;cellN < this.rowsFixedHeight.length;cellN++) {
this.summaryFixedHeight += this.rowsFixedHeight[cellN] || 0
}
for(cellN = 0;cellN < this.rowsPercentHeight.length;cellN++) {
this.summaryPercentHeight += this.rowsPercentHeight[cellN] || 0
}
};
mf.ui.page.PageArchitect.prototype._calculateCellMetrics = function(descriptorCopy) {
var height = 0;
for(var n = descriptorCopy.Y;n < descriptorCopy.Y + descriptorCopy.rowspan;n++) {
height += this.rowsFixedHeight[n] || 0
}
var width = 0;
for(var n = descriptorCopy.X;n < descriptorCopy.X + descriptorCopy.colspan;n++) {
width += this.colsFixedWidth[n] || 0
}
var options = {top:this.rowsShiftY[descriptorCopy.Y] || 0, left:this.colsShiftX[descriptorCopy.X] || 0, height:height, width:width, heightMetric:"px", widthMetric:"px"};
options.right = options.left + options.width;
options.bottom = options.top + options.height;
this.showStates.setMultiValue(descriptorCopy.index, options)
};
mf.ui.page.PageArchitect.prototype._transformPercentsToPixels = function(availableWidth, availableHeight) {
var cellN, rowN, numCells;
var shiftX = 0;
var shiftY = 0;
var widthForResizingCells = Math.max(availableWidth - this.summaryFixedWidth, mf.ui.page.PageArchitect.MIN_RESIZING_WIDTH);
var heightForResizingCells = Math.max(availableHeight - this.summaryFixedHeight, mf.ui.page.PageArchitect.MIN_RESIZING_HEIGHT);
var widthPerOnePercent = widthForResizingCells / this.summaryPercentWidth;
var heightPerOnePercent = heightForResizingCells / this.summaryPercentHeight;
numCells = Math.max(this.colsFixedWidth.length, this.colsPercentWidth.length);
for(cellN = 0;cellN < numCells;cellN++) {
if(!this.colsFixedWidth[cellN] && this.colsPercentWidth[cellN]) {
this.colsFixedWidth[cellN] = widthPerOnePercent * this.colsPercentWidth[cellN]
}
this.colsShiftX[cellN] = shiftX;
shiftX += this.colsFixedWidth[cellN]
}
numCells = Math.max(this.rowsFixedHeight.length, this.rowsPercentHeight.length);
for(rowN = 0;rowN < numCells;rowN++) {
if(!this.rowsFixedHeight[rowN] && this.rowsPercentHeight[rowN]) {
this.rowsFixedHeight[rowN] = heightPerOnePercent * this.rowsPercentHeight[rowN]
}
this.rowsShiftY[rowN] = shiftY;
shiftY += this.rowsFixedHeight[rowN]
}
};
mf.ui.page.PageArchitect.prototype._saveCellMaxSize = function(list, fromN, toN, value, beenProcessed) {
for(var n = fromN;n < toN;n++) {
if(!mf.Utils.existsAndIsTrue(beenProcessed[n])) {
list[n] = Math.max(list[n] || 0, parseInt(value))
}
}
};
mf.ui.page.PageArchitect.prototype._contractionOfTheHolesInActiveDepo = function() {
if(this._processSpecialMax) {
this._specialHoleProcessor()
}
do {
this._mergingOfTheHoles();
var success = false;
for(var i = 0;i < this.holes.length && !success;i++) {
success = this._contraction(this.holes[i]);
if(success) {
this.holes[i] = false;
this._deleteProcessedHole()
}
}
}while(success)
};
mf.ui.page.PageArchitect.prototype._mergingOfTheHoles = function() {
var currHole, i, k, r, rule, holeList;
var mergeRules = [{side1:"left", side2:"right", self:"bottom", neighbor:"top", move:"bottom"}, {side1:"left", side2:"right", self:"top", neighbor:"bottom", move:"top"}, {side1:"top", side2:"bottom", self:"right", neighbor:"left", move:"right"}, {side1:"top", side2:"bottom", self:"left", neighbor:"right", move:"left"}];
do {
var notYetMerge = true;
var num = this.holes.length;
for(i = 0;i < num - 1 && notYetMerge;i++) {
currHole = this.holes[i];
for(k = i + 1;k < num && notYetMerge;k++) {
neighborHole = this.holes[k];
for(r = 0;r < mergeRules.length && notYetMerge;r++) {
rule = mergeRules[r];
if(currHole[rule.side1] == neighborHole[rule.side1] && currHole[rule.side2] == neighborHole[rule.side2] && currHole[rule.self] == neighborHole[rule.neighbor]) {
currHole[rule.move] = neighborHole[rule.move];
this.holes[k] = false;
notYetMerge = false
}
}
}
}
if(!notYetMerge) {
this._deleteProcessedHole()
}
}while(!notYetMerge)
};
mf.ui.page.PageArchitect.prototype._deleteProcessedHole = function() {
var holeList = [];
var numOfHoles = this.holes.length;
for(var i = 0;i < numOfHoles;i++) {
if(this.holes[i] !== false) {
holeList.push(this.holes[i])
}
}
this.holes = holeList
};
mf.ui.page.PageArchitect.prototype._contraction = function(hole) {
var success = false;
var maxPrevPct = 0;
var maxPostPct = 0;
var neighbors = {prev:[], post:[]};
var rules = [{side1:"left", side2:"right", border1:"bottom", border2:"top", sorter:"top", prop:"heightPct", dim:"height", cutting:"vertical"}, {side1:"top", side2:"bottom", border1:"right", border2:"left", sorter:"left", prop:"widthPct", dim:"width", cutting:"horizontally"}];
for(var i = 0;i < rules.length;i++) {
var rule = rules[i];
this.showStates.forEachWhich(mf.ui.page.containerStates.flags.IN_MAIN_AREA, function(eltCopy) {
if(hole[rule.side1] <= eltCopy[rule.side1] && hole[rule.side2] >= eltCopy[rule.side2]) {
if(eltCopy[rule.border1] == hole[rule.border2]) {
neighbors.prev.push(eltCopy)
}
if(eltCopy[rule.border2] == hole[rule.border1]) {
neighbors.post.push(eltCopy)
}
}
}, this);
neighbors.prev.sort(function(a, b) {
return a[rule.sorter] - b[rule.sorter]
});
neighbors.post.sort(function(a, b) {
return a[rule.sorter] - b[rule.sorter]
});
for(var k = 0;k < neighbors.prev.length;k++) {
maxPrevPct = Math.max(maxPrevPct, neighbors.prev[k][rule.prop])
}
for(var k = 0;k < neighbors.post.length;k++) {
maxPostPct = Math.max(maxPostPct, neighbors.post[k][rule.prop])
}
if(maxPrevPct + maxPostPct > 0) {
var posOfCutting = hole[rule.border2] + Math.floor((hole[rule.border1] - hole[rule.border2]) * maxPrevPct / (maxPrevPct + maxPostPct));
this._cutting(hole, neighbors, posOfCutting, rule.cutting);
success = true;
break
}else {
if(neighbors.post.length) {
this._move(hole, neighbors, rule.cutting);
success = true;
break
}
}
}
return success
};
mf.ui.page.PageArchitect.prototype._cutting = function(hole, neighborList, posOfCutting, ruleIndex) {
var neighbor;
var rules = {vertical:{prev:{startSide:"left", holeCut:"bottom", staticPos:"top", endSide:"right", dim:"height"}, post:{startSide:"left", holeCut:"top", staticPos:"bottom", endSide:"right", dim:"height"}}, horizontally:{prev:{startSide:"top", holeCut:"right", staticPos:"left", endSide:"bottom", dim:"width"}, post:{startSide:"top", holeCut:"left", staticPos:"right", endSide:"bottom", dim:"width"}}};
for(var listName in rules[ruleIndex]) {
var rule = rules[ruleIndex][listName];
var currPosition = hole[rule.startSide];
var neighborSet = neighborList[listName];
for(var i = 0;i < neighborSet.length;i++) {
neighbor = neighborSet[i];
if(neighbor[rule.startSide] > currPosition) {
var newHole = {};
newHole[rule.startSide] = currPosition;
newHole[rule.holeCut] = posOfCutting;
newHole[rule.staticPos] = hole[rule.staticPos];
newHole[rule.endSide] = neighbor[rule.startSide];
this.holes.push(newHole)
}
var index = neighbor.index;
this.showStates.setValue(index, rule.holeCut, posOfCutting);
this.showStates.correctGeometry(index);
currPosition = neighbor[rule.endSide]
}
if(neighborSet.length && neighbor[rule.endSide] < hole[rule.endSide]) {
var newHole = {};
newHole[rule.startSide] = currPosition;
newHole[rule.holeCut] = posOfCutting;
newHole[rule.staticPos] = hole[rule.staticPos];
newHole[rule.endSide] = hole[rule.endSide];
this.holes.push(newHole)
}
}
};
mf.ui.page.PageArchitect.prototype._move = function(hole, neighborList, ruleIndex) {
var neighbor;
var rules = {vertical:{startSide:"left", holeCut:"top", staticPos:"bottom", endSide:"right", dim:"height"}, horizontally:{startSide:"top", holeCut:"left", staticPos:"right", endSide:"bottom", dim:"width"}};
var rule = rules[ruleIndex];
var currPosition = hole[rule.startSide];
var neighborSet = neighborList.post;
var newHole = {};
for(var i = 0;i < neighborSet.length;i++) {
neighbor = neighborSet[i];
var holeSize = hole[rule.staticPos] - hole[rule.holeCut];
var newNeighborSize = {};
newNeighborSize[rule.holeCut] = neighbor[rule.holeCut] - holeSize;
newNeighborSize[rule.staticPos] = neighbor[rule.staticPos] - holeSize;
if(neighbor[rule.startSide] > currPosition) {
newHole = {};
newHole[rule.startSide] = currPosition;
newHole[rule.holeCut] = hole[rule.holeCut];
newHole[rule.staticPos] = hole[rule.staticPos];
newHole[rule.endSide] = neighbor[rule.startSide];
this.holes.push(newHole)
}
var index = neighbor.index;
this.showStates.setValue(index, rule.holeCut, newNeighborSize[rule.holeCut]);
this.showStates.setValue(index, rule.staticPos, newNeighborSize[rule.staticPos]);
this.showStates.correctGeometry(index);
newHole = {};
newHole[rule.startSide] = neighbor[rule.startSide];
newHole[rule.holeCut] = newNeighborSize[rule.staticPos];
newHole[rule.staticPos] = newNeighborSize[rule.staticPos] + holeSize;
newHole[rule.endSide] = neighbor[rule.endSide];
this.holes.push(newHole);
currPosition = neighbor[rule.endSide]
}
if(neighborSet.length && neighbor[rule.endSide] < hole[rule.endSide]) {
newHole = {};
newHole[rule.startSide] = currPosition;
newHole[rule.holeCut] = hole[rule.holeCut];
newHole[rule.staticPos] = hole[rule.staticPos];
newHole[rule.endSide] = hole[rule.endSide];
this.holes.push(newHole)
}
};
mf.ui.page.PageArchitect.prototype.createDom = function() {
this.element_ = this.getRenderer().createDom(this)
};
mf.ui.page.PageArchitect.prototype.getElement = function() {
return this.element_
};
mf.ui.page.PageArchitect.prototype.getRenderer = function() {
return this.renderer_
};
mf.ui.page.PageArchitect.prototype.addTitleToDispose = function(title) {
if(goog.isNull(this._title)) {
this._title = []
}
this._title.push(title)
};
mf.ui.page.PageArchitect.prototype.disposeInternal = function() {
this._containerNamesForMultReplace = null;
if(this._title) {
if(goog.isArray(this._title)) {
goog.array.forEach(this._title, function(title) {
title.dispose()
})
}
delete this._title
}
goog.base(this, "disposeInternal")
};
mf.ui.page.PageArchitect.prototype.callPlotActiveDepo = function() {
this._plotActiveDepo()
};
goog.provide("mf.filter.FilterPropertySheetBuildingStrategy");
goog.require("mf.filter.FilterBuildingStrategy");
goog.require("mf.FilterStorage");
mf.filter.FilterPropertySheetBuildingStrategy = function() {
};
goog.inherits(mf.filter.FilterPropertySheetBuildingStrategy, mf.filter.FilterBuildingStrategy);
goog.addSingletonGetter(mf.filter.FilterPropertySheetBuildingStrategy);
mf.filter.FilterPropertySheetBuildingStrategy.prototype.getDrillDownFilter = function(parent, commandType, opt_isSelfTarget, opt_useDataSrc) {
return this._getUpdateDrillDownFilter(parent)
};
mf.filter.FilterPropertySheetBuildingStrategy.prototype._getUpdateDrillDownFilter = function(parent) {
var dataField = parent;
var nameValuePairWidget = parent.getParent();
var widgetData = nameValuePairWidget.getData();
var elementData = widgetData.data[dataField.filterValue];
var value = dataField.value;
if(elementData.left_click.use_key_row) {
var objectPropertySheetContainer = mf.Utils.getParentByRole(parent, "objectPropertySheet");
value = objectPropertySheetContainer.rowKeyValue
}
var filterName = elementData.column_name;
var filter = new mf.ChainFilter;
if(filterName) {
var dtype = mf.core.getInstance().getAQSProxy().getDeviceType(filterName);
var filterObj = new mf.FilterStorage({name:elementData.column_name, dtype:dtype, value:value, operator:"equals"});
filterObj.isDrillDown = true;
filter.addFilter(filterObj)
}
return filter
};
goog.provide("mf.ui.ObjectPropertySheet");
goog.require("mf.ui.PopupContainer");
goog.require("mf.filter.FilterPropertySheetBuildingStrategy");
goog.require("goog.style");
goog.require("goog.events.EventType");
mf.ui.ObjectPropertySheet = function(dataSrc, dependencies, guiFactory, closeListener) {
mf.ui.PopupContainer.call(this, "___");
this.dataSrc = dataSrc;
this.dependencies = dependencies;
this._GUIFactory = guiFactory;
this._closeListener = closeListener;
this._optionalStyle[mf.ui.Container.Constants.Style.SUMMARY_PANE] = true;
this._modality = true;
this._autoClose = false
};
goog.inherits(mf.ui.ObjectPropertySheet, mf.ui.PopupContainer);
mf.ui.ObjectPropertySheet.prototype._role = "objectPropertySheet";
mf.ui.ObjectPropertySheet.prototype._position = 0;
mf.ui.ObjectPropertySheet.prototype.rowKeyValue = null;
mf.ui.ObjectPropertySheet.prototype.createDom = function() {
goog.base(this, "createDom");
goog.style.setStyle(this.element_, "display", "none");
goog.dom.classes.add(this.element_, "b-container-wrapper_object-property-sheet");
goog.dom.classes.add(this._wrapperEl, "b-container_object-property-sheet")
};
mf.ui.ObjectPropertySheet.prototype.setData = function(_data, rowKeyValue) {
this.rowKeyValue = rowKeyValue;
var self = this;
this.showCloseButton(true, false, function() {
self._OnCloseClick()
});
var data = _data[0];
this.setSubTitleText(data.component_title);
this.name = data.name;
var componentData = data.data;
var componentsInfo = {};
for(var key in componentData) {
var componentInfo = componentData[key];
if(typeof componentsInfo[componentInfo.category] === "undefined") {
componentsInfo[componentInfo.category] = []
}
componentsInfo[componentInfo.category].push(componentInfo)
}
var componentDefinitionData = {"name":data.name, "type":data.type, "presentation":{can_be_minimized:"true"}, "datasrc":this.dataSrc, "dependencies":this.dependencies, "events":{}};
this.clearComponents();
var max_width = 0;
for(var key in componentsInfo) {
if(this.getOptionalStyle(mf.ui.Container.Constants.Style.SUMMARY_PANE)) {
max_width = this.findLongestLabelInSummarypaneMenu(componentsInfo[key], max_width)
}
}
this.addWidthData(componentsInfo, max_width);
for(var componentTitle in componentsInfo) {
var componentsCommonAQSData = {name:data.name, result:data.result, type:data.type, data_type:data.data_type, component_title:null, data:null, align:"left"};
var componentName = data.name + "_" + componentTitle;
componentDefinitionData.name = componentName;
componentsCommonAQSData.name = componentName;
componentsCommonAQSData.component_title = componentTitle == "" ? "No category" : componentTitle;
componentsCommonAQSData.data = componentsInfo[componentTitle];
var component = this._GUIFactory.createComponent(componentDefinitionData, mf.filter.FilterPropertySheetBuildingStrategy.getInstance());
this.addComponent(component, true);
component.setData(componentsCommonAQSData)
}
};
mf.ui.ObjectPropertySheet.prototype.findLongestLabelInSummarypaneMenu = function(components, max_width) {
for(var i = 0;i < components.length;i++) {
var label = components[i].label;
var size = this.getTextLength(components[i].label, "a");
if(size > max_width) {
max_width = size
}
}
return max_width
};
mf.ui.ObjectPropertySheet.prototype.getTextLength = function(child, spaceCharacter) {
var size = mf.Utils.getTextSize(child + ":" + spaceCharacter);
if(goog.isDefAndNotNull(size)) {
return size.width
}
return 0
};
mf.ui.ObjectPropertySheet.prototype._OnCloseClick = function() {
this.setVisible(false);
if(this._closeListener) {
this._closeListener()
}
};
mf.ui.ObjectPropertySheet.prototype.clearComponents = function() {
if(this.components) {
goog.object.forEach(this.components, function(component) {
component.dispose();
this.removeChild(component, true)
}, this)
}
this.components = []
};
mf.ui.ObjectPropertySheet.prototype.setVisible = function(isVisible) {
this.element_.style.display = isVisible ? "" : "none";
this._position = this.element_.style.top
};
mf.ui.ObjectPropertySheet.prototype.isVisible = function() {
if(this.isDisposed()) {
return false
}
return this.element_.style.display != "none"
};
mf.ui.ObjectPropertySheet.prototype.getFieldName = function(dataField) {
var fieldName = "";
if(dataField) {
fieldName = dataField.getFieldName()
}
return fieldName
};
mf.ui.ObjectPropertySheet.prototype.getDeviceType = function(dataField) {
var deviceType = "";
if(dataField) {
deviceType = dataField.getDeviceType()
}
return deviceType
};
mf.ui.ObjectPropertySheet.prototype.addWidthData = function(componentsInfo, max_width) {
for(var key in componentsInfo) {
var compInfo = componentsInfo[key];
if(goog.isDefAndNotNull(compInfo)) {
for(var i = 0;i < compInfo.length;i++) {
compInfo[i]._width = max_width
}
}
}
};
goog.provide("mf.ui.component.NameValuePairComponentRenderer");
goog.require("mf.Utils");
mf.ui.component.NameValuePairComponentRenderer = function() {
};
goog.addSingletonGetter(mf.ui.component.NameValuePairComponentRenderer);
mf.ui.component.NameValuePairComponentRenderer.prototype.createDom = function(parent) {
var dom = parent.getDomHelper();
var element = dom.createDom("div", "b-mfComponent");
if(parent.getOptionalStyle("error_content")) {
goog.dom.classes.add(element, "error_content")
}
if(parent._presentation) {
if(mf.Utils.existsAndIsTrue(parent._presentation.filter_text_style)) {
goog.dom.classes.add(element, "filter_text")
}
if(goog.isDefAndNotNull(parent._presentation.padding)) {
goog.style.setStyle(element, "padding", parent._presentation.padding + "px")
}
}
return element
};
goog.provide("mf.ui.widget.NameValuePairWidgetRenderer");
mf.ui.widget.NameValuePairWidgetRenderer = function() {
};
goog.addSingletonGetter(mf.ui.widget.NameValuePairWidgetRenderer);
mf.ui.widget.NameValuePairWidgetRenderer.MARGIN_RIGHT = 50;
mf.ui.widget.NameValuePairWidgetRenderer.prototype.createDom = function(parent) {
var dom = parent.getDomHelper();
var element = dom.createDom("div", "b-name-value_pair", parent._table = dom.createDom("table", "main-table"));
if(parent.valueAlignRight) {
goog.dom.classes.add(element, "value-align-right")
}
dom.setProperties(parent._table, {"cellpadding":0, "cellspacing":0});
return element
};
mf.ui.widget.NameValuePairWidgetRenderer.prototype.setWidthForValue = function(parent) {
var component = mf.Utils.getParentByRole(parent, "component");
var dataFields = parent._dataFields;
var labelFields = parent._labelFields;
var compSize = goog.style.getSize(component.parent_.getElement()).width - mf.ui.widget.NameValuePairWidgetRenderer.MARGIN_RIGHT;
if(goog.isDefAndNotNull(dataFields)) {
for(var i = 0;i < dataFields.length;i++) {
var labelSize = goog.style.getSize(labelFields[i].getElement()).width;
var size = compSize - labelSize;
goog.style.setWidth(dataFields[i].getElement(), size);
if(goog.isDefAndNotNull(dataFields[i].getElement().childNodes[0])) {
goog.style.setWidth(dataFields[i].getElement().childNodes[0], size)
}
}
}
};
goog.provide("mf.ui.GoToListingLink");
goog.require("mf.ui.DataField");
mf.ui.GoToListingLink = function(basicData) {
goog.base(this, basicData)
};
goog.inherits(mf.ui.GoToListingLink, mf.ui.DataField);
mf.ui.GoToListingLink.prototype.getFilterForRequest = function(commandType, opt_isSelfTarget, opt_useDataSrc, opt_useParentFilter) {
var filters = goog.base(this, "getFilterForRequest", this, commandType, opt_isSelfTarget, opt_useDataSrc, opt_useParentFilter);
if(filters.filter_list.length > 1) {
for(var i = filters.filter_list.length - 1;i >= 0;i--) {
if(filters.filter_list[i].apply_filter_to_containers) {
filters.filter_list.splice(i, 1)
}
}
}
this._processGoToListingLinkFilters(filters);
return filters
};
mf.ui.GoToListingLink.prototype._processGoToListingLinkFilters = function(filters) {
var tabsPopup = mf.Utils.getParentByRole(this, "container");
var parentCont = tabsPopup.getParent();
if(parentCont) {
var parentContFilters = mf.core.getInstance().getFilterManager().getFilters(parentCont.getName());
if(!parentContFilters.isEmpty() && !filters.isEmpty()) {
filters = mf.ChainFilter.concatChains(filters, parentContFilters)
}
}
};
goog.provide("mf.filter.FilterNameValuePairBuildingStrategy");
goog.require("mf.filter.FilterBuildingStrategy");
goog.require("mf.FilterStorage");
mf.filter.FilterNameValuePairBuildingStrategy = function() {
};
goog.inherits(mf.filter.FilterNameValuePairBuildingStrategy, mf.filter.FilterBuildingStrategy);
goog.addSingletonGetter(mf.filter.FilterNameValuePairBuildingStrategy);
mf.filter.FilterNameValuePairBuildingStrategy.prototype.getDrillDownFilter = function(parent, commandType, opt_isSelfTarget, opt_useDataSrc) {
var dataField = parent;
var dataFieldFilters = dataField.getFilters();
if(!dataFieldFilters.isEmpty()) {
return dataFieldFilters
}
var filter = new mf.ChainFilter;
if(!opt_useDataSrc) {
return filter
}
var component = mf.Utils.getParentByRole(parent, "component");
if(component.getDatasrc().query_type == "list") {
return filter
}
var filterValue;
if(dataField.leftClickInfo) {
filterValue = dataField.leftClickInfo.filter_value
}
if(filterValue == null) {
filterValue = dataField.filterValue
}
var filterObj = new mf.FilterStorage({name:component.getDatasrc().field_name, dtype:component.getDeviceType(), value:filterValue});
filterObj.isDrillDown = true;
filter.addFilter(filterObj);
return filter
};
goog.provide("mf.ui.widget.NameValuePairWidget");
goog.require("mf.ui.widget.Widget");
goog.require("mf.ui.widget.NameValuePairWidgetRenderer");
goog.require("mf.filter.FilterNameValuePairBuildingStrategy");
goog.require("mf.delegateListeners");
goog.require("mf.ui.GoToListingLink");
mf.ui.widget.NameValuePairWidget = function(colThreshold, rowThreshold, opt_filterBuildingStrategy, opt_valueAlignRight, opt_special, opt_canBeHighlighted) {
goog.base(this, mf.ui.widget.NameValuePairWidgetRenderer.getInstance());
if(colThreshold) {
this.colThreshold = colThreshold
}
if(rowThreshold) {
this.rowThreshold = rowThreshold
}
if(opt_valueAlignRight) {
this.valueAlignRight = opt_valueAlignRight
}
if(opt_filterBuildingStrategy) {
this._filterBuildingStrategy = opt_filterBuildingStrategy
}
this.special = opt_special || false;
this._canBeHighlighted = opt_canBeHighlighted || false
};
goog.inherits(mf.ui.widget.NameValuePairWidget, mf.ui.widget.Widget);
mf.ui.widget.NameValuePairWidget.prototype.currentState = false;
mf.ui.widget.NameValuePairWidget.prototype.special = null;
mf.ui.widget.NameValuePairWidget.prototype.rowThreshold = 0;
mf.ui.widget.NameValuePairWidget.prototype.colThreshold = 0;
mf.ui.widget.NameValuePairWidget.prototype.valueAlignRight = false;
mf.ui.widget.NameValuePairWidget.prototype._filterBuildingStrategy = null;
mf.ui.widget.NameValuePairWidget.prototype._data = null;
mf.ui.widget.NameValuePairWidget.prototype._customFontSize = 0;
mf.ui.widget.NameValuePairWidget.prototype._contentElement = null;
mf.ui.widget.NameValuePairWidget.prototype._canBeHighlighted = false;
mf.ui.widget.NameValuePairWidget.MARGIN_RIGHT = 50;
mf.ui.widget.NameValuePairWidget.prototype.setData = function(data) {
var groups = this._preformatData(data);
var i;
var heightBefore = this.getHeight();
this.disposeDataFields();
this.disposeLabelFields();
goog.dom.removeChildren(this._table);
this._data = data;
if(data.label) {
if(!this._label) {
this._label = this.dom_.createElement("div");
this._label.className = "b-name-value_pair-title";
this.dom_.insertSiblingBefore(this._label, this._table)
}
goog.dom.setTextContent(this._label, data.label)
}
var tbody = this.dom_.createElement("tbody");
this.dom_.appendChild(this._table, tbody);
var contentRow = this.dom_.createElement("tr");
this.dom_.appendChild(tbody, contentRow);
var contentTable = [];
if(this.colThreshold) {
for(i = 0;i < this.colThreshold;i++) {
contentTable[i] = this._createNextColumn(i, contentRow, this.dom_, this.valueAlignRight)
}
}else {
contentTable = this._createNextColumn(i, contentRow, this.dom_, this.valueAlignRight)
}
var myHighlightedData = mf.core.getInstance().getHighlightManager().getHighlightForSaver(this);
var separatorNum = 0;
for(i = 0;i < data.data.length;i++) {
var dataItem = data.data[i];
var dataType = data.data_type;
var totalRows = data.data.length;
var result = this._createOneLine(i, totalRows, separatorNum, dataItem, dataType, contentTable, contentRow, myHighlightedData, groups);
if(result.separatorAdded) {
separatorNum++
}
}
if(goog.isDefAndNotNull(this.container) && this.container.getOptionalStyle(mf.ui.Container.Constants.Style.SUMMARY_PANE)) {
this.componentExpand(this.container._role)
}
if(goog.isDefAndNotNull(this.container) && !goog.dom.isElement(this.container)) {
var contTitle = this.container._getTitleBar();
if(goog.isDef(contTitle)) {
contTitle.processResize()
}
}
var heightAfter = this.getHeight();
if(heightBefore != heightAfter) {
this.dispatchEvent(mf.ui.component.Component.Event.COMPONENT_CHANGE_HEIGHT)
}
if(this.getRenderer() && this.component._presentation && mf.Utils.existsAndIsTrue(this.component._presentation.is_apprf_link)) {
this.getRenderer().setWidthForValue(this)
}
};
mf.ui.widget.NameValuePairWidget.prototype._preformatData = function(data) {
var groups = [];
if(goog.isDefAndNotNull(this.container) && this.container.getOptionalStyle(mf.ui.Container.Constants.Style.SUMMARY_PANE)) {
var elemData = data.data;
for(var i = 0;i < elemData.length;i++) {
if(goog.isDefAndNotNull(elemData[i].label) && !goog.string.endsWith(elemData[i].label, ":") && !goog.string.isEmpty(elemData[i].label)) {
elemData[i].label += ":"
}
}
var dataSort = {};
var dataUsual = [];
for(var key in elemData) {
if(elemData[key].member_of_group != null) {
var length = groups.length;
goog.array.insert(groups, elemData[key].member_of_group);
if(length < groups.length) {
dataSort[elemData[key].member_of_group] = []
}
}
}
for(var i = 0;i < elemData.length;i++) {
if(goog.isDefAndNotNull(elemData[i].member_of_group)) {
dataSort[elemData[i].member_of_group].push(elemData[i])
}else {
dataUsual.push(elemData[i])
}
}
var separator = goog.object.clone(dataUsual[0]);
separator.value = "";
separator.formatting = "";
separator._separator = true;
for(key in dataSort) {
separator = goog.object.clone(separator);
separator.label = key;
dataUsual.push(separator);
dataUsual = dataUsual.concat(dataSort[key])
}
data.data = dataUsual
}
return groups
};
mf.ui.widget.NameValuePairWidget.prototype._createNextColumn = function(i, tableRow, dom, stretched) {
var td = dom.createElement("td");
dom.appendChild(tableRow, td);
if(i > 0) {
td.className = "column-padding"
}
if(stretched) {
td.style.width = "5%"
}
var contentTable = dom.createElement("table");
contentTable.setAttribute("cellpadding", 0);
contentTable.setAttribute("cellspacing", 0);
dom.appendChild(td, contentTable);
return contentTable
};
mf.ui.widget.NameValuePairWidget.prototype._createOneLine = function(i, totalRows, separatorNum, dataItem, dataType, contentTable, contentRow, myHighlightedData, groups) {
var separatorAdded = false;
if(this.rowThreshold && i > 0 && !(i % this.rowThreshold)) {
contentTable = this._createNextColumn(i, contentRow, this.dom_, this.valueAlignRight)
}
var contentTableBody = this.dom_.createElement("tbody");
if(this.colThreshold) {
this.dom_.appendChild(contentTable[i % this.colThreshold], contentTableBody)
}else {
this.dom_.appendChild(contentTable, contentTableBody)
}
var tr = this.dom_.createElement("tr");
var rowClassName = "b-name-value_pair_row";
if(mf.Utils.existsAndIsTrue(dataItem.highlighting)) {
var rowColor = !!dataItem.highlighting_color ? mf.core.getInstance().getPageDescrProxy().getColorHEX(dataItem.highlighting_color) : "";
tr.setAttribute("highlight_color", rowColor);
rowClassName = "b-name-value_pair_row_highlight"
}
goog.dom.classes.add(tr, rowClassName);
this.dom_.appendChild(contentTableBody, tr);
var tdLabel = this.dom_.createElement("td");
tdLabel.className = "label_column";
var tdValue = this.dom_.createElement("td");
tdValue.className = "value_column";
if(!this.component.getOptionalStyle("value_align_left")) {
tdValue.className += " value_column_right"
}
var dataFieldContainer = tdValue;
if(goog.isDefAndNotNull(dataItem.percentage)) {
var spanLeft = this.dom_.createElement("span");
var dataFieldDiv = this.dom_.createElement("div");
var spanRight = this.dom_.createElement("span");
goog.dom.setTextContent(spanLeft, dataItem.percentage + "% (");
goog.dom.setTextContent(spanRight, ")");
goog.dom.classes.add(dataFieldDiv, "datafield_container");
dataFieldContainer = dataFieldDiv
}
if(goog.isDefAndNotNull(this.container) && this.container.getOptionalStyle(mf.ui.Container.Constants.Style.SUMMARY_PANE)) {
if(i == totalRows - 1) {
goog.dom.classes.add(tr, "b-name-value_pair_row_last")
}
}
if(i == 0) {
goog.dom.classes.add(tr, "b-name-value_pair_row0")
}
if(this._customFontSize !== 0) {
tdValue.style.fontSize = this._customFontSize + "px";
tdLabel.style.fontSize = this._customFontSize + "px"
}
if(goog.isDefAndNotNull(myHighlightedData) && goog.isDefAndNotNull(myHighlightedData.row) && myHighlightedData.row == i) {
var node = mf.Utils.existsAndIsTrue(dataItem.highlighting) ? tr : tdValue;
mf.core.getInstance().getHighlightManager().setHighlight(this, node, myHighlightedData)
}
tdValue.mfIndex = i;
if(goog.isDefAndNotNull(this.container) && this.container.getOptionalStyle(mf.ui.Container.Constants.Style.SUMMARY_PANE) && dataItem._separator === true) {
this._createSeparator(tr, groups, separatorNum);
separatorAdded = true
}else {
this.dom_.appendChild(tr, tdLabel);
this.dom_.appendChild(tr, tdValue);
if(goog.isDefAndNotNull(dataItem.percentage)) {
this.dom_.appendChild(tdValue, spanLeft);
this.dom_.appendChild(tdValue, dataFieldDiv);
this.dom_.appendChild(tdValue, spanRight)
}
}
this._createAndDecorateDataField(i, dataItem, dataType, dataFieldContainer);
this._createAndDecorateLabelField(i, dataItem, tdLabel);
if(goog.isDefAndNotNull(this.container) && this.container.getOptionalStyle(mf.ui.Container.Constants.Style.SUMMARY_PANE)) {
goog.style.setWidth(tdLabel, dataItem._width);
if(this.component._presentation && goog.isDefAndNotNull(this.component._presentation.value_align_right)) {
goog.style.setStyle(tdLabel, "display", "inline-block");
var size = goog.style.getSize(this.component.parent_.getElement()).width - dataItem._width - mf.ui.widget.NameValuePairWidget.MARGIN_RIGHT;
goog.style.setWidth(tdValue, size);
if(goog.isDefAndNotNull(tdValue.childNodes[0]) && tdValue.childNodes.length == 1) {
goog.style.setWidth(tdValue.childNodes[0], size)
}
}
}
return{"separatorAdded":separatorAdded}
};
mf.ui.widget.NameValuePairWidget.prototype._createAndDecorateDataField = function(i, dataItem, dataType, tdValue) {
var dataFieldData = {value:dataItem.value, dataType:dataItem.data_type || dataType, opt_formatting:dataItem, opt_color:dataItem.color, opt_colorText:true, opt_leftClickInfo:dataItem.left_click, opt_rightClickInfo:dataItem.right_click, opt_filters:dataItem.filter, opt_filtersStrategy:this._filterBuildingStrategy || mf.filter.FilterNameValuePairBuildingStrategy.getInstance(), opt_display:dataItem.display, opt_img:dataItem.img, opt_no_wrap:dataItem.no_wrap, opt_data_css:dataItem.data_css};
var dataField = mf.Utils.existsAndIsTrue(dataItem.go_to_listing) ? new mf.ui.GoToListingLink(dataFieldData) : this.createDataField(dataFieldData);
if(dataItem.device_type) {
dataField.setDeviceType(dataItem.device_type)
}
if(dataItem.field_name) {
dataField.setFieldName(dataItem.field_name)
}
dataField.decorate(tdValue);
dataField.setFilterValue(i);
this.addDataField(dataField);
if(dataItem.value && typeof dataItem.value == "string") {
dataField.setTitleIfTruncated(dataItem.value)
}
};
mf.ui.widget.NameValuePairWidget.prototype._createAndDecorateLabelField = function(i, dataItem, tdLabel) {
var labelField = this.createLabelField(dataItem.label);
var previousStickHelpParent = this.getParentOfStickedHelpBox();
var noColumnHelp = false;
if(this.component._presentation && mf.Utils.existsAndIsTrue(this.component._presentation.no_column_help)) {
noColumnHelp = true
}
if(!noColumnHelp) {
if(dataItem.help_prop) {
labelField.setHelpTitle(dataItem.help_prop.title);
labelField.setHelpData(dataItem.help_prop.content)
}else {
if(this.hasHelp(i)) {
var result = this._getHelpData();
if(result) {
labelField.setHelpId(i);
labelField.setHelpName(result.helpName);
labelField.setHelpDeviceType(result.deviceType)
}
}
}
}
labelField.setFieldName(dataItem.label);
this.addLabelField(labelField);
labelField.decorate(tdLabel);
if(previousStickHelpParent === dataItem.label) {
labelField.setAsHelpFromPreviousState()
}
};
mf.ui.widget.NameValuePairWidget.prototype.getData = function() {
return this._data
};
mf.ui.widget.NameValuePairWidget.prototype.disposeInternal = function() {
this._table = null;
this._data = null;
mf.ui.widget.NameValuePairWidget.superClass_.disposeInternal.call(this)
};
mf.ui.widget.NameValuePairWidget.prototype._createSeparator = function(parent, separatorGroups, separatorNum) {
var span = this.dom_.createElement("span");
goog.dom.classes.add(span, "b-mfComponent-separator-textContainer");
span.textContent = separatorGroups[separatorNum];
var td = this.dom_.createElement("td");
goog.dom.setProperties(td, {colspan:2});
td.className = "b-mfComponent-separator";
var div = this.dom_.createElement("div");
div.className = "b-mfComponent-client-separator";
this.dom_.appendChild(parent, td);
this.dom_.appendChild(td, div);
this.dom_.appendChild(div, span)
};
mf.ui.widget.NameValuePairWidget.prototype._nameValuePairExpand = function(e) {
if(goog.isDefAndNotNull(this.component.getName()) && this.component.getName() === e.itemName) {
if(this.currentState) {
var dataStorage = mf.core.getInstance().getDataStorage();
dataStorage.setData("nameValuePareExpanded_" + this.container.getName(), "")
}
this.currentState = !this.currentState;
this.component.showBodyComponent(this.currentState);
if(this.component.title) {
this.component.title.changeTitleClass(this.currentState)
}
}else {
this.component.showBodyComponent(false);
if(this.component.title) {
this.component.title.changeTitleClass(false)
}
this.currentState = false
}
if(this.component._presentation && goog.isDefAndNotNull(this.component._presentation.value_align_right)) {
this.getRenderer().setWidthForValue(this)
}
return true
};
mf.ui.widget.NameValuePairWidget.prototype.leftClickOnItemListener = function(e) {
var node = goog.dom.getAncestorByTagNameAndClass(e.target, "TD");
var index = goog.isDefAndNotNull(node.mfIndex) ? node.mfIndex : null;
var saveData = {row:index};
var isLink = mf.Utils.getPathValue("leftClickInfo.ability", this._dataFields && this._dataFields[index]);
var haveEvent = mf.Utils.getPathValue("leftClickInfo.event_type", this._dataFields && this._dataFields[index]);
if(isLink && haveEvent != "") {
mf.core.getInstance().getHighlightManager().setHighlight(this, node, saveData)
}
};
mf.ui.widget.NameValuePairWidget.prototype.leftClickOnRowHeighLightListener = function(e) {
var isDataField = goog.dom.getAncestorByClass(e.target, "b-datafield-link");
var rowNode = goog.dom.getAncestorByClass(e.target, "b-name-value_pair_row_highlight");
if(rowNode && isDataField) {
var valueNode = goog.dom.getAncestorByTagNameAndClass(e.target, "TD");
var index = goog.isDefAndNotNull(valueNode.mfIndex) ? valueNode.mfIndex : null;
var saveData = {row:index, color:rowNode.getAttribute("highlight_color")};
var isLink = mf.Utils.getPathValue("leftClickInfo.ability", this._dataFields && this._dataFields[index]);
var haveEvent = mf.Utils.getPathValue("leftClickInfo.event_type", this._dataFields && this._dataFields[index]);
if(isLink && haveEvent != "") {
mf.core.getInstance().getHighlightManager().setHighlight(this, rowNode, saveData)
}
}
};
mf.ui.widget.NameValuePairWidget.prototype.componentExpand = function(role) {
var dataStorage = mf.core.getInstance().getDataStorage();
var expandedName = dataStorage.getData("nameValuePareExpanded_" + this.container.getName());
if(!goog.isDef(expandedName)) {
this.currentState = true;
this.component.showBodyComponent(true);
if(this.component.title) {
this.component.title.changeTitleClass(true)
}
dataStorage.setData("nameValuePareExpanded_" + this.container.getName(), this.component.getName())
}else {
if(this.component.getName() == expandedName || this.container.getOptionalStyle(mf.ui.Container.Constants.Style.SHOW_ALL_COMPONENT)) {
this.currentState = true;
this.component.showBodyComponent(true);
if(this.component.title) {
this.component.title.changeTitleClass(true)
}
}else {
this.component.showBodyComponent(false);
if(this.component.title) {
this.component.title.changeTitleClass(false)
}
}
}
return true
};
mf.ui.widget.NameValuePairWidget.prototype.enterDocument = function() {
this.container = mf.Utils.getParentByRole(this, "container") || mf.Utils.getParentByRole(this, "objectPropertySheet");
this.component = mf.Utils.getParentByRole(this, "component");
if(goog.isDefAndNotNull(this.container) && this.container.getOptionalStyle(mf.ui.Container.Constants.Style.SUMMARY_PANE)) {
goog.base(this, "enterDocument");
this.component = this.getParent().getParent();
this.getHandler().listen(this.container, mf.ui.component.ComponentTitle.EventType.COMPONENT_CHANGE_STATE, this._nameValuePairExpand, false, this);
if(goog.isDefAndNotNull(this.component.showBodyComponent)) {
this.component.showBodyComponent(false)
}
}
if(this._canBeHighlighted) {
this.getHandler().listen(this.component.element_, goog.events.EventType.CLICK, this.leftClickOnItemListener, true, this)
}
this.getHandler().listen(this.getElement(), goog.events.EventType.CLICK, this.leftClickOnRowHeighLightListener, true, this);
this.getHandler().listen(this.getElement(), goog.events.EventType.MOUSEOVER, mf.delegateListeners.rootListener, false, this)
};
mf.ui.widget.NameValuePairWidget.prototype.exitDocument = function() {
goog.base(this, "exitDocument");
this.getHandler().removeAll()
};
goog.provide("mf.ui.component.NameValuePairComponent");
goog.require("mf.ui.component.SingleWidgetComponent");
goog.require("mf.ui.widget.NameValuePairWidget");
goog.require("mf.ui.component.NameValuePairComponentRenderer");
mf.ui.component.NameValuePairComponent = function(componentData, opt_filterBuildingStrategy) {
mf.ui.component.SingleWidgetComponent.call(this, componentData, mf.ui.component.NameValuePairComponentRenderer.getInstance());
var rowThreshold = Number(componentData.presentation.row_threshold) || 0;
var colThreshold = Number(componentData.presentation.col_threshold) || 0;
var canBeHighlighted = !!componentData.presentation.can_be_highlighted;
var valueAlignRight = goog.isDefAndNotNull(componentData.presentation.value_align_right);
this._widget = new mf.ui.widget.NameValuePairWidget(colThreshold, rowThreshold, opt_filterBuildingStrategy, valueAlignRight, componentData.special, canBeHighlighted)
};
goog.inherits(mf.ui.component.NameValuePairComponent, mf.ui.component.SingleWidgetComponent);
mf.ui.component.NameValuePairComponent.prototype.position = 0;
mf.ui.component.NameValuePairComponent.prototype.setData = function(data) {
this.changeDataForAppRF(data);
goog.base(this, "setData", data)
};
mf.ui.component.NameValuePairComponent.prototype.changeDataForAppRF = function(data) {
var isAppRFDetails = data && data.data && data.data.length == 1 && data.data[0].value == "details_for_apprf";
if(isAppRFDetails) {
var value = "Details";
var filter = new mf.ChainFilter(data.filter);
if(!filter.isEmpty()) {
var filterManager = mf.core.getInstance().getFilterManager();
var container = mf.Utils.getParentByRole(this, "container");
if(filterManager && container) {
var containerFilters = filterManager.getFiltersBySource(container.getName());
if(containerFilters && !containerFilters.isEmpty()) {
value = "Users filtered by " + filter.getDispString(true)
}
}
}
data.data[0].value = value
}
};
mf.ui.component.NameValuePairComponent.prototype.processResize = function() {
goog.base(this, "processResize");
var container = mf.Utils.getParentByRole(this, "container");
var widget = this.getWidget();
if(goog.isDefAndNotNull(container) && container.getOptionalStyle(mf.ui.Container.Constants.Style.SUMMARY_PANE)) {
widget.getRenderer().setWidthForValue(widget)
}
};
mf.ui.component.NameValuePairComponent.prototype.setPosition = function(pos) {
this.position = pos
};
mf.ui.component.NameValuePairComponent.prototype.getPosition = function() {
return this.position
};
goog.provide("mf.ui.widget.StaticTextWidgetRenderer");
mf.ui.widget.StaticTextWidgetRenderer = function() {
};
goog.addSingletonGetter(mf.ui.widget.StaticTextWidgetRenderer);
mf.ui.widget.StaticTextWidgetRenderer.prototype.createDom = function(parent) {
var dom = parent.getDomHelper();
var component = mf.Utils.getParentByRole(parent, "component");
if(component._presentation && component._presentation.special_component && component._presentation.special_component === "true") {
var element = dom.createDom("div", "b-static-text", dom.htmlToDocumentFragment(parent._text), dom.createDom("div", "b-cd-inner-separator"))
}else {
var element = dom.createDom("div", "b-static-text", dom.htmlToDocumentFragment(parent._text))
}
return element
};
mf.ui.widget.StaticTextWidgetRenderer.prototype.setText = function(parent, txt) {
var dom = parent.getDomHelper();
dom.removeChildren(parent.getElement());
dom.appendChild(parent.getElement(), dom.htmlToDocumentFragment(txt))
};
goog.provide("mf.ui.widget.StaticTextWidget");
goog.require("mf.ui.widget.Widget");
goog.require("mf.ui.widget.StaticTextWidgetRenderer");
mf.ui.widget.StaticTextWidget = function(text) {
goog.base(this, mf.ui.widget.StaticTextWidgetRenderer.getInstance());
this._text = text
};
goog.inherits(mf.ui.widget.StaticTextWidget, mf.ui.widget.Widget);
mf.ui.widget.StaticTextWidget.prototype._text = null;
mf.ui.widget.StaticTextWidget.prototype.setData = function(data) {
this.getRenderer().setText(this, data)
};
goog.provide("mf.ui.component.StaticTextComponent");
goog.require("mf.ui.component.SingleWidgetComponent");
goog.require("mf.ui.widget.StaticTextWidget");
mf.ui.component.StaticTextComponent = function(componentData) {
goog.base(this, componentData);
this._widget = new mf.ui.widget.StaticTextWidget(this.getDatasrc().data)
};
goog.inherits(mf.ui.component.StaticTextComponent, mf.ui.component.SingleWidgetComponent);
mf.ui.component.StaticTextComponent.prototype.getDataForRequest = function() {
return null
};
goog.provide("mf.ui.widget.TrafficWidgetRenderer");
mf.ui.widget.TrafficWidgetRenderer = function() {
};
goog.addSingletonGetter(mf.ui.widget.TrafficWidgetRenderer);
mf.ui.widget.TrafficWidgetRenderer.prototype.createDom = function(parent) {
var dom = parent.getDomHelper();
parent.divInfo = [];
var element = dom.createDom("div", "b-traffic-component", dom.createDom("div", "info", dom.createDom("div", "empty-stub"), parent.divInfo[0] = dom.createDom("p", "p-cell"), parent.divInfo[1] = dom.createDom("p", "p-cell"), parent.divInfo[2] = dom.createDom("p", "p-cell"), parent.divInfo[3] = dom.createDom("p", "p-cell")), dom.createDom("div", "tx-rx-container", dom.createDom("div", "v-line", dom.createDom("div", "v-line-grey")), dom.createDom("table", {"cellspacing":0, "cellpadding":0, "width":"100%"},
dom.createDom("tr", null, dom.createDom("td", "title", "To Client"), dom.createDom("td", "title", "From Client")), dom.createDom("tr", null, dom.createDom("td", null, dom.createDom("div", "tx-container", parent.throughputTx = dom.createDom("p", "p-cell"), parent.frameLossTx = dom.createDom("p", "p-cell"), parent.framesTypesTx = dom.createDom("div", "frames-type-container"), parent.fixedDistributionTx = dom.createDom("div", null))), dom.createDom("td", null, dom.createDom("div", "rx-container",
parent.throughputRx = dom.createDom("p", "p-cell"), parent.frameLossRx = dom.createDom("p", "p-cell"), parent.framesTypesRx = dom.createDom("div", "frames-type-container"), parent.fixedDistributionRx = dom.createDom("div", null)))), dom.createDom("tr", null, dom.createDom("td", {"colspan":2}, parent.divLegend = dom.createDom("div", "legend"))))));
return element
};
goog.provide("mf.ui.widget.LegendWidget");
goog.require("mf.ui.widget.Widget");
mf.ui.widget.LegendWidget = function() {
mf.ui.widget.Widget.call(this)
};
goog.inherits(mf.ui.widget.LegendWidget, mf.ui.widget.Widget);
mf.ui.widget.LegendWidget.prototype.createDom = function() {
var element = this.dom_.createElement("div");
this.decorateInternal(element)
};
mf.ui.widget.LegendWidget.prototype.setData = function(data) {
var $element = $(this.getElement());
this.disposeDataFields();
this.dom_.removeChildren($element[0]);
var $table = $('<table class="b-legend">');
var $tr1 = $("<tr/>");
var $tr2 = $("<tr/>");
var label = data.label;
var unit = data.unit_of_measurement;
var width = parseInt((100 - 20 - 14) / data.value.length, 10);
$tr1.append($('<td style="height: 8px; width: 14%;"></td>'));
$tr2.append($('<td class="label">' + label + "</td>"));
for(var i = 0;i < data.value.length;i++) {
var color = mf.core.getInstance().getPageDescrProxy().getColorHEX(data.value[i].color);
var value = data.value[i].value;
var $slice1 = $('<td style="background-color: ' + color + "; width: " + width + '%;"></td>');
var $slice2 = $("<td>" + value + "</td>");
$tr1.append($slice1);
$tr2.append($slice2)
}
$tr1.append($('<td style="width: 20%;"></td>'));
$tr2.append($('<td class="unit">' + unit + "</td>"));
$table.append($tr1);
$table.append($tr2);
$element.append($table);
$element.css("margin-bottom", "10px")
};
mf.ui.widget.LegendWidget.prototype.decorateInternal = function(element) {
mf.ui.widget.LegendWidget.superClass_.decorateInternal.call(this, element);
goog.dom.classes.add(this.getElement(), "b-legend")
};
goog.provide("mf.ui.widget.FixedDistributionWidgetRenderer");
mf.ui.widget.FixedDistributionWidgetRenderer = function() {
};
goog.addSingletonGetter(mf.ui.widget.FixedDistributionWidgetRenderer);
mf.ui.widget.FixedDistributionWidgetRenderer.prototype.createDom = function(parent) {
var dom = parent.getDomHelper();
var element = dom.createDom("div", "b-fixed-distribution", parent._table = dom.createDom("table", "b-fixed-distribution-table"));
return element
};
goog.provide("mf.ui.widget.FixedDistributionWidget");
goog.require("mf.ui.widget.Widget");
goog.require("mf.ui.widget.FixedDistributionWidgetRenderer");
goog.require("mf.Utils");
mf.ui.widget.FixedDistributionWidget = function() {
goog.base(this, mf.ui.widget.FixedDistributionWidgetRenderer.getInstance())
};
goog.inherits(mf.ui.widget.FixedDistributionWidget, mf.ui.widget.Widget);
mf.ui.widget.FixedDistributionWidget.prototype._empty = false;
mf.ui.widget.FixedDistributionWidget.SYMBOL_LENGHT = 11;
mf.ui.widget.FixedDistributionWidget.SYMBOL_HEIGHT = 10;
mf.ui.widget.FixedDistributionWidget.prototype.setData = function(data) {
this.disposeDataFields();
this.dom_.removeChildren(this._table);
var value, slice;
var tbody = this.dom_.createElement("tbody");
this.dom_.appendChild(this._table, tbody);
var tr = this.dom_.createElement("tr");
this.dom_.appendChild(tbody, tr);
if(data && typeof data.data == "undefined") {
if(goog.isArray(data.value)) {
data.data = data.value
}else {
value = data;
data = [];
data.data = [];
data.data.value = value
}
if(data.left_click) {
data.data.left_click = data.left_click
}
if(data.right_click) {
data.data.right_click = data.right_click
}
}
var nonZeroCount = 0;
var valuesTotalSum = 0;
var dataLenght = data ? data.data.length : 0;
var slices = [];
for(var i = 0;i < dataLenght;i++) {
value = parseFloat(data.data[i].value);
if(value > 0) {
nonZeroCount++;
valuesTotalSum += value;
slice = this.dom_.createElement("td");
goog.dom.classes.add(slice, "b-fixed-distribution-cell");
var dataField = this.createDataField({value:data.data[i].value, dataType:data.data_type, opt_formatting:data.data[i].formatting, opt_color:data.data[i].color, opt_colorText:false, opt_leftClickInfo:data.data[i].left_click, opt_rightClickInfo:data.data[i].right_click, opt_filters:null, opt_filtersStrategy:null, opt_display:null, opt_img:null});
if(data.data[i].device_type) {
dataField.setDeviceType(data.data[i].device_type)
}
if(data.data[i].field_name) {
dataField.setFieldName(data.data[i].field_name)
}
dataField.isShowValue = false;
dataField.decorate(slice);
mf.Utils.setAttributesForSelenium(slice, dataField.getRole(), "fixedDistribution");
dataField.setFilterValue(i);
this.addDataField(dataField);
this.dom_.appendChild(tr, slice);
slices.push(slice)
}
}
for(var i = 0;i < dataLenght;i++) {
value = parseFloat(data.data[i].value);
if(value > 0) {
var width = Math.round(100 * value / valuesTotalSum);
var legend_text = data && data.chart_prop && data.chart_prop.legends && data.chart_prop.legends[i];
var widgetLabel = legend_text || data.data[i].label || data.data[i].x || data.data[i].value;
var slice = slices.shift();
slice.style.width = width + "%";
if(goog.isDefAndNotNull(widgetLabel)) {
var cellSize = goog.style.getSize(slice);
if(widgetLabel.toString().length * mf.ui.widget.FixedDistributionWidget.SYMBOL_LENGHT < cellSize.width && cellSize.height >= mf.ui.widget.FixedDistributionWidget.SYMBOL_LENGHT) {
goog.dom.setTextContent(slice, widgetLabel);
slice.style.textAlign = "center"
}else {
slice.title = widgetLabel
}
}
}
}
if(nonZeroCount === 0) {
slice = this.dom_.createElement("td");
goog.dom.setTextContent(slice, mf.Utils.EMPTY_VALUE);
slice.style.width = "100%";
this.dom_.appendChild(tr, slice);
goog.dom.classes.add(this.getElement(), "b-fixed-distribution-empty");
this._empty = true
}else {
goog.dom.classes.remove(this.getElement(), "b-fixed-distribution-empty")
}
if(goog.isDef(data)) {
var text_value = data.text_value;
if(typeof text_value != "undefined") {
var textTd = this.dom_.createElement("td");
goog.dom.setTextContent(textTd, text_value);
this.dom_.appendChild(tr, textTd)
}
}
};
mf.ui.widget.FixedDistributionWidget.prototype.isEmpty = function() {
return this._empty
};
mf.ui.widget.FixedDistributionWidget.prototype.disposeInternal = function() {
mf.ui.widget.FixedDistributionWidget.superClass_.disposeInternal.call(this);
this._table = null
};
goog.provide("mf.ui.widget.TrafficWidget");
goog.require("mf.ui.widget.Widget");
goog.require("mf.ui.widget.TrafficWidgetRenderer");
goog.require("mf.ui.widget.FixedDistributionWidget");
goog.require("mf.ui.widget.LegendWidget");
mf.ui.widget.TrafficWidget = function() {
goog.base(this, mf.ui.widget.TrafficWidgetRenderer.getInstance());
this._widgetForDispose = []
};
goog.inherits(mf.ui.widget.TrafficWidget, mf.ui.widget.Widget);
mf.ui.widget.TrafficWidget.CELL_ID = {TX_RATE:0, RX_RATE:1, TX_DROPPED:2, RX_DROPPED:3, TX_FRAME_TYPE:4, RX_FRAME_TYPE:5, TX_FRAME_RATE:6, RX_FRAME_RATE:7};
mf.ui.widget.TrafficWidget.prototype._contentElement = null;
mf.ui.widget.TrafficWidget.prototype._mappingIdFieldName = null;
mf.ui.widget.TrafficWidget.prototype._widgetForDispose = null;
mf.ui.widget.TrafficWidget.prototype._helpMenuItemManagersForValue = [[], [], [], []];
mf.ui.widget.TrafficWidget.prototype.setData = function(data) {
this.disposeDataFields();
this.disposeLabelFields();
this.removeChildren(true);
this._disposeFixedDestributionWidget();
var result;
this.createLabels(data);
result = this.convertValues(data.data[0].data[0], data.data[0].data_type, true);
this.createTextItem(result, 0, 0, this.throughputTx, mf.ui.widget.TrafficWidget.CELL_ID.TX_RATE);
result = this.convertValues(data.data[0].data[1], data.data[0].data_type, true);
this.createTextItem(result, 0, 1, this.throughputRx, mf.ui.widget.TrafficWidget.CELL_ID.RX_RATE);
result = this.convertValues(data.data[1].data[0], data.data[1].data_type, true);
this.createTextItem(result, 1, 0, this.frameLossTx, mf.ui.widget.TrafficWidget.CELL_ID.TX_DROPPED);
result = this.convertValues(data.data[1].data[1], data.data[1].data_type, true);
this.createTextItem(result, 1, 1, this.frameLossRx, mf.ui.widget.TrafficWidget.CELL_ID.RX_DROPPED);
result = this.convertValues(data.data[2].data[0]);
this.createFixedDistribution(result, this.framesTypesTx, mf.ui.widget.TrafficWidget.CELL_ID.TX_FRAME_TYPE);
result = this.convertValues(data.data[2].data[1]);
this.createFixedDistribution(result, this.framesTypesRx, mf.ui.widget.TrafficWidget.CELL_ID.RX_FRAME_TYPE);
result = this.convertValues(data.data[3].data[0]);
this.createFixedDistribution(result, this.fixedDistributionTx, mf.ui.widget.TrafficWidget.CELL_ID.TX_FRAME_RATE);
result = this.convertValues(data.data[3].data[1]);
this.createFixedDistribution(result, this.fixedDistributionRx, mf.ui.widget.TrafficWidget.CELL_ID.RX_FRAME_RATE)
};
mf.ui.widget.TrafficWidget.prototype.setHelp = function(field, data, pos) {
var setHelp = false;
if(data.help_prop) {
field.setHelpTitle(data.help_prop.title);
field.setHelpData(data.help_prop.content);
setHelp = true
}
if(this.hasHelp(pos)) {
var result = this._getHelpData();
if(result) {
if(!setHelp) {
field.setHelpId(pos);
field.setHelpName(result.helpName);
field.setHelpDeviceType(result.deviceType)
}
this._helpMenuItemManagersForValue[pos][0] = result;
this._helpMenuItemManagersForValue[pos][1] = result
}
}
};
mf.ui.widget.TrafficWidget.prototype.createLabels = function(data) {
var previousStickHelpParent = this.getParentOfStickedHelpBox();
for(var i = 0;i < data.data.length;i++) {
var currentData = data.data[i];
var tdLabel = this.divInfo[i];
var labelField = this.createLabelField(currentData.label);
labelField.setFieldName(data.data[i].label);
this.setHelp(labelField, currentData, i);
this.addLabelField(labelField);
labelField.decorate(tdLabel);
if(previousStickHelpParent === data.data[i].label) {
labelField.setAsHelpFromPreviousState()
}
}
};
mf.ui.widget.TrafficWidget.prototype.convertValues = function(data, dataType, forTextItem) {
var resultObj = {};
if(data.value == "") {
resultObj = {value:forTextItem ? mf.Utils.EMPTY_VALUE : "&nbsp", formatting:"", dataType:""}
}else {
resultObj = {value:data.value, formatting:data.formatting, dataType:dataType}
}
resultObj.color = data.color;
resultObj.left_click = data.left_click;
resultObj.right_click = data.right_click;
resultObj.opt_breakdown_field = goog.isDefAndNotNull(data.breakdown_field) ? data.breakdown_field : null;
resultObj.opt_breakdown_filter = goog.isDefAndNotNull(data.breakdown_filter) ? data.breakdown_filter : null;
if(data.help_prop) {
resultObj.help_prop = data.help_prop
}
return resultObj
};
mf.ui.widget.TrafficWidget.prototype.createTextItem = function(result, x, y, parent, dataSrc) {
var field = this.createDataField({value:result.value, dataType:result.dataType, opt_formatting:result.formatting, opt_color:result.color, opt_colorText:false, opt_leftClickInfo:result.left_click, opt_rightClickInfo:result.right_click, opt_filters:null, opt_filtersStrategy:null, opt_display:null, opt_img:null, opt_breakdown_field:result.opt_breakdown_field, opt_breakdown_filter:result.opt_breakdown_filter});
field.decorate(parent);
this.addDataField(field);
this.setHashTableValueToFieldName(this._getFieldNameFromDatasrc(dataSrc), field.getId())
};
mf.ui.widget.TrafficWidget.prototype.createFixedDistribution = function(result, parent, dataSrc) {
this._setContentElement(parent);
var fixDistr = new mf.ui.widget.FixedDistributionWidget;
this._widgetForDispose.push(fixDistr);
this.addChild(fixDistr, true);
fixDistr.setData({data:result.value.data});
this.setHashTableValueToFieldName(this._getFieldNameFromDatasrc(dataSrc), fixDistr.getId())
};
mf.ui.widget.TrafficWidget.prototype.setHashTableValueToFieldName = function(name, id) {
if(!this._mappingIdFieldName) {
this._mappingIdFieldName = []
}
this._mappingIdFieldName[id] = name
};
mf.ui.widget.TrafficWidget.prototype.getHashFieldName = function(id) {
return this._mappingIdFieldName[id]
};
mf.ui.widget.TrafficWidget.prototype.getFieldName = function(dataField) {
var field_name, fixedDistributionWidget;
field_name = this.getHashFieldName(dataField.getId());
if(!goog.isString(field_name)) {
fixedDistributionWidget = mf.Utils.getParentByRole(dataField, "widget");
field_name = this.getHashFieldName(fixedDistributionWidget.getId())
}
return field_name
};
mf.ui.widget.TrafficWidget.prototype._getFieldNameFromDatasrc = function(cellId) {
var datasrc = this.getComponent().getDatasrc();
return datasrc.columns.column[cellId]
};
mf.ui.widget.TrafficWidget.prototype._setContentElement = function(element) {
this._contentElement = element
};
mf.ui.widget.TrafficWidget.prototype.getContentElement = function() {
return this._contentElement
};
mf.ui.widget.TrafficWidget.prototype._disposeFixedDestributionWidget = function() {
goog.array.forEach(this._widgetForDispose, function(widget) {
widget.dispose()
});
this._widgetForDispose = []
};
mf.ui.widget.TrafficWidget.prototype.disposeInternal = function() {
goog.base(this, "disposeInternal");
this._mappingIdFieldName = null;
this._contentElement = null;
this._helpMenuItemManagersForValue = null;
this._disposeFixedDestributionWidget();
this.throughputTx = null;
this.frameLossTx = null;
this.framesTypesTx = null;
this.fixedDistributionTx = null;
this.throughputRx = null;
this.frameLossRx = null;
this.framesTypesRx = null;
this.fixedDistributionRx = null;
this.divLegend = null;
for(var i = 0;i < this.divInfo.length;i++) {
this.divInfo[i] = null
}
this.divInfo = []
};
goog.provide("mf.ui.component.TrafficComponent");
goog.require("mf.ui.component.SingleWidgetComponent");
goog.require("mf.ui.widget.TrafficWidget");
mf.ui.component.TrafficComponent = function(componentData) {
goog.base(this, componentData);
this._widget = new mf.ui.widget.TrafficWidget
};
goog.inherits(mf.ui.component.TrafficComponent, mf.ui.component.SingleWidgetComponent);
mf.ui.component.TrafficComponent.prototype.getFieldName = function(dataField) {
if(dataField) {
return this._widget.getFieldName(dataField)
}else {
return goog.base(this, "getFieldName")
}
};
goog.provide("mf.ui.HelpBoxRenderer");
goog.require("goog.dom");
goog.require("mf.Utils");
mf.ui.HelpBoxRenderer = function() {
goog.ui.ControlRenderer.call(this)
};
goog.inherits(mf.ui.HelpBoxRenderer, goog.ui.ControlRenderer);
goog.addSingletonGetter(mf.ui.HelpBoxRenderer);
mf.ui.HelpBoxRenderer.prototype.createDom = function(parent) {
var createDOM = goog.dom.createDom;
var element = createDOM("div", "b-help-box", createDOM("div", "b-help-box-head", parent._title = createDOM("div", "b-help-box-title"), parent._close = createDOM("div", "b-help-box-img-close")), parent._separator = createDOM("div", "b-help-box-separator"), parent._content = createDOM("div", "b-help-box-content"));
mf.Utils.setAttributesForSelenium(parent._close, "closeElement", "closeElement");
mf.Utils.setAttributesForSelenium(element, "popup", "helpBox");
return element
};
mf.ui.HelpBoxRenderer.prototype.appendElement = function(element) {
document.body.appendChild(element)
};
mf.ui.HelpBoxRenderer.prototype.removeElement = function(element) {
goog.dom.removeNode(element)
};
mf.ui.HelpBoxRenderer.prototype.setData = function(parent, header, content) {
parent._title.innerHTML = header;
parent._separator.innerHTML = "&nbsp;";
if(goog.isObject(content)) {
goog.dom.appendChild(parent._content, content)
}else {
parent._content.innerHTML = content
}
};
mf.ui.HelpBoxRenderer.prototype.addShadow = function(parent) {
goog.dom.classes.add(parent.element_, "g-shadow")
};
mf.ui.HelpBoxRenderer.prototype.setStyle = function(parent, style, value) {
goog.style.setStyle(parent.element_, style, value)
};
mf.ui.HelpBoxRenderer.prototype.setSize = function(parent, size) {
if(!size) {
return
}
goog.style.setStyle(parent.element_, "min-width", size.min_width.text + size.min_width.metric);
goog.style.setStyle(parent.element_, "min-height", size.min_height.text + size.min_height.metric);
goog.style.setStyle(parent.element_, "max-width", size.max_width.text + size.max_width.metric);
goog.style.setStyle(parent.element_, "max-height", size.max_height.text + size.max_height.metric)
};
goog.provide("mf.ui.HelpBox");
goog.require("goog.events.EventHandler");
goog.require("goog.events.EventType");
goog.require("goog.positioning.AbsolutePosition");
goog.require("goog.positioning.Corner");
goog.require("goog.ui.Component");
goog.require("goog.ui.Popup");
goog.require("goog.ui.PopupBase.EventType");
goog.require("goog.userAgent");
goog.require("mf.ui.HelpBoxRenderer");
mf.ui.HelpBox = function(parent, position, renderer) {
goog.base(this);
this._parentEl = parent;
this.renderer_ = renderer || mf.ui.HelpBoxRenderer.getInstance();
this.setAutoHide(false);
this.setHideOnEscape(true);
this.dom_ = goog.dom.getDomHelper();
if(position) {
this._position = position
}
};
goog.inherits(mf.ui.HelpBox, goog.ui.Popup);
mf.ui.HelpBox.prototype.OFFSET_BETWEEN_HELP_AND_PARENT = -3;
mf.ui.HelpBox.prototype._bottomPadding = goog.userAgent.IE ? 38 : 25;
mf.ui.HelpBox.prototype.eventHandler = null;
mf.ui.HelpBox.prototype._title = null;
mf.ui.HelpBox.prototype._position = null;
mf.ui.HelpBox.prototype._separator = null;
mf.ui.HelpBox.prototype._content = null;
mf.ui.HelpBox.prototype._close = null;
mf.ui.HelpBox.prototype._parentEl = null;
mf.ui.HelpBox.prototype.paddingRightToContent = 30;
mf.ui.HelpBox.prototype.createDom = function() {
if(!this.element_) {
this.element_ = this.getRenderer().createDom(this);
this.decorateInternal(this.element_);
this.getRenderer().appendElement(this.element_)
}
};
mf.ui.HelpBox.prototype.decorateInternal = function(element) {
if(!mf.ui.HelpBox.superClass_.getPosition.call(this)) {
var pos = null;
if(!this._position) {
this.setPinnedCorner(goog.positioning.Corner.TOP_LEFT);
pos = new goog.positioning.AnchoredViewportPosition(this._parentEl, goog.positioning.Corner.BOTTOM_LEFT)
}else {
this.setPinnedCorner(goog.positioning.Corner.BOTTOM_RIGHT);
pos = this._position
}
this.setPosition(pos)
}
this.getHandler().listen(this, goog.ui.PopupBase.EventType.HIDE, function() {
this._processAfterHide()
}, false, this);
this.getHandler().listen(this._close, goog.events.EventType.CLICK, function() {
if(mf.core.getInstance().getHelpManager().isEnabled()) {
mf.core.getInstance().getHelpManager().closeHelpBox(e)
}
this.setVisible(false);
this._processAfterHide()
}, false, this)
};
mf.ui.HelpBox.prototype.getRenderer = function() {
return this.renderer_
};
mf.ui.HelpBox.prototype.setData = function(data) {
this.getRenderer().setData(this, data.help_header, data.help_content)
};
mf.ui.HelpBox.prototype.correctContentHeight = function() {
var helpBoxHeight = goog.style.getSize(this.getElement()).height;
var titleHeight = goog.style.getSize(this._title).height;
if(goog.style.getSize(this._content).height >= helpBoxHeight - titleHeight) {
goog.style.setStyle(this._content, "height", helpBoxHeight - titleHeight - this._bottomPadding + "px");
if(goog.userAgent.IE && !goog.userAgent.isVersionOrHigher(8)) {
goog.style.setStyle(this._content, "width", goog.style.getSize(this.getElement()).width - this.paddingRightToContent + "px")
}
}
if(goog.userAgent.IE && !goog.userAgent.isVersionOrHigher(9)) {
if(goog.style.getSize(this._content).height + titleHeight >= helpBoxHeight - 5) {
goog.style.setStyle(this._content, "height", helpBoxHeight - titleHeight - 25 + "px")
}
}
};
mf.ui.HelpBox.prototype.setPositionOfParentCenter = function() {
var helpWidth = parseInt(this.element_.offsetWidth, 10);
var parentWidth = parseInt(this._parentEl.offsetWidth, 10);
var helpShift = Math.round((parentWidth - helpWidth) / 2);
var helpBorder = new goog.math.Box(0, 0, 0, 0);
var stepForShift = 15;
var preserveSize = goog.style.getScrollbarWidth() + 2;
var cornerParent;
var cornerPopup;
var realHeight;
var popUp = this.getElement();
this.setCenterOfScreen();
realHeight = goog.style.getSize(popUp).height;
var helpOffset = new goog.math.Coordinate(helpShift, this.OFFSET_BETWEEN_HELP_AND_PARENT);
var overflowStatus = goog.positioning.positionAtAnchor(this._parentEl, goog.positioning.Corner.TOP_LEFT, popUp, goog.positioning.Corner.BOTTOM_LEFT, helpOffset, helpBorder, goog.positioning.Overflow.FAIL_Y);
if(overflowStatus & goog.positioning.OverflowStatus.FAILED_TOP) {
cornerParent = goog.positioning.CornerBit.BOTTOM;
cornerPopup = 0
}else {
cornerParent = 0;
cornerPopup = goog.positioning.CornerBit.BOTTOM
}
while(goog.positioning.OverflowStatus.FAILED_LEFT & goog.positioning.positionAtAnchor(this._parentEl, cornerParent, popUp, cornerPopup, helpOffset, helpBorder, goog.positioning.Overflow.FAIL_X)) {
helpShift += stepForShift;
helpOffset = new goog.math.Coordinate(helpShift, this.OFFSET_BETWEEN_HELP_AND_PARENT)
}
while(goog.positioning.OverflowStatus.FAILED_RIGHT & goog.positioning.positionAtAnchor(this._parentEl, cornerParent, popUp, cornerPopup, new goog.math.Coordinate(helpShift + preserveSize, this.OFFSET_BETWEEN_HELP_AND_PARENT), helpBorder, goog.positioning.Overflow.FAIL_X) || goog.style.getSize(popUp).height != realHeight) {
helpShift -= stepForShift
}
goog.positioning.positionAtAnchor(this._parentEl, cornerParent, popUp, cornerPopup, new goog.math.Coordinate(helpShift, this.OFFSET_BETWEEN_HELP_AND_PARENT))
};
mf.ui.HelpBox.prototype.setCorrectPosition = function() {
var currentPosition = this.getPosition();
if(currentPosition) {
var popupSize = goog.style.getSize(this.getElement());
var posX = currentPosition.coordinate.x - popupSize.width;
var posY = currentPosition.coordinate.y - popupSize.height;
posX = posX > 0 ? posX : 0;
posY = posY > 0 ? posY : 0;
var viewSize = goog.dom.getViewportSize();
if(currentPosition.coordinate.x + popupSize.width > viewSize.width) {
posX = viewSize.width - popupSize.width - goog.style.getScrollbarWidth()
}
if(currentPosition.coordinate.y + popupSize.height > viewSize.height) {
posY = viewSize.height - popupSize.height - goog.style.getScrollbarWidth()
}
this.setPosition(new goog.positioning.AbsolutePosition(posX, posY))
}
};
mf.ui.HelpBox.prototype.setCenterOfScreen = function() {
var screenSize = goog.dom.getViewportSize();
var popupEl = this.getElement();
var x = Math.round(screenSize.width / 2) - Math.round(popupEl.offsetWidth / 2);
var y = Math.round(screenSize.height / 2) - Math.round(popupEl.offsetHeight / 2);
this.setPosition(new goog.positioning.AbsolutePosition(x, y))
};
mf.ui.HelpBox.prototype.setStyles = function(styles) {
this.getRenderer().setStyle(this, "z-index", "2004");
this.getRenderer().setSize(this, styles.property);
if(this._title) {
this.setStylesForElement(this._title, styles.header)
}
if(this._separator) {
this.setStylesForElement(this._separator, styles.separator)
}
if(this._content) {
this.setStylesForElement(this._content, styles.content)
}
};
mf.ui.HelpBox.prototype.setStylesForElement = function(element, stylesInfo) {
var convertor = {font_family:"fontFamily", font_size:"fontSize", font_weight:"fontWeight", bg_color:"backgroundColor"};
var styleName, styleValue;
for(var xmlStyleName in stylesInfo) {
styleName = convertor[xmlStyleName] || xmlStyleName;
styleValue = stylesInfo[xmlStyleName].text ? stylesInfo[xmlStyleName].text : stylesInfo[xmlStyleName];
if(stylesInfo[xmlStyleName].metric) {
styleValue += stylesInfo[xmlStyleName].metric
}
goog.style.setStyle(element, styleName, styleValue)
}
};
mf.ui.HelpBox.prototype.getHandler = function() {
if(!this.eventHandler) {
this.eventHandler = new goog.events.EventHandler(this)
}
return this.eventHandler
};
mf.ui.HelpBox.prototype.setVisible = function(flag) {
goog.base(this, "setVisible", flag);
if(flag) {
this.getRenderer().addShadow(this)
}
};
mf.ui.HelpBox.prototype._processAfterHide = function() {
this.dispose()
};
mf.ui.HelpBox.prototype.disposeInternal = function() {
goog.dom.removeNode(this.element_);
this._parentEl = null;
this._title = null;
this._separator = null;
this._content = null;
this._position = null;
this._close = null;
goog.base(this, "disposeInternal")
};
goog.provide("mf.ui.widget.TabsComponentWidgetRenderer");
mf.ui.widget.TabsComponentWidgetRenderer = function() {
};
goog.addSingletonGetter(mf.ui.widget.TabsComponentWidgetRenderer);
mf.ui.widget.TabsComponentWidgetRenderer.prototype.createDom = function(parent) {
var dom = parent.getDomHelper();
var element = dom.createDom("span", "b-title-panel", parent.titleEl = dom.createDom("div", "b-title-panel-title"));
return element
};
goog.provide("mf.ui.TabButton");
goog.require("goog.ui.Button");
mf.ui.TabButton = function(label, opt_renderer) {
this._btnCaption = label;
label = "";
goog.ui.Button.call(this, label, opt_renderer)
};
goog.inherits(mf.ui.TabButton, goog.ui.Button);
mf.ui.TabButton.prototype._chart = null;
mf.ui.TabButton.prototype._imgPath = null;
mf.ui.TabButton.prototype._hasImage = false;
mf.ui.TabButton.prototype._imageOnly = false;
mf.ui.TabButton.prototype._chartData = null;
mf.ui.TabButton.prototype._hasPie = false;
mf.ui.TabButton.prototype._btnCaption = "";
mf.ui.TabButton.prototype.createDom = function() {
goog.base(this, "createDom")
};
mf.ui.TabButton.prototype.setData = function(data) {
if(data.prefix_by == "image_only") {
this._imageOnly = true;
this._imgPath = data.img_path
}else {
if(data.prefix_by == "image") {
this._hasImage = true;
this._imgPath = data.img_path
}else {
if(data.prefix_by == "pie" && data.chartData) {
this._hasPie = true;
this._chartData = data.chartData
}
}
}
};
mf.ui.TabButton.prototype.enterDocument = function() {
goog.base(this, "enterDocument");
if(this._imageOnly) {
var imgEl = this.dom_.createDom("img", {"src":this._imgPath, "title":this._btnCaption, "class":"b-tabButton-block-img"});
goog.dom.insertChildAt(this.element_, imgEl, 0)
}
if(this._hasImage) {
var imgEl = this.dom_.createDom("img", {"src":this._imgPath, "class":"b-tabButton-block-img"});
goog.dom.insertChildAt(this.element_, imgEl, 0)
}
if(this._hasPie) {
var tabEl = this.dom_.createDom("div", "b-tabButton-pie_cont", null);
this.element_.appendChild(tabEl);
this._chart = new mf.ui.component.ChartComponent(this.chartComponentData);
this.addChild(this._chart, true);
tabEl.appendChild(this._chart.getElement());
this._chart.setData(this._chartData)
}
if(!this._imageOnly) {
var stringContainerEl = this.dom_.createDom("span", "b-tabButton-text_cont", this._btnCaption);
this.element_.appendChild(stringContainerEl)
}
if(this._imageOnly) {
goog.dom.classes.add(this.element_, "b-tab-panel-button-img-only")
}else {
if(!this._hasImage && !this._hasPie) {
goog.dom.classes.add(stringContainerEl, "b-tabButton-text_cont_only")
}
}
};
mf.ui.TabButton.prototype.chartComponentData = {"name":"", "inherits":"dependencies", "type":"2d_pie_simple", "is_highcharts":"true", "presentation":{"title":"", "can_be_minimized":"false"}, "datasrc":{"device_type":"STA", "field_name":"NOISE_FLOOR"}};
goog.provide("mf.ui.widget.TabsComponentWidget");
goog.require("mf.ui.widget.TabsComponentWidgetRenderer");
goog.require("mf.ui.TabButton");
goog.require("mf.ui.title.items.LinkButtonRenderer");
goog.require("mf.ui.widget.Widget");
mf.ui.widget.TabsComponentWidget = function() {
goog.base(this, mf.ui.widget.TabsComponentWidgetRenderer.getInstance());
this._tabs = [];
this._selectedTabIndex = -1
};
goog.inherits(mf.ui.widget.TabsComponentWidget, mf.ui.BaseComponent);
mf.ui.widget.TabsComponentWidget.prototype._delimiterClass = null;
mf.ui.widget.TabsComponentWidget.prototype._role = "tabBar";
mf.ui.widget.TabsComponentWidget.prototype._name = null;
mf.ui.widget.TabsComponentWidget.prototype._datasrc = null;
mf.ui.widget.TabsComponentWidget.prototype._tabs = null;
mf.ui.widget.TabsComponentWidget.prototype._tabContainerPlacement = null;
mf.ui.widget.TabsComponentWidget.prototype.eventInfo = null;
mf.ui.widget.TabsComponentWidget.prototype.contToReplace = null;
mf.ui.widget.TabsComponentWidget.prototype.selectedContToReplace = null;
mf.ui.widget.TabsComponentWidget.prototype._hasItemName = false;
mf.ui.widget.TabsComponentWidget.prototype._defaulttab = -1;
mf.ui.widget.TabsComponentWidget.prototype._selectedTabIndex = -1;
mf.ui.widget.TabsComponentWidget.prototype.contCompToShow = [];
mf.ui.widget.TabsComponentWidget.prototype._useParentFilter = false;
mf.ui.widget.TabsComponentWidget.prototype.titleEl = null;
mf.ui.widget.TabsComponentWidget.prototype.enterDocument = function() {
goog.base(this, "enterDocument");
this.getHandler().listen(this, goog.ui.Component.EventType.ACTION, this._onTabClicking)
};
mf.ui.widget.TabsComponentWidget.prototype.setData = function(data) {
if(this._tabs) {
for(var i = 0;i < this._tabs.length;i++) {
this._tabs[i].dispose()
}
goog.array.clear(this._tabs);
this._selectedTabIndex = -1;
this._defaulttab = -1;
this._tabContainerPlacement = data.tabContainerPlacement ? data.tabContainerPlacement : null;
this.contToReplace = data.namesOfContainersToReplace;
this._hasItemName = data.hasItemName
}
if(goog.isDef(data.event) && goog.isDef(data.event.left_click)) {
this.eventInfo = data.event.left_click;
this.eventInfo.type = this.eventInfo.event_type;
this.eventInfo.targetID = this.eventInfo.target_id
}else {
this.eventInfo = {type:"userAction", targetID:this.parentName, user_action:mf.constants.TAB_VALUE_CHANGED}
}
if(mf.Utils.existsAndIsTrue(data.use_parent_filters)) {
this.setUseParentFilter(true)
}
if(mf.core) {
var command = mf.core.getInstance().getCommandFactory().getCommand(this.eventInfo);
this._commandResponder = command
}
this._datasrc = data.datasrc ? data.datasrc : null;
if(data.containers) {
this.contCompToShow = data.containers
}
this.addTabs(data.items || data.data);
if(this.eventInfo.type != "userAction" && this.eventInfo.type != mf.commands.Commands.OPEN_PAGE && !data.spike) {
var actualContainer = mf.Utils.getParentByRole(this, "container");
var contOrCompNameToShow = this.contCompToShow[this._selectedTabIndex];
if(contOrCompNameToShow) {
var component = mf.Utils.getParentByRole(this, "component");
var compKey = "comp_to_show-" + component.getName();
var executesReplaceComponent = mf.core.getInstance().getHistoryHelper().getValueByKey(compKey);
if(actualContainer && actualContainer.getName() != contOrCompNameToShow && !executesReplaceComponent) {
this._actionOnClick()
}
if(component && component.parentComponentName && component.parentComponentName != contOrCompNameToShow && executesReplaceComponent) {
this._actionOnClick()
}
}
}
var currentPage = mf.Utils.getCore().getPage();
if(currentPage) {
currentPage.windowsResizeHandler()
}
};
mf.ui.widget.TabsComponentWidget.prototype.setDataForItemCount = function(idx, itemCount) {
var caption = this._tabs[idx].getCaption();
var newCaption = caption.replace(/ \([0-9]+\)$/g, "");
newCaption = newCaption + " (" + itemCount + ")";
this._tabs[idx].setCaption(newCaption)
};
mf.ui.widget.TabsComponentWidget.prototype.setDataForItemText = function(idx, itemText) {
var self = this;
try {
this._tabs[idx].setCaption(itemText)
}catch(err) {
setTimeout(function() {
self._tabs[idx].setCaption(itemText)
}, 10)
}
};
mf.ui.widget.TabsComponentWidget.prototype.setDataForMouseHoverText = function(idx, MouseHoverText) {
var self = this;
try {
goog.dom.setProperties(this._tabs[idx].getElement(), {title:MouseHoverText})
}catch(err) {
setTimeout(function() {
goog.dom.setProperties(self._tabs[idx].getElement(), {title:MouseHoverText})
}, 10)
}
};
mf.ui.widget.TabsComponentWidget.prototype._setActiveTab = function(index) {
};
mf.ui.widget.TabsComponentWidget.prototype.getSelectedTabIndex = function() {
return this._selectedTabIndex
};
mf.ui.widget.TabsComponentWidget.prototype.hasItemName = function() {
return this._hasItemName
};
mf.ui.widget.TabsComponentWidget.prototype.addTab = function(data) {
var tab = null;
var component = mf.Utils.getParentByRole(this, "component");
if(component && component.getOptionalStyle(mf.ui.component.Component.constants.STYLES.PREFIX_BY_PIE_IMAGE_TAB)) {
var btnLabel = data.display_string;
if(data.chartData && data.chartData.data && data.chartData.data.tab_label) {
btnLabel = data.chartData.data.tab_label
}
tab = new mf.ui.TabButton(btnLabel, mf.ui.title.items.LinkButtonRenderer.getInstance());
tab.setData(data)
}else {
if(data.img_path) {
var displayStr = data.display_string;
tab = new mf.ui.TabButton(displayStr, mf.ui.title.items.LinkButtonRenderer.getInstance());
tab.setData(data)
}else {
var displayStr = data.display_string;
tab = new goog.ui.Button(displayStr, mf.ui.title.items.LinkButtonRenderer.getInstance())
}
}
tab.setSupportedState(goog.ui.Component.State.HOVER, true);
tab.setSupportedState(goog.ui.Component.State.FOCUSED, true);
this.addChild(tab, true);
tab.group_by = data.group_by;
this._tabs.push(tab);
if(data.selected) {
this.selectedContToReplace = data.cont_or_page_or_comp_name;
this._setActiveTab(this._tabs.length - 1)
}
};
mf.ui.widget.TabsComponentWidget.prototype.addTabs = function(tabs) {
if(!tabs) {
throw new Error("Tabs data is not specified");
}
goog.object.forEach(tabs, function(tab) {
this.addTab(tab)
}, this)
};
mf.ui.widget.TabsComponentWidget.prototype._onTabClicking = function(e) {
var tab = e.target;
if(tab == this || !tab.getValue) {
return false
}
var checkedTab = this.getActiveTab();
if(tab == checkedTab) {
tab.setEnabled(true);
return false
}
if(checkedTab) {
checkedTab.setEnabled(true)
}
this._selectedTabIndex = goog.array.indexOf(this._tabs, tab);
if(!this.hasSelectedTab()) {
this._setActiveTab(0)
}
tab.setEnabled(false);
this._setHistory(tab);
this._actionOnClick();
return true
};
mf.ui.widget.TabsComponentWidget.prototype._actionOnClick = function() {
if(this.contCompToShow && this.contCompToShow[this._selectedTabIndex]) {
if(this.eventInfo.type == mf.commands.Commands.OPEN_PAGE) {
this.eventInfo.targetID = this.contCompToShow[this._selectedTabIndex];
this.eventInfo.target_id = this.eventInfo.targetID
}else {
var parentComp = mf.Utils.getParentByRole(this, "component");
var currentPage = mf.Utils.getCore().getPage();
var currentPageOptions = mf.core.getInstance().getHistoryHelper().getPageOptions();
if(this.eventInfo.type == mf.commands.Commands.REPLACE_CONTAINER) {
var contToShow = this.contCompToShow[this._selectedTabIndex];
this.eventInfo.sourceID = contToShow;
currentPageOptions["cont_to_show-" + parentComp.getName()] = contToShow
}
if(this.eventInfo.type == mf.commands.Commands.REPLACE_COMPONENT) {
var compToShow = this.contCompToShow[this._selectedTabIndex];
this.eventInfo.sourceID = compToShow;
this.eventInfo.target_id = parentComp.parentComponentName;
currentPageOptions["comp_to_show-" + parentComp.getName()] = compToShow
}
mf.core.getInstance().getHistoryHelper().preparePageOptions(currentPage.getName(), currentPageOptions);
mf.core.getInstance().getHistoryHelper().updateURL()
}
var command = mf.core.getInstance().getCommandFactory().getCommand(this.eventInfo);
this._commandResponder = command
}
this._commandResponder.execute(this)
};
mf.ui.widget.TabsComponentWidget.prototype._setHistory = function(selectedTab) {
var currentPage = mf.Utils.getCore().getPage();
var currentPageOptions = mf.core.getInstance().getHistoryHelper().getPageOptions();
currentPageOptions["group_by"] = selectedTab.group_by;
mf.core.getInstance().getHistoryHelper().preparePageOptions(currentPage.getName(), currentPageOptions);
mf.core.getInstance().getHistoryHelper().updateURL()
};
mf.ui.widget.TabsComponentWidget.prototype._setActiveTab = function(index) {
this._checkIndex(index);
if(this.hasSelectedTab()) {
this._tabs[this._selectedTabIndex].setEnabled(true)
}
this._selectedTabIndex = index;
this._tabs[index].setEnabled(false)
};
mf.ui.widget.TabsComponentWidget.prototype.getActiveTab = function() {
return this.hasSelectedTab() ? this._tabs[this._selectedTabIndex] : null
};
mf.ui.widget.TabsComponentWidget.prototype.hasSelectedTab = function() {
return this._selectedTabIndex >= 0 ? true : false
};
mf.ui.widget.TabsComponentWidget.prototype._checkIndex = function(index) {
if(index >= this._tabs.length || index < 0) {
throw new Error("Invalid index " + index);
}
};
mf.ui.widget.TabsComponentWidget.prototype.getValue = function() {
return this.hasSelectedTab() ? this._tabs[this._selectedTabIndex].getValue() : null
};
mf.ui.widget.TabsComponentWidget.prototype.getName = function() {
return this._name
};
mf.ui.widget.TabsComponentWidget.prototype.getDatasrc = function() {
return this._datasrc
};
mf.ui.widget.TabsComponentWidget.prototype.refreshGroupBy = function() {
var newGroupBy = this.getGroupBy();
var datasrc = this.getDatasrc();
if(datasrc && newGroupBy != "undefined") {
datasrc.group_by = newGroupBy
}
};
mf.ui.widget.TabsComponentWidget.prototype.getGroupBy = function() {
var tab = this.getActiveTab();
var groupBy = tab && tab.group_by;
var component = mf.Utils.getParentByRole(this, "component") || this;
var datasrc = component.getDatasrc();
if(datasrc && datasrc.group_by !== "undefined") {
groupBy = datasrc.group_by
}
if(!groupBy) {
var pageOptions = mf.core.getInstance().getHistoryHelper().pageOptions;
if(pageOptions && pageOptions["group_by"] && !groupBy) {
groupBy = pageOptions["group_by"]
}
}
return groupBy || "undefined"
};
mf.ui.widget.TabsComponentWidget.prototype.setHelpState = function() {
};
mf.ui.widget.TabsComponentWidget.prototype.disposeInternal = function() {
goog.base(this, "disposeInternal");
for(var i = 0;i < this._tabs.length;i++) {
this._tabs[i].dispose()
}
goog.array.clear(this._tabs);
this.eventInfo = null;
this.getHandler().removeAll();
this._selectedTabIndex = -1;
this._commandResponder = null;
this._renderer = null;
this.contToReplace = null
};
mf.ui.widget.TabsComponentWidget.prototype.getTabs = function() {
return this._tabs
};
mf.ui.widget.TabsComponentWidget.prototype.getFilterForRequest = function(commandType, opt_isSelfTarget, opt_useDataSrc, opt_useParentFilter) {
if(this.getUseParentFilter()) {
var container = mf.Utils.getParentByRole(this, "container");
var filters = mf.core.getInstance().getFilterManager().getFilters(container.getName());
return filters
}
return new mf.ChainFilter
};
mf.ui.widget.TabsComponentWidget.prototype.setUseParentFilter = function(value) {
this._useParentFilter = value
};
mf.ui.widget.TabsComponentWidget.prototype.getUseParentFilter = function() {
return this._useParentFilter
};
mf.ui.widget.TabsComponentWidget.prototype.getTitleEl = function() {
return this.titleEl
};
goog.provide("mf.ui.component.TabsComponent");
goog.require("mf.ui.component.SingleWidgetComponent");
goog.require("mf.ui.widget.TabsComponentWidget");
mf.ui.component.TabsComponent = function(componentData) {
goog.base(this, componentData);
this._widget = new mf.ui.widget.TabsComponentWidget;
this._componentData = componentData;
if(componentData.items) {
this._itemsData = componentData.items
}
this._itemsData = componentData.items || []
};
goog.inherits(mf.ui.component.TabsComponent, mf.ui.component.SingleWidgetComponent);
mf.ui.component.TabsComponent.prototype.parentComponentName = null;
mf.ui.component.TabsComponent.prototype._itemsData = [];
mf.ui.component.TabsComponent.prototype._componentData = null;
mf.ui.component.TabsComponent.prototype.createDom = function(parent) {
var element = goog.base(this, "createDom", parent);
if(this.getOptionalStyle(mf.ui.component.Component.constants.STYLES.PREFIX_BY_PIE_IMAGE_TAB)) {
goog.dom.classes.add(element, "b-pieImageTabsBar")
}else {
if(this.getOptionalStyle(mf.ui.component.Component.constants.STYLES.GLOBAL_TAB)) {
goog.dom.classes.add(element, "b-globalTabsBar")
}else {
goog.dom.classes.add(element, "b-tabsBar");
if(this.getOptionalStyle(mf.ui.component.Component.constants.STYLES.INTERNAL_TABS)) {
goog.dom.classes.add(element, "b-tabsBar-internal");
goog.style.setStyle(this.parent_.getElement(), {"background":"none"})
}
if(this.getOptionalStyle(mf.ui.component.Component.constants.STYLES.VALUE_ALIGN_LEFT)) {
goog.style.setStyle(element, {"text-align":"left"})
}
}
}
if(this.getOptionalStyle(mf.ui.component.Component.constants.STYLES.PUSH_BUTTON_TABS)) {
goog.dom.classes.add(element, "b-tabsBar-push-tabs")
}
var container = mf.Utils.getParentByRole(this, "container");
if(container) {
goog.dom.classes.add(container.getElement(), "b-tabsBar-container");
if(container.getOptionalStyle(mf.ui.Container.Constants.Style.TAB_BAR_USUAL_COLOR)) {
goog.dom.classes.add(element, "b-tabsBar-usual-color")
}
}
return element
};
mf.ui.component.TabsComponent.prototype.setData = function(data, isUpdate) {
this.getWidget().setData(data);
if(this.datasrc) {
this.datasrc.group_by = "undefined"
}
this.adjustSizes()
};
mf.ui.component.TabsComponent.prototype.setDataForItemText = function(data, isUpdate) {
var itemName = data.name;
var idx = this.getItemIndexByItemName(itemName);
this.getWidget().setDataForItemText(idx, data.data[0].label);
if(data.data[0].mouseHoverText) {
this.getWidget().setDataForMouseHoverText(idx, data.data[0].mouseHoverText)
}
this.adjustSizes()
};
mf.ui.component.TabsComponent.prototype.setDataForItemCount = function(data, isUpdate) {
var itemName = data.name;
var idx = this.getItemIndexByItemName(itemName);
var self = this;
var value = data.data[0].value;
setTimeout(function() {
self.getWidget().setDataForItemCount(idx, value);
self.adjustSizes()
}, 10)
};
mf.ui.component.TabsComponent.prototype.getItemIndexByItemName = function(itemName) {
var idx = -1;
for(var i = 0;i < this._itemsData.length;i++) {
if(this._itemsData[i].item_name == itemName) {
idx = i;
break
}
}
return idx
};
mf.ui.component.TabsComponent.prototype.adjustSizes = function() {
var parent = this.getParent();
if(parent && parent.getRole) {
if(parent.getRole() == "title.bar" && !this.getOptionalStyle("push-button-tabs")) {
this._adjustTabsSizeInContainerTitle(parent)
}
if(parent.getRole() == "componentTitle") {
this._adjustTabsSizeInComponentTitle()
}
}
};
mf.ui.component.TabsComponent.prototype._adjustTabsSizeInComponentTitle = function() {
};
mf.ui.component.TabsComponent.prototype._adjustTabsSizeInContainerTitle = function(parent) {
var titleLeftBox = parent.getRenderer().getLeftBox(parent);
var titleLeftBoxChildren = goog.dom.getChildren(titleLeftBox);
titleLeftBoxChildren = $.extend([], titleLeftBoxChildren);
goog.array.remove(titleLeftBoxChildren, this.getElement());
var childrenWidth = mf.Utils.getRealWidthOfElements(titleLeftBoxChildren);
var tabsWidth = this.getNecessaryWidth();
var totalWidth = childrenWidth + tabsWidth;
goog.style.setWidth(titleLeftBox, totalWidth);
goog.style.setWidth(this.getElement(), tabsWidth)
};
mf.ui.component.TabsComponent.prototype.getNecessaryWidth = function() {
var widget = this.getWidget();
var componentTabs = widget.getTabs();
var titleEl = widget.getTitleEl();
var tabElements = [];
if(titleEl) {
tabElements.push(titleEl)
}
for(var i = 0;i < componentTabs.length;i++) {
tabElements.push(componentTabs[i].getElement())
}
var additionalWidth = this._getAdditionalWidth();
var totalWidth = mf.Utils.getRealWidthOfElements(tabElements) + additionalWidth;
return totalWidth
};
mf.ui.component.TabsComponent.prototype._getAdditionalWidth = function() {
var additionalWidth = 0;
var additionalWidthForOneBoldLetter = 0.88;
var tabsData = this.getWidget().getTabs();
if(tabsData && !goog.array.isEmpty(tabsData)) {
var max = 0;
for(var i = 0;i < tabsData.length;i++) {
var curent = tabsData[i].getCaption().length;
if(max < curent) {
max = curent
}
}
additionalWidth = Math.round(max * additionalWidthForOneBoldLetter)
}
return additionalWidth
};
mf.ui.component.TabsComponent.prototype.getDataForRequest = function() {
var data = goog.base(this, "getDataForRequest");
data.filter = mf.core.getInstance().getFilterManager().getFilters(this.getName());
data.group_by = this.getWidget().getGroupBy();
var historyHelper = mf.core.getInstance().getHistoryHelper();
var contKey = "cont_to_show-" + this.getName();
var compKey = "comp_to_show-" + this.getName();
data.shown_cont_or_comp = historyHelper.getValueByKey(contKey) || historyHelper.getValueByKey(compKey);
data.itemsData = [];
for(var i = 0;i < this._itemsData.length;i++) {
var itemData = this._itemsData[i];
if(itemData.datasrc) {
var tmpData = {"datasrc":itemData.datasrc, "filter":data.filter, "name":itemData.item_name, "type":"tab_count"};
if(this._itemsData[i].type) {
tmpData.type = this._itemsData[i].type
}
data.itemsData.push(tmpData)
}
}
return data
};
mf.ui.component.TabsComponent.prototype.setPosition = function(pos) {
this.position = pos
};
mf.ui.component.TabsComponent.prototype.getPosition = function() {
return this.position
};
mf.ui.component.TabsComponent.prototype.setDefaultState = function() {
};
mf.ui.component.TabsComponent.prototype.createSingleTabData = function(tabText, groupBy) {
var data = {"display_string":tabText, "group_by":groupBy, "selected":false};
return data
};
mf.ui.component.TabsComponent.prototype.setTitleText = function(titleText) {
if(!goog.string.endsWith(titleText, ":")) {
titleText += ":"
}
goog.dom.setTextContent(this.getWidget().titleEl, titleText)
};
mf.ui.component.TabsComponent.prototype.disposeInternal = function() {
goog.base(this, "disposeInternal");
this.getWidget().dispose();
this._widget = null;
this._itemsData = null
};
goog.provide("mf.ui.widget.CustomComponentWidget");
goog.require("mf.ui.widget.Widget");
mf.ui.widget.CustomComponentWidget = function() {
goog.base(this)
};
goog.inherits(mf.ui.widget.CustomComponentWidget, mf.ui.widget.Widget);
mf.ui.widget.CustomComponentWidget.prototype.setData = function(data) {
var component = this.getComponent();
if(!component || !this.element_) {
return
}
while(this.element_.hasChildNodes()) {
this.element_.removeChild(this.element_.lastChild)
}
var executionData = component.datasrc.entry_fn;
var resultHTML = eval(executionData);
this.element_.innerHTML = resultHTML
};
mf.ui.widget.CustomComponentWidget.prototype.getContainerFilters = function() {
var parent = this.getParent();
while(parent) {
if(parent.getRole && parent.getRole() == "container") {
var filters = [];
for(var filterId in parent.filters) {
var filter = parent.filters[filterId];
filters.push({"name":filter.getName(), "value":filter.getValue()})
}
return filters
}
parent = parent.getParent()
}
return null
};
goog.provide("mf.ui.component.CustomComponent");
goog.require("mf.ui.component.SingleWidgetComponent");
goog.require("mf.ui.widget.CustomComponentWidget");
mf.ui.component.CustomComponent = function(componentData) {
mf.ui.component.SingleWidgetComponent.call(this, componentData);
this._widget = new mf.ui.widget.CustomComponentWidget
};
goog.inherits(mf.ui.component.CustomComponent, mf.ui.component.SingleWidgetComponent);
goog.provide("mf.ui.component.FixedDistributionComponent");
goog.require("mf.ui.component.SingleWidgetComponent");
goog.require("mf.ui.widget.FixedDistributionWidget");
mf.ui.component.FixedDistributionComponent = function(componentData) {
mf.ui.component.SingleWidgetComponent.call(this, componentData);
this._widget = new mf.ui.widget.FixedDistributionWidget
};
goog.inherits(mf.ui.component.FixedDistributionComponent, mf.ui.component.SingleWidgetComponent);
goog.provide("mf.ui.Refresher");
goog.require("goog.ui.Component");
goog.require("mf.ui.dialog.ModalDialogFactory");
goog.require("mf.ui.dialog.ModalDialog");
goog.require("goog.events");
mf.ui.Refresher = function(name) {
goog.base(this);
this.name = name;
this._AQSProxy = mf.core.getInstance().getAQSProxy();
this.eventHandler = new goog.events.EventHandler(this)
};
goog.inherits(mf.ui.Refresher, goog.ui.Component);
mf.ui.Refresher.SECOND_START_RFRESHER = 45;
mf.ui.Refresher.IGNORE_REFRESH = false;
mf.ui.Refresher.timeDelimiter = ":";
mf.ui.Refresher.prototype._role = "refresher";
mf.ui.Refresher.prototype.name = null;
mf.ui.Refresher.prototype._lastTimerId = 0;
mf.ui.Refresher.prototype._AQSProxy = null;
mf.ui.Refresher.prototype._refreshTarget = null;
mf.ui.Refresher.prototype._displayInfo = false;
mf.ui.Refresher.prototype._isRefreshing = false;
mf.ui.Refresher.prototype._iterationNumber = 0;
mf.ui.Refresher.prototype._modalDialog = null;
mf.ui.Refresher.prototype._controllerLastRefreshTimestamp = null;
mf.ui.Refresher.prototype.createDom = function() {
var dom, element;
dom = this.dom_;
element = dom.createDom("table", {"cellpadding":"0", "cellspacing":"0"}, dom.createDom("tbody", null, dom.createDom("tr", null, this.warningEl = dom.createElement("td"), this.displayEl = dom.createDom("td", null, this.displayTitleEl = dom.createElement("span"), this.displayTimeEl = dom.createElement("span")))));
this.decorateInternal(element)
};
mf.ui.Refresher.prototype.decorateInternal = function(element) {
goog.base(this, "decorateInternal", element);
goog.dom.classes.add(this.warningEl, "b-page-refresher_warning-icon");
this.warningEl.style.display = "none";
goog.dom.classes.add(this.displayEl, "b-page-refresher_last-upd");
this.displayEl.style.display = "none";
goog.dom.setTextContent(this.displayTitleEl, "Last updated: ")
};
mf.ui.Refresher.prototype.exitDocument = function() {
goog.base(this, "exitDocument");
this.stopTimer();
this.eventHandler.removeAll()
};
mf.ui.Refresher.prototype.disposeInternal = function() {
goog.base(this, "disposeInternal");
this.eventHandler.dispose();
if(this._modalDialog) {
this._modalDialog.dispose()
}
this._modalDialog = null;
this._AQSProxy = null;
this._refreshTarget = null
};
mf.ui.Refresher.prototype.setData = function(data) {
this.obtainControllerTimestamp();
if(data.display && data.display === "true") {
this._displayInfo = true;
this.displayTimeEl.innerHTML = this.getTimestampString();
this.displayEl.style.display = ""
}
};
mf.ui.Refresher.prototype.startTimer = function() {
var self = this;
var delay = this._getDelay();
this._lastTimerId = setTimeout(function() {
self._onTimer()
}, delay)
};
mf.ui.Refresher.prototype.stopTimer = function() {
clearTimeout(this._lastTimerId)
};
mf.ui.Refresher.prototype._getDelay = function() {
var delay = 0;
var nowSecond = parseInt(this._controllerLastRefreshTimestamp.second, 10);
if(nowSecond < mf.ui.Refresher.SECOND_START_RFRESHER) {
delay = mf.ui.Refresher.SECOND_START_RFRESHER - nowSecond
}else {
delay = 60 - nowSecond + mf.ui.Refresher.SECOND_START_RFRESHER
}
return delay * 1E3
};
mf.ui.Refresher.prototype._onTimer = function() {
if(mf.ui.Refresher.IGNORE_REFRESH) {
this.stopTimer();
return
}
if(this._isRefreshing) {
return
}
this._iterationNumber++;
this._isRefreshing = true;
this.obtainControllerTimestamp();
this.startTimer();
if(this._displayInfo) {
this.displayTimeEl.innerHTML = this.getTimestampString()
}
this._refreshTarget.refresh(this)
};
mf.ui.Refresher.prototype.getTimestampString = function() {
if(!this._controllerLastRefreshTimestamp) {
return"undefined"
}
return this._controllerLastRefreshTimestamp.hour + mf.ui.Refresher.timeDelimiter + this._controllerLastRefreshTimestamp.minute + mf.ui.Refresher.timeDelimiter + this._controllerLastRefreshTimestamp.second + " " + this._controllerLastRefreshTimestamp.apm
};
mf.ui.Refresher.prototype.getIterationNumber = function() {
return this._iterationNumber
};
mf.ui.Refresher.prototype.obtainControllerTimestamp = function() {
this._controllerLastRefreshTimestamp = this._AQSProxy.getTimestamp()
};
mf.ui.Refresher.prototype.onAfterRefresh = function(status, isDisposed) {
if(!status && !isDisposed) {
var titleText, errorMessage;
titleText = "Unable to Update";
errorMessage = "Unable to reach controller " + location.hostname + " since " + this.getTimestampString() + ".";
errorMessage += "<br><br> Check your network connection.";
this._showDialog(titleText, errorMessage)
}else {
this._hideDialog()
}
this.showWarningIcon(!status);
this._isRefreshing = false
};
mf.ui.Refresher.prototype.showWarningIcon = function(show) {
this.warningEl.style.display = show ? "" : "none"
};
mf.ui.Refresher.prototype._showDialog = function(titleText, errorMessage) {
if(!this._modalDialog) {
this._modalDialog = mf.ui.dialog.ModalDialogFactory.getDialog(mf.ui.dialog.ModalDialogFactory.DialogTypes.REFRESHER);
this._modalDialog.createDom();
this._modalDialog.setWidth(300);
this._modalDialog.setHeight(200);
this.eventHandler.listen(this._modalDialog, mf.ui.dialog.ModalDialog.Events.OK, this._onDialogClick)
}
this._modalDialog.setData(titleText, "", errorMessage);
if(!this._modalDialog.isShowed()) {
this._modalDialog.show()
}
};
mf.ui.Refresher.prototype._hideDialog = function() {
if(this._modalDialog && this._modalDialog.isShowed()) {
this._modalDialog.hide()
}
};
mf.ui.Refresher.prototype._onDialogClick = function(e) {
if(e.type != mf.ui.dialog.ModalDialog.Events.OK) {
return
}
if(!this._isRefreshing) {
this.stopTimer();
this._onTimer()
}
};
mf.ui.Refresher.prototype.setRefreshTarget = function(refreshTarget) {
this._refreshTarget = refreshTarget
};
mf.ui.Refresher.prototype.getRole = function() {
return this._role
};
mf.ui.Refresher.prototype.getRefresher = function() {
return this
};
goog.provide("mf.ChainFilter");
goog.require("mf.FilterStorage");
mf.ChainFilter = function(filter) {
this.filter_prop = {};
this.filter_prop.operator = mf.ChainFilter.OPERATOR.AND;
this.filter_list = [];
if(filter) {
this.setFilterFromAQS(filter)
}
};
mf.ChainFilter.OPERATOR = {AND:"and", OR:"or"};
mf.ChainFilter.concatChains = function(_chain1, _chain2) {
var chain1 = _chain1.clone();
var chain2 = _chain2.clone();
if(chain1.filter_prop.operator != chain2.filter_prop.operator) {
if(chain1.filter_list.length > 1 && chain2.filter_list.length < 2) {
chain1.removeDuplicates(chain2._getOnlyFiltersFromFilterList())
}else {
if(chain2.filter_list.length > 1 && chain1.filter_list.length < 2) {
chain2.removeDuplicates(chain1._getOnlyFiltersFromFilterList())
}
}
}
if(chain1.filter_list.length < 2 && chain2.filter_list.length < 2 && chain1.filter_prop.operator != chain2.filter_prop.operator) {
chain1.filter_prop.operator = chain2.filter_prop.operator
}
if(chain1.filter_prop.operator != chain2.filter_prop.operator) {
if(chain1.filter_list.length > 1 && chain2.filter_list.length < 2 && chain2.filter_list.length > 0) {
chain2.addFilters([chain1]);
return chain2
}else {
if(chain1.filter_list.length == 0) {
return chain2
}else {
if(chain2.filter_list.length > 0) {
chain1.addFilters([chain2])
}
}
}
}else {
var bIgnoreDuplicateNames = false;
if(chain1.filter_prop.operator == chain2.filter_prop.operator && chain1.filter_prop.operator == mf.ChainFilter.OPERATOR.AND) {
bIgnoreDuplicateNames = true
}
chain1.addFilters(chain2.filter_list, bIgnoreDuplicateNames)
}
return chain1
};
mf.ChainFilter.getDrillDownFilters = function(chainFilter) {
var drillDownFiltersChain = new mf.ChainFilter;
if(goog.isDefAndNotNull(chainFilter)) {
for(var i = 0;i < chainFilter.filter_list.length;i++) {
if(chainFilter.filter_list[i] instanceof mf.ChainFilter) {
console.warn('process ChainFilter in the method "mf.ChainFilter.getDrillDownFilters"')
}else {
if(chainFilter.filter_list[i].isDrillDown) {
drillDownFiltersChain.addFilter(chainFilter.filter_list[i])
}
}
}
}
return drillDownFiltersChain
};
mf.ChainFilter.removeFiltersByName = function(filter_list, name) {
return goog.array.filter(filter_list, function(element) {
return element.name !== name
})
};
mf.ChainFilter.getBreadcrumbs = function(filters) {
var tempFilters = new mf.ChainFilter;
if(filters) {
for(var i = 0;i < filters.filter_list.length;i++) {
if(goog.isDefAndNotNull(filters.filter_list[i].breadcrumbs_pos)) {
tempFilters.addFilter(filters.filter_list[i])
}
}
}
return tempFilters
};
mf.ChainFilter.getLocalFilters = function(filters) {
var result = new mf.ChainFilter;
if(filters) {
for(var i = 0;i < filters.filter_list.length;i++) {
if(goog.isNull(filters.filter_list[i].apply_filter_to_containers)) {
result.addFilter(filters.filter_list[i])
}
}
}
return result
};
mf.ChainFilter.prototype.filter_prop = null;
mf.ChainFilter.prototype.filter_list = null;
mf.ChainFilter.prototype.addFilter = function(filter) {
this.filter_list.push(filter)
};
mf.ChainFilter.prototype.addFilters = function(filters, _bIgnoreDuplicateNames) {
var bIgnoreDuplicateNames = _bIgnoreDuplicateNames || false;
if(filters && goog.isArray(filters)) {
var filters1Copy = [];
for(var i = 0;i < filters.length;i++) {
if(filters[i] instanceof mf.ChainFilter) {
this.addFilter(filters[i])
}else {
filters1Copy.push(filters[i])
}
}
this.removeDuplicates(filters1Copy, bIgnoreDuplicateNames);
this.filter_list = goog.array.concat(this.filter_list, filters1Copy)
}
};
mf.ChainFilter.prototype.getChainByDepth = function(pos, currPos, chain) {
var resultFilter = null;
var localPos = currPos || 0;
var chain = chain || this;
for(var i = 0;i < chain.filter_list.length;i++) {
if(localPos === pos) {
return chain
}
if(chain.filter_list[i] instanceof mf.ChainFilter) {
var result = this.getChainByDepth(pos, ++localPos, chain.filter_list[i]);
if(result) {
resultFilter = result
}
}
}
return resultFilter
};
mf.ChainFilter.prototype.getChainByValueName = function(name, chain) {
var resultFilter = null;
var chain = chain || this;
for(var i = 0;i < chain.filter_list.length;i++) {
if(chain.filter_list[i] instanceof mf.FilterStorage) {
if(chain.filter_list[i].name === name) {
return chain
}
}
if(chain.filter_list[i] instanceof mf.ChainFilter) {
var result = this.getChainByValueName(name, chain.filter_list[i]);
if(result) {
resultFilter = result
}
}
}
return resultFilter
};
mf.ChainFilter.prototype.getFilterListByValueName = function(name, obj) {
var resultFilter = null;
var chain = null;
if(obj) {
chain = obj.chain
}else {
chain = this
}
for(var i = 0;i < chain.filter_list.length;i++) {
if(chain.filter_list[i] instanceof mf.FilterStorage) {
if(chain.filter_list[i].name === name) {
var obj = {chain:chain, item:chain.filter_list[i]};
return obj
}
}
if(chain.filter_list[i] instanceof mf.ChainFilter) {
var obj = {chain:chain.filter_list[i]};
var result = this.getFilterListByValueName(name, obj);
if(result) {
resultFilter = result
}
}
}
return resultFilter
};
mf.ChainFilter.prototype.getChainsCount = function(currPos, chain) {
var localPos = currPos || 0;
var chain = chain || this;
for(var i = 0;i < chain.filter_list.length;i++) {
if(chain.filter_list[i] instanceof mf.ChainFilter) {
var pos = this.getChainsCount(++localPos, chain.filter_list[i]);
if(pos > localPos) {
localPos = pos
}
}
}
return localPos
};
mf.ChainFilter.prototype._getOnlyFiltersFromFilterList = function() {
var filtersCopy = [];
for(var i = 0;i < this.filter_list.length;i++) {
if(this.filter_list[i] instanceof mf.FilterStorage) {
filtersCopy.push(this.filter_list[i])
}
}
return filtersCopy
};
mf.ChainFilter.prototype._getOnlyChainFiltersFromFilterList = function() {
var filtersCopy = [];
for(var i = 0;i < this.filter_list.length;i++) {
if(this.filter_list[i] instanceof mf.ChainFilter) {
filtersCopy.push(this.filter_list[i])
}
}
return filtersCopy
};
mf.ChainFilter.prototype.removeDuplicates = function(filters, _bIgnoreDuplicateNames) {
var bIgnoreDuplicateNames = _bIgnoreDuplicateNames || false;
var chainFilters = this._getOnlyChainFiltersFromFilterList();
var filterStorages = mf.FilterStorage.removeDuplicate_old(this._getOnlyFiltersFromFilterList(), filters, bIgnoreDuplicateNames);
this.filter_list = goog.array.concat(filterStorages, chainFilters)
};
mf.ChainFilter.prototype.setFilterFromAQS = function(filter) {
if(goog.isArray(filter)) {
if(filter[0].filter_list) {
this.filter_prop.operator = filter[0].filter_prop.operator;
this.filter_list = filter[0].filter_list
}else {
this.filter_list = mf.FilterStorage.convertFiltersFromRequest(filter)
}
}else {
if(!goog.object.isEmpty(filter)) {
this.filter_prop.operator = filter.filter_prop.operator;
this.filter_list = mf.FilterStorage.convertFiltersFromRequest(filter.filter_list)
}
}
};
mf.ChainFilter.prototype.getFilterForAQS = function(mod_filter) {
var result = {};
result.filter_prop = {};
result.filter_prop.operator = this.filter_prop.operator;
result.filter_list = mf.FilterStorage.convertFiltersToRequest(this.filter_list, mod_filter);
return result
};
mf.ChainFilter.prototype.getCountFilters = function() {
return this.filter_list.length
};
mf.ChainFilter.prototype.isEmpty = function() {
return this.filter_list.length === 0
};
mf.ChainFilter.prototype.clone = function() {
var result = new mf.ChainFilter;
result.filter_prop.operator = this.filter_prop.operator;
result.filter_list = goog.array.clone(this.filter_list);
return result
};
mf.ChainFilter.prototype.getDispString = function(removeDuplicatesAndEmpty) {
var dispStrings = [];
for(var i = 0;i < this.filter_list.length;i++) {
var dispString = this.filter_list[i].disp_string;
if(!removeDuplicatesAndEmpty || removeDuplicatesAndEmpty && dispString) {
dispStrings.push(dispString)
}
}
if(removeDuplicatesAndEmpty) {
goog.array.removeDuplicates(dispStrings)
}
var resultString = dispStrings.join(" " + this.filter_prop.operator + " ");
return resultString
};
mf.ChainFilter.prototype.isPageFilter = function() {
var filter_list = this.filter_list[0];
if(filter_list && filter_list.apply_filter_to_containers == "*") {
return true
}
return false
};
goog.provide("mf.ui.widget.FxAndNwpWidgetRenderer");
mf.ui.widget.FxAndNwpWidgetRenderer = function() {
};
goog.addSingletonGetter(mf.ui.widget.FxAndNwpWidgetRenderer);
mf.ui.widget.FxAndNwpWidgetRenderer.prototype.createDom = function(parent) {
var dom = parent.getDomHelper();
var element = dom.createDom("div", "b-fixed-distribution-explained");
return element
};
goog.provide("mf.ui.widget.NameValuePairMultiWidgetRenderer");
mf.ui.widget.NameValuePairMultiWidgetRenderer = function() {
};
goog.addSingletonGetter(mf.ui.widget.NameValuePairMultiWidgetRenderer);
mf.ui.widget.NameValuePairMultiWidgetRenderer.prototype.createDom = function(parent) {
var dom = parent.getDomHelper();
var element = dom.createDom("div", "b-name-value_pair-multi");
return element
};
mf.ui.widget.NameValuePairMultiWidgetRenderer.prototype.resetElement = function(parent) {
var dom = parent.getDomHelper();
var element = parent.getElement();
dom.removeChildren(element);
dom.appendChild(element, dom.createDom("table", {"cellpadding":0, "cellspacing":0}, parent._tbodyEl = dom.createDom("tbody", null, parent._headerRowEl = dom.createDom("tr", null, dom.createDom("td")))))
};
mf.ui.widget.NameValuePairMultiWidgetRenderer.prototype.addHeaderColumnElement = function(parent, data) {
var dom = parent.getDomHelper();
dom.appendChild(parent._headerRowEl, dom.createDom("td", "column_value column_header", dom.createDom("span", "column_header_text", dom.htmlToDocumentFragment(data))))
};
mf.ui.widget.NameValuePairMultiWidgetRenderer.prototype.addRowElement = function(parent) {
var dom = parent.getDomHelper();
var rowEl;
dom.appendChild(parent._tbodyEl, rowEl = dom.createDom("tr"));
return rowEl
};
mf.ui.widget.NameValuePairMultiWidgetRenderer.prototype.addColumnElement = function(parent, parentEl, cssClass) {
var dom = parent.getDomHelper();
var columnEl;
dom.appendChild(parentEl, columnEl = dom.createDom("td", cssClass));
return columnEl
};
goog.provide("mf.ui.widget.NameValuePairMultiWidget");
goog.require("mf.ui.widget.Widget");
goog.require("mf.ui.widget.NameValuePairMultiWidgetRenderer");
mf.ui.widget.NameValuePairMultiWidget = function() {
goog.base(this, mf.ui.widget.NameValuePairMultiWidgetRenderer.getInstance())
};
goog.inherits(mf.ui.widget.NameValuePairMultiWidget, mf.ui.widget.Widget);
mf.ui.widget.NameValuePairMultiWidget.prototype.setData = function(data) {
this.disposeDataFields();
this.getRenderer().resetElement(this);
var rowsCount = data.row_headers.length;
for(var k = 0;k < rowsCount;k++) {
this.getRenderer().addHeaderColumnElement(this, data.row_headers[k])
}
for(var i = 0;i < data.data.length;i++) {
var trEl = this.getRenderer().addRowElement(this);
var tdLableEl = this.getRenderer().addColumnElement(this, trEl);
for(var j = 0;j < rowsCount;j++) {
var tdValueeEl = this.getRenderer().addColumnElement(this, trEl, "column_value");
var valueData = data.data[i].data[j];
var dataField = this.createDataField({value:valueData.value, dataType:data.data_type, opt_formatting:valueData.formatting, opt_color:valueData.color, opt_colorText:true, opt_leftClickInfo:valueData.left_click, opt_rightClickInfo:valueData.right_click, opt_filters:null, opt_filtersStrategy:null, opt_display:null, opt_img:null});
dataField.decorate(tdValueeEl);
dataField.setFilterValue(i);
this.addDataField(dataField)
}
var labelField = this.createLabelField(data.data[i].label);
labelField.decorate(tdLableEl);
this.addLabelField(labelField)
}
};
mf.ui.widget.NameValuePairMultiWidget.prototype.disposeInternal = function() {
mf.ui.widget.NameValuePairMultiWidget.superClass_.disposeInternal.call(this);
this._headerRowEl = null;
this._tbodyEl = null
};
goog.provide("mf.ui.widget.FxAndNwpWidget");
goog.require("mf.ui.widget.Widget");
goog.require("mf.ui.widget.FxAndNwpWidgetRenderer");
goog.require("mf.ui.widget.FixedDistributionWidget");
goog.require("mf.ui.widget.NameValuePairMultiWidget");
goog.require("goog.object");
mf.ui.widget.FxAndNwpWidget = function() {
goog.base(this, mf.ui.widget.FxAndNwpWidgetRenderer.getInstance())
};
goog.inherits(mf.ui.widget.FxAndNwpWidget, mf.ui.widget.Widget);
mf.ui.widget.FxAndNwpWidget.prototype._contentElement = null;
mf.ui.widget.FxAndNwpWidget.prototype.setData = function(data) {
this.removeChildren(true);
goog.dom.removeChildren(this);
var _data = data;
if(_data.breakdown_title) {
var breakDownTitle = goog.dom.createDom("div", "b-fixed-distribution-explained-title");
goog.dom.setTextContent(breakDownTitle, _data.breakdown_title);
goog.dom.appendChild(this.getElement(), breakDownTitle)
}
for(var numb = 0;numb < _data.data.length;numb++) {
if(_data.data[numb].display == "fixed_distribution") {
var chart, chartData;
var chartHeaderComp = goog.dom.createDom("div", "b-fixed-distribution-explained", goog.dom.createDom("div", "b-fixed-distribution-explained-container", chartData = goog.dom.createDom("div", "b-fixed-distribution-explained-data", chart = goog.dom.createDom("div", "b-fixed-distribution-explained-chart"))));
var fdw = new mf.ui.widget.FixedDistributionWidget;
fdw.createDom();
goog.dom.classes.add(fdw.getElement(), "b-fixed-distribution_middle");
this._setContentElement(chart);
this.addChild(fdw, true);
fdw.setData(_data.data[numb]);
var nvpData = {data:_data.data[numb].breakdown_details, align:"left"};
var chartDataLegendEl = goog.dom.createDom("div", "b-fixed-distribution-explained-legend");
var nvp = new mf.ui.widget.NameValuePairWidget;
this.addChild(nvp);
nvp.render(chartDataLegendEl);
nvp.setData(nvpData);
goog.dom.appendChild(chartData, chartDataLegendEl);
goog.dom.appendChild(this.getElement(), chartHeaderComp);
if(goog.userAgent.IE && goog.userAgent.VERSION.charAt(0) == "7") {
var parentEl = chart.parentNode;
while(goog.style.getBackgroundColor(parentEl) == "transparent") {
if(!parentEl.parentNode) {
break
}
parentEl = parentEl.parentNode
}
goog.style.setStyle(chart, "backgroundColor", goog.style.getBackgroundColor(parentEl))
}
}
}
};
mf.ui.widget.FxAndNwpWidget.prototype.disposeInternal = function() {
this._contentElement = null;
mf.ui.widget.FxAndNwpWidget.superClass_.disposeInternal.call(this)
};
mf.ui.widget.FxAndNwpWidget.prototype._setContentElement = function(element) {
this._contentElement = element
};
mf.ui.widget.FxAndNwpWidget.prototype.getContentElement = function() {
return this._contentElement
};
mf.ui.widget.FxAndNwpWidget.prototype.getFxWidth = function() {
if(goog.isDefAndNotNull(this.children_)) {
var bdFirstFx = this.getChildAt(0);
var bdffxElem = bdFirstFx.getElement();
return goog.style.getSize(bdffxElem).width
}
};
goog.provide("mf.ui.component.UsageBreakdownComponent");
goog.require("mf.ui.component.SingleWidgetComponent");
goog.require("mf.ui.widget.FxAndNwpWidget");
mf.ui.component.UsageBreakdownComponent = function(componentData) {
mf.ui.component.SingleWidgetComponent.call(this, componentData);
this._widget = new mf.ui.widget.FxAndNwpWidget
};
goog.inherits(mf.ui.component.UsageBreakdownComponent, mf.ui.component.SingleWidgetComponent);
mf.ui.component.UsageBreakdownComponent.prototype.getFxWidth = function() {
return this._widget.getFxWidth()
};
goog.provide("mf.ui.PopupBreakDown");
goog.require("goog.ui.Component");
goog.require("goog.ui.Popup");
goog.require("mf.ui.component.UsageBreakdownComponent");
goog.require("mf.ui.Positioning");
goog.require("mf.ChainFilter");
goog.require("mf.Utils");
goog.require("mf.FilterStorage");
mf.ui.PopupBreakDown = function() {
goog.base(this);
this.dom_ = goog.dom.getDomHelper()
};
goog.inherits(mf.ui.PopupBreakDown, goog.ui.Popup);
mf.ui.PopupBreakDown.prototype.content = null;
mf.ui.PopupBreakDown.prototype.fixedDistribution = null;
mf.ui.PopupBreakDown.prototype.usageBreakdown = null;
mf.ui.PopupBreakDown.prototype._parent = null;
mf.ui.PopupBreakDown.prototype.isCreated = false;
mf.ui.PopupBreakDown.prototype._inPopup = false;
mf.ui.PopupBreakDown.prototype.parentCont = null;
mf.ui.PopupBreakDown.prototype.parentComp = null;
mf.ui.PopupBreakDown.prototype.createDom = function() {
var element = goog.dom.createElement("div");
this.decorateInternal(element)
};
mf.ui.PopupBreakDown.prototype.decorateInternal = function(element) {
document.body.appendChild(element);
this.setElement(element);
mf.Utils.setAttributesForSelenium(element, "popup", "popupBreakDown");
goog.dom.classes.add(element, "b-help-box")
};
mf.ui.PopupBreakDown.prototype.setData = function(device_type, field_name, key_field, value, position, show_breakdown) {
this.content = this.dom_.createDom("div", "b-popup-breakDown");
var arr_usage_breakdown = {name:"comp_usage_breakdown", type:"usage_breakdown", title:"", datasrc:{device_type:device_type, field_name:field_name, query_type:"custom", query_name:"usage_breakdown", show_breakdown:show_breakdown}, filter:new mf.ChainFilter};
if(device_type != "network" && key_field) {
arr_usage_breakdown.filter.addFilters([new mf.FilterStorage({name:mf.core.getInstance().getAQSProxy().getDeviceKeyField(device_type), dtype:device_type, sort_by:"", operator:"equals", value:key_field})])
}
var parentsFilters = this._parent.getFilters();
var pageFilters = mf.core.getInstance().getFilterManager().getFilters("page");
parentsFilters = mf.ChainFilter.concatChains(parentsFilters, pageFilters);
arr_usage_breakdown.filter = mf.ChainFilter.concatChains(arr_usage_breakdown.filter, parentsFilters);
var comp = {name:"comp_fixed_distribution", type:"fixed_distribution"};
this.fixedDistribution = (new mf.core.getInstance).getGUIFactory().createComponent(comp);
this.fixedDistribution.render(this.content);
goog.style.setStyle(this.fixedDistribution.getElement(), "margin", "8px 15px 5px 17px");
comp = {name:"usage_breakdown_info", type:"usage_breakdown"};
this.usageBreakdown = mf.core.getInstance().getGUIFactory().createComponent(comp);
this.usageBreakdown.render(this.content);
var query = [];
query.push(arr_usage_breakdown);
var self = this;
mf.core.getInstance().getAQSProxy().getDataForComponents(query, function(status, result) {
if(status) {
self.fixedDistribution.setData(result[0].data[0]);
self.usageBreakdown.setData(result[0].data[1]);
self._processContainerTitle(result[0].data[0]);
var newPosition = mf.ui.Positioning.correctElementPosition(position, goog.style.getSize(self.content), new mf.ui.Positioning.Margin(9, 9, 9, 9));
newPosition.reposition(self.getElement());
goog.style.setSize(self.getElement(), goog.style.getContentBoxSize(self.content));
self.getElement().style.visibility = "visible";
var fxW = self.usageBreakdown.getFxWidth();
goog.style.setWidth(self.fixedDistribution.getElement(), fxW);
self.isCreated = true;
self.enlargeParentPopupHeightIfNecessary()
}else {
alert("Internal error while executing query.\n (PopupBreakDown)")
}
});
this.dom_.appendChild(this.element_, this.content)
};
mf.ui.PopupBreakDown.prototype.enlargeParentPopupHeightIfNecessary = function() {
if(this.parentComp && this.parentCont) {
var parentCompEl = this.parentComp.getElement();
var parentCompHeight = mf.Utils.getRealHeightOfElements([parentCompEl]);
var breakdownHeight = mf.Utils.getRealHeightOfElements([this.content]);
if(breakdownHeight > parentCompHeight) {
var difference = breakdownHeight - parentCompHeight;
var parentContEl = this.parentCont.getElement();
var parentContHeight = mf.Utils.getRealHeightOfElements([parentContEl]);
goog.style.setHeight(parentCompEl, parentCompHeight + difference);
goog.style.setHeight(parentContEl, parentContHeight + difference)
}
}
};
mf.ui.PopupBreakDown.prototype._processContainerTitle = function(data) {
if(data.container_title) {
var title = data.container_title;
var parentCont = this.parentCont;
if(parentCont) {
parentCont.setTitleText(title)
}
}
};
mf.ui.PopupBreakDown.prototype.setDataOnRefresh = function(data) {
this.setData(data.device_type, data.field_name, data.key_field, data.value, data.position, data.show_breakdown)
};
mf.ui.PopupBreakDown.prototype.disposeInternal = function() {
if(this.isCreated) {
var container = this.parentCont;
if(container) {
container.removeBreakDownPopUp()
}
goog.dom.removeNode(this.element_);
goog.base(this, "disposeInternal");
this.usageBreakdown.dispose();
this.usageBreakdown = null;
this.fixedDistribution.dispose();
this.fixedDistribution = null
}
};
mf.ui.PopupBreakDown.prototype.setVisible = function(flag, opt_parent) {
goog.base(this, "setVisible", flag);
goog.dom.classes.add(this.element_, "g-shadow");
if(!goog.userAgent.IE) {
var component = mf.Utils.getParentByRole(this._parent, "component");
var parent = mf.Utils.getParentByRole(component, "container") || opt_parent;
var zIndex = goog.style.getComputedZIndex(parent.getElement());
if(zIndex != "auto") {
goog.style.setStyle(this.getElement(), "z-index", ++zIndex)
}
}else {
goog.style.setStyle(this.getElement(), "z-index", "100000")
}
};
mf.ui.PopupBreakDown.prototype.hidePopupElement_ = function() {
if(!this._inPopup) {
this.dispose()
}
};
mf.ui.PopupBreakDown.prototype.setParent = function(parent) {
this._parent = parent
};
mf.ui.PopupBreakDown.prototype.isInPopup = function() {
this._inPopup = true
};
goog.provide("mf.GUIFactory");
goog.require("goog.object");
goog.require("goog.dom");
goog.require("mf.ui.Container");
goog.require("mf.ui.LayoutContainer");
goog.require("mf.ui.page.PageArchitect");
goog.require("mf.ui.PopupContainer");
goog.require("mf.ui.TabsPopupContainer");
goog.require("mf.ui.component.NameValuePairComponent");
goog.require("mf.ui.component.SquishedHistogramComponent");
goog.require("mf.ui.component.TrafficComponent");
goog.require("mf.ui.component.FixedDistributionComponent");
goog.require("mf.ui.component.CustomComponent");
goog.require("mf.ui.component.StaticTextComponent");
goog.require("mf.ui.component.TabsComponent");
goog.require("mf.ui.component.PercentBarComponent");
goog.require("mf.ui.component.NameValuePairMultiComponent");
goog.require("mf.ui.component.TableComponent");
goog.require("mf.ui.component.UsageBreakdownComponent");
goog.require("mf.ui.component.ScatterPlotComponent");
goog.require("mf.ui.component.ChartComponent");
goog.require("mf.ui.component.BucketedSummaryComponent");
goog.require("mf.ui.component.PortViewComponent");
goog.require("mf.ui.component.StackPortViewComponent");
goog.require("mf.ui.component.GaugeComponent");
goog.require("mf.ui.component.StatusComponent");
goog.require("mf.ui.component.CheckListComponent");
goog.require("mf.ui.component.LinkTableComponent");
goog.require("mf.ui.component.MultiTableComponent");
goog.require("mf.ui.component.CustomDefinedDestinationComponent");
goog.require("mf.ui.component.ColumnDialogComponent");
goog.require("mf.ui.component.CustomDialogComponent");
goog.require("mf.ui.component.HeatMapComponent");
goog.require("mf.ui.component.SnapshotViewComponent");
goog.require("mf.ui.component.TabsComponentPullDown");
goog.require("mf.ui.component.MapTrafficComponent");
goog.require("mf.ui.component.MapThreatsComponent");
goog.require("mf.ui.component.LinkArrayComponent");
goog.require("mf.ui.component.LatestMessageComponent");
goog.require("mf.ui.component.L3RedundancyComponent");
goog.require("mf.ui.HelpBox");
goog.require("mf.ui.PopupBreakDown");
goog.require("mf.ui.Page");
goog.require("mf.ui.ObjectPropertySheet");
goog.require("mf.ui.Refresher");
goog.require("mf.Utils");
mf.GUIFactory = function() {
};
goog.addSingletonGetter(mf.GUIFactory);
mf.GUIFactory.prototype._usedComponents = {"name_value_pair":"NameValuePairComponent", "dynamic_text":"NameValuePairComponent", "single_row_table":"TableComponent", "single_row_table_pagination":"TableComponent", "single_row_link_table_pagination":"TableComponent", "single_row_simple_table_pagination":"TableComponent", "table_value_pair":"TrafficComponent", "fixed_distribution":"FixedDistributionComponent", "greenbar":"percentBarComponent", "percentbar":"PercentBarComponent", "percentage_bar":"PercentBarComponent",
"usage_breakdown":"UsageBreakdownComponent", "squished_histogram":"SquishedHistogramComponent", "scatter_plot":"ScatterPlotComponent", "help_box":"HelpBoxComponent", "2d_line":"ChartComponent", "tree_chart":"ChartComponent", "circle_chart":"ChartComponent", "ribbon_chart":"ChartComponent", "2d_pie":"ChartComponent", "2d_pie_separated":"ChartComponent", "2d_pie_drilldown":"ChartComponent", "2d_pie_simple":"ChartComponent", "area_chart":"ChartComponent", "area_ns_chart":"ChartComponent", "bar_chart":"ChartComponent",
"scatter_plots":"ChartComponent", "gauge":"ChartComponent", "_custom_component":"CustomComponent", "name_value_pair_multi":"NameValuePairMultiComponent", "static_text":"StaticTextComponent", "bucketed_summary":"BucketedSummaryComponent", "port_view":"PortViewComponent", "stack_port_view":"StackPortViewComponent", "gauge_old":"GaugeComponent", "complex_status":"StatusComponent", "checklist":"CheckListComponent", "multitable":"MultiTableComponent", "def_dest":"CustomDefinedDestinationComponent", "column_dialog":"ColumnDialogComponent",
"custom_dialog":"CustomDialogComponent", "tabs":"TabsComponent", "heatmap":"HeatMapComponent", "snapshot_view":"SnapshotViewComponent", "map_traffic":"MapTrafficComponent", "map_threats":"MapThreatsComponent", "link_array":"LinkArrayComponent", "latest_message":"LatestMessageComponent", "l3_redundancy":"L3RedundancyComponent"};
mf.GUIFactory.prototype.init = function(usedComponents) {
this._usedComponents = $.extend({}, this._usedComponents, usedComponents)
};
mf.GUIFactory.prototype.getContainerInfo = function(containerName) {
return mf.Utils.getPageDescrProxy().getContainerInfo(containerName)
};
mf.GUIFactory.prototype._getDependency = function(containerName) {
return mf.Utils.getAQSProxy().isDependencyOk(this.getContainerInfo(containerName)["dependencies"])
};
mf.GUIFactory.prototype.getContainersState = function(containersName) {
var containersActive = [];
for(var i = 0;i < containersName.length;i++) {
if(!this._getDependency(containersName[i])) {
containersActive.push(false)
}else {
containersActive.push(true)
}
}
return containersActive
};
mf.GUIFactory.prototype.createContainer = function(containerName) {
if(!this._getDependency(containerName)) {
return null
}
return new mf.ui.Container(containerName)
};
mf.GUIFactory.prototype.getMemberComponent = function(filtersInfo) {
var memberFilter = null;
for(var key in filtersInfo) {
if(filtersInfo[key].name === "member_port_filter") {
memberFilter = filtersInfo[key];
goog.object.remove(filtersInfo, key);
break
}
}
if(goog.object.getCount(filtersInfo) === 0) {
filtersInfo = []
}
return{filtersInfo:filtersInfo, memberData:memberFilter}
};
mf.GUIFactory.prototype.createBreakDownPopup = function() {
return new mf.ui.PopupBreakDown
};
mf.GUIFactory.prototype.createPopup = function(name, filters, parentComponent, showParentComponent, optionalPopupPageName, openTabsPopup, opt_popupContainerIndex) {
var indexOfAddPageName = null;
var dynamicPopupContent = null;
if(goog.isString(optionalPopupPageName) && optionalPopupPageName.length > 0) {
indexOfAddPageName = optionalPopupPageName.indexOf(mf.commands.OpenTabsPopupCommand.constants.ADDITION_TO_PAGE_NAME);
dynamicPopupContent = indexOfAddPageName != -1 ? true : false;
if(dynamicPopupContent) {
optionalPopupPageName = optionalPopupPageName.substring(0, indexOfAddPageName)
}
}
var pageData = mf.Utils.getPageDescrProxy().getPageInfo(name);
if(mf.Utils.getPathValue("details.presentation", pageData, "The popup page " + name + " is not a popup.") != "window_popup") {
return null
}
var containerName = mf.Utils.getPathValue("container_layout.row.cell.name", pageData, "No one container is described in the popup page " + name);
var container = goog.isDefAndNotNull(openTabsPopup) ? new mf.ui.TabsPopupContainer(containerName, !!optionalPopupPageName) : new mf.ui.PopupContainer(containerName);
container.parentElementComponent = parentComponent;
container.showParentComponent = showParentComponent;
var savedData = this.changeContainerLayout(optionalPopupPageName, container, dynamicPopupContent);
container.init(filters, pageData, opt_popupContainerIndex);
if(savedData) {
var contLayout = this.getContainerInfo(savedData.containerName);
contLayout.component_layout.row = savedData.oldLayout;
if(savedData.containerTitle) {
container.setTitleText(savedData.containerTitle)
}
}
return container
};
mf.GUIFactory.prototype.changeContainerLayout = function(optionalPopupPageName, container, dynamicPopupContent) {
if(goog.isDefAndNotNull(optionalPopupPageName)) {
var newLayoutInfo = null;
var containerTitle = null;
var pageDescrProxy = mf.core.getInstance().getPageDescrProxy();
if(dynamicPopupContent) {
var data = pageDescrProxy.getDataOfContWithInListTabTagFromPage(optionalPopupPageName);
containerTitle = data["containerTitle"];
newLayoutInfo = data["layout"]
}else {
containerTitle = pageDescrProxy.getPopupTitle(optionalPopupPageName);
newLayoutInfo = pageDescrProxy.getExistingPopupLayout(optionalPopupPageName)
}
var containerLayout = container.getComponentLayout().row;
var savedData = {"containerName":container.getName(), "oldLayout":jQuery.extend([], containerLayout), "containerTitle":containerTitle};
goog.array.removeAt(containerLayout, 1);
if(!goog.isArray(newLayoutInfo)) {
goog.array.insertAt(containerLayout, newLayoutInfo, 1)
}else {
goog.array.insertArrayAt(containerLayout, newLayoutInfo, 1)
}
return savedData
}
return null
};
mf.GUIFactory.prototype.createPageLayout = function(dashboard, layoutInfo, cellsIsActive, showStates) {
var layout = new mf.ui.page.PageArchitect(dashboard, layoutInfo, cellsIsActive, showStates);
return layout
};
mf.GUIFactory.prototype.createContainerLayout = function(layoutInfo, cellsIsActive) {
var layout = new mf.ui.LayoutContainer(layoutInfo, cellsIsActive);
layout.build();
return layout
};
mf.GUIFactory.prototype.createComponent = function(componentData, opt_filterBuildingStrategy) {
if(componentData.dependencies && mf.Utils.getAQSProxy() && !mf.Utils.getAQSProxy().isDependencyOk(componentData.dependencies)) {
return null
}
var type = componentData.type;
var ComponentClass = null;
ComponentClass = this._usedComponents[type];
if(goog.isString(ComponentClass)) {
ComponentClass = mf.ui.component[ComponentClass]
}
if(!goog.isFunction(ComponentClass)) {
throw new Error("Not found class for the component with name=" + componentData.name + " and type=" + type + ". Please specify it in the usedComponents options.");
}
return new ComponentClass(componentData, opt_filterBuildingStrategy)
};
mf.GUIFactory.prototype.createActionButtons = function(actionBarData) {
if(goog.isDefAndNotNull(actionBarData) && actionBarData.dependencies && mf.Utils.getAQSProxy() && !mf.Utils.getAQSProxy().isDependencyOk(actionBarData.dependencies)) {
return false
}
return true
};
mf.GUIFactory.prototype.createHelpBox = function(parent, pos) {
var helpBox = new mf.ui.HelpBox(parent, pos);
return helpBox
};
mf.GUIFactory.prototype.createPage = function(options) {
var page = new mf.ui.Page(options, this);
page.init();
return page
};
mf.GUIFactory.prototype.createObjectPropertySheet = function(dataSrc, dependencies) {
return new mf.ui.ObjectPropertySheet(dataSrc, dependencies)
};
mf.GUIFactory.prototype.createRefresher = function(options, refreshTarget, element) {
var refreshAbility = mf.Utils.getPathValue("details.refresh.ability", options);
if(refreshAbility !== true && refreshAbility != "true") {
return
}
var name = options.details.refresh.refresh_name;
if(!element) {
throw new Error("There is no DOM element found for " + name + " refresher.");
}
var data = options.details.refresh;
var refresherInfo = mf.Utils.getPageDescrProxy().getRefreshInfo(name);
if(!refresherInfo) {
throw new Error("There is no info found for " + name + " refresher.");
}
refresherInfo.display = data.display;
var refresher = new mf.ui.Refresher(name);
refresher.render(element);
refresher.setRefreshTarget(refreshTarget);
refresher.setData(refresherInfo);
refresher.startTimer();
refreshTarget.setRefresher(refresher)
};
goog.provide("mf.HistoryHelper");
goog.require("goog.History");
goog.require("goog.events");
mf.HistoryHelper = function(callbackOwner, callbackMethod) {
this.callbackOwner = callbackOwner;
this.onURLChanged = callbackMethod;
var input = goog.dom.createDom("input", {type:"text", style:"display:none"});
goog.dom.appendChild(document.getElementsByTagName("body")[0], input);
this.history = new goog.History(null, null, input);
goog.events.listen(this.history, goog.history.EventType.NAVIGATE, this.historyCheck, false, this)
};
mf.HistoryHelper.prototype.history = null;
mf.HistoryHelper.prototype.currentToken = null;
mf.HistoryHelper.prototype.decodedCurrentToken = null;
mf.HistoryHelper.prototype.ParamsChangedByEvent = null;
mf.HistoryHelper.prototype.pageOptions = null;
mf.HistoryHelper.prototype.init = function() {
this.ParamsChangedByEvent = false;
this.pageOptions = {"containers":{}, "flags":{}};
this.history.setEnabled(true)
};
mf.HistoryHelper.prototype.preparePageOptions = function(pageId, pageOptions) {
this.pageOptions = pageOptions;
this.currentPage = pageId
};
mf.HistoryHelper.prototype.getPageOptions = function() {
return jQuery.extend({}, this.pageOptions)
};
mf.HistoryHelper.prototype.preparePageFilter = function(filter) {
this.filterForComponents = filter
};
mf.HistoryHelper.prototype.modifyPageOptions = function(containerName, filterObj) {
var containers = this.pageOptions["containers"] || {};
if(!containers[containerName]) {
containers[containerName] = {"filters":filterObj}
}else {
if(!containers[containerName]["filters"]) {
containers[containerName]["filters"] = filterObj
}else {
$.extend(containers[containerName]["filters"], filterObj)
}
}
this.pageOptions["containers"] = containers;
this.updateURL()
};
mf.HistoryHelper.prototype.modifyFlagIsActionOnPage = function() {
var flags = this.pageOptions["flags"] || {};
if(!flags["ha"] || flags["ha"] == false) {
flags["ha"] = true;
this.pageOptions["flags"] = flags;
this.updateURL()
}
};
mf.HistoryHelper.prototype.updateURL = function() {
var hash;
if(this.filterForComponents) {
hash = this.currentPage + "/" + $.json.serialize(this.pageOptions) + "/" + $.json.serialize(this.filterForComponents)
}else {
hash = this.currentPage + "/" + $.json.serialize(this.pageOptions)
}
if(hash != this.decodedCurrentToken) {
this.ParamsChangedByEvent = true;
this.history.setToken(hash);
this.decodedCurrentToken = hash
}
};
mf.HistoryHelper.prototype.parsePageOptions = function(URL) {
var escapedURL = URL.replace(new RegExp("</", "g"), "<\\");
var URLParamsArray = [];
var beginOptionsIndex = escapedURL.indexOf("/");
if(beginOptionsIndex < 0) {
URLParamsArray.push(escapedURL)
}else {
URLParamsArray.push(escapedURL.slice(0, beginOptionsIndex));
var endOptionsIndex;
if(escapedURL[beginOptionsIndex + 1] === "/") {
endOptionsIndex = beginOptionsIndex + 1
}else {
endOptionsIndex = escapedURL.indexOf("}/", beginOptionsIndex + 1);
if(endOptionsIndex > 0) {
endOptionsIndex += 1
}
}
if(endOptionsIndex < 0) {
URLParamsArray.push(escapedURL.slice(beginOptionsIndex + 1))
}else {
URLParamsArray.push(escapedURL.slice(beginOptionsIndex + 1, endOptionsIndex));
URLParamsArray.push(escapedURL.slice(endOptionsIndex + 1))
}
}
for(var i = 0;i < URLParamsArray.length;i++) {
URLParamsArray[i] = URLParamsArray[i].replace(/<\\/g, "</")
}
this.currentPage = URLParamsArray[0] != "" ? URLParamsArray[0] : AQS.getDefaultPage();
this.pageOptions = URLParamsArray[1] ? $.json.deserialize(URLParamsArray[1]) : {};
this.filterForComponents = URLParamsArray[2] ? $.json.deserialize(URLParamsArray[2]) : {};
this.updateURL();
this.ParamsChangedByEvent = false;
return
};
mf.HistoryHelper.prototype.historyCheck = function(e) {
if(this.ParamsChangedByEvent) {
this.ParamsChangedByEvent = false
}else {
if(this.currentToken == e.token) {
}else {
this.parsePageOptions(decodeURIComponent(e.token));
this.onURLChanged.call(this.callbackOwner, this.currentPage, this.pageOptions, this.filterForComponents)
}
}
this.currentToken = e.token
};
mf.HistoryHelper.prototype.getValueByKey = function(key) {
var value = this.pageOptions[key];
if(goog.isDefAndNotNull(value)) {
return value
}else {
return null
}
};
goog.provide("mf.commands.ShowHelpCommand");
goog.require("mf.commands.Command");
mf.commands.ShowHelpCommand = function(commandInfo, helpDescProxy, guiFactory) {
goog.base(this, commandInfo);
this._helpDescProxy = helpDescProxy;
this._guiFactory = guiFactory;
this._stylesInfo = this._helpDescProxy.getStyles()
};
goog.inherits(mf.commands.ShowHelpCommand, mf.commands.Command);
mf.commands.ShowHelpCommand.prototype._guiFactory = null;
mf.commands.ShowHelpCommand.prototype._helpDescProxy = null;
mf.commands.ShowHelpCommand.prototype._helpDescProxy = null;
mf.commands.ShowHelpCommand.prototype.helpPopup = null;
mf.commands.ShowHelpCommand.prototype._stylesInfo = null;
mf.commands.ShowHelpCommand.prototype.execute = function(component, e, fPositionFromParent, fPositionCenterScreen) {
var helpData = null;
if(!component._helpData) {
if(component._helpId != null) {
helpData = this._helpDescProxy.getElementHelp(component._helpName, component._helpId.toString(), component._helpDeviceType)
}
if(!helpData) {
return
}
}else {
helpData = {help_header:component._helpTitle, help_content:component._helpData}
}
helpData.help_header = this.processWordTemplates(helpData.help_header);
helpData.help_content = this.processWordTemplates(helpData.help_content);
if(goog.isFunction(component.getElement)) {
this.createHelpBox(component.getElement(), helpData, e, fPositionFromParent)
}else {
this.createHelpBox(null, helpData, e, true)
}
};
mf.commands.ShowHelpCommand.prototype.createHelpBox = function(parentDOMElement, helpData, e, fPositionFromParent) {
if(this.helpPopup) {
this.close()
}
if(!this._stylesInfo) {
this._stylesInfo = this._helpDescProxy.getStyles()
}
var position = null;
if(fPositionFromParent) {
position = new goog.positioning.ClientPosition(e.clientX, e.clientY)
}
this.helpPopup = this._guiFactory.createHelpBox(parentDOMElement, position);
this.helpPopup.createDom();
this.helpPopup.setData(helpData);
this.helpPopup.setStyles(this._stylesInfo);
this.helpPopup.setVisible(true);
this.helpPopup.correctContentHeight();
if(!goog.isNull(parentDOMElement)) {
this.helpPopup.setPositionOfParentCenter()
}
};
mf.commands.ShowHelpCommand.prototype.processWordTemplates = function(text) {
if(!text || !goog.isString(text) || text.length === 0) {
return text
}
var templates = this._helpDescProxy.getWordTemplates();
for(var neededStr in templates) {
var replaceStr = templates[neededStr];
neededStr = "&lt;" + neededStr + ":&gt;";
text = text.replace(new RegExp(neededStr, "g"), replaceStr)
}
return text
};
mf.commands.ShowHelpCommand.prototype.close = function() {
this.helpPopup.setVisible(false);
this.helpPopup.dispose();
this.helpPopup = null
};
goog.provide("mf.HelpManager");
goog.require("goog.object");
goog.require("goog.dom");
goog.require("goog.dom.DomHelper");
goog.require("goog.events");
goog.require("goog.events.EventType");
goog.require("mf.commands.ShowHelpCommand");
goog.require("mf.commands.Command");
goog.require("mf.Utils");
goog.require("mf.ui.Page");
goog.require("mf.ui.HelpBox");
mf.HelpManager = function(helpProxy) {
this._helpDescrProxy = helpProxy;
var commandFactory = mf.core.getInstance().getCommandFactory();
this._helpCommand = commandFactory.getCustomCommand(mf.commands.Commands.SHOW_HELP, "")
};
goog.addSingletonGetter(mf.HelpManager);
mf.HelpManager.prototype._helpCommand = null;
mf.HelpManager.prototype._enabled = false;
mf.HelpManager.prototype._isStick = false;
mf.HelpManager.prototype._isHighlights = false;
mf.HelpManager.prototype._stickedItem = null;
mf.HelpManager.HELP_ACTIVE_STYLE = "data_help_style-active";
mf.HelpManager.prototype.setHelpStateForAllComponents = function(state) {
this._enabled = state ? true : false;
mf.core.getInstance().getPage().getDashBoard().forEachChild(function(containers) {
containers.forEachChild(function(component) {
if(goog.isFunction(component.setHelpState)) {
if(state) {
component.setHelpState(true)
}else {
component.setHelpState(false)
}
}
})
})
};
mf.HelpManager.prototype.setHelpStateForActionBar = function(state) {
this._enabled = state ? true : false;
var page = mf.core.getInstance().getPage();
if(page && goog.isDefAndNotNull(page.getActionBar())) {
var actionBar = page.getActionBar();
if(goog.isFunction(actionBar.setHelpState)) {
if(state) {
actionBar.setHelpState(true)
}else {
actionBar.setHelpState(false)
}
}
}
};
mf.HelpManager.prototype.setHelpStateForComponent = function(state, componentName) {
this._enabled = state ? true : false;
mf.core.getInstance().getPage().getDashBoard().forEachChild(function(containers) {
containers.forEachChild(function(components) {
if(components.name === componentName) {
if(state) {
components.setHelpState(true)
}else {
components.setHelpState(false)
}
}
})
})
};
mf.HelpManager.prototype.isEnabled = function() {
return this._enabled
};
mf.HelpManager.prototype.showHelpBox = function(component, e) {
if(!this._isStick) {
this._isHighlights = true;
this._helpCommand.execute(component, e, true, false)
}
};
mf.HelpManager.prototype.closeHelpBox = function() {
if(this._helpCommand.helpPopup) {
this.unHighlight();
this.unStickHelpBox();
this._helpCommand.close()
}
};
mf.HelpManager.prototype.isStickHelpBox = function() {
return this._isStick
};
mf.HelpManager.prototype.isHighlighted = function() {
return this._isHighlights
};
mf.HelpManager.prototype.unHighlight = function() {
this._isHighlights = false
};
mf.HelpManager.prototype.stickHelpBox = function(item) {
if(this._stickedItem) {
this._stickedItem.removeHelpState()
}
this._stickedItem = item;
this._isStick = true
};
mf.HelpManager.prototype.unStickHelpBox = function() {
if(this._stickedItem) {
this._stickedItem.removeHelpState()
}
this._isStick = false
};
mf.HelpManager.prototype.createEventForHelp = function() {
var self = this;
goog.events.listen(this.globalHelpEl, goog.events.EventType.CLICK, function(e) {
self.showAdvancedControl();
self.setHelpStateForAllComponents(true);
self.setHelpStateForActionBar(true)
}, false, this)
};
mf.HelpManager.prototype.createEventForControl = function(element) {
var self = this;
goog.events.listen(element, goog.events.EventType.CLICK, function(e) {
self.closeHelpBox();
self.setHelpStateForAllComponents(false);
self.setHelpStateForActionBar(false);
goog.style.setStyle(self.helpControl, {"display":"none"})
}, false, this)
};
mf.HelpManager.prototype.showAdvancedControl = function() {
if(!this.helpControl) {
var parent = goog.dom.getElement("globalnavcontainer");
var dom = goog.dom.getDomHelper();
var mainMessage = null;
var italicMessage = null;
var helpButton = null;
this.helpControl = dom.createDom("table", {"id":"help_board"}, dom.createDom("tbody", null, dom.createDom("tr", null, dom.createDom("td", null, mainMessage = dom.createDom("span", null), italicMessage = dom.createDom("span", "data_help_style")), dom.createDom("td", null, helpButton = dom.createDom("div", "b-button b-buttonAb b-button-helpboard")))));
mf.Utils.setAttributesForSelenium(this.helpControl, "helpHelp", "helpHelp");
goog.dom.setTextContent(mainMessage, " For Help, click on any text in ");
goog.dom.setTextContent(italicMessage, "green italics");
goog.dom.setTextContent(helpButton, "Done");
parent.appendChild(this.helpControl);
this.createEventForControl(helpButton)
}else {
goog.style.setStyle(this.helpControl, {"display":""})
}
};
mf.HelpManager.prototype.createGlobalHelp = function() {
if(!this.globalHelpEl) {
var page = mf.core.getInstance().getPage();
var dom = goog.dom.getDomHelper();
var aEl;
this.globalHelpEl = dom.createDom("div", {id:"global_help"}, aEl = dom.createDom("span", "datafield-link datafield-pointer"), dom.createDom("div", "clear"));
goog.dom.setTextContent(aEl, "Help");
var parent = goog.dom.getElement(page._options["helpId"]);
parent.appendChild(this.globalHelpEl);
this.createEventForHelp()
}
};
goog.provide("mf.model.AQSProxy");
goog.require("mf.FilterStorage");
mf.model.AQSProxy = function(aqs) {
this.aqs = aqs
};
mf.model.AQSProxy.prototype._operatorList = null;
mf.model.AQSProxy.prototype._adpLastResult = null;
mf.model.AQSProxy.prototype._needADPData = true;
mf.model.AQSProxy.prototype.isDependencyOk = function(dependencies) {
return this.aqs.isDependencyOk(dependencies)
};
mf.model.AQSProxy.prototype.getDataForComponents = function(requestData, callback) {
while(goog.array.indexOf(requestData, null) != -1) {
goog.array.remove(requestData, null)
}
var mod_filter = null;
for(var key in requestData) {
if(requestData[key].type == "multitable" && goog.isArray(requestData[key].item_data)) {
var tempRequest = [];
for(var i = 0;i < requestData[key].item_data.length;i++) {
tempRequest.push(requestData[key].item_data[i]);
var a = ""
}
goog.array.extend(requestData, tempRequest);
goog.array.remove(requestData, requestData[key]);
continue
}
if(requestData[key].datasrc && requestData[key].datasrc.mod_filter) {
mod_filter = requestData[key].datasrc.mod_filter
}
if(goog.isArray(requestData[key].filter)) {
console.warn("Warning. Filter is array")
}
if(requestData[key].filter && goog.isArray(requestData[key].filter) && requestData[key].filter.length > 0) {
requestData[key].filter = mf.FilterStorage.convertFiltersToRequest(requestData[key].filter, mod_filter)
}
if(requestData[key].filter && requestData[key].filter instanceof mf.ChainFilter) {
requestData[key].filter = requestData[key].filter.getFilterForAQS(mod_filter)
}
}
if(goog.array.isEmpty(requestData)) {
return
}
var data = this.aqs.getResultSet(requestData, callback);
return data
};
mf.model.AQSProxy.prototype.getColumnHeaders = function(dataType, datasrc, field_cat_adv) {
var data = this.aqs.getColumnHeaders(dataType, datasrc, field_cat_adv);
return data
};
mf.model.AQSProxy.prototype.getFilterProperty = function(columns, dataType, dataSrc, filters) {
var data = this.aqs.getFilterProperty(columns, dataType, dataSrc, filters);
return data
};
mf.model.AQSProxy.prototype.getObjectPropertyData = function(datasrc, rowData) {
var data = this.aqs.getObjectPropertyData(datasrc, rowData);
return data
};
mf.model.AQSProxy.prototype.execMethod = function(obj) {
var data = this.aqs.execMethod(obj);
return data
};
mf.model.AQSProxy.prototype.registerBasenameMapping = function(obj) {
return this.aqs.registerBasenameMapping(obj)
};
mf.model.AQSProxy.prototype.getTimestamp = function() {
return this.aqs.getTimestamp()
};
mf.model.AQSProxy.prototype.getOperatorLists = function() {
if(!this._operatorList) {
this._operatorList = {};
this._operatorList = this.aqs.getOperatorLists()
}
return this._operatorList
};
mf.model.AQSProxy.prototype.getOperator = function(element) {
var allOperators = this.getOperatorLists();
if(!allOperators[element]) {
return"="
}else {
return allOperators[element].display_name
}
};
mf.model.AQSProxy.prototype.getOperatorName = function(element) {
var arrMessages = {"equals":"Matches", "not_equals":"Does not match", "contains":"Contains", "less_than":"<", "less_than_or_equal":"<=", "greater_than":">", "greater_than_or_equal":">="};
if(arrMessages[element] !== null) {
return arrMessages[element]
}else {
return this.getOperator(element)
}
};
mf.model.AQSProxy.prototype.getFilterLabel = function(str) {
if(str !== null || str !== "") {
return this.aqs.getFilterLabel(str)
}else {
return null
}
};
mf.model.AQSProxy.prototype.isKeyFilter = function(device_type, field_name) {
if(device_type !== null || device_type !== "" && field_name !== null || field_name !== "") {
return this.aqs.isKeyFilter(device_type, field_name)
}else {
return false
}
};
mf.model.AQSProxy.prototype.getDisplayKeyFilter = function(device_type, field_name, value) {
return this.aqs.getDisplayKeyFilter(device_type, field_name, value)
};
mf.model.AQSProxy.prototype.getFilterValue = function(field_name, value, opt_device_type) {
return this.aqs.getFilterValue(field_name, value, opt_device_type)
};
mf.model.AQSProxy.prototype.getDeviceType = function(fname) {
return this.aqs.getDeviceType(fname)
};
mf.model.AQSProxy.prototype.getDeviceKeyField = function(dtype) {
return this.aqs.getDeviceKeyField(dtype)
};
mf.model.AQSProxy.prototype.getFilterFormatting = function(filter_name, device_type) {
return this.aqs.getFilterFormatting(filter_name, device_type)
};
mf.model.AQSProxy.prototype.getFieldnameByView = function(device_type, view_name) {
return this.aqs.getFieldnameByView(device_type, view_name)
};
mf.model.AQSProxy.prototype.getFieldCategories = function(device_type) {
return this.aqs.getFieldCategories(device_type)
};
mf.model.AQSProxy.prototype.getDrilldownList = function(device_type, data) {
return this.aqs.getDrilldownList(device_type, data)
};
mf.model.AQSProxy.prototype.getFilterLabel = function(filter) {
return this.aqs.getFilterLabel(filter)
};
mf.model.AQSProxy.prototype.getDataForMemberComponent = function(data) {
return this.aqs.getSyncResultSet(data)
};
mf.model.AQSProxy.prototype.evalMethod = function(methodName, params) {
if(methodName === "getCorvinaSummaryPage") {
return this.aqs.getCorvinaSummaryPage()
}else {
if(!goog.isDef(params)) {
params = ""
}
return eval("AQS." + methodName + "(" + params + ");")
}
};
mf.model.AQSProxy.prototype.ADPGet = function() {
if(this._needADPData) {
this._adpLastResult = ADP.get() || [{}];
this._needADPData = false
}
return this._adpLastResult
};
mf.model.AQSProxy.prototype.ADPSet = function(query, callback) {
ADP.set(query, callback);
this._needADPData = true
};
goog.provide("mf.HighlightManager");
goog.require("mf.Utils");
goog.require("goog.dom.DomHelper");
goog.require("goog.Disposable");
goog.require("goog.object");
mf.HighlightManager = function(dataStorage) {
goog.Disposable.call(this);
this._dataStorage = dataStorage
};
goog.inherits(mf.HighlightManager, goog.Disposable);
mf.HighlightManager.constants = {HIGHLIGHT_KEY:"highlight", HIGHLIGHTED_CLASS_NAME:"highlighted-value"};
mf.HighlightManager.prototype._dataStorage = null;
mf.HighlightManager.prototype.setHighlight = function(saverObj, elementToHighlight, restoreInfo) {
var component = mf.Utils.getParentByRole(saverObj, "component");
var container = mf.Utils.getParentByRole(component, "container");
var componentName = component ? component.getName() : "";
var containerName = container ? container.getName() : "";
goog.object.set(restoreInfo, "componentName", componentName);
goog.object.set(restoreInfo, "containerName", containerName);
this._dataStorage.setData(mf.HighlightManager.constants.HIGHLIGHT_KEY, restoreInfo);
this._clearHighlightedElements();
goog.dom.classes.add(elementToHighlight, mf.HighlightManager.constants.HIGHLIGHTED_CLASS_NAME);
if(restoreInfo.color) {
goog.style.setStyle(elementToHighlight, "background-color", restoreInfo.color)
}
};
mf.HighlightManager.prototype.getHighlight = function() {
var restoreInfo = this._dataStorage.getData(mf.HighlightManager.constants.HIGHLIGHT_KEY);
if(restoreInfo) {
return restoreInfo
}
return undefined
};
mf.HighlightManager.prototype.getHighlightForSaver = function(saverObj) {
var component = mf.Utils.getParentByRole(saverObj, "component");
var container = mf.Utils.getParentByRole(component, "container");
var componentName = component ? component.getName() : "";
var containerName = container ? container.getName() : "";
var restoreInfo = this._dataStorage.getData(mf.HighlightManager.constants.HIGHLIGHT_KEY);
if(restoreInfo && restoreInfo.componentName == componentName && restoreInfo.containerName == containerName) {
return restoreInfo
}
return undefined
};
mf.HighlightManager.prototype.clearHighlight = function() {
this._dataStorage.removeData(mf.HighlightManager.constants.HIGHLIGHT_KEY);
this._clearHighlightedElements()
};
mf.HighlightManager.prototype._clearHighlightedElements = function() {
var highlightedElements = goog.dom.getDomHelper().$$(null, mf.HighlightManager.constants.HIGHLIGHTED_CLASS_NAME);
goog.array.forEach(highlightedElements, function(element, index) {
goog.dom.classes.remove(element, mf.HighlightManager.constants.HIGHLIGHTED_CLASS_NAME);
element.style.removeProperty("background-color")
})
};
mf.HighlightManager.prototype.disposeInternal = function() {
mf.HighlightManager.superClass_.disposeInternal.call(this)
};
goog.provide("mf.model.JsonProxy");
goog.require("goog.array");
mf.model.JsonProxy = function(json) {
this._data = json
};
mf.model.JsonProxy.getPropAsArray = function(propName, object) {
var prop = goog.getObjectByName(propName, object);
var res = [];
if(goog.isArray(prop)) {
res = prop
}else {
if(goog.isNull(prop)) {
res = []
}else {
res = [prop]
}
}
return res
};
mf.model.JsonProxy.findPropByAttrName = function(propName, object, attrName, attrValue) {
var propsArray = mf.model.JsonProxy.getPropAsArray(propName, object);
var foundProp = goog.array.find(propsArray, function(item) {
return item[attrName] == attrValue
});
return foundProp
};
mf.model.JsonProxy.findAllPropsByAttrName = function(propName, object, attrName, attrValue) {
var propsArray = mf.model.JsonProxy.getPropAsArray(propName, object);
var foundProps = goog.array.filter(propsArray, function(item) {
return item[attrName] == attrValue
});
return foundProps
};
goog.provide("mf.model.PageDescrProxy");
goog.require("mf.model.JsonProxy");
goog.require("goog.array");
mf.model.PageDescrProxy = function(json) {
mf.model.JsonProxy.call(this, json);
this._processComponentsData()
};
goog.inherits(mf.model.PageDescrProxy, mf.model.JsonProxy);
mf.model.PageDescrProxy.constants = {"PROCESSED_CONTAINER_DATA":"processed_container_data"};
mf.model.PageDescrProxy.prototype._colors = null;
mf.model.PageDescrProxy.prototype._pages = null;
mf.model.PageDescrProxy.prototype._data = {};
mf.model.PageDescrProxy.prototype._processComponentsData = function() {
var components = $.extend([], this._data.components.component);
this._data.components = {};
for(var i = 0;i < components.length;i++) {
this._data.components[components[i].name] = components[i]
}
};
mf.model.PageDescrProxy.prototype.getLeftMenuInfo = function() {
var nav_str = goog.getObjectByName("datadefs.nav_strs.nav_str", this._data);
for(var nav_ix = 0;nav_ix < nav_str.length;nav_ix++) {
if(nav_str[nav_ix].aqsFunc) {
var label = mf.core.getInstance().getAQSProxy().evalMethod(nav_str[nav_ix].aqsFunc);
nav_str[nav_ix].label = label
}
}
return nav_str
};
mf.model.PageDescrProxy.prototype.getContainersInfoInPage = function(basename) {
var pageLayoutInfo = this._getPageLayoutNode(basename);
var cellNames = [];
var rows = mf.model.JsonProxy.getPropAsArray("row", pageLayoutInfo);
goog.array.forEach(rows, function(cur_row) {
var cells = mf.model.JsonProxy.getPropAsArray("cell", cur_row);
goog.array.forEach(cells, function(cur_cell) {
cellNames.push(cur_cell["name"])
})
});
return cellNames
};
mf.model.PageDescrProxy.prototype.getPageInfo = function(basename) {
var pageInfo = this._getPageNode(basename);
return pageInfo
};
mf.model.PageDescrProxy.prototype.getPageLayoutInfo = function(basename) {
var layoutNode = this._getPageLayoutNode(basename);
return this._getLayoutInfo(layoutNode)
};
mf.model.PageDescrProxy.prototype._getPageLayoutNode = function(basename) {
var pageInfo = this._getPageNode(basename);
var layoutNode = pageInfo["container_layout"];
return layoutNode
};
mf.model.PageDescrProxy.prototype.getContainerLayoutInfo = function(name) {
var layoutNode = this._getContainerLayoutNode(name);
return this._getLayoutInfo(layoutNode)
};
mf.model.PageDescrProxy.prototype._getContainerLayoutNode = function(name) {
var containerNode = this._getContainerNode(name);
var layoutNode = containerNode["component_layout"];
return layoutNode
};
mf.model.PageDescrProxy.prototype._getLayoutInfo = function(layoutData) {
var supportedPropertiesForCell = ["width", "height", "rowspan", "colspan"];
var supportedPropertiesForRow = ["title", "helpId"];
var layoutDataCopy = {"row":[]};
var rows = mf.model.JsonProxy.getPropAsArray("row", layoutData);
goog.array.forEach(rows, function(cur_row, rowIndex) {
layoutDataCopy["row"][rowIndex] = {"cell":[]};
for(var i = 0;i < supportedPropertiesForRow.length;i++) {
var propertyName = supportedPropertiesForRow[i];
if(goog.isDefAndNotNull(cur_row[propertyName])) {
layoutDataCopy["row"][rowIndex][propertyName] = cur_row[propertyName]
}
}
var cells = mf.model.JsonProxy.getPropAsArray("cell", cur_row);
goog.array.forEach(cells, function(cur_cell, cellIndex) {
var cellInfo = {};
goog.array.forEach(supportedPropertiesForCell, function(propName) {
if(cur_cell[propName]) {
cellInfo[propName] = goog.object.unsafeClone(cur_cell[propName]);
if(propName == "width") {
cellInfo["widthMetric"] = cur_cell["width"]["metric"] || "pct";
cellInfo["width"] = cur_cell["width"]["text"]
}
if(propName == "height") {
cellInfo["heightMetric"] = cur_cell["height"]["metric"] || "pct";
cellInfo["height"] = cur_cell["height"]["text"]
}
}
});
layoutDataCopy["row"][rowIndex]["cell"][cellIndex] = cellInfo
})
});
return layoutDataCopy
};
mf.model.PageDescrProxy.prototype.getComponentsInfoInContainer = function(name, getModifyableLayout) {
var layoutNode = this._getContainerLayoutNode(name);
var allCells = [];
var rows = mf.model.JsonProxy.getPropAsArray("row", layoutNode);
goog.array.forEach(rows, function(cur_row) {
var cells = mf.model.JsonProxy.getPropAsArray("cell", cur_row);
goog.array.forEach(cells, function(cur_cell) {
if(mf.Utils.existsAndIsTrue(getModifyableLayout)) {
allCells.push(cur_cell)
}else {
allCells.push(goog.object.unsafeClone(cur_cell))
}
})
});
return allCells
};
mf.model.PageDescrProxy.prototype.getContainerInfo = function(name) {
var node = this._getContainerNode(name);
return node
};
mf.model.PageDescrProxy.prototype.getFiltersInfoForContainer = function(name) {
var node = this._getContainerNode(name);
return this._getFilterInfo(node)
};
mf.model.PageDescrProxy.prototype.getFiltersInfoForPage = function(name) {
var node = this._getPageNode(name);
return this._getFilterInfo(node)
};
mf.model.PageDescrProxy.prototype.getTabsInfoForPage = function(name) {
var node = this._getPageNode(name);
return this._getTabInfo(node)
};
mf.model.PageDescrProxy.prototype._getFilterInfo = function(node) {
var filters = mf.model.JsonProxy.getPropAsArray("details.filters.filter", node);
var info = [];
goog.array.forEach(filters, function(filterData) {
var filterName = filterData["name"];
var filterInfoNode = mf.model.JsonProxy.findPropByAttrName("filters.filter", this._data, "name", filterName);
var tmp = {};
goog.object.extend(tmp, filterInfoNode || {}, filterData);
info.push(tmp)
}, this);
return info
};
mf.model.PageDescrProxy.prototype._getTabInfo = function(node) {
var tabs = mf.model.JsonProxy.getPropAsArray("details.tabs.tab", node);
var info = [];
goog.array.forEach(tabs, function(tabData) {
var tabName = tabData["name"];
var tabInfoNode = mf.model.JsonProxy.findPropByAttrName("tabs.tab", this._data, "name", tabName);
var tmp = {};
goog.object.extend(tmp, tabInfoNode || {}, tabData);
info.push(tmp)
}, this);
return info
};
mf.model.PageDescrProxy.prototype.getRefreshInfo = function(name) {
var refreshNode = mf.model.JsonProxy.findPropByAttrName("refreshdefs.refresh", this._data, "name", name);
if(!refreshNode) {
throw new Error("Data for refresh " + name + " was not found");
}
return refreshNode
};
mf.model.PageDescrProxy.prototype._getContainerNode = function(name) {
var containerNode = mf.model.JsonProxy.findPropByAttrName("containers.container", this._data, "name", name);
if(!containerNode) {
throw new Error("Data for container " + name + " is not found");
}
this._setComponentDataToContainer(containerNode);
return containerNode
};
mf.model.PageDescrProxy.prototype._setComponentDataToContainer = function(contData) {
if(!mf.Utils.existsAndIsTrue(contData[mf.model.PageDescrProxy.constants.PROCESSED_CONTAINER_DATA])) {
var compLayout = contData.component_layout.row;
if(goog.isArray(compLayout)) {
for(var i = 0;i < compLayout.length;i++) {
this._processCellsInRows(contData, compLayout[i].cell, i)
}
}else {
this._processCellsInRows(contData, compLayout.cell)
}
contData[mf.model.PageDescrProxy.constants.PROCESSED_CONTAINER_DATA] = true
}
};
mf.model.PageDescrProxy.prototype._processCellsInRows = function(contData, cells, opt_rowNumber) {
var row = goog.isDefAndNotNull(opt_rowNumber) ? contData.component_layout.row[opt_rowNumber] : contData.component_layout.row;
if(goog.isArray(cells)) {
for(var i = 0;i < cells.length;i++) {
row.cell[i] = this._processSingleCellData(row.cell[i])
}
}else {
if(row.cell.name) {
row.cell = this._processSingleCellData(row.cell)
}
}
};
mf.model.PageDescrProxy.prototype._processSingleCellData = function(cell) {
var pageDescrProxy = mf.core.getInstance().getPageDescrProxy();
var compData = {"colspan":null, "rowspan":null, "width":null, "height":null};
for(var key in compData) {
if(goog.isDefAndNotNull(cell[key])) {
compData[key] = cell[key]
}
}
cell = pageDescrProxy.getComponentByName(cell.name);
if(goog.isDefAndNotNull(compData["colspan"])) {
cell["colspan"] = compData["colspan"]
}
if(goog.isDefAndNotNull(compData["rowspan"])) {
cell["rowspan"] = compData["rowspan"]
}
if(goog.isDefAndNotNull(compData["width"])) {
if(!cell["presentation"]) {
cell["presentation"] = {}
}
cell["presentation"]["width"] = compData["width"]
}
if(goog.isDefAndNotNull(compData["height"])) {
if(!cell["presentation"]) {
cell["presentation"] = {}
}
cell["presentation"]["height"] = compData["height"]
}
return cell
};
mf.model.PageDescrProxy.prototype._getPageNode = function(basename) {
if(!this._pages) {
this._pages = {};
var pages = mf.model.JsonProxy.getPropAsArray("pages.page", this._data);
goog.array.forEach(pages, function(cur_page) {
var cur_basename = goog.getObjectByName("details.basename", cur_page);
if(cur_basename) {
this._pages[cur_basename] = cur_page
}
}, this)
}
return this._pages[basename] || null
};
mf.model.PageDescrProxy.prototype.getBasenameMapping = function() {
var basenameMapping = goog.getObjectByName("datadefs.basename_mapping", this._data);
return basenameMapping
};
mf.model.PageDescrProxy.prototype.getportsViewOneLine = function() {
var portViewOneLine = goog.getObjectByName("datadefs.portsView_oneLine", this._data);
return portViewOneLine
};
mf.model.PageDescrProxy.prototype.getExtraPorts = function() {
var extraPorts = goog.getObjectByName("datadefs.portsView_extraPorts.extraPorts", this._data);
return extraPorts
};
mf.model.PageDescrProxy.prototype.getPageTabs = function(pageName, tabsName) {
var pageInfo = this._getPageNode(pageName);
var tabsData = mf.model.JsonProxy.findPropByAttrName("details.tabs.tab", pageInfo, "name", tabsName);
return tabsData
};
mf.model.PageDescrProxy.prototype.getColorHEX = function(colorName) {
if(!this._colors) {
this._colors = {};
var colors = mf.model.JsonProxy.getPropAsArray("datadefs.colors.color", this._data);
goog.array.forEach(colors, function(color) {
this._colors[color.name] = color.hexcode
}, this)
}
return this._colors[colorName] || ""
};
mf.model.PageDescrProxy.prototype.getImgByValue = function(type, value) {
type = type.toLowerCase();
value = value.toString().toLowerCase();
var imgName = mf.Utils.getPathValue(type + "." + value, this._data.images);
return imgName ? "/images/" + imgName : ""
};
mf.model.PageDescrProxy.prototype.getPopupInfoIfExists = function(pageName) {
var pageData = this.getPageInfo(pageName);
if(mf.Utils.getPathValue("details.presentation", pageData, "The popup page " + pageName + " is not a popup.") != "window_popup") {
return null
}
var containerName = mf.Utils.getPathValue("container_layout.row.cell.name", pageData, "There are no containers on the page " + pageName);
return this.getContainerInfo(containerName)
};
mf.model.PageDescrProxy.prototype.getExistingPopupLayout = function(pageName) {
var popupInfo = this.getPopupInfoIfExists(pageName);
return mf.Utils.getPathValue("component_layout.row", popupInfo)
};
mf.model.PageDescrProxy.prototype.getPopupTitle = function(pageName) {
var popupInfo = this.getPopupInfoIfExists(pageName);
return mf.Utils.getPathValue("details.title", popupInfo)
};
mf.model.PageDescrProxy.prototype.getDataOfContWithInListTabTagFromPage = function(pageName) {
var containerNames = this.getContainersInfoInPage(pageName);
var data = {};
var containerTitle = null;
var layout = [];
for(var i = 0;i < containerNames.length;i++) {
var containerInfo = this.getContainerInfo(containerNames[i]);
var containerLayout = mf.Utils.getPathValue("component_layout.row", containerInfo);
if(!goog.isArray(containerLayout)) {
containerLayout = [containerLayout]
}
for(var j = 0;j < containerLayout.length;j++) {
var inTabList = mf.Utils.getPathValue("cell.details.in_list_tab", containerLayout[j]);
if(mf.Utils.existsAndIsTrue(inTabList)) {
if(!containerTitle) {
containerTitle = mf.Utils.getPathValue("details.title", containerInfo)
}
goog.array.extend(layout, containerLayout);
break
}
}
}
data = {"containerTitle":containerTitle, "layout":layout};
return data
};
mf.model.PageDescrProxy.prototype.getComponentByName = function(componentName) {
var componentInfo = this._data.components[componentName] || {};
if(componentInfo.inherits) {
componentInfo = this._processInheritedData(componentInfo)
}
return componentInfo
};
mf.model.PageDescrProxy.prototype._processInheritedData = function(componentInfo) {
var parentCompInfo = $.extend({}, this.getComponentByName(componentInfo.inherits));
mf.Utils.extend(parentCompInfo, componentInfo);
return parentCompInfo
};
mf.model.PageDescrProxy.prototype.getComponentNamedFields = function(componentName) {
var compInfo = this.getComponentByName(componentName);
var nameFields = mf.Utils.getPathValue("details.named_fields.field_name", compInfo);
if(goog.isString(nameFields)) {
nameFields = [nameFields]
}
return nameFields
};
mf.model.PageDescrProxy.prototype.getTitleStringByFilterName = function(filterName, pageName) {
var filter_text_mapping = {};
var pageInfo = this._getPageNode(pageName);
var mapping = mf.model.JsonProxy.getPropAsArray("details.filter_text.filter_text_mapping.mapping", pageInfo);
goog.array.forEach(mapping, function(filter_text_map) {
filter_text_mapping[filter_text_map.filter_name] = filter_text_map.title_display_string
}, this);
return filter_text_mapping[filterName] || ""
};
goog.provide("mf.DataStorage");
goog.require("goog.Disposable");
goog.require("goog.object");
mf.DataStorage = function() {
goog.Disposable.call(this)
};
goog.inherits(mf.DataStorage, goog.Disposable);
mf.DataStorage.prototype._DATA = {};
mf.DataStorage.prototype.setData = function(key, value) {
goog.object.set(this._DATA, key, value)
};
mf.DataStorage.prototype.getData = function(key, opt_value) {
return goog.object.get(this._DATA, key, opt_value)
};
mf.DataStorage.prototype.removeData = function(key) {
return goog.object.remove(this._DATA, key)
};
mf.DataStorage.prototype.disposeInternal = function() {
this._DATA = null;
mf.DataStorage.superClass_.disposeInternal.call(this)
};
goog.provide("mf.model.HelpDescrProxy");
goog.require("mf.model.JsonProxy");
goog.require("goog.array");
mf.model.HelpDescrProxy = function(json) {
mf.model.JsonProxy.call(this, json);
this._helpDataCache = {}
};
goog.inherits(mf.model.HelpDescrProxy, mf.model.JsonProxy);
mf.model.HelpDescrProxy.prototype._wordTemplates = null;
mf.model.HelpDescrProxy.prototype._styles = null;
mf.model.HelpDescrProxy.prototype._helpDataCache = null;
mf.model.HelpDescrProxy.prototype.hasHelpForElement = function(fieldName, id, deviceType) {
var helpData = this._getCache(fieldName, deviceType);
if(!goog.isDefAndNotNull(helpData)) {
helpData = this._fetchElementEntries(fieldName, deviceType)
}
return goog.isDefAndNotNull(helpData) && goog.isDef(helpData["helpEntry"][id])
};
mf.model.HelpDescrProxy.prototype.getElementHelp = function(fieldName, id, deviceType) {
if(!this.hasHelpForElement(fieldName, id, deviceType)) {
return null
}
return this._getCache(fieldName, deviceType).helpEntry[id]
};
mf.model.HelpDescrProxy.prototype._getCache = function(fieldName, deviceType) {
return this._helpDataCache[this._getCacheName(fieldName, deviceType)]
};
mf.model.HelpDescrProxy.prototype._getCacheName = function(fieldName, deviceType) {
if(!deviceType) {
return fieldName
}
return fieldName + "__" + deviceType
};
mf.model.HelpDescrProxy.prototype._processOverridenEntries = function(dataJSONObject, deviceType) {
if(typeof deviceType == "undefined" || !(dataJSONObject.help_details && dataJSONObject.help_details.overriden_entries && dataJSONObject.help_details.overriden_entries.help_entry)) {
return dataJSONObject
}
var json = dataJSONObject;
var entries = json.help_details.overriden_entries;
var overriden = false;
if(!goog.isArray(entries.help_entry)) {
entries.help_entry = [entries.help_entry]
}
for(var i = 0;i < entries.help_entry.length;i++) {
var entry = entries.help_entry[i];
if(entry.device_type == deviceType) {
if(!overriden) {
overriden = true;
json.help_details.help_entry = entry
}else {
if(!goog.isArray(json.help_details.help_entry)) {
json.help_details.help_entry = [json.help_details.help_entry]
}
json.help_details.help_entry.push(entry)
}
}
}
return json
};
mf.model.HelpDescrProxy.prototype._fetchElementEntries = function(fieldName, deviceType) {
var dataJSONObject = this._getElementNode(fieldName, deviceType);
var cacheName = this._getCacheName(fieldName, deviceType);
if(!dataJSONObject) {
this._helpDataCache[cacheName] = null;
return null
}
this._helpDataCache[cacheName] = {};
this._helpDataCache[cacheName].helpEntry = {};
dataJSONObject = this._processOverridenEntries(dataJSONObject, deviceType);
if(!(dataJSONObject.help_details && dataJSONObject.help_details.help_entry)) {
this._helpDataCache[cacheName] = null;
return null
}
if(goog.isArray(dataJSONObject.help_details.help_entry)) {
for(var i = 0;i < dataJSONObject.help_details.help_entry.length;i++) {
var helpEntry = dataJSONObject.help_details.help_entry[i];
this._helpDataCache[cacheName].helpEntry[helpEntry.id] = helpEntry
}
}else {
this._helpDataCache[cacheName].helpEntry[0] = dataJSONObject.help_details.help_entry
}
return this._helpDataCache[cacheName]
};
mf.model.HelpDescrProxy.prototype.getWordTemplates = function() {
if(!this._wordTemplates) {
this._wordTemplates = this._getWordTemplates()
}
return this._wordTemplates
};
mf.model.HelpDescrProxy.prototype.getStyles = function() {
if(!this._styles) {
this._styles = this._getStyles()
}
return this._styles
};
mf.model.HelpDescrProxy.prototype._getElementNode = function(fieldName, deviceType) {
var helpDataArray = mf.model.JsonProxy.findAllPropsByAttrName("data", this._data, "field_name", fieldName);
var helpData = null;
if(helpDataArray.length > 1 && deviceType !== undefined) {
var tmp = goog.array.filter(helpDataArray, function(item) {
return item["device_type"] == deviceType
});
helpDataArray = tmp
}
if(helpDataArray.length > 0) {
helpData = helpDataArray[0]
}
if(helpData) {
helpData = goog.object.unsafeClone(helpData)
}
return helpData
};
mf.model.HelpDescrProxy.prototype._getWordTemplates = function() {
return this._data["definition"]
};
mf.model.HelpDescrProxy.prototype._getStyles = function(element) {
return this._data["style"]
};
goog.provide("mf.UserActionManager");
mf.UserActionManager = function() {
this.filterManager = mf.core.getInstance().getFilterManager()
};
goog.addSingletonGetter(mf.UserActionManager);
mf.UserActionManager.prototype.filterManager = null;
mf.UserActionManager.prototype.executeUserAction = function(eventElement, userAction) {
if(!goog.isArray(userAction.mf_event)) {
userAction.mf_event = [userAction.mf_event]
}
for(var i = 0;i < userAction.mf_event.length;i++) {
if(goog.isFunction(this[userAction.mf_event[i].type])) {
this[userAction.mf_event[i].type].call(eventElement, userAction.type, userAction.mf_event[i], this)
}
}
this.updateAffectedContainers()
};
mf.UserActionManager.prototype.updateAffectedContainers = function() {
var affectedContainers = this.filterManager.getAffectedContainers();
for(var i = 0;i < affectedContainers.length;i++) {
this.executeUpdateCommand(affectedContainers[i])
}
};
mf.UserActionManager.prototype.executeUpdateCommand = function(target) {
var targetContainer = mf.Utils.getContainerByName(target);
if(targetContainer) {
var commandInfo = {type:"updateContainer", targetID:target};
var command = mf.core.getInstance().getCommandFactory().getCommand(commandInfo);
command.execute(targetContainer)
}
this.filterManager.setAffectedContainers(target, false)
};
mf.UserActionManager.prototype.MF_REMOVE_LOCAL_FILTERS = function(event, action, actionManager) {
actionManager.filterManager.removeLocalFilters()
};
mf.UserActionManager.prototype.MF_REMOVE_INHERITED_FILTERS = function(event, action, actionManager) {
actionManager.filterManager.removeInheritedFilters()
};
mf.UserActionManager.prototype.MF_UPDATE_INHERITED_FILTER = function(event, action, actionManager) {
var filter = this.getFilterForRequest();
var parentContainer = mf.Utils.getParentByRole(this, "container");
var target = action.affected_containers.targetID;
actionManager.filterManager.setInheritedFilter(filter, parentContainer.getName(), target)
};
mf.UserActionManager.prototype.MF_UPDATE_PAGE_FILTER = function(event, action, actionManager) {
var filter = this.getFilterForRequest();
var parentContainer = mf.Utils.getParentByRole(this, "container");
actionManager.filterManager.addPageFilter(filter, parentContainer.getName())
};
mf.UserActionManager.prototype.MF_SET_DATASRC_GROUP_BY = function(event, action, actionManager) {
this.refreshGroupBy();
var group_by = this.getGroupBy();
mf.Utils.setHistory("group_by", group_by);
mf.Utils.bulkUpdateGroupBy(action.affected_containers.targetID, group_by)
};
mf.UserActionManager.prototype.MF_UPDATE_ACTION_BAR = function(event, action, actionManager) {
var page = mf.Utils.getParentByRole(this, "page");
var parentContainer = mf.Utils.getParentByRole(this, "container");
var filter = this.getFilterForRequest();
if(page && goog.isDefAndNotNull(page.getActionBar())) {
var actionBar = page.getActionBar();
var contName = parentContainer && parentContainer.getName() ? parentContainer.getName() : "";
actionBar.setFiltersByClick(contName);
actionBar.refreshActionBar()
}
};
goog.provide("mf.commands.UpdatePageCommand");
goog.require("mf.commands.Command");
mf.commands.UpdatePageCommand = function(commandInfo, historyHelper) {
mf.commands.Command.call(this, commandInfo);
this.commandType = "updatePage"
};
goog.inherits(mf.commands.UpdatePageCommand, mf.commands.Command);
mf.commands.UpdatePageCommand.prototype.execute = function(eventElement) {
var page = mf.Utils.getParentByRole(eventElement, "page");
page.getDashBoard().forEachChild(function(container) {
var commandInfo = {targetID:container.getName(), target_id:container.getName(), type:"updateContainer", event_type:"updateContainer"};
var commandUpdateContainer = mf.core.getInstance().getCommandFactory().getCommand(commandInfo);
commandUpdateContainer.execute(eventElement, false)
})
};
goog.provide("mf.commands.UserActionCommand");
goog.require("mf.commands.Command");
goog.require("mf.ChainFilter");
mf.commands.UserActionCommand = function(commandInfo, aqsProxy) {
mf.commands.Command.call(this, commandInfo);
this.commandType = "userAction";
this._AQSProxy = aqsProxy
};
goog.inherits(mf.commands.UserActionCommand, mf.commands.Command);
mf.commands.UserActionCommand.prototype.execute = function(eventElement) {
var userAction = mf.Utils.getUserActionInfo(this._commandInfo.user_action, eventElement);
if(userAction) {
mf.core.getInstance().getUserActionManager().executeUserAction(eventElement, userAction)
}
};
goog.provide("mf.commands.UpdateOrReplaceContainerCommand");
goog.require("mf.commands.Command");
mf.commands.UpdateOrReplaceContainerCommand = function(commandInfo, guiFactory, aqsProxy) {
goog.base(this, commandInfo);
this.commandType = "updateOrReplaceContainer";
this._GUIFactory = guiFactory;
this._aqsProxy = aqsProxy
};
goog.inherits(mf.commands.UpdateOrReplaceContainerCommand, mf.commands.Command);
mf.commands.UpdateOrReplaceContainerCommand.prototype._GUIFactory = null;
mf.commands.UpdateOrReplaceContainerCommand.prototype._aqsProxy = null;
mf.commands.UpdateOrReplaceContainerCommand.prototype.execute = function(eventElement) {
var frozeColumnView = eventElement;
var contUpdateData = this._getAlterUpdateTargetData();
var alterUpdateCont = this._getAlterContainerForUpdate(frozeColumnView, contUpdateData["alterTargetData"]);
var usualUpdateCont = contUpdateData["origContToUpdate"];
var containerToUse = alterUpdateCont ? alterUpdateCont : usualUpdateCont;
var allContainers = contUpdateData["containers"];
if(goog.isFunction(frozeColumnView.isSelectedRows) && frozeColumnView.isSelectedRows()) {
var isContainerForUpdate = mf.Utils.getContainerByName(containerToUse) ? true : false;
if(isContainerForUpdate) {
var updateCommandInfo = this._commandInfo;
updateCommandInfo.type = mf.commands.Commands.UPDATE_CONTAINER;
updateCommandInfo.targetID = containerToUse;
var updateCommand = mf.core.getInstance().getCommandFactory().getCommand(updateCommandInfo);
updateCommand.execute(eventElement)
}else {
var contToReplace = this._findContainerToReplace(allContainers);
var replaceCommandInfo = this._commandInfo;
replaceCommandInfo.type = mf.commands.Commands.REPLACE_CONTAINER;
replaceCommandInfo.targetID = contToReplace;
replaceCommandInfo.sourceID = containerToUse;
var replaceCommand = mf.core.getInstance().getCommandFactory().getCommand(replaceCommandInfo);
replaceCommand.execute(eventElement)
}
}else {
var contToReplace = this._findContainerToReplace(allContainers);
var replaceCommandInfo = this._commandInfo;
replaceCommandInfo.type = mf.commands.Commands.REPLACE_CONTAINER;
replaceCommandInfo.targetID = contToReplace;
replaceCommandInfo.sourceID = this._commandInfo.target_id_for_replace;
var replaceCommand = mf.core.getInstance().getCommandFactory().getCommand(replaceCommandInfo);
replaceCommand.execute(eventElement)
}
};
mf.commands.UpdateOrReplaceContainerCommand.prototype._getAlterContainerForUpdate = function(frozeColumnView, alterTargetData) {
var selectedRows = frozeColumnView.getcurrentSelectedRowsNumbers();
if(!goog.array.isEmpty(selectedRows)) {
var firstSelectedRow = selectedRows[0];
if(!goog.array.isEmpty(alterTargetData)) {
for(var i = 0;i < alterTargetData.length;i++) {
var curData = alterTargetData[i];
var col = frozeColumnView.model.getColumnInfoByName(curData.column);
if(col && col.colid) {
var colId = col.colid;
var actualValue = frozeColumnView.model.getCellValue(firstSelectedRow, colId);
if(!goog.isString(actualValue)) {
actualValue = String(actualValue)
}
if(actualValue.toLowerCase() === curData.value.toLowerCase()) {
return curData.container
}
}
}
}
}
return null
};
mf.commands.UpdateOrReplaceContainerCommand.prototype._getAlterUpdateTargetData = function() {
var targetForUpdateData = mf.Utils.getPathValue("target_id_for_update", this._commandInfo);
if(!goog.isArray(targetForUpdateData)) {
targetForUpdateData = [targetForUpdateData]
}
var origContToUpdate = "";
var containers = [];
var alterTargetData = [];
for(var key in targetForUpdateData) {
if(goog.isObject(targetForUpdateData[key])) {
var data = targetForUpdateData[key];
if(data.column && data.value && data.text) {
var singleAlterData = {"column":data.column, "value":data.value, "container":data.text};
alterTargetData.push(singleAlterData);
containers.push(data.text)
}
}else {
containers.push(targetForUpdateData[key]);
origContToUpdate = targetForUpdateData[key]
}
}
containers.push(mf.Utils.getPathValue("target_id_for_replace", this._commandInfo));
var data = {"origContToUpdate":origContToUpdate, "containers":containers, "alterTargetData":alterTargetData};
return data
};
mf.commands.UpdateOrReplaceContainerCommand.prototype._findContainerToReplace = function(containers) {
for(var i = 0;i < containers.length;i++) {
if(mf.Utils.getContainerByName(containers[i])) {
return containers[i]
}
}
};
goog.provide("mf.commands.UpdateComponentCommand");
goog.require("mf.commands.Command");
mf.commands.UpdateComponentCommand = function(commandInfo, aqsProxy) {
mf.commands.Command.call(this, commandInfo);
this.commandType = "updateComponent";
this._AQSProxy = aqsProxy
};
goog.inherits(mf.commands.UpdateComponentCommand, mf.commands.Command);
mf.commands.UpdateComponentCommand.prototype.execute = function(eventElement) {
var component = this.getComponentByName(eventElement, this.targetId);
if(!component) {
throw new Error("Component " + this.targetId + " not found");
}
var drillDownFilter = this.getDrillDownFilters(eventElement);
component.update(drillDownFilter);
mf.core.getInstance().getHistoryHelper().modifyFlagIsActionOnPage()
};
goog.provide("mf.commands.UpdateContainerCommand");
goog.require("mf.commands.Command");
goog.require("mf.Utils");
goog.require("goog.events.Event");
mf.commands.UpdateContainerCommand = function(commandInfo, historyHelper, guiFactory) {
goog.base(this, commandInfo);
this.commandType = "updateContainer";
this._HistoryHelper = historyHelper;
this._GUIFactory = guiFactory
};
goog.inherits(mf.commands.UpdateContainerCommand, mf.commands.Command);
mf.commands.UpdateContainerCommand.Events = {UPDATE_CONTAINER:"update-container-command"};
mf.commands.UpdateContainerCommand.prototype.execute = function(eventElement) {
goog.base(this, "execute", arguments);
var drillDownFilters = this.getDrillDownFilters(eventElement);
var name = this.targetId || "";
var page = mf.Utils.getCore().getPage();
var names = goog.isArray(name) ? name : name.split(",");
var group_by = this._commandInfo.group_by;
if(eventElement instanceof mf.ui.title.items.Breadcrumb) {
page.setFilters(drillDownFilters)
}
if(group_by) {
mf.Utils.setHistory("group_by", group_by);
drillDownFilters.filter_list = mf.ChainFilter.removeFiltersByName(drillDownFilters.filter_list, group_by)
}
for(var i = 0;i < names.length;i++) {
var table = mf.Utils.getParentByRole(eventElement, "table");
if(table) {
this.saveContainerTitleToPage(eventElement, names[i], table.model.tblNameField)
}
var memberId = this.getMemberId(eventElement);
if(memberId) {
this.addTitle = eventElement._displayLCDData
}
var container = mf.Utils.getContainerByName(names[i]);
if(container) {
mf.Utils.blockElement(container.getElement());
var filtersFromFilterManager = mf.core.getInstance().getFilterManager().getFilters(container.name);
drillDownFilters = mf.ChainFilter.concatChains(drillDownFilters, filtersFromFilterManager);
var eventObj = new goog.events.Event(mf.commands.UpdateContainerCommand.Events.UPDATE_CONTAINER, container);
eventObj._eventElement = eventElement;
eventObj._drillDownFilters = drillDownFilters;
container.dispatchEvent(eventObj);
mf.core.getInstance().getHistoryHelper().modifyFlagIsActionOnPage();
container.setInternalFilters(mf.ChainFilter.getLocalFilters(drillDownFilters));
var requestData = container.getDataForRequest();
if(!goog.array.isEmpty(requestData)) {
if(group_by) {
if(requestData[0] && requestData[0].datasrc && requestData[0].datasrc.group_by) {
requestData[0].datasrc.group_by = group_by
}
}
var targetContainer = container;
(function(container) {
mf.core.getInstance().getAQSProxy().getDataForComponents(requestData, function(status, result) {
if(!container.isDisposed()) {
if(status) {
container.setData(result, true);
var filterState = container.getFilterState();
if(names.length < 2) {
mf.core.getInstance().getHistoryHelper().modifyPageOptions(result.name, filterState)
}
}else {
container.showErrorFailedAQSResponse(result)
}
}
})
})(container)
}
mf.Utils.unblockElement(container.getElement())
}
}
};
goog.provide("mf.commands.ExportContainerCommand");
goog.require("mf.commands.Command");
goog.require("mf.Utils");
mf.commands.ExportContainerCommand = function(commandInfo, guiFactory, historyHelper, exportWhole) {
mf.commands.Command.call(this, commandInfo);
this.commandType = "exportContainer";
this._HistoryHelper = historyHelper;
this._GUIFactory = guiFactory;
this._exportWhole = exportWhole
};
goog.inherits(mf.commands.ExportContainerCommand, mf.commands.Command);
mf.commands.ExportContainerCommand.prototype._exportWhole = false;
mf.commands.ExportContainerCommand.prototype.execute = function(eventElement) {
mf.commands.ExportContainerCommand.superClass_.execute.apply(this, arguments);
var dataSrc = mf.Utils.getParentByRole(eventElement, "container");
var table = mf.Utils.getParentByRole(eventElement, "table");
if(goog.isNull(table)) {
table = dataSrc.getComponentByAdditionalRole("table").getMediator()
}
var selectedRowsIds = table.view.getcurrentSelectedRowsIds();
var data = dataSrc.getDataForRequest();
goog.object.extend(data, {selectedRows:selectedRowsIds});
var callback = false;
if(this._exportWhole) {
for(var i = 0;i < data.length;i++) {
data[i]["export_all"] = true
}
mf.Utils.blockAll();
callback = function() {
mf.Utils.unblockAll()
}
}
var exportParams = {ability:true, filename:this.targetId};
AQS.getResultSet(data, callback, null, exportParams)
};
goog.provide("mf.commands.ClipboardContainerCommand");
goog.require("mf.commands.Command");
goog.require("mf.Utils");
mf.commands.ClipboardContainerCommand = function(commandInfo, guiFactory) {
mf.commands.Command.call(this, commandInfo);
this.commandType = "clipboardContainer";
this._GUIFactory = guiFactory
};
goog.inherits(mf.commands.ClipboardContainerCommand, mf.commands.Command);
mf.commands.ClipboardContainerCommand.prototype.execute = function(eventElement) {
mf.commands.ClipboardContainerCommand.superClass_.execute.apply(this, arguments);
var text = "";
var table = mf.Utils.getParentByRole(eventElement, "table");
var selectedRowsIds = table.view.getcurrentSelectedRowsNumbers();
goog.array.forEach(table.model.visibleColumns, function(name) {
text += table.model.columnsInfo[name].label + "\t"
});
text += "\n";
goog.array.forEach(selectedRowsIds, function(rowId) {
goog.array.forEach(table.model.rows[rowId], function(cell) {
text += cell.value + "\t"
});
text += "\n"
});
eventElement.setText(text)
};
goog.provide("mf.commands.OpenUrlCommand");
goog.require("mf.commands.Command");
mf.commands.OpenUrlCommand = function(commandInfo) {
mf.commands.Command.call(this, commandInfo);
this.commandType = "openUrl"
};
goog.inherits(mf.commands.OpenUrlCommand, mf.commands.Command);
mf.commands.OpenUrlCommand.prototype.execute = function(eventElement) {
mf.commands.OpenUrlCommand.superClass_.execute.apply(this, arguments);
window.open(this.targetId)
};
goog.provide("mf.commands.ReplaceComponentCommand");
goog.require("mf.commands.Command");
mf.commands.ReplaceComponentCommand = function(commandInfo, guiFactory, aqsProxy) {
goog.base(this, commandInfo);
this.commandType = "replaceComponent";
this._GUIFactory = guiFactory;
this._aqsProxy = aqsProxy
};
goog.inherits(mf.commands.ReplaceComponentCommand, mf.commands.Command);
mf.commands.ReplaceComponentCommand.prototype._GUIFactory = null;
mf.commands.ReplaceComponentCommand.prototype._aqsProxy = null;
mf.commands.ReplaceComponentCommand.prototype.execute = function(eventElement) {
var newCompName = this._commandInfo.sourceID;
var oldCompName = this._commandInfo.target_id;
if(!(newCompName == oldCompName)) {
var parentCont = mf.Utils.getParentByRole(eventElement, "container");
if(this._commandInfo.use_key_row) {
var _drillDownFilter = eventElement.getFilterForRequest();
if(_drillDownFilter && _drillDownFilter.filter_list && _drillDownFilter.filter_list.length) {
parentCont._internalFilters.filter_list.push(_drillDownFilter.filter_list[0])
}
}
var parentContName = parentCont.getName();
var parentContComps = mf.core.getInstance().getPageDescrProxy().getComponentsInfoInContainer(parentContName, true);
var oldCompLayoutSafeCopy = {};
var newCompLayout = parentCont.getReplacedComponentLayout(newCompName) || mf.core.getInstance().getPageDescrProxy().getComponentByName(newCompName);
for(var i = 0;i < parentContComps.length;i++) {
if(parentContComps[i].name == oldCompName) {
var oldCompLayout = parentContComps[i];
oldCompLayoutSafeCopy = jQuery.extend({}, oldCompLayout);
parentCont.addReplacedComponentLayouts(oldCompLayoutSafeCopy);
if(oldCompLayout.presentation) {
newCompLayout.presentation.width = oldCompLayout.presentation.width;
newCompLayout.presentation.height = oldCompLayout.presentation.height
}
var newCompLayoutSafeCopy = jQuery.extend({}, newCompLayout);
parentCont.addReplacedComponentLayouts(newCompLayoutSafeCopy);
break
}
}
var parentContComponents = parentCont.components;
var numberOfCompInCont = -1;
for(var key in parentContComponents) {
if(key == oldCompName) {
numberOfCompInCont = parentContComponents[key].getNumberInContainer();
parentCont.removeChild(parentContComponents[key]);
parentContComponents[key].disposeInternal();
delete parentContComponents[key];
break
}
}
var component = parentCont.getGUIFactory().createComponent(newCompLayout);
component.setNumberInContainer(numberOfCompInCont);
parentCont.addComponent(component);
parentCont.forceRefresh()
}
};
goog.provide("mf.commands.OpenBreakDownPopup");
goog.require("mf.commands.Command");
goog.require("mf.ui.Positioning");
mf.commands.OpenBreakDownPopup = function(commandInfo, guiFactory) {
mf.commands.Command.call(this, commandInfo);
this.guiFactory = guiFactory
};
goog.inherits(mf.commands.OpenBreakDownPopup, mf.commands.Command);
mf.commands.OpenBreakDownPopup.Events = {CREATE:"create-openPopup"};
mf.commands.OpenBreakDownPopup.prototype.execute = function(dataField) {
mf.commands.OpenBreakDownPopup.superClass_.execute.call(this, dataField);
var device_type;
var field_name;
var key_field;
var value;
var component = mf.Utils.getParentByRole(dataField, "component");
component.container.forceRefresh();
var cell = mf.Utils.getParentByRole(dataField, "cell");
if(cell) {
device_type = cell.getDeviceType();
field_name = goog.isFunction(cell.getFieldName) ? cell.getFieldName() : null;
key_field = cell.getKeyFieldValue()
}else {
device_type = component.getDeviceType(dataField);
field_name = component.getFieldName(dataField);
key_field = ""
}
value = dataField.getValue();
var show_breakdown = this._commandInfo.show_breakdown;
this.breakDownPopUp = this.guiFactory.createBreakDownPopup();
this.breakDownPopUp.setParent(dataField);
this.breakDownPopUp.createDom();
var elementPosition = mf.ui.Positioning.showWithElement(dataField.getElement(), goog.positioning.Corner.BOTTOM_LEFT, this.breakDownPopUp.getElement());
this.breakDownPopUp.setData(device_type, field_name, key_field, value, elementPosition, show_breakdown);
this.breakDownPopUp.setVisible(true);
this.breakDownPopUp.getElement().style.visibility = "hidden";
var breakDownPopUpData = {"device_type":device_type, "field_name":field_name, "key_field":key_field, "value":value, "position":elementPosition, "show_breakdown":show_breakdown};
component.container.setBreakDownPopUp(this.breakDownPopUp, breakDownPopUpData);
this.breakDownPopUp.parentContainer = component.container;
this.breakDownPopUp.getElement().logicalParentDOM = component.container.getElement()
};
goog.provide("mf.commands.ReplaceContainerCommand");
goog.require("mf.commands.Command");
goog.require("goog.events.Event");
mf.commands.ReplaceContainerCommand = function(commandInfo, guiFactory, aqsProxy) {
goog.base(this, commandInfo);
this.commandType = "replaceContainer";
this._GUIFactory = guiFactory;
this._aqsProxy = aqsProxy
};
goog.inherits(mf.commands.ReplaceContainerCommand, mf.commands.Command);
mf.commands.ReplaceContainerCommand.Events = {REPLACE_CONTAINER:"replace-container-command"};
mf.commands.ReplaceContainerCommand.prototype._GUIFactory = null;
mf.commands.ReplaceContainerCommand.prototype._aqsProxy = null;
mf.commands.ReplaceContainerCommand.prototype.execute = function(eventElement) {
goog.base(this, "execute", eventElement);
var drillDownFilters = this.getDrillDownFilters(eventElement);
var oldContainer = this.getContainerByName(eventElement, this.targetId);
var sourceId = this._commandInfo.sourceID;
var table = mf.Utils.getParentByRole(eventElement, "table");
if(table) {
if(table.view._getSelectedRowsHelper().hasRows()) {
this.saveContainerTitleToPage(eventElement, sourceId, table.model.tblNameField)
}
}
var dashBoard = mf.core.getInstance().getPage().getDashBoard();
var contStates = dashBoard.getConatinerStates();
var stateContainers = contStates.getAllContainers();
if(!oldContainer && sourceId) {
oldContainer = this.getContainerByGroupId(this.targetId);
if(!this.targetId) {
oldContainer = this.getContainerByName(eventElement, stateContainers[stateContainers.length - 1].elName)
}
}
if(!table) {
for(var i = 0;i < stateContainers.length;i++) {
if(stateContainers[i].hasTab) {
goog.object.forEach(mf.Utils.getContainerByName(stateContainers[i].elName).components, function(component) {
if(component.getWidget && component.getWidget().table && component.getWidget().table.isSelectedRows()) {
var tableEventElement = component.getWidget().table.actualEventTarget_.children_;
if(tableEventElement.length == 1) {
drillDownFilters = this.getDrillDownFilters(tableEventElement[0])
}
}
}, this)
}
}
}
if(!oldContainer || !sourceId || !dashBoard) {
throw new Error("Error occurs while replacing containers");
}
if(eventElement.getUseOldContainerFilters && eventElement.getUseOldContainerFilters()) {
var oldFilters = mf.core.getInstance().getFilterManager().getFilters(oldContainer.getName());
drillDownFilters = mf.ChainFilter.concatChains(drillDownFilters, oldFilters)
}
var containerName = this._getNamesOfContainersToReplace(oldContainer, "containerData.replace_on");
if(goog.isFunction(eventElement.hasItemName) && eventElement.hasItemName()) {
var allSourceContNames = eventElement.contToReplace;
containerName = this._getSourceContainerNames(allSourceContNames, sourceId)
}
var title = document.title;
if(containerName && containerName.length > 1 && containerName[0] == sourceId) {
this._executeMultipleReplace(oldContainer, title, drillDownFilters, dashBoard, eventElement, containerName)
}else {
this._executeSingleReplace(oldContainer, title, drillDownFilters, dashBoard, eventElement, containerName)
}
};
mf.commands.ReplaceContainerCommand.prototype._getSourceContainerNames = function(allSourceContNames, sourceId) {
var sourceContainerNames = null;
for(var i in allSourceContNames) {
if(sourceId == allSourceContNames[i] && !goog.isArray(allSourceContNames[i])) {
sourceContainerNames = allSourceContNames[i]
}else {
if(sourceId == allSourceContNames[i][0] && goog.isArray(allSourceContNames[i])) {
sourceContainerNames = allSourceContNames[i]
}
}
}
return sourceContainerNames
};
mf.commands.ReplaceContainerCommand.prototype._getContainerNamesFromDashboard = function(dashBoard) {
var containerStates = dashBoard.getConatinerStates();
var containerInfo = containerStates.getAllContainers();
var containerNames = [];
for(var key in containerInfo) {
if(containerInfo[key].hasTab) {
containerNames.push(containerInfo[key].elName)
}
}
return containerNames
};
mf.commands.ReplaceContainerCommand.prototype._getOtherContainersInSelectedTab = function(contToReplace, selectedContToReplace) {
var containerNames = [];
for(var _i = 0;_i < contToReplace.length;_i++) {
if(goog.array.indexOf(contToReplace[_i], selectedContToReplace) > -1) {
containerNames = goog.cloneObject(contToReplace[_i]);
containerNames.splice(0, 1)
}
}
return containerNames
};
mf.commands.ReplaceContainerCommand.prototype._executeMultipleReplace = function(oldContainer, docTitle, drillDownFilters, dashBoard, eventElement, containerName) {
goog.style.setStyle(oldContainer.getElement(), {"z-index":"1000"});
document.title = docTitle;
var parenDomElement = oldContainer.getElement().parentNode;
var oldName = oldContainer.getName();
var filters = [];
var oldHeight = oldContainer._wrapperEl.offsetHeight / 2;
var contNum = containerName.length;
var possibleOldContainerNames = null;
if(goog.isFunction(eventElement.hasItemName) && eventElement.hasItemName()) {
possibleOldContainerNames = this._getContainerNamesFromDashboard(dashBoard);
possibleOldContainerNames = possibleOldContainerNames.length > 1 ? possibleOldContainerNames : null;
if(!possibleOldContainerNames) {
possibleOldContainerNames = this._getOtherContainersInSelectedTab(eventElement.contToReplace, oldName)
}
}
if(possibleOldContainerNames) {
this._disposeMultipleContainers(possibleOldContainerNames)
}
var containers = [];
var containerNames = [];
for(var i = 0;i < contNum;i++) {
var newContainer = this._GUIFactory.createContainer(containerName[i]);
var newName = newContainer.getName();
if(newName === oldName) {
this._destroyContainer(oldContainer)
}
dashBoard.addChild(newContainer);
newContainer.render(parenDomElement);
containers.push(newContainer);
containerNames.push(newName)
}
for(i = 0;i < contNum;i++) {
mf.core.getInstance().getFilterManager().setFilter(drillDownFilters, containerNames[i]);
mf.core.getInstance().getFilterManager().addContainer(containerNames[i])
}
if(possibleOldContainerNames) {
for(var key in possibleOldContainerNames) {
mf.core.getInstance().getFilterManager().removeContainer(possibleOldContainerNames[key])
}
}else {
mf.core.getInstance().getFilterManager().removeContainer(oldName)
}
for(i = 0;i < contNum;i++) {
containers[i].init(filters)
}
var pageArchitect = dashBoard.getArchitect();
var contStates = dashBoard.getConatinerStates();
var stateContainers = contStates.getAllContainers();
if(possibleOldContainerNames) {
var containerInfoCopy = $.extend([], stateContainers);
for(var i = 0;i < containerInfoCopy.length;i++) {
if(goog.array.contains(possibleOldContainerNames, containerInfoCopy[i].elName) && containerInfoCopy[i].elName != oldName) {
goog.array.remove(stateContainers, containerInfoCopy[i])
}
}
}
for(i = 0;i < stateContainers.length;i++) {
if(stateContainers[i].elName == oldName) {
var oldContStates = stateContainers[i];
for(var j = 0;j < containerNames.length;j++) {
var oldContStatesCopy = jQuery.extend({}, oldContStates);
pageArchitect.setContainerNamesForMultReplace(containerNames);
this._modifyContainerLayout(oldContStatesCopy, containerNames[j], j, containerNames.length);
if(eventElement._tabContainerPlacement) {
var _containers = dashBoard.getContainersAsHash();
if(_containers[containerNames[j]] && _containers[containerNames[j]].containerData.details && _containers[containerNames[j]].containerData.details.presentation && _containers[containerNames[j]].containerData.details.presentation.height) {
oldContStatesCopy.index = j + 1
}
if(_containers[containerNames[j]] && _containers[containerNames[j]].containerData.details && _containers[containerNames[j]].containerData.details.presentation && _containers[containerNames[j]].containerData.details.presentation.width) {
}
}
stateContainers.push(oldContStatesCopy)
}
goog.array.remove(stateContainers, oldContStates);
break
}
}
if(eventElement._tabContainerPlacement) {
if(pageArchitect.layoutData.row.length < stateContainers.length) {
var _containers = dashBoard.getContainersAsHash();
for(;stateContainers.length - pageArchitect.layoutData.row.length > 0;) {
pageArchitect.layoutData.row.push(goog.cloneObject(pageArchitect.layoutData.row[pageArchitect.layoutData.row.length - 1]))
}
}else {
if(pageArchitect.layoutData.row.length > stateContainers.length) {
for(var _i = pageArchitect.layoutData.row.length - stateContainers.length;_i > 0;_i--) {
pageArchitect.layoutData.row.splice(pageArchitect.layoutData.row.length - 1, 1)
}
}
}
for(var _i = 0;_i < pageArchitect._containerNamesForMultReplace.length;_i++) {
for(_j = 0;_j < stateContainers.length;_j++) {
if(pageArchitect._containerNamesForMultReplace[_i] === stateContainers[_j].elName) {
pageArchitect.layoutData.row[_j].cell[0].height = parseInt(_containers[stateContainers[_j].elName].containerData.details.presentation.height.text);
pageArchitect.layoutData.row[_j].cell[0].heightMetric = _containers[stateContainers[_j].elName].containerData.details.presentation.height.metric
}
}
}
}
pageArchitect.reconstruct();
for(i = 0;i < containers.length;i++) {
var container = containers[i];
container.processResize();
var eventObj = new goog.events.Event(mf.commands.ReplaceContainerCommand.Events.REPLACE_CONTAINER, container);
eventObj._eventElement = eventElement;
eventObj._drillDownFilters = drillDownFilters;
container.dispatchEvent(eventObj);
mf.core.getInstance().getHistoryHelper().modifyFlagIsActionOnPage();
container.setInternalFilters(drillDownFilters);
var requestData = container.getDataForRequest();
if(goog.array.isEmpty(requestData)) {
this._destroyContainer(oldContainer);
continue
}
this._setDataToContainer(requestData, container, oldHeight)
}
if(!oldContainer.isDisposed()) {
this._destroyContainer(oldContainer)
}
};
mf.commands.ReplaceContainerCommand.prototype._executeSingleReplace = function(oldContainer, docTitle, drillDownFilters, dashBoard, eventElement, containerName) {
var sourceId = this._commandInfo.sourceID;
var parenDomElement = oldContainer.getElement().parentNode;
var oldName = oldContainer.getName();
var filters = [];
var oldHeight = oldContainer._wrapperEl.offsetHeight;
if(!oldContainer.isPopup()) {
goog.style.setStyle(oldContainer.getElement(), {"z-index":"1000"});
document.title = docTitle;
var newContainer = this._GUIFactory.createContainer(sourceId);
var possibleOldContainerNames = this._getNamesOfContainersToReplace(newContainer, "containerData.replace_on");
var allSourceContNames = eventElement.contToReplace;
oldContainerNames = this._getSourceContainerNames(allSourceContNames, this.targetId);
if(goog.isFunction(eventElement.hasItemName) && eventElement.hasItemName() && oldContainerNames) {
if(goog.isArray(oldContainerNames)) {
possibleOldContainerNames = this._getContainerNamesFromDashboard(dashBoard)
}
if(goog.isString(oldContainerNames)) {
possibleOldContainerNames = oldContainerNames
}
}
if(containerName && !goog.array.isEmpty(containerName)) {
if(!possibleOldContainerNames) {
var pageDescrProxy = mf.core.getInstance().getPageDescrProxy();
var prePreviousContInfo = pageDescrProxy.getContainerInfo(containerName[0]);
possibleOldContainerNames = this._getNamesOfContainersToReplace(prePreviousContInfo, "replace_on")
}
oldHeight *= possibleOldContainerNames.length
}
var newName = newContainer.getName();
if(newName === oldName) {
this._destroyContainer(oldContainer);
this._disposeMultipleContainers(possibleOldContainerNames)
}
if(possibleOldContainerNames) {
var containerStates = dashBoard.getConatinerStates();
var containerInfo = containerStates.getAllContainers();
var containerInfoCopy = $.extend([], containerInfo);
for(var i = 0;i < containerInfoCopy.length;i++) {
if(goog.array.contains(possibleOldContainerNames, containerInfoCopy[i].elName) && containerInfoCopy[i].elName != oldName) {
goog.array.remove(containerInfo, containerInfoCopy[i])
}
}
}
dashBoard.addChild(newContainer);
newContainer.render(parenDomElement);
mf.core.getInstance().getFilterManager().setFilter(drillDownFilters, newName);
mf.core.getInstance().getFilterManager().removeContainer(oldName);
mf.core.getInstance().getFilterManager().addContainer(newName);
newContainer.init(filters);
dashBoard.rename(oldName, newName);
newContainer.processResize();
var eventObj = new goog.events.Event(mf.commands.ReplaceContainerCommand.Events.REPLACE_CONTAINER, newContainer);
eventObj._eventElement = eventElement;
eventObj._drillDownFilters = drillDownFilters;
newContainer.dispatchEvent(eventObj);
mf.core.getInstance().getHistoryHelper().modifyFlagIsActionOnPage();
newContainer.setInternalFilters(drillDownFilters);
var requestData = newContainer.getDataForRequest();
if(goog.array.isEmpty(requestData)) {
this._destroyContainer(oldContainer);
this._disposeMultipleContainers(possibleOldContainerNames);
return
}
this._setDataToContainer(requestData, newContainer, oldHeight);
if(!oldContainer.isDisposed()) {
this._destroyContainer(oldContainer);
this._disposeMultipleContainers(possibleOldContainerNames)
}
}else {
var parentCont = mf.Utils.getParentByRole(eventElement, "container");
if(parentCont && parentCont.isTabsPopup) {
oldContainer = parentCont
}
var popupContainerIndex = null;
if(oldContainer.getContainerIndex) {
popupContainerIndex = oldContainer.getContainerIndex()
}
var popupParent = oldContainer.parentElement;
popupParent.leftClickInfo.target_id = sourceId;
popupParent.leftClickCommand = mf.core.getInstance().getCommandFactory().getAQSCommand(popupParent.leftClickInfo);
var replace_on_popup = oldContainer.containerData.replace_on_popup;
if(replace_on_popup) {
popupParent.leftClickCommand.targetId = replace_on_popup;
popupParent.leftClickCommand._commandInfo.targetID = replace_on_popup
}
popupParent.leftClickCommand.execute(popupParent, popupContainerIndex)
}
};
mf.commands.ReplaceContainerCommand.prototype._setDataToContainer = function(requestData, container, oldHeight) {
this._aqsProxy.getDataForComponents(requestData, function(status, result) {
if(!container.isDisposed() && status) {
if(status) {
container.setData(result);
if(goog.userAgent.product.SAFARI) {
if(container._wrapperEl.offsetHeight < 10) {
goog.style.setHeight(container._wrapperEl, oldHeight - 2 + "px")
}
goog.object.forEach(container.components, function(component) {
if(component.getWidget && component.getWidget().table) {
goog.style.setHeight(component.getWidget().table.getElement(), oldHeight - 24 + "px")
}
}, this)
}
}else {
container.showErrorFailedAQSResponse(result)
}
}
})
};
mf.commands.ReplaceContainerCommand.prototype._modifyContainerLayout = function(contLayout, newName, index, numOfContainers) {
contLayout.elName = newName;
contLayout.height = contLayout.height / numOfContainers;
if(!!index) {
contLayout.top = contLayout.top + contLayout.height * index
}else {
contLayout.bottom = contLayout.bottom / numOfContainers
}
};
mf.commands.ReplaceContainerCommand.prototype._disposeMultipleContainers = function(containerNames) {
if(containerNames) {
for(var i = 0;i < containerNames.length;i++) {
var container = mf.Utils.getContainerByName(containerNames[i]);
if(container && !container.isDisposed()) {
this._destroyContainer(container)
}
}
}
};
mf.commands.ReplaceContainerCommand.prototype._getNamesOfContainersToReplace = function(object, path) {
var replaceSingleToTwo = mf.Utils.getPathValue(path, object);
if(replaceSingleToTwo && !goog.array.isEmpty(replaceSingleToTwo)) {
var containerName = replaceSingleToTwo.split(",");
return containerName
}
return null
};
mf.commands.ReplaceContainerCommand.prototype._destroyContainer = function(container) {
var dashBoard = mf.core.getInstance().getPage().getDashBoard();
dashBoard.removeChild(container, true);
container.dispose();
container = null
};
goog.provide("mf.commands.OpenPageCommand");
goog.require("mf.commands.Command");
mf.commands.OpenPageCommand = function(commandInfo, historyHelper) {
mf.commands.Command.call(this, commandInfo);
this.commandType = "openPage";
this._HistoryHelper = historyHelper
};
goog.inherits(mf.commands.OpenPageCommand, mf.commands.Command);
mf.commands.OpenPageCommand.constants = {TAB_NAME:"tabName", ITEM_NAME:"itemName"};
mf.commands.OpenPageCommand.prototype.execute = function(eventElement) {
mf.commands.OpenPageCommand.superClass_.execute.apply(this, arguments);
if(eventElement.getRole && eventElement.getRole() == "filterbar") {
this.targetId = eventElement.getValue()
}
var selectedMemberId = this.getMemberId(eventElement);
if(selectedMemberId) {
this.saveContainerTitleToPage(eventElement, "ALL", null)
}else {
mf.core.getInstance().getDataStorage().removeData("containers")
}
var table = mf.Utils.getParentByRole(eventElement, "table");
if(table) {
this.saveContainerTitleToPage(eventElement, "ALL", table.model.tblNameField)
}else {
if(eventElement._field_name) {
this.saveContainerTitleToPage(eventElement, "ALL", false)
}
}
var pageOptions = {};
var page = mf.Utils.getCore().getPage();
var textFromElement = "";
if(goog.isDefAndNotNull(eventElement.textForTitlebar)) {
textFromElement = eventElement.textForTitlebar
}
pageOptions["titleBarValue"] = page.getTitleFromDataStorage() || textFromElement;
if(eventElement.leftClickInfo && eventElement.leftClickInfo.group_by) {
goog.object.set(pageOptions, "group_by", eventElement.leftClickInfo.group_by)
}
this._HistoryHelper.preparePageOptions(this.targetId, pageOptions);
var drillDownFilters = this.getDrillDownFilters(eventElement);
if(!drillDownFilters.isEmpty()) {
this._HistoryHelper.preparePageFilter([drillDownFilters.filter_list]);
mf.core.getInstance().getFilterManager().addPageFilter(drillDownFilters, "page")
}else {
this._HistoryHelper.preparePageFilter([{}])
}
if(this._commandInfo.loadtab) {
this._prepareDataForTabsInUrl(this._commandInfo.loadtab)
}
this._HistoryHelper.updateURL();
mf.core.getInstance().openPage(this.targetId, pageOptions, drillDownFilters, true)
};
mf.commands.OpenPageCommand.prototype._prepareDataForTabsInUrl = function(tabsData) {
var currentPageOptions = this._HistoryHelper.getPageOptions();
for(var i = 0;i < tabsData.length;i++) {
currentPageOptions[tabsData[i][mf.commands.OpenPageCommand.constants.TAB_NAME]] = tabsData[i][mf.commands.OpenPageCommand.constants.ITEM_NAME]
}
mf.core.getInstance().getHistoryHelper().preparePageOptions(this.targetId, currentPageOptions)
};
goog.provide("mf.commands.UpdatePieCommand");
goog.require("mf.commands.Command");
goog.require("mf.ChainFilter");
mf.commands.UpdatePieCommand = function(commandInfo, aqsProxy) {
mf.commands.Command.call(this, commandInfo);
this.commandType = "updatePie";
this._AQSProxy = aqsProxy
};
goog.inherits(mf.commands.UpdatePieCommand, mf.commands.Command);
mf.commands.UpdatePieCommand.prototype.execute = function(eventElement, slice_data, group_by) {
var component = this.getComponentByName(eventElement, this.targetId);
if(!component) {
throw new Error("Pie (" + this.targetId + ") was not found");
}
var filters = null;
if(goog.isDefAndNotNull(slice_data) && slice_data.filter_field !== null) {
filters = new mf.ChainFilter(slice_data.filter_field)
}
var extra_options = {group_by:group_by};
component.update(filters, extra_options);
mf.core.getInstance().getHistoryHelper().modifyFlagIsActionOnPage()
};
goog.provide("mf.commands.CommandFactory");
goog.require("mf.GUIFactory");
goog.require("mf.HistoryHelper");
goog.require("mf.model.HelpDescrProxy");
goog.require("mf.commands.OpenPageCommand");
goog.require("mf.commands.OpenPopupCommand");
goog.require("mf.commands.OpenBreakDownPopup");
goog.require("mf.commands.ShowHelpCommand");
goog.require("mf.commands.UpdateContainerCommand");
goog.require("mf.commands.ExportContainerCommand");
goog.require("mf.commands.ClipboardContainerCommand");
goog.require("mf.commands.UpdateComponentCommand");
goog.require("mf.commands.UpdatePieCommand");
goog.require("mf.commands.ReplaceContainerCommand");
goog.require("mf.commands.ReplaceComponentCommand");
goog.require("mf.commands.OpenUrlCommand");
goog.require("mf.commands.UpdatePageCommand");
goog.require("mf.commands.UpdateOrReplaceContainerCommand");
goog.require("mf.commands.UserActionCommand");
goog.require("mf.commands.OpenTabsPopupCommand");
mf.commands.Commands = {OPEN_POPUP:"openPopup", OPEN_BREAK_DOWN_POPUP:"openBreakDownPopup", OPEN_PAGE:"openPage", UPDATE_CONTAINER:"updateContainer", EXPORT_CONTAINER:"exportContainer", EXPORT_WHOLE_CONTAINER:"exportAllContainer", CLIPBOARD_CONTAINER:"clipboardContainer", SHOW_HELP:"showHelp", OPEN_CONTEXT_MENU:"openContextMenu", REPLACE_CONTAINER:"replaceContainer", REPLACE_COMPONENT:"replaceComponent", UPDATE_OR_REPLACE_CONTAINER:"updateOrReplaceContainer", UPDATE_COMPONENT:"updateComponent", UPDATE_PIE:"updatePie",
CHANGE_CONTROL_STATE:"changeControlState", EXECUTE_METHOD:"executeMethod", OPEN_URL:"openUrl", UPDATE_PAGE:"updatePage", USER_ACTION:"userAction", OPEN_TABS_POPUP:"openTabsPopup"};
mf.commands.CommandFactory = function() {
};
mf.commands.CommandFactory.prototype._HistoryHelper = null;
mf.commands.CommandFactory.prototype._GUIFactory = null;
mf.commands.CommandFactory.prototype._HelpDescrProxy = null;
mf.commands.CommandFactory.prototype._AQSProxy = null;
mf.commands.CommandFactory.prototype.init = function() {
};
mf.commands.CommandFactory.prototype.getCommand = function(commandInfo) {
var commandName = commandInfo.type;
if(goog.isDefAndNotNull(commandInfo.user_action)) {
commandName = mf.commands.Commands.USER_ACTION
}
var returnObject = null;
switch(commandName) {
case mf.commands.Commands.OPEN_POPUP:
returnObject = new mf.commands.OpenPopupCommand(commandInfo, this.getGUIFactory());
break;
case mf.commands.Commands.OPEN_TABS_POPUP:
returnObject = new mf.commands.OpenTabsPopupCommand(commandInfo, this.getGUIFactory());
break;
case mf.commands.Commands.OPEN_BREAK_DOWN_POPUP:
returnObject = new mf.commands.OpenBreakDownPopup(commandInfo, this.getGUIFactory());
break;
case mf.commands.Commands.OPEN_PAGE:
returnObject = new mf.commands.OpenPageCommand(commandInfo, this.getHistoryHelper());
break;
case mf.commands.Commands.UPDATE_CONTAINER:
returnObject = new mf.commands.UpdateContainerCommand(commandInfo, this.getHistoryHelper(), this.getGUIFactory());
break;
case mf.commands.Commands.EXPORT_CONTAINER:
returnObject = new mf.commands.ExportContainerCommand(commandInfo, this.getGUIFactory());
break;
case mf.commands.Commands.EXPORT_WHOLE_CONTAINER:
returnObject = new mf.commands.ExportContainerCommand(commandInfo, this.getGUIFactory(), null, true);
break;
case mf.commands.Commands.CLIPBOARD_CONTAINER:
returnObject = new mf.commands.ClipboardContainerCommand(commandInfo, this.getGUIFactory());
break;
case mf.commands.Commands.SHOW_HELP:
returnObject = new mf.commands.ShowHelpCommand(commandInfo, this.getHelpDescrProxy(), this.getGUIFactory());
break;
case mf.commands.Commands.UPDATE_COMPONENT:
returnObject = new mf.commands.UpdateComponentCommand(commandInfo, this.getAQSProxy());
break;
case mf.commands.Commands.UPDATE_PIE:
returnObject = new mf.commands.UpdatePieCommand(commandInfo, this.getAQSProxy());
break;
case mf.commands.Commands.REPLACE_CONTAINER:
returnObject = new mf.commands.ReplaceContainerCommand(commandInfo, this.getGUIFactory(), this.getAQSProxy());
break;
case mf.commands.Commands.REPLACE_COMPONENT:
returnObject = new mf.commands.ReplaceComponentCommand(commandInfo, this.getGUIFactory(), this.getAQSProxy());
break;
case mf.commands.Commands.UPDATE_OR_REPLACE_CONTAINER:
returnObject = new mf.commands.UpdateOrReplaceContainerCommand(commandInfo, this.getGUIFactory(), this.getAQSProxy());
break;
case mf.commands.Commands.OPEN_URL:
returnObject = new mf.commands.OpenUrlCommand(commandInfo);
break;
case mf.commands.Commands.UPDATE_PAGE:
returnObject = new mf.commands.UpdatePageCommand(commandInfo);
break;
case mf.commands.Commands.USER_ACTION:
returnObject = new mf.commands.UserActionCommand(commandInfo);
break;
default:
alert('Unknown command "' + commandName + '".');
break
}
return returnObject
};
mf.commands.CommandFactory.prototype.getAQSCommand = function(commandInfo) {
var newCommandInfo = commandInfo;
newCommandInfo.targetID = commandInfo.targetID || commandInfo.target_id;
if(commandInfo.trendable || commandInfo.distributable && commandInfo.distributable.ability) {
if(commandInfo.type && commandInfo.type == mf.commands.OpenTabsPopupCommand.constants.GO_TO_COMMAND) {
newCommandInfo["go_to_command"] = true
}
newCommandInfo["type"] = mf.commands.Commands.OPEN_TABS_POPUP
}else {
newCommandInfo.type = commandInfo.event_type;
if(!goog.isDefAndNotNull(newCommandInfo.type) || goog.string.isEmpty(newCommandInfo.type)) {
return null
}
if(commandInfo.use_datasrc) {
newCommandInfo["use_datasrc"] = commandInfo.use_datasrc
}
if(commandInfo.source_id) {
newCommandInfo["sourceID"] = commandInfo.source_id
}
if(commandInfo.group_by) {
newCommandInfo["group_by"] = commandInfo.group_by
}
}
return this.getCommand(newCommandInfo)
};
mf.commands.CommandFactory.prototype.getCustomCommand = function(commandType, targetID) {
var commandInfo = {"type":commandType, "targetID":targetID};
return this.getCommand(commandInfo)
};
mf.commands.CommandFactory.prototype.getHistoryHelper = function() {
if(!this._HistoryHelper) {
this._HistoryHelper = mf.core.getInstance().getHistoryHelper()
}
return this._HistoryHelper
};
mf.commands.CommandFactory.prototype.getGUIFactory = function() {
if(!this._GUIFactory) {
this._GUIFactory = mf.core.getInstance().getGUIFactory()
}
return this._GUIFactory
};
mf.commands.CommandFactory.prototype.getHelpDescrProxy = function() {
if(!this._HelpDescrProxy) {
this._HelpDescrProxy = mf.core.getInstance().getHelpDescrProxy()
}
return this._HelpDescrProxy
};
mf.commands.CommandFactory.prototype.getAQSProxy = function() {
if(!this._AQSProxy) {
this._AQSProxy = mf.core.getInstance().getAQSProxy()
}
return this._AQSProxy
};
goog.provide("mf.core");
goog.require("mf.Utils");
goog.require("mf.constants");
goog.require("mf.model.HelpDescrProxy");
goog.require("mf.model.PageDescrProxy");
goog.require("mf.model.AQSProxy");
goog.require("mf.GUIFactory");
goog.require("mf.HelpManager");
goog.require("goog.events.EventType");
goog.require("goog.History");
goog.require("mf.HistoryHelper");
goog.require("mf.commands.CommandFactory");
goog.require("mf.DataTypeConverter");
goog.require("mf.DataStorage");
goog.require("mf.FilterManager");
goog.require("mf.UserActionManager");
goog.require("mf.HighlightManager");
goog.require("goog.async.Delay");
goog.require("mf.ChainFilter");
goog.require("mf.FilterStorage");
mf.core = function(options) {
goog.ui.Component.call(this);
this.options = {};
goog.mixin(this.options, mf.core.defaults);
goog.mixin(this.options, options);
this._PageDescrProxy = null;
this._HelpDescrProxy = null;
this._AQSProxy = null;
this._GUIFactory = null;
this._HistoryHelper = null;
this._GUIFactoryClass = this.options["guiFactoryClass"];
this._CommandFactory = null;
this._page = null;
this._helpManager = null;
this._filterManager = null;
this._userActionManager = null;
this.pageDescrJSON = pageDescrJSON;
this.helpDescrJSON = monHelpJSON;
this._DataStorage = null;
this._HighlightManager = null
};
goog.inherits(mf.core, goog.ui.Component);
mf.core.getInstance = function(options) {
return mf.core.instance_ || (mf.core.instance_ = new mf.core(options))
};
mf.core.defaults = {"guiFactoryClass":mf.GUIFactory, "disableCharts":false, "usedComponents":{}, "pageOptions":{"dashBoardId":"displayArea", "leftMenuId":"sidenavcontainer", "titleId":"b_hostname", "refresherId":"refresh_bar"}};
mf.core.prototype._hooks = {openPage:null};
mf.core.prototype.run = function() {
this._initHistoryHelper();
$.blockUI.defaults.css.border = "1px solid #BCCDE1";
$.blockUI.defaults.css.width = "25%";
$.blockUI.defaults.css.backgroundColor = "#EFF3F5";
$.blockUI.defaults.overlayCSS.cursor = mf.constants.cursorStyle.DEFAULT;
$.blockUI.defaults.overlayCSS.backgroundColor = "#ccc";
$.blockUI.defaults.overlayCSS.opacity = "0.0";
$.blockUI.defaults.fadeIn = 0;
$.blockUI.defaults.fadeOut = 0;
$.blockUI.defaults.bindEvents = false;
this._PageDescrProxy = new mf.model.PageDescrProxy(this.pageDescrJSON);
this._HelpDescrProxy = new mf.model.HelpDescrProxy(this.helpDescrJSON);
this.start()
};
mf.core.prototype.start = function() {
this._initAQSProxy();
this._initCommandFactory();
this._initGUIFactory();
this._initDataStorage();
this._initHighlightManager();
this._initHelpManager(this.getHelpDescrProxy());
this._registrBasenameMapping();
this._page = this._GUIFactory.createPage(this.options["pageOptions"]);
this._page.addHooks(this._hooks);
this._page.setParent(this);
this._initFilterManager();
this._initUserActionManager();
this._HistoryHelper.init();
this.getHandler().listen(window, goog.events.EventType.UNLOAD, function e() {
this.dispose()
}, false, this)
};
mf.core.prototype.disposeInternal = function() {
this._page.dispose();
this._page = null
};
mf.core.prototype.addHook = function(name, hookFunction) {
this._hooks[name] = hookFunction
};
mf.core.prototype._initGUIFactory = function() {
this._GUIFactory = mf.GUIFactory.getInstance();
this._GUIFactory.init(this.options["usedComponents"])
};
mf.core.prototype._initHistoryHelper = function() {
this._HistoryHelper = new mf.HistoryHelper(this, this.openPage)
};
mf.core.prototype._initAQSProxy = function() {
this._AQSProxy = new mf.model.AQSProxy(AQS)
};
mf.core.prototype._initCommandFactory = function() {
this._CommandFactory = new mf.commands.CommandFactory
};
mf.core.prototype._initDataStorage = function() {
this._DataStorage = new mf.DataStorage
};
mf.core.prototype._initHighlightManager = function() {
this._HighlightManager = new mf.HighlightManager(this._DataStorage)
};
mf.core.prototype._initFilterManager = function() {
this._filterManager = new mf.FilterManager
};
mf.core.prototype._initUserActionManager = function() {
this._userActionManager = new mf.UserActionManager
};
mf.core.prototype._initHelpManager = function(helpProxy) {
this._helpManager = new mf.HelpManager(helpProxy)
};
mf.core.prototype.getHelpManager = function() {
return this._helpManager
};
mf.core.prototype.getFilterManager = function() {
return this._filterManager
};
mf.core.prototype.getUserActionManager = function() {
return this._userActionManager
};
mf.core.prototype.getGUIFactory = function() {
return this._GUIFactory
};
mf.core.prototype.getHistoryHelper = function() {
return this._HistoryHelper
};
mf.core.prototype.getCommandFactory = function() {
return this._CommandFactory
};
mf.core.prototype.getAQSProxy = function() {
return this._AQSProxy
};
mf.core.prototype.getPageDescrProxy = function() {
return this._PageDescrProxy
};
mf.core.prototype.getHelpDescrProxy = function() {
return this._HelpDescrProxy
};
mf.core.prototype.getDataTypeConverter = function() {
return mf.DataTypeConverter
};
mf.core.prototype.getDataStorage = function() {
return this._DataStorage
};
mf.core.prototype.getHighlightManager = function() {
return this._HighlightManager
};
mf.core.prototype.loadExtraJS = function(fn, selfObj, var_args) {
var func = goog.bind.apply(null, arguments);
if(this.options["useExtraJSFile"]) {
if(this.getPage() && this.getPage().getDashBoard()) {
this.getPage().getDashBoard().block()
}
var extraFile = this.options["extraJSFileName"];
head.js(extraFile, goog.bind(function() {
if(this.getPage() && this.getPage().getDashBoard()) {
this.getPage().getDashBoard().unblock()
}
func()
}, this))
}else {
func()
}
};
mf.core.prototype.openPage = function(basename, pageOptions, filters, fromCommand, selfCalled) {
if(!selfCalled) {
if(basename != "nwpf" && basename != "") {
this.loadExtraJS(this.openPage, this, basename, pageOptions, filters, fromCommand, true);
return
}
}
var newFilters = new mf.ChainFilter;
if(filters instanceof mf.ChainFilter) {
newFilters = filters
}else {
if(goog.isArray(filters)) {
newFilters = new mf.ChainFilter;
if(!filters[0]) {
filters = [filters]
}
for(var i = 0;i < filters.length;i++) {
newFilters = mf.ChainFilter.concatChains(newFilters, new mf.ChainFilter(filters[i]))
}
}else {
mf.core.getInstance().getDataStorage().removeData("containers");
var filterObj;
for(var key in filters) {
filterObj = new mf.FilterStorage({"name":key, "value":filters[key], "operator":"equals"});
filterObj["isDrillDown"] = true;
newFilters.addFilter(filterObj)
}
}
}
this._page.update(basename, pageOptions, newFilters)
};
mf.core.prototype.getPage = function() {
return this._page
};
mf.core.prototype.getContainer = function(name) {
if(this._page) {
return this._page.getContainer(name)
}
return null
};
mf.core.prototype.getObject = function(role, name) {
if(role == "container") {
return this.getContainer(name)
}
return null
};
mf.core.prototype.faultLoadAjax = function(fileName, status, XMLHttpRequest) {
if(status !== "") {
alert("Ajax error when load " + fileName + " ! Status:" + status)
}
};
mf.core.prototype._registrBasenameMapping = function() {
var result = this._AQSProxy.registerBasenameMapping(this._PageDescrProxy.getBasenameMapping());
try {
if(!result.flag) {
alert("Error when UI register basename_mapping. Text of error:" + result.reason)
}
}catch(e) {
throw new Error("Error when process result from AQS.registerBasenameMapping()");
}
};
mf.core.prototype.refreshPage = function() {
if(this.getPage() && this.getPage().getDashBoard()) {
this.getPage().getDashBoard().refresh()
}
};
mf.core.prototype.blockPage = function() {
if(this.getPage() && this.getPage().getDashBoard()) {
this.getPage().getDashBoard().block({message:""})
}
};
mf.core.prototype.unblockPage = function() {
if(this.getPage() && this.getPage().getDashBoard()) {
this.getPage().getDashBoard().unblock()
}
};
goog.exportProperty(mf.core.prototype, "getPageDescrProxy", mf.core.prototype.getPageDescrProxy);
goog.exportProperty(mf.core.prototype, "getAQSProxy", mf.core.prototype.getAQSProxy);
goog.exportProperty(mf.core.prototype, "getCommandFactory", mf.core.prototype.getCommandFactory);
