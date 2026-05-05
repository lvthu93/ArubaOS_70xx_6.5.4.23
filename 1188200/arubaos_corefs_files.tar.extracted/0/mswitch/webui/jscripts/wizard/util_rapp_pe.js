;utilRappPE = (function() {
var flagInitStorage =  {
rapp: [],
wired_lans: []
};
var flagResetStorage = {
rapp: [],
wired_lans: []
};
return {
showPage: function (num, panelName) {
var panelName = panelName || 'rapp';
var $mainPanel = $(SetupWizard.getMainPanel());
if ($mainPanel.find('.step').length == 0) {
$mainPanel.empty();
this.moveTemplates(true, panelName);
}
$mainPanel.find('.step').hide();
$mainPanel.find('.wizard-datatable').hide();
var openNotFirst = flagInitStorage[panelName][num];
if (!openNotFirst) {
flagInitStorage[panelName][num] = true;
flagResetStorage[panelName][num] = true;
}
SetupWizard.setMainHeader();
if(num != 9)
$('.c-header', $mainPanel).find('.step' + num).html(SetupWizard.getHeader());
if (!openNotFirst || this.isReset(num, panelName)) {
$mainPanel.find('.groupname').text(SetupWizard.currentGroup);
$mainPanel.find('.rap_grpdiv').text(SetupWizard.currentGroup).addClass('blue');
}
$mainPanel.find('.step'+num).show();
return openNotFirst;
},
isReset: function (num, panelName) {
var panelName = panelName || 'rapp';
var result;
if (flagInitStorage[panelName][num]) {
result = flagResetStorage[panelName][num] ? false : true;
} else {
result = false;
}
return result;
},
moveTemplates: function(inMainPanel, panelName) {
var $templates = $('#steps_template_'+ panelName);
if (inMainPanel) {
$templates.children().appendTo($(SetupWizard.getMainPanel()));
} else {
$(SetupWizard.getMainPanel()).children().appendTo($templates);
}
},
moveTemplatesInStorage: function(panelName) {
this.moveTemplates(false, panelName);
},
enableReset: function (panelName) {
flagResetStorage[panelName] = [];
if (panelName) {
flagResetStorage[panelName] = [];
} else {
for (node in flagResetStorage) {
flagResetStorage[node] = [];
}
}
},
initDialogButtons: function ($dialog, handlerOk, handlerCancel) {
$ok = $dialog.find(".buttonOK")
$ok.button({});
if (handlerOk) $ok[0].button.addHandler('ok','active', handlerOk);
$cancel = $dialog.find(".buttonCancel");
$cancel.button({});
if (handlerCancel) $cancel[0].button.addHandler('cancel','active', handlerCancel);
},
clearAllRows: function (tag, node) {
while (SetupWizard.getRowDataValue(0,tag, node)) {
SetupWizard.removeRowData(0, tag, node);
}
},
getDataRows: function (tag, node) {
var result = [];
if (node != null) {
var np = [];
var i = 0;
while (np = SetupWizard.getRowData(i++, tag, node)) {
var nvp = SDModel.getRowDataValueNode(np);
result.push(nvp);
}
}
return result;
},
cloneWiredLan: function (cloneObjFrom, cloneObjTo) {
var prefix = 'Copy_of_';
var sourceWiredLanName = SetupWizard.getDataValue('wiredlan_name',cloneObjFrom);
var clonedWiredLanName = prefix + sourceWiredLanName;
SetupWizard.setDataValue('wiredlan_name', clonedWiredLanName, cloneObjTo, true);
var targetWiredLanNode = this.cloneRow('wiredlans', WLModel.getWiredlanNode(sourceWiredLanName));
SetupWizard.setDataValue('wiredid', clonedWiredLanName, targetWiredLanNode, true);
var targetSelectedPorts = WLModel.getSelectedPorts(clonedWiredLanName);
var clonedPortCfgIds = [];
var clonedBasicCfgIds = [];
for (var i=0; i< targetSelectedPorts.length; i++) {
var curPortCfgId = targetSelectedPorts[i].portcfgid;
var curBasicCfgId = targetSelectedPorts[i].basiccfgid;
if (curPortCfgId) clonedPortCfgIds = this.cloneCfgId (curPortCfgId, clonedPortCfgIds, 'portcfgid', 'portcfgs', WLModel.getPortcfgNode(curPortCfgId), targetWiredLanNode, prefix);
if (curBasicCfgId) clonedBasicCfgIds = this.cloneCfgId (curBasicCfgId, clonedBasicCfgIds, 'basiccfgid', 'basiccfgs', WLModel.getBasiccfgNode(curBasicCfgId), targetWiredLanNode, prefix);
}
},
cloneCfgId: function (currentId, alreadyCloned, tag, cloneRowName, node, targetWiredLanNode, prefix) {
if ($.inArray(currentId, alreadyCloned) == -1) {
alreadyCloned.push(currentId);
var newCfgId = prefix + currentId;
var cfgIdToClone = this.cloneRow(cloneRowName, node);
SetupWizard.setDataValue(tag, newCfgId, cfgIdToClone, true);
this.setParamByValue('selectedports', tag, currentId.toString(), newCfgId, targetWiredLanNode);
}
return alreadyCloned;
},
cloneRow: function (targetNodeName, sourceNode) {
var targetNode = sourceNode.cloneNode(true);
SetupWizard.addRowNode(targetNodeName, targetNode);
return targetNode;
},
setParamByValue: function (tag, param, equal, value, node) {
var np = [];
var i = 0;
while (np = SetupWizard.getRowData(i++, tag, node)) {
var nvp = SDModel.getRowDataValueNode(np);
if (nvp[param] == equal) {
nvp[param] = value;
SetupWizard.setRowDataValue(i-1, tag, nvp, node, true);
}
}
},
clearDialogValues: function ($dialog, type) {
type = type || 'text';
$dialog.find('input:'+type).val("");
},
ip2Num: function (ipval) {
var parts = ipval.split('.');
parts[0] *= 16777216;
parts[1] *= 65536;
parts[2] *= 256;
return parts[0] + parts[1] + parts[2] + parts[3];
},
isStepActive: function() {
var nvp = null;
var i=0;
var isShow = false;
var elt = SetupWizard.getDataNode("rap_list");
while(nvp=SetupWizard.getRowDataValue(i++, "raps", elt)) {
if (nvp["groupname"]==SetupWizard.currentGroup) {
isShow = nvp['prov_now'];
break;
}
}
return isShow == 'true' ? true : false;
},
getAddressInMacFormat: function (strAddr) {
var macAddrRegex1 = /^[0-9A-Fa-f]{1,2}:[0-9A-Fa-f]{1,2}:[0-9A-Fa-f]{1,2}:[0-9A-Fa-f]{1,2}:[0-9A-Fa-f]{1,2}:[0-9A-Fa-f]{1,2}$/;
var macAddrRegex2 = /^[0-9A-Fa-f]{1,2},[0-9A-Fa-f]{1,2},[0-9A-Fa-f]{1,2},[0-9A-Fa-f]{1,2},[0-9A-Fa-f]{1,2},[0-9A-Fa-f]{1,2}$/;
var macAddrRegex3 = /^[0-9A-Fa-f]{1,2}-[0-9A-Fa-f]{1,2}-[0-9A-Fa-f]{1,2}-[0-9A-Fa-f]{1,2}-[0-9A-Fa-f]{1,2}-[0-9A-Fa-f]{1,2}$/;
var macAddrRegex4 = /^[0-9A-Fa-f]{1,2}[0-9A-Fa-f]{1,2}[0-9A-Fa-f]{1,2}[0-9A-Fa-f]{1,2}[0-9A-Fa-f]{1,2}[0-9A-Fa-f]{1,2}$/;
if (strAddr.length == 17 && strAddr.match(macAddrRegex1)) {
} else if (strAddr.length == 17 && strAddr.match(macAddrRegex2)) {
strAddr = strAddr.replace(/,/g,":");
} else if (strAddr.length == 17 && strAddr.match(macAddrRegex3)) {
strAddr = strAddr.replace(/-/g,":");
} else if (strAddr.length == 12 && strAddr.match(macAddrRegex4)) {
strAddr = strAddr.slice(0,2) + ":" + strAddr.slice(2,4) + ":" + strAddr.slice(4,6) + ":" + strAddr.slice(6,8) + ":" +
strAddr.slice(8,10) + ":" + strAddr.slice(10,12);
} else {
return null;
}
strAddr = strAddr.replace(/A/g,"a");
strAddr = strAddr.replace(/B/g,"b");
strAddr = strAddr.replace(/C/g,"c");
strAddr = strAddr.replace(/D/g,"d");
strAddr = strAddr.replace(/E/g,"e");
strAddr = strAddr.replace(/F/g,"f");
return strAddr;
},
importCallback: function() {
var rapsListTable = $('#rapsList');
var dataRapsList = rapsListTable.tablePlugin('getAllData');
if (dataRapsList) {
var dataCSV = [];
var self = this;
var isValid = true;
var errorMessage = '';
var importSteps = [
function() {
var $result = $('#import_result').contents().find('xml');
if ($result[0]!= undefined) {
var textResult = $result[0].innerHTML;
dataCSV = self.csvParse(textResult);
} else {
isValid = false;
}
if (dataCSV.length == 0) {
isValid = false;
}
if (!isValid) {
errorMessage = 'The file is not correct or does not contain any data.';
}
},
function() {
for (var i = 0; i < dataCSV.length; i++) {
var originalMac = dataCSV[i][0];
dataCSV[i][0] = self.getAddressInMacFormat(dataCSV[i][0]);
if (dataCSV[i][0] == null) {
isValid = false;
errorMessage = originalMac + ' not correct.';
return;
}
}
},
function() {
dataCSV.sort();
for (var i=1; i < dataCSV.length; i++)
if(dataCSV[i-1][0]==dataCSV[i][0]) {
isValid = false;
errorMessage = "Duplicate entries with MAC Address " + dataCSV[i][0] + ' are found.';
return;
}
},
function() {
for (var i = 0; i < dataCSV.length; i++) {
for (var j = 0; j < dataRapsList.length; j++) {
if (dataRapsList[j][0] == dataCSV[i][0]) {
isValid = false;
errorMessage = "Mac Address " + dataCSV[i][0] + ' already entered.';
return;
}
}
}
}
];
for (var i = 0; i < importSteps.length; i++) {
importSteps[i]();
if (!isValid) {
break;
}
}
if (isValid)  {
$('#import').hide();
$('#errormsg_pop').remove();
$("#step2_button_import")[0].button.setState("active");
rapsListTable.tablePlugin('addRows', dataCSV);
} else {
SetupWizard.errmsg(errorMessage);
}
}
},
csvParse: function (data) {
var arr = data.split(/\n/);
var result = [];
$.each(arr, function(i) {
if ($.trim(arr[i]).length > 0) {
result.push( $.trim(arr[i]).split(',') );
}
})
return result;
},
parsedXML: {},
importAPCallback: function() {
var listTable = $('#table_apslist');
var dataApsList = listTable.tablePlugin('getAllData');
if (dataApsList) {
var dataCSV = [];
var self = this;
var isValid = true;
var errorMessage = '';
var importSteps = [
function() {
var $result = $('#import_result').contents().find('xml');
if ($result[0]!= undefined) {
var textResult = $result[0].innerHTML;
dataCSV = self.csvParse(textResult);
} else {
isValid = false;
}
if (dataCSV.length == 0) {
isValid = false;
}
if (!isValid) {
errorMessage = 'The file not correct or does not contain any data.';
}
},
function() {
for (var i = 0; i < dataCSV.length; i++) {
var originalMac = dataCSV[i][0];
dataCSV[i][0] = self.getAddressInMacFormat(dataCSV[i][0]);
if (dataCSV[i][0] == null) {
isValid = false;
errorMessage = originalMac + ' not correct.';
return;
}
}
},
function() {
dataCSV.sort();
for (var i=1; i < dataCSV.length; i++)
if(dataCSV[i-1][0]==dataCSV[i][0]) {
isValid = false;
errorMessage = "Duplicate entries with MAC Address " + dataCSV[i][0] + ' are found.';
return;
}
},
function() {
for (var i = 0; i < dataCSV.length; i++) {
for (var j = 0; j < dataApsList.length; j++) {
if (dataApsList[j][0] == dataCSV[i][0]) {
isValid = false;
errorMessage = "Mac Address " + dataCSV[i][0] + ' already entered.';
return;
}
}
}
}
];
for (var i = 0; i < importSteps.length; i++) {
importSteps[i]();
if (!isValid) {
break;
}
}
if (isValid)  {
$('#errormsg_pop').remove();
listTable.tablePlugin('addRows', dataCSV);
} else {
SetupWizard.errmsg(errorMessage);
}
}
},
csvAPParse: function (data) {
var arr = data.split(/,\n/);
var result = [];
$.each(arr, function(i) {
if ($.trim(arr[i]).length > 0) {
result.push( [$.trim(arr[i])] );
}
})
return result;
}
};
})();
