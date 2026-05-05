function PptpConfig()
{
this.oldPptpObject=null;
this.PptpObject=null;
this.getPptpConfigData = function()
{
this.oldPptpObject=new Object();
var xDoc =
WebUtil.execXml (WebUtil.execCommandContextXml +
"?show vpdn pptp configuration");
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode))
{
alert ("Error getting Pptp Configuration:" +
WebUtil.isError (dataNode));
WebUtil.stopWait();
return;
}
var enabled=WebUtil.checkForDataElement(dataNode,'Enabled');
if(enabled)
this.oldPptpObject.enabled=true;
else
this.oldPptpObject.enabled=false;
var hellotime=WebUtil.checkForDataElement(dataNode,'Hello timeout:');
this.oldPptpObject.hellotime=0;
if(hellotime) {
var index=hellotime.indexOf(' ');
if(index!=-1)
hellotime=hellotime.substring(0,index);
this.oldPptpObject.hellotime=hellotime;
}
var dnsprimaryserver=
WebUtil.checkForDataElement(dataNode,'DNS primary server:');
this.oldPptpObject.dnsprimaryserver="0.0.0.0";
if(dnsprimaryserver) {
this.oldPptpObject.dnsprimaryserver=dnsprimaryserver;
}
var dnssecondaryserver=
WebUtil.checkForDataElement(dataNode,'DNS secondary server:');
this.oldPptpObject.dnssecondaryserver="0.0.0.0";
if(dnssecondaryserver) {
this.oldPptpObject.dnssecondaryserver=dnssecondaryserver;
}
var winsprimaryserver=
WebUtil.checkForDataElement(dataNode,'WINS primary server:');
this.oldPptpObject.winsprimaryserver="0.0.0.0";
if(winsprimaryserver) {
this.oldPptpObject.winsprimaryserver=winsprimaryserver;
}
var winssecondaryserver=
WebUtil.checkForDataElement(dataNode,'WINS secondary server:');
this.oldPptpObject.winssecondaryserver="0.0.0.0";
if(winssecondaryserver) {
this.oldPptpObject.winssecondaryserver=winssecondaryserver;
}
var mschap=
WebUtil.checkForDataElement(dataNode,'MSCHAP');
this.oldPptpObject.mschap=false;
if(mschap &&(mschap.indexOf('2')==-1)) {
this.oldPptpObject.mschap=true;
}
var mschapv2=
WebUtil.checkForDataElement(dataNode,'MSCHAPv2');
this.oldPptpObject.mschapv2=false;
if(mschapv2) {
this.oldPptpObject.mschapv2=true;
}
var index=WebUtil.getDataElementIndex(dataNode,'IP LOCAL POOLS:');
this.oldPptpObject.localpools=new Array();
if(index!=-1) {
for(k=index+1;k<dataNode.childNodes.length;k++) {
var pooldata=dataNode.childNodes[k].firstChild.nodeValue;
var pindex=pooldata.indexOf(':');
if(pindex==-1) continue;
var len=this.oldPptpObject.localpools.length;
this.oldPptpObject.localpools[len]=new Object();
this.oldPptpObject.localpools[len].name=
JsspCore.trim(pooldata.substring(0,pindex));
var ipdata=JsspCore.trim(pooldata.substring(pindex+1));
pindex=ipdata.indexOf('-');
this.oldPptpObject.localpools[len].startip=
JsspCore.trim(ipdata.substring(0,pindex));
this.oldPptpObject.localpools[len].endip=
JsspCore.trim(ipdata.substring(pindex+1));
}
}
this.PptpObject=new Object;
this.PptpObject.enabled=this.oldPptpObject.enabled;
this.PptpObject.hellotime=this.oldPptpObject.hellotime;
this.PptpObject.dnsprimaryserver=this.oldPptpObject.dnsprimaryserver;
this.PptpObject.dnssecondaryserver=
this.oldPptpObject.dnssecondaryserver;
this.PptpObject.winsprimaryserver=
this.oldPptpObject.winsprimaryserver;
this.PptpObject.winssecondaryserver=
this.oldPptpObject.winssecondaryserver;
this.PptpObject.mschap=this.oldPptpObject.mschap;
this.PptpObject.mschapv2=this.oldPptpObject.mschapv2;
this.PptpObject.localpools=new Array();
for(n=0;n<this.oldPptpObject.localpools.length;n++) {
this.PptpObject.localpools[n]=new Object();
this.PptpObject.localpools[n].name=
this.oldPptpObject.localpools[n].name;
this.PptpObject.localpools[n].startip=
this.oldPptpObject.localpools[n].startip;
this.PptpObject.localpools[n].endip=
this.oldPptpObject.localpools[n].endip;
}
}
this.onChangePptp = function()
{
var vm=document.getElementsByName('cenablepptp')[0];
if(vm.checked) this.PptpObject.enabled=true;
else this.PptpObject.enabled=false;
var vm=document.getElementsByName('chellotime')[0];
if(isNaN(parseInt(vm.value))) {
alert("Enter a valid value for echo timeout");
return;
}
if((parseInt(vm.value)<10)||(parseInt(vm.value)>300))
{
alert("Echo Timeout Valid values are from 10-300 secs");
return;
}
this.PptpObject.hellotime=vm.value;
var vm=document.getElementsByName('cmschap')[0];
if(vm.checked)
this.PptpObject.mschap=true;
else
this.PptpObject.mschap=false;
var vm=document.getElementsByName('cmschapv2')[0];
if(vm.checked) this.PptpObject.mschapv2=true;
else this.PptpObject.mschapv2=false;
var vm=document.getElementsByName('dns1')[0];
if(vm.value!=this.PptpObject.dnsprimaryserver)
this.PptpObject.dnsprimaryserver=vm.value;
var vm=document.getElementsByName('dns2')[0];
if(vm.value!=this.PptpObject.dnssecondaryserver)
this.PptpObject.dnssecondaryserver=vm.value;
var vm=document.getElementsByName('wins1')[0];
if(vm.value!=this.PptpObject.winsprimaryserver)
this.PptpObject.winsprimaryserver=vm.value;
var vm=document.getElementsByName('wins2')[0];
if(vm.value!=this.PptpObject.winssecondaryserver)
this.PptpObject.winssecondaryserver=vm.value;
}
this.onPptpPoolDelete = function(ip)
{
if(!confirm("Are you sure you want to delete the pool?"))
return;
for(n=0;n<this.PptpObject.localpools.length;n++) {
if(this.PptpObject.localpools[n]==null) continue;
if(this.PptpObject.localpools[n].name==ip)
this.PptpObject.localpools[n]=null;
}
PptpConfig.getPptpConfigHTML(null,false);
}
this.getPptpConfigHTML = function(errorstr,refresh)
{
ArciNavList.setActive('VPN');
var tableHTML="<h2 class='sectiontitle' align='left'><em> Advanced Services > VPN Services > </em> PPTP</h2>";
tableHTML+=L2tpConfig.getHeaderHTML('P');
if(refresh==null)
this.getPptpConfigData();
tableHTML+="<div id='tabcontentscontainer'>";
tableHTML+="<div class='genericcontainer'>";
tableHTML+="<table class='datatable' cellspacing=0 cellpadding=10 >" ;
tableHTML+="<tr><td><div class='containerheader' align='left'><h3>PPTP Parameters</h3></div>";
tableHTML+="<table class='datatable' cellspacing=0 cellpadding=10 >" ;
tableHTML+="<tr><td class='labelcell'>Enable PPTP</td>";
tableHTML+="<td><input class='radiocheckbox'  "+WebUtil.isMaster()+" type='checkbox' name='cenablepptp'";
if(this.PptpObject.enabled)
tableHTML+=" checked";
tableHTML+=" OnClick='PptpConfig.onChangePptp()'></td></tr>";
tableHTML+="<tr><td class='labelcell'>PPTP Echo Timeout(secs)</td>";
tableHTML+="<td><input class='textbox'  size='5' type='textbox' "+WebUtil.isMaster()+" name='chellotime' value='"+this.PptpObject.hellotime+"'";
tableHTML+=" OnBlur='PptpConfig.onChangePptp()'></td></tr>";
tableHTML+="<tr><td class='labelcell'>Authentication Protocols</td>";
tableHTML+="<td><input class='radiocheckbox' type='checkbox'  "+WebUtil.isMaster()+" name='cmschap'";
if(this.PptpObject.mschap)
tableHTML+=" checked";
tableHTML+=" OnClick='PptpConfig.onChangePptp()'> MSCHAP";
tableHTML+="&nbsp;<input class='radiocheckbox' type='checkbox'  "+WebUtil.isMaster()+" name='cmschapv2'";
if(this.PptpObject.mschapv2)
tableHTML+=" checked";
tableHTML+=" OnClick='PptpConfig.onChangePptp()'> MSCHAPv2</td></tr>";
tableHTML+="<tr><td class='labelcell'>Primary DNS Server</td>";
tableHTML+="<td><input class='textbox' type='textbox' name='dns1'  "+WebUtil.isMaster()+" OnBlur='PptpConfig.onChangePptp()' value='"+this.PptpObject.dnsprimaryserver+"' size='10'></td></tr>";
tableHTML+="<tr><td class='labelcell'>Secondary DNS Server</td>";
tableHTML+="<td><input class='textbox' type='textbox' name='dns2'  "+WebUtil.isMaster()+" OnBlur='PptpConfig.onChangePptp()' value='"+this.PptpObject.dnssecondaryserver+"' size='10'></td></tr>";
tableHTML+="<tr><td class='labelcell'>Primary WINS Server</td>";
tableHTML+="<td><input class='textbox' type='textbox' name='wins1'  "+WebUtil.isMaster()+" OnBlur='PptpConfig.onChangePptp()' value='"+this.PptpObject.winsprimaryserver+"' size='10'></td></tr>";
tableHTML+="<tr><td class='labelcell'>Secondary WINS Server</td>";
tableHTML+="<td><input class='textbox' type='textbox' name='wins2'  "+WebUtil.isMaster()+" OnBlur='PptpConfig.onChangePptp()' value='"+this.PptpObject.winssecondaryserver+"' size='10'></td></tr>";
tableHTML+="</table></td></tr>";
tableHTML+="<tr><td><div class='containerheader' align='left'><h3>Address Pools</h3></div>";
tableHTML+="<table class='datatable zebrastrip' cellspacing=0 cellpadding=10 >" ;
tableHTML+="<tr><th>Pool Name</th><th>Start Address</th><th>End Address</th><th>Actions</th></tr>";
for(n=0;n<this.PptpObject.localpools.length;n++) {
if(this.PptpObject.localpools[n]==null) continue;
tableHTML+="<tr>";
tableHTML+="<td>"+this.PptpObject.localpools[n].name+"</td>";
tableHTML+="<td>"+this.PptpObject.localpools[n].startip+"</td>";
tableHTML+="<td>"+this.PptpObject.localpools[n].endip+"</td>";
tableHTML+="<td><input class='button' type='button' value='Edit'  OnClick=\"PptpConfig.onPptpPoolAdd('"+this.PptpObject.localpools[n].name+"')\"> <input class='button' type='button'  value='Delete' OnClick=\"PptpConfig.onPptpPoolDelete('"+this.PptpObject.localpools[n].name+"')\"></td>";
tableHTML+="</tr>";
}
tableHTML+="<tr class='datatableplaintr'><td colspan='4' align='left'><input class='button' type='button'  value='Add' OnClick='PptpConfig.onPptpPoolAdd()'></td></tr>";
tableHTML+="</table></td></tr>";
tableHTML+="</table></div>";
tableHTML+=WebUtil.showApplyCommandBar("","PptpConfig.ToggleCommands(this)", "PptpConfig.onPptpApply()");
var vm=WebUtil.show('displayArea',true);
vm.innerHTML=tableHTML;
if(errorstr!=null) {
var vm=WebUtil.show('result',true);
vm.innerHTML=errorstr;
}
}
this.onPptpApply = function()
{
var commands=this.getCommands(false);
if(commands==null) return;
if(commands.length==0) {
var vm=WebUtil.show('result',true);
vm.innerHTML='NO CHANGES WERE MADE';
return;
}
var results='';
for(i=0;i<commands.length;i++) {
var xDoc =
WebUtil.execXml (WebUtil.execCommandContextXml + "?" + commands[i]);
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode))
{
results+="<font color='red'>Error executing Command "+commands[i]+":"+WebUtil.isError(dataNode)+"</font>";
}
}
if(results.length==0) results="<font color='blue'>Configuration Changes Successful</font>";
this.getPptpConfigHTML(results,null);
}
this.getCommands = function(bDisplay)
{
var commands=new Array();
var modecmd=false;
var pptpenabled=false;
var vpdnmodecmd="vpdn group pptp$vpdn group pptp ";
if(this.oldPptpObject.enabled!=this.PptpObject.enabled) {
if(bDisplay) {
commands[commands.length]="vpdn group pptp";
modecmd=true;
}
if(this.PptpObject.enabled) {
if(bDisplay)
commands[commands.length]="&nbsp;enable";
else
commands[commands.length]=vpdnmodecmd+"enable";
pptpenabled=true;
}
else {
if(bDisplay)
commands[commands.length]="&nbsp;disable";
else
commands[commands.length]=vpdnmodecmd+"disable";
}
}
if(this.oldPptpObject.hellotime!=this.PptpObject.hellotime) {
if(bDisplay &&!modecmd) {
commands[commands.length]="vpdn group pptp";
modecmd=true;
}
if(bDisplay)
commands[commands.length]="&nbsp;pptp echo "+this.PptpObject.hellotime;
else
commands[commands.length]=vpdnmodecmd+"pptp echo "+this.PptpObject.hellotime;
}
if(this.oldPptpObject.mschap!=this.PptpObject.mschap) {
if(bDisplay &&!modecmd) {
commands[commands.length]="vpdn group pptp";
modecmd=true;
}
if(this.PptpObject.mschap) {
if(bDisplay)
commands[commands.length]="&nbsp;ppp authentication MSCHAP";
else
commands[commands.length]=vpdnmodecmd+"ppp authentication MSCHAP";
}
else {
if(bDisplay)
commands[commands.length]="&nbsp;no ppp authentication MSCHAP";
else
commands[commands.length]=vpdnmodecmd+"no ppp authentication MSCHAP";
}
}
if(this.oldPptpObject.mschapv2!=this.PptpObject.mschapv2) {
if(bDisplay &&!modecmd) {
commands[commands.length]="vpdn group pptp";
modecmd=true;
}
if(this.PptpObject.mschapv2) {
if(bDisplay)
commands[commands.length]="&nbsp;ppp authentication MSCHAPv2";
else
commands[commands.length]=vpdnmodecmd+"ppp authentication MSCHAPv2";
}
else {
if(bDisplay)
commands[commands.length]="&nbsp;no ppp authentication MSCHAPv2";
else
commands[commands.length]=vpdnmodecmd+"no ppp authentication MSCHAPv2";
}
}
if((this.PptpObject.dnsprimaryserver.length>0)
&&(this.PptpObject.dnsprimaryserver!='0.0.0.0'))
{
var msg=WebUtil.validateIP(this.PptpObject.dnsprimaryserver);
if(msg.length>0) {
alert("Enter a valid DNS primary server address");
return;
}
}
if((this.PptpObject.dnssecondaryserver.length>0)
&&(this.PptpObject.dnssecondaryserver!='0.0.0.0'))
{
var msg=WebUtil.validateIP(this.PptpObject.dnssecondaryserver);
if(msg.length>0) {
alert("Enter a valid DNS secondary server address");
return;
}
}
if((this.PptpObject.winsprimaryserver.length>0)
&&(this.PptpObject.winsprimaryserver!='0.0.0.0'))
{
var msg=WebUtil.validateIP(this.PptpObject.winsprimaryserver);
if(msg.length>0) {
alert("Enter a valid WINS primary server address");
return;
}
}
if((this.PptpObject.winssecondaryserver.length>0)
&&(this.PptpObject.winssecondaryserver!='0.0.0.0'))
{
var msg=WebUtil.validateIP(this.PptpObject.winssecondaryserver);
if(msg.length>0) {
alert("Enter a valid WINS secondary server address");
return;
}
}
if((this.PptpObject.dnsprimaryserver=='0.0.0.0') &&
(this.PptpObject.dnssecondaryserver=='0.0.0.0') &&
((this.oldPptpObject.dnssecondaryserver!=this.PptpObject.dnssecondaryserver) ||(this.oldPptpObject.dnsprimaryserver!=this.PptpObject.dnsprimaryserver)))
{
if(bDisplay &&!modecmd) {
commands[commands.length]="vpdn group pptp";
modecmd=true;
}
var cmd="no client configuration dns";
if(bDisplay)
commands[commands.length]="&nbsp;"+cmd;
else
commands[commands.length]=vpdnmodecmd+cmd;
}
else if((this.oldPptpObject.dnsprimaryserver!=
this.PptpObject.dnsprimaryserver)||
(this.oldPptpObject.dnssecondaryserver!=
this.PptpObject.dnssecondaryserver))
{
if(bDisplay &&!modecmd) {
commands[commands.length]="vpdn group pptp";
modecmd=true;
}
var cmd="";
if((this.PptpObject.dnsprimaryserver.length==0) &&
(this.PptpObject.dnssecondaryserver.length==0))
cmd="no client configuration dns";
else if((this.PptpObject.dnsprimaryserver.length==0) &&
(this.PptpObject.dnssecondaryserver.length!=0))
cmd="client configuration dns "+this.PptpObject.dnssecondaryserver;
else if((this.PptpObject.dnsprimaryserver.length!=0) &&
(this.PptpObject.dnssecondaryserver.length==0))
cmd="client configuration dns "+this.PptpObject.dnsprimaryserver;
else
cmd="client configuration dns "+this.PptpObject.dnsprimaryserver+
" "+this.PptpObject.dnssecondaryserver;
if(cmd.length!=0) {
if(bDisplay)
commands[commands.length]="&nbsp;"+cmd;
else
commands[commands.length]=vpdnmodecmd+" "+cmd;
}
}
if((this.PptpObject.winsprimaryserver=='0.0.0.0') &&
(this.PptpObject.winssecondaryserver=='0.0.0.0') &&
((this.oldPptpObject.winssecondaryserver!=this.PptpObject.winssecondaryserver) ||(this.oldPptpObject.winsprimaryserver!=this.PptpObject.winsprimaryserver)))
{
if(bDisplay &&!modecmd) {
commands[commands.length]="vpdn group pptp";
modecmd=true;
}
var cmd="no client configuration wins";
if(bDisplay)
commands[commands.length]="&nbsp;"+cmd;
else
commands[commands.length]=vpdnmodecmd+cmd;
}
else if((this.oldPptpObject.winsprimaryserver!=
this.PptpObject.winsprimaryserver)||
(this.oldPptpObject.winssecondaryserver!=
this.PptpObject.winssecondaryserver))
{
if(bDisplay &&!modecmd) {
commands[commands.length]="vpdn group pptp";
modecmd=true;
}
var cmd="";
if((this.PptpObject.winsprimaryserver.length==0) &&
(this.PptpObject.winssecondaryserver.length==0))
cmd="no client configuration wins";
else if((this.PptpObject.winsprimaryserver.length==0) &&
(this.PptpObject.winssecondaryserver.length!=0))
cmd="client configuration wins "+this.PptpObject.winssecondaryserver;
else if((this.PptpObject.winsprimaryserver.length!=0) &&
(this.PptpObject.winssecondaryserver.length==0))
cmd="client configuration wins "+this.PptpObject.winsprimaryserver;
else
cmd="client configuration wins "+this.PptpObject.winsprimaryserver+
" "+this.PptpObject.winssecondaryserver;
if(cmd.length!=0) {
if(bDisplay)
commands[commands.length]="&nbsp;"+cmd;
else
commands[commands.length]=vpdnmodecmd+" "+cmd;
}
}
var count=0;
for(i=0;i<this.PptpObject.localpools.length;i++) {
if(this.PptpObject.localpools[i]==null) continue;
count++;
}
if(modecmd &&bDisplay)
commands[commands.length]="!";
for(i=0;i<this.oldPptpObject.localpools.length;i++) {
var oldObj=this.oldPptpObject.localpools[i];
var bFound=false;
for(k=0;k<this.PptpObject.localpools.length;k++) {
if(this.PptpObject.localpools[k]==null) continue;
var newObj=this.PptpObject.localpools[k];
if(oldObj.name==newObj.name) {
bFound=true;
if((oldObj.startip!=newObj.startip)||
(oldObj.endip!=newObj.endip)) {
commands[commands.length]="pptp ip local pool \""+newObj.name+
"\" \""+newObj.startip+"\" \""+newObj.endip+"\"";
}
}
}
if(!bFound)
commands[commands.length]="no pptp ip local pool \""+oldObj.name+
"\"";
}
for(i=0;i<this.PptpObject.localpools.length;i++) {
var oldObj=this.PptpObject.localpools[i];
if(oldObj==null) continue;
var bFound=false;
for(k=0;k<this.oldPptpObject.localpools.length;k++) {
if(this.oldPptpObject.localpools[k]==null) continue;
var newObj=this.oldPptpObject.localpools[k];
if(oldObj.name==newObj.name) {
bFound=true;
}
}
if(!bFound) {
count++;
commands[commands.length]="pptp ip local pool \""+oldObj.name+
"\" \""+oldObj.startip+"\" \""+oldObj.endip+"\"";
}
}
if((count==0)&&pptpenabled) {
alert("You have to configure at least one address pool for proper PPTP configuration");
return null;
}
return commands;
}
this.ToggleCommands = function(srcElt) {
elt=document.getElementById('commands');
if(elt.style.display=='block') {
elt.style.display='none';
srcElt.innerHTML='View Commands';
}
else {
elt.style.display='block';
srcElt.innerHTML='Hide Commands';
var commands = PptpConfig.getCommands(true);
var cmdtext=document.getElementById('commands');
var text = '';
if(commands!=null) {
for (n = 0; n < commands.length; n++)
text += commands[n] + "<br>";
}
cmdtext.innerHTML =text;
}
}
this.onAddPptpPool = function(pname)
{
var vm=document.getElementsByName('poolname')[0];
var ip=vm.value;
if(ip.length==0 || (JsspCore.trim( ip ) == null) ) {
alert("Enter a valid poolname");
vm.select();
return;
}
var vm=document.getElementsByName('sip')[0];
var masklength=vm.value;
if( WebUtil.validateIP(masklength) != "" ) {
alert("Enter a valid start address");
vm.select();
return;
}
var vm=document.getElementsByName('eip')[0];
var endip=vm.value;
if( WebUtil.validateIP( endip ) != "" ) {
alert( "Enter a valid end address." );
vm.select();
return;
}
if(pname!='null') {
for(n=0;n<this.PptpObject.localpools.length;n++) {
if(this.PptpObject.localpools[n]==null) continue;
if(this.PptpObject.localpools[n].name==pname)
{
this.PptpObject.localpools[n].startip=masklength;
this.PptpObject.localpools[n].endip=endip;
PptpConfig.getPptpConfigHTML(null,false);
return;
}
}
}
for(n=0;n<this.PptpObject.localpools.length;n++) {
if(this.PptpObject.localpools[n]==null) continue;
if(this.PptpObject.localpools[n].name==ip)
{
alert("An Address Pool with this entry is already added");
return;
}
}
var len=this.PptpObject.localpools.length;
this.PptpObject.localpools[len]=new Object();
this.PptpObject.localpools[len].name=ip;
this.PptpObject.localpools[len].startip=masklength;
this.PptpObject.localpools[len].endip=endip;
PptpConfig.getPptpConfigHTML(null,false);
}
this.onPptpPoolAdd = function(pname)
{
var tableHTML = "<DIV id=titlenbuttons>";
if(pname==null)
tableHTML+= "<H2 class=sectiontitle align=\"left\"><em>Advanced Services > VPN Services > PPTP > </em> Add Address Pool</H2>";
else
tableHTML+= "<H2 class=sectiontitle align=\"left\"><em>Advanced Services > VPN Services > PPTP > </em> Edit Address Pool("+pname+")</H2>";
tableHTML += "<DIV id=toppagebuttons><INPUT class=button onclick=\"PptpConfig.getPptpConfigHTML(null,true)\" type=button value=\"&laquo; Back\"></DIV></DIV>";
tableHTML += "<div id='sectioncontent' class='genericcontainer'><table class='datatable'><tbody><tr>";
tableHTML += "<tr class=\"darkrow\"><td class='labelcell'>Pool Name</td>";
var startip='';
var endip='';
if(pname!=null) {
for(n=0;n<this.PptpObject.localpools.length;n++) {
if(this.PptpObject.localpools[n]==null) continue;
if(this.PptpObject.localpools[n].name==pname) {
startip=this.PptpObject.localpools[n].startip;
endip=this.PptpObject.localpools[n].endip;
}
}
}
tableHTML +=
"<td><input type=\"text\" length=\"10\" name=\'poolname\'";
if(pname!=null)
tableHTML+=" value='"+pname+"' disabled";
tableHTML += "></td> </tr>";
tableHTML += "<tr class=\"lightrow\"><td class='labelcell'>Start Address</td>";
tableHTML +=
"<td><input type=\"text\" length=\"10\" name=\'sip\'";
tableHTML +=" value='"+startip+"'></td> </tr>";
tableHTML += "<tr class=\"lightrow\"><td class='labelcell'>End Address</td>";
tableHTML +=
"<td><input type=\"text\" length=\"10\" name=\'eip\'";
tableHTML +=" value='"+endip+"'></td> </tr>";
tableHTML += "</table>";
tableHTML +=
"<p> </p><div align=\"right\"><input type=\"button\" value=\" Done\" class=\"button\" onClick=\"PptpConfig.onAddPptpPool('"+pname+"')\"></div>";
var vm = WebUtil.show ('displayArea', true);
vm.innerHTML = tableHTML;
}
}
PptpConfig = new PptpConfig();
