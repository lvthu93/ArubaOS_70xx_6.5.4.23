function cb_driver() {
this.init = function(emode) {
if(emode == "proto") {
CommandBuilder.init();
}
var vm = document.getElementById("cmd_debugging");
if(vm) {
vm.style.display = '';
}
this.dataWrapperInit(emode);
}
this.dataWrapperInit = function(mode) {
var divid="setupdata", vm=null;
if(mode == "proto") {
var xmlPath = (mode && mode == "proto") ? "/screens/wmsi/setupdata.xml" : "/screens/cmnutil/setupdata.xml";
SDModel.dataXMLDoc = WebUtil.execXml(xmlPath);
SDModel.workflowNode = SDModel.dataXMLDoc.getElementsByTagName("workflow")[0];
this.updateTreeNodes();
}
vm = document.getElementById(divid);
if(vm) {
vm.innerHTML = traverseDOMTree(SDModel.workflowNode, 1);
}
return;
}
this.updateTreeNodes = function() {
CommandBuilder.updateTree("licenses");
CommandBuilder.updateTree("lickeys");
CommandBuilder.updateTree("time_ranges", true);
CommandBuilder.updateTree("vlanids");
}
this.cmdWrapper = function(isView) {
var i=0, str="", vm=document.getElementById("commands");
CommandBuilder.checkProfileNames(SDModel.workflowNode);
CommandBuilder.panel = CommandBuilder.getPanel(SDModel.workflowNode);
CommandBuilder.getCmdsFromXml(CommandBuilder.cXmlDoc);
CommandBuilder.build();
for(i=0; i<CommandBuilder.cmdObj.length; i++) {
if(str.length > 0) str += "<br />";
str += (isView) ? "["+i+"]: " : "";
str += unescape(CommandBuilder.cmdObj[i]);
}
if(vm) {
vm.innerHTML = str;
}
return;
}
this.displayContent = function(divId, str) {
var vm = document.getElementById(divId);
if(vm) {
vm.innerHTML = str;
}
return;
}
this.close = function() {
var vm = document.getElementById("cmd_debugging");
if(vm) {
vm.style.display = 'none';
}
}
this.run = function(emode) {
this.init(emode);
this.cmdWrapper();
}
}
var cbDriver = new cb_driver();
