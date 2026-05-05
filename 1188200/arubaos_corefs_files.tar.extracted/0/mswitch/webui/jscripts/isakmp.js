function TransformSets()
{
this.Obj=new Object();
this.oldObj=new Object();
this.TRANSFORM_SET_NAME="Transform set ";
this.getData = function()
{
this.oldObj=new Object();
var xDoc =
WebUtil.execXml (WebUtil.execCommandContextXml +
"?show vpdn l2tp configuration");
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode))
{
alert ("Error getting L2tp Configuration:" +
WebUtil.isError (dataNode));
WebUtil.stopWait();
return;
}
var hellotime=WebUtil.checkForDataElement(dataNode,'Hello timeout:');
this.oldObj.hellotime=0;
if(hellotime) {
var index=hellotime.indexOf(' ');
if(index!=-1)
hellotime=hellotime.substring(0,index);
this.oldObj.hellotime=hellotime;
}
var secureid=
WebUtil.checkForDataElement(dataNode,'CACHE-SECURID: timeout');
this.oldObj.cachesecureid=false;
this.oldObj.cachesecureidtimeout=1440;
if(secureid) {
this.oldObj.cachesecureid=true;
var index=secureid.indexOf(' ');
if(index>0)
secureid=secureid.substring(0,index);
this.oldObj.cachesecureidtimeout=secureid;
}
this.oldObj.cachemtu=0;
var xDoc = WebUtil.execXml (WebUtil.execCommandContextXml+
"?show crypto ipsec mtu");
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode))
{
alert ("Error getting IPSec MTU:"+WebUtil.isError(dataNode));
return;
}
var v=dataNode.childNodes[0].firstChild.nodeValue;
var index=v.indexOf('=');
this.oldObj.cachemtu=JsspCore.trim(v.substring(index+1));
var xDoc = WebUtil.execXml (WebUtil.execCommandContextXml+
"?show crypto ipsec transform-set");
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode))
{
alert ("Error getting IPSec Transform Sets:"+WebUtil.isError(dataNode));
return;
}
this.oldObj.transformsets=new Array();
for(n=0;n<dataNode.childNodes.length;n++)
{
var val=dataNode.childNodes[n].firstChild.nodeValue;
var index=this.oldObj.transformsets.length-1;
if(val.indexOf(this.TRANSFORM_SET_NAME)!=-1)
{
index=this.oldObj.transformsets.length;
this.oldObj.transformsets[index]=new Object();
var charindex=val.indexOf('{');
var data=val.substring(charindex+1);
data=JsspCore.trim(data);
var values=data.split(' ');
var enc=values[0];
var hash=values[1];
var name=val.substring(this.TRANSFORM_SET_NAME.length,charindex);
var colonindex=name.indexOf(':');
if(colonindex!=-1)
name=name.substring(0,colonindex);
this.oldObj.transformsets[index].name=name;
if(values[0].indexOf('esp-3des')!=-1)
this.oldObj.transformsets[index].enc='3DES';
else if(values[0].indexOf('esp-aes128-gcm')!=-1)
this.oldObj.transformsets[index].enc='AES128-GCM';
else if(values[0].indexOf('esp-aes128')!=-1)
this.oldObj.transformsets[index].enc='AES128';
else if(values[0].indexOf('esp-aes192')!=-1)
this.oldObj.transformsets[index].enc='AES192';
else if(values[0].indexOf('esp-aes256-gcm')!=-1)
this.oldObj.transformsets[index].enc='AES256-GCM';
else if(values[0].indexOf('esp-aes256')!=-1)
this.oldObj.transformsets[index].enc='AES256';
else if(values[0].indexOf('esp-null')!=-1)
this.oldObj.transformsets[index].enc='ESP-NULL';
else
this.oldObj.transformsets[index].enc='DES';
if(values[1].indexOf('esp-sha-hmac')!=-1)
this.oldObj.transformsets[index].hash='SHA';
else if(values[1].indexOf('esp-md5-hmac')!=-1)
this.oldObj.transformsets[index].hash='MD5';
else
this.oldObj.transformsets[index].hash='NULL';
}
}
this.Obj=new Object();
this.Obj.cachesecureid=this.oldObj.cachesecureid;
this.Obj.cachesecureidtimeout=this.oldObj.cachesecureidtimeout;
this.Obj.hellotime=this.oldObj.hellotime;
this.Obj.cachemtu=this.oldObj.cachemtu;
this.Obj.transformsets=new Array();
for(n=0;n<this.oldObj.transformsets.length;n++) {
this.Obj.transformsets[n]=new Object();
this.Obj.transformsets[n].enc=this.oldObj.transformsets[n].enc;
this.Obj.transformsets[n].hash=this.oldObj.transformsets[n].hash;
this.Obj.transformsets[n].name=this.oldObj.transformsets[n].name;
}
}
this.onChangeL2tp = function()
{
var vm=document.getElementsByName('chellotime')[0];
if(isNaN(parseInt(vm.value))) {
alert("Enter a valid value for hello timeout");
return;
}
if((parseInt(vm.value)<10)||(parseInt(vm.value)>1440))
{
alert("Hello Timeout Valid values are from 10-1440 secs");
return;
}
this.Obj.hellotime=vm.value;
var vm=document.getElementsByName('cmtu')[0];
if(isNaN(parseInt(vm.value))) {
alert("Enter a valid value for MTU");
return;
}
if((parseInt(vm.value)<1024)||(parseInt(vm.value)>1500))
{
alert("MTU Valid values are from 1024-1500");
return;
}
this.Obj.cachemtu=vm.value;
var vm=document.getElementsByName('csecureid')[0];
if(vm.checked) this.Obj.cachesecureid=true;
else this.Obj.cachesecureid=false;
if(this.Obj.cachesecureid) {
var vm=document.getElementsByName('csecureidtimeout')[0];
vm.disabled=false;
}
else {
var vm=document.getElementsByName('csecureidtimeout')[0];
vm.disabled=true;
}
var vm=document.getElementsByName('csecureidtimeout')[0];
var val=vm.value;
if(isNaN(parseInt(val)))
{
alert("SecurID Cache persistence timeout should be an integer value");
return;
}
if(parseInt(val)<15)
{
alert("SecurID Cache persistence timeout should be at least 15 minutes");
return;
}
this.Obj.cachesecureidtimeout=val;
}
this.displayPage = function (errormessage,refresh)
{
if(refresh) this.getData();
var tableHTML= "<h2 class='sectiontitle' align='left'><em>Advanced Services > VPN Services > </em> Advanced</h2>";
tableHTML+=L2tpConfig.getHeaderHTML('T');
tableHTML += "<div id='tabcontentscontainer'>";
tableHTML += "<div id='sectioncontent' class='genericcontainer'><table class='datatable'><tbody>";
tableHTML+="<tr><td class='labelcell'>L2TP Hello Timeout(secs)</td>";
tableHTML+="<td><input class='textbox'  size='5' type='textbox' "+WebUtil.isMaster()+" name='chellotime' value='"+this.Obj.hellotime+"'";
tableHTML+=" OnBlur='TransformSets.onChangeL2tp()'></td></tr>";
tableHTML+="<tr><td class='labelcell'>SecurID Token Persistence Enabled</td>";
tableHTML+="<td><input class='radiocheckbox' type='checkbox'  "+WebUtil.isMaster()+" name='csecureid'";
if(this.Obj.cachesecureid)
tableHTML+=" checked";
tableHTML+=" OnClick='TransformSets.onChangeL2tp()'></td></tr>";
tableHTML+="<tr><td class='labelcell'>SecurID Token Persistence Timeout(minutes)</td>";
tableHTML+="<td><input class='textbox' type='textbox' name='csecureidtimeout'  "+WebUtil.isMaster()+" OnBlur='TransformSets.onChangeL2tp()' value='"+this.Obj.cachesecureidtimeout+"' size='5'></td></tr>";
tableHTML+="<tr><td class='labelcell'>IPSEC Maximum MTU Size</td>";
tableHTML+="<td><input class='textbox' type='textbox' name='cmtu'  "+WebUtil.isMaster() +" OnBlur='TransformSets.onChangeL2tp()' value='"+this.Obj.cachemtu+"' size='5'></td></tr>";
tableHTML+="<tr><td colspan='2'><div class='containerheader' align='left'><h3>IPSEC Transform Sets</h3></div>";
tableHTML+="<tr><td colspan='2'><table class='datatable zebrastrip'><tr><th>Name</th><th>Encryption</th><th>Hash</th><th>Action</th></tr>";
var rowOdd=true;
for(n=0;n<this.Obj.transformsets.length;n++) {
if(this.Obj.transformsets[n]==null) continue;
var rowClass="";
rowOdd=!rowOdd;
tableHTML+="<tr class='"+rowClass+"'>";
tableHTML+="<td>"+this.Obj.transformsets[n].name+"</td>";
var enc=this.Obj.transformsets[n].enc;
if(enc=='esp-3des')
enc='3DES';
if(enc=='esp-des')
enc='DES';
if(enc=='esp-aes128')
enc='AES128';
if(enc=='esp-aes128-gcm')
enc='AES128-GCM';
if(enc=='esp-aes192')
enc='AES192';
if(enc=='esp-aes256')
enc='AES256';
if(enc=='esp-aes256-gcm')
enc='AES256-GCM';
if(enc=='esp-null')
enc='ESP-NULL';
tableHTML+="<td>"+enc+"</td>";
var hash=this.Obj.transformsets[n].hash;
if(hash=='esp-md5-hmac')
hash='MD5';
if(hash=='esp-sha-hmac')
hash='SHA';
if(hash=='esp-null-hmac')
hash='NULL';
tableHTML+="<td>"+hash+"</td>";
var dis=(n!=0)?'':' disabled ';
tableHTML+="<td><input type='button' value=' Edit '  "+WebUtil.isMaster()+" class='button' onClick=\"TransformSets.onEdit('"+n+"')\""+SwitchMainTree.shouldEnable()+"> <input type='button' value=' Delete '  "+dis+WebUtil.isMaster()+" class='button' onClick=\"TransformSets.onDelete('"+this.Obj.transformsets[n].name+"')\""+SwitchMainTree.shouldEnable()+"></td></tr>";
}
tableHTML+="<tr class='darkrow datatableplaintr'><td colspan='6'><input type='button' value=' Add '  "+WebUtil.isMaster()+" class='button' onClick='TransformSets.addNewTransformSet()'"+SwitchMainTree.shouldEnable()+"></td></tr>";
tableHTML+="</table></td></tr>";
tableHTML+="</table></div>";
tableHTML+=WebUtil.showApplyCommandBar("","TransformSets.ToggleCommands(this)","TransformSets.applyAdvanced()", WebUtil.isMaster());
var vm=WebUtil.show('displayArea',true);
vm.innerHTML=tableHTML;
this.onChangeL2tp();
if((errormessage!=null)&&(errormessage.length!=0)) {
var vm=WebUtil.show('result',true);
vm.innerHTML=errormessage;
}
}
this.cancel = function()
{
WebUtil.show('add',false);
}
this.onDelete= function(prio)
{
if(!confirm("Are you sure you want to delete the transform set "+prio+"?"))
return;
for(n=0;n<this.Obj.transformsets.length;n++) {
if(this.Obj.transformsets[n]==null) continue;
if(this.Obj.transformsets[n].name!=prio) continue;
this.Obj.transformsets[n]=null;
}
TransformSets.displayPage(null,false);
}
this.addNewTransformSet=function()
{
tableHTML = "<DIV id=titlenbuttons>";
tableHTML+="<h2 class='sectiontitle' align='left'><em> Advanced Services > VPN Services > Advanced ></em> Add Transform Set</h2>";
tableHTML += "<DIV id=toppagebuttons><INPUT class=button onclick=\"TransformSets.displayPage(null,false)\" type=button value=\"&laquo; Back\"></DIV></DIV>";
tableHTML += "<div id='sectioncontent' class='genericcontainer'><table class='datatable'><tbody>";
tableHTML+="<tr ><td class='labelcell'>Transform Set Name</td>";
tableHTML+="<td><input type='text' size='10' name='name'></td> </tr>";
var show_version = WebUtil.getShowVersion();
var cpu_version = ((show_version.proc.indexOf('C4') !=-1) || (show_version.proc.indexOf('c4') != -1))?'C4':'';
var showAdvancedOptions = false;
var build_type = WebUtil.getBuildType(WebUtil.getSwitchModel());
if(build_type == "porfidio"){
if(WebUtil.isLicenseKeyInstalled(WebUtil.WLAN_BSEC))
showAdvancedOptions = true;
}
else if(show_version.model=='ARUBA620' || show_version.model=='ARUBA650' || show_version.model=='ARUBA651' || (cpu_version=='C4' || cpu_version=='c4')){
showAdvancedOptions = true;
}
if(showAdvancedOptions == true){
tableHTML+="<tr ><td class='labelcell'>Encryption</td>";
tableHTML+="<td>";
tableHTML+="<select name='enc'>";
tableHTML+="<option value='esp-des'>DES</option>";
tableHTML+="<option value='esp-3des' selected>3DES</option>";
tableHTML+="<option value='esp-aes128'>AES128</option>";
tableHTML+="<option value='esp-aes128-gcm'>AES128-GCM</option>";
tableHTML+="<option value='esp-aes192'>AES192</option>";
tableHTML+="<option value='esp-aes256'>AES256</option>";
tableHTML+="<option value='esp-aes256-gcm'>AES256-GCM</option>";
tableHTML+="<option value='esp-null'>ESP-NULL</option>";
tableHTML+="</select>";
tableHTML+="<tr ><td class='labelcell'>Hash Algorithm</td>";
tableHTML+="<td><select name='hash'>";
tableHTML+="<option value='esp-sha-hmac' selected>SHA</option>";
tableHTML+="<option value='esp-md5-hmac'>MD5</option>";
tableHTML+="<option value='esp-null-hmac'>NULL</option>";
tableHTML+="</select>";
} else {
tableHTML+="<tr ><td class='labelcell'>Encryption</td>";
tableHTML+="<td>";
tableHTML+="<select name='enc'>";
tableHTML+="<option value='esp-des'>DES</option>";
tableHTML+="<option value='esp-3des' selected>3DES</option>";
tableHTML+="<option value='esp-aes128'>AES128</option>";
tableHTML+="<option value='esp-aes192'>AES192</option>";
tableHTML+="<option value='esp-aes256'>AES256</option>";
tableHTML+="<option value='esp-null'>ESP-NULL</option>";
tableHTML+="</select>";
tableHTML+="<tr ><td class='labelcell'>Hash Algorithm</td>";
tableHTML+="<td><select name='hash'>";
tableHTML+="<option value='esp-sha-hmac' selected>SHA</option>";
tableHTML+="<option value='esp-md5-hmac'>MD5</option>";
tableHTML+="</select>";
}
tableHTML+="</table>";
tableHTML+="<p> </p><div align='right'><input type='button' value=' Done ' class='button' onClick='TransformSets.onAdd(0,null)'></div>";
var vm=WebUtil.show('displayArea',true);
vm.innerHTML=tableHTML;
WebUtil.sortOptions(document.getElementsByName("enc")[0]);
WebUtil.sortOptions(document.getElementsByName("hash")[0]);
}
this.doesNameExist = function (trnname)
{
var xDoc = WebUtil.execXml (WebUtil.execCommandContextXml+
"?show crypto ipsec transform-set");
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode))
{
alert ("Error getting IPSec Transform Sets:"+WebUtil.isError(dataNode));
return true;
}
for(n=0;n<dataNode.childNodes.length;n++)
{
var val=dataNode.childNodes[n].firstChild.nodeValue;
if(val.indexOf(this.TRANSFORM_SET_NAME)!=-1)
{
var charindex=val.indexOf('{');
var data=val.substring(charindex+1);
data=JsspCore.trim(data);
var values=data.split(' ');
var enc=values[0];
var hash=values[1];
var name=val.substring(this.TRANSFORM_SET_NAME.length,charindex);
var colonindex=name.indexOf(':');
if(colonindex!=-1)
name=name.substring(0,colonindex);
if(name==trnname) return true;
}
}
return false;
}
this.applyAdvanced = function()
{
var commands=this.getCommands(false);
if(commands==null) return;
if(commands.length==0) {
var vm=WebUtil.show('result',true);
vm.innerHTML='<font color=blue>NO CHANGES WERE MADE</font>';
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
results+="<font color='red'>Error executing Command "+commands[i]+":"+WebUtil.isError(dataNode)+"</font><br>";
}
}
if(results.length==0) results="<font color='blue'>Configuration Changes Successful</font>";
this.displayPage(results,true);
}
this.getCommands = function(bDisplay)
{
var commands=new Array();
if(isNaN(parseInt(this.Obj.cachemtu)))
{
alert("MTU should be an integer value");
return null;
}
if(parseInt(this.Obj.cachemtu)<1024)
{
alert("MTU should be at least 1024");
return null;
}
if(parseInt(this.Obj.cachemtu)>1500)
{
alert("MTU should be less than or equal to 1500");
return null;
}
if(this.oldObj.cachemtu!=this.Obj.cachemtu) {
commands[commands.length]="crypto ipsec mtu "+this.Obj.cachemtu;
}
var modecmd=false;
var vpdnmodecmd="vpdn group l2tp$vpdn group l2tp ";
if(this.oldObj.hellotime!=this.Obj.hellotime) {
if(bDisplay &&!modecmd) {
commands[commands.length]="vpdn group l2tp";
modecmd=true;
}
if(bDisplay)
commands[commands.length]="&nbsp;l2tp tunnel hello "+this.Obj.hellotime;
else
commands[commands.length]=vpdnmodecmd+"l2tp tunnel hello "+this.Obj.hellotime;
}
if(this.oldObj.cachesecureid!=this.Obj.cachesecureid) {
if(bDisplay &&!modecmd) {
commands[commands.length]="vpdn group l2tp";
modecmd=true;
}
if(this.Obj.cachesecureid) {
if(bDisplay)
commands[commands.length]="&nbsp;ppp authentication CACHE-SECURID";
else
commands[commands.length]=vpdnmodecmd+"ppp authentication CACHE-SECURID";
}
else {
if(bDisplay)
commands[commands.length]="&nbsp;no ppp authentication CACHE-SECURID";
else
commands[commands.length]=vpdnmodecmd+"no ppp authentication CACHE-SECURID";
}
}
if(this.Obj.cachesecureid) {
if(isNaN(parseInt(this.Obj.cachesecureidtimeout)))
{
alert("SecurID Cache persistence timeout should be an integer value");
return null;
}
if(parseInt(this.Obj.cachesecureidtimeout)<15)
{
alert("SecurID Cache persistence timeout should be at least 15 minutes");
return null;
}
}
if(this.oldObj.cachesecureidtimeout!=this.Obj.cachesecureidtimeout) {
if(this.Obj.cachesecureid) {
if(bDisplay &&!modecmd) {
commands[commands.length]="vpdn group l2tp";
modecmd=true;
}
if(bDisplay)
commands[commands.length]="&nbsp;ppp securid cache "+this.Obj.cachesecureidtimeout;
else
commands[commands.length]=vpdnmodecmd+"ppp securid cache "+this.Obj.cachesecureidtimeout;
}
}
if(modecmd &&bDisplay)
commands[commands.length]="!";
for(i=0;i<this.oldObj.transformsets.length;i++) {
var oldObj=this.oldObj.transformsets[i];
var bFound=false;
for(k=0;k<this.Obj.transformsets.length;k++) {
var newObj=this.Obj.transformsets[k];
if(newObj==null) continue;
if(newObj.name==oldObj.name)
{
bFound=true;
var bChanged=false;
if((oldObj.enc!=newObj.enc)||
(oldObj.hash!=newObj.hash))
bChanged=true;
if(bChanged)  {
commands[commands.length]=
"crypto ipsec transform-set \"" + oldObj.name + "\"" + " " + newObj.enc + " " + newObj.hash;
}
}
}
if(!bFound)  {
commands[commands.length]=
"no crypto ipsec transform-set \""+oldObj.name+
"\"";
}
}
for(i=0;i<this.Obj.transformsets.length;i++) {
var oldObj=this.Obj.transformsets[i];
if(oldObj==null) continue;
var bFound=false;
for(k=0;k<this.oldObj.transformsets.length;k++) {
var newObj=this.oldObj.transformsets[k];
if(newObj==null) continue;
if(newObj.name==oldObj.name)
bFound=true;
}
if(!bFound)  {
commands[commands.length]=
"crypto ipsec transform-set \"" + oldObj.name + "\"" + " " + oldObj.enc + " " + oldObj.hash;
}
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
var commands = TransformSets.getCommands(true);
var cmdtext=document.getElementById('commands');
var text = '';
if(commands!=null) {
for (n = 0; n < commands.length; n++)
text += commands[n] + "<br>";
}
cmdtext.innerHTML =text;
}
}
this.onAdd = function(okapplyflag,edit)
{
var vm=document.getElementsByName('name')[0];
var index=-1;
if (vm.value == "") {
alert("Transform Set Name must be specified");
return;
}
if(!edit) {
for(n=0;n<this.Obj.transformsets.length;n++) {
if(this.Obj.transformsets[n]==null) continue;
if(this.Obj.transformsets[n].name==vm.value)
{
alert("A transform set with that name already exists");
return;
}
}
index=this.Obj.transformsets.length;
this.Obj.transformsets[index]=new Object();
this.Obj.transformsets[index].name=vm.value;
}
else {
for(n=0;n<this.Obj.transformsets.length;n++) {
if(this.Obj.transformsets[n].name==vm.value)
index=n;
}
}
if(index==-1) {
alert("Transform Set Entry not found ...");
return;
}
vm=document.getElementsByName('enc')[0];
this.Obj.transformsets[index].enc=vm.value;
vm=document.getElementsByName('hash')[0];
this.Obj.transformsets[index].hash=vm.value;
TransformSets.displayPage(null,false);
}
this.onEdit =function(index)
{
tableHTML = "<DIV id=titlenbuttons>";
tableHTML+="<h2 class='sectiontitle' align='left'><em> Advanced Services > VPN Services > Advanced ></em> Edit Transform Set (" + this.Obj.transformsets[index].name+") </h2>";
tableHTML += "<DIV id=toppagebuttons><INPUT class=button onclick=\"TransformSets.displayPage(null,false)\" type=button value=\"&laquo; Back\"></DIV></DIV>";
tableHTML += "<div id='sectioncontent' class='genericcontainer'><table class='datatable'><tbody>";
tableHTML+="<tr ><td class='labelcell'>Name</td>";
tableHTML+="<td><input type='text' size='10' name='name' disabled value='"+this.Obj.transformsets[index].name+"'></td></tr>";
var seldes='';
var sel3des='';
var selaes128='';
var selaes128_gcm='';
var selaes192='';
var selaes256='';
var selaes256_gcm='';
var selesp_null='';
if(this.Obj.transformsets[index].enc=='DES')
seldes=' selected ';
else if(this.Obj.transformsets[index].enc=='3DES')
sel3des=' selected ';
else if(this.Obj.transformsets[index].enc=='AES128')
selaes128=' selected ';
else if(this.Obj.transformsets[index].enc=='AES128-GCM')
selaes128_gcm=' selected ';
else if(this.Obj.transformsets[index].enc=='AES192')
selaes192=' selected ';
else if(this.Obj.transformsets[index].enc=='AES256')
selaes256=' selected ';
else if(this.Obj.transformsets[index].enc=='AES256-GCM')
selaes256_gcm=' selected ';
else if(this.Obj.transformsets[index].enc=='ESP-NULL')
selesp_null=' selected ';
var sel_hash_sha = "";
var sel_hash_md5 = "";
var sel_hash_null = "";
if(this.Obj.transformsets[index].hash=='SHA')
sel_hash_sha = ' selected ';
else if(this.Obj.transformsets[index].hash=='MD5')
sel_hash_md5 = ' selected ';
else
sel_hash_null = ' selected ';
var show_version = WebUtil.getShowVersion();
var cpu_version = ((show_version.proc.indexOf('C4') !=-1) || (show_version.proc.indexOf('c4') != -1))?'C4':'';
var showAdvancedOptions = false;
var build_type = WebUtil.getBuildType(WebUtil.getSwitchModel());
if(build_type == "porfidio"){
if(WebUtil.isLicenseKeyInstalled(WebUtil.WLAN_BSEC))
showAdvancedOptions = true;
}
else if(show_version.model=='ARUBA620' || show_version.model=='ARUBA650' || show_version.model=='ARUBA651' || (cpu_version=='C4' || cpu_version=='c4')){
showAdvancedOptions = true;
}
if(showAdvancedOptions == true){
tableHTML+="<tr ><td class='labelcell'>Encryption</td>";
tableHTML+="<td><select name='enc'>";
tableHTML+="<option value='esp-des' "+seldes+" >DES</option>";
tableHTML+="<option value='esp-3des' "+sel3des+" >3DES</option>";
tableHTML+="<option value='esp-aes128' "+selaes128+" >AES128</option>";
tableHTML+="<option value='esp-aes128-gcm' "+selaes128_gcm+" >AES128-GCM</option>";
tableHTML+="<option value='esp-aes192' "+selaes192+">AES192</option>";
tableHTML+="<option value='esp-aes256'"+selaes256+">AES256</option>";
tableHTML+="<option value='esp-aes256-gcm'"+selaes256_gcm+">AES256-GCM</option>";
tableHTML+="<option value='esp-null'"+selesp_null+">ESP-NULL</option>";
tableHTML+="</select>";
tableHTML+="<tr ><td class='labelcell'>Hash Algorithm</td>";
tableHTML+="<td><select name='hash'>";
tableHTML+="<option value='esp-sha-hmac' "+sel_hash_sha+" >SHA</option>";
tableHTML+="<option value='esp-md5-hmac' "+sel_hash_md5+" >MD5</option>";
tableHTML+="<option value='esp-null-hmac' "+sel_hash_null+" >NULL</option>";
tableHTML+="</select>";
tableHTML+="</tr>";
} else {
tableHTML+="<tr ><td class='labelcell'>Encryption</td>";
tableHTML+="<td><select name='enc'>";
tableHTML+="<option value='esp-des' "+seldes+" >DES</option>";
tableHTML+="<option value='esp-3des' "+sel3des+" >3DES</option>";
tableHTML+="<option value='esp-aes128' "+selaes128+" >AES128</option>";
tableHTML+="<option value='esp-aes192' "+selaes192+">AES192</option>";
tableHTML+="<option value='esp-aes256'"+selaes256+">AES256</option>";
tableHTML+="<option value='esp-null'"+selesp_null+">ESP-NULL</option>";
tableHTML+="</select>";
tableHTML+="<tr ><td class='labelcell'>Hash Algorithm</td>";
tableHTML+="<td><select name='hash'>";
tableHTML+="<option value='esp-sha-hmac' "+sel_hash_sha+" >SHA</option>";
tableHTML+="<option value='esp-md5-hmac' "+sel_hash_md5+" >MD5</option>";
tableHTML+="</select>";
tableHTML+="</tr>";
}
tableHTML+="</tr>";
tableHTML+="</table>";
tableHTML+="<p> </p><div align='right'><input type='button' value=' Apply ' class='button' onClick='TransformSets.onAdd(0,1)'></div>";
var vm = WebUtil.show ('displayArea', true);
vm.innerHTML=tableHTML;
WebUtil.sortOptions(document.getElementsByName("enc")[0]);
WebUtil.sortOptions(document.getElementsByName("hash")[0]);
}
this.cancelEdit = function(index)
{
var vm=document.getElementById("TransformSet_"+index);
vm.firstChild.innerHTML='';
vm.style.display='none';
}
}
TransformSets= new TransformSets();
