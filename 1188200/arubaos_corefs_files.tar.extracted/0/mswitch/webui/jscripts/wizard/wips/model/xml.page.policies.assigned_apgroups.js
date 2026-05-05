
WIPS.Model.PoliciesApGroupsProxy = function(callbackSuccess, callbackError, options) {
}
WIPS.Model.PoliciesApGroupsProxy.defaults = {
url      : WIPS.Globals.xml_path + 'assigned_approups.xml'
};
extend(WIPS.Model.PoliciesApGroupsProxy, WIPS.Model.BasicProxy);
$.extend(WIPS.Model.PoliciesApGroupsProxy   .prototype, {
getData: function() {
return this._data;
},
getAPsForPolicy: function(policy) {
var list = [];
var cmd = "show references ids profile " + "'" + policy + "'";
var xml_file = WebUtil.execXml(WebUtil.execCommandContextXml+"?"+cmd);
if(WebUtil.isError(xml_file)) return list;
this._data = xml_file;
this.json_data = this.xmlTojson($("re", this._data), true);
var src = this.json_data;
for (var i in src.t) {
var node = src.t[i];
var pname = node.tn.split('"')[1];
if (pname != policy)
continue;
list = [];
if(node.r == null)
return list;
$.each(node.r, function(i, el) {
var line = WebUtil.decodeUiValue(el.c[0].text).split('"');
if (line.length > 1 && $.trim(line[0])!= "ap-name")
line = [line[1]];
else
line.length = 0;
if (line.length > 0)
list.push(line);
})
}
return list;
}
})
