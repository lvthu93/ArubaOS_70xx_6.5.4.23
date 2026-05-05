
WIPS.Model.RogueListProxy = function(callbackSuccess, callbackError, options) {
var settings = $.extend({}, WIPS.Model.RogueListProxy.defaults, options);
}
WIPS.Model.RogueListProxy.defaults = {
url      : WIPS.Globals.xml_path + 'wips_rules_list.xml'
,enableurl: WIPS.Globals.xml_path + 'rules_enable_list.xml'
};
extend(WIPS.Model.RogueListProxy, WIPS.Model.BasicProxy);
$.extend(WIPS.Model.RogueListProxy.prototype, {
getData: function() {
return this._data;
},
getList: function() {
var list = [];
var toSelect =  [ '0' ];
var cmd = "show ids ap-classification-rule";
var xml_file = WebUtil.execXml(WebUtil.execCommandContextXml+"?"+cmd);
var enList = $.fn.ParseXmlFile(xml_file,{
toSelect : toSelect,
include_first_field: false
});
if(enList.length > 0) {
var cmds = new Array();
for (var i in enList) {
cmds[cmds.length] = "show ids ap-classification-rule " + "'" + enList[i] + "'";
}
var r = WmsHelper.doCli(cmds, true);
for(var i = 0; i < r.length; i++) {
if(r[i] && r[i].status == "ok") {
var ts = WmsHelper.parseCliTable(r[i].result);
if(ts[0] && ts[0].rows) {
var rowData = ts[0].rows;
var ruleName = ts[0].name.split('"')[1];
var ruleAPsN = {
most: '',
least: ''
};
var ruleSgnl = {
min: '',
max: ''
};
var ruleSSID = {
match: false,
list: []
};
var ruleClsf = '';
var ruleConf = 0;
var discoveredAps;
for (var j = 1; j < rowData.length; j++) {
var lpar = rowData[j][0];
var lval = rowData[j][1];
if      (lpar == 'SSID') {
ruleSSID.list.push(lval);
} else if (lpar == 'Match SSIDs') {
ruleSSID.match = (lval == 'true');
} else if (lpar == 'Min SNR value') {
ruleSgnl.min = lval;
} else if (lpar == 'Max SNR value') {
ruleSgnl.max = lval;
} else if (lpar == 'Discovered APs count') {
discoveredAps = lval;
} else if (lpar == 'Check for Min Discovered APs') {
if(lval == "true") {
ruleAPsN.least = discoveredAps;
} else {
ruleAPsN.most = discoveredAps;
}
} else if (lpar == 'Classify To AP Type') {
ruleClsf = lval;
} else if (lpar == 'Confidence level increase') {
ruleConf = parseInt(lval);
}
}
list.push([ruleName, ruleAPsN, ruleSgnl, ruleSSID, ruleClsf, ruleConf, false]);
}
}
}
}
var toSelect =  [ '1' ];
var cmd = "show ids ap-rule-matching";
var xml_file = WebUtil.execXml(WebUtil.execCommandContextXml+"?"+cmd);
var enList = $.fn.ParseXmlFile(xml_file,{
toSelect : toSelect,
include_first_field: false
});
for (var i in enList)
for (var j in list)
if (list[j][0] == enList[i]) {
list[j][6] = true;
break;
}
return list;
}
})
