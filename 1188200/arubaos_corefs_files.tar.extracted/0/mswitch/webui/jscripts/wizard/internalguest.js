var d_oldenablevalue = null;
function internalguest(){
this.resetFlag = false;
this.htmlStr = null;
this.init = function(){
wzWlanFlow.init();
SetupWizard.setMainHeader();
var str =SetupWizard.getHeader();
str += "<table class='wizard-datatable' cellpadding= 0 cellspacing=0><tbody>";
var wlan=SetupWizard.getRowData(SetupWizard.currRowIndex, "wlans");
var internalguestNode = SetupWizard.getDataNode('internal_guest', wlan);
var internal_guest = "";
var fwdmode = SetupWizard.getDataValue("fwdmode", internalguestNode.parentNode);
if(internalguestNode) {
if((internal_guest = SetupWizard.getDataValue("type", internalguestNode)) == "" ||
fwdmode == "bridge") {
internal_guest = "internal";
}
}
str += "<tr height='22px'><td colspan=2><span class='wizard-labelcell'>"+SetupWizard.getMenuValue('internaltext')+"</span></td></tr>	";
str += "<tr class='wizard-labelcell' height='22px' ><td width='20%'><label id='lbl_Internal' class='alignlabel no-left-margin'>";
str += "<input type='radio' class='radio' value = 'Internal' name='Internal'";
str += (internal_guest == 'internal') ? " checked" : "";
str += " onClick='SetupWizard.currPanelFunc.isUsageChanged();'";
str += " /><span class=='alignlabel'> "+SetupWizard.getMenuValue('internal_type')+"</span></label></td>";
str += "<tr class='wizard-labelcell' height='22px' ><td><label id='lbl_Guest' class='alignlabel'>";
str += "<label class='alignlabel no-left-margin'><input type='radio' class = 'radio' value = 'guest' name='Internal'";
if(wzWlanFlow.fwdmodeval  && wzWlanFlow.fwdmodeval == 'bridge')
str +=" disabled = disabled'";
else
str += (internal_guest == 'guest') ? " checked" : "";
str += " onClick='SetupWizard.currPanelFunc.isUsageChanged();'";
str += " /><span class='alignlabel'> "+SetupWizard.getMenuValue('guest_type')+"</span></label></td></tr>";
str += "<tr><td valign='bottom' class='wizard-errorcell'><br /><span id='err_msg' style='color:#000'></span></td></tr>";
str += "</tbody></table>";
var vm = SetupWizard.getMainPanel();
this.htmlStr = str;
vm.innerHTML = this.htmlStr;
d_oldenablevalue = null;
}
this.validate = function(){
if(!SetupWizard.validateWarnPopup()) {
return false;
}
return true;
}
this.writeDataXML = function(){
var internal_type_check;
if(document.getElementsByName('Internal')[0].checked == true)
internal_type_check = 'internal';
else
internal_type_check = 'guest';
if(this.resetFlag) {
Util.resetWlanRow(internal_type_check);
SetupWizard.getDataValue("fwdmode", wzWlanFlow.wlan);
} else {
var internalguestNode = SetupWizard.getDataNode('internal_guest', wzWlanFlow.wlan);
SetupWizard.setDataValue('type', internal_type_check, internalguestNode);
}
}
this.summary = function(pWlan){
var wlanRow = (pWlan)?pWlan:wzWlanFlow.wlan;
var internalguestNode = SetupWizard.getDataNode('internal_guest', wlanRow);
var internal_guest = SetupWizard.getDataValue('type', internalguestNode);
var str =SetupWizard.capWords(internal_guest);
return str;
}
this.isUsageChanged = function() {
if(wzWlanFlow.internalguest != "") {
var warn = "", usageNode = document.getElementsByName("Internal");
var currUsage = usageNode[0].checked ? "internal" : "guest";
if(wzWlanFlow.internalguest != currUsage) {
this.resetFlag = true;
warn = "WARNING: Selecting "+currUsage+" will cause existing authentication";
if(eval(SetupWizard.getDataValue("enable", wzWlanFlow.wlan))) {
warn += " and captive portal ";
}
warn += " information";
warn += " for "+SetupWizard.getDataValue("ssid", wzWlanFlow.wlan);
warn += " to be discarded.";
SetupWizard.openWarningPopup(warn);
} else {
this.resetFlag = false;
SetupWizard.clearerrmsg(document.getElementById("err_msg"));
}
}
}
}
