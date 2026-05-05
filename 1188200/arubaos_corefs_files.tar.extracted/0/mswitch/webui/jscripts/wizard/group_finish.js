function group_finish(){
this.htmlStr = null;
this.init= function(){
var apgrp=SetupWizard.getRowData(SetupWizard.currentGroupIndex, "apgroups");
var grpname = SetupWizard.getDataNode("grpname", apgrp);
var configgrp =grpname.firstChild.nodeValue;
SetupWizard.setMainHeader();
var str =SetupWizard.getHeader();
str += "<p class='paragraphSpacing'><img src='/images/wizard-finish-arrow.gif'>&nbsp;Click the <b>Continue</b> button below to configure Wired LANs for group <span name='apgrps'>"+configgrp+"</span></p>";
str += "<p class='paragraphSpacing'><img src='/images/wizard-finish-arrow.gif'>&nbsp;If you do not wish to configure Wired LANs Wizard or Wireless LANs Wizard, <a href = '#' onClick=\"SetupWizard.chknavigate('FINISH')\">finish now</a>.</p>";
var vm = SetupWizard.getMainPanel();
this.htmlStr = str;
vm.innerHTML = this.htmlStr;
var _tmpstr = "", _wzt = document.getElementById("wzttl");
var _wzs = document.getElementById("wzs");
document.getElementById('apgrps').innerHTML=configgrp;
if(_wzs && _wzt) {
if(isfactoryDefault) {
if(SetupWizard.deploy == "remote") {
_tmpstr = "Wired LANs, Wireless LANs, and RAPs ";
} else if (SetupWizard.en_task_list["config_ap"]) {
_tmpstr = "Wireless LANs, and APs ";
} else {
_tmpstr = "Wireless LANs ";
}
} else {
if(SetupWizard.deploy == "remote") {
_tmpstr = "Wired LANs, and Wireless LANs ";
SetupWizard.skipwired = false;
} else if(SetupWizard.deploy == "default") {
_tmpstr = "Wireless LANs ";
SetupWizard.skipwired = true;
}
}
_wzs.innerHTML = _tmpstr;
_wzt.innerHTML = _tmpstr;
}
}
this.writeDataXML=function(){}
this.summary=function(){}
this.validate=function(){
return true;
}
}
