var initstart=false;
function wired_fwdmode() {
SetupWizard.cfgnode = SetupWizard.basiccfgnode;
this.getTblNode = function(){
var tbl = SetupWizard.basiccfgnode;
this.wired_lan = true;
return tbl;
}
this.summary = function(port) {
var wlan;var str = "";
if (port) {
var basiccfgid = SetupWizard.getDataValue("basiccfgid", port);
wlan = WLModel.getBasiccfgNode(basiccfgid);
}else
wlan = SetupWizard.basiccfgnode;
var getmode = SetupWizard.getDataValue("fwdmode", wlan);
str += SetupWizard.capWords(getmode);
return str;
}
this.setFwdmode = function(setmode){
if(this.resetFlag == true)
var oldprofname = this.resetCfg(setmode);
var basiccfg = SDModel.typedefNode.getElementsByTagName("basiccfg")[0];
var basiccfgChildren = WebUtil.getChildNodes(basiccfg);
var wlanname = WLModel.getWiredlanName();
var bci = WLModel.getUsedBasiccfgIds(wlanname, SetupWizard.wdlCurrentPorts);
for (var i = 0; i < bci[0].length; i++) {
var basiccfgid= bci[0][i];
var node = WLModel.getBasiccfgNode(bci[0][i]);
if(this.resetFlag == true){
this.removeNode(node);
for(var k=0; k<basiccfgChildren.length; k++) {
node.appendChild(basiccfgChildren[k].cloneNode(true));
}
SetupWizard.setDataValue("basiccfgid", basiccfgid,node,true);
if (node.getAttribute('flag') != "add"){
SetupWizard.setDataValue("wap_prof",oldprofname["wap_prof"],node,false);
SetupWizard.setDataValue("elink_prof",oldprofname["elink_prof"],node,false);
}
SetupWizard.basiccfgnode = SetupWizard.cfgnode = node;
}
var fmode = SetupWizard.getDataValue("fwdmode", node);
if (fmode != "" && fmode != setmode) {
var wapprof = SetupWizard.getDataValue("wap_prof", node);
var found=false;
if (wapprof != "default") {
var n = null, ix = 0;
while (n = SetupWizard.getRowData(ix++, "wiredlans", SetupWizard.getDataNode("config_wiredlan"))) {
var m = null, iy = 0;
var wid = SetupWizard.getDataValue("wiredid", n);
if (wid == wlanname) {
continue;
}
while (m=SetupWizard.getRowData(iy++, "selectedports", n)) {
var bid = SetupWizard.getDataValue("basiccfgid", m);
if (bid == basiccfgid) {
found=true;
break;
}
}
}
}
if (!found && wapprof!="default")
SetupWizard.setDataValue("fwdmode", setmode,node)
else {
var n = null, ix = 0, ports=[], cfgs=[];
while (n = SetupWizard.getRowData(ix++, "wiredlans", SetupWizard.getDataNode("config_wiredlan"))) {
var wid = SetupWizard.getDataValue("wiredid", n);
if (wid == wlanname) {
var m=null; iy=0;
while (m=SetupWizard.getRowData(iy++, "selectedports", n)) {
if (SetupWizard.getDataValue("basiccfgid", m)==basiccfgid) {
ports.push(SetupWizard.getDataValue("portnum",m));
}
}
}
}
for (var j=0; j<ports.length; j++) {
var basicid = WLModel.getNewBasiccfgId();
WLModel.setBasiccfgId(basicid, wlanname, [ports[j]], true, basiccfgid);
WLModel.setBasiccfg(basicid, {"fwdmode":setmode, "elink_prof":"", "wap_prof":""});
var $oldNode = $(WLModel.getBasiccfgNode(basiccfgid));
var $newNode = $(WLModel.getBasiccfgNode(basicid));
var needCopy = ["method", "adminstate", "portspeed", "portduplex", "portmode", "native_vlan", "trunkvlan"];
for (var k=0; k<needCopy.length; k++) {
var $propertyNew = $newNode.find(needCopy[k]);
var $propertyOld = $oldNode.find(needCopy[k]);
if ($propertyNew.length && $propertyOld.length) {
$propertyNew.text($propertyOld.text());
}
}
}
}
} else {
SetupWizard.setDataValue("fwdmode", setmode,node)
}
}
}
this.resetCfg = function (setmode){
var portcfgid = SetupWizard.getDataValue("portcfgid",SetupWizard.portcdgnode);
var protcfg = SDModel.typedefNode.getElementsByTagName("portcfg")[0];
var portcfgChildren = WebUtil.getChildNodes(protcfg);
if(SetupWizard.portcdgnode){
this.removeNode(SetupWizard.portcdgnode);
for(var i=0; i<portcfgChildren.length; i++) {
SetupWizard.portcdgnode.appendChild(portcfgChildren[i].cloneNode(true));
}
SetupWizard.setDataValue("portcfgid", portcfgid,SetupWizard.portcdgnode);
}
var oldprofnames=[];
var profNode =  SetupWizard.getDataNode("profilenames",SetupWizard.basiccfgnode)
oldprofnames["wap_prof"] = SetupWizard.getDataValue("wap_prof",profNode);
oldprofnames["elink_prof"] = SetupWizard.getDataValue("elink_prof",profNode);
var Selports =[];
Selports[0]=SetupWizard.wdlCurrentPorts;
WLModel.separateBasiccfgForPorts(WLModel.getWiredlanName(), Selports);
return oldprofnames;
}
}
wired_fwdmode.prototype = new fwdmode();
function wired_auth() {
this.summary = function(port) {
var portcfgNode = null;
var sName = "servers";
if (port) {
var portcfgid = SetupWizard.getDataValue("portcfgid", port);
portcfgNode = WLModel.getPortcfgNode(portcfgid);
} else {
portcfgNode = SetupWizard.portcdgnode;
}
var str = "N/A";
if (SetupWizard.getDataValue("authsrv_code", portcfgNode) != -1) {
var servers = [];
var k = 0, np = [];
while (np = SetupWizard.getRowData(k++, sName, portcfgNode)) {
if (np.getAttribute("flag") != "delete") {
servers.push(SDModel.getRowDataValueNode(np));
}
}
var authMethod = this.convertAuthMethod(SetupWizard.getDataValue('method', portcfgNode));
str = authMethod.length > 0 ? authMethod + "<br />" : "";
str += this.getSummary(servers);
}
return str;
}
}
wired_auth.prototype = new rap_auth();
function wired_captiveportal() {
this.profix="cp_prof";
var wiredlanflow=new wzWiredlanFlow();
SetupWizard.cfgnode = SetupWizard.portcdgnode;
this.setEnableCpReq= function(){
var enable = document.getElementsByName("enablecaptive")[0];
var cpReqCode =wiredlanflow.getCpReq();
if(cpReqCode[0] == wiredlanflow.REQUIRED) {
enable.checked = true;
enable.disabled = (cpReqCode[1] == wiredlanflow.C_DISABLED);
} else if(cpReqCode[0] == wiredlanflow.NOT_REQUIRED) {
enable.checked = false;
enable.disabled = (cpReqCode[1] == wiredlanflow.C_DISABLED);
}
}
this.setauthroleint = function(wlan){
var role_assignment = SetupWizard.getDataNode("role_assignment", wlan);
var newctrls = "Next Generation Policy Enforcement Firewall";
var legacyctrls = "Policy Enforcement Firewall";
var isPefInstalled = SetupWizard.isLicInstalled(newctrls) || SetupWizard.isLicInstalled(legacyctrls);
var wlanname = WLModel.getWiredlanName();
var wiredlogon = this.getProfPrefix(wlan);
if(isPefInstalled) {
SetupWizard.setDataValue("pre_authroleint", wiredlogon+ "-logon", role_assignment, false);
} else {
SetupWizard.setDataValue("pre_authroleint", wiredlogon + "-cp_prof", role_assignment, false);
}
}
this.getProfPrefix = function (wlan) {
var cpprof=SetupWizard.getDataValue("cp_prof", wlan);
if (cpprof=="") {
cpprof=CommandBuilder.genProfileName(this.profix);
SetupWizard.setDataValue("cp_prof", cpprof, wlan);
}
var regExp = new RegExp("^"+this.profix+"-(.*)");
var profprefix = cpprof.match(regExp);
if (profprefix) {
return profprefix[1];
} else {
return cpprof;
}
}
this.getProfName = function (prefix) {
return this.profix+"-"+escape(prefix);
}
this.summary  = function(port) {
var wlan;
if (port) {
var portcfgid = SetupWizard.getDataValue("portcfgid", port);
wlan = WLModel.getPortcfgNode(portcfgid);
}else
wlan = SetupWizard.cfgnode;
if (wlan) {
var cp = SetupWizard.getDataNode("captive_portal", wlan)
var enable = SetupWizard.getDataValue("enable", cp);
var enableStr = (enable=="true")?"Enabled":"Disabled";
return enableStr;
}
return "";
}
}
wired_captiveportal.prototype = new captiveportal();
function wired_rolepolicy() {
var wiredlanflow = new wzWiredlanFlow();
SetupWizard.cfgnode = SetupWizard.portcdgnode;
this.wiredlan = SetupWizard.cfgnode;
var cp = SetupWizard.getDataNode("captive_portal", SetupWizard.cfgnode)
var cpstatus = SetupWizard.getDataValue("enable", cp);
var portcfgid = SetupWizard.getDataValue("portcfgid", this.wiredlan);
var wlanname = WLModel.getWiredlanName();
if(SetupWizard.isLicInstalled("Policy Enforcement Firewall") && cpstatus == "true" ){
var pre_authroleint = SetupWizard.getDataValue("pre_authroleint", this.wiredlan);
if(!this.isRoleExists(pre_authroleint)) {
var newrole = this.cloneRole("logon", pre_authroleint);
SetupWizard.addRowNode("roles", newrole);
}
}
this.getFwdmode = function() {
return SetupWizard.getDataValue("fwdmode", SetupWizard.basiccfgnode);
}
this.getWlanVlanFwdmode = function() {
var fwdmode = SetupWizard.getDataValue("fwdmode", SetupWizard.basiccfgnode);
var wlan_vlan = SetupWizard.getDataValue("native_vlan", SetupWizard.basiccfgnode);
return {"wlan_vlan":wlan_vlan, "fwdmode":fwdmode};
}
this.summary = function(port) {
var wlanRow;
wzWlanFlow.init();
var m=0, n=0, pnum=0, rnum=0;
if (port) {
var portcfgid = SetupWizard.getDataValue("portcfgid", port);
wlanRow = WLModel.getPortcfgNode(portcfgid);
}else
wlanRow = wzWlanFlow.wlan;
var internalguestNode = SetupWizard.getDataNode('internal_guest', wlanRow);
var internal_guest = SetupWizard.getDataValue('type', internalguestNode);
while(nd=SetupWizard.getRowData(m++, "policies")) {
if (nd.getAttribute("flag")!="delete")
pnum++;
}
while(nd=SetupWizard.getRowData(n++, "roles")) {
if (nd.getAttribute("flag")!="delete")
rnum++;
}
var str = rnum + " Roles, "+pnum+" Policies";
return str;
}
}
wired_rolepolicy.prototype = new rolepolicy();
function wired_roleassignment() {
var wiredlanflow=new wzWiredlanFlow()
SetupWizard.cfgnode= SetupWizard.portcdgnode;
this.wiredlan = SetupWizard.portcdgnode;
var cpnode      = SetupWizard.getDataNode("captive_portal", this.wiredlan);
var cp_enabled  = eval(SetupWizard.getDataValue("enable", cpnode));
this.withcp = 	cp_enabled;
var basiccfgs = SetupWizard.basiccfgnode;
var accessctrl = SetupWizard.getDataNode("accessctrl", basiccfgs);
var authmeth = SetupWizard.getDataValue("method",accessctrl);
var newctrls = "Next Generation Policy Enforcement Firewall";
var legacyctrls = "Policy Enforcement Firewall";
this.isPefInstalled = SetupWizard.isLicInstalled(newctrls) || SetupWizard.isLicInstalled(legacyctrls);
this.init = function(){
var vm = SetupWizard.getMainPanel();
SetupWizard.setMainHeader();
var str = SetupWizard.getHeader();
this.wlan = this.wiredlan;
str += "<table width='75%' class='wizard-datatable' cellpadding=0 cellspacing = 0 ><tbody>";
str += this.internal_true(this.wiredlan);
if(authmeth == "user-auth" && this.isPefInstalled){
str += this.auth_config_true(this.wiredlan)
str += "<br/> <div id='policy_div'></div>";
vm.innerHTML = str;
this.initGrid();
} else {
str += "</table>";
vm.innerHTML = str;
}
var policy_div_el = document.getElementById('policy_div');
if(policy_div_el){
policy_div_el.innertHTML = rolePol.getRoleDiv();
rolePol.init();
}
var auth_text = document.getElementById('header_txt');
if(this.isPefInstalled){
var vm = document.getElementById('auth_init_role');
if(authmeth == "static"){
auth_text.innerHTML = "All users connecting through the selected ports will be assigned the role you select from the dropdown list below."
vm.innerHTML="Initial Role: "
}
}
if (SetupWizard.deploy == 'remote'){
var header_text  = new wired_access();
header_text.fillHeader();
}
}
this.initRulesData = function(wlan_node) {
var i=0;
this.dataSrc.length =0;
var nvp=null;
var nodes = SetupWizard.getDataNode("rolerules", this.wiredlan);
for(var i=0;i<nodes.childNodes.length;i++) {
if(nodes.childNodes[i].nodeType != 1) continue;
if(nodes.childNodes[i].getAttribute("flag") == "delete") continue;
nvp = SDModel.getRowDataValueNode(nodes.childNodes[i]);
this.dataSrc.push(nvp);
}
}
this.summary  = function(port) {
var wdlan;
if (port) {
var basiccfgid = SetupWizard.getDataValue("basiccfgid", port);
var accessctrl = SetupWizard.getDataNode("accessctrl", WLModel.getBasiccfgNode(basiccfgid));
authmeth = SetupWizard.getDataValue("method", accessctrl);
var portcfgid = SetupWizard.getDataValue("portcfgid", port);
wdlan = WLModel.getPortcfgNode(portcfgid);
cp_enabled = eval(SetupWizard.getDataValue("enable", SetupWizard.getDataNode("captive_portal", wdlan)));
}else
wdlan = this.wiredlan;
var role_assignment = SetupWizard.getDataNode("role_assignment", wdlan);
var pre_authroleint = SetupWizard.getDataValue("pre_authroleint", wdlan);
var dflt_role = SetupWizard.getDataValue("default_role", role_assignment);
var str ="";
if (authmeth != "static") {
str +="Pre-authentication role: ";
str += cp_enabled ? pre_authroleint : "logon";
}
str +=(authmeth == "static")?"Initial role: ":"<br />Post-authentication role: ";
str +=(dflt_role)?dflt_role:"logon";
return str;
}
this.chkinternal_guest = function(internalnode,wlan){
this.addrolerules(internalnode,wlan);
}
}
wired_roleassignment.prototype = new roleassign();
