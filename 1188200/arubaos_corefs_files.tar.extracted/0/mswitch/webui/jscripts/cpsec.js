function CpSec()
{
var isCpEnabled=false;
var isAutoCertProv=false;
var isCertAllowAll=false;
var certAddr=new Array();
var localList=new Array();
var masterList=new Array();
var purgeLocal=false;
var purgeMaster=false;
var delLocalList=new Array();
var delMasterList=new Array();
var clusterConfig="NONE";
var isMaster=false;
var seqNum=0;
var globalWhiteListType = "";
this.initHtml = function(from,whitelisttype)
{
if(whitelisttype ==  "capwhitelist") {
ArciNavList.setActive("AP Install");
}
else {
ArciNavList.setActive("Controller");
}
if(WebUtil.isMaster('boolean'))
isMaster=true;
var xDoc = WebUtil.execXml (WebUtil.execCommandContextXml + "?show control-plane-security");
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode))
{
errstr =WebUtil.isError (dataNode);
alert(errstr);
return;
}
else
{
if(dataNode)
{
var row  = dataNode.getElementsByTagName("r");
if(row)
{
for(var i=0; i<row.length; i++ )
{
var pName=row[i].childNodes[0].firstChild.nodeValue;
var pValue=row[i].childNodes[1].firstChild.nodeValue;
if(pName=="Control Plane Security")
{
if(pValue=="Enabled")
isCpEnabled=true;
}
else if(pName=="Auto Cert Provisioning")
{
if(pValue=="Enabled")
isAutoCertProv=true;
}
else if(pName=="Auto Cert Allow All")
{
if(pValue=="Enabled")
isCertAllowAll=true;
}
else if(pName=="Auto Cert Allowed Addresses")
{
if(pValue!="N/A")
certAddr.push(pValue);
}
}
}
}
}
xDoc = WebUtil.execXml (WebUtil.execCommandContextXml + "?show cluster-config");
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode))
{
errstr =WebUtil.isError (dataNode);
alert(errstr);
return;
}
else
{
clusterConfig=dataNode.childNodes[0].firstChild.textContent;
}
localList=cpsec.getList(true,whitelisttype);
masterList=cpsec.getList(false,whitelisttype);
xDoc = WebUtil.execXml (WebUtil.execCommandContextXml + "?show whitelist-db seq");
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode))
{
errstr =WebUtil.isError (dataNode);
alert(errstr);
return;
}
else
{
var tables           = WebUtil.parseCliTable(xDoc);
var table            = tables[0];
var tableName        = table["name"];
var tableHeader      = table["th"];
var tableHeaderIndex = table["thixs"];
var tableRows        = table["rows"];
var NA = "NA";
if(whitelisttype == "capwhitelist") {
if(tableRows[0] != null)
seqNum = tableRows[0][1] +" &nbsp &nbsp &nbsp  ( <b> Last Updated </b> : "+ (tableRows[0].length > 2 ? tableRows[0][2] : NA)  +" )";
} else {
if(tableRows[1] != null)
seqNum = tableRows[1][1] +" &nbsp &nbsp &nbsp  ( <b> Last Updated </b> : "+ (tableRows[1].length > 2 ? tableRows[1][2] : NA) +" )";
}
}
var tableHTML = "";
var whitelistHtml = "";
var greyout="";
tableHTML=cpsec.getHeaderHTML();
tableHTML+=ConfigSwitchHeader.getControllerHeaderHTML("cp");
tableHTML+="<div id='tabcontentscontainer'>";
tableHTML+="<div id='cpConfig' class='genericcontainer'>";
var flagStr1="";
var flagStr2="";
if(isCpEnabled)
flagStr1="checked";
else
flagStr2="checked";
if(!isMaster)
{
greyout=" disabled='true'";
}
flagStr1+=greyout;
flagStr2+=greyout;
tableHTML+="<div><table class='datatable'><tbody><tr align='left'><td class='labelcell' width='30%'>Control Plane Security</td><td><input class='radiocheckbox' type='radio' name='group1' value='enable' "+flagStr1+" onclick='cpsec.DisableCPSec(false)'/>Enabled";
tableHTML+="<input class='radiocheckbox' type='radio' name='group1' value='disable' "+flagStr2+" onclick='cpsec.DisableCPSec(true)'/>Disabled</td></tr>";
if(isAutoCertProv )
flagStr1="checked";
else
flagStr1="";
flagStr1+=greyout;
if(isCpEnabled==false)
flagStr1+=" disabled='true'";
tableHTML+="<tr  align='left'><td class='labelcell' width='30%'>Auto Cert Provisioning</td><td><input class='radiocheckbox' type='checkbox' "+flagStr1+" name='autocertp' value='autocertp' onclick='cpsec.enableAutoCert()'/></td></tr>";
if(isCertAllowAll)
flagStr1="checked";
else
flagStr1="";
flagStr1+=greyout;
if(isAutoCertProv==false)
flagStr1+=" disabled='true'";
flagStr1+=greyout;
tableHTML+="<tr><td class='labelcell' width='30%'>Addresses Allowed for Auto Cert</td><td><input class='radiocheckbox' type='radio' name='allowall' value='allowall' "+flagStr1+" onclick='cpsec.certAddr(false)'>All";
if(isCertAllowAll)
flagStr1="";
else
flagStr1="checked";
if(isAutoCertProv==false)
flagStr1+=" disabled='true'";
flagStr1+=greyout;
tableHTML+="<input  class='radiocheckbox' type='radio' name='allowall' value='addrrange' "+flagStr1+" onclick='cpsec.certAddr(true)'/>Specified address range</td></tr>";
if(isCpEnabled==true)
{
if(isCertAllowAll)
flagStr1=" disabled='true'";
else
flagStr1="";
}
else
{
flagStr1=" disabled='true'";
}
flagStr1+=greyout;
tableHTML+="<tr><td class='labelcell' width='30%'></td><td>";
tableHTML+="<div id='allowedAddrDiv'><table><tbody><tr><td rowspan='2' colspan='4'><select name='cpsec_auto_cert_allowed_addrs' width='200' style='width: 200px' multiple='' "+flagStr1+">" ;
for(var i=0;i<certAddr.length;i++)
{
if(certAddr[i]!="N/A")
tableHTML+="<option>"+certAddr[i]+"</option>";
}
tableHTML+="</select>";
tableHTML+="</td><td colspan='2'>";
tableHTML+="<input class='button' type='button' onclick='cpsec.multDeleteEntry()' value='Delete' name='cpsec_del_btn' "+flagStr1+"/>";
tableHTML+="</td></tr><tr><td>";
tableHTML+="<input class='text' type='text' value='' name='cpsec_auto_cert_allowed_addrs-txt1' "+flagStr1+"/>-<input class='text' type='text' value='' name='cpsec_auto_cert_allowed_addrs-txt2' "+flagStr1+"/>";
tableHTML+="<input class='button' type='button' onclick='cpsec.multAddEntry()' value='Add' name='cpsec_add_btn' "+flagStr1+"/>";
tableHTML+="</td></tr></tbody></table><div></td></tr>";
tableHTML+="<tr><td class='labelcell'>Number of AP Whitelist Entries</td><td><a href='/screens/switch/config_cpwhitelist.html'>"+ArciHelper.wlnum+"</a></td></tr>";
tableHTML+="</tbody></table>";
tableHTML+="</div>";
whitelistHtml+="<div class='genericcontainer'>";
whitelistHtml+="<div class='containerheader' align='left'><h3>Sync Status</h3></div>";
whitelistHtml+="<div><table class='datatable'>";
whitelistHtml+="<tbody><tr><td class='labelcell' width='30%'>Current sequence number:</td><td>"+seqNum+"</td></tr>";
whitelistHtml+="</tbody></table></div></div>";
if(isMaster==true)
{
whitelistHtml+="<div class='genericcontainer'>";
whitelistHtml+="<div class='containerheader' align='left'><h3>Local "+WebUtil.switchKeyword + " List For AP Whitelist Sync</h3></div>";
whitelistHtml+="<div id='lcTable' class='tablecontainer'><table class='datatable zebrastrip'>";
whitelistHtml+="<tbody><tr><th>MAC-Address</th><th>IP-Address</th><th>Sequence Number</th><th>Remote Sequence Number</th><th>NULL Update Count</th> <th>Last Update Sent</th> <th>Last Update Received</th> <th>Actions</th><tr>";
for(var i=0;i<localList.length;i++)
{
var o=localList[i];
whitelistHtml+="<tr><td>"+o.mac+"</td>"+"<td>"+o.ip+"</td>"+"<td>"+o.squence+"</td>"+"<td>"+o.rsquence+"</td>"+"<td>"+o.nullupdate+"</td>"+"<td>"+o.lastupdatesent+"</td>"+"<td>"+ o.lastupdatereceived+"</td>";
whitelistHtml+="<td><input class='button' type='button' value=' Delete ' onclick='cpsec.delController(true,\""+o.mac+"\");'/></td></tr>";
}
whitelistHtml+="<tr class='datatableplaintr'><td colspan='8'><div><input class='button' type='button' onclick='cpsec.purge(true)' value=' Purge '/></div></td></tr>";
whitelistHtml+="</tbody></table></div></div>";
if(clusterConfig!="NONE")
{
whitelistHtml+="<div class='containerheader' align='left'><h3>Master "+WebUtil.switchKeyword+" List For AP Whitelist Sync</h3></div>";
whitelistHtml+="<div id='msTable' class='tablecontainer'><table class='datatable zebrastrip'>";
whitelistHtml+="<tbody><tr><th>MAC-Address</th><th>IP-Address</th><th>Sequence Number</th><th>Remote Sequence Number</th><th>NULL Update Count</th> <th>Last Update Sent</th> <th>Last Update Received</th> <th>Actions</th><tr>";
for(var i=0;i<masterList.length;i++)
{
var o=masterList[i];
whitelistHtml+="<tr><td>"+o.mac+"</td>"+"<td>"+o.ip+"</td>"+"<td>"+o.squence+"</td>"+"<td>"+o.rsquence+"</td>"+"<td>"+o.nullupdate+"</td>"+"<td>"+o.lastupdatesent+"</td>"+"<td>"+ o.lastupdatereceived+"</td>";
whitelistHtml+="<td><input class='button' type='button' onclick='cpsec.delController(false,\""+o.mac+"\")' value=' Delete '/></td></tr>";
}
whitelistHtml+="<tr class='datatableplaintr'><td colspan='8'><div><input class='button' type='button' onclick='cpsec.purge(false)' value=' Purge '/></div></td></tr>";
whitelistHtml+="</tbody></table></div></div>";
}
}
if(isMaster==false && clusterConfig!="NONE")
{
whitelistHtml+="<div class='genericcontainer'>";
whitelistHtml+="<div class='containerheader' align='left'><h3>Master Switch List For AP Whitelist Sync</h3></div>";
whitelistHtml+="<div id='msTable'><table class='datatable zebrastrip'>";
whitelistHtml+="<tbody><tr><th>MAC-Address</th><th>IP-Address</th><th>Sequence Number</th><th>Remote Sequence Number</th><th>NULL Update Count</th> <th>Last Update Sent</th> <th>Last Update Received</th> <th>Actions</th><tr>";
for(var i=0;i<masterList.length;i++)
{
var o=masterList[i];
whitelistHtml+="<tr><td>"+o.mac+"</td>"+"<td>"+o.ip+"</td>"+"<td>"+o.squence+"</td>"+"<td>"+o.rsquence+"</td>"+"<td>"+o.nullupdate+"</td>"+"<td>"+o.lastupdatesent+"</td>"+"<td>"+ o.lastupdatereceived+"</td>";
whitelistHtml+="<td><input class='button' type='button' onclick='cpsec.delController(false,\""+o.mac+"\")' value=' Delete '/></td></tr>";
}
whitelistHtml+="<tr class='datatableplaintr'><td colspan='8'><div><input class='button' type='button' onclick='cpsec.purge(false)' value=' Purge '/></div></td></tr>";
whitelistHtml+="</tbody></table></div></div>";
}
tableHTML+=" <br> <br> <br> <br> ";
tableHTML+="<div align='right'><input class='button' type='button' onclick='cpsec.onUpdate()' value='Apply' name='pageApply'/></div>";
tableHTML+="<div id='result'></div><div id='commands-container' class='genericcontainer'>";
tableHTML+="<div class='containerheader'><h3>Commands</h3>";
tableHTML+="<a onclick='cpsec.ToggleCommands(this)' href='javascript:void(0);'>View Commands</a></div>";
tableHTML+="<div id='commands'/></div></div></div></div></div>";
if( typeof(from) == "undefined" ) {
var vm = WebUtil.show ('displayArea', true);
vm.innerHTML=tableHTML;
cpsec.DisableCPSec(!isMaster || !isCpEnabled);
} else {
return whitelistHtml;
}
}
this.refreshList=function(isLocal,mac)
{
var a=new Array();
if(isLocal)
a=localList;
else
a=masterList;
for(var i=0;i<a.length;i++)
{
if(a[i].mac==mac)
a.splice(i,1);
}
var tableHTML="<table class='datatable zebrastrip'>";
tableHTML+="<tbody><tr><th>MAC-Address</th><th>IP-Address</th><th>Sequence Number</th><th>Remote Sequence Number</th><th>NULL Update Count</th> <th>Last Update Sent</th> <th>Last Update Received</th> <th>Actions</th><tr>";
for(var i=0;i<a.length;i++)
{
var o=a[i];
tableHTML+="<tr><td>"+o.mac+"</td>"+"<td>"+o.ip+"</td>"+"<td>"+o.squence+"</td>"+"<td>"+o.rsquence+"</td>"+"<td>"+o.nullupdate+"</td>"+"<td>"+o.lastupdatesent+"</td>"+"<td>"+ o.lastupdatereceived+"</td>";
tableHTML+="<td><input class='button' type='button' onclick='cpsec.delController("+isLocal+",\""+o.mac+"\")' value=' Delete '/></td></tr>";
}
tableHTML+="<tr class='datatableplaintr'><td colspan='8'><div><input class='button' type='button' onclick='cpsec.purge("+isLocal+")' value=' Purge '/></div></td></tr>";
tableHTML+="</tbody></table>";
var e;
if(isLocal)
{
e=document.getElementById('lcTable');
}
else
{
e=document.getElementById('msTable');
}
e.innerHTML=tableHTML;
}
this.getList=function(isLocal,whitelisttype)
{
var cmd;
globalWhiteListType = whitelisttype;
if(whitelisttype == "capwhitelist") {
if(isLocal)
cmd="show whitelist-db cpsec-local-switch-list";
else
cmd="show whitelist-db cpsec-master-switch-list";
} else {
if(isLocal)
cmd="show whitelist-db rap-local-switch-list";
else
cmd="show whitelist-db rap-master-switch-list";
}
var listArr=new Array();
var xDoc = WebUtil.execXml (WebUtil.execCommandContextXml + "?"+cmd);
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode))
{
errstr =WebUtil.isError (dataNode);
alert(errstr);
return;
}
else
{
if(dataNode)
{
var row  = dataNode.getElementsByTagName("r");
if(row)
{
for(var i=0; i<row.length; i++ )
{
var o=new Object();
o.active= (row[i].childNodes[0].firstChild != null ? row[i].childNodes[0].firstChild.nodeValue : "");
o.mac= (row[i].childNodes[1].firstChild != null ? row[i].childNodes[1].firstChild.nodeValue : "");
o.ip= (row[i].childNodes[2].firstChild != null ? row[i].childNodes[2].firstChild.nodeValue : "");
o.squence= (row[i].childNodes[3].firstChild != null ? row[i].childNodes[3].firstChild.nodeValue : "");
o.rsquence= (row[i].childNodes[4].firstChild != null ? row[i].childNodes[4].firstChild.nodeValue : "");
o.nullupdate= (row[i].childNodes[5].firstChild != null ? row[i].childNodes[5].firstChild.nodeValue : "");
o.lastupdatesent = (row[i].childNodes[9].firstChild != null ? row[i].childNodes[9].firstChild.nodeValue : "");
o.lastupdatereceived = (row[i].childNodes[10].firstChild != null ? row[i].childNodes[10].firstChild.nodeValue : "");
listArr.push(o);
}
}
}
}
return listArr;
}
this.delController=function(isLocal,mac)
{	var cmd= "";
if(globalWhiteListType == "capwhitelist") {
cmd="whitelist-db cpsec-master-switch-list del mac-address ";
if(isLocal) {
cmd="whitelist-db cpsec-local-switch-list del mac-address ";
}
} else {
cmd="whitelist-db rap-master-switch-list del mac-address ";
if(isLocal) {
cmd="whitelist-db rap-local-switch-list del mac-address ";
}
}
cmd = cmd + mac;
var xDoc = WebUtil.execXml (WebUtil.execCommandContextXml + "?"+cmd);
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode))
{
errstr =WebUtil.isError (dataNode);
alert(errstr);
return;
}
cpsec.refreshList(isLocal,mac);
}
this.purge=function(isLocal)
{
if(isLocal)
{
purgeLocal=true;
localList.splice(0,localList.length);
}
else
{
purgeMaster=true;
masterList.splice(0,masterList.length);
}
cpsec.refreshList(isLocal);
}
this.enableAutoCert=function()
{
var autocertp=document.getElementsByName("autocertp")[0];
var allowall=document.getElementsByName("allowall")[0];
var allowaddr=document.getElementsByName("allowall")[1];
var addbtn=document.getElementsByName("cpsec_del_btn")[0];
var delbtn=document.getElementsByName("cpsec_add_btn")[0];
var addresses=document.getElementsByName("cpsec_auto_cert_allowed_addrs")[0];
var addr1=document.getElementsByName("cpsec_auto_cert_allowed_addrs-txt1")[0];
var addr2=document.getElementsByName("cpsec_auto_cert_allowed_addrs-txt2")[0];
if(autocertp.checked==false)
{
allowaddr.disabled=true;
allowall.disabled=true;
addbtn.disabled=true;
delbtn.disabled=true;
addresses.disabled=true;
addr1.disabled=true;
addr2.disabled=true;
}
else
{
allowaddr.disabled=false;
allowall.disabled=false;
if(allowall.checked==false)
{
addbtn.disabled=false;
delbtn.disabled=false;
addresses.disabled=false;
addr1.disabled=false;
addr2.disabled=false;
}
else
{
addbtn.disabled=true;
delbtn.disabled=true;
addresses.disabled=true;
addr1.disabled=true;
addr2.disabled=true;
}
}
}
this.onUpdate=function()
{
var commands=cpsec.buildCmd();
var rDiv=document.getElementById("result");
var waitHtml="<table class='datatable'><tbody><tr><td><img border='0' src='/images/busy.gif'/></td><td>Please Wait...</td></tr></tbody></table>";
if(commands.length==0)
return;
rDiv.innerHTML=waitHtml;
for (var n = 0; n < commands.length; n++)
{
var xDoc = WebUtil.execXml (WebUtil.execCommandContextXml + "?"+commands[n]);
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode))
{
WebUtil.stopWait();
var clrs = "red";
var errmsg =WebUtil.isError (dataNode);
if(errmsg&&errmsg.match(/^Warning:/))
this.getResult(errmsg,clrs);
else
this.getResult("Error changing configuration :" + errmsg,clrs);
return;
}
else
{
var successStr="<table><tbody><tr><td><font color='blue'>Configuration Changes Applied Successfully</font></td></tr></tbody></table>";
rDiv.innerHTML=successStr;
}
}
location="/screens/switch/control_plane_security.html";
}
this.getResult = function (res, clr) {
var tableHTML = "<font color='" + clr + "'>" + res + "</font>";
var result = document.getElementById('result');
result.innerHTML = tableHTML;
}
this.buildCmd=function()
{
var rcmd = new Array();
var cmd;
var cpenable=document.getElementsByName("group1")[0];
var autocertp=document.getElementsByName("autocertp")[0];
var allowall=document.getElementsByName("allowall")[0];
var allowaddr=document.getElementsByName("certaddr")[0];
var addrOpt=document.getElementsByName("cpsec_auto_cert_allowed_addrs")[0];
var profile="control-plane-security ";
if(cpenable.checked==true && isCpEnabled==false )
{
cmd=profile+"cpsec-enable";
rcmd.push(cmd);
}
else if(cpenable.checked==false && isCpEnabled==true)
{
cmd=profile+"no cpsec-enable";
rcmd.push(cmd);
}
if(autocertp.checked==true && isAutoCertProv==false)
{
cmd=profile+"auto-cert-prov";
rcmd.push(cmd);
}
else if(autocertp.checked==false && isAutoCertProv==true)
{
cmd=profile+"no auto-cert-prov";
rcmd.push(cmd);
}
if(allowall.checked==true &&isCertAllowAll==false)
{
cmd=profile+"auto-cert-allow-all";
rcmd.push(cmd);
}
else if(allowall.checked==false &&isCertAllowAll==true)
{
cmd=profile+"no auto-cert-allow-all";
rcmd.push(cmd);
}
var addrs=addrOpt.options;
for(var i=0;i<certAddr.length;i++)
{
var oldAdr=certAddr[i];
var count=0;
for(var j=0;j<addrs.length;j++)
{
if(oldAdr!=addrs[j].value)
count++
}
if(count==addrs.length)
{
var vArr=oldAdr.split(" - ");
cmd=profile+"no auto-cert-allowed-addr "+vArr[0]+" "+vArr[1];
rcmd.push(cmd);
}
}
for(var i=0;i<addrs.length;i++)
{
var v=addrs[i].value;
var count=0;
for(var j=0;j<certAddr.length;j++)
{
if(v!=certAddr[j])
count++;
}
if(count==certAddr.length)
{
var vArr=v.split(" - ");
cmd=profile+"auto-cert-allowed-addr "+vArr[0]+" "+vArr[1];
rcmd.push(cmd);
}
}
for(var i=0;i<delLocalList.length;i++)
{
cmd="whitelist-db cpsec-local-switch-list del mac-address "+delLocalList[i];
rcmd.push(cmd);
}
for(var i=0;i<delMasterList.length;i++)
{
cmd="whitelist-db cpsec-master-switch-list del mac-address "+delMasterList[i];
rcmd.push(cmd);
}
if(purgeMaster)
{
cmd="whitelist-db cpsec-master-switch-list purge";
rcmd.push(cmd);
}
if(purgeLocal)
{
cmd="whitelist-db cpsec-local-switch-list purge";
rcmd.push(cmd);
}
return rcmd;
}
this.certAddr=function(flag)
{
var allowall=document.getElementsByName("allowall")[0];
var allowaddr=document.getElementsByName("allowall")[1];
var addbtn=document.getElementsByName("cpsec_del_btn")[0];
var delbtn=document.getElementsByName("cpsec_add_btn")[0];
var addresses=document.getElementsByName("cpsec_auto_cert_allowed_addrs")[0];
var addr1=document.getElementsByName("cpsec_auto_cert_allowed_addrs-txt1")[0];
var addr2=document.getElementsByName("cpsec_auto_cert_allowed_addrs-txt2")[0];
if(flag==true)
{
allowaddr.checked=true;
allowall.checked=false;
addbtn.disabled=false;
delbtn.disabled=false;
addr1.disabled=false;
addr2.disabled=false;
addresses.disabled=false;
}
else
{
allowall.checked=true;
allowaddr.checked=false;
addbtn.disabled=true;
delbtn.disabled=true;
addr1.disabled=true;
addr2.disabled=true;
addresses.disabled=true;
}
}
this.DisableCPSec=function(flag)
{
var autocertp=document.getElementsByName("autocertp")[0];
var allowall=document.getElementsByName("allowall")[0];
var allowaddr=document.getElementsByName("allowall")[1];
var addbtn=document.getElementsByName("cpsec_del_btn")[0];
var delbtn=document.getElementsByName("cpsec_add_btn")[0];
var addresses=document.getElementsByName("cpsec_auto_cert_allowed_addrs")[0];
var addr1=document.getElementsByName("cpsec_auto_cert_allowed_addrs-txt1")[0];
var addr2=document.getElementsByName("cpsec_auto_cert_allowed_addrs-txt2")[0];
autocertp.disabled=flag;
if(autocertp.checked)
{
allowall.disabled=flag;
allowaddr.disabled=flag;
addbtn.disabled=flag;
delbtn.disabled=flag;
addr1.disabled=flag;
addr2.disabled=flag;
addresses.disabled=flag;
}
else
{
allowall.disabled=true;
allowaddr.disabled=true;
addbtn.disabled=true;
delbtn.disabled=true;
addr1.disabled=true;
addr2.disabled=true;
addresses.disabled=true;
}
}
this.multDeleteEntry=function()
{
var s=document.getElementsByName("cpsec_auto_cert_allowed_addrs")[0];
var selected=s.selectedIndex;
if(selected==-1 || selected==null)
return;
s.remove(selected);
}
this.multAddEntry=function()
{
var t1=document.getElementsByName("cpsec_auto_cert_allowed_addrs-txt1")[0].value;
var t2=document.getElementsByName("cpsec_auto_cert_allowed_addrs-txt2")[0].value;
if(WebUtil.validateIP(t1) != "" || WebUtil.validateIP(t2) != ""){
alert("Auto Cert Allowed Addresses value should be in the form of IP address.");
return;
}
var s=document.getElementsByName("cpsec_auto_cert_allowed_addrs")[0];
var tArrStr=t1+" - "+t2;
s.options[s.options.length]=new Option(tArrStr);
document.getElementsByName("cpsec_auto_cert_allowed_addrs-txt1")[0].value="";
document.getElementsByName("cpsec_auto_cert_allowed_addrs-txt2")[0].value="";
}
this.getHeaderHTML = function()
{
var tableHTML="<h2 class='sectiontitle'><em> Network > "+WebUtil.switchKeyword+" ></em>Control Plane Security</h2>";
return tableHTML;
}
this.ToggleCommands = function(srcElt)
{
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
var commands=cpsec.buildCmd();
if(commands != null)
{
for (var n = 0; n < commands.length; n++)
{
tableHTML += commands[n] +"<br>"+"&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;";
}
}
else
tableHTML += WebUtil.noChangeMsg;
tableHTML += "</td></tr>";
tableHTML +="</table>";
elt.innerHTML = tableHTML;
}
}
}
var cpsec=new CpSec();
