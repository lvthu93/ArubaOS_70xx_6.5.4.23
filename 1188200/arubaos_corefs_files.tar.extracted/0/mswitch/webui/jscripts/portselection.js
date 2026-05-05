String.prototype.nospace = function()
{
return this.replace(/\ /gi,"");
}
function interface_cellular() {
this.init = true;
this.acls = new Array();
this.cdata = {"session-acl":"--none--"};
this.isPefInstalled = WebUtil.isLicenseKeyInstalled(WebUtil.WLAN_SGW);
this.getData = function(forceInit) {
if(!this.isPefInstalled) {
return;
}
if(this.init == true || forceInit == true) {
this.cdata = {"session-acl":"--none--"};
this.acls = portselection.getSessionAccessLists();
var xDoc = WebUtil.execXml(WebUtil.getRunningConfigXml+"?8212");
var dataNode = (xDoc) ? WebUtil.getResult(xDoc) : null;
try {
var i=0, flag = false, cmds = dataNode.getElementsByTagName("cmd");
for(i=0; i<cmds.length; i++) {
if(cmds[i].hasChildNodes()) {
var cmdstr = cmds[i].firstChild.nodeValue;
if(cmdstr.match(/interface cellular/)) {
flag = true;
} else if(flag && cmdstr.match(/ip access-group (.*) session/)) {
this.cdata["session-acl"] = RegExp.$1;
} else if(flag && cmdstr.match(/!/)) {
flag = false;
break;
}
}
}
} catch(e) {
alert("Error retrieving data!\nError: "+e);
}
this.init = false;
}
}
this.buildCommands = function(isView) {
if(!this.isPefInstalled) return new Array();
var i=0, nocmd = false, cmap = {"sfpolicy":"session-acl"};
var vm = document.getElementsByName("sfpolicy");
var prefix = "interface cellular", cmds = new Array();
var cellcmd = "ip access-group", suffix = "session";
var wspace = "&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;";
if(vm && vm[0]) {
var vmval = vm[0].options[vm[0].selectedIndex].value;
nocmd = (vmval == "--none--");
if(vmval != this.cdata["session-acl"]) {
if(isView) {
cmds.push(prefix);
if(nocmd) {
cmds.push(wspace+"no "+cellcmd+" \""+this.cdata["session-acl"]
+"\" "+suffix);
} else {
cmds.push(wspace+cellcmd+" \""+vmval+"\" "+suffix);
}
cmds.push("!");
} else {
if(nocmd) {
cmds.push(prefix + " no " + cellcmd + " \""+this.cdata["session-acl"]
+"\" "+suffix);
} else {
cmds.push(prefix + " " + cellcmd + " \""+vmval+"\" "+suffix);
}
}
}
}
return cmds;
}
this.toggleCommands = function( srcElem ) {
var cmdDiv = document.getElementById('commands');
var resDiv = document.getElementById("result");
resDiv.innerHTML = "&nbsp;";
if( cmdDiv.style.display == "block" ) {
cmdDiv.style.display = "none";
srcElem.innerHTML = "View Commands";
} else {
var cmd_str="", j, cmds = this.buildCommands(true);
for(j=0; j<cmds.length; j++) {
cmd_str += cmds[j] + "<br />";
}
if(cmds.length == 0) {
cmd_str = WebUtil.noChangeMsg;
}
cmdDiv.innerHTML = cmd_str;
cmdDiv.style.display = 'block';
srcElem.innerHTML = "Hide Commands";
}
}
this.apply = function() {
var i=0, xDoc = null, node = null, msg = "";
var cmds = this.buildCommands();
for(i=0; i<cmds.length; i++) {
xDoc = WebUtil.execXml(WebUtil.execCommandContextXml+"?"+cmds[i]);
node = (xDoc) ? WebUtil.getResult(xDoc) : null;
if(node) {
if((msg = WebUtil.isError(node))) {
if(msg.length > 0) {
msg = "<font color='red'>"+msg+"</font>";
break;
}
}
}
}
if(msg || msg.length == 0) {
msg = "<font color='blue'>Configuration Updated Successfully</font>";
}
this.show(true, msg);
return;
}
this.getHTML = function(msg, forceInit) {
this.getData(forceInit);
var i=0, str = "";
var emsg = (msg) ? msg : "&nbsp;";
str = "<div class='genericcontainer'>";
str += "<div class='containerheader'><h3>Configure Interface Cellular</h3></div>";
str += "<table class='datatable'><tbody>";
str += "<tr><td class='labelcell' width='30%'>Session Firewall Policy</td>";
str += "<td>";
str += "<select name='sfpolicy'>";
str += "<option value='--none--'>--NONE--</option>";
for(i=0; i<this.acls.length; i++) {
str += "<option value='"+this.acls[i]+"'>"+this.acls[i]+"</option>";
}
str += "</select></td></tr>";
str += "</tbody></table><br />";
str += WebUtil.showApplyCommandBar(emsg, "ifCell.toggleCommands(this)", "ifCell.apply()");
str += "</div>";
return str;
}
this.show = function(forceInit, msg) {
var str = "", vm = WebUtil.show("displayArea", true);
try {
ArciNavList.setActive("Ports");
str += WebUtil.headerWithHelp("<H2 class=sectiontitle><em>Network > </em>Cellular</H2>", "help_basic.html#cell");
str += ConfigSwitchHeader.getPortHeaderHTML("ifcellular");
str += "<div id='tabcontentscontainer'>";
str += this.getHTML(msg, forceInit);
str += "</div>";
vm.innerHTML = str;
if(!this.isPefInstalled) {
var j = 0, vim = null, controls = new Array("sfpolicy");
for(j=0; j<controls.length; j++) {
vim = document.getElementsByName(controls[j]);
if(vim && vim[0]) {
vim[0].disabled = true;
vim[0].style.backgroundColor = WebUtil.disabledColor;
}
}
} else {
var vim = document.getElementsByName("sfpolicy")[0];
var ix = WebUtil.getSelectIx(vim, this.cdata["session-acl"]);
vim.selectedIndex = (ix >= 0) ? ix : 0;
}
} catch(e) {
alert(e);
}
}
}
var ifCell = new interface_cellular();
function portselection()
{
this.name = "portselection";
this.plist = new Array();
this.vlans = "";
this.adminstate = "";
this.poe = "";
this.cpoe="";
this.trusted = "";
this.pspeed = "";
this.pduplexity = "";
this.speedmode = "";
this.pmode = "";
this.pmonitored = "";
this.portMaxMacCount = "";
this.portSecShutdownInterval = "";
this.portSecLevel = "logging";
this.agroup = "";
this.agroupst = "";
this.sptree = "";
this.sppf = "";
this.spbpdu = "";
this.sptreest = "";
this.model = "";
this.browser = "";
this.callFromVlan1Conf = false;
this.prevselect = new Array();
this.xDocsps = null
this.xDocsps1 = new Array();
this.xDocsvln = null;
this.xDocsag = null;
this.vslots1 = null;
this.cardtypes = new Array();
var vlist = new Array();
this.gecard = new Array();
this.viewcommandlist = null;
this.nvlan="";
this.allowall=true;
this.allowvlanstr="";
this.disallowvlanstr="";
this.spcost=19;
this.spprio=128;
this.sppointtopoint=true;
this.xsecmac= "";
this.xsecmtu= "";
this.xsecvid= 0;
this.xseckey= "****************";
this.xsecalist= new Array();
this.cbarr=new Array();
this.selslot = 1;
this.selport = 0;
this.selporttype = "";
this.portColor='rgb(246,246,246)';
this.selPortColor= "rgb(255,242,144)";
this.lastselect=null;
this.eflag = true;
this.emsg  = "";
this.indent = "&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;";
this.emptystr = this.indent + "<b>Unavailable</b>";
this.supstr   = this.indent + "<b>Supervisor Card</b>";
this.psupstr  = this.indent + "<b>Peer Supervisor Card</b>";
this.peerSupPresent = false;
this.supSlot = 0;
this.portcfg = null;
this.lacpGrpId = "";
this.lacpMode = "";
this.lacpPriority = "";
this.lacpTimeout = "";
this.build_type  = "nebbiolo";
this.jumboMtuValue = "";
this.jumboStatus = true;
this.lldp_transmit = "";
this.lldp_receive = "";
this.lldp_med = "";
this.lldp_interval = "";
this.lldp_hold = "";
this.lldp_hold_timer = "";
this.lldp_count = "";
this.lldp_fast_interval = "";
var browserDetail = window.navigator.userAgent.toLowerCase();
if(navigator.userAgent.indexOf("MSIE")>=0 || (navigator.userAgent.indexOf("Trident")>=0 && browserDetail.indexOf("gecko") >= 0)){
this.browser = "MSIE";
}else if (browserDetail.indexOf("firefox") >= 0){
this.browser = "FIREFOX";
}else if (browserDetail.indexOf("chrome") >= 0){
this.browser = "CHROME";
}else if (browserDetail.indexOf("safari") >= 0){
this.browser = "SAFARI";
}
this.getPortButton = function(cls, slotno, port)
{
var buffer="<INPUT class="+cls+"-button onclick="+this.name+".onPortClick("+slotno+","+port+") type=button name=button"+slotno+""+port+" value="+port+"> ";
return buffer;
}
this.getLineCard = function (slotno, cardtype, portable) {
if (cardtype==null)
return this.emptystr;
var slotHTML = "";
switch(cardtype) {
case "M3mk1":
slotHTML+=this.indent+"<b>Slot "+slotno+"</b>";
slotHTML+="<DIV id=lc"+slotno+">";
slotHTML+="<TABLE class=module>";
slotHTML+="<TBODY>";
slotHTML+="<TR>";
slotHTML+="<TD align=left valign=bottom>";
slotHTML+="<P class=port-group>";
var ports = portable[slotno][0].rows;
var col = portable[slotno][0].thixs["PortType"];
for (var i=0; i<ports.length; i+=2) {
if (JsspCore.trim(ports[i][col])=="GE")
slotHTML+=this.getPortButton("gigport",slotno, i);
}
slotHTML+="</P>";
slotHTML+="<P class=port-group>";
for (var i=1; i<ports.length; i+=2)  {
if (JsspCore.trim(ports[i][col])=="GE")
slotHTML+=this.getPortButton("gigport",slotno, i);
}
slotHTML+="</P></TD>";
slotHTML+="<TD align=left valign=bottom>";
slotHTML+="<P class=port-group style='text-align: left;'>";
for (var i=1; i<ports.length; i++)  {
if (JsspCore.trim(ports[i][col])=="XG")
slotHTML+=this.getPortButton("xgport", slotno, i)
}
slotHTML+="</P></TD></TR>";
slotHTML+="</TBODY></TABLE></DIV>";
break;
case "SC":
var str = this.emptystr;
if(parseInt(this.supSlot)==slotno)
str = this.supstr;
else if(this.peerSupPresent)
str = this.psupstr;
slotHTML = str;
break;
case "LC1":
case "LC2":
var str = "";
if(portable[slotno][0].rows.length<26) {
this.gecard[slotno]=true;
} else {
this.gecard[slotno]=false;
}
var show = (str != "")? "style='display:none;'" : "";
if(str == "")
slotHTML+=this.indent+"<b>Slot "+slotno+"</b>";
slotHTML+="<DIV id=lc"+slotno+">";
slotHTML+="<TABLE class=module>";
slotHTML+="<TBODY>";
slotHTML+="<TR>";
if(str != "") {
slotHTML+="<TD align=left>";
slotHTML += str + "</TD></TR></TBODY></TABLE></DIV>";
} else if (this.gecard[slotno] == true) {
slotHTML+="<TD align=left>";
slotHTML+="<P class=port-group>";
slotHTML+=this.getPortButton("gigport",slotno, 0);
slotHTML+=this.getPortButton("gigport",slotno, 1);
slotHTML+="</P></TD></TR>";
} else {
slotHTML+="<TD align=left>";
slotHTML+=str+"<P class=port-group>";
slotHTML+=this.getPortButton("gigport",slotno, 24);
slotHTML+=this.getPortButton("gigport",slotno, 25);
slotHTML+="</P>";
slotHTML+="<P class=port-group>";
slotHTML+=this.getPortButton("port",slotno, 0);
slotHTML+=this.getPortButton("port",slotno, 2);
slotHTML+=this.getPortButton("port",slotno, 4);
slotHTML+=this.getPortButton("port",slotno, 6);
slotHTML+=this.getPortButton("port",slotno, 8);
slotHTML+=this.getPortButton("port",slotno, 10);
slotHTML+=this.getPortButton("port",slotno, 12);
slotHTML+=this.getPortButton("port",slotno, 14);
slotHTML+=this.getPortButton("port",slotno, 16);
slotHTML+=this.getPortButton("port",slotno, 18);
slotHTML+=this.getPortButton("port",slotno, 20);
slotHTML+=this.getPortButton("port",slotno, 22);
slotHTML+="</P>";
slotHTML+="<P class=port-group>";
slotHTML+=this.getPortButton("port",slotno, 1);
slotHTML+=this.getPortButton("port",slotno, 3);
slotHTML+=this.getPortButton("port",slotno, 5);
slotHTML+=this.getPortButton("port",slotno, 7);
slotHTML+=this.getPortButton("port",slotno, 9);
slotHTML+=this.getPortButton("port",slotno, 11);
slotHTML+=this.getPortButton("port",slotno, 13);
slotHTML+=this.getPortButton("port",slotno, 15);
slotHTML+=this.getPortButton("port",slotno, 17);
slotHTML+=this.getPortButton("port",slotno, 19);
slotHTML+=this.getPortButton("port",slotno, 21);
slotHTML+=this.getPortButton("port",slotno, 23);
slotHTML+="</P></TD></TR>";
}
slotHTML+="</TBODY></TABLE></DIV>";
break;
}
return slotHTML;
}
this.getCardDetail = function(slots,slots1,cardtypes,portable)
{
var tableHTML = "";
var slotHTML = new Array();
var slot0="";
var slot1="";
var slot2="";
var slot3="";
for (var n = 0; n < 5; n++) {
this.gecard[n] = false;
}
if(this.model == "Aruba5000" || this.model == "Aruba6000" )
{
for(var n=0;n <slots.length;n++)
{
var slotno = slots[n];
slotHTML[slotno]=this.getLineCard(slotno, cardtypes[slotno], portable);
}
tableHTML +="<DIV class='genericcontainer' id='line-card'>";
tableHTML+="<DIV  id='port-selection' style='width:100%'>";
tableHTML+="<DIV class='containerheader'>";
tableHTML+="<H3>Port Selection</H3></DIV>";
tableHTML+="<TABLE id='switch-layout'>";
tableHTML+="<TBODY>";
tableHTML+="<TR>";
tableHTML+="<TD>";
tableHTML+=slotHTML[2];
tableHTML+="</TD><TD>";
tableHTML+=slotHTML[3];
tableHTML +="</TD></TR>";
tableHTML+="<TR>";
tableHTML+="<TD>";
tableHTML+=slotHTML[0];
tableHTML+="<TD>";
tableHTML+=slotHTML[1];
tableHTML +="</TD></TR></TBODY></TABLE></DIV></CENTER>";
}
if(this.model == "Aruba200")
{
var slotno ="1";
tableHTML +="<DIV class='genericcontainer' id='aruba-200'>";
tableHTML+="<DIV  id='port-selection' style='width:100%'>";
tableHTML+="<DIV class='containerheader'>";
tableHTML+="<H3>Port Selection</H3></DIV>";
tableHTML+="<TABLE width=100% id='switch-layout'>";
tableHTML+="<TBODY>";
tableHTML+="<TR>";
tableHTML+="<TD>";
tableHTML+="<DIV id=lc"+slotno+">";
tableHTML+="<TABLE class=module>";
tableHTML+="<TBODY>";
tableHTML+="<TR>";
tableHTML+="<TD class=portscell>";
tableHTML+="<P align=center>";
tableHTML+=this.getPortButton("port",slotno, 0);
tableHTML+="&nbsp;&nbsp;&nbsp;";
tableHTML+=this.getPortButton("port",slotno, 1);
tableHTML+="</P>";
tableHTML+="</TD></TR><TR><TD>&nbsp;</TD></TR>";
tableHTML+="</TBODY></TABLE></DIV>";
tableHTML+="</TD>";
tableHTML +="</TR></TBODY></TABLE></DIV>";
}
if(this.model == "Aruba800"
|| this.model == "Aruba8E"
|| this.model == "Aruba804"
|| this.model == "Aruba850")
{
var slotno ="1";
tableHTML +="<DIV class='genericcontainer' id='aruba-800'>";
tableHTML+="<DIV  id='port-selection' style='width:100%'>";
tableHTML+="<DIV class='containerheader'>";
tableHTML+="<H3>Port Selection</H3></DIV>";
tableHTML+="<TABLE width=100% id='switch-layout'>";
tableHTML+="<TBODY>";
tableHTML+="<TR>";
tableHTML+="<TD>";
tableHTML+="<DIV id=lc"+slotno+">";
tableHTML+="<TABLE class=module>";
tableHTML+="<TBODY>";
tableHTML+="<TR>";
tableHTML+="<TD class=portscell>";
tableHTML+="<P align=center>";
for (var i=0; i<=3; i++)
tableHTML+=this.getPortButton("port",slotno, i);
tableHTML+="&nbsp;&nbsp;&nbsp;";
for (var i=4; i<=7; i++)
tableHTML+=this.getPortButton("port",slotno, i);
tableHTML+="&nbsp;&nbsp;&nbsp;";
tableHTML+=this.getPortButton("port",slotno, 8);
tableHTML+="</P>";
tableHTML+="</TD></TR><TR><TD>&nbsp;</TD></TR>";
tableHTML+="</TBODY></TABLE></DIV>";
tableHTML+="</TD>";
tableHTML +="</TR></TBODY></TABLE></DIV>";
}
if(this.model == "Aruba620") {
var slotno ="1";
tableHTML +="<DIV class='genericcontainer' id='aruba-620'>";
tableHTML+="<DIV  id='port-selection' style='width:100%'>";
tableHTML+="<DIV class='containerheader'>";
tableHTML+="<H3>Port Selection</H3></DIV>";
tableHTML+="<TABLE id='switch-layout'>";
tableHTML+="<TBODY>";
tableHTML+="<TR>";
tableHTML+="<TD>";
tableHTML+="<DIV id=lc"+slotno+">";
tableHTML+="<TABLE class=module>";
tableHTML+="<TBODY>";
tableHTML+="<TR>";
tableHTML+="<TD class=portscell>";
tableHTML+="<TABLE><TR><TD style='width:20%' >&nbsp;</TD><TD align=center>";
tableHTML+="<P align=left>";
tableHTML+="&nbsp;&nbsp;&nbsp;&nbsp;";
for (var i=4; i<=7; i++) {
tableHTML+=this.getPortButton("port",slotno, i);
}
tableHTML+="</P>";
tableHTML+="<P align=left>";
tableHTML+="&nbsp;&nbsp;&nbsp;&nbsp;";
for (var i=0; i<=3; i++) {
tableHTML+=this.getPortButton("port",slotno, i);
}
tableHTML+="&nbsp;&nbsp;&nbsp;";
tableHTML+=this.getPortButton("port",slotno, 8);
tableHTML+="</P>";
tableHTML+="</TD><TD style='width:20%'>&nbsp;</TD></TR></TABLE>";
tableHTML+="</TD></TR><TR><TD>&nbsp;</TD></TR>";
tableHTML+="</TBODY></TABLE></DIV>";
tableHTML+="</TD>";
tableHTML +="</TR></TBODY></TABLE></DIV>";
}
if(this.model == "Aruba2400"
|| this.model == "Aruba2424"
|| this.model == "Aruba2450"
|| this.model == "Aruba24E")
{
var slotno ="1";
tableHTML +="<DIV class='genericcontainer' id='aruba-2400'>";
tableHTML+="<DIV  id='port-selection' style='width:100%'>";
tableHTML+="<DIV class='containerheader'>";
tableHTML+="<H3>Port Selection</H3></DIV>";
tableHTML+="<TABLE id='switch-layout'>";
tableHTML+="<TBODY>";
tableHTML+="<TR>";
tableHTML+="<TD>";
tableHTML+="<DIV id=lc"+slotno+">";
tableHTML+="<TABLE class=module>";
tableHTML+="<TBODY>";
tableHTML+="<TR>";
tableHTML+="<TD class=portscell>";
tableHTML+="<TABLE><TR><TD style='width:20%' >&nbsp;</TD><TD align=center>";
tableHTML+="<P align=left>";
tableHTML+="&nbsp;&nbsp;&nbsp;&nbsp;";
tableHTML+=this.getPortButton("port",slotno, 0);
tableHTML+=this.getPortButton("port",slotno, 2);
tableHTML+=this.getPortButton("port",slotno, 4);
tableHTML+=this.getPortButton("port",slotno, 6);
tableHTML+="&nbsp;&nbsp;&nbsp;";
tableHTML+=this.getPortButton("port",slotno, 8);
tableHTML+=this.getPortButton("port",slotno, 10);
tableHTML+=this.getPortButton("port",slotno, 12);
tableHTML+=this.getPortButton("port",slotno, 14);
tableHTML+="&nbsp;&nbsp;&nbsp;";
tableHTML+=this.getPortButton("port",slotno, 16);
tableHTML+=this.getPortButton("port",slotno, 18);
tableHTML+=this.getPortButton("port",slotno, 20);
tableHTML+=this.getPortButton("port",slotno, 22);
tableHTML+="</P>";
tableHTML+="<P align=left>";
tableHTML+="&nbsp;&nbsp;&nbsp;&nbsp;";
tableHTML+=this.getPortButton("port",slotno, 1);
tableHTML+=this.getPortButton("port",slotno, 3);
tableHTML+=this.getPortButton("port",slotno, 5);
tableHTML+=this.getPortButton("port",slotno, 7);
tableHTML+="&nbsp;&nbsp;&nbsp;";
tableHTML+=this.getPortButton("port",slotno, 9);
tableHTML+=this.getPortButton("port",slotno, 11);
tableHTML+=this.getPortButton("port",slotno, 13);
tableHTML+=this.getPortButton("port",slotno, 15);
tableHTML+="&nbsp;&nbsp;&nbsp;";
tableHTML+=this.getPortButton("port",slotno, 17);
tableHTML+=this.getPortButton("port",slotno, 19);
tableHTML+=this.getPortButton("port",slotno, 21);
tableHTML+=this.getPortButton("port",slotno, 23);
tableHTML+="&nbsp;&nbsp;&nbsp;";
tableHTML+=this.getPortButton("gigport",slotno, 24);
tableHTML+=this.getPortButton("gigport",slotno, 25);
tableHTML+="</P>";
tableHTML+="</TD><TD style='width:20%'>&nbsp;</TD></TR></TABLE>";
tableHTML+="</TD></TR><TR><TD>&nbsp;</TD></TR>";
tableHTML+="</TBODY></TABLE></DIV>";
tableHTML+="</TD>";
tableHTML +="</TR></TBODY></TABLE></DIV>";
}
if(this.model == "Aruba3200"
|| this.model == "Aruba3400"
|| this.model == "Aruba3600")
{
var slotno ="1";
tableHTML +="<DIV class='genericcontainer' id='aruba-2400'>";
tableHTML+="<DIV  id='port-selection' style='width:100%'>";
tableHTML+="<DIV class='containerheader'>";
tableHTML+="<H3>Port Selection</H3></DIV>";
tableHTML+="<TABLE id='switch-layout'>";
tableHTML+="<TBODY>";
tableHTML+="<TR>";
tableHTML+="<TD>";
tableHTML+="<DIV id=lc"+slotno+">";
tableHTML+="<TABLE class=module>";
tableHTML+="<TBODY>";
tableHTML+="<TR>";
tableHTML+="<TD class=portscell>";
tableHTML+="<P align=center>";
tableHTML+=this.getPortButton("xggig",slotno, 0);
tableHTML+="&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;";
tableHTML+=this.getPortButton("xggig",slotno, 1);
tableHTML+="&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;";
tableHTML+=this.getPortButton("xggig",slotno, 2);
tableHTML+="&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;";
tableHTML+=this.getPortButton("xggig",slotno, 3);
tableHTML+="</P>";
tableHTML+="</TD></TR><TR><TD>&nbsp;</TD></TR>";
tableHTML+="</TBODY></TABLE></DIV>";
tableHTML+="</TD>";
tableHTML +="</TR></TBODY></TABLE></DIV>";
}
if(this.model == "Aruba650"
|| this.model == "Aruba651"
|| this.model == "Aruba652"
|| this.model == "Aruba653")
{
var slotno ="1", i=0;
tableHTML +="<DIV class='genericcontainer' id='aruba-2400'>";
tableHTML+="<DIV  id='port-selection' style='width:100%'>";
tableHTML+="<DIV class='containerheader'>";
tableHTML+="<H3>Port Selection</H3></DIV>";
tableHTML+="<TABLE id='switch-layout'>";
tableHTML+="<TBODY>";
tableHTML+="<TR>";
tableHTML+="<TD>";
tableHTML+="<DIV id=lc"+slotno+">";
tableHTML+="<TABLE class=module>";
tableHTML+="<TBODY>";
tableHTML+="<TR>";
tableHTML+="<TD class=portscell>";
tableHTML+="<P align=center>";
for(i=0; i<4; i++) {
tableHTML+=this.getPortButton("xggig",slotno, i);
}
tableHTML+="&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;";
for(i=4; i<6; i++) {
tableHTML+=this.getPortButton("xggig",slotno, i);
}
tableHTML+="&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;";
for(i=6; i<8; i++) {
tableHTML+=this.getPortButton("xggig",slotno, i);
}
tableHTML+="</P>";
tableHTML+="</TD></TR><TR><TD>&nbsp;</TD></TR>";
tableHTML+="</TBODY></TABLE></DIV>";
tableHTML+="</TD>";
tableHTML +="</TR></TBODY></TABLE></DIV>";
}
if(WebUtil.in_array(this.build_type, "porfidio, grozdova, grappa, ouzo, palinka, amarula")) {
var p=2, portNo="", slotno ="0";
var xDoc = WebUtil.execXml(WebUtil.execCommandContextXml+"?show port status");
var portArray =[];
if(xDoc)  {
var dataNode = WebUtil.parseCliTable(xDoc);
var slotPort = dataNode[0].thixs["Slot-Port"];
for (var ix=0; ix < dataNode[0].rows.length; ix++) {
if ((dataNode[0].rows[ix][slotPort]) && (dataNode[0].rows[ix][slotPort].indexOf("PC") == -1)) {
portArray[portArray.length] = dataNode[0].rows[ix][slotPort];
}
}
}
portNo = portArray.length;
tableHTML +="<DIV class='genericcontainer' id='aruba-800'>";
tableHTML+="<DIV  id='port-selection' style='width:100%'>";
tableHTML+="<DIV class='containerheader'>";
tableHTML+="<H3>Port Selection</H3></DIV>";
tableHTML+="<TABLE id='switch-layout'>";
tableHTML+="<TBODY>";
tableHTML+="<TR>";
tableHTML+="<TD>";
tableHTML+="<DIV id=lc"+slotno+">";
tableHTML+="<TABLE class=module>";
tableHTML+="<TBODY>";
tableHTML+="<TR>";
tableHTML+="<TD class=portscell>";
if ((this.build_type == "grappa")||(this.build_type == "grozdova")) {
tableHTML+="<P align=center>";
if(this.build_type == "grappa"){
var portUp = 15;
var portDown = 16;
var ua = window.navigator.userAgent.toLowerCase();
var styleMargin = "";
if(navigator.userAgent.indexOf("MSIE")>=0 || (navigator.userAgent.indexOf("Trident")>=0 && ua.indexOf("gecko") >= 0)){
styleMargin = "style='margin-left:107px'";
} else {
styleMargin = "style='margin-left:112px'";
}
var whiteSpace = "";
} else {
var portUp = 7;
var portDown = 8;
var styleMargin = "";
var whiteSpace = "&nbsp;&nbsp;&nbsp;";
}
for(var p = 0; p < portUp; p=p+2){
tableHTML+=whiteSpace ;
tableHTML+=this.getPortButton("xggig",slotno, p);
}
tableHTML+="</P>";
tableHTML+="<P "+styleMargin+" align=center>";
for(var p = 1; p < portDown; p=p+2){
tableHTML+=whiteSpace ;
tableHTML+=this.getPortButton("xggig",slotno, p);
}
if(this.build_type == "grappa"){
tableHTML+="&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp";
tableHTML+=this.getPortButton("xggig",slotno, 16);
tableHTML+="&nbsp;&nbsp;&nbsp;";
tableHTML+=this.getPortButton("xggig",slotno, 17);
}
tableHTML+="</P>";
} else if (this.model =="Aruba7280") {
var whiteSpace="&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp",
parentPort = [0,4,8,12];
tableHTML+="<P align=center>";
for(var p = 0; p < portNo; p++){
if(parentPort.indexOf(p)!==-1){
tableHTML+=whiteSpace ;
}
tableHTML+=this.getPortButton("xggig",slotno, p);
}
tableHTML+="</P>";
} else {
var whiteSpace = "&nbsp;&nbsp;&nbsp;" ;
tableHTML+="<P align=center>";
tableHTML+=this.getPortButton("xggig",slotno, 0);
tableHTML+= whiteSpace;
tableHTML+=this.getPortButton("xggig",slotno, 1);
tableHTML+= whiteSpace;
for(; p<portNo; p++) {
tableHTML+=this.getPortButton("xggig",slotno, p);
if(this.build_type == "ouzo")
tableHTML+= whiteSpace;
}
tableHTML+="</P>";
}
tableHTML+="</TD></TR><TR><TD>&nbsp;</TD></TR>";
tableHTML+="</TBODY></TABLE></DIV>";
tableHTML+="</TD>";
tableHTML +="</TR></TBODY></TABLE></DIV>";
}
return tableHTML;
}
this.onSelectAll = function(cardnum)
{
this.prevselect= new Array();
if (this.model == "Aruba5000"
|| this.model == "Aruba6000"
|| this.model == "Aruba2400"
|| this.model == "Aruba2450"
|| this.model == "Aruba2424"
|| this.model == "Aruba24E" )
{
var pno = "";
for(var index=0; index<26; index++)
{
var v=document.getElementsByName('button'+cardnum+index);
if(v.length==0) continue;
if(document.getElementsByName('button'+cardnum+index)[0].value == "")                 {
document.getElementsByName('button'+cardnum+index)[0].style.backgroundColor =  this.selPortColor;
}
pno = cardnum+"/"+index;
var isThere = true;
for(var k=0;k < this.prevselect.length;k++)
{
if(this.prevselect[k] == pno)
{
isThere = false;
this.removeElement(k,this.prevselect);
}
}
if(isThere)
{
this.prevselect[this.prevselect.length] = pno;
}
}
}
if (this.model == "Aruba200" ||
this.model == "Aruba800" ||
this.model == "Aruba850" ||
this.model == "Aruba804" ||
this.model == "Aruba8E" ||
this.model == "Aruba3200" ||
this.model == "Aruba3400" ||
this.model == "Aruba3600" )
{
var pno = "";
var endPort=9;
if (this.model == "Aruba200") {
endPort=1;
} else if (this.model == "Aruba3200" ||
this.model == "Aruba3400" ||
this.model == "Aruba3600" ) {
endPort=4;
}
for(var index=0; index<endPort; index++)
{
if(document.getElementsByName('button'+cardnum+index)[0].value == "")
{
document.getElementsByName('button'+cardnum+index)[0].style.backgroundColor =  this.selPortColor;
}
pno = cardnum+"/"+index;
var isThere = true;
for(var k=0;k < this.prevselect.length;k++)
{
if(this.prevselect[k] == pno)
{
isThere = false;
this.removeElement(k,this.prevselect);
}
}
if(isThere)
{
this.prevselect[this.prevselect.length] = pno;
}
}
}
}
this.onClearAll = function(cardnum)
{
this.prevselect = new Array();
if(this.model == "Aruba5000"
|| this.model == "Aruba6000"
|| this.model == "Aruba2400"
|| this.model == "Aruba2450"
|| this.model == "Aruba2424"
|| this.model == "Aruba24E"
)
{
for(var i=0; i<26; i++)
{
var v=document.getElementsByName('button'+cardnum+i);
if(v.length==0) continue;
if(document.getElementsByName('button'+cardnum+i)[0].value != "")
{
document.getElementsByName('button'+cardnum+i)[0].value =  "";
}
var pno = cardnum+"/"+i;
var isThere = true;
for(var j=0;j < this.prevselect.length;j++)
{
if(this.prevselect[j] == pno)
{
isThere = false;
this.removeElement(j,this.prevselect);
}
}
}
}
else if(this.model == "Aruba200"
|| this.model == "Aruba800"
|| this.model == "Aruba3200"
|| this.model == "Aruba3400"
|| this.model == "Aruba3600"
|| this.model == "Aruba850"
|| this.model == "Aruba804"
|| this.model == "Aruba8E")
{
var endPort = 9;
switch (this.model) {
case "Aruba200":
endPort=1;
break;
case "Aruba3200":
case "Aruba3400":
case "Aruba3600":
endPort=4;
break;
}
for(var i=0; i<endPort; i++)
{
if(document.getElementsByName('button'+cardnum+i)[0].value != "")
{
document.getElementsByName('button'+cardnum+i)[0].value =  "";
}
var pno = cardnum+"/"+i;
var isThere = true;
for(var j=0;j < this.prevselect.length;j++)
{
if(this.prevselect[j] == pno)
{
isThere = false;
this.removeElement(j,this.prevselect);
}
}
}
}
}
this.vlanScreen="cfgPort";
this.getHTML = function(bVlan,portselected)
{
if (bVlan!=null) {
this.vlanScreen=bVlan;
}
this.model = WebUtil.getSwitchModel();
this.build_type = WebUtil.getBuildType(this.model);
var execSlotCommand = "?show slots";
var xDocslot = WebUtil.execXml (WebUtil.execCommandContextXml+execSlotCommand);
var dataNodeSlot = null;
if (xDocslot != null)
dataNodeSlot = WebUtil.getResult (xDocslot);
if (WebUtil.isError (dataNodeSlot))
{
return;
}
var slot ="";
var status="";
var vslots = new Array();
this.vslots1 = new Array();
this.vnslots = new Array();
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
var execCommand1 = "?show vlan";
this.xDocsvln = WebUtil.execXml (WebUtil.execCommandContextXml+execCommand1);
var dataNode1 = null;
if (this.xDocsvln != null)
dataNode1 = WebUtil.getResult (this.xDocsvln);
if (WebUtil.isError (dataNode1))
{
return;
}
var tableNode = dataNode1.childNodes[0];
for (var n = 1; n < tableNode.childNodes.length; n++)
{
var vlan = tableNode.childNodes[n].childNodes[0].firstChild.nodeValue;
vlist[n-1] = JsspCore.trim(vlan);
}
var tableHTML = "";
if(this.vlanScreen == "portSptVlan"){
tableHTML +="<TABLE cellpadding=0 cellspacing=0 width='100%'><tr><td class='labelcell' width='30%'>Port</td>";
tableHTML +="<td><select name='portsId' id='portsId' onChange='portSptTree.showCfgPortCh(\"ports\")'>";
if(this.model =="Aruba5000" || this.model == "Aruba6000" || WebUtil.in_array(this.build_type, "syrah, porfidio, grozdova, grappa, ouzo, palinka, amarula")) {
var vnslotsArr = (this.vnslots[0])? this.vnslots[0][0]['rows'] : this.vnslots[this.vslots1[0]][0]['rows'];
} else if(WebUtil.in_array(this.build_type, "nebbiolo, grenache")) {
var vnslotsArr = this.vnslots[1][0]['rows'];
} else {
var vnslotsArr = this.vnslots[1][0]['rows'];
}
for(var i=0; i<vnslotsArr.length; i++) {
var prt = this.get_smp(vnslotsArr[i][0]);
tableHTML +="<option value='"+vnslotsArr[i][0]+"' ";
tableHTML += (vnslotsArr[i][0]==portselected?"selected":"")+">"+prt[2]+"</option>";
}
tableHTML +="</select>";
tableHTML +="</td></TR></TABLE>";
} else {
tableHTML +="<TABLE class=body cellpadding=0 cellspacing=0>";
tableHTML += (this.vlanScreen == "cfgPort" || this.vlanScreen == "cfgVlan") ? "<TR class=main><TD class=main-content>" : "<tr><td>";
if(this.vlanScreen=="cfgPort")
tableHTML +=WebUtil.headerWithHelp("<H2 class=sectiontitle><em>Network > </em>Port</H2>", "help_basic.html#Port");
else if(this.vlanScreen=="nwkPort")
tableHTML +=WebUtil.headerWithHelp("<H2 class=sectiontitle><em>Network > </em>Port</H2>", "help_basic.html#Port");
if(!this.callFromVlan1Conf)
if (this.vlanScreen=="nwkPort")
tableHTML +=NetworkHeader.getWlanHeader('port');
if(this.vlanScreen == "cfgPort")
tableHTML += ConfigSwitchHeader.getPortHeaderHTML("ports");
if(this.vlanScreen != "cfgPortChannel")
tableHTML +="<div id=\"tabcontentscontainer\">";
tableHTML +=this.getCardDetail(vslots,this.vslots1, this.cardtypes, this.vnslots);
if(this.vlanScreen != "cfgPortChannel")
tableHTML+="</DIV>";
tableHTML +="<div id='cfgscreen'></div>";
tableHTML +="</TD></TR></TABLE>";
}
return tableHTML;
}
this.getConfigHTML = function()
{
ArciNavList.setActive( "Ports" );
this.callFromVlan1Conf = false;
this.prevselect.length =0;
var vm=WebUtil.show('displayArea',true);
vm.innerHTML=this.getHTML();
var port = 0;
if (this.vslots1[0]!=null &&
this.cardtypes[parseInt(this.vslots1[0])]!="SC")
this.onPortClick(this.vslots1[0],port)
}
this.makeEditable = function()
{
if(document.getElementsByName('selectionoption')[0].checked)
{
document.getElementsByName('adminstateoption')[0].disabled = false;
}
else
{
document.getElementsByName('adminstateoption')[0].disabled = true;
document.getElementsByName('adminstateoption')[0].value ="";
if(this.model == "Aruba5000"
|| this.model == "Aruba6000"
)
{
for(var i=0;i<this.vslots1.length;i++)
this.onClearAll(this.vslots1[i]);
}
if(this.model == "Aruba800"
|| this.model == "Aruba200"
|| this.model == "Aruba850"
|| this.model == "Aruba8E"
|| this.model == "Aruba804"
|| this.model == "Aruba3200"
|| this.model == "Aruba3400"
|| this.model == "Aruba3600"
|| this.model == "Aruba2400"
|| this.model == "Aruba2424"
|| this.model == "Aruba2450"
|| this.model == "Aruba24E"
)
{
this.onClearAll(1);
}
}
if(document.getElementsByName('selectionoption')[1].checked)
document.getElementsByName('operstateoption')[0].disabled = false;
else
{
document.getElementsByName('operstateoption')[0].disabled = true;
document.getElementsByName('operstateoption')[0].value ="";
if(this.model == "Aruba5000"
|| this.model == "Aruba6000"
)
{
for(var i=0;i<this.vslots1.length;i++) {
this.onClearAll(this.vslots1[i]);
}
}
if(this.model == "Aruba800"
|| this.model == "Aruba200"
|| this.model == "Aruba850"
|| this.model == "Aruba8E"
|| this.model == "Aruba804"
|| this.model == "Aruba3200"
|| this.model == "Aruba3400"
|| this.model == "Aruba3600"
|| this.model == "Aruba2400"
|| this.model == "Aruba2424"
|| this.model == "Aruba2450"
|| this.model == "Aruba24E"
)
{
this.onClearAll(1);
}
}
if(document.getElementsByName('selectionoption')[2].checked)
document.getElementsByName('portmodeoption')[0].disabled = false;
else
{
document.getElementsByName('portmodeoption')[0].disabled = true;
document.getElementsByName('portmodeoption')[0].value ="";
if(this.model == "Aruba5000"
|| this.model == "Aruba6000"
)
{
for(var i=0;i<this.vslots1.length;i++)
this.onClearAll(this.vslots1[i]);
}
if(this.model == "Aruba800"
|| this.model =="Aruba200"
|| this.model =="Aruba850"
|| this.model =="Aruba8E"
|| this.model == "Aruba3200"
|| this.model == "Aruba3400"
|| this.model == "Aruba3600"
|| this.model =="Aruba2400"
|| this.model == "Aruba2424"
|| this.model =="Aruba2450"
|| this.model =="Aruba24E"
)
{
this.onClearAll(1);
}
}
if(document.getElementsByName('selectionoption')[4].checked)
document.getElementsByName('trustedoption')[0].disabled = false;
else
{
document.getElementsByName('trustedoption')[0].disabled = true;
document.getElementsByName('trustedoption')[0].value ="";
if(this.model == "Aruba5000"
|| this.model == "Aruba6000"
)
{
for(var i=0;i<this.vslots1.length;i++)
this.onClearAll(this.vslots1[i]);
}
if(this.model == "Aruba800"
|| this.model =="Aruba200"
|| this.model =="Aruba850"
|| this.model =="Aruba8E"
|| this.model == "Aruba804"
|| this.model == "Aruba3200"
|| this.model == "Aruba3400"
|| this.model == "Aruba3600"
|| this.model =="Aruba2400"
|| this.model == "Aruba2424"
|| this.model =="Aruba2450"
|| this.model =="Aruba24E"
)
{
this.onClearAll(1);
}
}
if(document.getElementsByName('selectionoption')[3].checked)
{
document.getElementsByName('vlanselection')[0].disabled = false;
var cvlans = document.getElementsByName('vlanselection')[0];
cvlans.options.length = 0;
for(var k=0;k < vlist.length;k++)
cvlans.options[cvlans.options.length] = new Option(vlist[k],vlist[k]);
}
else
{
document.getElementsByName('vlanselection')[0].disabled = true;
}
}
this.onSelectOptionAdminState = function()
{
var pnum="";
if(this.model == "Aruba5000"
|| this.model == "Aruba6000"
)
{
for(var i=0;i<this.vslots1.length;i++)
this.onClearAll(this.vslots1[i]);
}
if(this.model == "Aruba800"
|| this.model =="Aruba200"
|| this.model =="Aruba850"
|| this.model =="Aruba8E"
|| this.model == "Aruba804"
|| this.model == "Aruba3200"
|| this.model == "Aruba3400"
|| this.model == "Aruba3600"
|| this.model =="Aruba2400"
|| this.model == "Aruba2424"
|| this.model =="Aruba2450"
|| this.model =="Aruba24E"
)
{
this.onClearAll(1);
}
var opt=document.getElementsByName('adminstateoption')[0];
if(opt.options[1].selected)
{
if(document.getElementsByName('selectionoption')[0].checked)
{
var adminstate ="";
var pno ="";
var dataNode = null;
for(var g=0;g < this.vslots1.length;g++)
{
if(this.vslots1.length != 1)
{
var g1 = this.vslots1[g];
if (this.xDocsps1[g1] != null)
dataNode = WebUtil.getResult (this.xDocsps1[g1]);
}
else
{
if (this.xDocsps != null)
dataNode = WebUtil.getResult (this.xDocsps);
if (WebUtil.isError (dataNode))
{
return;
}
}
var tableNode = dataNode.childNodes[0];
for (var n = 1; n < tableNode.childNodes.length; n++)
{
pno = tableNode.childNodes[n].childNodes[0].firstChild.nodeValue;
var cardnum = pno.substr(0,pno.indexOf("/"));
var portnum = pno.substr(pno.indexOf("/")+1,pno.length);
adminstate = tableNode.childNodes[n].childNodes[2].firstChild.nodeValue;
if(adminstate == "Enabled")
{
for(var b =0;b < this.vslots1.length;b++)
{
if(cardnum == this.vslots1[b])
{
document.getElementsByName('button'+cardnum+portnum)[0].value =  "X";
var isThere = true;
for(var i=0;i < this.prevselect.length;i++)
{
if(this.prevselect[i] == pno)
{
isThere = false;
this.removeElement(i,this.prevselect);
}
}
if(isThere)
{
this.prevselect[this.prevselect.length] = pno;
}
pnum = pno;
}
}
}
}
}
}
}
if(opt.options[2].selected)
{
if(document.getElementsByName('selectionoption')[0].checked)
{
var adminstate ="";
var pno ="";
var dataNode = null;
for(var g=0;g < this.vslots1.length;g++)
{
if(this.vslots1.length != 1)
{
var g1 = this.vslots1[g];
if (this.xDocsps1[g1] != null)
dataNode = WebUtil.getResult (this.xDocsps1[g1]);
}
else
{
if (this.xDocsps != null)
dataNode = WebUtil.getResult (this.xDocsps);
if (WebUtil.isError (dataNode))
{
return;
}
}
var tableNode = dataNode.childNodes[0];
for (var n = 1; n < tableNode.childNodes.length; n++)
{
pno = tableNode.childNodes[n].childNodes[0].firstChild.nodeValue;
var cardnum = pno.substr(0,pno.indexOf("/"));
var portnum = pno.substr(pno.indexOf("/")+1,pno.length);
adminstate = tableNode.childNodes[n].childNodes[2].firstChild.nodeValue;
if(adminstate == "Disabled")
{
for(var b =0;b < this.vslots1.length;b++)
{
if(cardnum == this.vslots1[b])
{
document.getElementsByName('button'+cardnum+portnum)[0].value =  "X";
var isThere = true;
for(var i=0;i < this.prevselect.length;i++)
{
if(this.prevselect[i] == pno)
{
isThere = false;
this.removeElement(i,this.prevselect);
}
}
if(isThere)
{
this.prevselect[this.prevselect.length] = pno;
}
pnum = pno;
}
}
}
}
}
}
}
}
this.onSelectOptionOperState = function()
{
var pnum="";
if(this.model == "Aruba5000"
|| this.model == "Aruba6000"
)
{
for(var i=0;i<this.vslots1.length;i++)
this.onClearAll(this.vslots1[i]);
}
if(this.model == "Aruba800"
|| this.model == "Aruba200"
|| this.model == "Aruba850"
|| this.model == "Aruba8E"
|| this.model == "Aruba804"
|| this.model == "Aruba3200"
|| this.model == "Aruba3400"
|| this.model == "Aruba3600"
|| this.model == "Aruba2400"
|| this.model == "Aruba2424"
|| this.model == "Aruba2450"
|| this.model == "Aruba24E"
)
{
this.onClearAll(1);
}
var opt=document.getElementsByName('operstateoption')[0];
if(opt.options[1].selected)
{
if(document.getElementsByName('selectionoption')[1].checked)
{
var operstate ="";
var pno ="";
var dataNode = null;
for(var g=0;g < this.vslots1.length;g++)
{
if(this.vslots1.length != 1)
{
var g1 = this.vslots1[g];
if (this.xDocsps1[g1] != null)
dataNode = WebUtil.getResult (this.xDocsps1[g1]);
}
else
{
if (this.xDocsps != null)
dataNode = WebUtil.getResult (this.xDocsps);
if (WebUtil.isError (dataNode))
{
return;
}
}
var tableNode = dataNode.childNodes[0];
for (var n = 1; n < tableNode.childNodes.length; n++)
{
pno = tableNode.childNodes[n].childNodes[0].firstChild.nodeValue;
var cardnum = pno.substr(0,pno.indexOf("/"));
var portnum = pno.substr(pno.indexOf("/")+1,pno.length);
operstate = tableNode.childNodes[n].childNodes[3].firstChild.nodeValue;
if(operstate == "Up")
{
for(var b =0;b < this.vslots1.length;b++)
{
if(cardnum == this.vslots1[b])
{
document.getElementsByName('button'+cardnum+portnum)[0].value =  "X";
for(var i=0;i < this.prevselect.length;i++)
{
if(this.prevselect[i] == pno)
{
isThere = false;
this.removeElement(i,this.prevselect);
}
}
if(isThere)
{
this.prevselect[this.prevselect.length] = pno;
}
pnum = pno;
}
}
}
}
}
}
}
if(opt.options[2].selected)
{
if(document.getElementsByName('selectionoption')[1].checked)
{
var operstate ="";
var pno ="";
var dataNode = null;
for(var g=0;g < this.vslots1.length;g++)
{
if(this.vslots1.length != 1)
{
var g1 = this.vslots1[g];
if (this.xDocsps1[g1] != null)
dataNode = WebUtil.getResult (this.xDocsps1[g1]);
}
else
{
if (this.xDocsps != null)
dataNode = WebUtil.getResult (this.xDocsps);
if (WebUtil.isError (dataNode))
{
return;
}
}
var tableNode = dataNode.childNodes[0];
for (var n = 1; n < tableNode.childNodes.length; n++)
{
pno = tableNode.childNodes[n].childNodes[0].firstChild.nodeValue;
var cardnum = pno.substr(0,pno.indexOf("/"));
var portnum = pno.substr(pno.indexOf("/")+1,pno.length);
operstate = tableNode.childNodes[n].childNodes[3].firstChild.nodeValue;
if(operstate == "Down")
{
for(var b =0;b < this.vslots1.length;b++)
{
if(cardnum == this.vslots1[b])
{
document.getElementsByName('button'+cardnum+portnum)[0].value =  "X";
var isThere = true;
for(var i=0;i < this.prevselect.length;i++)
{
if(this.prevselect[i] == pno)
{
isThere = false;
this.removeElement(i,this.prevselect);
}
}
if(isThere)
{
this.prevselect[this.prevselect.length] = pno;
}
}
}
}
pnum = pno;
}
}
}
}
}
this.onSelectOptionPortMode = function()
{
var pnum="";
if(this.model == "Aruba5000"
|| this.model == "Aruba6000"
)
{
for(var i=0;i<this.vslots1.length;i++)
this.onClearAll(this.vslots1[i]);
}
if(this.model == "Aruba800"
|| this.model == "Aruba200"
|| this.model == "Aruba850"
|| this.model == "Aruba8E"
|| this.model == "Aruba804"
|| this.model == "Aruba3200"
|| this.model == "Aruba3400"
|| this.model == "Aruba3600"
|| this.model == "Aruba2400"
|| this.model == "Aruba2424"
|| this.model == "Aruba2450"
|| this.model == "Aruba24E"
)
{
this.onClearAll(1);
}
var opt=document.getElementsByName('portmodeoption')[0];
if(opt.options[1].selected)
{
if(document.getElementsByName('selectionoption')[2].checked)
{
var portmode ="";
var pno ="";
var dataNode = null;
for(var g=0;g < this.vslots1.length;g++)
{
if(this.vslots1.length != 1)
{
var g1 = this.vslots1[g];
if (this.xDocsps1[g1] != null)
dataNode = WebUtil.getResult (this.xDocsps1[g1]);
}
else
{
if (this.xDocsps != null)
dataNode = WebUtil.getResult (this.xDocsps);
if (WebUtil.isError (dataNode))
{
return;
}
}
var tableNode = dataNode.childNodes[0];
for (var n = 1; n < tableNode.childNodes.length; n++)
{
pno = tableNode.childNodes[n].childNodes[0].firstChild.nodeValue;
var cardnum = pno.substr(0,pno.indexOf("/"));
var portnum = pno.substr(pno.indexOf("/")+1,pno.length);
portmode = tableNode.childNodes[n].childNodes[7].firstChild.nodeValue;
if(portmode == "access")
{
for(var b =0;b < this.vslots1.length;b++)
{
if(cardnum == this.vslots1[b])
{
document.getElementsByName('button'+cardnum+portnum)[0].value =  "X";
for(var i=0;i < this.prevselect.length;i++)
{
if(this.prevselect[i] == pno)
{
isThere = false;
this.removeElement(i,this.prevselect);
}
}
if(isThere)
{
this.prevselect[this.prevselect.length] = pno;
}
}
}
}
}
}
}
}
if(opt.options[2].selected)
{
if(document.getElementsByName('selectionoption')[2].checked)
{
var portmode ="";
var pno ="";
var dataNode = null;
for(var g=0;g < this.vslots1.length;g++)
{
if(this.vslots1.length != 1)
{
var g1 = this.vslots1[g];
if (this.xDocsps1[g1] != null)
dataNode = WebUtil.getResult (this.xDocsps1[g1]);
}
else
{
if (this.xDocsps != null)
dataNode = WebUtil.getResult (this.xDocsps);
if (WebUtil.isError (dataNode))
{
return;
}
}
var tableNode = dataNode.childNodes[0];
for (var n = 1; n < tableNode.childNodes.length; n++)
{
pno = tableNode.childNodes[n].childNodes[0].firstChild.nodeValue;
var cardnum = pno.substr(0,pno.indexOf("/"));
var portnum = pno.substr(pno.indexOf("/")+1,pno.length);
portmode = tableNode.childNodes[n].childNodes[7].firstChild.nodeValue;
if(portmode == "trunk")
{
for(var b =0;b < this.vslots1.length;b++)
{
if(cardnum == this.vslots1[b])
{
document.getElementsByName('button'+cardnum+portnum)[0].value =  "X";
var isThere = true;
for(var i=0;i < this.prevselect.length;i++)
{
if(this.prevselect[i] == pno)
{
isThere = false;
this.removeElement(i,this.prevselect);
}
}
if(isThere)
{
this.prevselect[this.prevselect.length] = pno;
}
}
}
}
pnum = pno;
}
}
}
}
}
this.onSelectOptionTrusted = function()
{
if(this.model == "Aruba5000" ||
this.model == "Aruba6000"
)
{
for(var i=0;i<this.vslots1.length;i++)
this.onClearAll(this.vslots1[i]);
}
if(this.model == "Aruba800"
|| this.model == "Aruba200"
|| this.model == "Aruba850"
|| this.model == "Aruba8E"
|| this.model == "Aruba804"
|| this.model == "Aruba3200"
|| this.model == "Aruba3400"
|| this.model == "Aruba3600"
|| this.model == "Aruba2400"
|| this.model == "Aruba2424"
|| this.model == "Aruba2450"
|| this.model == "Aruba24E"
)
{
this.onClearAll(1);
}
var opt=document.getElementsByName('trustedoption')[0];
if(opt.options[1].selected)
{
if(document.getElementsByName('selectionoption')[4].checked)
{
var trusted ="";
var pno ="";
var dataNode = null;
for(var g=0;g < this.vslots1.length;g++)
{
if(this.vslots1.length != 1)
{
var g1 = this.vslots1[g];
if (this.xDocsps1[g1] != null)
dataNode = WebUtil.getResult (this.xDocsps1[g1]);
}
else
{
if (this.xDocsps != null)
dataNode = WebUtil.getResult (this.xDocsps);
if (WebUtil.isError (dataNode))
{
return;
}
}
var tableNode = dataNode.childNodes[0];
for (var n = 1; n < tableNode.childNodes.length; n++)
{
pno = tableNode.childNodes[n].childNodes[0].firstChild.nodeValue;
var cardnum = pno.substr(0,pno.indexOf("/"));
var portnum = pno.substr(pno.indexOf("/")+1,pno.length);
trusted = tableNode.childNodes[n].childNodes[5].firstChild.nodeValue;
if(trusted == "Yes")
{
for(var b =0;b < this.vslots1.length;b++)
{
if(cardnum == this.vslots1[b])
{
document.getElementsByName('button'+cardnum+portnum)[0].value =  "X";
for(var i=0;i < this.prevselect.length;i++)
{
if(this.prevselect[i] == pno)
{
isThere = false;
this.removeElement(i,this.prevselect);
}
}
if(isThere)
{
this.prevselect[this.prevselect.length] = pno;
}
}
}
}
}
}
}
}
if(opt.options[2].selected)
{
if(document.getElementsByName('selectionoption')[4].checked)
{
var trusted ="";
var pno ="";
var dataNode = null;
for(var g=0;g < this.vslots1.length;g++)
{
if(this.vslots1.length != 1)
{
var g1 = this.vslots1[g];
if (this.xDocsps1[g1] != null)
dataNode = WebUtil.getResult (this.xDocsps1[g1]);
}
else
{
if (this.xDocsps != null)
dataNode = WebUtil.getResult (this.xDocsps);
if (WebUtil.isError (dataNode))
{
return;
}
}
var tableNode = dataNode.childNodes[0];
for (var n = 1; n < tableNode.childNodes.length; n++)
{
pno = tableNode.childNodes[n].childNodes[0].firstChild.nodeValue;
var cardnum = pno.substr(0,pno.indexOf("/"));
var portnum = pno.substr(pno.indexOf("/")+1,pno.length);
trusted = tableNode.childNodes[n].childNodes[5].firstChild.nodeValue;
if(trusted == "No")
{
for(var b =0;b < this.vslots1.length;b++)
{
if(cardnum == this.vslots1[b])
{
document.getElementsByName('button'+cardnum+portnum)[0].style.backgroundColor =  this.selPortColor;
var isThere = true;
for(var i=0;i < this.prevselect.length;i++)
{
if(this.prevselect[i] == pno)
{
isThere = false;
this.removeElement(i,this.prevselect);
}
}
if(isThere)
{
this.prevselect[this.prevselect.length] = pno;
}
}
}
}
}
}
}
}
}
this.onSelectOptionVlanAssociation = function()
{
var pnum ="";
var vlan ="";
var ports ="";
var portlist = new Array();
var dataNode = null;
if(this.model == "Aruba5000"
|| this.model == "Aruba6000"
)
{
for(var i=0;i<this.vslots1.length;i++)
this.onClearAll(this.vslots1[i]);
}
if(this.model == "Aruba800"
|| this.model == "Aruba200"
|| this.model == "Aruba850"
|| this.model == "Aruba8E"
|| this.model == "Aruba804"
|| this.model == "Aruba3200"
|| this.model == "Aruba3400"
|| this.model == "Aruba3600"
|| this.model == "Aruba2400"
|| this.model == "Aruba2424"
|| this.model == "Aruba2450"
|| this.model == "Aruba24E"
)
{
this.onClearAll(1);
}
if (this.xDocsvln != null)
dataNode = WebUtil.getResult (this.xDocsvln);
if (WebUtil.isError (dataNode))
{
alert ("Error getting ports");
return;
}
var tableNode = dataNode.childNodes[0];
var vlanlist=document.getElementsByName('vlanselection')[0];
for (var i=0; i<vlanlist.options.length; i++)
{
if (vlanlist.options[i].selected)
{
var svlan = vlanlist.options[i].value;
if(document.getElementsByName('selectionoption')[3].checked)
{
for (var n = 1; n < tableNode.childNodes.length; n++)
{
vlan = tableNode.childNodes[n].childNodes[0].firstChild.nodeValue;
if(vlan == svlan)
{
if(tableNode.childNodes[n].childNodes[2].firstChild != null)
ports = tableNode.childNodes[n].childNodes[2].firstChild.nodeValue;
if(this.model == "Aruba5000"
|| this.model == "Aruba6000"
|| this.model == "Aruba2400"
|| this.model == "Aruba2424"
|| this.model == "Aruba2450"
|| this.model == "Aruba24E"
)
{
if(ports != "")
{
var size = this.vslots1.length;
if(size == 1)
size = 2;
else if(size==2)
size = 3;
else if(size ==3)
size =4;
for(var x=1;x<size;x++)
{
var ports1 = ports.split(" ");
for(var z=0;z<ports1.length;z++)
{
var range = false;
var cport ="";
if(ports1[z].search("FE") != -1)
{
cport =ports1[z].substr("FE".length,ports1[z].length);
if(cport.indexOf("/") != -1 && cport.indexOf("-") != -1)
{
range = true;
}
}
else if(ports1[z].search("GE") != -1)
{
cport =ports1[z].substr("GE".length,ports1[z].length);
if(cport.indexOf("/") != -1 && cport.indexOf("-") != -1)
{
range = true;
}
}
else if(ports1[z].search("XG") != -1)
{
cport =ports1[z].substr("XG".length,ports1[z].length);
if(cport.indexOf("/") != -1 && cport.indexOf("-") != -1)
{
range = true;
}
}
if(range)
{
var slotno = cport.substring(0,cport.indexOf("/"));
var pnumber =cport.substring(cport.indexOf("/")+1,cport.indexOf("-"));
var rangenumber = cport.substring(cport.indexOf("-")+1,cport.length);
for(var x2 = parseInt(pnumber);x2<=parseInt(rangenumber);x2++)
{
var cport1 = slotno+"/"+x2;
for(var x1=0;x1<26;x1++)
{
var pno=this.vslots1[x-1]+"/"+x1;
if(cport1 == pno)
{
portlist[portlist.length] = pno;
}
}
}
}
else
{
for(var x1=0;x1<26;x1++)
{
var pno=this.vslots1[x-1]+"/"+x1;
if(cport == pno)
{
portlist[portlist.length] = pno;
}
}
}
}
}
}
}
if(this.model == "Aruba800"
|| this.model == "Aruba3200"
|| this.model == "Aruba3400"
|| this.model == "Aruba3600"
|| this.model == "Aruba850"
|| this.model == "Aruba804"
|| this.model == "Aruba8E")
{
if(ports != "")
{
var cport ="";
var ports1 = ports.split(" ");
for(var z=0;z<ports1.length;z++)
{
var range = false;
if(ports1[z].search("FE") != -1)
{
cport =ports1[z].substr("FE".length,ports1[z].length);
if(cport.indexOf("/") != -1 && cport.indexOf("-") != -1)
{
range = true;
}
}
else if(ports1[z].search("GE") != -1)
{
cport =ports1[z].substr("GE".length,ports1[z].length);
if(cport.indexOf("/") != -1 && cport.indexOf("-") != -1)
{
range = true;
}
}
else if(ports1[z].search("XG") != -1)
{
cport =ports1[z].substr("XG".length,ports1[z].length);
if(cport.indexOf("/") != -1 && cport.indexOf("-") != -1)
{
range = true;
}
}
if(range)
{
var slotno = cport.substring(0,cport.indexOf("/"));
var pnumber =cport.substring(cport.indexOf("/")+1,cport.indexOf("-"));
var rangenumber = cport.substring(cport.indexOf("-")+1,cport.length);
for(var x2 = parseInt(pnumber);x2<=parseInt(rangenumber);x2++)
{
var cport1 = slotno+"/"+x2;
for(var x1=0;x1<9;x1++)
{
var pno="1/"+x1;
if(cport1 == pno)
{
portlist[portlist.length] = pno;
}
}
}
}
else
{
for(var x1=0;x1<9;x1++)
{
var pno="1/"+x1;
if(cport == pno)
{
portlist[portlist.length] = pno;
}
}
}
}
}
}
if(this.model == "Aruba200")
{
if(ports != "")
{
var cport ="";
var ports1 = ports.split(" ");
for(var z=0;z<ports1.length;z++)
{
var range = false;
if(ports1[z].search("FE") != -1)
{
cport =ports1[z].substr("FE".length,ports1[z].length);
if(cport.indexOf("/") != -1 && cport.indexOf("-") != -1)
{
range = true;
}
}
else if(ports1[z].search("GE") != -1)
{
cport =ports1[z].substr("GE".length,ports1[z].length);
if(cport.indexOf("/") != -1 && cport.indexOf("-") != -1)
{
range = true;
}
}
if(range)
{
var slotno = cport.substring(0,cport.indexOf("/"));
var pnumber =cport.substring(cport.indexOf("/")+1,cport.indexOf("-"));
var rangenumber = cport.substring(cport.indexOf("-")+1,cport.length);
for(var x2 = parseInt(pnumber);x2<=parseInt(rangenumber);x2++)
{
var cport1 = slotno+"/"+x2;
for(var x1=0;x1<1;x1++)
{
var pno="1/"+x1;
if(cport1 == pno)
{
portlist[portlist.length] = pno;
}
}
}
}
else
{
for(var x1=0;x1<1;x1++)
{
var pno="1/"+x1;
if(cport == pno)
{
portlist[portlist.length] = pno;
}
}
}
}
}
}
}
}
for(var n= 0;n < portlist.length;n++)
{
var cardnum = portlist[n].substr(0,portlist[n].indexOf("/"));
var portnum = portlist[n].substr(portlist[n].indexOf("/")+1,portlist[n].length);
var pno1 = portlist[n];
document.getElementsByName('button'+cardnum+portnum)[0].style.backgroundColor =  this.selPortColor;
var isThere = true;
for(var j=0;j < this.prevselect.length;j++)
{
if(this.prevselect[j] == pno1)
{
isThere = false;
this.removeElement(j,this.prevselect);
}
}
if(isThere)
{
this.prevselect[this.prevselect.length] = pno1;
}
pnum = portlist[n];
}
}
}
}
}
this.onPortClick = function(cardnum,portnum)
{
this.selslot = cardnum;
this.selport = portnum;
var module =0;
portnum = (WebUtil.in_array(this.build_type, "porfidio, grozdova, grappa, ouzo, palinka, amarula")) ? module+"/"+portnum : portnum;
var sport = cardnum+"/"+portnum;
if(this.callFromVlan1Conf)
{
var isThere = true;
for(var i=0;i < this.prevselect.length;i++)
{
if(this.prevselect[i] == sport)
{
isThere = false;
this.removeElement(i,this.prevselect);
}
}
if(isThere)
{
this.prevselect[this.prevselect.length] = sport;
}
}
var vm=document.getElementsByName('button'+cardnum+this.selport)[0];
if(vm.style.backgroundColor.nospace() != this.selPortColor)
{
if(!this.callFromVlan1Conf)
{
if (this.lastselect)
this.lastselect.style.backgroundColor=this.portColor;
vm.style.backgroundColor=this.selPortColor;
this.lastselect=vm;
WebUtil.show("cfgscreen",true);
this.getPortConfigScreen(cardnum, portnum);
}
else
{
vm.style.backgroundColor =  this.selPortColor;
}
}
else
{
document.getElementsByName('button'+cardnum+this.selport)[0].style.backgroundColor = this.portColor;
}
}
this.getPortDetails = function(slotno,pt)
{
var sport =slotno+"/"+pt;
var dets=document.getElementById("portConfigDetails");
var dataNode = null;
if(this.vslots1.length != 1)
{
var g = slotno;
if (this.xDocsps1[g] != null)
dataNode = WebUtil.getResult (this.xDocsps1[g]);
}
else
{
if (this.xDocsps != null)
dataNode = WebUtil.getResult (this.xDocsps);
if (WebUtil.isError (dataNode))
{
return;
}
}
var tabNode = dataNode.childNodes[0];
var childNode=null;
for (var i = 1; i < tabNode.childNodes.length; i++)
{
var port = tabNode.childNodes[i].childNodes[0].firstChild.nodeValue;
if(port == sport)
{
childNode=tabNode.childNodes[i];
break;
}
}
return childNode;
}
this.getUntrustedVlans= function (slotno, pt)
{
var execCommand1 = "?show "+this.portcfg[0].firstChild.nodeValue + " untrusted-vlan";
var dataNode1 = null;
this.xDocsvln = WebUtil.execXml (WebUtil.execCommandContextXml+execCommand1);
if (this.xDocsvln != null)
dataNode1 = WebUtil.getResult (this.xDocsvln);
if (WebUtil.isError (dataNode1))
{
return;
}
var uvlist = new Array();
var uvregexp = new RegExp("^([0-9])+,");
for (var n = 0; n < dataNode1.childNodes.length; n++)
{
var cnode = dataNode1.childNodes[n];
if (cnode.firstChild!=null) {
var uvl = null;
if (uvl=cnode.firstChild.nodeValue.match(uvregexp)) {
uvlist.push(uvl[1]);
}
}
}
return uvlist;
}
this.getVlanSessionACL= function (vlan)
{
var aclregexp = new RegExp("ip access-group (.*) session vlan "+vlan);
for (var k=0; k<this.portcfg.length; k++) {
var acl = null;
if (this.portcfg[k].firstChild && (acl=this.portcfg[k].firstChild.nodeValue.match(aclregexp))!=null) {
return acl[1];
}
}
return null;
}
this.getVlanConfig= function (vlan)
{
var vlancfg = new Array();
if (vlan!=null) {
vlanstr = vlan;
} else {
vlanstr = "(.*)";
}
var aclregexp = new RegExp("ip access-group (.*) session vlan "+vlanstr);
var utvregexp = new RegExp("no trusted vlan "+vlanstr);
var utvaregexp = new RegExp("no trusted vlan (.*)");
var tvregexp = new RegExp("trusted vlan (.*)");
var myRegExp = new RegExp('\"',"g");
for (var k=0; k<this.portcfg.length; k++) {
var acl = null;
var utv = null;
var tv = null;
var tva = null;
if (this.portcfg[k].firstChild && (acl=this.portcfg[k].firstChild.nodeValue.match(aclregexp))!=null) {
var aclStr = acl[1].replace(myRegExp, "");
if (vlan!=null) {
vlancfg["acl"]=aclStr;
} else {
if (vlancfg["acl"]==null) {
vlancfg["acl"]=new Array();
}
vlancfg["acl"][acl[2]]=aclStr;
}
} else if (this.portcfg[k].firstChild && (utv=this.portcfg[k].firstChild.nodeValue.match(utvregexp))!=null) {
if (vlan!=null) {
vlancfg["untrusted"]=true;
} else {
if (vlancfg["untrusted"]==null) {
vlancfg["untrusted"]=new Array();
}
vlancfg["untrusted"][utv[1]]=true;
}
} else if (this.portcfg[k].firstChild && (tva=this.portcfg[k].firstChild.nodeValue.match(utvaregexp))!=null) {
if (vlancfg["trusted"]==null) {
vlancfg["trusted"]=new Array();
}
vlancfg["trusted"][tva[1]]=false;
vlancfg["untrusted"]=(this.inRange(vlan, tva[1]));
}
else if (this.portcfg[k].firstChild && (tv=this.portcfg[k].firstChild.nodeValue.match(tvregexp))!=null) {
if (vlancfg["trusted"]==null) {
vlancfg["trusted"]=new Array();
}
vlancfg["trusted"][tv[1]]=true;
vlancfg["untrusted"]=(!this.inRange(vlan, tv[1]));
}
}
return vlancfg;
}
this.getVLanList= function (slotno, pt)
{
var sport =slotno+"/"+pt;
var execCommand1 = "?show vlan";
var dataNode1 = null;
this.xDocsvln = WebUtil.execXml (WebUtil.execCommandContextXml+execCommand1);
if (this.xDocsvln != null)
dataNode1 = WebUtil.getResult (this.xDocsvln);
if (WebUtil.isError (dataNode1))
{
return;
}
var vlist = new Array();
var tableNode = dataNode1.childNodes[0];
for (var n = 1; n < tableNode.childNodes.length; n++)
{
var vlan = tableNode.childNodes[n].childNodes[0].firstChild.nodeValue;
var pt="";
if(tableNode.childNodes[n].childNodes[2].firstChild != null)
pt = tableNode.childNodes[n].childNodes[2].firstChild.nodeValue;
if(pt != "")
{
var ports1 = JsspCore.trim(pt).split(" ");
var ptlist="";
for(var z=0;z<ports1.length;z++)
{
var range = false;
var cport ="";
if(ports1[z].search("FE") != -1)
{
cport =ports1[z].substr("FE".length,ports1[z].length);
if(cport.indexOf("/") != -1 && cport.indexOf("-") != -1)
{
range = true;
}
}
else if(ports1[z].search("GE") != -1)
{
cport =ports1[z].substr("GE".length,ports1[z].length);
if(cport.indexOf("/") != -1 && cport.indexOf("-") != -1)
{
range = true;
}
}
else if(ports1[z].search("XG") != -1)
{
cport =ports1[z].substr("XG".length,ports1[z].length);
if(cport.indexOf("/") != -1 && cport.indexOf("-") != -1)
{
range = true;
}
}
if(range)
{
var temp = "";
var slotno = cport.substring(0,cport.indexOf("/"));
var pnumber =cport.substring(cport.indexOf("/")+1,cport.indexOf("-"));
var rangenumber = cport.substring(cport.indexOf("-")+1,cport.length);
if(WebUtil.in_array(this.build_type, "porfidio, grozdova, grappa, ouzo, palinka, amarula"))
{
pnumber = pnumber.substring(pnumber.indexOf("/")+1,pnumber.length);
rangenumber = rangenumber.substring(rangenumber.indexOf("/")+1,rangenumber.length);
temp = "0/";
}
for(var x2 = parseInt(pnumber);x2<=parseInt(rangenumber);x2++)
{
var pno = slotno+"/"+temp+x2;
ptlist+= pno+",";
}
}
else
{
ptlist+=cport+",";
}
}
var ptlist1 = ptlist.split(",");
for(var z=0;z<ptlist1.length;z++)
{
if(ptlist1[z] == sport)
vlist[vlist.length] = JsspCore.trim(vlan);
}
}
}
return vlist;
}
this.getSelectedPortDetails = function(slotno,port)
{
var sport =slotno+"/"+port;
var porttype = "";
var adminstate = "";
var operstate = "";
var pmode = "";
var agroup = "";
var agroupst = "";
var sptree = "";
var sptreest = "";
var spcost = "";
var spprio = "";
var trusted = "";
var poe = "";
var xsecvid= "";
var xsecmac= "";
var xsecmtu= "";
var childNode=this.getPortDetails(slotno,port);
adminstate = childNode.childNodes[2].firstChild.nodeValue;
porttype = childNode.childNodes[1].firstChild.nodeValue;
operstate = childNode.childNodes[3].firstChild.nodeValue;
poe = childNode.childNodes[4].firstChild.nodeValue;
pmode = childNode.childNodes[7].firstChild.nodeValue;
trusted = childNode.childNodes[5].firstChild.nodeValue;
var title = "Port "+porttype+" "+sport+" Configuration Details";
var vlist=this.getVLanList(slotno,port);
var execCommand9 = "?show private access-group";
var dataNode9 = null;
this.xDocsag;
this.xDocsag = WebUtil.execXml (WebUtil.execCommandContextXml+execCommand9);
if (this.xDocsag != null)
dataNode9 = WebUtil.getResult (this.xDocsag);
if (WebUtil.isError (dataNode9))
{
return;
}
if (WebUtil.isError (dataNode9))
{
return;
}
var agroup = "N/A";
var tabNode9 = dataNode9.childNodes[0];
for (var i = 1; i < tabNode9.childNodes.length; i++)
{
var nport = tabNode9.childNodes[i].childNodes[0].firstChild.nodeValue;
if(nport == sport)
{
agroup = WebUtil.nodeToString(tabNode9.childNodes[i].childNodes[6]);
agroupst = WebUtil.nodeToString(tabNode9.childNodes[i].childNodes[7]);
}
}
var execCommand8 = "?show spantree";
var dataNode8 = null;
this.xDocssp;
this.xDocssp = WebUtil.execXml (WebUtil.execCommandContextXml+execCommand8);
if (this.xDocssp != null)
dataNode8 = WebUtil.getResult (this.xDocssp);
if (WebUtil.isError (dataNode8))
{
if (!WebUtil.isError(dataNode8).match("is disabled"))
{
return;
}
sptree = "Disabled";
sptreest = "";
}
else
{
var sptree = "N/A";
var tabNode8 = dataNode8.lastChild;
for (var i = 1; i < tabNode8.childNodes.length; i++)
{
var iport = tabNode8.childNodes[i].childNodes[0].firstChild.nodeValue;
var nport = iport.split(" ");
if(nport[1] == sport)
{
sptree = "Enabled";
sptree = tabNode8.childNodes[i].childNodes[0].nextSibling.firstChild.nodeValue;
spcost = tabNode8.childNodes[i].childNodes[0].nextSibling.nextSibling.firstChild.nodeValue;
spprio = tabNode8.childNodes[i].childNodes[0].nextSibling.nextSibling.nextSibling.firstChild.nodeValue;
sptreest = tabNode8.childNodes[i].childNodes[0].nextSibling.nextSibling.nextSibling.nextSibling.firstChild.nodeValue;
if (sptreest == "Disable")
{
sptreest = " (portfast off)";
}
else
{
sptreest = " (portfast on)";
}
break;
}
}
}
var avlans= "";
var cnodes = this.getPortConfig(slotno, port);
if (cnodes!=null)
{
for(var i=0; i < cnodes.length; i++) {
var line= WebUtil.nodeToString(cnodes[i]);
if (line.match(new RegExp("xsec vlan ([0-9]*)","ig")))
xsecvid=RegExp.$1;
else if (line.match(new RegExp("xsec point-to-point ([0-9a-z\:]*) ([0-9a-z]*) allowed vlan ([0-9\,\-]*) ([0-9]*)", "ig"))) {
xsecmac=RegExp.$1;
avlans=RegExp.$3;
xsecmtu=RegExp.$4;
}
}
}
var tableHTML = "";
tableHTML +="<div id=\"portDetails\" class=\"genericcontainer\">";
tableHTML +="<div class=\"containerheader\"><h3>"+title+"</h3>";
tableHTML +="</div>";
tableHTML +="<table class=\"datatable\">";
tableHTML +="<tbody>";
tableHTML +="<tr>";
tableHTML +="<td class=labelcell><b>Administrative State</b></td>";
tableHTML +="<td>"+adminstate+"</td>";
tableHTML +="<td class=labelcell><b>Operational State</b></td>";
tableHTML +="<td>"+operstate+"</td>";
tableHTML +="</tr>";
tableHTML +="<tr>";
tableHTML +="<td class=labelcell><b>Power Over Ethernet</b></td>";
tableHTML +="<td>"+poe+"</td>";
tableHTML +="<td class=labelcell><b>Is Port Trusted</b></td>";
tableHTML +="<td>"+trusted+"</td>";
tableHTML +="</tr>";
tableHTML +="<tr>";
tableHTML +="<td class=labelcell><b>Is Port an Access or a Trunk Port</b></td>";
tableHTML +="<td>"+pmode+"</td>";
tableHTML +="<td class=labelcell><b>Port Policy</b></td>";
if (agroupst != "")
{
tableHTML +="<td>"+agroup+" ("+agroupst+")</td>";
}
else
{
tableHTML +="<td>"+agroup+"</td>";
}
var removexsec = "";
if (!WebUtil.isLicenseKeyInstalled(WebUtil.WLAN_XSEC) || this.vlanScreen=="nwkPort")
{
removexsec = " style='display:none' ";
}
tableHTML +="</tr>";
tableHTML +="<tr><td class=labelcell><b>Spanning Tree</b></td>";
tableHTML +="<td colspan=\"3\">"+sptree+"; cost: " + spcost + "; prio: "+
spprio + sptreest+"</td>";
tableHTML +="</tr>";
tableHTML +="<tr>";
tableHTML +="<td class=labelcell><b>VLAN(s)</b></td>";
tableHTML +="<td colspan=\"3\">"+vlist+"</td>";
tableHTML +="</tr>";
tableHTML +="<tr" + removexsec + "><td class=labelcell><b>xSec VLAN</b></td>";
tableHTML +="<td colspan=\"3\">"+xsecvid+"</td>";
tableHTML +="</tr>";
tableHTML +="<tr" + removexsec +">";
tableHTML +="<td class=labelcell><b>xSec Point-to-Point</b></td>";
tableHTML +="<td> MAC: "+xsecmac+"</td>";
tableHTML +="<td> Allowed VLANs: "+avlans+"</td>";
tableHTML +="<td> MTU: "+xsecmtu+"</td>";
tableHTML += "</tr>";
tableHTML +="</tbody>";
tableHTML +="</table>";
tableHTML +="</div>";
var dets=WebUtil.show("portConfigDetails",true);
dets.firstChild.innerHTML=tableHTML;
}
this.getAllPortDescription = function()
{
var dataNode9 = null;
var cnodes=null;
var pdeslist=new Array();
this.xDocx = WebUtil.execXml (WebUtil.getRunningConfigXml+"?8212");
if (this.xDocx != null)
dataNode9 = WebUtil.getResult (this.xDocx);
if (!WebUtil.isError (dataNode9))
{
cnodes = dataNode9.getElementsByTagName("cmd");
var re=new RegExp("interface ([a-z]*)ethernet[\ ]*([0-9]*)/([0-9]*)", "ig");
var re2=new RegExp("^[\t\ ]*([a-z]*) ", "ig");
var newrec=false;
var sport, descr;
for(var i= 0; i < cnodes.length; i++) {
var line= WebUtil.nodeToString(cnodes[i]);
var arr=re.exec(line);
if (arr!=null) {
sport=arr[2]+"/"+arr[3];
newrec=true;
} else if (line.match("description")) {
descr=line.replace(re2,"");
} else if (line.match("\!")) {
if (newrec) {
pdeslist[pdeslist.length]=new Array(sport,descr);
newrec=false;
}
}
}
}
return pdeslist;
}
this.getPortConfig = function(slotno,pt)
{
var sport =slotno+"/"+pt;
var dataNode9 = null;
var portcfg=new Array();
var cnodes=null;
this.xDocx = WebUtil.execXml (WebUtil.getRunningConfigXml+"?8212");
if (this.xDocx != null)
dataNode9 = WebUtil.getResult (this.xDocx);
if (!WebUtil.isError (dataNode9))
{
cnodes = dataNode9.getElementsByTagName("cmd");
for(var i= 0; i < cnodes.length; i++) {
var line= WebUtil.nodeToString(cnodes[i]);
var module = 0;
var portModule ="";
var buildType = WebUtil.getBuildType(WebUtil.getSwitchModel());
if(WebUtil.in_array(buildType, "porfidio, grozdova, grappa, ouzo, palinka, amarula"))
portModule= ""+module+"\\/";
else
portModule ="";
if(line.match(new RegExp(eval('/^interface\\s+(?:fastethernet|gigabitethernet)\\s+' +
slotno + "\\/" +portModule+this.selport +'\\s*$/')))) {
portcfg[portcfg.length]=cnodes[i];
break;
}
}
for(var i= i+1; i < cnodes.length; i++) {
var line= WebUtil.nodeToString(cnodes[i]);
if(line.match("!"))
break;
portcfg[portcfg.length]=cnodes[i];
}
}
this.portcfg = portcfg;
return portcfg;
}
this.getPortMonitor = function()
{
var retArray = null;
var cliCmd = 'show port monitor';
var xDoc = WebUtil.execXml( WebUtil.execCommandContextXml + '?' + cliCmd );
dataNode = [];
if (xDoc) {
dataNode = WebUtil.parseCliTable(xDoc);
}
if (dataNode.length > 0) {
var retArray = [];
retArray['MonitorPort'] = dataNode[0].rows[0][dataNode[0].thixs["Monitor Port"]];
retArray['PortBeingMonitored'] = dataNode[0].rows[0][dataNode[0].thixs["Port being Monitored"]];
}
return retArray;
}
this.getPortsForMonitoring = function(mpttype, mpt) {
var retArray = [];
if (mpttype != null && mpt != null)
{
var xDoc = WebUtil.execXml(WebUtil.execCommandContextXml+"?show port status");
if (xDoc) {
var dataNode = WebUtil.parseCliTable(xDoc);
var spix = dataNode[0].thixs["Slot-Port"];
var ptypeix = dataNode[0].thixs["PortType"];
for (var ix=0; ix < dataNode[0].rows.length; ix++) {
if ((data[0].rows[ix][ptypeix] == mpttype || (data[0].rows[ix][ptypeix] == 'XG' ))&& data[0].rows[ix][spix] != mpt) {
retArray[retArray.length] = data[0].rows[ix][spix];
}
}
}
}
return retArray;
}
this.onMouseOut = function()
{
var dets=document.getElementById("portConfigDetails");
if(dets.style.display=='') {
var tableHTML ="";
tableHTML +="<div id=\"portDetails\" class=\"genericcontainer\">";
tableHTML +="<div class=\"containerheader\"><h3>Current configuration of the port under the mouse cursor will be displayed</h3>";
tableHTML +="</div>";
tableHTML +="<table class=\"datatable\">";
tableHTML +="<tbody>";
tableHTML +="<tr>";
tableHTML +="<td class=labelcell><b>Administrative State</b></td>";
tableHTML +="<td>N/A</td>";
tableHTML +="<td class=labelcell><b>Operational State</b></td>";
tableHTML +="<td>N/A</td>";
tableHTML +="</tr>";
tableHTML +="<tr>";
tableHTML +="<td class=labelcell><b>Power Over Ethernet</b></td>";
tableHTML +="<td>N/A</td>";
tableHTML +="<td class=labelcell><b>Is Port Trusted</b></td>";
tableHTML +="<td>N/A</td>";
tableHTML +="</tr>";
tableHTML +="<tr>";
tableHTML +="<td class=labelcell><b>Is Port an Access or a Trunk Port</b></td>";
tableHTML +="<td>N/A</td>";
tableHTML +="<td class=labelcell><b>Port Policy</b></td>";
tableHTML +="<td>N/A</td>";
tableHTML +="</tr>";
tableHTML +="<tr><td class=labelcell><b>Spanning Tree</b></td>";
tableHTML +="<td>N/A</td>";
tableHTML +="<td colspan=\"3\"></td>";
tableHTML +="</tr>";
tableHTML +="<tr>";
tableHTML +="<td class=labelcell><b>VLAN(s)</b></td>";
tableHTML +="<td colspan=\"3\">N/A</td>";
tableHTML +="</tr>";
var removexsec = "";
if (!WebUtil.isLicenseKeyInstalled(WebUtil.WLAN_XSEC) || this.vlanScreen=="nwkPort")
{
removexsec = " style='display:none' ";
}
tableHTML +="<tr" + removexsec + ">";
tableHTML +="<td class=labelcell><b>xSec VLAN</b></td>";
tableHTML +="<td colspan=\"3\">N/A</td>";
tableHTML +="</tr>";
tableHTML +="<tr" + removexsec + ">";
tableHTML +="<td class=labelcell><b>xSec Point-to-Point</b></td>";
tableHTML +="<td colspan=\"3\">N/A</td>";
tableHTML +="</tr>";
tableHTML +="</tbody>";
tableHTML +="</table>";
tableHTML +="</div>";
dets.firstChild.innerHTML=tableHTML;
return;
}
}
this.sptreeconfig = function(sport)
{
if (sport == null || sport == '')
{
return;
}
var execCommand8 = "?show spantree";
var dataNode8 = null;
this.xDocssp;
this.xDocssp = WebUtil.execXml (WebUtil.execCommandContextXml+execCommand8);
if (this.xDocssp != null)
dataNode8 = WebUtil.getResult (this.xDocssp);
if (WebUtil.isError (dataNode8))
{
if (!WebUtil.isError(dataNode8).match("is disabled"))
{
return;
}
sptree = "Disabled";
sptreest = "";
var vm = document.getElementsByName('spon')[0];
vm.checked = false;
}
else
{
var sptree = "N/A";
var tabNode8 = dataNode8.lastChild;
for (var i = 1; i < tabNode8.childNodes.length; i++)
{
var vm;
var iport = tabNode8.childNodes[i].childNodes[0].firstChild.nodeValue;
var port = iport.split(" ");
if(port[1] == sport)
{
sptree = "Enabled";
sptree = tabNode8.childNodes[i].childNodes[0].nextSibling.firstChild.nodeValue;
vm = document.getElementsByName('spon')[0];
if (sptree == "Off")
{
vm.checked = false;
}
else
{
vm.checked = true;
}
spcost = tabNode8.childNodes[i].childNodes[0].nextSibling.nextSibling.firstChild.nodeValue;
vm = document.getElementsByName('spcost')[0];
vm.value = spcost;
spprio = tabNode8.childNodes[i].childNodes[0].nextSibling.nextSibling.nextSibling.firstChild.nodeValue;
vm = document.getElementsByName('spprio')[0];
vm.value = spprio;
sptreest = tabNode8.childNodes[i].childNodes[0].nextSibling.nextSibling.nextSibling.nextSibling.firstChild.nodeValue;
vm = document.getElementsByName('sppf')[0];
if (sptreest == "Disable")
{
sptreest = " (portfast off)";
vm.checked = false;
}
else
{
sptreest = " (portfast on)";
vm.checked = true;
}
break;
}
}
}
}
this.clearxSecKey = function ()
{
var tb=document.getElementsByName("xseckey")[0];
if (tb.value==this.xseckey)
tb.value="";
}
this.getXsecP2pInfo = function( sport ) {
var retArray = new Array();
var dataNode = null;
var cliCmd = "show interface ";
var sportArr = JsspCore.trim(sport).split('/');
cliCmd += (parseInt(sportArr[1]) < 8) ? "fastethernet " : "gigabitethernet ";
cliCmd += JsspCore.trim( sport ) + " xsec point-to-point";
var xDoc = WebUtil.execXml( WebUtil.execCommandContextXml + "?" + cliCmd );
if( xDoc != null )
dataNode = WebUtil.getResult( xDoc );
var iData  = dataNode.childNodes[0];
retArray['mac'] = iData.childNodes[1].childNodes[0].childNodes[0].nodeValue;
retArray['key'] = iData.childNodes[1].childNodes[1].childNodes[0].nodeValue;
retArray['mtu'] = iData.childNodes[1].childNodes[2].childNodes[0].nodeValue;
retArray['vlan'] = iData.childNodes[1].childNodes[3].childNodes[0].nodeValue;
return retArray;
}
this.getSessionAccessLists = function(sessionAcl)
{
var acls=new Array();
if(WebUtil.isLicenseKeyInstalled(WebUtil.WLAN_SGW)){
var xDoc =
WebUtil.execXml (WebUtil.execCommandContextXml +
"?show session-access-list");
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode))
{
alert ("Error getting access list entries ...");
return;
}
for(n=0;n<dataNode.childNodes.length;n++) {
if(dataNode.childNodes[n].hasChildNodes()) {
var d_aclname = dataNode.childNodes[n].firstChild.nodeValue;
if(d_aclname.length > 0)
acls[acls.length]=d_aclname;
}
}
}
return acls;
}
this.getStdExtdAccessLists = function(sessionAcl)
{
var acls=new Array();
if(WebUtil.isLicenseKeyInstalled(WebUtil.WLAN_SGW)){
var dr1 = WebUtil.executeCommand("show ip access-list brief");
if(null == dr1) {
return null;
}
var  mr1 = WebUtil.parseCliTable(dr1);
if(mr1.length >0){
if(mr1[0].rows.length >0){
for(var j=0;j<mr1[0].rows.length;j++){
if(JsspCore.trim(mr1[0].rows[j][1])!= "session" && mr1[0].rows[j][0].length > 0){
var d_eaclname = JsspCore.trim(mr1[0].rows[j][0]);
if(d_eaclname && d_eaclname.length > 0) {
acls[acls.length] = new Array(d_eaclname, JsspCore.trim(mr1[0].rows[j][1]));
}
}
}
}
}
}
return acls;
}
this.getPortStatus = function(slotno, pt) {
var xDoc = WebUtil.execXml(WebUtil.execCommandContextXml+"?show port status");
var ix=0; spval = slotno+"/"+pt; data = {};
if(xDoc) {
data = WebUtil.parseCliTable(xDoc);
var spix = data[0].thixs["Slot-Port"];
var poeix = data[0].thixs["PoE"];
for(ix=0; ix<data[0].rows.length; ix++) {
if(data[0].rows[ix][spix] == spval) {
return new Array(true, data[0].rows[ix], poeix);
}
}
}
}
this.isPoeEnabled = function(obj) {
if(obj[0]) {
var poeIx = parseInt(obj[2]);
if(obj[1][poeIx].toLowerCase() == "enabled") {
return true;
}
return false;
}
}
this.checkJumboStatus = function(){
var jumboStatus = true;
var dataNodeMain = null;
var xDocFirewall=WebUtil.execXml(WebUtil.execCommandContextXml+"?show firewall");
if (xDocFirewall != null) {
dataNodeMain = WebUtil.getResult(xDocFirewall);
}
var arr1   = new Array();
arr1 = WebUtil.parseCliTable(dataNodeMain)[0].rows;
for(var m = 0; m < arr1.length; m++){
if(arr1[m][0] == "Jumbo Frames" && arr1[m][1] == "Disabled"){
jumboStatus = false;
return jumboStatus;
}
}
return jumboStatus;
}
this.getPortConfigScreen = function(slotno, pt)
{
var sport =slotno+"/"+pt;
var porttype = "";
var operstate = "";
var xsecvlan= "";
var xseckey= "";
this.xsecvid="";
this.xsecalist=new Array();
this.nvlan="";
this.agroupIn="";
this.agroupOut = "";
this.prevselect=new Array();
this.prevselect[0]=sport;
this.adminstate = "Enabled";
this.cpoe = false;
this.poe = true;
this.pspeed = "auto";
this.pduplexity = "auto";
this.pmode = "access";
this.trusted = false;
this.pmonitored = "";
this.portMaxMacCount = "";
this.mux = false;
this.sptree = true;
this.sppf = false;
this.spbpdu = false;
this.spcost = 19;
this.spprio = 128;
this.sppointtopoint=true;
this.allowvlanstr= "";
this.disallowvlanstr= "";
this.xsecmac= "";
this.xsecmtu= "";
this.xseckey= "";
this.disablepoe = false;
this.sessacl = null;
this.sessagroup = "";
this.lacpGrpId = "";
this.lacpMode = "";
this.lacpPriority = "";
this.lacpTimeout = "";
var sacl = "";
var mtuValue = "";
var jumboStatus = true;
var myRegExp = new RegExp('\"',"g");
if (this.model == "Aruba200")
this.poe = false;
var cportstatus = this.getPortStatus(slotno, pt);
this.poe = this.isPoeEnabled(cportstatus);
var cnodes=this.getPortConfig(slotno, pt);
for (var i=0; i<cnodes.length; i++)
{
var line= WebUtil.nodeToString(cnodes[i]);
if (line.match(new RegExp("^interface (fastethernet|gigabitethernet)")))
{
this.selporttype = RegExp.$1;
}
if (line.match("poe cisco")) {
this.cpoe=true;
this.poe=true;
}
else if (line.match("no poe"))
this.poe=false;
else if (line.match("shutdown"))
this.adminstate="Disabled";
else if (line.match(new RegExp("speed (auto|1000|100|10)")))
{
this.pspeed = RegExp.$1;
}
else if (line.match(new RegExp("duplex (auto|full|half)")))
{
this.pduplexity = RegExp.$1;
}
else if (line.match("switchport mode trunk")){
this.pmode="trunk";
this.nvlan = "1";
}else if (line.match(/trusted$/))
this.trusted=true;
else if (line.match(new RegExp("port monitor (fastethernet|gigabitethernet) ([0-9]*/[0-9]*)(/[0-9]*)*$"))){
this.pmonitored = RegExp.$2+RegExp.$3;
}
if (line.indexOf("switchport port-security maximum") !== -1) {
var re = /(\d+)\s?(level (.*))?/;
var securityData = line.match(re);
this.portMaxMacCount = securityData[1];
var securityLevel = securityData[2]?securityData[2]:"";
this.portSecLevel = (securityLevel.indexOf("drop")!== -1)?"drop":(securityLevel.indexOf("logging")!== -1)?"logging":securityLevel;
if(securityLevel.indexOf('shutdown') !== -1){
this.portSecLevel = "shutdown";
securityLevel = securityLevel.split("interval");
this.portSecShutdownInterval = securityLevel[1];
}
}
else if (line.match("tunneled-node-port"))
this.mux=true;
else if (line.match(new RegExp("xsec vlan ([0-9]*)","ig")))
this.xsecvid=RegExp.$1;
else if (line.match("no spanning-tree$"))
this.sptree=false;
else if (line.match("spanning-tree portfast"))
this.sppf=true;
else if(line.match("spanning-tree bpduguard")) {
this.spbpdu = true;
} else if (line.match(new RegExp("ip access-group (.*) (.*)$"))){
if(RegExp.$2 == "session")
this.sessagroup = RegExp.$1.replace(myRegExp, "");
if(RegExp.$2 == "in")
this.agroupIn = RegExp.$1.replace(myRegExp, "");
if(RegExp.$2 == "out")
this.agroupOut = RegExp.$1.replace(myRegExp, "");
if (line.match(new RegExp("ip access-group (.*) (.*) (.*) (.*)$"))){
if(RegExp.$2 == "session")
sacl = RegExp.$1.replace(myRegExp, "");
}
}
else if (line.match(new RegExp("spanning-tree cost ([0-9]*)","ig")))
this.spcost=RegExp.$1;
else if (line.match(new RegExp("spanning-tree port-priority ([0-9]*)","ig")))
this.spprio=RegExp.$1;
else if (line.match(new RegExp("switchport trunk native vlan ([0-9]*)", "ig")))
this.nvlan=RegExp.$1;
else if (line.match(new RegExp("no spanning-tree point-to-point","ig")))
this.sppointtopoint=false;
else if (line.match(new RegExp("switchport trunk allowed vlan ([0-9]*)", "ig")))
{
this.allowall=false;
}
else if (line.match(new RegExp("switchport trunk disallowed vlan ([0-9]*)", "ig")))
{
this.allowall=false;
this.disallowvlanstr=RegExp.$1;
}
else if (line.match(new RegExp("xsec point-to-point ([0-9a-z\:]*) ([0-9a-z]*) allowed vlan ([0-9\,\-]*) ([0-9]*)", "ig"))) {
this.xsecmac=RegExp.$1;
this.xseckey=RegExp.$2;
xsecvlan=RegExp.$3;
var arr=xsecvlan.split(",");
for (var j=0; j<arr.length; ++j)
{
var rge=arr[j].split("-");
if (rge.length > 1)
{
for (var k=rge[0]; k<=rge[1]; k++)
this.xsecalist[this.xsecalist.length]=k;
} else {
this.xsecalist[this.xsecalist.length]= arr[j];
}
}
this.xsecmtu=RegExp.$4;
} else if (line.match(new RegExp("^interface gigabitethernet "))) {
this.disablepoe = true;
} else if(this.model == "Aruba620" && line.match(new RegExp("^interface fastethernet "))) {
this.disablepoe = true;
} else if(line.match(new RegExp("lacp port-priority ([0-9]*)","ig"))) {
this.lacpPriority=RegExp.$1;
} else if(line.match(new RegExp("lacp group ([0-9]*) mode ([0-9a-z]*)","ig"))) {
this.lacpGrpId = RegExp.$1;
this.lacpMode = RegExp.$2;
} else if(line.match(new RegExp("lacp timeout ([0-9a-z]*)","ig"))) {
this.lacpTimeout=RegExp.$1;
}
}
if(this.vlanScreen=="cfgVlan" || this.vlanScreen == "cfgPortChannel") return;
var cfg=document.getElementById('cfgscreen');
if(sport == "/" )
{
cfg.innerHTML = "";
return;
}
if(WebUtil.isLicenseKeyInstalled(WebUtil.WLAN_POE) &&
(this.model == "Aruba650" || this.model == "Aruba651" || this.model == "Aruba620" ||
this.model == "Aruba652" || this.model == "Aruba653")) {
if(pt < 4) {
this.disablepoe = false;
}
} else if (this.model == "Aruba7010"){
this.disablepoe = false;
var portSplit = pt.split("/");
if(portSplit[1] > 11){
this.disablepoe = true;
}
} else if (this.model == "Aruba7024"){
this.disablepoe = false;
var portSplit = pt.split("/");
if(portSplit[1] > 23){
this.disablepoe = true;
}
}
if(WebUtil.in_array(this.build_type, "porfidio, grozdova, grappa, ouzo, palinka, amarula")){
this.jumboStatus = this.checkJumboStatus();
this.jumboMtuValue = "unchecked";
var dataNodeMtu = null;
var xDocMtu=WebUtil.execXml(WebUtil.execCommandContextXml+"?show interface gigabitethernet '"+ sport+"'");
if (xDocMtu != null) {
dataNodeMtu = WebUtil.getResult(xDocMtu);
var childNodeLen = dataNodeMtu.childNodes.length;
for(var data = 0;  data< childNodeLen; data++){
var dataStr = dataNodeMtu.childNodes[data].childNodes[0].nodeValue;
if(dataStr.match("Jumbo Support is enabled on this interface MTU")){
this.jumboMtuValue = "checked";
break;
} else if (dataStr.indexOf("current speed-mode:")!==-1){
var Str = dataStr.split("current speed-mode:");
this.speedmode = Str[1].trim();
}
}
}
}
var dataNodeLLDP = null;
var xDocLLDP=WebUtil.execXml(WebUtil.execCommandContextXml+"?show lldp interface "+this.selporttype +" '"+sport+"'");
if (xDocLLDP != null) {
dataNodeLLDP = WebUtil.getResult(xDocLLDP);
var childNodeLen = dataNodeLLDP.childNodes.length;
var data = "";
for(var i = 0; i < childNodeLen; i++){
data = dataNodeLLDP.childNodes[i].childNodes[0].nodeValue;
if(data.match(new RegExp("LLDP Tx: (.*), LLDP Rx: (.*)"))){
if(RegExp.$1 == "Disabled")
this.lldp_transmit = "";
else
this.lldp_transmit = "checked";
if(RegExp.$2 == "Disabled")
this.lldp_receive = "";
else
this.lldp_receive = "checked";
}
else if(data.match(new RegExp("LLDP-MED: (.*)"))){
if(RegExp.$1 == "Disabled")
this.lldp_med = ""
else
this.lldp_med = "checked";
}
else if(data.match(new RegExp("Fast Transmit interval: (.*), Fast Transmit message counter: (.*)"))){
this.lldp_fast_interval = RegExp.$1;
this.lldp_count = RegExp.$2;
}
else if(data.match(new RegExp("Transmit interval: (.*), Transmit hold (.*), Hold timer: (.*)"))){
this.lldp_interval = RegExp.$1;
this.lldp_hold = RegExp.$2;
this.lldp_hold_timer = RegExp.$3;
}
}
}
var xsecData = new Array();
if( ( JsspCore.trim( this.xsecmac ) != null && JsspCore.trim( this.xseckey ) != null ) )
xsecData = this.getXsecP2pInfo( sport );
var sessacl = this.getSessionAccessLists(true);
var tableHTML = "";
tableHTML +="<DIV id=port-config class=genericcontainer>";
tableHTML +="<DIV class=containerheader>";
tableHTML +="<H3>Configure Selected Port "+sport+"</H3></DIV>";
tableHTML +="<TABLE width=100% border=0 class=datatable>";
tableHTML +="<TBODY>";
tableHTML +="<TR>";
tableHTML +="<TD class=labelcell width='55%'>Enable Port </TD>";
tableHTML +="<TD align=right><INPUT class=radiocheckbox id=adminstate-enabled type=checkbox ";
tableHTML +="value=enabled name=adminstate1 ";
if (this.adminstate=="Enabled")
tableHTML +=" checked";
tableHTML +="> ";
tableHTML +="</TD></TR>";
if (!this.disablepoe) {
tableHTML +="<TR>";
tableHTML +="<TD class=labelcell align=left>Enable 802.3af Power Over Ethernet</TD>";
tableHTML +="<TD align=right><INPUT class=radiocheckbox id=poe-disabled type=checkbox  onclick='"+this.name+".onPOE()' ";
if (this.poe)
tableHTML +=" checked ";
if(this.model == "Aruba200")
tableHTML +=" disabled ";
tableHTML +="value=enabled name=poe1></TD></TR>";
}
tableHTML +="<TR>";
tableHTML +="<TD class=labelcell align=left>Make Port Trusted </TD>";
tableHTML +="<TD align=right><INPUT class=radiocheckbox id=trusted-y type=checkbox value=yes ";
if (this.trusted)
tableHTML +=" checked ";
tableHTML +="name=trusted1></TD></TR>";
var isPortSpeedConfigurable = this.selporttype == "fastethernet" || this.selporttype == "gigabitethernet";
if (isPortSpeedConfigurable)
{
var portSpeedValues = [],
portSpeedMode = ["10Gbps"];
if(sport=="0/0/8"||sport=="0/0/12"){
portSpeedMode.push("1Gbps");
} else{
portSpeedMode.push("40Gbps");
}
switch (this.selporttype)
{
case "fastethernet":
portSpeedValues = ["10", "100", "auto"];
break;
case "gigabitethernet":
switch (this.model)
{
case "Aruba5000":
case "Aruba2400":
case "Aruba2424":
case "Aruba2450":
case "Aruba24E":
portSpeedValues = ["1000", "auto"];
break;
default:
portSpeedValues = ["10", "100", "1000", "auto"];
}
break;
default:
}
var displaySD = (this.model=="Aruba7280")?"style=display:none":"";
tableHTML += "<TR "+displaySD+">";
tableHTML += "<TD class=labelcell align=left>Port Speed</TD>";
tableHTML += "<TD align=right><SELECT id=\"port-speed\" name=\"pspeed1\"";
tableHTML += " onchange=\"portselection.populateSupportedPortDuplexities()\">";
for (var i = 0; i < portSpeedValues.length; i++)
{
tableHTML += "<OPTION value=\"" + portSpeedValues[i] + "\"";
tableHTML += (this.pspeed == portSpeedValues[i]
|| (this.pspeed == "" && portSpeedValues[i] == "auto") ? " selected" : "");
tableHTML += ">" + portSpeedValues[i] + "</OPTION>";
}
tableHTML += "</SELECT> <LABEL for=\"port-speed\">Mbps</LABEL></TD></TR>";
tableHTML += "<TR "+displaySD+">";
tableHTML += "<TD class=labelcell align=left>Port Duplexity</TD>";
tableHTML += "<TD align=right><SELECT id=\"port-duplexity\" name=\"pduplexity1\">";
tableHTML += "</SELECT></TD></TR>";
}
var fiberPort = ["0/0/0","0/0/4","0/0/8","0/0/12"],
disableSM = (fiberPort.indexOf(sport)==-1)?"disabled":"";
if(this.speedmode=="NA"){
portSpeedMode.push("NA");
}
if(this.model=="Aruba7280"){
tableHTML += "<TR>";
tableHTML += "<TD class=labelcell align=left>Speed Mode</TD>";
tableHTML += "<TD align=right><SELECT id=\"speed-mode\" name=\"speedM1\" "+ disableSM +">";
for (var i = 0; i < portSpeedMode.length; i++)
{
tableHTML += "<OPTION value=\"" + portSpeedMode[i] + "\"";
tableHTML += ((this.speedmode == portSpeedMode[i]) ? " selected" : "");
tableHTML += ">" + portSpeedMode[i] + "</OPTION>";
}
tableHTML += "</SELECT></TD></TR>";
}
var selPType = (this.selporttype == 'gigabitethernet' ? 'GE' : this.selporttype == 'fastethernet' ? 'FE' : null);
var selPortDesc = selPType + " " + sport;
var portMonitor = this.getPortMonitor();
var portsForMonitoring = this.getPortsForMonitoring(selPType, sport);
tableHTML += "<TR>";
tableHTML += "<TD class=labelcell align=left>Port Monitoring </TD>";
tableHTML += "<TD align=right><TABLE><TR><TD width=50% align='right'><LABEL for=port-monitor>Port to Monitor</LABEL></TD>";
tableHTML += "<TD align='right'><SELECT id=\"port-monitor\" name=\"pmonitored1\"";
tableHTML += (portMonitor != null && selPortDesc != portMonitor['MonitorPort']) ? " disabled title=\"Port " + portMonitor['MonitorPort'] + " is monitoring port " + portMonitor['PortBeingMonitored'] + "\">" : ">";
tableHTML += "<OPTION value=\"\"" + (portMonitor == null || sport != portMonitor['MonitorPort'].split(' ')[1] ? " selected" : "") + "></OPTION>";
for (var r=0; r < portsForMonitoring.length; r++)
{
tableHTML += "<OPTION value=\"" + portsForMonitoring[r] + "\""
tableHTML += portMonitor != null && portsForMonitoring[r] == portMonitor['PortBeingMonitored'].split(' ')[1] && sport == portMonitor['MonitorPort'].split(' ')[1] ? " selected" : "";
tableHTML += ">" + portsForMonitoring[r] + "</OPTION>";
}
tableHTML += "</SELECT></TD></TR></TABLE></TD></TR>";
tableHTML += "<tr><td class=labelcell align=left>Maximum number of mac addresses</td><td align=right>";
tableHTML += "<input class=text id='txtPortMaxMacCount' size='5' name='txtPortMaxMacCount' value=\"" + this.portMaxMacCount + "\">";
tableHTML += "</td></tr>";
tableHTML += "<TR>";
this.portSecLevel = (this.portMaxMacCount == "")?"logging":this.portSecLevel;
var secLevelOpt = ["Logging","Drop","Shutdown"];
tableHTML += "<TD class=labelcell align=left>Security level for mac addresses</TD>";
tableHTML += "<TD align=right><SELECT id='port-security' onChange = '"+this.name+".secLevelChange()'>";
for (var i = 0 ; i< secLevelOpt.length; i++){
tableHTML += "<OPTION value=\"" + secLevelOpt[i].toLowerCase() + "\""
tableHTML += (this.portSecLevel == secLevelOpt[i].toLowerCase()) ? " selected" : "";
tableHTML += ">" + secLevelOpt[i] + "</OPTION>";
}
var IntervalDisable = (this.portSecLevel !== "shutdown")?"disabled":"";
this.portSecShutdownInterval = (this.portSecLevel !== "shutdown")?"":this.portSecShutdownInterval;
tableHTML += "</SELECT></TD></TR><TR id = 'portSecShutdownId'><TD class=labelcell align=left>Shutdown Interval</TD><TD align=right>";
tableHTML += "<input class=text id='txtShutdownInterval' size='5' "+IntervalDisable+" value=\"" + this.portSecShutdownInterval + "\">";
tableHTML += "</TD></TR>";
tableHTML +="<TR>";
tableHTML +="<TD class=labelcell align=left>Port Mode </TD>";
tableHTML +="<TD align=right><INPUT class=radiocheckbox id=pmode-access ";
tableHTML +="  onclick="+this.name+".onPortModeChange("+slotno+",'"+pt+"') type=radio value=access ";
tableHTML +="  name=pmode1 ";
if (this.pmode == "access")
tableHTML += " checked ";
tableHTML +=" ><LABEL for=pmode-access>Access</LABEL> <INPUT ";
tableHTML +="  class=radiocheckbox id=pmode-trunk onclick="+this.name+".onPortModeChange("+slotno+",'"+pt+"')";
tableHTML +="  type=radio value=trunk name=pmode1 ";
if (this.pmode == "trunk")
tableHTML += " checked ";
tableHTML += "><LABEL for=pmode-trunk>Trunk</LABEL> </TD></TR>";
if(!this.callFromVlan1Conf)
tableHTML +="<TR><TD class=labelcell align=left>Enter VLAN(s) </TD><td align='right'><div id='getvlan1'></div></td></TR>";
tableHTML +="<TR>";
var remove="";
if (!WebUtil.isLicenseKeyInstalled(WebUtil.WLAN_SGW) || this.vlanScreen=="nwkPort")
{
remove = " style='display:none' ";
}
tableHTML +="<TD class=labelcell align=left" + remove + ">Firewall Policy</TD>";
tableHTML +="<TD align=right"+ remove +">";
tableHTML +="<table align=right><tbody><tr>";
tableHTML +="<TD align=right>";
tableHTML +="<select name='inAclSelect' onClick = ''>";
tableHTML +="<OPTION></OPTION>&nbsp;";
this.sessStdExtdacl = this.getStdExtdAccessLists(true);
this.sessacl = this.getSessionAccessLists(true);
for(var r=0;r<this.sessStdExtdacl.length;r++)
{
tableHTML += "<OPTION value= \""+this.sessStdExtdacl[r][0]+"\"";
if (this.sessStdExtdacl[r][0]==this.agroupIn)
tableHTML += " selected ";
tableHTML += ">"+this.sessStdExtdacl[r][0]+"</OPTION>";
}
tableHTML += "</select>";
tableHTML +="</TD>";
tableHTML +="<TD align=right width=10%>&nbsp;in</TD>";
tableHTML +="</TR>";
tableHTML +="<TR>";
tableHTML +="<TD align=right>";
tableHTML +="<select name='outAclSelect' onClick = ''>";
tableHTML +="<OPTION></OPTION>&nbsp;";
for(var r=0;r<this.sessStdExtdacl.length;r++)
{
tableHTML += "<OPTION value= \""+this.sessStdExtdacl[r][0]+"\"";
if (this.sessStdExtdacl[r][0]==this.agroupOut)
tableHTML += " selected ";
tableHTML += ">"+this.sessStdExtdacl[r][0]+"</OPTION>";
}
tableHTML += "</select>";
tableHTML +="</TD>";
tableHTML +="<TD align=right width=10%>&nbsp;out</TD>";
tableHTML +="</TR>";
tableHTML +="<TR>";
tableHTML +="<TD align=right>";
if(this.browser == "SAFARI"||this.browser == "FIREFOX")
tableHTML +="<select name='sessionaclselect' style='width:initial' onClick = ''>";
else
tableHTML +="<select name='sessionaclselect' onClick = ''>";
tableHTML +="<OPTION></OPTION>&nbsp;";
for(var r=0;r<this.sessacl.length;r++)
{
tableHTML += "<OPTION value= \""+this.sessacl[r]+"\"";
if (this.sessacl[r]==this.sessagroup)
tableHTML += " selected ";
tableHTML += ">"+this.sessacl[r]+"</OPTION>";
}
tableHTML += "</select>";
tableHTML +="</TD>";
tableHTML +="<TD align=right width=10%>&nbsp;session</TD>";
tableHTML +="</TR>";
tableHTML +="</tbody></table>";
tableHTML +="</TD>";
tableHTML += "</TR>";
remove="";
if (this.vlanScreen=="nwkPort")
remove = " style='display:none' ";
tableHTML +="<TR"+remove+">";
tableHTML +="<TD class=labelcell align=left>Enable Tunneled Node </TD>";
tableHTML +="<TD align=right><INPUT class=radiocheckbox id=muxport type=checkbox ";
if (this.mux)
tableHTML += " CHECKED ";
tableHTML +="name=muxport></TD></TR>";
tableHTML +="<TR>";
tableHTML +="<TD class=labelcell align=left>Spanning Tree</TD>";
tableHTML +="<TD align=right>";
tableHTML +="<INPUT class=radiocheckbox id='spon' type=checkbox name='spon' ";
if (this.sptree)
tableHTML += " checked ";
tableHTML +=">&nbsp;&nbsp;Enabled<br>";
tableHTML +="<input class=text name='spcost' id='spcost' size=5 maxlength=\"5\" value=\"" +this.spcost+ "\">&nbsp;Cost<br>";
tableHTML +="<input class=text name='spprio' size=5 id='spprio' maxlength=\"5\" value=\"" +this.spprio+ "\">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Port Priority<br>";
tableHTML += "<INPUT class=radiocheckbox id='sppf' type=checkbox name='sppf' ";
if (this.sppf)
tableHTML += " checked ";
tableHTML +=">Port Fast<br>";
tableHTML += "<INPUT class=radiocheckbox id='spbpdu' type=checkbox name='spbpdu' ";
if (this.spbpdu)
tableHTML += " checked ";
tableHTML +=">BPDU Guard<br>";
tableHTML += "<INPUT class=radiocheckbox id='spptpt' type=checkbox name='spptpt' " + ((this.sppointtopoint)?"checked":"") + " >Point-to-point<br>";
tableHTML += "</TR>";
var removexsec = "";
if (!WebUtil.isLicenseKeyInstalled(WebUtil.WLAN_XSEC) || this.vlanScreen=="nwkPort")
{
removexsec = " style='display:none' ";
}
tableHTML +="<TR" + removexsec +"><td colspan='5' align=right><div id='xsecopts'><form id='xsecform'><table width=100% border=0 class='datatable' aligned><tr>";
this.xseckey = ( JsspCore.trim( this.xseckey ) != null ) ? JsspCore.trim(xsecData['key']) : '';
tableHTML +="<TD class=labelcell align=left width='55%'>xSec VLAN</TD>";
tableHTML +="<TD align=right><div id='xsecvlansel'></div></TD>";
tableHTML += "</TR>";
tableHTML +="<TR" + removexsec +">";
tableHTML +="<TD rowspan=6 class=labelcell align=left>xSec Point-to-Point</TD>";
tableHTML +="<TR><TD align=right><input class=text name='xsecmac' id='xsecmac' size=17 maxlength=\"17\" value=\""+this.xsecmac+"\">&nbsp;MAC</TD>";
if (this.xsecmac.length>0)
tableHTML +="<TD align=right><input type='checkbox' class='radiocheckbox' name='delxsec'>Delete<br></TD>";
tableHTML +="</TR>";
tableHTML +="<TR><TD colspan=2 align=right><input class=text name='xseckey' type='password' size=20 id='xseckey' maxlength=\"20\" value=\""+this.xseckey+"\">&nbsp;Key</TD></TR>";
tableHTML +="<TR><TD colspan=2 align=right><div id='getxsecvlan'></div><br></TD></TR>";
tableHTML +="<TR><TD colspan=2 align=right><input class=text name='xsecmtu' id='xsecmtu' size=4 maxlength=\"4\" value=\""+this.xsecmtu+"\">&nbsp;MTU<br></TD></TR>";
tableHTML += "</TR></table></form></div></td></tr>";
tableHTML +="<TR" + removexsec +"><td colspan=5><div id='xsecoptstrunk' style.display='none'><form id='xsecform'><table width=100% border=0 class='datatable' aligned><tr>";
tableHTML +="<TD class=labelcell align=left width='55%'>xSec VLAN</TD>";
tableHTML +="<TD align=right><div id='xsecvlantrksel'></div></TD>";
tableHTML += "</TR><TR>";
tableHTML +="<TD class=labelcell align=left width='55%'>xSec Point-to-Point</TD>";
tableHTML +="<TD align=right><input class=text name='xsecmactr' id='xsecmactr' size=20 maxlength=\"20\" value=\""+this.xsecmac+"\">&nbsp;MAC</TD>";
if (this.xsecmac.length>0)
tableHTML += "<TD align=right><input type='checkbox' class='radiocheckbox' name='delxsectr' checked disabled>Delete<br></TD>";
tableHTML += "</TR></table></form></div></td></tr>";
if((this.model != "Aruba800" && this.model != "Aruba200")&&(WebUtil.isLicenseKeyInstalled(WebUtil.WLAN_SW))) {
tableHTML +="<TR>";
tableHTML +="<TD class=labelcell align=left>LACP</TD>";
tableHTML +="<TD align=right><select id='lacpgroupID'><option value='' selected> </option>";
for(var i=0;i<8;i++){
var str="";
if(""!= this.lacpGrpId && i==this.lacpGrpId)
str="selected";
tableHTML +="<option value='"+ i +"'" + str + ">" + i + "</option>";
}
tableHTML +="</select>&nbsp;&nbsp;&nbsp;&nbsp;Group<br><br>";
tableHTML +="<select id='lacpmode'><option value='active'";
tableHTML +=this.lacpMode == "active" ? " selected ":"";
tableHTML +=">active</option><option value='passive' "
tableHTML +=this.lacpMode == "passive" ? " selected ":"";
tableHTML +=" >passive</option></select>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Mode<br><br>";
tableHTML +="<input class=text id='lacpprio' size=5 id='spprio' maxlength=\"5\" value=\"" +this.lacpPriority+ "\">&nbsp;&nbsp;Priority<br><br>";
tableHTML +="<select id='lacptimeout'><option value=''></option><option value='long'";
tableHTML +=this.lacpTimeout == "long" ? " selected ":"";
tableHTML +=">long</option><option value='short'";
tableHTML +=this.lacpTimeout == "short" ? " selected ":"";
tableHTML +=">short</option></select>&nbsp;Timeout<br>";
tableHTML += "</TR>";
}
if(WebUtil.in_array(this.build_type, "porfidio, grozdova, grappa, ouzo, palinka, amarula")){
tableHTML +="<TR>";
tableHTML +="<TD class=labelcell align=left>Enable Jumbo MTU </TD>";
tableHTML +="<TD align=right><input type ='checkbox' class='radiocheckbox' "+ this.jumboMtuValue+" id='jumbomtu' name='jumbomtu'></TD></TR>";
}
tableHTML +="<TR>";
tableHTML +="<TD class=labelcell align=left>LLDP </TD>";
tableHTML +="<TD align=right><input type ='checkbox' class='radiocheckbox' "+ this.lldp_transmit+" id='lldp_transmit'>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;PDU transmission <br>";
tableHTML +="<input type ='checkbox' class='radiocheckbox' "+ this.lldp_receive+" id='lldp_receive'>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Reception of LLDP PDUs<br>";
tableHTML +="<input type ='checkbox' class='radiocheckbox' "+ this.lldp_med+" id='lldp_med'>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;LLDP-MED TLVs<br>";
tableHTML +="<input class=text size=5 id='lldp_interval' maxlength=\"4\" value=\"" +this.lldp_interval+ "\">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Transmit interval (secs)<br>";
tableHTML +="<input class=text size=5 style = 'margin-top:3px;' id='lldp_hold' maxlength=\"4\" value=\"" +this.lldp_hold+ "\">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Transmit hold (secs)<br>";
tableHTML +="<input class=text style = 'margin-top:3px'   maxlength=\"3\" size=5 id='lldp_hold_timer' value=\"" +this.lldp_hold_timer+ "\" disabled>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; Hold timer<br>";
tableHTML +="<input class=text style = 'margin-top:3px' maxlength=\"4\" size=5 id='lldp_fast_interval' value=\"" +this.lldp_fast_interval+ "\">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Fast Transmit interval (secs)<br>";
tableHTML +="<input class=text style = 'margin-top:3px' maxlength=\"1\" size=5 id='lldp_count' value=\"" +this.lldp_count+ "\">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Fast Transmit Counter(secs)<br>";
tableHTML +="</TD></TR>";
tableHTML +="</TBODY></TABLE></DIV>";
tableHTML +="<div id='copyports'></div>";
tableHTML +=WebUtil.showApplyCommandBar("&nbsp;",this.name+".ToggleCommands(this)", this.name+".submitConfigurationChanges()");
cfg.innerHTML= tableHTML;
if((WebUtil.in_array(this.build_type, "porfidio, grozdova, grappa, ouzo, palinka, amarula")) && !this.jumboStatus){
document.getElementById('result').innerHTML = "<font color='red'>"+"Jumbo frames is disabled in firewall"+"</font>";
}
if(document.getElementsByName("sessionaclselect")[0] != null)
WebUtil.sortOptions(document.getElementsByName("sessionaclselect")[0]);
if(document.getElementsByName("inAclSelectlist")[0] != null)
WebUtil.sortOptions(document.getElementsByName("inAclSelectlist")[0]);
if(document.getElementsByName("outAclSelectList ")[0] != null)
WebUtil.sortOptions(document.getElementsByName("outAclSelectList ")[0]);
if (this.pmode == "trunk") {
var tf=document.getElementsByName("xsecmactr")[0];
WebUtil.disableTextField(tf);
}
if (isPortSpeedConfigurable)
{
this.populateSupportedPortDuplexities();
}
this.getVlanForConfig(slotno, pt);
}
this.populateSupportedPortDuplexities = function()
{
var selPSpeed = document.getElementById("port-speed").value;
var portDuplexityValues = [];
switch (selPSpeed)
{
case "auto":
portDuplexityValues = ["auto"];
break;
case "1000":
portDuplexityValues = ["full"];
break;
default:
portDuplexityValues = ["full", "half"];
}
var elSel = document.getElementById("port-duplexity");
elSel.length = 0;
for (var i = 0; i < portDuplexityValues.length; i++)
{
var selected = this.pduplexity == portDuplexityValues[i]
|| (this.pduplexity == "" && portDuplexityValues[i] == "auto");
var elOpt = new Option(portDuplexityValues[i], portDuplexityValues[i], (i == 0), selected);
try
{
elSel.add(elOpt, null);
}
catch(ex)
{
elSel.add(elOpt);
}
}
}
this.selectallPorts = function ()
{
var allcb=document.getElementsByName("pickports")[0];
for (var i=0; i<this.cbarr.length; i++)
{
cb=document.getElementsByName(this.cbarr[i])[0];
if (!cb.disabled)
cb.checked=allcb.checked;
}
this.updatePorts();
}
this.updatePorts = function ()
{
this.prevselect=new Array();
for (var i=0; i<this.cbarr.length; i++)
{
cb=document.getElementsByName(this.cbarr[i])[0];
if (cb.checked)
this.prevselect[this.prevselect.length]=this.cbarr[i];
}
}
this.expandCopySelect = function (slotno, pt)
{
var sport=slotno+"/"+pt;
var scrn=document.getElementById('copyports');
var layer=document.getElementById('copyport');
if (layer==null) {
var tableHTML="";
tableHTML +="<DIV id=copyport class=genericcontainer>";
tableHTML +="<DIV class=containerheader>";
tableHTML +="<H3>Port Selection - Select ports to which settings will be copied </H3></DIV>";
tableHTML +="<TABLE width=100% border=0 class=datatable><TBODY>";
tableHTML +="<TR><TH width=5% align=left><INPUT class=radiocheckbox id=pickports type=checkbox onclick='"+this.name+".selectallPorts()' name=pickports></TH>";
tableHTML +="<TH width=20% >Port</TH><TH>Description</TH></TR>";
var cfg=this.getAllPortDescription();
this.cbarr=new Array();
if (cfg!=null)
for (var i=0; i<cfg.length; i++)
{
var cbname=cfg[i][0];
tableHTML +="<TR><TD><INPUT class=radiocheckbox type=checkbox name="+cbname;
if (cfg[i][0]==sport)
tableHTML +=" DISABLED CHECKED ";
tableHTML +=" onclick='"+this.name+".updatePorts()'></TD>";
tableHTML +="<TD>"+cfg[i][0]+"</TD>";
tableHTML +="<TD>"+cfg[i][1]+"</TD></TR>";
this.cbarr[this.cbarr.length]=cbname;
}
tableHTML +="</TBODY></TABLE>";
tableHTML +="</DIV>";
scrn.innerHTML=tableHTML;
}
var cb=document.getElementsByName("cpport1")[0];
WebUtil.show("copyports", cb.checked);
if (!cb.checked) {
allcb=document.getElementsByName("pickports")[0];
allcb.checked=false;
this.selectallPorts();
}
}
this.onPOE = function()
{
}
this.sAll = function()
{
if(document.getElementsByName('sallchk')[0].checked)
{
document.getElementsByName('adminstatechk')[0].checked = true;
document.getElementsByName('trustchk')[0].checked = true;
document.getElementsByName('poechk')[0].checked = true;
document.getElementsByName('pmodechk')[0].checked = true;
document.getElementsByName('vlanchk')[0].checked = true;
document.getElementsByName('fwchk')[0].checked = true;
document.getElementsByName('muxchk')[0].checked = true;
}
else
{
document.getElementsByName('adminstatechk')[0].checked = false;
document.getElementsByName('trustchk')[0].checked = false;
document.getElementsByName('poechk')[0].checked = false;
document.getElementsByName('pmodechk')[0].checked = false;
document.getElementsByName('vlanchk')[0].checked = false;
document.getElementsByName('fwchk')[0].checked = false;
document.getElementsByName('muxchk')[0].checked = false;
}
}
this.onPortModeChange = function(slotno, pt)
{
this.getVlanForConfig(slotno, pt);
}
this.secLevelChange = function(){
var secLevelValue = document.getElementById('port-security').value,
vm = document.getElementById('txtShutdownInterval');
vm.disabled = !(secLevelValue=="shutdown");
vm.value = (secLevelValue=="shutdown")?vm.value:"";
}
this.disableRmVLanBtn = function(value)
{
var pm=document.getElementsByName('remvlanbtn')[0];
pm.disabled=value;
}
this.onChangePortVLAN = function (elt) {
var vm1 = document.getElementsByName("tvlan")[0];
var vm2 = document.getElementsByName("vlansessaclselect")[0];
if (elt.value!="") {
var vlancfg = this.getVlanConfig(elt.value);
vm1.disabled = false;
vm2.disabled = false;
vm1 = document.getElementsByName("tvlan")[0];
vm2 = document.getElementsByName("vlansessaclselect")[0];
vm1.checked = !vlancfg["untrusted"];
var sacl = vlancfg["acl"];
vm2.selectedIndex=-1;
for (var k=0; k<vm2.options.length; k++) {
if (sacl && vm2.options[k].value==sacl) {
vm2.selectedIndex = k
break;
}
}
} else {
vm1.checked = true;
vm1.disabled = true;
vm2.selectedIndex=-1;
vm2.disabled = true;
}
}
this.clrselect = function (eltname) {
var vm = document.getElementsByName(eltname)[0];
vm.selectedIndex = -1;
}
this.clrtxt = function (eltname) {
var vm = document.getElementsByName(eltname)[0];
vm.value = "";
}
this.changeVlanType = function () {
var vm = document.getElementsByName("vlantype");
var vma = document.getElementById("uvlanarea");
var vmb = document.getElementById("tvlanarea");
var flag = vm[0].checked;
vma.style.display=(flag)?"":"none";
vmb.style.display=(flag)?"none":"";
}
this.checkVlanStr = function (vstr) {
var vlanstrs = vstr.split(",");
var regexp = new RegExp("([0-9]+)\-([0-9]+)");
for (var i=0; i< vlanstrs.length; i++) {
var vlanstr=vlanstrs[i];
var vl="";
if (vl=vlanstr.match(regexp)) {
if (this.checkVlanStr(vl[1]) && this.checkVlanStr(vl[2])) {
if (parseInt(vl[1]) > parseInt(vl[2])) {
return false;
}
} else {
return false;
}
} else {
var vlan = parseInt(vlanstr);
if (vlan != vlanstr || vlan<1 || vlan>4096) {
return false;
}
}
}
return true;
}
this.addVlan6 = function(id1,id2,id3,flag)
{
var vma=document.getElementById(id1);
var vmb=document.getElementById(id2);
var uvlan = id1+"uvlan";
var selectUtVlan = id1+"selectUtVlan";
if (!flag) {
var tableHTML = "";
tableHTML += "<table><tr align='right'><td>VLAN:&nbsp;";
tableHTML += "<input type='text' size=4 name='"+uvlan+"' onclick='"+this.name+".clrselect(\""+selectUtVlan+"\")' value=''> or ";
tableHTML += "<select class=vlanselect name='"+selectUtVlan+"' onClick = '"+this.name+".clrtxt(\""+uvlan+"\")' >";
tableHTML += "<OPTION value=''></OPTION>";
for(var k=0;k < vlist.length;k++)
tableHTML += "<OPTION value= \""+vlist[k]+"\">"+vlist[k]+"</OPTION>";
tableHTML +="</select></td></tr><tr><td align='right'>";
tableHTML +="<input type=\"button\" value=\"Add\" class=\"button\" onclick=\""+this.name+".addVlan6('"+id1+"','"+id2+"','"+id3+"',1)\" />&nbsp;";
tableHTML +="<input type=\"button\" value=\"Cancel\" class=\"button\" onclick=\""+this.name+".addVlan6('"+id1+"','"+id2+"','"+id3+"',2)\" />";
tableHTML +="</td></tr></table>";
vmb.innerHTML=tableHTML;
} else {
if (flag==1) {
var vm1 = document.getElementsByName(uvlan)[0];
var vm2 = document.getElementsByName(selectUtVlan)[0];
if (vm1.value==vm2.value) return;
var vlanstr = (vm1.value=="")?vm2.value:vm1.value;
if (!this.checkVlanStr(vlanstr)) {
alert("Invalid VLAN ID or Range");
vm1.select();
return;
}
var vlan = vlanstr;
var vm = document.getElementsByName(id3)[0];
for (var i=0; i<vm.options.length; i++) {
if (vm.options[i].value == vlan) {
vm.selectedIndex = i;
return;
}
}
try {
vm.add(new Option(vlan, vlan), null);
} catch (e) {
vm.add(new Option(vlan, vlan));
}
return;
}
}
vma.style.display=(flag)?"":"none";
vmb.style.display=(flag)?"none":"";
}
this.rmvVlan6 = function(id) {
var vm = document.getElementsByName(id)[0];
vm.remove(vm.selectedIndex);
this.onclickSelect(vm);
}
this.rmvVlan7 = function() {
var vm = document.getElementsByName("policyVlan")[0];
vm.remove(vm.selectedIndex);
this.onclickSelect(vm);
}
this.editVlanPolicy = function() {
var vm1=document.getElementsByName("uvlan2")[0];
var vm2 = document.getElementsByName("selectUtVlan2")[0];
var vm3 = document.getElementsByName("selectVlanPol")[0];
var vm = document.getElementsByName("policyVlan")[0];
var aclregexp = new RegExp("^([0-9]+),(.*)");
var vlanarray=vm.value.match(aclregexp);
vm1.value=vlanarray[1];
for (var i=0; i<vm3.options.length; i++) {
if (vm3.options[i].value==vlanarray[2]) {
vm3.selectedIndex=i;
break;
}
}
vm1.disabled=true;
vm2.disabled=true;
}
this.addVlan7 = function(flag)
{
var vma=document.getElementById("area7a");
var vmb=document.getElementById("area7b");
if (!flag || flag==3) {
var tableHTML = "";
tableHTML += "<table><tr align='right'><td>VLAN:&nbsp;";
tableHTML += "<input type='text' size=4 name='uvlan2' onclick='"+this.name+".clrselect(\"selectUtVlan2\")' value=''> or ";
tableHTML += "<select class=vlanselect name='selectUtVlan2' onClick = '"+this.name+".clrtxt(\"uvlan2\")' >";
tableHTML += "<OPTION value=''></OPTION>";
for(var k=0;k < vlist.length;k++)
tableHTML += "<OPTION value= \""+vlist[k]+"\">"+vlist[k]+"</OPTION>";
tableHTML +="</select></td></tr>";
this.sessStdExtdacl = this.getStdExtdAccessLists(true);
this.sessacl = this.getSessionAccessLists(true);
if(this.browser == "SAFARI"||this.browser == "FIREFOX")
tableHTML += "<tr align='right'><td>Policy:&nbsp;<select name='selectVlanPol' style='width:initial' onClick = '' >";
else
tableHTML += "<tr align='right'><td>Policy:&nbsp;<select name='selectVlanPol' onClick = '' >";
for(var r=0;r<this.sessacl.length;r++)
{
tableHTML += "<OPTION value=\""+this.sessacl[r]+"\"";
tableHTML += ">"+this.sessacl[r]+"</OPTION>";
}
tableHTML += "</select></td></tr><tr><td align='right'>";
tableHTML +="<input type=\"button\" value=\"";
if (!flag) {
tableHTML +="Add";
} else {
tableHTML +="Update";
}
tableHTML +="\" class=\"button\" onclick=\""+this.name+".addVlan7(1)\" />&nbsp;";
tableHTML +="<input type=\"button\" value=\"Cancel\" class=\"button\" onclick=\""+this.name+".addVlan7(2)\" />";
tableHTML +="</td></tr></table>";
vmb.innerHTML=tableHTML;
} else {
if (flag==1) {
var vm1 = document.getElementsByName("uvlan2")[0];
var vm2 = document.getElementsByName("selectUtVlan2")[0];
var vm3 = document.getElementsByName("selectVlanPol")[0];
if (vm1.value==vm2.value) return;
var vlanstr = (vm1.value=="")?vm2.value:vm1.value;
var vlan = parseInt(vlanstr);
if (vlan != vlanstr || vlan<1 || vlan>4094) {
alert("Invalid VLAN ID");
vm1.select();
return;
}
var optstr = vlan + "," + vm3.value;
var aclregexp = new RegExp("^"+vlan+",(.*)");
var vm = document.getElementsByName("policyVlan")[0];
for (var i=0; i<vm.options.length; i++) {
if (vm.options[i].value.match(aclregexp)) {
vm.options[i].text=optstr;
vm.options[i].value=optstr;
vm.selectedIndex = i;
return;
}
}
try {
vm.add(new Option(optstr, optstr), null);
} catch (e) {
vm.add(new Option(optstr, optstr));
}
return;
}
}
vma.style.display=(flag && flag!=3)?"":"none";
vmb.style.display=(flag && flag!=3)?"none":"";
if (flag==3) {
this.editVlanPolicy();
}
}
this.onclickSelect = function(elt) {
var todisplay = (elt.selectedIndex==-1)?"none":"";
if (elt.name=="policyVlan") {
var area7a = document.getElementById("area7a");
var area7b = document.getElementById("area7b");
if (area7a.style.display=="none") {
this.editVlanPolicy();
} else {
var vm1 = document.getElementsByName("editvlanbtn7")[0];
var vm2 = document.getElementsByName("rmvvlanbtn7")[0];
vm1.style.display = todisplay;
vm2.style.display = todisplay;
}
} else if (elt.name=="untrustedVlan") {
var vm1 = document.getElementsByName("rmvvlanbtn6a")[0];
vm1.style.display = todisplay;
} else if (elt.name=="trustedVlan") {
var vm1 = document.getElementsByName("rmvvlanbtn6b")[0];
vm1.style.display = todisplay;
}
}
this.convertvlanstr = function (vlanstr) {
var tvlist = vlanstr;
var val = "";
for (var key in tvlist) {
vlantype = 1;
if (val.length>0)
val += ",";
val += key;
}
return val;
}
this.inRange = function(key, rangestr) {
if (isNaN(parseInt(key))) return false;
var tokens=rangestr.split(",");
for (var i=0; i<tokens.length; i++) {
var subtoken=tokens[i].split("-")
if (subtoken.length>1) {
if (parseInt(subtoken[0])<=parseInt(key) && parseInt(subtoken[1])>=parseInt(key))
return true;
} else {
if (parseInt(subtoken[0])==parseInt(key))
return true;
}
}
return false;
}
this.getVlanForConfig = function(slotno, pt)
{
var vl=this.getVLanList(slotno, pt);
var tableHTML = "";
if(document.getElementsByName('pmode1')[0].checked)
{
this.vlanliststr=JsspCore.trim(vl.toString()) || "";
var vlancfg = this.getVlanConfig(vl[0]);
if(!vl[0])
vl[0] = "";
var sacl = vlancfg["acl"];
var uvl=vlancfg["untrusted"];
var tvl=vlancfg["trusted"];
tableHTML +="<table><tr><td width=50% align='right'>VLAN ID</td>";
tableHTML +="<td align='right'><input name='vlantext1' value="+vl[0]+">";
tableHTML += "&nbsp<img width='15' height='15' align='top' src='/images/help.trans.gif' onmouseover='WebUtil.showToolTipHelp(event,\"Vlan IDs will be suggested from the list of Vlans configured.You can select one or more Vlans separated by comma.\",\"Suggested Vlans\")' onMouseout='WebUtil.hideToolTipHelp(event)'>";
tableHTML +="</td></tr>";
tableHTML +="<tr><td align='right'>Trusted</td>";
tableHTML +="<td align='right'><input name='tvlan' type=checkbox class=checkbox";
if (!uvl)
tableHTML +=" CHECKED "
tableHTML +="/></td></tr>"
tableHTML +="<tr><td align='right'>VLAN Firewall Policy</td>";
tableHTML +="<td align='right'>";
if(this.browser == "SAFARI"||this.browser == "FIREFOX"){
tableHTML +="<select name='vlansessaclselect' style='width:initial' onClick = ''>";
} else
tableHTML +="<select name='vlansessaclselect' onClick = ''>";
tableHTML +="<OPTION></OPTION>";
var myRegExp = new RegExp('\"',"g");
if(sacl && typeof sacl != "string")
var saclStrValue = sacl.toString().replace(myRegExp, "");
else if(sacl)
var saclStrValue = sacl.replace(myRegExp, "");
this.sessacl = this.sessacl.sort();
for(var r=0;r<this.sessacl.length;r++)
{
tableHTML += "<OPTION value=\""+this.sessacl[r]+"\"";
if (saclStrValue && this.sessacl[r]== saclStrValue)
tableHTML += " selected ";
tableHTML += ">"+this.sessacl[r]+"</OPTION>";
}
tableHTML +="</select></td></tr>"
tableHTML +="</table>";
var det=document.getElementById('getvlan1');
det.innerHTML =tableHTML;
WebUtil.show("xsecoptstrunk", false);
WebUtil.show("xsecopts", true);
var tableHTML ="<table><tr><td><select multiple='true' name='allowedxsecvlans' onClick = '"+this.name+".disableRmVLanBtn(false)'>";
for(var k=0;k < this.xsecalist.length;k++)
tableHTML += "<OPTION value= \""+this.xsecalist[k]+"\">"+this.xsecalist[k]+"</OPTION>";
tableHTML +="</select></td>";
tableHTML += "<td><div><table><tr><td><input type=\"button\" name=\"addvlanbtn\" value=\"<--\" class=\"button\" onclick=\""+this.name+".addXsecVlan()\"></td></tr><tr><td><input type=\"button\" name=\"remvlanbtn\" value=\"-->\" class=\"button\" disabled onclick=\""+this.name+".remXsecVlan()\"></td></tr></table></div></td><td><select name='selectxsecvlans' onClick = ''>";
for(var k=0;k < vlist.length;k++)
tableHTML += "<OPTION value= \""+vlist[k]+"\">"+vlist[k]+"</OPTION>";
tableHTML +="</select>&nbsp;Allowed VLANs</td></tr></table>";
var det=document.getElementById('getxsecvlan');
det.innerHTML =tableHTML;
var tableHTML = "<table><tr><td><select name='xsecvid' onClick = ''>";
tableHTML += "<OPTION value= \"\"> </OPTION>";
for(var k=0;k < vlist.length;k++) {
tableHTML += "<OPTION value= \""+vlist[k]+"\"";
if (parseInt(vlist[k])==this.xsecvid)
tableHTML += " SELECTED ";
tableHTML += ">"+vlist[k]+"</OPTION>";
}
tableHTML +="</select></td></tr></table>";
var det=document.getElementById('xsecvlansel');
det.innerHTML =tableHTML;
WebUtil.autoComplete('vlantext1',vlist,'allowSingle','');
}
else
{
var vlancfg = this.getVlanConfig();
var vlantype = 0;
this.vlanliststr=JsspCore.trim(this.nvlan.toString()) || "";
tableHTML += "<table>";
tableHTML += "<tr><td colspan='1' align='left'>";
if(this.browser == "SAFARI"||this.browser == "FIREFOX")
tableHTML +="<div style='width: 150px'>Native VLAN</div></td><td align='right'>";
else
tableHTML +="Native VLAN</td><td align='right'>";
tableHTML += "<input type=\"text\"  value=\"" + this.nvlan.toString() + "\"";
tableHTML += " name='nativeVLAN'>";
tableHTML += "&nbsp<img width='15' height='15' align='top' src='/images/help.trans.gif' onmouseover='WebUtil.showToolTipHelp(event,\"Vlan IDs will be suggested from the list of Vlans configured.You can select one or more Vlans separated by comma.\",\"Suggested Vlans\")' onMouseout='WebUtil.hideToolTipHelp(event)'>";
tableHTML +="</td></tr>";
tableHTML += "<tr><td colspan='1' align='left'><input type=\"radio\" name=\"vlans1\" value='allVLANs' ";
if (this.allowall)
tableHTML += "checked";
tableHTML += " onClick='"+this.name+".makeEditableVlanFields1()'>Allow All VLANs</td>";
tableHTML += "<td align='right'>" + "Except&nbsp;";
tableHTML += "<input type='text' value='' name='exceptVLANText'/>";
tableHTML += "&nbsp<img width='15' height='15' align='top' src='/images/help.trans.gif' onmouseover='WebUtil.showToolTipHelp(event,\"Vlan IDs will be suggested from the list of Vlans configured.You can select one or more Vlans separated by comma.\",\"Suggested Vlans\")' onMouseout='WebUtil.hideToolTipHelp(event)'>";
tableHTML += "</td></tr>";
tableHTML += "<tr><td align='left'><input type=\"radio\" name=\"vlans1\" value='allowedVLANs' ";
if (!this.allowall)
tableHTML += "checked";
tableHTML += " onClick='"+this.name+".makeEditableVlanFields1()'>Allow VLANs</td>";
tableHTML += "<td colspan='1' align='right'><input type=\"text\" name='allowVLANs1' ";
if (this.allowall)
tableHTML += " disabled ";
else {
if (vl!=null & vl.length>0) {
tableHTML += " value=\"";
for (var i=0; i<vl.length; i++) {
if (i>0)
this.allowvlanstr += ",";
this.allowvlanstr += JsspCore.trim(vl[i]);
}
tableHTML += this.allowvlanstr + "\" ";
}
}
tableHTML += ">";
tableHTML += "&nbsp<img width='15' height='15' align='top' src='/images/help.trans.gif' onmouseover='WebUtil.showToolTipHelp(event,\"Vlan IDs will be suggested from the list of Vlans configured.You can select one or more Vlans separated by comma.\",\"Suggested Vlans\")' onMouseout='WebUtil.hideToolTipHelp(event)'>";
tableHTML +="<tr><td align='left'><input type=\"radio\" name=\"vlans1\" value='removeVLANs' onClick='"+this.name+".makeEditableVlanFields1()'>Remove VLANs</td>";
tableHTML += "<td colspan='1' align='right'><input type=\"text\" name='disallowVLANs1' ";
if (this.allowall)
tableHTML += " disabled ";
tableHTML += ">";
tableHTML += "&nbsp<img width='15' height='15' align='top' src='/images/help.trans.gif' onmouseover='WebUtil.showToolTipHelp(event,\"Vlan IDs will be suggested from the list of Vlans configured.You can select one or more Vlans separated by comma.\",\"Suggested Vlans\")' onMouseout='WebUtil.hideToolTipHelp(event)'>";
tableHTML +="</td></tr>";
tableHTML += "<tr><td align='left'>Make all VLANs </td><td></td></tr>";
tableHTML += "<tr><td valign=top align=left><input type=radio name='vlantype' onclick='"+this.name+".changeVlanType()'> Trusted except:</td>";
var uvlan = "uvlantb";
var selectUtVlan = "uvlansel";
tableHTML += "<td align='right' id='uvlanarea'>VLAN:&nbsp;";
var val = this.convertvlanstr(vlancfg["untrusted"]);
tableHTML += "<input type='text' size=20 name='"+uvlan+"' onclick='"+this.name+".clrselect(\""+selectUtVlan+"\")' value='"+val+"'> or ";
tableHTML += "<select class=vlanselect name='"+selectUtVlan+"' onChange = '"+this.name+".clrtxt(\""+uvlan+"\")' >";
tableHTML += "<OPTION value=''></OPTION>";
for(var k=0;k < vlist.length;k++)
tableHTML += "<OPTION value= \""+vlist[k]+"\">"+vlist[k]+"</OPTION>";
tableHTML +="</select></td></tr>";
tableHTML += "<tr><td valign=top align=left><input type=radio name='vlantype' onclick='"+this.name+".changeVlanType()'> Untrusted except:</td>";
var uvlan = "tvlantb";
var selectUtVlan = "tvlansel";
var val = this.convertvlanstr(vlancfg["trusted"]);
if (val.length>0)
vlantype = 1;
tableHTML += "<td align='right' id='tvlanarea'>VLAN:&nbsp;";
tableHTML += "<input type='text' size=20 name='"+uvlan+"' onclick='"+this.name+".clrselect(\""+selectUtVlan+"\")' value='"+val+"'> or ";
tableHTML += "<select class=vlanselect name='"+selectUtVlan+"' onChange = '"+this.name+".clrtxt(\""+uvlan+"\")' >";
tableHTML += "<OPTION value=''></OPTION>";
for(var k=0;k < vlist.length;k++)
tableHTML += "<OPTION value= \""+vlist[k]+"\">"+vlist[k]+"</OPTION>";
tableHTML +="</select></td></tr>";
tableHTML += "</td></tr>";
if(WebUtil.isLicenseKeyInstalled(WebUtil.WLAN_SGW)){
tableHTML += "<tr><td align='left' valign='top'>Session Firewall Policy</td><td align='right'>";
tableHTML += "<table><tr align='right'><td><select name='policyVlan' style='width:120px;' size='5' onclick='"+this.name+".onclickSelect(this)' >";
var acllist = vlancfg["acl"];
for (var key in acllist) {
var val = key+","+acllist[key];
tableHTML += "<option value='"+val+"'>"+val+"</option>";
}
tableHTML += "</select></td></tr>";
tableHTML += "<tr align='right'><td><div id='area7a'><input type=\"button\" name=\"addvlanbtn7\" value=\"New\" class=\"button\" onclick=\""+this.name+".addVlan7()\" >&nbsp;";
tableHTML += "<input type=\"button\" name=\"editvlanbtn7\" value=\"Edit\" class=\"button\" onclick=\""+this.name+".addVlan7(3)\" style='display:none'>&nbsp;";
tableHTML += "<input type=\"button\" name=\"rmvvlanbtn7\" value=\"Remove\" class=\"button\" onclick=\""+this.name+".rmvVlan7()\" style='display:none'></div><div id='area7b'></td></tr></table></td></tr>";
}
tableHTML += "</table>";
var det=document.getElementById('getvlan1');
det.innerHTML =tableHTML;
var vm = document.getElementsByName("vlantype");
vm[vlantype].checked=true;
this.changeVlanType();
var tableHTML = "<table><tr><td><select class=vlanselect name='xsecvidtrk' onClick = ''>";
tableHTML += "<OPTION value= \"\"> </OPTION>";
for(var k=0;k < vlist.length;k++) {
tableHTML += "<OPTION value= \""+vlist[k]+"\"";
if (parseInt(vlist[k])==this.xsecvid)
tableHTML += " SELECTED ";
tableHTML += ">"+vlist[k]+"</OPTION>";
}
tableHTML +="</select></td></tr></table>";
var det=document.getElementById('xsecvlantrksel');
det.innerHTML =tableHTML;
var det=document.getElementById('xsecform');
this.makeEditableVlanFields1();
det.reset();
WebUtil.show("xsecopts", false);
WebUtil.show("xsecoptstrunk", true);
if(document.getElementsByName('nativeVLAN')[0]){
WebUtil.autoComplete('nativeVLAN',vlist,'allowSingle','');
}
if(document.getElementsByName('exceptVLANText')[0]){
WebUtil.autoComplete('exceptVLANText',vlist,'allowMultiple','singlestrAllowOnly');
}
if(document.getElementsByName('allowVLANs1')[0]){
WebUtil.autoComplete('allowVLANs1',vlist,'allowMultiple','singlestrAllowOnly');
}
if(document.getElementsByName('disallowVLANs1')[0]){
WebUtil.autoComplete('disallowVLANs1',vlist,'allowMultiple','singlestrAllowOnly');
}
}
this.vlans = "";
}
this.makeEditableVlanFields1 = function()
{
if(document.getElementsByName('vlans1')[0].checked)
{
document.getElementsByName("exceptVLANText")[0].disabled=false;
document.getElementsByName('allowVLANs1')[0].disabled = true;
document.getElementsByName('disallowVLANs1')[0].disabled = true;
}
else if(document.getElementsByName('vlans1')[1].checked)
{
document.getElementsByName("exceptVLANText")[0].disabled=true;
document.getElementsByName('allowVLANs1')[0].disabled = false;
document.getElementsByName('disallowVLANs1')[0].disabled = true;
}
else
{
document.getElementsByName("exceptVLANText")[0].disabled=true;
document.getElementsByName('allowVLANs1')[0].disabled = true;
document.getElementsByName('disallowVLANs1')[0].disabled = false;
}
}
this.addVlan1 = function()
{
var vlist =document.getElementsByName('selectvlans1')[0];
for (var i=0; i<vlist.options.length; i++) {
if (vlist.options[i].selected) {
var vlan = vlist.options[i].value;
document.getElementsByName('vlantext1')[0].value = vlan;
}
}
}
this.addXsecVlan = function()
{
var vlist =document.getElementsByName('selectxsecvlans')[0];
var alist =document.getElementsByName('allowedxsecvlans')[0];
for (var i=0; i<vlist.options.length; i++) {
var found= false;
if (vlist.options[i].selected) {
var vlan = vlist.options[i].value;
for(j= 0; j < alist.options.length; j++) {
if(alist.options[j].value == vlan) {
found= true;
break;
}
}
if(!found) {
var o= alist.options[alist.options.length]= new Option();
o.value= vlan;
o.text= vlan;
}
}
}
WebUtil.show("getxsecvlan", true);
}
this.remXsecVlan = function()
{
var newlist= new Array();
var j= 0;
var alist =document.getElementsByName('allowedxsecvlans')[0];
for (var i=0; i<alist.options.length; i++) {
if (!alist.options[i].selected) {
newlist[j]= alist.options[i].value;
j++;
}
}
for (var i=0; i<newlist.length; i++) {
alist.options[i].value= newlist[i];
alist.options[i].text= newlist[i];
alist.options[i].selected= false;
}
alist.options.length= newlist.length;
this.disableRmVLanBtn(true);
WebUtil.show("getxsecvlan", true);
}
this.storeCommands = function()
{
this.plist = this.prevselect;
var hasRemoveP=false;
var hasCommand=false;
this.viewcommandlist=new Array();
var cmdstruct = this.buildCommandStruct( true );
if (cmdstruct==null)
return;
var ptlist=cmdstruct[0].split(",");
var commands=cmdstruct[1];
var removepolicy = cmdstruct[2];
if(removepolicy!=null && removepolicy.length>0)
{
hasRemoveP=true;
}
if(commands!=null && commands.length>0)
{
hasCommand=true;
}
var portcommand = new Array();
if (hasRemoveP || hasCommand)
{
for(var i = 0; i < ptlist.length ;i++)
{
if (ptlist[i].match(new RegExp("[f|g]([0-9//]*)","ig")))
sport=RegExp.$1
else
sport=ptlist[i];
var matched = this.get_smp(this.plist[i]);
var sltype = matched[0], module = matched[1], portnum = matched[2];
var ptype = ""
if(this.model =="Aruba5000"
|| this.model == "Aruba6000"
|| this.model == "Aruba2400"
|| this.model == "Aruba2424"
|| this.model == "Aruba2450"
|| this.model == "Aruba24E"
)
{
if (this.cardtypes[sltype]=="M3mk1") {
ptype = "g";
portcommand[portcommand.length] ="interface gigabitethernet "+sport;
}
else if(portnum =="24" || portnum =="25")
{
ptype = "g";
portcommand[portcommand.length] ="interface gigabitethernet "+sport;
}
else
{
if(this.gecard[parseInt(sltype)])
{
ptype = "g";
portcommand[portcommand.length] ="interface gigabitethernet "+sport;
}
else {
ptype = "f";
portcommand[portcommand.length] ="interface fastethernet "+sport;
}
}
}else if(this.model =="Aruba200") {
var _eth_type = (portnum == "0" ? "fastethernet " : "gigabitethernet ");
portcommand.push("interface "+_eth_type+sport);
}
else if(this.build_type == "cabernet" || this.model == "Aruba620") {
var _eth_type = (portnum == "8" ? "gigabitethernet " : "fastethernet ");
portcommand.push("interface "+_eth_type+sport);
}
else if(WebUtil.in_array(this.build_type, "nebbiolo, grenache, porfidio, grozdova, grappa, ouzo, palinka, amarula")) {
portcommand[portcommand.length] ="interface gigabitethernet "+sport;
}
}
for(var s=0;s<portcommand.length;s++)
{
this.viewcommandlist[this.viewcommandlist.length] = portcommand[s];
for(var f=0;f<commands.length;f++)
{
this.viewcommandlist[this.viewcommandlist.length]=commands[f];
}
if(removepolicy!=null && removepolicy[s]!=null && removepolicy[s]!="") {
for(var k =0;k<removepolicy.length;k++)
this.viewcommandlist[this.viewcommandlist.length]=removepolicy[k];
}
this.viewcommandlist[this.viewcommandlist.length]="$";
}
}
}
this.submitConfigurationChanges = function ()
{
if(this.prevselect.length==0) {
var res = "No Ports Selected. Select one or more ports";
var clr = "red";
this.getResult(res,clr);
return;
}
var res = "The configuration changes may take a while... Please wait";
var clr = "blue";
this.getResult(res,clr);
document.body.style.cursor = "wait";
window.setTimeout(this.name+".submitConfigurationChangesWrap()",1000);
}
this.get_smp = function(input) {
var matched = [], sltype = 0, module = 0, portnum = 0;
if(WebUtil.in_array(this.build_type, "porfidio, grozdova, grappa, ouzo, palinka, amarula")) {
matched = input.match(/(.*)\/(.*)\/(.*)/);
if(matched[1]) sltype  = matched[1];
if(matched[2]) module  = matched[2];
if(matched[3]) portnum = matched[3];
} else {
matched = input.match(/(.*)\/(.*)/);
if(matched[1]) sltype  = matched[1];
if(matched[2]) portnum = matched[2];
}
return [sltype, module, portnum];
}
this.buildCommandStruct=function( viewFlag )
{
this.eflag = false;
var commands = new Array ();
var inacl = "";
var outacl= "";
var sessionacl = "";
var xcommands= new Array();
var adminstate = "Enabled";
var pspeed = "";
var pduplexity = "";
var speedmode = "";
var pmode = "access";
var pmonitored = "";
var portMaxMacCount = "";
var portSecLevel = "";
var portSecShutdownInterval= "";
var sptree = true;
var sppf = false;
var spbpdu = false;
var spcost = 19;
var spprio = 128;
var trusted = false;
var poe = null;
var cpoe = false;
var mux = false;
var xsecmac= "";
var xsecmtu= "";
var xseckey= "";
var xsecalist= new Array();
var vlanliststr="";
var allowvlanstr="";
var disallowvlanstr="";
var allowall=false;
var qinq = false;
var isDolcetto=(this.model=="Aruba3200" || this.model=="Aruba3400"|| this.model=="Aruba3600");
var isNobbido=(this.model=="Aruba6000");
if(document.getElementsByName('adminstate1')[0].checked)
adminstate = "Enabled";
else
adminstate = "Disabled";
poecb = document.getElementsByName('poe1')[0];
if (poecb)
{
poe = poecb.checked ? true : false;
}
spcost = document.getElementsByName('spcost')[0].value;
spprio = document.getElementsByName('spprio')[0].value;
sppttopt = document.getElementById('spptpt');
if(document.getElementsByName('trusted1')[0].checked)
trusted = true;
else
trusted = false;
if (document.getElementsByName('pspeed1')[0])
{
pspeed = document.getElementsByName('pspeed1')[0].value;
}
if (document.getElementsByName('pduplexity1')[0])
{
pduplexity = document.getElementsByName('pduplexity1')[0].value;
}
if (document.getElementsByName('speedM1')[0])
{
speedmode = document.getElementsByName('speedM1')[0].value;
}
if (document.getElementsByName('pmonitored1')[0] && !document.getElementsByName('pmonitored1')[0].disabled)
{
pmonitored = document.getElementsByName('pmonitored1')[0].value;
}
if (document.getElementById('txtPortMaxMacCount'))
{
portMaxMacCount = document.getElementById('txtPortMaxMacCount').value;
}
if (document.getElementById('port-security'))
{
portSecLevel = document.getElementById('port-security').value;
}
if (document.getElementById('txtShutdownInterval'))
{
portSecShutdownInterval = document.getElementById('txtShutdownInterval').value;
}
if(document.getElementsByName('spon')[0].checked)
sptree = true;
else
sptree = false;
if(document.getElementsByName('muxport')[0].checked)
mux = true;
else
mux = false;
if(document.getElementsByName('sppf')[0].checked)
sppf = true;
else
sppf = false;
if(document.getElementsByName('spbpdu')[0].checked)
spbpdu = true;
else
spbpdu = false;
var vlans = "";
var vlans1 = "";
var nativevlan="";
var allowvlans=new Array();
var disallowvlans=new Array();
if(document.getElementsByName('pmode1')[0].checked)
{
pmode = "access";
if(document.getElementsByName('vlantext1')[0].value != "")
{
vlanliststr = document.getElementsByName('vlantext1')[0].value;
vlans = vlanliststr.split(",");
} else {
vlans=null;
}
}
else
{
pmode = "trunk";
if(document.getElementsByName('nativeVLAN')[0].value != "")
{
nativevlan = document.getElementsByName('nativeVLAN')[0].value;
}
if(document.getElementsByName('vlans1')[0].checked)
allowall=true;
else if(document.getElementsByName('vlans1')[1].checked)
{
allowvlanstr = document.getElementsByName('allowVLANs1')[0].value;
allowvlanstr = JsspCore.trim(allowvlanstr);
if (allowvlanstr!=null)
allowvlans = allowvlanstr.split(",");
else
allowvlanstr="";
}
else
{
disallowvlanstr = document.getElementsByName('disallowVLANs1')[0].value;
disallowvlanstr = JsspCore.trim(disallowvlanstr);
if (disallowvlanstr!=null)
disallowvlans = disallowvlanstr.split(",");
else
disallowvlanstr="";
}
}
if(pmode== "access") {
var delxsec= document.getElementsByName("delxsec")[0];
xsecmac= document.getElementsByName("xsecmac")[0].value;
var xsecvid= document.getElementsByName("xsecvid")[0].value;
var xseckeyctrl= document.getElementsByName("xseckey")[0];
xseckey= xseckeyctrl.value;
xsecmtu= document.getElementsByName("xsecmtu")[0].value;
var xsecvlans= document.getElementsByName("allowedxsecvlans")[0];
var xsecalist= new Array();
for(var i= 0; i < xsecvlans.options.length; i++) {
xsecalist[i] = JsspCore.trim(xsecvlans.options[i].value);
}
if (xsecvid != this.xsecvid) {
if("" != xsecvid) {
if(!isFinite(parseInt(xsecvid))) {
alert("Invalid value for xSec VLAN Id");
this.getResult("","blue");
xsecvid.select();
document.body.style.cursor = "auto";
return;
}
xcommands[xcommands.length] = "xsec vlan "+xsecvid;
} else {
commands[xcommands.length] = "no xsec";
}
}
if(( (JsspCore.trim(xsecmac) != JsspCore.trim(this.xsecmac)) || (JsspCore.trim(xseckey) != JsspCore.trim(this.xseckey)) || xsecmtu != this.xsecmtu ||
xsecalist.toString() != this.xsecalist.toString() ||
(delxsec!=null && delxsec.checked)) && xsecmac != "") {
if(delxsec!=null && delxsec.checked) {
xcommands[xcommands.length]= "no xsec point-to-point \""+xsecmac+"\"";
xcommands[xcommands.length]= "no xsec";
}
else {
if("" == xseckey) {
alert("xSec Key is required for xSec Point-to-Point configuration");
return;
}
if (WebUtil.checkInvalidPasswd(xseckeyctrl)) {
return;
}
if(xseckey.length != 16) {
alert("Invalid value for xSec key. Length should be 16 bytes");
return;
}
var xsecskip=true;
if(xsecmac != this.xsecmac || xseckey!=this.xseckey ) {
xsecskip=false;
}
if(-1 != xseckey.indexOf("?")) {
alert("Error: Reserved character ? in xSec key");
this.getResult("","blue");
document.body.style.cursor = "auto";
return;
}
if( viewFlag ) {
var tempKey = '';
for( keyIndex = 0; keyIndex < xseckey.length; keyIndex++ )
tempKey += '*';
xseckey = tempKey;
} else
xseckey= WebUtil.fixpasswdCMD(xseckey);
if("" == xsecalist.toString()) {
alert("xSec allowed VLANs are required for xSec Point-to-Point configuration");
this.getResult("","blue");
document.body.style.cursor = "auto";
return;
}
var macaddr = WebUtil.sgmlEntityEncode(xsecmac);
macaddr =  WebUtil.sgmlEntityEncodeII(macaddr);
if (!xsecskip)
xcommands[xcommands.length]= "xsec point-to-point \""+xsecmac+"\" \""+xseckey+"\" allowed vlan \""+xsecalist+"\"";
if("" != xsecmtu && !isFinite(parseInt(xsecmtu))) {
alert("Invalid value for xSec MTU");
this.getResult("","blue");
document.body.style.cursor = "auto";
return;
}
xcommands[xcommands.length-1] += " " + xsecmtu;
}
}
else if(xsecmac == "" && delxsec!=null && delxsec.checked) {
alert("Please enter MAC Address to delete xSec tunnel");
this.getResult("","blue");
document.body.style.cursor = "auto";
return;
}
}
else {
var xsecvid= document.getElementsByName("xsecvidtrk")[0].value;
if (xsecvid != this.xsecvid) {
if("" != xsecvid) {
if(!isFinite(parseInt(xsecvid))) {
alert("Invalid value for xSec VLAN Id");
this.getResult("","blue");
xsecvid.select();
document.body.style.cursor = "auto";
return;
}
xcommands[xcommands.length] = "xsec vlan "+xsecvid;
} else {
xcommands[xcommands.length] = "no xsec";
}
}
var xsecmac= document.getElementsByName("xsecmactr")[0].value;
var delxsec= document.getElementsByName("delxsectr")[0];
if(xsecmac != this.xsecmac && "" != xsecmac) {
if(delxsec!=null && delxsec.checked) {
commands[commands.length]= "no xsec point-to-point "+xsecmac;
commands[commands.length]= "no xsec";
}
}
}
if(adminstate != this.adminstate)
{
if(adminstate == "Enabled")
commands[commands.length] = "no shutdown" ;
else
commands[commands.length] = "shutdown" ;
}
if (poe != null && poe != this.poe)
{
if(poe && !isDolcetto && !isNobbido)
commands[commands.length] = "poe" ;
if(!poe && !isDolcetto && !isNobbido )
{
commands[commands.length] = "no poe" ;
}
}
if(trusted != this.trusted)
{
if(trusted)
commands[commands.length] = "trusted" ;
else
commands[commands.length] = "no trusted" ;
}
if (speedmode != this.speedmode)
{
commands[commands.length] = "speed-mode " + speedmode;
}
if (pspeed != this.pspeed)
{
commands[commands.length] = "speed " + pspeed;
}
if (pduplexity != this.pduplexity)
{
commands[commands.length] = "duplex " + pduplexity;
}
if (pmonitored != this.pmonitored)
{
if (this.pmonitored != '')
{
commands[commands.length] = "no port monitor " + this.selporttype + " " + this.pmonitored;
}
if (pmonitored != '')
{
commands[commands.length] = "port monitor " + this.selporttype + " " + pmonitored;
}
}
if ((portMaxMacCount != this.portMaxMacCount)||(portSecLevel!==this.portSecLevel)||(portSecShutdownInterval!==this.portSecShutdownInterval)) {
if (portMaxMacCount) {
if (portMaxMacCount < 1 || portMaxMacCount > 16384 || isNaN(portMaxMacCount)) {
this.getResult("Invalid maximum number of mac addresses, Range (1-16384)", "red");
this.eflag = true;
if(this.emsg.length == 0) {
this.emsg = "Invalid maximum number of mac addresses, Range (1-16384)";
}
} else if(portSecLevel == "shutdown" && (portSecShutdownInterval < 1 || portSecShutdownInterval > 65535 || isNaN(portSecShutdownInterval))){
this.getResult("Please provide valid value for interval i.e. Time in seconds. Supported range (1-65535)", "red");
this.eflag = true;
if(this.emsg.length == 0) {
this.emsg = "Please provide valid value for interval i.e. Time in seconds. Supported range (1-65535)";
}
}
else {
var secCmd = " switchport port-security maximum " + portMaxMacCount;
secCmd += " level "+portSecLevel;
if(portSecLevel == "shutdown" && portSecShutdownInterval !==this.portSecShutdownInterval){
secCmd += " interval "+portSecShutdownInterval;
}
commands[commands.length] = secCmd;
}
} else if((portMaxMacCount != this.portMaxMacCount)&& portMaxMacCount ==""){
commands[commands.length] = " no switchport port-security maximum";
}
}
if (sptree)
{
if (sptree != this.sptree)
commands[commands.length] = "spanning-tree";
if (spcost != this.spcost) {
if(spcost < 1 || spcost > 65535 || isNaN(spcost)) {
this.getResult("Invalid Spanning Tree Port Cost, Range (1-65535)", "red");
this.eflag = true;
if(this.emsg.length == 0)
this.emsg = "Invalid Spanning Tree Port Cost, Range (1-65535)";
} else {
commands[commands.length] = "spanning-tree cost " + spcost;
}
}
if (spprio != this.spprio) {
if(spprio < 0 || spprio > 255 || isNaN(spprio)) {
this.getResult("Invalid Spanning Tree Port Priority, Range (0-255)", "red");
this.eflag = true;
if(this.emsg.length == 0)
this.emsg = "Invalid Spanning Tree Port Priority, Range (0-255)";
} else {
commands[commands.length] = "spanning-tree port-priority " + spprio;
}
}
if(sppttopt.checked != this.sppointtopoint) {
if(sppttopt.checked){
commands[commands.length] = "spanning-tree point-to-point";
}else {
commands[commands.length] = "no spanning-tree point-to-point";
}
}
if (sppf != this.sppf) {
if (sppf)
{
commands[commands.length] = "spanning-tree portfast";
}
else
{
commands[commands.length] = "no spanning-tree portfast";
}
}
if (spbpdu != this.spbpdu) {
if (spbpdu) {
commands[commands.length] = "spanning-tree bpduguard";
} else {
commands[commands.length] = "no spanning-tree bpduguard";
}
}
}
else
{
if (sptree != this.sptree)
commands[commands.length] = "no spanning-tree";
}
if((this.model != "Aruba800" && this.model != "Aruba200")&&(WebUtil.isLicenseKeyInstalled(WebUtil.WLAN_SW))) {
var lacpGrpId = document.getElementById("lacpgroupID").value;
var lacpMode = document.getElementById("lacpmode").value;
var lacpPriority = document.getElementById("lacpprio").value;
var lacpTimeout = document.getElementById("lacptimeout").value;
if(!(this.lacpGrpId == "" && this.lacpGrpId == lacpGrpId)) {
if(this.lacpGrpId != lacpGrpId || this.lacpMode != lacpMode) {
if(lacpGrpId != "")
commands[commands.length] = "lacp group " + lacpGrpId + " mode " + lacpMode;
else
commands[commands.length] = "no lacp group";
}
}
if(this.lacpPriority != lacpPriority) {
if(lacpPriority < 0 || lacpPriority > 65535 || isNaN(lacpPriority)) {
this.getResult("Invalid LACP port priority, Range (0-65535)", "red");
this.eflag = true;
if(this.emsg.length == 0)
this.emsg = "Invalid LACP port priority, Range (0-65535)";
} else if(lacpPriority == "") {
commands[commands.length] = "no lacp port-priority";
} else {
commands[commands.length] = "lacp port-priority " + lacpPriority;
}
}
if(this.lacpTimeout != lacpTimeout) {
if(lacpTimeout != "")
commands[commands.length] = "lacp timeout " + lacpTimeout;
else
commands[commands.length] = "no lacp timeout";
}
}
if(document.getElementById("jumbomtu")){
var jumboMtuValue = document.getElementById("jumbomtu").checked;
var oval = (this.jumboMtuValue == "checked")?true:false;
if(oval != jumboMtuValue)
{
if(oval == true && jumboMtuValue == false){
commands[commands.length] = "no jumbo";
}
else
commands[commands.length] = "jumbo";
}
}
if(document.getElementById("lldp_transmit")){
var lldp_transmit = document.getElementById("lldp_transmit").checked;
var oval = (this.lldp_transmit == "checked")?true:false;
if(oval != lldp_transmit)
{
if(oval == true && lldp_transmit == false){
commands[commands.length] = "no lldp transmit";
}
else
commands[commands.length] = "lldp transmit";
}
}
if(document.getElementById("lldp_receive")){
var lldp_receive = document.getElementById("lldp_receive").checked;
var oval = (this.lldp_receive == "checked")?true:false;
if(oval != lldp_receive)
{
if(oval == true && lldp_receive == false){
commands[commands.length] = "no lldp receive";
}
else
commands[commands.length] = "lldp receive";
}
}
if(document.getElementById("lldp_med")){
var lldp_med = document.getElementById("lldp_med").checked;
var oval = (this.lldp_med == "checked")?true:false;
if(oval != lldp_med)
{
if(oval == true && lldp_med == false){
commands[commands.length] = "no lldp med";
}
else
commands[commands.length] = "lldp med";
}
}
if(document.getElementById("lldp_interval")){
var lldp_interval = document.getElementById("lldp_interval").value;
if(this.lldp_interval != lldp_interval)
{
if(lldp_interval < 1 || lldp_interval > 3600 || isNaN(lldp_interval)) {
this.getResult("Invalid transmit interval, Range (1-3600)", "red");
this.eflag = true;
if(this.emsg.length == 0)
this.emsg = "Invalid transmit interval, Range (1-3600)";
} else {
commands[commands.length] = "lldp transmit-interval "+lldp_interval;
}
}
}
if(document.getElementById("lldp_hold")){
var lldp_hold = document.getElementById("lldp_hold").value;
if(this.lldp_hold != lldp_hold)
{
if(lldp_hold < 1 || lldp_hold > 100 || isNaN(lldp_hold)) {
this.getResult("Invalid transmit-hold, Range (1-100)", "red");
this.eflag = true;
if(this.emsg.length == 0)
this.emsg = "Invalid transmit-hold, Range (1-100)";
} else {
commands[commands.length] = "lldp transmit-hold "+lldp_hold;
}
}
}
if(document.getElementById("lldp_fast_interval")){
var lldp_fast_interval = document.getElementById("lldp_fast_interval").value;
if(this.lldp_fast_interval != lldp_fast_interval)
{
if(lldp_fast_interval < 1 || lldp_fast_interval > 3600 || isNaN(lldp_fast_interval)) {
this.getResult("Invalid fast-transmit-interval, Range (1-3600)", "red");
this.eflag = true;
if(this.emsg.length == 0)
this.emsg = "Invalid fast-transmit-interval, Range (1-3600)";
} else {
commands[commands.length] = "lldp fast-transmit-interval "+lldp_fast_interval;
}
}
}
if(document.getElementById("lldp_count")){
var lldp_count = document.getElementById("lldp_count").value;
if(this.lldp_count != lldp_count)
{
if(lldp_count < 1 || lldp_count > 8 || isNaN(lldp_count)) {
this.getResult("Invalid fast-transmit-counter, Range (1-8)", "red");
this.eflag = true;
if(this.emsg.length == 0)
this.emsg = "Invalid fast-transmit-counter, Range (1-8)";
} else {
commands[commands.length] = "lldp fast-transmit-counter "+lldp_count;
}
}
}
if(pmode == "access")
{
if(pmode != this.pmode)
commands[commands.length] = "switchport mode access" ;
if (JsspCore.trim(vlanliststr) != JsspCore.trim(this.vlanliststr)) {
if(vlans != null)
{
if(vlans.length > 1)
{
var clrs = "red";
this.getResult("You cannot enter more than one vlan when the port is an Access port ",clrs);
this.eflag = true;
if(this.emsg.length == 0)
this.emsg = "You cannot enter more than one vlan when the port is an Access port";
document.body.style.cursor = "auto";
return;
}
var flag=false;
for(var d=0;d<vlist.length;d++)
{
var vln = JsspCore.trim(vlist[d])
var vln1 = JsspCore.trim(vlans[0])
if(vln == vln1)
{
flag = true;
}
}
if(!flag)
{
alert("VLAN "+vlans[0]+" does not exist.Configuration will take effect only after the VLAN is created");
}
for(var k=0;k<vlans.length;k++) {
commands[commands.length] = "switchport access vlan "+vlans[k];
}
} else {
commands[commands.length] = "no switchport access vlan";
}
}
var vlan = document.getElementsByName('vlantext1')[0].value;
if (vlan!="") {
var vlancfg = this.getVlanConfig(vlan);
var utv = document.getElementsByName("tvlan")[0];
var acl = document.getElementsByName("vlansessaclselect")[0];
if (vlancfg["untrusted"]&& utv.checked) {
for (var key in vlancfg["trusted"]) {
var inRange = (this.inRange(vlan, key));
if(inRange){
commands[commands.length] = "trusted vlan \""+key+"\"";
}else{
commands[commands.length] = "trusted vlan \""+key+","+vlan+"\"";
}
}
} else if (!vlancfg["untrusted"] && !utv.checked){
commands[commands.length] = "no trusted vlan "+vlan;
}
if (vlancfg["acl"] ) {
if (vlancfg["acl"]!=acl.value) {
if (acl.value=="") {
commands[commands.length] = "no ip access-group "+vlancfg["acl"]+" session vlan "+vlan;
} else {
commands[commands.length] = "ip access-group \""+acl.value+"\" session vlan "+vlan;
}
}
} else {
if (acl.value!="") {
commands[commands.length] = "ip access-group \""+acl.value+"\" session vlan "+vlan;
}
}
} else {
vlan = this.vlanliststr;
var vlancfg = this.getVlanConfig(vlan);
if (vlan && vlancfg["untrusted"]) {
commands[commands.length] = "trusted vlan "+vlan;
}
if (vlancfg["acl"]) {
commands[commands.length] = "no ip access-group \""+vlancfg["acl"]+"\" session vlan "+vlan;
}
}
if (mux != this.mux)
{
if (mux)
commands[commands.length] = "tunneled-node-port";
else
commands[commands.length] = "no tunneled-node-port";
}
}
else
{
if(pmode != this.pmode)
commands[commands.length] = "switchport mode trunk" ;
if (mux != this.mux)
{
if (mux)
commands[commands.length] = "tunneled-node-port";
else
commands[commands.length] = "no tunneled-node-port";
}
if (nativevlan != this.vlanliststr)
{
if(nativevlan != "")
{
nativevlan = nativevlan.split(",");
if(nativevlan.length > 1)
{
var clrs = "red";
this.getResult("You cannot enter more than one vlan ",clrs);
this.eflag = true;
if(this.emsg.length == 0)
this.emsg = "You cannot enter more than one vlan";
document.body.style.cursor = "auto";
return;
}
var flag=false;
for(var d=0;d<vlist.length;d++)
{
var vln = JsspCore.trim(vlist[d])
var vln1 = JsspCore.trim(nativevlan[0])
if(vln == vln1)
{
flag = true;
}
}
if(!flag)
{
alert("VLAN "+nativevlan[0]+" does not exist.Configuration will take effect only after the VLAN is created");
}
for(var k=0;k<nativevlan.length;k++)
commands[commands.length] = "switchport trunk native vlan "+nativevlan[k];
}
else
commands[commands.length] = "no switchport trunk native vlan";
}
if(allowall)
{
var eVlan=document.getElementsByName("exceptVLANText")[0].value;
var exceptVlanChanged=false;
if(eVlan!=null  && eVlan!=this.disallowvlanstr)
{
exceptVlanChanged=true;
}
if( (allowall != this.allowall) || exceptVlanChanged )
{
if(eVlan != null && eVlan!="")
{
commands[commands.length] = "switchport trunk allowed vlan except "+eVlan;
}
else
{
commands[commands.length] = "switchport trunk allowed vlan all ";
}
}
}
else
{
if (allowvlanstr != this.allowvlanstr)
{
var nonexistentvlans = new Array();
if(allowvlans.length>0 && allowvlans[0]!="")
{
var vlns ="";
for(var k=0;k<allowvlans.length;k++)
{
for(var k2=0; k2 < allowvlans.length;k2++)
{
if(k2 != k)
{
if(allowvlans[k2] == allowvlans[k])
{
var clrs = "red";
this.getResult("You cannot enter duplicate Vlans ",clrs);
this.eflag = true;
if(this.emsg.length == 0)
this.emsg = "You cannot enter duplicate Vlans";
document.body.style.cursor = "auto";
return;
}
}
}
var flag=false;
var vln2="";
for(var d=0;d<vlist.length;d++)
{
var vln = JsspCore.trim(vlist[d])
vln2 = JsspCore.trim(allowvlans[k])
if(vln2 == vln)
{
flag = true;
}
}
if(!flag)
{
nonexistentvlans[nonexistentvlans.length] = this.vlans[k];
}
vlns +=vln2+",";
}
if(nonexistentvlans.length > 0)
alert("VLAN(s) "+nonexistentvlans+" do not exist. Configuration will take effect only after the VLAN(s) is created");
vlns =vlns.substring(0,vlns.length-1);
commands[commands.length] = "switchport trunk allowed vlan "+vlns;
}
}
if (disallowvlanstr != this.disallowvlanstr)
{
if(disallowvlanstr != "")
{
var vlns1 ="";
var nonexistentvlans1 = new Array();
for(var k1=0;k1<disallowvlans.length;k1++)
{
for(var k2=0; k2 < disallowvlans.length;k2++)
{
if(k2 != k1)
{
if(disallowvlans[k2] == disallowvlans[k1])
{
var clrs = "red";
this.getResult("You cannot enter duplicate Vlans ",clrs);
this.eflag = true;
if(this.emsg.length == 0)
this.emsg = "You cannot enter duplicate Vlans ";
document.body.style.cursor = "auto";
return;
}
}
}
var flag=false;
var vln1="";
for(var d=0;d<vlist.length;d++)
{
var vln = JsspCore.trim(vlist[d])
vln1 = JsspCore.trim(disallowvlans[k1])
if(vln1 == vln)
{
flag = true;
}
}
if(!flag)
{
nonexistentvlans1[nonexistentvlans1.length] = vlans1[k1];
}
vlns1 +=vln1+",";
}
if(nonexistentvlans1.length > 0)
alert("VLAN(s) "+nonexistentvlans1+" do not exist. Configuration will take effect only after the VLAN(s) is created");
vlns1 =vlns1.substring(0,vlns1.length-1);
commands[commands.length] = "switchport trunk allowed vlan remove "+vlns1;
}
}
}
var vm0 = document.getElementsByName('vlantype');
var vm1 = document.getElementsByName('untrustedVlan')[0];
var vm2 = document.getElementsByName('policyVlan')[0];
var vlancfg = this.getVlanConfig();
if (vm0[0].checked) {
var vm1 = document.getElementsByName('uvlantb')[0];
var val = vm1.value;
if (val == "") {
val=document.getElementsByName('uvlansel')[0].value;
} else {
if (!this.checkVlanStr(val)) {
alert("Invalid VLAN ID or Range");
vm1.select();
return;
}
}
if (val !=  this.convertvlanstr(vlancfg["untrusted"])) {
commands[commands.length] = "no trusted vlan "+val;
}
}
if (vm0[1].checked) {
var vm1 = document.getElementsByName('tvlantb')[0];
var val = vm1.value;
if (val == "") {
val=document.getElementsByName('tvlansel')[0].value;
} else {
if (!this.checkVlanStr(val)) {
alert("Invalid VLAN ID or Range");
vm1.select();
return;
}
}
if (val !=  this.convertvlanstr(vlancfg["trusted"])) {
commands[commands.length] = "trusted vlan "+val;
}
}
if(vm2!=null)
{
var acl = vlancfg["acl"];
var aclregexp = new RegExp("^([0-9]+),(.*)");
for (var i=0; i<vm2.options.length; i++) {
var aclarray = vm2.options[i].value.match(aclregexp);
if (aclarray) {
if (!acl || !acl[aclarray[1]] || acl[aclarray[1]]!=aclarray[2])
commands[commands.length] = "ip access-group \""+aclarray[2]+"\" session vlan "+aclarray[1];
}
}
if (acl) {
for (var key in acl) {
var found = false;
for (var i=0; i<vm2.options.length; i++) {
var aclarray = vm2.options[i].value.match(aclregexp);
if (aclarray) {
if (aclarray[1] == key) {
found=true;
break;
}
}
}
if (!found) {
commands[commands.length] = "no ip access-group \""+acl[key]+"\" session vlan "+key;
}
}
}
}
}
var removepolicy = false;
var inAclSelectlist =document.getElementsByName('inAclSelect')[0];
var outAclSelectList = document.getElementsByName('outAclSelect')[0];
if ((JsspCore.trim(this.agroupIn)!= JsspCore.trim(inAclSelectlist.value))&&(inAclSelectlist.value != null)){
if (inAclSelectlist.selectedIndex != 0){
commands[commands.length] =  "ip access-group  \"" + inAclSelectlist.value + "\" in";
}else{
removepolicy = true;
}
}
if ((JsspCore.trim(this.agroupOut)!= JsspCore.trim(outAclSelectList.value))&&(outAclSelectList.value != null)){
if (outAclSelectList.selectedIndex != 0){
commands[commands.length] =  "ip access-group \"" + outAclSelectList.value + "\" out";
}else{
removepolicy = true;
}
}
var sesslist =document.getElementsByName('sessionaclselect')[0];
if (sesslist.selectedIndex==0)
{
removepolicy=true;
} else {
if (JsspCore.trim(this.sessagroup)!=sesslist.options[sesslist.selectedIndex].value)
commands[commands.length] = "ip access-group \""+ sesslist.options[sesslist.selectedIndex].value + "\" session";
}
WebUtil.sortOptions(sesslist);
for(var i= 0; i < xcommands.length; i++)
commands[commands.length] = xcommands[i];
var ptlist='';
for(var i = 0; i < this.plist.length ;i++)
{
var matched = this.get_smp(this.plist[i]);
var sltype = matched[0], module = matched[1], portnum = matched[2];
var ptype = ""
if(this.model == "Aruba5000"
|| this.model == "Aruba6000"
|| this.build_type == "syrah") {
if (this.cardtypes[sltype]=="M3mk1") {
ptype = "g";
} else if(portnum =="24" || portnum =="25") {
ptype = "g";
} else {
ptype = (this.gecard[parseInt(sltype)]) ? "g" : "f";
}
}
else if(this.model =="Aruba200") {
ptype = ((portnum == "0") ? "f" : "g");
}
else if(this.build_type == "cabernet" || this.model == "Aruba620") {
ptype = ((portnum == "8") ? "g" : "f");
}
else if(WebUtil.in_array(this.build_type, "nebbiolo, grenache, porfidio, grozdova, grappa, ouzo, palinka, amarula")) {
ptype = "g";
}
ptlist +=ptype+this.plist[i]+",";
}
ptlist = ptlist.substring(0,ptlist.length-1);
var portlist=ptlist.split(",");
var ncommandlist;
if(removepolicy)
{
ncommandlist=new Array();
var myDoc = WebUtil.execXml (WebUtil.execCommandContextXml + "?show private access-group");
var dataNode = null;
if (myDoc != null)
dataNode = WebUtil.getResult(myDoc);
if (WebUtil.isError (dataNode))
{
alert("Error accessing access group information: "+WebUtil.isError(dataNode));
return;
}
var aclentriesnum=dataNode.getElementsByTagName("r").length;
var aclentries=dataNode.childNodes[0];
var sport;
for(var s=0;s<portlist.length;s++)
{
if (portlist[s].match(new RegExp("[f|g]([0-9//]*)","ig")))
sport=RegExp.$1
else
sport=portlist[s];
var aclname='';
for(aclcheck=1;aclcheck<aclentriesnum;aclcheck++) {
if(sport==JsspCore.trim(aclentries.childNodes[aclcheck].childNodes[0].firstChild.nodeValue))
{
var aclNode = aclentries.childNodes[aclcheck].childNodes[6].firstChild;
if (aclNode != null) {
aclname = JsspCore.trim(aclNode.nodeValue);
}
}
}
if(removepolicy){
if((inAclSelectlist.value == "")&&((JsspCore.trim(this.agroupIn)!= JsspCore.trim(inAclSelectlist.value))))
ncommandlist[ncommandlist.length] = "no ip access-group \""+this.agroupIn+"\" in";
if((outAclSelectList.value == "")&&((JsspCore.trim(this.agroupOut)!= JsspCore.trim(outAclSelectList.value))))
ncommandlist[ncommandlist.length] = "no ip access-group \""+this.agroupOut+"\" out";
if((sesslist.value == "")&&((JsspCore.trim(this.sessagroup)!= JsspCore.trim(sesslist.value))))
ncommandlist[ncommandlist.length] = "no ip access-group \""+this.sessagroup+"\" session";
}
}
}
return new Array(ptlist, commands, ncommandlist);
}
this.submitConfigurationChangesWrap = function ()
{
this.plist = this.prevselect;
var commands = new Array ();
var value = "";
var result = document.getElementById('result');
var cmdresults='';
var errstr="";
var commandlist='';
var result ='';
var cmdstruct = this.buildCommandStruct( false );
var ptlist = cmdstruct[0];
var commands = cmdstruct[1];
var removepolicy = cmdstruct[2];
var portnum = this.selport;
portnum = (WebUtil.in_array(this.build_type, "porfidio, grozdova, grappa, ouzo, palinka, amarula")) ? "0/"+portnum : portnum;
if(this.eflag) {
document.body.style.cursor = "auto";
result.innerHTML = "<font color='red'>"+this.emsg+"</font>";
return;
} else {
result.innerHTML = "";
}
for(var k=0;k < commands.length;k++)
{
commandlist+=commands[k]+";";
var k1=k+1;
result+="Configuration Failed"+";";
}
commandlist=commandlist.substring(0,commandlist.length-1);
result=result.substring(0,result.length-1);
var command =ptlist+";"+commandlist+"?"+result;
var xDoc =    WebUtil.execXml (WebUtil.execMultipleCommandsXML+"?" +command);
var res=xDoc.childNodes[xDoc.childNodes.length-1];
if(res.childNodes.length==0) {
if (removepolicy!=null) {
var portlist=ptlist.split(",");
var dataNode = null;
var ncommands=new Array();
var err="";
for (var i=0; i<removepolicy.length; i++) {
if (removepolicy[i]!=null && removepolicy[i]!="") {
command = portlist[0]+";"+removepolicy[i]+"?"+"Configuration Failed;"
xDoc = WebUtil.execXml (WebUtil.execMultipleCommandsXML+"?" +command);
if (xDoc != null)
res=xDoc.childNodes[xDoc.childNodes.length-1];
if (res.childNodes.length!=0)
{
err += "Error clearing the firewall policy on port " + portlist[i].substring(1);
}
}
}
if (err!="") {
this.getResult(err,"red");
return;
}
}
this.getPortConfigScreen(this.selslot, portnum);
var res = "Configuration Changes Applied Successfully";
var clr = "blue";
this.getResult(res,clr);
}
else {
this.getPortConfigScreen(this.selslot, portnum);
var cmdresult='';
var clr = "red";
var results = new Array();
var resultsUnique = new Array();
for(e=0;e<res.childNodes.length;e++) {
results[results.length] = res.childNodes[e].childNodes[0].firstChild.nodeValue+":"+res.childNodes[e].childNodes[1].firstChild.nodeValue.replace("Interface(s)","Interface");
}
{
results.sort()
var maxlenToComapre = 68;
o:for(var i = 0, n = results.length; i < n; i++)
{
for(var x = 0, y = resultsUnique.length; x < y; x++)
if(resultsUnique[x].replace(new RegExp(/\W/gm),"").substring(0,maxlenToComapre) == results[i].replace(new RegExp(/\W/gm),"").substring(0,maxlenToComapre))
continue o;
resultsUnique[resultsUnique.length] = results[i];
}
}
this.getResult(resultsUnique.join("<p>"),clr);
}
document.body.style.cursor = "auto";
}
this.onCancel = function()
{
WebUtil.show("cfgscreen",false);
WebUtil.show("port-selection",true);
this.getConfigHTML();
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
this.startResultWindow = function()
{
var tableHTML="<b>Configuration Result</b><p>";
tableHTML+="<textarea  cols='55' rows='5' id='CommandsEdit' disabled>";
var result = document.getElementById('result');
result.innerHTML = tableHTML;
}
this.printResult = function(msg,color)
{
var vm=document.getElementById('CommandsEdit');
vm.innerHTML+="\n"+msg;
}
this.onOk = function()
{
var ok = document.getElementById('result');
ok.innerHTML = " ";
}
this.removeElement = function(elementnr,array)
{
for (var i=elementnr;i<array.length;i++) {
array[i] = array[i + 1];
}
array.length=array.length-1;
}
this.fromVlanConf = function(portlist)
{
var sport = "";
var sport1 = "";
for(var i=0;i<portlist.length;i++)
{
var cardnum = "";
var portnum = "";
sport=portlist[i];
if(sport.search("FE") != -1)
{
sport = sport.substr("FE".length,sport.length);
cardnum = sport.substr(0,sport.indexOf("/"));
portnum = sport.substr(sport.indexOf("/")+1,sport.length);
document.getElementsByName('button'+cardnum+portnum)[0].style.backgroundColor =  this.selPortColor;
sport1 = sport;
}
else if(sport.search("GE") != -1)
{
sport = sport.substr("GE".length,sport.length);
if(WebUtil.in_array(this.build_type, "porfidio, grozdova, grappa, ouzo, palinka, amarula")) {
var matched = this.get_smp(sport);
cardnum = matched[0], module = matched[1], portnum = matched[2];
} else {
cardnum = sport.substr(0,sport.indexOf("/"));
portnum = sport.substr(sport.indexOf("/")+1,sport.length);
}
document.getElementsByName('button'+cardnum+portnum)[0].style.backgroundColor =  this.selPortColor;
sport1 = sport;
}
else if(sport.search("XG") != -1)
{
sport = sport.substr("XG".length,sport.length);
var matched = this.get_smp(sport);
cardnum = matched[0], module = matched[1], portnum = matched[2];
document.getElementsByName('button'+cardnum+portnum)[0].style.backgroundColor =  this.selPortColor;
sport1 = sport;
}
if(sport1 != "")
{
var isThere = true;
for(var k=0;k < this.prevselect.length;k++)
{
if(this.prevselect[k] == sport1)
{
isThere = false;
this.removeElement(k,this.prevselect);
}
}
if(isThere)
{
this.prevselect[this.prevselect.length] = sport1;
}
}
}
}
this.ToggleCommands = function(srcElt) {
this.getResult("");
elt=document.getElementById('commands');
if(elt.style.display=='block')
{
elt.style.display='none';
srcElt.innerHTML='View Commands';
}
else
{
elt.style.display='block';
srcElt.innerHTML='Hide Commands';
var commands = "";
var tableHTML = "";
tableHTML += "<table>"
tableHTML += "<tr><td>";
this.storeCommands();
if(this.viewcommandlist && this.viewcommandlist.length>0 )
{
for (var n = 0; n < this.viewcommandlist.length; n++)
{
if(this.viewcommandlist[n].search("interface") != -1)
{
if(n == 0)
tableHTML += this.viewcommandlist[n] +"<br>"+"&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;";
else
tableHTML +="<p>"+ this.viewcommandlist[n] +"<br>"+"&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;";
}
else
{
if(this.viewcommandlist[n] != "$")
tableHTML += this.viewcommandlist[n] +"<br>"+"&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;";
if(this.viewcommandlist[n] == "$")
tableHTML +="!";
}
}
} else {
tableHTML += WebUtil.noChangeMsg + "<br>";
}
tableHTML += "</td></tr>";
tableHTML +="</table>";
elt.innerHTML = tableHTML;
}
}
this.getSelectedPorts = function()
{
return this.prevselect;
}
}
portselection = new portselection();
