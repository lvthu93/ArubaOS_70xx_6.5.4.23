function dhcp_config ()
{
this.showcommands = new Array();
this.addDHCP = new Array();
this.editElements = new Array();
this.showDhcp = "";
this.rowcount =0;
this.newdhcpservice="Disabled";
this.olddhcpservice="Disabled";
this.ipv6dhcpservice = {'new':'Disabled','old':'Disabled'};
this.olddhcp="";
this.newdhcp="";
this.commands="";
this.poolname="";
this.displaycommands="";
this.pooltypes=new Array({name:"--None--",value:""},{name:"IP Upsell",value:"upsell"},{name:"Private",value:"private"},{name:"Public",value:"public"});
this.poolTypeRegExp=new RegExp("ip(public|private|upsell)");
this.defpoolTypeRegExp=new RegExp("ip(public|private)-default");
this.optionRegExp = new RegExp(/\s+option\s+usr-opt-(\d+)-\w+\s+(\S+);/);
this.optionRegExpV6 = new RegExp(/\s+option\s+dhcp6.usr-opt-(\d+)-[\W\w]+\s+(\S+);/);
this.getHeaderHTML = function()
{
var tableHTML="<h2 class='sectiontitle' align='left'>DHCP </h2>";
tableHTML+="<div id='tabscontainer'>";
tableHTML+="<ul id='tablist'>";
tableHTML+="<li><a href='javascript:void(dhcp_config.display())' class=active>DHCP Pools</a></li>";
tableHTML+="<li><a href='javascript:void(excluded_address.display())'>Excluded-Address</a></li>";
tableHTML+="</ul>";
return tableHTML;
}
this.getdata=function(errstr)
{
ArciNavList.setActive("IP");
this.ipv6dhcpservice = {'new':'Disabled','old':'Disabled'};
this.olddhcp=new Array();
this.newdhcp=new Array();
this.poolname=new Array();
var ipver = ['ip','ipv6'];
for(var k=0;k<ipver.length;k++){
var execCommand = "?show "+ipver[k]+" dhcp database";
var xDoc =  WebUtil.execXml(WebUtil.execCommandContextXml+execCommand);
var dNode = null;
if (xDoc != null)
{
dNode = WebUtil.getResult (xDoc);
}
if (WebUtil.isError (dNode))
{
if(WebUtil.isError(dNode)=="Nothing configured")
{
}
else if(WebUtil.isError(dNode)=="not logged on")
{
return;
}
else
{
alert(WebUtil.isError(dNode));
return;
}
}
for(n=0;n<dNode.childNodes.length;n++) {
var dataNode=dNode.childNodes[n].firstChild;
if(dataNode==null) continue;
if(dataNode.nodeValue.indexOf('#')==-1 || dNode.childNodes[n].firstChild.nodeValue.match("Global scope option declarations"))
continue;
var name=JsspCore.trim(dataNode.nodeValue.substring(1));
var length=this.olddhcp.length;
this.olddhcp[length]=new Object();
this.newdhcp[length]=new Object();
this.olddhcp[length].ipver = (ipver[k]=='ip')?'v4':'v6';
this.olddhcp[length].domainname="";
this.olddhcp[length].winschkbox = "";
this.olddhcp[length].dnschkbox = "";
this.olddhcp[length].defaultrouter=(ipver[k]=='ip')?"":"N/A";
this.olddhcp[length].dnsserver="";
this.olddhcp[length].days="";
this.olddhcp[length].min="";
this.olddhcp[length].sec="";
this.olddhcp[length].msec="";
this.olddhcp[length].winsserver="";
this.olddhcp[length].author=false;
this.olddhcp[length].network="";
this.olddhcp[length].netmask="";
this.olddhcp[length].range="";
this.olddhcp[length].poolname=name;
this.olddhcp[length].pooltype="";
this.olddhcp[length].prefer="";
this.olddhcp[length].ranges=[];
this.olddhcp[length].options = {};
n++;
dataNode=dNode.childNodes[n].firstChild;
while(JsspCore.trim(dataNode.nodeValue)!='}') {
var searchStr = "";
var val=dataNode.nodeValue;
searchStr = (ipver[k]=='ip')?"domain-name ":"dhcp6.domain-search ";
if(val.search(searchStr)!=-1) {
searchStr = (ipver[k]=='ip')?new RegExp(/\s*option domain-name &quot;(.*)&quot;/):new RegExp(/\s*option dhcp6.domain-search &quot;(.*)&quot;/);
this.olddhcp[length].domainname= val.match(searchStr)[1];
}else if (val.search("option dhcp6.preference")!=-1){
searchStr = new RegExp(/\s*option dhcp6.preference (.*);/);
this.olddhcp[length].prefer = val.match(searchStr)[1];
}
else if(val.search("routers")!=-1) {
var startindex = val.indexOf("routers ");
var lastindex=val.indexOf(';',startindex);
if(ipver[k]=='ip')
this.olddhcp[length].defaultrouter=
val.substring(startindex+8,lastindex);
}
else if(val.search((ipver[k]=='ip')?"netbios-name-servers ":"dhcp6.netbios-servers ")!=-1)
{
searchStr = (ipver[k]=='ip')?"netbios-name-servers ":"dhcp6.netbios-servers ";
var startindex=val.indexOf(searchStr);
var lastindex=val.indexOf(';',startindex);
this.olddhcp[length].winsserver=
val.substring(startindex+searchStr.length,lastindex);
}
else if(val.search((ipver[k]=='ip')?"domain-name-servers ": "dhcp6.name-servers ")!=-1)
{
searchStr = (ipver[k]=='ip')?"domain-name-servers ": "dhcp6.name-servers ";
var startindex=val.indexOf(searchStr);
var lastindex=val.indexOf(';',startindex);
this.olddhcp[length].dnsserver=
val.substring(startindex+searchStr.length,lastindex);
}
else if(val.search("authoritative")!=-1)
{
this.olddhcp[length].author=true;
}
else if(val.search("default-lease-time")!=-1)
{
var startindex =
val.indexOf("default-lease-time ");
var lastindex=val.indexOf(';',startindex);
this.olddhcp[length].lease=
val.substring(startindex+19,lastindex);
this.olddhcp[length].days=
parseInt(this.olddhcp[length].lease / 86400);
var remain=this.olddhcp[length].lease % 86400;
this.olddhcp[length].min=
parseInt(remain / 3600);
remain=remain%3600;
this.olddhcp[length].sec=parseInt(remain / 60);
this.olddhcp[length].msec= remain % 60;			    }
else if(val.match(this.defpoolTypeRegExp))
{
this.olddhcp[length].pooltype=RegExp.$1
}
else if(val.match(this.poolTypeRegExp))
{
this.olddhcp[length].pooltype=RegExp.$1
}
else if(val.search((ipver[k]=='ip')?"subnet ":"subnet6 ")!=-1)
{
searchStr = (ipver[k]=='ip')?"subnet ":"subnet6 ";
var startindex = val.indexOf(searchStr);
var lastindex=val.indexOf( (ipver[k]=='ip')?"netmask":'{',startindex);
this.olddhcp[length].network=
val.substring(startindex+searchStr.length,lastindex-1);
startindex = val.indexOf("netmask ");
lastindex=val.indexOf("{",startindex);
if(ipver[k]=='ip')
this.olddhcp[length].netmask=
val.substring(startindex+8,lastindex-1);
else
this.olddhcp[length].netmask="";
}
else if (val.match(this.optionRegExp) || val.match(this.optionRegExpV6)) {
var optCode = RegExp.$1;
this.olddhcp[length].options[optCode] = {}
var optionval = RegExp.$2;
if (optionval.match(new RegExp(/&quot;(.*)&quot;/))) {
this.olddhcp[length].options[optCode].optIp = "text";
this.olddhcp[length].options[optCode].optIpVal = RegExp.$1;
} else {
this.olddhcp[length].options[optCode].optIp = "ip";
this.olddhcp[length].options[optCode].optIpVal = optionval;
}
}
else if(val.indexOf((ipver[k]=='ip')?'range ':'range6 ')!=-1) {
searchStr = (ipver[k]=='ip')?"range ":"range6 ";
var startindex = val.indexOf(searchStr);
var lastindex=val.indexOf(";",startindex);
var de=val.substring(startindex+6,lastindex);
de=JsspCore.trim(de);
var dearr=de.split(' ');
var len = this.olddhcp[length].ranges.length;
this.olddhcp[length].range+=dearr[0];
if(dearr.length>1) {
this.olddhcp[length].range+="-"+dearr[1];
this.olddhcp[length].ranges[len]=dearr[0]+"-"+dearr[1];
}
this.olddhcp[length].range+=" ";
}
n++;
dataNode=dNode.childNodes[n].firstChild;
}
}
}
var xDocx = WebUtil.execXml("/screens/cmnutil/getRunningConfig.xml"+"?8359");
var dataNodex = null;
if (xDocx != null)
{
dataNodex = WebUtil.getResult (xDocx);
}
if (WebUtil.isError (dataNodex))
{
return;
}
this.oldexaddress=new Array();
this.newexaddress=new Array();
this.oldv6exaddress=new Array();
this.newv6exaddress = new Array();
this.newdhcpservice="Disabled";
this.olddhcpservice="Disabled";
this.defpooltype="private";
this.priorities={ipupsell:"strict", private:"strict",public:"strict"};
var olddhcpIndex = -1;
if(dataNodex.hasChildNodes())
{
var ignoreFlag = false;
var ipver = 'v4';
var cmdNode = dataNodex.getElementsByTagName("cmd");
for(var n=0; n<cmdNode.length; n++) {
var cmdStr = cmdNode[n].hasChildNodes() ? cmdNode[n].firstChild.nodeValue: "";
if (cmdStr.match("^service dhcp$")) {
this.newdhcpservice="Enabled";
this.olddhcpservice=this.newdhcpservice;
}else if (cmdStr.match("^service dhcpv6$")) {
this.ipv6dhcpservice['new']="Enabled";
this.ipv6dhcpservice['old']="Enabled";
} else if(cmdStr.search("ip dhcp excluded-address ")!=-1) {
var str=dataNodex.childNodes[n].firstChild.nodeValue;
var startindex=str.indexOf("address ");
this.oldexaddress[this.oldexaddress.length]=str.substring(startindex+8,str.length );
this.newexaddress[this.newexaddress.length]=str.substring(startindex+8,str.length );
} else if(cmdStr.search("ipv6 dhcp excluded-address ")!=-1) {
var str=dataNodex.childNodes[n].firstChild.nodeValue;
var startindex=str.indexOf("address ");
this.oldv6exaddress[this.oldv6exaddress.length]=str.substring(startindex+8,str.length );
this.newv6exaddress[this.newv6exaddress.length]=str.substring(startindex+8,str.length );
}  else if(cmdStr.match(new RegExp("ip dhcp default-pool (.*)"))) {
this.defpooltype=RegExp.$1;
} else if(cmdStr.match(new RegExp("ip dhcp load-balance priority (.*) (.*)"))) {
this.priorities[RegExp.$2]=RegExp.$1;
} else if(cmdStr.match(new RegExp("ip dhcp pool (.*)"))) {
ipver = 'v4';
var pool_name = RegExp.$1;
for(var o=0; o<this.olddhcp.length; o++)
if(this.olddhcp[o].poolname == pool_name) break;
ignoreFlag = (o == this.olddhcp.length);
olddhcpIndex = o;
} else if (cmdStr.match(new RegExp("ipv6 dhcp pool (.*)"))){
ipver = 'v6';
var pool_name = RegExp.$1;
for(var o=0; o<this.olddhcp.length; o++)
if(this.olddhcp[o].poolname == pool_name) break;
ignoreFlag = (o == this.olddhcp.length);
olddhcpIndex = o;
}
if(ignoreFlag) continue;
if(cmdStr.match(new RegExp("dns-server (.*)"))) {
var dnsStr = RegExp.$1;
this.olddhcp[olddhcpIndex].dnschkbox = (dnsStr=="import");
}
if(cmdStr.match(new RegExp("netbios-name-server (.*)"))) {
var netbiosStr = RegExp.$1;
this.olddhcp[olddhcpIndex].winschkbox = (netbiosStr == "import");
}
}
for(var i=0;i<this.olddhcp.length;i++)
{
this.poolname[this.poolname.length]=this.olddhcp[i].poolname;
this.newdhcp[i].poolname=this.olddhcp[i].poolname;
this.newdhcp[i].winschkbox = this.olddhcp[i].winschkbox;
this.newdhcp[i].dnschkbox = this.olddhcp[i].dnschkbox;
this.newdhcp[i].defaultrouter=this.olddhcp[i].defaultrouter;
this.newdhcp[i].dnsserver=this.olddhcp[i].dnsserver;
this.newdhcp[i].winsserver=this.olddhcp[i].winsserver;
this.newdhcp[i].domainname=this.olddhcp[i].domainname;
this.newdhcp[i].days=this.olddhcp[i].days;
this.newdhcp[i].min=this.olddhcp[i].min;
this.newdhcp[i].sec=this.olddhcp[i].sec;
this.newdhcp[i].msec=this.olddhcp[i].msec;
this.newdhcp[i].author=this.olddhcp[i].author;
this.newdhcp[i].network=this.olddhcp[i].network;
this.newdhcp[i].netmask=this.olddhcp[i].netmask;
this.newdhcp[i].range=this.olddhcp[i].range;
this.newdhcp[i].pooltype=this.olddhcp[i].pooltype;
this.newdhcp[i].ipver=this.olddhcp[i].ipver;
this.newdhcp[i].prefer=this.olddhcp[i].prefer;
this.newdhcp[i].ranges=[];
for (var k=0; k<this.olddhcp[i].ranges.length; k++) {
this.newdhcp[i].ranges[k]=this.olddhcp[i].ranges[k];
}
this.newdhcp[i].options={};
for (var l in this.olddhcp[i].options) {
this.newdhcp[i].options[l]=this.olddhcp[i].options[l];
}
}
}
this.display1(errstr);
}
this.start=function()
{
var vm = document.getElementsByName('enable')[0];
this.newdhcpservice="Enabled";
var vm = document.getElementsByName('enable')[0];
vm.disabled = true;
vm = document.getElementsByName('disable')[0];
vm.disabled = false;
}
this.stop=function()
{
this.newdhcpservice="Disabled";
var vm = document.getElementsByName('enable')[0];
vm.disabled = false;
vm = document.getElementsByName('disable')[0];
vm.disabled = true;
}
this.display1 = function(errstr)
{
var tableHTML = "";
tableHTML+="<h2 class='sectiontitle'><em>Network > IP > </em> DHCP Server</h2>";
tableHTML +=ConfigSwitchHeader.getIpHeaderHTML("dhcp");
tableHTML+="<div id='tabcontentscontainer'> ";
tableHTML+="<div class='genericcontainer'> ";
tableHTML += "<table class='datatable'><tr><td colspan='3'>	<div align='left' class='containerheader'><h3>Enable DHCP Server</h3></div></td></tr>";
var ch = (this.newdhcpservice=="Enabled")? " checked" : "";
var chv6 = (this.ipv6dhcpservice['new']=="Enabled")? " checked" : "";
tableHTML +="<tr align='left'><td width=50% class='labelcell'>IPv4 DHCP Server</td> <td> <input type=\"checkbox\" class='radiocheckbox' name=\"enable\" " + ch+"> </td></tr>";
tableHTML +="<tr align='left'><td width=50% class='labelcell'>IPv6 DHCP Server</td> <td> <input type=\"checkbox\" class='radiocheckbox' name=\"ipv6enable\"" + chv6+" > </td></tr>";
if( WebUtil.isLicenseKeyInstalled( WebUtil.WLAN_PWA ) ) {
tableHTML +="<tr align='left'><td width=50% class='labelcell'><b>Default Pool Type</b></td> <td> <select name='defpooltype'><option value='private' ";
if (this.defpooltype=="private")
tableHTML += "SELECTED";
tableHTML += ">Private</option><option value='public' "
if (this.defpooltype=="public")
tableHTML += "SELECTED";
tableHTML += ">Public</option></select></td></tr>";
tableHTML +="<tr align='left'><td width=50% class='labelcell'><b>Load-Balance Priorties</b></td><td>";
tableHTML +="UpSell: <select name='upsellpriority'>";
tableHTML +="<option value='round-robin' ";
if (this.priorities.ipupsell=="round-robin")
tableHTML += "SELECTED";
tableHTML += ">Round-Robin</option><option value='strict' "
if (this.priorities.ipupsell=="strict")
tableHTML += "SELECTED";
tableHTML += ">Strict</option></select>";
tableHTML +="&nbsp;Private: <select name='privpriority'>";
tableHTML +="<option value='round-robin' ";
if (this.priorities.private=="round-robin")
tableHTML += "SELECTED";
tableHTML += ">Round-Robin</option><option value='strict' "
if (this.priorities.private=="strict")
tableHTML += "SELECTED";
tableHTML += ">Strict</option></select>";
tableHTML +="&nbsp;Public: <select name='pubpriority'>";
tableHTML +="<option value='round-robin' ";
if (this.priorities.public=="round-robin")
tableHTML += "SELECTED";
tableHTML += ">Round-Robin</option><option value='strict' "
if (this.priorities.public=="strict")
tableHTML += "SELECTED";
tableHTML += ">Strict</option></select>";
tableHTML += "</td></tr><tr>";
}
tableHTML += "</table>";
tableHTML += "<p></p>";
tableHTML += "<table class='datatable zebrastrip'><tr class='datatableplaintr'>";
tableHTML += "<td colspan='5'><div class='containerheader' align='left'><h3>Pool Configuration</h3></div></td></tr>";
tableHTML += "<tr><th>IP Version</th><th>Name</th><th>Default Router</th><th>Network</th>";
tableHTML += "<th style='display:none'>Range </th>";
tableHTML += "<th>Action</th></tr>";
for(var i=0; i<this.newdhcp.length;i++)
{
if(this.newdhcp[i]!=null)
{
tableHTML += "<tr align='left'><td>"+((this.newdhcp[i].ipver == 'v4')?'IPv4':'IPv6')+"</td><td>" + this.newdhcp[i].poolname + " </td>";
tableHTML+="<td>" + this.newdhcp[i].defaultrouter + " </td>";
tableHTML+="<td>" + this.newdhcp[i].network + " </td>";
tableHTML+="<td style='display:none'>" + this.newdhcp[i].range + " </td>";
tableHTML +="<TD class=actionscell valign='top'><INPUT class=button onclick=\"dhcp_config.onEdit("+i+")\" type=button value=\" Edit \"> ";
tableHTML +="<INPUT class=button onclick=\"dhcp_config.onDelete("+i+")\" type=button value=\" Delete \"></TD></TR>";
}
}
tableHTML += "<tr class='datatableplaintr' align='left'><td colspan='4'><input type='button' value=' Add ' class='button' onClick ='dhcp_config.onAdd()'> </td> </tr>";
tableHTML += "</table>";
tableHTML+="<p> </p> <div class='containerheader' align='left'><h3>Excluded Address Range</h3></div>";
tableHTML+="<table class='datatable'>";
tableHTML+="<tr align='left'> <td class='labelcell'>IPv4  Excluded Address</td> <td> <table> <tr align='left'><td rowspan='2'> <select id='exaddressv4' name='exaddress' size='4'>";
for(i=0;i<this.newexaddress.length;i++)
{
var add=this.newexaddress[i];
if(add.indexOf(' ')!=-1)
{
var index=add.indexOf(' ');
var first =add.substring(0,index);
var last=add.substring(index+1,add.length);
add=first + "-" + last;
}
if(this.newexaddress[i]!="")
tableHTML+="<option value='" + this.newexaddress[i] + "'>" + add + "</option>";
}
tableHTML+="</select> </td> <td ><input type ='button' name='addexaddress' value='Add' class='button' onClick='dhcp_config.addexaddress(\"v4\")' > </td></tr> <tr align='left'><td> <input type ='button' name='deleteexaddress' value='Delete' class='button' onClick='dhcp_config.deleteexaddress(\"v4\")' ></td> </tr></table></td></tr>";
tableHTML+="<tr align='left'> <td class='labelcell'>IPv6  Excluded Address</td> <td> <table> <tr align='left'><td rowspan='2'> <select id='exaddressv6' name='exaddress' size='4'>";
for(i=0;i<this.newv6exaddress.length;i++)
{
var add=this.newv6exaddress[i];
if(add.indexOf(' ')!=-1)
{
var index=add.indexOf(' ');
var first =add.substring(0,index);
var last=add.substring(index+1,add.length);
add=first + "-" + last;
}
if(this.newv6exaddress[i]!="")
tableHTML+="<option value='" + this.newv6exaddress[i] + "'>" + add + "</option>";
}
tableHTML+="</select> </td> <td ><input type ='button' name='addexaddress' value='Add' class='button' onClick='dhcp_config.addexaddress(\"v6\")' > </td></tr> <tr align='left'><td> <input type ='button' name='deleteexaddress' value='Delete' class='button' onClick='dhcp_config.deleteexaddress(\"v6\")' ></td> </tr></table></td></tr>";
tableHTML+="</table>";
tableHTML+="</div>";
tableHTML+="<div id='addexaddressx'> </div>";
tableHTML +="<p> </p>";
tableHTML +=WebUtil.showApplyCommandBar("&nbsp","dhcp_config.toggleCommands(this)","dhcp_config.onSubmit()");
tableHTML+="</div>";
var vm = WebUtil.show ('displayArea', true);
vm.innerHTML=tableHTML;
if(errstr!=null)
{
var vm=WebUtil.show('result',true);
vm.innerHTML=errstr;
}
}
this.toggleCommands=function(srcElt)
{
elt = document.getElementById('commands');
if (elt.style.display == 'block')
{
elt.style.display = 'none';
srcElt.innerHTML = 'View Commands';
}
else
{
this.command();
var fillcommand="";
if( this.displaycommands.length > 0 ) {
for(var i=0;i<this.displaycommands.length;i++)
{
fillcommand+=this.displaycommands[i]+"<br>";
}
} else {
fillcommand = WebUtil.noChangeMsg;
}
var vm=document.getElementById ('commands');
vm.innerHTML=fillcommand;
elt.style.display = 'block';
srcElt.innerHTML = 'Hide Commands';
}
}
this.deleteexaddress=function(ver)
{
var exaddress = (ver == 'v4')?document.getElementById('exaddressv4'):document.getElementById('exaddressv6');
if (exaddress.value=="")
alert("Pls. Select the item from the combo box");
else
{
var elements = new Array();
if(ver == 'v4'){
for(var i=0;i<this.newexaddress.length;i++){
if(exaddress.value==this.newexaddress[i]){
this.newexaddress[i]="";
}
}
}else {
for(var i=0;i<this.newv6exaddress.length;i++){
if(exaddress.value==this.newv6exaddress[i]){
this.newv6exaddress[i]="";
}
}
}
for(var i=0;i<exaddress.options.length;i++)
{
if(!exaddress.options[i].selected)
{
elements[elements.length] = exaddress.options[i].value;
}
}
exaddress.options.length =0;
for(var j=0;j<elements.length;j++)
{
exaddress.options[exaddress.options.length] = new Option(elements[j],elements[j]);
}
}
}
this.addexaddress=function(ipver)
{
var r= document.getElementsByName("enable")[0];
dhcp_config.newdhcpservice= (r.checked)? "Enabled" : "Disabled";
var r6= document.getElementsByName("ipv6enable")[0];
dhcp_config.ipv6dhcpservice['new']= (r6.checked)? "Enabled" : "Disabled";
var displayver = (ipver == 'v4')?"IPv4":'IPv6';
tableHTML="<div class='containerheader' align='left'><h3> Add Excluded Address</h3></div>";
tableHTML+="<table class='datatable'><tr>";
tableHTML+="<td class='labelcell'>"+displayver+" Excluded Range</td><td><input type=\"text\" size='15' name='low'> - <input type=\"text\" size='15' name='high'> </td></tr>";
tableHTML += "<tr><td><input type='button' value='Done ' class='button' onClick='dhcp_config.addexaddressadd(\""+ipver+"\")'> <input type='button' value=' Cancel ' class='button' onClick='dhcp_config.addexaddresscancel()'></td></tr>";
tableHTML+="</table> <p> </p>";
var vm=document.getElementById ('addexaddressx');
vm.innerHTML=tableHTML;
}
this.addexaddresscancel=function()
{
var vm=document.getElementById ('addexaddressx');
vm.innerHTML="";
}
this.addexaddressadd=function(ver)
{
var low=(document.getElementsByName('low')[0]).value;
var high=(document.getElementsByName('high')[0]).value;
var flag="";var textexaddress="";
flag=WebUtil.validateIP(low,ver);
if(flag.length>0)
{
var res = "Invalid value for low address";
var clr = "red";
this.getResult(res,clr);
return;
}
if(high!="")
{
var flag=WebUtil.validateIP(high,ver);
if(flag.length>0)
{
var res = "Invalid value for high address";
var clr = "red";
this.getResult(res,clr);
return;
}
textexaddress=low + " " + high;
}
else
{
textexaddress=low;
}
if(low=="")
{
var res = "Invalid lower range address";
var clr = "red";
this.getResult(res,clr);
return;
}
else
{
(document.getElementsByName('low')[0]).value="";
(document.getElementsByName('high')[0]).value="";
if(ver == 'v4')
this.newexaddress[this.newexaddress.length]=textexaddress;
else
this.newv6exaddress[this.newv6exaddress.length]=textexaddress;
this.display1();
}
}
function convertiptoint (ipstr) {
var ips=ipstr.split(".");
return (((parseInt(ips[0])*256) + parseInt(ips[1])) *256 + parseInt(ips[2]))*256 + parseInt(ips[3]);
}
this.onchangeRange = function (vm, isAdd) {
var vm1 = document.getElementsByName("ranges")[0];
var len = vm1.options.length;
if (vm.value=="Add") {
var network = null;
var netmask = null;
if (isAdd) {
network = document.getElementsByName("networkaddr1")[0].value;
netmask = document.getElementsByName("netmask1")[0].value
} else {
network = document.getElementsByName("network3")[0].value;
netmask = document.getElementsByName("netmask")[0].value
}
var startipvm=document.getElementsByName("startip")[0];
var startip=startipvm.value;
if(!WebUtil.isInNetwork(network, netmask, startip))
{
var res = "Start IP value is invalid or not consistent with network";
alert(res);
startipvm.select();
return;
}
var endipvm=document.getElementsByName("endip")[0];
var endip=endipvm.value;
if(!WebUtil.isInNetwork(network, netmask, endip))
{
var res = "End IP value is invalid or not consistent with network";
alert(res);
endipvm.select();
return;
}
var sip1 = convertiptoint(startip);
var eip1 = convertiptoint(endip);
if (eip1 < sip1) {
var res = "Start ip can't be greater than end ip";
alert(res);
startipvm.select();
return;
}
for (var i=0; i<vm1.options.length; i++) {
var ipstr = vm1.options[i].value.split("-");
var sip = convertiptoint(ipstr[0]);
var eip = convertiptoint(ipstr[1]);
if (!(sip>eip1 || eip < sip1)) {
var res = "Range overlaps with an existing range for this pool";
alert(res);
startipvm.select();
return;
}
}
var range = startip + "-" + endip;
vm1.options[len]=new Option(range, range);
startipvm.value="";
endipvm.value="";
} else {
if (vm1.selectedIndex==-1) {
return;
} else {
var i = vm1.selectedIndex;
vm1.options[i]=vm1.options[i+1];
vm1.options.length=len-1;
}
}
}
this.onEdit = function(index)
{
var r= document.getElementsByName("enable")[0];
var r6= document.getElementsByName("ipv6enable")[0];
var checkV4 =  (this.newdhcp[index].ipver == 'v4')?'selected':'';
var checkV6 = (this.newdhcp[index].ipver == 'v6')?'selected':'';
this.newdhcpservice= (r.checked)? "Enabled" : "Disabled";
this.ipv6dhcpservice['new'] = (r6.checked)? "Enabled" : "Disabled";
var tableHTML = "";
tableHTML+="<h2 class='sectiontitle'><em>Network > IP > DHCP > </em> Edit DHCP Pool ("+ this.newdhcp[index].poolname + ")</h2> <div align='right'> <input type='button' value='&laquo; Back ' class='button' onClick='dhcp_config.display1()'> </div>";
tableHTML +="<div class='genericcontainer'> ";
tableHTML += "<table class='datatable'>";
tableHTML += "<tr align='left'><td class='labelcell'>IP version</td>";
tableHTML += "<td colspan='3'><select id='ipver1' onchange='dhcp_config.onIPVerChange()' disabled><option value = 'v4' "+ checkV4+">IPv4</option><option value = 'v6'"+ checkV6+">IPv6</option></select></td></tr>";
tableHTML += "<tr align='left' id='default_router' name='onlyipv4'><td class='labelcell'>Default Router</td><td colspan='3'><input type=\"text\" size='20' name='defrouter'></td></tr>";
tableHTML += "<tr align='left'><td class='labelcell'>DNS Servers </td>";
tableHTML += "<td><input type=\"text\" size='20' name='dnsserver'>";
if(this.newdhcp[index].ipver == 'v4'){
tableHTML += "<input type='checkbox' name='dnsChkbox' class='radiocheckbox' onClick='dhcp_config.toggleField(\"edit\", \"dns\", "+index+")' ";
tableHTML += ( this.newdhcp[index].dnschkbox == true ) ? 'checked ': '';
tableHTML += "/>Import from DHCP/PPPoE";
}
tableHTML += "<font color='blue'> (Multiple DNS Servers should be separated by spaces)</font></td></tr>";
tableHTML += "<tr align='left'><td class='labelcell'>Domain Name</td><td><input type=\"text\" size='20' name='domainname'></td></tr>";
if(this.newdhcp[index].ipver == 'v4'){
tableHTML += "<tr align='left'><td class='labelcell'>WINS Servers </td>";
tableHTML += "<td><input type=\"text\" size='20' name='winsserver'>";
tableHTML += "<input type='checkbox' name='winsChkbox' class='radiocheckbox' onClick='dhcp_config.toggleField(\"edit\", \"wins\")' ";
tableHTML += ( this.newdhcp[index].winschkbox == true ) ? 'checked ' : '';
tableHTML += "/>Import from DHCP/PPPoE" ;
tableHTML += "<font color='blue'> (Multiple WINS Servers should be separated by spaces)</font></td></tr>";
} else if (this.newdhcp[index].ipver == 'v6'){
tableHTML += "<tr align='left'><td class='labelcell'>Preference </td>";
tableHTML += "<td><input type=\"text\" size='20' name='prefer' value='"+this.newdhcp[index].prefer+"'>";
tableHTML += "</td></tr>";
}
tableHTML += "<tr align='left'><td class='labelcell'>Lease</td><td><input type=\"text\" size='5' name='leasedays' maxlength = '5'> Days   <input type=\"text\" size='5' name='leasehrs' maxlength = '2'> Hrs   <input type=\"text\" size='5' name='leasemins' maxlength = '2'> Mins <input type=\"text\" size='5' name='leasesecs' maxlength = '2'> Secs</td></tr>";
tableHTML += "<tr align='left'><td class='labelcell'>Network</td><td>IP Address  <input type=\"text\" size='20' name='network3'> <span  id='hidnetmask' name='onlyipv4'> Netmask  <input type=\"text\" size='20' name='netmask'> </span> </td></tr>";
tableHTML += "<tr align='left'><td class='labelcell' valign='top'>Option</td><td colspan='3' valign='top'>";
tableHTML += "<div style='width:400px;'><table cellspacing='0'cellpadding='0' id='optDatataTab' border='0'><tr bgcolor='#ADC3DC'><th>Option</th><th>IP/Text</th><th>Value</th><th style='width:18px'>Action</th></tr>";
tableHTML += "</table></div>";
tableHTML += "<div id='blankHeight'style='height:5px;'></div><div id='addOptTab'><input type='button' onclick='dhcp_config.addAction()' value=' Add ' class='button'></div>";
tableHTML += "<div style='height:5px;'></div><div id='putOptValTab' style='display:none;width:400px;'><table class='datatable'>";
tableHTML += "<tr><td class='labelcell' width='300px;'>Option</td><td align='right'><input type='text' value='' name='optCode_dup' id='optCode_dup'style='width:95px;'></td></tr>";
tableHTML += "<tr><td class='labelcell'>IP/Text</td><td align='right'>";
tableHTML += "<select value='' name='optIp_dup' id='optIp_dup' style='width:97px'><option value=''>- Select -</option><option value='ip'>ip</option><option value='text'>text</option></select></td></tr>";
tableHTML += "<tr><td class='labelcell'>Value</td><td align='right'><input type='text' value='' name='optIpVal_dup' id='optIpVal_dup'style='width:95px;'></td></tr><tr><td colspan='2'><input type='button' onclick='dhcp_config.addToDHCPOption();' value='Add' class='button'>&nbsp;<input type='button' value='Cancel' class='button' onclick='dhcp_config.cancelOpttab();'></td></tr></table></div>";
tableHTML += "</td></tr>";
if( WebUtil.isLicenseKeyInstalled( WebUtil.WLAN_PWA )  && this.newdhcp[index].ipver == 'v4') {
tableHTML += "<tr align='left' id='pool_type'><td class='labelcell'>Pool Type</td><td><select name='pooltype' onchange='dhcp_config.onChangePoolType(this)'>";
for (var i=0; i<this.pooltypes.length; i++) {
tableHTML += "<option ";
if (this.pooltypes[i].value == this.newdhcp[index].pooltype) {
tableHTML += "SELECTED";
}
tableHTML += " value='"+this.pooltypes[i].value+"'>"+this.pooltypes[i].name+"</option>";
}
tableHTML += "</select></td></tr>";
tableHTML += "<tr align='left'><td class='labelcell'>IP Range</td>";
tableHTML += "<td><table><tr><td rowspan=3 width='30'><select name='ranges' size=5>";
for (var i=0; i<this.newdhcp[index].ranges.length; i++) {
tableHTML += "<option ";
tableHTML += " value='"+this.newdhcp[index].ranges[i]+"'>"+this.newdhcp[index].ranges[i]+"</option>";
}
tableHTML += "</select></td>";
tableHTML += "<td>Start  <input type=\"text\" size='20' name='startip'>&nbsp; End  <input type=\"text\" size='20' name='endip'></td></tr><tr><td><input type='button' class='button' value='Add' onclick='dhcp_config.onchangeRange(this)'> &nbsp; <input type='button' class='button' value='Remove' onclick='dhcp_config.onchangeRange(this)'></td></tr></table> </td></tr>";
}
tableHTML += "<tr><td colspan='2' align='right'> <input type='button' value=' Done ' class='button' onClick='dhcp_config.onUpdate(" +index + ")'></td></tr>";
tableHTML += "</table></div>";
tableHTML +="<div id='commandsdesc'> </div>";
tableHTML +="<div id='result'> </div>";
var vm = WebUtil.show ('displayArea', true);
vm.innerHTML=tableHTML;
var table = document.getElementById("optDatataTab");
if (this.newdhcp[index].options) {
for(var o in this.newdhcp[index].options) {
var opt = this.newdhcp[index].options[o];
if(o !="" && opt.optIpVal!="" && opt.optIp!="") {
this.addToDHCPOption_main(table, o, opt.optIp, opt.optIpVal);
}
}
}
this.onIPVerChange(this.newdhcp[index].ipver);
document.getElementsByName("defrouter")[0].value = this.newdhcp[index].defaultrouter;
var servers=this.newdhcp[index].dnsserver.split(',');
if (servers != null) {
this.newdhcp[index].dnsserver="";
for(n=0;n<servers.length;n++) {
var v=JsspCore.trim(servers[n]);
if (v != null) {
if(v.length==0) continue;
this.newdhcp[index].dnsserver+=v+" ";
}
}
} else {
this.newdhcp[index].dnsserver="";
}
if (this.newdhcp[index].dnsserver != "") {
this.newdhcp[index].dnsserver=JsspCore.trim(this.newdhcp[index].dnsserver);
}
document.getElementsByName("dnsserver")[0].value = this.newdhcp[index].dnsserver;
document.getElementsByName("domainname")[0].value = this.newdhcp[index].domainname;
servers=this.newdhcp[index].winsserver.split(',');
if (servers != null) {
this.newdhcp[index].winsserver="";
for(n=0;n<servers.length;n++) {
var v=JsspCore.trim(servers[n]);
if (v != null) {
if(v.length==0) continue;
this.newdhcp[index].winsserver+=v+" ";
}
}
} else {
this.newdhcp[index].winsserver="";
}
if (this.newdhcp[index].winsserver != "") {
this.newdhcp[index].winsserver=JsspCore.trim(this.newdhcp[index].winsserver);
}
if(document.getElementsByName("winsserver")[0])
document.getElementsByName("winsserver")[0].value = this.newdhcp[index].winsserver;
document.getElementsByName("leasedays")[0].value = this.newdhcp[index].days;
document.getElementsByName("leasehrs")[0].value = this.newdhcp[index].min;
document.getElementsByName("leasemins")[0].value = this.newdhcp[index].sec;
if( WebUtil.isLicenseKeyInstalled( WebUtil.WLAN_PWA ) && this.newdhcp[index].ipver == 'v4' ) {
for (var i=0; i<this.pooltypes.length; i++) {
if (this.pooltypes[i].value==this.newdhcp[index].pooltype) {
document.getElementsByName("pooltype")[0].selectedIndex=i;
break;
}
}
}
document.getElementsByName("leasesecs")[0].value = this.newdhcp[index].msec;
document.getElementsByName("network3")[0].value = this.newdhcp[index].network;
document.getElementsByName("netmask")[0].value = this.newdhcp[index].netmask;
dhcp_config.toggleField( 'edit', 'dns');
if (this.newdhcp[index].ipver == "v4")
dhcp_config.toggleField( 'edit', 'wins');
}
this.onSelection = function(index)
{
this.selectedIndex = index;
}
this.onUpdate = function(index)
{
var dnsChkbox = document.getElementsByName('dnsChkbox')[0];
var winsChkbox = document.getElementsByName('winsChkbox')[0];
var ipver = document.getElementById('ipver1').value;
var days = document.getElementsByName('leasedays')[0];
var hrs = document.getElementsByName('leasehrs')[0];
var mins = 	document.getElementsByName('leasemins')[0];
var sec = document.getElementsByName('leasesecs')[0];
var defaultrouter=(document.getElementsByName("defrouter")[0])?document.getElementsByName("defrouter")[0].value:"";
var pref = document.getElementsByName('prefer')[0];
if (pref && pref.value !=""){
if(pref.value.match(new RegExp(/^\s*[0-9]+\s*$/)) == null || (pref.value < 1 || pref.value > 255)){
var res = "Please enter value for Preference between 1-255";
var clr = "red";
this.getResult(res,clr);
pref.focus();
return;
}
}
if (hrs.value !="" && hrs.value.match(new RegExp(/^\s*[0-9]+\s*$/)) == null || (hrs.value < 0 || hrs.value > 23)){
var res = "Please enter value for lease hours between 0-23";
var clr = "red";
this.getResult(res,clr);
hrs.focus();
return;
}
if (days.value != "" && days.value.match(new RegExp(/^\s*[0-9]+\s*$/)) == null || (days.value < 0 || days.value > 49709)){
var res = "Please enter value for lease days between 0-49709";
var clr = "red";
this.getResult(res,clr);
days.focus();
return;
}
if (mins.value !="" && mins.value.match(new RegExp(/^\s*[0-9]+\s*$/)) == null || (mins.value < 0 || mins.value > 59)){
var res = "Please enter value for lease minutes between 0-59";
var clr = "red";
this.getResult(res,clr);
mins.focus();
return;
}
if (sec.value !="" && sec.value.match(new RegExp(/^\s*[0-9]+\s*$/)) == null || (parseInt(sec.value) < 0 || parseInt(sec.value) > 59)){
var res = "Please enter value for lease seconds between 0-59";
var clr = "red";
this.getResult(res,clr);
sec.focus();
return;
}
if(defaultrouter!="" && ipver == 'v4')
{
var flag=WebUtil.validateIP(defaultrouter);
if(flag.length>0)
{
var res = "Invalid value for default router";
var clr = "red";
this.getResult(res,clr);
return;
}
}
if( ipver == 'v4' && !winsChkbox.checked ) {
var winsserver=document.getElementsByName("winsserver")[0].value;
if(winsserver!="")
{
var servers=winsserver.split(' ');
for(n=0;n<servers.length;n++) {
if(servers[n].length==0) continue;
var flag=WebUtil.validateIP(servers[n],ipver);
if(flag.length>0)
{
var res = "Invalid value for WINS server";
var clr = "red";
this.getResult(res,clr);
return;
}
}
}
}
if((dnsChkbox && !dnsChkbox.checked )|| ipver == 'v6'){
var dnsserver=document.getElementsByName("dnsserver")[0].value;
if(dnsserver!="")
{
var servers=dnsserver.split(' ');
for(n=0;n<servers.length;n++) {
if(servers[n].length==0) continue;
var flag=WebUtil.validateIP(servers[n],ipver);
if(flag.length>0)
{
var res = "Invalid value for DNS server";
var clr = "red";
this.getResult(res,clr);
return;
}
}
}
}
var network=document.getElementsByName("network3")[0];
var flag=(ipver == 'v4')?WebUtil.validateIP(network.value):WebUtil.validateIpv6Prefix(network);
if(flag.length>0)
{
var res = "Invalid value for network";
var clr = "red";
this.getResult(res,clr);
return;
}
var netmask=document.getElementsByName("netmask")[0].value;
var flag = "";
if (ipver == 'v4')
flag=WebUtil.validateIP(netmask);
if(flag.length>0)
{
var res = "Invalid value for netmask";
var clr = "red";
this.getResult(res,clr);
return;
}
this.newdhcp[index].winschkbox = (winsChkbox)?winsChkbox.checked:false;
this.newdhcp[index].dnschkbox =(dnsChkbox)?dnsChkbox.checked:false;
this.newdhcp[index].defaultrouter=(document.getElementsByName("defrouter")[0])?document.getElementsByName("defrouter")[0].value:"";
this.newdhcp[index].dnsserver=document.getElementsByName("dnsserver")[0].value;
this.newdhcp[index].winsserver=(document.getElementsByName("winsserver")[0])?document.getElementsByName("winsserver")[0].value:"";
this.newdhcp[index].domainname=document.getElementsByName("domainname")[0].value;
if(document.getElementsByName("prefer")[0]){
this.newdhcp[index].prefer=document.getElementsByName("prefer")[0].value;
}
this.newdhcp[index].days=document.getElementsByName("leasedays")[0].value;
this.newdhcp[index].min=document.getElementsByName("leasehrs")[0].value;
this.newdhcp[index].sec=document.getElementsByName("leasemins")[0].value;
if (WebUtil.isLicenseKeyInstalled(WebUtil.WLAN_PWA) && (document.getElementById('ipver1').value == 'v4')) {
this.newdhcp[index].pooltype = document.getElementsByName("pooltype")[0].value;
var vm = document.getElementsByName("ranges")[0];
for (var i = 0; i < vm.options.length; i++) {
this.newdhcp[index].ranges[i] = vm.options[i].value;
}
this.newdhcp[index].ranges.length=vm.options.length;
this.newdhcp[index].range=this.newdhcp[index].ranges.toString();
}
this.newdhcp[index].msec=document.getElementsByName("leasesecs")[0].value;
this.newdhcp[index].network=document.getElementsByName("network3")[0].value;
this.newdhcp[index].netmask=document.getElementsByName("netmask")[0].value;
var newobj = this.newdhcp[index];
var table = document.getElementById("optDatataTab");
newobj.options = {};
for(var i = 1; table.rows.length > i; i++) {
var optCode = table.rows[i].cells[0].firstChild.nodeValue;
newobj.options[optCode] = {};
if (table.rows[i].cells[1].firstChild.nodeValue == "text")
newobj.options[optCode].optIp = "text";
else
newobj.options[optCode].optIp = "ip";
newobj.options[optCode].optIpVal    = table.rows[i].cells[2].firstChild.nodeValue;
}
this.display1();
}
this.onCancel = function()
{
var edit=document.getElementById('onedit');
edit.innerHTML=" ";
}
this.onIPVerChange = function(ipver){
var ipv4elt = [];
ipv4elt[ipv4elt.length] = (ipver)?ipver:document.getElementById('ipver1');
ipv4elt[ipv4elt.length] = document.getElementsByName('dnsChkbox')[0];
ipv4elt[ipv4elt.length] = document.getElementsByName('winsChkbox')[0];
var ipv4IdArray = ['default_router', 'hidnetmask', 'pool_type', 'ip_range','importdhcp', 'wins_server'];
for(var a = 0; a < ipv4IdArray.length; a++){
var rowElement = document.getElementById(ipv4IdArray[a]);
if (rowElement &&( ipv4elt[0].value == 'v4'  || ipver == 'v4'))
rowElement.style.display = "";
else if(rowElement && ipv4elt[0].value != 'v4')
rowElement.style.display = 'none';
}
var ipv6IdArray = ['preferCont'];
for(var v = 0; v < ipv6IdArray.length; v++){
var rowElementipv6 = document.getElementById(ipv6IdArray[v]);
if(ipv6IdArray[v] == 'preferCont' && rowElementipv6 && ipv4elt[0].value != 'v6')
rowElementipv6.style.display = 'none';
else if(ipv6IdArray[v] == 'preferCont' && rowElementipv6 && ipv4elt[0].value == 'v6')
rowElementipv6.style.display = '';
}
for (var i = 1; i < ipv4elt.length ; i++ ){
if(ipv4elt[i] && ipv4elt[0].value != 'v4'){
ipv4elt[i].disabled = true;
}else if (ipv4elt[i] && ipv4elt[0].value == 'v4'){
ipv4elt[i].disabled = false;
}
}
}
this.onAdd = function()
{
var r= document.getElementsByName("enable")[0];
var r6= document.getElementsByName("ipv6enable")[0];
this.newdhcpservice= (r.checked)? "Enabled" : "Disabled";
this.ipv6dhcpservice['new'] = (r6.checked)? "Enabled" : "Disabled";
var tableHTML = "";
tableHTML+="<h2 class='sectiontitle'><em>Network > IP > DHCP > </em> Add DHCP Pool</h2> <div align='right'> <input type='button' value='&laquo; Back ' class='button' onClick='dhcp_config.display1()'> </div>";
tableHTML += "<table width=100%><tr><td>";
tableHTML +="<div class='genericcontainer'> ";
tableHTML += "<table class='datatable'>";
tableHTML += "<tr align='left'><td class='labelcell'>IP version</td>";
tableHTML += "<td colspan='3'><select id='ipver1' onchange='dhcp_config.onIPVerChange()'><option value = 'v4'>IPv4</option><option value = 'v6'>IPv6</option></select></td></tr>";
tableHTML += "<tr align='left'><td class='labelcell'>Pool Name</td><td colspan='3'><input type=\"text\" size='20' name='pname1'></td></tr>";
tableHTML += "<tr align='left' id='default_router' name='onlyipv4'><td class='labelcell'>Default Router</td><td colspan='3'><input type=\"text\" size='20' name='defrouter1'></td></tr>";
tableHTML += "<tr align='left'><td class='labelcell'>DNS Servers </td>";
tableHTML += "<td><input type=\"text\" size='20' name='dnsserver1'>";
tableHTML += "<span id='importdhcp'><input type='checkbox' name='dnsChkbox' class='radiocheckbox' onClick='dhcp_config.toggleField(\"add\", \"dns\")' />Import from DHCP/PPPoE</span>";
tableHTML += "<font color='blue'> (Multiple DNS Servers should be separated by spaces)</font></td></tr>";
tableHTML += "<tr align='left'><td class='labelcell'>Domain Name</td><td><input type=\"text\" size='20' name='domainname1'></td></tr>";
tableHTML += "<tr align='left' id ='wins_server'><td class='labelcell'>WINS Servers </td>";
tableHTML += "<td><input type=\"text\" size='20' name='winsserver1'>";
tableHTML += "<input type='checkbox' name='winsChkbox' class='radiocheckbox' onClick='dhcp_config.toggleField(\"add\", \"wins\")' />Import from DHCP/PPPoE";
tableHTML += "<font color='blue'> (Multiple WINS Servers should be separated by spaces)</font></td></tr>";
tableHTML += "<tr align='left' name = 'prefer_cont' id='preferCont' style = 'display:none'><td class='labelcell'>Preference </td>";
tableHTML += "<td><input type=\"text\" size='20' name='prefer'>";
tableHTML += "</td></tr>";
tableHTML += "<tr align='left'><td class='labelcell'>Lease</td><td colspan='3'><input type=\"text\" size='5' name='leasedays1' maxlength = '5'> Days   <input type=\"text\" size='5' name='leasehrs1' maxlength = '2'> Hrs   <input type=\"text\" size='5' name='leasemins1' maxlength = '2'> Mins <input type=\"text\" size='5' name='leasesecs1' maxlength = '2'> Secs </td></td></td></td></tr>";
tableHTML += "<tr align='left'><td class='labelcell'>Network</td><td colspan='3'>IP Address<input type=\"text\" size='15' name='networkaddr1'><span id='hidnetmask' name='onlyipv4'> Netmask<input type=\"text\" size='15' name='netmask1'> </span> </td></tr>";
tableHTML += "<tr align='left'><td class='labelcell' valign='top'>Option</td><td colspan='3' valign='top'>";
tableHTML += "<div style='width:400px;'><table cellspacing='0'cellpadding='0' id='optDatataTab' border='0'><tr bgcolor='#ADC3DC'><th>Option</th><th>IP/Text</th><th>Value</th><th style='width:18px'>Action</th></tr>";
tableHTML += "</table></div>";
tableHTML += "<div id='blankHeight'style='height:5px;'></div><div id='addOptTab'><input type='button' onclick='dhcp_config.addAction()' value=' Add ' class='button'></div>";
tableHTML += "<div style='height:5px;'></div><div id='putOptValTab' style='display:none;width:400px;'><table class='datatable'>";
tableHTML += "<tr><td class='labelcell' width='300px;'>Option</td><td align='right'><input type='text' value='' name='optCode_dup' id='optCode_dup'style='width:95px;'></td></tr>";
tableHTML += "<tr><td class='labelcell'>IP/Text</td><td align='right'>";
tableHTML += "<select value='' name='optIp_dup' id='optIp_dup' style='width:97px'><option value=''>- Select -</option><option value='ip'>ip</option><option value='text'>text</option></select></td></tr>";
tableHTML += "<tr><td class='labelcell'>Value</td><td align='right'><input type='text' value='' name='optIpVal_dup' id='optIpVal_dup'style='width:95px;'></td></tr><tr><td colspan='2'><input type='button' onclick='dhcp_config.addToDHCPOption();' value='Add' class='button'>&nbsp;<input type='button' value='Cancel' class='button' onclick='dhcp_config.cancelOpttab();'></td></tr></table></div>";
tableHTML += "</td></tr>";
if( WebUtil.isLicenseKeyInstalled( WebUtil.WLAN_PWA )) {
tableHTML += "<tr align='left' id='pool_type' name = 'onlyipv4'><td class='labelcell'>Pool Type</td><td><select name='pooltype' onchange='dhcp_config.onChangePoolType(this)'>";
for (var i=0; i<this.pooltypes.length; i++) {
tableHTML += "<option ";
tableHTML += " value='"+this.pooltypes[i].value+"'>"+this.pooltypes[i].name+"</option>";
}
tableHTML += "</select></td></tr>";
tableHTML += "<tr align='left' name = 'onlyipv4'id='ip_range' style='display:none'><td class='labelcell'>IP Range</td>";
tableHTML += "<td><table><tr><td rowspan=3 width='30'><select name='ranges' size=5>";
tableHTML += "</select></td>";
tableHTML += "<td>Start  <input type=\"text\" size='20' name='startip'>&nbsp; End  <input type=\"text\" size='20' name='endip'></td></tr><tr><td><input type='button' class='button' value='Add' onclick='dhcp_config.onchangeRange(this, true)'> &nbsp; <input type='button' class='button' value='Remove' onclick='dhcp_config.onchangeRange(this, true)'></td></tr></table> </td></tr>";
}
tableHTML += "</table></tr></td><p> </p><tr><td align=right colspan='4'><input type='button' value=' Done ' class='button' onClick='dhcp_config.onAddPool()'> <input type='button' value=' Cancel ' class='button' onClick=\"dhcp_config.display1()\"></td></tr></table>";
tableHTML += "</div>";
tableHTML +="<div id='commandsdesc'> </div>";
tableHTML +="<div id='result'> </div>";
var vm = WebUtil.show ('displayArea', true);
vm.innerHTML=tableHTML;
if(document.getElementById('ipver1').value == 'v4' && WebUtil.isLicenseKeyInstalled( WebUtil.WLAN_PWA )){
document.getElementById('ip_range').style.display='';
}
var ipver = document.getElementById('ipver');
var wins_server = document.getElementById('wins_server');
if(document.getElementById('ipver1').value == 'v6' ){
wins_server.display = 'none';
}else
wins_server.display = "";
}
this.addAction = function(){
document.getElementById("addOptTab").style.display = "none";
document.getElementById("putOptValTab").style.display = "";
document.getElementById("optCode_dup").value = "";
document.getElementById("optIp_dup").value = "";
document.getElementById("optIpVal_dup").value = "";
document.getElementById("blankHeight").style.display = "none";
}
this.cancelOpttab = function(){
document.getElementById("putOptValTab").style.display = "none";
document.getElementById("addOptTab").style.display = "";
}
var dataCount = 2;
this.addToDHCPOption = function ()
{
var optC = document.getElementById("optCode_dup").value;
var optI = document.getElementById("optIp_dup").value;
var optIV = document.getElementById("optIpVal_dup").value;
var table = document.getElementById("optDatataTab");
if(optC == ""){
var res = "Please enter value for option code.";
var clr = "red";
this.getResult(res,clr);
document.getElementById("optCode_dup").select();
return;
}
else if (optC !="" && optC.match(new RegExp(/^\s*[0-9]+\s*$/)) == null || (parseInt(optC) < 0 || parseInt(optC) > 254)){
var res = "Please enter value for option code between 0-254";
var clr = "red";
this.getResult(res,clr);
document.getElementById("optCode_dup").select();
return;
}
else if(optC){
var table = document.getElementById("optDatataTab");
for(var i = 1; table.rows.length > i; i++) {
if(optC == parseInt(table.rows[i].cells[0].firstChild.nodeValue)){
var res = "Option code Already exist, Please try for other.";
var clr = "red";
this.getResult(res,clr);
document.getElementById("optCode_dup").select();
return;
}
}
}
if(optC != ""){
if(optI == ""){
var res = "Please select IP or Text";
var clr = "red";
this.getResult(res,clr);
return;
}
}
if(optC != "" && optI != ""){
var ipversion = document.getElementById('ipver1').value;
if(document.getElementById("optIpVal_dup").value == "" && optI == 'ip'){
var res = "Please specifiy IP"+ipversion+" address";
var clr = "red";
this.getResult(res,clr);
document.getElementById("optIpVal_dup").select();
return;
}
else if(document.getElementById("optIpVal_dup").value == "" && optI == 'text'){
var res = "Option string can not be blank.";
var clr = "red";
this.getResult(res,clr);
document.getElementById("optIpVal_dup").select();
return;
}
else if(optI == 'ip'){
var option_iptext_val=document.getElementsByName("optIpVal_dup")[0];
if(option_iptext_val.value!="")
{
var servers=option_iptext_val.value.split(' ');
for(n=0;n<servers.length;n++) {
if(servers[n].length==0) continue;
var flag=WebUtil.validateIP(servers[n],ipversion);
if(flag.length>0)
{
var res = "Please enter a valid IP"+ipversion+" address";
var clr = "red";
this.getResult(res,clr);
document.getElementById("optIpVal_dup").select();
return;
}
}
}
}
}
document.getElementById("result").innerHTML = "";
this.addToDHCPOption_main(table, optC, optI, optIV);
}
this.addToDHCPOption_main = function (table, optC, optI, optIV)
{
var rowCount = table.rows.length;
var row = table.insertRow(rowCount);
row.id = "row_"+dataCount;
var cell1 = row.insertCell(0);
cell1.innerHTML = optC;
cell1.style.paddingLeft = "7px";
var cell2 = row.insertCell(1);
cell2.innerHTML = optI;
cell2.style.paddingLeft = "8px";
var cell3 = row.insertCell(2);
cell3.innerHTML = optIV;
cell3.style.paddingLeft = "8px";
var cell4 = row.insertCell(3);
var element2 = document.createElement("input");
element2.type = "button";
element2.value = "Delete";
element2.id = dataCount;
element2.className = 'button';
element2.setAttribute("onclick", "deleteDataRow(this.id)");
cell4.appendChild(element2);
document.getElementById("putOptValTab").style.display = "none";
document.getElementById("addOptTab").style.display = "";
dataCount++;
}
deleteDataRow = function(id){
document.getElementById("optDatataTab").getElementsByTagName("tbody")[0].removeChild(document.getElementById("row_"+id));
}
this.toggleField = function( mode, type, index ){
var labelDnsServer  = 'dnsserver';
var labelWinsServer = 'winsserver';
var generalChkbox   = "";
var generalTxtbox   = "";
if( mode == 'add' ) {
labelDnsServer+= '1'; labelWinsServer+='1';
}
if( type == 'dns' ) {
generalChkbox = document.getElementsByName('dnsChkbox')[0];
generalTxtbox = document.getElementsByName(labelDnsServer)[0];
} else if( type == 'wins') {
generalChkbox = document.getElementsByName('winsChkbox')[0];
generalTxtbox = document.getElementsByName(labelWinsServer)[0];
}
if(document.getElementById('ipver1').value == 'ipv4'){
if( generalChkbox.checked ) {
if( generalTxtbox.value.length == 0 )
WebUtil.disableTextField( generalTxtbox );
else
generalTxtbox.disabled = true;
} else {
if( mode == 'edit' && type == 'dns' && index != null ) {
if( this.olddhcp[index].dnschkbox )
generalTxtbox.value = "";
}
WebUtil.enableTextField( generalTxtbox );
}
}
}
this.onChangePoolType = function (vm, name) {
var vm1 = document.getElementsByName(name)[0];
if (vm1) {
vm1.disabled=(vm.value=="upsell");
if (vm1.disabled)
vm1.checked=false;
}
}
this.onAddPool = function()
{
var poolName = document.getElementsByName('pname1')[0];
var ipver = document.getElementById('ipver1').value;
var olddhcp = [];
olddhcp = this.olddhcp;
var days = document.getElementsByName('leasedays1')[0];
var hrs = document.getElementsByName('leasehrs1')[0];
var mins = 	document.getElementsByName('leasemins1')[0];
var sec = document.getElementsByName('leasesecs1')[0];
var defaultrouter=(document.getElementsByName("defrouter")[0])?(document.getElementsByName("defrouter")[0].value):"";
var pref = document.getElementsByName('prefer')[0];
if (poolName.value ==""){
var res = "Please enter valid pool name";
var clr = "red";
this.getResult(res,clr);
poolName.focus();
return;
}
if (pref.value !=""){
if(pref.value.match(new RegExp(/^\s*[0-9]+\s*$/)) == null || (pref.value < 1 || pref.value > 255)){
var res = "Please enter value for Preference between 1-255";
var clr = "red";
this.getResult(res,clr);
pref.focus();
return;
}
}
if (days.value != "" && days.value.match(new RegExp(/^\s*[0-9]+\s*$/)) == null || (days.value < 0 || days.value > 49709)){
var res = "Please enter value for lease days between 0-49709";
var clr = "red";
this.getResult(res,clr);
return;
}
if (hrs.value !="" && hrs.value.match(new RegExp(/^\s*[0-9]+\s*$/)) == null || (hrs.value < 0 || hrs.value > 23)){
var res = "Please enter value for lease hours between 0-23";
var clr = "red";
this.getResult(res,clr);
hrs.focus();
return;
}
if (mins.value !="" && mins.value.match(new RegExp(/^\s*[0-9]+\s*$/)) == null || (mins.value < 0 || mins.value > 59)){
var res = "Please enter value for lease minutes between 0-59";
var clr = "red";
this.getResult(res,clr);
mins.focus();
return;
}
if (sec.value !="" && sec.value.match(new RegExp(/^\s*[0-9]+\s*$/)) == null || (parseInt(sec.value) < 0 || parseInt(sec.value) > 59)){
var res = "Please enter value for lease seconds between 0-59";
var clr = "red";
this.getResult(res,clr);
sec.focus();
return;
}
for (var i=0; i < olddhcp.length; i++) {
if (olddhcp[i].poolname == poolName.value) {
var res = "Duplicate Pool Name";
var clr = "red";
this.getResult(res,clr);
poolName.select();
return;
}
}
var defaultrouter=document.getElementsByName("defrouter1")[0];
if(defaultrouter && defaultrouter.value!="")
{
var flag= WebUtil.validateIP(defaultrouter.value,ipver);
if(flag.length>0)
{
var res = "Invalid value for default router";
var clr = "red";
this.getResult(res,clr);
defaultrouter.select();
return;
}
}
var dnsChkbox = document.getElementsByName('dnsChkbox')[0];
var winsChkbox = document.getElementsByName('winsChkbox')[0];
if((dnsChkbox && !dnsChkbox.checked )|| ipver == 'v6') {
var dnsserver=document.getElementsByName("dnsserver1")[0];
if(dnsserver.value!="")
{
var servers=dnsserver.value.split(' ');
for(n=0;n<servers.length;n++) {
if(servers[n].length==0) continue;
var flag=WebUtil.validateIP(servers[n],ipver);
if(flag.length>0)
{
var res = "Invalid value for DNS server";
var clr = "red";
this.getResult(res,clr);
dnsserver.select();
return;
}
}
}
}
if( ipver == 'v4' && !winsChkbox.checked) {
var winsserver=document.getElementsByName("winsserver1")[0];
if(winsserver.value!="")
{
var servers=winsserver.value.split(' ');
for(n=0;n<servers.length;n++) {
if(servers[n].length==0) continue;
var flag=WebUtil.validateIP(servers[n],ipver);
if(flag.length>0)
{
var res = "Invalid value for WINS server";
var clr = "red";
this.getResult(res,clr);
winsserver.select();
return;
}
}
}
}
var network=document.getElementsByName("networkaddr1")[0];
var flag=(ipver == 'v4')?WebUtil.validateIP(network.value):WebUtil.validateIpv6Prefix(network);
if(flag.length>0)
{
var res = "Invalid value for network";
var clr = "red";
this.getResult(res,clr);
network.select();
return;
}
var netmask=document.getElementsByName("netmask1")[0];
var flag="";
if (ipver == 'v4')
flag = WebUtil.validateIP(netmask.value);
if(flag.length>0)
{
var res = "Invalid value for netmask";
var clr = "red";
this.getResult(res,clr);
netmask.select();
return;
}
var length= "";
var defaultrouter = document.getElementsByName("defrouter1")[0];
var netmask = document.getElementsByName("netmask1")[0];
length=this.newdhcp.length;
var newobj=[];
this.poolname[this.poolname.length]=document.getElementsByName("pname1")[0].value;
newobj.poolname=document.getElementsByName("pname1")[0].value;
newobj.winschkbox = (winsChkbox)? winsChkbox.checked: false;
newobj.dnschkbox = (dnsChkbox)?dnsChkbox.checked:false;
newobj.defaultrouter=(defaultrouter)?defaultrouter.value:"";
newobj.dnsserver=document.getElementsByName("dnsserver1")[0].value;
newobj.winsserver=(document.getElementsByName("winsserver1")[0])?document.getElementsByName("winsserver1")[0].value:"";
newobj.domainname=document.getElementsByName("domainname1")[0].value;
newobj.days=document.getElementsByName("leasedays1")[0].value;
newobj.prefer=(document.getElementsByName("prefer")[0])?(document.getElementsByName("prefer")[0].value):"";
if(newobj.days=='')
newobj.days=0;
newobj.min=document.getElementsByName("leasehrs1")[0].value;
if(newobj.min=='')
newobj.min=0;
newobj.sec=document.getElementsByName("leasemins1")[0].value;
if( WebUtil.isLicenseKeyInstalled( WebUtil.WLAN_PWA )&& (document.getElementById('ipver1').value == 'v4') ) {
newobj.pooltype=document.getElementsByName("pooltype")[0].value;
var vm = document.getElementsByName("ranges")[0];
newobj.ranges=[];
if(vm){
for (var i=0; i<vm.options.length; i++) {
newobj.ranges[i]=vm.options[i].value;
}
}
newobj.range = newobj.ranges.toString();
}
if(newobj.sec=='')
newobj.sec=0;
newobj.msec=document.getElementsByName("leasesecs1")[0].value;
if(newobj.msec=='')
newobj.msec=0;
newobj.network= document.getElementsByName("networkaddr1")[0].value;
newobj.netmask=(ipver == 'v4')?netmask.value:"";
newobj.ipver = (ipver == 'v4')?'v4':'v6';
this.newdhcp[length] = newobj;
var table = document.getElementById("optDatataTab");
newobj.options = {};
for(var i = 1; table.rows.length > i; i++) {
var optCode = table.rows[i].cells[0].firstChild.nodeValue;
newobj.options[optCode] = {};
if (table.rows[i].cells[1].firstChild.nodeValue == "text")
newobj.options[optCode].optIp = "text";
else
newobj.options[optCode].optIp = "ip";
newobj.options[optCode].optIpVal    = table.rows[i].cells[2].firstChild.nodeValue;
}
this.display1();
}
this.onAddCancel = function()
{
var edit=document.getElementById('add');
edit.innerHTML= " ";
}
this.onDelete = function(index)
{
var r= document.getElementsByName("enable")[0];
var ipver = document.getElementById('ipver1');
this.newdhcpservice= (r.checked)? "Enabled" : "Disabled";
if(!confirm("Are you sure you want to delete the DHCP pool?"))
return;
this.newdhcp[index]=null;
this.display1();
}
this.cancel=function()
{
var vm = WebUtil.show ('displayArea', true);
vm.innerHTML="";
}
this.excaddrssCommands = function(ver){
var ipver = (ver == 'v4')?'ip':'ipv6';
var olddata = (ver == 'v4')?this.oldexaddress:this.oldv6exaddress;
var newdata = (ver == 'v4')?this.newexaddress:this.newv6exaddress;
for(var i=0;i<olddata.length;i++)
{
if(newdata[i]=="")
{
var add=olddata[i];
if(add.indexOf(' ')!=-1)
{
var index=add.indexOf(' ');
add =add.substring(0,index);
}
this.commands[this.commands.length]="no "+ipver+" dhcp excluded-address " + add;
this.displaycommands[this.displaycommands.length]="no "+ipver+" dhcp excluded-address " + add;
}
}
for(var i=olddata.length;i<newdata.length;i++)
{
if(newdata[i]!="")
{
this.commands[this.commands.length]=""+ipver+" dhcp excluded-address " + newdata[i];
this.displaycommands[this.displaycommands.length]=""+ipver+" dhcp excluded-address " + newdata[i];
}
}
}
this.command=function()
{
var count=0;
var count1=0;
this.commands=new Array();
this.displaycommands=new Array();
for(var i=0;i<this.olddhcp.length;i++)
{
var ipver = (this.olddhcp[i].ipver == 'v4')?'ip':'ipv6';
var enflag=0;
if(this.newdhcp[i]!=null) {
ipver = (this.newdhcp[i].ipver == 'v4')?'ip':'ipv6';
var defDhcpPoolCmd = ipver + " dhcp pool \"" + this.newdhcp[i].poolname + "\" ";
if( this.newdhcp[i].dnschkbox != this.olddhcp[i].dnschkbox ) {
if( this.newdhcp[i].dnschkbox == true ) {
this.commands[count++] = defDhcpPoolCmd + "dns-server import";
this.displaycommands[count1++] = defDhcpPoolCmd + "dns-server import";
} else {
this.commands[count++] = defDhcpPoolCmd + "no dns-server import";
this.displaycommands[count1++] = defDhcpPoolCmd + "no dns-server import";
this.commands[count++] = defDhcpPoolCmd + "dns-server " + this.newdhcp[i].dnsserver;
this.displaycommands[count1++] = defDhcpPoolCmd + "dns-server " + this.newdhcp[i].dnsserver;
}
} else {
if( this.newdhcp[i].dnschkbox == false ) {
if( this.newdhcp[i].dnsserver != this.olddhcp[i].dnsserver ) {
if( this.newdhcp[i].dnsserver == "" ) {
this.commands[count++] = defDhcpPoolCmd + "no dns-server " + this.olddhcp[i].dnsserver;
this.displaycommands[count1++] = defDhcpPoolCmd + "no dns-server " + this.olddhcp[i].dnsserver;
} else {
this.commands[count++] = defDhcpPoolCmd + "dns-server " + this.newdhcp[i].dnsserver;
this.displaycommands[count1++] = defDhcpPoolCmd + "dns-server " + this.newdhcp[i].dnsserver;
}
}
}
}
if( this.newdhcp[i].domainname != this.olddhcp[i].domainname ) {
if( this.newdhcp[i].domainname == "" ) {
this.commands[count++] = defDhcpPoolCmd + "no domain-name";
this.displaycommands[count1++] = defDhcpPoolCmd + "no domain-name";
} else {
this.commands[count++] = defDhcpPoolCmd + "domain-name \"" + this.newdhcp[i].domainname + "\"";
this.displaycommands[count1++] = defDhcpPoolCmd + "domain-name \"" + this.newdhcp[i].domainname + "\"";
}
}
if( this.newdhcp[i].ipver == 'v6' && this.newdhcp[i].prefer != this.olddhcp[i].prefer) {
if( this.newdhcp[i].prefer == "" ) {
this.commands[count++] = defDhcpPoolCmd + "no preference";
this.displaycommands[count1++] = defDhcpPoolCmd + "no preference";
} else {
this.commands[count++] = defDhcpPoolCmd + "preference \"" + this.newdhcp[i].prefer + "\"";
this.displaycommands[count1++] = defDhcpPoolCmd + "preference \"" + this.newdhcp[i].prefer + "\"";
}
}
if( this.newdhcp[i].winschkbox != this.olddhcp[i].winschkbox ) {
if( this.newdhcp[i].winschkbox == true ) {
this.commands[count++] = defDhcpPoolCmd + "netbios-name-server import";
this.displaycommands[count1++] = defDhcpPoolCmd + "netbios-name-server import";
} else {
this.commands[count++] = defDhcpPoolCmd + "no netbios-name-server import";
this.displaycommands[count1++] = defDhcpPoolCmd + "no netbios-name-server import";
if( this.newdhcp[i].winsserver != this.olddhcp[i].winsserver ) {
if( this.newdhcp[i].winsserver != "" ) {
this.commands[count++] = defDhcpPoolCmd + "netbios-name-server " + this.newdhcp[i].winsserver;
this.displaycommands[count1++] = defDhcpPoolCmd + "netbios-name-server " + this.newdhcp[i].winsserver;
}
}
}
} else {
if( this.newdhcp[i].winschkbox == false) {
if( this.newdhcp[i].winsserver != this.olddhcp[i].winsserver ) {
if( this.newdhcp[i].winsserver == "" ) {
this.commands[count++] = defDhcpPoolCmd + "no netbios-name-server " + this.olddhcp[i].winsserver;
this.displaycommands[count1++] = defDhcpPoolCmd + "no netbios-name-server " + this.olddhcp[i].winsserver;
} else {
this.commands[count++] = defDhcpPoolCmd + "netbios-name-server " + this.newdhcp[i].winsserver;
this.displaycommands[count1++] = defDhcpPoolCmd + "netbios-name-server " + this.newdhcp[i].winsserver;
}
}
}
}
if( this.newdhcp[i].defaultrouter != this.olddhcp[i].defaultrouter) {
if(this.newdhcp[i].defaultrouter != "") {
this.commands[count++] = defDhcpPoolCmd + " default-router " + this.newdhcp[i].defaultrouter;
this.displaycommands[count1++] = defDhcpPoolCmd + " default-router " + this.newdhcp[i].defaultrouter;
enflag = 1;
} else {
this.commands[count++] = defDhcpPoolCmd + " no default-router " + this.olddhcp[i].defaultrouter;
this.displaycommands[count1++] = defDhcpPoolCmd + " no default-router " + this.olddhcp[i].defaultrouter;
enflag = 1;
}
}
var noChange = ((this.olddhcp[i].days=="" && (this.newdhcp[i].days==0 || this.newdhcp[i].days=="")) && (this.olddhcp[i].min=="" && (this.newdhcp[i].min==0 || this.newdhcp[i].min=="")) && (this.olddhcp[i].sec=="" && (this.newdhcp[i].sec==0 || this.newdhcp[i].sec=="")) && (this.olddhcp[i].msec=="" && (this.newdhcp[i].msec==0 || this.newdhcp[i].msec=="")))
if(!noChange &&(  this.olddhcp[i].days!=this.newdhcp[i].days || this.olddhcp[i].min!=this.newdhcp[i].min || this.olddhcp[i].sec!=this.newdhcp[i].sec || this.olddhcp[i].msec!=this.newdhcp[i].msec))
{	if((this.newdhcp[i].days == "" && this.newdhcp[i].min == "" && this.newdhcp[i].sec == "" && this.newdhcp[i].msec == "") || (this.newdhcp[i].days==0 && this.newdhcp[i].min==0 && this.newdhcp[i].sec==0 && this.newdhcp[i].msec==0)){
this.commands[count++] = defDhcpPoolCmd +"no lease";
this.displaycommands[count1++] = defDhcpPoolCmd + "no lease";
}
else{
this.newdhcp[i].days =this.newdhcp[i].days==""? 0:this.newdhcp[i].days;
this.newdhcp[i].min =this.newdhcp[i].min==""? 0:this.newdhcp[i].min;
this.newdhcp[i].sec =this.newdhcp[i].sec==""? 0:this.newdhcp[i].sec;
this.newdhcp[i].msec =this.newdhcp[i].msec==""? 0:this.newdhcp[i].msec;
this.commands[count++] = defDhcpPoolCmd + "lease " + this.newdhcp[i].days + " " + this.newdhcp[i].min + " " + this.newdhcp[i].sec + " " + this.newdhcp[i].msec;
this.displaycommands[count1++] = defDhcpPoolCmd + "lease " + this.newdhcp[i].days + " " + this.newdhcp[i].min + " " + this.newdhcp[i].sec + " " + this.newdhcp[i].msec;
}
enflag=1;
}
if( WebUtil.isLicenseKeyInstalled( WebUtil.WLAN_PWA ) && this.newdhcp[i].ipver == 'v4') {
if(this.olddhcp[i].pooltype!=this.newdhcp[i].pooltype ) {
var ippref = (this.newdhcp[i].pooltype=="upsell")?"ip":"";
if (this.newdhcp[i].pooltype=="") {
this.commands[count++] = defDhcpPoolCmd + " no pooltype";
this.displaycommands[count1++] = defDhcpPoolCmd + " no pooltype";
} else {
this.commands[count++] = defDhcpPoolCmd + "pooltype " + ippref + this.newdhcp[i].pooltype;
this.displaycommands[count1++] = defDhcpPoolCmd + "pooltype " + ippref + this.newdhcp[i].pooltype;
}
enflag=1;
}
for (var j=0; j<this.olddhcp[i].ranges.length; j++) {
var found=false;
for (var k=0; k<this.newdhcp[i].ranges.length; k++) {
if (this.newdhcp[i].ranges[k]==this.olddhcp[i].ranges[j]) {
found = true;
break;
}
}
if (!found) {
var iprange =  this.olddhcp[i].ranges[j].split("-");
this.commands[count++] = defDhcpPoolCmd + "no range " + iprange[0] + " " + iprange[1];
this.displaycommands[count1++] = defDhcpPoolCmd + "no range " + iprange[0] + " " + iprange[1];
}
}
for (var k=0; k<this.newdhcp[i].ranges.length; k++) {
var found=false;
for (var j=0; j<this.olddhcp[i].ranges.length; j++) {
if (this.newdhcp[i].ranges[k]==this.olddhcp[i].ranges[j]) {
found = true;
break;
}
}
if (!found) {
var iprange =  this.newdhcp[i].ranges[k].split("-");
this.commands[count++] = defDhcpPoolCmd + "range " + iprange[0] + " " + iprange[1];
this.displaycommands[count1++] = defDhcpPoolCmd + "range " + iprange[0] + " " + iprange[1];
}
}
}
if(this.olddhcp[i].network!=this.newdhcp[i].network) {
this.commands[count++] = defDhcpPoolCmd + "network " + this.newdhcp[i].network + " " +this.newdhcp[i].netmask ;
this.displaycommands[count1++] = defDhcpPoolCmd + "network " + this.newdhcp[i].network + " " +this.newdhcp[i].netmask ;
enflag=1;
}
if(this.olddhcp[i].netmask!=this.newdhcp[i].netmask) {
this.commands[count++] = defDhcpPoolCmd + "network " + this.newdhcp[i].network + " " + this.newdhcp[i].netmask;
this.displaycommands[count1++] = defDhcpPoolCmd + "network " + this.newdhcp[i].network + " " + this.newdhcp[i].netmask;
enflag=1;
}
for(var n in this.newdhcp[i].options) {
if ((! this.olddhcp[i].options[n]) ||
(this.olddhcp[i].options[n].optIp !=  this.newdhcp[i].options[n].optIp || this.olddhcp[i].options[n].optIpVal !=  this.newdhcp[i].options[n].optIpVal)) {
var newopt = this.newdhcp[i].options[n];
if(n !="" && newopt.optIpVal!="" && newopt.optIp!=""){
this.commands[count++]=ipver+" dhcp pool \"" + this.newdhcp[i].poolname + "\" option " + n + " " + newopt.optIp + " " + newopt.optIpVal;
this.displaycommands[count1++]=WebUtil.getSpaceChar()+ " option " + n + " " + newopt.optIp + " " + newopt.optIpVal;
}
}
}
for(var o in this.olddhcp[i].options) {
if (! this.newdhcp[i].options[o]) {
var oldopt = this.olddhcp[i].options[o];
if(o !="" && oldopt.optIpVal!="" && oldopt.optIp!=""){
this.commands[count++]=ipver+" dhcp pool \"" + this.olddhcp[i].poolname + "\" no option " + o;
this.displaycommands[count1++]=WebUtil.getSpaceChar()+ " no option " + o;
}
}
}
} else {
this.commands[count++]="no "+ipver+" dhcp pool \"" + this.poolname[i]+ "\"";
this.displaycommands[count1++]="no "+ipver+" dhcp pool \"" + this.poolname[i]+"\"";
}
}
for(var j=this.olddhcp.length;j<this.newdhcp.length;j++)
{
var enflag=0;
if(this.newdhcp[j]!=null)
{
var ipver = (this.newdhcp[j].ipver == 'v4')?'ip':'ipv6';
this.commands[count++]=ipver+" dhcp pool \"" + this.newdhcp[j].poolname + "\"";
this.displaycommands[count1++]=ipver+" dhcp pool \"" + this.newdhcp[j].poolname+"\"";
if(this.newdhcp[j].defaultrouter!="")
{
this.commands[count++]=ipver+" dhcp pool " + this.newdhcp[j].poolname + " default-router " +  this.newdhcp[j].defaultrouter;
this.displaycommands[count1++]=WebUtil.getSpaceChar()+" default-router " + this.newdhcp[j].defaultrouter;
enflag=1;
}
if( this.newdhcp[j].dnschkbox == true ) {
this.commands[count++] = ipver+" dhcp pool " + this.newdhcp[j].poolname + " dns-server import";
this.displaycommands[count1++]=WebUtil.getSpaceChar() + "dns-server import";
enflag = 1;
} else {
if(this.newdhcp[j].dnsserver != "") {
this.commands[count++] = ipver+" dhcp pool " + this.newdhcp[j].poolname + " dns-server " + this.newdhcp[j].dnsserver;
this.displaycommands[count1++]=WebUtil.getSpaceChar() + "dns-server " + this.newdhcp[j].dnsserver;
enflag = 1;
}
}
if( this.newdhcp[j].winschkbox == true ) {
this.commands[count++] = ipver+" dhcp pool " + this.newdhcp[j].poolname + " netbios-name-server import";
this.displaycommands[count1++]=WebUtil.getSpaceChar() + "netbios-name-server import";
enflag = 1;
} else {
if( this.newdhcp[j].winsserver != "" ) {
this.commands[count++] = ipver+" dhcp pool " + this.newdhcp[j].poolname + " netbios-name-server " + this.newdhcp[j].winsserver;
this.displaycommands[count1++]=WebUtil.getSpaceChar() + "netbios-name-server " + this.newdhcp[j].winsserver;
enflag = 1;
}
}
if(	this.newdhcp[j].domainname!="")
{
this.commands[count++]=ipver+" dhcp pool \"" + this.newdhcp[j].poolname + "\" domain-name \"" + this.newdhcp[j].domainname + "\"";
this.displaycommands[count1++]=WebUtil.getSpaceChar()+ " domain-name " + this.newdhcp[j].domainname;
enflag=1;
}
if(	this.newdhcp[j].prefer!="")
{
this.commands[count++]=ipver+" dhcp pool \"" + this.newdhcp[j].poolname + "\" preference \"" + this.newdhcp[j].prefer + "\"";
this.displaycommands[count1++]=WebUtil.getSpaceChar()+ " preference " + this.newdhcp[j].prefer;
enflag=1;
}
if((this.newdhcp[j].days!='') || (this.newdhcp[j].min!='')||(this.newdhcp[j].sec!='')||(this.newdhcp[j].msec!=''))
{
if(this.newdhcp[j].days=="")
this.newdhcp[j].days='0';
if(this.newdhcp[j].min=="")
this.newdhcp[j].min='0';
if(this.newdhcp[j].sec=="")
this.newdhcp[j].sec='0';
if(this.newdhcp[j].msec=="")
this.newdhcp[j].msec='0';
this.commands[count++]=ipver+" dhcp pool \"" + this.newdhcp[j].poolname + "\" lease " + this.newdhcp[j].days + " " + this.newdhcp[j].min + " " + this.newdhcp[j].sec + " " + this.newdhcp[j].msec;
this.displaycommands[count1++]=WebUtil.getSpaceChar()+ " lease " + this.newdhcp[j].days + " " + this.newdhcp[j].min + " " + this.newdhcp[j].sec + " " + this.newdhcp[j].msec;
enflag=1;
}
if(	(this.newdhcp[j].ipver=='v6' &&this.newdhcp[j].network!="") || (this.newdhcp[j].network!="" && this.newdhcp[j].netmask!=""))
{
this.commands[count++]=ipver+" dhcp pool \"" + this.newdhcp[j].poolname + "\" network " + this.newdhcp[j].network + " " + this.newdhcp[j].netmask;
this.displaycommands[count1++]=WebUtil.getSpaceChar()+ " network " + this.newdhcp[j].network + " " + this.newdhcp[j].netmask;
enflag=1;
}
for(var o in this.newdhcp[j].options) {
var opt = this.newdhcp[j].options[o];
if(o !="" && opt.optIpVal!="" && opt.optIp!=""){
this.commands[count++]=ipver+" dhcp pool \"" + this.newdhcp[j].poolname + "\" option " + o + " " + opt.optIp + " " + opt.optIpVal;
this.displaycommands[count1++]=WebUtil.getSpaceChar()+ " option " + o + " " + opt.optIp + " " + opt.optIpVal;
enflag=1;
}
}
if( WebUtil.isLicenseKeyInstalled( WebUtil.WLAN_PWA ) && this.newdhcp[i].ranges) {
for (var k=0; k<this.newdhcp[i].ranges.length; k++) {
var iprange =  this.newdhcp[i].ranges[k].split("-");
this.commands[count++]="ip dhcp pool \"" + this.newdhcp[j].poolname + "\" range " + iprange[0] + " " + iprange[1];
this.displaycommands[count1++]=WebUtil.getSpaceChar()+ " range " + iprange[0] + " " + iprange[1];
enflag=1;
}
if (this.newdhcp[j].pooltype && this.newdhcp[j].pooltype!="") {
var ippref = (this.newdhcp[j].pooltype=="upsell")?"ip":"";
this.commands[count++]="ip dhcp pool \"" + this.newdhcp[j].poolname + "\" pooltype " + ippref + this.newdhcp[j].pooltype;
this.displaycommands[count1++]=WebUtil.getSpaceChar()+ " pooltype " + ippref + this.newdhcp[j].pooltype;
enflag=1;
}
}
}
if(enflag==1)
this.displaycommands[count1++]="!";
}
this.excaddrssCommands('v4',count);
this.excaddrssCommands('v6',count);
count = this.commands.length;
count1 = this.displaycommands.length;
var vm= document.getElementsByName("enable")[0];
var vmv6= document.getElementsByName("ipv6enable")[0];
if ("Disabled" == this.olddhcpservice && vm.checked)
{
this.commands[count++]="service dhcp";
this.displaycommands[count1++]="service dhcp";
}
else if("Enabled" == this.olddhcpservice && !vm.checked)
{
this.commands[count++]="no service dhcp";
this.displaycommands[count1++]="no service dhcp";
}
if ("Disabled" == this.ipv6dhcpservice['old'] && vmv6.checked)
{
this.commands[count++]="service dhcpv6";
this.displaycommands[count1++]="service dhcpv6";
}
else if("Enabled" == this.ipv6dhcpservice['old'] && !vmv6.checked)
{
this.commands[count++]="no service dhcpv6";
this.displaycommands[count1++]="no service dhcpv6";
}
if( WebUtil.isLicenseKeyInstalled( WebUtil.WLAN_PWA ) ) {
var vm= document.getElementsByName("defpooltype")[0];
if (vm.value!=this.defpooltype)
{
this.commands[count++]="ip dhcp default-pool " + vm.value;
this.displaycommands[count1++]="ip dhcp default-pool " + vm.value;
}
var vm= document.getElementsByName("upsellpriority")[0];
if (vm.value!=this.priorities.ipupsell)
{
if (vm.value=="") {
this.commands[count++]="no ip dhcp load-balance priority " + this.priorities.ipupsell + " ipupsell";
this.displaycommands[count1++]="no ip dhcp load-balance priority " + this.priorities.ipupsell + " ipupsell";
} else {
this.commands[count++]="ip dhcp load-balance priority " + vm.value + " ipupsell";
this.displaycommands[count1++]="ip dhcp load-balance priority " + vm.value + " ipupsell";
}
}
var vm= document.getElementsByName("privpriority")[0];
if (vm.value!=this.priorities.private)
{
if (vm.value=="") {
this.commands[count++]="no ip dhcp load-balance priority " + this.priorities.private + " private";
this.displaycommands[count1++]="no ip dhcp load-balance priority " + this.priorities.private + " private";
} else {
this.commands[count++]="ip dhcp load-balance priority " + vm.value + " private";
this.displaycommands[count1++]="ip dhcp load-balance priority " + vm.value + " private";
}
}
var vm= document.getElementsByName("pubpriority")[0];
if (vm.value!=this.priorities.public)
{
if (vm.value=="") {
this.commands[count++]="no ip dhcp load-balance priority " + this.priorities.public + " public";
this.displaycommands[count1++]="no ip dhcp load-balance priority " + this.priorities.public + " public";
} else {
this.commands[count++]="ip dhcp load-balance priority " + vm.value + " public";
this.displaycommands[count1++]="ip dhcp load-balance priority " + vm.value + " public";
}
}
}
}
this.onSubmit = function()
{
this.command();
var res='';
if(this.commands==null) return;
if(this.commands.length==0) {
res="<font color='blue'>No Changes were made</font>";
var vm=WebUtil.show('result',true);
vm.innerHTML=res;
return;
}
for (var n = 0; n < this.commands.length; n++)
{
var xDoc =
WebUtil.execXml (WebUtil.execCommandContextXml + "?"+this.commands[n]);
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode))
{
res+="Error processing command:"+ this.commands[n] + " >> " +  WebUtil.isError (dataNode)+"<br>";
}
}
if(res.length==0)
res="<font color='blue'>Configuration Updated Successfully</font>";
else
res="<font color='red'>"+res+"</font>";
var vm=WebUtil.show('result',true);
vm.innerHTML=res;
this.getdata(res);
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
}
dhcp_config = new dhcp_config();
function excluded_address ()
{
var startAddress = "";
var endAddress = "";
var selectedIndex = "";
var commandsdisp = new Array();
this.getHeaderHTML = function()
{
var tableHTML="<div id='sectionnav'><div id='tabs'><ul>";
tableHTML+="<li><a href='javascript:void(dhcp_config.display())'>Pools</a></li>";
tableHTML+="<li><a href='javascript:void(excluded_address.display())'>Excluded-Address</a></li>";
tableHTML+="</ul></div>";
return tableHTML;
}
this.display = function()
{
var xDoc =
WebUtil.execXml("/screens/cmnutil/getRunningConfig.xml"+"?8359");
var dataNode = null;
if (xDoc != null)
{
dataNode = WebUtil.getResult (xDoc);
}
if (WebUtil.isError (dataNode))
{
alert ("Error getting information:" +
WebUtil.isError (dataNode));
}
var rowOdd=true;
var tableHTML = "";
tableHTML=dhcp_config.getHeaderHTML();
tableHTML+="<div class='genericcontainer'> ";
tableHTML += "<table class='datatable'><tr>";
tableHTML += "<th>Start Address</th> <th>End Address</th><th>Select</th></tr>";
if(dataNode != null)
{
for(var n=0;n<dataNode.childNodes.length;n++)
{
var excludedAddress = "";
var startAddress = "";
var endAddress = "";
if(dataNode.childNodes[n].firstChild != null)
excludedAddress = dataNode.childNodes[n].firstChild.nodeValue;
if(excludedAddress.search("ip dhcp excluded-address ")!= -1)
{
excludedAddress = excludedAddress.substring("ip dhcp excluded-address ".length,excludedAddress.length);
startAddress = excludedAddress.substring(0,excludedAddress.indexOf(" "));
endAddress = excludedAddress.substring(excludedAddress.indexOf(" ")+1,excludedAddress.length);
tableHTML += "<tr align='left'>";
tableHTML += "<td class='labelcell''>"+startAddress + "</td>";
tableHTML += "<td class='labelcell'>"+endAddress + "</td>";
tableHTML += "<td ><input type=\"radio\" name=\"select\" value='select' onClick=\"excluded_address.onSelection("+n+")\"></td></tr>";
}
}
}
tableHTML += "<tr ><td colspan='4'><input type='button' value=' Add ' class='button' onClick ='excluded_address.onAdd()'>   <input type='button' value=' Delete ' class='button' onClick=\"excluded_address.onDelete()\"></td></tr>";
tableHTML += "</table></div> <div id='onedit'></div><div id='add'></div>";
var vm = WebUtil.show ('displayArea', true);
vm.innerHTML=tableHTML;
}
this.onSelection = function(index)
{
this.selectedIndex = index;
}
this.onAdd = function()
{
var tableHTML = "";
tableHTML += "<table class='datatable'>";
tableHTML += "<tr class='darkrow'><td align='left'>Start Address</td><td align='right'><input type=\"text\" size='20' name='startaddr1'></td></tr>";
tableHTML += "<tr class='lightrow'><td align='left'>End Address</td><td align='right'><input type=\"text\" size='20' name='endaddr1'></td></tr>";
tableHTML += "<tr><input type=\"button\" name=\"detailsbtn\" value=\"Show Commands\" class=\"button\" onclick=\"excluded_address.showCommands()\"><td colspan='2' align='right'><input type='button' value=' Cancel ' class='button' onClick=\"excluded_address.onAddCancel()\">   <input type='button' value=' Add ' class='button' onClick='excluded_address.onAddAddr()'></td></tr>";
tableHTML += "</table>";
tableHTML +="<div id='commandsdesc'> </div>";
var edit=document.getElementById('add');
edit.innerHTML= tableHTML;
}
this.onAddAddr = function()
{
var commands = new Array ();
this.startAddress =document.getElementsByName("startaddr1")[0].value;
this.endAddress =document.getElementsByName("endaddr1")[0].value;
if(this.startAddress != "" && this.endAddress != "")
{
commands[commands.length] = "service dhcp";
commands[commands.length] = "ip dhcp excluded-address " + this.startAddress+" "+this.endAddress ;
}
this.commandsdisp = commands;
for (var n = 0; n < commands.length; n++)
{
var xDoc =
WebUtil.execXml (WebUtil.execCommandContextXml +"?"+ commands[n]);
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode))
{
return;
}
}
}
this.onAddCancel = function()
{
var edit=document.getElementById('add');
edit.innerHTML= " ";
}
this.onDelete = function()
{
if(!confirm("Are you sure you want to delete the selected excluded address?"))
return;
var xDoc =
WebUtil.execXml(WebUtil.getRunningConfigXml+"?8359");
var dataNode = null;
if (xDoc != null)
{
dataNode = WebUtil.getResult (xDoc);
}
if (WebUtil.isError (dataNode))
{
alert ("Error getting Running config information:" +
WebUtil.isError (dataNode));
return;
}
var excludedAddress = dataNode.childNodes[this.selectedIndex].firstChild.nodeValue;
excludedAddress = excludedAddress.substring("ip dhcp excluded-address ".length,excludedAddress.length);
var execCommand = "no ip dhcp excluded-address "+excludedAddress;
var xDoc1 =
WebUtil.execXml (WebUtil.execCommandContextXml +"?"+ execCommand);
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode))
{
alert ("Error deleting :" + WebUtil.isError (dataNode));
return;
}
}
this.showCommands = function()
{
var details = "";
details = "service dhcp"+"\n"
+"ip dhcp excluded-address "+this.startAddress+" "+this.endAddress;
var tableHTML = "";
tableHTML += "<table class=\"datatable\">";
tableHTML += "<tr class=\"lightrow\"><td alighn='left' colspan=\"3\">command details: </td></tr>";
tableHTML += "<tr class=\"darkrow\"><td colspan=\"3\"><TEXTAREA name=\"descrText\" rows=4 cols=120 title=\"Displays the list of information you entered\" disabled>";
tableHTML += "</TEXTAREA></td></tr>";
tableHTML += "</table>";
var desc=document.getElementById('commandsdesc');
desc.innerHTML= tableHTML;
if(document.getElementsByName('detailsbtn')[0].value == "Show Commands")
{
var desc=document.getElementById('commandsdesc');
desc.innerHTML= tableHTML;
document.getElementsByName('detailsbtn')[0].value = "Close Commands";
}
else
{
var desc=document.getElementById('commandsdesc');
desc.innerHTML= null;
document.getElementsByName('detailsbtn')[0].value = "Show Commands";
}
document.getElementsByName('descrText')[0].value = details;
}
}
excluded_address = new excluded_address();
