if (typeof (__wlanpolconfig__js_included__) == "undefined")
{
__wlanpolconfig__js_included__ = true;
function Rfsm ()
{
this.URL="/screens/switch/config_rfsm.html?mode=";
this.checkMode = function()
{
var q = new JsxwQuery();
var mode = q.getValue("mode");
var msg = q.getValue("msg");
switch(mode) {
case "Calibration":
RadioCalibrationConfig.getConfigHTML(msg);
break;
case "Optimization":
RFSMOptimization.getConfigSH(msg);
break;
case "Protection":
RFSMProtection.getConfigHTML(msg);
break;
case "Monitoring":
RFSMMonitoringCoverageHoleDetection.getConfigHTML(msg);
break;
case "AutoRRA":
RFSMOptimization.getConfigHTML(msg);
break;
case "ARM":
RFSMOptimization.getConfigARM(msg);
break;
case "SelfHealing":
RFSMOptimization.getConfigSH(msg);
break;
case "LoadBalancing":
RFSMOptimization.getConfigLB(msg);
break;
case "CHD":
RFSMMonitoringCoverageHoleDetection.getConfigHTML(msg);
break;
case "ID":
RFSMMonitoringInterferenceDetection.getConfigHTML(msg);
break;
case "ET":
RFSMMonitoringEventThresholds.getConfigHTML(msg);
break;
default:
RadioCalibrationConfig.getConfigHTML(msg);
break;
}
}
}
Rfsm= new Rfsm();
function RadioCalibrationConfig ()
{
this.oldMaxPackets='';
this.MaxPackets='';
this.oldRRATime='';
this.RRATime='';
this.getConfigHTML = function(errstr)
{
ArciNavList.setActive("Calibration");
var xDoc =
WebUtil.execXml (WebUtil.execCommandContextXml + "?show wms site-survey");
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode))
{
alert ("Error getting Calibration Configuration:" +
WebUtil.isError (dataNode));
WebUtil.stopWait();
return new Array();
}
var tableNode = dataNode.childNodes[0];
this.htmltext="<div id='status'> </div>";
this.htmltext+="<h2 class='sectiontitle' align='left'><em> RF Management > </em>Calibration</h2>";
this.htmltext+="<div class='genericcontainer'>";
this.htmltext+="<table class='datatable' cellspacing=0 cellpadding=10 >" ;
this.oldMaxPackets=WebUtil.getKeyValue(tableNode,'calibration-max-packets');
this.MaxPackets=this.oldMaxPackets;
this.htmltext+="<tr align='left'><td class='labelcell'>Maximum Packets per Transmit Power and Transmit Rate</td>";
this.htmltext+="<td><input type='textbox'  "+WebUtil.isMaster()+" name='maxpackets' size='5' value='"+
this.MaxPackets+"'></td></tr>";
this.htmltext+="<tr align='left'><td class='labelcell'>Maximum Time for Channel Plan Computation (secs)</td>";
this.oldRRATime=WebUtil.getKeyValue(tableNode,'rra-max-compute-time');
this.RRATime=this.oldRRATime;
this.htmltext+="<td><input type='textbox' size='5'  "+WebUtil.isMaster()+" name='rratime'  value='"+
this.RRATime+"'></td></tr>";
this.htmltext+="</table></div>";
this.htmltext+="<div align=right>";
this.htmltext+="<input type='button' class='button' value='Calibrate Radio Network'  "+WebUtil.isMaster()+" OnClick='RadioCalibrationConfig.switchToCalibrate()'>&nbsp;";
this.htmltext+="<input type='button' value='Apply '  "+WebUtil.isMaster()+" class='button' OnClick='RadioCalibrationConfig.onSubmit()'>&nbsp;";
this.htmltext+="<input type='button' class='button' value='Clear'  "+WebUtil.isMaster()+" OnClick=\"location='"+Rfsm.URL+"Calibration'\"></div>";
this.htmltext+="<div id='result'>&nbsp;</div>";
this.htmltext+="<tr><td><div id='commands-container' class='genericcontainer'>";
this.htmltext+="<div class='containerheader'><h3>Commands</h3><a href=\"javascript:void(0);\" onClick=\"RadioCalibrationConfig.ToggleCommands(this);\">View Commands</a/></div>";
this.htmltext+="<div id='commands'></div></div></td></tr>";
var vm = WebUtil.show ('displayArea', true);
vm.innerHTML=this.htmltext;
WebUtil.stopWait();
if(errstr!=null)
{
var vm=WebUtil.show('result',true);
vm.innerHTML=errstr;
}
}
this.switchToCalibrate = function()
{
window.location="/screens/switch/switch_action.html?mode=actioncalibrate";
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
var commands = this.getConfigCommands (true);
var cmdtext=document.getElementById('commands');
var text = '';
if(commands!=null) {
for (n = 0; n < commands.length; n++)
text += commands[n] + "<br>";
}
cmdtext.innerHTML =text;
}
}
this.getConfigCommands = function(bDisplay)
{
var vm1=document.getElementsByName('maxpackets')[0];
var vm2=document.getElementsByName('rratime')[0];
var commands=new Array();
if(vm1.value!=this.oldMaxPackets)
{
commands[commands.length]="site-survey calibration-max-packets "+vm1.value+"";
}
if(vm2.value!=this.oldRRATime)
{
commands[commands.length]="site-survey rra-max-compute-time \""+vm2.value+"\"";
}
return commands;
}
this.onSubmit = function()
{
var commands=RadioCalibrationConfig.getConfigCommands(false);
var res='';
if(commands.length==0) {
res="<font color='blue'>No Changes were made</font>";
var vm=WebUtil.show('result',true);
vm.innerHTML=res;
return;
}
for (n = 0; n < commands.length; n++)
{
var xDoc =
WebUtil.execXml (WebUtil.execCommandContextXml + "?" +
commands[n]);
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode))
{
res+="Error processing command:"+ WebUtil.isError (dataNode)+"<br>";
}
}
if(res.length==0)
res="<font color='blue'>Configuration Updated Successfully</font>";
else
res="<font color='red'>"+res+"</font>";
var vm=WebUtil.show('result',true);
vm.innerHTML=res;
location=Rfsm.URL+"Calibration&msg="+res;
}
}
RadioCalibrationConfig = new RadioCalibrationConfig();
function RFSMMonitoringCoverageHoleDetection()
{
this.oldEnableDetection='';
this.oldRSSIHigh='';
this.oldRSSILow='';
this.oldGoodAgeout='';
this.oldDelay='';
this.oldBadAgeout='';
this.oldIdleAgeout='';
this.oldAuthFailblocktime='';
this.EnableDetection='';
this.RSSIHigh='';
this.RSSILow='';
this.GoodAgeout='';
this.Delay='';
this.IdleAgeout='';
this.AuthFailblocktime='';
this.getHeaderHTML = function(channel)
{
var choiceC = "";
var choiceI = "";
var choiceE = "";
if(channel == "Coverage")
{
choiceC = "class=active ";
}
else if ( channel == "Interference")
choiceI = "class=active ";
else if ( channel == "Events")
choiceE = "class=active ";
var tableHTML = "<UL id=tablist>";
tableHTML += "<LI id=nav-1><A "+choiceC+ " href=\""+Rfsm.URL+"CHD\">Coverage Hole Detection</A>";
tableHTML += "<LI id=nav-2><A "+choiceI+ " href=\""+Rfsm.URL+"ID\">Interference Detection</A>";
tableHTML += "<LI id=nav-3><A "+choiceE+ " href=\""+Rfsm.URL+"ET\">Event Thresholds</A>";
tableHTML += "</LI></UL>";
return tableHTML;
}
this.getConfigHTML = function(errstr)
{
ArciNavList.setActive("Monitoring");
var xDoc =
WebUtil.execXml (WebUtil.execCommandContextXml + "?show stm config");
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode))
{
alert ("Error getting Coverage Hole Detection Configuration:" +
WebUtil.isError (dataNode));
WebUtil.stopWait();
return new Array();
}
var tableNode = dataNode.childNodes[0];
this.oldEnableDetection=WebUtil.getKeyValue(tableNode,'coverage-hole-detection');
this.EnableDetection=this.oldEnableDetection;
this.oldRSSIHigh=WebUtil.getKeyValue(tableNode,'good-rssi-threshold');
this.RSSIHigh=this.oldRSSIHigh;
this.oldRSSILow=WebUtil.getKeyValue(tableNode,'poor-rssi-threshold');
this.RSSILow=this.oldRSSILow;
this.oldGoodAgeout=WebUtil.getKeyValue(tableNode,'good-sta-ageout');
this.GoodAgeout=this.oldGoodAgeout;
this.oldDelay=WebUtil.getKeyValue(tableNode,'hole-detection-interval');
this.Delay=this.oldDelay;
this.oldIdleAgeout=WebUtil.getKeyValue(tableNode,'idle-sta-ageout');
this.IdleAgeout=this.oldIdleAgeout;
this.oldAuthFailblocktime=WebUtil.getKeyValue(tableNode,'auth-failure-block-time');
this.AuthFailblocktime=this.oldAuthFailblocktime;
this.htmltext="<div id='status'> </div>";
this.htmltext+="<h2 class='sectiontitle' align='left'><em>RF Management > Monitoring > </em> Coverage Hole Detection</h2>";
this.htmltext+= this.getHeaderHTML("Coverage");
this.htmltext+="<div id=\"tabcontentscontainer\">";
this.htmltext+="<div class='genericcontainer'>";
this.htmltext+="<table class='datatable' cellspacing=0 cellpadding=10 >" ;
this.htmltext+="<tr align='left'><td width=50% class='labelcell'>Enable Coverage Hole Detection</td>";
var x=(this.EnableDetection=='enable')?'checked':'';
this.htmltext+="<td><input class='radiocheckbox' name='f1'  "+WebUtil.isMaster()+" type='checkbox' "+x+"></td></tr>";
this.htmltext+="<tr align='left'><td class='labelcell'>High RSSI Threshold for Hole Detection</td>";
this.htmltext+="<td><input type='text' size='5'  "+WebUtil.isMaster()+" name='f2' value='"+this.RSSIHigh+"'></td></tr>";
this.htmltext+="<tr align='left'><td class='labelcell'>Low RSSI Threshold for Hole Detection</td>";
this.htmltext+="<td><input type='text' size='5'  "+WebUtil.isMaster()+" name='f3' value='"+this.RSSILow+"'></td></tr>";
this.htmltext+="<tr align='left'><td class='labelcell'>Ageout Time for Good RSSI Station (secs)</td>";
this.htmltext+="<td><input type='text' size='5'  "+WebUtil.isMaster()+" name='f4' value='"+this.GoodAgeout+"'></td></tr>";
this.htmltext+="<tr align='left'><td class='labelcell'>Delay Time for Hole Detection Event Generation (secs)</td>";
this.htmltext+="<td><input type='text' size='5'  "+WebUtil.isMaster()+" name='f5' value='"+this.Delay+"'></td></tr>";
this.htmltext+="<tr align='left'><td class='labelcell'>Idle Time for Bad RSSI station (secs)</td>";
this.htmltext+="<td><input type='text' size='5'  "+WebUtil.isMaster()+" name='f6' value='"+this.IdleAgeout+"'></td></tr>";
this.htmltext+="</table></div>";
this.htmltext+="<div align=right>";
this.htmltext+="<input type='button' value='Apply '  "+WebUtil.isMaster()+" class='button' OnClick='RFSMMonitoringCoverageHoleDetection.onSubmit()'>&nbsp;";
this.htmltext+="<input type='button' class='button' value='Clear'  "+WebUtil.isMaster()+" OnClick=\"location='"+Rfsm.URL+"Monitoring'\">";
this.htmltext+="</div>";
this.htmltext+="<div id='result'>&nbsp;</div>";
this.htmltext+="<div id='commands-container' class='genericcontainer'>";
this.htmltext+="<div class='containerheader'><h3>Commands</h3><a href=\"javascript:void(0);\" onClick=\"RFSMMonitoringCoverageHoleDetection.ToggleCommands(this);\">View Commands</a/></div>";
this.htmltext+="<div id='commands'></div></div>";
this.htmltext+="</div>";
var vm = WebUtil.show ('displayArea', true);
vm.innerHTML=this.htmltext;
WebUtil.stopWait();
if(errstr!=null) {
var vm=WebUtil.show('result',true);
vm.innerHTML=errstr;
}
}
this.getConfigCommands = function(bDisplay)
{
var commands=new Array();
var vm1=document.getElementsByName('f1')[0];
var vm2=document.getElementsByName('f2')[0];
var vm3=document.getElementsByName('f3')[0];
var vm4=document.getElementsByName('f4')[0];
var vm5=document.getElementsByName('f5')[0];
var vm6=document.getElementsByName('f6')[0];
var vm7=document.getElementsByName('f7')[0];
if(vm1.checked) this.EnableDetection='enable';
else this.EnableDetection='disable';
if(this.EnableDetection!=this.oldEnableDetection)
commands[commands.length]="stm coverage-hole-detection "+this.EnableDetection;
if(vm2.value!=this.RSSIHigh)
commands[commands.length]="stm good-rssi-threshold "+vm2.value;
if(vm3.value!=this.RSSILow)
commands[commands.length]="stm poor-rssi-threshold "+vm3.value;
if(vm4.value!=this.GoodAgeout)
commands[commands.length]="stm good-sta-ageout "+vm4.value;
if(vm5.value!=this.Delay)
commands[commands.length]="stm hole-detection-interval "+vm5.value;
if(vm6.value!=this.IdleAgeout)
commands[commands.length]="stm idle-sta-ageout "+vm6.value;
return commands;
}
this.onSubmit = function()
{
var commands=this.getConfigCommands(false);
var res='';
if(commands.length==0) {
res="<font color='blue'>No Changes were made</font>";
var vm=WebUtil.show('result',true);
vm.innerHTML=res;
return;
}
for (n = 0; n < commands.length; n++)
{
var xDoc =
WebUtil.execXml (WebUtil.execCommandContextXml + "?" +
commands[n]);
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode))
{
res+="Error processing command:"+ WebUtil.isError (dataNode)+"<br>";
}
}
if(res.length==0)
res="<font color='blue'>Configuration Updated Successfully</font>";
else
res="<font color='red'>"+res+"</font>";
var vm=WebUtil.show('result',true);
vm.innerHTML=res;
location=Rfsm.URL+"Monitoring&msg="+res;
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
var commands = this.getConfigCommands (true);
var cmdtext=document.getElementById('commands');
var text = '';
if(commands!=null) {
for (n = 0; n < commands.length; n++)
text += commands[n] + "<br>";
}
cmdtext.innerHTML =text;
}
}
}
RFSMMonitoringCoverageHoleDetection = new RFSMMonitoringCoverageHoleDetection();
function RFSMMonitoringInterferenceDetection()
{
this.oldEnableDetection='';
this.EnableDetection='';
this.oldThreshold='';
this.Threshold='';
this.oldTimeout='';
this.Timeout='';
this.oldWaitTime='';
this.WaitTime='';
this.getConfigHTML = function(errstr)
{
ArciNavList.setActive("Monitoring");
var xDoc =
WebUtil.execXml (WebUtil.execCommandContextXml + "?show wms global-policy");
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode))
{
alert ("Error getting Interference Detection Configuration:" +
WebUtil.isError (dataNode));
WebUtil.stopWait();
return new Array();
}
var tableNode = dataNode.childNodes[0];
this.oldEnableDetection=WebUtil.getKeyValue(tableNode,'detect-interference');
this.EnableDetection=this.oldEnableDetection;
this.oldThreshold=WebUtil.getKeyValue(tableNode,'interference-inc-threshold');
this.Threshold=this.oldThreshold;
this.oldTimeout=WebUtil.getKeyValue(tableNode,'interference-inc-timeout');
this.Timeout=this.oldTimeout;
this.oldWaitTime=WebUtil.getKeyValue(tableNode,'interference-wait-time');
this.WaitTime=this.oldWaitTime;
this.htmltext="<h2 class='sectiontitle' align='left'><em>RF Management >  Monitoring > </em> Interference Detection</h2>";
this.htmltext+=RFSMMonitoringCoverageHoleDetection.getHeaderHTML("Interference");
this.htmltext+="<div id=\"tabcontentscontainer\">";
this.htmltext+="<div class='genericcontainer'>";
this.htmltext+="<table class='datatable' cellspacing=0 cellpadding=10 >" ;
this.htmltext+="<tr align='left'><td class='labelcell'>Enable Interference Detection</td>";
var x=(this.EnableDetection=='enable')?'checked':'';
this.htmltext+="<td><input class='radiocheckbox' name='f1'  "+WebUtil.isMaster()+" type='checkbox' "+x+"></td></tr>";
this.htmltext+="<tr align='left'><td class='labelcell'> Interference Retry Increment Threshold(%)</td>";
this.htmltext+="<td><input type='text' size='5' name='f2'  "+WebUtil.isMaster()+" value='"+this.Threshold+"'></td></tr>";
this.htmltext+="<tr align='left'><td class='labelcell'>Interference Wait Time (secs)</td>";
this.htmltext+="<td><input type='text' size='5'name='f3'  "+WebUtil.isMaster()+" value='"+this.WaitTime+"'></td></tr>";
this.htmltext+="<tr align='left'><td class='labelcell'>Interference Quiet Time (secs)</td>";
this.htmltext+="<td><input type='text' size='5' name='f4'  "+WebUtil.isMaster()+" value='"+this.Timeout+"'></td></tr>";
this.htmltext+="</table></div>";
this.htmltext+="<div align=right>";
this.htmltext+="<input type='button' value='Apply '  "+WebUtil.isMaster()+" class='button' OnClick='RFSMMonitoringInterferenceDetection.onSubmit()'>&nbsp;";
this.htmltext+="<input type='button' class='button' value='Clear'  "+WebUtil.isMaster()+" OnClick=\"location='"+Rfsm.URL+"ID'\">";
this.htmltext+="</div>";
this.htmltext+="<div id='result'>&nbsp;</div>";
this.htmltext+="<div id='commands-container' class='genericcontainer'>";
this.htmltext+="<div class='containerheader'><h3>Commands</h3><a href=\"javascript:void(0);\" onClick=\"RFSMMonitoringInterferenceDetection.ToggleCommands(this);\">View Commands</a/></div>";
this.htmltext+="<div id='commands'></div></div>";
this.htmltext+="</div>";
var vm = WebUtil.show ('displayArea', true);
vm.innerHTML=this.htmltext;
if(errstr!=null) {
var vm=WebUtil.show('result',true);
vm.innerHTML=errstr;
}
}
this.getConfigCommands = function(bDisplay)
{
var commands=new Array();
var vm1=document.getElementsByName('f1')[0];
var vm2=document.getElementsByName('f2')[0];
var vm3=document.getElementsByName('f3')[0];
var vm4=document.getElementsByName('f4')[0];
if(vm1.checked) this.EnableDetection='enable';
else this.EnableDetection='disable';
if(bDisplay) commands[commands.length]='wms';
if(this.EnableDetection!=this.oldEnableDetection)
{
if(bDisplay)
commands[commands.length]=WebUtil.getSpaceChar()+"global-policy detect-interference "+this.EnableDetection;
else
commands[commands.length]="wms global-policy detect-interference "+this.EnableDetection + "2";
}
if(vm2.value!=this.Threshold) {
if((vm2.value<0))
{
var vm=WebUtil.show('result',true);
vm.innerHTML="<font color='red'>Invalid Value for Interference Retry Increment Threshold </font>";
return;
}
if(bDisplay)
commands[commands.length]=WebUtil.getSpaceChar()+"global-policy interference-inc-threshold "+vm2.value;
else
commands[commands.length]="wms global-policy interference-inc-threshold "+vm2.value;
}
if(vm3.value!=this.WaitTime)
{
if(bDisplay)
commands[commands.length]=WebUtil.getSpaceChar()+"global-policy interference-wait-time "+vm3.value;
else
commands[commands.length]="wms global-policy interference-wait-time "+vm3.value;
}
if(vm4.value!=this.Timeout)
{
if(bDisplay)
commands[commands.length]=WebUtil.getSpaceChar()+"global-policy interference-inc-timeout "+vm4.value;
else
commands[commands.length]="wms global-policy interference-inc-timeout "+vm4.value;
}
if(bDisplay && commands.length>1)
{
commands[commands.length]='!';
}
else if(bDisplay && commands.length<=1)
return new Array();
return commands;
}
this.onSubmit = function()
{
var commands=this.getConfigCommands(false);
var res='';
if(commands==null) return;
if(commands.length==0) {
res="<font color='blue'>No Changes were made</font>";
var vm=WebUtil.show('result',true);
vm.innerHTML=res;
return;
}
for (n = 0; n < commands.length; n++)
{
var xDoc =
WebUtil.execXml (WebUtil.execCommandContextXml + "?" +
commands[n]);
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode))
{
res+="Error processing command:"+ WebUtil.isError (dataNode)+"<br>";
}
}
if(res.length==0)
res="<font color='blue'>Configuration Updated Successfully</font>";
else
res="<font color='red'>"+res+"</font>";
var vm=WebUtil.show('result',true);
vm.innerHTML=res;
location=Rfsm.URL+"ID&msg="+res;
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
var commands = this.getConfigCommands (true);
var cmdtext=document.getElementById('commands');
var text = '';
if(commands!=null) {
for (n = 0; n < commands.length; n++)
text += commands[n] + "<br>";
}
cmdtext.innerHTML =text;
}
}
}
RFSMMonitoringInterferenceDetection = new RFSMMonitoringInterferenceDetection();
function RFSMMonitoringEventThresholds()
{
this.old_fer_high_wm='';
this.old_fer_low_wm='';
this.old_frr_high_wm='';
this.old_frr_low_wm='';
this.old_flsr_high_wm='';
this.old_flsr_low_wm='';
this.old_fnur_high_wm='';
this.old_fnur_low_wm='';
this.old_frer_high_wm='';
this.old_frer_low_wm='';
this.old_ffr_high_wm='';
this.old_ffr_low_wm='';
this.old_bwr_high_wm='';
this.old_bwr_low_wm='';
this.fer_high_wm='';
this.fer_low_wm='';
this.frr_high_wm='';
this.frr_low_wm='';
this.flsr_high_wm='';
this.flsr_low_wm='';
this.fnur_high_wm='';
this.fnur_low_wm='';
this.frer_high_wm='';
this.frer_low_wm='';
this.ffr_high_wm='';
this.ffr_low_wm='';
this.bwr_high_wm='';
this.bwr_low_wm='';
this.getConfigHTML = function(errorstr)
{
ArciNavList.setActive("Monitoring");
this.htmltext="<div id='status'> </div>";
this.htmltext+="<h2 class='sectiontitle' align='left'><em>RF Management >  Monitoring ></em> Event Thresholds</h2>";
this.htmltext+=RFSMMonitoringCoverageHoleDetection.getHeaderHTML("Events");
this.htmltext+="<div id=\"tabcontentscontainer\">";
this.htmltext+="<div class='genericcontainer'>";
this.htmltext+="<table class='datatable' cellspacing=0 cellpadding=10 >" ;
var xDoc =
WebUtil.execXml (WebUtil.execCommandContextXml + "?show wms event-threshold");
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode))
{
alert ("Error getting Event Thresholds:" +
WebUtil.isError (dataNode));
WebUtil.stopWait();
return new Array();
}
var tableNode = dataNode.childNodes[0];
this.old_fer_high_wm=WebUtil.getKeyValue(tableNode,'fer-high-wm');
this.fer_high_wm=this.old_fer_high_wm;
this.old_fer_low_wm=WebUtil.getKeyValue(tableNode,'fer-low-wm');
this.fer_low_wm=this.old_fer_low_wm;
this.old_frr_high_wm=WebUtil.getKeyValue(tableNode,'frr-high-wm');
this.frr_high_wm=this.old_frr_high_wm;
this.old_frr_low_wm=WebUtil.getKeyValue(tableNode,'frr-low-wm');
this.frr_low_wm=this.old_frr_low_wm;
this.old_flsr_high_wm=WebUtil.getKeyValue(tableNode,'flsr-high-wm');
this.flsr_high_wm=this.old_flsr_high_wm;
this.old_flsr_low_wm=WebUtil.getKeyValue(tableNode,'flsr-low-wm');
this.flsr_low_wm=this.old_flsr_low_wm;
this.old_fnur_high_wm=WebUtil.getKeyValue(tableNode,'fnur-high-wm');
this.fnur_high_wm=this.old_fnur_high_wm;
this.old_fnur_low_wm=WebUtil.getKeyValue(tableNode,'fnur-low-wm');
this.fnur_low_wm=this.old_fnur_low_wm;
this.old_frer_high_wm=WebUtil.getKeyValue(tableNode,'frer-high-wm');
this.frer_high_wm=this.old_frer_high_wm;
this.old_frer_low_wm=WebUtil.getKeyValue(tableNode,'frer-low-wm');
this.frer_low_wm=this.old_frer_low_wm;
this.old_ffr_high_wm=WebUtil.getKeyValue(tableNode,'ffr-high-wm');
this.ffr_high_wm=this.old_ffr_high_wm;
this.old_ffr_low_wm=WebUtil.getKeyValue(tableNode,'ffr-low-wm');
this.ffr_low_wm=this.old_ffr_low_wm;
this.old_bwr_high_wm=WebUtil.getKeyValue(tableNode,'bwr-high-wm');
this.bwr_high_wm=this.old_bwr_high_wm;
this.old_bwr_low_wm=WebUtil.getKeyValue(tableNode,'bwr-low-wm');
this.bwr_low_wm=this.old_bwr_low_wm;
this.htmltext+="<tr align='left'><td width=50% class='labelcell'> Bandwidth Rate-High Watermark(%) </td>";
this.htmltext+="<td><input type='text'  "+WebUtil.isMaster()+" name='bwrh' value='"+this.bwr_high_wm+"' size='5'></td></tr>";
this.htmltext+="<tr align='left'><td class='labelcell'>Bandwidth Rate-Low Watermark (%)</td>";
this.htmltext+="<td><input type='text'  "+WebUtil.isMaster()+"  name='bwrl' value='"+this.bwr_low_wm+"' size='5'></td></tr>";
this.htmltext+="<tr align='left'><td class='labelcell'> Frame Error Rate-High Watermark (%)</td>";
this.htmltext+="<td><input type='text'  "+WebUtil.isMaster()+" name='ferh' value='"+this.fer_high_wm+"' size='5'></td></tr>";
this.htmltext+="<tr align='left'><td class='labelcell'>Frame Error Rate-Low Watermark (%)</td>";
this.htmltext+="<td><input type='text'  "+WebUtil.isMaster()+" size='5' name='ferl' value='"+this.fer_low_wm+"'></td></tr>";
this.htmltext+="<tr align='left'><td class='labelcell'>Frame Fragmentation Rate-High Watermark (%)</td>";
this.htmltext+="<td><input type='text'  "+WebUtil.isMaster()+" name='ffrh' value='"+this.ffr_high_wm+"'  size='5'></td></tr>";
this.htmltext+="<tr align='left'><td class='labelcell'> Frame Fragmentation Rate-Low Watermark (%)</td>";
this.htmltext+="<td><input type='text'  "+WebUtil.isMaster()+" name='ffrl' value='"+this.ffr_low_wm+"'  size='5'></td></tr>";
this.htmltext+="<tr align='left'><td class='labelcell'> Frame Low Speed Rate-High Watermark (%)</td>";
this.htmltext+="<td><input type='text'  "+WebUtil.isMaster()+" name='flsrh' value='"+this.flsr_high_wm+"'  size='5'></td></tr>";
this.htmltext+="<tr align='left'><td class='labelcell'>  Frame Low Speed Rate-Low Watermark (%)</td>";
this.htmltext+="<td><input type='text'  "+WebUtil.isMaster()+" name='flsrl' value='"+this.flsr_low_wm+"'  size='5'></td></tr>";
this.htmltext+="<tr align='left'><td class='labelcell'> Frame Non Unicast Rate-High Watermark(%)</td>";
this.htmltext+="<td><input type='text'  "+WebUtil.isMaster()+" name='fnurh' value='"+this.fnur_high_wm+"' size='5'></td></tr>";
this.htmltext+="<tr align='left'><td class='labelcell'> Frame Non Unicast Rate-Low Watermark(%)</td>";
this.htmltext+="<td><input type='text'  "+WebUtil.isMaster()+" name='fnurl' value='"+this.fnur_low_wm+"' size='5'></td></tr>";
this.htmltext+="<tr align='left'><td class='labelcell'> Frame Receive Error Rate-High Watermark (%)</td>";
this.htmltext+="<td><input type='text'  "+WebUtil.isMaster()+" name='frerh' value='"+this.frer_high_wm+"'  size='5'></td></tr>";
this.htmltext+="<tr align='left'><td class='labelcell'> Frame Receive Error Rate-Low Watermark(%)</td>";
this.htmltext+="<td><input type='text'  "+WebUtil.isMaster()+" name='frerl' value='"+this.frer_low_wm+"'  size='5'></td></tr>";
this.htmltext+="<tr align='left'><td class='labelcell'>  Frame Retry Rate-High Watermark  (%)</td>";
this.htmltext+="<td><input type='text' "+WebUtil.isMaster()+"  name='frrh' value='"+this.frr_high_wm+"'  size='5'></td></tr>";
this.htmltext+="<tr align='left'><td class='labelcell'> Frame Retry Rate-Low Watermark (%)</td>";
this.htmltext+="<td><input type='text'  "+WebUtil.isMaster()+" name='frrl' value='"+this.frr_low_wm+"'  size='5'></td></tr>";
this.htmltext+="</table></div>";
this.htmltext+="<div align=right>";
this.htmltext+="<input type='button' value='Apply '  "+WebUtil.isMaster()+" class='button' OnClick='RFSMMonitoringEventThresholds.onSubmit()'>&nbsp;";
this.htmltext+="<input type='button' class='button' value='Clear'  "+WebUtil.isMaster()+" OnClick=\"location='"+Rfsm.URL+"ET'\">";
this.htmltext+="</div>";
this.htmltext+="<tr><td><div id='result'>&nbsp;</div></td></tr>";
this.htmltext+="<tr><td><div id='commands-container' class='genericcontainer'>";
this.htmltext+="<div class='containerheader'><h3>Commands</h3><a href=\"javascript:void(0);\" onClick=\"RFSMMonitoringEventThresholds.ToggleCommands(this);\">View Commands</a/></div>";
this.htmltext+="<div id='commands'></div></div></td></tr>";
var vm = WebUtil.show ('displayArea', true);
vm.innerHTML=this.htmltext;
if((errorstr!=null)&&(errorstr!='null'))
{
var vm = WebUtil.show ('result', true);
vm.innerHTML=errorstr;
}
}
this.spitOutError = function(error)
{
var vm=WebUtil.show('result',true);
vm.innerHTML="<font color='red'>"+error+"</font>";
}
this.getConfigCommands = function(bDisplay)
{
var commands=new Array();
if(bDisplay) commands[commands.length]='wms';
var val=document.getElementsByName('ferh')[0].value;
if(this.fer_high_wm!=val)
{
if(!WebUtil.checkRange(val,0,100))
{
this.spitOutError("Invalid value for Frame Error Rate High WaterMark");
return null;
}
if(bDisplay)
commands[commands.length]=WebUtil.getSpaceChar()+"event-threshold fer-high-wm "+val;
else
commands[commands.length]="wms event-threshold fer-high-wm "+val;
}
var val1=document.getElementsByName('ferl')[0].value;
if(this.fer_low_wm!=val1)
{
if(!WebUtil.checkRange(val1,0,100))
{
this.spitOutError("Invalid value for Frame Error Rate Low WaterMark");
return null;
}
if(bDisplay)
commands[commands.length]=WebUtil.getSpaceChar()+"event-threshold fer-low-wm "+val1;
else
commands[commands.length]="wms event-threshold fer-low-wm "+val1;
}
if(parseInt(val1)>parseInt(val)) {
this.spitOutError("The low watermark for Frame Error Rate is higher than the high watermark");
return null;
}
var val=document.getElementsByName('frrh')[0].value;
if(this.frr_high_wm!=val)
{
if(!WebUtil.checkRange(val,0,100))
{
this.spitOutError("Invalid value for Frame Retry Rate High WaterMark");
return null;
}
if(bDisplay)
commands[commands.length]=WebUtil.getSpaceChar()+"event-threshold frr-high-wm "+val;
else
commands[commands.length]="wms event-threshold frr-high-wm "+val;
}
var val1=document.getElementsByName('frrl')[0].value;
if(this.frr_low_wm!=val1)
{
if(!WebUtil.checkRange(val1,0,100))
{
this.spitOutError("Invalid value for Frame Retry Rate Low WaterMark");
return null;
}
if(bDisplay)
commands[commands.length]=WebUtil.getSpaceChar()+"event-threshold frr-low-wm "+val1;
else
commands[commands.length]="wms event-threshold frr-low-wm "+val1;
}
if(parseInt(val1)>parseInt(val)) {
this.spitOutError("The low watermark for Frame Retry Rate is higher than the high watermark");
return  null;
}
var val=document.getElementsByName('flsrh')[0].value;
if(this.flsr_high_wm!=val)
{
if(!WebUtil.checkRange(val,0,100))
{
this.spitOutError("Invalid value for Frame Low Speed Rate High WaterMark");
return null;
}
if(bDisplay)
commands[commands.length]=WebUtil.getSpaceChar()+"event-threshold flsr-high-wm "+val;
else
commands[commands.length]="wms event-threshold flsr-high-wm "+val;
}
var val1=document.getElementsByName('flsrl')[0].value;
if(this.flsr_low_wm!=val1)
{
if(!WebUtil.checkRange(val1,0,100))
{
this.spitOutError("Invalid value for Frame Low Speed Rate Low WaterMark");
return null;
}
if(bDisplay)
commands[commands.length]=WebUtil.getSpaceChar()+"event-threshold flsr-low-wm "+val1;
else
commands[commands.length]="wms event-threshold flsr-low-wm "+val1;
}
if(parseInt(val1)>parseInt(val)) {
this.spitOutError("The low watermark for Frame Low Speed Rate is higher than the high watermark");
return null;
}
var val=document.getElementsByName('fnurh')[0].value;
if(this.fnur_high_wm!=val)
{
if(!WebUtil.checkRange(val,0,100))
{
this.spitOutError("Invalid value for Frame Non Unicast Rate High WaterMark");
return null;
}
if(bDisplay)
commands[commands.length]=WebUtil.getSpaceChar()+"event-threshold fnur-high-wm "+val;
else
commands[commands.length]="wms event-threshold fnur-high-wm "+val;
}
var val1=document.getElementsByName('fnurl')[0].value;
if(this.fnur_low_wm!=val)
{
if(!WebUtil.checkRange(val1,0,100))
{
this.spitOutError("Invalid value for Frame Non Unicast Rate Low WaterMark");
return null;
}
if(bDisplay)
commands[commands.length]=WebUtil.getSpaceChar()+"event-threshold fnur-low-wm "+val1;
else
commands[commands.length]="wms event-threshold fnur-low-wm "+val1;
}
if(parseInt(val1)>parseInt(val)) {
this.spitOutError("The low watermark for Frame Non Unicast Rate is higher than the high watermark");
return null;
}
var val=document.getElementsByName('frerh')[0].value;
if(this.frer_high_wm!=val)
{
if(!WebUtil.checkRange(val,0,100))
{
this.spitOutError("Invalid value for Frame Receive Error Rate High WaterMark");
return null;
}
if(bDisplay)
commands[commands.length]=WebUtil.getSpaceChar()+"event-threshold frer-high-wm "+val;
else
commands[commands.length]="wms event-threshold frer-high-wm "+val;
}
var val1=document.getElementsByName('frerl')[0].value;
if(this.frer_low_wm!=val1)
{
if(!WebUtil.checkRange(val1,0,100))
{
this.spitOutError("Invalid value for Frame Receive Error Rate Low WaterMark");
return null;
}
if(bDisplay)
commands[commands.length]=WebUtil.getSpaceChar()+"event-threshold frer-low-wm "+val1;
else
commands[commands.length]="wms event-threshold frer-low-wm "+val1;
}
if(parseInt(val1)>parseInt(val)) {
this.spitOutError("The low watermark for Frame Receive Error Rate is higher than the high watermark");
return null;
}
var val=document.getElementsByName('ffrh')[0].value;
if(this.ffr_high_wm!=val)
{
if(!WebUtil.checkRange(val,0,100))
{
this.spitOutError("Invalid value for Frame Fragmentation Rate High WaterMark");
return null;
}
if(bDisplay)
commands[commands.length]=WebUtil.getSpaceChar()+"event-threshold ffr-high-wm "+val;
else
commands[commands.length]="wms event-threshold ffr-high-wm "+val;
}
var val1=document.getElementsByName('ffrl')[0].value;
if(this.ffr_low_wm!=val1)
{
if(!WebUtil.checkRange(val1,0,100))
{
this.spitOutError("Invalid value for Frame Fragmentation Rate Low WaterMark");
return null;
}
if(bDisplay)
commands[commands.length]=WebUtil.getSpaceChar()+"event-threshold ffr-low-wm "+val1;
else
commands[commands.length]="wms event-threshold ffr-low-wm "+val1;
}
if(parseInt(val1)>parseInt(val)) {
this.spitOutError("The low watermark for Frame Fragmentation Rate is higher than the high watermark");
return null;
}
var val=document.getElementsByName('bwrh')[0].value;
if(this.bwr_high_wm!=val)
{
if(bDisplay)
commands[commands.length]=WebUtil.getSpaceChar()+"event-threshold bwr-high-wm "+val;
else
commands[commands.length]="wms event-threshold bwr-high-wm "+val;
}
if((parseInt(val)>100)||(parseInt(val)<0))
{
this.spitOutError("Invalid value for Bandwidth Rate-High watermark");
return null;
}
var val=document.getElementsByName('bwrl')[0].value;
if(this.bwr_low_wm!=val)
{
if(bDisplay)
commands[commands.length]=WebUtil.getSpaceChar()+"event-threshold bwr-low-wm "+val;
else
commands[commands.length]="wms event-threshold bwr-low-wm "+val;
}
if((parseInt(val)>100)||(parseInt(val)<0))
{
this.spitOutError("Invalid value for Bandwidth Rate-Low watermark");
return null;
}
var val1=document.getElementsByName('bwrh')[0].value;
if(parseInt(val1)<parseInt(val))
{
this.spitOutError("The low watermark for Bandwidth Rate is higher than the high watermark");
return null;
}
if(bDisplay && commands.length>1)
{
commands[commands.length]='!';
}
else if(bDisplay && commands.length<=1)
return new Array();
return commands;
}
this.onSubmit = function()
{
var commands=this.getConfigCommands(false);
var res='';
if(commands==null) {
return;
}
if(commands.length==0) {
res="<font color='blue'>No Changes were made</font>";
var vm=WebUtil.show('result',true);
vm.innerHTML=res;
return;
}
for (n = 0; n < commands.length; n++)
{
var xDoc =
WebUtil.execXml (WebUtil.execCommandContextXml + "?" +
commands[n]);
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode))
{
res+="Error processing command:"+ WebUtil.isError (dataNode)+"<br>";
}
}
if(res.length==0)
res="<font color='blue'>Configuration Updated Successfully</font>";
else
res="<font color='red'>"+res+"</font>";
var vm=WebUtil.show('result',true);
vm.innerHTML=res;
location=Rfsm.URL+"ET&msg="+res;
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
var commands = this.getConfigCommands (true);
var cmdtext=document.getElementById('commands');
var text = '';
if(commands!=null) {
for (n = 0; n < commands.length; n++)
text += commands[n] + "<br>";
}
cmdtext.innerHTML =text;
}
}
}
RFSMMonitoringEventThresholds = new RFSMMonitoringEventThresholds();
function RFSMProtection ()
{
this.oldDosProtection='';
this.oldStaDos='';
this.oldStaDosBlock='';
this.oldAuthFailblocktime='';
this.DosProtection='';
this.StaDos='';
this.StaDosBlock='';
this.AuthFailblocktime='';
this.getConfigHTML = function(errstr)
{
ArciNavList.setActive("Protection");
var xDoc =
WebUtil.execXml (WebUtil.execCommandContextXml + "?show stm config");
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode))
{
alert ("Error getting Protection Configuration:" +
WebUtil.isError (dataNode));
WebUtil.stopWait();
return new Array();
}
var tableNode = dataNode.childNodes[0];
this.oldDosProtection=WebUtil.getKeyValue(tableNode,'dos-prevention');
this.DosProtection=this.oldDosProtection;
this.oldStaDos=WebUtil.getKeyValue(tableNode,'sta-dos-prevention');
this.StaDos=this.oldStaDos;
this.oldStaBlock=WebUtil.getKeyValue(tableNode,'sta-dos-block-time');
this.StaBlock=this.oldStaBlock;
this.oldAuthFailblocktime=WebUtil.getKeyValue(tableNode,'auth-failure-block-time');
this.AuthFailblocktime=this.oldAuthFailblocktime;
this.htmltext="<h2 class='sectiontitle' align='left'><em> RF Spectrum Mgmt > </em>Protection</h2>";
if(WebUtil.isLicenseKeyInstalled(WebUtil.WLAN_SW) &&
!(WebUtil.isLicenseKeyInstalled(WebUtil.WLAN_SGW)||
WebUtil.isLicenseKeyInstalled(WebUtil.WLAN_IDS)||
WebUtil.isLicenseKeyInstalled(WebUtil.WLAN_RFD)))
this.htmltext="<h2 class='sectiontitle' align='left'><em> RF Management > </em>Security > Dos Protection</h2>";
else
this.htmltext="<h2 class='sectiontitle' align='left'><em> RF Management > </em>Protection</h2>";
if(WebUtil.isLicenseKeyInstalled(WebUtil.WLAN_SW) &&
!(WebUtil.isLicenseKeyInstalled(WebUtil.WLAN_SGW)||
WebUtil.isLicenseKeyInstalled(WebUtil.WLAN_IDS)||
WebUtil.isLicenseKeyInstalled(WebUtil.WLAN_RFD)))
this.htmltext+=RFSMProtection.getHeaderHTML('DoS');
this.htmltext+="<div class='genericcontainer'>";
this.htmltext+="<table class='datatable'>" ;
this.htmltext+="<tr><td><div class='containerheader' align='left'><h3>DoS Protection</h3></div>";
this.htmltext+="<table class='datatable' cellspacing=0 cellpadding=10 >" ;
this.htmltext+="<tr align='left'><td class='labelcell'>Enable Access Point DoS Protection</td>";
var x=(this.DosProtection=='enable')?'checked':'';
this.htmltext+="<td><input class='radiocheckbox' name='DosProtection' "+WebUtil.isMaster()+"  type='checkbox' "+x+" ></td></tr>";
this.htmltext+="<tr align='left'><td class='labelcell'>Enable Client DoS protection</td>";
var x=(this.StaDos=='enable')?'checked':'';
this.htmltext+="<td><input class='radiocheckbox'  "+WebUtil.isMaster()+" name='StaDos' type='checkbox' "+x+" ></td></tr>";
this.htmltext+="<tr align='left'><td class='labelcell'>DoS Client Block Time (secs)</td>";
this.htmltext+="<td><input type='text' name='StaBlock'  "+WebUtil.isMaster()+" value='"+this.StaBlock+"' size='5'></td></tr>";
var remove2='';
if (!(WebUtil.isLicenseKeyInstalled(WebUtil.WLAN_IDS)))
{
remove2=" style='display:none' ";
}
this.htmltext+="<tr align='left'" + remove2 +"><td class='labelcell'>Authentication Failure Block Time (secs)<font color='blue'>('0' blocks stations indefinitely)</font></td>";
this.htmltext+="<td><input type='text' size='5'  "+WebUtil.isMaster()+" name='authBlock' value='"+this.AuthFailblocktime+"'></td></tr>";
this.htmltext+="</table></div></td></tr>";
this.htmltext+="</table></div>";
this.htmltext+="<div align=right>";
this.htmltext+="<input type='button' value='Apply '  "+WebUtil.isMaster()+" class='button' OnClick='RFSMProtection.onSubmit()'>&nbsp;";
this.htmltext+="<input type='button' class='button' value='Clear'  "+WebUtil.isMaster()+" OnClick=\"location='"+Rfsm.URL+"Protection'\">";
this.htmltext+="</div>";
this.htmltext+="<div id='result'>&nbsp;</div>";
this.htmltext+="<div id='commands-container' class='genericcontainer'>";
this.htmltext+="<div class='containerheader'><h3>Commands</h3><a href=\"javascript:void(0);\" onClick=\"RFSMProtection.ToggleCommands(this);\">View Commands</a/></div>";
this.htmltext+="<div id='commands'></div></div>";
var vm = WebUtil.show ('displayArea', true);
vm.innerHTML=this.htmltext;
WebUtil.stopWait();
if(errstr!=null) {
var vm=WebUtil.show('result',true);
vm.innerHTML=errstr;
}
}
this.getConfigCommands = function(bDisplay)
{
var commands=new Array();
var vm=document.getElementsByName('DosProtection')[0];
if(vm.checked)
this.DosProtection='enable';
else
this.DosProtection='disable';
if(this.DosProtection!=this.oldDosProtection)
commands[commands.length]="stm dos-prevention "+this.DosProtection;
var vm=document.getElementsByName('StaDos')[0];
if(vm.checked)
this.StaDos='enable';
else
this.StaDos='disable';
if(this.StaDos!=this.oldStaDos)
commands[commands.length]="stm sta-dos-prevention "+this.StaDos;
var vm=document.getElementsByName('StaBlock')[0];
if(this.StaBlock!=vm.value)
commands[commands.length]="stm sta-dos-block-time "+vm.value;
var vm=document.getElementsByName('authBlock')[0];
if(this.AuthFailblocktime!=vm.value)
commands[commands.length]="stm auth-failure-block-time "+vm.value;
return commands;
}
this.onSubmit = function()
{
var commands=this.getConfigCommands(false);
var res='';
if(commands.length==0) {
res="<font color='blue'>No Changes were made</font>";
var vm=WebUtil.show('result',true);
vm.innerHTML=res;
return;
}
for (n = 0; n < commands.length; n++)
{
var xDoc =
WebUtil.execXml (WebUtil.execCommandContextXml + "?" +
commands[n]);
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode))
{
res+="Error processing command:"+ WebUtil.isError (dataNode)+"<br>";
}
}
if(res.length==0)
res="<font color='blue'>Configuration Updated Successfully</font>";
else
res="<font color='red'>"+res+"</font>";
var vm=WebUtil.show('result',true);
vm.innerHTML=res;
location=Rfsm.URL+"Protection&msg="+res;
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
var commands = this.getConfigCommands (true);
var cmdtext=document.getElementById('commands');
var text = '';
if(commands!=null) {
for (n = 0; n < commands.length; n++)
text += commands[n] + "<br>";
}
cmdtext.innerHTML =text;
}
}
}
RFSMProtection = new RFSMProtection();
function   RFSMOptimization()
{
this.oldBeaconAgeout='';
this.BeaconAgeout='';
this.oldAPChannelUpdateFrequency='';
this.oldGoodChannelIndex='';
this.GoodChannelIndex='';
this.APChannelUpdateFrequency='';
this.oldChannelUpdateInterval='';
this.ChannelUpdateInterval='';
this.oldComputeTreeDepth='';
this.ComputeTreeDepth='';
this.oldDataDiscoveredAgeout='';
this.DataDiscoveredAgeout='';
this.oldErrorRateThreshold='';
this.ErrorRateThreshold='';
this.oldScanInterval='';
this.ScanInterval='';
this.oldScanTime='';
this.ScanTime='';
this.oldSelfHealing='';
this.SelfHealing='';
this.oldmaxhaneighbors='';
this.maxhaneighbors='';
this.oldneighbortxpowerbump='';
this.neighbortxpowerbump='';
this.oldhacomputetime='';
this.hacomputetime='';
this.oldScanning='';
this.Scanning='';
this.oldAssignment='';
this.Assignment='';
this.oldLoadBalancing='';
this.oldMaxRetries='';
this.oldUserHigh='';
this.oldUserLow='';
this.oldUtilHigh='';
this.oldUtilLow='';
this.LoadBalancing='';
this.MaxRetries='';
this.UserHigh='';
this.UserLow='';
this.UtilHigh='';
this.UtilLow='';
this.getHeader=function(str)
{
var rra="";
var sh="";
var lb="";
var arm="";
if(str=="r")
rra="class=active";
else if(str=="s")
sh="class=active";
else if(str=="a")
arm="class=active";
else
lb="class=active";
this.htmltext="<div id='tabscontainer'>";
this.htmltext+="<ul id='tablist'>";
this.htmltext+="<li id='nav-2'><a href='"+Rfsm.URL+"SelfHealing'" + sh + ">Self Healing</a></li>";
this.htmltext+="<li id='nav-3'><a href='"+Rfsm.URL+"LoadBalancing'"+ lb + ">Load Balancing</a></li>";
this.htmltext+="</ul>";
return this.htmltext;
}
this.getConfigHTML = function(errstr)
{
ArciNavList.setActive("Optimization");
this.htmltext="";
this.htmltext+="<h2 class='sectiontitle' align='left'><em> RF Management > Optimization > </em> Auto RRA </h2>";
this.htmltext+=this.getHeader("r");
this.htmltext+="<div class='genericcontainer'>";
this.htmltext+="<tr><td><div class='containerheader' align='left'><h3>Auto RRA</h3></div>";
this.htmltext+="<table class='datatable' cellspacing=0 cellpadding=10 >" ;
var xDoc =
WebUtil.execXml (WebUtil.execCommandContextXml + "?show wms auto-rra");
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode))
{
alert ("Error getting Calibration Configuration:" +
WebUtil.isError (dataNode));
return new Array();
}
var tableNode = dataNode.childNodes[0];
this.htmltext+="<tr align='left'><td class='labelcell'>Channel Auto Select</td>";
this.oldAssignment=JsspCore.trim(WebUtil.getKeyValue(tableNode,'assignment'));
this.Assignment=this.oldAssignment;
var ch=(this.Assignment=='enable')?' checked ':'';
this.htmltext+="<td><input type='checkbox' class='radiocheckbox' "+WebUtil.isMaster()+ch+" name='assignment' ></td></tr>";
this.htmltext+="<tr align='left'><td class='labelcell'>Channel Scanning</td>";
this.oldScanning=JsspCore.trim(WebUtil.getKeyValue(tableNode,'scanning'));
this.Scanning=this.oldScanning;
var ch=(this.Scanning=='enable')?' checked ':'';
this.htmltext+="<td><input type='checkbox' class='radiocheckbox' "+WebUtil.isMaster()+ch+" name='scanning' ></td></tr>";
this.htmltext+="<tr align='left'><td class='labelcell'>Beacon Discovered BSSID Ageout Time (secs)</td>";
this.oldBeaconAgeout=WebUtil.getKeyValue(tableNode,'beacon-discovered-ageout');
this.BeaconAgeout=this.oldBeaconAgeout;
this.htmltext+="<td><input type='textbox' size='5'  "+WebUtil.isMaster()+" name='beacondisageout' value='"+this.BeaconAgeout+"'></td></tr>";
this.htmltext+="<tr align='left'><td class='labelcell'>AP Calibration Frequency</td>";
this.oldAPChannelUpdateFrequency=WebUtil.getKeyValue(tableNode,'channel-update-dampen-interval');
this.APChannelUpdateFrequency=this.oldAPChannelUpdateFrequency;
this.htmltext+="<td><input type='textbox'  "+WebUtil.isMaster()+" size='5' name='apchannelupdate' value='"+
this.APChannelUpdateFrequency+"'></td></tr>";
this.htmltext+="<tr align='left'><td class='labelcell'>AM Channel Update Frequency</td>";
this.oldChannelUpdateInterval=WebUtil.getKeyValue(tableNode,'channel-update-trigger-interval');
this.ChannelUpdateInterval=this.oldChannelUpdateInterval;
this.htmltext+="<td><input type='textbox' size='5'  "+WebUtil.isMaster()+" name='amchannelupdate' value='"+
this.ChannelUpdateInterval+"'></td></tr>";
this.htmltext+="<tr align='left'><td class='labelcell'>Channel Assignment Computation Neighbor Depth </td>";
this.oldComputeTreeDepth=WebUtil.getKeyValue(tableNode,'compute-tree-depth');
this.ComputeTreeDepth=this.oldComputeTreeDepth;
this.htmltext+="<td><input type='textbox' size='5'  "+WebUtil.isMaster()+" name='computetree' value='"+this.ComputeTreeDepth+"'></td></tr>";
this.oldDataDiscoveredAgeout=WebUtil.getKeyValue(tableNode,'data-discovered-ageout');
this.DataDiscoveredAgeout=this.oldDataDiscoveredAgeout;
this.htmltext+="<tr align='left'><td class='labelcell'>Data Discovered BSSID Ageout Time</td>";
this.htmltext+="<td><input type='textbox' size='5' "+WebUtil.isMaster()+" name='datadisageout'  value='"+
this.DataDiscoveredAgeout+"'></td></tr>";
this.htmltext+="<tr align='left'><td class='labelcell'>Error Rate Threshold for Channel Recomputation(%)</td>";
this.oldErrorRateThreshold=WebUtil.getKeyValue(tableNode,'error-rate-threshold');
this.ErrorRateThreshold=this.oldErrorRateThreshold;
this.htmltext+="<td><input type='textbox' size='5'  "+WebUtil.isMaster()+" name='errorratethreshold' value='"+
this.ErrorRateThreshold+"'></td></tr>";
this.htmltext+="<tr align='left'><td class='labelcell'>Good/Bad Channel Ratio Threshold for Channel Recomputation(%)</td>";
this.oldScanInterval=WebUtil.getKeyValue(tableNode,'scan-interval');
this.ScanInterval=this.oldScanInterval;
this.oldGoodChannelIndex=WebUtil.getKeyValue(tableNode,'good-channel-index');
this.GoodChannelIndex=this.oldGoodChannelIndex;
this.htmltext+="<td><input type='textbox' size='5'  "+WebUtil.isMaster()+" name='goodchannelindex' value='"+
this.GoodChannelIndex+"'></td></tr>";
this.htmltext+="<tr align='left'><td class='labelcell'>Channel Scan Frequency</td>";
this.htmltext+="<td><input type='textbox' size='5'  "+WebUtil.isMaster()+" name='scanfreq' value='"+
this.ScanInterval+"'></td></tr>";
this.oldScanTime=WebUtil.getKeyValue(tableNode,'scan-time');
this.ScanTime=this.oldScanTime;
this.htmltext+="<tr align='left'><td class='labelcell'>Channel Scan Time (msecs)</td>";
this.htmltext+="<td><input type='textbox' size='5'  "+WebUtil.isMaster()+" name='scantime'  value='"+this.ScanTime+"'></td></tr>";
this.htmltext+="</table></div></td></tr>";
this.htmltext+="</div>";
this.htmltext+="<tr align='right'><td colspan='2 align='right'> <input type='button' class='button'  "+WebUtil.isMaster()+" value='Clear' OnClick=\"location='"+Rfsm.URL+"AutoRRA'\"> <input type='button'  "+WebUtil.isMaster()+" value='Apply ' class='button' OnClick='RFSMOptimization.onSubmitRRA()'></td></tr>";
this.htmltext+="<div id='result'></div>";
this.htmltext+="<tr><td><div id='commands-container' class='genericcontainer'>";
this.htmltext+="<div class='containerheader'><h3>Commands</h3><a href=\"javascript:void(0);\" onClick=\"RFSMOptimization.ToggleCommandsRRA(this);\">View Commands</a/></div>";
this.htmltext+="<div id='commands'></div></div></td></tr>";
this.htmltext+="</table></div>";
var vm = WebUtil.show ('displayArea', true);
vm.innerHTML=this.htmltext;
WebUtil.stopWait();
if(errstr!=null) {
var vm=WebUtil.show('result',true);
vm.innerHTML=errstr;
}
}
this.getConfigARM = function(errstr)
{
ArciNavList.setActive("Optimization");
this.htmltext="";
this.htmltext+="<h2 class='sectiontitle' align='left'><em> RF Management > Optimization > </em> ARM </h2>";
this.htmltext+=this.getHeader("a");
this.htmltext+="<div class='genericcontainer'>";
var xDoc =
WebUtil.execXml (WebUtil.getRunningConfigXml+"?8224");
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode))
{
alert ("Error getting Optimization Configuration:" +
WebUtil.isError (dataNode));
return new Array();
}
var cnodes= dataNode.getElementsByTagName("cmd");
if(0 == cnodes.length) {
alert ("Error getting Optimization Configuration");
return new Array();
}
var armcmd= new Array();
for(i = 0; i < cnodes.length; i++) {
var str= WebUtil.nodeToString(cnodes[i]);
if(-1 != str.indexOf("arm")) {
armcmd[armcmd.length] = str;
}
}
for(i = 0; i < armcmd.length; i++) {
var w= armcmd[i].split(" ");
if(3 > w.length)
continue;
if("min-scan-time" == w[1]) {
this.oldarmminst= w[2];
}
else if("ideal-coverage-index" == w[1]) {
this.oldarmici= w[2];
}
else if("acceptable-coverage-index" == w[1]) {
this.oldarmaci= w[2];
}
else if("wait-time" == w[1]) {
this.oldarmwt= w[2];
}
else if("free-channel-index" == w[1]) {
this.oldarmfci= w[2];
}
else if("backoff-time" == w[1]) {
this.oldarmbt= w[2];
}
else if("error-rate-threshold" == w[1]) {
this.oldarmert= w[2];
}
else if("error-rate-wait-time" == w[1]) {
this.oldarmerwt= w[2];
}
}
this.htmltext+="<tr><td><div class='containerheader' align='left'><h3>Adaptive Radio Management</h3></div>";
this.htmltext+="<table class='datatable' cellspacing=0 cellpadding=10 >" ;
this.htmltext+="<tr align='left'><td class='labelcell'>Minimum scan time for a channel to be considered for assignment (secs)</td>";
this.htmltext+="<td><input type='text' name='armminst'  "+WebUtil.isMaster()+" value='"+this.oldarmminst+"' size='5'></td></tr>";
this.htmltext+="<tr align='left'><td class='labelcell'>AP Wait Time after detecting change in channel or power (secs)</td>";
this.htmltext+="<td><input type='text' name='armwt'  "+WebUtil.isMaster()+" value='"+this.oldarmwt+"' size='5'></td></tr>";
this.htmltext+="<tr align='left'><td class='labelcell'>AP Backoff Time after asking for new channel/power (secs)</td>";
this.htmltext+="<td><input type='text' name='armbt'  "+WebUtil.isMaster()+" value='"+this.oldarmbt +"' size='5'></td></tr>";
this.htmltext+="<tr align='left'><td class='labelcell'>Ideal Coverage Index</td>";
this.htmltext+="<td><input type='text' name='armici'  "+WebUtil.isMaster()+" value='"+this.oldarmici +"' size='5'></td></tr>";
this.htmltext+="<tr align='left'><td class='labelcell'>Acceptable Coverage Index</td>";
this.htmltext+="<td><input type='text' name='armaci'  "+WebUtil.isMaster()+" value='"+this.oldarmaci +"' size='5'></td></tr>";
this.htmltext+="<tr align='left'><td class='labelcell'>Free Channel Index</td>";
this.htmltext+="<td><input type='text' name='armfci'  "+WebUtil.isMaster()+" value='"+this.oldarmfci +"' size='5'></td></tr>";
this.htmltext+="<tr align='left'><td class='labelcell'>Error rate threshold</td>";
this.htmltext+="<td><input type='text' name='armert'  "+WebUtil.isMaster()+" value='"+this.oldarmert +"' size='5'></td></tr>";
this.htmltext+="<tr align='left'><td class='labelcell'>Error rate wait time</td>";
this.htmltext+="<td><input type='text' name='armerwt'  "+WebUtil.isMaster()+" value='"+this.oldarmerwt +"' size='5'></td></tr>";
this.htmltext+="<tr align='right'><td colspan='2 align='right'> <input type='button'  "+WebUtil.isMaster()+" class='button' value='Clear' OnClick=\"location='"+Rfsm.URL+"ARM'\"> <input type='button'  "+WebUtil.isMaster()+" value='Apply ' class='button' OnClick='RFSMOptimization.onSubmitARM()'></td></tr>";
this.htmltext+="<tr><td><div id='commands-container' class='genericcontainer'>";
this.htmltext+="<div class='containerheader'><h3>Commands</h3><a href=\"javascript:void(0);\" onClick=\"RFSMOptimization.ToggleCommandsARM(this);\">View Commands</a/></div>";
this.htmltext+="<div id='commands'></div></div></td></tr>";
this.htmltext+="</table></div>";
this.htmltext+="<div id='result'></div>";
var vm = WebUtil.show ('displayArea', true);
vm.innerHTML=this.htmltext;
WebUtil.stopWait();
if(errstr!=null) {
var vm=WebUtil.show('result',true);
vm.innerHTML=errstr;
}
}
this.getConfigSH = function(errstr)
{
ArciNavList.setActive("Optimization");
this.htmltext="";
this.htmltext+="<h2 class='sectiontitle' align='left'><em> RF Management > Optimization > </em> Self Healing</h2>";
this.htmltext+=this.getHeader("s");
this.htmltext+="<div id='tabcontentscontainer'>";
this.htmltext+="<div class='genericcontainer'>";
var xDoc =
WebUtil.execXml (WebUtil.execCommandContextXml + "?show wms site-survey");
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode))
{
alert ("Error getting Optimization Configuration:" +
WebUtil.isError (dataNode));
return new Array();
}
var tableNode = dataNode.childNodes[0];
this.oldmaxhaneighbors=WebUtil.getKeyValue(tableNode,'max-ha-neighbors');
this.maxhaneighbors=this.oldmaxhaneighbors;
this.oldneighbortxpowerbump=WebUtil.getKeyValue(tableNode,'neighbor-tx-power-bump');
this.neighbortxpowerbump=this.oldneighbortxpowerbump;
this.oldhacomputetime=WebUtil.getKeyValue(tableNode,'ha-compute-time');
this.hacomputetime=this.oldhacomputetime;
this.htmltext+="<div class='containerheader' align='left'><h3>Self Healing</h3></div>";
this.htmltext+="<table class='datatable' cellspacing=0 cellpadding=10 >" ;
this.htmltext+="<tr align='left'><td width=50% class='labelcell'>Maximum HA Neighbors to participate in Self-healing</td>";
this.htmltext+="<td><input type='text' name='maxhaneighbors'  "+WebUtil.isMaster()+" value='"+this.maxhaneighbors+"' size='5'></td></tr>";
this.htmltext+="<tr align='left'><td class='labelcell'>Maximum Power Level Increase</td>";
this.htmltext+="<td><input type='text' name='neighbortxpowerbump'  "+WebUtil.isMaster()+" value='"+this.neighbortxpowerbump+"' size='5'></td></tr>";
this.htmltext+="<tr align='left'><td class='labelcell'>Self-healing wait Time after AP Failure</td>";
this.htmltext+="<td><input type='text' name='hacomputetime'  "+WebUtil.isMaster()+" value='"+this.hacomputetime +"' size='5'></td></tr>";
this.htmltext+="</table></div>";
this.htmltext+="<div align=right>";
this.htmltext+="<input type='button'  "+WebUtil.isMaster()+" value='Apply ' class='button' OnClick='RFSMOptimization.onSubmitSH()'>&nbsp;";
this.htmltext+="<input type='button'  "+WebUtil.isMaster()+" class='button' value='Clear' OnClick=\"location='"+Rfsm.URL+"SelfHealing'\">";
this.htmltext+="</div>";
this.htmltext+="<div id='result'>&nbsp;</div>";
this.htmltext+="<div id='commands-container' class='genericcontainer'>";
this.htmltext+="<div class='containerheader'><h3>Commands</h3><a href=\"javascript:void(0);\" onClick=\"RFSMOptimization.ToggleCommandsSH(this);\">View Commands</a/></div>";
this.htmltext+="<div id='commands'></div></div></div>";
var vm = WebUtil.show ('displayArea', true);
vm.innerHTML=this.htmltext;
WebUtil.stopWait();
if(errstr!=null) {
var vm=WebUtil.show('result',true);
vm.innerHTML=errstr;
}
}
this.getConfigLB = function(errstr)
{
this.htmltext="";
this.htmltext+="<h2 class='sectiontitle' align='left'><em> RF Management > Optimization > </em> Load Balancing</h2>";
this.htmltext+=this.getHeader("l");
var xDoc =
WebUtil.execXml (WebUtil.execCommandContextXml + "?show wms ap-policy");
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode))
{
alert ("Error getting Optimization Configuration:" +
WebUtil.isError (dataNode));
return new Array();
}
var tableNode = dataNode.childNodes[0];
this.oldSelfHealing=WebUtil.getKeyValue(tableNode,'learn-ap');
this.SelfHealing=this.oldSelfHealing;
this.oldLoadBalancing=WebUtil.getKeyValue(tableNode,'ap-load-balancing');
this.LoadBalancing=this.oldLoadBalancing;
this.oldMaxRetries=WebUtil.getKeyValue(tableNode,'ap-lb-max-retries');
this.MaxRetries=this.oldMaxRetries;
this.oldUserHigh=WebUtil.getKeyValue(tableNode,'ap-lb-user-high-wm');
this.UserHigh=this.oldUserHigh;
this.oldUserLow=WebUtil.getKeyValue(tableNode,'ap-lb-user-low-wm');
this.UserLow=this.oldUserLow;
this.oldUtilHigh=WebUtil.getKeyValue(tableNode,'ap-lb-util-high-wm');
this.UtilHigh=this.oldUtilHigh;
this.oldUtilLow=WebUtil.getKeyValue(tableNode,'ap-lb-util-low-wm');
this.UtilLow=this.oldUtilLow;
this.WaitTime = WebUtil.getKeyValue(tableNode,'ap-lb-util-wait-time');
this.htmltext+="<div id='tabcontentscontainer'>";
this.htmltext+="<div class='genericcontainer'>";
this.htmltext+="<div class='containerheader' align='left'><h3>Load Balancing</h3></div>";
this.htmltext+="<table class='datatable' cellspacing=0 cellpadding=10 >" ;
this.htmltext+="<tr align='left'><td width=50% class='labelcell'>Enable Load Balancing</td>";
var x=(this.LoadBalancing=='enable')?'checked':'';
this.htmltext+="<td><input class='radiocheckbox' name='LoadBalancing'  "+WebUtil.isMaster()+" type='checkbox' "+x+"></td></tr>";
this.htmltext+="<tr align='left'><td class='labelcell'>Wait Time before applying Load Balancing (secs)</td>";
this.htmltext+="<td><input type='text' name='WaitTime'  "+WebUtil.isMaster()+" value='"+this.WaitTime+"' size='5'></td></tr>";
this.htmltext+="<tr align='left'><td class='labelcell'>Max Association Retries</td>";
this.htmltext+="<td><input type='text' name='MaxRetries'  "+WebUtil.isMaster()+" value='"+this.MaxRetries+"' size='5'></td></tr>";
this.htmltext+="<tr align='left'><td class='labelcell'>Maximum User Count - High Watermark </td>";
this.htmltext+="<td><input type='text' name='UserHigh'  "+WebUtil.isMaster()+" value='"+this.UserHigh+"' size='5'></td></tr>";
this.htmltext+="<tr align='left'><td class='labelcell'>Maximum User Count - Low Watermark</td>";
this.htmltext+="<td><input type='text' name='UserLow'  "+WebUtil.isMaster()+" value='"+this.UserLow+"' size='5'></td></tr>";
this.htmltext+="<tr align='left'><td class='labelcell'>Bandwidth Utilization Threshold - High Watermark (%)</td>";
this.htmltext+="<td><input type='text' name='UtilHigh'  "+WebUtil.isMaster()+" value='"+this.UtilHigh+"' size='5'></td></tr>";
this.htmltext+="<tr align='left'><td class='labelcell'>Bandwidth Utilization Threshold - Low Watermark (%)</td>";
this.htmltext+="<td><input type='text' name='UtilLow'  "+WebUtil.isMaster()+" value='"+this.UtilLow+"' size='5'></td></tr>";
this.htmltext+="</table></div>";
this.htmltext+="<div align=right>";
this.htmltext+="<input type='button' value='Apply '  "+WebUtil.isMaster()+" class='button' OnClick='RFSMOptimization.onSubmitLB()'>&nbsp;";
this.htmltext+="<input type='button' class='button' value='Clear'  "+WebUtil.isMaster()+" OnClick=\"location='"+Rfsm.URL+"LoadBalancing'\">";
this.htmltext+="</div>";
this.htmltext+="<div id='result'>&nbsp;</div>";
this.htmltext+="<div id='commands-container' class='genericcontainer'>";
this.htmltext+="<div class='containerheader'><h3>Commands</h3><a href=\"javascript:void(0);\" onClick=\"RFSMOptimization.ToggleCommandsLB(this);\">View Commands</a/></div>";
this.htmltext+="<div id='commands'></div></div></div>";
var vm = WebUtil.show ('displayArea', true);
vm.innerHTML=this.htmltext;
WebUtil.stopWait();
if(errstr!=null) {
var vm=WebUtil.show('result',true);
vm.innerHTML=errstr;
}
}
this.ToggleCommandsRRA = function(srcElt)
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
var commands = this.getConfigCommandsRRA (true);
var cmdtext=document.getElementById('commands');
var text = '';
if(commands!=null)
{
for (n = 0; n < commands.length; n++)
text += commands[n] + "<br>";
}
cmdtext.innerHTML =text;
}
}
this.ToggleCommandsARM = function(srcElt)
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
var commands = this.getConfigCommandsARM (true);
var cmdtext=document.getElementById('commands');
var text = '';
if(commands!=null)
{
for (n = 0; n < commands.length; n++)
text += commands[n] + "<br>";
}
cmdtext.innerHTML =text;
}
}
this.ToggleCommandsSH = function(srcElt)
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
var commands = this.getConfigCommandsSH (true);
var cmdtext=document.getElementById('commands');
var text = '';
if(commands!=null)
{
for (n = 0; n < commands.length; n++)
text += commands[n] + "<br>";
}
cmdtext.innerHTML =text;
}
}
this.ToggleCommandsLB = function(srcElt)
{
elt=document.getElementById('commands');
if(elt.style.display=='block')
{
elt.style.display='none';
srcElt.innerHTML='View Commands';
}
else
{
var commands = this.getConfigCommandsLB (true);
if(commands==null) return;
elt.style.display='block';
srcElt.innerHTML='Hide Commands';
var cmdtext=document.getElementById('commands');
var text = '';
if(commands!=null)
{
for (n = 0; n < commands.length; n++)
text += commands[n] + "<br>";
}
cmdtext.innerHTML =text;
}
}
this.getConfigCommandsRRA = function(bDisplay)
{
var vm3=document.getElementsByName('beacondisageout')[0];
var vm4=document.getElementsByName('apchannelupdate')[0];
var vm5=document.getElementsByName('amchannelupdate')[0];
var vm6=document.getElementsByName('computetree')[0];
var vm7=document.getElementsByName('datadisageout')[0];
var vm8=document.getElementsByName('errorratethreshold')[0];
var vm9=document.getElementsByName('goodchannelindex')[0];
var vm10=document.getElementsByName('scanfreq')[0];
var vm11=document.getElementsByName('scantime')[0];
var vm12=document.getElementsByName('scanning')[0];
var vm101=document.getElementsByName('assignment')[0];
var commands=new Array();
if(vm12.checked && (this.oldScanning=='disable'))
{
commands[commands.length]="auto-rra scanning enable";
}
else if(!vm12.checked && (this.oldScanning=='enable'))
{
commands[commands.length]="auto-rra scanning disable";
}
if(vm101.checked && (this.oldAssignment=='disable'))
{
commands[commands.length]="auto-rra assignment enable";
}
else if(!vm101.checked && (this.oldAssignment=='enable'))
{
commands[commands.length]="auto-rra assignment disable";
}
if(vm3.value!=this.oldBeaconAgeout)
{
commands[commands.length]="auto-rra beacon-discovered-ageout \""+vm3.value+"\"";
}
if(vm4.value!=this.oldAPChannelUpdateFrequency)
{
commands[commands.length]="auto-rra channel-update-dampen-interval \""+vm4.value+"\"";
}
if(vm5.value!=this.oldChannelUpdateInterval)
{
commands[commands.length]="auto-rra channel-update-trigger-interval \""+vm5.value+"\"";
}
if(vm6.value!=this.oldComputeTreeDepth)
{
commands[commands.length]="auto-rra compute-tree-depth \""+vm6.value+"\"";
}
if(vm7.value!=this.oldDataDiscoveredAgeout)
{
commands[commands.length]="auto-rra data-discovered-ageout \""+vm7.value+"\"";
}
if(vm8.value!=this.oldErrorRateThreshold)
{
commands[commands.length]="auto-rra error-rate-threshold \""+vm8.value+"\"";
}
if(vm9.value!=this.oldGoodChannelIndex)
{
commands[commands.length]="auto-rra good-channel-index \""+vm9.value+"\"";
}
if(vm10.value!=this.oldScanInterval)
{
commands[commands.length]="auto-rra scan-interval \""+vm10.value+"\"";
}
if(vm11.value!=this.oldScanTime)
{
commands[commands.length]="auto-rra scan-time \""+vm11.value+"\"";
}
var modeCmd=false;
if(modeCmd && bDisplay)
commands[commands.length]='!';
return commands;
}
this.getConfigCommandsARM = function(bDisplay)
{
var newminst=document.getElementsByName('armminst')[0].value;
var newwt=document.getElementsByName('armwt')[0].value;
var newbt=document.getElementsByName('armbt')[0].value;
var newici=document.getElementsByName('armici')[0].value;
var newaci=document.getElementsByName('armaci')[0].value;
var newfci=document.getElementsByName('armfci')[0].value;
var newert=document.getElementsByName('armert')[0].value;
var newerwt=document.getElementsByName('armerwt')[0].value;
var commands=new Array();
var modeCmd=false;
var vm=WebUtil.show('result',false);
vm.innerHTML = "";
if(!isFinite(parseInt(newminst))) {
alert("Enter valid value for minimum scan time");
return commands;
}
if(!isFinite(parseInt(newwt))) {
alert("Enter valid value for wait time");
return commands;
}
if(!isFinite(parseInt(newbt))) {
alert("Enter valid value for backoff time");
return commands;
}
if(!isFinite(parseInt(newici))) {
alert("Enter valid value for ideal coverage index");
return commands;
}
if(!isFinite(parseInt(newaci))) {
alert("Enter valid value for acceptable coverage index");
return commands;
}
if(!isFinite(parseInt(newfci))) {
alert("Enter valid value for free channel index");
return commands;
}
if(!isFinite(parseInt(newert))) {
alert("Enter valid value for error rate threshold");
return commands;
}
if(!isFinite(parseInt(newerwt))) {
alert("Enter valid value for error rate wait time");
return commands;
}
if(newminst!=this.oldarmminst)
{
if(bDisplay && !modeCmd)
commands[commands.length]="arm";
modeCmd=true;
if(bDisplay)
commands[commands.length]=WebUtil.getSpaceChar()+"min-scan-time "+newminst;
else
commands[commands.length]="arm min-scan-time "+newminst;
}
if(newwt!=this.oldarmwt)
{
if(bDisplay && !modeCmd)
commands[commands.length]="arm";
modeCmd=true;
if(bDisplay)
commands[commands.length]=WebUtil.getSpaceChar()+"wait-time "+newwt;
else
commands[commands.length]="arm wait-time "+newwt;
}
if(newbt!=this.oldarmbt)
{
if(bDisplay && !modeCmd)
commands[commands.length]="arm";
modeCmd=true;
if(bDisplay)
commands[commands.length]=WebUtil.getSpaceChar()+"backoff-time "+newbt;
else
commands[commands.length]="arm backoff-time "+newbt;
}
if(newici!=this.oldarmici)
{
if(bDisplay && !modeCmd)
commands[commands.length]="arm";
modeCmd=true;
if(bDisplay)
commands[commands.length]=WebUtil.getSpaceChar()+"ideal-coverage-index "+newici;
else
commands[commands.length]="arm ideal-coverage-index "+newici;
}
if(newaci!=this.oldarmaci)
{
if(bDisplay && !modeCmd)
commands[commands.length]="arm";
modeCmd=true;
if(bDisplay)
commands[commands.length]=WebUtil.getSpaceChar()+"acceptable-coverage-index "+newaci;
else
commands[commands.length]="arm acceptable-coverage-index "+newaci;
}
if(newfci!=this.oldarmfci)
{
if(bDisplay && !modeCmd)
commands[commands.length]="arm";
modeCmd=true;
if(bDisplay)
commands[commands.length]=WebUtil.getSpaceChar()+"free-channel-index "+newfci;
else
commands[commands.length]="arm free-channel-index "+newfci;
}
if(newert!=this.oldarmert)
{
if(bDisplay && !modeCmd)
commands[commands.length]="arm";
modeCmd=true;
if(bDisplay)
commands[commands.length]=WebUtil.getSpaceChar()+"error-rate-threshold "+newert;
else
commands[commands.length]="arm error-rate-threshold "+newert;
}
if(newerwt!=this.oldarmerwt)
{
if(bDisplay && !modeCmd)
commands[commands.length]="arm";
modeCmd=true;
if(bDisplay)
commands[commands.length]=WebUtil.getSpaceChar()+"error-rate-wait-time "+newerwt;
else
commands[commands.length]="arm error-rate-wait-time "+newerwt;
}
if(modeCmd && bDisplay)
commands[commands.length]='!';
return commands;
}
this.getConfigCommandsSH = function(bDisplay)
{
var vm21=document.getElementsByName('maxhaneighbors')[0];
var vm22=document.getElementsByName('neighbortxpowerbump')[0];
var vm23=document.getElementsByName('hacomputetime')[0];
var commands=new Array();
var modeCmd=false;
if(vm21.value!=this.oldmaxhaneighbors)
{
if(bDisplay && !modeCmd)
commands[commands.length]="wms";
modeCmd=true;
if(bDisplay)
commands[commands.length]=WebUtil.getSpaceChar()+"site-survey max-ha-neighbors \""+vm21.value+"\"";
else
commands[commands.length]="site-survey max-ha-neighbors \""+vm21.value+"\"";
}
if(vm22.value!=this.oldneighbortxpowerbump)
{
if(bDisplay && !modeCmd)
commands[commands.length]="wms";
modeCmd=true;
if(bDisplay)
commands[commands.length]=WebUtil.getSpaceChar()+"site-survey neighbor-tx-power-bump \""+vm22.value+"\"";
else
commands[commands.length]="site-survey neighbor-tx-power-bump \""+vm22.value+"\"";
}
if(vm23.value!=this.oldhacomputetime)
{
if(bDisplay && !modeCmd)
commands[commands.length]="wms";
modeCmd=true;
if(bDisplay)
commands[commands.length]=WebUtil.getSpaceChar()+"site-survey ha-compute-time \""+vm23.value+"\"";
else
commands[commands.length]="site-survey ha-compute-time \""+vm23.value+"\"";
}
if(modeCmd && bDisplay)
commands[commands.length]='!';
return commands;
}
this.getConfigCommandsLB = function(bDisplay)
{
var vm13=document.getElementsByName('LoadBalancing')[0];
var vm14=document.getElementsByName('MaxRetries')[0];
var vm15=document.getElementsByName('UserHigh')[0];
var vm16=document.getElementsByName('UserLow')[0];
var vm17=document.getElementsByName('UtilHigh')[0];
var vm18=document.getElementsByName('UtilLow')[0];
var vm19=document.getElementsByName('WaitTime')[0];
var vm=WebUtil.show('result',true);
vm.innerHTML='';
if(isNaN(parseInt(vm14.value)))
{
res="<font color='red'>Enter a valid value for Maximum Association Retries</font>";
var vm=WebUtil.show('result',true);
vm.innerHTML=res;
return null;
}
if(parseInt(vm14.value)<0)
{
res="<font color='red'>Enter a valid value for Maximum Association Retries</font>";
var vm=WebUtil.show('result',true);
vm.innerHTML=res;
return null;
}
if(isNaN(parseInt(vm15.value)))
{
res="<font color='red'>Enter a valid value for Maximum User Count - High Watermark</font>";
var vm=WebUtil.show('result',true);
vm.innerHTML=res;
return null;
}
if(parseInt(vm15.value)<=0)
{
res="<font color='red'>Enter a valid value for Maximum User Count - High Watermark</font>";
var vm=WebUtil.show('result',true);
vm.innerHTML=res;
return null;
}
if(isNaN(parseInt(vm16.value)))
{
res="<font color='red'>Enter a valid value for Maximum User Count - Low Watermark</font>";
var vm=WebUtil.show('result',true);
vm.innerHTML=res;
return null;
}
if(parseInt(vm16.value)<=0)
{
res="<font color='red'>Enter a valid value for Maximum User Count - Low Watermark</font>";
var vm=WebUtil.show('result',true);
vm.innerHTML=res;
return null;
}
if(parseInt(vm16.value)>parseInt(vm15.value))
{
res="<font color='red'>The Maximum User Count Low Watermark cannot be greater than the High Watermark</font>";
var vm=WebUtil.show('result',true);
vm.innerHTML=res;
return null;
}
if(isNaN(parseInt(vm17.value)))
{
res="<font color='red'>Enter a valid value for Bandwidth Utilization Threshold - High Watermark</font>";
var vm=WebUtil.show('result',true);
vm.innerHTML=res;
return null;
}
if((parseInt(vm17.value)<=0)||(parseInt(vm17.value)>100))
{
res="<font color='red'>Enter a valid value for Bandwidth Utilization Threshold - High Watermark</font>";
var vm=WebUtil.show('result',true);
vm.innerHTML=res;
return null;
}
if(isNaN(parseInt(vm18.value)))
{
res="<font color='red'>Enter a valid value for Bandwidth Utilization Threshold - Low Watermark</font>";
var vm=WebUtil.show('result',true);
vm.innerHTML=res;
return null;
}
if((parseInt(vm18.value)<=0)||(parseInt(vm18.value)>100))
{
res="<font color='red'>Enter a valid value for Bandwidth Utilization Threshold - Low Watermark</font>";
var vm=WebUtil.show('result',true);
vm.innerHTML=res;
return null;
}
if(parseInt(vm18.value)>parseInt(vm17.value))
{
res="<font color='red'>The Bandwidth Utilization Low Watermark cannot be greater than the High Watermark</font>";
var vm=WebUtil.show('result',true);
vm.innerHTML=res;
return null;
}
if(isNaN(parseInt(vm19.value)))
{
res="<font color='red'>Enter a valid value for Wait Tine in seconds</font>";
var vm=WebUtil.show('result',true);
vm.innerHTML=res;
return null;
}
var commands=new Array();
var modeCmd=false;
if(vm13.checked) this.LoadBalancing='enable';
else this.LoadBalancing='disable';
if(this.LoadBalancing!=this.oldLoadBalancing)
{
if(bDisplay)
{
if(!modeCmd) {
modeCmd=true;
commands[commands.length]="wms";
}
}
if(bDisplay)
commands[commands.length]=WebUtil.getSpaceChar()+"ap-policy ap-load-balancing "+this.LoadBalancing;
else
commands[commands.length]="wms ap-policy ap-load-balancing "+this.LoadBalancing + "8";
}
if(this.WaitTime != vm19.value) {
if(bDisplay)
{
if(!modeCmd) {
modeCmd=true;
commands[commands.length]="wms";
}
}
if(bDisplay)
commands[commands.length]=WebUtil.getSpaceChar()+"ap-policy ap-lb-util-wait-time "+vm19.value;
else
commands[commands.length]="wms ap-policy ap-lb-util-wait-time "+vm19.value;
}
if(this.MaxRetries!=vm14.value)
{
if(bDisplay)
{
if(!modeCmd) {
modeCmd=true;
commands[commands.length]="wms";
}
}
if(bDisplay)
commands[commands.length]=WebUtil.getSpaceChar()+"ap-policy ap-lb-max-retries "+vm14.value;
else
commands[commands.length]="wms ap-policy ap-lb-max-retries "+vm14.value;
}
if(this.UserHigh!=vm15.value)
{
if(bDisplay)
{
if(!modeCmd) {
modeCmd=true;
commands[commands.length]="wms";
}
}
if(bDisplay)
commands[commands.length]=WebUtil.getSpaceChar()+"ap-policy ap-lb-user-high-wm "+vm15.value;
else
commands[commands.length]="wms ap-policy ap-lb-user-high-wm "+vm15.value;
}
if(this.UserLow!=vm16.value)
{
if(bDisplay)
{
if(!modeCmd) {
modeCmd=true;
commands[commands.length]="wms";
}
}
if(bDisplay)
commands[commands.length]=WebUtil.getSpaceChar()+"ap-policy ap-lb-user-low-wm "+vm16.value;
else
commands[commands.length]="wms ap-policy ap-lb-user-low-wm "+vm16.value;
}
if(this.UtilHigh!=vm17.value)
{
if(bDisplay)
{
if(!modeCmd) {
modeCmd=true;
commands[commands.length]="wms";
}
}
if(bDisplay)
commands[commands.length]=WebUtil.getSpaceChar()+"ap-policy ap-lb-util-high-wm "+vm17.value;
else
commands[commands.length]="wms ap-policy ap-lb-util-high-wm "+vm17.value;
}
if(this.UtilLow!=vm18.value)
{
if(bDisplay)
{
if(!modeCmd) {
modeCmd=true;
commands[commands.length]="wms";
}
}
if(bDisplay)
commands[commands.length]=WebUtil.getSpaceChar()+"ap-policy ap-lb-util-low-wm "+vm18.value;
else
commands[commands.length]="wms ap-policy ap-lb-util-low-wm "+vm18.value;
}
if(modeCmd && bDisplay)
commands[commands.length]='!';
return commands;
}
this.onSubmitRRA = function()
{
var commands=RFSMOptimization.getConfigCommandsRRA(false);
var res='';
if(commands.length==0)
{
res="<font color='blue'>No Changes were made</font>";
var vm=WebUtil.show('result',true);
vm.innerHTML=res;
return;
}
for (n = 0; n < commands.length; n++)
{
var xDoc = WebUtil.execXml (WebUtil.execCommandContextXml + "?" + commands[n]);
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode))
{
res+="Error processing command:"+ WebUtil.isError (dataNode)+"<br>";
}
}
if(res.length==0)
res="<font color='blue'>Configuration Updated Successfully</font>";
else
res="<font color='red'>"+res+"</font>";
var vm=WebUtil.show('result',true);
vm.innerHTML=res;
location=Rfsm.URL+"AutoRRA&msg="+res;
}
this.onSubmitARM = function()
{
var commands=RFSMOptimization.getConfigCommandsARM(false);
var res='';
if(commands.length==0)
{
res="<font color='blue'>No Changes were made</font>";
var vm=WebUtil.show('result',true);
vm.innerHTML=res;
return;
}
for (n = 0; n < commands.length; n++)
{
var xDoc = WebUtil.execXml (WebUtil.execCommandContextXml + "?" + commands[n]);
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode))
{
res+="Error processing command:"+ WebUtil.isError (dataNode)+"<br>";
}
}
if(res.length==0)
res="<font color='blue'>Configuration Updated Successfully</font>";
else
res="<font color='red'>"+res+"</font>";
var vm=WebUtil.show('result',true);
vm.innerHTML=res;
location=Rfsm.URL+"ARM&msg="+res;
}
this.onSubmitSH = function()
{
var commands=RFSMOptimization.getConfigCommandsSH(false);
var res='';
if(commands.length==0)
{
res="<font color='blue'>No Changes were made</font>";
var vm=WebUtil.show('result',true);
vm.innerHTML=res;
return;
}
for (n = 0; n < commands.length; n++)
{
var xDoc = WebUtil.execXml (WebUtil.execCommandContextXml + "?" + commands[n]);
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode))
{
res+="Error processing command:"+ WebUtil.isError (dataNode)+"<br>";
}
}
if(res.length==0)
res="<font color='blue'>Configuration Updated Successfully</font>";
else
res="<font color='red'>"+res+"</font>";
var vm=WebUtil.show('result',true);
vm.innerHTML=res;
location=Rfsm.URL+"SelfHealing&msg="+res;
}
this.onSubmitLB = function()
{
var commands=RFSMOptimization.getConfigCommandsLB(false);
if(commands==null)  return;
var res='';
if(commands.length==0)
{
res="<font color='blue'>No Changes were made</font>";
var vm=WebUtil.show('result',true);
vm.innerHTML=res;
return;
}
for (n = 0; n < commands.length; n++)
{
var xDoc = WebUtil.execXml (WebUtil.execCommandContextXml + "?" + commands[n]);
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode))
{
res+="Error processing command:"+ WebUtil.isError (dataNode)+"<br>";
}
}
if(res.length==0)
res="<font color='blue'>Configuration Updated Successfully</font>";
else
res="<font color='red'>"+res+"</font>";
var vm=WebUtil.show('result',true);
vm.innerHTML=res;
location=Rfsm.URL+"LoadBalancing&msg="+res;
}
}
RFSMOptimization = new RFSMOptimization();
}
