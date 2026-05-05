function ftpUtility() {
this.showForm = function(divId) {
var vm = document.getElementById(divId);
var str = "";
str = "<div id='ftp-form'>";
str += "<form id='event-ftp-form' method='post' target='ftp_frame'";
str += " action='/screens/cmnutil/ncftp.html' style='display:none'>";
str += "<input type='hidden' name='method' />";
str += "<input type='hidden' name='args'/>";
str += "<input type='hidden' name='callback'/>";
str += "</form>";
str += "</div>";
str += "<iframe name='ftp_frame' style='display:none' src='/images/arubalogo.gif'></iframe>";
if(vm) {
vm.innerHTML = str;
} else {
return str;
}
}
this.submitForm = function(arg1, arg2, arg3) {
var f = document.getElementById("event-ftp-form");
f.elements["method"].value = arg1;
f.elements["args"].value   = arg2;
f.elements["callback"].value = arg3;
f.submit();
}
}
ftpUtility = new ftpUtility();
function ProgressBar()
{
this.htmltext=null;
this.rebootflag=0;
this.seconds=null;
this.timerid=null;
this.flag=null;
this.upgrade_status = 0;
this.upgrade_msg = "";
this.scpRegExp = "The authenticity of host (.*) can't be established";
this.finishLocalUpgrade = function(st, msg, wmsg)
{
this.upgrade_msg = msg;
this.upgrade_status = st;
this.progress_stop();
var vm=document.getElementById ('add');
vm.innerHTML="";
var vvm = document.getElementById("warning_div");
if(vvm && wmsg && wmsg.length > 0) {
vvm.innerHTML = "<font color='red' size='2'>"+wmsg+"</font>";
}
if (this.upgrade_status == 0)
{
this.upgrade_common_post();
}
else
{
this.htmltext="<table class='datatable' cellspacing=0 cellpadding=10 >" ;
this.htmltext+="<tr class='darkrow'><td><font color='Red' size='2'>" + this.upgrade_msg + "</font></td></tr></table>";
var vm=document.getElementById ('status');
vm.innerHTML=this.htmltext;
this.showImage(true, "view_image_partitions");
}
(document.getElementsByName('upgrade')[0]).disabled = false;
}
this.executeCopyCommand = function(command)
{
var xDoc = WebUtil.execXml ("/screens/cmnutil/execFPCliCommand.xml?"+command);
var color='blue';
var msg='';
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode)) {
msg="Error copying file: "+WebUtil.isError(dataNode);
color="Red";
} else {
msg="Operation completed successfully";
}
BootInformation.resultstatus(color,msg);
return;
}
this.showImage = function(mode, divId) {
if(mode != null) {
ImageMgmt.reinit();
}
if(divId != null) {
ImageMgmt.show(divId);
} else {
return ImageMgmt.show();
}
}
this.aboutHTML=function()
{
ArciNavList.setActive('AB');
this.htmltext="<h2 class='sectiontitle'> <em>"+WebUtil.switchKeyword+" > </em> About</h2>";
this.htmltext+= "<div>";
var controllerinfo = WebUtil.getShowVersion();
this.htmltext +="<table cellpadding='5' border='0'>";
this.htmltext +="<tr><td  style='width:130px;'>Name:</td><td class='main-content'>"+controllerinfo.name+"</td></tr>";
this.htmltext +="<tr><td>Model:</td><td class='main-content'>"+controllerinfo.model+"</td></tr>";
this.htmltext +="<tr><td>Version:</td><td class='main-content'>"+controllerinfo.version+"</td></tr>";
this.htmltext +="<tr><td>Compiled:</td><td class='main-content'>"+controllerinfo.compiled+"</td></tr>";
this.htmltext +="<tr><td>WebSite:</td><td class='main-content'>";
this.htmltext +="<a style='outline:none' target='_blank' href='"+controllerinfo.website+"'>"+controllerinfo.website+"</a></td></tr>";
this.htmltext +="<tr><td>Legal:</td><td class='main-content'>"+controllerinfo.legal+"</td></tr><tr><td colspan='2' height='15px'></td></tr>";
this.htmltext +="<tr><td colspan='2'>This device complies with Part 15 of the FCC Rules. Operation is subject to the following two conditions: </td></tr>";
this.htmltext +="<tr><td colspan='2'>(1) This device may not cause harmful interference.</td></tr>";
this.htmltext +="<tr><td colspan='2' height='15px'>(2) This device must accept any interference received, including interference that may cause undesired operation.</td></tr><tr><td colspan='2' height='15px'></td></tr>";
for(var a in APInfo.apinfo) {
var ap = APInfo.getAPCfg( APInfo.apinfo[a].ap_user_name );
if (ap && ap.ap_fcc_id != ""){
this.htmltext +="<tr><td>"+ ap.ap_fcc_model + "&nbsp;FCC ID: </td><td class='main-content'>" + ap.ap_fcc_id +"</td></tr>";
}
}
this.htmltext+="</table></div>";
var vm = WebUtil.show ('displayArea', true);
vm.innerHTML=this.htmltext;
}
this.getHeaderHTML=function()
{
ArciNavList.setActive('IM');
this.htmltext="<h2 class='sectiontitle'> <em>"+WebUtil.switchKeyword+" > </em> Image Management</h2>";
this.htmltext+= ConfigSwitchHeader.getLocalImageMgmtHeaderHTML("upgrade");
this.htmltext+= "<div id='tabcontentscontainer'>";
this.htmltext+="<DIV class='genericcontainer' >";
this.htmltext+="<table class='datatable' cellspacing=0 cellpadding=10 > " ;
this.htmltext+="<tr  align='left'>  <td class=labelcell> Upgrade using </td> <td><input type = radio class=radiocheckbox index='1' name='tftpselect' value='en' checked onclick='ProgressBar.tftpselected()'>TFTP   <input type = radio class=radiocheckbox index='1' name='tftpselect' value='de' onclick='ProgressBar.ftpselected()'>FTP&nbsp;<input type='radio' class='radiocheckbox' index='1' name='tftpselect' onClick='ProgressBar.ftpselected()' />SCP"
var mod1 = WebUtil.getSwitchModel();
var dis  = "";
if(mod1 == "Aruba650" || mod1 == "Aruba651" || mod1 == "Aruba652" || mod1 == "Aruba653" || mod1 == "Aruba620") {
dis  = "disabled";
}
this.htmltext += "<input "+dis+" type = radio class=radiocheckbox index='1' name='tftpselect' value='de' onclick='ProgressBar.localfile()'>Local File";
if(WebUtil.isUSBCapable(mod1) )
this.htmltext += "<input type = radio class=radiocheckbox index='1' name='tftpselect' onclick='ProgressBar.usbFile()'>USB";
this.htmltext += "</td></tr> </table>" ;
this.htmltext+="<div id='ftpadd'></div>";
this.htmltext+="<div id='ipstuff'>";
this.htmltext+="<table class='datatable' cellspacing=0 cellpadding=10 >";
this.htmltext+=" <tr align='left'><td class=labelcell id='host_descript'>Host IP address </td> <td><input type=text name='ipaddress' size='20'>  </td></tr>" ;
this.htmltext+=" <tr  align='left'><td class=labelcell>Image File Name </td> <td><input type=text name='filename' size='20'>  </td></tr>" ;
this.htmltext+="</table></div>";
this.htmltext+="<table class='datatable' cellspacing=0 cellpadding=10 >";
this.htmltext+=" <tr align='left'><td class=labelcell>Partition to Upgrade </td> <td><input type = radio class=radiocheckbox index='1' name='partition' value='en' checked> Partition 0   <input type = radio class=radiocheckbox index='1' name='partition' value='de'> Partition 1 </td></tr>" ;
this.htmltext+="<tr  align='left'>  <td class=labelcell>Reboot "+WebUtil.switchKeyword+" After Upgrade </td> <td><input type = radio class=radiocheckbox index='1' name='reboot' value='en' onclick='ProgressBar.Rebootswitchyesclicked()'>Yes   <input type = radio class=radiocheckbox index='1' name='reboot' value='de' onclick='ProgressBar.Rebootswitchnoclicked()' checked>No </td></tr>" ;
this.htmltext+="<tr  align='left'> <td class=labelcell>Save Current Configuration Before Reboot </td> <td><input type = radio class=radiocheckbox index='1' name='configuration' value='en' checked disabled>Yes   <input type = radio class=radiocheckbox index='1' name='configuration' value='de' disabled>No </td></tr>" ;
this.htmltext+="<tr><td colspan='2'><p /><div id='view_image_partitions'></div>";
this.htmltext+="</div></td></tr>";
this.htmltext+="<tr><td colspan='2'><div align='right'> <input type='button' value='Upgrade' name='upgrade' class='button' onClick='ProgressBar.execUpgradeImagecommand()' ></div></td></tr>";
this.htmltext+="<tr><td colspan='2'><div id='add'> </div></td></tr>";
this.htmltext+="<tr><td colspan='2'><div id='warning_div'></div><div id='status'> </div></td></tr>";
this.htmltext+="</tbody></table></div></div>";
this.htmltext+="</div>";
var vm = WebUtil.show ('displayArea', true);
vm.innerHTML=this.htmltext;
this.showImage(true, "view_image_partitions");
WebUtil.stopWait();
this.getSelected();
}
this.getSelected = function() {
var vm = document.getElementsByName("tftpselect");
var vmdisp = document.getElementById("ftpadd");
if(vm[0].checked) {
vmdisp.innerHTML = ftpUtility.showForm();
} else {
vmdisp.innerHTML = "";
}
}
this.tftpselected=function()
{
var vm=document.getElementById ('ftpadd');
vm.innerHTML=ftpUtility.showForm()+"";
vm=document.getElementById ('ipstuff');
vm.style.display ="";
document.getElementById("host_descript").innerHTML="Host IP address";
}
this.ftpselected=function()
{
var tableHTML="<table class='datatable' cellspacing=0 cellpadding=10> <tr  align='left'> <td class=labelcell> </td> <td> User Name <input type ='text' name='user' size='22'></td> <td> Password <input type ='password' name='passwd' size='22'> </td> </tr></table>";
tableHTML+=ftpUtility.showForm();
var vm=document.getElementById ('ftpadd');
vm.innerHTML=tableHTML;
var vm = document.getElementsByName("tftpselect");
if(vm[2].checked)
document.getElementById("host_descript").innerHTML="Host IP address";
if(vm[1].checked)
document.getElementById("host_descript").innerHTML="Host Name/IP";
vm=document.getElementById ('ipstuff');
vm.style.display ="";
}
this.usbFile=function()
{
var tableHTML="<table class='datatable' cellspacing=0 cellpadding=10> <tr align='left'><td class=labelcell id='File'>Image File Name </td> <td><input type=text name='usbfile' size='20'>  </td> </tr><tr><td class=labelcell>USB Partition</td><td><input type=text name='usbpartition' size='20'> &nbsp; &nbsp; </td></tr>";
if((WebUtil.getBuildType(WebUtil.getSwitchModel()) == "grappa")||(WebUtil.getBuildType(WebUtil.getSwitchModel()) == "amarula"))
tableHTML += "<tr><td class=labelcell>USB Slot </td><td ><input type = 'radio' name = 'slotno'/>Slot 0<input type = 'radio' name = 'slotno'/>Slot 1</td></tr>";
tableHTML += "</table>";
tableHTML+=ftpUtility.showForm();
var vm=document.getElementById ('ftpadd');
vm.innerHTML=tableHTML;
vm=document.getElementById ('ipstuff');
vm.style.display ="none";
}
this.onResponseLoaded=function()
{
var vm=document.getElementsByName("dummy_frame")[0];
var node=vm.contentDocument.getElementsByTagName("status")[0];
if (node==null)
{
srexp = new RegExp("<status>(.*)</status>");
rrexp = new RegExp("<reason>(.*)</reason>");
var status = null;
textStr=vm.contentDocument.documentElement.innerText;
if (textStr && (status=textStr.match(srexp))!=null && status.length>0 && status[1].toLowerCase()=="error")
{
if ((reason=textStr.match(rrexp))!=null && reason.length>0)
{
msg = reason[1];
colour="Red";
BootInformation.resultstatus(colour,msg);
}
}
}
else if (node.textContent.toLowerCase()=="error")
{
msg = vm.contentDocument.getElementsByTagName("reason")[0].textContent;
colour="Red";
BootInformation.resultstatus(colour,msg);
}
ProgressBar.progress_stop();
if (ProgressBar.rebootflag==0) {
var vm=document.getElementById ('add');
vm.innerHTML="&nbsp;";
}
return;
}
this.localfile=function()
{
var path = window.location.protocol+"//"+window.location.host;
var tableHTML = "<div id='sc'> <form id='upload-form' method='post' enctype='multipart/form-data' action='/screens/wms/wms-os-upload.html' target='dummy_frame'>";
tableHTML += "<input type='hidden' name='fpartition'></input>";
tableHTML += "<table class='datatable' cellspacing=0 cellpadding=10> <tr  align='left'> <td class=labelcell> </td> <td> File Name <input type='file' name='.osimage_handle' size='22'></input></td> </tr></table>";
tableHTML += "</form></div>";
tableHTML += "<div id=darea><iframe name='dummy_frame' style='display:none' src='"+path+"/images/arubalogo.gif'></iframe></div>";
var vm=document.getElementById ('ftpadd');
vm.innerHTML = tableHTML;
vm=document.getElementById ('ipstuff');
vm.style.display ="none";
}
this.Rebootswitchyesclicked=function()
{
(document.getElementsByName('configuration')[0]).disabled = false;
(document.getElementsByName('configuration')[1]).disabled = false;
}
this.Rebootswitchnoclicked=function()
{
(document.getElementsByName('configuration')[0]).disabled = true;
(document.getElementsByName('configuration')[1]).disabled = true;
}
this.preloadImageyesclicked=function()
{
(document.getElementsByName('reboot')[0]).disabled = true;
(document.getElementsByName('reboot')[1]).disabled = true;
this.Rebootswitchnoclicked();
}
this.preloadImagenoclicked=function()
{
(document.getElementsByName('reboot')[0]).disabled = false;
(document.getElementsByName('reboot')[1]).disabled = false;
if( (document.getElementsByName('reboot')[0]).checked ) {
this.Rebootswitchyesclicked();
} else {
this.Rebootswitchnoclicked();
}
}
this.execUpgradeImagecommand=function(isKnownHost)
{
this.globalCount = 0;
this.firstime = true;
msg="";
colour="Red";
BootInformation.resultstatus(colour,msg);
var vvm = document.getElementById("warning_div");
if(vvm) vvm.innerHTML = "";
var user= "zz";
var passwd="zz";
var flag=document.getElementsByName('tftpselect');
if(flag[0].checked==true)
{
this.flag="tftp";
}
else if (flag[1].checked == true || flag[2].checked)
{
this.flag= flag[1].checked ? "ftp" : "scp";
user="";
passwd="";
user=(document.getElementsByName('user')[0]).value;
if(user=="")
{
msg="Invalid User Name";
colour="Red";
BootInformation.resultstatus(colour,msg);
return;
}
passwd=(document.getElementsByName('passwd')[0]).value;
if(passwd=="")
{
msg="Invalid Password";
colour="Red";
BootInformation.resultstatus(colour,msg);
return;
} else if (passwd.match(/\,/) || passwd.match(/\\/)) {
msg="Password contains invalid character: comma or backslash";
colour="Red";
BootInformation.resultstatus(colour,msg);
return;
}
}
else  if (flag[3].checked == true)
{
this.flag = "local";
}
else
{
this.flag="usb";
}
if (this.flag =="ftp" ||this.flag =="tftp"||this.flag =="scp"  )
{
var ipaddress=(document.getElementsByName('ipaddress')[0]).value;
var ipvalidateflag=ProgressBar.validateIP(ipaddress);
var ipvalidateflag2=WebUtil.validateIP(ipaddress,"v6");
var DNSvalidateflag=ProgressBar.validateDNS(ipaddress);
if(ipvalidateflag=="FALSE" && ipvalidateflag2.length>0)
{
if(this.flag=="ftp" && DNSvalidateflag.length>0){
msg="Invalid Host Name/IP";
colour="Red";
BootInformation.resultstatus(colour,msg);
return;
}
if(this.flag=="scp" || this.flag=="tftp" ){
msg="Invalid IP Address";
colour="Red";
BootInformation.resultstatus(colour,msg);
return;
}
}
if(ipvalidateflag2.length==0 && ProgressBar.validateIPv6ll(ipaddress).length>0)
{
var msg="IPv6 link-local address is not supported";
colour="Red";
BootInformation.resultstatus(colour,msg);
return;
}
var filename=(document.getElementsByName('filename')[0]).value;
if(filename=="")
{
msg="Invalid File Name";
colour="Red";
BootInformation.resultstatus(colour,msg);
return;
}
}
if(this.flag=="usb")
{
var filename=(document.getElementsByName('usbfile')[0]).value;
if(filename=="")
{
msg="Invalid File Name";
colour="Red";
BootInformation.resultstatus(colour,msg);
return;
}
var usbPartition = document.getElementsByName('usbpartition')[0].value;
var usbSlot = 0;
if(((WebUtil.getBuildType(WebUtil.getSwitchModel()) == "grappa")||(WebUtil.getBuildType(WebUtil.getSwitchModel()) == "amarula")) && document.getElementsByName('slotno')[1].checked)
usbSlot = 1;
}
var partition=document.getElementsByName('partition')[0];
if (partition.checked==true)
partition="PARTITION0";
else
partition="PARTITION1";
if(this.flag!='local') {
if(this.flag!='usb')
{
var command = this.flag + "," + ipaddress + "," + user + "," + passwd +  "," + filename + "," + partition + (!isKnownHost?",unknown_host":",known_host");
var callback = (this.flag == "ftp") ? "FileManagement.notifyFtpResult" : "FileManagement.notifyImScpResult";
(document.getElementsByName('upgrade')[0]).disabled = true;
ftpUtility.submitForm("im"+this.flag, command, callback);
}
else
{
var usbfile=document.getElementsByName("usbfile")[0].value;
var command = this.flag+","+"rhost ,user,password ,"+ usbfile +"," + partition+",host"+ "," + usbSlot+"," + usbPartition;
var callback = "FileManagement.notifyFtpResult" ;
(document.getElementsByName('upgrade')[0]).disabled = true;
ftpUtility.submitForm("im"+this.flag, command, callback);
}
}
else
{
var path = window.location.protocol+"//"+window.location.host;
var vm = document.getElementById("darea");
if (vm) {
vm.innerHTML="<iframe name='dummy_frame' style='display:none;' src='"+path+"/images/arubalogo.gif' onload='ProgressBar.onResponseLoaded()'></iframe>";
}
var f = document.getElementById("upload-form");
var fpart=document.getElementsByName('partition')[0];
if (f.elements[".osimage_handle"].value == null
|| f.elements[".osimage_handle"].value == "")
{
msg="Please select a file to upload";
colour="Red";
BootInformation.resultstatus(colour,msg);
(document.getElementsByName('upgrade')[0]).disabled = false;
return;
}
f.elements["fpartition"].value = fpart.checked ? 0 : 1;
(document.getElementsByName('upgrade')[0]).disabled = true;
f.submit();
this.htmltext="Upgrading the Image";
this.htmltext+="<table><tr><td>";
this.htmltext+="<div style='display:inline-block;font-size:8pt;padding:4px;border:solid black 2px'>";
for(n=1;n<=55;n++)
this.htmltext+="<div id='progress"+n+"' style ='display:inline;'>&nbsp;&nbsp;&nbsp;&nbsp;</div>";
this.htmltext+="</div>";
this.htmltext+="</td></tr></table>";
var vm=document.getElementById ('add');
vm.innerHTML=this.htmltext;
ProgressBar.progress_update();
}
if (this.flag != "local")
{
this.htmltext="Upgrading the Image";
this.htmltext+="<table><tr><td>";
this.htmltext+="<div style='display:inline-block;font-size:8pt;padding:4px;border:solid black 2px'>";
for(n=1;n<=55;n++)
this.htmltext+="<div id='progress"+n+"' style ='display:inline;'>&nbsp;&nbsp;&nbsp;&nbsp;</div>";
this.htmltext+="</div>";
this.htmltext+="</td></tr></table>";
var vm=document.getElementById ('add');
vm.innerHTML=this.htmltext;
ProgressBar.progress_update();
}
}
this.progressEnd = 55;
this.progressColor = 'blue';
this.progressInterval = 50;
this.progressAt = this.progressEnd;
this.progressTimer="";
this.LocalUpgradeTimeSpan = -1;
this.progress_clear=function()
{
for (var i = 1; i <= this.progressEnd; i++)
{
var elem="progress"+i;
var el=document.getElementById(elem);
if(el!=null)
el.style.backgroundColor = 'transparent';
}
this.progressAt = 0;
}
this.upgrade_common_post = function()
{
this.progress_stop();
var xDoc = WebUtil.execXml ("/screens/cmnutil/showBootWeb.xml");
dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode))
{
msg=WebUtil.isError(dataNode);
colour="Red";
this.resultstatus(colour,msg);
return;
}
var partition=dataNode.childNodes[0];
var bootpartition=partition.firstChild.nodeValue;
var filevar=dataNode.childNodes[1];
var fileval=filevar.firstChild.nodeValue;
var index=fileval.lastIndexOf('/');
this.configfile=fileval.substring(index+1);
var index=this.configfile.indexOf('\n');
if (index!=-1)
this.configfile=this.configfile.substring(0,index);
if (xDoc != null)
var dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode))
{
msg="Error in default boot partition";
colour="Red";
this.resultstatus(colour,msg);
return;
}
this.rebootflag=0;
this.rebootTimer=null;
this.timerid=null;
SwitchReboot.seconds=10;
this.htmltext=" ";
var reboot=document.getElementsByName('reboot')[0];
if (reboot.checked==true)
{
var configuration=document.getElementsByName('configuration')[0];
if (configuration.checked==true)
{
javascript:void(ArciHelper.commitChanges(ProgressBar.saveConfigurationSuccess));
}else{
ProgressBar.saveConfigurationSuccess("noresponse");
}
}
else
{
var msg="Image Upgraded Successfully";
var colour="Blue";
BootInformation.resultstatus(colour,msg);
this.showImage(true, "view_image_partitions");
}
}
this.saveConfigurationSuccess = function(res) {
if(res!="noresponse"){
ArciHelper.commitChangeResp(res);
}
this.htmltext=" ";
this.htmltext="<table class='datatable' cellspacing=0 cellpadding=10 >" ;
this.htmltext+="<tr class='darkrow'><td><center>Rebooting the "+WebUtil.switchKeyword+" in  <input type='text' name='rebootseconds' size='1' value='10' disabled> seconds</center></td></tr>";
this.htmltext+="<tr class='lightrow'><td><center><input type ='button' name='cancel' value='Cancel Reboot' class='button' onClick='ProgressBar.rebootCancel()'></center></td></tr>";
this.htmltext+="</table>";
var vm=document.getElementById ('add');
vm.innerHTML=this.htmltext;
this.rebootflag = 1;
this.timerid=setInterval('SwitchReboot.rebootsec()',1000);
SwitchReboot.rebootTimer=setInterval('SwitchReboot.reboot()',10000);
}
this.copy_progress_update = function() {
var xDoc = WebUtil.execXml("/screens/cmnutil/copyImageflag.xml?action="+this.flag);
var dataNode = (xDoc) ? WebUtil.getResult(xDoc) : null;
var error = "";
var isDone = 0;
error = WebUtil.isError(dataNode);
if(error) {
alert(error);
return isDone;
}
if(dataNode != null &&
dataNode.firstChild.nodeValue.match(new RegExp(/progressCopyID:(.*)/))) {
isDone = parseInt(RegExp.$1);
}
return isDone;
}
this.progress_update=function()
{
if(this.progressAt==55 && this.flag != "local" && !this.firstime)
{
var copyStatus;
if(this.flag == "scp" || this.flag == "ftp" || this.flag == "tftp"){
copyStatus = this.copy_progress_update();
if (copyStatus == 0)
return;
}
else
copyStatus = 0;
if(copyStatus == 0) {
var xDoc = WebUtil.execXml ("/screens/cmnutil/upgradeImageflag.xml");
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode))
{
var msg="Error in Upgrade Image";
var colour="Red";
BootInformation.resultstatus(colour,msg);
WebUtil.isError(dataNode);
return;
}
var flagvar=dataNode.hasChildNodes() ? dataNode.childNodes[0] : null;
var flagval=flagvar != null ? flagvar.nodeValue : "";
if(flagval=="progressTaskID:0")
{
var xDoc = WebUtil.execXml ("/screens/cmnutil/upgradeImageWebReadfile.xml");
var dataNode = (xDoc) ? WebUtil.getResult(xDoc) : null;
var e = null;
if((e=WebUtil.isError(dataNode))) {
BootInformation.resultstatus("red", WebUtil.isError(dataNode));
document.getElementsByName("upgrade")[0].disabled = false;
var vm = document.getElementById("add");
vm.innerHTML = "&nbsp;";
return;
} else
this.upgrade_common_post();
(document.getElementsByName('upgrade')[0]).disabled = false;
var reboot=document.getElementsByName('reboot')[0];
if (reboot.checked==false)
{
var vm=document.getElementById ('add');
vm.innerHTML="";
}
}
}
} else {
if(this.progressAt == 55 && this.flag == "local") {
if( this.LocalUpgradeTimeSpan == -1){
this.LocalUpgradeTimeSpan = new Date().getTime();
} else {
if( ( ( (new Date().getTime()) - this.LocalUpgradeTimeSpan ) / 1000 ) >= 1200 ){
this.LocalUpgradeTimeSpan = -1;
this.finishLocalUpgrade(5,"Connection was reset.");
}
}
var xmlHttp = JsxwXmlRpc.createXMLHttpRequest ();
try {
xmlHttp.open("HEAD", "screens/switch/switch_action.html", false);
xmlHttp.send(null);
} catch(e) {
this.finishLocalUpgrade(5, "Transfer Time Out");
}
var frameError=this.checkResponseFrameError();
if (frameError) {
this.finishLocalUpgrade(5, frameError);
}
}
}
this.progressAt++;
this.globalCount++;
if(this.globalCount > 90){
this.globalCount=401;
this.firstime = false;
}
if (this.progressAt > this.progressEnd)
this.progress_clear();
else {
var el=document.getElementById('progress'+this.progressAt);
if(el==null) return;
el.style.backgroundColor = this.progressColor;
}
this.progressTimer = setTimeout('ProgressBar.progress_update()',this.progressInterval);
}
this.checkResponseFrameError=function()
{
var vm=document.getElementsByName("dummy_frame")[0];
var oDoc = vm.contentWindow || vm.contentDocument;
try {
if (oDoc.document) {
var xDoc = oDoc.document;
if (xDoc != null) {
var emsg = WebUtil.isError (xDoc);
if (emsg!=null) {
return emsg;
}
}
}
}
catch (e)
{
return "Connection was reset.";
}
return null;
}
this.progress_stop=function()
{
clearTimeout(this.progressTimer);
ProgressBar.progress_clear();
}
this.rebootCancel=function()
{
clearInterval(this.timerid);
clearInterval(SwitchReboot.rebootTimer);
this.htmltext=" ";
var vm=document.getElementById ('add');
vm.innerHTML=this.htmltext;
this.getHeaderHTML();
var msg="Image Upgraded Successfully, "+WebUtil.switchKeyword+" Reboot Canceled";
colour="Blue";
BootInformation.resultstatus(colour,msg);
}
this.reboot=function()
{
clearInterval(this.timerid);
clearInterval(this.rebootTimer);
var vm=document.getElementById ('add');
vm.innerHTML="";
var msg=WebUtil.switchKeyword+" is Rebooting";
colour="Blue";
BootInformation.resultstatus(colour,msg);
WebUtil.execXmlNoCheck ("/screens/cmnutil/upgradeImageReboot.xml");
}
this.rebootsec=function()
{
SwitchReboot.seconds=SwitchReboot.seconds-1;
var seconds=document.getElementsByName('rebootseconds')[0];
seconds.value=SwitchReboot.seconds;
if(SwitchReboot.seconds==1)
clearInterval(this.timerid);
}
this.validateIPv6ll=function(ipv6lladd1)
{
var baseStr = ipv6lladd1.substring(0, 4)
var reg = /^fe[8-9a-bA-B][0-9a-bA-B]$/;
if(reg.test(baseStr) == false) {
var clrs="red"
var flag="";
}
else
var flag="valid IPv6 link local address";
return flag;
}
this.validateIP = function (IP)
{
var arrayIP = new Array;
var flag = "FALSE";
var counter = 0;
arrayIP = IP.split(".");
if(arrayIP.length == 4)
{
for(temp = 0; temp <= 3; temp++)
{
if((parseInt(arrayIP[temp], 10) > -1) && (parseInt(arrayIP[temp], 10) < 256))
{
counter++;
}
}
if(counter == 4)
{
flag = "TRUE";
}
}
return flag;
}
this.validateDNS=function(DNS)
{
var Hostreg = /^([a-z0-9][a-z0-9-]*\.)+[a-z]{2,}$/;
var flag = "";
if (Hostreg.test(DNS) == false) {
flag="invalid DNS server";
}
return flag;
}
this.cancel=function()
{
var vm = WebUtil.show ('displayArea', true);
vm.innerHTML=" ";
}
}
ProgressBar=new ProgressBar();
function FileManagement()
{
this.rSession = new refreshSession('FileManagement.rSession');
this.rSession.init(true);
this.backupdone=false;
this.is_action_allowed = false;
this.htmltext=null;
this.flashfile=null;
this.tftpip=null;
this.logsrcfile=null;
this.firstscreenselection=null;
this.logsrcfilefinal=null;
this.configfile="";
this.msgsuccess="Copy Operation Successful";
this.msgfail="Copy Operation Failed";
this.deletefile=function()
{
this.is_action_allowed = this.isActionAllowed();
ArciNavList.setActive('DF');
var xDoc = WebUtil.execXml ("/screens/cmnutil/showBootWeb.xml");
if (xDoc != null)
var dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode))
{
var msg="Error in showBoot Web";
colour="Red";
BootInformation.resultstatus(colour,msg);
return;
}
var filevar=dataNode.childNodes[1];
var fileval=filevar.firstChild.nodeValue;
this.configfile=fileval;
var index1=fileval.lastIndexOf('/');
var configfile=fileval.substring(index1+1);
index1=0;
index1=configfile.lastIndexOf('\n');
if(index1>0)
var configfile=configfile.substring(0,index1);
var xDoc = WebUtil.execXml ("/screens/cmnutil/showlsOutput.xml");
if (xDoc != null)
var dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode))
{
var msg="Error in showlsOutput in flash";
colour="Red";
BootInformation.resultstatus(colour,msg);
return;
}
var filelistvar=dataNode.getElementsByTagName("config");
if(!filelistvar || !filelistvar[0]) {
var msg="Error in showlsOutput in flash";
colour="Red";
BootInformation.resultstatus(colour,msg);
return;
}
var filelistval= WebUtil.nodeToString(filelistvar[0]);
var filelist=filelistval.split('\n');
var filelistvar=dataNode.getElementsByTagName("upload");
if(!filelistvar || !filelistvar[0]) {
var msg="Error in showlsOutput in flash";
colour="Red";
BootInformation.resultstatus(colour,msg);
return;
}
var filelistval= WebUtil.nodeToString(filelistvar[0]);
var filelist1=filelistval.split('\n');
this.htmltext="<h2 class='sectiontitle'> <em> File > </em> Delete Files</h2>";
this.htmltext+=" <div class='genericcontainer'> <div class='containerheader' align='left'><h3>File List</h3></div>";
this.htmltext+="<table class='datatable' cellspacing=0 cellpadding=10 >" ;
this.htmltext+="<tr align='left'>";
this.htmltext+= " <td ><input class='radiocheckbox' type='radio' name='fs' id='fselcon' checked>Config Folder</td>";
this.htmltext+= " <td ><select name= 'fileflashselection' size ='5'>";
for(var i=0; i<filelist.length-1 ; i++)
{
if(configfile!=filelist[i])
this.htmltext+="<option value='"+ filelist[i] + "'>" + filelist[i] + " </option>";
}
this.htmltext+="</td></tr><tr align='left'>";
this.htmltext+= " <td ><input class='radiocheckbox' type='radio' name='fs' id='fselupl'>Upload Folder</td>";
this.htmltext+= " <td ><select name= 'fileflashselectionu' size ='5'>";
for(var i=0; i<filelist1.length-1 ; i++)
{
this.htmltext+="<option value='"+ filelist1[i] + "'>" + filelist1[i] + " </option>";
}
this.htmltext+="</td></tr></table></div> <p> </p> <p> </p> ";
this.htmltext+=" <input type='button' value='Delete' name='filefinish' class='button' onClick='FileManagement.deletefilescreen()'> <p>" ;
this.htmltext+="<div id='status'> </div> ";
var vm = WebUtil.show ('displayArea', true);
vm.innerHTML=this.htmltext;
WebUtil.sortOptions(document.getElementsByName("fileflashselection")[0]);
WebUtil.sortOptions(document.getElementsByName("fileflashselectionu")[0]);
WebUtil.stopWait();
}
this.deletefilescreen=function()
{
if(!this.is_action_allowed) {
var div = WebUtil.nonConfigShow("status", true);
div.innerHTML = "<font color='red'>You do not have the permission to execute this command.</font>";
WebUtil.nonConfigShow("status", true);
return;
}
var folder= "config";
var flashfolder=document.getElementsByName('fs');
if(flashfolder[0].checked) {
this.flashfile=(document.getElementsByName('fileflashselection')[0]).value;
}
else {
this.flashfile=(document.getElementsByName('fileflashselectionu')[0]).value;
folder= "upload";
}
if(this.flashfile=="")
{
var msg="Select the file to be deleted";
colour="Red";
BootInformation.resultstatus(colour,msg);
return;
}
else
{
var answer;
if(this.flashfile == "dashboard") {
answer = confirm ("Are you sure you want to delete the files under "+folder+"/"+this.flashfile+"?")
} else {
answer = confirm ("Are you sure you want to delete the file "+folder+"/"+this.flashfile+"?")
}
if (answer)
{
var xDoc = WebUtil.execXml ("/screens/cmnutil/removeFileWeb.xml?"+ this.flashfile+","+folder);
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode))
{
var msg=WebUtil.isError(dataNode);
colour="Red";
BootInformation.resultstatus(colour,msg);
return;
}
else
{
if(flashfolder[0].checked)
var exaddress=(document.getElementsByName('fileflashselection')[0]);
else
var exaddress=(document.getElementsByName('fileflashselectionu')[0]);
var elements = new Array();
for(var i=0;i<exaddress.options.length;i++)
{
if(!exaddress.options[i].selected || this.flashfile == "dashboard")
{
elements[elements.length] = exaddress.options[i].value;
}
}
exaddress.options.length =0;
for(var j=0;j<elements.length;j++)
{
exaddress.options[exaddress.options.length] = new Option(elements[j],elements[j]);
}
var msg="Operation executed successfully";
colour="Blue";
BootInformation.resultstatus(colour,msg);
}
}
}
}
this.regulatoryfiles=function()
{
this.is_action_allowed = this.isActionAllowed();
ArciNavList.setActive('RF');
var xDoc = WebUtil.execXml ("/screens/cmnutil/showBootWeb.xml");
var dataNode = null;
if (xDoc != null)
var dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode)) {
var msg="Error in showBoot Web";
colour="Red";
BootInformation.resultstatus(colour,msg);
return;
}
var filevar=dataNode.childNodes[1];
var fileval=filevar.firstChild.nodeValue;
this.configfile=fileval;
var index1=fileval.lastIndexOf('/');
var configfile=fileval.substring(index1+1);
index1=0;
index1=configfile.lastIndexOf('\n');
if(index1>0)
var configfile=configfile.substring(0,index1);
var xDoc = WebUtil.execXml ("/screens/cmnutil/showlsOutput.xml");
if (xDoc != null)
var dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode)) {
var msg="Error in showlsOutput in flash";
colour="Red";
BootInformation.resultstatus(colour,msg);
return;
}
var filelistvar=dataNode.getElementsByTagName("config");
if(!filelistvar || !filelistvar[0]) {
var msg="Error in showlsOutput in flash";
colour="Red";
BootInformation.resultstatus(colour,msg);
return;
}
var filelistval= WebUtil.nodeToString(filelistvar[0]);
var filelist=filelistval.split('\n');
this.htmltext="<h2 class='sectiontitle'> <em> File > </em> Regulatory Files</h2>";
this.htmltext+=" <div class='genericcontainer'> <div class='containerheader' align='left'><h3>File List</h3></div></br>";
this.htmltext+="<table class='datatable' cellspacing=0 cellpadding=10 >" ;
this.htmltext+="<tr align='left'>";
this.htmltext+= " <td >Config Folder</td>";
this.htmltext+= " <td ><select name= 'fileflashselection' size ='5'>";
for(var i=0; i<filelist.length-1 ; i++) {
if(configfile!=filelist[i])
this.htmltext+="<option value='"+ filelist[i] + "'>" + filelist[i] + " </option>";
}
this.htmltext+="</select></br></br><input type='button' value='Activate' name='filefinish' class='button' onClick='FileManagement.regulatoryfilescreen()'>";
this.htmltext+=" <input type='button' value='Restore Default' name='filefinish' class='button' onClick='FileManagement.regulatoryfilescreen(\"default\")'>";
this.htmltext+="</td></tr></table></div>";
this.htmltext+="<div id='status'> </div> ";
var vm = WebUtil.show ('displayArea', true);
vm.innerHTML=this.htmltext;
WebUtil.sortOptions(document.getElementsByName("fileflashselection")[0]);
WebUtil.stopWait();
};
this.regulatoryfilescreen=function(type) {
if(!this.is_action_allowed) {
var div = WebUtil.nonConfigShow("status", true);
div.innerHTML = "<font color='red'>You do not have the permission to execute this command.</font>";
WebUtil.nonConfigShow("status", true);
return;
}
var folder= "config";
this.flashfile=(document.getElementsByName('fileflashselection')[0]).value;
if(this.flashfile=="" && type != "default") {
var msg="Select the file to be activated";
colour="Red";
BootInformation.resultstatus(colour,msg);
return;
} else {
var answer;
if(type == "default") {
answer = confirm ("Are you sure you want to Restore Default?");
} else {
answer = confirm ("Are you sure you want to activate the file "+folder+"/"+this.flashfile+"?");
}
if (answer) {
var command = "";
if(type == "default") {
command = "exit $ ap regulatory reset";
} else {
command = "exit $ ap regulatory activate \"" + this.flashfile + "\"";
}
var	xDoc = WebUtil.execXml (WebUtil.execCommandContextXml + "?" + command);
var dataNode = null;
if (xDoc != null) {
dataNode = WebUtil.getResult (xDoc);
}
if (WebUtil.isError (dataNode)) {
var msg=WebUtil.isError(dataNode);
colour="Red";
BootInformation.resultstatus(colour,msg);
return;
} else {
var msg="Operation executed successfully";
colour="Blue";
BootInformation.resultstatus(colour,msg);
}
}
}
};
this.getHeader = function(choice)
{
var choicefile="";
var choicecopy="";
var choicedelete="";
if(choice=="f")
choicefile=" class = active ";
else if(choice=="c")
choicecopy=" class=active "  ;
else
choicedelete=" class=active "  ;
tableHTML="<div id='tabscontainer'>";
tableHTML+="<ul id='tablist'>";
tableHTML+="<li><a href='javascript:void(FileManagement.getHeaderHTML(0))'" + choicefile +"  >Copy Files</a></li>";
tableHTML+="<li><a href='javascript:void(FileManagement.copylog())'" + choicecopy + ">Copy Logs</a></li>";
tableHTML+="<li><a href='javascript:void(FileManagement.deletefile())'" + choicedelete + ">Delete Files</a></li>";
tableHTML+="</ul>";
return tableHTML;
}
this.notifyFtpResult = function(xmlStr, action) {
var xDoc = JsxwXmlRpc.parseXML(xmlStr);
var dataNode = (xDoc) ? WebUtil.getResult(xDoc) : null;
var clr = "blue";
var msg = "";
var upgradeElement = document.getElementsByName('upgrade')[0];
if(document.getElementById('modaldiv') != null){
document.getElementsByTagName('body')[0].removeChild(document.getElementById('modaldiv'));
}
if(WebUtil.isError(dataNode)) {
msg = WebUtil.isError(dataNode);
clr = "red";
if(msg.match(ProgressBar.scpRegExp)) {
if(!confirm(msg + " Are you sure you want to continue?")) {
var disbutton = document.getElementsByName("upgrade")[0];
if(disbutton)
disbutton.disabled = false;
var ftpbtn = document.getElementsByName("ftpfinish")[0];
if(ftpbtn)
ftpbtn.disabled = false;
return;
} else {
setTimeout("FileManagement.ftpscreen(false, true)", 1500);
return;
}
} else {
ProgressBar.progress_stop();
var vm=document.getElementById ('add');
vm.innerHTML="&nbsp;";
BootInformation.resultstatus(clr,msg);
if(upgradeElement)
upgradeElement.disabled = false;
return;
}
} else {
if(action.length > 0 && action == "image") {
var xDoc = WebUtil.execXml ("/screens/cmnutil/upgradeImageWebReadfile.xml");
var dataNode = (xDoc) ? WebUtil.getResults(xDoc) : null;
var e = null, i=0, str="";
if(dataNode && dataNode.length > 1) {
e = WebUtil.isError(dataNode[0]);
if(e.match(/WARNING/)) {
var vvm = document.getElementById("warning_div");
if(vvm) {
vvm.innerHTML = "<font color='red' size='2'>"+e+"</font>";
}
}
if((e=WebUtil.isError(dataNode[1]))) {
BootInformation.resultstatus("red", WebUtil.isError(dataNode[1]));
if (e.match(/Warning:/))
ProgressBar.showImage(true, "view_image_partitions");
document.getElementsByName("upgrade")[0].disabled = false;
var vm = document.getElementById("add");
vm.innerHTML = "&nbsp;";
} else {
var vm = document.getElementById("add");
vm.innerHTML = "&nbsp;";
ProgressBar.upgrade_common_post();
}
} else {
if((e=WebUtil.isError(dataNode[0]))) {
BootInformation.resultstatus("red", WebUtil.isError(dataNode[0]));
if (e.match(/Warning:/))
ProgressBar.showImage(true, "view_image_partitions");
document.getElementsByName("upgrade")[0].disabled = false;
var vm = document.getElementById("add");
vm.innerHTML = "&nbsp;";
} else {
var vm = document.getElementById("add");
vm.innerHTML = "&nbsp;";
ProgressBar.upgrade_common_post();
}
}
upgradeElement.disabled = false;
} else {
clr = "blue";
msg = "Operation is done successfully.";
BootInformation.resultstatus(clr,msg);
return;
}
}
}
this.notifyImScpResult = function(xmlStr) {
var xDoc = JsxwXmlRpc.parseXML(xmlStr);
var dataNode = (xDoc) ? WebUtil.getResult(xDoc) : null;
var clr = "blue";
var msg = "";
ProgressBar.progress_stop();
if(WebUtil.isError(dataNode)) {
msg = WebUtil.isError(dataNode);
clr = "red";
document.getElementById("add").innerHTML = "";
if(msg.match(ProgressBar.scpRegExp)) {
if(!confirm(msg + " Are you sure you want to continue?")) {
(document.getElementsByName('upgrade')[0]).disabled = false;
return false;
} else {
setTimeout("ProgressBar.execUpgradeImagecommand(true)", 1500);
ProgressBar.upgrade_common_post();
ProgressBar.showImage(true, "view_image_partitions");
return;
}
} else {
var xDoc = WebUtil.execXml ("/screens/cmnutil/upgradeImageWebReadfile.xml");
var e = "", dataNode = (xDoc) ? WebUtil.getResult(xDoc) : null;
if(dataNode != null) {
e = WebUtil.isError(dataNode);
if(e && e.length > 0 && e.match(/WARNING/)) {
var vvm = document.getElementById("warning_div");
if(vvm) {
vvm.innerHTML = e;
}
}
}
ProgressBar.progress_stop();
var vm=document.getElementById ('add');
vm.innerHTML="&nbsp;";
BootInformation.resultstatus(clr,msg);
}
} else {
var xDoc = WebUtil.execXml ("/screens/cmnutil/upgradeImageWebReadfile.xml");
var dataNode = (xDoc) ? WebUtil.getResults(xDoc) : null;
var e = null, i=0, str="";
if(dataNode && dataNode.length > 1) {
e = WebUtil.isError(dataNode[0]);
if(e && e.match(/WARNING/)) {
var vvm = document.getElementById("warning_div");
if(vvm) {
vvm.innerHTML = "<font color='red' size='2'>"+e+"</font>";
}
}
if((e=WebUtil.isError(dataNode[1]))) {
BootInformation.resultstatus("red", WebUtil.isError(dataNode[1]));
if (e.match(/Warning:/))
ProgressBar.showImage(true, "view_image_partitions");
document.getElementsByName("upgrade")[0].disabled = false;
var vm = document.getElementById("add");
vm.innerHTML = "&nbsp;";
} else {
var vm = document.getElementById("add");
vm.innerHTML = "&nbsp;";
ProgressBar.upgrade_common_post();
}
} else {
if((e=WebUtil.isError(dataNode[0]))) {
BootInformation.resultstatus("red", WebUtil.isError(dataNode[0]));
if (e.match(/Warning:/))
ProgressBar.showImage(true, "view_image_partitions");
document.getElementsByName("upgrade")[0].disabled = false;
var vm = document.getElementById("add");
vm.innerHTML = "&nbsp;";
} else {
var vm = document.getElementById("add");
vm.innerHTML = "&nbsp;";
ProgressBar.upgrade_common_post();
}
}
}
(document.getElementsByName('upgrade')[0]).disabled = false;
}
this.copylog=function()
{
ArciNavList.setActive('CL');
this.htmltext="<h2 class='sectiontitle'> <em> File > </em>  Copy Logs</h2>";
this.htmltext+=" <div class='genericcontainer'> <div class='containerheader' align='left'><h3>Destination</h3></div>";
this.htmltext+="<table class='datatable' cellspacing=0 cellpadding=10 >";
this.htmltext+="<tr align='left'> <td class='labelcell' >   <input type = radio index='1' class='radiocheckbox' name='destlogselection' value='en' Checked onclick='FileManagement.copylogdestination()'> <b> TFTP Server </b> </td> <td> <div id='copylogtftp'> </div> </td></tr>" ;
this.htmltext+="<tr align='left'> <td class='labelcell'> <input type = radio class='radiocheckbox' index='1' name='destlogselection' value='en' onclick='FileManagement.copylogdestination()'> <b> FTP Server </b> </td> <td> <div id='copylogftp'> </div> </td></tr>";
this.htmltext+=" <tr align='left'> <td class='labelcell'> </td> <td> <div id='copylogftpuser'> </div>  </td></tr>" ;
this.htmltext+="<tr align='left'> <td class='labelcell'> <input type = radio class='radiocheckbox' index='1' name='destlogselection' value='en' onclick='FileManagement.copylogdestination()'> <b> Download Logs</b> </td> <td> <div id='downloadlogs'> </div> </td></tr>";
this.htmltext += "<tr><td class='labelcell'>Technical Support</td><td><input class='radiocheckbox' type='checkbox' name='do-tech' checked >Include technical support information</input></td></tr>";
this.htmltext+="</table></div>";
this.htmltext+="<div align='right'> <input type='button' value='Apply'  class='button' onClick='FileManagement.copylogsapply()'></div>";
this.htmltext+="<div id='status'> </div> <div id ='add'>";
var vm = WebUtil.show ('displayArea', true);
vm.innerHTML=this.htmltext;
WebUtil.stopWait();
this.copylogdestination();
}
this.copybackup = function()
{
if(!this.is_action_allowed) {
var div = WebUtil.nonConfigShow("status", true);
div.innerHTML = "<font color='red'>You do not have the permission to execute this command.</font>";
WebUtil.nonConfigShow("status", true);
this.backupdone = true;
return;
}
if (this.backupdone == false)
{
alert("Please run a backup prior to copying.");
return;
}
location.href="/screens/switch/switch_action.html?mode=copyfile&file=flashbackup.tar.gz";
}
this.flashbackup = function()
{
var s = "&nbsp;";
var div = WebUtil.nonConfigShow("status", true);
div.innerHTML = s;
div = WebUtil.nonConfigShow("status", false);
div.innerHTML = s;
WebUtil.nonConfigShow("status", true);
if(!this.is_action_allowed) {
div.innerHTML = "<font color='red'>You do not have the permission to execute this command.</font>";
WebUtil.nonConfigShow("status", true);
this.backupdone = true;
return;
}
var xDoc = WebUtil.execXml( WebUtil.execFPCliCommandXml + "?backup flash");
var dataNode =  WebUtil.getResult(xDoc);
if (dataNode != null)
{
if (WebUtil.isError (dataNode))
{
alert ("Error performing backup ..."+WebUtil.isError(dataNode));
return;
}
var s = "<font color='blue'>Backup saved successfully</font>";
var div = WebUtil.nonConfigShow("status", true);
div.innerHTML = s;
div = WebUtil.nonConfigShow("status", false);
WebUtil.nonConfigShow("status", true);
this.backupdone = true;
}
}
this.isActionAllowed = function() {
var allowed_roles = new Array("root","standard");
var stored_role = WmsPermissions.role;
for(var i=0; i<allowed_roles.length; i++) {
if(allowed_roles[i].match(stored_role))
return true;
}
return false;
}
this.backupflash=function()
{
this.is_action_allowed = this.isActionAllowed();
ArciNavList.setActive('FB');
this.htmltext="<h2 class='sectiontitle'> <em> File > </em>  Backup Flash</h2>";
this.htmltext += "<div align='center'><H3>This will back up the required contents of the flash to flashbackup.tar.gz</H3><br><H3>Once the backup is complete, it can be copied elsewhere for safe-keeping.</H3></div>";
this.htmltext += "<div>&nbsp;&nbsp;<br></div>"
this.htmltext+="<div align='center'> <input type='button' value='Create Backup'  class='button' onClick='FileManagement.flashbackup()'>&nbsp;&nbsp;&nbsp;";
this.htmltext+="<input type='button' value='Copy Backup'  class='button' onClick='FileManagement.copybackup()'></div>";
this.htmltext+="<div id='status'> </div> <div id ='add'>";
var vm = WebUtil.show ('displayArea', true);
vm.innerHTML=this.htmltext;
WebUtil.stopWait();
}
this.flashrestore = function()
{
var s = "&nbsp;";
var div = WebUtil.nonConfigShow("status", true);
div.innerHTML = s;
div = WebUtil.nonConfigShow("status", false);
div.innerHTML = s;
WebUtil.nonConfigShow("status", true);
if(!this.is_action_allowed) {
div.innerHTML = "<font color='red'>You do not have the permission to execute this command.</font>";
WebUtil.nonConfigShow("status", true);
return;
}
var xDoc = WebUtil.execXml( WebUtil.execFPCliCommandXml + "?restore flash");
var dataNode =  WebUtil.getResult(xDoc);
if (dataNode != null)
{
if (WebUtil.isError (dataNode))
{
alert ("Error restoring flash ..."+WebUtil.isError(dataNode));
return;
}
var s = "<font color='blue'>Flash restored succesfully. Please reboot for the new files to take effect.</font>";
var div = WebUtil.nonConfigShow("status", true);
div.innerHTML = s;
div = WebUtil.nonConfigShow("status", false);
WebUtil.nonConfigShow("status", true);
}
}
this.restoreflash=function()
{
this.is_action_allowed = this.isActionAllowed();
ArciNavList.setActive('FR');
this.htmltext="<h2 class='sectiontitle'> <em> File > </em>  Restore Flash</h2>";
this.htmltext += "<div align='center'><H3>This will restore the contents of flashbackup.tar.gz</H3><br><H3>A reboot will be required once this is completed.</H3></div>";
this.htmltext += "<div>&nbsp;&nbsp;<br></div>"
this.htmltext+="<div align='center'> <input type='button' value='Restore'  class='button' onClick='FileManagement.flashrestore()'></div>";
this.htmltext+="<div id='status'> </div> <div id ='add'>";
var vm = WebUtil.show ('displayArea', true);
vm.innerHTML=this.htmltext;
WebUtil.stopWait();
}
this.copylogdestination=function()
{
var destlogselection=document.getElementsByName('destlogselection')[0];
var destlogselection2=document.getElementsByName('destlogselection')[1];
if(destlogselection.checked==true)
{
this.htmltext="IP Address  <input type=text name='copylogtftpip' size='20'> &nbsp; &nbsp; File Name <input type=text name='copylogtftpfile' size='20'>";
var vm=document.getElementById ('copylogtftp');
vm.innerHTML=this.htmltext;
vm=document.getElementById ('copylogftp');
vm.innerHTML="";
vm=document.getElementById ('downloadlogs');
vm.innerHTML="";
vm=document.getElementById ('copylogftpuser');
vm.innerHTML="";
vm=document.getElementById ('copylogftpuser');
vm.innerHTML="";
}
else if (destlogselection2.checked == true)
{
this.htmltext="Host Name/IP  <input type=text name='copylogftpip' size='20'> &nbsp; &nbsp;Remote Directory  <input type=text name='copylogftpdir' size='20'> &nbsp; &nbsp;File Name <input type=text name='copylogftpfile' size='20'>";
var vm=document.getElementById ('copylogftp');
vm.innerHTML=this.htmltext;
this.htmltext="User Name <input type=text name='copylogftpusername' size='20'>" + " " + "&nbsp; &nbsp; Password &nbsp; &nbsp;&nbsp; &nbsp;&nbsp; &nbsp;&nbsp; <input type=password name='copylogftppasswd' size='20'> ";
this.htmltext+=ftpUtility.showForm();
vm=document.getElementById ('copylogftpuser');
vm.innerHTML=this.htmltext;
vm=document.getElementById ('copylogtftp');
vm.innerHTML="";
vm=document.getElementById ('downloadlogs');
vm.innerHTML="";
}
else
{
var vm=document.getElementById ('copylogftp');
vm.innerHTML="";
vm=document.getElementById ('copylogftpuser');
vm.innerHTML="";
vm=document.getElementById ('copylogtftp');
vm.innerHTML="";
vm=document.getElementById ('downloadlogs');
var s = "";
var path = window.location.protocol+"//"+window.location.host;
s += "<iframe name='dummy_frame' style='display:none;' src='"+path+"/images/arubalogo.gif' onload='FileManagement.onResponseLoaded()'></iframe>";
s += "<form id=\"copy-logs-form\" method=\"POST\"";
s += "action=\"/screens/cmnutil/log-download.tar\"";
s += " target='dummy_frame'";
s += " style=\"display: none\">";
s += "</input><input type=\"hidden\" name=\"operand\" value=\"\"></input>"
s += "</input><input type=\"hidden\" name=\"operand2\" value=\"get-logs\"></input>"
s += "</input><input type=\"hidden\" name=\"operand3\" value=\"\"></input>"
s += "</form>";
vm.innerHTML = s;
}
}
this.onResponseLoaded=function()
{
var msg = "";
var vm=document.getElementsByName("dummy_frame")[0];
var node=vm.contentDocument.getElementsByTagName("status")[0];
if (node==null)
{
srexp = new RegExp("<status>(.*)</status>");
rrexp = new RegExp("<reason>(.*)</reason>");
var status = null;
textStr=vm.contentDocument.documentElement.innerText;
if (textStr!=null && (status=textStr.match(srexp))!=null && status.length>0 && status[1].toLowerCase()=="error")
{
if ((reason=textStr.match(rrexp))!=null && reason.length>0)
{
msg = reason[1];
colour="Red";
BootInformation.resultstatus(colour,msg);
}
}
}
else if (node.textContent.toLowerCase()=="error")
{
msg = vm.contentDocument.getElementsByTagName("reason")[0].textContent;
colour="Red";
BootInformation.resultstatus(colour,msg);
}
ProgressBar.progress_stop();
var vm=document.getElementById ('add');
if (vm!=null)
vm.innerHTML="&nbsp;";
return;
}
this.tftplogs=function(ipadd,dstfile,msgsuc){
var xDoc = null;
WebUtil.getXml ("/screens/cmnutil/copyLogTftpServerWeb.xml?" + ipadd + "," + dstfile, function(xDoc){
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode))
{
var msg=WebUtil.isError(dataNode);
colour="Red";
BootInformation.resultstatus(colour,msg);
}
else
{
colour="Blue";
BootInformation.resultstatus(colour,msgsuc);
}
document.getElementsByTagName('body')[0].removeChild(document.getElementById('modaldiv'));
});
}
this.ftplogs = function(ftpcommand){
ftpUtility.submitForm("ftp", ftpcommand, "FileManagement.notifyFtpResult");
}
this.logsoverlay=function(){
var modaldiv = document.createElement('div');
var instyle = "position: absolute;left:0px;top:0px;width:100%;height:100%;text-align:center;z-index: 1000;";
modaldiv.setAttribute('style',instyle);
modaldiv.setAttribute('id','modaldiv');
document.getElementsByTagName('body')[0].appendChild(modaldiv);
}
this.copylogsapply=function()
{
if(this.isActionAllowed() == false){
errmsg = "No permission to execute opcode/program";
BootInformation.resultstatus("red", errmsg);
return;
}
var msg="Please wait while the controller copies the technical support log files...";
var copymsg = "Please wait while the controller copies log file to server...";
var msgsuc = "Operation is done successfully";
var colour="";
var vm=document.getElementById ('status');
var htmltext = "<img src='/images/busy.gif' border='0'>" ;
var dotech =(document.getElementsByName('do-tech')[0]).checked;
msg = dotech?msg:copymsg;
htmltext += "<font id='wait_msg_tag' color='"+colour+"' size ='2' > " + WebUtil.sgmlEntityEncode(msg)  +"</font>" ;
var destlogselection=document.getElementsByName('destlogselection')[0];
var destlogselection2 = document.getElementsByName('destlogselection')[1];
if(destlogselection.checked==true)
{
var ipadd=(document.getElementsByName('copylogtftpip')[0]).value;
var dstfile=(document.getElementsByName('copylogtftpfile')[0]).value;
var ipvalidateflag=ProgressBar.validateIP(ipadd);
var ipvalidateflag2=WebUtil.validateIP(ipadd,"v6");
if(ipvalidateflag=="FALSE" && ipvalidateflag2.length>0)
{
var msg="Invalid IP Address";
colour="Red";
BootInformation.resultstatus(colour,msg);
return;
}
if(ipvalidateflag2.length==0 && ProgressBar.validateIPv6ll(ipadd).length>0)
{
var msg="IPv6 link-local address is not supported";
colour="Red";
BootInformation.resultstatus(colour,msg);
return;
}
if(dstfile=="")
{
var msg="Invalid File Name";
colour="Red";
BootInformation.resultstatus(colour,msg);
return;
}
this.logsoverlay();
vm.innerHTML=htmltext;
if (dotech) {
WebUtil.getXml( WebUtil.execFPCliCommandXml + "?show tech-support", function(res) {
FileManagement.tftplogs(ipadd,dstfile,msgsuc);
});
} else {
FileManagement.tftplogs(ipadd,dstfile,msgsuc);
}
}
else if (destlogselection2.checked == true)
{
var ipadd=(document.getElementsByName('copylogftpip')[0]).value;
var directory=(document.getElementsByName('copylogftpdir')[0]).value;
var file=(document.getElementsByName('copylogftpfile')[0]).value;
var user=(document.getElementsByName('copylogftpusername')[0]).value;
var passwd=(document.getElementsByName('copylogftppasswd')[0]).value;
passwd=passwd.replace(/\\/g,"\\\\");
passwd=passwd.replace(/,/g,"\\,");
passwd=escape(passwd);
passwd=passwd.replace(/\+/g,"%2B");
var ipvalidateflag=ProgressBar.validateIP(ipadd);
var ipvalidateflag2=WebUtil.validateIP(ipadd,"v6");
var DNSvalidateflag=ProgressBar.validateDNS(ipadd);
if(ipvalidateflag=="FALSE" && ipvalidateflag2.length>0 && DNSvalidateflag.length > 0)
{
var msg="Invalid Host Name/IP";
colour="Red";
BootInformation.resultstatus(colour,msg);
return;
}
if(ipvalidateflag2.length==0 && ProgressBar.validateIPv6ll(ipadd).length>0)
{
var msg="IPv6 link-local address is not supported";
colour="Red";
BootInformation.resultstatus(colour,msg);
return;
}
if(file=="")
{
var msg="Invalid File Name";
colour="Red";
BootInformation.resultstatus(colour,msg);
return;
}
if(user=="")
{
var msg="Invalid User Name";
colour="Red";
BootInformation.resultstatus(colour,msg);
return;
}
if(passwd=="")
{
var msg="Invalid Password";
colour="Red";
BootInformation.resultstatus(colour,msg);
return;
}
var ftpcommand ="put,yes,logs," + ipadd + "," + user + ","  + passwd + "," + directory +",xyz," + file + ",ftp,known_host";
this.logsoverlay();
vm.innerHTML=htmltext;
if (dotech) {
WebUtil.getXml( WebUtil.execFPCliCommandXml + "?show tech-support", function(res) {
FileManagement.ftplogs(ftpcommand);
});
}else{
FileManagement.ftplogs(ftpcommand);
}
}
else
{
var f = document.getElementById("copy-logs-form");
if (dotech)
{
vm.innerHTML=htmltext;
var ping = setInterval(function(){WebUtil.getXml("/screens/wms/wms.cgi?opcode=heart-beat",function(){ console.log('pinging'); })}, 30000)
this.logsoverlay();
WebUtil.getXml(WebUtil.execFPCliCommandXml + "?" + "show tech-support-web-hook",function(xDoc){
document.getElementsByTagName('body')[0].removeChild(document.getElementById('modaldiv'));
clearInterval(ping);
var dataNode =  WebUtil.getResult(xDoc);
if (dataNode != null)
{
if (WebUtil.isError (dataNode))
{
alert ("Error running report ..."+WebUtil.isError(dataNode));
return;
}
}
f.elements["operand3"].value = "tech-support";
f.submit();
colour = "blue";
BootInformation.resultstatus(colour,msgsuc);
});
}
else
{
f.elements["operand3"].value = "";
f.submit();
}
}
}
this.copycrash=function()
{
ArciNavList.setActive('CC');
this.htmltext="<h2 class='sectiontitle'> <em> File > </em>  Copy Crash Files</h2>";
this.htmltext+=" <div class='genericcontainer'> <div class='containerheader' align='left'><h3>Destination</h3></div>";
this.htmltext+="<table class='datatable' cellspacing=0 cellpadding=10 >";
this.htmltext+="<tr align='left'> <td class='labelcell' >   <input type = radio index='1' class='radiocheckbox' name='destlogselection' value='en' Checked onclick='FileManagement.copycrashdestination()'> <b> TFTP Server </b> </td> <td> <div id='copycrashtftp'> </div> </td></tr>" ;
this.htmltext+="<tr align='left'> <td class='labelcell'> <input type = radio class='radiocheckbox' index='1' name='destlogselection' value='en' onclick='FileManagement.copycrashdestination()'> <b> FTP Server </b> </td> <td> <div id='copycrashftp'> </div> </td></tr>";
this.htmltext+=" <tr align='left'> <td class='labelcell'> </td> <td> <div id='copycrashftpuser'> </div>  </td></tr>" ;
this.htmltext+="<tr align='left'> <td class='labelcell'> <input type = radio class='radiocheckbox' index='1' name='destlogselection' value='en' onclick='FileManagement.copycrashdestination()'> <b> Download Dumps</b> </td> <td> <div id='downloadcrash'> </div> </td></tr>";
this.htmltext+="</table></div>";
this.htmltext+="<div align='right'> <input type='button' value='Apply'  class='button' onClick='FileManagement.copyCrashApply()'></div>";
this.htmltext+="<div id='status'> </div> <div id ='add'>";
var vm = WebUtil.show ('displayArea', true);
vm.innerHTML=this.htmltext;
WebUtil.stopWait();
this.copycrashdestination();
}
this.copycrashdestination=function()
{
var vm = document.getElementById("status");
vm.innerHTML = "";
var destlogselection=document.getElementsByName('destlogselection')[0];
var destlogselection2=document.getElementsByName('destlogselection')[1];
if(destlogselection.checked==true)
{
this.htmltext="IP Address  <input type=text name='copycrashtftpip' size='20'> &nbsp; &nbsp; File Name <input type=text name='copycrashtftpfile' size='20'>";
var vm=document.getElementById ('copycrashtftp');
vm.innerHTML=this.htmltext;
var vm=document.getElementById ('copycrashftp');
vm.innerHTML="";
var vm=document.getElementById ('copycrashftpuser');
vm.innerHTML="";
}
else if (destlogselection2.checked == true)
{
this.htmltext="IP Address  <input type=text name='copycrashftpip' size='20'> &nbsp; &nbsp;Remote Directory  <input type=text name='copycrashftpdir' size='20'> &nbsp; &nbsp;File Name <input type=text name='copycrashftpfile' size='20'>";
var vm=document.getElementById ('copycrashftp');
vm.innerHTML=this.htmltext;
this.htmltext="User Name <input type=text name='copycrashftpusername' size='20'>" + " " + "&nbsp; &nbsp; Password &nbsp; &nbsp;&nbsp; &nbsp;&nbsp; &nbsp;&nbsp; <input type=password name='copycrashftppasswd' size='20'> ";
this.htmltext+=ftpUtility.showForm();
var vm=document.getElementById ('copycrashftpuser');
vm.innerHTML=this.htmltext;
var vm=document.getElementById ('copycrashtftp');
vm.innerHTML="";
}
else
{
var vm=document.getElementById ('copycrashftp');
vm.innerHTML="";
vm=document.getElementById ('copycrashftpuser');
vm.innerHTML="";
vm=document.getElementById ('copycrashtftp');
vm.innerHTML="";
vm=document.getElementById ('downloadcrash');
var s = "";
s += "<form id=\"copy-crash-form\" method=\"POST\"";
s += "action=\"/screens/cmnutil/crash.tar\"";
s += "style=\"display: none\">";
s += "</input><input type=\"hidden\" name=\"operand\" value=\"\"></input>"
s += "</input><input type=\"hidden\" name=\"operand2\" value=\"get-crash\"></input>"
s += "</input><input type=\"hidden\" name=\"operand3\" value=\"\"></input>"
s += "</form>";
vm.innerHTML = s;
}
}
this.copyCrashApply=function()
{
if(this.isActionAllowed() == false){
errmsg = "No permission to execute opcode/program";
BootInformation.resultstatus("red", errmsg);
return ;
}
var msg="Please wait while the controller download the dumps files...",
copymsg = "Please wait while the controller copies crash file to server...",
msgsuc = "Operation is done successfully",
colour="",
vm=document.getElementById ('status'),
htmltext = "<img src='/images/busy.gif' border='0'>",
downDumps =(document.getElementsByName('destlogselection')[2]).checked;
msg = downDumps?msg:copymsg,
destlogselection=document.getElementsByName('destlogselection')[0],
destlogselection2=document.getElementsByName('destlogselection')[1],
htmltext += "<font id='wait_msg_tag' color='"+colour+"' size ='2' > " + WebUtil.sgmlEntityEncode(msg)  +"</font>" ;
if(destlogselection.checked==true)
{
var ipadd=(document.getElementsByName('copycrashtftpip')[0]).value,
dstfile=(document.getElementsByName('copycrashtftpfile')[0]).value,
ipvalidateflag=ProgressBar.validateIP(ipadd),
ipvalidateflag2=WebUtil.validateIP(ipadd,"v6");
if(ipvalidateflag=="FALSE" && ipvalidateflag2.length>0)
{
var msg="Invalid IP Address";
colour="Red";
BootInformation.resultstatus(colour,msg);
return;
}
if(ipvalidateflag2.length==0 && ProgressBar.validateIPv6ll(ipadd).length>0)
{
var msg="IPv6 link-local address is not supported";
colour="Red";
BootInformation.resultstatus(colour,msg);
return;
}
if(dstfile=="")
{
var msg="Invalid File Name";
colour="Red";
BootInformation.resultstatus(colour,msg);
return;
}
this.logsoverlay();
vm.innerHTML=htmltext;
var xDoc = WebUtil.execXml ("/screens/cmnutil/copyCrashTftpServerWeb.xml?" + ipadd + "," + dstfile );
var dataNode = null;
if (xDoc != null){
dataNode = WebUtil.getResult (xDoc);
}
if (WebUtil.isError (dataNode))
{
var msg="Error copying  crash files";
colour="Red";
BootInformation.resultstatus(colour,msg);
}
else
{
colour="Blue";
BootInformation.resultstatus(colour,this.msgsuccess);
}
document.getElementsByTagName('body')[0].removeChild(document.getElementById('modaldiv'));
}
else if (destlogselection2.checked == true)
{
var ipadd=(document.getElementsByName('copycrashftpip')[0]).value,
directory=(document.getElementsByName('copycrashftpdir')[0]).value,
file=(document.getElementsByName('copycrashftpfile')[0]).value,
user=(document.getElementsByName('copycrashftpusername')[0]).value,
passwd=(document.getElementsByName('copycrashftppasswd')[0]).value;
passwd=passwd.replace(/\\/g,"\\\\");
passwd=passwd.replace(/,/g,"\\,");
passwd=escape(passwd);
passwd=passwd.replace(/\+/g,"%2B");
var ipvalidateflag=ProgressBar.validateIP(ipadd);
var ipvalidateflag2=WebUtil.validateIP(ipadd,"v6");
if(ipvalidateflag=="FALSE" && ipvalidateflag2.length>0)
{
var msg="Invalid IP Address";
colour="Red";
BootInformation.resultstatus(colour,msg);
return;
}
if(ipvalidateflag2.length==0 && ProgressBar.validateIPv6ll(ipadd).length>0)
{
var msg="IPv6 link-local address is not supported";
colour="Red";
BootInformation.resultstatus(colour,msg);
return;
}
if(directory=="")
{
var msg="Invalid Remote Directory Name";
colour="Red";
BootInformation.resultstatus(colour,msg);
return;
}
if(file=="")
{
var msg="Invalid File Name";
colour="Red";
BootInformation.resultstatus(colour,msg);
return;
}
if(user=="")
{
var msg="Invalid User Name";
colour="Red";
BootInformation.resultstatus(colour,msg);
return;
}
if(passwd=="")
{
var msg="Invalid Password";
colour="Red";
BootInformation.resultstatus(colour,msg);
return;
}
this.logsoverlay();
vm.innerHTML=htmltext;
var ftpcommand ="put,yes,crash," + ipadd + "," + user + ","  + passwd + "," + directory +",xyz," + file + ",ftp,known_host";
FileManagement.ftplogs(ftpcommand);
}
else
{
var f = document.getElementById("copy-crash-form");
f.submit();
}
}
this.getHeaderHTML=function(index, fname)
{
ArciNavList.setActive('FM');
this.htmltext="<h2 class='sectiontitle'> <em> File > </em> Copy Files</h2>";
this.htmltext+="<div class='genericcontainer'> <div class='containerheader' align='left'><h3>Source Selection</h3></div>";
this.htmltext+="<table class='datatable'  cellspacing=0 cellpadding=10 >" ;
this.htmltext+="<tr align='left'> <td class='labelcell'>   <input type = radio class='radiocheckbox' index='1' name='selection' value='en' checked onclick='FileManagement.next(\"" + JsspCore.sgmlEntityEncode(fname) + "\");'> <b>Flash File System</b></td><td> <div id='sourceflash'> </div></td><td><div id='md5sum_disp'></div></td></tr>" ;
this.htmltext+="<tr align='left'> <td class='labelcell' > <input type = radio class='radiocheckbox' index='1' name='selection' value='en' onclick='FileManagement.next()'> <b>TFTP Server</b> </td><td><div id='sourcetftp'> </div></td></tr>" ;
this.htmltext+="<tr align='left'> <td class='labelcell'> <input type = radio class='radiocheckbox' index='1' name='selection' value='en' onclick='FileManagement.next()' > <b>Running Configuration </b>  </td><td> </td></tr>" ;
this.htmltext+="<tr align='left'> <td class='labelcell'> <input type = radio class='radiocheckbox' index='1' name='selection' value='en' onclick='FileManagement.next()'> <b>Startup Configuration</b> </td> <td> </td></tr>" ;
this.htmltext+="<tr align='left'> <td class='labelcell'> <input type = radio class='radiocheckbox' index='1' name='selection' value='en' onclick='FileManagement.next()'>  <b>FTP Server </b></td><td> <div id='sourceftp'> </div></td> </tr>";
this.htmltext+=" <tr align='left'> <td class='labelcell'><input type='radio' class'radiocheckbox' index='1' name='selection' value='en' onclick='FileManagement.next()' /><b>SCP Server</b></td><td > <div id='sourceftpuser'> </div> </td> </tr>";
if(WebUtil.isUSBCapable(WebUtil.getSwitchModel()) )
this.htmltext+=" <tr align='left'> <td class='labelcell'><input type='radio' class'radiocheckbox' index='1' name='selection' value='en' onclick='FileManagement.next()' /><b>USB Drive</b></td><td > <div id='sourceusb'> </div> </td> </tr>";
this.htmltext+="</table> </div></div><p> </p><p> </p> ";
this.htmltext+="<div id='destination'> </div>";
this.htmltext+="<div id='status'> </div> <div id ='add'>";
var vm = WebUtil.show ('displayArea', true);
vm.innerHTML=this.htmltext;
WebUtil.stopWait();
if (index=='0')
this.next(fname);
if(index=='1')
{
if(this.firstscreenselection=="flash")
{
var selection=document.getElementsByName('selection')[0];
selection.checked=true;
}
if(this.firstscreenselection=="tftp")
{
var selection=document.getElementsByName('selection')[1];
selection.checked=true;
}
if(this.firstscreenselection=="rc")
{
var selection=document.getElementsByName('selection')[2];
selection.checked=true;
}
if(this.firstscreenselection=="sc")
{
var selection=document.getElementsByName('selection')[3];
selection.checked=true;
}
if(this.firstscreenselection=="log")
{
var selection=document.getElementsByName('selection')[4];
selection.checked=true;
}
if(this.firstscreenselection=="usb")
{
var selection=document.getElementsByName('selection')[6];
selection.checked=true;
}
var flashfile=(document.getElementsByName('flash')[0]);
flashfile.value=this.flashfile;
var tftpip=(document.getElementsByName('tftpip')[0]);
tftpip.value=this.tftpip;
var logsrcfile=(document.getElementsByName('logfile')[0]);
logsrcfile.value=this.logsrcfile;
}
}
this.next=function(fname)
{
var selection=document.getElementsByName('selection')[0];
var vm=document.getElementById ('status');
vm.innerHTML="";
if (selection.checked==true)
{
this.firstscreenselection="flash";
var xDoc = WebUtil.execXml ("/screens/cmnutil/showBootWeb.xml");
if (xDoc != null)
var dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode))
{
var msg="Error in showBoot Web";
colour="Red";
BootInformation.resultstatus(colour,msg);
return;
}
var filevar=dataNode.childNodes[1];
var fileval=filevar.firstChild.nodeValue;
this.configfile=fileval;
var index1=fileval.lastIndexOf('/');
var configfile=fileval.substring(index1+1);
index1=0;
index1=configfile.lastIndexOf('\n');
if(index1>0)
var configfile=configfile.substring(0,index1);
var xDoc = WebUtil.execXml ("/screens/cmnutil/showlsOutput.xml");
if (xDoc != null)
var dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode))
{
var msg="Error in showlsOutput in flash";
colour="Red";
BootInformation.resultstatus(colour,msg);
return;
}
var filelistvar=dataNode.getElementsByTagName("config");
if(!filelistvar || !filelistvar[0]) {
var msg="Error in showlsOutput in flash";
colour="Red";
BootInformation.resultstatus(colour,msg);
return;
}
var filelistval=WebUtil.nodeToString(filelistvar[0]);
var filelist=filelistval.split('\n');
this.htmltext=" <select name= 'flash' size ='1' id = 'flash_files' onchange='FileManagement.check_crash_tar()'>";
var j = 0;
var findex = 0;
for(var i=0; i<filelist.length-1 ; i++)
{
if(configfile!=filelist[i]) {
this.htmltext+="<option value='"+ filelist[i] + "'>" + filelist[i] + " </option>";
if (fname == filelist[i]) {
findex = j;
}
j++;
}
}
this.htmltext+="</select>";
var vm=document.getElementById ('sourceflash');
vm.innerHTML=this.htmltext;
var vm=document.getElementById ('sourcetftp');
vm.innerHTML="";
var vm=document.getElementById ('sourceftp');
vm.innerHTML="";
var vm=document.getElementById ('sourceftpuser');
vm.innerHTML="";
if(WebUtil.isUSBCapable(WebUtil.getSwitchModel()) )
{
var vm=document.getElementById ('sourceusb');
vm.innerHTML="";
}
this.htmltext="<div id='source-selection' class='genericcontainer'> <div class='containerheader' align='left'><h3>Destination Selection</h3></div>";
this.htmltext+="<table class='datatable' cellspacing=0 cellpadding=10 >" ;
this.htmltext+="<tr align='left'> <td class='labelcell'>  <input type = radio index='1' class='radiocheckbox' name='flashselection' value='en' checked onclick='FileManagement.destinationflash()'> <b> Flash File System</b> </td> <td><div id='flashdestinationflash'> </div></td> </tr>" ;
this.htmltext+="<tr align='left'> <td class='labelcell'>   <input type = radio index='1' class='radiocheckbox' name='flashselection' value='en' onclick='FileManagement.destinationflash()'> <b> TFTP Server </b> </td> <td><div id='flashdestinationtftp'> </div> </td></tr>" ;
this.htmltext+="<tr align='left'> <td class='labelcell'> <input type = radio class='radiocheckbox' index='1' name='flashselection' value='en' onclick='FileManagement.destinationflash()'> <b> FTP Server </b> </td> <td> <div id='flashdestinationftp'> </div></td></tr>";
this.htmltext+=" <tr align='left'> <td class='labelcell'></td> <td>  <div id='flashdestinationftpuser'> </div> </td></tr>" ;
this.htmltext+="<tr align='left'> <td class='labelcell'> <input type = radio class='radiocheckbox' index='1' name='flashselection' value='en' onclick='FileManagement.destinationflash()'> <b> SCP Server </b> </td> <td> <div id='flashdestinationscp'> </div></td></tr>";
this.htmltext+="<tr align='left'> <td class='labelcell'></td> <td>  <div id='flashdestinationscpuser'> </div> </td></tr>" ;
if(WebUtil.isFlashToUsbCapable(WebUtil.getSwitchModel()))
this.htmltext+="<tr align='left'> <td class='labelcell'>  <input type = radio index='1' class='radiocheckbox' name='flashselection' value='en'  onclick='FileManagement.destinationflash()'> <b> USB Drive</b> </td> <td><div id='flashdestinationusb'> </div></td> </tr>" ;
this.htmltext+="</table></div>";
this.htmltext+="<div align='right'> <input type='button' value='Apply' name='flashfinish' class='button' onClick='FileManagement.flashscreen()'></div>";
var vm=document.getElementById ('destination');
vm.innerHTML=this.htmltext;
var vm = document.getElementsByName('flash')[0];
WebUtil.sortOptions(vm);
vm.selectedIndex = findex;
this.destinationflash();
}
else
{
this.firstscreenselection="tftp";
var selection=document.getElementsByName('selection')[1];
if (selection.checked==true)
{
this.htmltext=" IP Address <input type=text name='tftpip' size='20'> " + " " + " &nbsp;&nbsp; File Name " + " " + "<input type=text name='tftpsrc' size='20'> ";
var vm=document.getElementById ('sourcetftp');
vm.innerHTML=this.htmltext;
var vm=document.getElementById ('sourceflash');
vm.innerHTML="";
var vm=document.getElementById ('md5sum_disp');
vm.innerHTML="";
var vm=document.getElementById ('sourceftp');
vm.innerHTML="";
var vm=document.getElementById ('sourceftpuser');
vm.innerHTML="";
if(WebUtil.isUSBCapable(WebUtil.getSwitchModel()) )
{
var vm=document.getElementById ('sourceusb');
vm.innerHTML="";
}
this.htmltext="<div id='source-selection' class='genericcontainer'> <div class='containerheader' align='left'><h3>Destination Selection</h3></div>";
this.htmltext+="<table class='datatable' cellspacing=0 cellpadding=10 >" ;
this.htmltext+="<tr align='left'> <td class='labelcell'> <input type = radio class='radiocheckbox' index='1' name='tftpselection' value='en' checked><b> Flash File System </b></td> <td> File Name <input type=text name='tftpdst' size='20'> </td></tr>" ;
this.htmltext+="</table></div>";
this.htmltext+="<div align='right'> <input type='button' value='Apply' name='tftpfinish' class='button' onClick='FileManagement.tftpscreen()'> </div>";
var vm=document.getElementById ('destination');
vm.innerHTML=this.htmltext;
}
else
{
this.firstscreenselection="rc";
var vm=document.getElementById ('sourcetftp');
vm.innerHTML="";
var vm=document.getElementById ('sourceflash');
vm.innerHTML="";
var vm=document.getElementById ('md5sum_disp');
vm.innerHTML="";
var vm=document.getElementById ('sourceftp');
vm.innerHTML="";
var vm=document.getElementById ('sourceftpuser');
vm.innerHTML="";
if(WebUtil.isUSBCapable(WebUtil.getSwitchModel()) )
{
var vm=document.getElementById ('sourceusb');
vm.innerHTML="";
}
var selection=document.getElementsByName('selection')[2];
if (selection.checked==true)
{
this.htmltext="<div id='source-selection' class='genericcontainer'> <div class='containerheader' align='left'><h3>Destination Selection</h3></div>";
this.htmltext+="<table class='datatable' cellspacing=0 cellpadding=10 >" ;
this.htmltext+="<tr align='left'> <td class='labelcell'>  <input type = radio class='radiocheckbox' index='1' name='rcselection' value='en' checked onclick='FileManagement.destinationrc()'> <b> Flash File System </b></td><td><div id='rcdestinationflash'></div> </td></tr>" ;
this.htmltext+="<tr align='left'> <td class='labelcell'>  <input type = radio class='radiocheckbox' index='1' name='rcselection' value='en' onclick='FileManagement.destinationrc()'><b> TFTP Server </b> </td><td> <div id='rcdestinationtftp'></div> </td></tr>" ;
this.htmltext+="<tr align='left'> <td class='labelcell'> <input type = radio class='radiocheckbox' index='1' name='rcselection' value='en' onclick='FileManagement.destinationrc()'> <b>FTP Server</b> </td><td><div id='rcdestinationftp'></div>  </td></tr>";
this.htmltext+=" <tr align='left'> <td class='labelcell'> </td> <td> <div id='rcdestinationftpuser'></div>  </td></tr>" ;
this.htmltext+="</table></div>";
this.htmltext+="<div align='right'> <input type='button' value='Apply' name='rcfinish' class='button' onClick='FileManagement.rcscreen()'> </div>";
var vm=document.getElementById ('destination');
vm.innerHTML=this.htmltext;
this.destinationrc();
}
else
{
this.firstscreenselection="sc";
var vm=document.getElementById ('sourcetftp');
vm.innerHTML="";
var vm=document.getElementById ('sourceflash');
vm.innerHTML="";
var vm=document.getElementById ('md5sum_disp');
vm.innerHTML="";
var vm=document.getElementById ('sourceftp');
vm.innerHTML="";
var vm=document.getElementById ('sourceftpuser');
vm.innerHTML="";
var selection=document.getElementsByName('selection')[3];
if (selection.checked==true)
{
this.htmltext="<div id='source-selection' class='genericcontainer'> <div class='containerheader' align='left'><h3>Destination Selection</h3></div>";
this.htmltext+="<table class='datatable' cellspacing=0 cellpadding=10 >" ;
this.htmltext+="<tr align='left'> <td class='labelcell'>   <input type = radio class='radiocheckbox' index='1' name='scselection' value='en' checked onclick='FileManagement.destinationsc()'> <b>Flash File System </b></td> <td> <div id='scdestinationflash'></div> </td></tr>" ;
this.htmltext+="<tr align='left'> <td class='labelcell'>  <input type = radio class='radiocheckbox' index='1' name='scselection' value='en' onclick='FileManagement.destinationsc()'> <b>TFTP Server </b> </td> <td> <div id='scdestinationtftp'></div> </td></tr>" ;
this.htmltext+="<tr align='left'> <td class='labelcell'> <input type = radio class='radiocheckbox' index='1' name='scselection' value='en' onclick='FileManagement.destinationsc()'> <b>FTP Server</b> </td> <td><div id='scdestinationftp'></div> </td></tr>";
this.htmltext+=" <tr align='left'> <td class='labelcell'> </td> <td> <div id='scdestinationftpuser'></div>  </td></tr>" ;
this.htmltext+="</table></div>";
this.htmltext+="<div align='right'> <input type='button' value='Apply' name='scfinish' class='button' onClick='FileManagement.scscreen()'></div>";
var vm=document.getElementById ('destination');
vm.innerHTML=this.htmltext;
this.destinationsc();
}
else
{
var selection=document.getElementsByName('selection');
if (selection[4].checked==true || selection[5].checked)
{
this.firstscreenselection="log";
var vm=document.getElementById ('sourcetftp');
vm.innerHTML="";
var vm=document.getElementById ('sourceflash');
vm.innerHTML="";
var vm=document.getElementById ('md5sum_disp');
vm.innerHTML="";
if(WebUtil.isUSBCapable(WebUtil.getSwitchModel()) )
{
var vm=document.getElementById ('sourceusb');
vm.innerHTML="";
}
if (selection[4].checked==true)
this.htmltext="Host Name/IP "+ " " +" <input type=text name='ftpip' size='20'> " + "  " + "&nbsp; &nbsp; File Name  <input type=text name='ftpfile' size='20'> (Absolute Path)";
else
this.htmltext="IP Address "+ " " +" <input type=text name='ftpip' size='20'> " + "  " + "&nbsp; &nbsp; File Name  <input type=text name='ftpfile' size='20'> (Absolute Path)";
var vm=document.getElementById ('sourceftp');
vm.innerHTML=this.htmltext;
this.htmltext=" User Name <input type=text name='ftpusername' size='20'>" + " " + " &nbsp; &nbsp; Password <input type=password name='ftppasswd' size='20'>" ;
this.htmltext+=ftpUtility.showForm();
var vm=document.getElementById ('sourceftpuser');
vm.innerHTML=this.htmltext;
this.htmltext="<div id='source-selection' class='genericcontainer'> <div class='containerheader' align='left'><h3>Destination Selection</h3></div>";
this.htmltext+="<table class='datatable' cellspacing=0 cellpadding=10 >" ;
this.htmltext+="<tr align='left'> <td class='labelcell' ><input type = radio class='radiocheckbox' index='1' name='ftpselection' value='en' checked> <b> Flash File System  </b></td> <td> File Name<input type=text name='ftplastfile' size='20'> </td></tr>" ;
this.htmltext+="</table></div>";
this.htmltext+="<div align='right'> <input type='button' value='Apply' name='ftpfinish' class='button' onClick='FileManagement.ftpscreen("+selection[4].checked+")'></div>";
var vm=document.getElementById ('destination');
vm.innerHTML=this.htmltext;
}
else
{
if(selection[6].checked)
{
this.firstscreenselection="usb";
var vm=document.getElementById ('sourceflash');
vm.innerHTML="";
var vm=document.getElementById ('md5sum_disp');
vm.innerHTML="";
vm=document.getElementById ('sourcetftp');
vm.innerHTML="";
vm=document.getElementById ('sourceftp');
vm.innerHTML="";
vm=document.getElementById ('sourceftpuser');
vm.innerHTML="";
if(WebUtil.isUSBCapable(WebUtil.getSwitchModel()) )
{
vm=document.getElementById ('sourceusb');
if(WebUtil.getBuildType(WebUtil.getSwitchModel())!=="grenache"){
this.htmltext="Partition <input type='text' name='usbsrcpartition' size='20'>  &nbsp; &nbsp;File Name  <input type='text' name='usbfilesource' size='20'>";
} else {
this.htmltext="File Name<input type='text' size='20' name='usbfilesource'/>";
}
vm.innerHTML=this.htmltext;
}
this.htmltext="<div id='source-selection' class='genericcontainer'>";
this.htmltext+="<div class='containerheader' align='left'>";
this.htmltext+="<h3>Destination Selection</h3>";
this.htmltext+="</div>";
this.htmltext+="<table class='datatable' cellspacing='0' cellpadding='10'><tbody><tr align='left'><td class='labelcell'>";
this.htmltext+="<input class='radiocheckbox' type='radio' checked='checked' value='en' name='usbflashselection' index='1'/>";
this.htmltext+="<b> Flash File System</b></td><td><div>File Name<input type='text' size='20' name='usbfiledest'/></div></td></tr></table>";
this.htmltext+="<div align='right'> <input type='button' value='Apply' name='usbfinish' class='button' onClick='FileManagement.usbscreen()'> </div>";
var vm=document.getElementById ('destination');
vm.innerHTML=this.htmltext;
}
}
}
}
}
}
}
this.check_crash_tar = function()
{
var file = document.getElementById("flash_files").value;
document.getElementById('md5sum_disp').innerHTML = "";
colour = "Red";
msg = "";
BootInformation.resultstatus(colour,msg);
if(file=="crash.tar")
{
var txt = "md5sum of crash.tar is:";
var xDoc = WebUtil.execXml ("/screens/cmnutil/display_md5sum_text");
dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode))
{
msg="Error in display_md5sum_text";
colour="Red";
this.resultstatus(colour,msg);
return;
}
var res_msg = dataNode.getElementsByTagName("data")[0].childNodes[0].nodeValue;
if(res_msg == "Error opening crash.tar_md5sum.txt"){
var msg="Error opening crash.tar_md5sum.txt";
colour="Red";
BootInformation.resultstatus(colour,msg);
return;
}
if(res_msg == "\n")
document.getElementById('md5sum_disp').innerHTML = "crash.tar_md5sum.txt is empty";
else
document.getElementById('md5sum_disp').innerHTML = txt + res_msg;
}
}
this.destinationsc=function()
{
var scselection=document.getElementsByName('scselection')[0];
if(scselection.checked==true)
{
this.htmltext="File Name  <input type=text name='sccopy' size='20'>";
var vm=document.getElementById ('scdestinationflash');
vm.innerHTML=this.htmltext;
var vm=document.getElementById ('scdestinationtftp');
vm.innerHTML="";
var vm=document.getElementById ('scdestinationftp');
vm.innerHTML="";
var vm=document.getElementById ('scdestinationftpuser');
vm.innerHTML="";
}
else
{
var scselection=document.getElementsByName('scselection')[1];
if(scselection.checked==true)
{
this.htmltext="IP Address <input type=text name='sctftp' size='20'>" + " " + "&nbsp; &nbsp; File Name <input type=text name='sctftpdestfile' size='20'>";
var vm=document.getElementById ('scdestinationtftp');
vm.innerHTML=this.htmltext;
var vm=document.getElementById ('scdestinationflash');
vm.innerHTML="";
var vm=document.getElementById ('scdestinationftp');
vm.innerHTML="";
var vm=document.getElementById ('scdestinationftpuser');
vm.innerHTML="";
}
else
{
this.htmltext="Host Name/IP "+ " " +" <input type=text name='scftpip' size='20'> &nbsp; &nbsp; Remote Directory  <input type=text name='scftpdir' size='20'> &nbsp; &nbsp; File Name <input type=text name='scftpfile' size='20'>";
var vm=document.getElementById ('scdestinationftp');
vm.innerHTML=this.htmltext;
this.htmltext="User Name <input type=text name='scftpusername' size='20'>" + " " + "&nbsp; &nbsp; Password &nbsp; &nbsp;&nbsp; &nbsp; &nbsp; &nbsp;&nbsp; &nbsp;<input type=password name='scftppasswd' size='20'> ";
this.htmltext+=ftpUtility.showForm();
var vm=document.getElementById ('scdestinationftpuser');
vm.innerHTML=this.htmltext;
var vm=document.getElementById ('scdestinationflash');
vm.innerHTML="";
var vm=document.getElementById ('scdestinationtftp');
vm.innerHTML="";
}
}
}
this.destinationrc=function()
{
var rcselection=document.getElementsByName('rcselection')[0];
if(rcselection.checked==true)
{
this.htmltext="File Name  <input type=text name='rccopy' size='20'>";
var vm=document.getElementById ('rcdestinationflash');
vm.innerHTML=this.htmltext;
var vm=document.getElementById ('rcdestinationtftp');
vm.innerHTML="";
var vm=document.getElementById ('rcdestinationftp');
vm.innerHTML="";
var vm=document.getElementById ('rcdestinationftpuser');
vm.innerHTML="";
}
else
{
var rcselection=document.getElementsByName('rcselection')[1];
if(rcselection.checked==true)
{
this.htmltext="IP Address <input type=text name='rctftp' size='20'>" + " " + "&nbsp; &nbsp; File Name <input type=text name='rctftpdestfile' size='20'>";
var vm=document.getElementById ('rcdestinationtftp');
vm.innerHTML=this.htmltext;
var vm=document.getElementById ('rcdestinationflash');
vm.innerHTML="";
var vm=document.getElementById ('rcdestinationftp');
vm.innerHTML="";
var vm=document.getElementById ('rcdestinationftpuser');
vm.innerHTML="";
}
else
{
this.htmltext="Host Name/IP  <input type=text name='rcftpip' size='20'>  &nbsp; &nbsp; Remote Directory  <input type=text name='rcftpdir' size='20'>     &nbsp; &nbsp; File Name  <input type=text name='rcftpfile' size='20'>";
var vm=document.getElementById ('rcdestinationftp');
vm.innerHTML=this.htmltext;
this.htmltext="User Name <input type=text name='rcftpusername' size='20'>" + " " + "&nbsp; &nbsp; Password  &nbsp;&nbsp; &nbsp; &nbsp; &nbsp;&nbsp; &nbsp; <input type=password name='rcftppasswd' size='20'> ";
var vm=document.getElementById ('rcdestinationftpuser');
vm.innerHTML=this.htmltext;
var vm=document.getElementById ('rcdestinationflash');
vm.innerHTML="";
var vm=document.getElementById ('rcdestinationtftp');
vm.innerHTML="";
}
}
}
this.destinationflash=function()
{
var isUSBCapable=WebUtil.isFlashToUsbCapable(WebUtil.getSwitchModel());
var flashselection=document.getElementsByName('flashselection')[0];
if(flashselection.checked==true)
{
this.htmltext="File Name " + " " + " <input type=text name='flashcopy' size='20'>";
var vm=document.getElementById ('flashdestinationflash');
vm.innerHTML=this.htmltext;
var vm=document.getElementById ('flashdestinationtftp');
vm.innerHTML="";
var vm=document.getElementById ('flashdestinationftp');
vm.innerHTML="";
var vm=document.getElementById ('flashdestinationftpuser');
vm.innerHTML="";
var vm=document.getElementById ('flashdestinationscp');
vm.innerHTML="";
var vm=document.getElementById ('flashdestinationscpuser');
vm.innerHTML="";
if (isUSBCapable) {
var vm = document.getElementById('flashdestinationusb');
vm.innerHTML = "";
}
}
else
{
var flashselection=document.getElementsByName('flashselection');
if(flashselection[1].checked==true)
{
this.htmltext="IP Address  <input type=text name='flashdownloadip' size='20'>" + " " + "&nbsp; &nbsp; File Name <input type=text name='flashdownloaddestination' size='20'>";
var vm=document.getElementById ('flashdestinationtftp');
vm.innerHTML=this.htmltext;
var vm=document.getElementById ('flashdestinationflash');
vm.innerHTML="";
var vm=document.getElementById ('flashdestinationftp');
vm.innerHTML="";
var vm=document.getElementById ('flashdestinationftpuser');
vm.innerHTML="";
var vm=document.getElementById ('flashdestinationscp');
vm.innerHTML="";
var vm=document.getElementById ('flashdestinationscpuser');
vm.innerHTML="";
if (isUSBCapable) {
var vm = document.getElementById('flashdestinationusb');
vm.innerHTML = "";
}
}
else if(flashselection[2].checked == true)
{
this.htmltext="Host Name/IP <input type=text name='flashftpip' size='20'> &nbsp; &nbsp; Remote Directory  <input type=text name='flashftpdir' size='20'> &nbsp; &nbsp; File Name  <input type=text name='flashftpfile' size='20'>";
var vm=document.getElementById ('flashdestinationftp');
vm.innerHTML=this.htmltext;
this.htmltext="User Name <input type=text name='flashftpusername' size='20'>" + " " + " &nbsp; &nbsp;Password &nbsp; &nbsp;&nbsp; &nbsp; &nbsp; &nbsp;&nbsp; &nbsp; <input type=password name='flashftppasswd' size='20'>  ";
this.htmltext+=ftpUtility.showForm();
var vm=document.getElementById ('flashdestinationftpuser');
vm.innerHTML=this.htmltext;
var vm=document.getElementById ('flashdestinationflash');
vm.innerHTML="";
var vm=document.getElementById ('flashdestinationtftp');
vm.innerHTML="";
var vm=document.getElementById ('flashdestinationscp');
vm.innerHTML="";
var vm=document.getElementById ('flashdestinationscpuser');
vm.innerHTML="";
if (isUSBCapable) {
var vm = document.getElementById('flashdestinationusb');
vm.innerHTML = "";
}
}
else if(flashselection[3].checked == true)
{
this.htmltext="IP Address <input type=text name='flashscpip' size='20'>  &nbsp; &nbsp; File Name  <input type=text name='flashscpfile' size='20'>";
var vm=document.getElementById ('flashdestinationscp');
vm.innerHTML=this.htmltext;
this.htmltext="User Name <input type=text name='flashscpusername' size='20'>" + " " + " &nbsp; &nbsp;Password &nbsp; &nbsp;&nbsp; &nbsp; &nbsp; &nbsp;&nbsp; &nbsp; <input type=password name='flashscppasswd' size='20'>  ";
this.htmltext+=ftpUtility.showForm();
var vm=document.getElementById ('flashdestinationscpuser');
vm.innerHTML=this.htmltext;
var vm=document.getElementById ('flashdestinationflash');
vm.innerHTML="";
var vm=document.getElementById ('flashdestinationtftp');
vm.innerHTML="";
var vm=document.getElementById ('flashdestinationftp');
vm.innerHTML="";
var vm=document.getElementById ('flashdestinationftpuser');
vm.innerHTML="";
if (isUSBCapable) {
var vm = document.getElementById('flashdestinationusb');
vm.innerHTML = "";
}
}
else if(flashselection[4].checked == true)
{
if (isUSBCapable) {
this.htmltext = "Partition <input type=text name='flashusbpartition' size='20'>  &nbsp; &nbsp; File Name  <input type=text name='flashusbfile' size='20'>";
var vm = document.getElementById('flashdestinationusb');
vm.innerHTML = this.htmltext;
}
var vm=document.getElementById ('flashdestinationscp');
vm.innerHTML="";
var vm=document.getElementById ('flashdestinationscpuser');
vm.innerHTML="";
var vm=document.getElementById ('flashdestinationflash');
vm.innerHTML="";
var vm=document.getElementById ('flashdestinationtftp');
vm.innerHTML="";
var vm=document.getElementById ('flashdestinationftp');
vm.innerHTML="";
var vm=document.getElementById ('flashdestinationftpuser');
vm.innerHTML="";
}
}
}
this.flashscreen = function(isknown)
{
if(this.isActionAllowed() == false){
errmsg = "No permission to execute opcode/program";
BootInformation.resultstatus("red", errmsg);
return;
}
this.flashfile=(document.getElementsByName('flash')[0]).value;
var flashselection=document.getElementsByName('flashselection')[0];
if(flashselection.checked==true)
{
var flashdest=(document.getElementsByName('flashcopy')[0]).value;
if(flashdest=="")
{
var msg="Enter the file name";
colour="Red";
BootInformation.resultstatus(colour,msg);
return;
}
var xDoc = WebUtil.execXml ("/screens/cmnutil/copyFileLocalWeb.xml?" + this.flashfile + "," + flashdest);
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode))
{
colour="Red";
BootInformation.resultstatus(colour,WebUtil.isError(dataNode));
return;
}
else
{
colour="Blue";
BootInformation.resultstatus(colour,this.msgsuccess);
}
}
else
{
var flashselection=document.getElementsByName('flashselection')[1];
if(flashselection.checked==true)
{
var flashdownloadip=(document.getElementsByName('flashdownloadip')[0]).value;
var ipvalidateflag=ProgressBar.validateIP(flashdownloadip);
var ipvalidateflag2=WebUtil.validateIP(flashdownloadip,"v6");
if(ipvalidateflag=="FALSE" &&ipvalidateflag2.length>0)
{
var msg="Invalid IP Address";
colour="Red";
BootInformation.resultstatus(colour,msg);
return;
}
if(ipvalidateflag2.length==0 && ProgressBar.validateIPv6ll(flashdownloadip).length>0)
{
var msg="IPv6 link-local address is not supported";
colour="Red";
BootInformation.resultstatus(colour,msg);
return;
}
var flashdownloaddestination=(document.getElementsByName('flashdownloaddestination')[0]).value;
if(flashdownloaddestination=="")
{
var msg="Invalid File Name";
colour="Red";
BootInformation.resultstatus(colour,msg);
return;
}
var xDoc = WebUtil.execXml ("/screens/cmnutil/copyLocalFileToTftpServerWeb.xml?" + this.flashfile + "," + flashdownloadip + "," + flashdownloaddestination);
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode))
{
var msg=WebUtil.isError(dataNode);
colour="Red";
BootInformation.resultstatus(colour,msg);
return;
}
else
{
colour="Blue";
BootInformation.resultstatus(colour,this.msgsuccess);
}
}
else
{
var isftp = document.getElementsByName('flashselection')[2].checked;
var isscp=document.getElementsByName('flashselection')[3].checked;
var srvip="", directory="", file="", user="", passwd="", proto="";
if(isftp||isscp){
if(isftp) {
srvip=(document.getElementsByName('flashftpip')[0]).value;
directory=(document.getElementsByName('flashftpdir')[0]).value;
file=(document.getElementsByName('flashftpfile')[0]).value;
user=(document.getElementsByName('flashftpusername')[0]).value;
passwd=(document.getElementsByName('flashftppasswd')[0]).value;
proto="ftp";
} else {
srvip=(document.getElementsByName('flashscpip')[0]).value;
directory="";
file=(document.getElementsByName('flashscpfile')[0]).value;
user=(document.getElementsByName('flashscpusername')[0]).value;
passwd=(document.getElementsByName('flashscppasswd')[0]).value;
proto="scp";
}
passwd=passwd.replace(/\\/g,"\\\\");
passwd=passwd.replace(/,/g,"\\,");
passwd=escape(passwd);
passwd=passwd.replace(/\+/g,"%2B");
var ipvalidateflag=ProgressBar.validateIP(srvip);
var ipvalidateflag2=WebUtil.validateIP(srvip,"v6");
var DNSvalidateflag=ProgressBar.validateDNS(srvip);
if(ipvalidateflag=="FALSE" && ipvalidateflag2.length>0)
{
if(isftp){
if(DNSvalidateflag.length>0){
var msg="Invalid Host Name/IP";
colour="Red";
BootInformation.resultstatus(colour,msg);
return;
}
}
else{
var msg="Invalid IP Address";
colour="Red";
BootInformation.resultstatus(colour,msg);
return;
}
}
if(ipvalidateflag2.length==0 && ProgressBar.validateIPv6ll(srvip).length>0)
{
var msg="IPv6 link-local address is not supported";
colour="Red";
BootInformation.resultstatus(colour,msg);
return;
}
if(file=="")
{
var msg="Invalid File Name";
colour="Red";
BootInformation.resultstatus(colour,msg);
return;
}
if(user=="")
{
var msg="Invalid User Name";
colour="Red";
BootInformation.resultstatus(colour,msg);
return;
}
if(passwd=="")
{
var msg="Invalid Password";
colour="Red";
BootInformation.resultstatus(colour,msg);
return;
}
var command="put,no,logs," + srvip + "," + user + "," + passwd + "," + directory + "," + (isftp ? "/flash/config/"+ this.flashfile : this.flashfile) + "," + file + ","+proto+","+(isknown?"known_host":"unknown_host");
ftpUtility.submitForm(proto, command, "FileManagement.notifyFtpResult");
}
}
}
if(WebUtil.isFlashToUsbCapable(WebUtil.getSwitchModel())){
var isusb=document.getElementsByName('flashselection')[4].checked;
if (isusb) {
var usbfile = this.flashfile;
var usbdest = (document.getElementsByName('flashusbfile')[0]).value;
var usbpartition = (document.getElementsByName('flashusbpartition')[0]).value;
if (((WebUtil.getBuildType(WebUtil.getSwitchModel()) == "grappa")||(WebUtil.getBuildType(WebUtil.getSwitchModel()) == "amarula")) && usbpartition == ""){
var msg = "Enter the usb partition";
colour = "Red";
BootInformation.resultstatus(colour, msg);
return;
} else if(!WebUtil.isIntegerValue(usbpartition) && WebUtil.getBuildType(WebUtil.getSwitchModel()) !== "grappa" && WebUtil.getBuildType(WebUtil.getSwitchModel()) !== "amarula"){
var msg = "Enter valid usb partition";
colour = "Red";
BootInformation.resultstatus(colour, msg);
return;
}
if (usbdest == "" || usbfile == "") {
var msg = "Enter the file name";
colour = "Red";
BootInformation.resultstatus(colour, msg);
return;
}
if(!WebUtil.isValidFileName(usbdest)){
var msg = "Invalid destination file name";
colour = "Red";
BootInformation.resultstatus(colour, msg);
return;
}
var cmd = "exit$copy flash: " + usbfile + " " + "usb: partition " + usbpartition + " '" + usbdest + "'";
var xDoc = WebUtil.execXml(WebUtil.execCommandContextXml + "?" + cmd);
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult(xDoc);
if (WebUtil.isError(dataNode)) {
colour = "Blue";
BootInformation.resultstatus(colour, WebUtil.isError(dataNode));
return;
} else {
colour = "Red";
BootInformation.resultstatus(colour, "File not found");
}
}
}
}
this.usbscreen = function()
{
if(this.isActionAllowed() == false)
{
errmsg = "No permission to execute opcode/program";
BootInformation.resultstatus("red", errmsg);
return;
}
if(WebUtil.getBuildType(WebUtil.getSwitchModel())!=="grenache"){
var usbpartitionsrc = (document.getElementsByName('usbsrcpartition')[0].value);
}
var usbfile=(document.getElementsByName('usbfilesource')[0]).value;
var usbdest=(document.getElementsByName('usbfiledest')[0]).value;
if(usbdest==""||usbfile=="")
{
var msg="Enter the file name";
colour="Red";
BootInformation.resultstatus(colour,msg);
return;
}
if(document.getElementsByName('usbsrcpartition')[0]&& usbpartitionsrc=="")
{
var msg="Enter the usb partition";
colour="Red";
BootInformation.resultstatus(colour,msg);
return;
}
var cmd="copy usb: ";
if(WebUtil.getBuildType(WebUtil.getSwitchModel())!=="grenache"){
cmd += "partition "+usbpartitionsrc+" ";
}
cmd += usbfile+" "+"flash: "+ usbdest;
var xDoc = WebUtil.execXml(WebUtil.execCommandContextXml+"?"+cmd);
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode))
{
colour="Red";
BootInformation.resultstatus(colour,WebUtil.isError(dataNode));
return;
}
else
{
colour="Blue";
BootInformation.resultstatus(colour,this.msgsuccess);
}
}
this.tftpscreen=function()
{
var srcfile=(document.getElementsByName('tftpsrc')[0]).value;
var dstfile=(document.getElementsByName('tftpdst')[0]).value;
var ipadd=(document.getElementsByName('tftpip')[0]).value;
var ipvalidateflag=ProgressBar.validateIP(ipadd);
var ipvalidateflag2=WebUtil.validateIP(ipadd,"v6");
if(ipvalidateflag=="FALSE" && ipvalidateflag2.length>0)
{
var msg="Invalid IP Address";
colour="Red";
BootInformation.resultstatus(colour,msg);
return;
}
if(ipvalidateflag2.length==0 && ProgressBar.validateIPv6ll(ipadd).length>0)
{
var msg="IPv6 link-local address is not supported";
colour="Red";
BootInformation.resultstatus(colour,msg);
return;
}
if(srcfile=="")
{
var msg="Enter the Source file name";
colour="Red";
BootInformation.resultstatus(colour,msg);
return;
}
if(dstfile=="")
{
var msg="Enter the Destination file name";
colour="Red";
BootInformation.resultstatus(colour,msg);
return;
}
var xDoc = WebUtil.execXml ("/screens/cmnutil/copyFileFromTftpServerWeb.xml?" + srcfile + "," + ipadd + "," + dstfile);
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode))
{
var msg=WebUtil.isError(dataNode);
colour="Red";
BootInformation.resultstatus(colour,msg);
return;
}
else
{
colour="Blue";
BootInformation.resultstatus(colour,this.msgsuccess);
}
}
this.rcscreen=function()
{
var rcselection=document.getElementsByName('rcselection')[0];
if(rcselection.checked==true)
{
var dstfile=(document.getElementsByName('rccopy')[0]).value;
if(dstfile=="")
{
var msg="Enter the Destination file name";
colour="Red";
BootInformation.resultstatus(colour,msg);
return;
}
if (dstfile.indexOf('$') >= 0)
{
var msg="Illegal destination file name, " + dstfile;
colour="Red";
BootInformation.resultstatus(colour,msg);
return;
}
ProgressBar.executeCopyCommand("copy running-config flash \"" + dstfile+"\"");
}
else
{
var rcselection=document.getElementsByName('rcselection')[1];
if(rcselection.checked==true)
{
var rctftpip=(document.getElementsByName('rctftp')[0]).value;
var dstfile=(document.getElementsByName('rctftpdestfile')[0]).value;
var ipvalidateflag=ProgressBar.validateIP(rctftpip);
var ipvalidateflag2=WebUtil.validateIP(rctftpip,"v6");
if(ipvalidateflag=="FALSE" && ipvalidateflag2.length>0)
{
var msg="Invalid IP Address";
colour="Red";
BootInformation.resultstatus(colour,msg);
return;
}
if(ipvalidateflag2.length==0 && ProgressBar.validateIPv6ll(rctftpip).length>0)
{
var msg="IPv6 link-local address is not supported";
colour="Red";
BootInformation.resultstatus(colour,msg);
return;
}
if(dstfile=="")
{
var msg="Enter the Destination file name";
colour="Red";
BootInformation.resultstatus(colour,msg);
return;
}
if (dstfile.indexOf('$') >= 0)
{
var msg="Illegal destination file name, " + dstfile;
colour="Red";
BootInformation.resultstatus(colour,msg);
return;
}
ProgressBar.executeCopyCommand("copy running-config tftp " + rctftpip+" \""+dstfile+"\"");
}
else
{
var ipadd=(document.getElementsByName('rcftpip')[0]).value;
var directory=(document.getElementsByName('rcftpdir')[0]).value;
var user=(document.getElementsByName('rcftpusername')[0]).value;
var passwd=(document.getElementsByName('rcftppasswd')[0]).value;
passwd=passwd.replace(/\\/g,"\\\\");
passwd=passwd.replace(/,/g,"\\,");
passwd=escape(passwd);
passwd=passwd.replace(/\+/g,"%2B");
var dstfile=(document.getElementsByName('rcftpfile')[0]).value;
var ipvalidateflag=ProgressBar.validateIP(ipadd);
var ipvalidateflag2=WebUtil.validateIP(ipadd,"v6");
var DNSvalidateflag=ProgressBar.validateDNS(ipadd);
if(ipvalidateflag=="FALSE" && ipvalidateflag2.length>0 && DNSvalidateflag.length>0)
{
var msg="Invalid Host Name/IP";
colour="Red";
BootInformation.resultstatus(colour,msg);
return;
}
if(ipvalidateflag2.length==0 && ProgressBar.validateIPv6ll(ipadd).length>0)
{
var msg="IPv6 link-local address is not supported";
colour="Red";
BootInformation.resultstatus(colour,msg);
return;
}
if(dstfile=="")
{
var msg="Invalid File Name";
colour="Red";
BootInformation.resultstatus(colour,msg);
return;
}
if (dstfile.indexOf('$') >= 0)
{
var msg="Illegal destination file name, " + dstfile;
colour="Red";
BootInformation.resultstatus(colour,msg);
return;
}
if(user=="")
{
var msg="Invalid User Name";
colour="Red";
BootInformation.resultstatus(colour,msg);
return;
}
if(passwd=="")
{
var msg="Invalid Password";
colour="Red";
BootInformation.resultstatus(colour,msg);
return;
}
var command="copy running-config ftp " + ipadd+" \""+user+"\" \""+passwd+"\" \""+dstfile+"\"";
if((directory==null)||(directory.length==0))
command+=" .";
else
command+=" \""+directory+"\"";
ProgressBar.executeCopyCommand(command);
}
}
}
this.scscreen=function()
{
var scselection=document.getElementsByName('scselection')[0];
if (scselection.checked==true)
{
var sccopy=(document.getElementsByName('sccopy')[0]).value;
if(sccopy=="")
{
var msg="Enter the file name";
colour="Red";
BootInformation.resultstatus(colour,msg);
return;
}
var xDoc = WebUtil.execXml ("/screens/cmnutil/copyStartupToLocalWeb.xml?" + sccopy);
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode))
{
var msg=WebUtil.isError(dataNode);
colour="Red";
BootInformation.resultstatus(colour,msg);
return;
}
else
{
colour="Blue";
BootInformation.resultstatus(colour,this.msgsuccess);
}
}
else
{
var scselection=document.getElementsByName('scselection')[1];
if (scselection.checked==true)
{
var ipadd=(document.getElementsByName('sctftp')[0]).value;
var dstfile=(document.getElementsByName('sctftpdestfile')[0]).value;
var ipvalidateflag=ProgressBar.validateIP(ipadd);
var ipvalidateflag2=WebUtil.validateIP(ipadd,"v6");
if(ipvalidateflag=="FALSE" && ipvalidateflag2.length>0)
{
var msg="Invalid IP Address ";
colour="Red";
BootInformation.resultstatus(colour,msg);
return;
}
if(ipvalidateflag2.length==0 && ProgressBar.validateIPv6ll(ipadd).length>0)
{
var msg="IPv6 link-local address is not supported";
colour="Red";
BootInformation.resultstatus(colour,msg);
return;
}
if(dstfile=="")
{
var msg="Enter the Destination file name ";
colour="Red";
BootInformation.resultstatus(colour,msg);
return;
}
var xDoc = WebUtil.execXml ("/screens/cmnutil/copyStartupConfigToTftpServerWeb.xml?" + ipadd + "," + dstfile);
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode))
{
var msg=WebUtil.isError(dataNode);
colour="Red";
BootInformation.resultstatus(colour,msg);
return;
}
else
{
colour="Blue";
BootInformation.resultstatus(colour,this.msgsuccess);
}
}
else
{
var ipadd=(document.getElementsByName('scftpip')[0]).value;
var directory=(document.getElementsByName('scftpdir')[0]).value;
var file=(document.getElementsByName('scftpfile')[0]).value;
var user=(document.getElementsByName('scftpusername')[0]).value;
var passwd=(document.getElementsByName('scftppasswd')[0]).value;
passwd=passwd.replace(/\\/g,"\\\\");
passwd=passwd.replace(/,/g,"\\,");
passwd=escape(passwd);
passwd=passwd.replace(/\+/g,"%2B");
var ipvalidateflag=ProgressBar.validateIP(ipadd);
var ipvalidateflag2=WebUtil.validateIP(ipadd,"v6");
var DNSvalidateflag=ProgressBar.validateDNS(ipadd);
if(ipvalidateflag=="FALSE" && ipvalidateflag2.length>0 && DNSvalidateflag.length>0)
{
var msg="Invalid Host Name/IP";
colour="Red";
BootInformation.resultstatus(colour,msg);
return;
}
if(ipvalidateflag2.length==0 && ProgressBar.validateIPv6ll(ipadd).length>0)
{
var msg="IPv6 link-local address is not supported";
colour="Red";
BootInformation.resultstatus(colour,msg);
return;
}
if(file=="")
{
var msg="Invalid File Name";
colour="Red";
BootInformation.resultstatus(colour,msg);
return;
}
if(user=="")
{
var msg="Invalid User Name";
colour="Red";
BootInformation.resultstatus(colour,msg);
return;
}
if(passwd=="")
{
var msg="Invalid Password";
colour="Red";
BootInformation.resultstatus(colour,msg);
return;
}
var command="put,no,logs," + ipadd + "," + user + "," + passwd + "," + directory + "," + WebUtil.trimString(this.configfile) + "," + file + ",ftp,known_host";
ftpUtility.submitForm("ftp", command, "FileManagement.notifyFtpResult");
}
}
}
this.ftpscreen=function(isftp, isKnown)
{
var proto = isftp ? "ftp" : "scp";
var ipadd=(document.getElementsByName('ftpip')[0]).value;
var pathname=(document.getElementsByName('ftpfile')[0]).value;
var user=(document.getElementsByName('ftpusername')[0]).value;
var passwd=(document.getElementsByName('ftppasswd')[0]).value;
var dstfile=(document.getElementsByName('ftplastfile')[0]).value;
var knownHost = (isKnown) ? "known_host" : "unknown_host";
var ipvalidateflag=ProgressBar.validateIP(ipadd);
var ipvalidateflag2=WebUtil.validateIP(ipadd,"v6");
var DNSvalidateflag=ProgressBar.validateDNS(ipadd);
if(ipvalidateflag=="FALSE" && ipvalidateflag2.length>0)
{
if(proto == "ftp"){
if(DNSvalidateflag.length>0){
var msg="Invalid Host Name/IP";
colour="Red";
BootInformation.resultstatus(colour,msg);
return;
}
}
else{
var msg="Invalid IP Address";
colour="Red";
BootInformation.resultstatus(colour,msg);
return;
}
}
if(ipvalidateflag2.length==0 && ProgressBar.validateIPv6ll(ipadd).length>0)
{
var msg="IPv6 link-local address is not supported";
colour="Red";
BootInformation.resultstatus(colour,msg);
return;
}
if(pathname=="")
{
var msg="Invalid Remote Directory Name";
colour="Red";
BootInformation.resultstatus(colour,msg);
return;
}
if(user=="")
{
var msg="Invalid User Name";
colour="Red";
BootInformation.resultstatus(colour,msg);
return;
}
if(passwd=="")
{
var msg="Invalid Password";
colour="Red";
BootInformation.resultstatus(colour,msg);
return;
}
passwd=passwd.replace(/\\/g,"\\\\");
passwd=passwd.replace(/,/g,"\\,");
passwd=escape(passwd);
passwd=passwd.replace(/\+/g,"%2B");
if(dstfile=="")
{
var msg="Invalid File Name";
colour="Red";
BootInformation.resultstatus(colour,msg);
return;
}
var index=pathname.lastIndexOf('/');
var srcname=pathname.substring(index+1,pathname.length);
var command="get,no,logs," +ipadd + "," + user + "," + passwd + "," + srcname+ "," +pathname + "," + dstfile + "," + proto + ","+knownHost;
ftpUtility.submitForm(proto, command, "FileManagement.notifyFtpResult");
}
this.logscreen=function()
{
var logselection=document.getElementsByName('logselection')[0];
if(logselection.checked==true)
{
var dstfile=(document.getElementsByName('logcopy')[0]).value;
if(dstfile=="")
{
var msg="Enter the file name ";
colour="Red";
BootInformation.resultstatus(colour,msg);
return;
}
var xDoc = WebUtil.execXml ("/screens/cmnutil/copyLogFileLocalWeb.xml?" + this.logsrcfilefinal + "," + dstfile);
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode))
{
var msg=WebUtil.isError(dataNode);
colour="Red";
BootInformation.resultstatus(colour,msg);
return;
}
else
{
var msg="Operation executed successfully";
colour="Blue";
BootInformation.resultstatus(colour,msg);
}
}
else
{
var logip=(document.getElementsByName('logdownload')[0]).value;
var logdst=(document.getElementsByName('logdstfile')[0]).value;
var ipvalidateflag=ProgressBar.validateIP(logip);
if(ipvalidateflag=="FALSE")
{
var msg="Invalid IP Address";
colour="Red";
BootInformation.resultstatus(colour,msg);
return;
}
if(logdst=="")
{
var msg="Enter the Destination file name ";
colour="Red";
BootInformation.resultstatus(colour,msg);
return;
}
var xDoc = WebUtil.execXml ("/screens/cmnutil/copyLogLocalFileToTftpServerWeb.xml?" + this.logsrcfilefinal + "," + logip + "," + logdst);
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode))
{
var msg=WebUtil.isError(dataNode);
colour="Red";
BootInformation.resultstatus(colour,msg);
return;
}
else
{
var msg="File Operation executed successfully";
colour="Blue";
BootInformation.resultstatus(colour,msg);
}
}
}
this.cancel=function()
{
var vm = WebUtil.show ('displayArea', true);
vm.innerHTML=" ";
}
this.InitdataPH= function(){
var xDoc = WebUtil.execXml(WebUtil.execCommandContextXml + "? show phonehome global");
var DataNode = null;this.phdata = new Array();
this.phdata["phdisable"] = "";
this.phdata["phprotocol_https"]="";
this.phdata["phprotocol_smtp"] = "";
var phhttps_parameter = ["phprotocol_https","phhttps_emailid"];
var  phsmtp_parameter = ["phprotocol_smtp","phsmtp_serverip","phsmtp_serverport","phsmtp_username","phsmtp_pwd","phsmtp_emailid","phsmtp_maxsize"];
if(xDoc != null){
DataNode = WebUtil.getResult(xDoc);
for(var i=0 ; i < DataNode.childNodes.length ; i++){
var data = DataNode.childNodes[i].firstChild.nodeValue;
if(data.match(new RegExp(/PhoneHome Service:(.*)/)))
this.phdata["phenable"] = (WebUtil.trimString(RegExp.$1) == "Enabled")?'checked':"";
else if (data.match(new RegExp(/^PhoneHome Auto-Report:(.*)/)))
this.phdata["phautoreport"] = (WebUtil.trimString(RegExp.$1) == "Enabled")?'checked':"";
else if (data.match(new RegExp(/^\nTransport protocol:(.*)/)))
{if((RegExp.$1) == "	SMTP")
{this.phdata["phprotocol_smtp"] = 'checked';
this.phdata["phprotocol_https"] = "";
}
else if((RegExp.$1) == "	HTTPS")
{this.phdata["phprotocol_https"] = 'checked';
this.phdata["phprotocol_smtp"] = "";
}
}
else if (data.match(new RegExp(/^HTTPS from email:(.*)/)))
{  this.phdata["phhttps_emailid"]= WebUtil.trimString(RegExp.$1);
this.phdata["phhttps"] = 'checked';}
else if ((data.match(new RegExp(/^SMTP From Email:(.*)/))))
this.phdata["phsmtp_emailid"] = WebUtil.trimString(RegExp.$1);
else if ((data.match(new RegExp(/^Max Attachment Size:(.*)/))))
this.phdata["phsmtp_maxsize"] = WebUtil.trimString(RegExp.$1.split(" ")[0]);
else if ((data.match(new RegExp(/SMTP Authen User:(.*)/))))
this.phdata["phsmtp_username"] = WebUtil.trimString(RegExp.$1);
else if ((data.match(new RegExp(/Local SMTP server:(.*)/)))){
var stmpdetail = RegExp.$1.split(':');
this.phdata["phsmtp_serverip"] = WebUtil.trimString(stmpdetail[0]);
this.phdata["phsmtp_serverport"] = WebUtil.trimString(stmpdetail[1]);
this.phdata["phsmtp"] = 'checked';
}
}
if(this.phdata["phenable"] == ""){
this.phdata["phdisable"] = "checked";
}
for(var i=0;i < phsmtp_parameter.length ; i++){
this.phdata[phsmtp_parameter[i]] = (this.phdata[phsmtp_parameter[i]]== undefined)?"":this.phdata[phsmtp_parameter[i]];
}
for(var i=0;i < phhttps_parameter.length; i++){
this.phdata[phhttps_parameter[i]] = (this.phdata[phhttps_parameter[i]]==undefined)?"":this.phdata[phhttps_parameter[i]];
}
if(this.phdata["phsmtp_username"].length>0)
this.phdata["phsmtp_pwd"] ="^alreadyset";
}
}
this.phonehome = function(){
WebUtil.stopWait();
ArciNavList.setActive('PH');
this.InitdataPH();
var str="";
str="<h2 class='sectiontitle'> <em> File > </em>  Aruba TAC Support</h2>";
str+="<table class='datatable' cellspacing=0 cellpadding=10 >";
str+="<tr align='left'> <td class='labelcell' width ='75%'> PhoneHome </td> <td><input class='radiocheckbox' type='radio' name = 'setphone' onclick='FileManagement.EnablePH()' "+ this.phdata["phenable"]+"/> Enable</td>";
str += "<td><input class='radiocheckbox' type='radio' name = 'setphone' onclick= 'FileManagement.DisablePH()' "+ this.phdata["phdisable"] +" />Disable</td></tr>" ;
str += "</tr>" ;
str +="<tr align='left'> <td class='labelcell' width='75%'> Protocol</td> <td><input class='radiocheckbox' type='radio' id='phprotocol_smtp' name='phprotocol' onclick= 'FileManagement.ConfigReportType_SMTP()'"+this.phdata["phprotocol_smtp"]+"  />SMTP</td>";
str +="<td><input class='radiocheckbox' id='phprotocol_https' type='radio' name ='phprotocol' onclick= 'FileManagement.ConfigReportType_HTTPS()'"+this.phdata["phprotocol_https"]+"/>HTTPS</td></tr>";
str+="<tr align='left'> <td class='labelcell' width ='75%'> View PhoneHome Report Status </td> <td><input class='radiocheckbox' type='checkbox' name='chk_report' onclick= 'FileManagement.ShowPHReport()'"+this.phdata["phhttps"]+" "+ this.phdata["phsmtp"] +"/></td>";
str += "</tr>" ;
str+="<tr><td></td></tr></table></div>";
str +="<div id = 'div_configph'></div>";
str += "<div align='right'><input type='button' value='Apply' name='submit' class='button' onClick='FileManagement.disableApplyPHButton(true)' ></div>";
str +="<div id ='result' style ='color:red'></div>";
str += "<br/>";
str +="<div id = 'div_report'></div>"
var vm = WebUtil.show ('displayArea', true);
vm.innerHTML=str;
if(this.phdata["phenable"] == "checked")
{ if(this.phdata["phprotocol_smtp"]=="checked")
{this.ConfigReportType_SMTP();
this.ShowPHReport();
}
else if(this.phdata["phprotocol_https"]=="checked")
{ this.ConfigReportType_HTTPS();
this.ShowPHReport();
}
}
else{ var div_configph = document.getElementById("div_configph");
div_configph.innerHTML="";
document.getElementById('phprotocol_https').disabled=true;
document.getElementById('phprotocol_smtp').disabled=true;
}
}
this.EnablePH = function(){
if(document.getElementsByName('setphone')[0].checked==true)
{ document.getElementById('phprotocol_https').disabled=false;
document.getElementById('phprotocol_smtp').disabled=false;
if(this.phdata["phprotocol_smtp"]=="" && this.phdata["phprotocol_https"]=="")
{document.getElementById('phprotocol_https').checked =true;
this.ConfigReportType_HTTPS();
this.ShowPHReport();
}
else if(document.getElementById('phprotocol_https').checked==true)
{this.ConfigReportType_HTTPS();
this.ShowPHReport();
}
else if(document.getElementById('phprotocol_smtp').checked==true)
{ this.ConfigReportType_SMTP();
this.ShowPHReport();
}
}
}
this.DisablePH = function (){
var div_configph = document.getElementById("div_configph");
div_configph.innerHTML="";
document.getElementById('phprotocol_https').disabled=true;
document.getElementById('phprotocol_smtp').disabled=true;
}
this.ShowPHReport = function(){
var elt = document.getElementById('div_report');
if(!document.getElementsByName('chk_report')[0].checked){
elt.innerHTML = "";
return;
}
var str="";
str += "<div class='containerheader'><h3>Statistics</h3></div>";
str += "<table class='datatable' cellspacing=0 cellpadding=10 width = '100%'>";
str += this.PHReport();
str += "</table>";
str += "<br/>";
str += "<div class='containerheader'><h3>Transaction History</h3></div>";
str += "<table class='datatable zebrastrip' cellspacing=0 cellpadding=10  width = '100%'>";
str += this.PHHistory();
str += "</table>";
str += "<br/>";
elt.innerHTML = str;
}
this.PHReportStatus = function(){
var xDoc = WebUtil.execXml(WebUtil.execCommandContextXml + "? show phonehome report-status");
var DataNode = null;var htmlstr ="";
if(xDoc != null){
DataNode = WebUtil.getResult(xDoc);
if (WebUtil.isError (DataNode)){
alert ("Error executing commands:"+cmd+"\n"+WebUtil.isError (DataNode));
return;
}
}
return htmlstr;
}
this.PHHistory = function(){
var xDoc = WebUtil.execXml(WebUtil.execCommandContextXml + "? show phonehome history");
var DataNode = null;var htmlstr ="";
if(xDoc != null){
DataNode = WebUtil.getResult(xDoc);
if (WebUtil.isError (DataNode)){
alert ("Error executing commands:"+cmd+"\n"+WebUtil.isError (DataNode));
return;
}
htmlstr += "<tr><th width = '50%'>Transaction ID</th><th width = '50%'>Status</th></tr>";
for(var i=0 ; i < DataNode.childNodes.length ; i++){
var data = DataNode.childNodes[i].firstChild.nodeValue;
if(new RegExp(/Attempt/).test(data)){
var index1 = data.indexOf("Attempt");
htmlstr += "<tr><td>"+WebUtil.trimString(data.substring(0,index1))+"</td><td>"+WebUtil.trimString(data.substring(index1))+"</td></tr>";
}else if(data.match(new RegExp(/(.*):(.*)/)) !=null)
htmlstr += "<tr><td>"+WebUtil.trimString(RegExp.$1)+"</td><td>"+WebUtil.trimString(RegExp.$2)+"</td></tr>";
else
htmlstr += "<tr><td>"+data+"</td></tr>";
}
}
return htmlstr;
}
this.PHReport = function(){
var xDoc = WebUtil.execXml(WebUtil.execCommandContextXml + "? show phonehome stats");
var DataNode = null;
var statsdata, statstype;
var  phsmtp_parameter = ["phsmtp_serverip","phsmtp_serverport","phsmtp_username","phsmtp_pwd","phsmtp_emailid","phsmtp_maxsize"];
if(xDoc != null){
DataNode = WebUtil.getResult(xDoc);
for(var i=0 ; i < DataNode.childNodes.length ; i++){
var data = DataNode.childNodes[i].firstChild.nodeValue;
if(data.match(/Manual/i)){
statstype =	 data.split(/[0-9]+\s+/g);
statsdata =  data.split(/[\sa-zA-Z\:\/\-\s]+/g);
}
}
}
var str =""; var numrow="";
numrow = statstype.length;
str += "<tr align='left'><th width = '25%'>Manual</th><th width = '25%'>Count</th></tr>";
for(var i=0; i < numrow-1; i++ ){
str += " <tr align='left'><td class=labelcell>"+ statstype[i] +"</td><td>"+ statsdata[i+1] + "</td></tr>";
}
return str;
}
this.ConfigReportType_SMTP = function(){
var str="";
str += "<DIV class='genericcontainer' >";
str += "<div class='containerheader'><h3>SMTP Configuration</h3></div>";
str += "<table class='datatable' cellspacing=0 cellpadding=10 >";
str+="<tr align='left'> <td class='labelcell'> SMTP </td> <td><input class='radiocheckbox' type='checkbox' name = 'configsmtp' onclick='FileManagement.ClearSMTP()' checked='checked'/></td>";
str += " <tr align='left'><td class=labelcell>Server IP Address </td> <td><input type=text id='phsmtp_serverip' value ='"+this.phdata["phsmtp_serverip"]+"' size='20'  onchange='FileManagement.resetSmtpPassword()'></td>";
str += "<td class=labelcell>Server Port</td> <td><input type=text id='phsmtp_serverport' value='"+this.phdata["phsmtp_serverport"]+"' size='20'  onchange='FileManagement.resetSmtpPassword()'></td></tr>" ;
str += " <tr align='left'><td class=labelcell>User Name </td> <td><input type='text' id='phsmtp_username' value = '"+this.phdata["phsmtp_username"]+"' size='20'  onchange='FileManagement.resetSmtpPassword()'></td>";
str += "<td class=labelcell>Password</td> <td><input type='password' id='phsmtp_pwd' size='20' value='"+this.phdata["phsmtp_pwd"]+"' ></td></tr>" ;
str += " <tr align='left'><td class=labelcell>Email-ID </td> <td><input type=text id='phsmtp_emailid' value = '"+this.phdata["phsmtp_emailid"]+"' size='20'  onchange='FileManagement.resetSmtpPassword()'></td>";
str += "</tr>" ;
str += " <tr align='left'><td class=labelcell>Max size of attachment (1 to 10 MB)</td> <td><input type=text id='phsmtp_maxsize' value = '"+this.phdata["phsmtp_maxsize"]+"' size='20' onchange='FileManagement.resetSmtpPassword()'></td>"	;
str += "</tr>" ;
str += " <tr align='left'><td class='labelcell'> Report Type</td><td ><input class='radiocheckbox' type='checkbox' id='phautoreport' "+ this.phdata["phautoreport"] +" value = 'autoreport'/> Auto Report</td> <td><input class='radiocheckbox' type='checkbox' id='phreportnow' value = 'reportnow'/> Report Now</td>"	;
str += "</tr>" ;
str += "</table></div>";
var vm = document.getElementById('div_configph');
vm.innerHTML=str;
}
this.ConfigReportType_HTTPS =function(){
var str="";
str += "<DIV class='genericcontainer'>";
str += "<div class='containerheader'><h3>HTTPS Configuration</h3></div>";
str += "<table class='datatable' cellspacing=0 cellpadding=10 >";
str +="<tr align='left'><td class=labelcell>HTTPS </td><td><input class='radiocheckbox' type='checkbox' name ='confighttps' onclick='FileManagement.ClearHTTPS()' checked='checked'></input></td></tr>"
str += " <tr align='left'><td class=labelcell>Email-ID </td> <td><input type=text id='phhttps_emailid' value = '"+this.phdata["phhttps_emailid"]+"' size='20'></td>";
str += "</tr>" ;
str += " <tr align='left'><td class='labelcell'> Report Type</td><td ><input class='radiocheckbox' type='checkbox' id='phautoreport' "+ this.phdata["phautoreport"] +" value = 'autoreport'/> Auto Report</td> <td><input class='radiocheckbox' type='checkbox' id='phreportnow' value = 'reportnow'/> Report Now</td>"	;
str += "</tr>" ;
str += "</table></div>";
var vm = document.getElementById('div_configph');
vm.innerHTML=str;
}
this.resetSmtpPassword = function(){
if((document.getElementById("phsmtp_pwd").value=="^alreadyset")||
(document.getElementById("phsmtp_username").value==""))
document.getElementById("phsmtp_pwd").value="";
}
this.ClearSMTP = function(){
var vm = document.getElementsByName('configsmtp');
var  phsmtp_parameter = ["phprotocol_smtp","phsmtp_serverip","phsmtp_serverport","phsmtp_username","phsmtp_pwd","phsmtp_emailid","phsmtp_maxsize"];
if(!vm[0].checked){
for(var i = 0; i < phsmtp_parameter.length; i++){
var elt = document.getElementById(phsmtp_parameter[i]);
elt.value = "";
}
}
}
this.ClearHTTPS = function(){
var vm = document.getElementsByName('confighttps');
var  phhttps_parameter = ["phprotocol_https","phhttps_emailid"];
if(!vm[0].checked){
for(var i = 0; i < phhttps_parameter.length; i++){
var elt = document.getElementById(phhttps_parameter[i]);
elt.value = "";
}
}
}
this.validatePH = function(phsmtpconfig){
if (WebUtil.validateIP(phsmtpconfig["phsmtp_serverip"]) || phsmtpconfig["phsmtp_serverip"].length == 0){
alert("Enter a valid IP address");
document.getElementById("phsmtp_serverip").focus();
return;
}else if(!WebUtil.validateEmailID(phsmtpconfig["phsmtp_emailid"]) || phsmtpconfig["phsmtp_emailid"].length == 0){
alert("Enter a valid Email ID");
document.getElementById("phsmtp_emailid").focus();
return;
}else if(WebUtil.isInvalidStr(phsmtpconfig["phsmtp_username"]) && (phsmtpconfig["phsmtp_username"].length > 0 || phsmtpconfig["phsmtp_pwd"].length > 0 )){
alert("Enter a valid User Name");
document.getElementById("phsmtp_username").focus();
return;
}else if(phsmtpconfig["phsmtp_username"].length > 0 &&
(WebUtil.checkInvalidPasswd(document.getElementById("phsmtp_pwd")) || phsmtpconfig["phsmtp_pwd"].length == 0)){
alert("Enter a valid Password");
document.getElementById("phsmtp_pwd").focus();
return;
}else if(!phsmtpconfig["phsmtp_serverport"].match(/^[0-9]+$/) && phsmtpconfig["phsmtp_serverport"].length > 0){
alert("Enter a valid port");
document.getElementById("phsmtp_serverport").focus();
return;
}else if (phsmtpconfig["phsmtp_maxsize"].length > 0 && (!phsmtpconfig["phsmtp_maxsize"].match(/^[0-9]+$/) || phsmtpconfig["phsmtp_maxsize"] > 10 || phsmtpconfig["phsmtp_maxsize"] < 1)) {
alert("Enter a valid maximum size of attachment, between 1 to 10 MB");
document.getElementById("phsmtp_maxsize").focus();
return;
}
return true;
}
this.validatePH_https = function(phhttpsconfig){
if(!WebUtil.validateEmailID(phhttpsconfig["phhttps_emailid"]) || phhttpsconfig["phhttps_emailid"].length == 0){
alert("Enter a valid Email ID");
document.getElementById("phhttps_emailid").focus();
return;
};
return true;
}
this.disableApplyPHButton = function(disable) {
var btn_name = "submit";
var vm       = document.getElementsByName(btn_name);
try {
vm[0].disabled = disable;
if(vm[0].disabled == true) {
WebUtil.startWait("FileManagement.ApplyPH()", true);
} else {
WebUtil.stopWait();
}
} catch(e) { ; }
}
this.issmtpParamChanged=function(phsmtpconfig){
var  phsmtp_parameter = ["phprotocol_smtp","phsmtp_serverip","phsmtp_serverport","phsmtp_username","phsmtp_pwd","phsmtp_emailid","phsmtp_maxsize"];
for(var i = 0; i < phsmtp_parameter.length; i++){
if(phsmtpconfig[phsmtp_parameter[i]]!=this.phdata[phsmtp_parameter[i]])
return true;
}
return false;
}
this.ishttpsParamChanged=function(phhttpsconfig){
var  phhttps_parameter = ["phprotocol_https","phhttps_emailid"];
for(var i = 0; i < phhttps_parameter.length; i++){
if(phhttpsconfig[phhttps_parameter[i]]!=this.phdata[phhttps_parameter[i]])
return true;
}
return false;
}
this.ApplyPH = function(){
var phonehome_now = null;
var phonehome = document.getElementsByName('setphone');
var configsmtp = document.getElementsByName('configsmtp');
var confighttps = document.getElementsByName('confighttps');
var phprotocol = document.getElementsByName('phprotocol');
var cmd = new Array(); var validate = true;
if(phonehome[0].checked)
cmd[cmd.length] = "phonehome enable";
else{
cmd[cmd.length] = "phonehome disable";
}
if(phprotocol[0].checked)
{if(configsmtp[0] && configsmtp[0].checked){
var phsmtpconfig = new Array(); var smtpcmd = "";
var  phsmtp_parameter = ["phprotocol_smtp","phsmtp_serverip","phsmtp_serverport","phsmtp_username","phsmtp_pwd","phsmtp_emailid","phsmtp_maxsize"];
for(var i = 0; i < phsmtp_parameter.length; i++){
var elt = document.getElementById(phsmtp_parameter[i]);
phsmtpconfig[phsmtp_parameter[i]] = elt.value;
}
validate = this.validatePH(phsmtpconfig);
if(!validate){
var btn_name = "submit";
var vm       = document.getElementsByName(btn_name);
try {
vm[0].disabled = false;
WebUtil.stopWait();
}
catch(e) { ; }
return;
}
smtpcmd = "phonehome smtp "+ phsmtpconfig["phsmtp_serverip"];
smtpcmd += " "+ phsmtpconfig["phsmtp_emailid"];
if (phsmtpconfig["phsmtp_username"].length > 0)
smtpcmd += (" user "+ phsmtpconfig["phsmtp_username"] +" pass "+phsmtpconfig["phsmtp_pwd"]);
if (phsmtpconfig["phsmtp_serverport"].length > 0)
smtpcmd += " port "+phsmtpconfig["phsmtp_serverport"];
if (phsmtpconfig["phsmtp_maxsize"] > 0)
smtpcmd += " size "+ phsmtpconfig["phsmtp_maxsize"];
if(this.issmtpParamChanged(phsmtpconfig))
cmd[cmd.length] = smtpcmd;
if(document.getElementById("phautoreport").checked && this.phdata["phautoreport"] == "")
cmd[cmd.length] = "phonehome auto-report";
else if(!(document.getElementById("phautoreport").checked) && (this.phdata["phautoreport"] != ""))
cmd[cmd.length] = "no phonehome auto-report";
if(document.getElementById("phreportnow").checked)
phonehome_now = "phonehome now";
}
else if (configsmtp[0] && !configsmtp[0].checked){
cmd[cmd.length] = "no phonehome smtp";
}
}else
{if(confighttps[0] && confighttps[0].checked){
var phhttpsconfig = new Array(); var httpscmd = "";
var  phhttps_parameter = ["phprotocol_https","phhttps_emailid"];
for(var i = 0; i < phhttps_parameter.length; i++){
var elt = document.getElementById(phhttps_parameter[i]);
phhttpsconfig[phhttps_parameter[i]] = elt.value;
}
validate = this.validatePH_https(phhttpsconfig);
if(!validate){
var btn_name = "submit";
var vm       = document.getElementsByName(btn_name);
try {
vm[0].disabled = false;
WebUtil.stopWait();
}
catch(e) { ; }
return;
}
httpscmd = "phonehome https "+ phhttpsconfig["phhttps_emailid"];
if(this.ishttpsParamChanged(phhttpsconfig))
cmd[cmd.length] = httpscmd;
if(document.getElementById("phautoreport").checked && this.phdata["phautoreport"] == "")
cmd[cmd.length] = "phonehome auto-report";
else if(!(document.getElementById("phautoreport").checked) && (this.phdata["phautoreport"] != ""))
cmd[cmd.length] = "no phonehome auto-report";
if(document.getElementById("phreportnow").checked)
phonehome_now = "phonehome now";
}
else if (confighttps[0] && !confighttps[0].checked){
cmd[cmd.length] = "no phonehome https";
}
}
if(cmd.length>0 && validate){
for(var i=0; i < cmd.length; i++){
var err="";
var xDoc = WebUtil.execXml(WebUtil.execCommandContextXml+"?"+cmd[i]);
var dataNode = xDoc ? WebUtil.getResult(xDoc) : null;
if(WebUtil.isError(dataNode)){
document.getElementById('result').style.color = "red";
document.getElementById('result').innerHTML = (WebUtil.isError(dataNode));
err = "found";
}
if (err == "found") return;
}
if (phonehome_now != null){
var err="";
this.execXmlasync(WebUtil.execFPCliCommandXml+"?"+phonehome_now);
if (this.rSession.isTimerStarted() == false){
this.rSession.go();
}
}else {
this.phonehome();
document.getElementById('result').style.color = "Blue";
document.getElementById('result').innerHTML = "Operation executed successfully";
}
}
}
this.setCfgMode = function() {
WebUtil.execXml(WebUtil.execFPCliCommandXml+"?conf t");
}
this.execXmlasync = function(url){
var self = this;
var httprequest = JsxwXmlRpc.createXMLHttpRequest();
if (httprequest == null){
alert ("XmlHttpRequest object is not available!");
return null;
}
if(url.indexOf(WebUtil.execCommandContextXml)!=-1)
url+="@@"+new Date().getTime();
try{
url=WebUtil.encodeUrlXtra(url);
httprequest.onreadystatechange=function(){
if (httprequest.readyState==4){
var dataNode = WebUtil.getResult(httprequest.responseXML);
var err = "";
if(WebUtil.isError(dataNode)){
document.getElementById('result').style.color = "red";
document.getElementById('result').innerHTML = (WebUtil.isError(dataNode));
err = "found";
}
self.disableApplyPHButton(false);
if (err == "found"){
self.rSession.stopTimer(true);
return};
self.phonehome();
document.getElementById('result').style.color = "Blue";
document.getElementById('result').innerHTML = "Operation executed successfully";
self.rSession.stopTimer(true);
}
}
httprequest.open ("GET", url, true);
httprequest.send (null);
}catch (e){
var errMsg = e.message ? e.message : e;
if(!errMsg.match("The download of the specified resource has failed"))
alert ("can't query: " + errMsg);
self.rSession.stopTimer(true)
return null;
}
}
}
FileManagement=new FileManagement();
function ResetToFactoryDefaults()
{
this.html=null;
this.getHeaderHTML=function()
{
ArciNavList.setActive('FD');
this.htmltext="<h2 class='sectiontitle'> <em>"+WebUtil.switchKeyword+" > </em> Clear Config</h2>";
this.htmltext+=" <div align='left'> <DIV class=confirmcontainer ><DIV class=containerheader><div align='left'> <H3>Confirm</H3></div> </DIV>";
this.htmltext+=" <div align='left'>This erases the "+WebUtil.switchKeyword+" Configuration and will return the "+WebUtil.switchKeyword+" to its factory default state. This action does not remove the persistent state data maintained in the switch and reboots the switch after erasing the configuration.</div>" ;
this.htmltext+="<P></P>";
this.htmltext+="<div align='right'> <input type='button' value='Continue' name='Continue' class='button' onClick='ResetToFactoryDefaults.submit()' >" + " " +"<input type='button' value='Cancel ' name='upcancel' class='button' onClick='ResetToFactoryDefaults.cancel()'> </div>";
this.htmltext+="</div> </div> ";
this.htmltext+="<div id='status'> </div>";
var vm = WebUtil.show ('displayArea', true);
vm.innerHTML=this.htmltext;
WebUtil.stopWait();
}
this.submit=function()
{
if(confirm("Are you sure you want to reset the switch configuration to Factory DefaultState?"))
{
var xDoc = WebUtil.execXml ("/screens/cmnutil/resetToFactoryDefaultsWeb.xml");
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode))
{
msg="Configuration did not go through";
colour="Red";
BootInformation.resultstatus(colour,msg);
return;
}
var msg="Operation executed successfully. Rebooting the "+WebUtil.switchKeyword+"....";
colour="Blue";
BootInformation.resultstatus(colour,msg);
WebUtil.execXmlNoCheck ("/screens/cmnutil/upgradeImageReboot.xml");
}
}
this.cancel=function()
{
var vm = WebUtil.show ('displayArea', true);
vm.innerHTML=" ";
}
}
ResetToFactoryDefaults =new ResetToFactoryDefaults();
function SwitchReboot()
{
this.html=null;
this.rebootflag=0;
this.seconds=null;
this.timerid=null;
this.isActionAllowed = null;
var oemString = (oem_shortname.toLowerCase().match("alcatel"))?"Switch":"Controller";
var choice = [
{
"gclass": "",
"glink": "/screens/switch/switch_action.html?mode=reboot",
"glabel": oemString+" Reboot",
"glicense": true
},
{
"gclass": "",
"glink": "/screens/switch/switch_action.html?mode=bocReboot",
"glabel": "Branch "+oemString+" Reboot",
"glicense": true
}
];
this.getHeaderHTML=function()
{
this.isActionAllowed = FileManagement.isActionAllowed();
ArciNavList.setActive('RS');
this.htmltext ="<h2 class='sectiontitle'> <em>"+WebUtil.switchKeyword+"  > </em> Reboot "+WebUtil.switchKeyword+"</h2>";
choice[0].gclass = ConfigSwitchHeader.classStr;
if ( WebUtil.isMaster("string") != "Master" )  {
choice[1].glicense = false;
}
this.htmltext+= ConfigSwitchHeader.createTabs("reboot", choice);
this.htmltext+= "<div id='tabcontentscontainer'>";
this.htmltext+=" <div align='left'> <DIV class=confirmcontainer ><DIV class=containerheader><div align='left'> <H3>Confirm</H3></div> </DIV>";
this.htmltext+= "<table class='datatable' cellspacing=0 cellpadding=10 >";
this.htmltext+="<tr align='left'> <td class=labelcell>  Save Current Configuration Before Reboot ?</div></td> <td> <div align='left'> <input class=radiocheckbox type = radio index='1' name='config' value='en' checked>Yes   <input class=radiocheckbox type = radio index='1' name='config' value='de'>No</td></tr>" ;
this.htmltext+="<tr align='right'> <td colspan='2'><input type='button' value='Continue' name='submit' class='button' onClick='SwitchReboot.submit()' >" + " " +"<input type='button' value='Cancel ' name='upcancel' class='button' onClick='SwitchReboot.cancel()'> </td></tr>";
this.htmltext+="</table> </div> </div><br><div id ='add'> </div>";
this.htmltext+="<div id='status'></div></div>" ;
var vm = WebUtil.show ('displayArea', true);
if (vm) {
vm.innerHTML=this.htmltext;
}
WebUtil.stopWait();
}
this.getBoCHeaderHTML=function()
{
if ( WebUtil.isMaster("string") != "Master" )  {
ProgressBar.aboutHTML();
return;
}
choice[0].gclass = "";
this.isActionAllowed = FileManagement.isActionAllowed();
ArciNavList.setActive('RS');
var cmd = "show switches";
var xDoc = WebUtil.execXml(WebUtil.execCommandContextXml + "?" + cmd);
var dataNode = (xDoc != null) ? WebUtil.getResult(xDoc) : null;
if (WebUtil.isError(dataNode)) {
alert(WebUtil.isError(dataNode));
return;
}
var dis = "disabled='disabled;'"
var tbl = WebUtil.parseCliTable(xDoc);
var opt = "";
var branchFlag = false;
var len = tbl[0].rows.length;
for (var i = 0; i < len; i++) {
if ((tbl[0].rows[i][3]).toLowerCase() == "branch" ) {
if(!branchFlag){
dis = "";
opt +="<option value='all'>All Branch "+oemString+"</option>";
branchFlag = true;
}
var name = tbl[0].rows[i][1];
var ip  = tbl[0].rows[i][0];
if (name) {
var val = name +" -- "+ ip;
opt += "<option value="+ip+">"+val+"</option>"
} else {
opt += "<option value="+ip+">"+ip+"</option>"
}
}
}
choice[1].gclass = ConfigSwitchHeader.classStr;
this.htmltext ="<h2 class='sectiontitle'> <em>"+WebUtil.switchKeyword+"  > </em> Reboot Branch "+WebUtil.switchKeyword+"</h2>";
this.htmltext += ConfigSwitchHeader.createTabs("bocReboot", choice);
this.htmltext+= "<div id='tabcontentscontainer'>";
this.htmltext+= "<div id='BoCtabcontentscontainer'>";
this.htmltext+= "<table class='datatable' cellspacing=0 cellpadding=10 >";
this.htmltext+="<tr align='left'> <td class=labelcell>Reload Branch "+oemString+"</td> <td><select id='bocip'>"+opt+"</select></td></tr>" ;
this.htmltext+="<tr align='right'> <td colspan='2'><input type='button' value='Apply' "+dis+" name='submit' class='button' onClick='SwitchReboot.reloadBoC()' ></td></tr>";
this.htmltext+="</table>";
this.htmltext+="</div>";
this.htmltext+="<div id='status'></div></div>" ;
var vm = WebUtil.show ('displayArea', true);
if (vm) {
vm.innerHTML=this.htmltext;
}
WebUtil.stopWait();
}
this.reloadBoC = function() {
var val = document.getElementById("bocip").value;
if (val != "all") {
val = "ip-address "+val;
}
var st = document.getElementById("status");
var xDoc = WebUtil.execXml(WebUtil.execCommandContextXml + "?boot boc " + val);
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult(xDoc);
if (WebUtil.isError(dataNode)) {
st.innerHTML = WebUtil.isError(dataNodel);
st.style.color = "red";
} else {
st.style.color = "blue";
st.innerHTML = "Operation Performed Successfully.";
}
}
this.getPeerSup = function()
{
var xDoc = WebUtil.execXml ("/screens/cmnutil/getSupInfo.xml");
var dataNode = WebUtil.getResult (xDoc);
for(n=0;n<dataNode.childNodes.length;n++) {
var nodeName=dataNode.childNodes[n].nodeName;
if(nodeName!='peer')
continue;
if(dataNode.childNodes[n].firstChild.nodeValue.indexOf('Absent')!=-1)
return null;
else
return dataNode.childNodes[n].firstChild.nodeValue;
}
return null;
}
this.getPeerHeaderHTML=function()
{
if(!this.getPeerSup()) {
alert("The "+WebUtil.switchKeyword+" does not have a peer supervisory card");
return;
}
ArciNavList.setActive('PR');
if(!confirm("Are you sure you want to reboot the Peer Supervisor Card?"))
return;
this.rebootflag=0;
SwitchReboot.seconds=10;
this.rebootTimer=null;
this.timerid=null;
this.htmltext="<h2 class='sectiontitle'> <em> "+WebUtil.switchKeyword+" > </em> Reboot Peer Supervisor Card</h2>";
this.htmltext+="  <div align='left'> <DIV class=confirmcontainer >  <DIV class=containerheader>    <div align ='left'>  <H3>Reboot Countdown</H3></div></DIV>";
this.htmltext+="<P> </P>" ;
this.htmltext+="<div align='left'>Rebooting the Peer Supervisor Card in   <input type='text' name='rebootseconds' size='1' value='10' disabled>  seconds</div>";
this.htmltext+="<P> </P>" ;
this.htmltext+="<center><input type ='button' name='cancel' value='Cancel Reboot' class='button' onClick='SwitchReboot.rebootCancel(1)'> </center>";
this.htmltext+="</table></div> </div><br><div id ='add'> </div>";
this.timerid=setInterval('SwitchReboot.rebootsec()',1000);
this.rebootTimer=setInterval('SwitchReboot.rebootpeer()' ,10000);
var vm = WebUtil.show ('displayArea', true);
vm.innerHTML=this.htmltext;
WebUtil.stopWait();
}
this.submit=function()
{
if(this.isActionAllowed == false) {
str = "No permission to execute opcode/program";
BootInformation.resultstatus("red", str);
return;
}
this.rebootflag=0;
SwitchReboot.seconds=10;
this.rebootTimer=null;
this.timerid=null;
var config=document.getElementsByName('config')[0];
if(config.checked==true)
{
javascript:void(ArciHelper.commitChanges());
}
this.htmltext="  <div align='left'> <DIV class=confirmcontainer >  <DIV class=containerheader>    <div align ='left'>  <H3>Reboot Countdown</H3></div></DIV>";
this.htmltext+="<P> </P>" ;
this.htmltext+="<div align='left'>Rebooting the "+WebUtil.switchKeyword+" in   <input type='text' name='rebootseconds' size='1' value='10' disabled>  seconds</div>";
this.htmltext+="<P> </P>" ;
this.htmltext+="<center><input type ='button' name='cancel' value='Cancel Reboot' class='button' onClick='SwitchReboot.rebootCancel()'> </center>";
this.htmltext+="</table></div> </div>";
this.timerid=setInterval('SwitchReboot.rebootsec()',1000);
this.rebootTimer=setInterval('SwitchReboot.reboot()',10000);
var vm=document.getElementById ('add');
vm.innerHTML=this.htmltext;
}
this.rebootsec=function()
{
if(SwitchReboot == null)
return;
SwitchReboot.seconds=SwitchReboot.seconds-1;
var seconds=document.getElementsByName('rebootseconds')[0];
if(seconds == null)
return;
seconds.value=SwitchReboot.seconds;
if(SwitchReboot.seconds==1)
clearInterval(this.timerid);
}
this.back_to_login = function()
{
WebUtil.execXmlNoCheck ("/screens/cmnutil/upgradeImageReboot.xml");
location.href = "/blogout.html";
}
this.reboot=function()
{
clearInterval(this.timerid);
clearInterval(this.rebootTimer);
var vm=document.getElementById ('add');
vm.innerHTML="";
var msg=WebUtil.switchKeyword+" is rebooting.  Please log in again in a few minutes.";
colour="Blue";
BootInformation.resultstatus(colour,msg);
this.redir_timer = setTimeout('SwitchReboot.back_to_login()', 2000);
}
this.rebootpeer=function()
{
clearInterval(this.timerid);
clearInterval(this.rebootTimer);
var xDoc=WebUtil.execXml ("/screens/cmnutil/peerReset.xml");
alert("Successfully rebooted the peer supervisor card");
return;
}
this.rebootCancel=function(peer)
{
clearInterval(this.timerid);
clearInterval(this.rebootTimer);
if(peer!=null) return;
this.htmltext= "";
var vm=document.getElementById ('add');
vm.innerHTML=this.htmltext;
var msg="Reboot "+WebUtil.switchKeyword+" Cancel";
colour="Blue";
BootInformation.resultstatus(colour,msg);
}
this.cancel=function()
{
var vm = WebUtil.show ('displayArea', true);
vm.innerHTML=" ";
}
}
SwitchReboot= new SwitchReboot();
function BootInformation()
{
this.htmltext=null;
this.bootpartition=null;
this.configfile=null;
this.partObj = null;
this.getHeaderHTML=function()
{
this.partObj = [ImageMgmt.get_value(0), ImageMgmt.get_value(1)];
var version = "";
if(this.partObj[0].softwareVersion.match(new RegExp(/^(.*) (.*)$/))) {
version = RegExp.$2;
if(version.match(new RegExp(/^(.*)\.(.*)\.(.*)\.(.*)$/))) {
this.partObj[0].majVer = parseInt(RegExp.$1);
this.partObj[0].minVer = parseInt(RegExp.$2);
this.partObj[0].maiRel = parseInt(RegExp.$3);
this.partObj[0].patch  = parseInt(RegExp.$4);
}
}
if(this.partObj[1].softwareVersion.match(new RegExp(/^(.*) (.*)$/))) {
version = RegExp.$2;
if(version.match(new RegExp(/^(.*)\.(.*)\.(.*)\.(.*)$/))) {
this.partObj[1].majVer = parseInt(RegExp.$1);
this.partObj[1].minVer = parseInt(RegExp.$2);
this.partObj[1].maiRel = parseInt(RegExp.$3);
this.partObj[1].patch  = parseInt(RegExp.$4);
}
}
ArciNavList.setActive('BP');
this.htmltext="<h2 class='sectiontitle'> <em>"+WebUtil.switchKeyword+" > </em> Boot Parameters</h2>";
this.htmltext+="<div id='boot-information' class='genericcontainer'>";
this.htmltext+="<table class='datatable' cellspacing=0 cellpadding=10 >" ;
var xDoc = WebUtil.execXml ("/screens/cmnutil/showBootWeb.xml");
dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode))
{
var msg=WebUtil.isError(dataNode);
colour="Red";
this.resultstatus(colour,msg);
return;
}
var partition=dataNode.childNodes[0];
var bootpartition=partition.firstChild.nodeValue;
var filevar=dataNode.childNodes[1];
var fileval=filevar.firstChild.nodeValue;
var index=fileval.lastIndexOf('/');
this.configfile=fileval.substring(index+1);
var index=this.configfile.indexOf('\n');
if (index!=-1)
this.configfile=this.configfile.substring(0,index);
this.o_cfgfile = this.configfile;
var xDocfilelist = WebUtil.execXml ("/screens/cmnutil/showlsOutput.xml");
dataNodefilelist = null;
if (xDoc != null)
dataNodefilelist = WebUtil.getResult (xDocfilelist);
if (WebUtil.isError (dataNodefilelist))
{
msg="Error in showlsOutput";
colour="Red";
this.resultstatus(colour,msg);
return;
}
var filelistvar=dataNodefilelist.getElementsByTagName("config");
var filelistval= WebUtil.nodeToString(filelistvar[0]);
var filelist=filelistval.split('\n');
if(bootpartition=="PARTITION0")
{
this.htmltext+="<tr align='left'> <td class='labelcell'> <div align='left'> Boot Partition </div></td><td><b> Partition 0 </b></td> <td><div align='left'> <input type = radio class='radiocheckbox' index='1' name='BootPartition' value='en' checked >Partition 0  <input type = radio class='radiocheckbox' index='1' name='BootPartition' value='de' > Partition 1</div> </td></tr>" ;
this.bootpartition="0";
this.o_bootpart = 0;
}
else
{
this.htmltext+="<tr align='left'> <td class='labelcell'> <div align='left'> Boot Partition </div></td><td><b> Partition 1 </b></td> <td> <div align='left'> <input type = radio class='radiocheckbox' index='1' name='BootPartition' value='en'>Partition 0  <input type = radio class='radiocheckbox' index='1' name='BootPartition' value='de' checked >Partition 1</div> </td></tr>" ;
this.bootpartition="1";
this.o_bootpart = 1;
}
this.htmltext+="<tr align='left'> <td class='labelcell'> <div align='left'> Configuration File </div></td><td><b>" + this.configfile +" </b></td>  <td> <div align='left'><select name= 'configfile' size ='1' >";
for(var i=0;i<filelist.length-1; i++)
{
if(this.configfile==filelist[i])
this.htmltext+="<option selected value='" + filelist[i] + "'>" + filelist[i] + "</option>";
else
this.htmltext+="<option value='" + filelist[i] + "'>" + filelist[i] + "</option>";
}
this.htmltext+="</select> </div> </td></tr>" ;
this.htmltext+="<tr ><td colspan='4' align='right'> <input type='button' value='Apply' name='submit' class='button' onClick='BootInformation.submit()' ></td></tr>";
this.htmltext+="</table></div> ";
this.htmltext+="<div id='status'> </div> ";
var vm = WebUtil.show ('displayArea', true);
vm.innerHTML=this.htmltext;
WebUtil.sortOptions(document.getElementsByName("configfile")[0]);
WebUtil.stopWait();
}
this.submit=function()
{
var errmsg = "";
if(FileManagement.isActionAllowed() == false){
errmsg = "No permission to execute opcode/program";
this.resultstatus("red", errmsg);
return false;
}
var bootpartition=document.getElementsByName('BootPartition')[0];
if(bootpartition.disabled==false)
{
if(bootpartition.checked==true)
this.bootpartition="0";
else
this.bootpartition="1";
}
var configfile=document.getElementsByName('configfile')[0];
if    (configfile.disabled==false)
{
for(var i=0;i<configfile.options.length;i++)
{
if(configfile.options[i].selected)
{
this.configfile=configfile.value;
}
}
}
var bootCmd = "boot system partition "+this.bootpartition;
var cfgCmd  = "boot config-file \""+this.configfile+"\"";
var newPart = this.partObj[this.bootpartition];
var oldPart = this.partObj[this.o_bootpart];
var flag    = false;
if(newPart.majVer > oldPart.majVer) {
flag = this.doUpgrade(bootCmd, cfgCmd);
} else if(newPart.majVer == oldPart.majVer) {
if(newPart.minVer > oldPart.minVer) {
flag = this.doUpgrade(bootCmd, cfgCmd);
} else if(newPart.minVer < oldPart.minVer) {
flag = this.doDowngrade(bootCmd, cfgCmd);
} else {
if(this.bootpartition != this.o_bootpart)
flag = this.execBootChg(bootCmd);
else
flag = true;
if(this.configfile != this.o_cfgfile && flag)
flag = this.execCfgChg(cfgCmd);
}
} else {
flag = this.doDowngrade(bootCmd, cfgCmd);
}
if(flag) {
BootInformation.getHeaderHTML();
var msg="Operation executed successfully";
colour="Blue";
this.resultstatus(colour,msg);
}
}
this.execBootChg = function(bootCmd) {
var errmsg = "";
if(FileManagement.isActionAllowed() == false){
errmsg = "No permission to execute opcode/program";
this.resultstatus("red", errmsg);
return false;
}
var xDoc = WebUtil.execXml(WebUtil.execFPCliCommandXml+"?"+bootCmd);
var node = (xDoc) ? WebUtil.getResult(xDoc) : null;
errmsg = WebUtil.isError(node)
if(errmsg) {
this.resultstatus("red", errmsg);
return false;
}
return true;
}
this.execCfgChg = function(cfgCmd) {
xDoc = WebUtil.execXml(WebUtil.execFPCliCommandXml+"?"+cfgCmd);
node = (xDoc) ? WebUtil.getResult(xDoc) : null;
if((errmsg = WebUtil.isError(node))) {
this.resultstatus("red", errmsg);
return false;
}
return true;
}
this.doUpgrade = function(bootCmd, cfgCmd) {
if(this.execBootChg(bootCmd))
return this.execCfgChg(cfgCmd);
}
this.doDowngrade = function(bootCmd, cfgCmd) {
if(this.execCfgChg(cfgCmd))
return this.execBootChg(bootCmd);
}
this.cancel=function()
{
var vm = WebUtil.show ('displayArea', true);
vm.innerHTML=" ";
}
this.resultstatus=function(colour,msg)
{
this.htmltext="<font color = " + colour + " size ='2' > " + WebUtil.sgmlEntityEncode(msg)   ;
var vm=document.getElementById ('status');
vm.innerHTML=this.htmltext;
}
}
BootInformation= new BootInformation();
function DbSync()
{
this.html = null;
this.refresh = null;
this.timer_running = 0;
this.getHeaderHTML = function()
{
var dataNode = null;
ArciNavList.setActive('BD');
this.htmltext="<h2 class='sectiontitle'> <em>"+WebUtil.switchKeyword+" > </em> Synchronize Database</h2>";
var xDoc = WebUtil.execXml (WebUtil.execCommandContextXml + "?show database synchronize");
if (xDoc != null) {
dataNode = WebUtil.getResult (xDoc);
}
if (!WebUtil.isError (dataNode)) {
this.htmltext += " <div align='left'> <DIV class=genericcontainer ><DIV class=containerheader><div align='left'> <H1>Synchronization Status</H1></div> </DIV>";
for (var n = dataNode.firstChild; n != null;
n = n.nextSibling) {
if(!n.firstChild.nodeValue.match(new RegExp("(.*)RF plan data(.*)"))){
this.htmltext += n.firstChild.nodeValue;
this.htmltext += "<br>";
}
}
} else {
this.htmltext += "Error retrieving synchronization information.<br>"
}
this.htmltext+="<P></P>";
this.htmltext+="<div align='center'> <input type='button' value='Sync' name='dbsync' class='button' onClick='DbSync.submit()' >" + " " +"<input type='button' value='<<Back ' name='upcancel' class='button' onClick='DbSync.cancel()'> </div>";
this.htmltext+="</div> </div> ";
this.htmltext+="<div id='status'> </div>";
var vm = WebUtil.show ('displayArea', true);
vm.innerHTML=this.htmltext;
this.refresh = setTimeout("DbSync.getHeaderHTML(0)", 120000);
this.timer_running = 1;
WebUtil.stopWait();
}
this.submit=function()
{
if(confirm("Are you sure you want to synchronize the switch database?"))
{
var xDoc = WebUtil.execXml (WebUtil.execCommandContextXml + "?exit $ database synchronize");
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode))
{
msg=WebUtil.isError(dataNode);
colour="Red";
BootInformation.resultstatus(colour,msg);
clearTimeout(this.refresh);
this.timer_running = 0;
return;
}
if (this.timer_running == 0)
{
this.refresh = setTimeout("DbSync.getHeaderHTML(0)", 5000);
this.timer_running = 1;
}
}
}
this.cancel=function()
{
var vm = WebUtil.show ('displayArea', true);
vm.innerHTML=" ";
clearTimeout(this.refresh);
this.timer_running = 0;
location.href="/screens/switch/switch_action.html?mode=default";
}
}
DbSync = new DbSync();
function WmsDB()
{
this.html = null;
this.import_db = function()
{
if (!confirm("This will overwrite the WMS DB.  Proceed?"))
{
return;
}
var name = prompt("Please enter the name of the file to import", "");
if (name == null || (name = HtmlHS.trim(name)) == null ||
name.length <= 0) {
alert("Invalid name entered; the database will not be imported.");
return false;
}
var id = escape(name);
var xDoc1 = WebUtil.execXml(WebUtil.execCommandContextXml+"?exit $ wms import-db " + id);
var dataNode1 = null;
if (xDoc1 != null)
{
dataNode1 = WebUtil.getResult (xDoc1);
}
if (WebUtil.isError (dataNode1))
{
var z = WebUtil.isError(dataNode1);
if (z.match("complete"))
{
alert (z);
}
else
{
alert (WebUtil.isError (dataNode1));
return;
}
}
else
{
var z = "";
for (var n = dataNode1.firstChild; n != null;
n = n.nextSibling) {
z += n.firstChild.nodeValue;
z += ". ";
}
alert(z);
}
}
this.export_db = function()
{
var name = prompt("Please enter the name of the file to export", "");
if (name == null || (name = HtmlHS.trim(name)) == null ||
name.length <= 0) {
alert("Invalid name entered; the database will not be exported.");
return false;
}
var id = escape(name);
var xDoc1 = WebUtil.execXml(WebUtil.execCommandContextXml+"?exit $ wms export-db " + id);
var dataNode1 = null;
if (xDoc1 != null)
{
dataNode1 = WebUtil.getResult (xDoc1);
}
if (WebUtil.isError (dataNode1))
{
var z = WebUtil.isError(dataNode1);
if (z.match("Successfully"))
{
alert (z);
}
else
{
alert ("Error while exporting database:"+WebUtil.isError (dataNode1));
return;
}
}
else
{
var z = "";
for (var n = dataNode1.firstChild; n != null;
n = n.nextSibling) {
z += n.firstChild.nodeValue;
z += ". ";
}
alert(z);
}
}
this.reinit = function()
{
if (!confirm("WMS Database will be re-initialized.Do you want to proceed with this action?")) {
return;
} else {
var xDoc1 = WebUtil.execXml(WebUtil.execCommandContextXml+"?exit $ wms reinit-db");
var dataNode1 = null;
if (xDoc1 != null)
{
dataNode1 = WebUtil.getResult (xDoc1);
}
if (WebUtil.isError (dataNode1))
{
var z = WebUtil.isError(dataNode1);
if (z.match("Successfully"))
{
alert (z);
}
else
{
alert ("Error while repairing database:"+WebUtil.isError (dataNode1));
}
}
else
{
var z = "";
for (var n = dataNode1.firstChild; n != null;
n = n.nextSibling) {
z += n.firstChild.nodeValue;
z += ". ";
}
alert(z);
}
}
}
this.clean = function()
{
if (!confirm("This will clean the WMS DB.  Proceed?")) {
return;
} else {
var xDoc1 = WebUtil.execXml(WebUtil.execCommandContextXml+"?exit $ wms clean-db");
var dataNode1 = null;
if (xDoc1 != null)
{
dataNode1 = WebUtil.getResult (xDoc1);
}
if (WebUtil.isError (dataNode1))
{
var z = WebUtil.isError(dataNode1);
if (z.match("Successfully"))
{
alert (z);
}
else
{
alert ("Error while cleaning the database:"+WebUtil.isError (dataNode1));
}
}
else
{
alert(dataNode1.childNodes[0].childNodes[0].nodeValue);
var z = "";
for (var n = dataNode1.firstChild; n != null;
n = n.nextSibling) {
z += n.firstChild.nodeValue;
z += ". ";
}
}
}
}
this.cancel = function()
{
location.href="/screens/switch/switch_action.html?mode=default";
}
this.getHeaderHTML = function()
{
var dataNode = null;
this.htmltext="<h2 class='sectiontitle'> <em>WLAN > </em> WMS DB Maintenance</h2>";
this.htmltext += "<DIV id=\"advcontainer\" class='genericcontainer'>";
this.htmltext += "&nbsp;&nbsp;<input class='button' type='button' " + WebUtil.isMaster() + "value='Export' onclick='WmsDB.export_db()'>";
this.htmltext += "&nbsp;&nbsp;<input class='button' type='button' " + WebUtil.isMaster() + "value='Import' onclick='WmsDB.import_db()'>";
this.htmltext += "&nbsp;&nbsp;<input class='button' type='button' " + WebUtil.isMaster() + "value='Clean old entries' onclick='WmsDB.clean()'>";
this.htmltext += "&nbsp;&nbsp;<input class='button' type='button' " + WebUtil.isMaster() + "value='Re-initialize Database' onclick='WmsDB.reinit()'>";
this.htmltext+="&nbsp;&nbsp;<input type='button' value='<<Back ' name='upcancel' class='button' onClick='WmsDB.cancel()'>";
this.htmltext += "</div>";
var vm = WebUtil.show ('displayArea', true);
vm.innerHTML=this.htmltext;
WebUtil.stopWait();
ArciNavList.setActive('WMS');
}
}
WmsDB = new WmsDB();
function License()
{
this.htmltext=null;
this.refresher = null;
this.import_db = function()
{
if (!confirm("This will overwrite the License DB.  Proceed?"))
{
return;
}
var name = prompt("Please enter the name of the file to import", "");
if (name==''||(name = HtmlHS.trim(name)) == null ||
name.length <= 0) {
return false;
}
var id = escape(name);
var xDoc1 = WebUtil.execXml(WebUtil.execCommandContextXml+"?exit $ license import " + id);
var dataNode1 = null;
if (xDoc1 != null)
{
dataNode1 = WebUtil.getResult (xDoc1);
}
if (WebUtil.isError (dataNode1))
{
var z = WebUtil.isError(dataNode1);
if (z.match("complete"))
{
alert (z);
}
else
{
alert (WebUtil.isError (dataNode1));
return;
}
}
else
{
var z = "";
for (var n = dataNode1.firstChild; n != null; n = n.nextSibling)
{
z += n.firstChild.nodeValue;
z += ". ";
}
alert(z);
}
License.reset();
License.getLic();
}
this.report = function()
{
var name = prompt("Please enter the name of the file for the report", "");
if (name ==''||name == null || (name = HtmlHS.trim(name)) == null ||
name.length <= 0) {
return false;
}
var id = escape(name);
var xDoc1 = WebUtil.execXml(WebUtil.execCommandContextXml+"?exit $ license report " + id);
var dataNode1 = null;
if (xDoc1 != null)
{
dataNode1 = WebUtil.getResult (xDoc1);
}
if (WebUtil.isError (dataNode1))
{
var z = WebUtil.isError(dataNode1);
if (z.match("Successfully"))
{
alert (z);
}
else
{
alert ("Error while generating the report:"+WebUtil.isError (dataNode1));
return;
}
}
else if(dataNode1)
{
var z = "";
for (var n = dataNode1.firstChild; n != null;
n = n.nextSibling) {
z += n.firstChild.nodeValue;
z += ". ";
}
alert(z);
}
License.reset();
License.getLic();
}
this.export_db = function()
{
var name = prompt("Please enter the name of the file to export", "");
if (name =='' || name == null || (name = HtmlHS.trim(name)) == null ||
name.length <= 0) {
return false;
}
var id = escape(name);
var xDoc1 = WebUtil.execXml(WebUtil.execCommandContextXml+"?exit $ license export " + id);
var dataNode1 = null;
if (xDoc1 != null)
{
dataNode1 = WebUtil.getResult (xDoc1);
}
if (WebUtil.isError (dataNode1))
{
var z = WebUtil.isError(dataNode1);
if (z.match("Successfully"))
{
alert (z);
}
else
{
alert ("Error while exporting database:"+WebUtil.isError (dataNode1));
return;
}
}
else
{
var z = "";
for (var n = dataNode1.firstChild; n != null;
n = n.nextSibling) {
z += n.firstChild.nodeValue;
z += ". ";
}
alert(z);
}
License.reset();
License.getLic();
}
this.repair_db = function()
{
if (!confirm("This will re-create the database.  All licenses will need to be reinstalled.  Proceed?")) {
return;
} else {
var xDoc1 = WebUtil.execXml(WebUtil.execCommandContextXml+"?license fix-database");
var dataNode1 = null;
if (xDoc1 != null)
{
dataNode1 = WebUtil.getResult (xDoc1);
}
if (WebUtil.isError (dataNode1))
{
var z = WebUtil.isError(dataNode1);
if (z.match("Successfully"))
{
alert (z);
}
else
{
alert ("Error while repairing database:"+WebUtil.isError (dataNode1));
}
}
else
{
var z = "";
for (var n = dataNode1.firstChild; n != null;
n = n.nextSibling) {
z += n.firstChild.nodeValue;
z += ". ";
}
alert(z);
}
}
License.reset();
License.getLic();
}
this.del_lic = function(lic)
{   var licStr = lic.trim();
var command = "exit $ license del \"" + WebUtil.fixpasswdCMD(licStr) + "\"";
var answer = confirm ("Are you sure you want to delete the license?");
if (!answer) {
return;
}
xDoc = WebUtil.execXml (WebUtil.execCommandContextXml + "?" + command);
var dataNode =  WebUtil.getResult(xDoc);
if (dataNode != null)
{
alert (WebUtil.isError(dataNode));
}
License.reset();
License.getLic();
}
this.en_lic = function(lic)
{   var licStr = lic.trim();
var command = "license enable \"" + WebUtil.fixpasswdCMD(licStr) + "\"";
var answer = confirm ("Are you sure you want to enable the license?");
if (!answer) {
return;
}
xDoc = WebUtil.execXml (WebUtil.execCommandContextXml + "?" + command);
var dataNode =  WebUtil.getResult(xDoc);
if (dataNode != null)
{
alert (WebUtil.isError(dataNode));
}
License.reset();
License.getLic();
}
this.dis_lic = function(lic)
{   var licStr = lic.trim();
var command = "license disable \"" + WebUtil.fixpasswdCMD(licStr) + "\"";
var answer = confirm ("Are you sure you want to disable the license?");
if (!answer) {
return;
}
xDoc = WebUtil.execXml (WebUtil.execCommandContextXml + "?" + command);
var dataNode =  WebUtil.getResult(xDoc);
if (dataNode != null)
{
alert (WebUtil.isError(dataNode));
}
License.reset();
License.getLic();
}
this.add_lic = function()
{
var vm = document.getElementsByName('nkey')[0];
var lic = vm.value;
if (lic == null || lic == "") {
alert("Please enter a license");
return;
}
var licStr = lic.trim();
var command = "exit $ license add \"" + WebUtil.fixpasswdCMD(licStr) + "\"";
var answer = confirm ("Are you sure you want to add the license?");
if (!answer) {
return;
}
xDoc = WebUtil.execXml (WebUtil.execCommandContextXml + "?" + command);
var dataNode =  WebUtil.getResult(xDoc);
if (dataNode != null)
alert(WebUtil.isError(dataNode));
else
alert ("Key: " + lic + " is not valid\nPlease enter valid key.")
License.reset();
License.getLic();
}
this.reset = function()
{
div = WebUtil.nonConfigShow("results", true);
div.innerHTML = "";
div = WebUtil.nonConfigShow("results", false);
WebUtil.nonConfigShow("results", true);
}
this.getUserLicenseUsage = function(node) {
if(!node) return new Array();
var dataNode = node.getElementsByTagName("r");
var licObj = new Array();
for(var i=0; i<dataNode.length; i++) {
if(!dataNode[i].childNodes || dataNode[i].childNodes.length != 2) {
continue;
}
if(!dataNode[i].childNodes[0].firstChild || !dataNode[i].childNodes[1].firstChild) {
continue;
}
var attr = dataNode[i].childNodes[0].firstChild.nodeValue;
var str = dataNode[i].childNodes[1].firstChild.nodeValue;
licObj[attr] = str;
}
return licObj;
}
this.getLic = function()
{
var cmd = "show license-usage ap,show license verbose,show keys,show license-serno,show license-usage user,show license-usage xSec";
var xDoc = WebUtil.execXml(WebUtil.execCommandsContextXml+"?"+cmd);
var dataNodes = WebUtil.getResults(xDoc);
var node = new Array();
node["ap_lic"]  = dataNodes[0];
node["lic_ver"] = dataNodes[1];
node["keys"]    = dataNodes[2];
node["lic_ser"] = dataNodes[3];
node["user_lic"] = dataNodes[4];
node["xsec_lic"] = dataNodes[5];
var userUsage = this.getUserLicenseUsage(node["user_lic"]);
var xsecUsage = this.getUserLicenseUsage(node["xsec_lic"]);
var serno = node["lic_ser"].childNodes[0].childNodes[0].nodeValue;
var vm = document.getElementsByName('nkey')[0];
var s = "";
if (vm)
{
vm.value="";
}
s += "<DIV id='licenseinfo1' class='groupcontainer'>";
s += "<DIV class='groupcontainerheader'><H3>License Information</H3></DIV>";
s += "<TABLE><TR><TD valign='top'>";
s += "<TABLE class='datatable' id='supertable'><TBODY>";
s += "<TR><TD valign='top'><DIV class='genericcontainer' id='keyinfo'>";
s += "<DIV class='containerheader'><H3>Service Status and Current Limits</H3></DIV>";
if (null != node["keys"])
{
var mr = WebUtil.parseCliTable(node["keys"]);
s += "<TABLE class='datatable' id='keytable'><TBODY>";
var i;
for (i = 0; i < mr[0].rows.length; i++)
{
s += "<TR><TD class='labelcell' width='60%'>" + mr[0].rows[i][0] + "</TD><TD>" + mr[0].rows[i][1] + "</TD></TR>";
}
s += "</TBODY></TABLE>";
}
s += "</TD>";
s += "<TD valign='top' colspan='3'><DIV class='genericcontainer' id='contact'>";
s += "<H3>To obtain license keys via the web:</H3><BR>";
s += "<H2>Licensing Web Site: <A HREF='" + oem_licensesite + "' target=\"_blank\">" + oem_licensesite + "</A></H2><BR>";
s += "<H1>You will need the following:</H1><UL>";
s += "<LI>The serial number of the switch or supervisory module<BR>";
s += "<LI>The license certificate number of the service you wish to activate<BR><BR>";
var zt = WebUtil.getSwitchModel();
if (zt == "Aruba5000" || zt == "Aruba6000" || zt == "ArubaSC3") {
zt = "SC";
} else {
zt = "switch";
}
s += "<LI>The serial number to use for this " + zt + " is: " + serno + "<BR>";
s += "</UL>";
s += "</TD></TR>";
s += "<TR>";
s += "<TD VALIGN='top' rowspan=\"2\" width='420px'>";
for(i = 0; i < node["ap_lic"].childNodes.length; i++){
var nodeObj = node["ap_lic"].childNodes[i].getAttribute("tn");
if(nodeObj!= null) {
s += "<div class='containerheader'><h3>"
s += nodeObj;
s += "</h3></div>";
s += "<table class='datatable'><tbody>";
var ap = this.getUserLicenseUsage(node["ap_lic"].childNodes[i]);
for(var apKey in ap) {
s += "<tr><td class='labelcell' width='60%'>"+apKey+"</td><td>"+ap[apKey]+"</td></tr>";
}
s += "</tbody></table>";
}
}
s += "</TD>";
s += "<TD width='20px'>&nbsp;</TD>";
s += "</TD><TD VALIGN='top' width='420px'>";
s += "<div class='containerheader'><h3>User License Usage</h3></div>";
s += "<table class='datatable'><tbody>";
for(var userKey in userUsage) {
s += "<tr><td class='labelcell' width='60%'>"+userKey+"</td><td>"+userUsage[userKey]+"</td></tr>";
}
s += "</tbody></table>";
s += "</TD>";
s += "<TD>&nbsp;</TD>";
s += "</TR>";
s += "<TR>";
s += "<TD>&nbsp;</TD>";
s += "</TD><TD VALIGN='top' width='420px'>";
s += "<div class='containerheader'><h3>xSec License Usage</h3></div>";
s += "<table class='datatable'><tbody>";
for(var xsecKey in xsecUsage) {
s += "<tr><td class='labelcell' width='60%'>"+xsecKey+"</td><td>"+xsecUsage[xsecKey]+"</td></tr>";
}
s += "</tbody></table>";
s += "</TD>";
s += "<TD>&nbsp;</TD>";
s += "</TR>";
s += "</TBODY></TABLE></DIV><br />";
if (node["lic_ver"] != null)
{
if (WebUtil.isError (node["lic_ver"]))
{
alert ("Error retrieving licenses ..."+WebUtil.isError(dataNode));
return;
}
var div = WebUtil.nonConfigShow("results", true);
var tbl = WebUtil.parseCliTable(node["lic_ver"]);
for (k = 0; k < tbl.length; k++)
{
s += "<div class='genericcontainer' align='left'>";
if (tbl[k].name != null) {
s += "<div class='genericcontainer' align='left'><h3>" +
tbl[k].name + "</h3></div>";
}
s += "<table class='datatable'";
if (tbl[k].name != null)
{
s += "name='" + tbl[k].name + "'";
}
s += "><tbody>";
s += "<tr>";
for (var j = 0; j < tbl[k].th.length; j++)
{
s += "<th>" + tbl[k].th[j] + "</th>";
}
s += "<th colspan=3>Actions</th>";
s += "</tr>";
var en = "";
var dis = "";
for (var i = 0; i < tbl[k].rows.length; i++)
{
s += "<tr>";
for (var j = 0; j < tbl[k].rows[i].length; j++)
{
if (j == 0 && tbl[k].rows[i].length > 1) {
s += "<td class='labelcell'>" + tbl[k].rows[i][j].substr(0,48) + "</td>";
} else {
if (j == 2) {
if (tbl[k].rows[i][j].match("Never")) {
s += "<td>" + tbl[k].rows[i][j] + "</td>";
} else {
s += "<td class='alertcell'>" +
tbl[k].rows[i][j] + "</td>";
}
} else {
s += "<td>" + tbl[k].rows[i][j] + "</td>";
if (j == 3) {
if (tbl[k].rows[i][j].match("E")) {
dis = "enabled";
en = "disabled";
} else {
en = "enabled";
dis = "disabled";
}
}
}
}
}
if (tbl[k].rows[i][0] != "") {
s += "<td><input type='button' value='Delete' name='deletelic' class='button' onClick='License.del_lic(\"" + tbl[k].rows[i][0] + "\")' ></td>";
}
s += "</tr>";
}
s += "<tr></tr>";
s += "</tbody>";
s += "</table>";
s += "</div>";
}
}
s+="<table class='datatable' cellspacing=0 cellpadding=10> " ;
s += "<tr><td colspan=3>Flags: A - auto-generated; E - enabled; S - Subscription; R - reboot required to activate</td></tr>";
s+=" <tr align='left'><td class=labelcell>Add New License Key</td> <td><input type=text name='nkey' value=\"\" size='64'></td>";
s+= "<td><input type='button' value='Add' name='add' class='button' onClick='License.add_lic()'></td>";
s+= "</tr>" ;
s+="</tbody></table></div></div><p> </P>";
s += "<div align='center'><input type='button' value='Save Report' name='report' class='button' onClick='License.report()'> <input type='button' value='Export Database' name='export' class='button' onClick='License.export_db()'> <input type='button' value='Import Database' name='import' class='button' onClick='License.import_db()'></div>";
div.innerHTML += s;
div = WebUtil.nonConfigShow("results", false);
WebUtil.nonConfigShow("results", true);
}
this.getHeaderHTML=function()
{
ArciNavList.setActive('Controller');
this.htmltext="<h2 class='sectiontitle'> <em> Network > "+WebUtil.switchKeyword+" > </em> License Management</h2>";
this.htmltext+=ConfigSwitchHeader.getControllerHeaderHTML("li");
this.htmltext += "<div id='tabcontentscontainer'><div class='genericcontainer'>";
this.htmltext+="<DIV class='genericcontainer' align='left' id='results'></div>";
this.htmltext+="</div></div>";
var vm = WebUtil.show ('displayArea', true);
vm.innerHTML=this.htmltext;
License.getLic();
WebUtil.stopWait();
}
}
License=new License();
function CentralizedLicense()
{
this.htmltext               = null;
this.refresher              = null;
this.applyCommands          = ["license profile","centralized-licensing-enable","no centralized-licensing-enable","license server-ip","license server-redundancy","License-vrrp","Peer-ip-address"];
this.centralizedLicensing   = null;
this.licsSrverRedundancy    = null;
this.LicSrvrIPVal           = null;
this.applyFlag              = false ;
this.licsSrverRedundancyVRRP        = null;
this.licsSrverRedundancyPeeIPAdd    = null;
this.handleCheckBoxClickEvent = function(element,isMaster) {
if ( isMaster == "local" || this.masterRedundancyChildNodeLength > 1) {
return;
}
return;
}
this.getCentralizedLicConf = function(st)
{
var HTML = "<div class='genericcontainer' id='tabcontentscontainer' style='padding:0px;'>" +
"<div class='groupbycontainer'>" +
"<b><table cellspacing='0' cellpadding='0' border='0'><tbody>" +
"<tr class='hmenubar'>" +
"<td width='6%' nowrap=''  class='hmenubaritem' id='cenLicConfigContTab'><a style='display:none;width:90px;cursor:pointer;' onclick='CentralizedLicense.showCntrlLicSubTab(\"cenLicConfigCont\",\"cenLicInfoCont\")'>Configuration</a><b style='width:90px;' >Configuration</b></td>" +
"<td width='1px' class='hmenuspacer'>|</td>" +
"<td width='5.5%' nowrap='' class='hmenubaritem' id='cenLicInfoContTab'><a style='width:80px;cursor:pointer;' onclick='CentralizedLicense.showCntrlLicSubTab(\"cenLicInfoCont\",\"cenLicConfigCont\")'>Information</a><b style='display:none;width:80px;'>Information</b></td>" +
"<td class='hmenuspacer' style='float:left;'>|</td>" +
"</tr>" +
"</tbody></table></b>" +
"</div>" +
"</div>";
var results = document.getElementById("results");
HTML    += "<div id='cenLicConfigCont'>";
var xDocs = WebUtil.execXml (WebUtil.execCommandContextXml+"?show license profile");
var tables           = WebUtil.parseCliTable(xDocs);
var table            = tables[0];
var tableName        = table["name"];
var tableHeader      = table["th"];
var tableHeaderIndex = table["thixs"];
var tableRows        = table["rows"];
var centralizedLicensing = false;
var hasLocal             = false;
var centLicCheked = '';
for(var idx=0; idx < tableRows.length ; idx++) {
var tableRow = tableRows[idx];
if(tableRow[0] = "Centralized Licensing") {
if(tableRow[1] == "Enabled") {
centralizedLicensing = true;
var centLicCheked    = "checked";
}
}
}
var getRrquiredInfo = ["roleinfo","license server-redundancy","license debug","master-redundancy", "switches"]
for (var i=0;i<getRrquiredInfo.length;i++) {
xDocs = WebUtil.execXml (WebUtil.execCommandContextXml+"?show "+getRrquiredInfo[i]);
if (xDocs != null) {
var dataNode = WebUtil.getResult(xDocs);
}
if (getRrquiredInfo[i] == "roleinfo") {
var controllerRole = dataNode.childNodes[0].firstChild.nodeValue;
this.controllerRole = controllerRole;
} else if (getRrquiredInfo[i] == "license server-redundancy"){
var LiceSevrRedSts          = "Enabled";
var LicRedVRRPVal           = "";
var LicRedPeeIPAddVal       = "";
var LicRedVRRPStr           = "";
var LicRedVRRPArrStr        = [];
if (WebUtil.isError (dataNode)) {
LiceSevrRedSts = "Disabled";
}else{
var LicRedVRRPStr     = dataNode.childNodes[1].firstChild.nodeValue;
var LicRedPeeIPAddStr = dataNode.childNodes[2].firstChild.nodeValue;
var LicRedNotice = "";
if(dataNode.childNodes[3]) {
LicRedNotice = dataNode.childNodes[3].firstChild.nodeValue;
}
var pattern = /[0-9]+/g;
LicRedVRRPVal                 =  LicRedVRRPStr.match(pattern);
this.licsSrverRedundancyVRRP  =  LicRedVRRPVal;
LicRedVRRPArrStr                 =  LicRedVRRPStr.split(LicRedVRRPVal);
LicRedPeeIPAddVal                =  LicRedPeeIPAddStr.match(/(([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])+/g);
this.licsSrverRedundancyPeeIPAdd =  LicRedPeeIPAddVal;
}
} else if(getRrquiredInfo[i] == "master-redundancy"){
var masterRedundancyChildNodeLength = dataNode.childNodes.length;
this.masterRedundancyChildNodeLength = masterRedundancyChildNodeLength;
} else if(getRrquiredInfo[i] == "switches") {
var tableArr = WebUtil.parseCliTable(dataNode);
var tblRowLen = tableArr[0].rows.length;
for (var j = 0; j < tblRowLen; j++) {
if (tableArr[0].rows[j][3] == "local") {
hasLocal = true;
break;
}
};
} else {
var LicSrvrIPVal    = (dataNode.childNodes && dataNode.childNodes[6])?dataNode.childNodes[6].firstChild.nodeValue:"";
var pattern = /[0-9]+/g;
if ( !LicSrvrIPVal ) {
LicSrvrIPVal = "";
}
LicSrvrIPVal                 =  LicSrvrIPVal.match(/(([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])+/g);
if( LicSrvrIPVal != "0.0.0.0"){
this.LicSrvrIPVal = LicSrvrIPVal?LicSrvrIPVal:"";
}else{
LicSrvrIPVal = this.LicSrvrIPVal  = "";
}
}
}
this.licsSrverRedundancy = LiceSevrRedSts;
this.centralizedLicensing = centralizedLicensing ;
var disableKnobIfNtmaster = "";
if(controllerRole != "master") {
disableKnobIfNtmaster = "disabled='disabled'";
}
var AppHTML = "<div align='right'><input type='button' name='pageApply' value='Apply' onclick='CentralizedLicense.applyCommand();' class='button'></div>" +
"<div id='result'></div>" +
"<div class='genericcontainer' id='commands-container'> " +
"<div class='containerheader'>" +
"<h3>Commands</h3>" +
"<a id='commContViewHide' href='javascript:void(0);' onclick='CentralizedLicense.toggleCommands(this)'>View Commands</a>" +
"</div>" +
"<div id='commands'></div></div></div>";
HTML += '<br/><table class="datatable" style="width:100%;"><tbody>';
HTML +=    '<tr> <td class="labelcell" style="background-color:#DDDDDD;width:30%;"> Enable Centralized Licensing </td>';
HTML +=    '<td> <input '+disableKnobIfNtmaster+' type="checkbox" id="centralizedlicensecheckbox"  '+centLicCheked+' onclick="CentralizedLicense.handleCheckBoxClickEvent(this,\''+controllerRole+'\');"> </td> </tr>';
var LiceSevrRedChk            = "";
var LiceSevrRedChkStu         = "";
var LicRedVRRPPeeIPAddDsp     = "";
var LicSerIPSt                = "";
var LicSerIPStBagCol          = "";
var LicSerIPStFcs             = "";
var VRRPPeersStatus           = "";
if (controllerRole == "master"||controllerRole == "standby") {
if ( LiceSevrRedSts == "Enabled" ) {
LiceSevrRedChk        = "checked" ;
LicRedVRRPPeeIPAddDsp = "";
}
}
if (controllerRole != "master" && controllerRole != "standby"){
LicSerIPSt            = "readonly" ;
LicSerIPStBagCol      = "#DDDDDD";
LicSerIPStFcs         = "#DDDDDD";
LicSrvrIPVal          = "";
}
if(!LicRedVRRPArrStr[1]){
LicRedVRRPArrStr[1] = "";
}
if(masterRedundancyChildNodeLength > 1 ) {
LiceSevrRedChk        = "checked" ;
LicSerIPStFcs         = "";
LicRedVRRPPeeIPAddDsp = "";
VRRPPeersStatus       = "readonly";
LicSrvrIPVal          = this.LicSrvrIPVal;
}
if((LicRedVRRPArrStr &&LicRedVRRPArrStr[1])||(LicRedPeeIPAddVal!=="")){
LiceSevrRedChkStu = "checked";
} else {
LicRedVRRPPeeIPAddDsp = "none";
}
HTML +=    '<tr > <td class="labelcell" style="background-color:#DDDDDD;width:30%;"> License Redundancy           </td>';
HTML +=    '<td><input '+LiceSevrRedChkStu+'  id="LicRedCheckBox"  '+LiceSevrRedChk+' onclick="CentralizedLicense.handleLicRedCheckBoxClkEvt(this);" type="checkbox"   >  </td> </tr>';
HTML +=    '<tr style="display:'+LicRedVRRPPeeIPAddDsp+'" id="LicRedVRRP"> <td class="labelcell" style="background-color:#DDDDDD;width:30%;"> &nbsp &nbsp &nbsp VRRP ID                      </td>';
HTML +=    '<td> <input '+VRRPPeersStatus+' id="LicRedVRRPInp" type="text" value="'+LicRedVRRPVal+'" >&nbsp;&nbsp;'+LicRedVRRPArrStr[1]+'</td> </tr>';
HTML +=    '<tr  style="display:'+LicRedVRRPPeeIPAddDsp+'" id="LicRedPeeIPAdd"> <td class="labelcell" style="background-color:#DDDDDD;width:30%;"> &nbsp &nbsp &nbsp Peers IP Address            </td>';
HTML +=    '<td> <input '+VRRPPeersStatus+' id="LicRedPeeIPAddInp" type="text" value="'+LicRedPeeIPAddVal+'"> </td> </tr>';
HTML +=    '<tr > <td class="labelcell" style="background-color:#DDDDDD;width:30%;"> License Server IP            </td>';
HTML +=    '<td> <input value="'+LicSrvrIPVal+'" mouseover="this.style.focus ='+LicSerIPStFcs+'"   '+LicSerIPSt+' style="background-color:'+LicSerIPStBagCol+';"  type="text" id="cenLicSerIP"></td> </tr>';
HTML +='</tbody></table><br>';
if(masterRedundancyChildNodeLength > 1 ) {
HTML +='<div>'+LicRedNotice+'<br/> License server redundancy is already available since Master-standby redundancy is configured.</div>';
}
var oemString = (oem_shortname.toLowerCase().match("alcatel"))?"Switch":"Controller";
HTML += AppHTML;
results.innerHTML = HTML ;
var resultElement = document.getElementById("result");
if(st) {
if(st != "success"){
resultElement.innerHTML = st ;
resultElement.style.color = "red";
}else if ( this.applyFlag ) {
resultElement.innerHTML = "Configuration Updated Successfully.";
resultElement.style.color = "blue";
}
}
}
this.getCentralizedLicInfo = function(centLicCheked) {
var results   = document.getElementById("results");
var   HTML    = "<div id='cenLicInfoCont' >";
var commands     = [["show license server-table",1] , ["show license client-table",1] ,["show license-usage client",0],["show license aggregate",0],["show license heartbeat stats",0]];
var errorMsg  = "Centralized licensing is disabled.";
var errorFlag = false;
var errorMsgForClientTable = false;
for( var cmd=0;cmd < commands.length;cmd++) {
var tableHTML ="";
var xDocs = WebUtil.execXml (WebUtil.execCommandContextXml+"?"+commands[cmd][0]);
var dataNode = null;
if (xDocs != null){
dataNode = WebUtil.getResult (xDocs);
}
if (WebUtil.isError (dataNode)) {
var error = dataNode.childNodes[0].firstChild.nodeValue;
if (error.match("This command is applicable only on")) {
continue;
} else if(error.match("Centralized licensing is disabled.") ){
if(commands[cmd][0] == "show license client-table"){
errorMsgForClientTable = error;
continue;
} else {
errorFlag = true;
continue;
}
}
if(errorFlag == true){
results.innerHTML += HTML+"<br>"+errorMsg+"</div>";
return "Error";
}
}
var tables           = WebUtil.parseCliTable(xDocs);
var table            = tables[0];
var tableName        = table["name"];
var tableHeader      = table["th"];
var tableHeaderIndex = table["thixs"];
var tableRows        = table["rows"];
switch(tableName){
case "License Clients License Usage":
tableName = "License Client(s) Usage";
break;
case "Server License Table":
tableName = "Aggregate License Table";
break;
case "Missed -> HB Req from Server(s)":
case "Missed -> HB Req from Clients(s)":
tableName = "License Stats";
break;
}
if(errorMsgForClientTable != false){
tableHTML += "<br> <table class='datatable zebrastrip'>";
tableHTML += "<tr style='background-color:#D2DAE3;'> <td> <b> License Client Table</b> </td> </tr> ";
tableHTML += "<tr>";
tableHTML += "<td>"+errorMsgForClientTable+"</td>";
tableHTML += "</tr>";
tableHTML += "</table>";
errorMsgForClientTable = false;
}
tableHTML += "<br> <table class='datatable'>";
tableHTML += "<tr style='background-color:#D2DAE3;'> <td colspan='" + tableHeader.length + "'> <b> " + tableName + "</b> </td> </tr> ";
tableHTML += "<tr>";
for( var td=0; td < tableHeader.length ; td++) {
tableHTML += "<td align='center' style='background-color:#ADC3DC' > <b> " + tableHeader[td] + " </b> </td>";
}
tableHTML += "</tr>";
for( var tr=0; tr < tableRows.length ; tr++) {
tableRow   = tableRows[tr];
tableHTML += "<tr>";
for(var td=0;td < tableRow.length ; td++) {
if( td == 0 && commands[cmd][1] == 1 ) {
tableHTML += "<td  class='labelcell' style='background-color:#DDDDDD'>";
} else {
tableHTML += "<td align='center'>";
}
tableHTML += tableRow[td] + "</td>";
}
tableHTML += "</tr>";
}
tableHTML += "</table> ";
var node = dataNode.getElementsByTagName("data");
if(node.length) {
tableHTML += "<table class='datatable' style='width:30%;'>";
for(var i=0; i<node.length; i++) {
if(commands[cmd][0] == "show license client-table") {
var string =  node[i].firstChild.nodeValue;
tableHTML += "<tr> <td style='background-color:#FFFFFF;'>Note: " + string + "</td></tr>";
} else {
var strings =  node[i].firstChild.nodeValue.split(":");
tableHTML += "<tr> <td class='labelcell' style='background-color:#DDDDDD;'> " + strings[0] + "</td> <td> " + strings[1] + " </td> </tr>";
}
}
tableHTML += "</table>";
}
HTML  += tableHTML + "<br> <br>";
}
results.innerHTML += HTML+"</div>" ;
}
this.showCntrlLicSubTab = function (dId,hId,obj) {
elem = document.getElementById(dId);
if (elem) elem.parentNode.removeChild(elem);
elem = document.getElementById(hId);
if (elem) elem.parentNode.removeChild(elem);
if (dId == "cenLicInfoCont") {
CentralizedLicense.getCentralizedLicInfo();
this.applyFlag = false ;
} else {
CentralizedLicense.getCentralizedLicConf();
}
document.getElementById(dId+"Tab").children[0].style.display = "none" ;
document.getElementById(dId+"Tab").children[1].style.display = "block" ;
document.getElementById(hId+"Tab").children[1].style.display = "none" ;
document.getElementById(hId+"Tab").children[0].style.display = "block" ;
}
this.getHeaderHTML=function()
{
ArciNavList.setActive('Controller');
this.htmltext="<h2 class='sectiontitle'> <em> Network > "+WebUtil.switchKeyword+" > </em> Centralized License Management</h2>";
this.htmltext+=ConfigSwitchHeader.getControllerHeaderHTML("cli");
this.htmltext += "<div id='tabcontentscontainer'><div class='genericcontainer'>";
this.htmltext+="<DIV class='genericcontainer' align='left' id='results'></div>";
this.htmltext+="</div></div>";
var vm = WebUtil.show ('displayArea', true);
vm.innerHTML=this.htmltext;
CentralizedLicense.getCentralizedLicConf();
WebUtil.stopWait();
}
this.applyCommand = function() {
var commands      = this.getCommands(false);
if (commands == "error") {
return;
}
var resultElement = document.getElementById("result");
if (commands.length<1){
resultElement.innerHTML = "NO CHANGES MADE.";
return;
}
var error = "";
var st    = "success";
for (var i=0;i<commands.length;i++) {
var xDocs = WebUtil.execXml (WebUtil.execCommandContextXml+"?"+commands[i]);
var dataNode ;
if (xDocs != null) {
dataNode = WebUtil.getResult(xDocs);
this.applyFlag = true ;
}
if (WebUtil.isError(dataNode)) {
error += "Error unable to processes your request "+WebUtil.isError(dataNode)+"<br>" ;
}
}
if(error.length){
st = error;
}else{
this.applyFlag = true ;
}
CentralizedLicense.getCentralizedLicConf(st);
}
this.handleLicRedCheckBoxClkEvt = function(element){
var cenLicSerIPEle = "";
if (element.checked){
var display = "";
if (cenLicSerIPEle){
cenLicSerIPEle.value    = ""  ;
cenLicSerIPEle.readOnly = true;
cenLicSerIPEle.style.backgroundColor = "#DDDDDD";
cenLicSerIPEle.style.focus           = "#DDDDDD";
}
}else{
var display = "none";
if (cenLicSerIPEle){
cenLicSerIPEle.readOnly = false;
cenLicSerIPEle.style.backgroundColor = "";
cenLicSerIPEle.style.focus           = "";
}
}
var i = 0;
var element = element.parentNode.parentNode;
if (element) {
while (element && i<2) {
element = element.nextSibling;
element.style.display= display;
i++;
}
}
}
this.getCommands = function(isView){
var commands    = [];
var checkBoxEle = document.getElementById("centralizedlicensecheckbox");
if (this.centralizedLicensing == false && checkBoxEle.checked) {
if ( isView ) {
commands.push(this.applyCommands[0]+" <br>"+"&nbsp;&nbsp;&nbsp;"+this.applyCommands[1]);
} else {
commands.push(this.applyCommands[0]);
commands.push(this.applyCommands[0]+" "+this.applyCommands[1]);
}
} else if (this.centralizedLicensing == true && checkBoxEle.checked == false){
if ( isView ) {
commands.push(this.applyCommands[0]+" <br>"+"&nbsp;&nbsp;&nbsp;"+this.applyCommands[2]);
} else {
commands.push(this.applyCommands[0]);
commands.push(this.applyCommands[0]+" "+this.applyCommands[2]);
}
}
var LicRedCheckBoxEle    = document.getElementById("LicRedCheckBox");
if ( LicRedCheckBoxEle) {
var LicRedVRRPInpEle     = document.getElementById("LicRedVRRPInp");
var LicRedPeeIPAddInpEle = document.getElementById("LicRedPeeIPAddInp");
if (LicRedCheckBoxEle.checked ) {
if (LicRedVRRPInpEle) {
var LicRedVRRPInpEleVal = LicRedVRRPInpEle.value;
if (LicRedVRRPInpEleVal < 1 || LicRedVRRPInpEleVal >255 || isNaN(LicRedVRRPInpEleVal)){
alert("Valid VRRP ID is between 1-255");
return "error";
}
var flag = 0;
if ( LicRedVRRPInpEleVal != this.licsSrverRedundancyVRRP) {
commands.push(this.applyCommands[4]);
flag = 1;
if (isView) {
commands.push("&nbsp;&nbsp;&nbsp;"+this.applyCommands[5]+" "+LicRedVRRPInpEleVal);
} else {
commands.push(this.applyCommands[4]+" "+this.applyCommands[5]+" "+LicRedVRRPInpEleVal);
}
}
}
if (LicRedPeeIPAddInpEle) {
var LicRedPeeIPAddInpEleVal = LicRedPeeIPAddInpEle.value;
var validIP = WebUtil.validateIP(LicRedPeeIPAddInpEleVal);
if (validIP){
alert(validIP);
return "error";
}
if ( LicRedPeeIPAddInpEleVal != this.licsSrverRedundancyPeeIPAdd) {
if (flag == 0) {
commands.push(this.applyCommands[4]);
}
if (isView) {
commands.push("&nbsp;&nbsp;&nbsp;"+this.applyCommands[6]+" "+LicRedPeeIPAddInpEleVal);
} else {
commands.push(this.applyCommands[4]+" "+this.applyCommands[6]+" "+LicRedPeeIPAddInpEleVal);
}
}
}
} else if (this.licsSrverRedundancy != "Disabled"){
var flag = 0;
if (LicRedVRRPInpEle) {
commands.push(this.applyCommands[4]);
flag = 1;
if (isView) {
commands.push("&nbsp;&nbsp;&nbsp;no "+this.applyCommands[5]);
} else {
commands.push(this.applyCommands[4]+" no "+this.applyCommands[5]);
}
}
if (LicRedPeeIPAddInpEle) {
if (flag == 0) {
commands.push(this.applyCommands[4]);
}
if (isView) {
commands.push("&nbsp;&nbsp;&nbsp;no "+this.applyCommands[6]);
} else {
commands.push(this.applyCommands[4]+" no "+this.applyCommands[6]);
}
}
}
var cenLicSerIPEle = document.getElementById("cenLicSerIP");
if (cenLicSerIPEle) {
var cenLicSerIPVal = cenLicSerIPEle.value ;
if(cenLicSerIPVal && this.LicSrvrIPVal != cenLicSerIPVal) {
var validIP = WebUtil.validateIP(cenLicSerIPVal);
if (validIP){
alert(validIP);
return "error";
}
commands.push(this.applyCommands[3]+" "+cenLicSerIPVal);
}
if((this.controllerRole == "master"||this.controllerRole == "standby") && this.LicSrvrIPVal && cenLicSerIPVal == ""){
commands.push("no "+this.applyCommands[3]);
}
}
}
return commands;
}
this.toggleCommands = function(srcElem) {
var cmdDiv = document.getElementById('commands');
var resDiv = document.getElementById('result');
if( cmdDiv.style.display == "block" ) {
cmdDiv.style.display = "none";
resDiv.innerHTML = "<font color='red'>&nbsp;</font>";
srcElem.innerHTML = "View Commands";
} else {
var tempCliCmds = CentralizedLicense.getCommands(true);
if (tempCliCmds == "error") {
return;
}
var dispCliCmds = "";
var tableHTML = "";
tableHTML += "<table>"
tableHTML += "<tr><td>";
if(tempCliCmds && tempCliCmds.length > 0){
for(var x=0; x<tempCliCmds.length; x++ ){
tableHTML += tempCliCmds[x] +"<br>";
}
}
else{
tableHTML += WebUtil.noChangeMsg + "<br>";
}
tableHTML += "</td></tr>";
tableHTML +="</table>";
var vm = document.getElementById('commands');
vm.innerHTML = tableHTML;
cmdDiv.style.display = 'block';
resDiv.innerHTML = "<font color='red'>&nbsp;</font>";
srcElem.innerHTML = "Hide Commands";
}
}
}
CentralizedLicense=new CentralizedLicense();
function syncWhitelist() {
this.defultSyncWhiteListObj = {};
this.getHeaderHTML=function()
{
ArciNavList.setActive('Controller');
this.htmltext="<h2 class='sectiontitle'> <em> Network > "+WebUtil.switchKeyword+" > </em> Sync whitelist service</h2>";
this.htmltext+=ConfigSwitchHeader.getControllerHeaderHTML("sw");
this.htmltext += "<div id='tabcontentscontainer'><div class='genericcontainer'>";
this.htmltext+="<DIV class='genericcontainer' align='left' id='results'></div>";
this.htmltext+="</div></div>";
var vm = WebUtil.show ('displayArea', true);
vm.innerHTML=this.htmltext;
syncWhitelist.getsyncWhitelist();
WebUtil.stopWait();
}
this.getsyncWhitelist = function(st) {
var cmd = "show activate-service-whitelist";
var xDoc = WebUtil.execXml(WebUtil.execCommandsContextXml+"?"+cmd);
var dataNode = null;
var errstr   = "";
if (xDoc != null)
var dataNodes = WebUtil.getResults(xDoc);
if (WebUtil.isError (dataNode))
{
errstr +="Error occurred while executing CLI command: " +cmds+" - "+WebUtil.isError(dataNode) + "<br />";
}
var whitelistSerSt = dataNodes[0].childNodes[0].childNodes[1].childNodes[1].firstChild.nodeValue;
var userName       = dataNodes[0].childNodes[0].childNodes[2].childNodes[1].firstChild.nodeValue;
var passWord       = dataNodes[0].childNodes[0].childNodes[3].childNodes[1].firstChild.nodeValue;
var frequency      = dataNodes[0].childNodes[0].childNodes[4].childNodes[1].firstChild.nodeValue;
this.defultSyncWhiteListObj['sts']       = whitelistSerSt;
this.defultSyncWhiteListObj['userName']  = userName;
this.defultSyncWhiteListObj['passWord']  = passWord;
this.defultSyncWhiteListObj['frequency'] = frequency;
var inpSts    = "";
var inpSelSts = "";
var inpChk1   = "";
var inpChk2   = "";
if (whitelistSerSt != "Enabled"){
inpSts    = "readonly";
inpSelSts = "disabled";
inpChk2   = "checked" ;
} else {
inpChk1   = "checked" ;
}
var results = document.getElementById("results");
var str = "<div id='syncWhitelistCont'>";
str += "<div class='genericcontainer'>";
str += "<div class='containerheader'><h3>Sync Whitelist with Activate </h3></div>";
str += "<table class='datatable'><tbody>";
str += "<tr><td class='labelcell' width='30%'>Enable sync service</td>";
str += "<td><label><input onchange='syncWhitelist.enableDisableSyncWhitelist(\"Enable\");' "+inpChk1+" name='enablesyncservice' type='radio' >&nbsp;Enable</label><label><input onchange='syncWhitelist.enableDisableSyncWhitelist(\"Disabled\");' "+inpChk2+" name='enablesyncservice' type='radio'>&nbsp;Disable</label></td></tr>";
str += "<tr><td class='labelcell' width='30%'>Activate user</td>";
str += "<td><input onkeyup='syncWhitelist.resetPassword(this)' id='syncUsrNme' "+inpSelSts+" value='"+userName+"' type='text' ></td></tr>";
str += "<tr><td class='labelcell' width='30%'>Activate password</td>";
str += "<td><input onfocus='syncWhitelist.resetPassword()' id='syncPass' "+inpSelSts+" value='"+passWord+"' type='password' ></td></tr>";
str += "<tr><td class='labelcell' width='30%'>Frequency</td>";
str += "<td><select id='syncFreq' "+inpSelSts+">";
for(var i=1;i<=7;i++) {
var selected = "";
if (Number(frequency) == Number(i)) {
selected = "selected";
}
str+= "<option "+selected+" value='"+i+"'>"+i+"</option>"
}
str += "</select>&nbsp;&nbsp;(Days)</td></tr>";
str += "</tbody></table>";
str += "</div>";
str += "</div>";
if(!st) {
st ="";
}
var applyBtn = "";
if(!WebUtil.isMaster('boolean')){
applyBtn = "disabled='disabled'";
}
var AppHTML = "<div align='right'><input "+applyBtn+" type='button' name='pageApply' value='Apply' onclick='syncWhitelist.applyCommand();' class='button'></div>" +
"<div id='result'>"+st+"</div>" +
"<div class='genericcontainer' id='commands-container'> " +
"<div class='containerheader'>" +
"<h3>Commands</h3>" +
"<a id='commContViewHide' href='javascript:void(0);' onclick='syncWhitelist.toggleCommands(this)'>View Commands</a>" +
"</div>" +
"<div id='commands'></div></div></div>";
results.innerHTML = str +" "+AppHTML;
var resultElement = document.getElementById("result");
if(st == "Configuration Updated Successfully."){
resultElement.style.color = "blue";
}else{
resultElement.style.color = "red";
}
}
this.toggleCommands = function(srcElem) {
var cmdDiv = document.getElementById('commands');
var resDiv = document.getElementById('result');
if( cmdDiv.style.display == "block" ) {
cmdDiv.style.display = "none";
resDiv.innerHTML = "<font color='red'>&nbsp;</font>";
srcElem.innerHTML = "View Commands";
} else {
var tempCliCmds = syncWhitelist.getCommands(true);
if (tempCliCmds == "error") {
return;
}
var dispCliCmds = "";
var tableHTML = "";
tableHTML += "<table>"
tableHTML += "<tr><td>";
if(tempCliCmds && tempCliCmds.length > 0){
for(var x=0; x<tempCliCmds.length; x++ ){
tableHTML += tempCliCmds[x] +"<br>";
}
}
else{
tableHTML += WebUtil.noChangeMsg + "<br>";
}
tableHTML += "</td></tr>";
tableHTML +="</table>";
var vm = document.getElementById('commands');
vm.innerHTML = tableHTML;
cmdDiv.style.display = 'block';
resDiv.innerHTML = "<font color='red'>&nbsp;</font>";
srcElem.innerHTML = "Hide Commands";
}
}
this.getCommands = function(isView){
var commands    = [];
var radioEle = document.getElementsByName("enablesyncservice")[0].checked;
var name     = document.getElementById("syncUsrNme").value;
var pass     = document.getElementById("syncPass").value;
var feq      = document.getElementById("syncFreq").value;
var parentComm = "activate-service-whitelist";
var parentCommSt = false;
if (radioEle && this.defultSyncWhiteListObj['sts'] != "Enabled") {
if ( isView ) {
commands.push(parentComm+"<br>&nbsp;&nbsp;&nbsp;whitelist-enable");
parentCommSt = true;
} else {
commands.push(parentComm+" whitelist-enable");
}
} else if ( !radioEle && this.defultSyncWhiteListObj['sts'] == "Enabled") {
if ( isView ) {
commands.push(parentComm+"<br>&nbsp;&nbsp;&nbsp;no whitelist-enable");
} else {
commands.push(parentComm+" no whitelist-enable");
}
}
if(radioEle) {
if(name == ""){
alert("Activate user is required");
document.getElementById("syncUsrNme").focus();
return false;
}
if(pass==""){
alert("Activate password is required");
document.getElementById("syncPass").focus();
return false;
}
if(name !=  this.defultSyncWhiteListObj['userName']){
if ( isView ) {
if (parentCommSt == true ) {
commands.push("&nbsp;&nbsp;&nbsp;username "+JsspCore.sgmlEntityEncode(name));
} else {
commands.push(parentComm+" <br>"+"&nbsp;&nbsp;&nbsp;username "+JsspCore.sgmlEntityEncode(name));
parentCommSt = true;
}
} else {
commands.push(parentComm);
commands.push(parentComm+" username "+name);
}
}
if(pass !=  this.defultSyncWhiteListObj['passWord']){
if ( isView ) {
if (parentCommSt == true ) {
commands.push("&nbsp;&nbsp;&nbsp;password ******");
} else {
commands.push(parentComm+" <br>"+"&nbsp;&nbsp;&nbsp;password ******");
parentCommSt = true;
}
} else {
commands.push(parentComm);
commands.push(parentComm+" password "+pass);
}
}
if(feq !=  this.defultSyncWhiteListObj['frequency']){
if ( isView ) {
if (parentCommSt == true ) {
commands.push("&nbsp;&nbsp;&nbsp;interval "+feq);
} else {
commands.push(parentComm+" <br>"+"&nbsp;&nbsp;&nbsp;interval "+feq);
}
} else {
commands.push(parentComm);
commands.push(parentComm+" interval "+feq);
}
}
}
return commands;
}
this.applyCommand = function() {
var commands      = this.getCommands(false);
if (commands == "error") {
return;
}
if (commands.length<1){
var resultElement = document.getElementById("result");
resultElement.innerHTML = "NO CHANGES MADE.";
return;
}
var err = "";
for (var i=0;i<commands.length;i++) {
var xDocs = WebUtil.execXml (WebUtil.execCommandContextXml+"?"+commands[i]);
var dataNode ;
if (xDocs != null) {
dataNode = WebUtil.getResult(xDocs);
this.applyFlag = true ;
}
if (WebUtil.isError(dataNode)) {
err +="Error unable to processes your request "+WebUtil.isError(dataNode) +"<br>" ;
}
}
if(err.length < 1) {
syncWhitelist.getsyncWhitelist("Configuration Updated Successfully.");
} else {
syncWhitelist.getsyncWhitelist(err);
}
}
this.enableDisableSyncWhitelist = function(st) {
if(st == "Enable"){
document.getElementById("syncUsrNme").disabled = false;
document.getElementById("syncPass").disabled = false;
document.getElementById("syncFreq").disabled = false;
} else {
document.getElementById("syncUsrNme").disabled = true;
document.getElementById("syncPass").disabled = true;
document.getElementById("syncFreq").disabled = true;
}
}
this.resetPassword = function(ele) {
if( !ele ) {
document.getElementById("syncPass").value = "";
}else if(ele.value !=  this.defultSyncWhiteListObj['userName']) {
document.getElementById("syncPass").value = "";
}
}
}
syncWhitelist=new syncWhitelist();
