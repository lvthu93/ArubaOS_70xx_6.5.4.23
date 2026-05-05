String.prototype.nospace = function()
{
return this.replace(/\ /gi,"");
}
function portmap()
{
this.plist = new Array();
this.vlans = "";
this.adminstate = "";
this.poe = "";
this.trusted = "";
this.pmode = "";
this.model = WebUtil.getSwitchModel();
this.vslots1 = new Array();
this.vnslots = new Array();
this.cardtypes = new Array();
this.prevselect = new Array();
this.xDocsps = null;
this.xDocsps1 = new Array();
this.xDocsvln = null;
var vlist = new Array();
this.sslot = new Array(0,0,0,0);
this.bProgramAp = false;
this.gecard = new Array();
this.portColor='rgb(246,246,246)';
this.selPortColor= "rgb(255,242,144)";
this.indent = "&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;";
this.emptystr = this.indent + "<b>Unavailable</b>";
this.supstr   = this.indent + "<b>Supervisor Card</b>";
this.psupstr  = this.indent + "<b>Peer Supervisor Card</b>";
this.nebbioloPresent = false;
this.peerSupPresent = false;
this.supSlot = 0;
this.build_type = WebUtil.getBuildType(this.model);
if(this.model == "Aruba6000" || this.model == "Aruba3200" ||
this.model == "Aruba3200-8" || this.model == "Aruba3400" ||
this.model == "Aruba3400-32" || this.model == "Aruba3600" ||
this.model == "Aruba3600-64" || this.model == "Aruba5000") {
var dr = WebUtil.execXml(WebUtil.execCommandContextXml + "?show inventory");
var lines = dr.getElementsByTagName("data");
var re = new RegExp("^[\ ]*(.*)[\t]:[\ ](.*)$");
for (var i=0; i<lines.length; i++) {
var marr = null;
if (marr=lines[i].firstChild.nodeValue.match(re)) {
if (marr[1] && marr[1].match("M3mrk1 Card"))
this.nebbioloPresent = true;
else if (marr[1] && marr[1].match("PEER Supervisor Card") && marr[2].match("Present"))
this.peerSupPresent = true;
else if (marr[1] && marr[1].match("Supervisor Card slot"))
this.supSlot = parseInt(marr[2]);
}
}
}
this.getPortButton = function(cls, slotno, port)
{
var buffer="<INPUT class="+cls+"-button onclick=portmap.onPortClick("+slotno+","+port+") type=button name=button"+slotno+""+port+" value="+port+"> ";
return buffer;
}
this.getEndPort = function (cardnum)
{
var endport = 26
if (this.model == "Aruba800"
|| this.model == "Aruba850"
|| this.model == "Aruba804"
|| this.model == "Aruba620"
|| this.model == "Aruba8E")
endport = 9;
else if (this.model == "Aruba650"
|| this.model == "Aruba651"
|| this.model == "Aruba652"
|| this.model == "Aruba653")
endport = 8;
else if (this.model == "Aruba200")
endport = 2;
else if (this.model == "Aruba3200" || this.model == "Aruba3400" || this.model == "Aruba3600")
endport = 4;
else if (this.build_type == "porfidio"){
endport = (this.model == "Aruba7280") ? 16 : 6;
}
else if (this.build_type == "grozdova")
endport = 8;
else if (this.build_type == "grappa")
endport = 18;
else if (this.build_type == "ouzo")
endport = 4;
else if (this.build_type == "palinka")
endport = 26;
else if (this.build_type == "amarula")
endport = 6;
else if (this.model == "Aruba6000" &&
cardnum < 2 )
endport = 12;
return endport;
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
slotHTML+="<TR><TD>&nbsp;</TD></TR><TR>";
slotHTML+="<TD colspan=3 class=selectclearallcell><INPUT class=port-button id=selectall-"+slotno+" type=button onClick='portmap.onSelectAll("+slotno+")'> ";
slotHTML+="<LABEL for=selectall-"+slotno+">Select All</LABEL> &nbsp; <INPUT class=port-button id=clearall-"+slotno+" type=button onClick='portmap.onSelectClearAll("+slotno+")'> <LABEL ";
slotHTML+="for=clearall-"+slotno+">Clear All</LABEL></TD></TR></TBODY></TABLE></DIV>";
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
slotHTML+="<TR><TD>&nbsp;</TD></TR><TR>";
slotHTML+="<TD class=selectclearallcell><INPUT class=port-button id=selectall-"+slotno+" type=button onClick='portmap.onSelectAll("+slotno+")'> ";
slotHTML+="<LABEL for=selectall-"+slotno+">Select All</LABEL> &nbsp; <INPUT class=port-button id=clearall-"+slotno+" type=button onClick='portmap.onSelectClearAll("+slotno+")'> <LABEL ";
slotHTML+="for=clearall-"+slotno+">Clear All</LABEL></TD></TR></TBODY></TABLE></DIV>";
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
tableHTML+="<TR><TD class=selectclearallcell><INPUT class=port-button id=selectall-"+slotno+" type=button onClick='portmap.onSelectAll("+slotno+")'> ";
tableHTML+="<LABEL for=selectall-"+slotno+">Select All</LABEL> &nbsp; <INPUT class=port-button id=clearall-"+slotno+" type=button onClick='portmap.onSelectClearAll("+slotno+")'> <LABEL ";
tableHTML+="for=clearall-"+slotno+">Clear All</LABEL></TD></TR></TBODY></TABLE></DIV>";
tableHTML+="</TD>";
tableHTML +="</TR></TBODY></TABLE></DIV>";
}
if(this.model == "Aruba650" ||
this.model == "Aruba651" ||
this.model == "Aruba652" ||
this.model == "Aruba653")
{
var slotno ="1";
tableHTML +="<DIV class='genericcontainer' id='aruba-400'>";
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
for (var i=0; i<4; i++)
tableHTML+=this.getPortButton("gigport",slotno, i);
tableHTML+="&nbsp;&nbsp;&nbsp;";
for (var i=4; i<6; i++)
tableHTML+=this.getPortButton("gigport",slotno, i);
tableHTML+="&nbsp;&nbsp;&nbsp;";
for (var i=6; i<8; i++)
tableHTML+=this.getPortButton("gigport",slotno, i);
tableHTML+="&nbsp;&nbsp;&nbsp;";
tableHTML+="</P>";
tableHTML+="</TD></TR><TR><TD>&nbsp;</TD></TR>";
tableHTML+="<TR><TD class=selectclearallcell><INPUT class=port-button id=selectall-"+slotno+" type=button onClick='portmap.onSelectAll("+slotno+")'> ";
tableHTML+="<LABEL for=selectall-"+slotno+">Select All</LABEL> &nbsp; <INPUT class=port-button id=clearall-"+slotno+" type=button onClick='portmap.onSelectClearAll("+slotno+")'> <LABEL ";
tableHTML+="for=clearall-"+slotno+">Clear All</LABEL></TD></TR></TBODY></TABLE></DIV>";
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
tableHTML+="<TR><TD class=selectclearallcell><INPUT class=port-button id=selectall-"+slotno+" type=button onClick='portmap.onSelectAll("+slotno+")'> ";
tableHTML+="<LABEL for=selectall-"+slotno+">Select All</LABEL> &nbsp; <INPUT class=port-button id=clearall-"+slotno+" type=button onClick='portmap.onSelectClearAll("+slotno+")'> <LABEL ";
tableHTML+="for=clearall-"+slotno+">Clear All</LABEL></TD></TR></TBODY></TABLE></DIV>";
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
tableHTML+="<TR><TD class=selectclearallcell><INPUT class=port-button id=selectall-"+slotno+" type=button onClick='portmap.onSelectAll("+slotno+")'> ";
tableHTML+="<LABEL for=selectall-"+slotno+">Select All</LABEL> &nbsp; <INPUT class=port-button id=clearall-"+slotno+" type=button onClick='portmap.onSelectClearAll("+slotno+")'> <LABEL ";
tableHTML+="for=clearall-"+slotno+">Clear All</LABEL></TD></TR></TBODY></TABLE></DIV>";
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
tableHTML+="<TR><TD class=selectclearallcell><INPUT class=port-button id=selectall-"+slotno+" type=button onClick='portmap.onSelectAll("+slotno+")'> ";
tableHTML+="<LABEL for=selectall-"+slotno+">Select All</LABEL> &nbsp; <INPUT class=port-button id=clearall-"+slotno+" type=button onClick='portmap.onSelectClearAll("+slotno+")'> <LABEL ";
tableHTML+="for=clearall-"+slotno+">Clear All</LABEL></TD></TR></TBODY></TABLE></DIV>";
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
tableHTML+="<TR><TD class=selectclearallcell><INPUT class=port-button id=selectall-"+slotno+" type=button onClick='portmap.onSelectAll("+slotno+")'> ";
tableHTML+="<LABEL for=selectall-"+slotno+">Select All</LABEL> &nbsp; <INPUT class=port-button id=clearall-"+slotno+" type=button onClick='portmap.onSelectClearAll("+slotno+")'> <LABEL ";
tableHTML+="for=clearall-"+slotno+">Clear All</LABEL></TD></TR></TBODY></TABLE></DIV>";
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
if ((this.build_type == "grappa")||(this.build_type == "grozdova")) {
tableHTML+="<P align=center>";
if(this.build_type == "grappa"){
var portUp = 15;
var portDown = 16;
var styleMargin = "";
var ua = window.navigator.userAgent.toLowerCase();
if((navigator.userAgent.indexOf("MSIE")>=0) || (navigator.userAgent.indexOf("Trident")>=0 && ua.indexOf("gecko") >= 0)){
styleMargin = "style='margin-left:106px'";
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
tableHTML+=this.getPortButton("gigport",slotno, 0);
for(var p = 2; p < portUp; p=p+2){
tableHTML+=whiteSpace;
tableHTML+=this.getPortButton("xggig",slotno, p);
}
tableHTML+="</P>";
tableHTML+="<P "+styleMargin+" align=center>";
tableHTML+=this.getPortButton("gigport",slotno, 1);
for(var p = 3; p < portDown; p=p+2){
tableHTML+=whiteSpace;
tableHTML+=this.getPortButton("xggig",slotno, p);
}
if(this.build_type == "grappa"){
tableHTML+="&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp";
tableHTML+=this.getPortButton("xggig",slotno, 16);
tableHTML+="&nbsp;&nbsp;&nbsp;";
tableHTML+=this.getPortButton("xggig",slotno, 17);
}
tableHTML+="</P>";
} else {
var whiteSpace="&nbsp;&nbsp;&nbsp;";
tableHTML+="<P align=center>";
tableHTML+=this.getPortButton("gigport",slotno, 0);
tableHTML+= whiteSpace;
tableHTML+=this.getPortButton("gigport",slotno, 1);
tableHTML+= whiteSpace;
for(; p<portNo; p++) {
tableHTML+=this.getPortButton("xggig",slotno, p);
if(this.build_type == "ouzo")
tableHTML+= whiteSpace;
}
tableHTML+="</P>";
}
tableHTML+="</TD></TR><TR><TD>&nbsp;</TD></TR>";
tableHTML+="<TR><TD class=selectclearallcell><INPUT class=port-button id=selectall-"+slotno+" type=button onClick='portmap.onSelectAll("+slotno+")'> ";
tableHTML+="<LABEL for=selectall-"+slotno+">Select All</LABEL> &nbsp; <INPUT class=port-button id=clearall-"+slotno+" type=button onClick='portmap.onSelectClearAll("+slotno+")'> <LABEL ";
tableHTML+="for=clearall-"+slotno+">Clear All</LABEL></TD></TR></TBODY></TABLE></DIV>";
tableHTML+="</TD>";
tableHTML +="</TR></TBODY></TABLE></DIV>";
}
return tableHTML;
}
this.onSelectAll = function(cardnum)
{
this.deselectOptions();
this.prevselect = new Array();
if(this.bProgramAp) {
this.prevselect[this.prevselect.length] = cardnum+"/0";
if(this.model == "Aruba5000"
|| this.model == "Aruba6000"
|| this.model == "Aruba2400"
|| this.model == "Aruba2424"
|| this.model == "Aruba2450"
|| this.model == "Aruba24E"
) {
if (this.gecard[cardnum] == false) {
var highport = 23;
} else {
var highport = 1;
}
}
else
var highport = 7;
this.prevselect[this.prevselect.length] = cardnum+"/"+highport;
for(var p = 0; p <= highport; p++)
document.getElementsByName('button'+cardnum+p)[0].style.backgroundColor =  this.selPortColor;
return;
}
if(this.model == "Aruba5000"
|| this.model == "Aruba6000"
|| this.model == "Aruba2400"
|| this.model == "Aruba2424"
|| this.model == "Aruba2450"
|| this.model == "Aruba24E"
)
{
var pno = "";
var highport=26;
if (this.gecard[cardnum] == true) {
highport = 2;
}
if (this.nebbioloPresent && cardnum < 2)
highport = 12;
for(var index=0; index<highport; index++)
{
var vm=document.getElementsByName('button'+cardnum+index)[0];
if (vm && vm.style.backgroundColor.nospace()!=this.selPortColor)
{
document.getElementsByName('button'+cardnum+index)[0].style.backgroundColor =  this.selPortColor;
}
pno = cardnum+"/"+index;
this.prevselect[this.prevselect.length] = pno;
}
this.sslot[cardnum] = 26;
}
if(this.model == "Aruba800"
|| this.model == "Aruba200"
|| this.model == "Aruba3200"
|| this.model == "Aruba3400"
|| this.model == "Aruba3600"
|| this.model == "Aruba650"
|| this.model == "Aruba651"
|| this.model == "Aruba652"
|| this.model == "Aruba653"
|| this.model == "Aruba620"
|| this.model == "Aruba804"
|| this.model == "Aruba8E"
|| this.model == "Aruba850")
{
var pno = "";
for(var index=0; index<this.getEndPort(cardnum); index++)
{
var vm=document.getElementsByName('button'+cardnum+index)[0];
if(vm.style.backgroundColor.nospace() != this.selPortColor)
{
vm.style.backgroundColor =  this.selPortColor;
}
pno = cardnum+"/"+index;
this.prevselect[this.prevselect.length] = pno;
}
this.sslot[cardnum] = 9;
}
if(WebUtil.in_array(this.build_type, "porfidio, grozdova, grappa, ouzo, palinka, amarula")) {
var pno = "", module = 0;
for(var index=0; index<this.getEndPort(cardnum); index++) {
var vm=document.getElementsByName('button'+cardnum+index)[0];
if(vm.style.backgroundColor.nospace() != this.selPortColor) {
vm.style.backgroundColor =  this.selPortColor;
}
pno = cardnum+"/"+module+"/"+index;
this.prevselect[this.prevselect.length] = pno;
}
this.sslot[cardnum] = 9;
}
}
this.onSelectClearAll = function(cardnum)
{
this.deselectOptions();
this.onClearAll(cardnum);
}
this.onClearAll = function(cardnum)
{
this.prevselect = new Array();
if(this.model == "Aruba5000"
|| this.model == "Aruba6000"
|| this.model == "Aruba2400"
|| this.model == "Aruba2424"
|| this.model == "Aruba2450"
|| this.model == "Aruba24E"
)
{
var highport=26;
if (this.gecard[cardnum] == true) {
highport = 2;
}
if (this.nebbioloPresent && cardnum < 2)
highport = 12;
for(var i=0; i<highport; i++)
{
var vm=document.getElementsByName('button'+cardnum+i)[0];
if(vm && vm.style.backgroundColor.nospace()==this.selPortColor)
{
vm.style.backgroundColor = this.portColor;
}
}
}
if(WebUtil.in_array(this.build_type, "cabernet, malbec, grenache, porfidio, grozdova, grappa, ouzo, nebbiolo, palinka, amarula")) {
cardnum = ((WebUtil.in_array(this.build_type, "porfidio, grozdova, grappa, ouzo, palinka, amarula")) ? 0 : cardnum);
for(var i=0; i<this.getEndPort(cardnum); i++)
{
var vm=document.getElementsByName('button'+cardnum+i)[0];
if(vm && (vm.style.backgroundColor.nospace()==this.selPortColor))
{
vm.style.backgroundColor = this.portColor;
}
}
}
this.sslot[cardnum] = 0;
}
this.removeElement = function(elementnr,array)
{
for (var i=elementnr;i<array.length;i++) {
array[i] = array[i + 1];
}
array.length=array.length-1;
}
this.getHTML = function(bSelOptions, title)
{
this.bProgramAp = (bSelOptions)? false : true;
this.model = WebUtil.getSwitchModel();
var execSlotCommand = "?show slots";
var xDocslot = WebUtil.execXml (WebUtil.execCommandContextXml+execSlotCommand);
var dataNodeSlot = null;
if (xDocslot != null)
dataNodeSlot = WebUtil.getResult (xDocslot);
if (WebUtil.isError (dataNodeSlot))
{
return "";
}
var slot ="";
var vslots = new Array();
var vslots1 = new Array();
this.vslots1 = new Array();
var rows = dataNodeSlot.getElementsByTagName("r");
for(var s=0; s<rows.length; s++) {
var node = rows[s].childNodes;
var slot = node[0].hasChildNodes() ? node[0].firstChild.nodeValue : "";
var status = node[1].hasChildNodes() ? node[1].firstChild.nodeValue : "";
var cardtype = node[2].hasChildNodes() ? node[2].firstChild.nodeValue : "";
var slotnum = parseInt(slot);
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
var tableHTML = "";
tableHTML +="<H2 class=sectiontitle>"+title+"</H2>";
tableHTML +=this.getMonPortHeaderHTML("mon_port");
tableHTML += "<div id='tabcontentscontainer'>";
tableHTML +="<TABLE class=body cellSpacing=0 cellPadding=0><TR><TD>";
if(bSelOptions)
tableHTML += this.getPortSelectionOptions();
tableHTML +=portmap.getCardDetail(vslots,this.vslots1, this.cardtypes, this.vnslots);
tableHTML +="</TD></TR><TR><TD><DIV id='toolbar' class='containerheader'></DIV></TD></TR></TABLE></div>";
return tableHTML;
}
this.getMonPortHeaderHTML = function(ch) {
var model = WebUtil.getSwitchModel();
var str = "";
str = "<ul id='tablist'>";
str += "<li id='header-port'><a "+(ch == "mon_port"? "class='active' " : "");
str += "href='/screens/switch/switch_mon.html?mode=ports' />Port</a></li>";
if(model != "Aruba800" && model != "Aruba200") {
str += "<li id='header-pch'><a "+(ch == "mon_pch"? "class='active' " : "");
str += "href='/screens/switch/switch_mon.html?mode=portch' />Port-Channel</a></li>";
}
str += "<li id='header-spanning'><a "+(ch == "mon_span"? "class='active' " : "");
str += "href='/screens/switch/switch_mon.html?mode=spanningtree' />PVST Spanning Tree</a></li>";
str += "</ul>";
return str;
}
this.getPortSelectionOptions = function()
{
if(null == this.xDocsvln) {
var execCommand1 = "?show vlan";
this.xDocsvln = WebUtil.execXml (WebUtil.execCommandContextXml+execCommand1);
var dataNode1 = null;
}
if(null != this.xDocsvln)
dataNode1 = WebUtil.getResult (this.xDocsvln);
else
return "";
if (WebUtil.isError (dataNode1))
{
return;
}
var tableNode = dataNode1.childNodes[0];
for (var n = 1; n < tableNode.childNodes.length; n++)
{
var vlan = tableNode.childNodes[n].childNodes[0].firstChild.nodeValue;
vlist[n-1] = vlan;
}
var tableHTML ="<DIV id=selection-options>";
tableHTML +="<DIV class=genericcontainer id=select-opts>";
tableHTML +="<DIV class=containerheader>";
tableHTML +="<H3>Port Selection Options";
tableHTML +="</H3></DIV>";
tableHTML +="<div id='tabcontentscontainer'>";
tableHTML +="<TABLE class=datatable>";
tableHTML +="<TBODY>";
tableHTML +="<TR>";
tableHTML +="<TD width=50% align=left><INPUT class=radiocheckbox id=selectoption-admin ";
tableHTML +=" onclick=portmap.makeEditable() type=radio ";
tableHTML +=" name=selectionoption> <LABEL for=selectoption-admin>Admin ";
tableHTML +=" State</LABEL> <SELECT Disabled";
tableHTML +=" onChange=portmap.onSelectOptionAdminState() ";
tableHTML +=" name=adminstateoption> <OPTION selected></OPTION> ";
tableHTML +=" <OPTION>Down</OPTION> <OPTION>Up</OPTION></SELECT></TD>";
tableHTML +="<TD width=50% align=left><INPUT class=radiocheckbox id=selectoption-oper";
tableHTML +=" onclick=portmap.makeEditable() type=radio ";
tableHTML +=" name=selectionoption> <LABEL for=selectoption-oper>Operational ";
tableHTML +=" State</LABEL> <SELECT disabled ";
tableHTML +=" onChange=portmap.onSelectOptionOperState() ";
tableHTML +=" name=operstateoption> <OPTION selected></OPTION> ";
tableHTML +=" <OPTION>Down</OPTION> <OPTION>Up</OPTION></SELECT></TD></TR>";
tableHTML +="<TR>";
tableHTML +="<TD align=left><INPUT class=radiocheckbox id=selectoption-port";
tableHTML +=" onclick=portmap.makeEditable() type=radio ";
tableHTML +=" name=selectionoption> <LABEL for=selectoption-port>Port Mode</LABEL> ";
tableHTML +=" <SELECT disabled onChange=portmap.onSelectOptionPortMode() ";
tableHTML +=" name=portmodeoption> <OPTION selected></OPTION> ";
tableHTML +=" <OPTION>Access</OPTION> <OPTION>Trunk</OPTION></SELECT></TD>";
tableHTML +="<TD align=left><INPUT class=radiocheckbox id=selectoption-vlan";
tableHTML +=" onChange=portmap.makeEditable() type=radio ";
tableHTML +=" name=selectionoption> <LABEL for=selectoption-vlan>VLAN ";
tableHTML +=" Association</LABEL> <SELECT style=\"WIDTH: 60px\" disabled ";
tableHTML +=" onChange=portmap.onSelectOptionVlanAssociation() size=3 name='vlanselection' >";
for(var k=0;k < vlist.length;k++)
tableHTML += "<OPTION name=\""+vlist[k]+"\">"+vlist[k]+"</OPTION>";
tableHTML +="</SELECT></TD></TR>";
tableHTML +="<TR>";
tableHTML +="<TD align=left><INPUT class=radiocheckbox id=selectoption-trusted";
tableHTML +=" onclick=portmap.makeEditable() type=radio ";
tableHTML +=" name=selectionoption> <LABEL for=selectoption-trusted>Trusted</LABEL> ";
tableHTML +=" <SELECT disabled onChange=portmap.onSelectOptionTrusted() ";
tableHTML +=" name=trustedoption> <OPTION selected></OPTION> ";
tableHTML +=" <OPTION>No</OPTION> <OPTION>Yes</OPTION></SELECT></TD></TR>";
tableHTML +="</TBODY></TABLE></DIV></DIV>";
return tableHTML;
}
this.display = function()
{
var vm=WebUtil.nonConfigShow('displayArea',true);
vm.innerHTML=this.getHTML();
}
this.makeEditable = function()
{
if(this.model == "Aruba5000"
|| this.model == "Aruba6000")
{
for(var i=0;i<this.vslots1.length;i++)
this.onClearAll(this.vslots1[i]);
}
if(WebUtil.in_array(this.build_type, "cabernet, malbec, nebbiolo, grenache, syrah, porfidio, grozdova, grappa, ouzo, palinka, amarula")) {
this.onClearAll(1);
}
if(document.getElementsByName('selectionoption')[0].checked)
document.getElementsByName('adminstateoption')[0].disabled = false;
else {
var opt = document.getElementsByName('adminstateoption')[0];
opt.disabled = true;
opt.options[0].selected = true;
}
if(document.getElementsByName('selectionoption')[1].checked)
document.getElementsByName('operstateoption')[0].disabled = false;
else {
var opt = document.getElementsByName('operstateoption')[0];
opt.disabled = true;
opt.options[0].selected = true;
}
if(document.getElementsByName('selectionoption')[2].checked)
document.getElementsByName('portmodeoption')[0].disabled = false;
else {
opt = document.getElementsByName('portmodeoption')[0]
opt.disabled = true;
opt.options[0].selected = true;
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
document.getElementsByName('vlanselection')[0].selectedIndex = -1;
}
if(document.getElementsByName('selectionoption')[4].checked)
document.getElementsByName('trustedoption')[0].disabled = false;
else {
opt = document.getElementsByName('trustedoption')[0];
opt.disabled = true;
opt.options[0].selected = true;
}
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
this.onSelectOptionAdminState = function()
{
var pnum="";
if(this.model == "Aruba5000"
|| this.model == "Aruba6000")
{
for(var i=0;i<this.vslots1.length;i++)
this.onClearAll(this.vslots1[i]);
}
if(WebUtil.in_array(this.build_type, "cabernet, malbec, nebbiolo, grenache, syrah, porfidio,grozdova, grappa, ouzo, palinka, amarula")) {
this.onClearAll(1);
}
var opt=document.getElementsByName('adminstateoption')[0];
if(opt.options[1].selected)
{
if(document.getElementsByName('selectionoption')[0].checked)
{
var adminstate ="";
var pno ="";
this.prevselect = new Array();
for(var j = 0; j < this.vslots1.length; j++) {
var dataNode = null;
var cmd = "show private port status ";
cmd += this.vslots1[j] + " 0 " + this.getEndPort(this.vslots1[j]);
var xDoc = WebUtil.execXml (WebUtil.execCommandContextXml+"?"+cmd);
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode))
{
alert ("Error getting ports");
return;
}
var tableNode = dataNode.childNodes[0];
for (var n = 1; n < tableNode.childNodes.length; n++)
{
pno = tableNode.childNodes[n].childNodes[0].firstChild.nodeValue;
var matched = this.get_smp(pno);
var cardnum = matched[0], module = matched[1], portnum = matched[2];
if(cardnum != this.vslots1[j]) {
n += 25;
continue;
}
adminstate = tableNode.childNodes[n].childNodes[2].firstChild.nodeValue;
if(adminstate == "Disabled")
{
document.getElementsByName('button'+cardnum+portnum)[0].style.backgroundColor =  this.selPortColor;
this.prevselect[this.prevselect.length] = pno;
this.sslot[cardnum]++;
pnum = pno;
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
this.prevselect = new Array();
for(var j = 0; j < this.vslots1.length; j++) {
var cmd = "show private port status " + this.vslots1[j] + " 0 " + this.getEndPort(this.vslots1[j]);
var xDoc = WebUtil.execXml (WebUtil.execCommandContextXml+"?"+cmd);
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode))
{
alert ("Error getting ports");
return;
}
var tableNode = dataNode.childNodes[0];
for (var n = 1; n < tableNode.childNodes.length; n++)
{
pno = tableNode.childNodes[n].childNodes[0].firstChild.nodeValue;
var matched = this.get_smp(pno);
var cardnum = matched[0], module = matched[1], portnum = matched[2];
if(cardnum != this.vslots1[j]) {
n += 25;
continue;
}
adminstate = tableNode.childNodes[n].childNodes[2].firstChild.nodeValue;
if(adminstate == "Enabled")
{
document.getElementsByName('button'+cardnum+portnum)[0].style.backgroundColor =  this.selPortColor;
this.prevselect[this.prevselect.length] = pno;
this.sslot[cardnum]++;
}
pnum = pno;
}
}
}
}
}
this.onSelectOptionOperState = function()
{
var pnum="";
if(this.model == "Aruba5000"
|| this.model == "Aruba6000")
{
for(var i=0;i< this.vslots1.length;i++)
this.onClearAll(this.vslots1[i]);
}
if(WebUtil.in_array(this.build_type, "cabernet, malbec, nebbiolo, grenache, syrah, porfidio, grozdova, grappa, ouzo, palinka, amarula")) {
this.onClearAll(1);
}
var opt=document.getElementsByName('operstateoption')[0];
if(opt.options[1].selected)
{
if(document.getElementsByName('selectionoption')[1].checked)
{
var operstate ="";
var pno ="";
this.prevselect = new Array();
for(var j = 0; j < this.vslots1.length; j++) {
var cmd = "show private port status " + this.vslots1[j] + " 0 " + this.getEndPort(this.vslots1[j]);
var xDoc = WebUtil.execXml (WebUtil.execCommandContextXml+"?"+cmd);
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode))
{
alert ("Error getting ports");
return;
}
var tableNode = dataNode.childNodes[0];
for (var n = 1; n < tableNode.childNodes.length; n++)
{
pno = tableNode.childNodes[n].childNodes[0].firstChild.nodeValue;
var matched = this.get_smp(pno);
var cardnum = matched[0], module = matched[1], portnum = matched[2];
if(cardnum != this.vslots1[j]) {
n += 25;
continue;
}
operstate = tableNode.childNodes[n].childNodes[3].firstChild.nodeValue;
if(operstate == "Down")
{
document.getElementsByName('button'+cardnum+portnum)[0].style.backgroundColor =  this.selPortColor;
this.prevselect[this.prevselect.length] = pno;
this.sslot[cardnum]++;
pnum = pno;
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
this.prevselect = new Array();
for (var j = 0; j < this.vslots1.length; j++) {
var cmd = "show private port status " + this.vslots1[j] + " 0 " + this.getEndPort(this.vslots1[j]);
var xDoc = WebUtil.execXml (WebUtil.execCommandContextXml+"?"+cmd);
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode))
{
alert ("Error getting ports");
return;
}
var tableNode = dataNode.childNodes[0];
for (var n = 1; n < tableNode.childNodes.length; n++)
{
pno = tableNode.childNodes[n].childNodes[0].firstChild.nodeValue;
var matched = this.get_smp(pno);
var cardnum = matched[0], module = matched[1], portnum = matched[2];
if(cardnum != this.vslots1[j]) {
n += 25;
continue;
}
operstate = tableNode.childNodes[n].childNodes[3].firstChild.nodeValue;
if(operstate == "Up")
{
document.getElementsByName('button'+cardnum+portnum)[0].style.backgroundColor =  this.selPortColor;
this.prevselect[this.prevselect.length] = pno;
this.sslot[cardnum]++;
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
|| this.model == "Aruba6000")
{
for(var i=0; i < this.vslots1.length ;i++)
this.onClearAll(this.vslots1[i]);
}
if(WebUtil.in_array(this.build_type, "cabernet, malbec, nebbiolo, grenache, syrah, porfidio, grozdova, grappa, ouzo, palinka, amarula")) {
this.onClearAll(1);
}
var opt=document.getElementsByName('portmodeoption')[0];
if(opt.options[1].selected)
{
if(document.getElementsByName('selectionoption')[2].checked)
{
var portmode ="";
var pno ="";
this.prevselect = new Array();
for(j = 0; j < this.vslots1.length; j++) {
var cmd = "show private port status " + this.vslots1[j] + " 0 " + this.getEndPort(this.vslots1[j]);
var xDoc = WebUtil.execXml (WebUtil.execCommandContextXml+"?"+cmd);
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode))
{
alert ("Error getting ports");
return;
}
var tableNode = dataNode.childNodes[0];
for (var n = 1; n < tableNode.childNodes.length; n++)
{
pno = tableNode.childNodes[n].childNodes[0].firstChild.nodeValue;
var matched = this.get_smp(pno);
var cardnum = matched[0], module = matched[1], portnum = matched[2];
if(cardnum != this.vslots1[j]) {
n += 25;
continue;
}
portmode = tableNode.childNodes[n].childNodes[7].firstChild.nodeValue;
if(portmode == "Access")
{
document.getElementsByName('button'+cardnum+portnum)[0].style.backgroundColor =  this.selPortColor;
this.prevselect[this.prevselect.length] = pno;
this.sslot[cardnum]++;
pnum = pno;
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
this.prevselect = new Array();
for(var j = 0; j < this.vslots1.length; j++) {
var cmd = "show private port status " + this.vslots1[j] + " 0 " + this.getEndPort(this.vslots1[j]);
var xDoc = WebUtil.execXml (WebUtil.execCommandContextXml+"?"+cmd);
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode))
{
alert ("Error getting ports");
return;
}
var tableNode = dataNode.childNodes[0];
for (var n = 1; n < tableNode.childNodes.length; n++)
{
pno = tableNode.childNodes[n].childNodes[0].firstChild.nodeValue;
var matched = this.get_smp(pno);
var cardnum = matched[0], module = matched[1], portnum = matched[2];
if(cardnum != this.vslots1[j]) {
n += 25;
continue;
}
portmode = tableNode.childNodes[n].childNodes[7].firstChild.nodeValue;
if(portmode == "Trunk")
{
document.getElementsByName('button'+cardnum+portnum)[0].style.backgroundColor =  this.selPortColor;
this.prevselect[this.prevselect.length] = pno;
this.sslot[cardnum]++;
}
pnum = pno;
}
}
}
}
}
this.searchPort = function(ports, pno)
{
var psecs = ports.split(" ");
if(!psecs)
return -1;
for(var inti = 0; inti < psecs.length; inti++) {
if(WebUtil.in_array(this.build_type, "porfidio, grozdova, grappa, ouzo, palinka, amarula")) {
var pnos = psecs[inti].split("-");
var input = this.get_smp(pno);
var pp = parseInt(input[2]);
if(pnos.length == 2) {
var matched_l = this.get_smp(pnos[0].substr(2));
var lcard = matched_l[0], lmodule = matched_l[1];
var lportnum = parseInt(matched_l[2]);
var matched_r = pnos[1].match(/(.*)\/(.*)/);
var rmodule = (matched_r[1]) ? matched_r[1] : 0;
var rportnum = (matched_r[2]) ? parseInt(matched_r[2]) : 0;
if(pp >= lportnum && pp <= rportnum) {
return 1;
}
} else {
var matched = this.get_smp(psecs[inti]);
if(matched[2] == input[2]) {
return 1;
}
}
} else {
var pr = psecs[inti].substr(2);
if(-1 != pr.indexOf("-")) {
var slot = pr.split("/")[0];
if(slot != pno.split("/")[0])
continue;
var range = pr.split("/")[1];
lr = parseInt(range.split("-")[0]);
mr = parseInt(range.split("-")[1]);
var pp = parseInt(pno.split("/")[1]);
if(pp >= lr && pp <= mr)
return 1;
}
else if(pr == pno)
return 1;
}
}
return -1;
}
this.deselectOptions = function()
{
var vmlist=document.getElementsByName('selectionoption');
for (var i=0; i<vmlist.length; i++)
{
vmlist[i].checked=false;
}
var vm=document.getElementsByName('vlanselection')[0];
vm.selectedIndex=-1;
vm.disabled=true;
vm=document.getElementsByName('trustedoption')[0];
vm.disabled=true;
vm.options[0].selected = true;
vm=document.getElementsByName('operstateoption')[0];
vm.disabled=true;
vm.options[0].selected = true;
vm=document.getElementsByName('adminstateoption')[0];
vm.disabled=true;
vm.options[0].selected = true;
vm=document.getElementsByName('portmodeoption')[0];
vm.disabled=true;
vm.options[0].selected = true;
}
this.onSelectOptionVlanAssociation = function()
{
var pnum ="";
var vlan ="";
var ports ="";
var portlist = new Array();
var dataNode = null;
for(var i=0; i < this.vslots1.length ;i++)
this.onClearAll(this.vslots1[i]);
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
ports = JsspCore.trim(tableNode.childNodes[n].childNodes[2].firstChild.nodeValue);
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
for(var x=0;x<4;x++)
{
for(var x1=0;x1<26;x1++)
{
var pno=x+"/"+x1;
if(this.searchPort(ports, pno) !=-1)
{
portlist[portlist.length] = pno;
}
}
}
}
}
if(WebUtil.in_array(this.build_type, "cabernet, malbec, nebbiolo, grenache, syrah, porfidio, grozdova, grappa, ouzo, palinka, amarula")) {
if(ports != "")
{
for(var x1=0;x1<this.getEndPort(1);x1++)
{
var pno= (WebUtil.in_array(this.build_type, "porfidio, grozdova, grappa, ouzo, palinka, amarula")) ? "0/0/"+x1 : "1/"+x1;
if (ports) {
ports = JsspCore.trim(ports.replace(/Pc[0-9-]+/ig,""));
}
if(this.searchPort(ports, pno) !=-1)
{
portlist[portlist.length] = pno;
}
}
}
}
}
}
for(var n= 0;n < portlist.length;n++)
{
var bFound = false;
var matched = this.get_smp(portlist[n]);
var cardnum = matched[0], module = matched[1], portnum = matched[2];
for(j = 0; j < this.vslots1.length; j++) {
if(cardnum == this.vslots1[j]) {
bFound = true;
break;
}
}
if(!bFound) continue;
var pno1 = portlist[n];
document.getElementsByName('button'+cardnum+portnum)[0].style.backgroundColor =  this.selPortColor;
var isThere = true;
for(var j=0;j < this.prevselect.length;j++)
{
if(this.prevselect[j] == pno1)
{
isThere = false;
this.removeElement(j,this.prevselect);
this.sslot[cardnum]--;
}
}
if(isThere)
{
this.prevselect[this.prevselect.length] = pno1;
this.sslot[cardnum]++;
}
pnum = portlist[n];
}
}
}
}
}
this.onSelectOptionTrusted = function()
{
if(this.model == "Aruba5000"
|| this.model == "Aruba6000")
{
for(var i=0;i< this.vslots1.length ;i++)
this.onClearAll(this.vslots1[i]);
}
if(WebUtil.in_array(this.build_type,
"cabernet, malbec, nebbiolo, grenache, syrah, porfidio, grozdova, grappa, ouzo, palinka, amarula")) {
this.onClearAll(1);
}
var opt=document.getElementsByName('trustedoption')[0];
if(opt.options[1].selected)
{
if(document.getElementsByName('selectionoption')[4].checked)
{
var trusted ="";
var pno ="";
this.prevselect = new Array();
for(var j = 0; j < this.vslots1.length; j++) {
var cmd = "show private port status " + this.vslots1[j] + " 0 " + this.getEndPort(this.vslots1[j]);
var xDoc = WebUtil.execXml (WebUtil.execCommandContextXml+"?"+cmd);
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode))
{
alert ("Error getting ports");
return;
}
var tableNode = dataNode.childNodes[0];
for (var n = 1; n < tableNode.childNodes.length; n++)
{
pno = tableNode.childNodes[n].childNodes[0].firstChild.nodeValue;
var matched = this.get_smp(pno);
var cardnum = matched[0], module = matched[1], portnum = matched[2];
if(cardnum != this.vslots1[j]) {
n += 25;
continue;
}
trusted = tableNode.childNodes[n].childNodes[5].firstChild.nodeValue;
if(trusted == "No")
{
if (document.getElementsByName('button'+cardnum+portnum)[0]!=null) {
document.getElementsByName('button'+cardnum+portnum)[0].style.backgroundColor =  this.selPortColor;
var isThere = true;
this.prevselect[this.prevselect.length] = pno;
this.sslot[cardnum]++;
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
this.prevselect = new Array();
for(var j = 0; j < this.vslots1.length; j++) {
var cmd = "show private port status " + this.vslots1[j] + " 0 " + this.getEndPort(this.vslots1[j]);
var xDoc = WebUtil.execXml (WebUtil.execCommandContextXml+"?"+cmd);
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode))
{
alert ("Error getting ports");
return;
}
var tableNode = dataNode.childNodes[0];
for (var n = 1; n < tableNode.childNodes.length; n++)
{
pno = tableNode.childNodes[n].childNodes[0].firstChild.nodeValue;
var matched = this.get_smp(pno);
var cardnum = matched[0], module = matched[1], portnum = matched[2];
if(cardnum != this.vslots1[j]) {
n += 25;
continue;
}
trusted = tableNode.childNodes[n].childNodes[5].firstChild.nodeValue;
if(trusted == "Yes")
{
if ( document.getElementsByName('button'+cardnum+portnum)[0]!=null) {
document.getElementsByName('button'+cardnum+portnum)[0].style.backgroundColor =  this.selPortColor;
this.prevselect[this.prevselect.length] = pno;
this.sslot[cardnum]++;
}
}
}
}
}
}
}
this.selectPortRange = function(cardnum, portnum)
{
var sport = cardnum+"/"+portnum;
if(this.prevselect[0] == sport) {
if(this.prevselect[1]) {
this.prevselect[0] = this.prevselect[1];
var highport = parseInt(this.prevselect[0].split("/")[1]);
for(p = portnum; p < highport; p++) {
document.getElementsByName('button'+cardnum+p)[0].value =  "";
}
}
else {
document.getElementsByName('button'+cardnum+portnum)[0].value =  "";
}
this.prevselect.length -= 1;
return;
}
if(this.prevselect[1] == sport) {
this.prevselect.length -= 1;
var lowport = parseInt(this.prevselect[0].split("/")[1]);
for(p = portnum; p > lowport; p--) {
document.getElementsByName('button'+cardnum+p)[0].value =  "";
}
return;
}
switch(this.prevselect.length) {
case 0:
this.prevselect[this.prevselect.length] = sport;
document.getElementsByName('button'+cardnum+portnum)[0].style.backgroundColor =  this.selPortColor;
break;
case 1:
var card = parseInt(this.prevselect[0].split("/")[0]);
var port = parseInt(this.prevselect[0].split("/")[1]);
if(card != cardnum) {
document.getElementsByName('button'+card+port)[0].value =  "";
this.prevselect[0] = sport;
document.getElementsByName('button'+cardnum+portnum)[0].style.backgroundColor =  this.selPortColor;
break;
}
if(port > portnum) {
this.prevselect[this.prevselect.length] = this.prevselect[0];
this.prevselect[0] = sport;
for(p = portnum; p <= port; p++)
document.getElementsByName('button'+cardnum+p)[0].style.backgroundColor =  this.selPortColor;
}
else {
this.prevselect[this.prevselect.length] = sport;
for(p = port; p <= portnum; p++)
document.getElementsByName('button'+cardnum+p)[0].style.backgroundColor =  this.selPortColor;
}
break;
case 2:
var card = parseInt(this.prevselect[0].split("/")[0]);
var port0 = parseInt(this.prevselect[0].split("/")[1]);
var port1 = parseInt(this.prevselect[1].split("/")[1]);
for(p = port0; p <= port1; p++)
document.getElementsByName('button'+cardnum+p)[0].value =  "";
if(card != cardnum) {
this.prevselect[0] = sport;
this.prevselect.length -= 1;
document.getElementsByName('button'+cardnum+portnum)[0].style.backgroundColor =  this.selPortColor;
}
else {
if(portnum > port1) {
port1 = portnum;
this.prevselect[1] = sport;
}
else {
port0 = portnum;
this.prevselect[0] = sport;
}
for(p = port0; p <= port1; p++)
document.getElementsByName('button'+cardnum+p)[0].style.backgroundColor =  this.selPortColor;
}
break;
}
return;
}
this.onPortClick = function(cardnum,portnum)
{
if(this.bProgramAp) {
this.selectPortRange(cardnum, portnum);
return;
}
this.deselectOptions();
var module = 0, sport = ((WebUtil.in_array(this.build_type, "porfidio, grozdova, grappa, ouzo, palinka, amarula")) ? cardnum+"/"+module+"/"+portnum : cardnum+"/"+portnum);
var isThere = true;
for(var i=0;i < this.prevselect.length;i++)
{
if(this.prevselect[i] == sport)
{
isThere = false;
this.removeElement(i,this.prevselect);
if(this.sslot[cardnum] > 0)
this.sslot[cardnum]--;
}
}
if(isThere)
{
this.prevselect[this.prevselect.length] = sport;
this.sslot[cardnum]++;
}
var vm=document.getElementsByName('button'+cardnum+portnum)[0];
if(vm.style.backgroundColor.nospace() != this.selPortColor)
{
vm.style.backgroundColor =  this.selPortColor;
}
else
{
vm.style.backgroundColor =  this.portColor;
}
}
this.reselectPorts = function()
{
if(this.bProgramAp) {
if(!this.prevselect[0])
return;
var card = parseInt(this.prevselect[0].split("/")[0]);
var port0 = parseInt(this.prevselect[0].split("/")[1]);
document.getElementsByName('button'+card+port0)[0].style.backgroundColor =  this.selPortColor;
if(this.prevselect[1]) {
var port1 = parseInt(this.prevselect[1].split("/")[1]);
for(var i = port0+1; i <= port1; i++)
if (document.getElementsByName('button'+card+i)[0]!=null) {
document.getElementsByName('button'+card+i)[0].style.backgroundColor =  this.selPortColor;
}
}
return;
}
for(var i = 0; i < this.prevselect.length; i++) {
var p = this.prevselect[i].split("/");
var portnum = parseInt(p[1]);
var cardnum = parseInt(p[0]);
if (document.getElementsByName('button'+cardnum+portnum)[0]!=null) {
document.getElementsByName('button'+cardnum+portnum)[0].style.backgroundColor =  this.selPortColor;
}
}
}
this.onCancel = function()
{
var cancl=document.getElementById('portDetails');
cancl.innerHTML=" ";
}
this.getSelectedPorts = function()
{
return this.prevselect;
}
}
portmap = new portmap();
