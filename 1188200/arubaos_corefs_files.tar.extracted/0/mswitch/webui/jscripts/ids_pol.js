if (typeof (__idspolici__js_included__) == "undefined")
{
__idspolici__js_included__ = true;
function IDSPolicies ()
{
var idsPolParam = new Array();
var globalCmds = new Array();
var globalCommandsFlag = "FALSE";
var idsPPLength = idsPolParam.length;
idsPolParam[idsPPLength] = new Object;
this.validAChannels=null;
this.validBGChannels=null;
this.URL="/screens/switch/config_ids_pol.html?mode=";
this.checkMode = function()
{
var q = new JsxwQuery();
var mode = q.getValue("mode");
var errmsg = q.getValue("msg");
switch(mode) {
case "AdhocNetwork":
IDSPolicies.adhocNetwork(errmsg);
break;
case "WirelessBridge":
IDSPolicies.wirelessBridge(errmsg);
break;
case "MisconfiguredAP":
IDSPolicies.misconfiguredAP(errmsg);
break;
case "WeakWep":
IDSPolicies.weakWep(errmsg);
break;
case "MultiTenancy":
IDSPolicies.multiTenancy(errmsg);
break;
case "MacOUI":
IDSPolicies.macoui(errmsg);
break;
default:
if (WebUtil.isLicenseKeyInstalled(WebUtil.WLAN_IDS)) {
IDSPolicies.adhocNetwork(errmsg);
} else {
IDSPolicies.misconfiguredAP(errmsg);
}
break;
}
}
this.getHeaderHTML=function(val)
{
var gc = "";
var an = "";
var wb = "";
var ap = "";
var ww = "";
var mt = "";
var mo = "";
var wlan_ids = 0;
this.htmltext="<div id='tabscontainer'>";
this.htmltext+="<ul id='tablist'>";
if ( val == 'AN' )
an = " class=active";
else if ( val == 'WB' )
wb = " class=active";
else if ( val == 'AP' )
ap = " class=active";
else if ( val == 'WW' )
ww = " class=active";
else if ( val == 'MT' )
mt = " class=active";
else if ( val == 'MO' )
mo = " class=active";
if (WebUtil.isLicenseKeyInstalled(WebUtil.WLAN_IDS)) {
wlan_ids = 1;
this.htmltext+="<li id='nav-1'><a"+an+" href="+IDSPolicies.URL+"AdhocNetwork>Adhoc Network</a>";
this.htmltext+="<li id='nav-2'><a"+wb+" href="+IDSPolicies.URL+"WirelessBridge>Wireless Bridge</a>";
}
this.htmltext+="<li id='nav-3'><a"+ap+" href="+IDSPolicies.URL+"MisconfiguredAP>Misconfigured AP</a>";
if (wlan_ids) {
this.htmltext+="<li id='nav-4'><a"+ww+" href="+IDSPolicies.URL+"WeakWep>Weak WEP</a>";
this.htmltext+="<li id='nav-5'><a"+mt+" href="+IDSPolicies.URL+"MultiTenancy>Multi Tenancy</a>";
this.htmltext+="<li id='nav-5'><a"+mo+" href="+IDSPolicies.URL+"MacOUI>MAC OUI</a>";
}
this.htmltext+="</li></ul>";
return this.htmltext;
}
this.macoui=function(errstr)
{
ArciNavList.setActive('Policies');
this.oldmacou=new Object();
this.newmacou=new Object();
var myDoc = WebUtil.execXml (WebUtil.execCommandContextXml + "?show wms ids-policy");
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
this.oldmacou.check = WebUtil.getValuePair(tableNode, "mac-oui-check");
this.newmacou.check = WebUtil.getValuePair(tableNode, "mac-oui-check");
var macoucheck="";
if ( this.newmacou.check == "enable" )
macoucheck = "checked";
this.oldmacou.time = WebUtil.getValuePair(tableNode, "mac-oui-quiet-time");
this.newmacou.time = WebUtil.getValuePair(tableNode, "mac-oui-quiet-time");
this.htmltext="";
this.htmltext+="<h2 class='sectiontitle' align='left'><em> Intrusion Prevention > Policies ></em> MAC OUI </h2>";
this.htmltext+=this.getHeaderHTML("MO");
this.htmltext+="<div id='tabcontentscontainer'>";
this.htmltext+="<div class='genericcontainer'>";
this.htmltext+="<table class='datatable' cellspacing=0 cellpadding=10 >" ;
this.htmltext+="<table class='datatable' cellspacing=0 cellpadding=10 >" ;
this.htmltext+="<tr align='left'><td width=50% class='labelcell'>Enable MAC OUI Check</td>";
this.htmltext+="<td><input type='checkbox'  "+WebUtil.isMaster()+" name='moCheck' class='radiocheckbox' value='enable' "+macoucheck+"></td></tr>";
this.htmltext+="<tr align='left'><td class='labelcell'>MAC OUI Quiet Time (secs)</td>";
this.htmltext+="<td><input type='textbox' size='5'  "+WebUtil.isMaster()+" name='moTime' value=\'"+ this.newmacou.time +"'></td></tr>";
this.htmltext+="</table></td></tr>";
this.htmltext+="</table></div>";
this.htmltext+=WebUtil.showApplyCommandBar("","IDSPolicies.toggleCommandsmo(this)","IDSPolicies.submitmo()",WebUtil.isMaster());
this.htmltext+="</div>";
var vm = WebUtil.show ('displayArea', true);
vm.innerHTML=this.htmltext;
WebUtil.stopWait();
if(errstr!=null)
{
var vm=WebUtil.show('result',true);
vm.innerHTML=errstr;
}
}
this.commandsmo=function()
{
var moucheck=(document.getElementsByName('moCheck')[0]);
if(moucheck.checked==true)
this.newmacou.check='enable';
else
this.newmacou.check='disable';
this.newmacou.time=(document.getElementsByName('moTime')[0]).value;
this.commandlistmac=new Array();
var count =0;
if(this.oldmacou.check!=this.newmacou.check)
{
if (this.oldmacou.check=="enable")
{
this.commandlistmac[count++]="wms ids-policy mac-oui-check disable";
}
else
{
this.commandlistmac[count++]="wms ids-policy mac-oui-check enable";
}
}
if(this.oldmacou.time!=this.newmacou.time)
this.commandlistmac[count++]="wms ids-policy mac-oui-quiet-time " + this.newmacou.time;
}
this.toggleCommandsmo=function(srcElt)
{
elt = document.getElementById('commands');
if (elt.style.display == 'block')
{
elt.style.display = 'none';
srcElt.innerHTML = 'View Commands';
}
else
{
var fillcommand="";
this.commandsmo();
for (n=0;n<this.commandlistmac.length;n++)
{
fillcommand+=this.commandlistmac[n]+"<br>";
}
var vm=document.getElementById ('commands');
vm.innerHTML=fillcommand;
elt.style.display = 'block';
srcElt.innerHTML = 'Hide Commands';
}
}
this.submitmo=function()
{
var msg=" ";
var colour=" ";
this.commandsmo();
var res='';
if(this.commandlistmac==null) return;
if(this.commandlistmac.length==0) {
res="<font color='blue'>No Changes were made</font>";
var vm=WebUtil.show('result',true);
vm.innerHTML=res;
return;
}
for(i=0; i<this.commandlistmac.length; i++)
{
var xDoc = WebUtil.execXml (WebUtil.execCommandContextXml+"?"+this.commandlistmac[i]);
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
this.macoui(res);
}
this.wirelessBridge = function(msg)
{
ArciNavList.setActive('Policies');
var wBCheck = "";
var wBQT = "";
var wBCheckSt = "";
var myDoc = WebUtil.execXml (WebUtil.execCommandContextXml + "?show wms ids-policy");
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
wBCheck = WebUtil.getValuePair(tableNode, "wbridge-check");
if ( wBCheck == "enable" ) {
wBCheckSt = "checked";
}
wBQT = WebUtil.getValuePair(tableNode, "wbridge-quiet-time");
this.htmltext="<div id='status'> </div>";
this.htmltext+="<h2 class='sectiontitle' align='left'><em> Intrusion Prevention > Policies ></em> Wireless Bridge </h2>";
this.htmltext+=this.getHeaderHTML("WB");
this.htmltext+="<div id='tabcontentscontainer'>";
this.htmltext+="<div class='genericcontainer'>";
this.htmltext+="<table class='datatable' cellspacing=0 cellpadding=10 >" ;
this.htmltext+="<tr><td><div class='containerheader' align='left'><h3>Wireless Bridge</h3></div>";
this.htmltext+="<table class='datatable' cellspacing=0 cellpadding=10 >" ;
this.htmltext+="<tr align='left'><td width=50% class='labelcell'>Enable Wireless Bridge Detection</td>";
this.htmltext+="<td><input type='checkbox'  "+WebUtil.isMaster()+" name='wBCheck' class='radiocheckbox' value='enable' "+wBCheckSt+"></td></tr>";
this.htmltext+="<tr align='left'><td class='labelcell'>Wireless Bridge Detection Quiet Time (secs)</td>";
this.htmltext+="<td><input type='textbox' size='5' name='wBQT'  "+WebUtil.isMaster()+" value=\'"+wBQT+"'></td></tr>";
this.htmltext+="</table></td></tr>";
this.htmltext+="</table></div>";
this.htmltext+=WebUtil.showApplyCommandBar(msg,"IDSPolicies.toggleCommands(this, 'WB')","IDSPolicies.applyIdsWB()", WebUtil.isMaster());
this.htmltext+="</div>";
idsPolParam[idsPPLength].wBCheck = wBCheck;
idsPolParam[idsPPLength].wBQT = wBQT;
var vm = WebUtil.show ('displayArea', true);
vm.innerHTML=this.htmltext;
WebUtil.stopWait();
}
this.misconfiguredAP = function(msg)
{
ArciNavList.setActive('Policies');
var pMCAP = "";
var shPreamble = "";
var preventClients = "";
var enforceWEP = "";
var enforceWPA = "";
var pValidSta = "";
var pMCAPSt = "";
var shPreambleSt = "";
var preventClients = "";
var enforceWEPSt = "";
var enforceWPASt = "";
var pValidStaSt = "";
var dMCAP="";
var dMCAPSt="";
var wlan_ids = 0;
this.getValidChannels();
if (WebUtil.isLicenseKeyInstalled(WebUtil.WLAN_IDS)) {
wlan_ids = 1;
} else {
ArciHelper.setTitle("RF Policies");
}
this.htmltext="<div id='status'> </div>";
if (wlan_ids) {
this.htmltext+="<h2 class='sectiontitle' align='left'><em> Intrusion Prevention > Policies ></em> Misconfigured AP </h2>";
} else {
this.htmltext+="<h2 class='sectiontitle' align='left'><em> RF Policies > Policies ></em> Misconfigured AP </h2>";
}
this.htmltext+=this.getHeaderHTML("AP");
this.htmltext+="<div id='tabcontentscontainer'>";
this.htmltext+="<div class='genericcontainer'>";
this.htmltext+="<table class='datatable' cellspacing=0 cellpadding=10 >" ;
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
pMCAP = WebUtil.getValuePair(tableNode, "protect-misconfigured-ap");
if ( pMCAP == "enable" ) {
pMCAPSt = "checked";
}
dMCAP = WebUtil.getValuePair(tableNode, "detect-misconfigured-ap");
if ( dMCAP == "enable" ) {
dMCAPSt = "checked";
}
var removeids = "";
if (!wlan_ids) {
removeids = " style='display:none' ";
}
this.htmltext+="<tr><td><div class='containerheader' align='left'><h3>Misconfigured Access Points</h3></div>";
this.htmltext+="<table class='datatable' cellspacing=0 cellpadding=10 >" ;
this.htmltext+="<tr align='left'" + removeids + "><td class='labelcell'>Detect Misconfigured Access Points</td>";
this.htmltext+="<td><input class='radiocheckbox' name='dMCAP' type='checkbox'  "+WebUtil.isMaster()+" value='enable' "+dMCAPSt+"></td></tr>";
this.htmltext+="<tr align='left'" + removeids +"><td class='labelcell'>Disable Detected Misconfigured Access Points</td>";
this.htmltext+="<td><input class='radiocheckbox' name='pMCAP' type='checkbox'  "+WebUtil.isMaster()+" value='enable' "+pMCAPSt+"></td></tr>";
var myDoc = WebUtil.execXml (WebUtil.execCommandContextXml + "?show wms ap-config");
var dataNode = null;
if (myDoc != null)
dataNode = WebUtil.getResult(myDoc);
if (WebUtil.isError (dataNode))
{
alert("Error accessing the Value Pair: "+WebUtil.isError(dataNode));
WebUtil.stopWait();
return;
}
var tableNode = dataNode.childNodes[2];
var bgchn=new Array();
for(n=0;n<this.validBGChannels.length;n++)
{
var v=WebUtil.getValuePair(tableNode,
this.validBGChannels[n]);
if(v=='valid')
bgchn[bgchn.length]='checked';
else
bgchn[bgchn.length]='';
}
this.htmltext+="<tr align='left'><td class='labelcell'>Valid Enterprise 802.11b/g Channels</td>";
this.htmltext+="<td>";
for(n=0;n<this.validBGChannels.length;n++) {
this.htmltext+="<input class='radiocheckbox'  "+WebUtil.isMaster()+" name='bg"+
this.validBGChannels[n]+
"' value='enable' type='checkbox' "+bgchn[n]+
">"+this.validBGChannels[n];
}
this.htmltext+="</td></tr>";
var achn=new Array();
for(n=0;n<this.validAChannels.length;n++)
{
var v=WebUtil.getValuePair(tableNode,
this.validAChannels[n]);
if(v=='valid')
achn[achn.length]='checked';
else
achn[achn.length]='';
}
this.htmltext+="<tr align='left'><td class='labelcell'>Valid Enterprise 802.11a Channels</td>";
this.htmltext+="<td>";
for(n=0;n<this.validAChannels.length;n++) {
this.htmltext+="<input class='radiocheckbox'  "+WebUtil.isMaster()+" name='a"+
this.validAChannels[n]+
"' value='enable' type='checkbox' "+achn[n]+
">"+this.validAChannels[n];
}
this.htmltext+="</td></tr>";
var tableNode = dataNode.childNodes[0];
shPreamble = WebUtil.getValuePair(tableNode, "short-preamble");
if ( shPreamble == "enable" )
shPreambleSt = "checked";
enforceWEP = WebUtil.getValuePair(tableNode, "privacy");
if ( enforceWEP == "enable" )
enforceWEPSt = "checked";
enforceWPA = WebUtil.getValuePair(tableNode, "wpa");
if ( enforceWPA == "enable" )
enforceWPASt = "checked";
this.htmltext+="<tr align='left'" + removeids + "><td class='labelcell'>Enforce Short Preamble as invalid AP configuration</td>";
this.htmltext+="<td><input class='radiocheckbox' name='shPreamble' value='enable' type='checkbox' "+shPreambleSt+"></td></tr>";
var myDoc = WebUtil.execXml (WebUtil.execCommandContextXml + "?show wms station-policy");
var dataNode = null;
if (myDoc != null)
dataNode = WebUtil.getResult(myDoc);
if (WebUtil.isError (dataNode))
{
alert("Error accessing the Value Pair: "+WebUtil.isError(dataNode));
return;
}
var tableNode = dataNode.childNodes[0];
pValidSta = WebUtil.getValuePair(tableNode, "protect-valid-sta");
if ( pValidSta == "enable" )
pValidStaSt = "checked";
this.htmltext+="<tr align='left'" + removeids +"><td class='labelcell'>Prevent valid clients from roaming to interfering APs</td>";
this.htmltext+="<td><input class='radiocheckbox' name='pValidSta' type='checkbox'  "+WebUtil.isMaster()+" value='enable' "+pValidStaSt+"></td></tr>";
this.htmltext+="<tr align='left'" + removeids +"><td class='labelcell'>Enforce WEP Encryption for all Traffic</td>";
this.htmltext+="<td><input class='radiocheckbox' name='enforceWEP' value='enable'  "+WebUtil.isMaster()+" type='checkbox' "+enforceWEPSt+"></td></tr>";
this.htmltext+="<tr align='left'" + removeids +"><td class='labelcell'>Enforce WPA Encryption for all Traffic</td>";
this.htmltext+="<td><input class='radiocheckbox' name='enforceWPA'  "+WebUtil.isMaster()+" value='enable' type='checkbox' "+enforceWPASt+"></td></tr>";
this.htmltext+="<tr align='left'" + removeids +"><td class='labelcell'>Valid Access Point Manufacturers OUI List<br>(OUIs must be entered in <br>the format xx:xx:xx:xx:xx:xx where x <br>is a hexadecimal number, f being the wildcard)</td>";
this.htmltext+= "<td>";
this.htmltext+= "<div id='validAPOUIList'></div>";
this.htmltext+= "</td></tr>";
this.htmltext+="</table></td></tr>";
this.htmltext+="</table></div>";
this.htmltext+=WebUtil.showApplyCommandBar(msg,"IDSPolicies.toggleCommands(this, 'AP')","IDSPolicies.applyIdsAP()", WebUtil.isMaster());
idsPolParam[idsPPLength].pMCAP = pMCAP;
idsPolParam[idsPPLength].dMCAP = dMCAP;
for(n=0;n<this.validBGChannels.length;n++)
{
if(bgchn[n]=='checked')
{
eval(" idsPolParam["+idsPPLength+"].bg"+
this.validBGChannels[n]+" = 'enable'");
}
else
{
eval(" idsPolParam["+idsPPLength+"].bg"+
this.validBGChannels[n]+" = 'disable'");
}
}
for(n=0;n<this.validAChannels.length;n++)
{
if(achn[n]=='checked')
{
eval(" idsPolParam["+idsPPLength+"].a"+
this.validAChannels[n]+" = 'enable'");
}
else
{
eval(" idsPolParam["+idsPPLength+"].a"+
this.validAChannels[n]+" = 'disable'");
}
}
idsPolParam[idsPPLength].shPreamble = shPreamble;
idsPolParam[idsPPLength].enforceWEP = enforceWEP;
idsPolParam[idsPPLength].enforceWPA = enforceWPA;
idsPolParam[idsPPLength].pValidSta = pValidSta;
var vm = WebUtil.show ('displayArea', true);
vm.innerHTML=this.htmltext;
IDSPolicies.originalValidAPOUIList();
WebUtil.stopWait();
}
this.weakWep = function(msg)
{
ArciNavList.setActive('Policies');
var badWep = "";
var badWepSt = "";
var myDoc = WebUtil.execXml (WebUtil.execCommandContextXml + "?show wms global-policy");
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
badWep = WebUtil.getValuePair(tableNode, "detect-bad-wep");
if ( badWep == "enable" )
badWepSt = "checked";
this.htmltext="<div id='status'> </div>";
this.htmltext+="<h2 class='sectiontitle' align='left'><em> Intrusion Prevention > Policies ></em> Weak WEP </h2>";
this.htmltext+=this.getHeaderHTML("WW");
this.htmltext+="<div id='tabcontentscontainer'>";
this.htmltext+="<div class='genericcontainer'>";
this.htmltext+="<table class='datatable' cellspacing=0 cellpadding=10 >" ;
this.htmltext+="<tr><td><div class='containerheader' align='left'><h3>Weak WEP</h3></div>";
this.htmltext+="<table class='datatable' cellspacing=0 cellpadding=10 >" ;
this.htmltext+="<tr align='left'><td width=50% class='labelcell'>Detect APs and Clients Using Weak WEP IV</td>";
this.htmltext+="<td><input type='checkbox' class='radiocheckbox' name='badWep'  "+WebUtil.isMaster()+" value='enable' "+badWepSt+"></td></tr>";
this.htmltext+="</table></td></tr>";
this.htmltext+="</table></div>";
this.htmltext+=WebUtil.showApplyCommandBar(msg,"IDSPolicies.toggleCommands(this, 'WW')", "IDSPolicies.applyIdsWW()", WebUtil.isMaster());
this.htmltext+="</div>";
idsPolParam[idsPPLength].badWep = badWep;
var vm = WebUtil.show ('displayArea', true);
vm.innerHTML=this.htmltext;
WebUtil.stopWait();
}
this.multiTenancy = function(msg)
{
ArciNavList.setActive('Policies');
var pMTChannel = "";
var pMTSSID = "";
var pMTChannelSt = "";
var pMTSSIDSt = "";
this.getValidChannels();
this.htmltext="<div id='status'> </div>";
this.htmltext+="<h2 class='sectiontitle' align='left'><em> Intrusion Prevention > Policies ></em> Multi Tenancy </h2>";
this.htmltext+=this.getHeaderHTML("MT");
this.htmltext+="<div id='tabcontentscontainer'>";
this.htmltext+="<div class='genericcontainer'>";
this.htmltext+="<table class='datatable' cellspacing=0 cellpadding=10 >" ;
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
pMTChannel = WebUtil.getValuePair(tableNode, "protect-mt-channel-split");
if ( pMTChannel == "enable" )
pMTChannelSt = "checked";
pMTSSID = WebUtil.getValuePair(tableNode, "protect-mt-ssid");
if ( pMTSSID == "enable" )
pMTSSIDSt = "checked";
this.htmltext+="<tr><td><div class='containerheader' align='left'><h3>Multi-Tenancy</h3></div>";
this.htmltext+="<table class='datatable' cellspacing=0 cellpadding=10 >" ;
this.htmltext+="<tr align='left'><td class='labelcell'>Disable Access Points Violating Enterprise SSID List</td>";
this.htmltext+="<td><input class='radiocheckbox' type='checkbox' name='pMTSSID'  "+WebUtil.isMaster()+" value='enable' "+pMTSSIDSt+"></td></tr>";
this.htmltext+="<tr align='left'><td class='labelcell'>Valid Enterprise SSID List</td>";
this.htmltext+="<td>";
this.htmltext+="<div id='validSSIDList'></div></td></tr>";
this.htmltext+="<tr><td></td></tr>";
this.htmltext+="<tr align='left'><td class='labelcell'>Disable Access Points Violating Channel Allocation Agreements</td>";
this.htmltext+="<td><input class='radiocheckbox' type='checkbox'  "+WebUtil.isMaster()+" name='pMTChannel' value='enable' "+pMTChannelSt+"></td></tr>";
var myDoc = WebUtil.execXml (WebUtil.execCommandContextXml + "?show wms ap-config");
var dataNode = null;
if (myDoc != null)
dataNode = WebUtil.getResult(myDoc);
if (WebUtil.isError (dataNode))
{
alert("Error accessing the Value Pair: "+WebUtil.isError(dataNode));
WebUtil.stopWait();
return;
}
var tableNode = dataNode.childNodes[3];
var rbgchn=new Array();
for(n=0;n<this.validBGChannels.length;n++) {
var v = WebUtil.getValuePair(tableNode,
this.validBGChannels[n]);
if(v=='Reserved')
rbgchn[rbgchn.length]='checked';
else
rbgchn[rbgchn.length]='';
}
var rachn=new Array();
for(n=0;n<this.validAChannels.length;n++) {
var v = WebUtil.getValuePair(tableNode,
this.validAChannels[n]);
if(v=='Reserved')
rachn[rachn.length]='checked';
else
rachn[rachn.length]='';
}
this.htmltext+="<tr align='left'><td class='labelcell'>Reserved Enterprise 802.11b/g Channels</td>";
this.htmltext+="<td>";
for(n=0;n<this.validBGChannels.length;n++) {
this.htmltext+="<input class='radiocheckbox' name='rbg"+
this.validBGChannels[n]+
"'  "+WebUtil.isMaster()+" value='enable' type='checkbox' "+rbgchn[n]+
">"+this.validBGChannels[n];
}
this.htmltext+="</td></tr>";
this.htmltext+="<tr align='left'><td class='labelcell'>Reserved Enterprise 802.11a Channels</td>";
this.htmltext+="<td>";
for(n=0;n<this.validAChannels.length;n++) {
this.htmltext+="<input class='radiocheckbox'  "+WebUtil.isMaster()+" name='ra"+
this.validAChannels[n]+
"' value='enable' type='checkbox' "+rachn[n]+
">"+this.validAChannels[n];
}
this.htmltext+="</td></tr>";
this.htmltext+="</table></td></tr>";
this.htmltext+="</table></div>";
this.htmltext+=WebUtil.showApplyCommandBar(msg,"IDSPolicies.toggleCommands(this, 'MT')", "IDSPolicies.applyIdsMT()", WebUtil.isMaster());
this.htmltext+="</div>";
for(n=0;n<this.validBGChannels.length;n++) {
if(rbgchn[n]=='checked')
{
eval("idsPolParam["+idsPPLength+"].rbg"+
this.validBGChannels[n] +"= 'enable'");
}
else
{
eval("idsPolParam["+idsPPLength+"].rbg"+
this.validBGChannels[n] +"= 'disable'");
}
}
for(n=0;n<this.validAChannels.length;n++) {
if(rachn[n]=='checked')
{
eval("idsPolParam["+idsPPLength+"].ra"+
this.validAChannels[n] +"= 'enable'");
}
else
{
eval("idsPolParam["+idsPPLength+"].ra"+
this.validAChannels[n] +"= 'disable'");
}
}
idsPolParam[idsPPLength].pMTChannel = pMTChannel;
idsPolParam[idsPPLength].pMTSSID = pMTSSID;
var vm = WebUtil.show ('displayArea', true);
vm.innerHTML=this.htmltext;
IDSPolicies.originalValidSSIDList();
WebUtil.stopWait();
}
this.getValidChannels = function()
{
var adCheck = "";
var adQT = "";
var adCheckSt = "";
this.protect="";
var protectst="";
var myDoc30 = WebUtil.execXml (WebUtil.execCommandContextXml + "?show country");
var dataNode30 = null;
if (myDoc30 != null)
dataNode30 = WebUtil.getResult(myDoc30);
if (WebUtil.isError (dataNode30))
{
alert("Error accessing the AP information : "+WebUtil.isError(dataNode30));
return;
}
var n = 1;
var tableNode30 = dataNode30.childNodes[0];
var country = tableNode30.childNodes[0].childNodes[0].firstChild.nodeValue;
if(this.validAChannels==null)
{
var myDoc = WebUtil.execXml (WebUtil.execFPCliCommandXml +
"?show channels \""+country+"\" a");
if (myDoc != null)
dataNode4 = WebUtil.getResult(myDoc);
if (WebUtil.isError (dataNode4))
{
alert("Error getting country channels: "+WebUtil.isError(dataNode4));
}
var tableNode4 = dataNode4.childNodes[1];
if (tableNode4.firstChild != null) {
this.validAChannels= tableNode4.firstChild.nodeValue.split(',');
} else {
this.validAChannels = "";
}
}
if(this.validBGChannels==null)
{
var myDoc = WebUtil.execXml (WebUtil.execFPCliCommandXml +
"?show channels \""+country+"\" g");
if (myDoc != null)
dataNode4 = WebUtil.getResult(myDoc);
if (WebUtil.isError (dataNode4))
{
alert("Error getting country channels: "+WebUtil.isError(dataNode4));
}
var tableNode4 = dataNode4.childNodes[1];
if (tableNode4.firstChild != null) {
this.validBGChannels= tableNode4.firstChild.nodeValue.split(',');
} else {
this.validBGChannels = "";
}
}
}
this.adhocNetwork = function(msg)
{
ArciNavList.setActive('Policies');
var adCheck = "";
var adQT = "";
var adCheckSt = "";
this.protect="";
var protectst="";
this.getValidChannels();
var myDoc = WebUtil.execXml (WebUtil.execCommandContextXml + "?show wms ids-policy");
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
adCheck = WebUtil.getValuePair(tableNode, "adhoc-check");
if ( adCheck == "enable" ) {
adCheckSt = "checked";
}
adQT = WebUtil.getValuePair(tableNode, "adhoc-quiet-time");
var myDoc = WebUtil.execXml (WebUtil.execCommandContextXml + "?show wms ap-policy");
var dataNode = null;
if (myDoc != null)
dataNode = WebUtil.getResult(myDoc);
if (WebUtil.isError (dataNode))
{
alert("Error accessing the ap-policy: "+WebUtil.isError(dataNode));
WebUtil.stopWait();
return;
}
var tableNode = dataNode.childNodes[0];
this.protect = WebUtil.getValuePair(tableNode, "protect-ibss");
if ( this.protect == "enable" )
protectst = "checked";
this.htmltext="<div id='status'> </div>";
this.htmltext+="<h2 class='sectiontitle' align='left'><em> Intrusion Prevention > Policies ></em> Adhoc Network </h2>";
this.htmltext+=this.getHeaderHTML("AN");
this.htmltext+="<div id='tabcontentscontainer'>";
this.htmltext+="<div class='genericcontainer'>";
this.htmltext+="<table class='datatable' cellspacing=0 cellpadding=10 >" ;
this.htmltext+="<tr><td><div class='containerheader' align='left'><h3>Adhoc Network</h3></div>";
this.htmltext+="<table class='datatable' cellspacing=0 cellpadding=10 >" ;
this.htmltext+="<tr align='left'><td class='labelcell'>Enable Adhoc Networks Activity Detection</td>";
this.htmltext+="<td><input type='checkbox' class='radiocheckbox'  "+WebUtil.isMaster()+" name='adCheck' value='enable' "+adCheckSt+"></td></tr>";
this.htmltext+="<tr align='left'><td class='labelcell'>Enable Adhoc Network Protection</td>";
this.htmltext+="<td><input type='checkbox' class='radiocheckbox' name='protect'  "+WebUtil.isMaster()+" value='enable' "+protectst+"></td></tr>";
this.htmltext+="<tr align='left'><td class='labelcell'>Adhoc Detection Quiet Time (secs)</td>";
this.htmltext+="<td><input type='textbox' size='5' name='adQT'  "+WebUtil.isMaster()+" value=\'"+adQT+"'></td></tr>";
this.htmltext+="</table></div>";
this.htmltext+=WebUtil.showApplyCommandBar(msg,"IDSPolicies.toggleCommands(this, 'AN')","IDSPolicies.applyIdsAN()", WebUtil.isMaster());
this.htmltext+="</div>";
idsPolParam[idsPPLength].adCheck = adCheck;
idsPolParam[idsPPLength].adQT = adQT;
var vm = WebUtil.show ('displayArea', true);
vm.innerHTML=this.htmltext;
WebUtil.stopWait();
}
this.applyIdsAN = function ()
{
var vm;
var adQTVal;
var adCheckVal;
var aCmds = new Array();
var protectCheckVal;
vm = document.getElementsByName('adQT')[0];
if(vm.value == null) {
alert("Enter a valid SSID name.");
return;
}
adQTVal = vm.value;
vm = document.getElementsByName('adCheck')[0];
if( vm.checked )
adCheckVal = vm.value;
else adCheckVal = "disable";
var vm1 = document.getElementsByName('protect')[0];
if( vm1.checked )
protectCheckVal = "enable";
else protectCheckVal = "disable";
if(this.protect!=protectCheckVal)
aCmds[aCmds.length] = "wms ap-policy protect-ibss "+protectCheckVal + "9";
if ( idsPolParam[idsPPLength].adCheck != adCheckVal )
aCmds[aCmds.length] = "wms ids-policy adhoc-check "+adCheckVal;
if ( idsPolParam[idsPPLength].adQT != adQTVal )
aCmds[aCmds.length] = "wms ids-policy adhoc-quiet-time "+adQTVal;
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
location=IDSPolicies.URL+"AdhocNetwork&msg=<font color='red'>Error adding wms policy : " + WebUtil.isError(dataNode)+"</font>";
return;
}
}
location=IDSPolicies.URL+"AdhocNetwork&msg=<font color='blue'>Configuration Applied Successfully</font>";
}
if ( globalCommandsFlag == "TRUE" )
{
globalCmds = aCmds;
globalCommandsFlag = "FALSE";
}
}
this.applyIdsWB = function ()
{
var vm;
var wBQTVal;
var wBCheckVal;
var aCmds = new Array();
vm = document.getElementsByName('wBQT')[0];
if(vm.value == null) {
alert("Enter a valid SSID name.");
return;
}
wBQTVal = vm.value;
vm = document.getElementsByName('wBCheck')[0];
if( vm.checked )
wBCheckVal = vm.value;
else wBCheckVal = "disable";
if ( idsPolParam[idsPPLength].wBCheck != wBCheckVal )
aCmds[aCmds.length] = "wms ids-policy wbridge-check "+wBCheckVal;
if ( idsPolParam[idsPPLength].wBQT != wBQTVal )
aCmds[aCmds.length] = "wms ids-policy wbridge-quiet-time "+wBQTVal;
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
location=IDSPolicies.URL+"WirelessBridge&msg=<font color='red'>Error adding wms policy : " + WebUtil.isError(dataNode)+"</font>";
return;
}
}
location=IDSPolicies.URL+"WirelessBridge&msg=<font color=blue>Configuration Applied successfully</font>";
}
if ( globalCommandsFlag == "TRUE" )
{
globalCmds = aCmds;
globalCommandsFlag = "FALSE";
}
}
this.applyIdsAP = function ()
{
var vm;
var pMCAPVal;
var dMCAP;
var shPreambleVal;
var pValidStaVal;
var enforceWEPVal;
var enforceWPAVal;
var aCmds = new Array();
vm = document.getElementsByName('pMCAP')[0];
if( vm.checked )
pMCAPVal = vm.value;
else pMCAPVal = "disable";
vm = document.getElementsByName('dMCAP')[0];
if( vm.checked )
dMCAPVal = vm.value;
else dMCAPVal = "disable";
vm = document.getElementsByName('shPreamble')[0];
if( vm.checked )
shPreambleVal = vm.value;
else shPreambleVal = "disable";
vm = document.getElementsByName('pValidSta')[0];
if( vm.checked )
pValidStaVal = vm.value;
else pValidStaVal = "disable";
vm = document.getElementsByName('enforceWEP')[0];
if( vm.checked )
enforceWEPVal = vm.value;
else enforceWEPVal = "disable";
vm = document.getElementsByName('enforceWPA')[0];
if( vm.checked )
enforceWPAVal = vm.value;
else enforceWPAVal = "disable";
var bgVals=new Array();
for(n=0;n<this.validBGChannels.length;n++)
{
vm = document.getElementsByName('bg'+this.validBGChannels[n])[0];
if( vm.checked )
bgVals[bgVals.length] = vm.value;
else
bgVals[bgVals.length] = "disable";
}
var aVals=new Array();
for(n=0;n<this.validAChannels.length;n++)
{
vm = document.getElementsByName('a'+this.validAChannels[n])[0];
if( vm.checked )
aVals[aVals.length] = vm.value;
else
aVals[aVals.length] = "disable";
}
if ( idsPolParam[idsPPLength].pMCAP != pMCAPVal )
aCmds[aCmds.length] = "wms ap-policy protect-misconfigured-ap "+pMCAPVal + "4";
if ( idsPolParam[idsPPLength].dMCAP != dMCAPVal )
aCmds[aCmds.length] = "wms ap-policy detect-misconfigured-ap "+dMCAPVal + "5";
if ( idsPolParam[idsPPLength].shPreamble != shPreambleVal )
aCmds[aCmds.length] = "wms ap-config short-preamble "+shPreambleVal;
if ( idsPolParam[idsPPLength].enforceWEP != enforceWEPVal )
aCmds[aCmds.length] = "wms ap-config privacy "+enforceWEPVal;
if ( idsPolParam[idsPPLength].enforceWPA != enforceWPAVal )
aCmds[aCmds.length] = "wms ap-config wpa "+enforceWPAVal;
if ( idsPolParam[idsPPLength].pValidSta != pValidStaVal )
aCmds[aCmds.length] = "wms station-policy protect-valid-sta "+pValidStaVal + "1";
for(n=0;n<this.validBGChannels.length;n++) {
if ( eval("idsPolParam["+idsPPLength+"].bg"+
this.validBGChannels[n]) != bgVals[n] )
aCmds[aCmds.length] = "wms valid-11b-channel "+
this.validBGChannels[n]+" mode "+bgVals[n];
}
for(n=0;n<this.validAChannels.length;n++) {
if ( eval("idsPolParam["+idsPPLength+"].a"+
this.validAChannels[n]) != aVals[n] )
aCmds[aCmds.length] = "wms valid-11a-channel "+
this.validAChannels[n]+" mode "+aVals[n];
}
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
location=IDSPolicies.URL+
"MisconfiguredAP&msg=<font color=red>Error adding wms policy : " + WebUtil.isError(dataNode)+"</font>"; i
return;
}
}
location=IDSPolicies.URL+
"MisconfiguredAP&msg=<font color=blue>Configuration Applied successfully</font>";
}
if ( globalCommandsFlag == "TRUE" )
{
globalCmds = aCmds;
globalCommandsFlag = "FALSE";
}
}
this.applyIdsWW = function ()
{
var vm;
var badWepVal;
var aCmds = new Array();
vm = document.getElementsByName('badWep')[0];
if( vm.checked )
badWepVal = vm.value;
else badWepVal = "disable";
if ( idsPolParam[idsPPLength].badWep != badWepVal )
aCmds[aCmds.length] = "wms global-policy detect-bad-wep "+badWepVal + "1";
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
location=IDSPolicies.URL+"WeakWep&msg=<font color='red'>Error adding wms policy : " + WebUtil.isError(dataNode)+"</font>";
return;
}
}
location=IDSPolicies.URL+"WeakWep&msg=<font color='blue'>Configuration applied Successfully</font>";
}
if ( globalCommandsFlag == "TRUE" )
{
globalCmds = aCmds;
globalCommandsFlag = "FALSE";
}
}
this.applyIdsMT = function ()
{
var vm;
var pMTSSIDVal;
var pMTChannelVal;
var aCmds = new Array();
vm = document.getElementsByName('pMTSSID')[0];
if( vm.checked )
pMTSSIDVal = vm.value;
else pMTSSIDVal = "disable";
vm = document.getElementsByName('pMTChannel')[0];
if( vm.checked )
pMTChannelVal = vm.value;
else pMTChannelVal = "disable";
var rbgVals=new Array();
for(n=0;n<this.validBGChannels.length;n++)
{
vm = document.getElementsByName('rbg'+this.validBGChannels[n])[0];
if( vm.checked )
rbgVals[rbgVals.length] = vm.value;
else
rbgVals[rbgVals.length] = "disable";
}
var raVals=new Array();
for(n=0;n<this.validAChannels.length;n++)
{
vm = document.getElementsByName('ra'+this.validAChannels[n])[0];
if( vm.checked )
raVals[raVals.length] = vm.value;
else
raVals[raVals.length] = "disable";
}
if ( idsPolParam[idsPPLength].pMTChannel != pMTChannelVal )
aCmds[aCmds.length] = "wms ap-policy protect-mt-channel-split "+pMTChannelVal + "6";
if ( idsPolParam[idsPPLength].pMTSSID != pMTSSIDVal )
aCmds[aCmds.length] = "wms ap-policy protect-mt-ssid "+pMTSSIDVal + "7";
for(n=0;n<this.validBGChannels.length;n++) {
if ( eval("idsPolParam["+idsPPLength+"].rbg"+
this.validBGChannels[n]) != rbgVals[n] )
aCmds[aCmds.length] = "wms reserved-11b-channel "+
this.validBGChannels[n]+" mode "+rbgVals[n];
}
for(n=0;n<this.validAChannels.length;n++) {
if ( eval("idsPolParam["+idsPPLength+"].ra"+
this.validAChannels[n]) != raVals[n] )
aCmds[aCmds.length] = "wms reserved-11a-channel "+
this.validAChannels[n]+" mode "+raVals[n];
}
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
location=IDSPolicies.URL+"MultiTenancy&msg=<font color=red>Error adding wms policy : " + WebUtil.isError(dataNode)+"</font>";
return;
}
}
location=IDSPolicies.URL+"MultiTenancy&msg=<font color=blue>Configuration applied successfully</font>";
}
if ( globalCommandsFlag == "TRUE" )
{
globalCmds = aCmds;
globalCommandsFlag = "FALSE";
}
}
this.toggleCommands = function(srcElt, tabMode)
{
var text = "";
var myTemp = 0;
if ( globalCommandsFlag == "FALSE" )
{	globalCommandsFlag = "TRUE"; }
else { globalCommandsFlag = "FALSE"; }
if ( globalCommandsFlag == "TRUE" )
{
if ( tabMode == "AN" )
this.applyIdsAN();
else if ( tabMode == "WB" )
this.applyIdsWB();
else if ( tabMode == "AP" )
this.applyIdsAP();
else if ( tabMode == "WW" )
this.applyIdsWW();
else if ( tabMode == "MT" )
this.applyIdsMT();
}
if (globalCmds.length > 0 ) {
for ( myTemp = 0; myTemp < globalCmds.length; myTemp++ )
text += globalCmds[myTemp] + "<br>";
} else { text += "NO CHANGES MADE" + "<br>"; }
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
this.originalValidSSIDList = function ()
{
var myDoc = WebUtil.execXml (WebUtil.execCommandContextXml + "?show wms ap-config");
var dataNode = null;
if (myDoc != null)
dataNode = WebUtil.getResult(myDoc);
if (WebUtil.isError (dataNode))
{
alert("Error accessing the Value Pair: "+WebUtil.isError(dataNode));
return;
}
var tableNode = dataNode.childNodes[1];
var mySSIDCount = 0;
var mySSIDValue = "";
var htmltextTwo = "";
this.htmltext="";
this.htmltext+="<select name='ssidSelection'  "+WebUtil.isMaster()+" size='5'>";
this.htmltext+="</select>";
this.htmltext+="<div id='insideValidSSIDList'><input type='button' class='button' value='Add'  "+WebUtil.isMaster()+" onclick='IDSPolicies.addValidSSIDList()'> <input type='button' class='button'  "+WebUtil.isMaster()+" value='Delete' onclick='IDSPolicies.deleteValidSSIDList()'>&nbsp;<font color='blue'> (Adding/Deleting to/from the SSID list will immediately update the switch configuration) </font></div>";
var x = document.getElementById('validSSIDList');
x.innerHTML = this.htmltext;
x = document.getElementsByName('ssidSelection')[0];
x.options.length = 0;
for ( mySSIDCount = 1; mySSIDCount < tableNode.childNodes.length; mySSIDCount++ )
{
mySSIDValue = tableNode.childNodes[mySSIDCount].firstChild.firstChild.nodeValue;
x.options[x.options.length] = new Option(mySSIDValue, mySSIDValue);
}
}
this.deleteValidSSIDList = function ()
{
var vm;
var ssidValue;
var cmd;
vm = document.getElementsByName('ssidSelection')[0];
if ( vm.value != "" )
{
if(vm.value == null)
{
alert("Enter a valid .");
return;
}
ssidValue = WebUtil.fixpasswdCMD(vm.value);
cmd = "wms valid-ssid \""+ssidValue+"\" mode disable";
var myDoc = WebUtil.execXml (WebUtil.execCommandContextXml + "?" + cmd);
var dataNode = null;
if(myDoc != null)
dataNode = WebUtil.getResult(myDoc);
if(WebUtil.isError(dataNode))
{
alert("Error deleting SSID : " + WebUtil.isError(dataNode));
}
IDSPolicies.originalValidSSIDList();
}
else alert("Select a SSID Value to delete it.");
}
this.addValidSSIDList = function ()
{
this.htmltext="";
this.htmltext+="<input type='textbox' size='20' name='validSSID'>";
this.htmltext+="<input type='button' class='button' value='Add'  "+WebUtil.isMaster()+" onclick='IDSPolicies.addAddValidSSIDList()'> <input type='button' class='button'  "+WebUtil.isMaster()+" value='Cancel' onclick='IDSPolicies.originalValidSSIDList();'>";
var x = document.getElementById('insideValidSSIDList');
x.innerHTML = this.htmltext;
}
this.addAddValidSSIDList = function ()
{
var ssidValue = "";
var vm;
var cmd;
vm = document.getElementsByName('validSSID')[0];
if(vm.value == null) {
alert("Enter a valid SSID name.");
return;
}
ssidValue = WebUtil.fixpasswdCMD(vm.value);
cmd = "wms valid-ssid \""+ssidValue+"\" mode enable";
var myDoc = WebUtil.execXml (WebUtil.execCommandContextXml + "?" + cmd);
var dataNode = null;
if(myDoc != null)
dataNode = WebUtil.getResult(myDoc);
if(WebUtil.isError(dataNode))
{
alert("Error adding valid OUI : " + WebUtil.isError(dataNode));
}
IDSPolicies.originalValidSSIDList();
}
this.isValidOUI = function(value)
{
var validvals="0123456789abcdefABCDEF";
var arr=value.split(':');
if(arr.length!=6) return false;
for(n=0;n<arr.length;n++) {
if(arr[n].length!=2) return false;
if(validvals.indexOf(arr[n].charAt(0))==-1) return false;
if(validvals.indexOf(arr[n].charAt(1))==-1) return false;
}
return true;
}
this.addAddValidAPOUIList = function ()
{
var apOUIValue = "";
var vm;
var cmd;
vm = document.getElementsByName('apOUI')[0];
if(vm.value == null) {
alert("Enter a valid Flood Inc Time.");
return;
}
apOUIValue = vm.value;
cmd = "wms valid-oui "+apOUIValue+" mode enable";
if(!this.isValidOUI(apOUIValue)) {
alert("Please enter a valid OUI value");
return;
}
var myDoc = WebUtil.execXml (WebUtil.execCommandContextXml + "?" + cmd);
var dataNode = null;
if(myDoc != null)
dataNode = WebUtil.getResult(myDoc);
if(WebUtil.isError(dataNode))
{
alert("Error adding valid OUI : " + WebUtil.isError(dataNode));
}
IDSPolicies.originalValidAPOUIList();
}
this.addValidAPOUIList = function ()
{
this.htmltext="";
this.htmltext+="<input type='textbox'  "+WebUtil.isMaster()+" size='20' name='apOUI'>";
this.htmltext+="<input type='button' class='button' value='Add'  "+WebUtil.isMaster()+" onclick='IDSPolicies.addAddValidAPOUIList()'> <input type='button' class='button'  "+WebUtil.isMaster()+" value='Cancel' onclick='IDSPolicies.originalValidAPOUIList();'>";
var x = document.getElementById('insideValidAPOUIList');
x.innerHTML = this.htmltext;
}
this.deleteValidAPOUIList = function ()
{
var vm;
var ouiValue;
var cmd;
vm = document.getElementsByName('apOUISelection')[0];
if ( vm.value != "" )
{
if(vm.value == null)
{
alert("Enter a valid .");
return;
}
ouiValue = vm.value;
cmd = "wms valid-oui "+ouiValue+" mode disable";
var myDoc = WebUtil.execXml (WebUtil.execCommandContextXml + "?" + cmd);
var dataNode = null;
if(myDoc != null)
dataNode = WebUtil.getResult(myDoc);
if(WebUtil.isError(dataNode))
{
alert("Error deleting AP OUI : " + WebUtil.isError(dataNode));
}
IDSPolicies.originalValidAPOUIList();
}
else alert("Select a AP OUI Value to delete it.");
}
this.originalValidAPOUIList = function ()
{
var myDoc = WebUtil.execXml (WebUtil.execCommandContextXml + "?show wms ap-config");
var dataNode = null;
if (myDoc != null)
dataNode = WebUtil.getResult(myDoc);
if (WebUtil.isError (dataNode))
{
alert("Error accessing the Value Pair: "+WebUtil.isError(dataNode));
return;
}
var tableNode = dataNode.childNodes[4];
var myVAPCount = 0;
var myVAPValue = "";
var htmltextOne = "";
for ( myVAPCount = 1; myVAPCount < tableNode.childNodes.length; myVAPCount++ )
{
myVAPValue = tableNode.childNodes[myVAPCount].firstChild.firstChild.nodeValue;
htmltextOne += "<option value=\'"+myVAPValue+"'>"+myVAPValue+"</option>";
}
this.htmltext="";
this.htmltext+="<select name='apOUISelection'  "+WebUtil.isMaster()+" size='5'>";
this.htmltext+=htmltextOne;
this.htmltext+="</select> ";
this.htmltext+="<div id='insideValidAPOUIList'><input type='button' class='button'  "+WebUtil.isMaster()+" value='Add' onclick='IDSPolicies.addValidAPOUIList()'> <input type='button' class='button'  "+WebUtil.isMaster()+" value='Delete' onclick='IDSPolicies.deleteValidAPOUIList()'>&nbsp;<font color='blue'> (Adding/Deleting to/from the OUI list will immediately update the switch configuration) </font></div>";
var x = document.getElementById('validAPOUIList');
x.innerHTML = this.htmltext;
}
}
IDSPolicies = new IDSPolicies();
}
