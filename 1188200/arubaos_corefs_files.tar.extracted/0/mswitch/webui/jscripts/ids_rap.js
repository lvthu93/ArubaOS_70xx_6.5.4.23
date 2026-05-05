function RogueAPPolicies ()
{
var wmsNodes = new Array();
var globalCommandsFlag = "FALSE";
var globalCmds = new Array();
var rogueAPParameters = new Array();
var toEnableLB=false;
this.getConfigHTML = function(msg)
{
ArciNavList.setActive('RAP');
rogueAPPLength = rogueAPParameters.length;
rogueAPParameters[rogueAPPLength] = new Object;
var myDoc = WebUtil.execXml (WebUtil.execCommandContextXml + "?show wms ap-policy");
var dataNode = null;
if (myDoc != null)
dataNode = WebUtil.getResult(myDoc);
if (WebUtil.isError (dataNode))
{
alert("Error accessing the Value Pair: "+WebUtil.isError(dataNode));
WebUtil.stopWait();
return;
}
var tableNode = dataNode.childNodes[0];
var disableUsers = WebUtil.getValuePair(tableNode, "protect-unsecure-ap");
var validAPs = WebUtil.getValuePair(tableNode, "learn-ap");
var rogueAPs = WebUtil.getValuePair(tableNode, "classification");
rogueAPParameters[rogueAPPLength].disableUsers = disableUsers;
rogueAPParameters[rogueAPPLength].validAPs = validAPs;
rogueAPParameters[rogueAPPLength].rogueAPs = rogueAPs;
var usersState = "";
var validAPsState = "";
var rogueAPsState = "";
this.htmltext="<div id='status'> </div>";
if(WebUtil.isLicenseKeyInstalled(WebUtil.WLAN_SW) &&
!(WebUtil.isLicenseKeyInstalled(WebUtil.WLAN_SGW)||
WebUtil.isLicenseKeyInstalled(WebUtil.WLAN_IDS)||
WebUtil.isLicenseKeyInstalled(WebUtil.WLAN_RFD)))
this.htmltext+="<h2 class='sectiontitle' align='left'><em> Security ></em> Rogue AP</h2>";
else
this.htmltext+="<h2 class='sectiontitle' align='left'><em> Intrusion Protection > </em> Rogue AP</h2>";
if(WebUtil.isLicenseKeyInstalled(WebUtil.WLAN_SW) &&
!(WebUtil.isLicenseKeyInstalled(WebUtil.WLAN_SGW)||
WebUtil.isLicenseKeyInstalled(WebUtil.WLAN_IDS)||
WebUtil.isLicenseKeyInstalled(WebUtil.WLAN_RFD)))
this.htmltext+=RFSMProtection.getHeaderHTML('Rogue');
this.htmltext+="<div class='genericcontainer'>";
this.htmltext+="<table class='datatable' cellspacing=0 cellpadding=10 >" ;
if( WebUtil.isLicenseKeyInstalled( WebUtil.WLAN_IDS) ) {
if ( disableUsers == "enable" ) {
usersState = "checked";
}
this.htmltext+="<tr align='left'><td class='labelcell'>Disable Users from Connecting to Rogue Access Points</td>";
this.htmltext+="<td><input class='radiocheckbox' type='checkbox' name=\"disableUsers\" onclick='RogueAPPolicies.onClickDisableUsers()' value=\"enable\" "+usersState+" "+WebUtil.isMaster()+"></td></tr>";
}
if ( validAPs == "enable" ) {
validAPsState = "checked";
}
this.htmltext+="<tr align='left'><td class='labelcell'>Mark All New Access Points as Valid Access Points</td>";
this.htmltext+="<td><input class='radiocheckbox' "+WebUtil.isMaster()+" type='checkbox' name=\"validAPs\" value=\"enable\" "+validAPsState+"></td></tr>";
if ( rogueAPs == "disable" ) {
rogueAPsState = "checked";
}
this.htmltext+="<tr align='left'><td class='labelcell'>Mark Unknown Access Points as Rogue Access Points</td>";
this.htmltext+="<td><input class='radiocheckbox'  "+WebUtil.isMaster()+" type='checkbox' name=\"rogueAPs\" value=\"disable\" "+rogueAPsState+"></td></tr>";
this.htmltext+="</table></div>";
this.htmltext+="<div align=right>";
this.htmltext+="<input type='button' value='Apply '  "+WebUtil.isMaster()+" class='button' onclick='RogueAPPolicies.applyRogueAPPolicies()'>&nbsp;";
this.htmltext+="<input type='button' class='button' value='Clear' onclick='RogueAPPolicies.getConfigHTML()'>";
this.htmltext+="</div>";
if(msg!=null)
this.htmltext+="<div id='result'>"+msg+"</div>";
else
this.htmltext+="<div id='result'>&nbsp;</div>";
this.htmltext+="<div id=\"commands-container\">";
this.htmltext+="<div class=\"containerheader\"><h3>Commands</h3><a href=\"javascript:void(0);\" onclick=\"RogueAPPolicies.toggleCommands(this);\">View Commands</a></div>";
this.htmltext+="<div id=\"commands\"></div>";
this.htmltext+="</div>";
var vm = WebUtil.show ('displayArea', true);
vm.innerHTML=this.htmltext;
WebUtil.stopWait();
}
this.onClickDisableUsers= function()
{
vm = document.getElementsByName('disableUsers')[0];
if( vm.checked ) {
var myDoc = WebUtil.execXml (WebUtil.execCommandContextXml + "?show wms general");
var dataNode = null;
if(myDoc != null)
dataNode = WebUtil.getResult(myDoc);
if(WebUtil.isError(dataNode))
{
alert("Error: Unable to check Station Deauthentication");
WebUtil.stopWait();
return;
}
else
{
this.toEnableLB=false;
var tableNode = dataNode.childNodes[0];
var laserbeam = WebUtil.getValuePair(tableNode, "laser-beam");
if (laserbeam!="enable") {
if (!confirm("In order to disable users from connecting to Rogue Access Points, Station Deauthentication for Policy Enforcement will be enabled. Proceed?"))
vm.checked=false;
else
this.toEnableLB=true;
}
}
}
}
this.applyRogueAPPolicies = function()
{
var tableHTML = "";
var vm;
var userState = "";
var myValideAPs = "";
var myRogueAPs = "";
var aCmds = new Array();
if( WebUtil.isLicenseKeyInstalled( WebUtil.WLAN_IDS) ) {
vm = document.getElementsByName('disableUsers')[0];
if( vm.checked )
userState = vm.value;
else userState = "disable";
if ( rogueAPParameters[rogueAPPLength].disableUsers != userState ) {
aCmds[aCmds.length] = "wms ap-policy protect-unsecure-ap "+userState + "3";
if (userState=="enable" && this.toEnableLB)
aCmds[aCmds.length] = "wms general laser-beam enable1";
}
}
vm = document.getElementsByName('validAPs')[0];
if( vm.checked )
myValidAPs = vm.value;
else myValidAPs = "disable";
vm = document.getElementsByName('rogueAPs')[0];
if( vm.checked )
myRogueAPs = vm.value;
else myRogueAPs = "enable";
if ( rogueAPParameters[rogueAPPLength].validAPs != myValidAPs )
aCmds[aCmds.length] = "wms ap-policy learn-ap "+myValidAPs + "1";
if ( rogueAPParameters[rogueAPPLength].rogueAPs != myRogueAPs )
aCmds[aCmds.length] = "wms ap-policy classification "+myRogueAPs +"2";
if ( globalCommandsFlag == "FALSE" )
{
var myTemp = 0;
for ( myTemp = 0; myTemp < aCmds.length; myTemp++)
{
var myDoc = WebUtil.execXml (WebUtil.execCommandContextXml + "?" + aCmds[myTemp]);
var dataNode = null;
if(myDoc != null)
dataNode = WebUtil.getResult(myDoc);
if(WebUtil.isError(dataNode))
{
this.getConfigHTML("<font color='red'>Error adding wms policy : " + WebUtil.isError(dataNode)+"</font>");
return;
}
}
RogueAPPolicies.getConfigHTML("<font color='blue'>Configuration Applied Successfully</font>");
}
if ( globalCommandsFlag == "TRUE" )
{
globalCmds = aCmds;
globalCommandsFlag = "FALSE";
}
}
this.transformCommands= function(cmds)
{
if (cmds==null||cmds.length==0)
return cmds;
return cmds.replace(/[0-9]$/,"");
}
this.toggleCommands = function(srcElt)
{
var text = "";
var myTemp = 0;
if ( globalCommandsFlag == "FALSE" )
{	globalCommandsFlag = "TRUE";	}
else {	globalCommandsFlag = "FALSE";	}
if ( globalCommandsFlag == "TRUE" )
this.applyRogueAPPolicies();
if (globalCmds.length > 0 ) {
for ( myTemp = 0; myTemp < globalCmds.length; myTemp++ )
text += this.transformCommands(globalCmds[myTemp]) + "<br>";
} else { text += WebUtil.noChangeMsg + "<br>"; }
elt = document.getElementById('commands');
if (elt.style.display == 'block') {
elt.style.display = 'none';
srcElt.innerHTML = 'View Commands';
} else {
elt.style.display = 'block';
srcElt.innerHTML = 'Hide Commands';
var vm = document.getElementById('commands');
vm.innerHTML = text;
}
}
}
RogueAPPolicies = new RogueAPPolicies();
