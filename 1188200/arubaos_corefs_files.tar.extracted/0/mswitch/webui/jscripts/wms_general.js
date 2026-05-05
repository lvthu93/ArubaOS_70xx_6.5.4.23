
function WmsGeneral ()
{
this.ageout='';
this.apinactivity='';
this.gracetime='';
this.laserenable='';
this.laserdebug='';
this.ampollinterval='';
this.amretries='';
this.staageout='';
this.stainactivity='';
this.statupdate='';
this.wiredlaser='';
this.emsip='';
this.adhoc_ap='';
this.collect_stat='';
this.learn_sys='';
this.propogate=''
this.checkMode = function()
{
var q = new JsxwQuery();
var errmsg = q.getValue("msg");
ArciNavList.setActive('Wireless')
ArciHelper.setTitle("Wireless Configuration");
this.getConfigHTML(errmsg);
}
this.getConfigHTML = function(message)
{
var xDoc=WebUtil.execXml(WebUtil.execCommandContextXml+"?show wms general");
var dataNode = null;
if(xDoc != null)
dataNode = WebUtil.getResult(xDoc);
if (WebUtil.isError (dataNode))
{
alert ("Error getting global firewall settings");
return null;
}
var tableNode = dataNode.childNodes[0];
this.ageout=JsspCore.trim(WebUtil.getKeyValue(tableNode, "ap-ageout-interval"));
this.ampollinterval=JsspCore.trim(WebUtil.getKeyValue(tableNode,'poll-interval'));
this.amretries=JsspCore.trim(WebUtil.getKeyValue(tableNode,'poll-retries'));
this.staageout=JsspCore.trim(WebUtil.getKeyValue(tableNode,'sta-ageout-interval'));
this.statupdate=JsspCore.trim(WebUtil.getKeyValue(tableNode,'stat-update'));
this.kiaps=JsspCore.trim(WebUtil.getKeyValue(tableNode,'persistent-neighbor'));
this.lap=JsspCore.trim(WebUtil.getKeyValue(tableNode,'learn-ap'));
this.adhoc_ap=JsspCore.trim(WebUtil.getKeyValue(tableNode,'adhoc-ap-ageout-interval'));
this.collect_stat=JsspCore.trim(WebUtil.getKeyValue(tableNode,'collect-stats'));
this.learn_sys=JsspCore.trim(WebUtil.getKeyValue(tableNode,'learn-system-wired-macs'));
this.propogate=JsspCore.trim(WebUtil.getKeyValue(tableNode,'propagate-wired-macs'));
this.htmltext="<h2 class='sectiontitle' align='left'><em>Advanced Services > </em>Wireless</h2>";
this.htmltext+="<div id='tabcontentscontainer'>";
this.htmltext+="<div id='firewall' class='genericcontainer'> ";
this.htmltext+="<table class='datatable' cellspacing=0 cellpadding=10 >" ;
if (WebUtil.isLicenseKeyInstalled(WebUtil.WLAN_SW)) {
this.htmltext+= "<tr align='left'><td class='labelcell'>Adhoc AP Ageout<font color=blue> (Enter 0 to disable)</font></td>";
this.htmltext+= " <td> <input type='text' name= 'adhoc_ap' size='5'  value =\"" + this.adhoc_ap + "\"></td></tr>";
this.htmltext+= "<tr align='left'><td class='labelcell'>AP Ageout Interval (minutes)<font color=blue> (Enter 0 to disable)</font></td>";
this.htmltext+= " <td> <input type='text' name= 'ageout' size='5'  value =\"" + this.ageout + "\"></td></tr>";
this.htmltext+= "<tr align='left'><td class='labelcell'> AM Poll Interval (milli seconds)</td>";
this.htmltext+= " <td> <input type= 'textbox' name= 'ampollinterval' value='"+this.ampollinterval+"' size=5></td></tr>";
this.htmltext+= "<tr align='left'><td class='labelcell'> Number of AM Poll Retries</td> <td> <input type = 'textbox' name= 'ampollretries' value='"+this.amretries+"' size=5></td></tr>";
this.htmltext+= "<tr align='left'><td class='labelcell'>Station Ageout Interval (minutes)<font color=blue> (Enter 0 to disable)</font></td>";
this.htmltext+= " <td> <input type='text' name= 'staageout' size='5'  value =\"" + this.staageout + "\"></td></tr>";
var de=(this.statupdate=='enable')?' checked ':'';
this.htmltext+= "<tr align='left'><td class='labelcell'> Enable Statistics Update in DB</td> <td> <input type = 'checkbox' class='radiocheckbox' name= 'statupdate' "+de+"></td></tr>";
this.htmltext+= "<tr align='left'><td class='labelcell'>Collect Stat</td>";
this.htmltext+= "<td><input type='checkbox' class='radiocheckbox' name='collect_stat' ";
this.htmltext+= (this.collect_stat == "enable") ? "checked" : "";
this.htmltext+= " /></td></tr>";
this.htmltext+= "<tr align='left'><td class='labelcell'>Learn System Wired Mac</td>";
this.htmltext+= "<td><input type='checkbox' class='radiocheckbox' name='learn_sys' ";
this.htmltext+= (this.learn_sys == "enable") ? "checked" : "";
this.htmltext+= " /></td></tr>";
this.htmltext+= "<tr align='left'><td class='labelcell'>Propagate Wired Mac</td>";
this.htmltext+= "<td><input type='checkbox' class='radiocheckbox' name='propogate' ";
this.htmltext+= (this.propogate == "enable") ? "checked" : "";
this.htmltext+= " /></td></tr>";
this.htmltext+= "<tr align='left'><td class='labelcell'>Mark Neighbor APs as Persistent Neighbor APs</td>";
this.htmltext+= "<td><input type='checkbox' class='radiocheckbox' name='kiaps' ";
this.htmltext+= (this.kiaps == "enable") ? "checked" : "";
this.htmltext+= " /></td></tr>";
this.htmltext+= "<tr align='left'><td class='labelcell'>Learn APs</td>";
this.htmltext+= "<td><input type='checkbox' class='radiocheckbox' name='laps' ";
this.htmltext+= (this.lap == "enable") ? "checked" : "";
this.htmltext+= " /></td></tr>";
}
this.htmltext +="</table></div>";
this.htmltext+=WebUtil.showApplyCommandBar(message, "WmsGeneral.ToggleCommands(this)", "WmsGeneral.apply()", WebUtil.isMaster());
this.htmltext += "</div>";
var vm = WebUtil.show('displayArea',true);
vm.innerHTML = this.htmltext;
}
this.validateNum = function( usrNum ) {
var numRegExp = new RegExp("^[0-9]+$");
if( usrNum.match(numRegExp) != null )
return true;
else
return false;
}
this.getCommands = function( isView ) {
var cmds = new Array();
var cmd  = "";
var tabChr = "&nbsp;&nbsp;&nbsp;";
var bCmd = "wms ";
var bGen = "general ";
var baseCmd = (isView) ? tabChr + bGen : bCmd + bGen;
var apai = document.getElementsByName("ageout")[0];
var ampi = document.getElementsByName("ampollinterval")[0];
var ampe = document.getElementsByName("ampollretries")[0];
var stai = document.getElementsByName("staageout")[0];
var updb = document.getElementsByName("statupdate")[0];
var kiap = document.getElementsByName("kiaps")[0];
var laps = document.getElementsByName("laps")[0];
var adhoc_ap = document.getElementsByName("adhoc_ap")[0];
var collect_stat = document.getElementsByName("collect_stat")[0];
var learn_sys = document.getElementsByName("learn_sys")[0];
var propogate = document.getElementsByName("propogate")[0];
var bStatUpdate = (this.statupdate == "enable") ? true : false;
var bKiaps      = (this.kiaps == "enable") ? true : false;
var bLaps       = (this.lap == "enable") ? true : false;
var bCollect_stat = (this.collect_stat == "enable") ? true : false;
var bLearn_sys  = (this.learn_sys == "enable") ? true : false;
var bPropogate  = (this.propogate == "enable") ? true : false;
if (ArciHelper.isReadOnlyUser()) {
alert("You don't have permission to apply configuration changes to this page");
return cmds;
}
if( adhoc_ap.value !=  this.adhoc_ap ) {
if( cmd.length == 0 && isView )
cmds[cmds.length] = bCmd;
if( !this.validateNum( adhoc_ap.value ) ) {
alert( "Invalid input for Adhoc AP Ageout Interval.");
adhoc_ap.select();
return new Array();
}
cmd = baseCmd + "adhoc-ap-ageout-interval " + adhoc_ap.value;
cmds[cmds.length] = cmd;
}
if( apai.value !=  this.ageout ) {
if( cmd.length == 0 && isView )
cmds[cmds.length] = bCmd;
if( !this.validateNum( apai.value ) ) {
alert( "Invalid input for AP Ageout Interval.");
apai.select();
return new Array();
}
cmd = baseCmd + "ap-ageout-interval " + apai.value;
cmds[cmds.length] = cmd;
}
if( ampi.value != this.ampollinterval ) {
if( cmd.length == 0 && isView )
cmds[cmds.length] = bCmd;
if( !this.validateNum( ampi.value ) ) {
alert( "Invalid input for AM Poll Interval.");
apai.select();
return new Array();
}
cmd = baseCmd + "poll-interval " + ampi.value;
cmds[cmds.length] = cmd;
}
if( ampe.value != this.amretries ) {
if( cmd.length == 0 && isView )
cmds[cmds.length] = bCmd;
if( !this.validateNum( ampe.value ) ) {
alert( "Invalid input for AM Poll Retries.");
apai.select();
return new Array();
}
cmd = baseCmd + "poll-retries " + ampe.value;
cmds[cmds.length] = cmd;
}
if( stai.value != this.staageout ) {
if( cmd.length == 0 && isView )
cmds[cmds.length] = bCmd;
if( !this.validateNum( stai.value ) ) {
alert( "Invalid input for Station Ageout Interval.");
apai.select();
return new Array();
}
cmd = baseCmd + "sta-ageout-interval " + stai.value;
cmds[cmds.length] = cmd;
}
if( updb.checked != bStatUpdate ) {
if( cmd.length == 0 && isView )
cmds[cmds.length] = bCmd;
cmd = baseCmd + "stat-update ";
cmd += (updb.checked) ? "enable" : "disable";
cmds[cmds.length] = cmd;
}
if( collect_stat.checked != bCollect_stat ) {
if( cmd.length == 0 && isView )
cmds[cmds.length] = bCmd;
cmd = baseCmd + "collect-stats ";
cmd += (collect_stat.checked) ? "enable" : "disable";
cmds[cmds.length] = cmd;
}
if( learn_sys.checked != bLearn_sys ) {
if( cmd.length == 0 && isView )
cmds[cmds.length] = bCmd;
cmd = baseCmd + "learn-system-wired-macs ";
cmd += (learn_sys.checked) ? "enable" : "disable";
cmds[cmds.length] = cmd;
}
if( propogate.checked != bPropogate ) {
if( cmd.length == 0 && isView )
cmds[cmds.length] = bCmd;
cmd = baseCmd + "propagate-wired-macs ";
cmd += (propogate.checked) ? "enable" : "disable";
cmds[cmds.length] = cmd;
}
if( kiap.checked != bKiaps ) {
if( cmd.length == 0 && isView )
cmds[cmds.length] = bCmd;
cmd = baseCmd + "persistent-neighbor ";
cmd += (kiap.checked) ? "enable" : "disable";
cmds[cmds.length] = cmd;
}
if( laps.checked != bLaps ) {
if( cmd.length == 0 && isView )
cmds[cmds.length] = bCmd;
cmd = baseCmd + "learn-ap ";
cmd += (laps.checked) ? "enable" : "disable";
cmds[cmds.length] = cmd;
}
return cmds;
}
this.apply = function()
{
var commands=WmsGeneral.getCommands();
var err = new Array();
var clr = "blue";
for(var n=0; n<commands.length;n++)
{
var xDoc = WebUtil.execXml(WebUtil.execCommandContextXml +"?"+commands[n]);
var dataNode = null;
if(xDoc != null)
dataNode = WebUtil.getResult(xDoc);
if(WebUtil.isError(dataNode))
{
err[err.length] ="Error occured while executing CLI command: "+commands[n] + " : " + WebUtil.isError(dataNode);
clr = "red";
}
}
var msg = "<font color='"+clr+"'>";
for( var i=0; i<err.length; i++ ) {
msg += err[i] + "<br />";
}
if( err.length == 0 )
msg += "Configuration Updated Successfully.";
msg += "</font>";
this.getConfigHTML(msg);
}
this.ToggleCommands = function(srcElt) {
var cmdDiv = document.getElementById('commands');
if( cmdDiv.style.display == "block" ) {
cmdDiv.style.display = "none";
srcElt.innerHTML = "View Commands";
} else {
var dispCliCmds = "";
var commands=WmsGeneral.getCommands(true);
for( var index = 0; index < commands.length; index++ ) {
dispCliCmds += commands[index] + "<br />";
}
if( commands.length == 0 )
dispCliCmds = WebUtil.noChangeMsg;
var vm = document.getElementById('commands');
vm.innerHTML = dispCliCmds;
cmdDiv.style.display = 'block';
srcElt.innerHTML = "Hide Commands";
}
}
}
WmsGeneral = new WmsGeneral ();
