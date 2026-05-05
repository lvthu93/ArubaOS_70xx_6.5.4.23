function rnpwizLogging() {
var self = this;
var LOG_CATEGORY_IDX = 1;
var LOG_FACILITY_IDX = 2;
var LOG_SERVERITY_IDX = 3;
var loggingDB = {};
this.init = function() {
SetupWizard.setMainHeader("Specify Logging Info for corvina1");
var str = SetupWizard.getHeader();
str += "<div id='loggingFac'></div><br/><div id='loggingCont'></div>";
var vm = SetupWizard.getMainPanel();
this.htmlStr = str;
vm.innerHTML = this.htmlStr;
this.createLoggingFacilty();
this.setLoggingFacilty();
this.createLoggingTable();
this.populateLoggingVirtualArray();
this.fillLoggingTableFromVirtualArray();
}
this.createLoggingFacilty = function() {
var str = 'Logging Facility<select id="loggingFacilityId">';
str += '<option value="local0">local0</option>';
str += '<option value="local1">local1</option>';
str += '<option value="local2">local2</option>';
str += '<option value="local3">local3</option>';
str += '<option value="local4">local4</option>';
str += '</select>';
$('#loggingFac').append(str);
}
this.setLoggingFacilty = function() {
var logFacility = SDModel.getDataNode('loggingFacility').firstChild.nodeValue;
if (logFacility != "")
$('#loggingFacilityId').val(WebUtil.trimString(logFacility));
else
$('#loggingFacilityId').val('local0');
}
this.populateLoggingVirtualArray = function() {
var i = 0;
var logDataRow;
while (logDataRow = SetupWizard.getRowData(i, "loggingServers")) {
if (logDataRow.getAttribute("flag") == "delete") {
i++;
continue;
}
var loggingData = SetupWizard.getRowDataValue(i, "loggingServers");
var logIpAddress = WebUtil.trimString(loggingData["ipaddress"]);
loggingDB[logIpAddress] = [ '', '', '', '' ];
loggingDB[logIpAddress][LOG_CATEGORY_IDX] = loggingData["category"];
loggingDB[logIpAddress][LOG_FACILITY_IDX] = loggingData["loggingfacility"];
loggingDB[logIpAddress][LOG_SERVERITY_IDX] = loggingData["severity"];
i++;
}
}
this.fillLoggingTableFromVirtualArray = function() {
this.rnpLoggingTable.tablePlugin('deleteRowAll');
this.rnpLoggingTable.tablePlugin('clearInitData');
var loggingData = [];
for ( var log in loggingDB) {
loggingData.push({
'ipaddress' : log,
'category' : loggingDB[log][LOG_CATEGORY_IDX],
'loggingfacility' : loggingDB[log][LOG_FACILITY_IDX],
'severity' : loggingDB[log][LOG_SERVERITY_IDX]
});
}
this.rnpLoggingTable.tablePlugin('addRows', loggingData, false, {
status : 'unchanged'
});
}
this.createLoggingTable = function() {
$rnpLoggingTable_div = $('<div />');
self.rnpLoggingTable = $rnpLoggingTable_div;
var categoryList = new Array("", "Alerts", "Critical", "Debugging", "Emergencies", "Errors", "Informational", "Notifications", "Warnings");
var loggingfacilityList = new Array("", "local0", "local1", "local2", "local3", "local4", "local5", "local6", "local7");
var severityList = new Array("", "emergencies", "alerts", "critical", "errors", "warnings", "notifications", "informational", "debugging");
var cellsOptions = [ {
type : 'text',
name : 'ipaddress',
validation : function(newValue, editObj) {
var valid = true;
if (newValue.length == 0) {
editObj[0].select();
SetupWizard.errmsg("Please provide a valid IP address ", editObj[0]);
valid = false;
} else if ((WebUtil.validateIPv4(newValue) != "") && (WebUtil.validateIPv6(newValue) != "")) {
SetupWizard.errmsg(" Please enter a valid Ip Address", editObj[0], this);
valid = false;
} else {
var tableData = $rnpLoggingTable_div.tablePlugin('getAllData', true);
var currentIdx = $rnpLoggingTable_div.tablePlugin('getNumSelected');
for ( var i = 0; i < tableData.length; i++) {
if (i != currentIdx) {
if (newValue == tableData[i]['ipaddress']) {
editObj[0].select();
SetupWizard.errmsg("IP address" + newValue + " already exists", editObj[0], this);
valid = false;
}
}
if (!valid)
break;
}
}
return valid;
}
},
{
type : 'select',
name : 'category',
showEmptyField : false,
allowableValues : categoryList
}, {
type : 'select',
name : 'loggingfacility',
showEmptyField : false,
allowableValues : loggingfacilityList
}, {
type : 'select',
name : 'severity',
showEmptyField : false,
allowableValues : severityList
}
];
$rnpLoggingTable_div.tablePlugin({
build_title : true,
build_header : true,
zero_spacing : true,
title_text : 'Logging Servers',
scroll : 40,
height : 70,
cells_width : [ 100, 100, 100, 100 ],
header_names : [ "Ip Address", "Category", "Logging Facility", "Severity" ],
handlerSelectRow : function() {
if ($rnpLoggingTable_div.tablePlugin('getDataSelected')[0][0] != 1)
$buttonDelete[0].button.setState('active');
$buttonNew[0].button.setState('disabled');
},
handlerDeSelectRow : function() {
$buttonDelete[0].button.setState('disabled');
$buttonNew[0].button.setState('active');
$buttonNew.show();
$buttonCancel.hide();
}
});
var rowOptions = {
preEditingCondition : function() {
var ipAddress = this.cells.ipaddress.getValue();
if (loggingDB[ipAddress])
this.cells.ipaddress.o.isEditable = false;
}
};
$rnpLoggingTable_div.tablePlugin('setRowOptions', rowOptions);
$rnpLoggingTable_div.tablePlugin('setCellsOptions', cellsOptions);
$('#loggingCont').empty();
$('#loggingCont').append($rnpLoggingTable_div);
var $containerButtons = $('<div/>');
var $buttonNew = $('<div>New</div>').addClass(NOT_DISABLE_TABLE_CLASS).button().css('margin-right', '12px');
var $buttonCancel = $('<div>Cancel</div>').button().hide().css('margin-right', '12px');
$buttonNew[0].button.addHandler('newRow', 'active', function() {
self.rnpLoggingTable.tablePlugin('addRow', [ '', '', '', '' ], false, {
handlerDisableEdit : function(flagSave) {
SetupWizard.clearerrmsg(document.getElementById("errormsg"));
},
isUserFill : true
});
$buttonNew.hide();
$buttonCancel.show();
$buttonDelete[0].button.setState('disabled');
});
$buttonCancel[0].button.addHandler('newRow', 'active', function() {
SetupWizard.clearerrmsg();
$rnpLoggingTable_div.tablePlugin('disableEdit', false);
});
var $buttonDelete = $('<div>Delete</div>').button();
$buttonDelete[0].button.setState('disabled');
$buttonDelete[0].button.addHandler('deleteRow', 'active', function() {
$rnpLoggingTable_div.tablePlugin('deleteRowSelected');
});
$containerButtons.append($buttonNew);
$containerButtons.append($buttonCancel);
$containerButtons.append($buttonDelete);
$('#loggingCont').append('<br/>');
$('#loggingCont').append($containerButtons);
}
this.validate = function() {
if ($(window).data('activeTable')) {
if (!$(window).data('activeTable').tablePlugin('disableEdit')) {
return;
}
}
return true;
}
this.writeDataXML = function() {
var tableData = $rnpLoggingTable_div.tablePlugin('getFullDataWithOptions');
for ( var i = 0; i < tableData.length; i++) {
var status = tableData[i].options.status;
if (status == 'new' || status == 'modified') {
var recordNo = WiredSwitchUtil.getRecordIdx('ipaddress', tableData[i].data['ipaddress'], "loggingServers");
if ((recordNo == -1) && (status == 'modified')) {
var ipaddress = tableData[i].data['ipaddress'];
SetupWizard.setRowDataValue(-1, "loggingServers", {
'ipaddress' : ipaddress,
'category' : loggingDB[ipaddress][LOG_CATEGORY_IDX],
'loggingfacility' : loggingDB[ipaddress][LOG_FACILITY_IDX],
'severity' : loggingDB[ipaddress][LOG_SERVERITY_IDX]
}, null, false);
}
var curLogData = {};
curLogData['ipaddress'] = tableData[i].data['ipaddress'];
curLogData['category'] = tableData[i].data['category'];
curLogData['loggingfacility'] = tableData[i].data['loggingfacility'];
curLogData['severity'] = tableData[i].data['severity'];
recordNo = WiredSwitchUtil.getRecordIdx('ipaddress', tableData[i].data['ipaddress'], "loggingServers");
if (recordNo == -1) {
SetupWizard.setRowDataValue(-1, "loggingServers", curLogData);
} else {
SetupWizard.setRowDataValue(recordNo, "loggingServers", curLogData);
}
} else if (status == 'deleted') {
var curLogData = {};
curLogData['vlan_id'] = tableData[i].data['ipaddress'];
curLogData['category'] = tableData[i].data['category'];
curLogData['loggingfacility'] = tableData[i].data['loggingfacility'];
curLogData['severity'] = tableData[i].data['severity'];
var recordNo = WiredSwitchUtil.getRecordIdx('ipaddress', tableData[i].data['ipaddress'], "loggingServers");
if (recordNo == -1) {
SetupWizard.setRowDataValue(-1, "loggingServers", curLogData);
var recordNo = WiredSwitchUtil.getRecordIdx('ipaddress', tableData[i].data['ipaddress'], "loggingServers");
var currNode = SetupWizard.getRowData(recordNo, "loggingServers");
currNode.setAttribute('flag', 'delete');
} else {
var currNode = SetupWizard.getRowData(recordNo, "loggingServers");
if (currNode.getAttribute("flag") != "add")
currNode.setAttribute('flag', 'delete');
}
}
}
}
this.summary = function() {
return "rnp logging summary";
}
}
