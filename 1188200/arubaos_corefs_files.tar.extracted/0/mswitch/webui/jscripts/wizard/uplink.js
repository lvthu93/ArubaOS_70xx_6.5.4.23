var initstartuplink = false;
function uplink() {
var $parentThis = this;
this.tableRule = null;
this.policyRule = new Array();
this.policies = new Array();
this.vlan = new Array();
var policyName = "uplink-firewall";
this.selports_pol = [];
this.orguplinkflg = [];
this.model  = SDModel.getDataValue("model", SDModel.datasrcNode);
this.isUsbCapable = WebUtil.isUSBCapable(this.model);
this.isPefInstalled = SetupWizard.isLicInstalled("Policy Enforcement Firewall");
this.ipAddress = new Array();
this.services = {'svc-ssh': false, 'svc-https' : false, 'svc-snmp' : false, 'svc-dhcp' :  false, 'svc-natt' : false, 'svc-ike' : false, 'svc-esp' : false }
this.init= function(){
if(initstartuplink == false) {
if (!(isfactoryDefault && SetupWizard.deploy == 'remote'))
UpdateControllerData.init();
CommandBuilder.updateTree("roles_policies", true);
if(!isfactoryDefault)
this.updateXMLfromCommands();
initstartuplink = true;
}
this.updateVlans();
this.data= {"mode":"",'uplink_type':(new Array()),
"vlans":(new Array())};
this.prio = {"wired":"", "cell":""};
this.getdata();
SetupWizard.setMainHeader();
var str = SetupWizard.getHeader();
str += "<table width='100%' border='0' class='wizard-datatable' cellspacing='0' cellpadding='0' border='0'>";
str += "<tr> <td>";
str += "<input type='checkbox' class='radio' name='uplink_firewall_en' ";
str += "onClick='SetupWizard.currPanelFunc.toggleFirewallUplnink()' />&nbsp;";
str += "<label id='enFireWall'> Enable Uplink FireWall </label>";
if (!this.isPefInstalled)
str += "&nbsp;&nbsp;&nbsp;&nbsp;Note: Unable to configure uplink firewall because PEF license not installed";
str += "</td></tr>";
str += "</table>";
str += "<div class='lineHeightn2'></div>";
str += "<div id='firewallUplink' style='display:none'> ";
str += "<table width='100%' class='wizard-datatable' cellspacing='0' cellpadding='0' border='0'>";
str += "<tr>";
str += "<td width='105px'> <span> Uplink Ports : </span>  </td> ";
str += "<td> <span id='portsid'> </span>&nbsp;&nbsp; <a id='uplink' class='' href='#'>Edit</a> </td> <td id='uplinkPortEdit'>  <label id='uplinkmsg'> </label> </td>";
str += "</tr>";
str += "</table>";
str += "<table width='100%' border='0' class='wizard-datatable' cellspacing='0' cellpadding='0' id='mgtInterface'>";
str += "<tr> <td colspan='2' class='lineHeightn3'>&nbsp;</td> </tr>";
str += "<tr> <td width='155px'>  <span> Management Interfaces : <span>  </td>";
str += "<td><table class='wizard-datatable' cellspacing='0' cellpadding='0' id = 'mgtInterfaceElement'>";
str += "<tr height='11px'>";
str += "<td width='80'>  <input type='checkbox' class='radio' name='svc_ssh' onClick='SetupWizard.currPanelFunc.toggleSSHInterfaces()' />&nbsp; SSH </td>";
str += "<td width='90'>  <input type='checkbox' class='radio' name='svc_https' onClick='SetupWizard.currPanelFunc.toggleHttpsInterfaces()' />&nbsp; HTTPS </td>";
str += "<td width='100'>  <input type='checkbox' class='radio' name='svc_snmp' onClick='SetupWizard.currPanelFunc.toggleSNMPInterfaces()' />&nbsp; SNMP </td>";
str += "<td width='80'>  <input type='checkbox' class='radio' name='svc_dhcp' onClick='SetupWizard.currPanelFunc.toggleDHCPInterfaces()' />&nbsp; DHCP </td>";
str += "</tr>";
str += "</table>";
str += "</td>";
str += "<tr> <td colspan='2' class='lineHeightn4'>&nbsp;</td> </tr>";
str += "</td> </tr>";
str += "</table>";
str += "<table width='100%' class='wizard-datatable' cellspacing='0' cellpadding='0'  id='arubaInterface'>";
str += "<tr><td width='155px'> <span> Aruba Interfaces :  <span>  </td>";
str += "<td><table class='wizard-datatable' cellspacing='0' cellpadding='0'>";
str += "<tr height='11px'> ";
str += "<td width='80'>  <input type='checkbox' class='radio' name='svc_rap' onClick='SetupWizard.currPanelFunc.toggleRAPInterfaces()' />&nbsp;<lebel> RAP</lebel></td>";
str += "<td width='90'>  <input type='checkbox' class='radio' name='svc_via' onClick='SetupWizard.currPanelFunc.toggleVIAInterfaces()' />&nbsp;<lebel> VIA</lebel></td>";
str += "<td width='100'>  <input type='checkbox' class='radio' name='svc_mac' onClick='SetupWizard.currPanelFunc.toggleVIAMACInterfaces()' />&nbsp;<lebel> VIA Mac</lebel></td>";
str += "<td>  <input type='checkbox' class='radio' name='svc_vpn' onClick='SetupWizard.currPanelFunc.toggleVPNInterfaces()' />&nbsp;<lebel> Site-to-site VPN</lebel></td>";
str += "</tr>";
str += "</table></td>";
str += "</tr>";
str += "</table>";
str += "<table width='100%' class='wizard-datatable' cellspacing='0' cellpadding='0' border='0'>";
str += "<tr> <td class='lineHeightn5'>&nbsp;</td> </tr>";
str += "<tr height='11px'> <td><div id='policyInstruction'>  <label>A Policy named <i> uplink-firewall  </i> will be created based on the checkboxes above. </label> ";
str += "&nbsp;&nbsp;<img id='imgPolicy' src='/images/gpp_arrow_down.gif' />";
str += "<a href='#' onclick='SetupWizard.currPanelFunc.clickShowHidePolicyRuleTable()' name=''  id='ruleContent'>  Show policy rules</a></div></td> </tr>";
str += "<tr height='10px'> <td> </td> </tr>";
str += "<tr height='11px' id='uplinkFirewallTab'> <td> <div id='ruleTable'  style='display:none;width:100%;'>  <div id='table_rules'> </div>  </div> </td> </tr>";
str += "</table>";
str += "</div>";
str += "<table width='100%' class='wizard-datatable' cellspacing='0' cellpadding='0'>";
if(this.isUsbCapable)
str += "<tr height='5px'><td class='dot-bottom-border'> &nbsp;</td></tr>";
str += "</table>";
if(this.isUsbCapable) {
str += "<table width='100%' class='wizard-datatable' cellspacing='0' cellpadding='0'>";
str += "<tr height='15px' class='wizard-labelcell'><td colspan='2'></td></tr>";
str += "<tr height='23px' class='wizard-labelcell'><td colspan='2'>";
str += "<input type='checkbox' class='radio' name='uplink_man_en' ";
str += "onClick='SetupWizard.currPanelFunc.toggleManagerUplnink()' />&nbsp;";
str += "Enable Uplink Manager (used only if you have redundant cellular link)";
str += "</td></tr>";
str += "</table>";
str += "<div id='managerUplink' style='display:none'>";
str += "<table>";
str += "<tr height='10px' class='wizard-labelcell'><td colspan='2'></td></tr>";
str += "<tr height='23px' class='wizard-labelcell'><td>Primary Uplink:</td>";
str += "<td><select name='pri_uplink'";
str += (!isfactoryDefault) ? "onChange='SetupWizard.currPanelFunc.onChangeUplinkType()'":"";
str += ">";
for(i=0; i<this.data["uplink_type"].length; i++) {
str += "<option value='"+this.data["uplink_type"][i]+"'>";
str += SetupWizard.capWords(this.data["uplink_type"][i]);
str += "</option>";
}
str += "</select></td></tr>";
str += "<tr height='23px' class='wizard-labelcell'><td>Secondary Uplink:</td>";
str += "<td><select name='sec_uplink'>";
str += "<option value='none'>None</option>";
for(i=0; i<this.data["uplink_type"].length; i++) {
str += "<option value='"+this.data["uplink_type"][i]+"'>";
str += SetupWizard.capWords(this.data["uplink_type"][i]);
str += "</option>";
}
str += "</select></td></tr>";
if(this.data["mode"] == "standalone" || this.data["mode"] == "master") {
str += "<tr height='23px' class='wizard-labelcell'><td>";
str += "Source of IP address</td><td><select name='lsrc_ipaddr' >";
str += "</select></td></tr>";
}
if(this.data["mode"] == "local") {
str += "<tr height='23px' class='wizard-labelcell'><td>";
str += " VLAN for wired uplink</td><td><select name='lsrc_ipaddr' ";
str += ">";
str += "</select>";
str += "</td></tr>";
}
str += "</table>";
str += "</div>";
}
str += "</div>";
var vm = SetupWizard.getMainPanel();
this.htmlStr = str;
vm.innerHTML = this.htmlStr;
if(this.isUsbCapable) {
this.populateVlans();
this.setUplinkManData();
}
this.buttonEdit = $("#uplink");
this.buttonEdit.click(this.editClick);
var node = SetupWizard.getDataNode("uplink");
this.selUplinkPorts = SetupWizard.getDataValue("uplinkports", node);
policyName = SetupWizard.getDataValue("uplinkpolicyname", node) != '' ? SetupWizard.getDataValue("uplinkpolicyname", node)  : policyName;
this.allPortsArray = $parentThis.getAllPorts();
this.enableFirewall = SetupWizard.getDataValue("uplinkfirewall", node);
if(this.enableFirewall == 'true') {
document.getElementsByName("uplink_firewall_en")[0].checked = true;
}
this.enableUplinkMan = SetupWizard.getDataValue("uplink_man_en");
if(this.enableUplinkMan == 'true') {
document.getElementsByName("uplink_man_en")[0].checked = true;
}
this.initAll();
var uplinkfirewall = node.getElementsByTagName("uplinkfirewall")[0];
var uplinkpolicyname = node.getElementsByTagName("uplinkpolicyname")[0];
if((uplinkfirewall.getAttribute("flag") != "delete") && (uplinkpolicyname.getAttribute("flag") != "delete") && this.enableFirewall == 'true')
this.updateInterfaces();
this.updatePolicy();
this.toggleFirewallUplnink();
if(this.isUsbCapable)
this.toggleManagerUplnink();
if(!this.isPefInstalled) {
if(document.getElementsByName("uplink_firewall_en")) {
document.getElementsByName("uplink_firewall_en")[0].checked = false;
document.getElementsByName("uplink_firewall_en")[0].disabled = true;
document.getElementsByName("uplink_firewall_en")[0].style.color = 'gray';
}
WebUtil.show('firewallUplink', false);
if(document.getElementById("enFireWall")) {
document.getElementById("enFireWall").style.color = 'gray';
}
}
this.updateTableCheckBox();
this.updateUplink(this.selUplinkPorts);
this.checkEmptyList();
}
this.updateTableCheckBox = function() {
this.updateServices();
this.updateServiceMap();
this.updateCheckBox();
}
this.checkEmptyList = function() {
var msg = '';
if(this.selUplinkPorts == '')  {
msg = 'Note: Select at least 1 uplink port to enable Management and Aruba interfaces.';
this.setCheckBoxStatus(true);
document.getElementById("uplinkPortEdit").style.display='block';
} else {
msg = '';
document.getElementById("uplinkPortEdit").style.display='none';
}
document.getElementById('uplinkmsg').innerHTML = msg;
}
this.setCheckBoxStatus = function(isPortEmpty) {
document.getElementsByName("svc_ssh")[0].disabled = isPortEmpty;
document.getElementsByName("svc_https")[0].disabled = isPortEmpty;
document.getElementsByName("svc_snmp")[0].disabled = isPortEmpty;
document.getElementsByName("svc_dhcp")[0].disabled = isPortEmpty;
document.getElementsByName("svc_rap")[0].disabled = isPortEmpty;
document.getElementsByName("svc_via")[0].disabled = isPortEmpty;
document.getElementsByName("svc_mac")[0].disabled = isPortEmpty;
document.getElementsByName("svc_vpn")[0].disabled = isPortEmpty;
}
this.updateServiceMap = function() {
var tableData = $parentThis.tableRule.tablePlugin('getAllData', true);
for(var key in this.services) {
var found = false;
for(var i=0; i< tableData.length ; i++) {
if($.trim(tableData[i]['service']) == key) {
found = true;
break;
}
}
if(found) {
this.services[key] = true;
} else {
this.services[key] = false;
}
}
}
this.updateVlans = function() {
var i=0;
var np=null;
var UpdatedVlanRow_updateVlans = SetupWizard.getUpdatedVlanRow();
while(np=UpdatedVlanRow_updateVlans[i]) {
if(np.getAttribute("flag")=="delete") {
i++;
continue;
}
var nvp = SetupWizard.syncVlanData(i++,UpdatedVlanRow_updateVlans);
this.vlan[nvp['vlan_id']] = new Array();
nvp['vlan_ipaddress'] = nvp['vlan_ipaddress'] !='' && nvp['vlan_netmask'] !='' ? nvp['vlan_ipaddress'] + '/' + nvp['vlan_netmask'] : nvp['vlan_ipaddress'];
this.vlan[nvp['vlan_id']] = nvp;
}
}
this.updatePolicy = function() {
var dpolicies=SDModel.workflowNode.getElementsByTagName("policies")[0];
for(var ipol=0;ipol<dpolicies.childNodes.length;ipol++) {
if(dpolicies.childNodes[ipol].nodeType != 1) continue;
var rnd = dpolicies.childNodes[ipol];
if(rnd.attributes.length > 0) {
if(rnd.getAttribute("flag") == "delete") continue;
}
var name = SetupWizard.getDataValue("policy_name", rnd);
this.policies[name] = new Array();
var tblflag=new Array();
var policyrules=SetupWizard.getDataNode("policyrules", rnd);
for(var ipr=0;ipr<policyrules.childNodes.length;ipr++) {
if(policyrules.childNodes[ipr].nodeType != 1) continue;
var nd = policyrules.childNodes[ipr];
if(nd.getAttribute("flag") == "delete") {
continue;
}
tblflag.push(null);
var children = WebUtil.getChildNodes(nd);
var rules = new Array();
for (var i=0; i<children.length; i++) {
var valnode=children[i].firstChild;
rules[children[i].tagName]=(valnode!=null)?valnode.nodeValue:null;
}
this.policies[name].push(rules);
}
this.policies[name].rowflag=null;
this.policies[name].policyrulesflag = tblflag;
}
}
this.isPolicyPresent = function() {
if(!this.policies[policyName]) {
this.policies[policyName] = new Array();
this.policies[policyName].rowflag= new Array();
this.policies[policyName].policyrulesflag = new Array();
}
}
this.editClick = function() {
if(SetupWizard.validateWarnPopup())
$parentThis.showEditDialog($parentThis.buttonEdit);
}
this.getdata = function(){
var i=0, nvp=null, tmp=null, node=null;
node = SetupWizard.getDataNode("controller_mode");
this.data["mode"] = SetupWizard.getDataValue("mode", node);
node = WebUtil.getChildNodes(SetupWizard.getDataNode("uplink_type", SDModel.datasrcNode));
for(i=0; i<node.length; i++) {
this.data["uplink_type"][i] = node[i].firstChild.nodeValue;
}
node = WebUtil.getChildNodes(SetupWizard.getDataNode("uplink_type", SDModel.datasrcNode));
for(i=0; i<node.length; i++) {
this.data["uplink_type"][i] = node[i].firstChild.nodeValue;
}
this.data["orig_mode"] = SetupWizard.getDataValue("roleinfo", SDModel.datasrcNode);
node = SetupWizard.getDataNode("connectivity");
this.data["wired_vlan"] = SetupWizard.getDataValue("wired_vlan", node);
this.data["uplink_man_en"]  = eval(SetupWizard.getDataValue("uplink_man_en", node));
this.data["primary_uplink"] = SetupWizard.getDataValue("primary_uplink", node);
this.data["secondary_uplink"] = SetupWizard.getDataValue("secondary_uplink", node);
this.prio["wired"] = SetupWizard.getDataValue("wired_priority");
this.prio["cell"]  = SetupWizard.getDataValue("cellular_priority");
i=0;
var UpdatedVlanRow_getData = SetupWizard.getUpdatedVlanRow();
while(node = UpdatedVlanRow_getData[i]) {
if(node.getAttribute("flag") == "delete") {
i++;
continue;
}
nvp = SetupWizard.syncVlanData(i++,UpdatedVlanRow_getData);
this.data["vlans"].push(nvp);
}
}
this.populateVlans = function(arr) {
var i=0, j=0, t=null, vm=null, tvm=null, label="", value="";
tvm = document.getElementsByName("lsrc_ipaddr");
if(!tvm || !tvm[0]) return;
vm = tvm[0];
vm.options.length = 0;
vm.options[vm.options.length] = new Option("IP of this "+ SetupWizard.sw_keyword +"", "default");
vm.options[vm.options.length] = new Option("IP of Active Uplink VLAN", "uplink");
for(j=0; j<this.data["vlans"].length; j++) {
t = this.data["vlans"][j];
if(i == "lsrc_ipaddr" && !t["vlan_ipaddress"].match(/\d+\.\d+\.\d+\.\d+/)
&& !t["vlan_ipaddress"].match(/dhcp-client/)) continue;
else if(i == "cip_text" &&
!t["vlan_ipaddress"].match(/\d+\.\d+\.\d+\.\d+/)) continue;
label = "IP of VLAN "+t["vlan_id"]+": "+t["vlan_ipaddress"];
value = t["vlan_id"];
vm.options[vm.options.length] = new Option(label, value);
}
}
this.updateXMLfromCommands = function() {
var xDoc = WebUtil.execXml(WebUtil.execCommandContextXml + "?show ip access-group" );
var totObj = new Array();
var x_obj = CommandBuilder.parseOutput(xDoc);
var countport = 0;
var selectecdPorts = new Array();
for(var i=0; i<x_obj.data.length; i++) {
var nvp = new Array();
var isGE_FEPort = false;
var portName = "";
if((x_obj.data[i].indexOf('GE') != -1) || (x_obj.data[i].indexOf('FE') != -1)) {
var start = (x_obj.data[i].indexOf('GE') != -1) ? x_obj.data[i].indexOf('GE') : x_obj.data[i].indexOf('FE');
var end = x_obj.data[i].indexOf(':');
portName = x_obj.data[i].slice(start+3, end);
totObj[portName] = [];
this.orguplinkflg[portName] = 'false';
isGE_FEPort= true;
}
if(isGE_FEPort) {
var temArr = x_obj.data[i].split('\n');
var start = temArr[1].indexOf('list');
var end = temArr[1].indexOf('is', start+4);
totObj[portName] = jQuery.trim(temArr[1].slice(start+4, end));
countport++;
}
}
var isFound = false;
this.selports_pol = totObj;
var isEmpty = isValueFound(totObj, "");
var node = SetupWizard.getDataNode("uplink");
SetupWizard.setDataValue("uplinkpolicyname", policyName, node, false);
if(isEmpty == countport) {
var node = SetupWizard.getDataNode("uplink");
SetupWizard.setDataValue("uplinkports", '', node, false);
SetupWizard.setDataValue("uplinkfirewall", false, node, false);
} else {
var isSimilar = true
SetupWizard.setDataValue("uplinkports", this.getPorts(totObj).join(',') , node, false);
SetupWizard.setDataValue("uplinkfirewall", isSimilar, node, false);
if(!isSimilar)
SetupWizard.setDataValue("uplinkpolicyname", '', node, false);
}
var portsArr = this.getPorts(totObj);
for(var i=0; i<portsArr.length ; i++) {
this.updatePorts(portsArr[i], true);
}
}
this.updatePorts = function(port, flag) {
var porttypes=new Array("feports", "geports");
var ports=new Array();
for (var p=0; p<porttypes.length; p++) {
var i=0;
var portnode = SetupWizard.getDataNode(porttypes[p], SDModel.workflowNode);
var nodes = WebUtil.getChildNodes(portnode);
for (var j=0 ; j< nodes.length ; j++){
var nd = nodes[j];
var slotport=SetupWizard.getDataValue("slotport", nd);
var uplinkflgnd = SetupWizard.getDataNode("uplinkflag", nd);
var newpolnd = SetupWizard.getDataNode("newpolicyname", nd);
var setval = [];
if(slotport== port) {
if (initstartuplink==false)
setval["oldpolicyname"] = this.selports_pol[port] ;
setval["newpolicyname"] = policyName;
setval["uplinkflag"] = flag;
for(var key in setval){
var update = (initstartuplink==false)?false:true;
SetupWizard.setDataValue(key,setval[key],nd,true);
if(newpolnd) {
newpolnd.setAttribute('execlater','yes');
}
if(this.orguplinkflg[slotport] == flag){
if(newpolnd) {
newpolnd.removeAttribute('flag');
}
}
}
break;
}
}
}
}
this.getPorts = function(totObj) {
var ports = new Array();
for(var key in totObj) {
if(totObj[key] != ''){
ports.push(key);
}
}
return ports;
}
this.updateInterfaces = function() {
var dpolicies=SDModel.workflowNode.getElementsByTagName("policies")[0];
var index = -1;
var policyfound = false;
for(var ipol=0;ipol<dpolicies.childNodes.length;ipol++) {
if(dpolicies.childNodes[ipol].nodeType != 1) continue;
var rnd = dpolicies.childNodes[ipol];
if(rnd.attributes.length > 0) {
if(rnd.getAttribute("flag") == "delete") continue;
}
var name = SetupWizard.getDataValue("policy_name", rnd);
if(name == policyName) {
index  = ipol;
policyfound = true;
break;
}
}
if(policyfound){
var nd = SetupWizard.getRowData(index, "policies");
var k=0;
while(np = SetupWizard.getRowData(k,"policyrules", nd)) {
var currPolicyData = SetupWizard.getRowDataValue(k,"policyrules", nd);
if(np.getAttribute("flag") == "delete") {
k++;
continue;
}
this.policyRule[currPolicyData['service']] = [];
this.policyRule[currPolicyData['service']]['position'] = parseInt(currPolicyData['position']);
k++;
}
}
}
this.updateCheckBox = function() {
var tableData = $parentThis.tableRule.tablePlugin('getAllData', true);
var svc_ssh = document.getElementsByName("svc_ssh")[0];
var svc_https   = document.getElementsByName("svc_https")[0];
var svc_snmp    = document.getElementsByName("svc_snmp")[0];
var svc_dhcp    = document.getElementsByName("svc_dhcp")[0];
var svc_rap    = document.getElementsByName("svc_rap")[0];
var svc_via    = document.getElementsByName("svc_via")[0];
var svc_mac    = document.getElementsByName("svc_mac")[0];
var svc_vpn    = document.getElementsByName("svc_vpn")[0];
for(var key in this.services) {
switch(key) {
case 'svc-ssh':
{
if(this.services['svc-ssh'] == true)
svc_ssh.checked = true;
else
svc_ssh.checked = false;
}
break;
case 'svc-https':
{
if(this.services['svc-https'] == true) {
svc_https.checked = true;
if(this.services['svc-natt'] == true) {
svc_via.checked = true;
svc_rap.checked = true;
if(this.services['svc-ike'] == true)
svc_mac.checked = true;
}
} else {
svc_https.checked = false;
svc_via.checked = false;
svc_mac.checked = false;
}
}
break;
case 'svc-snmp':
{
if(this.services['svc-snmp'] == true)
svc_snmp.checked = true;
else
svc_snmp.checked = false;
}
break;
case 'svc-dhcp':
{
if(this.services['svc-dhcp'] == true)
svc_dhcp.checked = true;
else
svc_dhcp.checked = false;
}
break;
case 'svc-natt':
{
if(this.services['svc-natt'] == true) {
svc_rap.checked = true;
if(this.services['svc-https'] == true) {
svc_via.checked = true;
if(this.services['svc-ike'] == true)
svc_mac.checked = true;
}
if((this.services['svc-ike'] == true) && (this.services['svc-esp'] == true))
svc_vpn.checked = true;
} else {
svc_rap.checked = false;
svc_mac.checked = false;
svc_via.checked = false;
svc_vpn.checked = false;
}
}
break;
case 'svc-ike':
{
if(this.services['svc-ike'] == true) {
if((this.services['svc-natt'] == true) && (this.services['svc-esp'] == true))
svc_vpn.checked = true;
if((this.services['svc-natt'] == true) && (this.services['svc-https'] == true))
svc_mac.checked = true;
} else {
svc_mac.checked = false;
svc_vpn.checked = false;
}
}
break;
case 'svc-esp':
{
if(this.services['svc-esp'] == true) {
if((this.services['svc-natt'] == true) && (this.services['svc-ike'] == true))
svc_vpn.checked = true;
} else
svc_vpn.checked = false;
}
break;
}
}
}
isAllValueFound = function(map, element) {
var isFound = false;
for (var i in map) {
if(map[i] == element) {
isFound = true;
} else {
isFound = false;
break;
}
}
if(isFound == true){
for(var i in map){
this.orguplinkflg[key] ='true';
}
}
}
isValueFound = function(map, element) {
var isFound = 0;
for (var i in map) {
if(map[i] == element) {
isFound++;
}
}
return isFound;
}
this.populateRuleTable = function() {
var uplinkPortsArr = this.getPortsArray(this.selUplinkPorts);
var hostdet = this.setIPAddress(uplinkPortsArr);
var svc_ssh = document.getElementsByName("svc_ssh")[0];
var svc_https   = document.getElementsByName("svc_https")[0];
var svc_snmp    = document.getElementsByName("svc_snmp")[0];
var svc_dhcp    = document.getElementsByName("svc_dhcp")[0];
var svc_rap    = document.getElementsByName("svc_rap")[0];
var svc_via    = document.getElementsByName("svc_via")[0];
var svc_mac    = document.getElementsByName("svc_mac")[0];
var svc_vpn    = document.getElementsByName("svc_vpn")[0];
for(var key in this.ipAddress) {
var issshprest = this.isServicePresentWithIP('svc-ssh', this.ipAddress[key][1]);
if(svc_ssh.checked) {
if(issshprest == -1)
this.addService('svc-ssh', this.ipAddress[key][1]);
else
this.policies[policyName].policyrulesflag[issshprest] = "update";
}
var ishttpsprest = this.isServicePresentWithIP('svc-https', this.ipAddress[key][1]);
if(svc_https.checked) {
if(ishttpsprest == -1)
this.addService('svc-https', this.ipAddress[key][1]);
else
this.policies[policyName].policyrulesflag[ishttpsprest] = "update";
}
var issnmpprest = this.isServicePresentWithIP('svc-snmp', this.ipAddress[key][1]);
if(svc_snmp.checked) {
if(issnmpprest == -1)
this.addService('svc-snmp', this.ipAddress[key][1]);
else
this.policies[policyName].policyrulesflag[issnmpprest] = "update";
}
var isdhcpprest = this.isServicePresentWithIP('svc-dhcp', this.ipAddress[key][1]);
if(svc_dhcp.checked) {
if(isdhcpprest == -1)
this.addService('svc-dhcp', this.ipAddress[key][1]);
else
this.policies[policyName].policyrulesflag[isdhcpprest] = "update";
}
var isnattprest = this.isServicePresentWithIP('svc-natt', this.ipAddress[key][1]);
if(svc_rap.checked) {
if(isnattprest == -1)
this.addService('svc-natt', this.ipAddress[key][1]);
else
this.policies[policyName].policyrulesflag[isnattprest] = "update";
}
isnattprest = this.isServicePresentWithIP('svc-natt', this.ipAddress[key][1]);
ishttpsprest = this.isServicePresentWithIP('svc-https', this.ipAddress[key][1]);
if(svc_via.checked) {
if(isnattprest == -1)
this.addService('svc-natt', this.ipAddress[key][1]);
else
this.policies[policyName].policyrulesflag[isnattprest] = "update";
if(ishttpsprest == -1)
this.addService('svc-https', this.ipAddress[key][1]);
else
this.policies[policyName].policyrulesflag[ishttpsprest] = "update";
}
isnattprest = this.isServicePresentWithIP('svc-natt', this.ipAddress[key][1]);
ishttpsprest = this.isServicePresentWithIP('svc-https', this.ipAddress[key][1]);
var isikeprest = this.isServicePresentWithIP('svc-ike', this.ipAddress[key][1]);
if(svc_mac.checked) {
if(isnattprest == -1)
this.addService('svc-natt', this.ipAddress[key][1]);
else
this.policies[policyName].policyrulesflag[isnattprest] = "update";
if(ishttpsprest == -1)
this.addService('svc-https', this.ipAddress[key][1]);
else
this.policies[policyName].policyrulesflag[ishttpsprest] = "update";
if(isikeprest == -1)
this.addService('svc-ike', this.ipAddress[key][1]);
else
this.policies[policyName].policyrulesflag[isikeprest] = "update";
}
isnattprest = this.isServicePresentWithIP('svc-natt', this.ipAddress[key][1]);
isikeprest = this.isServicePresentWithIP('svc-ike', this.ipAddress[key][1]);
var isespprest = this.isServicePresentWithIP('svc-esp', this.ipAddress[key][1]);
if(svc_vpn.checked) {
if(isnattprest == -1)
this.addService('svc-natt', this.ipAddress[key][1]);
else
this.policies[policyName].policyrulesflag[isnattprest] = "update";
if(isikeprest == -1)
this.addService('svc-ike', this.ipAddress[key][1]);
else
this.policies[policyName].policyrulesflag[isikeprest] = "update";
if(isespprest == -1)
this.addService('svc-esp', this.ipAddress[key][1]);
else
this.policies[policyName].policyrulesflag[isespprest] = "update";
}
}
this.updateTableCheckBox();
}
this.isServicePresentWithIP = function(serviceList, ipAdd) {
this.isPolicyPresent();
for(var i=0; i< this.policies[policyName].length; i++) {
if(this.policies[policyName].policyrulesflag[i] != 'delete') {
var dest_ip = (this.policies[policyName][i]['dest']).match(ipAdd);
var service = this.policies[policyName][i]['service'];
if((dest_ip != null) && (service == serviceList)){
return i;
}
}
}
return -1;
}
this.toggleSSHInterfaces = function(isSubmit) {
var uplinkPortsArr = this.getPortsArray(this.selUplinkPorts);
this.setIPAddress(uplinkPortsArr);
var svc_ssh = document.getElementsByName("svc_ssh")[0];
for(var key in this.ipAddress) {
var issshWithip = this.isServicePresentWithIP('svc-ssh', this.ipAddress[key][1]);
if(svc_ssh.checked) {
if(issshWithip == -1)
this.addService('svc-ssh', this.ipAddress[key][1]);
else
this.policies[policyName].policyrulesflag[issshWithip] = "update";
}
}
if(!svc_ssh.checked)
this.removeServices('svc-ssh');
this.services['svc-ssh'] = svc_ssh.checked;
this.updateTableCheckBox();
}
this.updateServiceMap = function() {
var tableData = $parentThis.tableRule.tablePlugin('getAllData', true);
for(var key in this.services) {
var found = false;
for(var i=0; i< tableData.length ; i++) {
if($.trim(tableData[i]['service']) == key) {
found = true;
break;
}
}
if(found)
this.services[key] = true;
else
this.services[key] = false;
}
}
this.toggleHttpsInterfaces = function() {
var uplinkPortsArr = this.getPortsArray(this.selUplinkPorts);
this.setIPAddress(uplinkPortsArr);
var svc_https   = document.getElementsByName("svc_https")[0];
var svc_via   = document.getElementsByName("svc_via")[0];
var svc_mac   = document.getElementsByName("svc_mac")[0];
for(var key in this.ipAddress) {
var ishttpsprestIP = this.isServicePresentWithIP('svc-https', this.ipAddress[key][1]);
var ishttpsprest = this.isServicePresent('svc-https', this.ipAddress[key][1]);
if(svc_https.checked) {
if(ishttpsprestIP == -1)
this.addService('svc-https', this.ipAddress[key][1]);
else
this.policies[policyName].policyrulesflag[ishttpsprestIP] = "update";
} else {
if(ishttpsprestIP != -1) {
svc_via.checked = false;
svc_mac.checked = false;
}
}
}
if(!svc_https.checked)
this.removeServices('svc-https');
this.services['svc-https'] = svc_https.checked;
this.updateTableCheckBox();
}
this.toggleSNMPInterfaces = function() {
var uplinkPortsArr = this.getPortsArray(this.selUplinkPorts);
this.setIPAddress(uplinkPortsArr);
var svc_snmp    = document.getElementsByName("svc_snmp")[0];
for(var key in this.ipAddress) {
var issnmpprest = this.isServicePresent('svc-snmp', this.ipAddress[key][1]);
var issnmpprestIP = this.isServicePresentWithIP('svc-snmp', this.ipAddress[key][1]);
if(svc_snmp.checked) {
if(issnmpprestIP == -1)
this.addService('svc-snmp', this.ipAddress[key][1]);
else
this.policies[policyName].policyrulesflag[issnmpprestIP] = "update";
}
}
if(!svc_snmp.checked)
this.removeServices('svc-snmp');
this.services['svc-snmp'] = svc_snmp.checked;
this.updateTableCheckBox();
}
this.toggleDHCPInterfaces = function() {
var uplinkPortsArr = this.getPortsArray(this.selUplinkPorts);
this.setIPAddress(uplinkPortsArr);
var svc_dhcp    = document.getElementsByName("svc_dhcp")[0];
for(var key in this.ipAddress) {
var isdhcpprest = this.isServicePresent('svc-dhcp', this.ipAddress[key][1]);
var isdhcpprestIP = this.isServicePresentWithIP('svc-dhcp', this.ipAddress[key][1]);
if(svc_dhcp.checked) {
if(isdhcpprestIP == -1)
this.addService('svc-dhcp', this.ipAddress[key][1]);
else
this.policies[policyName].policyrulesflag[isdhcpprestIP] = "update";
}
}
if(!svc_dhcp.checked)
this.removeServices('svc-dhcp');
this.services['svc-dhcp'] = svc_dhcp.checked;
this.updateTableCheckBox();
}
this.toggleRAPInterfaces = function() {
var uplinkPortsArr = this.getPortsArray(this.selUplinkPorts);
this.setIPAddress(uplinkPortsArr);
var svc_rap    = document.getElementsByName("svc_rap")[0];
var svc_via    = document.getElementsByName("svc_via")[0];
var svc_mac    = document.getElementsByName("svc_mac")[0];
var svc_vpn    = document.getElementsByName("svc_vpn")[0];
for(var key in this.ipAddress) {
var isnattprest = this.isServicePresent('svc-natt', this.ipAddress[key][1]);
var isnattprestIP = this.isServicePresentWithIP('svc-natt', this.ipAddress[key][1]);
if(svc_rap.checked) {
if(isnattprestIP == -1)
this.addService('svc-natt', this.ipAddress[key][1]);
else
this.policies[policyName].policyrulesflag[isnattprestIP] = "update";
} else {
if(isnattprest != -1) {
svc_via.checked = false;
svc_mac.checked = false;
svc_vpn.checked = false;
}
}
}
if(!svc_rap.checked)
this.removeServices('svc-natt');
this.services['svc-natt'] = svc_rap.checked;
this.updateTableCheckBox();
}
this.toggleVIAInterfaces = function() {
var uplinkPortsArr = this.getPortsArray(this.selUplinkPorts);
this.setIPAddress(uplinkPortsArr);
var svc_via    = document.getElementsByName("svc_via")[0];
var svc_mac    = document.getElementsByName("svc_mac")[0];
var svc_https    = document.getElementsByName("svc_https")[0];
var svc_rap    = document.getElementsByName("svc_rap")[0];
var svc_vpn    = document.getElementsByName("svc_vpn")[0];
for(var key in this.ipAddress) {
var isnattprest = this.isServicePresent('svc-natt', this.ipAddress[key][1]);
var ishttpsprest = this.isServicePresent('svc-https', this.ipAddress[key][1]);
var isnattprestIP = this.isServicePresentWithIP('svc-natt', this.ipAddress[key][1]);
var ishttpsprestIP = this.isServicePresentWithIP('svc-https', this.ipAddress[key][1]);
if(svc_via.checked) {
if(isnattprestIP == -1)
this.addService('svc-natt', this.ipAddress[key][1]);
else
this.policies[policyName].policyrulesflag[isnattprestIP] = "update";
if(ishttpsprestIP == -1)
this.addService('svc-https', this.ipAddress[key][1]);
else
this.policies[policyName].policyrulesflag[ishttpsprestIP] = "update";
} else {
if(isnattprest != -1) {
svc_mac.checked=false;
svc_rap.checked=false;
svc_vpn.checked=false;
}
if(ishttpsprest != -1)
svc_https.checked=false;
}
}
if(!svc_via.checked) {
this.removeServices('svc-natt');
this.removeServices('svc-https');
}
this.services['svc-https'] = svc_via.checked;
this.services['svc-natt'] = svc_via.checked;
this.updateTableCheckBox();
}
this.toggleVIAMACInterfaces = function() {
var uplinkPortsArr = this.getPortsArray(this.selUplinkPorts);
this.setIPAddress(uplinkPortsArr);
var svc_via    = document.getElementsByName("svc_via")[0];
var svc_mac    = document.getElementsByName("svc_mac")[0];
var svc_https    = document.getElementsByName("svc_https")[0];
var svc_rap    = document.getElementsByName("svc_rap")[0];
var svc_vpn    = document.getElementsByName("svc_vpn")[0];
for(var key in this.ipAddress) {
var isnattprest = this.isServicePresent('svc-natt', this.ipAddress[key][1]);
var ishttpsprest = this.isServicePresent('svc-https', this.ipAddress[key][1]);
var isikeprest = this.isServicePresent('svc-ike', this.ipAddress[key][1]);
var isnattprestIP = this.isServicePresentWithIP('svc-natt', this.ipAddress[key][1]);
var ishttpsprestIP = this.isServicePresentWithIP('svc-https', this.ipAddress[key][1]);
var isikeprestIP = this.isServicePresentWithIP('svc-ike', this.ipAddress[key][1]);
if(svc_mac.checked) {
if(isnattprestIP == -1)
this.addService('svc-natt', this.ipAddress[key][1]);
else
this.policies[policyName].policyrulesflag[isnattprestIP] = "update";
if(ishttpsprestIP == -1)
this.addService('svc-https', this.ipAddress[key][1]);
else
this.policies[policyName].policyrulesflag[ishttpsprestIP] = "update";
if(isikeprestIP == -1)
this.addService('svc-ike', this.ipAddress[key][1]);
else
this.policies[policyName].policyrulesflag[isikeprestIP] = "update";
} else {
if(isnattprest != -1) {
svc_via.checked = false;
svc_vpn.checked = false;
svc_rap.checked = false;
}
if(ishttpsprest != -1)
svc_https.checked=false;
if(isikeprest != -1)
svc_mac.checked = false;
}
}
if(!svc_mac.checked) {
this.removeServices('svc-natt');
this.removeServices('svc-https');
this.removeServices('svc-ike');
}
this.services['svc-https'] = svc_mac.checked;
this.services['svc-natt'] = svc_mac.checked;
this.services['svc-ike'] = svc_mac.checked;
this.updateTableCheckBox();
}
this.toggleVPNInterfaces = function() {
var uplinkPortsArr = this.getPortsArray(this.selUplinkPorts);
this.setIPAddress(uplinkPortsArr);
var svc_via    = document.getElementsByName("svc_via")[0];
var svc_mac    = document.getElementsByName("svc_mac")[0];
var svc_https    = document.getElementsByName("svc_https")[0];
var svc_rap    = document.getElementsByName("svc_rap")[0];
var svc_vpn    = document.getElementsByName("svc_vpn")[0];
for(var key in this.ipAddress) {
var isnattprest = this.isServicePresent('svc-natt', this.ipAddress[key][1]);
var isikeprest = this.isServicePresent('svc-ike', this.ipAddress[key][1]);
var isespprest = this.isServicePresent('svc-esp', this.ipAddress[key][1]);
var isnattprestIp = this.isServicePresentWithIP('svc-natt', this.ipAddress[key][1]);
var isikeprestIp = this.isServicePresentWithIP('svc-ike', this.ipAddress[key][1]);
var isespprestIp = this.isServicePresentWithIP('svc-esp', this.ipAddress[key][1]);
if(svc_vpn.checked) {
if(isnattprestIp == -1)
this.addService('svc-natt', this.ipAddress[key][1]);
else
this.policies[policyName].policyrulesflag[isnattprestIp] = "update";
if(isikeprestIp == -1)
this.addService('svc-ike', this.ipAddress[key][1]);
else
this.policies[policyName].policyrulesflag[isikeprestIp] = "update";
if(isespprestIp == -1)
this.addService('svc-esp', this.ipAddress[key][1]);
else
this.policies[policyName].policyrulesflag[isespprestIp] = "update";
} else {
if(isnattprest != -1) {
svc_mac.checked = false;
svc_via.checked = false;
svc_rap.checked = false;
}
if(isikeprest != -1)
svc_mac.checked = false;
}
}
if(!svc_vpn.checked) {
this.removeServices('svc-natt');
this.removeServices('svc-esp');
this.removeServices('svc-ike');
}
this.services['svc-esp'] = svc_vpn.checked;
this.services['svc-natt'] = svc_vpn.checked;
this.services['svc-ike'] = svc_vpn.checked;
this.updateTableCheckBox();
}
this.clickShowHidePolicyRuleTable = function () {
if(SetupWizard.validateWarnPopup())  {
var ruleContent = document.getElementById('ruleContent');
var str = ruleContent.innerHTML;
var imgPolicy = document.getElementById('imgPolicy');
if(str.indexOf('Show') != -1) {
str = str.replace("Show", "Hide");
ruleContent.innerHTML = str;
} else if(str.indexOf('Hide') != -1) {
str = str.replace("Hide", "Show");
WebUtil.show('ruleTable', true);
}
ruleContent.innerHTML = str;
if(str.indexOf('Show') != -1) {
WebUtil.show('ruleTable', false);
imgPolicy.src='/images/gpp_arrow_down.gif'
} else if(str.indexOf('Hide') != -1) {
WebUtil.show('ruleTable', true);
imgPolicy.src='/images/gpp_arrow_up.gif'
}
$('#mainpanel')[0].style.overflowY = 'auto';
}
}
this.setIPAddress = function(portslist) {
var isPortEmpty = false;
this.ipAddress = new Array();
for(var port in portslist) {
this.ipAddress[portslist[port]] = new Array();
for(var vid in this.vlan) {
if( (this.vlan[vid]['vlan_portMembers'].toLowerCase() == 'all') || (this.vlan[vid]['vlan_portMembers'].indexOf(portslist[port]) != -1) )
{
var ip = this.vlan[vid]['vlan_ipaddress'].split('/');
if(ip[0] == '' || ip[0] == 'dhcp-client')
isPortEmpty = true;
this.ipAddress[portslist[port]] = [vid, ip[0]];
}
}
}
return isPortEmpty;
}
this.getIPAddress = function(portslist) {
var isPortEmpty = this.setIPAddress(portslist);
this.setCheckBoxStatus(isPortEmpty);
if(isPortEmpty == false) {
this.updateRuleTableForIP();
document.getElementById('uplinkmsg').innerHTML = '';
}
else {
SetupWizard.openWarningPopup("IP address of one of the uplink interface could not be determined – please configure firewall rules manually below");
}
this.updateTableCheckBox();
}
this.removeServices = function(serviceList) {
for(var i=0; i< this.policies[policyName].length; i++) {
if(this.policies[policyName][i].policyrulesflag != 'delete') {
if($.trim(this.policies[policyName][i]['service']) == serviceList) {
this.policies[policyName].policyrulesflag[i] = 'delete';
}
}
}
}
this.isServicePresent = function(serviceList, ipAdd) {
for(var i=0; i< this.policies[policyName].length; i++) {
if(this.policies[policyName].policyrulesflag[i] != 'delete') {
if($.trim(this.policies[policyName][i]['service']) == serviceList)
return i;
}
}
return -1;
}
this.updateRuleTableForIP = function() {
this.populateRuleTable();
}
this.addService = function(service, host) {
if(!(host == '' || host == 'dhcp-client')) {
var index = this.policies[policyName].length;
var rule = this.getTempRule(index+1, service, host);
this.policies[policyName][index]=rule;
this.policies[policyName].policyrulesflag[index] = "add";
}
}
this.getTempRule = function(pos, service, host) {
var rule = [];
rule["position"]= pos;
rule["source"]  = 'any';
rule["dest"]    = 'host ' + host;
rule["service"] = service;
rule["action"]  = 'permit';
rule["arm_scanning"] = '';
rule["log"]          = '';
rule["mirror"]       = '';
rule["queue"]        = 'Low';
rule["trange"]       = '';
rule["blacklist"]    = '';
rule["tos"]          = '';
rule["dot1p"]        = '';
return rule;
}
this.updateServices = function() {
this.tableRule.tablePlugin('deleteRowAll');
var dataSrc = new Array();
this.isPolicyPresent();
for(var i=0; i< this.policies[policyName].length; i++) {
if(this.policies[policyName].policyrulesflag[i] != 'delete')
this.tableRule.tablePlugin('addRow', this.policies[policyName][i]);
}
}
this.initAll = function(){
var self = this;
var $parent_div = $('<div />');
var $table_rules = $('#table_rules');
this.tableRule = $parent_div;
this.rulesCellsOptions= [
{
type: 'popUp',
name: 'source',
popUp_Controller: {
_constructorController: function() {
var popup = this;
this.$select = this.$body.find('.rules_select');
var data  = this.o.initData.split(' ');
this.$select.val (data[0]);
if (data[0] == 'host'){
this.$body.find('.srchostip').val(data[1]);
} else if (data[0] == 'network') {
this.$body.find('.sip').val(data[1]);
this.$body.find('.srcnetmask').val(data[2]);
} else if (data[0] == 'alias') {
this.$body.find('.srcalias').val(data[1]);
}
rolePol.onChangeSelect(this);
this.$select.change(function()
{
rolePol.onChangeSelect(popup);
});
},
actionOk: function() {
var valid = true;
var src = '';
vmsrc = this.$body.find('.rules_select')[0];
if (vmsrc.value == 'any') {
src = "any";
}
else if (vmsrc.value == 'user') {
src = "user";
}
else if (vmsrc.value == 'host') {
var vm = this.$body.find('.srchostip')[0];
var vers="v4";
if(WebUtil.validateIP(vm.value, vers)) {
SetupWizard.errmsg("Invalid Input for Destination Host IP Address.", vm);
vm.select();
valid = false;
}
src = "host " + vm.value;
}
else if (vmsrc.value == 'network') {
var sub = this.$body.find('.sip')[0];
var vers="v4";
if(WebUtil.validateIP(sub.value, vers)) {
SetupWizard.errmsg("Invalid Input for Destination Network IP Address.", sub);
sub.select();
valid = false;
}
src = vmsrc.value + " "+ sub.value;
var vm = this.$body.find('.srcnetmask')[0];
if(WebUtil.validateIP(vm.value, vers)) {
SetupWizard.errmsg("Invalid Input for Destination Network Mask.", vm);
vm.select();
valid = false;
}
var dsub = sub.value.split('.');
var dnetmask = vm.value.split('.');
var nOctA1=parseInt(dsub[0]) & parseInt(dnetmask[0]);
var nOctA2=parseInt(dsub[1]) & parseInt(dnetmask[1]);
var nOctA3=parseInt(dsub[2]) & parseInt(dnetmask[2]);
var nOctA4=parseInt(dsub[3]) & parseInt(dnetmask[3]);
if(nOctA1 != dsub[0] || nOctA2 != dsub[1] || nOctA3 != dsub[2] || nOctA4 != dsub[3]) {
SetupWizard.errmsg("Invalid IP Address/Network mask.", sub);
sub.select();
valid = false;
}
src += " " + vm.value;
if(vm.value.length==0)
{
SetupWizard.errmsg("Enter a Destination Net Mask", vm);
vm.select();
valid = false;
}
}
else if (vmsrc.value == 'alias') {
var vm = this.$body.find('.srcalias')[0];
src = "alias " + vm.value;
}
if (valid) {
this.o.callback(src);
this.close();
SetupWizard.clearerrmsg(document.getElementById("errormsg"));
}
}
},
popUp_View: '#vlan5_8_rules_1_popup',
popUp_modal: true,
popUp_width: 150
},
{
type: 'popUp',
name: 'dest',
popUp_Controller: {
_constructorController: function() {
var popup = this;
this.$select = this.$body.find('.rules_select');
var data  = this.o.initData.split(' ');
this.$select.val (data[0]);
if (data[0] == 'host'){
this.$body.find('.srchostip').val(data[1]);
} else if (data[0] == 'network') {
this.$body.find('.sip').val(data[1]);
this.$body.find('.srcnetmask').val(data[2]);
} else if (data[0] == 'alias') {
this.$body.find('.srcalias').val(data[1]);
}
rolePol.onChangeSelect(this);
this.$select.change(function()
{
rolePol.onChangeSelect(popup);
});
},
actionOk: function() {
var valid = true;
var dest = '';
vmsrc = this.$body.find('.rules_select')[0];
if (vmsrc.value == 'any') {
dest = "any";
}
else if (vmsrc.value == 'user') {
dest = "user";
}
else if (vmsrc.value == 'host') {
var vm = this.$body.find('.srchostip')[0];
var vers="v4";
if(WebUtil.validateIP(vm.value, vers)) {
SetupWizard.errmsg("Invalid Input for Destination Host IP Address.", vm);
vm.select();
valid = false;
}
dest = "host " + vm.value;
}
else if (vmsrc.value == 'network') {
var sub = this.$body.find('.sip')[0];
var vers="v4";
if(WebUtil.validateIP(sub.value, vers)) {
SetupWizard.errmsg("Invalid Input for Destination Network IP Address.", sub);
sub.select();
valid = false;
}
dest = vmsrc.value +" "+sub.value;
var vm = this.$body.find('.srcnetmask')[0];
if(WebUtil.validateIP(vm.value, vers)) {
SetupWizard.errmsg("Invalid Input for Destination Network Mask.", vm);
vm.select();
valid = false;
}
dest += " " + vm.value;
if(vm.value.length==0)
{
SetupWizard.errmsg("Enter a Destination Net Mask", vm);
vm.select();
valid = false;
}
var dsub = sub.value.split('.');
var dnetmask = vm.value.split('.');
var nOctA1=parseInt(dsub[0]) & parseInt(dnetmask[0]);
var nOctA2=parseInt(dsub[1]) & parseInt(dnetmask[1]);
var nOctA3=parseInt(dsub[2]) & parseInt(dnetmask[2]);
var nOctA4=parseInt(dsub[3]) & parseInt(dnetmask[3]);
if(nOctA1 != dsub[0] || nOctA2 != dsub[1] || nOctA3 != dsub[2] || nOctA4 != dsub[3]) {
SetupWizard.errmsg("Invalid IP Address/Network mask.", sub);
sub.select();
valid = false;
}
}
else if (vmsrc.value == 'alias') {
var vm = this.$body.find('.srcalias')[0];
dest = "alias " + vm.value;
}
if (valid) {
this.o.callback(dest);
this.close();
SetupWizard.clearerrmsg(document.getElementById("errormsg"));
}
}
},
popUp_View: '#vlan5_8_rules_1_popup',
popUp_modal      : true,
popUp_width: 150
},
{
type: 'popUp',
name: 'service',
popUp_Controller: {
_constructorController: function() {
var m=0;
var nvp=null;
var str = '';
var popup = this;
while (nvp=SetupWizard.getRowDataValue(m++, "netservices")) {
str += "<option value='"+nvp["name"]+"'>"+nvp["name"]+" ("+nvp["proto"]+" "+nvp["ports"]+")</option>";
}
this.$selectServiceName = this.$body.find('.servicename');
this.$selectServiceName.append(str);
this.$select = this.$body.find('.service');
this.$select.val(this.o.initData);
var data = this.o.initData.split(' ');
if ($.trim(this.o.initData).substring(0,3)=='svc') {
this.$select.val('service');
this.$selectServiceName.val($.trim(this.o.initData));
} else if ($.trim(this.o.initData) >= 0 && $.trim(this.o.initData) < 256){
this.$select.val('protocol');
this.$body.find('.serprotonum').val($.trim(this.o.initData));
} else if (data[0] == 'tcp' || data[0] == 'udp') {
this.$select.val(data[0]);
this.$body.find('.port1').val(data[1]);
this.$body.find('.port2').val(data[2]);
} else {
this.$select.val(this.o.initData);
}
rolePol.onServiceChangePE(this);
this.$select.change(function() {
rolePol.onServiceChangePE(popup);
});
},
actionOk: function() {
var valid = true;
var intRegexp = new RegExp("^[0-9]+$");
var vmservice = this.$body.find('.service')[0];
var service = '';
if (vmservice.value == 'any')
service = "any";
else if ((vmservice.value == 'tcp') || (vmservice.value == 'udp'))
{
service = vmservice.value;
var vm = this.$body.find('.port1')[0];
if(!vm.value.match(intRegexp) || vm.value < 0) {
SetupWizard.errmsg("Invalid input for Min. Port\nRange: 0-65535", vm);
vm.select();
valid = false
}
var minport = parseInt(vm.value);
service += " " + vm.value;
vm = this.$body.find('.port2')[0];
if(!vm.value.match(intRegexp) || vm.value > 65535) {
SetupWizard.errmsg("Invalid input for Max. Port\nRange: 0-65535", vm);
vm.select();
valid = false;
}
if(minport > parseInt(vm.value)) {
SetupWizard.errmsg("First port range should be less than the last.", vm);
vm.select();
valid = false;
}
service += " " + vm.value;
}
else if (vmservice.value == 'service')
{
var vm = this.$body.find('.servicename')[0];
var index=vm.value.indexOf(' (');
if(index==-1)
service += " " + vm.value;
else
service += " " + vm.value.substring(0,index);
}
else
{
var vm = this.$body.find('.serprotonum')[0];
if(!vm.value.match(intRegexp) || vm.value < 0 || vm.value > 255) {
SetupWizard.errmsg("Invalid input for IP Protocol.\nRange: 0-255", vm);
vm.select();
valid = false
}
service += " " + vm.value;
}
if (valid) {
this.o.callback(service);
this.close();
SetupWizard.clearerrmsg(document.getElementById("errormsg"));
}
}
},
popUp_View: '#vlan5_8_rules_service_popup',
popUp_modal: true,
popUp_width: 150
},
{
type: 'popUp',
name: 'action',
popUp_Controller: {
_constructorController: function() {
var popup = this;
this.$select = this.$body.find('.popup_action');
var data  = this.o.initData.split(' ');
if (data[0] == 'deny' && data.length == 2) {
this.$select.val (this.o.initData);
} else {
this.$select.val (data[0]);
}
if (data[0]=='route' && data[1] == 'src-nat') {
this.$body.find('.src-nats')[0].checked = true;
}
if (data[0]=='redirect' && data[data.length-1] > 0 && data[data.length-1] <2147483647) {
this.$body.find('.opcodet').val(data[data.length-1]);
}
if (data[0]=='dst-nat' && data[3] >= 0) {
this.$body.find('.ipaddr').val(data[2]);
this.$body.find('.port').val(data[3]);
}
rolePol.onActionChangePE(this);
this.$select.change(function() {
rolePol.onActionChangePE(popup);
});
},
actionOk: function() {
var valid = true;
this.value = this.$select.val();
var intRegexp = new RegExp("^[0-9]+$");
var action ='';
action = this.value;
if (action == "redirect-esi") {
action = "redirect";
}
if (action == 'src-nat' || action == 'dual-nat') {
var vm = this.$body.find('.natpool')[0]
if (vm.value.length != 0) {
action += " pool \"" + vm.value + "\"";
}
}
if (this.value == 'dst-nat') {
var vm = this.$body.find('.ipaddr')[0];
if(WebUtil.validateIP(vm.value)) {
SetupWizard.errmsg("Invalid Input for Action NAT IP Address.", vm);
vm.select();
valid = false;
}
action += " ip " + vm.value;
vm = this.$body.find('.port')[0];
if(!vm.value.match(intRegexp) || vm.value < 0 || vm.value > 65535) {
SetupWizard.errmsg("Invalid input for Action Port.\nRange: 0-65535", vm);
vm.select();
valid = false;
}
action += " " + vm.value;
}
if (this.value == 'dual-nat')
{
vm = this.$body.find('.dualport')[0];
if(!vm.value.match(intRegexp) || vm.value < 0 || vm.value > 65535) {
SetupWizard.errmsg("Invalid input for Action Dual NAT Port.\nRange: 0-65535", vm);
vm.select();
valid = false;
}
action += " " + vm.value;
} else if (this.value == 'redirect-esi') {
var vm = this.$body.find('.esigroup')[0];
var vm2 = this.$body.find('.opcoded')[0];
if (vm.value == "")
{
SetupWizard.errmsg("Please specify an ESI group for redirection.", vm);
valid = false
}
action += " esi-group \"" + vm.value + "\" direction " + vm2.value;
} else if (this.value == 'redirect') {
var vm = this.$body.find('.opcodet')[0];
if(!vm.value.match(intRegexp) || vm.value < 1 || vm.value > 2147483647) {
SetupWizard.errmsg("Invalid input for Action Redirect to Tunnel.\nRange: 1-2147483647", vm);
vm.select();
valid = false;
}
action += " tunnel " + vm.value;
} else if(this.value == 'route') {
var vm = this.$body.find('.src-nats')[0];
if(vm.checked){
action += " src-nat";
}
}
var isActionAllowed = rolePol.isActionAllowed(action);
if(!isActionAllowed[0]) {
SetupWizard.errmsg(isActionAllowed[1]);
valid = false;
}
if (valid) {
this.o.callback(action);
this.close();
SetupWizard.clearerrmsg(document.getElementById("errormsg"));
}
}
},
popUp_View: '#vlan5_8_rules_action_popup',
popUp_modal : true,
popUp_width: 150
},
{
type: 'hidden',
name: 'log'
},
{
type: 'hidden',
name: 'mirror'
},
{
type: 'hidden',
name: 'queue'
},
{
type: 'hidden',
name: 'trange'
},
{
type: 'hidden',
name: 'tos'
},
{
type: 'hidden',
name: 'dot1p'
},
{
type: 'hidden',
name: 'arm_scanning'
}
];
var rulesRowssOptions = {
handlerDisableEdit: function(flagSave) {
if (!flagSave) {
if (this.o.isUserFill) {
buttonNew.show();
buttonCancel.hide();
buttonOK.hide();
}
SetupWizard.clearerrmsg(document.getElementById("errormsg"));
return true;
}
var isError = false;
var source = this.cells.source.getValueEdit();
var dest = this.cells.dest.getValueEdit();
var service = this.cells.service.getValueEdit();
var action = this.cells.action.getValueEdit();
var isActionAllowed = rolePol.isActionAllowed(action);
if(!isActionAllowed[0]) {
SetupWizard.errmsg(isActionAllowed[1]);
return false;
}
if (this.o.isUserFill) {
for(var i = 0; i < self.policies[policyName].length; i++) {
if(self.policies[policyName].policyrulesflag[i] == "delete") {
continue;
}
var rule = self.policies[policyName][i];
if(!rule) {
continue;
}
if(rule['source'] == source && rule['dest'] == dest && rule['service'] == service ) {
SetupWizard.errmsg("Supplied source/destination/service already exists. Please provide new source/dest/svc or modify existing rule.");
isError = true;
}
}
}
if (!isError) {
var index = self.policies[policyName].length;
var rule = [];
if(!this.o.isUserFill) {
var drule;
for(var i = 0; i < self.policies[policyName].length; i++) {
if(self.policies[policyName].policyrulesflag[i] == "delete") {
continue;
}
if(parseInt(self.policies[policyName][i].position) == this.$element[0].rowIndex + 1) {
rule = self.policies[policyName][i];
if(self.policies[policyName].policyrulesflag[i] == "add") {
break;
}
self.policies[policyName].policyrulesflag[i] = "update";
}
};
} else {
rule = [];
self.policies[policyName].policyrulesflag[index] = "add";
self.policies[policyName][index]=rule;
rule["position"]=index+1;
}
rule["source"]  = source;
rule["dest"]    = dest;
rule["service"] = service;
rule["action"]  = action;
rule["arm_scanning"] = "";
rule["log"]          = this.cells.log.getValue();
rule["mirror"]       = this.cells.mirror.getValue();
rule["queue"]        = this.cells.queue.getValue();
rule["trange"]       = this.cells.trange.getValue();
rule["blacklist"]    = '';
rule["tos"]          = this.cells.tos.getValue();
rule["dot1p"]        = this.cells.dot1p.getValue();
if (this.o.isUserFill) {
buttonNew.show();
buttonCancel.hide();
buttonOK.hide();
}
$parentThis.updateServiceMap();
$parentThis.updateCheckBox();
$parentThis.checkEmptyList();
}
return !isError;
}
}
this.rulesTableOptions = {
build_title: true,
build_header: true,
zero_spacing: true,
title_text: 'Rules for <span id="policy_name"> '+ policyName + '</span>',
height: $.browser.msie ? 78 : 80,
cells_width:[ 182, 182, 182, 182],
header_names:["Source", "Dest", "Service", "Action"],
handlerSelectRow: function() {
buttonDelete[0].button.setState('active');
SetupWizard.clearerrmsg(document.getElementById("errormsg"));
},
handlerDeSelectRow: function() {
SetupWizard.clearerrmsg(document.getElementById("errormsg"));
buttonDelete.show();
buttonDelete[0].button.setState('disabled');
buttonNew[0].button.setState('active');
buttonNew.show();
buttonCancel.hide();
buttonOK.hide();
}
}
var $containerButtons = $('<div/>');
var buttonNew = $('<div>New</div>').addClass(NOT_DISABLE_TABLE_CLASS).button()
.css('margin-right', '12px');
var buttonOK = $('<div>OK</div>').button().hide()
.css('margin-right', '12px');
var buttonCancel = $('<div>Cancel</div>').button().hide();
var buttonDelete = $('<div>Delete</div>').button();
buttonDelete[0].button.setState('disabled');
buttonDelete.addClass("notDisableTable");
$containerButtons.append(buttonNew);
$containerButtons.append(buttonOK);
$containerButtons.append(buttonCancel);
$containerButtons.append(buttonDelete);
buttonNew[0].button.addHandler('newRow', 'active', function() {
$parent_div.tablePlugin('addRow', ['any', 'any', 'any', 'permit', '', '', 'Low', ''], false, {isUserFill: true });
buttonNew.hide();
buttonOK.show();
buttonCancel.show();
buttonDelete.hide();
});
buttonCancel[0].button.addHandler('newRow', 'active', function() {
SetupWizard.clearerrmsg(document.getElementById("errormsg"));
$parent_div.tablePlugin('disableEdit',false);
});
buttonOK[0].button.addHandler('newRow', 'active', function() {
SetupWizard.clearerrmsg(document.getElementById("errormsg"));
$parent_div.tablePlugin('disableEdit',true);
});
buttonDelete[0].button.addHandler('newRow', 'active', function() {
buttonDelete.popUpComponent({
controller : {
_constructorController: function() {
},
actionOk: function () {
var tblData = $parent_div.tablePlugin('getDataSelected', true)[0];
for (var j = 0; j < $parentThis.policies[policyName].length; j++) {
if ($parentThis.policies[policyName].policyrulesflag[j]=="delete") continue;
if(($.trim($parentThis.policies[policyName][j]['action']) == $.trim(tblData['action'])) &&
($.trim($parentThis.policies[policyName][j]['dest']) == $.trim(tblData['dest'])) &&
($.trim($parentThis.policies[policyName][j]['service']) == $.trim(tblData['service'])) &&
($.trim($parentThis.policies[policyName][j]['source']) == $.trim(tblData['source']))
) {
$parentThis.policies[policyName].policyrulesflag[j] = 'delete';
}
}
$parent_div.tablePlugin('deleteRowSelected');
$parentThis.updateServiceMap();
$parentThis.updateCheckBox();
this.close();
}
},
view       : '#del_item',
modal      : true,
handlerClose:SetupWizard.currPanelFunc.cancel
})
});
this.cancel = function(){
SetupWizard.deletecancel(buttonDelete[0],$parent_div);
}
$parent_div.tablePlugin(this.rulesTableOptions);
$parent_div.tablePlugin('setRowOptions', rulesRowssOptions);
$parent_div.tablePlugin('setCellsOptions', this.rulesCellsOptions);
$('#table_rules').append($parent_div);
$('#table_rules').append('<div style="height:8px;"></div>');
$('#table_rules').append($containerButtons);
}
this.toggleManagerUplnink = function() {
var uplink_man_en = document.getElementsByName("uplink_man_en");
if(uplink_man_en[0].checked)
WebUtil.show('managerUplink', true);
else
WebUtil.show('managerUplink', false);
}
this.toggleFirewallUplnink = function() {
if(SetupWizard.validateWarnPopup())  {
var uplink_firewall_en = document.getElementsByName("uplink_firewall_en");
if(uplink_firewall_en[0].checked)
WebUtil.show('firewallUplink', true);
else
WebUtil.show('firewallUplink', false);
}
$('#mainpanel')[0].style.overflowY = 'auto';
}
this.cleanArray  = function (actual){
var arrayName = new Array();
for(var i = 0; i<actual.length; i++){
if (actual[i])
arrayName.push(actual[i]);
}
arrayName.sort();
var newArray=new Array();
label:for(var i=0; i<arrayName.length;i++) {
for(var j=0; j<newArray.length;j++) {
if(newArray[j]==arrayName[i])
continue label;
}
newArray[newArray.length] = arrayName[i];
}
return newArray;
}
this.setPortDetails = function(ports) {
var disStr ="";
var uplinkPortsArr = this.getPortsArray(ports);
if(uplinkPortsArr.length == 0)
disStr = "None";
else if(uplinkPortsArr.length == this.allPortsArray.length)
disStr = "All";
else
disStr = uplinkPortsArr.join(',');
document.getElementById('portsid').innerHTML=disStr;
if(disStr == 'None'){
document.getElementById('mgtInterface').style.display='none';
document.getElementById('arubaInterface').style.display='none';
document.getElementById('mgtInterfaceElement').style.display='none';
document.getElementById('policyInstruction').style.display='none';
document.getElementById('uplinkFirewallTab').style.display='none';
}
else{
document.getElementById('mgtInterface').style.display='';
document.getElementById('arubaInterface').style.display='';
document.getElementById('mgtInterfaceElement').style.display='';
document.getElementById('policyInstruction').style.display='';
document.getElementById('uplinkFirewallTab').style.display='';
}
}
this.getPortsArray = function(ports) {
var uplinkPortsArr = (!ports) ?  [] : (ports.toLowerCase() == 'all') ? this.allPortsArray : ports ? ports.split(',') : [];
uplinkPortsArr = this.cleanArray(uplinkPortsArr);
return uplinkPortsArr;
}
this.updateUplink = function(ports) {
this.setPortDetails(ports);
var uplinkPortsArr = this.getPortsArray(ports);
this.getIPAddress(uplinkPortsArr);
}
this.showEditDialog = function($parent) {
$parent.popUpComponent({
controller : {
_constructorController: function() {
var self = this;
var data = $parentThis.selUplinkPorts.split(',');
this.$all_ports = this.$body.find('.all_ports');
this.$all_ports.find('option').remove();
this.$selected_ports = this.$body.find('.selected_ports');
this.$selected_ports.find('option').remove();
if (data[0] == 'all') {
for (var i=0; i<$parentThis.allPortsArray.length; i++) {
this.$selected_ports.append('<option>' + $parentThis.allPortsArray[i] + '</option>');
}
} else {
var found;
for (var i=0; i<$parentThis.allPortsArray.length; i++) {
found = false;
for (idx in data) {
if (data[idx]== $parentThis.allPortsArray[i]) {
this.$selected_ports.append('<option>' + data[idx] + '</option>');
found = true;
}
}
if (!found) this.$all_ports.append('<option>' + $parentThis.allPortsArray[i] + '</option>');
}
}
this.$buttonLt = this.$body.find('.btn_lt').button({init_state: "disabled"});
this.$buttonGt = this.$body.find('.btn_gt').button({init_state: "disabled"});
this.$buttonLtLt = this.$body.find('.btn_ltlt').button({init_state: "disabled"});
this.$buttonGtGt = this.$body.find('.btn_gtgt').button({init_state: "disabled"});
this.$body.click(function () {self.setBtnState();});
this.btnLt = function () {
this.tag.$selected_ports.find('option:selected').removeAttr('selected').appendTo(this.tag.$all_ports);
this.tag.$selected_ports.css({"width":"61px"}).css({"width":"65px"});
this.tag.$all_ports.css({"width":"61px"}).css({"width":"65px"});
this.tag.setBtnState();
this.tag.sortSelect(this.tag.$all_ports);
}
this.btnGt = function () {
this.tag.$all_ports.find('option:selected').removeAttr('selected').appendTo(this.tag.$selected_ports);
this.tag.$selected_ports.css({"width":"61px"}).css({"width":"65px"});
this.tag.$all_ports.css({"width":"61px"}).css({"width":"65px"});
this.tag.setBtnState();
this.tag.sortSelect(this.tag.$selected_ports);
}
this.btnLtLt = function () {
this.tag.$selected_ports.find('option').removeAttr('selected').appendTo(this.tag.$all_ports);
this.tag.$selected_ports.css({"width":"61px"}).css({"width":"65px"});
this.tag.$all_ports.css({"width":"61px"}).css({"width":"65px"});
this.tag.setBtnState();
this.tag.sortSelect(this.tag.$all_ports);
}
this.btnGtGt = function () {
this.tag.$all_ports.find('option').removeAttr('selected').appendTo(this.tag.$selected_ports);
this.tag.$selected_ports.css({"width":"61px"}).css({"width":"65px"});
this.tag.$all_ports.css({"width":"61px"}).css({"width":"65px"});
this.tag.setBtnState();
this.tag.sortSelect(this.tag.$selected_ports);
}
this.setBtnState = function () {
var selPorts = this.$selected_ports.find('option:selected');
var allPorts = this.$all_ports.find('option:selected');
var sPorts = this.$selected_ports.find('option');
var aPorts = this.$all_ports.find('option');
if (selPorts.length > 0) {
this.$buttonLt[0].button.setState('active');
this.$buttonLt.find('img').attr('src','/images/wizard-button-lt.gif');
} else {
this.$buttonLt[0].button.setState('disabled');
this.$buttonLt.find('img').attr('src','/images/wizard-button-lt-disabled.gif');
}
if (allPorts.length > 0) {
this.$buttonGt[0].button.setState('active');
this.$buttonGt.find('img').attr('src','/images/wizard-button-gt.gif');
} else {
this.$buttonGt[0].button.setState('disabled');
this.$buttonGt.find('img').attr('src','/images/wizard-button-gt-disabled.gif');
}
if (sPorts.length > 0) {
this.$buttonLtLt[0].button.setState('active');
this.$buttonLtLt.find('img').attr('src','/images/wizard-button-ltlt.gif');
} else {
this.$buttonLtLt[0].button.setState('disabled');
this.$buttonLtLt.find('img').attr('src','/images/wizard-button-ltlt-disabled.gif');
}
if (aPorts.length > 0) {
this.$buttonGtGt[0].button.setState('active');
this.$buttonGtGt.find('img').attr('src','/images/wizard-button-gtgt.gif');
} else {
this.$buttonGtGt[0].button.setState('disabled');
this.$buttonGtGt.find('img').attr('src','/images/wizard-button-gtgt-disabled.gif');
}
}
this.sortSelect = function ($targetObj) {
var arr = [];
$.each($targetObj.find('option'), function () {
arr.push($(this).val());
});
arr.sort();
$targetObj.find('option').remove();
for (var i=0; i<arr.length; i++) {
$targetObj.append('<option>' + arr[i] + '</option>');
}
}
this.setBtnState();
this.$buttonLt[0].button.addHandler(this, 'active', this.btnLt);
this.$buttonGt[0].button.addHandler(this, 'active', this.btnGt);
this.$buttonLtLt[0].button.addHandler(this, 'active', this.btnLtLt);
this.$buttonGtGt[0].button.addHandler(this, 'active', this.btnGtGt);
},
actionOk: function () {
var selected_option = this.$selected_ports.find('option');
if (selected_option.length == 0) this.value = ''
else if (selected_option.length == $parentThis.allPortsArray.length) this.value = 'all'
else {
this.value = '';
for (var i=0; i<selected_option.length; i++) {
this.value += i+1 != selected_option.length ? $(selected_option[i]).val() + ',' : $(selected_option[i]).val();
}
}
var old_ports = $parentThis.selUplinkPorts;
var old_ports_list = (old_ports == 'all') ? $parentThis.allPortsArray : old_ports ? old_ports.split(',') : [];
var new_ports = this.value;
var new_ports_list = (new_ports == 'all') ? $parentThis.allPortsArray : new_ports ? new_ports.split(',') : [];
var remove_ports = new Array();
var added_ports = new Array();
for(var i=0; i<old_ports_list.length; i++) {
var found = false;
for(var j=0; j< new_ports_list.length; j++) {
if(old_ports_list[i] == new_ports_list[j]) {
found = true;
break;
}
}
if(!found)
remove_ports.push(old_ports_list[i]);
}
for(var j=0; j< new_ports_list.length; j++) {
var found = false;
for(var i=0; i<old_ports_list.length; i++) {
if(old_ports_list[i] == new_ports_list[j]) {
found = true;
break;
}
}
if(!found)
added_ports.push(new_ports_list[j]);
}
for(var k=0; k< remove_ports.length; k++) {
$parentThis.removeServicesIP(remove_ports[k]);
}
this.close();
$parentThis.selUplinkPorts = this.value;
$parentThis.updateUplink(this.value);
$parentThis.checkEmptyList();
}
},
view       : '#vlan1_3_ports_popup',
modal      : true,
width      : 170
});
}
this.removeServicesIP = function(port) {
for(var vid in this.vlan) {
if(this.vlan[vid]['vlan_portMembers'].indexOf(port) != -1) {
var ip = this.vlan[vid]['vlan_ipaddress'].split('/');
if(!(ip[0] == '' || ip[0] == 'dhcp-client')) {
var issshprest = this.isServicePresentWithIP('svc-ssh', ip[0]);
if(issshprest != -1)
this.policies[policyName].policyrulesflag[issshprest] = 'delete';
var ishttpsprest = this.isServicePresentWithIP('svc-https', ip[0]);
if(ishttpsprest != -1)
this.policies[policyName].policyrulesflag[ishttpsprest] = 'delete';
var issnmpprest = this.isServicePresentWithIP('svc-snmp', ip[0]);
if(issnmpprest != -1)
this.policies[policyName].policyrulesflag[issnmpprest] = 'delete';
var isdhcpprest = this.isServicePresentWithIP('svc-dhcp', ip[0]);
if(isdhcpprest != -1)
this.policies[policyName].policyrulesflag[isdhcpprest] = 'delete'
var isnattprest = this.isServicePresentWithIP('svc-natt', ip[0]);
if(isnattprest != -1)
this.policies[policyName].policyrulesflag[isnattprest] = 'delete';
var isespprest = this.isServicePresentWithIP('svc-esp', ip[0]);
if(isespprest != -1)
this.policies[policyName].policyrulesflag[isespprest] = 'delete';
var isikeprest = this.isServicePresentWithIP('svc-ike', ip[0]);
if(isikeprest != -1)
this.policies[policyName].policyrulesflag[isikeprest] = 'delete';
}
}
}
this.updateServices();
}
this.getAllPorts = function () {
var porttypes=new Array("feports", "geports");
var ports=new Array();
for (var p=0; p<porttypes.length; p++) {
var i=0;
while(nvp=SetupWizard.getRowDataValue(i++, porttypes[p])) {
var port = nvp["slotport"];
ports.push(port);
}
}
return ports;
}
this.collectData = function (ret_ref){
var d = {}, key="", vm=null, i=0;
var f={"pri_uplink":{"type":"select"},
"sec_uplink":{"type":"select"},
"lsrc_ipaddr":{"type":"select"}, "uplink_man_en":{"type":"checkbox"}
};
for(key in f) {
vm = document.getElementsByName(key);
if(!vm[0]) continue;
switch(f[key]["type"]) {
case "select":
if(ret_ref) d["ref_"+key] = vm[0];
d[key] = vm[0].options[vm[0].selectedIndex].value;
break;
case "checkbox":
d[key] = vm[0].checked;
if(ret_ref) d["ref_"+key] = vm[0];
break;
default:
d[key] = vm[0].value;
if(ret_ref) d["ref_"+key] = vm[0];
break;
}
}
return d;
}
this.isEvdoConnected = function() {
var flag = false, ix=0, xDoc=null, uplinkobj={};;
xDoc = WebUtil.execXml(WebUtil.execCommandContextXml+"?show uplink");
if(xDoc != null) {
uplinkobj = WebUtil.parseCliTable(xDoc);
for(ix=0; ix<uplinkobj[0].rows.length; ix++) {
if(uplinkobj[0].rows[ix][1] == "Cellular") {
flag = true;
return flag;
}
}
}
return flag;
}
this.post_pri_uplink_load = function(pri, sec) {
if(isfactoryDefault) return;
var i=0, suo=sec.options; prival=pri.options[pri.selectedIndex].value;
var d = this.data["uplink_type"];
suo.length = 0;
if(prival == "wired") {
suo[suo.length] = new Option("None", "");
for(i=0; i<d.length; i++) {
if(d[i] == "wired") continue;
suo[suo.length] = new Option(SetupWizard.capWords(d[i]), d[i]);
}
} else if(prival == "cellular") {
for(i=0; i<d.length; i++) {
if(d[i] == "cellular") continue;
suo[suo.length] = new Option(SetupWizard.capWords(d[i]), d[i]);
}
}
}
this.onChangeUplinkType = function() {
var pri_uplink = document.getElementsByName("pri_uplink")[0];
var sec_uplink = document.getElementsByName("sec_uplink")[0];
this.post_pri_uplink_load(pri_uplink, sec_uplink);
}
this.setUplinkPriority = function() {
var pix=0, six=0, uplink_en=null, pri_uplink=null, sec_uplink=null;
pri_uplink = document.getElementsByName("pri_uplink")[0];
sec_uplink = document.getElementsByName("sec_uplink")[0];
pix = this.getSelectIx(pri_uplink, this.data["primary_uplink"]);
six = this.getSelectIx(sec_uplink, this.data["secondary_uplink"]);
if(pix == -1 && six == -1) {
var dwp=0, dcp=0, ix=0;
dwp = this.prio["wired"].length ? parseInt(this.prio["wired"]) : 0;
dcp = this.prio["cell"].length ? parseInt(this.prio["cell"]) : 0;
if(dwp > dcp) {
ix = this.getSelectIx(pri_uplink, "wired");
pri_uplink.selectedIndex = (ix > -1) ? ix : 0;
if(isfactoryDefault) {
ix = this.getSelectIx(sec_uplink, "none");
sec_uplink.selectedIndex = (ix > -1) ? ix : 0;
} else {
this.post_pri_uplink_load(pri_uplink, sec_uplink);
if(this.isEvdoConnected() == true) {
ix = this.getSelectIx(sec_uplink, "cellular");
} else {
ix =  this.getSelectIx(pri_uplink, "none");
}
sec_uplink.selectedIndex = (ix > -1) ? ix : 0;
}
} else {
ix = this.getSelectIx(pri_uplink, "cellular");
pri_uplink.selectedIndex = (ix > -1) ? ix : 0;
this.post_pri_uplink_load(pri_uplink, sec_uplink);
ix = this.getSelectIx(sec_uplink, "wired");
sec_uplink.selectedIndex = (ix > -1) ? ix : 0;
}
} else {
sec_uplink.selectedIndex = (six > -1) ? six : 0;
pri_uplink.selectedIndex = (pix > -1) ? pix : 0;
}
}
this.getSelectIx = function(vm, input) {
var i=0;
for(i=0; i<vm.options.length; i++) {
if(vm.options[i].value == input) {
return i;
}
}
return -1;
}
this.setUplinkManData = function (){
var key="", ix=0, d = this.collectData(true);
this.setUplinkPriority();
this.toggleManagerUplnink(true);
if(d["ref_lsrc_ipaddr"]) {
ix = this.getSelectIx(d["ref_lsrc_ipaddr"], this.data["wired_vlan"]);
d["ref_lsrc_ipaddr"].selectedIndex = (ix > -1) ? ix : 0;
}
}
this.summary = function(pWlan){
var node = SetupWizard.getDataNode("uplink");
var str ="";
str += "<span> Uplink Ports: " + SetupWizard.getDataValue("uplinkports", node) + " </span> <br/>";
var uplkfirewallstr = SetupWizard.getDataValue("uplinkfirewall", node) == 'true' ? 'Enabled' : 'Disabled';
str += "<span> Uplink firewall: " + uplkfirewallstr + " </span> <br/>";
if(this.isUsbCapable) {
var uplikManStr = SetupWizard.getDataValue("uplink_man_en") == 'true' ? 'Enabled' : 'Disabled';
str += "<span> Uplink manager: " + uplikManStr + " </span> <br/>";
}
return str;
}
this.validate = function(){
var wiredvlan = document.getElementsByName('lsrc_ipaddr')[0];
var dft_gw_subnet = SetupWizard.getDataValue("def_gw").split('.');
var wiredsubnet = "";
var flag = true;
if (wiredvlan == undefined)
return flag;
var wiredvlanip = wiredvlan.options[wiredvlan.selectedIndex].text.split(':')[1];
if (wiredvlanip == undefined)
return flag;
if (wiredvlanip == "" && dft_gw_subnet.length == 4){
flag =  false;
}else if (dft_gw_subnet.length == 4 ){
wiredsubnet =wiredvlanip.split('.');
for (var i = 0 ; i < 2; i ++){
if (WebUtil.trimString(dft_gw_subnet[i]) != WebUtil.trimString(wiredsubnet[i])){
flag =  false;
break;
}
}
}
if (flag == false){
SetupWizard.errmsg( "VLAN "+ wiredvlan.value +" for default gateway "+SetupWizard.getDataValue('def_gw') +" is not configured as a wired uplink VLAN");
return false;
}else
return true;
}
this.writeDataXML  = function(){
var node = SetupWizard.getDataNode("uplink");
var d = this.collectData();
d["uplink_man_en"] = d["uplink_man_en"]?d["uplink_man_en"]:false;
SetupWizard.setDataValue("usb_capable", this.isUsbCapable);
if(this.isUsbCapable) {
var dwp=0, dcp=0, MAX_PRIORITY=255;
dwp = parseInt(this.prio["wired"]);
dcp = parseInt(this.prio["cell"]);
if(isfactoryDefault) {
if(d["pri_uplink"] == "cellular") {
SetupWizard.setDataValue("wired_priority", dcp);
SetupWizard.setDataValue("cellular_priority", dwp);
}
} else {
if((d["pri_uplink"] == "cellular") && (dcp < dwp)) {
SetupWizard.setDataValue("cellular_priority", dwp);
SetupWizard.setDataValue("wired_priority", dcp);
} else if((d["pri_uplink"] == "wired") && (dwp < dcp)) {
SetupWizard.setDataValue("wired_priority", dcp);
SetupWizard.setDataValue("cellular_priority", dwp);
}
}
SetupWizard.setDataValue("primary_uplink", d["pri_uplink"]);
SetupWizard.setDataValue("secondary_uplink", d["sec_uplink"]);
SetupWizard.setDataValue("local_uplink", this.isUsbCapable);
SetupWizard.setDataValue("wired_vlan", d["lsrc_ipaddr"]);
SetupWizard.setDataValue("uplink_man_en", d["uplink_man_en"]);
if(this.data["mode"] == "local") {
SetupWizard.setDataValue("local_uplink", d["uplink_man_en"])
}
} else {
SetupWizard.setDataValue("local_uplink", d["uplink_man_en"]);
}
var node = SetupWizard.getDataNode("uplink");
var currPorts = (this.selUplinkPorts != 'all') ? this.selUplinkPorts:this.allPortsArray;
var oldPorts = SetupWizard.getDataValue("uplinkports", node);
var currPortsArr = (typeof(currPorts) != 'object')?this.cleanArray(currPorts.split(',')): currPorts;
var oldPortsArr = this.cleanArray(oldPorts.split(','));
var addedPorts = new Array();
var removedPorts = new Array();
var oldfirewall = SetupWizard.getDataValue("uplinkfirewall", node);
var newfirewallval = document.getElementsByName("uplink_firewall_en")[0].checked;
var uplinkfirewallnde = SetupWizard.getDataNode("uplinkfirewall");
var uplinkpolnd = SetupWizard.getDataNode("uplinkpolicyname");
if(!newfirewallval){
this.selUplinkPorts = "";
currPortsArr.length = 0;
}
for(var i=0; i<currPortsArr.length; i++) {
var found = false;
for(var j=0;j<oldPortsArr.length; j++) {
if(currPortsArr[i] == oldPortsArr[j]) {
found = true;
break;
}
}
if(!found)
addedPorts.push(currPortsArr[i]);
}
for(var i=0; i<oldPortsArr.length; i++) {
var found = false;
for(var j=0;j<currPortsArr.length; j++) {
if(currPortsArr[j] == oldPortsArr[i]) {
found = true;
break;
}
}
if(!found)
removedPorts.push(oldPortsArr[i]);
}
for(var i=0; i<addedPorts.length; i++) {
this.updatePorts(addedPorts[i], true);
}
for(var i=0; i<removedPorts.length; i++) {
this.updatePorts(removedPorts[i], false);
}
if((removedPorts.length > 0 || addedPorts.length>0))
SetupWizard.setDataValue("uplinkports", this.selUplinkPorts, node);
$parentThis.tableRule.tablePlugin('disableEdit',true);
if (oldfirewall != newfirewallval.toString()){
SetupWizard.setDataValue("uplinkfirewall", newfirewallval, node);
if(!newfirewallval){
uplinkfirewallnde.setAttribute("flag", "delete");
uplinkpolnd.setAttribute("flag", "delete");
}else {
SetupWizard.setDataValue("uplinkpolicyname",policyName,node);
}
}
var policyfound = false;
var dpolicies=SDModel.workflowNode.getElementsByTagName("policies")[0];
var index = 0;
for(var ipol=0;ipol<dpolicies.childNodes.length;ipol++) {
if(dpolicies.childNodes[ipol].nodeType != 1) continue;
var rnd = dpolicies.childNodes[ipol];
var name = SetupWizard.getDataValue("policy_name", rnd);
if(name == policyName) {
index  = ipol;
policyfound = true;
break;
}
}
var nd = null;
if(!policyfound) {
var nvp = new Array();
nvp["policy_name"]=policyName;
if(newfirewallval) {
nd = SetupWizard.setRowDataValue(-1, "policies", nvp);
}
}  else {
nd = SetupWizard.getRowData(index, "policies");
if(!newfirewallval) {
if(nd.getAttribute("flag") == "add") {
SetupWizard.removeRowData(index, "policies");
} else {
nd.setAttribute("flag","delete");
}
} else {
if(nd.getAttribute("flag") == "delete")
nd.removeAttribute("flag");
}
}
var tableData = $parentThis.tableRule.tablePlugin('getAllData', true);
if (nd && nd.getAttribute("flag") != "delete") {
var changed = false;
for (var i=0; i<this.policies[policyName].length; i++) {
if(this.policies[policyName].policyrulesflag[i] != null) {
changed = true;
break;
}
}
if(changed) {
var policyrules = SetupWizard.getDataNode("policyrules", nd);
for(var ipr=0;ipr<policyrules.childNodes.length;ipr++) {
if(policyrules.childNodes[ipr].nodeType != 1) continue;
if(policyrules.childNodes[ipr].getAttribute("original") == "true") {
if(policyrules.childNodes[ipr].getAttribute("flag") != "delete") {
var rules = policyrules.childNodes[ipr];
var nvp = SDModel.getRowDataValueNode(rules);
rolePol.cleanuprules(nvp);
for(var k in nvp) {
SDModel.setDataValue(k, nvp[k], rules);
}
policyrules.childNodes[ipr].setAttribute("flag", "delete");
}
continue;
}
policyrules.removeChild(policyrules.childNodes[ipr--]);
}
for(var i=0; i<this.policies[policyName].length;i++) {
if(this.policies[policyName].policyrulesflag[i] == "delete") {
continue;
}
var nvp = new Array();
for (var nkey in this.policies[policyName][i]) {
nvp[nkey]=$.trim(this.policies[policyName][i][nkey]);
}
rolePol.cleanuprules(nvp);
SetupWizard.setRowDataValue(-1, "policyrules", nvp, nd);
}
}
}
}
}
