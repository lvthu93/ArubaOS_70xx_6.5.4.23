function Layer23Arp ()
{
this.showArpXml="/screens/cmnutil/showArp.xml";
this.display = function ()
{
var command="cData:cat /proc/net/arp";
var xDoc = WebUtil.execXml (this.showArpXml);
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode))
{
alert ("Error getting arp entries ...");
return;
}
var tableHTML="<CENTER><H4>ARP Table</H4>";
var cdata = WebUtil.getCDataHTML(dataNode,'\t');
if(null == cdata)
return;
tableHTML+=cdata;
tableHTML+="</CENTER>";
var vm = WebUtil.show ('displayArea', true);
vm.innerHTML=tableHTML;
}
}
Layer23Arp = new Layer23Arp ();
function Layer23IpRoute ()
{
this.display = function ()
{
var xDoc = WebUtil.execXml (WebUtil.execCommandContextXml+"?show ip route");
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode))
{
alert ("Error getting arp entries ...");
return;
}
var tableHTML="<CENTER><H4>IP Routes</H4>";
var cdata = WebUtil.getInternalDataHTML(dataNode,true,false,false);
if(null == cdata)
return;
tableHTML+= cdata;
tableHTML+="</CENTER>";
var vm = WebUtil.show ('displayArea', true);
vm.innerHTML=tableHTML;
}
}
Layer23IpRoute = new Layer23IpRoute ();
function Layer23PortList ()
{
this.display = function ()
{
var xDoc = WebUtil.execXml (WebUtil.execCommandContextXml+"?show port status");
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode))
{
alert ("Error getting port information...");
return;
}
var tableHTML="<CENTER><H3>Port Configuration</H4>";
tableHTML+=WebUtil.displayTable('PortConfiguration',
dataNode,
'Layer23PortList.portDetails',
null,
null,
null,0);
tableHTML+="</CENTER>";
var vm = WebUtil.show ('displayArea', true);
vm.innerHTML=tableHTML;
}
this.getAPList = function(port)
{
var result="";
var xDoc = WebUtil.execXml (WebUtil.execCommandContextXml+"?show ap bss-table");
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode))
{
alert ("Error getting STM connectivity information...");
return;
}
var tableNode=dataNode.childNodes[0];
for(k=1;k<tableNode.childNodes.length;k++) {
var portVal=tableNode.childNodes[k].childNodes[2].firstChild.nodeValue;
if(portVal.indexOf(port)!=-1)
{
if(result.length!=0)
result+=",";
result+=tableNode.childNodes[k].childNodes[0].firstChild.nodeValue;
}
}
return result;
}
this.portDetails = function(index,port)
{
var xDoc = WebUtil.execXml (WebUtil.execCommandContextXml+"?show port status "+port);
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode))
{
alert ("Error getting port information...");
return;
}
var bIsOdd=false;
var tableHTML="<table CELLSPACING=\"0\" width=\"100%\">";
var line=dataNode.childNodes[0].firstChild.nodeValue;
var words=line.split(' ');
var adminstate=words[3];
var operstate=words[7];
line=dataNode.childNodes[1].firstChild.nodeValue;
words=line.split(' ');
var mac=words[6];
line=dataNode.childNodes[2].firstChild.nodeValue;
words=line.split(':');
var description=words[1];
line=dataNode.childNodes[3].firstChild.nodeValue;
words=line.split(',');
var words1=words[0].split(' ');
var encapsulation=words1[1];
var ind=words[1].indexOf(' ');
var loopback=words[1].substring(ind+1);
line=dataNode.childNodes[4].firstChild.nodeValue;
words=line.split(' ');
var duplex=words[2];
var speed=words[6];
line=dataNode.childNodes[5].firstChild.nodeValue;
words=line.split(' ');
var mtu=words[1]+" "+words[2];
var bw=words[5]+" "+words[6];
line=dataNode.childNodes[7].firstChild.nodeValue;
var linkstatus=line.substring(24);
line=dataNode.childNodes[8].firstChild.nodeValue;
var poe='Off';
if(line.indexOf('POE')!=-1) {
if(line.indexOf('ON')!=-1)
poe='On';
line=dataNode.childNodes[9].firstChild.nodeValue;
}
ind=line.indexOf('NOT');
var trusted=true;
if(ind!=-1) trusted=false;
line=dataNode.childNodes[9].firstChild.nodeValue;
ind=line.indexOf('access');
var access=false;
if(ind!=-1) access=true;
tableHTML+="<tr class=\"row-odd\"><td><b>Port</b></td><td>"+port+"</td>";
tableHTML+="<td><b>Description</b></td><td>"+description+"</td></tr>";
tableHTML+="<tr class=\"row-even\"><td><b>Admin State</b></td><td>"+adminstate+"</td>";
tableHTML+="<td><b>Link State</b></td><td>"+operstate+"</td></tr>";
tableHTML+="<tr class=\"row-odd\"><td><b>MAC Address</b></td><td>"+mac+"</td>";
tableHTML+="<td><b>Encapsulation</b></td><td>"+encapsulation+"</td></tr>";
tableHTML+="<tr class=\"row-even\"><td><b>Loopback</b></td><td>"+loopback+"</td>";
tableHTML+="<td><b>Duplex</b></td><td>"+duplex+"</td></tr>";
tableHTML+="<tr class=\"row-odd\"><td><b>Speed</b></td><td>"+speed+"</td>";
tableHTML+="<td><b>Link Status</b></td><td>"+linkstatus+"</td></tr>";
tableHTML+="<tr class=\"row-even\"><td><b>MTU</b></td><td>"+mtu+"</td>";
tableHTML+="<td><b>Bandwidth</b></td><td>"+bw+"</td></tr>";
if(trusted)
tableHTML+="<tr class=\"row-odd\"><td><b>Trusted</b></td><td>Yes</td>";
else
tableHTML+="<tr class=\"row-odd\"><td><b>Trusted</b></td><td>No</td>";
if(access)
tableHTML+="<tr class=\"row-even\"><td><b>Port Type</b></td><td>Access</td>";
else
tableHTML+="<tr class=\"row-even\"><td><b>Port Type</b></td><td>Trunk</td>";
tableHTML+="<td><b>PoE</b></td><td>"+poe+"</td></tr>";
var list=this.getAPList(port);
if(list.length==0) list='NONE';
tableHTML+="<tr class=\"row-odd\"><b>Connected Aps</b></td><td>"+list+"</td></tr>";
tableHTML+="</table>";
WebUtil.insertDetailRow (index, "PortConfiguration", tableHTML);
WebUtil.generateCloseDetails (index, "PortConfiguration", port,
'Layer23PortList.portDetails');
}
}
Layer23PortList = new Layer23PortList ();
function Layer23VlanList ()
{
this.display = function ()
{
var xDoc = WebUtil.execXml (WebUtil.execCommandContextXml+"?show vlan status");
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode))
{
alert ("Error getting vlan information...");
return;
}
var tableHTML="<CENTER><H4>Port Configuration</H4>";
tableHTML+=WebUtil.displayTable('VlanConfiguration',
dataNode,
'Layer23VlanList.vlanDetails',
null,
null,
null,0);
tableHTML+="</CENTER>";
var vm = WebUtil.show ('displayArea', true);
vm.innerHTML=tableHTML;
}
this.vlanDetails = function(index,vlan)
{
var xDoc = WebUtil.execXml (WebUtil.execCommandContextXml+"?show vlan status "+vlan);
var dataNode = null;
if(xDoc.getElementsByTagName ("ERROR").length==0) {
}
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode))
{
alert ("Error getting vlan information...");
return;
}
var bIsOdd=false;
var tableHTML="<table CELLSPACING=\"0\" width=\"100%\">";
var line=dataNode.childNodes[0].firstChild.nodeValue;
var words=line.split(' ');
var adminstate=words[2];
var operstate=words[6];
line=dataNode.childNodes[1].firstChild.nodeValue;
words=line.split(' ');
var mac=words[7];
line=dataNode.childNodes[2].firstChild.nodeValue;
words=line.split(':');
var description=words[1];
line=dataNode.childNodes[3].firstChild.nodeValue;
words=line.split(' ');
var ipaddr='NOT SET'
if(words.length>1) {
ipaddr=words[3]+"/"+words[5];
}
line=dataNode.childNodes[4].firstChild.nodeValue;
words=line.split(' ');
var routing=words[3];
if(routing.indexOf('enable')!=-1)
routing='Enabled';
else
routing='Disabled';
var forwarding=words[7];
if(forwarding.indexOf('enable')!=-1)
forwarding='Enabled';
else
forwarding='Disabled';
line=dataNode.childNodes[5].firstChild.nodeValue;
words=line.split(',');
var words1=words[0].split(' ');
var encapsulation=words1[1];
var ind=words[1].indexOf(' ');
var loopback=words[1].substring(ind+1);
line=dataNode.childNodes[6].firstChild.nodeValue;
words=line.split(' ');
var mtu=words[1]+" "+words[2];
var bw=words[5]+" "+words[6];
line=dataNode.childNodes[8].firstChild.nodeValue;
var linkstatus=line.substring(24);
tableHTML+="<tr class=\"row-odd\"><td><b>Interface </b></td><td>Vlan "+vlan+"</td>";
tableHTML+="<td><b>Description</b></td><td>"+description+"</td></tr>";
tableHTML+="<tr class=\"row-even\"><td><b>Admin State</b></td><td>"+adminstate+"</td>";
tableHTML+="<td><b>Link State</b></td><td>"+operstate+"</td></tr>";
tableHTML+="<tr class=\"row-odd\"><td><b>MAC Address</b></td><td>"+mac+"</td>";
tableHTML+="<td><b>Encapsulation</b></td><td>"+encapsulation+"</td></tr>";
tableHTML+="<tr class=\"row-even\"><td><b>Loopback</b></td><td>"+loopback+"</td>";
tableHTML+="<td><b>IpAddress</b></td><td>"+ipaddr+"</td></tr>";
tableHTML+="<tr class=\"row-odd\"><td><b>Routing</b></td><td>"+routing+"</td>";
tableHTML+="<td><b>Forwarding</b></td><td>"+forwarding+"</td></tr>";
tableHTML+="<tr class=\"row-even\"><td><b>LinkStatus</b></td><td colspan=\"3\">"+linkstatus+"</td></tr>";
tableHTML+="<tr class=\"row-odd\"><td><b>MTU</b></td><td>"+mtu+"</td>";
tableHTML+="<td><b>Bandwidth</b></td><td>"+bw+"</td></tr>";
var list=this.getVlanPortList(vlan);
tableHTML+="<tr class=\"row-even\"><td><b>Port List</b></td><td colspan=\"3\">"+list+"</td>";
tableHTML+="</table>";
WebUtil.insertDetailRow (index, "VlanConfiguration", tableHTML);
WebUtil.generateCloseDetails (index, "VlanConfiguration", vlan,
'Layer23VlanList.vlanDetails');
}
this.getVlanPortList =function(vlan)
{
var xDoc = WebUtil.execXml (WebUtil.execCommandContextXml+"?show vlan "+vlan);
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode))
{
alert ("Error getting vlan information...");
return;
}
var tableNode=dataNode.childNodes[0];
if(tableNode.childNodes.length<2) return 'NONE';
return tableNode.childNodes[1].childNodes[2].firstChild.nodeValue;
}
}
Layer23VlanList = new Layer23VlanList ();
function Layer23PortStats ()
{
this.refreshStats = function ()
{
var xDoc = WebUtil.execXml (WebUtil.execCommandContextXml+"?show port stats");
var dataNode = null;
if (xDoc != null)
resultNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode))
{
return;
}
var tableNode = resultNode;
if(resultNode.nodeName!='t')
tableNode = resultNode.childNodes[0];
for (i = 1; i < tableNode.childNodes.length; i++)
{
var tableRow = tableNode.childNodes[i];
for (n=0;n < tableRow.childNodes.length; n++)
{
var valNode = tableRow.childNodes[n].firstChild;
var val = "N/A";
if (valNode != undefined)
val = valNode.nodeValue;
if(val.charAt(0)==' ')
val = "N/A";
var vm=document.getElementById(i+"."+n);
if(vm!=null)
vm.innerHTML=val;
}
}
}
this.displayPortStatsTable =
function (tableName, resultNode, detailFunc, deleteFunc, addFunc,selectFunc,index)
{
var tableHTML =
"<div id=\""+tableName+"\"><table name=\""+tableName+"\" class=\"gold-grid\" CELLSPACING=0 onClick=\"sortColumn(event)\"><thead><tr>";
var tableNode = resultNode;
if(resultNode.nodeName!='t')
tableNode = resultNode.childNodes[0];
var tableHeaderNode = tableNode.childNodes[0];
for (i = 0; i < tableHeaderNode.childNodes.length; i++)
{
tableHTML +=
"<td class=\"gold-box\">" +
tableHeaderNode.childNodes[i].firstChild.nodeValue + "</td>";
}
tableHTML += "<td class=\"gold-box\">Action</td>";
tableHTML += "</tr></thead><tbody>";
rowOdd = false;
for (i = 1; i < tableNode.childNodes.length; i++)
{
var tableRow = tableNode.childNodes[i];
var prefix = "";
var rowClass = "";
if (!rowOdd)
rowClass = "row-even";
else
rowClass = "row-odd";
rowOdd = !rowOdd;
prefix = "<tr class=\"" + rowClass + "\">";
tableHTML += prefix;
for (n = 0; n < tableRow.childNodes.length; n++)
{
var valNode = tableRow.childNodes[n].firstChild;
var detailValueNode = tableRow.childNodes[index].firstChild;
var detailValue="N/A";
if(detailValueNode!=undefined)
detailValue=detailValueNode.nodeValue;
var val = "N/A";
if (valNode != undefined)
val = valNode.nodeValue;
if(val.charAt(0)==' ')
val = "N/A";
tableHTML += "<td id='"+i+"."+n+"'>" + val + "</td>";
}
tableHTML+="<td><input class='gold' type='button' value='Clear' onClick=\"Layer23PortStats.clearStats('"+tableRow.childNodes[0].firstChild.nodeValue+"')\"></td></tr>";
tableHTML += "</tr>";
}
tableHTML += "</tbody></table></div>";
return tableHTML;
}
this.clearStats = function(ifName)
{
var command="clear counters ";
if(ifName.charAt(0)=='F')
command+="fastethernet "+ifName.substring(2);
else
command+="gigabitethernet "+ifName.substring(3);
var xDoc = WebUtil.execXml (WebUtil.execCommandContextXml+"?"+command);
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode))
{
alert ("Error clearing port statistics for "+ifName+":"+WebUtil.isError(xDoc));
return;
}
Layer23PortStats.refreshStats();
}
this.display = function ()
{
var xDoc = WebUtil.execXml (WebUtil.execCommandContextXml+"?show port stats");
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode))
{
alert ("Error getting port statistics...");
return;
}
var tableHTML="<CENTER><H4>Port Statistics</H4>";
tableHTML+=this.displayPortStatsTable('PortStatistics',
dataNode,
null,
null,
null,
null,0);
tableHTML+="</CENTER>";
var vm = WebUtil.show ('displayArea', true);
vm.innerHTML=tableHTML;
setTimeout('Layer23PortStats.refreshStats()',1000);
}
this.portStatDetails = function(index,port)
{
var xDoc = WebUtil.execXml (WebUtil.execCommandContextXml+"?show port stats "+port);
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode))
{
alert ("Error getting port statistics...");
return;
}
var bIsOdd=false;
var tableHTML="<table CELLSPACING=\"0\" width=\"100%\">";
for(n=0;n<dataNode.childNodes.length;n++) {
if(dataNode.childNodes[n].firstChild.nodeValue.charAt(0)==' ') continue;
if(bIsOdd)
tableHTML+="<tr class=\"row-odd\">";
else
tableHTML+="<tr class=\"row-even\">";
bIsOdd=!bIsOdd;
tableHTML+="<td>"+dataNode.childNodes[n].firstChild.nodeValue;
tableHTML+="</td></tr>";
}
WebUtil.insertDetailRow (index, "PortStatistics", tableHTML);
WebUtil.generateCloseDetails (index, "PortStatistics", port,
'Layer23PortStats.portStatDetails');
}
}
Layer23PortStats = new Layer23PortStats ();
