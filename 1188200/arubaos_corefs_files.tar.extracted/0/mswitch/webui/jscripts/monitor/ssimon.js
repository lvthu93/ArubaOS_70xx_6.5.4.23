function SSI_Mon()
{
this.getHeaderHTML = function(channel)
{
var choiceL = (channel == 'L') ? "class='active'" : '';
var choiceP = (channel == 'P') ? "class='active'" : '';
var choiceI = (channel == 'I') ? "class='active'" : '';
var choiceT = (channel == 'T') ? "class='active'" : '';
var choiceD = (channel == 'D') ? "class='active'" : '';
var choiceS = (channel == 'S') ? "class='active'" : '';
var choiceE = (channel == 'E') ? "class='active'" : '';
var choiceDi = (channel == 'VPN Dialers') ? "class='active'" : '';
var tableHTML = "<UL id=tablist>";
tableHTML += "<LI id=nav-1><A " + choiceL +
" href=\"javascript:void(SSI_Mon.getSSI_MonHTML(null,null))\">External Servers</A>";
tableHTML += "<LI id=nav-1><A " + choiceS +
" href=\"javascript:void(SSI_Mon.getSSI_StatHTML(null,null))\">Syslog Parser Statistics</A>";
tableHTML += "</LI></UL>";
return tableHTML;
}
this.old_ssi_object = null;
this.ssi_object = null;
this.getDefaultRole = function()
{
var myDoc = WebUtil.execXml(WebUtil.execCommandContextXml +
"?show aaa vpn-authentication");
var dataNode = null;
if (myDoc != null)
dataNode = WebUtil.getResult(myDoc);
if (WebUtil.isError(dataNode))
{
alert("Error accessing the Value Pair: " + WebUtil.isError
(dataNode));
WebUtil.stopWait();
return ;
}
testValue = dataNode.childNodes[2].firstChild.nodeValue;
index = testValue.indexOf("'");
if (index !=  - 1)
{
testValue = testValue.substring(index + 1);
index = testValue.indexOf("'");
if (index !=  - 1)
{
roleValue = testValue.substring(0, index);
return roleValue;
}
}
return testValue;
}
this.getSSI_MonData = function()
{
this.old_ssi_object = new Object();
this.old_ssi_object.ssi_groups = new Array();
var xDoc = WebUtil.execXml(WebUtil.execCommandContextXml +
"?show esi groups");
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult(xDoc);
if (WebUtil.isError(dataNode))
{
alert("Error getting ESI group configuration:" + WebUtil.isError
(dataNode));
WebUtil.stopWait();
return ;
}
var tableNode = dataNode.childNodes[0];
for (k = 1; k < tableNode.childNodes.length; k++)
{
var groupname = tableNode.childNodes[k].childNodes[0].firstChild.nodeValue;
var tid = tableNode.childNodes[k].childNodes[1].firstChild.nodeValue;
var pinger = tableNode.childNodes[k].childNodes[2].firstChild.nodeValue;
var flags = tableNode.childNodes[k].childNodes[3].firstChild.nodeValue;
var scount = tableNode.childNodes[k].childNodes[4].firstChild.nodeValue;
var len = this.old_ssi_object.ssi_groups.length;
this.old_ssi_object.ssi_groups[len] = new Object();
this.old_ssi_object.ssi_groups[len].name = JsspCore.trim(groupname);
this.old_ssi_object.ssi_groups[len].pinger = JsspCore.trim(pinger);
this.old_ssi_object.ssi_groups[len].tid = JsspCore.trim(tid);
this.old_ssi_object.ssi_groups[len].scount = scount;
this.old_ssi_object.ssi_groups[len].flags = flags;
}
var xDoc = WebUtil.execXml(WebUtil.execCommandContextXml +
"?show esi servers");
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult(xDoc);
if (WebUtil.isError(dataNode))
{
alert("Error getting ESI servers" + WebUtil.isError(dataNode));
WebUtil.stopWait();
return ;
}
this.old_ssi_object.ssi_servers = new Array();
var tableNode = dataNode.childNodes[0];
for (k = 1; k < tableNode.childNodes.length; k++)
{
var servname = tableNode.childNodes[k].childNodes[0].firstChild.nodeValue;
var tip = tableNode.childNodes[k].childNodes[1].firstChild.nodeValue;
var uip = tableNode.childNodes[k].childNodes[2].firstChild.nodeValue;
var tsp = tableNode.childNodes[k].childNodes[3].firstChild.nodeValue;
var usp = tableNode.childNodes[k].childNodes[4].firstChild.nodeValue;
var grp = tableNode.childNodes[k].childNodes[5].firstChild.nodeValue;
var mod = tableNode.childNodes[k].childNodes[6].firstChild.nodeValue;
var dpt = tableNode.childNodes[k].childNodes[7].firstChild.nodeValue;
var sid = tableNode.childNodes[k].childNodes[8].firstChild.nodeValue;
var flags = tableNode.childNodes[k].childNodes[9].firstChild.nodeValue;
var len = this.old_ssi_object.ssi_servers.length;
this.old_ssi_object.ssi_servers[len] = new Object();
this.old_ssi_object.ssi_servers[len].servname = JsspCore.trim
(servname);
this.old_ssi_object.ssi_servers[len].tip = JsspCore.trim (tip);
this.old_ssi_object.ssi_servers[len].uip = JsspCore.trim (uip);
this.old_ssi_object.ssi_servers[len].tsp = JsspCore.trim (tsp);
this.old_ssi_object.ssi_servers[len].usp = JsspCore.trim (usp);
this.old_ssi_object.ssi_servers[len].grp = JsspCore.trim (grp);
this.old_ssi_object.ssi_servers[len].mod = JsspCore.trim (mod);
this.old_ssi_object.ssi_servers[len].sid = JsspCore.trim (sid);
this.old_ssi_object.ssi_servers[len].dpt = JsspCore.trim (dpt);
this.old_ssi_object.ssi_servers[len].flags = JsspCore.trim (flags);
}
var xDoc = WebUtil.execXml(WebUtil.execCommandContextXml +
"?show esi ping");
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult(xDoc);
if (WebUtil.isError(dataNode))
{
alert("Error getting ESI health-check information");
return ;
}
this.old_ssi_object.ssi_ping = new Array();
var tableNode = dataNode.childNodes[0];
for (k = 1; k < tableNode.childNodes.length; k++)
{
var pingname = tableNode.childNodes[k].childNodes[0].firstChild.nodeValue;
var freq = tableNode.childNodes[k].childNodes[1].firstChild.nodeValue;
var tmo = tableNode.childNodes[k].childNodes[2].firstChild.nodeValue;
var retry = tableNode.childNodes[k].childNodes[3].firstChild.nodeValue;
var ngrp = tableNode.childNodes[k].childNodes[4].firstChild.nodeValue;
var len = this.old_ssi_object.ssi_ping.length;
this.old_ssi_object.ssi_ping[len] = new Object();
this.old_ssi_object.ssi_ping[len].pingname = JsspCore.trim (pingname);
this.old_ssi_object.ssi_ping[len].freq = JsspCore.trim (freq);
this.old_ssi_object.ssi_ping[len].tmo = JsspCore.trim (tmo);
this.old_ssi_object.ssi_ping[len].retry = JsspCore.trim (retry);
this.old_ssi_object.ssi_ping[len].ngrp = JsspCore.trim (ngrp);
}
this.ssi_object = new Object();
this.ssi_object.ssi_groups = new Array();
for (n = 0; n < this.old_ssi_object.ssi_groups.length; n++)
{
this.ssi_object.ssi_groups[n] = new Object();
this.ssi_object.ssi_groups[n].name =
this.old_ssi_object.ssi_groups[n].name;
this.ssi_object.ssi_groups[n].pinger =
this.old_ssi_object.ssi_groups[n].pinger;
this.ssi_object.ssi_groups[n].scount =
this.old_ssi_object.ssi_groups[n].scount;
this.ssi_object.ssi_groups[n].tid =
this.old_ssi_object.ssi_groups[n].tid;
this.ssi_object.ssi_groups[n].flags =
this.old_ssi_object.ssi_groups[n].flags;
}
this.ssi_object.ssi_servers = new Array();
for (n = 0; n < this.old_ssi_object.ssi_servers.length; n++)
{
this.ssi_object.ssi_servers[n] = new Object();
this.ssi_object.ssi_servers[n].servname =
this.old_ssi_object.ssi_servers[n].servname;
this.ssi_object.ssi_servers[n].tip =
this.old_ssi_object.ssi_servers[n].tip;
this.ssi_object.ssi_servers[n].uip =
this.old_ssi_object.ssi_servers[n].uip;
this.ssi_object.ssi_servers[n].tsp =
this.old_ssi_object.ssi_servers[n].tsp;
this.ssi_object.ssi_servers[n].usp =
this.old_ssi_object.ssi_servers[n].usp;
this.ssi_object.ssi_servers[n].grp =
this.old_ssi_object.ssi_servers[n].grp;
this.ssi_object.ssi_servers[n].mod =
this.old_ssi_object.ssi_servers[n].mod;
this.ssi_object.ssi_servers[n].sid =
this.old_ssi_object.ssi_servers[n].sid;
this.ssi_object.ssi_servers[n].dpt =
this.old_ssi_object.ssi_servers[n].dpt;
this.ssi_object.ssi_servers[n].flags =
this.old_ssi_object.ssi_servers[n].flags;
}
this.ssi_object.ssi_ping = new Array();
for (n = 0; n < this.old_ssi_object.ssi_ping.length; n++)
{
this.ssi_object.ssi_ping[n] = new Object();
this.ssi_object.ssi_ping[n].pingname =
this.old_ssi_object.ssi_ping[n].pingname;
this.ssi_object.ssi_ping[n].freq =
this.old_ssi_object.ssi_ping[n].freq;
this.ssi_object.ssi_ping[n].tmo =
this.old_ssi_object.ssi_ping[n].tmo;
this.ssi_object.ssi_ping[n].retry =
this.old_ssi_object.ssi_ping[n].retry;
this.ssi_object.ssi_ping[n].ngrp =
this.old_ssi_object.ssi_ping[n].ngrp;
}
}
this.getSSI_MonHTML = function(errorstr, refresh)
{
ApView.createSideTree("External Servers");
var tableHTML =
"<h2 class='sectiontitle' align='left'><em> "+WebUtil.switchKeyword+" > </em> External Servers</h2>";
tableHTML += this.getHeaderHTML('L');
if (refresh == null)
this.getSSI_MonData();
var rtime = new Date();
var s = "<DIV><TABLE><TBODY><TR><TD>Last Refreshed: "+rtime.toLocaleTimeString()+"</TD><TD>";
s += "<input type=\"button\" value=\" Refresh Now \" class=\"button\" onClick=\"SSI_Mon.display()\">"; ;
s += "</TD></TR></TBODY></TABLE></DIV>";
tableHTML += "<div id='tabcontentscontainer'>";
tableHTML += s;
tableHTML += "<div class='genericcontainer'>";
tableHTML +=
"<table class='datatable' cellspacing=0 cellpadding=10 >";
tableHTML +=
"<tr><td><div class='containerheader' align='left'><h3>Server Groups</h3></div>";
tableHTML +=
"<table class='datatable' cellspacing=0 cellpadding=10 >";
tableHTML +=
"<tr><th>Group Name</th><th>Health-Check Config</th><th>Tunnel ID</th><th>Flags</th><th>Server Count</th></tr>";
for (n = 0; n < this.ssi_object.ssi_groups.length; n++)
{
if (this.ssi_object.ssi_groups[n] == null)
continue;
tableHTML += "<tr>";
tableHTML += "<td>" + this.ssi_object.ssi_groups[n].name +
"</td>";
tableHTML += "<td>" + this.ssi_object.ssi_groups[n].pinger +
"</td>";
tableHTML += "<td>" + this.ssi_object.ssi_groups[n].tid +
"</td>";
tableHTML += "<td>" + this.ssi_object.ssi_groups[n].flags +
"</td>";
tableHTML += "<td>" + this.ssi_object.ssi_groups[n].scount +
"</td>";
tableHTML += "</tr>";
}
tableHTML += "</table>";
tableHTML += "<table class='datatable' cellspacing=0 cellpadding=10 >";
tableHTML += "<tr><td>Flags: S - Sibyte Downloaded</td></tr>";
tableHTML += "</table></td></tr>";
tableHTML +=
"<tr><td><div class='containerheader' align='left'><h3>External Servers</h3></div>";
tableHTML +=
"<table class='datatable zebrastrip' cellspacing=0 cellpadding=10 >";
tableHTML +=
"<tr><th>Server Name</th><th>Group</th><th>Server<BR>Mode</th><th>Trusted IP</th><th>Untrusted IP</th><th>Trusted<BR>Port</th><th>Untrusted<BR>Port</th><th>NAT Dest.<BR>Port</th><th>ID</th><th>Flags</th></tr>";
for (n = 0; n < this.ssi_object.ssi_servers.length; n++)
{
if (this.ssi_object.ssi_servers[n] == null)
continue;
tableHTML += "<tr>";
tableHTML += "<td>" + this.ssi_object.ssi_servers[n].servname +
"</td>";
tableHTML += "<td>" +  this.ssi_object.ssi_servers[n].grp + "</td>";
tableHTML += "<td>" + this.ssi_object.ssi_servers[n].mod
+ "</td>";
tableHTML += "<td>" +  this.ssi_object.ssi_servers[n].tip + "</td>";
tableHTML += "<td>" +  this.ssi_object.ssi_servers[n].uip + "</td>";
tableHTML += "<td>" +  this.ssi_object.ssi_servers[n].tsp + "</td>";
tableHTML += "<td>" +  this.ssi_object.ssi_servers[n].usp + "</td>";
tableHTML += "<td>" +  this.ssi_object.ssi_servers[n].dpt + "</td>";
tableHTML += "<td>" +  this.ssi_object.ssi_servers[n].sid + "</td>";
tableHTML += "<td>" +  this.ssi_object.ssi_servers[n].flags + "</td>";
tableHTML += "</tr>";
}
tableHTML += "</table>";
tableHTML += "<table class='datatable' cellspacing=0 cellpadding=10 >";
tableHTML += "<tr><td>Flags: S - Sibyte Downloaded; </td>";
tableHTML += "<td>U - Server Up; D - Server Down</td></tr>";
tableHTML += "<tr><td>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;PT - Trusted ping outstanding; </td>";
tableHTML += "<td>PU - Untrusted ping outstanding</td></tr>";
tableHTML += "<tr><td>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;HT - Health-check Trusted; </td>";
tableHTML += "<td>HU - Health-check Untrusted</td></tr>";
tableHTML += "<tr><td>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;FT - Trusted ping failed; </td>";
tableHTML += "<td>FU - Untrusted ping failed</td></tr>";
tableHTML += "</table></td></tr>";
tableHTML += "<tr><td><div id='hcp'></div>";
tableHTML += "<tr><td><div id='result'></div></td></tr>";
tableHTML += "</table></div>";
tableHTML += "</div>";
var vm = WebUtil.show('displayArea', true);
vm.innerHTML = tableHTML;
if (errorstr != null)
{
var vm = WebUtil.show('result', true);
vm.innerHTML = errorstr;
}
}
this.getSSI_StatData = function () {
sObj = new Object;
var tbl = null;
cmd = "show esi parser stats";
var xDocs = WebUtil.execXml(WebUtil.execCommandContextXml+"?"+cmd);
var dataNode = WebUtil.getResult(xDocs);
if (dataNode != null) {
if (WebUtil.isError (dataNode)) {
alert("Error retrieving esi parser groups");
return;
}
tbl = WebUtil.parseCliTable(xDocs);
data = dataNode.getElementsByTagName('data');
}
sObj.tbl=tbl;
sObj.data=data;
return sObj;
}
this.getSSI_StatHTML = function(refresh)
{
ApView.createSideTree("External Servers");
var tableHTML =
"<h2 class='sectiontitle' align='left'><em> "+WebUtil.switchKeyword+" > </em> External Servers > Syslog Parser Statistics</h2>";
tableHTML += this.getHeaderHTML('S');
if (refresh == null)
sObj = this.getSSI_StatData();
if (sObj.tbl==null || sObj.data == null ||
sObj.tbl.length==0) return;
var tbl = sObj.tbl[0];
var rtime = new Date();
var s = "<DIV><TABLE><TBODY><TR><TD>Last Refreshed: "+rtime.toLocaleTimeString()+"</TD><TD>";
s += "<input type=\"button\" value=\" Refresh Now \" class=\"button\" onClick=\"SSI_Mon.getSSI_StatHTML('',null)\">"; ;
s += "</TD></TR></TBODY></TABLE></DIV>";
tableHTML += "<div id='tabcontentscontainer'>";
tableHTML += s;
tableHTML += "<div class='genericcontainer'>";
tableHTML +=
"<div class='containerheader' align='left'><h3>"+tbl.name+"</h3></div>";
tableHTML +=
"<table class='datatable' cellspacing=0 cellpadding=10 >";
tableHTML += "<tr>";
for (var i=0; i<tbl.th.length; i++) {
tableHTML += "<th>"+tbl.th[i]+"</th>";
}
tableHTML += "</tr>";
for (var i=0; i<tbl.rows.length; i++) {
tableHTML += "<tr>";
for (var j=0; j<tbl.rows[i].length; j++) {
tableHTML += "<td>"+tbl.rows[i][j]+"</td>";
}
tableHTML += "</tr>";
}
tableHTML += "</table>";
tableHTML += "<br>";
tableHTML +=
"<table class='datatable' cellspacing=0 cellpadding=0 >";
for (var i=0; i<sObj.data.length; i++) {
if (sObj.data[i]==null || sObj.data[i].firstChild==null) {
continue;
}
var val = sObj.data[i].firstChild.nodeValue.match("(.*):(.*)");
if (val && val.length>2) {
tableHTML += "<tr>";
tableHTML += "<td width=30% class=labelcell>"+val[1]+"</td>";
tableHTML += "<td>"+val[2]+"</td>";
tableHTML += "</tr>";
}
}
tableHTML += "</table>";
tableHTML += "</div></div>";
var vm = WebUtil.show('displayArea', true);
vm.innerHTML = tableHTML;
}
this.display = function()
{
this.getSSI_MonHTML("", null);
}
this.display_health_check = function()
{
var tableHTML =
"<div class='containerheader' align='left'><h3>Health-Check Configuration</h3></div>";
tableHTML +=
"<div id='sectioncontent' class='genericcontainer'><table class='datatable'><tbody>";
tableHTML +=
"<tr><th>Name</th><th>Frequency</th><th>Timeout</th><th>Retry</th><th>Group Count</th></tr>";
var rowOdd = true;
for (n = 0; n < this.ssi_object.ssi_ping.length; n++)
{
if (this.ssi_object.ssi_ping[n] == null)
continue;
var rowClass = rowOdd ? 'darkrow' : 'lightrow';
rowOdd = !rowOdd;
tableHTML += "<tr class='" + rowClass + "'><td>" +
this.ssi_object.ssi_ping[n].pingname + "</td>";
var freq = this.ssi_object.ssi_ping[n].freq;
var tmo = this.ssi_object.ssi_ping[n].tmo;
var retry = this.ssi_object.ssi_ping[n].retry;
var ngrp = this.ssi_object.ssi_ping[n].ngrp;
tableHTML += "<td>" + freq + "</td>";
tableHTML += "<td>" + tmo + "</td>";
tableHTML += "<td>" + retry + "</td>";
tableHTML += "<td>" + ngrp + "</td>";
}
tableHTML += "</table></div></div><div id='add'></div>";
var vm = WebUtil.show('hcp', true);
vm.innerHTML = tableHTML;
}
this.doesPriorityExist = function(prio)
{
for (n = 0; n < this.ssi_object.ssi_ping.length; n++)
{
if (this.ssi_object[n] == null)
continue;
if (this.ssi_object[n].prio == prio)
return true;
}
return false;
}
this.cancel = function()
{
WebUtil.show('add', false);
}
this.onAdd = function(okapplyflag, edit)
{
var commands = new Array();
var command = "crypto isakmp policy ";
var vm = document.getElementsByName('prio')[0];
var prio = vm.value;
if (prio.length == 0)
{
alert("Enter a valid priority");
return ;
}
if (isNaN(parseInt(prio)))
{
alert("Enter a valid priority");
return ;
}
if ((parseInt(prio) <= 0) || (parseInt(prio) > 10000))
{
alert(
"Enter a valid priority. Valid Priority Values are from 1 to 10000");
return ;
}
if (edit == null)
{
if (this.doesPriorityExist(prio))
{
alert("A Policy with that priority already exists");
return ;
}
}
var lt = 0;
vm = document.getElementsByName("lifetime")[0];
if (vm.value == null || vm.value.length <= 0)
{
lt =  - 1;
}
else if (!isFinite((lt = vm.value)) || lt < 300 || lt > 86400)
{
alert("Enter a valid life time: 300 - 86400 seconds");
return ;
}
var len = this.ssi_object.ssi_ping.length;
if (edit != null)
{
for (n = 0; n < this.ssi_object.ssi_ping.length; n++)
{
if (this.ssi_object.ssi_ping[n].prio == prio)
len = n;
}
}
if (edit == null)
this.ssi_object.ssi_ping[len] = new Object();
this.ssi_object.ssi_ping[len].prio = prio;
vm = document.getElementsByName('enc')[0];
this.ssi_object.ssi_ping[len].encalgo = vm.value;
vm = document.getElementsByName('auth')[0];
this.ssi_object.ssi_ping[len].authalgo = vm.value;
vm = document.getElementsByName('hash')[0];
this.ssi_object.ssi_ping[len].hashalgo = vm.value;
vm = document.getElementsByName('dhgroup')[0];
this.ssi_object.ssi_ping[len].dhgroup = vm.value;
if (lt > 0)
this.ssi_object.ssi_ping[len].lifetime = lt;
if (okapplyflag == 0)
SSI_Mon.getSSI_MonHTML(null, false);
}
this.onEdit = function(index)
{
tableHTML = "<DIV id=titlenbuttons>";
tableHTML +=
"<h2 class='sectiontitle' align='left'><em> Security > VPN Settings > IPSEC ></em> Edit(" + this.ssi_object.ssi_ping[index].prio + ") </h2>";
tableHTML +=
"<DIV id=toppagebuttons><INPUT class=button onclick=\"SSI_Mon.getSSI_MonHTML(null,false)\" type=button value=\"&laquo; Back\"></DIV></DIV>";
tableHTML +=
"<div id='sectioncontent' class='genericcontainer'><table class='datatable'><tbody>";
tableHTML += "<tr ><td class='labelcell'>Priority</td>";
tableHTML += "<td><input type='text' size='4' name='prio' value='"
+ this.ssi_object.ssi_ping[index].prio +
"' disabled></td> </tr>";
tableHTML += "<tr ><td class='labelcell'>Encryption</td>";
tableHTML += "<td><select name='enc'>";
var seldes = '';
var sel3des = '';
var selaes128 = '';
var selaes192 = '';
var selaes256 = '';
if (this.ssi_object.ssi_ping[index].encalgo == 'DES')
seldes = ' selected ';
else if (this.ssi_object.ssi_ping[index].encalgo == '3DES')
sel3des = ' selected ';
else if (this.ssi_object.ssi_ping[index].encalgo == 'AES128')
selaes128 = ' selected ';
else if (this.ssi_object.ssi_ping[index].encalgo == 'AES192')
selaes192 = ' selected ';
else if (this.ssi_object.ssi_ping[index].encalgo == 'AES256')
selaes256 = ' selected ';
tableHTML += "<option value='DES' " + seldes +
" >DES</option><option value='3DES' " + sel3des +
" >3DES</option><option value='AES128' " + selaes128 +
" >AES128</option><option value='AES192' " + selaes192 +
">AES192</option><option value='AES256'" + selaes256 +
">AES256</option></select>";
tableHTML += "<tr ><td class='labelcell'>Hash Algorithm</td>";
tableHTML += "<td><select name='hash'>";
if (this.ssi_object.ssi_ping[index].hashalgo == 'SHA')
tableHTML +=
"<option value='sha' selected>SHA</option><option value='md5'>MD5</option></select>";
else
tableHTML +=
"<option value='sha'>SHA</option><option value='md5' selected>MD5</option></select>";
tableHTML += "<tr ><td class='labelcell'>Authentication</td>";
tableHTML += "<td><select name='auth'>";
if (this.ssi_object.ssi_ping[index].authalgo == 'RSA')
tableHTML +=
"<option value='rsa-sig' selected>RSA</option><option value='pre-share'>PRE-SHARE</option></select>";
else
tableHTML +=
"<option value='rsa-sig'>RSA</option><option value='pre-share' selected>PRE-SHARE</option></select>";
tableHTML += "<tr ><td class='labelcell'>Diffie Hellman Group</td>";
tableHTML += "<td><select name='dhgroup'>";
if (this.ssi_object.ssi_ping[index].dhgroup == 'GROUP 1')
tableHTML +=
"<option value='1' selected>GROUP 1</option><option value='2'>GROUP 2</option></select>";
else
tableHTML +=
"<option value='1'>GROUP 1</option><option value='2' selected>GROUP 2</option></select>";
tableHTML += "<tr ><td class='labelcell'>Life Time</td>";
var lifetime = this.ssi_object.ssi_ping[index].lifetime;
if (lifetime != null)
{
if (lifetime.charAt(0) == ' ')
lifetime = lifetime.substring(1);
if (lifetime.charAt(0) == '[')
lifetime = '';
else
lifetime = lifetime.substring(0, lifetime.indexOf(' '));
}
else
lifetime = '';
tableHTML +=
"<td><input type='text' size='6' name='lifetime' value='" +
lifetime + "' title='300 - 86400 seconds'></td> </tr>";
tableHTML +=
"<tr class='darkrow'><td colspan='2' align='right'><input type='button' value=' Apply ' class='button' onClick='SSI_Mon.onAdd(0,1)'> </td></tr>";
tableHTML += "</table>";
var vm = WebUtil.show('displayArea', true);
vm.innerHTML = tableHTML;
}
this.cancelEdit = function(index)
{
var vm = document.getElementById("Policy_" + index);
vm.firstChild.innerHTML = '';
vm.style.display = 'none';
}
}
SSI_Mon = new SSI_Mon();
