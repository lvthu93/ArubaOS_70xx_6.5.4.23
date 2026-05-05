function remote_node_coommonFunc() {
var vlanNewDataArr = [];
var btn = "";
this.deleteList = [];
this.addList = [];
var addDuplicate = [];
this.editList = [];
this.snmpTrapRowObjAssign = [];
this.snmpUserRowObjAssign = [];
this.networkVlanRowObjAssign = [];
this.networkUserVlanRowObjAssign = [];
this.networkUplinkVlanObjAssign = [];
this.networkPortObjAssign = [];
this.networkTunnelObjAssign = [];
this.networkDialerRowObjAssign = [];
this.editRowValue = function (tableName, btnLastName, columnNeedToDisable) {
var btn = btnLastName;
var rowData = new Array();
var table = document.getElementById(tableName);
var rows = table.getElementsByTagName('tr');
var selectedRow = "";
var rowCellValue;
selectedRow = document.getElementById("selectedRowIndx" + btnLastName).value;
if (selectedRow != "") {
if (document.getElementsByName("deleteBtn" + btn)[0]) document.getElementsByName("deleteBtn" + btn)[0].style.display = "none";
if (document.getElementsByName("editBtn" + btn)[0]) document.getElementsByName("editBtn" + btn)[0].style.display = "none";
if (document.getElementsByName("cancelBtn" + btn)[0]) document.getElementsByName("cancelBtn" + btn)[0].style.display = "";
if (document.getElementsByName("updateBtn" + btn)[0]) document.getElementsByName("updateBtn" + btn)[0].style.display = "";
if (document.getElementsByName("addBtn" + btn)[0]) document.getElementsByName("addBtn" + btn)[0].setAttribute("disabled", "disabled");
this.onEditRow(parseInt(selectedRow), tableName, columnNeedToDisable);
}
}
this.isNamedVlanPresentUserVlan = function (optVal, vlanNameArr) {
var NamedVlanOpt = false;
for (var u = 0; u < vlanNameArr.length; u++) {
if (vlanNameArr[u] === optVal) {
var NamedVlanOpt = true;
break;
}
}
return NamedVlanOpt;
}
this.onAddNewRow = function (addTableName, mainTable, btnLastName) {
this.clearFields(addTableName);
if (mainTable == 'rnpVlanTable') {
var rnpVlanTableVal = document.getElementById('rnpVlanTable').getElementsByTagName("tr");
var rowLen = rnpVlanTableVal.length;
var head = rnpVlanTableVal[0].getElementsByTagName("th");
var vlanNameArr = [];
for (var r = 0; r < rowLen; r++) {
var td = rnpVlanTableVal[r].getElementsByTagName("td");
var tdLen = td.length;
for (var t = 0; t < tdLen; t++) {
if (head[t].innerHTML == "Name") {
var ele = td[t].childNodes[0];
vlanNameArr.push(ele.nodeValue);
}
}
}
var existNamedVlanArr = [];
var namedVlanOpt = (document.getElementById('vName')) ? document.getElementById('vName') : "";
for (var s = 1; s < namedVlanOpt.length; s++) {
var optionPresent = this.isNamedVlanPresentUserVlan(namedVlanOpt.options[s].value, vlanNameArr);
if (optionPresent) {
namedVlanOpt.remove(s);
}
}
}
var btn = btnLastName;
document.getElementById(addTableName).style.display = "";
if (document.getElementsByName("editBtn" + btn)[0]) {
document.getElementsByName("editBtn" + btn)[0].setAttribute("disabled", "disabled");
}
if (document.getElementsByName("deleteBtn" + btn)[0]) {
document.getElementsByName("deleteBtn" + btn)[0].setAttribute("disabled", "disabled");
}
var selRowIndx = document.getElementById("selectedRowIndx" + btnLastName).value;
if (selRowIndx !== "") {
var vm = document.getElementById(mainTable).getElementsByTagName("tr");
vm[selRowIndx].removeAttribute("class", "selectedRow");
}
selectRowSts = false;
}
this.clearFields = function (addTableName) {
var row = document.getElementById(addTableName).getElementsByTagName("tr");
var td = row[1].getElementsByTagName("td");
var dataTobeInsertedArr = [];
var dataRowCount = (document.getElementById(addTableName).getElementsByTagName("tr").length)
for (var p1 = 0; p1 < td.length; p1++) {
var type = td[p1].childNodes[0].type;
switch (type) {
case 'text':
td[p1].childNodes[0].value = "";
break;
case 'password':
td[p1].childNodes[0].value = "";
break;
case 'checkbox':
td[p1].childNodes[0].checked = false;
break;
case 'select-one':
td[p1].childNodes[0].options[0].setAttribute("selected", "selected");
td[p1].childNodes[0].checked = false;
break;
default:
}
}
}
this.deleteRow = function (tabName, btnLastName) {
var table = document.getElementById(tabName);
var rowCount = table.rows.length;
if (tabName == 'rnpUserVlanTable') {
var rnpVlanTableVal = document.getElementById('rnpVlanTable').getElementsByTagName("tr");
var rowLen = rnpVlanTableVal.length;
var head = rnpVlanTableVal[0].getElementsByTagName("th");
var VlanArr = [];
for (var r = 0; r < rowLen; r++) {
var td = rnpVlanTableVal[r].getElementsByTagName("td");
var tdLen = td.length;
for (var t = 0; t < tdLen; t++) {
if (head[t].innerHTML == "VLAN ID") {
var ele = td[t].childNodes[0];
VlanArr.push(ele.nodeValue);
}
}
}
var portTableVal = document.getElementById('portTable').getElementsByTagName("tr");
var rowLenPort = portTableVal.length;
var headPort = portTableVal[0].getElementsByTagName("th");
var vlanArrPort = [];
for (var r = 0; r < rowLenPort; r++) {
var tdPort = portTableVal[r].getElementsByTagName("td");
var tdLenPort = tdPort.length;
for (var t = 0; tdLenPort > 0 && t < tdLenPort; t++) {
if (headPort[t] && headPort[t].innerHTML == "Access/Native VLAN") {
var elePort = tdPort[6].childNodes[0];
if (elePort) {
vlanArrPort.push(elePort.nodeValue);
}
}
if (headPort[t] && headPort[t].innerHTML == "Allowed Trunk VLANs") {
var elePortAllowed = tdPort[7].childNodes[0];
if (elePortAllowed) {
var elePortAllowedArr = elePortAllowed.nodeValue.split(",");
vlanArrPort = vlanArrPort.concat(elePortAllowedArr);
}
}
}
}
var selIndxVal = document.getElementById("selectedRowIndx" + btnLastName).value;
var vm = document.getElementById(tabName).getElementsByTagName("tr");
var column = vm[selIndxVal].getElementsByTagName("td");
var delVlanId = column[0].innerHTML;
for (var t = 0; t < VlanArr.length; t++) {
if (VlanArr[t] == delVlanId) {
alert("Please remove association of VLAN <" + delVlanId + "> from Named VLANs Mapping Table.")
return;
}
}
for (var p = 0; p < vlanArrPort.length; p++) {
if (vlanArrPort[p] == delVlanId) {
alert("Please remove association of VLAN <" + delVlanId + "> from Ports Table.")
return;
}
}
}
if (rowCount > 1) {
if (!confirm("Are you sure you want to delete?")) return;
var selRowIndx = "";
var globalArrEdit = [];
var globalArrEditWan = [];
var row = "";
selRowIndx = document.getElementById("selectedRowIndx" + btnLastName).value;
var vm = document.getElementById(tabName).getElementsByTagName("tr");
var column = vm[selRowIndx].getElementsByTagName("td");
if (tabName == 'wanTable') {
var ulinkColumn = column[0].hasChildNodes() ? column[0].childNodes[0].nodeValue : "";
var applicationColumn = column[1].hasChildNodes() ? column[1].childNodes[0].nodeValue : "";
var categoryColumn = column[2].hasChildNodes() ? column[2].childNodes[0].nodeValue : "";
var excludeColumn = column[3].hasChildNodes() ? column[3].childNodes[0].nodeValue : "";
var uploadColumn = column[4].hasChildNodes() ? column[4].childNodes[0].nodeValue.split("(")[0] : "";
var downloadColumn = column[5].hasChildNodes() ? column[5].childNodes[0].nodeValue.split("(")[0] : "";
var wanDataArrDel = new Array();
if (ulinkColumn != "" && applicationColumn != "" && uploadColumn != "") {
wanDataArrDel['tableName'] = 'wanTable';
var bwName = uploadColumn.split("(")[0].trim();
wanDataArrDel['uplinkVal'] = ulinkColumn;
wanDataArrDel['bwName'] = bwName;
wanDataArrDel['app'] = 'app';
wanDataArrDel['cat'] = '';
wanDataArrDel['appName'] = applicationColumn;
wanDataArrDel['catName'] = '';
wanDataArrDel['exclude'] = '';
wanDataArrDel['upstream'] = 'upstream';
wanDataArrDel['downstream'] = '';
}
if (ulinkColumn != "" && applicationColumn != "" && downloadColumn != "") {
wanDataArrDel['tableName'] = 'wanTable';
var bwName = downloadColumn.split("(")[0].trim();
wanDataArrDel['uplinkVal'] = ulinkColumn;
wanDataArrDel['bwName'] = bwName;
wanDataArrDel['app'] = 'app';
wanDataArrDel['cat'] = '';
wanDataArrDel['appName'] = applicationColumn;
wanDataArrDel['catName'] = '';
wanDataArrDel['exclude'] = '';
wanDataArrDel['upstream'] = '';
wanDataArrDel['downstream'] = 'downstream';
}
if (ulinkColumn != "" && categoryColumn != "" && uploadColumn != "") {
wanDataArrDel['tableName'] = 'wanTable';
var bwName = uploadColumn.split("(")[0].trim();
wanDataArrDel['uplinkVal'] = ulinkColumn;
wanDataArrDel['bwName'] = bwName;
wanDataArrDel['app'] = '';
wanDataArrDel['cat'] = 'appcategory';
wanDataArrDel['appName'] = '';
wanDataArrDel['catName'] = categoryColumn;
wanDataArrDel['exclude'] = '';
wanDataArrDel['upstream'] = 'upstream';
wanDataArrDel['downstream'] = '';
}
if (ulinkColumn != "" && categoryColumn != "" && downloadColumn != "") {
wanDataArrDel['tableName'] = 'wanTable';
var bwName = downloadColumn.split("(")[0].trim();
wanDataArrDel['uplinkVal'] = ulinkColumn;
wanDataArrDel['bwName'] = bwName;
wanDataArrDel['app'] = '';
wanDataArrDel['cat'] = 'appcategory';
wanDataArrDel['appName'] = '';
wanDataArrDel['catName'] = categoryColumn;
wanDataArrDel['exclude'] = '';
wanDataArrDel['upstream'] = '';
wanDataArrDel['downstream'] = 'downstream';
}
if (ulinkColumn != "" && excludeColumn != "" && !excludeColumn.match('appcategory-')) {
wanDataArrDel['tableName'] = 'wanTable';
wanDataArrDel['uplinkVal'] = ulinkColumn;
wanDataArrDel['bwName'] = '';
wanDataArrDel['app'] = '';
wanDataArrDel['cat'] = '';
wanDataArrDel['appName'] = excludeColumn.split('app-')[1];
wanDataArrDel['catName'] = '';
wanDataArrDel['exclude'] = 'exclude app';
wanDataArrDel['upstream'] = '';
wanDataArrDel['downstream'] = '';
}
if (ulinkColumn != "" && excludeColumn != "" && excludeColumn.match('appcategory-')) {
wanDataArrDel['tableName'] = 'wanTable';
wanDataArrDel['uplinkVal'] = ulinkColumn;
wanDataArrDel['bwName'] = '';
wanDataArrDel['app'] = '';
wanDataArrDel['cat'] = '';
wanDataArrDel['appName'] = '';
wanDataArrDel['catName'] = excludeColumn.split('appcategory-')[1];
wanDataArrDel['exclude'] = 'exclude appcategory';
wanDataArrDel['upstream'] = '';
wanDataArrDel['downstream'] = '';
}
if (ulinkColumn != "" && categoryColumn == "" && applicationColumn == "" && excludeColumn == "" && downloadColumn != "") {
var bwName = downloadColumn.split("(")[0].trim();
wanDataArrDel['tableName'] = 'wanTable';
wanDataArrDel['uplinkVal'] = ulinkColumn;
wanDataArrDel['bwName'] = bwName;
wanDataArrDel['app'] = '';
wanDataArrDel['cat'] = '';
wanDataArrDel['appName'] = '';
wanDataArrDel['catName'] = '';
wanDataArrDel['exclude'] = '';
wanDataArrDel['upstream'] = '';
wanDataArrDel['downstream'] = 'downstream';
}
if (ulinkColumn != "" && categoryColumn == "" && applicationColumn == "" && excludeColumn == "" && uploadColumn != "") {
var bwName = uploadColumn.split("(")[0].trim();
wanDataArrDel['tableName'] = 'wanTable';
wanDataArrDel['uplinkVal'] = ulinkColumn;
wanDataArrDel['bwName'] = bwName;
wanDataArrDel['app'] = '';
wanDataArrDel['cat'] = '';
wanDataArrDel['appName'] = '';
wanDataArrDel['catName'] = '';
wanDataArrDel['exclude'] = '';
wanDataArrDel['upstream'] = 'upstream';
wanDataArrDel['downstream'] = '';
}
globalArrEditWan.push(wanDataArrDel);
} else {
for (var s = 0; s < column.length; s++) {
row = ((column[s].childNodes[0]) ? (column[s].childNodes[0].nodeValue) : "");
globalArrEdit.push(row);
}
}
try {
for (var i = 1; i < rowCount; i++) {
var row = table.getElementsByTagName("tr");
if (i == parseInt(selRowIndx)) {
table.deleteRow(selRowIndx);
document.getElementById("selectedRowIndx" + btnLastName).value = "";
if (document.getElementsByName("editBtn" + btnLastName)[0]) {
document.getElementsByName("editBtn" + btnLastName)[0].setAttribute("disabled", "disabled");
}
if (document.getElementsByName("deleteBtn" + btnLastName)[0]) {
document.getElementsByName("deleteBtn" + btnLastName)[0].setAttribute("disabled", "disabled");
}
}
}
for (var c = 1; c < vm.length; c++) {
vm[c].id = c;
}
} catch (e) {
alert(e);
}
addDuplicate = this.addList;
var editlist = this.editList;
if (addDuplicate.length > 0) {
for (var s = 0; s < addDuplicate.length; s++) {
var equalFlag = false;
if (addDuplicate[s][0] == tabName) {
var entryIndex = 1;
if ((tabName == "rnpIpsecTable") && ((addDuplicate[s][entryIndex]) == globalArrEdit[0]) && ((addDuplicate[s][5]) == globalArrEdit[4])) {
equalFlag = true;
} else if ((addDuplicate[s][entryIndex]) == globalArrEdit[entryIndex - 1] && tabName != "wanTable" && tabName != "rnpIpsecTable") {
equalFlag = true;
} else if ((tabName == "wanTable") && (addDuplicate[s].app == globalArrEditWan[s].app) && (addDuplicate[s].app == globalArrEditWan[s].app) && (addDuplicate[s].appName == globalArrEditWan[s].appName) && (addDuplicate[s].bwName == globalArrEditWan[s].bwName) && (addDuplicate[s].cat == globalArrEditWan[s].cat) && (addDuplicate[s].catName == globalArrEditWan[s].catName) && (addDuplicate[s].downstream == globalArrEditWan[s].downstream) && (addDuplicate[s].exclude == globalArrEditWan[s].exclude) && (addDuplicate[s].uplinkVal == globalArrEditWan[s].uplinkVal) && (addDuplicate[s].upstream == globalArrEditWan[s].upstream)) {
equalFlag = true;
}
}
if (equalFlag) {
this.addList.splice(s, 1);
break;
}
}
if (!equalFlag) {
globalArrEdit.unshift(tabName);
this.deleteList.push(globalArrEdit);
}
} else {
if (tabName == 'wanTable') {
this.deleteList.push(globalArrEditWan);
} else {
globalArrEdit.unshift(tabName);
this.deleteList.push(globalArrEdit);
}
}
} else {
alert("No row selected for delete");
}
}
this.getNewTableValue = function (fromTab, tabName, btnLastName) {
var validationMessageNew = RemoteNodeValidation.inlineAddEditValidation(tabName, btnLastName, 'add', fromTab);
if (validationMessageNew.length > 0) {
alert(validationMessageNew);
} else {
var row = document.getElementById(fromTab).getElementsByTagName("tr");
var td = row[1].getElementsByTagName("td");
var dataTobeInsertedArr = [];
var dataRowCount = (document.getElementById(tabName).getElementsByTagName("tr").length)
vlanNewDataArr = [];
for (var p1 = 0; p1 < td.length; p1++) {
var type = td[p1].childNodes[0].type;
switch (type) {
case 'text':
if (td[p1].childNodes[0].value !== "") {
vlanNewDataArr.push(td[p1].childNodes[0].value);
td[p1].childNodes[0].value = "";
} else {
vlanNewDataArr.push("");
td[p1].childNodes[0].value = "";
}
break;
case 'password':
if (td[p1].childNodes[0].value !== "") {
vlanNewDataArr.push("password=" + td[p1].childNodes[0].value);
td[p1].childNodes[0].value = "";
} else {
vlanNewDataArr.push("");
td[p1].childNodes[0].value = "";
}
break;
case 'checkbox':
if (td[p1].childNodes[0].checked == true) {
vlanNewDataArr.push(td[p1].childNodes[0].checked);
td[p1].childNodes[0].value = "";
} else {
vlanNewDataArr.push("");
td[p1].childNodes[0].value = "";
}
break;
case 'select-one':
if (td[p1].childNodes[0].value !== "") {
vlanNewDataArr.push(td[p1].childNodes[0].value);
td[p1].childNodes[0].value = "";
} else {
vlanNewDataArr.push("");
td[p1].childNodes[0].value = "";
}
break;
default:
}
}
document.getElementById(fromTab).style.display = "none";
if (vlanNewDataArr.length > 0) {
if (!isStatic && tabName == "rnpUserVlanTable") {
vlanNewDataArr.push("N/A");
}
this.addNewValueToMainTable(tabName, vlanNewDataArr, btnLastName, 'add');
}
}
}
this.addNewValueToMainTable = function (tabName, newDataArr, btnLastName, action) {
if (action == 'add') {
var rowLen = document.getElementById(tabName).getElementsByTagName("tr").length;
var tableRef = document.getElementById(tabName);
var newRow = tableRef.insertRow(rowLen);
for (var tb = 0; tb < newDataArr.length; tb++) {
var newCell = newRow.insertCell(tb);
if (newDataArr[tb] == true && typeof newDataArr[tb] == 'boolean') {
var img = document.createElement("IMG");
img.setAttribute("src", "/images/checkmark.jpg");
var newText = img;
} else {
if (newDataArr[tb].match("password=")) {
var newText = document.createTextNode("******");
} else {
var newText = document.createTextNode(newDataArr[tb]);
}
}
newCell.appendChild(newText)
}
newRow.setAttribute("id", rowLen)
newRow.setAttribute("class", 'pointRow')
newRow.setAttribute("onClick", "RemoteNodeCommonFunc.SelectRow(this, \"#fe0000\", '" + tabName + "', event, '" + btnLastName + "')");
document.getElementById("selectedRowIndx" + btnLastName).value = rowLen;
this.onaddinglist(tabName, newDataArr);
selectRowSts = true;
}
if (action == 'edit') {
}
}
this.onaddinglist = function (tabName, newData) {
if (tabName == "snmpUserTable") {
var dataLen = newData.length;
var finalDataArr = [];
for (var s = 0; s < dataLen; s++) {
if (newData[s].match("password=")) {
finalDataArr.push(newData[s].split("password=")[1]);
} else {
finalDataArr.push(newData[s]);
}
}
finalDataArr.unshift(tabName);
this.addList.push(finalDataArr);
} else {
newData.unshift(tabName);
this.addList.push(newData);
}
}
this.cancelRow = function (fromTable, mainTable, btnLastName) {
selectRowSts = false;
document.getElementById(fromTable).style.display = "none";
if (fromTable == 'vlanAddRow') {
document.getElementById("vName").value = "";
document.getElementById("vId").value = "";
}
selectRowSts = true;
selectedRow = document.getElementById("selectedRowIndx" + btnLastName).value;
if (selectedRow !== "") {
var vm = document.getElementById(mainTable).getElementsByTagName("tr");
vm[selectedRow].removeAttribute("class", "selectedRow");
}
}
this.cancelEdit = function (tabName, btnLastName) {
var selectedRow = "";
selectedRow = document.getElementById("selectedRowIndx" + btnLastName).value;
var vm = document.getElementById(tabName).getElementsByTagName("tr");
var column = vm[selectedRow].getElementsByTagName("td");
for (var c = 0; c < column.length; c++) {
if (globalArray.length > 0) {
if (globalArray[c] == 'false') {
column[c].innerHTML = "";
} else if (globalArray[c] == 'true') {
column[c].innerHTML = "<img src='/images/checkmark.jpg' />";
} else {
column[c].innerHTML = globalArray[c];
}
}
}
globalArray = new Array();
var btn = btnLastName;
if (document.getElementsByName("addBtn" + btn)[0]) {
if (!((tabName == "rnpUserVlanTable" && bulkEditNetwork) || (tabName == "rnpUplinkVlanTable" && bulkEditUplinkVlan))) {
document.getElementsByName("addBtn" + btn)[0].removeAttribute("disabled");
}
}
if (document.getElementsByName("deleteBtn" + btn)[0]) document.getElementsByName("deleteBtn" + btn)[0].style.display = "";
if (document.getElementsByName("editBtn" + btn)[0]) document.getElementsByName("editBtn" + btn)[0].style.display = "";
if (document.getElementsByName("cancelBtn" + btn)[0]) document.getElementsByName("cancelBtn" + btn)[0].style.display = "none";
if (document.getElementsByName("updateBtn" + btn)[0]) document.getElementsByName("updateBtn" + btn)[0].style.display = "none";
if (document.getElementsByName("editBtn" + btn)[0]) document.getElementsByName("editBtn" + btn)[0].setAttribute("disabled", "disabled");
if (document.getElementsByName("deleteBtn" + btn)[0]) document.getElementsByName("deleteBtn" + btn)[0].setAttribute("disabled", "disabled");
vm[selectedRow].removeAttribute("class", "selectedRow");
}
this.updateEditVlan = function (tabName, btnLastName, columnNeedToDisable, action) {
var validationMessage = "";
var unselectRowSts = true;
var editOrSimpleClick = false;
var passwordVal = "";
if (action != "") {
validationMessage = RemoteNodeValidation.inlineAddEditValidation(tabName, btnLastName, 'edit');
} else {
unselectRowSts = false;
}
if (validationMessage.length > 0) {
alert(validationMessage);
} else {
var btn = "";
var selectedRow = "";
var globalArrEdit = [];
var column = "";
var vlan4094indexSelected = false;
selectedRow = parseInt(document.getElementById("selectedRowIndx" + btnLastName).value);
if (document.getElementById("selectedRowIndx" + btnLastName).value != "") {
var vm = document.getElementById(tabName).getElementsByTagName("tr");
column = vm[selectedRow].getElementsByTagName("td");
if ((tabName == "rnpUplinkVlanTable") && (column[0].innerHTML === "4094"))
vlan4094indexSelected = true;
}
for (var s = 0; s < column.length; s++) {
if (column[s].childNodes[0] && column[s].childNodes[0].type == "checkbox" && column[s].childNodes[0].checked == false) {
column[s].innerHTML = "";
editOrSimpleClick = true;
} else if (column[s].childNodes[0] && column[s].childNodes[0].type == "checkbox" && column[s].childNodes[0].checked == true) {
column[s].innerHTML = "<img src='/images/checkmark.jpg' />";
editOrSimpleClick = true;
} else if (column[s].childNodes[0] && column[s].childNodes[0].type == "select-one" && column[s].childNodes[0].value == "") {
column[s].innerHTML = "";
editOrSimpleClick = true;
} else if (column[s].childNodes[0] && column[s].childNodes[0].type == "select-one" && column[s].childNodes[0].value != "") {
column[s].innerHTML = column[s].childNodes[0].value;
editOrSimpleClick = true;
} else if (column[s].childNodes[0] && column[s].childNodes[0].type == "text" && column[s].childNodes[0].value == "") {
column[s].innerHTML = "";
editOrSimpleClick = true;
} else if (column[s].childNodes[0] && column[s].childNodes[0].type == "text" && column[s].childNodes[0].value != "") {
column[s].innerHTML = column[s].childNodes[0].value;
} else if (column[s].childNodes[0] && column[s].childNodes[0].type == "password" && column[s].childNodes[0].value == "") {
column[s].innerHTML = "";
editOrSimpleClick = true;
} else if (column[s].childNodes[0] && column[s].childNodes[0].type == "password" && column[s].childNodes[0].value != "") {
passwordVal = column[s].childNodes[0].value;
column[s].innerHTML = "******";
editOrSimpleClick = true;
}
var editedColData = column[s].innerHTML;
if (tabName == "snmpUserTable") {
if (column[s].innerHTML == "******") {
editedColData = passwordVal;
passwordVal = "";
}
}
globalArrEdit.push(editedColData);
}
var btn = btnLastName;
if (document.getElementsByName("deleteBtn" + btn)[0]) {
if (!((tabName == "rnpUserVlanTable" && bulkEditNetwork) || (tabName == "rnpUplinkVlanTable" && bulkEditUplinkVlan))) {
document.getElementsByName("deleteBtn" + btn)[0].setAttribute("disabled", "disabled");
}
}
if (document.getElementsByName("addBtn" + btn)[0]) {
if (!((tabName == "rnpUserVlanTable" && bulkEditNetwork) || (tabName == "rnpUplinkVlanTable" && bulkEditUplinkVlan))) {
document.getElementsByName("addBtn" + btn)[0].removeAttribute("disabled");
}
}
if (document.getElementsByName("editBtn" + btn)[0]) document.getElementsByName("editBtn" + btn)[0].setAttribute("disabled", "disabled");
if (document.getElementsByName("deleteBtn" + btn)[0]) document.getElementsByName("deleteBtn" + btn)[0].style.display = "";
if (document.getElementsByName("editBtn" + btn)[0]) document.getElementsByName("editBtn" + btn)[0].style.display = "";
if (document.getElementsByName("cancelBtn" + btn)[0]) document.getElementsByName("cancelBtn" + btn)[0].style.display = "none";
if (document.getElementsByName("updateBtn" + btn)[0]) document.getElementsByName("updateBtn" + btn)[0].style.display = "none";
var flagEdited = true;
if (unselectRowSts) {
vm[selectedRow].classList.remove('selectedRow');
document.getElementById("selectedRowIndx" + btnLastName).value = "";
flagEdited = remote_node_config.duplicateKeyFlagCheck(globalArrEdit, tabName, flagEdited);
} else {
if ((document.getElementsByName("deleteBtn" + btn)[0]) && (!vlan4094indexSelected) && !((tabName == "rnpUserVlanTable" && bulkEditNetwork) || (tabName == "rnpUplinkVlanTable" && bulkEditUplinkVlan))) {
document.getElementsByName("deleteBtn" + btn)[0].removeAttribute("disabled");
}
if (document.getElementsByName("editBtn" + btn)[0]) document.getElementsByName("editBtn" + btn)[0].removeAttribute("disabled");
if (document.getElementsByName("deleteBtn" + btn)[0]) document.getElementsByName("deleteBtn" + btn)[0].style.display = "";
if (document.getElementsByName("editBtn" + btn)[0]) document.getElementsByName("editBtn" + btn)[0].style.display = "";
if (!editOrSimpleClick) {
flagEdited = false;
}
}
if (flagEdited) {
globalArrEdit.unshift(tabName);
this.editList.push(globalArrEdit);
}
}
}
this.RowDetail = function (tableName, param) {
if (tableName == "rnpRevocationCheckTable") {
this.snmpRevocationStrRowObjAssign = [];
if (this.editList.length > 0) {
for (var s = 0; s < this.editList.length; s++) {
var tableData = this.editList[s];
if (tableData[0].trim() == tableName) {
var snmpRevocationRowArr = [];
snmpRevocationRowArr['cert_name'] = tableData[1];
snmpRevocationRowArr['ocsp_url'] = tableData[2].trim();
var ocsp_url = snmpRevocationRowArr['ocsp_url'];
if ((ocsp_url != 'none') && (ocsp_url.indexOf("//") > -1)) {
var ocspurl_arr = ocsp_url.split("//");
snmpRevocationRowArr['protocol'] = ocspurl_arr[0];
snmpRevocationRowArr['ocsp_url'] = ocspurl_arr[1];
}
snmpRevocationRowArr['ocspResponderCert_name'] = tableData[3];
snmpRevocationRowArr['ocspResponderCert_method'] = tableData[4].trim();
snmpRevocationRowArr['action'] = "edit";
this.snmpRevocationStrRowObjAssign.push(snmpRevocationRowArr);
} else
continue;
}
}
}
if (tableName == "rnpSnmpStringtable") {
this.snmpCommStrRowObjAssign = [];
if (this.deleteList.length > 0) {
for (var s = 0; s < this.deleteList.length; s++) {
var tableData = this.deleteList[s];
if (tableData[0].trim() == tableName) {
var snmpCommStrRowArr = [];
snmpCommStrRowArr['string'] = tableData[1].trim();
snmpCommStrRowArr['action'] = "delete";
this.snmpCommStrRowObjAssign.push(snmpCommStrRowArr);
} else
continue;
}
}
if (this.addList.length > 0) {
for (var s = 0; s < this.addList.length; s++) {
var tableData = this.addList[s];
if (tableData[0].trim() == tableName) {
var snmpCommStrRowArr = [];
snmpCommStrRowArr['string'] = tableData[1].trim();
snmpCommStrRowArr['action'] = "add";
this.snmpCommStrRowObjAssign.push(snmpCommStrRowArr);
} else
continue;
}
}
}
if (tableName == "snmpTrapTable") {
this.snmpTrapRowObjAssign = [];
if (this.deleteList.length > 0) {
for (var s = 0; s < this.deleteList.length; s++) {
var tableData = this.deleteList[s];
if (tableData[0].trim() == tableName) {
var snmpTrapRowArr = [];
snmpTrapRowArr['snmpTrapIpAddress'] = tableData[1].trim();
if (tableData[2].trim() == "SNMPv2c")
snmpTrapRowArr['snmpTrapVersion'] = "2c";
else if (tableData[2].trim() == "SNMPv3")
snmpTrapRowArr['snmpTrapVersion'] = "3";
else if (tableData[2].trim() == "SNMPv1")
snmpTrapRowArr['snmpTrapVersion'] = "1";
snmpTrapRowArr['snmpTrapSecurity'] = tableData[3].trim();
snmpTrapRowArr['snmpTrapEngine'] = tableData[4].trim();
snmpTrapRowArr['snmpTrapUdp'] = tableData[5].trim();
snmpTrapRowArr['snmpTrapType'] = tableData[6].trim();
snmpTrapRowArr['snmpTrapRetry'] = tableData[7].trim();
snmpTrapRowArr['snmpTrapTimeout'] = tableData[8].trim();
snmpTrapRowArr['action'] = "delete";
this.snmpTrapRowObjAssign.push(snmpTrapRowArr);
} else
continue;
}
}
if (this.addList.length > 0) {
for (var s = 0; s < this.addList.length; s++) {
var tableData = this.addList[s];
if (tableData[0].trim() == tableName) {
var snmpTrapRowArr = [];
snmpTrapRowArr['snmpTrapIpAddress'] = tableData[1].trim();
if (tableData[2].trim() == "SNMPv2c")
snmpTrapRowArr['snmpTrapVersion'] = "2c";
else if (tableData[2].trim() == "SNMPv3")
snmpTrapRowArr['snmpTrapVersion'] = "3";
else if (tableData[2].trim() == "SNMPv1")
snmpTrapRowArr['snmpTrapVersion'] = "1";
snmpTrapRowArr['snmpTrapSecurity'] = tableData[3].trim();
snmpTrapRowArr['snmpTrapEngine'] = tableData[4].trim();
snmpTrapRowArr['snmpTrapUdp'] = tableData[5].trim();
snmpTrapRowArr['snmpTrapType'] = tableData[6].trim();
snmpTrapRowArr['snmpTrapRetry'] = tableData[7].trim();
snmpTrapRowArr['snmpTrapTimeout'] = tableData[8].trim();
snmpTrapRowArr['action'] = "add";
this.snmpTrapRowObjAssign.push(snmpTrapRowArr);
} else
continue;
}
}
if (this.editList.length > 0) {
for (var s = 0; s < this.editList.length; s++) {
var tableData = this.editList[s];
if (tableData[0].trim() == tableName) {
var snmpTrapRowArr = [];
snmpTrapRowArr['snmpTrapIpAddress'] = tableData[1].trim();
if (tableData[2].trim() == "SNMPv2c")
snmpTrapRowArr['snmpTrapVersion'] = "2c";
else if (tableData[2].trim() == "SNMPv3")
snmpTrapRowArr['snmpTrapVersion'] = "3";
else if (tableData[2].trim() == "SNMPv1")
snmpTrapRowArr['snmpTrapVersion'] = "1";
snmpTrapRowArr['snmpTrapSecurity'] = tableData[3].trim();
snmpTrapRowArr['snmpTrapEngine'] = tableData[4].trim();
snmpTrapRowArr['snmpTrapUdp'] = tableData[5].trim();
snmpTrapRowArr['snmpTrapType'] = tableData[6].trim();
snmpTrapRowArr['snmpTrapRetry'] = tableData[7].trim();
snmpTrapRowArr['snmpTrapTimeout'] = tableData[8].trim();
snmpTrapRowArr['action'] = "edit";
this.snmpTrapRowObjAssign.push(snmpTrapRowArr);
} else
continue;
}
}
}
if (tableName == "snmpUserTable") {
this.snmpUserRowObjAssign = [];
if (this.deleteList.length > 0) {
for (var s = 0; s < this.deleteList.length; s++) {
var tableData = this.deleteList[s];
if (tableData[0].trim() == tableName) {
var snmpUserRowArr = [];
snmpUserRowArr['snmpUser'] = tableData[1].trim();
snmpUserRowArr['snmpUserAuth'] = tableData[2].trim();
snmpUserRowArr['snmpUserAuthPassword'] = tableData[3].trim();
snmpUserRowArr['snmpUserPrivacy'] = tableData[4].trim();
snmpUserRowArr['snmpUserPrivProtocol'] = tableData[5].trim();
snmpUserRowArr['action'] = "delete";
this.snmpUserRowObjAssign.push(snmpUserRowArr);
} else
continue;
}
}
if (this.addList.length > 0) {
for (var s = 0; s < this.addList.length; s++) {
var tableData = this.addList[s];
if (tableData[0].trim() == tableName) {
var snmpUserRowArr = [];
snmpUserRowArr['snmpUser'] = tableData[1].trim();
snmpUserRowArr['snmpUserAuth'] = tableData[2].trim();
snmpUserRowArr['snmpUserAuthPassword'] = tableData[3].trim();
snmpUserRowArr['snmpUserPrivacy'] = tableData[4].trim();
snmpUserRowArr['snmpUserPrivProtocol'] = tableData[5].trim();
snmpUserRowArr['action'] = "add";
this.snmpUserRowObjAssign.push(snmpUserRowArr);
} else
continue;
}
}
if (this.editList.length > 0) {
for (var s = 0; s < this.editList.length; s++) {
var tableData = this.editList[s];
if (tableData[0].trim() == tableName) {
var snmpUserRowArr = [];
snmpUserRowArr['snmpUser'] = tableData[1].trim();
snmpUserRowArr['snmpUserAuth'] = tableData[2].trim();
snmpUserRowArr['snmpUserAuthPassword'] = tableData[3].trim();
snmpUserRowArr['snmpUserPrivacy'] = tableData[4].trim();
snmpUserRowArr['snmpUserPrivProtocol'] = tableData[5].trim();
snmpUserRowArr['action'] = "edit";
this.snmpUserRowObjAssign.push(snmpUserRowArr);
} else
continue;
}
}
}
if (tableName == "rnpVlanTable") {
this.networkVlanRowObjAssign = [];
if (this.deleteList.length > 0) {
for (var s = 0; s < this.deleteList.length; s++) {
var tableData = this.deleteList[s];
if (tableData[0].trim() == tableName) {
var networkVlanRowArr = [];
networkVlanRowArr['networkVlanName'] = tableData[1].trim();
networkVlanRowArr['networkVlanId'] = tableData[2].trim();
networkVlanRowArr['action'] = "delete";
this.networkVlanRowObjAssign.push(networkVlanRowArr);
} else
continue;
}
}
if (this.addList.length > 0) {
for (var s = 0; s < this.addList.length; s++) {
var tableData = this.addList[s];
if (tableData[0].trim() == tableName) {
var networkVlanRowArr = [];
networkVlanRowArr['networkVlanName'] = tableData[1].trim();
networkVlanRowArr['networkVlanId'] = tableData[2].trim();
networkVlanRowArr['action'] = "add";
this.networkVlanRowObjAssign.push(networkVlanRowArr);
} else
continue;
}
}
if (this.editList.length > 0) {
for (var s = 0; s < this.editList.length; s++) {
var tableData = this.editList[s];
if (tableData[0].trim() == tableName) {
var networkVlanRowArr = [];
networkVlanRowArr['networkVlanName'] = tableData[1].trim();
networkVlanRowArr['networkVlanId'] = tableData[2].trim();
networkVlanRowArr['action'] = "edit";
this.networkVlanRowObjAssign.push(networkVlanRowArr);
} else
continue;
}
}
}
if (tableName == "rnpUserVlanTable") {
this.networkUserVlanRowObjAssign = [];
if (this.deleteList.length > 0) {
for (var s = 0; s < this.deleteList.length; s++) {
var tableData = this.deleteList[s];
if (tableData[0].trim() == tableName) {
networkUserVlanRowArr = [];
networkUserVlanRowArr['networkUserVlanId'] = tableData[1].trim();
networkUserVlanRowArr['networkUserDescription'] = tableData[2];
networkUserVlanRowArr['networkUserNatInside'] = tableData[3];
networkUserVlanRowArr['networkUserBcmc'] = tableData[4];
networkUserVlanRowArr['networkUserOperState'] = tableData[5].trim();
networkUserVlanRowArr['networkUserIpType'] = tableData[6];
networkUserVlanRowArr['networkUserIpSnooping'] = tableData[7];
networkUserVlanRowArr['networkUserAAAProf'] = tableData[8].trim();
networkUserVlanRowArr['networkUserIpHelper'] = tableData[9].trim();
networkUserVlanRowArr['action'] = "delete";
this.networkUserVlanRowObjAssign.push(networkUserVlanRowArr);
} else
continue;
}
}
if (this.addList.length > 0) {
for (var s = 0; s < this.addList.length; s++) {
var tableData = this.addList[s];
if (tableData[0].trim() == tableName) {
var networkUserVlanRowArr = [];
networkUserVlanRowArr['networkUserVlanId'] = tableData[1].trim();
networkUserVlanRowArr['networkUserDescription'] = tableData[2];
networkUserVlanRowArr['networkUserNatInside'] = tableData[3];
networkUserVlanRowArr['networkUserBcmc'] = tableData[4];
networkUserVlanRowArr['networkUserOperState'] = tableData[5].trim();
networkUserVlanRowArr['networkUserIpType'] = tableData[6];
networkUserVlanRowArr['networkUserIpSnooping'] = tableData[7];
networkUserVlanRowArr['networkUserAAAProf'] = tableData[8].trim();
networkUserVlanRowArr['networkUserIpHelper'] = tableData[9].trim();
networkUserVlanRowArr['action'] = "add";
this.networkUserVlanRowObjAssign.push(networkUserVlanRowArr);
} else
continue;
}
}
if (this.editList.length > 0) {
for (var s = 0; s < this.editList.length; s++) {
var tableData = this.editList[s];
if (tableData[0].trim() == tableName) {
networkUserVlanRowArr = [];
networkUserVlanRowArr['networkUserVlanId'] = tableData[1].trim();
networkUserVlanRowArr['networkUserDescription'] = tableData[2];
networkUserVlanRowArr['networkUserNatInside'] = tableData[3];
networkUserVlanRowArr['networkUserBcmc'] = tableData[4];
networkUserVlanRowArr['networkUserOperState'] = tableData[5].trim();
networkUserVlanRowArr['networkUserIpType'] = tableData[6];
networkUserVlanRowArr['networkUserIpSnooping'] = tableData[7];
networkUserVlanRowArr['networkUserAAAProf'] = tableData[8].trim();
networkUserVlanRowArr['networkUserIpHelper'] = tableData[9].trim();
networkUserVlanRowArr['action'] = "edit";
this.networkUserVlanRowObjAssign.push(networkUserVlanRowArr);
} else
continue;
}
}
}
if (tableName == "rnpUplinkVlanTable") {
this.networkUplinkVlanObjAssign = [];
if (this.deleteList.length > 0) {
for (var s = 0; s < this.deleteList.length; s++) {
var tableData = this.deleteList[s];
if (tableData[0].trim() == tableName) {
var networkUplinkVlanRowArr = [];
networkUplinkVlanRowArr['networkUplinkVlanId'] = tableData[1].trim();
networkUplinkVlanRowArr['networkUplinkPriority'] = tableData[2].trim();
networkUplinkVlanRowArr['networkUplinkDescription'] = tableData[3].trim();
networkUplinkVlanRowArr['networkUplinkNatOutside'] = tableData[4] ? "true" : "";
networkUplinkVlanRowArr['networkUplinkOperstate'] = tableData[5].trim();
networkUplinkVlanRowArr['networkUplinkIpType'] = tableData[6].trim();
networkUplinkVlanRowArr['networkUplinkMaxSegment'] = tableData[7].trim();
networkUplinkVlanRowArr['networkUplinkServiceName'] = tableData[8].trim();
networkUplinkVlanRowArr['networkUplinkUserName'] = tableData[9].trim();
networkUplinkVlanRowArr['networkUplinkPassword'] = tableData[10].trim();
networkUplinkVlanRowArr['ospfAreaIp'] = tableData[11].trim();
networkUplinkVlanRowArr['action'] = "delete";
this.networkUplinkVlanObjAssign.push(networkUplinkVlanRowArr);
} else
continue;
}
}
if (this.addList.length > 0) {
for (var s = 0; s < this.addList.length; s++) {
var tableData = this.addList[s];
if (tableData[0].trim() == tableName) {
var networkUplinkVlanRowArr = [];
networkUplinkVlanRowArr['networkUplinkVlanId'] = tableData[1].trim();
networkUplinkVlanRowArr['networkUplinkPriority'] = tableData[2].trim();
networkUplinkVlanRowArr['networkUplinkDescription'] = tableData[3].trim();
networkUplinkVlanRowArr['networkUplinkNatOutside'] = tableData[4] ? "true" : "";
networkUplinkVlanRowArr['networkUplinkOperstate'] = tableData[5].trim();
networkUplinkVlanRowArr['networkUplinkIpType'] = tableData[6].trim();
networkUplinkVlanRowArr['networkUplinkMaxSegment'] = tableData[7].trim();
networkUplinkVlanRowArr['networkUplinkServiceName'] = tableData[8].trim();
networkUplinkVlanRowArr['networkUplinkUserName'] = tableData[9].trim();
networkUplinkVlanRowArr['networkUplinkPassword'] = tableData[10].trim();
networkUplinkVlanRowArr['ospfAreaIp'] = tableData[11].trim();
networkUplinkVlanRowArr['action'] = "add";
this.networkUplinkVlanObjAssign.push(networkUplinkVlanRowArr);
} else
continue;
}
}
if (this.editList.length > 0) {
for (var s = 0; s < this.editList.length; s++) {
var tableData = this.editList[s];
if (tableData[0].trim() == tableName) {
var networkUplinkVlanRowArr = [];
networkUplinkVlanRowArr['networkUplinkVlanId'] = tableData[1].trim();
networkUplinkVlanRowArr['networkUplinkPriority'] = tableData[2].trim();
networkUplinkVlanRowArr['networkUplinkDescription'] = tableData[3].trim();
networkUplinkVlanRowArr['networkUplinkNatOutside'] = tableData[4] ? "true" : "";
networkUplinkVlanRowArr['networkUplinkOperstate'] = tableData[5].trim();
networkUplinkVlanRowArr['networkUplinkIpType'] = tableData[6].trim();
networkUplinkVlanRowArr['networkUplinkMaxSegment'] = tableData[7].trim();
networkUplinkVlanRowArr['networkUplinkServiceName'] = tableData[8].trim();
networkUplinkVlanRowArr['networkUplinkUserName'] = tableData[9].trim();
networkUplinkVlanRowArr['networkUplinkPassword'] = tableData[10].trim();
networkUplinkVlanRowArr['ospfAreaIp'] = tableData[11].trim();
networkUplinkVlanRowArr['action'] = "edit";
this.networkUplinkVlanObjAssign.push(networkUplinkVlanRowArr);
} else
continue;
}
}
}
if (tableName == "portTable") {
this.networkPortObjAssign = [];
if (this.editList.length > 0) {
for (var s = 0; s < this.editList.length; s++) {
var tableData = this.editList[s];
if (tableData[0].trim() == tableName) {
var networkPortRowArr = [];
networkPortRowArr['networkPortId'] = tableData[1];
networkPortRowArr['networkPortShutdown'] = tableData[2];
networkPortRowArr['networkPortDescription'] = tableData[3].trim();
networkPortRowArr['networkPortTrusted'] = tableData[4];
var portSpeedDuplexArr = JsspCore.trim(tableData[5]).split('/');
networkPortRowArr['networkPortSpeed'] = portSpeedDuplexArr[0];
networkPortRowArr['networkPortDuplex'] = portSpeedDuplexArr[1];
networkPortRowArr['networkPortMode'] = tableData[6];
var networkPortTrunkVlan = '';
if (tableData[6] == 'trunk') {
networkPortTrunkVlan = tableData[8];
networkPortRowArr['networkPortNativeVlan'] = tableData[7];
networkPortRowArr['networkPortAccessVlan'] = "";
} else {
networkPortAccessVlan = tableData[8];
networkPortRowArr['networkPortAccessVlan'] = tableData[7];
networkPortRowArr['networkPortNativeVlan'] = "";
}
networkPortRowArr['networkPortTrunkVlan'] = networkPortTrunkVlan;
networkPortRowArr['networkPortFastEnable'] = tableData[9];
networkPortRowArr['networkPortBpdu'] = tableData[10];
networkPortRowArr['networkPortAclIn'] = tableData[11];
networkPortRowArr['networkPortAclOut'] = tableData[12];
if (tableData[13] != "" && tableData[14] != "") {
networkPortRowArr['networkPortAclSession'] = tableData[13] + " session vlan " + tableData[14];
} else if (tableData[13] != "" && tableData[14] == "") {
networkPortRowArr['networkPortAclSession'] = tableData[13] + " session";
} else if (tableData[13] == "" && tableData[14] == "") {
networkPortRowArr['networkPortAclSession'] = "";
}
networkPortRowArr['networkPortJumboMtu'] = tableData[15];
networkPortRowArr['networkPortTrustVlan'] = tableData[16].trim();
networkPortRowArr['action'] = "edit";
this.networkPortObjAssign.push(networkPortRowArr);
} else
continue;
}
}
}
if (tableName == "portChannelTable") {
this.networkPortChObjAssign = [];
if (this.editList.length > 0) {
for (var s = 0; s < this.editList.length; s++) {
var tableData = this.editList[s];
if (tableData[0].trim() == tableName) {
var networkPortChRowArr = [];
networkPortChRowArr['networkPortChId'] = tableData[1];
networkPortChRowArr['networkPortChMember'] = tableData[2];
networkPortChRowArr['networkPortChStatus'] = tableData[3].trim();
networkPortChRowArr['networkPortChDesc'] = tableData[4];
networkPortChRowArr['networkPortChTrusted'] = tableData[5];
networkPortChRowArr['networkPortChMode'] = tableData[6];
var networkPortChTrunkVlan = '';
if (tableData[6] == 'trunk') {
networkPortChTrunkVlan = tableData[8];
networkPortChRowArr['networkPortChNativeVlan'] = tableData[7];
networkPortChRowArr['networkPortChAccessVlan'] = "";
} else {
networkPortChRowArr['networkPortChAccessVlan'] = tableData[7];
networkPortChRowArr['networkPortChNativeVlan'] = "";
}
networkPortChRowArr['networkPortChTrunkVlan'] = networkPortChTrunkVlan;
networkPortChRowArr['networkPortChFast'] = tableData[9];
networkPortChRowArr['networkChPortBpdu'] = tableData[10];
if (tableData[11] != "" && tableData[12] != "") {
networkPortChRowArr['networkPortChAclSession'] = tableData[11] + " session vlan " + tableData[12];
} else if (tableData[11] != "" && tableData[12] == "") {
networkPortChRowArr['networkPortChAclSession'] = tableData[11] + " session";
} else if (tableData[11] == "" && tableData[12] == "") {
networkPortChRowArr['networkPortChAclSession'] = "";
}
networkPortChRowArr['networkPortChJumboMtu'] = tableData[13];
networkPortChRowArr['networkPortChTrustVlan'] = tableData[14].trim();
networkPortChRowArr['action'] = "edit";
this.networkPortChObjAssign.push(networkPortChRowArr);
} else
continue;
}
}
}
if (tableName == "rnpTunnelTable") {
this.networkTunnelObjAssign = [];
if (this.deleteList.length > 0) {
for (var s = 0; s < this.deleteList.length; s++) {
var tableData = this.deleteList[s];
if (tableData[0].trim() == tableName) {
var networkTunnelRowArr = [];
networkTunnelRowArr['networkTunnelId'] = tableData[1];
networkTunnelRowArr['networkTunnelSrc'] = (tableData[2] == "switch-ip") ? "controller-ip" : tableData[2];
networkTunnelRowArr['networkTunnelDest'] = tableData[3];
networkTunnelRowArr['networkTunnelMode'] = tableData[4];
if ((tableData[5].indexOf('-')) > 0) {
var heartBeat = tableData[5].split('-');
networkTunnelRowArr['networkTunnelHeartbeatInterval'] = heartBeat[1];
networkTunnelRowArr['networkTunnelHeartbeatRetries'] = heartBeat[0];
networkTunnelRowArr['networkTunnelKeepAlive'] = "tunnel HeartBeat"
} else {
networkTunnelRowArr['networkTunnelKeepAlive'] = tableData[5];
}
networkTunnelRowArr['networkTunnelRangeValue'] = tableData[6];
if (tableData[6] != "") {
networkTunnelRowArr['networkTunnelStartIP'] = tableData[6].split("-")[0].trim();
networkTunnelRowArr['networkTunnelEndIP'] = tableData[6].split("-")[1].split("/")[0].trim();
networkTunnelRowArr['networkTunnelRange'] = 1;
}
networkTunnelRowArr['networkTunnelMTUValue'] = tableData[7];
networkTunnelRowArr['networkTunnelTrustedValue'] = tableData[8];
networkTunnelRowArr['networkTunnelRouteAclName'] = tableData[9];
networkTunnelRowArr['ospfAreaIp'] = tableData[10].trim();
networkTunnelRowArr['action'] = "delete";
this.networkTunnelObjAssign.push(networkTunnelRowArr);
} else
continue;
}
}
if (this.addList.length > 0) {
for (var s = 0; s < this.addList.length; s++) {
var tableData = this.addList[s];
if (tableData[0].trim() == tableName) {
var networkTunnelRowArr = [];
networkTunnelRowArr['networkTunnelId'] = tableData[1];
networkTunnelRowArr['networkTunnelSrc'] = (tableData[2] == "switch-ip") ? "controller-ip" : tableData[2];
networkTunnelRowArr['networkTunnelDest'] = tableData[3];
if (tableData[4]) {
var modeArr = tableData[4].split(" ");
networkTunnelRowArr['networkTunnelMode'] = modeArr[0];
if (modeArr[0] == "ip" || modeArr[0] == "ipv6") {
networkTunnelRowArr['networkTunnelIPValue'] = modeArr[1];
networkTunnelRowArr['networkTunnelNetmaskValue'] = modeArr[3] ? modeArr[3] : "";
} else if (modeArr.indexOf('vlan') > -1) {
networkTunnelRowArr['networkTunnelVlanValue'] = modeArr[1] + " " + modeArr[2];
}
}
if ((tableData[5].indexOf('-')) > 0) {
var heartBeat = tableData[5].split('-');
networkTunnelRowArr['networkTunnelHeartbeatInterval'] = heartBeat[1];
networkTunnelRowArr['networkTunnelHeartbeatRetries'] = heartBeat[0];
networkTunnelRowArr['networkTunnelKeepAlive'] = "tunnel HeartBeat"
} else {
networkTunnelRowArr['networkTunnelKeepAlive'] = tableData[5];
}
networkTunnelRowArr['networkTunnelRangeValue'] = tableData[6];
if (tableData[6] != "") {
networkTunnelRowArr['networkTunnelStartIP'] = tableData[6].split("-")[0].trim();
networkTunnelRowArr['networkTunnelEndIP'] = tableData[6].split("-")[1].split("/")[0].trim();
networkTunnelRowArr['networkTunnelRange'] = 1;
}
networkTunnelRowArr['networkTunnelMTUValue'] = tableData[7];
networkTunnelRowArr['networkTunnelTrustedValue'] = tableData[8];
networkTunnelRowArr['networkTunnelRouteAclName'] = tableData[9];
networkTunnelRowArr['ospfAreaIp'] = tableData[10].trim();
networkTunnelRowArr['action'] = "add";
this.networkTunnelObjAssign.push(networkTunnelRowArr);
} else
continue;
}
}
if (this.editList.length > 0) {
for (var s = 0; s < this.editList.length; s++) {
var tableData = this.editList[s];
if (tableData[0].trim() == tableName) {
var networkTunnelRowArr = [];
networkTunnelRowArr['networkTunnelId'] = tableData[1];
networkTunnelRowArr['networkTunnelSrc'] = (tableData[2] == "switch-ip") ? "controller-ip" : tableData[2];
networkTunnelRowArr['networkTunnelDest'] = tableData[3];
if (tableData[4]) {
var modeArr = tableData[4].split(" ");
networkTunnelRowArr['networkTunnelMode'] = modeArr[0];
if (modeArr[0] == "ip" || modeArr[0] == "ipv6") {
networkTunnelRowArr['networkTunnelIPValue'] = modeArr[1];
networkTunnelRowArr['networkTunnelNetmaskValue'] = modeArr[3] ? modeArr[3] : "";
} else if (modeArr.indexOf('vlan') > -1) {
networkTunnelRowArr['networkTunnelVlanValue'] = modeArr[1] + " " + modeArr[2];
}
}
if ((tableData[5].indexOf('-')) > 0) {
var heartBeat = tableData[5].split('-');
networkTunnelRowArr['networkTunnelHeartbeatInterval'] = heartBeat[1];
networkTunnelRowArr['networkTunnelHeartbeatRetries'] = heartBeat[0];
networkTunnelRowArr['networkTunnelKeepAlive'] = "tunnel HeartBeat"
} else {
networkTunnelRowArr['networkTunnelKeepAlive'] = tableData[5];
}
networkTunnelRowArr['networkTunnelRangeValue'] = tableData[6];
if (tableData[6] != "") {
networkTunnelRowArr['networkTunnelStartIP'] = tableData[6].split("-")[0].trim();
networkTunnelRowArr['networkTunnelEndIP'] = tableData[6].split("-")[1].split("/")[0].trim();
networkTunnelRowArr['networkTunnelRange'] = 1;
}
networkTunnelRowArr['networkTunnelMTUValue'] = tableData[7];
networkTunnelRowArr['networkTunnelTrustedValue'] = tableData[8];
networkTunnelRowArr['networkTunnelRouteAclName'] = tableData[9];
networkTunnelRowArr['ospfAreaIp'] = tableData[10].trim();
networkTunnelRowArr['action'] = "edit";
this.networkTunnelObjAssign.push(networkTunnelRowArr);
} else
continue;
}
}
}
if (tableName == "dialerTable") {
this.networkDialerRowObjAssign = [];
if (this.addList.length > 0) {
for (var s = 0; s < this.addList.length; s++) {
var tableData = this.addList[s];
if (tableData[0].trim() == tableName) {
var networkDialerRowArr = [];
networkDialerRowArr['networkDialerGroup'] = tableData[1].trim();
networkDialerRowArr['networkDialerInitStr'] = tableData[2].trim();
networkDialerRowArr['networkDialerDialStr'] = tableData[3].trim();
networkDialerRowArr['action'] = "add";
this.networkDialerRowObjAssign.push(networkDialerRowArr);
} else
continue;
}
}
if (this.editList.length > 0) {
for (var s = 0; s < this.editList.length; s++) {
var tableData = this.editList[s];
if (tableData[0].trim() == tableName) {
var networkDialerRowArr = [];
networkDialerRowArr['networkDialerGroup'] = tableData[1].trim();
networkDialerRowArr['networkDialerInitStr'] = tableData[2].trim();
networkDialerRowArr['networkDialerDialStr'] = tableData[3].trim();
networkDialerRowArr['action'] = "edit";
this.networkDialerRowObjAssign.push(networkDialerRowArr);
} else
continue;
}
}
if (this.deleteList.length > 0) {
for (var s = 0; s < this.deleteList.length; s++) {
var tableData = this.deleteList[s];
if (tableData[0].trim() == tableName) {
var networkDialerRowArr = [];
networkDialerRowArr['networkDialerGroup'] = tableData[1].trim();
networkDialerRowArr['networkDialerInitStr'] = tableData[2].trim();
networkDialerRowArr['networkDialerDialStr'] = tableData[3].trim();
networkDialerRowArr['action'] = "delete";
this.networkDialerRowObjAssign.push(networkDialerRowArr);
} else
continue;
}
}
}
if (tableName == "cellularTable") {
this.networkCellularRowObjAssign = [];
if (this.addList.length > 0) {
for (var s = 0; s < this.addList.length; s++) {
var tableData = this.addList[s];
if (tableData[0].trim() == tableName) {
var networkCellularRowArr = [];
networkCellularRowArr['networkCellularName'] = tableData[1].trim();
networkCellularRowArr['networkCellularVendor'] = tableData[2].trim();
networkCellularRowArr['networkCellularProduct'] = tableData[3].trim();
networkCellularRowArr['networkCellularSerialNo'] = tableData[4].trim();
networkCellularRowArr['networkCellularDialer'] = tableData[5].trim();
networkCellularRowArr['networkCellularTTY'] = tableData[6].trim();
networkCellularRowArr['networkCellularDriver'] = tableData[7].trim();
networkCellularRowArr['networkCellularPriority'] = tableData[8].trim();
networkCellularRowArr['networkCellularModeSwitch'] = tableData[9].trim();
if ((tableData[9].indexOf('/')) > 0) {
var modeSwitch = tableData[9].split('/');
networkCellularRowArr['networkCellularModeSwitch'] = modeSwitch[0];
networkCellularRowArr['networkCellularModeSwitchParam'] = modeSwitch[1];
}
networkCellularRowArr['action'] = "add";
this.networkCellularRowObjAssign.push(networkCellularRowArr);
} else
continue;
}
}
if (this.editList.length > 0) {
for (var s = 0; s < this.editList.length; s++) {
var tableData = this.editList[s];
if (tableData[0].trim() == tableName) {
var networkCellularRowArr = [];
networkCellularRowArr['networkCellularName'] = tableData[1].trim();
networkCellularRowArr['networkCellularVendor'] = tableData[2].trim();
networkCellularRowArr['networkCellularProduct'] = tableData[3].trim();
networkCellularRowArr['networkCellularSerialNo'] = tableData[4].trim();
networkCellularRowArr['networkCellularDialer'] = tableData[5].trim();
networkCellularRowArr['networkCellularTTY'] = tableData[6].trim();
networkCellularRowArr['networkCellularDriver'] = tableData[7].trim();
networkCellularRowArr['networkCellularPriority'] = tableData[8].trim();
networkCellularRowArr['networkCellularModeSwitch'] = tableData[9].trim();
if ((tableData[9].indexOf('/')) > 0) {
var modeSwitch = tableData[9].split('/');
networkCellularRowArr['networkCellularModeSwitch'] = modeSwitch[0];
networkCellularRowArr['networkCellularModeSwitchParam'] = modeSwitch[1];
}
networkCellularRowArr['action'] = "edit";
this.networkCellularRowObjAssign.push(networkCellularRowArr);
} else
continue;
}
}
if (this.deleteList.length > 0) {
for (var s = 0; s < this.deleteList.length; s++) {
var tableData = this.deleteList[s];
if (tableData[0].trim() == tableName) {
var networkCellularRowArr = [];
networkCellularRowArr['networkCellularName'] = tableData[1].trim();
networkCellularRowArr['networkCellularVendor'] = tableData[2].trim();
networkCellularRowArr['networkCellularProduct'] = tableData[3].trim();
networkCellularRowArr['networkCellularSerialNo'] = tableData[4].trim();
networkCellularRowArr['networkCellularDialer'] = tableData[5].trim();
networkCellularRowArr['networkCellularTTY'] = tableData[6].trim();
networkCellularRowArr['networkCellularDriver'] = tableData[7].trim();
networkCellularRowArr['networkCellularPriority'] = tableData[8].trim();
networkCellularRowArr['networkCellularModeSwitch'] = tableData[9].trim();
if ((tableData[9].indexOf('/')) > 0) {
var modeSwitch = tableData[9].split('/');
networkCellularRowArr['networkCellularModeSwitch'] = modeSwitch[0];
networkCellularRowArr['networkCellularModeSwitchParam'] = modeSwitch[1];
}
networkCellularRowArr['action'] = "delete";
this.networkCellularRowObjAssign.push(networkCellularRowArr);
} else
continue;
}
}
}
if (tableName == "startingRouteTable") {
this.routingStaticRowObjAssign = [];
if (this.deleteList.length > 0) {
for (var s = 0; s < this.deleteList.length; s++) {
var tableData = this.deleteList[s];
if (tableData[0].trim() == tableName) {
var routingStatic = [];
routingStatic['routingDestIp'] = tableData[1].trim();
routingStatic['routingDestMaskIp'] = tableData[2].trim();
var nxtHopArr = tableData[3].split("Cost");
if ((nxtHopArr != "") && (nxtHopArr[1])) {
routingStatic['routingNextHop'] = nxtHopArr[0].trim() + " " + nxtHopArr[1].trim();
} else {
routingStatic['routingNextHop'] = tableData[3].trim();
}
routingStatic['routingIpsec'] = tableData[4];
routingStatic['action'] = "delete";
this.routingStaticRowObjAssign.push(routingStatic);
} else
continue;
}
}
if (this.addList.length > 0) {
for (var s = 0; s < this.addList.length; s++) {
var tableData = this.addList[s];
if (tableData[0].trim() == tableName) {
var routingStatic = [];
routingStatic['routingDestIp'] = tableData[1].trim();
routingStatic['routingDestMaskIp'] = tableData[2].trim();
var nxtHopArr = tableData[3].split("Cost");
if ((nxtHopArr != "") && (nxtHopArr[1])) {
routingStatic['routingNextHop'] = nxtHopArr[0].trim() + " " + nxtHopArr[1].trim();
} else {
routingStatic['routingNextHop'] = tableData[3].trim();
}
routingStatic['routingIpsec'] = tableData[4];
routingStatic['action'] = "add";
this.routingStaticRowObjAssign.push(routingStatic);
} else
continue;
}
}
if (this.editList.length > 0) {
for (var s = 0; s < this.editList.length; s++) {
var tableData = this.editList[s];
if (tableData[0].trim() == tableName) {
var routingStatic = [];
routingStatic['routingDestIp'] = tableData[1].trim();
routingStatic['routingDestMaskIp'] = tableData[2].trim();
var nxtHopArr = tableData[3].split("Cost");
if ((nxtHopArr != "") && (nxtHopArr[1])) {
routingStatic['routingNextHop'] = nxtHopArr[0].trim() + " " + nxtHopArr[1].trim();
} else {
routingStatic['routingNextHop'] = tableData[3].trim();
}
routingStatic['routingIpsec'] = tableData[4];
routingStatic['action'] = "edit";
this.routingStaticRowObjAssign.push(routingStatic);
} else
continue;
}
}
}
if (tableName == "dhcpTable") {
this.routingDhcpRowObjAssign = [];
if (this.deleteList.length > 0) {
for (var s = 0; s < this.deleteList.length; s++) {
var tableData = this.deleteList[s];
if (tableData[0].trim() == tableName) {
var routingDhcp = [];
routingDhcp['routingDhcpVlan'] = tableData[1].trim();
routingDhcp['routingDhcpPool'] = tableData[2].trim();
routingDhcp['routingDhcpDomain'] = tableData[3].trim();
routingDhcp['routingDns'] = tableData[4].trim();
routingDhcp['routingDhcpRange'] = tableData[5].trim();
if (tableData[5] != "") {
routingDhcp['routingDhcpStartIP'] = tableData[5].split("-")[0].trim();
routingDhcp['routingDhcpEndIP'] = tableData[5].split("-")[1].split("/")[0].trim();
routingDhcp['routingDhcpRange'] = tableData[5].split("-")[1].split("/")[1].trim();
}
routingDhcp['routingIPhelper'] = tableData[6].trim();
if (tableData[7] != "" && (tableData[7].match(new RegExp(/(.*) Days (.*) Hours (.*) Minutes (.*) /)))) {
routingDhcp['lease'] = (RegExp.$1) + " " + (RegExp.$2) + " " + (RegExp.$3) + " " + (RegExp.$4);
} else {
routingDhcp['lease'] = "";
}
if (tableData[9] != "") {
routingDhcp['option'] = tableData[9];
} else {
routingDhcp['option'] = "";
}
routingDhcp['action'] = "delete";
this.routingDhcpRowObjAssign.push(routingDhcp);
} else
continue;
}
}
if (this.addList.length > 0) {
for (var s = 0; s < this.addList.length; s++) {
var tableData = this.addList[s];
if (tableData[0].trim() == tableName) {
var routingDhcp = [];
routingDhcp['routingDhcpVlan'] = tableData[1].trim();
routingDhcp['routingDhcpPool'] = tableData[2].trim();
routingDhcp['routingDhcpDomain'] = tableData[3].trim();
routingDhcp['routingDns'] = tableData[4].trim();
routingDhcp['routingDhcpRange'] = tableData[5].trim();
if (tableData[5] != "") {
routingDhcp['routingDhcpStartIP'] = tableData[5].split("-")[0].trim();
routingDhcp['routingDhcpEndIP'] = tableData[5].split("-")[1].split("/")[0].trim();
routingDhcp['routingDhcpRange'] = tableData[5].split("-")[1].split("/")[1].trim();
}
routingDhcp['routingIPhelper'] = tableData[6].trim();
if (tableData[7] != "" && (tableData[7].match(new RegExp(/(.*) Days (.*) Hours (.*) Minutes (.*) /)))) {
routingDhcp['lease'] = (RegExp.$1) + " " + (RegExp.$2) + " " + (RegExp.$3) + " " + (RegExp.$4);
} else {
routingDhcp['lease'] = "";
}
if (tableData[9] != "") {
routingDhcp['option'] = tableData[9];
} else {
routingDhcp['option'] = "";
}
routingDhcp['action'] = "add";
this.routingDhcpRowObjAssign.push(routingDhcp);
} else
continue;
}
}
if (this.editList.length > 0) {
for (var s = 0; s < this.editList.length; s++) {
var tableData = this.editList[s];
if (tableData[0].trim() == tableName) {
var routingDhcp = [];
routingDhcp['routingDhcpVlan'] = tableData[1].trim();
routingDhcp['routingDhcpPool'] = tableData[2].trim();
routingDhcp['routingDhcpDomain'] = tableData[3].trim();
routingDhcp['routingDns'] = tableData[4].trim();
routingDhcp['routingDhcpRange'] = tableData[5].trim();
if (tableData[5] != "") {
routingDhcp['routingDhcpStartIP'] = tableData[5].split("-")[0].trim();
routingDhcp['routingDhcpEndIP'] = tableData[5].split("-")[1].split("/")[0].trim();
routingDhcp['routingDhcpRange'] = tableData[5].split("-")[1].split("/")[1].trim();
}
routingDhcp['routingIPhelper'] = tableData[6].trim();
if (tableData[7] != "" && (tableData[7].match(new RegExp(/(.*) Days (.*) Hours (.*) Minutes (.*) /)))) {
routingDhcp['lease'] = (RegExp.$1) + " " + (RegExp.$2) + " " + (RegExp.$3) + " " + (RegExp.$4);
} else {
routingDhcp['lease'] = "";
}
if (tableData[9] != "") {
routingDhcp['option'] = tableData[9];
} else {
routingDhcp['option'] = "";
}
routingDhcp['action'] = "edit";
this.routingDhcpRowObjAssign.push(routingDhcp);
} else
continue;
}
}
}
if (tableName == "rnpIpsecTable") {
this.vpnIpsecObjAssign = [];
if (this.deleteList.length > 0) {
for (var s = 0; s < this.deleteList.length; s++) {
var tableData = this.deleteList[s];
if (tableData[0].trim() == tableName) {
var vpnIpsec = [];
vpnIpsec['name'] = tableData[1];
vpnIpsec['dstNat'] = tableData[2];
vpnIpsec['dstSubnetMsk'] = tableData[3];
vpnIpsec['priority'] = tableData[5];
vpnIpsec['status'] = tableData[6];
vpnIpsec['srcNat'] = tableData[7];
vpnIpsec['srcSubnetMsk'] = tableData[8];
vpnIpsec['peerGateway'] = tableData[9];
vpnIpsec['peerCert'] = tableData[10];
vpnIpsec['securityLifetimeSec'] = tableData[11];
vpnIpsec['securityLifetimeSecDef'] = tableData[12];
vpnIpsec['securityLifetimeKB'] = tableData[13];
vpnIpsec['securityLifetimeKBDef'] = tableData[14];
vpnIpsec['version'] = tableData[15];
vpnIpsec['ikevPolicies'] = tableData[16];
vpnIpsec['vlan'] = tableData[17];
vpnIpsec['pfs'] = tableData[18];
vpnIpsec['preConnect'] = tableData[19];
vpnIpsec['trustedTunnel'] = tableData[20];
vpnIpsec['enforceNatt'] = tableData[21];
vpnIpsec['transformSet'] = tableData[22];
vpnIpsec['dynamicPeer'] = tableData[23];
vpnIpsec['dynamicPeerInit'] = tableData[24];
vpnIpsec['dynamicPeerInitFqdn'] = tableData[25];
vpnIpsec['dynamicPeerResp'] = tableData[26];
vpnIpsec['dynamicPeerRespFqdnAllPeer'] = tableData[27];
vpnIpsec['dynamicPeerRespFqdnPerPeerId'] = tableData[28];
vpnIpsec['dynamicPeerRespFqdnPerPeerIdFqdn'] = tableData[29];
vpnIpsec['preSharedKeyStatus'] = tableData[30];
vpnIpsec['preSharedKey'] = tableData[31].trim();
vpnIpsec['certificateStatus'] = tableData[32];
vpnIpsec['serverCert'] = tableData[33];
vpnIpsec['caCert'] = tableData[34];
vpnIpsec['srcType'] = tableData[35];
vpnIpsec['srcNatVlan'] = tableData[36];
vpnIpsec['ipcompression'] = tableData[37];
vpnIpsec['factoryCertAuth'] = tableData[38];
vpnIpsec['dstType'] = tableData[39];
vpnIpsec['action'] = "delete";
this.vpnIpsecObjAssign.push(vpnIpsec);
} else
continue;
}
}
if (this.addList.length > 0) {
for (var s = 0; s < this.addList.length; s++) {
var tableData = this.addList[s];
if (tableData[0].trim() == tableName) {
var vpnIpsec = [];
vpnIpsec['name'] = tableData[1];
vpnIpsec['dstNat'] = tableData[2];
vpnIpsec['dstSubnetMsk'] = tableData[3];
vpnIpsec['priority'] = tableData[5];
vpnIpsec['status'] = tableData[6];
vpnIpsec['srcNat'] = tableData[7];
vpnIpsec['srcSubnetMsk'] = tableData[8];
vpnIpsec['peerGateway'] = tableData[9];
vpnIpsec['peerCert'] = tableData[10];
vpnIpsec['securityLifetimeSec'] = tableData[11];
vpnIpsec['securityLifetimeSecDef'] = tableData[12];
vpnIpsec['securityLifetimeKB'] = tableData[13];
vpnIpsec['securityLifetimeKBDef'] = tableData[14];
vpnIpsec['version'] = tableData[15];
vpnIpsec['ikevPolicies'] = tableData[16];
vpnIpsec['vlan'] = tableData[17];
vpnIpsec['pfs'] = tableData[18];
vpnIpsec['preConnect'] = tableData[19];
vpnIpsec['trustedTunnel'] = tableData[20];
vpnIpsec['enforceNatt'] = tableData[21];
vpnIpsec['transformSet'] = tableData[22];
vpnIpsec['dynamicPeer'] = tableData[23];
vpnIpsec['dynamicPeerInit'] = tableData[24];
vpnIpsec['dynamicPeerInitFqdn'] = tableData[25];
vpnIpsec['dynamicPeerResp'] = tableData[26];
vpnIpsec['dynamicPeerRespFqdnAllPeer'] = tableData[27];
vpnIpsec['dynamicPeerRespFqdnPerPeerId'] = tableData[28];
vpnIpsec['dynamicPeerRespFqdnPerPeerIdFqdn'] = tableData[29];
vpnIpsec['preSharedKeyStatus'] = tableData[30];
vpnIpsec['preSharedKey'] = tableData[31].trim();
vpnIpsec['certificateStatus'] = tableData[32];
vpnIpsec['serverCert'] = tableData[33];
vpnIpsec['caCert'] = tableData[34];
vpnIpsec['srcType'] = tableData[35];
vpnIpsec['srcNatVlan'] = tableData[36];
vpnIpsec['ipcompression'] = tableData[37];
vpnIpsec['factoryCertAuth'] = tableData[38];
vpnIpsec['dstType'] = tableData[39];
vpnIpsec['action'] = "add";
this.vpnIpsecObjAssign.push(vpnIpsec);
} else
continue;
}
}
if (this.editList.length > 0) {
for (var s = 0; s < this.editList.length; s++) {
var tableData = this.editList[s];
if (tableData[0].trim() == tableName) {
var vpnIpsec = [];
vpnIpsec['name'] = tableData[1];
vpnIpsec['dstNat'] = tableData[2];
vpnIpsec['dstSubnetMsk'] = tableData[3];
vpnIpsec['priority'] = tableData[5];
vpnIpsec['status'] = tableData[6];
vpnIpsec['srcNat'] = tableData[7];
vpnIpsec['srcSubnetMsk'] = tableData[8];
vpnIpsec['peerGateway'] = tableData[9];
vpnIpsec['peerCert'] = tableData[10];
vpnIpsec['securityLifetimeSec'] = tableData[11];
vpnIpsec['securityLifetimeSecDef'] = tableData[12];
vpnIpsec['securityLifetimeKB'] = tableData[13];
vpnIpsec['securityLifetimeKBDef'] = tableData[14];
vpnIpsec['version'] = tableData[15];
vpnIpsec['ikevPolicies'] = tableData[16];
vpnIpsec['vlan'] = tableData[17];
vpnIpsec['pfs'] = tableData[18];
vpnIpsec['preConnect'] = tableData[19];
vpnIpsec['trustedTunnel'] = tableData[20];
vpnIpsec['enforceNatt'] = tableData[21];
vpnIpsec['transformSet'] = tableData[22];
vpnIpsec['dynamicPeer'] = tableData[23];
vpnIpsec['dynamicPeerInit'] = tableData[24];
vpnIpsec['dynamicPeerInitFqdn'] = tableData[25];
vpnIpsec['dynamicPeerResp'] = tableData[26];
vpnIpsec['dynamicPeerRespFqdnAllPeer'] = tableData[27];
vpnIpsec['dynamicPeerRespFqdnPerPeerId'] = tableData[28];
vpnIpsec['dynamicPeerRespFqdnPerPeerIdFqdn'] = tableData[29];
vpnIpsec['preSharedKeyStatus'] = tableData[30];
vpnIpsec['preSharedKey'] = tableData[31].trim();
vpnIpsec['certificateStatus'] = tableData[32];
vpnIpsec['serverCert'] = tableData[33];
vpnIpsec['caCert'] = tableData[34];
vpnIpsec['srcType'] = tableData[35];
vpnIpsec['srcNatVlan'] = tableData[36];
vpnIpsec['ipcompression'] = tableData[37];
vpnIpsec['factoryCertAuth'] = tableData[38];
vpnIpsec['dstType'] = tableData[39];
vpnIpsec['action'] = "edit";
this.vpnIpsecObjAssign.push(vpnIpsec);
} else
continue;
}
}
}
if (tableName == "wanTable") {
this.wanRowObjAssign = [];
if (this.deleteList.length > 0) {
for (var s = 0; s < this.deleteList.length; s++) {
var tableData = this.deleteList[s];
if (tableData[0].tableName == tableName) {
var wanRowArr = [];
wanRowArr['uplinkVal'] = tableData[0].uplinkVal;
wanRowArr['app'] = tableData[0].app;
wanRowArr['appName'] = tableData[0].appName;
wanRowArr['bwName'] = tableData[0].bwName;
wanRowArr['cat'] = tableData[0].cat;
wanRowArr['catName'] = tableData[0].catName;
wanRowArr['downstream'] = tableData[0].downstream;
wanRowArr['exclude'] = tableData[0].exclude;
wanRowArr['upstream'] = tableData[0].upstream;
wanRowArr['action'] = "delete";
this.wanRowObjAssign.push(wanRowArr);
} else
continue;
}
}
if (this.addList.length > 0) {
for (var s = 0; s < this.addList.length; s++) {
var tableData = this.addList[s];
if (tableData[0].trim() == tableName) {
var wanRowArr = [];
wanRowArr['uplinkVal'] = tableData.uplinkVal;
wanRowArr['app'] = tableData.app;
wanRowArr['appName'] = tableData.appName;
wanRowArr['bwName'] = tableData.bwName;
wanRowArr['cat'] = tableData.cat;
wanRowArr['catName'] = tableData.catName;
wanRowArr['downstream'] = tableData.downstream;
wanRowArr['exclude'] = tableData.exclude;
wanRowArr['upstream'] = tableData.upstream;
wanRowArr['action'] = "add";
this.wanRowObjAssign.push(wanRowArr);
} else
continue;
}
}
if (this.editList.length > 0) {
for (var s = 0; s < this.editList.length; s++) {
var tableData = this.editList[s];
if (tableData[0].trim() == tableName) {
var wanRowArr = [];
wanRowArr['uplinkVal'] = tableData.uplinkVal;
wanRowArr['app'] = tableData.app;
wanRowArr['appName'] = tableData.appName;
wanRowArr['bwName'] = tableData.bwName;
wanRowArr['cat'] = tableData.cat;
wanRowArr['catName'] = tableData.catName;
wanRowArr['downstream'] = tableData.downstream;
wanRowArr['exclude'] = tableData.exclude;
wanRowArr['upstream'] = tableData.upstream;
wanRowArr['action'] = "edit";
this.wanRowObjAssign.push(wanRowArr);
} else
continue;
}
}
}
if (tableName == "whitelistTable") {
this.whiteListRowObjAssign = [];
if (this.deleteList.length > 0) {
for (var s = 0; s < this.deleteList.length; s++) {
var tableData = this.deleteList[s];
if (tableData[0].trim() == tableName) {
var whiteListRowArr = [];
whiteListRowArr['macAddr'] = tableData[1].trim();
whiteListRowArr['hostname'] = tableData[2].trim();
whiteListRowArr['profileName'] = tableData[3].trim();
whiteListRowArr['action'] = "delete";
this.whiteListRowObjAssign.push(whiteListRowArr);
} else
continue;
}
}
if (this.addList.length > 0) {
for (var s = 0; s < this.addList.length; s++) {
var tableData = this.addList[s];
if (tableData[0].trim() == tableName) {
var whiteListRowArr = [];
whiteListRowArr['macAddr'] = tableData[1].trim();
whiteListRowArr['hostname'] = tableData[2].trim();
whiteListRowArr['profileName'] = tableData[3].trim();
whiteListRowArr['action'] = "add";
this.whiteListRowObjAssign.push(whiteListRowArr);
} else
continue;
}
}
if (this.editList.length > 0) {
for (var s = 0; s < this.editList.length; s++) {
var tableData = this.editList[s];
if (tableData[0].trim() == tableName) {
var whiteListRowArr = [];
whiteListRowArr['macAddr'] = tableData[1].trim();
whiteListRowArr['hostname'] = tableData[2].trim();
whiteListRowArr['profileName'] = tableData[3].trim();
whiteListRowArr['action'] = "edit";
this.whiteListRowObjAssign.push(whiteListRowArr);
} else
continue;
}
}
}
return;
}
var preEl;
var orgBColor;
var orgTColor;
var preBtnLastName = "";
var prevtable = "";
this.SelectRow = function (el, backColor, tableName, evt, btnLastName) {
var evt = evt || window.event;
var target = evt.target ? evt.target : evt.srcElement;
if (target.tagName.toLowerCase() == 'input' || target.tagName.toLowerCase() == "select" || target.tagName.toLowerCase() == "option") {
return;
}
if (tableName == 'rnpTunnelTable') {
document.getElementById('tunnelAddRow').style.display = "none";
selectRowSts = true;
}
if (tableName == 'rnpIpsecTable') {
document.getElementById('ipsecAddRow').style.display = "none";
selectRowSts = true;
}
if (tableName == 'portTable') {
document.getElementById('portAddRow').style.display = "none";
selectRowSts = true;
}
if (tableName == 'portChannelTable') {
document.getElementById('portChannelAddRow').style.display = "none";
selectRowSts = true;
}
if (tableName == 'cellularTable') {
document.getElementById('cellularAddRow').style.display = "none";
selectRowSts = true;
}
if (tableName == 'dhcpTable') {
document.getElementById('dhcpPoolAddRow').style.display = "none";
selectRowSts = true;
}
if (tableName == 'startingRouteTable') {
document.getElementById('RoutingAddRow').style.display = "none";
selectRowSts = true;
}
if (tableName == 'rnpUplinkVlanTable') {
document.getElementById('uplinkAddRow').style.display = "none";
selectRowSts = true;
}
if (selectRowSts) {
if (preBtnLastName != "" && preBtnLastName != btnLastName) {
if (document.getElementsByName("addBtn" + preBtnLastName)[0]) {
if ((tableName == "rnpUserVlanTable" && bulkEditNetwork) || (tableName == "rnpUplinkVlanTable" && bulkEditUplinkVlan)) {
document.getElementsByName("addBtn" + preBtnLastName)[0].setAttribute("disabled", "disabled");
}
}
if (document.getElementsByName("deleteBtn" + preBtnLastName)[0]) {
if (!((tableName == "rnpUserVlanTable" && bulkEditNetwork) || (tableName == "rnpUplinkVlanTable" && bulkEditUplinkVlan))) {
document.getElementsByName("deleteBtn" + preBtnLastName)[0].setAttribute("disabled", "disabled");
}
}
if (document.getElementsByName("editBtn" + preBtnLastName)[0]) {
document.getElementsByName("editBtn" + preBtnLastName)[0].setAttribute("disabled", "disabled");
}
if (document.getElementsByName("cancelBtn" + preBtnLastName)[0]) {
document.getElementsByName("cancelBtn" + preBtnLastName)[0].style.display = "none";
}
if (document.getElementsByName("updateBtn" + preBtnLastName)[0]) {
document.getElementsByName("updateBtn" + preBtnLastName)[0].style.display = "none";
}
this.clearRow(preBtnLastName, prevtable, true);
document.getElementById("selectedRowIndx" + preBtnLastName).value = "";
}
if (typeof (preEl) != 'undefined') {
preEl.className = " ";
}
el.className = "selectedRow"
preEl = el;
preBtnLastName = btnLastName;
prevtable = tableName;
var button = btnLastName;
if (document.getElementsByName("deleteBtn" + button)[0]) {
if (!((tableName == "rnpUserVlanTable" && bulkEditNetwork) || (tableName == "rnpUplinkVlanTable" && bulkEditUplinkVlan))) {
document.getElementsByName("deleteBtn" + button)[0].removeAttribute("disabled");
}
}
if (document.getElementsByName("editBtn" + button)[0]) {
document.getElementsByName("editBtn" + button)[0].removeAttribute("disabled");
}
if (document.getElementsByName("deleteBtn" + button)[0]) {
document.getElementsByName("deleteBtn" + button)[0].style.display = "";
}
if (document.getElementsByName("editBtn" + button)[0]) {
document.getElementsByName("editBtn" + button)[0].style.display = "";
}
if (document.getElementsByName("cancelBtn" + button)[0]) {
document.getElementsByName("cancelBtn" + button)[0].style.display = "none";
}
if (document.getElementsByName("updateBtn" + button)[0]) {
document.getElementsByName("updateBtn" + button)[0].style.display = "none";
}
if (document.getElementsByName("addBtn" + button)[0]) {
if (!((tableName == "rnpUserVlanTable" && bulkEditNetwork) || (tableName == "rnpUplinkVlanTable" && bulkEditUplinkVlan))) {
document.getElementsByName("addBtn" + button)[0].removeAttribute("disabled");
}
}
document.getElementById("selectedRowIndx" + btnLastName).value = el.id;
this.clearRow(btnLastName, tableName);
}
}
this.clearRow = function (btnLastName, tableName, st) {
selectRowSts = true;
RemoteNodeCommonFunc.updateEditVlan(tableName, btnLastName, "", "");
if (st) {
if (document.getElementsByName("deleteBtn" + btnLastName)[0]) document.getElementsByName("deleteBtn" + btnLastName)[0].setAttribute("disabled", "disabled");
if (document.getElementsByName("editBtn" + btnLastName)[0]) document.getElementsByName("editBtn" + btnLastName)[0].setAttribute("disabled", "disabled");
if (document.getElementsByName("deleteBtn" + btnLastName)[0]) document.getElementsByName("deleteBtn" + btnLastName)[0].style.display = "";
if (document.getElementsByName("editBtn" + btnLastName)[0]) document.getElementsByName("editBtn" + btnLastName)[0].style.display = "";
}
}
var preElProfmgmt;
this.SelectRowProfileListTable = function (el, backColor, tableName, evt, hiddenFldName) {
var evt = evt || window.event;
var target = evt.target;
var proflistMgmtTableVal = document.getElementById(tableName).getElementsByTagName("tr");
var selProfName = proflistMgmtTableVal[el.id].getElementsByTagName("td")[0].innerHTML;
if (target.tagName.toLowerCase() == 'a' && target.innerHTML.toLowerCase() == 'not validated') {
remote_node_config.showValidationErr(selProfName);
if (evt.preventDefault) {
evt.preventDefault();
}
return false;
}
this.unselectAllRowProfMgmtTable();
var evt = evt || window.event;
var target = evt.target ? evt.target : evt.srcElement;
if (target.tagName.toLowerCase() == 'input' || target.tagName.toLowerCase() == "select" || target.tagName.toLowerCase() == "option") {
return;
}
if (tableName == 'profListTable') {
if (document.getElementById('newProfPopupClone')) {
document.getElementById('newProfPopupClone').style.display = "none";
}
if (document.getElementById('newProfPopup')) {
document.getElementById('newProfPopup').style.display = "none";
}
selectRowSts = true;
}
if (selectRowSts) {
if (typeof (preElProfmgmt) != 'undefined') {
preElProfmgmt.className = "";
}
el.className = "selectedRow"
preElProfmgmt = el;
document.getElementById(hiddenFldName).value = el.id;
}
remote_node_config.showGroupInfo(selProfName)
this.clearProfilePopUp();
}
this.unselectAllRowProfMgmtTable = function () {
var proflistMgmtTableRow = document.getElementById('profListTable').getElementsByTagName("tr");
var profRowLen = proflistMgmtTableRow.length;
for (var r = 0; r < profRowLen; r++) {
proflistMgmtTableRow[r].className = "pointRow";
}
}
this.clearProfilePopUp = function () {
if (document.getElementById('newProfPopup')) {
document.getElementById('newProflie').value = "New-Group";
}
}
this.onEditRow = function (index, tableName, columnNeedToDisable) {
var vm = document.getElementById(tableName).getElementsByTagName("tr");
var column = vm[index].getElementsByTagName("td");
var headers = vm[0].getElementsByTagName("th");
globalArray = new Array();
var headerInnerHTML = [];
if (tableName === 'rnpVlanTable') {
for (var hix = 0; hix < headers.length; hix++) {
headerInnerHTML[hix] = headers[hix].innerHTML;
}
for (var p = 0; p < column.length; p++) {
globalArray.push(column[p].innerHTML);
if (columnNeedToDisable.indexOf(headerInnerHTML[p]) > -1) {
continue;
}
column[p].innerHTML = "<input type='text' value='" + column[p].innerHTML + "'>";
}
}
if (tableName === 'dialerTable') {
for (var hix = 0; hix < headers.length; hix++) {
headerInnerHTML[hix] = headers[hix].innerHTML;
}
for (var p = 0; p < column.length; p++) {
globalArray.push(column[p].innerHTML);
if (columnNeedToDisable.indexOf(headerInnerHTML[p]) > -1)
continue;
column[p].innerHTML = "<input type='text' value='" + column[p].innerHTML + "'>";
}
}
if (tableName == "startingRouteTable") {
var selIpsec = "",
selIpsecVal = 'false';
globalArray.push(column[0].innerHTML);
if (column[3].innerHTML.match("checkmark.jpg")) {
selIpsec = 'checked';
selIpsecVal = 'true';
}
globalArray.push(column[1].innerHTML);
globalArray.push(column[2].innerHTML);
globalArray.push(column[3].innerHTML);
globalArray.push(selIpsecVal);
column[0].innerHTML = column[0].innerHTML;
column[1].innerHTML = "<input type='yext' value=" + column[1].innerHTML + ">";
column[2].innerHTML = "<input type='text' value=" + column[2].innerHTML + ">";
column[3].innerHTML = "<input type='checkbox' " + selIpsec + " value=" + selIpsecVal + ">";
}
if (tableName == "rnpUserVlanTable") {
var selValnat = "",
selValnatoutside = "",
selValbcmc = "",
selValnatVal = 'false',
selValbcmcVal = 'false',
operStatValArr = ['down', 'up'],
ipTypeValArr = ['', 'dhcp-pool', 'dhcp-client'],
opt = "",
ipOpt = "",
aaaProfOpt, selValipIgmp = '',
selValipIgmpVal = 'false',
selHelperIP = "";
globalArray.push(column[0].innerHTML);
if (column[2].innerHTML.match("checkmark.jpg")) {
selValnat = 'checked';
selValnatVal = 'true';
}
if (column[3].innerHTML.match("checkmark.jpg")) {
selValbcmc = 'checked';
selValbcmcVal = 'true';
}
for (var q = 0; q < operStatValArr.length; q++) {
if (operStatValArr[q] == column[4].innerHTML) {
sel = "selected='selected'";
} else {
sel = "";
}
opt += "<option " + sel + " value=" + operStatValArr[q] + ">" + operStatValArr[q] + "</option>";
}
for (var q = 0; q < ipTypeValArr.length; q++) {
if (ipTypeValArr[q] == column[5].innerHTML) {
sel = "selected='selected'";
} else {
sel = "";
}
ipOpt += "<option " + sel + " value=" + ipTypeValArr[q] + ">" + ipTypeValArr[q] + "</option>";
}
if (column[6].innerHTML.match("checkmark.jpg")) {
selValipIgmp = 'checked';
selValipIgmpVal = 'true';
}
for (var a = 0; a < aaaProfArr.length; a++) {
if (aaaProfArr[a] == column[7].innerHTML) {
sel = "selected='selected'";
} else {
sel = "";
}
aaaProfOpt += "<option " + sel + " value=" + aaaProfArr[a] + ">" + aaaProfArr[a] + "</option>";
}
globalArray.push(column[1].innerHTML);
globalArray.push(selValnatVal);
globalArray.push(selValbcmcVal);
globalArray.push(column[4].innerHTML);
globalArray.push(column[5].innerHTML);
globalArray.push(selValipIgmpVal);
globalArray.push(column[7].innerHTML);
globalArray.push(column[8].innerHTML);
column[0].innerHTML = column[0].innerHTML;
column[1].innerHTML = "<input type='text' value='" + column[1].innerHTML + "'onChange='remote_node_config.saveEditedRow(" + index + ",1," + tableName + ")'>";
column[2].innerHTML = "<input type='checkbox' " + selValnat + " value=" + selValnatVal + " onChange='remote_node_config.saveEditedRow(" + index + ",2," + tableName + ")'>";
column[3].innerHTML = "<input type='checkbox' " + selValbcmc + " value=" + selValbcmcVal + " onChange='remote_node_config.saveEditedRow(" + index + ",3," + tableName + ")'>";
column[4].innerHTML = "<select onChange='remote_node_config.saveEditedRow(" + index + ",4," + tableName + ")'>" + opt + "</select>";
column[5].innerHTML = "<select onChange='remote_node_config.saveEditedRow(" + index + ",5," + tableName + ")'>" + ipOpt + "</select>";
column[6].innerHTML = "<input type='checkbox' " + selValipIgmp + " value=" + selValipIgmpVal + " onChange='remote_node_config.saveEditedRow(" + index + ",6," + tableName + ")'>";
column[7].innerHTML = "<select onChange='remote_node_config.saveEditedRow(" + index + ",7," + tableName + ")'>" + aaaProfOpt + "</select>";
column[8].innerHTML = (isStatic) ? "<input type='text' value='" + column[8].innerHTML + "'onChange='remote_node_config.saveEditedRow(" + index + ",8," + tableName + ")'>" : "N/A";
}
if (tableName == "snmpTrapTable") {
var selIpAddress = "",
snmpVersionValArr = ['', "SNMPv1", "SNMPv2c", "SNMPv3"],
selSecurityName = "",
selEngineId = '',
selUdpPort = '',
snmpTypeValArr = ["", "inform"],
selRetry = '',
selTimeout = '',
opt = '',
opt1 = '';
globalArray.push(column[0].innerHTML);
for (var q = 0; q < snmpVersionValArr.length; q++) {
if (snmpVersionValArr[q] == column[1].innerHTML) {
sel = "selected='selected'";
} else {
sel = "";
}
opt += "<option " + sel + " value=" + snmpVersionValArr[q] + ">" + snmpVersionValArr[q] + "</option>";
}
globalArray.push(column[1].innerHTML);
globalArray.push(column[2].innerHTML);
globalArray.push(column[3].innerHTML);
globalArray.push(column[4].innerHTML);
for (var q = 0; q < snmpTypeValArr.length; q++) {
if (snmpTypeValArr[q] == column[5].innerHTML) {
sel = "selected='selected'";
} else {
sel = "";
}
opt1 += "<option " + sel + " value=" + snmpTypeValArr[q] + ">" + snmpTypeValArr[q] + "</option>";
}
globalArray.push(column[5].innerHTML);
globalArray.push(column[6].innerHTML);
globalArray.push(column[7].innerHTML);
column[0].innerHTML = "<input type='text' value='" + column[0].innerHTML + "'>";
column[1].innerHTML = column[1].innerHTML;
if (column[1].innerHTML == 'SNMPv1') {
column[2].innerHTML = "<input type='text' value='" + column[2].innerHTML + "'>";
column[3].innerHTML = column[3].innerHTML;
column[4].innerHTML = "<input type='text' value='" + column[4].innerHTML + "'>";
column[5].innerHTML = column[5].innerHTML;
column[6].innerHTML = column[6].innerHTML;
column[7].innerHTML = column[7].innerHTML;
} else if (column[1].innerHTML == 'SNMPv2c') {
column[2].innerHTML = "<input type='text' value='" + column[2].innerHTML + "'>";
column[3].innerHTML = column[3].innerHTML;
column[4].innerHTML = "<input type='text' value='" + column[4].innerHTML + "'>";
column[5].innerHTML = "<select>" + opt1 + "</select>";
column[6].innerHTML = "<input type='text' value='" + column[6].innerHTML + "'>";
column[7].innerHTML = "<input type='text' value='" + column[7].innerHTML + "'>";
} else {
column[2].innerHTML = "<input type='text' value='" + column[2].innerHTML + "'>";
column[3].innerHTML = "<input type='text' value='" + column[3].innerHTML + "'>";
column[4].innerHTML = "<input type='text' value='" + column[4].innerHTML + "'>";
column[5].innerHTML = "<select>" + opt1 + "</select>";
column[6].innerHTML = "<input type='text' value='" + column[6].innerHTML + "'>";
column[7].innerHTML = "<input type='text' value='" + column[7].innerHTML + "'>";
}
}
if (tableName == "snmpUserTable") {
var selUserName = "",
snmpUserAuthArr = ['', "MD5", "SHA"],
authPassword = "",
snmpUserPrivacyArr = ["", "DES", "AES"],
privPassword = '',
opt = '',
opt1 = '';
globalArray.push(column[0].innerHTML);
for (var q = 0; q < snmpUserAuthArr.length; q++) {
if (snmpUserAuthArr[q] == column[1].innerHTML) {
sel = "selected='selected'";
} else {
sel = "";
}
opt += "<option " + sel + " value=" + snmpUserAuthArr[q] + ">" + snmpUserAuthArr[q] + "</option>";
}
globalArray.push(column[1].innerHTML);
globalArray.push(column[2].innerHTML);
for (var q = 0; q < snmpUserPrivacyArr.length; q++) {
if (snmpUserPrivacyArr[q] == column[3].innerHTML) {
sel = "selected='selected'";
} else {
sel = "";
}
opt1 += "<option " + sel + " value=" + snmpUserPrivacyArr[q] + ">" + snmpUserPrivacyArr[q] + "</option>";
}
globalArray.push(column[3].innerHTML);
globalArray.push(column[4].innerHTML);
column[0].innerHTML = column[0].innerHTML;
column[1].innerHTML = "<select>" + opt + "</select>";
column[2].innerHTML = "<input type='password' value=''>";
column[3].innerHTML = "<select>" + opt1 + "</select>";
column[4].innerHTML = "<input type='password' value=''>";
}
if (tableName == "rnpRevocationCheckTable") {
var selCertName = "";
var certArr = remote_node_config.getOCSPResponderCert();
var noneMtd = (column[3].innerHTML == "none") ? "selected='selected'" : "";
var ocspMtd = (column[3].innerHTML == "ocsp") ? "selected='selected'" : "";;
var urlString = "";
var opt = "";
var opt1 = "";
opt = "<option value='none'>None</option>";
globalArray.push(column[0].innerHTML);
globalArray.push(column[1].innerHTML);
for (var q = 0; q < certArr.length; q++) {
if (certArr[q] == column[2].innerHTML) {
sel = "selected='selected'";
} else {
sel = "";
}
opt += "<option " + sel + " value=" + certArr[q] + ">" + certArr[q] + "</option>";
}
globalArray.push(column[2].innerHTML);
globalArray.push(column[3].innerHTML);
column[0].innerHTML = column[0].innerHTML
column[1].innerHTML = "<input type='text' value='" + column[1].innerHTML + "'>";
column[2].innerHTML = "<select>" + opt + "</select>";
column[3].innerHTML = "<select><option value='none' " + noneMtd + ">None</option><option value='ocsp' " + ocspMtd + ">Ocsp</option></select>";
}
if (tableName == "whitelistTable") {
var rnpGrpArr = [];
var rnpResult = WebUtil.execXml(WebUtil.execCommandContextXml + "?show branch-config-group");
var dataNode = null;
if (rnpResult != null) {
dataNode = WebUtil.getResult(rnpResult);
}
if (WebUtil.isError(dataNode)) {
return;
}
if (dataNode == null) {
return;
}
var tableNode = dataNode.childNodes[0];
for (var n = 1; n < tableNode.childNodes.length; n++) {
var profileName = tableNode.childNodes[n].childNodes[0].firstChild.nodeValue;
rnpGrpArr.push(profileName);
}
var opt = "";
globalArray.push(column[0].innerHTML);
globalArray.push(column[1].innerHTML);
for (var q = 0; q < rnpGrpArr.length; q++) {
if (rnpGrpArr[q] == column[2].innerHTML) {
sel = "selected='selected'";
} else {
sel = "";
}
opt += "<option " + sel + " value=" + rnpGrpArr[q] + ">" + rnpGrpArr[q] + "</option>";
}
globalArray.push(column[2].innerHTML);
column[0].innerHTML = column[0].innerHTML
column[1].innerHTML = "<input type='text' value='" + column[1].innerHTML + "'>";
column[2].innerHTML = "<select>" + opt + "</select>";
}
}
this.getConfiguredValan = function () {
var vlanInfo = remoteNodeTablesData.onlyVlanData;
allVlans = [];
for (var v = 0; v < vlanInfo.length; v++) {
allVlans.push(parseInt(vlanInfo[v]));
}
var sortedVlanArr = allVlans.sort(function (a, b) {
return a - b;
});
return sortedVlanArr;
}
this.stopEvent = function (evt) {
evt || window.event;
if (evt.stopPropagation) {
evt.stopPropagation();
evt.preventDefault();
} else if (typeof evt.cancelBubble != "undefined") {
evt.cancelBubble = true;
evt.returnValue = false;
}
return false;
}
this.hostTypeSelected = function () {
var vm = document.getElementsByName('SrcType');
if (vm) {
var vm1 = document.getElementById('SrcTypeIp');
var vm2 = document.getElementById('SrcTypeVlan');
var vm3 = document.getElementById('SrcTypeAny');
if (vm1.checked) {
WebUtil.show('srcNatRow', true);
WebUtil.show('srcNatMaskRow', true);
WebUtil.show('srcNatVlanRow', false);
} else if (vm2.checked) {
WebUtil.show('srcNatRow', false);
WebUtil.show('srcNatMaskRow', false);
WebUtil.show('srcNatVlanRow', true);
} else if (vm3.checked) {
WebUtil.show('srcNatRow', false);
WebUtil.show('srcNatMaskRow', false);
WebUtil.show('srcNatVlanRow', false);
}
}
}
this.dstTypeSelected = function () {
var vm = document.getElementsByName('dstType');
if (vm) {
var vm1 = document.getElementById('dstTypeIp');
var vm2 = document.getElementById('dstTypeAny');
if (vm1.checked) {
WebUtil.show('dstNatRow', true);
WebUtil.show('dstNatMaskRow', true);
} else if (vm2.checked) {
WebUtil.show('dstNatRow', false);
WebUtil.show('dstNatMaskRow', false);
}
}
}
this.isUserVlanExistsForUplinkVlaue = function (newUpLinkVlanId) {
var userVlanArr = RemoteNodeValidation.getUserVlan();
for (var u = 0; u < userVlanArr.length; u++) {
if (userVlanArr[u] == newUpLinkVlanId) {
return true;
}
}
return false;
}
this.multiOptionManage = function (action) {
var vm = document.getElementById('poolOptionSelect'),
vm1 = document.getElementById('poolOptionId'),
vm2 = document.getElementsByName('poolOptionType')[0],
vm3 = document.getElementById('poolOptionValue'),
vm1Val = vm1.value.trim(),
vm2Val = vm2.value.trim(),
vm3Val = vm3.value.trim();
if (action == "add") {
if (vm1Val == "" || isNaN(vm1Val) || 255 < vm1Val) {
alert("Please provide a valid Option ID between 0-255.");
vm1.focus();
return;
} else if (vm2Val == "") {
alert("Please select a option type");
vm2.focus();
return;
} else if (vm3Val == "") {
alert("Please provide a option value");
vm3.focus();
return;
} else if (vm2Val == "ip" && WebUtil.validateIPv4(vm3Val) != "") {
alert("Please provide a valid IP address.");
vm3.focus();
return;
} else {
var optVal = " " + vm1Val + " " + vm2Val + " \"" + vm3Val + "\"";
vm.options[vm.options.length] = new Option(optVal, optVal);
vm1.value = vm2.value = vm3.value = "";
}
} else if (action == "delete") {
if (vm) {
if (vm.selectedIndex >= 0) {
var opts = new Array();
for (i = 0; i < vm.options.length; i++) {
if (!vm.options[i].selected)
opts[opts.length] = vm.options[i];
}
vm.options.length = 0;
for (i = 0; i < opts.length; i++) {
vm.options[vm.options.length] = opts[i];
}
}
}
}
}
}
var RemoteNodeCommonFunc = new remote_node_coommonFunc();
