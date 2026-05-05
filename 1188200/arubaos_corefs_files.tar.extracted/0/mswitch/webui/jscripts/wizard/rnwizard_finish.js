function bocfinish() {
this.htmlStr = null;
this.init = function(){
var str = "";
str += SetupWizard.displaySummary();
str += "<div id='finishMsgId'>&nbsp;<img src='/images/wizard-finish-arrow.gif'/>&nbsp;&nbsp;Click the Continue button below to specify the Remote Node List.</div>";
str += "<br /><div id='finishMsgId'>&nbsp;<img src='/images/wizard-finish-arrow.gif'/>&nbsp;&nbsp;Click <a href='#' onClick=\"SetupWizard.chknavigate('LOOP')\"  class='blue underlined'>again</a> to specify another Remote Node Group.</div>";
str +="<div id='status_box'></div>";
var vm = SetupWizard.getMainPanel();
this.htmlStr = str;
vm.innerHTML = this.htmlStr;
}
this.validate = function(){
return true;
}
this.writeDataXML = function(){
}
this.summary = function(){
}
}
