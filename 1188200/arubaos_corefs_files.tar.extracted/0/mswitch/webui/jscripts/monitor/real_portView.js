var nebbioloPresent = false;
function portView ()
{
this.clearCounters = function(pno, fn)
{
var port = parseInt(pno.split("/")[1]);
var slot = parseInt(pno.split("/")[0]);
var ptype = this.getPortType(portmap, slot, port);
var dr = WebUtil.executeCommand("clear counters " + ptype + " " + pno);
if(WebUtil.isError(WebUtil.getResult(dr)))
alert("Error clearing counters");
if("activity" == fn)
this.displayActivity(pno);
else
this.displayDiagnostics(pno);
}
this.get_smp = function(i) {
var matched = i.split("/");
var slot=0, module=0, port=0;
if((portmap.build_type == "porfidio")||(portmap.build_type == "grozdova")||(portmap.build_type == "grappa")||(portmap.build_type == "ouzo")||(portmap.build_type == "palinka")||(portmap.build_type == "amarula")) {
slot   = parseInt(matched[0]);
module = parseInt(matched[1]);
port   = parseInt(matched[2]);
} else {
slot   = parseInt(matched[0]);
port   = parseInt(matched[1]);
}
return [slot, module, port];
}
this.displayMultipleDiagnostics = function(p)
{
if(this.prevselect.length <= 0) {
alert("Please select a port first");
return;
}
var mr = new Array();
var maxports = this.getMaxPorts(portmap);
for(var inti = 0; inti < portmap.sslot.length; inti++) {
if(portmap.sslot[inti] > 0) {
var dr = WebUtil.executeCommand("show private port stats " + inti + " 0 " + maxports);
if(null == dr) {
vm.innerHTML = s;
WebUtil.nonConfigShow("displayArea", true);
return;
}
mr[inti] = ApamSearch.parseCliTable(dr);
}
}
var vm = WebUtil.nonConfigShow("displayArea", false);
var s = ApamSearch.getNavigator("<H2 class='sectiontitle'\> <em>Ports > </em>Diagnostics</H2>", "portView.createPage(true)");
var maxports = this.getMaxPorts(portmap);
s += "<DIV class='genericcontainer' id='generalinfo'>";
s += "<TABLE class='datatable zebrastrip'><TBODY>";
s += "<TR><TH>Slot/Port</TH><TH>RX Errors</TH><TH>RX Runts</TH><TH>RX Giants</TH><TH>RX Throttles</TH><TH>TX Errors</TH><TH>TX Deferred</TH></TR>";
for(var j = 0; j < p.length; j++) {
var matched = this.get_smp(p[j]);
var slot=matched[0], module=matched[1], port=matched[2];
if (slot >= mr.length  || port >= mr[slot].ts[0].rows.length) {
continue;
}
var r = mr[slot].ts[0].rows[port]
if(!r) {
alert("No diagnostic information for port "+port);
break;
}
s += "<TR><TD>" +r[0]+"</TD><TD>"+r[8]+"</TD><TD>"+r[11]+"</TD><TD>"+r[12]+"</TD><TD>"+r[13]+"</TD><TD>"+r[4]+"</TD><TD>"+r[5]+"</TD></TR>";
}
s += "</TBODY></TABLE></DIV>";
vm.innerHTML = s;
WebUtil.nonConfigShow("displayArea", true);
}
this.displayDiagnostics = function(pno)
{
if(null == pno) {
this.prevselect = portmap.getSelectedPorts();
if(this.prevselect.length > 1) {
this.displayMultipleDiagnostics(this.prevselect);
return;
}
if(this.prevselect.length <= 0)
{
alert("Please select a port first");
return;
}
var pno = this.prevselect[0];
}
var port = parseInt(pno.split("/")[1]);
var vm = WebUtil.nonConfigShow("displayArea", false);
var s = ApamSearch.getNavigator("<H2 class='sectiontitle'\><em>Port " + pno + " > </em>Diagnostics</H2>", "portView.createPage(true)");
var dr = WebUtil.executeCommand("show port status " + pno);
if(null == dr) {
vm.innerHTML = s;
WebUtil.nonConfigShow("displayArea", true);
}
var mr = ApamSearch.parseCliTable(dr);
if(null != mr && mr.rs.length > 0) {
s += "<DIV class='genericcontainer' id='errorinfo'>";
s += "<DIV class='containerheader'><H3> Error Counters </H3></DIV>";
s += "<TABLE class='datatable'><TBODY>";
var w = mr.rs[10].split(" ");
s += "<TR><TD class='labelcell'>Input Error Bytes</TD><TD>" + w[4] + "</TD></TR>";
s += "<TR><TD class='labelcell'>CRC Errors</TD><TD>" + w[8] + "</TD></TR>";
s += "<TR><TD class='labelcell'>Frames</TD><TD>" + w[10] + "</TD></TR>";
var w = mr.rs[13].split(" ");
s += "<TR><TD class='labelcell'>Output Error Bytes</TD><TD>" + w[4] + "</TD></TR>";
s += "<TR><TD class='labelcell'>Deferred</TD><TD>" + w[8] + "</TD></TR>";
var w = mr.rs[14].split(" ");
s += "<TR><TD class='labelcell'>Collisions</TD><TD>" + w[4] + "</TD></TR>";
s += "<TR><TD class='labelcell'>Late Collisions</TD><TD>" + w[6] + "</TD></TR>";
s += "<TR><TD class='labelcell'>Throttles</TD><TD>" + w[9] + "</TD></TR>";
s += "</TBODY></TABLE></DIV>";
}
s += "<DIV><CENTER>";
s += "<INPUT type=\"button\" name='clear' value=\"Clear Counters\" class=\"button\"";
s += " onClick='portView.clearCounters(\""+pno+"\",\"diag\")'>";
s += "</CENTER></DIV></DIV>";
vm.innerHTML = s;
WebUtil.nonConfigShow("displayArea", true);
}
this.displayMultipleActivity = function(p)
{
if(this.prevselect.length <= 0) {
alert("Please select a port first");
return;
}
var mr = new Array();
var maxports = this.getMaxPorts(portmap);
for(var inti = 0; inti < portmap.sslot.length; inti++) {
if(portmap.sslot[inti] > 0) {
var dr = WebUtil.executeCommand("show private port stats " + inti + " 0 " + maxports);
if(null == dr) {
vm.innerHTML = s;
WebUtil.nonConfigShow("displayArea", true);
return;
}
mr[inti] = ApamSearch.parseCliTable(dr);
}
}
var vm = WebUtil.nonConfigShow("displayArea", false);
var s = ApamSearch.getNavigator("<H2 class='sectiontitle'\><em>Ports > </em>Activity</H2>", "portView.createPage(true)");
s += "<DIV class='genericcontainer' id='generalinfo'>";
s += "<TABLE class='datatable zebrastrip'><TBODY>";
s += "<TR><TH>Slot/Port</TH><TH>RX Packets</TH><TH>RX Bytes</TH><TH>TX Packets</TH><TH>TX Bytes</TH><TH>RX Multicast</TH><TH>RX Broadcast</TH></TR>";
for(var j = 0; j < p.length; j++) {
var matched = this.get_smp(p[j]);
var slot=matched[0], module=matched[1], port=matched[2];
if (slot >= mr.length  || port >= mr[slot].ts[0].rows.length) {
continue;
}
var r = mr[slot].ts[0].rows[port];
if(!r) {
alert("No activity information for port "+port);
break;
}
s += "<TR><TD>" +r[0]+"</TD><TD>"+r[6]+"</TD><TD>"+r[7]+"</TD><TD>"+r[2]+"</TD><TD>"+r[3]+"</TD><TD>"+r[9]+"</TD><TD>"+r[10]+"</TD></TR>";
}
s += "</TBODY></TABLE></DIV>";
vm.innerHTML = s;
WebUtil.nonConfigShow("displayArea", true);
}
this.displayActivity = function(pno)
{
if(null == pno) {
this.prevselect = portmap.getSelectedPorts();
if(this.prevselect.length > 1) {
this.displayMultipleActivity(this.prevselect);
return;
}
if(this.prevselect.length <= 0) {
alert("Please select a port first");
return;
}
var pno = this.prevselect[0];
}
var port = parseInt(pno.split("/")[1]);
var slot = parseInt(pno.split("/")[0]);
var ptype = this.getPortType(portmap, slot, port);
var vm = WebUtil.nonConfigShow("displayArea", false);
var s = ApamSearch.getNavigator("<H2 class='sectiontitle'\><em>Port " + pno + " > </em>Activity</H2>", "portView.createPage(true)");
var dr = WebUtil.executeCommand("show interface " + ptype + " " + pno + " counters");
if(null == dr) {
vm.innerHTML = s;
WebUtil.nonConfigShow("displayArea", true);
}
var mr = ApamSearch.parseCliTable(dr);
if(null != mr && mr.rs.length > 0) {
s += "<DIV class='genericcontainer' id='generalinfo'>";
s += "<DIV class='containerheader'><H3>In Counters</H3></DIV>";
s += "<TABLE class='datatable'><TBODY>";
var r =  mr.rs[1].split(" ");
for(var i = 0; i < r.length && r[i] == ""; i++) continue;
for(i = i+1;i < r.length && r[i] == ""; i++) continue;
s += "<TR><TD class='labelcell'>Octets</TD><TD>" + r[i] + "</TD></TR>";
for(i = i+1; i < r.length && r[i] == ""; i++) continue;
s += "<TR><TD class='labelcell'>Unicast Packets</TD><TD>" + r[i] + "</TD></TR>";
for(i = i+1; i < r.length && r[i] == ""; i++) continue;
s += "<TR><TD class='labelcell'>Multicast Packets</TD><TD>" + r[i] + "</TD></TR>";
for(i = i+1; i < r.length && r[i] == ""; i++) continue;
s += "<TR><TD class='labelcell'>Broadcast Packets</TD><TD>" + r[i] + "</TD></TR>";
s += "</TBODY></TABLE></DIV>";
}
if(null != mr && mr.rs.length > 0) {
s += "<DIV class='genericcontainer' id='generalinfo'>";
s += "<DIV class='containerheader'><H3>Out Counters</H3></DIV>";
s += "<TABLE class='datatable'><TBODY>";
var r =  mr.rs[3].split(" ");
for(var i = 0; i < r.length && r[i] == ""; i++) continue;
for(i = i+1;i < r.length && r[i] == ""; i++) continue;
s += "<TR><TD class='labelcell'>Octets</TD><TD>" + r[i] + "</TD></TR>";
for(i = i+1;i < r.length && r[i] == ""; i++) continue;
s += "<TR><TD class='labelcell'>Unicast Packets</TD><TD>" + r[i] + "</TD></TR>";
for(i = i+1;i < r.length && r[i] == ""; i++) continue;
s += "<TR><TD class='labelcell'>Multicast Packets</TD><TD>" + r[i] + "</TD></TR>";
for(i = i+1;i < r.length && r[i] == ""; i++) continue;
s += "<TR><TD class='labelcell'>Broadcast Packets</TD><TD>" + r[i] + "</TD></TR>";
s += "</TBODY></TABLE></DIV>";
}
s += "<DIV><CENTER>";
s += "<INPUT type=\"button\" name='clear' value=\"Clear Counters\" class=\"button\"";
s += " onClick='portView.clearCounters(\""+pno+"\",\"activity\")'>";
s += "</CENTER></DIV></DIV>";
vm.innerHTML = s;
WebUtil.nonConfigShow("displayArea", true);
}
this.displayMultipleStatus = function(p)
{
if(this.prevselect.length <= 0) {
alert("Please select a port first");
return;
}
var mr = new Array();
var maxports = this.getMaxPorts(portmap);
for(var inti = 0; inti < portmap.sslot.length; inti++) {
if(portmap.sslot[inti] > 0) {
var dr = WebUtil.executeCommand("show private port status " + inti + " 0 " + maxports);
if(null == dr) {
vm.innerHTML = s;
WebUtil.nonConfigShow("displayArea", true);
return;
}
mr[inti] = ApamSearch.parseCliTable(dr);
}
}
var vm = WebUtil.nonConfigShow("displayArea", false);
var s = ApamSearch.getNavigator("<H2 class='sectiontitle'\><em>Ports > </em>Status</H2>", "portView.createPage(true)");
s += "<DIV class='genericcontainer' id='generalinfo'>";
s += "<TABLE class='datatable zebrastrip'><TBODY>";
s += "<TR><TH>Slot/Port</TH><TH>Admin Status</TH><TH>Operational Status</TH></TR>";
for(var j = 0; j < p.length; j++) {
var matched = this.get_smp(p[j]);
var slot=matched[0], module=matched[1], port=matched[2];
if (slot >= mr.length  || port >= mr[slot].ts[0].rows.length) {
continue;
}
var r = mr[slot].ts[0].rows[port];
if(!r) {
alert("No status information for port "+port);
break;
}
s += "<TR><TD>" +r[0]+"</TD><TD>"+r[2]+"</TD><TD>"+r[3]+"</TD></TR>";
}
s += "</TBODY></TABLE></DIV>";
vm.innerHTML = s;
WebUtil.nonConfigShow("displayArea", true);
}
this.getPortType = function (portmap, slot, port)
{
var ptype = "fastethernet";
if(portmap.model == "Aruba5000"
|| portmap.model == "Aruba6000"
|| portmap.model == "Aruba3200"
|| portmap.model == "Aruba3400"
|| portmap.model == "Aruba3600"
|| portmap.model == "Aruba650"
|| portmap.model == "Aruba651"
|| portmap.model == "Aruba652"
|| portmap.model == "Aruba653"
|| portmap.model == "Aruba2400"
|| portmap.model == "Aruba2424"
|| portmap.model == "Aruba2450"
|| portmap.model == "Aruba24E")
{
if (portmap.gecard[slot] == true || portmap.cardtypes[slot] == "M3mk1") {
ptype = "gigabitethernet";
} else {
if (portmap.model == "Aruba3200" ||  portmap.model == "Aruba3400"
|| portmap.model == "Aruba3600" || portmap.model == "Aruba650"
|| portmap.model == "Aruba651" || portmap.model == "Aruba652"
|| portmap.model == "Aruba653") {
ptype = "gigabitethernet";
} else
ptype = (port <= 23)? "fastethernet" : "gigabitethernet";
}
} else if ((portmap.build_type == "porfidio")||(portmap.build_type == "grozdova")||(portmap.build_type == "grappa")||(portmap.build_type == "ouzo")||(portmap.build_type == "palinka")||(portmap.build_type == "amarula")) {
ptype = "gigabitethernet";
} else if (portmap.model == "Aruba200") {
ptype = (port < 1)? "fastethernet" : "gigabitethernet";
} else {
ptype = (port <= 7)? "fastethernet" : "gigabitethernet";
}
return ptype;
}
this.displayStatus = function()
{
this.prevselect = portmap.getSelectedPorts();
if(this.prevselect.length > 1) {
this.displayMultipleStatus(this.prevselect);
return;
}
if(this.prevselect.length <= 0) {
alert("Please select a port first");
return;
}
var pno = this.prevselect[0];
var port = parseInt(pno.split("/")[1]);
var slot = parseInt(pno.split("/")[0]);
var ptype = this.getPortType(portmap, slot, port);
var vm = WebUtil.nonConfigShow("displayArea", false);
var s = ApamSearch.getNavigator("<H2 class='sectiontitle'\><em>Port " + pno + " > </em>Status</H2>", "portView.createPage(true)");
s += "<TABLE><TR><TD vlaign='top'>";
var dr = WebUtil.executeCommand("show port status " + pno);
if(null == dr) {
s += "</TD></TR></TABLE>";
vm.innerHTML = s;
WebUtil.nonConfigShow("displayArea", true);
}
var mr = ApamSearch.parseCliTable(dr);
if(null != mr && mr.rs.length > 0) {
s += "<DIV class='genericcontainer' id='generalinfo'>";
s += "<DIV class='containerheader'><H3>General</H3></DIV>";
s += "<TABLE class='datatable'><TBODY>";
var lpart = mr.rs[0].split(",");
var w = lpart[0].split(" ");
s += "<TR><TD class='labelcell'>Administrative Status</TD><TD>";
var t = ("up" == w[3])? "Enabled" : "Disabled";
s += t + "</TD></TR>";
w = lpart[1].split(" ");
s += "<TR><TD class='labelcell'>Operational Status</TD><TD>";
t = ("up" == w[4])? "Up" : "Down";
s += t+"</TD></TR>";
var w = mr.rs[6].split("counters");
s += "<TR><TD class='labelcell'>Counters Last Cleared</TD><TD>";
t = (w[1])? w[1] : " ";
s += t+"</TD></TR>";
var w = mr.rs[7].split("changed");
s += "<TR><TD class='labelcell'>Link Status Last Changed</TD><TD>";
t = (w[1])? w[1] : " ";
s += t + "</TD></TR>";
s += "</TBODY></TABLE></DIV></TD>";
}
var dr = WebUtil.executeCommand("show spanning-tree interface " + ptype + " " + pno);
if(null == dr) {
vm.innerHTML = s;
WebUtil.nonConfigShow("displayArea", true);
}
var mr = ApamSearch.parseCliTable(dr);
if(null != mr && mr.rs.length > 0) {
s += "<TD valign='top'><DIV class='genericcontainer' id='stpinfo'>";
s += "<DIV class='containerheader'><H3>Spanning Tree</H3></DIV>";
s += "<TABLE class='datatable'><TBODY>";
var lines =  mr.rs[0].split("\n");
var value = " ";
var role = "";
for(var i=0;i<lines.length;i++) {
if(lines[i].match(/Spanning tree is (.*)/)) {
value = RegExp.$1;
}
if(lines[i].match(/Spanning-Tree is (.*) for/)) {
value = RegExp.$1;
} else if (lines[i].match(/Role (.*)/)){
role = RegExp.$1;
break;
}
}
s += "<TR><TD class='labelcell'>Status</TD><TD>";
s += value+"</TD></TR>";
s += "<TR><TD class='labelcell'>Role</TD><TD>";
s += role+"</TD></TR>";
s += "</TBODY></TABLE>";
}
s += "</TD></TR></TABLE>";
vm.innerHTML = s;
WebUtil.nonConfigShow("displayArea", true);
}
this.getMaxPorts= function (portmap)
{
switch (portmap.model) {
case "Aruba5000":
case "Aruba6000":
case "Aruba2400":
case "Aruba2424":
case "Aruba2450":
case "Aruba24E":
return 26;
case "Aruba200":
return 2;
case "ArubaSC3":
return 12;
default:
return portmap.getEndPort();
}
}
this.displayMultipleProfile = function(p)
{
if(this.prevselect.length <= 0) {
alert("Please select a port first");
return;
}
var mr = new Array();
var maxports = this.getMaxPorts(portmap);
for(var inti = 0; inti < portmap.sslot.length; inti++) {
if(portmap.sslot[inti] > 0) {
var dr = WebUtil.executeCommand("show private port status " + inti + " 0 " + maxports);
if(null == dr) {
vm.innerHTML = s;
WebUtil.nonConfigShow("displayArea", true);
return;
}
mr[inti] = ApamSearch.parseCliTable(dr);
}
}
var vm = WebUtil.nonConfigShow("displayArea", false);
var s = ApamSearch.getNavigator("<H2 class='sectiontitle'\><em>Ports > </em>Profile</H2>", "portView.createPage(true)");
s += "<DIV class='genericcontainer' id='generalinfo'>";
s += "<TABLE class='datatable zebrastrip'><TBODY>";
s += "<TR><TH>Slot/Port</TH><TH>Type</TH><TH>POE</TH><TH>Trusted</TH><TH>Mode</TH></TR>";
for(var j = 0; j < p.length; j++) {
var matched = this.get_smp(p[j]);
var slot=matched[0], module=matched[1], port=matched[2];
if (slot >= mr.length  || port >= mr[slot].ts[0].rows.length) {
continue;
}
var r = mr[slot].ts[0].rows[port];
if(!r) {
alert("No profile information for port "+port);
break;
}
s += "<TR><TD>" +r[0]+"</TD><TD>"+r[1]+"</TD><TD>"+r[4]+"</TD><TD>"+r[5]+"</TD><TD>"+r[7]+"</TD></TR>";
}
s += "</TBODY></TABLE></DIV>";
vm.innerHTML = s;
WebUtil.nonConfigShow("displayArea", true);
}
this.displayProfile = function()
{
this.prevselect = portmap.getSelectedPorts();
if(this.prevselect.length > 1) {
this.displayMultipleProfile(this.prevselect);
return;
}
if(this.prevselect.length <= 0) {
alert("Please select a port first");
return;
}
var pno = this.prevselect[0];
var port = parseInt(pno.split("/")[1]);
var slot = parseInt(pno.split("/")[0]);
var ptype = this.getPortType(portmap, slot, port);
var vm = WebUtil.nonConfigShow("displayArea", false);
var s = ApamSearch.getNavigator("<H2 class='sectiontitle'\><em>Port " + pno + " > </em>Profile</H2>", "portView.createPage(true)");
var dr = WebUtil.executeCommand("show port status " + pno);
if(null == dr) {
vm.innerHTML = s;
WebUtil.nonConfigShow("displayArea", true);
}
var t, mr = ApamSearch.parseCliTable(dr);
if(null != mr && mr.rs.length > 0) {
s += "<DIV class='genericcontainer' id='generalinfo'>";
s += "<DIV class='containerheader'><H3>General</H3></DIV>";
s += "<TABLE class='datatable'><TBODY>";
var lpart = mr.rs[1].split(",");
var w = lpart[0].match(/(Hardware is) (.*)/);
s += "<TR><TD class='labelcell'>Port Type</TD><TD>" + w[2]+ "</TD></TR>";
w = lpart[1].split(" ");
s += "<TR><TD class='labelcell'>MAC Address</TD><TD>" + w[3] + "</TD></TR>";
var w = mr.rs[2].split(":");
s += "<TR><TD class='labelcell'>Description</TD><TD>" + w[1].substr(1) + "</TD></TR>";
var lpart = mr.rs[3].split(", ");
var w = lpart[0].split(" ");
s += "<TR><TD class='labelcell'>Encapsulation</TD><TD>" + w[1] + "</TD></TR>";
var w = lpart[1].split(" ");
s += "<TR><TD class='labelcell'>Loopback</TD><TD>";
t = ("not" == w[1])? "Not set" : "Set";
s += t + "</TD></TR>";
var dup_sp = mr.rs[4].match(/Duplex \((.*)\)\, speed \((.*)\)/);
var _duplex,_speed;
if(dup_sp != null) {
_duplex = (dup_sp[1]) ? dup_sp[1] : "AUTO";
_speed  = (dup_sp[2]) ? dup_sp[2] : "AUTO";
} else if(dup_sp = mr.rs[4].match(/speed \((.*)\)/)) {
_speed  = (dup_sp[1]) ? dup_sp[1] : "AUTO";
_duplex = "AUTO";
}
if(_duplex != null)
s += "<TR><TD class='labelcell'>Duplex</TD><TD>" + _duplex + "</TD></TR>";
s += "<TR><TD class='labelcell'>Speed</TD><TD>" + _speed + "</TD></TR>";
var lpart = mr.rs[5].split(", ");
var w = lpart[0].split(" ");
s += "<TR><TD class='labelcell'>MTU</TD><TD>" + w[1] + "bytes </TD></TR>";
var w = lpart[1].split(" ");
s += "<TR><TD class='labelcell'>Bandwidth</TD><TD>" + w[2] + " Mbits </TD></TR>";
var w = mr.rs[15].split(" ");
s += "<TR><TD class='labelcell'>Trusted</TD><TD>";
t = (w[3].match("NOT"))? "No" : "Yes";
s += t + "</TD></TR>";
if("fastethernet" == ptype || "gigabitethernet" == ptype) {
var POE_val = null;
if(mr.rs[16]!=null && (POE_val = mr.rs[16].match(/POE Status of the port is (.*)/))) {
s += "<TR><TD class='labelcell'>POE</TD><TD>";
t = JsspCore.trim(POE_val[1].toLowerCase())
t = t.charAt(0).toUpperCase() + t.slice(1).toLowerCase();
s += t+"</TD></TR>";
}
var w;
if(mr.rs[17]!=null) {
w = mr.rs[17].split(" ");
} else if(mr.rs[16] != null) {
w = mr.rs[16].split(" ");
}
s += "<TR><TD class='labelcell'>Mode</TD><TD>";
t = (null != w[4].match("acc"))? "Access" : "Trunk";
s += t + "</TD></TR>";
}
else {
var md="unknown";
s += "<TR><TD class='labelcell'>Mode</TD><TD>";
if(mr.rs[16]!=null)
var w = mr.rs[16].split(" ");
if(w[4]=='access')
md="Access";
if(w[4]=='trunk')
md="Trunk"
if(md!="unknown")
{
s += md + "</TD></TR>";
}
else
{
if(mr.rs[17]!=null)
{
var w = mr.rs[17].split(" ");
if(w[4]=='access')
md="Access";
if(w[4]=='trunk')
md="Trunk"
}
s += md + "</TD></TR>";
}
}
s += "</TBODY></TABLE></DIV>";
}
var dr = WebUtil.executeCommand("show spanning-tree interface " + ptype + " " + pno);
if(null == dr) {
vm.innerHTML = s;
WebUtil.nonConfigShow("displayArea", true);
}
var mr = ApamSearch.parseCliTable(dr);
if(null != mr && mr.rs.length > 0 && mr.rs[0].split("\n").length >= 7) {
s += "<DIV class='genericcontainer' id='stpinfo'>";
s += "<DIV class='containerheader'><H3>Spanning Tree</H3></DIV>";
s += "<TABLE class='datatable'><TBODY>";
var lines =  mr.rs[0].split("\n");
var lpart = lines[2].split(",");
var w = lpart[0].split(" ");
s += "<TR><TD class='labelcell'>Port Path Cost</TD><TD>";
t = (w[3])? w[3] : " ";
s += t+"</TD></TR>";
var w = lpart[1].split(" ");
s += "<TR><TD class='labelcell'>Port Priority</TD><TD>";
t = (w[3])? w[3] : " ";
s += t + "</TD></TR>";
var w = lines[5].split(" ");
s += "<TR><TD class='labelcell'>Designated Root Priority</TD><TD>"+ w[4] + "</TD></TR>";
s += "<TR><TD class='labelcell'>Designated Root Address</TD><TD>"+w[6]+"</TD></TR>";
var w = lines[6].split(" ");
s += "<TR><TD class='labelcell'>Designated Port Priority</TD><TD>"+w[4]+"</TD></TR>";
s += "<TR><TD class='labelcell'>Designated Port Address</TD><TD>"+w[6]+"</TD></TR>";
var lpart = lines[7].split(",");
var w = lpart[0].split(" ");
s += "<TR><TD class='labelcell'>Designated Port</TD><TD>"+w[3]+"</TD></TR>";
var w = lpart[1].split(" ");
s += "<TR><TD class='labelcell'>Path Cost</TD><TD>"+ w[3]+"</TD></TR>";
var lpart = lines[8].split(",");
var w = lpart[0].split(" ");
s += "<TR><TD class='labelcell'>Message Time Timer</TD><TD>"+ w[3]+"</TD></TR>";
var w = lpart[1].split(" ");
s += "<TR><TD class='labelcell'>Forward Delay Timer</TD><TD>"+ w[3]+"</TD></TR>";
var w = lpart[2].split(" ");
s += "<TR><TD class='labelcell'>Hold Timer</TD><TD>"+w[2]+"</TD></TR>";
var drole = "Designated";
var bpdurx = "0";
var bpdutx = "0";
if(mr.rs[0].match(/Role (.*)\n/)) {
drole=RegExp.$1.toLowerCase();
}
if(mr.rs[0].match(/BPDUs received (\d+), sent (\d+)/)) {
bpdurx = RegExp.$1;
bpdutx = RegExp.$2;
}
s += "<TR><TD class='labelcell'>Point to point</TD><TD>enabled</TD></TR>";
s += "<TR><TD class='labelcell'>Role</TD><TD>"+drole+"</TD></TR>";
s += "<TR><TD class='labelcell'>BpduGuard</TD><TD>"+lines[4].split(" ")[1]+"</TD></TR>";
s += "<TR><TD class='labelcell'>BPDU Received</TD><TD>"+bpdurx+"</TD></TR>";
s += "<TR><TD class='labelcell'>BPDU Sent</TD><TD>"+bpdutx+"</TD></TR>";
s += "</TBODY></TABLE>";
}
vm.innerHTML = s;
WebUtil.nonConfigShow("displayArea", true);
}
this.reselectPorts = function()
{
pno = portmap.getSelectedPorts();
}
this.display = function(bBack)
{
WebUtil.nonConfigShow("sidenavcontainer", false);
var vm = WebUtil.nonConfigShow("displayArea", false);
ApView.createSideTree("Ports");
WebUtil.nonConfigShow("sidenavcontainer", true);
this.createPage(bBack);
}
this.createPage = function(bBack)
{
var vm = document.getElementById("displayArea", false);
vm.innerHTML= portmap.getHTML(true, "<em> "+WebUtil.switchKeyword+" > </em>Ports");
if("" == vm.innerHTML) {
alert("Server returned error");
return;
}
if(true == bBack)
portmap.reselectPorts();
WebUtil.nonConfigShow("displayArea", true);
this.addToolbar();
WebUtil.sortOptions(document.getElementsByName("adminstateoption")[0]);
WebUtil.sortOptions(document.getElementsByName("operstateoption")[0]);
WebUtil.sortOptions(document.getElementsByName("portmodeoption")[0]);
WebUtil.sortOptions(document.getElementsByName("vlanselection")[0]);
WebUtil.sortOptions(document.getElementsByName("trustedoption")[0]);
}
this.addToolbar = function()
{
var s = "<CENTER><TABLE><TBODY>";
s += "<TR><TD>";
s += "<INPUT type=\"button\" name='Status' value=\"Status\" class=\"button\" onClick = 'portView.displayStatus()'>";
s += "</TD><TD>";
s += "<INPUT type=\"button\" name='Profile' value=\"Profile\" class=\"button\" onClick = 'portView.displayProfile()'>";
s += "</TD><TD>";
s += "<INPUT type=\"button\" name='Activity' value=\"Activity\" class=\"button\" onClick='portView.displayActivity(null)'>";
s += "</TD><TD>";
s += "<INPUT type=\"button\" name='Diagnostics' value=\"Diagnostics\" class=\"button\" onClick='portView.displayDiagnostics(null)'>";
s += "<INPUT type=\"button\" name='LLDP Statistics' value=\"LLDP Statistics\" class=\"button\" onClick='portView.displayLLDPstatistics(null)'>";
s += "</TD></TR></TBODY></TABLE></CENTER>";
var div = document.getElementById("toolbar");
if(div) {
div.innerHTML = s;
WebUtil.nonConfigShow("toolbar", true);
}
}
this.displayLLDPstatistics = function(pno){
if(null == pno) {
this.prevselect = portmap.getSelectedPorts();
if(this.prevselect.length > 0) {
var p = this.prevselect;
var portno = this.prevselect[0];
var port = parseInt(portno.split("/")[1]);
var slot = parseInt(portno.split("/")[0]);
var ptype = this.getPortType(portmap, slot, port);
var vm = WebUtil.nonConfigShow("displayArea", false);
var s = ApamSearch.getNavigator("<H2 class='sectiontitle'\><em>Ports > </em>LLDP Statistics</H2>", "portView.createPage(true)");
s += "<DIV class='genericcontainer' id='generalinfo'><div class='containerheader'><h3>LLDP Neighbor</h3></div>";
s += "<TABLE class='datatable zebrastrip'><TBODY>";
s += "<TR><TH>Interface</TH><TH>Neighbor ID</TH><TH>Capability</TH><TH>Remote intf</TH><TH>Expiry-Time (Secs)</TH><TH>System Name</TH></TR>";
if(p.length >1)
var dataNode = portView.getLLDPData("show lldp neighbor");
else
var dataNode = portView.getLLDPData("show lldp neighbor interface " + ptype + " " +this.prevselect[0]);
if(dataNode != null){
var data = dataNode.childNodes[2].childNodes;
var pLen = p.length;
var portNo = "";
var dataLength = data.length;
for(var i=1;i<dataLength;i++){
if(data[i].childNodes[0].firstChild.nodeValue.match(new RegExp("GE(.*)")))
portNo = RegExp.$1;
if(data[i].childNodes[0].firstChild.nodeValue.match(new RegExp("FE(.*)")))
portNo = RegExp.$1;
for(var j=0;j<pLen;j++){
if(portNo == p[j])
s += "<TR><TD>" +data[i].childNodes[0].firstChild.nodeValue+"</TD><TD>"+data[i].childNodes[1].firstChild.nodeValue+"</TD><TD>"+data[i].childNodes[2].firstChild.nodeValue+"</TD><TD>"+data[i].childNodes[3].firstChild.nodeValue+"</TD><TD>"+data[i].childNodes[4].firstChild.nodeValue+"</TD><TD>"+data[i].childNodes[5].firstChild.nodeValue+"</TD></TR>";
}
}
}
s += "</TBODY></TABLE>";
s += "<br><br><DIV><CENTER>";
s += "<INPUT type=\"button\" name='clear' value=\"Clear Neighbors\" class=\"button\"";
s += " onClick='portView.clearNeighbors()'>";
s += "</CENTER></DIV>";
s += "<br><br><div class='containerheader'><h3>LLDP Statistics</h3></div>";
s += "<TABLE class='datatable zebrastrip'><TBODY>";
s += "<TR><TH>Interface</TH><TH>Received</TH><TH>Unknown TLVs</TH><TH>Malformed</TH><TH>Transmitted</TH></TR>";
if(p.length >1)
dataNode = portView.getLLDPData("show lldp statistics");
else
dataNode = portView.getLLDPData("show lldp statistics interface " + ptype + " " +this.prevselect[0]);
if(dataNode != null){
var data = dataNode.childNodes[0].childNodes;
var pLen = p.length;
var portNo = "";
var dataLength = data.length;
for(var i=1;i<dataLength;i++){
if(data[i].childNodes[0].firstChild.nodeValue.match(new RegExp("GE(.*)")))
portNo = RegExp.$1;
if(data[i].childNodes[0].firstChild.nodeValue.match(new RegExp("FE(.*)")))
portNo = RegExp.$1;
for(var j=0;j<pLen;j++){
if(portNo == p[j])
s += "<TR><TD>" +data[i].childNodes[0].firstChild.nodeValue+"</TD><TD>"+data[i].childNodes[1].firstChild.nodeValue+"</TD><TD>"+data[i].childNodes[2].firstChild.nodeValue+"</TD><TD>"+data[i].childNodes[3].firstChild.nodeValue+"</TD><TD>"+data[i].childNodes[4].firstChild.nodeValue+"</TD></TR>";
}
}
}
s += "</TBODY></TABLE>";
s += "<br><br><DIV><CENTER>";
s += "<INPUT type=\"button\" name='clear' value=\"Clear Statistics\" class=\"button\"";
s += " onClick='portView.clearStatistics()'>";
s += "</CENTER></DIV>";
s += "</DIV>";
vm.innerHTML = s;
WebUtil.nonConfigShow("displayArea", true);
return;
}
if(this.prevselect.length <= 0) {
alert("Please select a port first");
return;
}
}
}
this.clearNeighbors = function(){
var portCount = portmap.getEndPort(1);
var portno = this.prevselect[0];
var port = parseInt(portno.split("/")[1]);
var slot = parseInt(portno.split("/")[0]);
var ptype = this.getPortType(portmap, slot, port);
if(this.prevselect.length == portCount)
portView.clearLLDP("clear lldp neighbors");
else{
var pLen = this.prevselect.length;
for(var j=0;j<pLen;j++){
portView.clearLLDP("clear lldp neighbors interface " + ptype + " " +this.prevselect[j]);
}
}
this.displayLLDPstatistics();
}
this.clearStatistics = function(){
var portCount = portmap.getEndPort(1);
if(this.prevselect.length < portCount){
var portno = this.prevselect[0];
var port = parseInt(portno.split("/")[1]);
var slot = parseInt(portno.split("/")[0]);
var ptype = this.getPortType(portmap, slot, port);
var pLen = this.prevselect.length;
for(var j=0;j<pLen;j++){
portView.clearLLDP("clear lldp statistics interface " + ptype + " " +this.prevselect[j]);
}
}
else if(this.prevselect.length == portCount){
portView.clearLLDP("clear lldp statistics");
}
this.displayLLDPstatistics();
}
this.clearLLDP = function(cmd){
var xDoc = WebUtil.execXml (WebUtil.execCommandContextXml +"?"+cmd);
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode))
{
alert ("Error in clearing lldp details");
return null;
}
}
this.getLLDPData = function(cmd){
var xDoc = WebUtil.execXml (WebUtil.execCommandContextXml +"?"+cmd);
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode))
{
alert ("Error getting lldp Statistics");
return null;
}
if (dataNode != null)
{
return dataNode;
}
}
}
portView = new portView();
function Inventory ()
{
this.getSoftwareInfo = function()
{
var s = "";
var hn = "";
var xDoc1 = WebUtil.execXml("/screens/cmnutil/changeHostName.xml");
var dataNode1 = null;
if (xDoc1 != null)
dataNode1 = WebUtil.getResult (xDoc1);
if (WebUtil.isError (dataNode1))
{
alert("Error in getting hostname");
return;
}
if(dataNode1 != null)
{
hn = " ";
if(dataNode1.childNodes.length && dataNode1.childNodes[0].nodeValue != null)
{
hn = dataNode1.childNodes[0].nodeValue;
}
}
var obj = WebUtil.getShowVersion();
var ni = 1;
s += "<DIV id='hardwareinfo' class='groupcontainer'>";
s += "<DIV class='groupcontainerheader'><H3>Software Information</H3></DIV>";
s += "<TABLE><TR><TD valign='top'>";
s += "<DIV class='genericcontainer' id='swinfo'>";
s += "<DIV class='containerheader'><H3>General</H3></DIV>";
s += "<TABLE class='datatable' id='supertable'><TBODY>";
s += "<TR><TD class='labelcell'>"+WebUtil.switchKeyword+" Name</TD><TD>" + hn + "</TD></TR>";
s += "<TR><TD class='labelcell'>"+WebUtil.switchKeyword+" Model</TD><TD>"+obj.model+"</TD></TR>";
s += "<TR><TD class='labelcell'>ZZNAMEZZ Version </TD><TD>" + obj.version + "</TD></TR>";
s += "<TR><TD class='labelcell'>Compiled</TD><TD>" + obj.compiled + "</TD></TR>";
s += "<TR><TD class='labelcell'>ROM</TD><TD>" + obj.rom+"</TD></TR>";
s += "<TR><TD class='labelcell'>"+WebUtil.switchKeyword+" Uptime</TD><TD>" + obj.uptime + "</TD></TR>";
s += "<TR><TD class='labelcell'>Processor</TD><TD>" + obj.proc + "</TD></TR>";
s += "<TR><TD class='labelcell'>Memory</TD><TD>" + obj.memsize + "</TD></TR>";
s += "<TR><TD class='labelcell'>System Flash</TD><TD>" + obj.systemflash + "</TD></TR>";
s += "</TBODY></TABLE></DIV></TD>";
if (WebUtil.isLicenseKeyInstalled(WebUtil.WLAN_SW))
{
var dr = WebUtil.execXml(WebUtil.execCommandContextXml + "?show keys");
if(null != dr) {
var mr = WebUtil.parseCliTable(dr);
s += "<TD valign='top'><DIV class='genericcontainer' id='keyinfo'>";
s += "<DIV class='containerheader'><H3>Service Status and Current Limits</H3></DIV>";
s += "<TABLE class='datatable' id='keytable'><TBODY>";
var i;
for (i = 0; i < mr[0].rows.length; i++)
{
s += "<TR><TD class='labelcell'>" + mr[0].rows[i][0] + "</TD><TD>" + mr[0].rows[i][1] + "</TD></TR>";
}
s += "</TBODY></TABLE></DIV></TD></TR>";
}
}
s += "</TABLE></DIV>";
s += "<DIV id='hardwareinfo' class='groupcontainer'>";
s += "<DIV class='groupcontainerheader'><H3>Image Versions</H3></DIV>";
s += "<TABLE><TR><TD valign='top'>";
s += "<DIV class='genericcontainer' id='swinfo'>";
s += ImageMgmt.show(null, {"title":false});
s += "</DIV></TABLE></DIV></DIV>";
return s;
}
function nvp (name, value)
{
this.name=name;
this.value=value;
}
this.isAllowedModelList = function(m) {
var model_array = {
"Aruba650":true, "Aruba651":true, "Aruba652":true,
"Aruba653":true, "Aruba620":true
};
var r = (model_array[m]) ? model_array[m] : false;
return r;
}
this.convertArrayEntityObj = function(arr, model)
{
var entObj=new Object();
entObj.numofCards=0;
entObj.cards=new Array();
entObj.bkplne=null;
entObj.peri=null;
entObj.env=null;
var lastLabel = "";
var re = new RegExp("^[\ ]*(.*)[\t]:[\ ](.*)$");
var subre = new RegExp("^[\t]*:[\ ](.*)$");
var lcre = new RegExp("^Line Card ([0-9])");
var lcobjre = new RegExp("^Line Card ([0-9]) (.*)");
var fre = new RegExp("^Fan  [0-9] (.*)");
var ftre = new RegExp("^Fan Tray (.*)");
var grhf = new RegExp("^(.*)[\s]*:(.*)");
var psre = new RegExp("^Power Supply (.*)");
var bpre = new RegExp("Back Plane (.*)");
var truf = new RegExp(/(.*)[\s]+:$/);
var vre = new RegExp("(.*) [0-9].[0-9][0-9]V");
var subvalre = new RegExp(/^(.*)[\s]+(.*) (C|RPM|mV)$/);
var vas = new RegExp(/(.*) [0-9].[0-9]+V sense/);
var avik = new RegExp(/(.*) (?=Temp)+.(.*) (?=C)/);
var scObj=new Array();
var fanps=null;
for (var i=0; i<arr.length; i++)
{
if (arr[i].firstChild.nodeValue==null)
continue;
if(arr[i].firstChild.nodeValue.match(vas)){
var nodeValue = arr[i].firstChild.nodeValue;
var vas_label = RegExp.$1;
var van = vas_label.length;
var vas_val1  = nodeValue.substring(van);
var disp_l = WebUtil.trimString(vas_label.replace(":", ""));
scObj[scObj.length]=new nvp(disp_l, (vas_val1));
}else if (arr[i].firstChild.nodeValue.match(avik)){
var nodeValue = arr[i].firstChild.nodeValue;
var avik_label = RegExp.$1;
var kal = avik_label.length;
var avik_val1  = nodeValue.substring(kal);
var disp_l = WebUtil.trimString(avik_label.replace(":", ""));
scObj[scObj.length]=new nvp(disp_l, (avik_val1));
}else if (arr[i].firstChild.nodeValue.match(truf)){
var nodeValue = arr[i].firstChild.nodeValue;
var truf_label = RegExp.$1;
var truf_val1 = RegExp.$2
var disp_l = WebUtil.trimString(truf_label.replace(":", ""));
scObj[scObj.length]=new nvp('<b>' + disp_l + '</b>', (truf_val1));
}else if (arr[i].firstChild.nodeValue.match(subre)) {
val=RegExp.$1;
if(val.match(subvalre)) {
var subval_label = RegExp.$1;
var subval_val1  = RegExp.$2;
var disp_l = WebUtil.trimString(subval_label.replace(":", ""));
scObj[scObj.length]=new nvp(disp_l, (subval_val1));
} else if (val.match(grhf)){
var grhf_label = RegExp.$1;
var grhf_val1  = RegExp.$2;
var disp_l = WebUtil.trimString(grhf_label.replace(":",""));
scObj[scObj.length]=new nvp(disp_l, (grhf_val1));
}else {
scObj[scObj.length]=new nvp("", val);
}
} else if (arr[i].firstChild.nodeValue.match(re))
{
var name=RegExp.$1;
var val=RegExp.$2;
if(this.isAllowedModelList(model)) {
entObj.scslot = 0;
if(!entObj.cards[0]){
entObj.cards[0] = new Array();
}
scObj=entObj.cards[0];
entObj.numofCards++;
}
if (name.match("Supervisor Card slot")) {
entObj.scslot=val;
entObj.cards[parseInt(val)]=new Array;
scObj=entObj.cards[parseInt(val)];
entObj.numofCards++;
}
else if (name.match("Supervisor FPGA"))
scObj[scObj.length]=new nvp("FPGA Revision", val);
else if (name.match("System Serial#"))
scObj[scObj.length]=new nvp("System Serial Number", val);
else if (name.match("CPU Card Serial#"))
scObj[scObj.length]=new nvp("CPU Card Serial Number", val);
else if (name.match("CPU Card Assembly#"))
scObj[scObj.length]=new nvp("CPU Card Assembly Number", val);
else if (name.match("CPU Card Revision"))
scObj[scObj.length]=new nvp("CPU Card Revision Number", val);
else if (name.match("Interface Card Serial#"))
scObj[scObj.length]=new nvp("Interface Card Serial Number", val);
else if (name.match("Interface Card Assembly#"))
scObj[scObj.length]=new nvp("Interface Card Assembly Number", val);
else if (name.match("Interface Card Revision"))
scObj[scObj.length]=new nvp("Interface Card Revision Number", val);
else if (name.match("SC[\ ]*Assembly#"))
scObj[scObj.length]=new nvp("SC Assembly Number", val);
else if (name.match("SC[\ ]*Serial#"))
scObj[scObj.length]=new nvp("SC Serial Number", val);
else if (name.match("SC[\ ]*Model#"))
scObj[scObj.length]=new nvp("SC Model Number", val);
else if (name.match("Crypto Assembly#"))
scObj[scObj.length]=new nvp("Crypto Assembly Number", val);
else if (name.match("Crypto Serial#"))
scObj[scObj.length]=new nvp("Crypto Serial Number", val);
else if (name.match("Mgmt Port HW MAC Addr"))
scObj[scObj.length]=new nvp("Management Port HW MAC Address", val);
else if (name.match("HW MAC Addr"))
scObj[scObj.length]=new nvp(WebUtil.switchKeyword + " Base MAC Address", val);
else if (name.match("CPLD Version"))
scObj[scObj.length]=new nvp("CPLD Version Number", val);
else if (name.match("PEER Supervisor Card"))
scObj[scObj.length]=new nvp("Peer Supervisor Card", val);
else if (name.match("Pinot Card Temp")) {
lastLabel = "Pinot Card Temperatures";
scObj[scObj.length]=new nvp(lastLabel, val);
} else if (name.match("M3mrk1 Card Volt")) {
nebbioloPresent = true;
entObj.scslot = 0;
entObj.cards[0] = new Array();
entObj.numofCards++;
scObj[scObj.length]=new nvp(lastLabel, val);
} else if (name.match("M3mrk1 Card Temp")) {
nebbioloPresent = true;
lastLabel = "M3mrk1 Card Temperatures";
scObj[scObj.length]=new nvp(lastLabel, val);
} else if (name.match("Optical Card"))
scObj[scObj.length]=new nvp(name, val);
else if (name.match(lcre))
{
var slot = parseInt(RegExp.$1);
if (entObj.cards==null) entObj.cards=new Array();
if (name.match(lcobjre))
{
subname = RegExp.$2;
obj=entObj.cards[slot];
if (subname.match("FPGA"))
scObj[scObj.length]=new nvp("FPGA Revision Number", val);
else if (subname.match(WebUtil.switchKeyword+" Chip"))
scObj[scObj.length]=new nvp(name, val);
else if (subname.match("Mez Card"))
scObj[scObj.length]=new nvp("Gigabitethernet Daughter Card", val);
else if (subname.match("Sup Card 0"))
scObj[scObj.length]=new nvp("Supervisor Card 0", val);
else if (subname.match("Sup Card 1"))
scObj[scObj.length]=new nvp("Supervisor Card 1", val);
else if (subname.match("MEZZ Assembly#"))
scObj[scObj.length]=new nvp("GigabitEthernet DC Assembly Number", val);
else if (subname.match("MEZZ Serial#"))
scObj[scObj.length]=new nvp("GigabitEthernet DC Serial Number", val);
else if (subname.match("SPOE Assembly#"))
scObj[scObj.length]=new nvp("SPOE Assembly Number", val);
else if (subname.match("SPOE Serial#"))
scObj[scObj.length]=new nvp("SPOE Serial Number", val);
else if (subname.match("SPOE"))
scObj[scObj.length]=new nvp("SPOE Daughter Card", val);
else if (subname.match("Assembly#"))
scObj[scObj.length]=new nvp("Assembly Number", val);
else if (subname.match("Serial#"))
scObj[scObj.length]=new nvp("Serial Number", val);
else
scObj[scObj.length]=new nvp(subname, val);
}
else
{
if (slot != entObj.scslot)
entObj.cards[slot]=null;
if (val.match("Present"))
{
entObj.cards[slot]=new Array();
scObj=entObj.cards[slot];
entObj.numofCards++;
}
}
}
else if (name.match(fre))
{
if (entObj.peri==null)
{
entObj.peri=new Array();
fanps=entObj.peri;
}
peri=entObj.cards[0];
entObj.numofCards++;
var fan=RegExp.$1;
fanps[fanps.length]=new nvp(name, val);
}
else if (name.match(ftre))
{
if (fanps==null) fanps=new Array();
var subname=RegExp.$1;
if (subname.match("Assembly#"))
fanps[fanps.length]=new nvp("Fan Tray Assembly Number", val);
else if (subname.match("Serial#"))
fanps[fanps.length]=new nvp("Fan Tray Serial Number", val);
}
else if (name.match(psre))
{
if (entObj.peri==null)
{
entObj.peri=new Array();
fanps=entObj.peri;
}
if (fanps==null) fanps=new Array();
var subname=RegExp.$1;
if (subname.match("type"))
fanps[fanps.length]=new nvp("Power Supply Type", val);
else
fanps[fanps.length]=new nvp(name, val);
}
else if (name.match(bpre))
{
if (entObj.bkplne==null)
{
entObj.bkplne=new Array();
bkplne=entObj.bkplne;
}
var subname=RegExp.$1;
if (subname.match("Assembly#"))
bkplne[bkplne.length]=new nvp("Assembly Number", val);
else if (subname.match("Serial#"))
bkplne[bkplne.length]=new nvp("Serial Number", val);
}
else if (name.match("Internal Temperature") || name.match(vre))
{
if (entObj.env==null)
{
entObj.env=new Array();
env=entObj.env;
}
env[env.length]=new nvp(name, val);
}
}
}
return entObj;
}
this.getHardwareInfo = function()
{
var s = "";
var val = "";
var cnt = 0;
var dr = WebUtil.execXml(WebUtil.execCommandContextXml + "?show inventory");
if(null == dr)
return s;
var lines = dr.getElementsByTagName("data");
var model = WebUtil.getSwitchModel();
var entObj=this.convertArrayEntityObj(lines, model);
if(entObj.numofCards == 0 && entObj.cards.length == 0)
return s;
var ni = 0, iml=this.isAllowedModelList(model);
var numofCols=2;
var numofCards=0;
var label_hdr = "Supervisor Card";
label_hdr += (iml) ? "" : " - Slot "+entObj.scslot;
s += "<DIV id='hardwareinfo' class='groupcontainer'>";
s += "<DIV class='groupcontainerheader'><H3>Hardware Information</H3></DIV>";
s += "<TABLE><TR><TD>";
s += "<DIV class='genericcontainer' id='supercard'style='float:left'>";
s += "<DIV class='containerheader'><H3>" + label_hdr  + "</H3></DIV>";
s += "<TABLE class='datatable' id='supertable'><TBODY>";
s += "<TR><TD class='labelcell'>Status</TD><TD> Active </TD>";
for (var i=0; i<entObj.cards[entObj.scslot].length; i++)
{
s += "<TR><TD class='labelcell'>" + entObj.cards[entObj.scslot][i].name + "</TD><TD>" + entObj.cards[entObj.scslot][i].value + "</TD>";
cnt++;
var n = entObj.cards[entObj.scslot][i].name;
if(n.match("Q3 - Remote 2"))
break;
}
var st = "";
st += "<TABLE class='datatable' id='supertable'><TBODY>";
for (var P = cnt; P < entObj.cards[entObj.scslot].length; P++)
{
st += "<TR><TD class='labelcell'>" + entObj.cards[entObj.scslot][P].name + "</TD><TD>" + entObj.cards[entObj.scslot][P].value + "</TD>";
}
st += "</TBODY></TABLE></DIV><div id='second'style='float:left'></div></TD>";
s += "</TBODY></TABLE></DIV>";
s += "<div style='float:left; padding-left: 2em;'>";
s += st;
s +="</div></TD>";
numofCards++;
if ((numofCards%numofCols)==0 || numofCards==entObj.numofCards)
s += "</TR>";
for (var i=1; i<entObj.cards.length; i++)
{
if (entObj.cards[i]!=null && i != entObj.scslot)
{
var cObj=entObj.cards[i];
if ((numofCards%numofCols)==0)
s += "<TR>";
s += "<TD valign='top'>";
s += "<DIV class='genericcontainer' id='supercard'>";
s += "<DIV class='containerheader'><H3>Line Card - Slot " + i  + "</H3></DIV>";
s += "<TABLE class='datatable' id='supertable'><TBODY>";
for (var j=0; j<cObj.length; j++)
{
s += "<TR><TD class='labelcell'>" + cObj[j].name + "</TD><TD>" + cObj[j].value + "</TD>";
}
s += "</TBODY></TABLE></DIV></TD>";
numofCards++;
if ((numofCards%numofCols)==0 || numofCards==entObj.numofCards)
s += "</TR>";
}
}
var currCol=0;
{
s += "<TR>";
s += "<TD valign='top'>";
if (entObj.bkplne!=null){
s += "<TD valign='top'>";
s += "<DIV class='genericcontainer' id='supercard'>";
s += "<DIV class='containerheader'><H3>Back Plane</H3></DIV>";
s += "<TABLE class='datatable' id='supertable'><TBODY>";
for (var i=0; i<entObj.bkplne.length; i++)
{
s += "<TR><TD class='labelcell'>" + entObj.bkplne[i].name + "</TD><TD>" + entObj.bkplne[i].value + "</TD>";
}
s += "</TBODY></TABLE></DIV>";
}
if (entObj.peri!=null){
s += "<DIV class='genericcontainer' id='supercard'>";
s += "<DIV class='containerheader'><H3>Fan and Power Supply</H3></DIV>";
s += "<TABLE class='datatable' id='supertable'><TBODY>";
for (var i=0; i<entObj.peri.length; i++)
{
s += "<TR><TD class='labelcell'>" + entObj.peri[i].name + "</TD><TD>" + entObj.peri[i].value + "</TD>";
}
s += "</TBODY></TABLE></DIV>";
s += "</TD>";
}
currCol++;
}
if (entObj.env!=null)
{
if ((currCol%numofCols)==0)
s += "<TR>";
s += "<TD valign='top'>";
s += "<DIV class='genericcontainer' id='supercard'>";
s += "<DIV class='containerheader'><H3>Environmental Readings</H3></DIV>";
s += "<TABLE class='datatable' id='supertable'><TBODY>";
for (var i=0; i<entObj.env.length; i++)
{
s += "<TR><TD class='labelcell'>" + entObj.env[i].name + "</TD><TD>" + entObj.env[i].value + "</TD>";
}
s += "</TBODY></TABLE></DIV></TD>";
}
s += "<TR>";
s += "</TABLE>";
s += "</DIV>";
return s;
}
this.display = function()
{
var div = WebUtil.nonConfigShow("displayArea", false);
ApView.createSideTree("Inventory");
div.innerHTML ="<DIV><H2 class='sectiontitle'><em> "+WebUtil.switchKeyword+" > </em>Inventory </H2></DIV>";
div.innerHTML += this.getHardwareInfo();
div.innerHTML += this.getSoftwareInfo();
WebUtil.nonConfigShow("displayArea", true);
}
}
Inventory = new Inventory();
function FirewallHits ()
{
this.getACLHits = function()
{
var dr = WebUtil.executeCommand("show acl hits");
if(null == dr) {
alert ("Error retrieving Firewall Hits information from "+WebUtil.switchKeyword);
return "";
}
var rtime = new Date();
var s = "<DIV><TABLE><TBODY><TR><TD>Last Refreshed: "+rtime.toLocaleTimeString()+"</TD><TD>";
s += "<input type=\"button\" value=\" Refresh Now \" class=\"button\" onClick=\"FHits.display()\">"; ;
s += "</TD></TR></TBODY></TABLE></DIV>";
var t = dr.getElementsByTagName("t");
var title = "User Role Hits";
for(var intj = 0; intj < t.length; intj++) {
var cvals = t[intj].getElementsByTagName("h");
if(cvals) {
var clen = cvals.length;
s += "<DIV id='aclhits' class='genericcontainer'>";
s += "<DIV class='containerheader'><H3>"+title+"</H3></DIV>";
s += "<TABLE class='datatable zebrastrip' id='acl-hits'><TBODY><TR>";
for(var inti=0; inti < clen; inti++) {
s += "<TH>"+ApamSearch.nodeToString(cvals[inti])+"</TH>";
}
var cvals = t[intj].getElementsByTagName("c");
s += "</TR>";
if(cvals.length) {
for(intr = 0; intr < cvals.length/clen; intr++) {
s += "<TR>";
for(var inti = 0; inti < clen; inti ++) {
s += "<td>"+ApamSearch.nodeToString(cvals[(intr*clen)+inti])+"</td>";
}
s += "</TR>";
}
}
s += "</TR></TBODY></TABLE></DIV>";
}
title = (0 == intj)? "Port Based Session ACL Hits" : "Port ACL Hits";
}
return s;
}
this.display = function()
{
var div = WebUtil.nonConfigShow("displayArea", false);
ApView.createSideTree("Firewall Hits");
div.innerHTML ="<DIV><H2 class='sectiontitle'><em> "+WebUtil.switchKeyword+" > </em>Firewall Hits</H2></DIV>";
div.innerHTML += this.getACLHits();
WebUtil.nonConfigShow("displayArea", true);
}
}
FHits = new FirewallHits();
function SwitchEvents ()
{
this.maxPage = 15;
this.getSnmpTraps = function( page )
{
page = (page) ? page : 0;
var dr = WebUtil.executeCommand("show snmp trap-queue " + page );
if(null == dr) {
return "";
}
var rtime = new Date();
var s = "";
if( page == 0 ) {
s = "<DIV><TABLE><TBODY><TR><TD>Last Refreshed: "+rtime.toLocaleTimeString()+"</TD><TD>";
s += "<input type=\"button\" value=\" Refresh Now \" class=\"button\" onClick=\"SwitchEvents.display()\">"; ;
s += "</TD></TR></TBODY></TABLE></DIV>";
}
var mr = ApamSearch.parseCliTable(dr);
if(null != mr && null != mr.rs && mr.rs.length > 0) {
if( page == 0 ) {
s += "<DIV id='trap-events' class='genericcontainer'>";
s += "<DIV class='containerheader'><H3>"+WebUtil.switchKeyword+" Events</H3></DIV>";
s += "<TABLE class='datatable zebrastrip' id='acl-hits'><TBODY><TR>";
s += "<TH>Date</TH><TH>Time</TH><TH>Event</TH></TR>";
}
for(var inti = 0; inti < mr.rs.length; inti++)
{
var data=mr.rs[inti];
var a =data.split(" ");
var event="";
for(var ii=2;ii<a.length;ii++)
{
event+=a[ii]+" ";
}
s += "<TR><TD>" + a[0]+"</TD><TD>"+a[1]+"</TD><TD>"+event +"</TD></TR>";
}
}
else {
s += "</TBODY></TABLE></DIV>";
return new Array(true, s );
}
return new Array(false, s);
}
this.display = function()
{
var count = 0;
var div = WebUtil.nonConfigShow("displayArea", false);
var str = "";
var flag = true;
ApView.createSideTree("Local Events");
str ="<DIV><H2 class='sectiontitle'><em> "+WebUtil.switchKeyword+" > </em>Events</H2></DIV>";
while(count < this.maxPage) {
var rObj = this.getSnmpTraps(count);
str += rObj[1];
if( rObj[0] ) break;
count++;
}
div.innerHTML = str;
WebUtil.nonConfigShow("displayArea", true);
}
}
SwitchEvents = new SwitchEvents();
function MuxMon ()
{
this.getMuxes = function()
{
var dr = WebUtil.executeCommand("show tunneled-node state");
if(null == dr) {
alert ("Error retrieving Mux information from "+WebUtil.switchKeyword);
return "";
}
var rtime = new Date();
var s = "<DIV><TABLE><TBODY><TR><TD>Last Refreshed: "+rtime.toLocaleTimeString()+"</TD><TD>";
s += "<input type=\"button\" value=\" Refresh Now \" class=\"button\" onClick=\"Muxes.display()\">"; ;
s += "</TD></TR></TBODY></TABLE></DIV>";
var t = dr.getElementsByTagName("t");
var title = "Registered Tunneled Node Ports";
for(var intj = 0; intj < t.length; intj++) {
var cvals = t[intj].getElementsByTagName("h");
if(cvals) {
var clen = cvals.length;
s += "<DIV id='muxi' class='genericcontainer'>";
s += "<DIV class='containerheader'><H3>"+title+"</H3></DIV>";
s += "<TABLE class='datatable zebrastrip' id='acl-hits'><TBODY><TR>";
for(var inti=0; inti < clen; inti++) {
s += "<TH>"+ApamSearch.nodeToString(cvals[inti])+"</TH>";
}
var cvals = t[intj].getElementsByTagName("c");
s += "</TR>";
if(cvals.length) {
for(intr = 0; intr < cvals.length/clen; intr++) {
s += "<TR>";
for(var inti = 0; inti < clen; inti ++) {
if (inti != 0) {
s += "<td>"+ApamSearch.nodeToString(cvals[(intr*clen)+inti])+"</td>";
} else {
var z = ApamSearch.nodeToString(cvals[(intr*clen)+inti]);
s += "<td> " + z + " </td>";
}
}
s += "</TR>";
}
}
s += "</TR></TBODY></TABLE></DIV>";
}
title = "Registered Tunneled Node Ports";
}
return s;
}
this.display = function()
{
var div = WebUtil.nonConfigShow("displayArea", false);
ApView.createSideTree("Tunneled Node Ports");
div.innerHTML ="<DIV><H2 class='sectiontitle'><em> "+WebUtil.switchKeyword+" > </em>Tunneled Node Ports</H2></DIV>";
div.innerHTML += this.getMuxes();
WebUtil.nonConfigShow("displayArea", true);
}
}
Muxes = new MuxMon();
