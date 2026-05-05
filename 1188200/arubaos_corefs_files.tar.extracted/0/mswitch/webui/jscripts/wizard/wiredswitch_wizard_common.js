function RNPWizardUtil(){
this.updateWorkflowNodeData = function(dataIdWorkflowNode, dataIdPage, fieldType) {
fieldType = fieldType == null ? "fieldId" : fieldType;
var oldVal = WebUtil.trimString(SetupWizard.getDataValue(dataIdWorkflowNode));
var curVal;
if (fieldType == "radio")
curVal=$('input:radio[name='+dataIdPage+']:checked').val();
else if(fieldType == "checkbox")
curVal=$('#' + dataIdPage).attr('checked');
else
curVal = $('#' + dataIdPage).val();
var isEqual = WiredSwitchUtil.validateEqual(oldVal, curVal);
if (!isEqual)
SetupWizard.setDataValue(dataIdWorkflowNode, curVal);
}
}
function WiredSwitchUtil()
{
var xmlDoc = null;
this.loadScreenHelp = function(screenName) {
$("#helpContent")[0].style.display = "block";
if(xmlDoc == null) {
xmlDoc = WebUtil.execXml("/wizard_xml/wiredswitch_config_help.xml");
}
x=xmlDoc.getElementsByTagName(screenName)[0];
x=x.getElementsByTagName("helpText");
$("#txtHolder")[0].innerHTML = x[0].childNodes[0].nodeValue;
}
this.closeHelpWindow = function() {
$("#helpContent").hide();
}
this.appendToString = function(str,val,delim) {
var retStr;
retStr = (str == '') ? val : str+delim+val
return retStr;
}
this.repopulateUI = function(xmlDoc) {
SDModel.typedefNode = xmlDoc.getElementsByTagName("typedef")[0];
SDModel.datasrcNode = xmlDoc.getElementsByTagName("datasrc")[0];
SDModel.workflowNode = xmlDoc.getElementsByTagName("workflow")[0];
SDModel.dataXMLDoc = xmlDoc;
currClass.repopulateUI();
}
this.getSingleArrDiff = function(fromArr,toArr) {
var retArray = new Array();
if(!(fromArr instanceof Array) || !(toArr instanceof Array))
return null;
if(fromArr == null)
return null;
for(var i=0;i<fromArr.length;i++) {
if(this.indexOf(toArr,fromArr[i]) == -1) {
retArray.push(fromArr[i]);
}
}
return retArray;
}
this.indexOf = function(arr,elem) {
for(var i=0;i<arr.length;i++) {
if(arr[i] == elem)
return i;
}
return -1;
}
this.encodeHtmlValue = function(str) {
var retStr = str;
var findReplace = [[/&/g, "&amp;"], [/</g, "&lt;"], [/>/g, "&gt;"]];
for(var i=0;i<findReplace.length;i++)
retStr = retStr.replace(findReplace[i][0], findReplace[i][1]);
return retStr;
}
this.decodeHtmlValue = function(str) {
var retStr = str;
if(typeof(str) != "string")
return retStr;
var findReplace = [[/&amp;/g, "&"], [/&lt;/g, "<"], [/&gt;/g, ">"]];
for(var i=0;i<findReplace.length;i++)
retStr = retStr.replace(findReplace[i][0], findReplace[i][1]);
return retStr;
}
this.getRecordIdx = function(key,val,tagname,nd) {
var node = (nd != null) ? nd : SDModel.workflowNode;
var rootNode = node.getElementsByTagName(tagname)[0];
if(rootNode ==null) return -1;
var rowNodes = WebUtil.getChildNodes(rootNode);
for(var i=0;i<rowNodes.length;i++) {
var currnv = SDModel.getRowDataValueNode(rowNodes[i]);
if(currnv[key] == val)
return i;
}
return -1;
}
this.initSelects = function(selectes, arrValue, selValue) {
selectes.find('option').remove();
for (var i = 0; i < arrValue.length; i++) {
var displayValue;
if((new RegExp(/Enabled|Disabled/).test(arrValue[i]))) {
displayValue = arrValue[i].substring(0,arrValue[i].length-1);
} else {
displayValue = arrValue[i];
}
if(selValue) {
if(selValue == arrValue[i])
selectes.append('<option value="' + arrValue[i] + '" selected>' + displayValue + '</option>');
else
selectes.append('<option value="' + arrValue[i] + '">' + displayValue + '</option>');
} else {
selectes.append('<option value="' + arrValue[i] + '">' + displayValue + '</option>');
}
}
}
this.trimLeadingZero = function(input)
{
var splitString = new Array();
var string = new String(input);
var returnString = '';
var k = 1;
for(var i=0;i<string.length;i++){
splitString[i] = string.substring(i,k);
k++;
}
for (var j=0;j<splitString.length;j++){
if(splitString[j]=='0' ||  splitString[j]==0){
} else {
for(j;j<splitString.length;j++){
returnString = returnString +""+ splitString[j];
}
}
}
return returnString;
}
this.updateTree = function(tagname) {
var idMapping  = new Array();
idMapping['AcctPort'] = 'accport';
idMapping['AuthPort'] = 'authport';
idMapping['FQDN'] = 'fqdn';
idMapping['IP addr'] = 'ip';
idMapping['Name'] = 'srvname';
idMapping['Type'] = 'type';
var xDoc = CommandBuilder.execCmdReturnResult("show aaa authentication-server all");
if(xDoc[0]) {
var obj = CommandBuilder.parseOutput(xDoc[1]);
var xmlReadyObj = CommandBuilder.getObjByTagnames(obj, idMapping, this.authserverfilter);
SDModel.refreshRowDataValue(tagname, xmlReadyObj);
}
}
this.authserverfilter = function(row) {
if(row) {
if(row['Type'] == 'Radius' || row['Type'] == 'Local') {
return false;
}
}
return true;
}
this.getVlanIdFromCommands = function() {
var sxDoc = SDModel.getRawDataByAttrName("cmd", "show vlan");
var sx_obj = CommandBuilder.parseOutput(sxDoc);
var vlans = new Array();
for(var i=0; i<sx_obj.rows.length; i++){
if(WebUtil.trimString(sx_obj.rows[i]['VLAN']) != '')
vlans.push(WiredSwitchUtil.trimLeadingZero(WebUtil.trimString(sx_obj.rows[i]['VLAN'])));
}
return vlans;
}
this.getVlanIdsFromXML = function() {
var vlans = new Array();
var i = 0;
while(np=SetupWizard.getRowData(i, "vlans")) {
if(np.getAttribute("flag")=="delete") {
i++;
continue;
}
var nvp = SetupWizard.getRowDataValue(i++, "vlans");
vlans.push(nvp['vlan_id']);
}
return vlans;
}
this.updateVlanList = function() {
var xDoc = SDModel.getRawDataByAttrName("cmd", "show vlan");
var x_obj = CommandBuilder.parseOutput(xDoc);
if(!x_obj.rows || x_obj.rows.length == 0) {
return;
}
var sxDoc = SDModel.getRawDataByAttrName("cmd", "show ip interface brief");
var sx_obj = CommandBuilder.parseOutput(sxDoc);
var delt = SDModel.getDataNode("vlans");
var rowNodes = delt.getElementsByTagName("row");
for(var i=0;i<rowNodes.length;i++) {
delt.removeChild(rowNodes[i]);
}
var dvlans = new Array();
for(var i=0;i<x_obj.rows.length;i++) {
var nvp = new Array(), vlan_pm=null;
var vlanId = WiredSwitchUtil.trimLeadingZero(WebUtil.trimString(x_obj.rows[i]['VLAN']));
if(WebUtil.trimString(x_obj.rows[i]['VLAN']) == '')
continue;
for(var xz=0;xz<sx_obj.data.length;xz++){
if(sx_obj.data[xz].indexOf("vlan")!=0)
continue;
sx_obj.data[xz] = sx_obj.data[xz].replace(/ +(?= )/g,'');
var ipnetmaskData=sx_obj.data[xz].split(" ");
var ipAddNetMask=ipnetmaskData[2]+"/"+ipnetmaskData[4];
var vlanIdSx_Obj=ipnetmaskData[1];
var ipadd = ipAddNetMask;
if(vlanId ==  vlanIdSx_Obj) {
var ipadd = ipAddNetMask.split('/');
if(ipadd[0] != 'unassigned')
nvp["vlan_ipaddress"] = ipadd[0];
else
nvp["vlan_ipaddress"] = "";
if(ipadd[1] !='unassigned')
nvp["vlan_netmask"] = ipadd[1];
else
nvp["vlan_netmask"] = "";
}else{
nvp["vlan_ipaddress"] = '';
nvp["vlan_netmask"] = '';
}
}
nvp["vlan_id"] = vlanId;
nvp["description"] = WebUtil.trimString(x_obj.rows[i]['Description']);
nvp["vlan_oipaddress"] = '';
var aaa_prof = WebUtil.trimString(x_obj.rows[i]['AAA Profile']);
if(aaa_prof == 'N/A')
aaa_prof = "";
nvp["aaaprofile"] = aaa_prof;
dvlans.push(nvp);
}
for(var i=0;i<dvlans.length;i++) {
var nvp = dvlans[i];
SetupWizard.setRowDataValue(-1, "vlans", nvp, null, false);
}
return;
}
this.validateEqual = function(objA, objB) {
var isEqual = false;
if(objA == objB)
isEqual = true;
return isEqual;
}
this.setMainHeader = function(customHeaderTxt) {
if(SetupWizard.isConfigured)
return;
var subtask = SDModel.subtaskTagname;
var str = "<table border=0 cellspacing=0 cellpadding=0 width=100% >";
str += "<tr height='43px'><td class='dot-bottom-border'><H4>";
if(customHeaderTxt != null) {
str += customHeaderTxt;
} else {
str +=   SetupWizard.getMenuValue('headerTitle', subtask);
}
var name = WebUtil.trimString(SetupWizard.getDataValue('name'));
str=str.replace("My Corvina", name);
str +=   "</H4></td></tr></table>";
var el = document.getElementById("main_header");
if(el) el.innerHTML = str;
}
this.setDefaultVlanId = function(vlad_id) {
var currProfile = null;
var k = 0;
var nd = null;
while(nd = SetupWizard.getRowData(k, "switchingprofiles")) {
var id = k;
var currProfile = SetupWizard.getRowDataValue(k++, "switchingprofiles");
SetupWizard.getRowData(k,"switchingprofiles")
if(nd.getAttribute("flag") !='add')
nd.setAttribute("flag","update");
if(currProfile['allowedvlans'] == vlad_id)
currProfile['allowedvlans'] = 1;
if(currProfile['accessvlan'] == vlad_id)
currProfile['accessvlan'] = 1;
if(currProfile['nativevlan'] == vlad_id)
currProfile['nativevlan'] = 1;
SetupWizard.setRowDataValue(id, "switchingprofiles", currProfile);
}
}
this.gePortsArray = function() {
var array=new Array();
var currPort=null;
var m = 0;
while(currPort = SetupWizard.getRowData(m,"geports")) {
var currPortData = SetupWizard.getRowDataValue(m++,"geports");
if(currPortData['slotport']) {
var port = currPortData['slotport'];
var str = port;
if((port.indexOf('gigabitethernet')!=-1) && (port.indexOf('/') != -1)) {
str = port.replace("gigabitethernet ", "GE-");
array.push(str);
}
}
}
return array;
}
this.trimStringArrays = function(ports) {
var strPorts = "";
if(!ports) {
return  "";
} else {
if(ports.length  > 0 ) {
if(ports.indexOf('|') == 0) {
ports = ports.substring(1, ports.length);
}
}
var ports_list = ports.split("|");
strPorts = ports_list.join(',');
return strPorts;
}
}
this.sortNumber = function(a,b) {
return a - b;
}
this.sortbyNumber = function(arr) {
var sortArr =[];
for (var i=0;i<arr.length;i++) {
sortArr.push(arr[i].substr('GE-'.length));
}
sortArr.sort(this.sortByPorts);
var newStrArr = new Array()
for (var i=0;i<sortArr.length;i++) {
if(sortArr[i] != '') {
var ports = 'GE-'+sortArr[i];
newStrArr.push(ports);
}
}
return newStrArr;
}
this.sortByPorts = function(a, b){
var aPos = a.split('/');
var bPos = b.split('/');
if(aPos[0] == bPos[0]) {
if(aPos[1] == bPos[1]){
if(aPos[2] == bPos[2]){
return 0;
}
else {
return aPos[2] - bPos[2];
}
}
else {
return aPos[1] - bPos[1];
}
} else {
return aPos[0] - bPos[0];
}
}
this.isPortsPresent = function(ports_array, port) {
var valid =  false;
$.each(ports_array, function(x) {
if(ports_array[x] == port)
valid = true;
});
return valid;
}
this.validateAllowedVlans = function($parent, mode) {
var valid = true;
var allowed_vlans = $parent.$input_span.find('input[name=sVlan]').val();
var allowed_vlans_list = allowed_vlans.split(',');
if(allowed_vlans.length == 0) {
SetupWizard.errmsg("Allowed valid list should not empty " , $parent);
return false;
}
var all_vlans= "";
var vlans = mode ? this.getVlanIdFromCommands() : this.getVlanIdsFromXML();
var i=0,j=0;
var vlan = 0;
for(i=0;i<allowed_vlans_list.length;i++) {
for(j=i+1;j<allowed_vlans_list.length;j++) {
if(allowed_vlans_list[i] == allowed_vlans_list[j]) {
SetupWizard.errmsg("Please remove duplicate VLAN IDs", this);
return false;
}
}
}
return valid;
}
this.isNumeric = function(strString) {
var re = new RegExp(/^\d+$/);
return re.test(strString);
}
this.convertMonthToStr = function(month) {
switch(month.toString()) {
case "1": return "Jan"; break;
case "2": return "Feb"; break;
case "3": return "Mar"; break;
case "4": return "Apr"; break;
case "5": return "May"; break;
case "6": return "Jun"; break;
case "7": return "Jul"; break;
case "8": return "Aug"; break;
case "9": return "Sep"; break;
case "10": return "Oct"; break;
case "11": return "Nov"; break;
case "12": return "Dec"; break;
}
}
this.convertStrToMonth = function(moStr) {
switch(moStr) {
case "january":
case "Jan": return 1; break;
case "february":
case "Feb": return 2; break;
case "march":
case "Mar": return 3; break;
case "april":
case "Apr": return 4; break;
case "may":
case "May": return 5; break;
case "june":
case "Jun": return 6; break;
case "july":
case "Jul": return 7; break;
case "august":
case "Aug": return 8; break;
case "september":
case "Sep": return 9; break;
case "october":
case "Oct": return 10; break;
case "november":
case "Nov": return 11; break;
case "december":
case "Dec": return 12; break;
}
}
}
function initializeItemSelector(obj) {
this.$allListElem = obj['allListElem'];
this.$selListElem = obj['selListElem'];
var allValues = obj['allValues'];
var selValues = obj['selValues'];
var $popupElem = obj['popupElem'].$body;
var self = this;
if(typeof(obj['allLabel']) != "undefined")
$(".popUp_body .ports1_6_ports_popup .popuptable tbody tr td:eq(0)")[0].innerHTML = obj['allLabel'];
for (var i=0; i<allValues.length; i++) {
if(WiredSwitchUtil.indexOf(selValues,allValues[i]) != -1) {
$selListElem.append('<option>' + allValues[i] + '</option>');
} else {
$allListElem.append('<option>' + allValues[i] + '</option>');
}
}
var $buttonLt = $popupElem.find('.btn_lt').button({init_state:'disabled'});
var $buttonGt = $popupElem.find('.btn_gt').button({init_state:'disabled'});
var $buttonLtLt = $popupElem.find('.btn_ltlt').button({init_state:'disabled'});
var $buttonGtGt = $popupElem.find('.btn_gtgt').button({init_state:'disabled'});
this.setBtnState = function () {
var currPopup = $popupElem;
var $selected_ports = currPopup.find('select:eq(1)');
var $all_ports =  currPopup.find('select:eq(0)');
var selPorts = $selected_ports.find('option:selected');
var allPorts = $all_ports.find('option:selected');
var sPorts = $selected_ports.find('option');
var aPorts = $all_ports.find('option');
if (selPorts.length > 0) {
$buttonLt[0].button.setState('active');
$buttonLt.find('img').attr('src','/images/wizard-button-lt.gif');
} else {
$buttonLt[0].button.setState('disabled');
$buttonLt.find('img').attr('src','/images/wizard-button-lt-disabled.gif');
}
if (allPorts.length > 0) {
$buttonGt[0].button.setState('active');
$buttonGt.find('img').attr('src','/images/wizard-button-gt.gif');
} else {
$buttonGt[0].button.setState('disabled');
$buttonGt.find('img').attr('src','/images/wizard-button-gt-disabled.gif');
}
if (sPorts.length > 0) {
$buttonLtLt[0].button.setState('active');
$buttonLtLt.find('img').attr('src','/images/wizard-button-ltlt.gif');
} else {
$buttonLtLt[0].button.setState('disabled');
$buttonLtLt.find('img').attr('src','/images/wizard-button-ltlt-disabled.gif');
}
if (aPorts.length > 0) {
$buttonGtGt[0].button.setState('active');
$buttonGtGt.find('img').attr('src','/images/wizard-button-gtgt.gif');
} else {
$buttonGtGt[0].button.setState('disabled');
$buttonGtGt.find('img').attr('src','/images/wizard-button-gtgt-disabled.gif');
}
}
$popupElem.click(function () {self.setBtnState();});
this.btnLt = function () {
this.tag.$selListElem.find('option:selected').removeAttr('selected').appendTo(this.tag.$allListElem);
self.setBtnState();
this.tag.sortSelect(this.tag.$allListElem);
}
this.btnGt = function () {
this.tag.$allListElem.find('option:selected').removeAttr('selected').appendTo(this.tag.$selListElem);
self.setBtnState();
this.tag.sortSelect(this.tag.$selListElem);
}
this.btnLtLt = function () {
this.tag.$selListElem.find('option').removeAttr('selected').appendTo(this.tag.$allListElem);
self.setBtnState();
this.tag.sortSelect(this.tag.$allListElem);
}
this.btnGtGt = function () {
this.tag.$allListElem.find('option').removeAttr('selected').appendTo(this.tag.$selListElem);
self.setBtnState();
this.tag.sortSelect(this.tag.$selListElem);
}
this.sortSelect = function ($targetObj) {
var arr = [];
var arrPc = [];
$.each($targetObj.find('option'), function () {
var value = $(this).val();
if(value.indexOf('PC') != -1) {
arrPc.push(value);
} else {
arr.push(value);
}
});
arr.sort();
arrPc.sort();
var newArr = [];
newArr = arr;
if (!(arr.length > 0 && (arr[0].indexOf("vlan") == 0 || arr[0].indexOf("loopback") == 0))) {
if (arr.length > 0 && arr[0] == parseInt(arr[0])) {
newArr = arr;
} else {
newArr = WiredSwitchUtil.sortbyNumber(arr);
}
}
$targetObj.find('option').remove();
for (var i=0; i<newArr.length; i++) {
$targetObj.append('<option>' + newArr[i] + '</option>');
}
for (var i=0; i<arrPc.length; i++) {
$targetObj.append('<option>' + arrPc[i] + '</option>');
}
}
this.setBtnState();
$buttonLt[0].button.addHandler(self, 'active', this.btnLt);
$buttonGt[0].button.addHandler(self, 'active', this.btnGt);
$buttonLtLt[0].button.addHandler(self, 'active', this.btnLtLt);
$buttonGtGt[0].button.addHandler(self, 'active', this.btnGtGt);
}
WiredSwitchUtil = new WiredSwitchUtil();
RNPWizardUtil=new RNPWizardUtil();
