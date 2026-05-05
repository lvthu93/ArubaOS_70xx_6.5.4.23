var DataManager  = {
XML_URL_STATIC: '/screens/wmsi/gc_static_cfg.xml',
XML_URL_CONFIG: '/screens/cmnutil/gc_config.xml',
XML_URL_DATA: '/screens/cmnutil/gc_data.xml',
xmlDocuments: [],
load : function(options) {
var xml_file = 0;
var settings = {
xmlUrl: null,
searchOptions: null,
ajaxOptions : {
type     : 'GET',
dataType : 'xml',
async: false,
error: ajaxError,
success  : ajaxSuccess
}
};
settings = jQuery.extend(settings, options);
if (!settings.xmlUrl) return false;
settings.ajaxOptions.url = settings.xmlUrl;
$.ajax(settings.ajaxOptions);
function ajaxSuccess (xml, status) {
if (status == 'success') {
xml_file = xml;
} else {
ajaxError(null, status);
}
};
function ajaxError  (XMLReqObj, status) {
alert ('Sorry !  Ajax error ! \n Status:' + status);
}
return xml_file;
},
init: function() {
if (previewMode) {
this.XML_URL_CONFIG+='?preview=1';
this.XML_URL_DATA+='?mode=preview';
}
DataManager.Guest = new DataManager.GuestClass();
DataManager.Field = new DataManager.FieldClass();
DataManager.Panel = new DataManager.PanelClass();
DataManager.Header = new DataManager.HeaderClass();
DataManager.Print = new DataManager.PrintClass();
this.updateAllData();
},
updateAllData: function() {
this.Guest.updateData();
this.Field.updateData();
this.Panel.updateData(false);
this.Header.updateData(false);
this.Print.updateData(false);
},
receiveXML: function(xmlFileName, checkNew) {
if (checkNew || this.xmlDocuments[xmlFileName] == null) {
this.xmlDocuments[xmlFileName] = DataManager.load({xmlUrl: xmlFileName});
}
return this.xmlDocuments[xmlFileName];
}
};
DataManager.component = function() {
this.xmlInfo = {};
this.data = [];
}
DataManager.component.prototype.updateData = function(checkNew) {
this.data = [];
if (typeof(checkNew) == 'undefined') checkNew = true;
for (var i = 0 ; i < this.xmlInfo.length; i++) {
this.data = this.xmlNodeToArray(DataManager.receiveXML(this.xmlInfo[i]['file'], checkNew), this.xmlInfo[i]['parseString']);
}
return this.getData();
}
DataManager.component.prototype.xmlNodeToArray = function(xmlDocument, parseString, idNodeName) {
var idNodeName = (idNodeName) ? idNodeName : 'id';
var nodes =  $(parseString, xmlDocument);
for(var i = 0; i < nodes.length; i++) {
var idNode = $(idNodeName, nodes[i]).text();
idNode  = (idNode) ? idNode : this.data.length;
var properties = this.data[idNode];
properties = (properties) ? properties : [];
for (var j = 0; j < nodes[i].childNodes.length; j++) {
var field = nodes[i].childNodes[j];
if (field.nodeType == 1) {
if (field.childNodes.length > 1) {
properties[field.tagName] = this.xmlListToArray(field);
} else {
properties[field.tagName] = $.trim($(field).text());
}
}
}
this.data[idNode] = properties;
}
return this.data;
};
DataManager.component.prototype.xmlListToArray = function (xmlList) {
var list = [];
for (var i = 0; i < xmlList.childNodes.length; i++ ) {
if (xmlList.childNodes[i].nodeType == 1) {
list.push($(xmlList.childNodes[i]).text());
}
}
return list;
};
DataManager.component.prototype.getData = function() {
return this.data;
};
DataManager.GuestClass = function (){
this.xmlInfo = [
{
file: DataManager.XML_URL_DATA,
parseString: 'GuestConnect guests row'
}
];
this.totalGuest = null;
this.startGuest = null;
this.errorReason = function (respond) {
if (respond.toLowerCase() == 'not logged on') {
window.location.reload();
}
}
}
DataManager.GuestClass.prototype = new DataManager.component();
DataManager.GuestClass.prototype.updateData = function(param) {
this.xmlInfo[0].file =  DataManager.XML_URL_DATA;
if (previewMode) var urlDivider = "&";
else var urlDivider = "?";
param ? this.xmlInfo[0].file += urlDivider + 'start='+param : this.xmlInfo[0].file = DataManager.XML_URL_DATA;
this.constructor.prototype.updateData.call(this);
var node = ($('GuestConnect datasrc total_guest',DataManager.receiveXML(this.xmlInfo[0].file, false)));
this.errorReason($('aruba reason',DataManager.receiveXML(this.xmlInfo[0].file, false)).text());
this.totalGuest = node.text();
this.startGuest = node.attr("ix");
}
DataManager.FieldClass = function() {
this.xmlInfo = [
{
file        : DataManager.XML_URL_CONFIG,
parseString : 'GuestConnectConfig fields guestFields field'
},
{
file        : DataManager.XML_URL_STATIC,
parseString : 'staticUI guestFields field'
}
];
}
DataManager.FieldClass.prototype = new DataManager.component();
DataManager.PanelClass = function() {
this.xmlInfo = [
{
file: DataManager.XML_URL_CONFIG,
parseString: 'GuestConnectConfig fields panels panel'
},
{
file: DataManager.XML_URL_STATIC,
parseString: 'staticUI panels panel'
}
];
}
DataManager.PanelClass.prototype = new DataManager.component();
DataManager.HeaderClass = function() {
this.xmlInfo = [
{
file        : DataManager.XML_URL_CONFIG,
parseString : 'GuestConnectConfig pagedesign'
}
];
}
DataManager.HeaderClass.prototype = new DataManager.component();
DataManager.PrintClass = function() {
this.xmlInfo = [
{
file        : DataManager.XML_URL_CONFIG,
parseString : 'GuestConnectConfig guestpass'
}
];
}
DataManager.PrintClass.prototype = new DataManager.component();
