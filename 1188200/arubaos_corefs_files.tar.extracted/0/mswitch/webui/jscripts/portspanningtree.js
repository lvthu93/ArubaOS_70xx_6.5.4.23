function portspanningtree() {
var myVar;
var str = "";
this.obj = new Object();
this.build_type = "";
this.show = function(sval, selChId) {
var qStr = window.location.href;
var the_length=qStr.length;
var last_char=qStr.charAt(the_length-1);
if(last_char==2){
sval = 'pch';
}
if(myVar==1){
sval = 'ports';
}
var q = new JsxwQuery();
this.vMode = q.getValue("page");
this.values = q.getValue("values");
if(this.values){
var splitValues = this.values.split("+");
sval = splitValues[0];
selChId = splitValues[1];
}
var vm = document.getElementById("displayArea");
ArciNavList.setActive( "Ports" );
str = "<table class='body' cellpadding='0' cellspacing='0'><tr class='main'><td class='main-content'>";
str += WebUtil.headerWithHelp("<h2 class='sectiontitle'><em>Network > </em> Port Spanning-tree </h2>", "help_basic.html#Port");
str += ConfigSwitchHeader.getPortHeaderHTML("portspt");
str += "<div id='tabcontentscontainer'>";
str += "<div id='pchDisplayArea'>";
str += "<table cellpadding='0' cellspacing='0' width='100%'><tr><td>";
if(!sval || sval == "ports" || sval == 'undefined') {
str += "<label id='ports'><input type='radio' onclick='portSptTree.showBlock(true)' name='portMode' class='radiocheckbox' checked>Ports</label>";
str += "<label id='portchannel'><input type='radio' onclick='portSptTree.showBlock(false)' name='portMode' class='radiocheckbox'>Port-Channel</label>";
} else {
str += "<label id='ports'><input type='radio' onclick='portSptTree.showBlock(true)' name='portMode' class='radiocheckbox'>Ports</label>";
str += "<label id='portchannel'><input type='radio' onclick='portSptTree.showBlock(false)' name='portMode' class='radiocheckbox' checked>Port-Channel</label>";
}
str += "</td></tr><tr><td height='20'></td></tr></table>";
if(!sval || sval == "ports" || sval == 'undefined') {
this.port = selChId;
str += "<div id='portSpanningTree'></div>";
} else {
this.pchPort = selChId;
str += "<div id='pchSpanningTree'>";
str += "<table width='100%'><tbody><tr><td class='labelcell' width='30%'>Port-Channel ID</td>";
str += "<td><select name='portChannelId' id='portChlId' onChange=portSptTree.showCfgPortCh('" + sval + "')>";
for(var i=0; i<8; i++) {
str += "<option value='"+i+"' "+(i==selChId?"selected":"")+">"+i+"</option>";
}
str += "</select>";
str += "</td></tr></tbody></table>";
str += "</div>";
}
str += "<div id='pchPst'></div>";
str += "</div><br />";
str += "<div class='genericcontainer'>";
str += "<div class='containerheader'><h3>Configure Spanning tree VLAN for selected port</h3></div>";
if(this.vMode == "addPortSpt" || this.vMode == "editPortSpt"){
str += "<table class='datatable' width='100%' cellpadding='0' cellspacing='0'><tbody>";
str += this.onAddEditPortSpt(this.vMode, this.values);
} else {
str += "<table class='datatable zebrastrip' width='100%' cellpadding='0' cellspacing='0'><tbody>";
str += "<tr class='datatableplaintr' ><td class='labelcell' colspan='2'>";
str += "<input type=\"button\" value=\" Add New Instance \" onclick=\"location='/screens/switch/config_controller.html?mode=port_spt&amp;page=addPortSpt&amp;vr="+myVar+"'\" id=\"add_new_instance\" class=\"button\">";
str += "</td></tr>";
if(!sval || sval == "ports" || sval == 'undefined') {
var tableStr = this.showPortSptData(sval, selChId);
} else {
var tableStr = this.showPortChSptData(sval, selChId);
}
if(tableStr)
str += tableStr;
}
str += "</table>";
str += "</div>";
str += "</div>";
str += "</td></tr></table>";
if(vm) {
vm.innerHTML = str;
if(!sval || sval == "ports" || sval == 'undefined')
this.showSelectedPorts(selChId)
}
}
this.showSelectedPorts = function(selChId) {
var vm = "";
vm = document.getElementById("portSpanningTree");
vm.innerHTML = portselection.getHTML("portSptVlan",selChId);
}
this.onAddEditPortSpt = function(mode, values){
var str = "";
if(mode == "addPortSpt") {
str += "<tr><td class='labelcell' colspan='2' width='30%'>VLAN</td>";
str += "<td><input type='text' name='vlan' size='10' maxlength='10' /></td></tr>";
str += "<tr><td class='labelcell' colspan='2'>Cost</td>";
str += "<td><input type='text' name='cost' /></td></tr>";
str += "<tr><td class='labelcell' colspan='2'>Port Priority</td>";
str += "<td><input type='text' name='portpriority' /></td></tr>";
str += "<tr align=right style='padding:0 10px;'><td colspan=\"4\">";
str += "<input type=button class=button value=\"Cancel\" name=\"portSptCancel\" onclick=\"location='/screens/switch/config_controller.html?mode=port_spt&amp'\"></td></tr>";
str += "<tr align=left style='padding:0 10px;'><td colspan=\"4\">";
str += "<table><tr><td>"
str += WebUtil.showApplyCommandBar("&nbsp;", "portSptTree.toggleCommands(this)", "portSptTree.onApply()");
str += "</td></tr></table>"
str += "</td></tr>";
} else if(mode == "editPortSpt") {
var valArr = values.split("+");
str += "<tr><td class='labelcell' colspan='2' width='30%'>VLAN</td>";
str += "<td><input type='text' name='vlan' size='10' maxlength='10' value='"+valArr[2]+"' /></td></tr>";
str += "<tr><td class='labelcell' colspan='2'>Cost</td>";
str += "<td><input type='text' name='cost' value='"+valArr[3]+"' /></td></tr>";
str += "<tr><td class='labelcell' colspan='2'>Port Priority</td>";
str += "<td><input type='text' name='portpriority' value='"+valArr[4]+"' /></td></tr>";
str += "<tr align=right style='padding:0 10px;'><td colspan=\"4\">";
str += "<input type=button class=button value=\"Cancel\" name=\"portSptCancel\" onclick=\"location='/screens/switch/config_controller.html?mode=port_spt&amp'\"></td></tr>";
str += "<tr align=left style='padding:0 10px;'><td colspan=\"4\">";
str += "<table><tr><td>"
str += WebUtil.showApplyCommandBar("&nbsp;", "portSptTree.toggleCommands(this)", "portSptTree.onApply()");
str += "</td></tr></table>"
str += "</td></tr>";
}
return str;
}
this.showPortSptData = function(sval, selChId){
var str = "";
var tablenode = "";
var execCommand = "?show spanning-tree " + this.getConfigPorts(selChId);;
var xDocsvs = WebUtil.execXml (WebUtil.execCommandContextXml+execCommand);
var dataNode = null;
if (xDocsvs != null) {
dataNode = WebUtil.getResult (xDocsvs);
}
if (WebUtil.isError (dataNode)) {
return;
}
str += "<tr class='datatableplaintr'><TD height='30' colspan=8></TD></tr>";
str += "<tr><TH>VLAN ID</TH>";
str += "<TH>State</TH>";
str += "<TH>Cost</TH>";
str += "<TH>Priority</TH>";
str += "<TH>Portfast</TH>";
str += "<TH>Role</TH>";
str += "<TH colspan=2></TH></tr>";
tablenode = dataNode.childNodes[0]
for(var i=1;i<tablenode.childNodes.length;i++){
var dataArr = tablenode.childNodes[i];
var vlan = JsspCore.trim(dataArr.childNodes[0].firstChild.nodeValue);
var cost = JsspCore.trim(dataArr.childNodes[2].firstChild.nodeValue);
var ppri = JsspCore.trim(dataArr.childNodes[3].firstChild.nodeValue)
str += "<tr><TD>" + dataArr.childNodes[0].firstChild.nodeValue + "</TD>";
str += "<TD>" + dataArr.childNodes[1].firstChild.nodeValue + "</TD>";
str += "<TD>" + dataArr.childNodes[2].firstChild.nodeValue + "</TD>";
str += "<TD>" + dataArr.childNodes[3].firstChild.nodeValue + "</TD>";
str += "<TD>" + dataArr.childNodes[4].firstChild.nodeValue + "</TD>";
str += "<TD>" + dataArr.childNodes[5].firstChild.nodeValue + "</TD>";
str += "<TD align=center>";
str += "<INPUT class=button onclick=\"location='/screens/switch/config_controller.html?mode=port_spt&amp;page=editPortSpt&amp;values="+sval+"+"+selChId+"+"+vlan+"+"+cost+"+"+ppri+"'\" type=button value=\" Edit \">";
str += "&nbsp;<INPUT class=button onclick=\"portSptTree.onDeletePortSpt('" + vlan + "')\" type=button value=\" Delete \" >";
str += "&nbsp;</TD>";
}
return str;
}
this.showPortChSptData = function(sval,selChId){
var str = "";
var tablenode = "";
if(selChId){
var sport = selChId;
} else {
var portType = document.getElementsByName('portMode');
if(portType[1]) {
if(portType[1].checked)
if(document.getElementsByName('portChannelId')[0])
var sport = document.getElementsByName('portChannelId')[0].value;
else
var sport = "0";
} else {
var sport = "0";
}
}
var execCommand = "?show spanning-tree interface port-channel " + sport;
var xDocsvs = WebUtil.execXml (WebUtil.execCommandContextXml+execCommand);
var dataNode = null;
if (xDocsvs != null) {
dataNode = WebUtil.getResult (xDocsvs);
}
if (WebUtil.isError (dataNode)) {
return;
}
str += "<tr class='datatableplaintr'><TD height='30' colspan=8></TD></tr>";
str += "<tr><TH>VLAN ID</TH>";
str += "<TH>State</TH>";
str += "<TH>Cost</TH>";
str += "<TH>Priority</TH>";
str += "<TH>Portfast</TH>";
str += "<TH>Role</TH>";
str += "<TH colspan=2></TH></tr>";
tablenode = dataNode.childNodes[0]
for(var i=1;i<tablenode.childNodes.length;i++){
var dataArr = tablenode.childNodes[i];
var vlan = JsspCore.trim(dataArr.childNodes[0].firstChild.nodeValue);
var cost = JsspCore.trim(dataArr.childNodes[2].firstChild.nodeValue);
var ppri = JsspCore.trim(dataArr.childNodes[3].firstChild.nodeValue)
str += "<tr><TD>" + dataArr.childNodes[0].firstChild.nodeValue + "</TD>";
str += "<TD>" + dataArr.childNodes[1].firstChild.nodeValue + "</TD>";
str += "<TD>" + dataArr.childNodes[2].firstChild.nodeValue + "</TD>";
str += "<TD>" + dataArr.childNodes[3].firstChild.nodeValue + "</TD>";
str += "<TD>" + dataArr.childNodes[4].firstChild.nodeValue + "</TD>";
str += "<TD>" + dataArr.childNodes[5].firstChild.nodeValue + "</TD>";
str += "<TD align=center>";
str += "<INPUT class=button onclick=\"location='/screens/switch/config_controller.html?mode=port_spt&amp;page=editPortSpt&amp;values="+sval+"+"+selChId+"+"+vlan+"+"+cost+"+"+ppri+"'\" type=button value=\" Edit \">";
str += "&nbsp;<INPUT class=button onclick=\"portSptTree.onDeletePortSpt('" + vlan + "')\" type=button value=\" Delete \" >";
str += "&nbsp;</TD>";
}
return str;
}
this.toggleCommands = function(srcElem) {
document.getElementById("commands").style.textAlign = 'left';
var vm_cmd = document.getElementById("commands");
var cmds = "";
if(vm_cmd.style.display == "block") {
vm_cmd.style.display = "none";
srcElem.innerHTML = "View Commands";
} else {
if(isNoError = this.validatePortSpt()){
cmds = this.buildCommands(false);
var strcmds = "";
for(var i=0; i<cmds.length; i++) {
strcmds += cmds[i]+"<br />";
}
if(cmds.length < 1)
strcmds = WebUtil.noChangeMsg;
else
strcmds += "!";
vm_cmd.style.display = "block";
vm_cmd.innerHTML = strcmds;
srcElem.innerHTML = "Hide Commands";
}
}
}
this.onApply = function() {
var cmds = this.buildCommands(true);
var pId  = document.getElementsByName("portChannelId")[0];
var msg  = "";
for(var i=0; i<cmds.length; i++) {
var xDoc = WebUtil.execXml(WebUtil.execCommandContextXml+"?"+cmds[i]);
var dataNode = (xDoc) ? WebUtil.getResult(xDoc) : null;
var errstr   = WebUtil.isError(dataNode);
if(errstr) {
if(msg.length == 0) msg = errstr;
}
}
if(msg)
alert(msg);
else
location = "/screens/switch/config_controller.html?mode=port_spt";
}
this.onDeletePortSpt = function(index){
if(!confirm("Are you sure you want to delete vlan "+index+"?"))
return;
var execCommand = "?no spanning-tree vlan "+index;
var xDoc = WebUtil.execXml (WebUtil.execCommandContextXml+execCommand);
var dataNode = null;
if (xDoc != null)
{
dataNode = WebUtil.getResult (xDoc);
}
if (WebUtil.isError (dataNode))
{
alert ("Error deleting spanning-tree vlan:" + WebUtil.isError (dataNode));
return;
}
location="/screens/switch/config_controller.html?mode=port_spt";
}
this.buildCommands = function(flag){
var portcommand = new Array();
var portType = document.getElementsByName('portMode');
if(portType) {
if(portType[0].checked){
this.model = WebUtil.getSwitchModel();
portcommand[portcommand.length] = this.getConfigPorts();
var applyCmd = (flag)?portcommand[0]:"";
if(this.vlanRange) {
if(this.cost)
portcommand[portcommand.length] = applyCmd + " spanning-tree vlan range " + this.vlan + " cost " + this.cost;
if(this.portpriority)
portcommand[portcommand.length] = applyCmd + " spanning-tree vlan range " + this.vlan + " port-priority " + this.portpriority;
} else {
if(this.cost)
portcommand[portcommand.length] = applyCmd + " spanning-tree vlan " + this.vlan + " cost " + this.cost;
if(this.portpriority)
portcommand[portcommand.length] = applyCmd + " spanning-tree vlan " + this.vlan + " port-priority " + this.portpriority;
}
} else {
var portChId = document.getElementsByName('portChannelId')[0].value;
portcommand[portcommand.length] = "interface port-channel " + portChId;
var applyCmd = (flag)?portcommand[0]:"";
if(this.vlanRange) {
if(this.cost)
portcommand[portcommand.length] = applyCmd + " spanning-tree vlan range " + this.vlan + " cost " + this.cost;
if(this.portpriority)
portcommand[portcommand.length] = applyCmd + " spanning-tree vlan range " + this.vlan + " port-priority " + this.portpriority;
} else {
if(this.cost)
portcommand[portcommand.length] = applyCmd + " spanning-tree vlan " + this.vlan + " cost " + this.cost;
if(this.portpriority)
portcommand[portcommand.length] = applyCmd + " spanning-tree vlan " + this.vlan + " port-priority " + this.portpriority;
}
}
}
return portcommand;
}
this.validatePortSpt = function(){
this.vlan = document.getElementsByName('vlan')[0].value;
this.cost = document.getElementsByName('cost')[0].value;
this.portpriority = document.getElementsByName('portpriority')[0].value;
this.vlanRange = "";
this.vlanSingle = "";
var isNoError = true;
if(this.vlan.match(new RegExp("-"))){
this.vlanRange = this.vlan.split("-");
} else if (this.vlan.match(new RegExp(","))) {
this.vlanRange = this.vlan.split(",");
} else {
this.vlanSingle = this.vlan;
}
if(this.vlan == ""){
alert("Please enter VLAN");
document.getElementsByName('vlan')[0].focus();
return isNoError = false;
} else {
if(this.vlanSingle){
if(this.vlanSingle < 1 || this.vlanSingle > 4094){
this.getResult("Invalid Spanning Tree Vlan, Range (1-4094)", "red");
this.eflag = true;
return isNoError = false;
}
} else {
if((this.vlanRange[0] < 1 || this.vlanRange[0] > 4094) || (this.vlanRange[1] < 1 || this.vlanRange[1] > 4094)){
this.getResult("Invalid Spanning Tree Vlan, Range (1-4094)", "red");
this.eflag = true;
return isNoError = false;
}
}
}
if(this.cost == "" || this.cost < 0 || this.cost > 65535) {
this.getResult("Invalid Spanning Tree Port Cost, Range (0-65535)", "red");
this.eflag = true;
return isNoError = false;
}
if(this.portpriority == "" || this.portpriority < 0 || this.portpriority > 255) {
this.getResult("Invalid Spanning Tree Port Priority, Range (0-255)", "red");
this.eflag = true;
return isNoError = false;
}
return isNoError;
}
this.showBlock = function(flag){
if(flag == true) {
myVar = 1;
this.prttype = 'ports';
this.show('ports');
WebUtil.show ('portSpanningTree', true);
WebUtil.show ('pchSpanningTree', false);
} else {
myVar = 2;
this.prttype = 'pch';
this.show('pch');
WebUtil.show ('portSpanningTree', false);
WebUtil.show ('pchSpanningTree', true);
}
}
this.getResult = function(res,clr)
{
var tableHTML = "";
tableHTML += "<table>"
tableHTML += "<tr><td><font color='"+clr+"'>"+res+"</font>";
tableHTML += "</td></tr>";
tableHTML +="</table>";
var result = document.getElementById('result');
result.innerHTML = tableHTML;
}
this.getConfigPorts = function(selChId){
this.model = WebUtil.getSwitchModel();
this.build_type = WebUtil.getBuildType(this.model);
var slot ="";
var status="";
var vslots = new Array();
this.vslots1 = new Array();
this.vnslots = new Array();
this.cardtypes = new Array();
this.xDocsps1 = new Array();
this.xDocsvln = null;
this.xDocsag = null;
this.vslots1 = new Array();
this.gecard = new Array();
var execSlotCommand = "?show slots";
var xDocslot = WebUtil.execXml (WebUtil.execCommandContextXml+execSlotCommand);
var dataNodeSlot = null;
if (xDocslot != null)
dataNodeSlot = WebUtil.getResult (xDocslot);
if (WebUtil.isError (dataNodeSlot))
{
return;
}
var tableNodeSlot = dataNodeSlot.childNodes[0];
for (var s = 1; s < tableNodeSlot.childNodes.length; s++)
{
slot = tableNodeSlot.childNodes[s].childNodes[0].firstChild.nodeValue;
status=  tableNodeSlot.childNodes[s].childNodes[1].firstChild.nodeValue;
vslots[vslots.length] = slot;
slotnum = parseInt(slot);
var cardtype = tableNodeSlot.childNodes[s].childNodes[2].firstChild.nodeValue;
if (!isNaN(slotnum)) {
vslots[slotnum] = slot;
if(status =="Present") {
this.vslots1[this.vslots1.length] = slot;
this.cardtypes[slotnum] = cardtype;
}
}
}
var execCommand = "";
for (var i=0; i<this.vslots1.length; i++) {
var slotnum = parseInt(this.vslots1[i]);
execCommand ="?show private port status "+this.vslots1[i]+" 0 26";
this.xDocsps1[slotnum] = WebUtil.execXml (WebUtil.execCommandContextXml+execCommand);
var dataNode = null;
if (this.xDocsps1[slotnum] != null)
dataNode = WebUtil.getResult (this.xDocsps1[slotnum]);
if (WebUtil.isError (dataNode))
{
return;
}
this.vnslots[parseInt(this.vslots1[i])]=WebUtil.parseCliTable(this.xDocsps1[slotnum]);
}
var portcommand = "";
if(selChId){
var sport = selChId;
} else {
var portType = document.getElementsByName('portMode');
if(portType[0]) {
if(portType[0].checked)
if(document.getElementsByName('portsId')[0])
var sport = document.getElementsByName('portsId')[0].value;
else
var sport = "1/0";
} else {
var sport = ((WebUtil.in_array(this.build_type, "porfidio, grozdova, grappa, ouzo, palinka, amarula")) ? "0/0/1" : "1/0");
}
}
var sltype=0, module=0, portnum=0;
if(WebUtil.in_array(this.build_type, "porfidio, grozdova, grappa, ouzo, palinka, amarula")) {
var matched = null;
if((matched = sport.match(/(.*)\/(.*)\/(.*)/))) {
sltype  = matched[0];
module  = matched[1];
portnum = matched[2];
}
} else {
var ve= sport.indexOf("/");
sltype=sport.substr(0,ve);
portnum = sport.substr(ve+1,sport.length);
}
if(this.model =="Aruba5000" || this.model == "Aruba6000" || this.build_type == "syrah")
{
for(var n=0;n <vslots.length;n++)
{
var slotno = vslots[n];
if(this.cardtypes[slotno]==null)
continue;
if(this.vnslots[slotno][0].rows.length < 26) {
this.gecard[slotno]=true;
} else {
this.gecard[slotno]=false;
}
}
if (this.cardtypes[sltype]=="M3mk1") {
portcommand ="interface gigabitethernet "+sport;
}
else if(portnum =="24" || portnum =="25")
{
portcommand ="interface gigabitethernet "+sport;
}
else
{
if(this.gecard[parseInt(sltype)])
{
portcommand ="interface gigabitethernet "+sport;
}
else {
portcommand ="interface fastethernet "+sport;
}
}
}
if(this.model =="Aruba200") {
var _eth_type = (portnum == "0" ? "fastethernet " : "gigabitethernet ");
portcommand.push("interface "+_eth_type+sport);
}
if(this.build_type =="cabernet" || this.model == "Aruba620") {
var _eth_type = (portnum == "8" ? "gigabitethernet " : "fastethernet ");
portcommand = "interface "+_eth_type+sport;
}
if(WebUtil.in_array(this.build_type, "nebbiolo, grenache, porfidio, grozdova, grappa, ouzo, palinka, amarula")) {
portcommand ="interface gigabitethernet "+sport;
}
return portcommand;
}
this.showCfgPortCh = function(sval){
if(sval == "pch")
var selObj = document.getElementById('portChlId');
else
var selObj = document.getElementById('portsId');
var selIndex = selObj.selectedIndex;
var selChId = selObj.options[selIndex].value;
this.show(sval,selChId);
}
}
var portSptTree = new portspanningtree();
