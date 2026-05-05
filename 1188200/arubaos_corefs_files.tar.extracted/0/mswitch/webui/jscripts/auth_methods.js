function Dot1xAuth ()
{
var auth = new Object();
var oldAuth = new Object();
var globalCommandsFlag = "FALSE";
var globalCmds = new Array();
var applyCmds = new Array();
var msgFlag = "NULL";
var authModeFlag = true;
var posMsg = "Configuration has been changed successfully";
var negMsg = "Configuration changes NOT successful";
var originalCount = 0;
var originalMacCount = 0;
this.factorydefaultflag=false;
this.isGTC=false;
this.isTerm=false;
this.macOriginalAddress = function()
{
var modeValue = "";
var roleValue = "";
var modeState = "";
var testValue = "";
var macPri = "";
var macName = "";
var macType = "";
var macIPAddr = "";
var macAuthPort = "";
var macStatus = "";
var macInService = "";
var macApplied = "";
var index = -1;
auth.others = new Object();
auth.mac = new Array();
oldAuth.mac = new Array();
var tableNode = null;
this.newDot1xObj=new Object();
var xDoc = WebUtil.execXml (WebUtil.execCommandContextXml+"?show dot1x config");
this.dataNodedot1xconfig = null;
if (xDoc != null)
this.dataNodedot1xconfig = WebUtil.getResult (xDoc);
if (WebUtil.isError (this.dataNodedot1xconfig))
{
var msg="Error getting Dot1x Config";
colour="Red";
this.resultstatus(colour,msg);
return;
}
for( var i=0; i<this.dataNodedot1xconfig.childNodes.length;i++)
{
if(this.dataNodedot1xconfig.childNodes[i].firstChild.nodeValue.search("Authentication Server Timeout")!=-1)
{
var authservertimeoutVar=this.dataNodedot1xconfig.childNodes[i];
var authservertimeoutVal=authservertimeoutVar.firstChild.nodeValue;
var index=authservertimeoutVal.indexOf(':');
var authservertimeout=authservertimeoutVal.substring(index+2);
if(authservertimeout.indexOf('')!=-1)
{
var index=authservertimeout.indexOf(' ');
authservertimeout=authservertimeout.substring(0,index);
}
auth.others.authservertimeout=authservertimeout;
}
else if(this.dataNodedot1xconfig.childNodes[i].firstChild.nodeValue.search("Client Response Timeout")!=-1)
{
var cliresponsetimeoutVar=this.dataNodedot1xconfig.childNodes[i];
var cliresponsetimeoutVal=cliresponsetimeoutVar.firstChild.nodeValue;
var index=cliresponsetimeoutVal.indexOf(':');
var cliresponsetimeout=cliresponsetimeoutVal.substring(index+2);
if(cliresponsetimeout.indexOf('')!=-1)
{
var index=cliresponsetimeout.indexOf(' ');
cliresponsetimeout=cliresponsetimeout.substring(0,index);
}
auth.others.cliresponsetimeout=cliresponsetimeout;
}
else if(this.dataNodedot1xconfig.childNodes[i].firstChild.nodeValue.search("Fail Timeout")!=-1)
{
var failtimeoutVar=this.dataNodedot1xconfig.childNodes[i];
var failtimeoutVal=failtimeoutVar.firstChild.nodeValue;
var index=failtimeoutVal.indexOf(':');
var failtimeout=failtimeoutVal.substring(index+2);
if(failtimeout.indexOf('')!=-1)
{
var index=failtimeout.indexOf(' ');
failtimeout=failtimeout.substring(0,index);
}
auth.others.failtimeout=failtimeout;
}
else if(this.dataNodedot1xconfig.childNodes[i].firstChild.nodeValue.search("Client Retry Count")!=-1)
{
var clientretrycountVar=this.dataNodedot1xconfig.childNodes[i];
var clientretrycountVal=clientretrycountVar.firstChild.nodeValue;
var index=clientretrycountVal.indexOf(':');
var clientretrycount=clientretrycountVal.substring(index+2);
auth.others.clientretrycount=clientretrycount;
}
else if(this.dataNodedot1xconfig.childNodes[i].firstChild.nodeValue.search("Server Retry Count")!=-1)
{
var serverretrycountVar=this.dataNodedot1xconfig.childNodes[i];
var serverretrycountVal=serverretrycountVar.firstChild.nodeValue;
var index=serverretrycountVal.indexOf(':');
var serverretrycount=serverretrycountVal.substring(index+2);
auth.others.serverretrycount=serverretrycount;
}
else if(this.dataNodedot1xconfig.childNodes[i].firstChild.nodeValue.search("Reauthentication Time Interval")!=-1)
{
var reauthtimeintervalVar=this.dataNodedot1xconfig.childNodes[i];
var reauthtimeintervalVal=reauthtimeintervalVar.firstChild.nodeValue;
var index=reauthtimeintervalVal.indexOf(':');
var reauthtimeinterval=reauthtimeintervalVal.substring(index+2);
if (isNaN(reauthtimeinterval))
auth.others.reauthtimeinterval=86400;
else
auth.others.reauthtimeinterval=parseInt(reauthtimeinterval);
}
else if(this.dataNodedot1xconfig.childNodes[i].firstChild.nodeValue.search("Reauthentication:")!=-1)
{
var reauthVar=this.dataNodedot1xconfig.childNodes[i];
var reauthVal=reauthVar.firstChild.nodeValue;
var index=reauthVal.indexOf(':');
var reauth=reauthVal.substring(index+2);
auth.others.reauth=reauth;
}
else if(this.dataNodedot1xconfig.childNodes[i].firstChild.nodeValue.search("Opportunistic")!=-1)
{
var opcacheVar=this.dataNodedot1xconfig.childNodes[i];
var opcacheVal=opcacheVar.firstChild.nodeValue;
var index=opcacheVal.indexOf(':');
var opcache=opcacheVal.substring(index+2);
auth.others.opcache=opcache;
}
else if(this.dataNodedot1xconfig.childNodes[i].firstChild.nodeValue.search("Multicast Key Rotation Time Interval")!=-1)
{
var multicasttimeintervalVar=this.dataNodedot1xconfig.childNodes[i];
var multicasttimeintervalVal=multicasttimeintervalVar.firstChild.nodeValue;
var index=multicasttimeintervalVal.indexOf(':');
var multicasttimeinterval=multicasttimeintervalVal.substring(index+2);
auth.others.multicasttimeinterval=parseInt(multicasttimeinterval);
}
else if(this.dataNodedot1xconfig.childNodes[i].firstChild.nodeValue.search("Multicast Key Rotation")!=-1)
{
var multicastVar=this.dataNodedot1xconfig.childNodes[i];
var multicastVal=multicastVar.firstChild.nodeValue;
var index=multicastVal.indexOf(':');
var multicast=multicastVal.substring(index+2);
auth.others.multicast=multicast;
}
else if(this.dataNodedot1xconfig.childNodes[i].firstChild.nodeValue.search("Unicast Key Rotation Time Interval")!=-1)
{
var unicasttimeintervalVar=this.dataNodedot1xconfig.childNodes[i];
var unicasttimeintervalVal=unicasttimeintervalVar.firstChild.nodeValue;
var index=unicasttimeintervalVal.indexOf(':');
var unicasttimeinterval=unicasttimeintervalVal.substring(index+2);
auth.others.unicasttimeinterval=parseInt(unicasttimeinterval);
}
else if(this.dataNodedot1xconfig.childNodes[i].firstChild.nodeValue.search("Unicast Key Rotation")!=-1)
{
var unicastVar=this.dataNodedot1xconfig.childNodes[i];
var unicastVal=unicastVar.firstChild.nodeValue;
var index=unicastVal.indexOf(':');
var unicast=unicastVal.substring(index+2);
auth.others.unicast=unicast;
}
else if(this.dataNodedot1xconfig.childNodes[i].firstChild.nodeValue.search("Enforce Machine Authentication")!=-1)
{
var mcauthVar=this.dataNodedot1xconfig.childNodes[i];
var mcauthVal=mcauthVar.firstChild.nodeValue;
var index=mcauthVal.indexOf(':');
var mcauth=mcauthVal.substring(index+2);
auth.others.mcauth=mcauth;
}
else if(this.dataNodedot1xconfig.childNodes[i].firstChild.nodeValue.search("Wired Clients")!=-1)
{
var wiredcliVar=this.dataNodedot1xconfig.childNodes[i];
var wiredcliVal=wiredcliVar.firstChild.nodeValue;
var index=wiredcliVal.indexOf(':');
var wiredcli=wiredcliVal.substring(index+2);
auth.others.wiredcli=wiredcli;
}
else if(this.dataNodedot1xconfig.childNodes[i].firstChild.nodeValue.search("Machine Auth Cache Timeout")!=-1)
{
var mcauthtimeoutVar=this.dataNodedot1xconfig.childNodes[i];
var mcauthtimeoutVal=mcauthtimeoutVar.firstChild.nodeValue;
var index=mcauthtimeoutVal.indexOf(':');
var mcauthtimeout=mcauthtimeoutVal.substring(index+2);
var index=mcauthtimeout.indexOf(' Hours' );
mcauthtimeout=mcauthtimeout.substring(0,index);
auth.others.mcauthtimeout=mcauthtimeout;
}
else if(this.dataNodedot1xconfig.childNodes[i].firstChild.nodeValue.search("Machine Auth Default Role")!=-1)
{
var mcauthroleVar=this.dataNodedot1xconfig.childNodes[i];
var mcauthroleVal=mcauthroleVar.firstChild.nodeValue;
var index=mcauthroleVal.indexOf(':');
var mcauthrole=mcauthroleVal.substring(index+2);
auth.others.mcauthrole=mcauthrole;
}
else if(this.dataNodedot1xconfig.childNodes[i].firstChild.nodeValue.search("User Auth Default Role")!=-1)
{
var userauthroleVar=this.dataNodedot1xconfig.childNodes[i];
var userauthroleVal=userauthroleVar.firstChild.nodeValue;
var index=userauthroleVal.indexOf(':');
var userauthrole=userauthroleVal.substring(index+2);
auth.others.userauthrole=userauthrole;
}
else if(this.dataNodedot1xconfig.childNodes[i].firstChild.nodeValue.search("WPA Key Retry Count")!=-1)
{
var wparetrycntVar=this.dataNodedot1xconfig.childNodes[i];
var wparetrycntVal=wparetrycntVar.firstChild.nodeValue;
var index=wparetrycntVal.indexOf(':');
var wparetrycnt=wparetrycntVal.substring(index+2);
auth.others.wparetrycnt=wparetrycnt;
}
else if(this.dataNodedot1xconfig.childNodes[i].firstChild.nodeValue.search("WPA Key Timeout")!=-1)
{
var wpatimeoutVar=this.dataNodedot1xconfig.childNodes[i];
var wpatimeoutVal=wpatimeoutVar.firstChild.nodeValue;
var index=wpatimeoutVal.indexOf(':');
var wpatimeout=wpatimeoutVal.substring(index+2);
auth.others.wpatimeout=wpatimeout;
}
else if(this.dataNodedot1xconfig.childNodes[i].firstChild.nodeValue.search("Key Retry Count")!=-1)
{
var keyretrycntVar=this.dataNodedot1xconfig.childNodes[i];
var keyretrycntVal=keyretrycntVar.firstChild.nodeValue;
var index=keyretrycntVal.indexOf(':');
var keyretrycnt=keyretrycntVal.substring(index+2);
auth.others.keyretrycnt=keyretrycnt;
}
else if(this.dataNodedot1xconfig.childNodes[i].firstChild.nodeValue.search("xSec MTU")!=-1)
{
var keyretrycntVar=this.dataNodedot1xconfig.childNodes[i];
var keyretrycntVal=keyretrycntVar.firstChild.nodeValue;
var index=keyretrycntVal.indexOf(':');
var keyretrycnt=keyretrycntVal.substring(index+2);
auth.others.xsecmtu=keyretrycnt;
}
else if(this.dataNodedot1xconfig.childNodes[i].firstChild.nodeValue.match(new RegExp("Termination: (.*), EAP Protocol:(.*)/(.*)")))
{
auth.others.term=RegExp.$1;
auth.others.eaptype=RegExp.$2;
auth.others.eaptype=auth.others.eaptype.toLowerCase();
auth.others.innereaptype=RegExp.$3;
auth.others.innereaptype=auth.others.innereaptype.toLowerCase();
}
else if(this.dataNodedot1xconfig.childNodes[i].firstChild.nodeValue.match(new RegExp("Token Caching: (.*), Cache Timeout: (.*) hr")))
{
auth.others.tokencache=RegExp.$1;
auth.others.tokencacheperiod=RegExp.$2;
}
}
var myDoc = WebUtil.execXml (WebUtil.execCommandContextXml + "?show aaa dot1x");
var dataNode = null;
if (myDoc != null)
dataNode = WebUtil.getResult(myDoc);
if (WebUtil.isError (dataNode))
{
alert("Error accessing the Value Pair: "+WebUtil.isError(dataNode));
WebUtil.stopWait();
return;
}
testValue = dataNode.childNodes[1].firstChild.nodeValue;
if (testValue.indexOf('Enabled')!=-1)
auth.others.macMode = "enable";
else
auth.others.macMode = "disable";
testValue = dataNode.childNodes[2].firstChild.nodeValue;
index = testValue.indexOf("'");
if ( index != -1 )
{
testValue = testValue.substring(index+1);
index = testValue.indexOf("'");
if ( index != -1 )
roleValue =  testValue.substring(0, index);
}
auth.others.macRole = roleValue;
testValue = dataNode.childNodes[3].firstChild.nodeValue;
index = testValue.indexOf("=");
if ( index != -1 )
{
var	val = testValue.substring(index+2,testValue.length);
}
auth.others.macfailure=val;
for ( n = 0; n < dataNode.childNodes.length; n++ )
{
if ( dataNode.childNodes[n].nodeName == 't')
tableNode = dataNode.childNodes[n];
}
if ( tableNode.childNodes.length <= 1 )
{
auth.mac[0] = new Object();
oldAuth.mac[0] = new Object();
auth.mac[0] = null;
oldAuth.mac[0] = null;
}
for ( n = 1; n < tableNode.childNodes.length; n++ )
{
var macTable = tableNode.childNodes[n];
macPri = macTable.childNodes[0].firstChild.nodeValue;
macName = macTable.childNodes[1].firstChild.nodeValue;
macType = macTable.childNodes[2].firstChild.nodeValue;
macIPAddr = macTable.childNodes[3].firstChild.nodeValue;
macAuthPort = macTable.childNodes[4].firstChild.nodeValue;
macStatus = macTable.childNodes[5].firstChild.nodeValue;
macInService = macTable.childNodes[6].firstChild.nodeValue;
if (macTable.childNodes[7].firstChild)
{
macApplied = macTable.childNodes[7].firstChild.nodeValue;
}
else
{
macApplied = "none";
}
auth.mac[n] = new Object();
auth.mac[n].macPri = macPri;
auth.mac[n].macName = macName;
auth.mac[n].macType = macType;
auth.mac[n].macIPAddr = macIPAddr;
auth.mac[n].macAuthPort = macAuthPort;
auth.mac[n].macStatus = macStatus;
auth.mac[n].macInService = macInService;
auth.mac[n].macApplied = macApplied;
oldAuth.mac[n] = new Object();
oldAuth.mac[n].macPri = macPri;
oldAuth.mac[n].macName = macName;
oldAuth.mac[n].macType = macType;
oldAuth.mac[n].macIPAddr = macIPAddr;
oldAuth.mac[n].macAuthPort = macAuthPort;
oldAuth.mac[n].macStatus = macStatus;
oldAuth.mac[n].macInService = macInService;
oldAuth.mac[n].macApplied = macApplied;
}
}
this.onTermChanged = function()
{
var tm = document.getElementsByName("term")[0];
var mm = document.getElementsByName("Mode")[0];
if (tm.checked)
{
mm.checked=true;
}
else
{
for (var i=0; i<auth.mac.length; i++)
{
if (auth.mac[i]==null)
continue;
if (auth.mac[i].macType.toLowerCase() != "radius")
{
alert("Please remove server " + auth.mac[i].macName + " before disabling termination");
tm.checked=true;
return;
}
}
}
this.isTerm = tm.checked;
this.showTermDetail(tm.checked);
this.cancelAuthServerToMAC();
}
this.isRadiusExist = function() {
var serverList = auth.mac;
var index = 0;
while( index < serverList.length ) {
if( serverList[index] != null )
if( ( serverList[index].macType.toLowerCase().match( "radius" ) != null ) ||
( serverList[index].macType.toLowerCase().match( "ldap" ) != null ) )
return true;
index+=1;
}
return false;
}
this.showTokenCache = function()
{
var gtcIndex=-1;
this.isGTC=false;
vm = document.getElementById("authServerTokenCache");
tm = document.getElementsByName("inner-eap-type");
for (var i=0; i<tm.length; i++)
{
if (tm[i].checked && tm[i].value == "eap-gtc")
{
this.isGTC=true;
break;
}
}
if (this.isGTC )
{
var buf;
buf = "<table border=0 class='datatable' cellspacing=0 cellpadding=0 ><tbody>";
buf += "<tr align='left' ><td width=50% class='labelcell'>Enable Token Caching</td><td><input type=checkbox "+WebUtil.isMaster()+" class='checkbox' name='enable-token-caching' onclick='Dot1xAuth.onEnableCaching(this)' ></td></tr>";
buf += "<tr align='left' ><td class='labelcell'>Token Caching Period (Hrs)</td><td><input type=text "+WebUtil.isMaster()+" name='token-caching-period' ></td></tr>";
buf += "</tbody></table>";
vm.innerHTML = buf;
vm.style.display="inline";
this.checkCheck("enable-token-caching",(auth.others.tokencache == "Enabled"));
this.setTextValue("token-caching-period", auth.others.tokencacheperiod);
this.onEnableCaching();
}
else
{
for (var i=0; i<auth.mac.length; i++)
{
if (auth.mac[i]==null)
continue;
if (auth.mac[i].macType.toLowerCase() == "ldap")
{
alert("Please remove LDAP Server " + auth.mac[i].macName + " before changing inner EAP method");
for (var i=0; i<tm.length; i++)
{
if (tm[i].checked)
{
if (tm[i].value != "eap-gtc")
tm[i].checked=false;
} else {
if (tm[i].value == "eap-gtc")
tm[i].checked=true;
}
}
this.isGTC=true;
return;
}
}
vm.style.display="none";
vm.innerHTML = "";
}
this.cancelAuthServerToMAC();
}
this.onEnableCaching = function(vm)
{
if (vm==null)
vm = document.getElementsByName("enable-token-caching")[0];
var tf = document.getElementsByName("token-caching-period")[0];
WebUtil.enableTextField(tf, vm.checked);
if (vm.checked)
tf.value=auth.others.tokencacheperiod;
else
tf.value="";
}
this.setTextValue = function (ctrlname, val)
{
var cb = document.getElementsByName(ctrlname)[0];
if (cb==null)
return;
cb.value=val;
}
this.checkCheck = function (ctrlname, val)
{
var cb = document.getElementsByName(ctrlname)[0];
if (cb==null)
return;
cb.checked=val;
}
this.checkRadio = function (ctrlname, val)
{
var rl = document.getElementsByName(ctrlname);
if (rl==null)
return;
for (var i=0; i<rl.length; i++)
{
if (rl[i].value==val)
{
rl[i].checked=true;
}
}
}
this.getRadioValue = function (ctrlname)
{
var rl = document.getElementsByName(ctrlname);
if (rl==null)
return null;
for (var i=0; i<rl.length; i++)
{
if (rl[i].checked)
{
return rl[i].value;
}
}
}
this.showTermDetail = function(toShow)
{
var buf;
var vm = document.getElementById("authServerTerm");
if (toShow)
{
buf = "<table class='datatable' cellspacing=0 cellpadding=0><tbody>";
buf += "<tr align='left' ><td width=50% class='labelcell'>EAP Method</td><td><input type=radio "+WebUtil.isMaster()+" class='radiocheckbox' name='eap-type' value='eap-peap' checked>EAP-PEAP</td></tr>";
buf += "<tr align='left' ><td class='labelcell'>Inner EAP Method</td><td><input type=radio "+WebUtil.isMaster()+" class='radiocheckbox' name='inner-eap-type' value='eap-gtc' onclick='Dot1xAuth.showTokenCache()'>EAP-GTC &nbsp;&nbsp;<input type=radio "+WebUtil.isMaster()+" class='radiocheckbox' name='inner-eap-type' value='eap-mschapv2' onclick='Dot1xAuth.showTokenCache()'>EAP-MSCHAPV2</td></tr>";
buf += "<tr><td colspan=2><div id='authServerTokenCache'></div></td></tr>";
buf += "</tbody></table>";
vm.style.display="block";
vm.innerHTML = buf;
this.checkRadio("eap-type", auth.others.eaptype.toLowerCase());
this.checkRadio("inner-eap-type", auth.others.innereaptype.toLowerCase());
this.showTokenCache();
} else {
vm.style.display="none";
vm.innerHTML = "";
}
}
this.dot1xConfig = function()
{
this.factorydefaultflag=false;
this.htmltext="<table border=0 class='datatable' cellspacing=0><tbody>";
if(auth.others.macMode=="enable")
this.htmltext+="<tr align='left' > <td width=50% class='labelcell'>  Enable Authentication </td> <td>  <input type = checkbox  "+WebUtil.isMaster()+" class='radiocheckbox' name='Mode' value='en' checked> </td></tr>" ;
else
this.htmltext+="<tr align='left'> <td class='labelcell'>  Enable Authentication </td> <td>  <input type = checkbox class='radiocheckbox'  "+WebUtil.isMaster()+" name='Mode' value='en'> </td></tr>" ;
var checkval="";
if(auth.others.term=='Enabled')
{
checkval="CHECKED";
}
this.htmltext+="<tr align='left'> <td class='labelcell'>  Enable Termination </td> <td> <input type = 'checkbox' class='radiocheckbox'  "+WebUtil.isMaster()+" name='term' value='en' " + checkval + " onclick='Dot1xAuth.onTermChanged()' > </td></tr>" ;
this.htmltext+="<tr align='left'><td colspan=2><div id='authServerTerm' ></div></td></tr>" ;
if(auth.others.reauth=='Enabled')
{
this.htmltext+="<tr align='left'> <td class='labelcell'>  Enable Reauthentication </td> <td> <input type = 'checkbox' class='radiocheckbox'  "+WebUtil.isMaster()+" name='Reauth' value='en' checked> </td></tr>" ;
}
else
this.htmltext+="<tr align='left'> <td class='labelcell'>  Enable Reauthentication </td> <td> <input type = 'checkbox' class='radiocheckbox' name='Reauth'  "+WebUtil.isMaster()+" value='en' > </td></tr>" ;
if(auth.others.opcache=='Enabled')
{
this.htmltext+="<tr align='left'> <td class='labelcell'>  Enable Opportunistic Key Caching (WPA2) </td> <td> <input type = 'checkbox' class='radiocheckbox'  "+WebUtil.isMaster()+" name='OpCache' value='en' checked> </td></tr>" ;
}
else
this.htmltext+="<tr align='left'> <td class='labelcell'>  Enable Opportunistic Key Caching (WPA2) </td> <td> <input type = 'checkbox' class='radiocheckbox' name='OpCache'  "+WebUtil.isMaster()+" value='en' > </td></tr>" ;
if(auth.others.mcauth=="Enabled")
this.htmltext+="<tr align='left' > <td class='labelcell'>  Enforce Machine Authentication </td> <td>  <input type = checkbox  "+WebUtil.isMaster()+" class='radiocheckbox' name='mcauth' value='en' checked> </td></tr>" ;
else
this.htmltext+="<tr align='left'> <td class='labelcell'>  Enforce Machine Authentication </td> <td>  <input type = checkbox class='radiocheckbox'  "+WebUtil.isMaster()+" name='mcauth' value='en'> </td></tr>" ;
if(WebUtil.isLicenseKeyInstalled(WebUtil.WIRED_1X))
{
if(auth.others.wiredcli=="Enabled")
this.htmltext+="<tr align='left' > <td class='labelcell'>  Enable Wired Clients </td> <td>  <input type = checkbox  "+WebUtil.isMaster()+" class='radiocheckbox' name='wiredcli' value='en' checked> </td></tr>" ;
else
this.htmltext+="<tr align='left'> <td class='labelcell'>  Enable Wired Clients </td> <td>  <input type = checkbox class='radiocheckbox'  "+WebUtil.isMaster()+" name='wiredcli' value='en'> </td></tr>" ;
}
var remove='';
if (!(WebUtil.isLicenseKeyInstalled(WebUtil.WLAN_SGW)))
{
remove="style='display:none'";
}
var remove2='';
if (!(WebUtil.isLicenseKeyInstalled(WebUtil.WLAN_IDS)))
{
remove2=" style='display:none' ";
}
this.htmltext+="<tr align='left' "+remove+"><td class='labelcell'>Machine Authentication Default Role </td><td><SELECT name='mcauthrole'";
if(!WebUtil.isLicenseKeyInstalled(WebUtil.WLAN_SGW))
this.htmltext+=" disabled ";
this.htmltext+=">";
for ( n = 1; n < this.tableNode1.childNodes.length; n++)
{
var myRoleValue = this.tableNode1.childNodes[n].childNodes[0].firstChild.nodeValue;
if ( myRoleValue == auth.others.mcauthrole )
{
this.htmltext+="<option value='"+myRoleValue+"' selected>"+myRoleValue+"</option>";
}
else
this.htmltext+="<option value='"+myRoleValue+"'>"+myRoleValue+"</option>";
}
this.htmltext+="</SELECT></td></tr>";
this.htmltext+="<tr align='left' "+remove+"><td class='labelcell'>User Authentication Default Role </td><td><SELECT name='userauthrole'";
if(!WebUtil.isLicenseKeyInstalled(WebUtil.WLAN_SGW))
this.htmltext+=" disabled ";
this.htmltext+=">";
for ( n = 1; n < this.tableNode1.childNodes.length; n++)
{
var myRoleValue = this.tableNode1.childNodes[n].childNodes[0].firstChild.nodeValue;
if ( myRoleValue == auth.others.userauthrole )
{
this.htmltext+="<option value='"+myRoleValue+"' selected>"+myRoleValue+"</option>";
}
else
this.htmltext+="<option value='"+myRoleValue+"'>"+myRoleValue+"</option>";
}
this.htmltext+="</SELECT>";
this.htmltext+="<tr align='left'" + remove2 +"><td class='labelcell'>Authentication Failure Threshold for Station Blacklisting </td><td> <input type='text' name='failure' value=" + auth.others.macfailure + " size='5'> (0 disables blacklisting) </td></tr>";
this.htmltext+="</td></tr></table>";
this.htmltext+="<DIV class='containerheader'><H3 align='left'>Advanced Configuration</H3><A style={right=30px} href='javascript:void(Dot1xAuth.toggleAdvanced())'><div id=titlelink>Show</div></A></DIV>";
this.htmltext+="<div id='advsection' style='display:none'><table>";
this.htmltext+="<tr align='left'> <td class='labelcell'> Authentication Server Timeout(secs) </td> <td>  <input type=text name='AuthServertimeout' size='4'  "+WebUtil.isMaster()+" value=" + auth.others.authservertimeout + " ></td></tr>" ;
this.htmltext+="<tr align='left'> <td class='labelcell'>  Client Response Timeout(secs) </td> <td><input type=text  "+WebUtil.isMaster()+" name='CliResponsetimeout' size='4' value="+ auth.others.cliresponsetimeout + "> </td></tr>" ;
this.htmltext+="<tr align='left'> <td class='labelcell'>  Authentication Failure Timeout(secs) </td> <td>  <input type=text  "+WebUtil.isMaster()+" name='Failtimeout' size='4' value=" + auth.others.failtimeout + "></td></tr>" ;
this.htmltext+="<tr align='left'> <td class='labelcell'> Client Retry Count </td> <td>  <input type=text name='CliRetrycount' size='4'  "+WebUtil.isMaster()+" value=" + auth.others.clientretrycount + ">  </td></tr>" ;
this.htmltext+="<tr align='left'> <td class='labelcell'>  Server Retry Count  </td> <td>  <input type=text name='SerRetrycount' size='4' value=" + auth.others.serverretrycount + " "+WebUtil.isMaster()+" >  </td></tr>" ;
this.htmltext+="<tr align='left'> <td class='labelcell'>  Key Retry Count  </td> <td>  <input type=text name='keyretrycnt' size='4' value=" + auth.others.keyretrycnt + " "+WebUtil.isMaster()+" >  </td></tr>" ;
this.htmltext+="<tr align='left'> <td class='labelcell'>  Reauthentication Time Interval(secs)  </td> <td>  <input type=text name='Reauthtimeinterval' size='4'  "+WebUtil.isMaster()+" value=" + auth.others.reauthtimeinterval +" ></td></tr>" ;
if(auth.others.multicast=='Enabled')
this.htmltext+="<tr align='left'> <td class='labelcell'>  Enable Multicast Key Rotation</td> <td>  <input type = checkbox class='radiocheckbox' name='Multicast'  "+WebUtil.isMaster()+" value='en' checked> </td></tr>" ;
else
this.htmltext+="<tr align='left'> <td class='labelcell'>  Enable Multicast Key Rotation</td> <td>  <input type = checkbox class='radiocheckbox' name='Multicast'  "+WebUtil.isMaster()+" value='en'> </td></tr>" ;
this.htmltext+="<tr align='left'> <td class='labelcell'>  Multicast Key Rotation Time Interval(secs)  </td> <td>  <input type=text name='Multicastimeinterval' size='4'  "+WebUtil.isMaster()+" value=" + auth.others.multicasttimeinterval +" ></td></tr>" ;
if(auth.others.unicast=='Enabled')
this.htmltext+="<tr align='left'> <td class='labelcell'>  Enable Unicast Key Rotation  </td> <td> <input type = checkbox class='radiocheckbox' name='Unicast'  "+WebUtil.isMaster()+" value='en' checked></td></tr>" ;
else
this.htmltext+="<tr align='left'> <td class='labelcell'>  Enable Unicast Key Rotation  </td> <td> <input type = checkbox class='radiocheckbox' name='Unicast'  "+WebUtil.isMaster()+" value='en' ></td></tr>" ;
this.htmltext+="<tr align='left'> <td class='labelcell'>  Unicast Key Rotation Time Interval(secs)  </td> <td>  <input type=text name='Unicastimeinterval' size='4'  "+WebUtil.isMaster()+" value="+ auth.others.unicasttimeinterval +" ></td></tr>" ;
this.htmltext+="<tr align='left'> <td class='labelcell'> <b> Reset 802.1x Parameters to Factory Defaults </b> </td> <td>  <input type = 'checkbox'  "+WebUtil.isMaster()+" class='radiocheckbox' name='companydefault' value='10' onClick='Dot1xAuth.check()'> </td></tr>";
this.htmltext+="<tr align='left'><td class='labelcell'>Machine Authentication Cache Timeout(Hours) </td><td> <input type='text' name='mcauthtimeout' value=" + auth.others.mcauthtimeout + " size='5'> </td></tr>";
this.htmltext+="<tr align='left'><td class='labelcell'>WPA Key Retry Count </td><td> <input type='text' name='wparetrycnt' value=" + auth.others.wparetrycnt + " size='5'> </td></tr>";
this.htmltext+="<tr align='left'><td class='labelcell'>WPA Key Timeout (secs) </td><td> <input type='text' name='wpatimeout' value=" + auth.others.wpatimeout + " size='5'> </td></tr>";
var remove = "";
if (!WebUtil.isLicenseKeyInstalled(WebUtil.WLAN_XSEC))
{
remove = " style='display:none' ";
}
this.htmltext+="<tr align='left'" + remove +"><td class='labelcell'>xSec MTU</td><td> <input type='text' name='xsecmtu' value=" + auth.others.xsecmtu + " size='5'> </td></tr>";
this.htmltext+="</tbody></table></div>";
var x=document.getElementById ('authServerDot1x');
x.innerHTML=this.htmltext;
this.onTermChanged();
}
this.toggleAdvanced = function()
{
elt=document.getElementById('advsection');
selt=document.getElementById('titlelink');
if(elt.style.display=='block') {
elt.style.display='none';
selt.innerHTML='Show';
}
else {
elt.style.display='block';
selt.innerHTML='Hide';
}
}
this.authServerTable = function()
{
ArciNavList.setActive('AuthServers');
this.htmltext = "";
this.htmltext+="<tr><table class='datatable'><tbody>";
this.htmltext+="<tr align=\"center\"><td colspan=\"6\"><div class='containerheader' align='left'><h3>Authentication Servers</h3></div>";
this.htmltext+="<tr><th>Name</th><th>Type</th><th>IP Address</th><th>Authentication Port</th><th>Status</th><th>Actions</th></tr>";
for (var  n = 1; n < auth.mac.length; n++ )
{
if ( auth.mac[n] == null )
continue;
this.htmltext+="<tr><td>"+auth.mac[n].macName+"</td><td>"+auth.mac[n].macType+"</td><td>"+auth.mac[n].macIPAddr+"</td><td>"+auth.mac[n].macAuthPort+"</td><td>"+auth.mac[n].macStatus+"</td>";
this.htmltext+="<td><input type=\"button\" "+WebUtil.isMaster()+" name=\"delete\" value=\"Delete\" class=\"button\" onclick=\"Dot1xAuth.deleteMac('"+n+"')\" align=\"left\">&nbsp;<input type=\"button\"  class='button' value='&#9650' "+WebUtil.isMaster()+" OnClick=\"javascript:void(Dot1xAuth.moveMac('"+n+"', 'UP'))\">&nbsp;<input type='button' class='button' "+WebUtil.isMaster()+" value='&#9660' OnClick=\"javascript:void(Dot1xAuth.moveMac('"+n+"', 'DOWN'))\"></td></tr>";
}
this.htmltext+="<br><br><tr align=\"right\"><td colspan=\"3\" align=\"left\"><div id='authServerFromList'><input type=\"button\" name=\"add\" value=\"Add\" class=\"button\" "+WebUtil.isMaster()+" onclick=\"Dot1xAuth.addAuthServerFromList()\" align=\"left\">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div></td><td colspan=\"3\" align=\"right\"></td></tr>";
this.htmltext+="</tbody></table><tr>";
var x=document.getElementById ('authServerTable');
x.innerHTML=this.htmltext;
}
this.check=function()
{
var companydefault=document.getElementsByName('companydefault')[0];
if (companydefault.checked==true)
{
this.factorydefaultflag=true;
(document.getElementsByName('Mode')[0]).disabled=true;
(document.getElementsByName('AuthServertimeout')[0]).disabled=true;
(document.getElementsByName('CliResponsetimeout')[0]).disabled=true;
(document.getElementsByName('Failtimeout')[0]).disabled=true;
(document.getElementsByName('CliRetrycount')[0]).disabled=true;
(document.getElementsByName('SerRetrycount')[0]).disabled=true;
(document.getElementsByName('term')[0]).disabled=true;
(document.getElementsByName('Reauth')[0]).disabled=true;
(document.getElementsByName('Reauthtimeinterval')[0]).disabled=true;
(document.getElementsByName('OpCache')[0]).disabled=true;
(document.getElementsByName('Multicast')[0]).disabled=true;
(document.getElementsByName('Multicastimeinterval')[0]).disabled=true;
(document.getElementsByName('Unicast')[0]).disabled=true;
(document.getElementsByName('Unicastimeinterval')[0]).disabled=true;
(document.getElementsByName('wparetrycnt')[0]).disabled=true;
(document.getElementsByName('wpatimeout')[0]).disabled=true;
(document.getElementsByName('wiredcli')[0]).disabled=true;
(document.getElementsByName('keyretrycnt')[0]).disabled=true;
(document.getElementsByName('mcauth')[0]).disabled=true;
(document.getElementsByName('mcauthtimeout')[0]).disabled=true;
(document.getElementsByName('mcauthrole')[0]).disabled=true;
(document.getElementsByName('userauthrole')[0]).disabled=true;
}
else
{
this.factorydefaultflag=false;
(document.getElementsByName('Mode')[0]).disabled=false;
(document.getElementsByName('AuthServertimeout')[0]).disabled=false;
(document.getElementsByName('CliResponsetimeout')[0]).disabled=false;
(document.getElementsByName('Failtimeout')[0]).disabled=false;
(document.getElementsByName('CliRetrycount')[0]).disabled=false;
(document.getElementsByName('SerRetrycount')[0]).disabled=false;
(document.getElementsByName('term')[0]).disabled=false;
(document.getElementsByName('Reauth')[0]).disabled=false;
(document.getElementsByName('Reauthtimeinterval')[0]).disabled=false;
(document.getElementsByName('OpCache')[0]).disabled=false;
(document.getElementsByName('Multicast')[0]).disabled=false;
(document.getElementsByName('Multicastimeinterval')[0]).disabled=false;
(document.getElementsByName('Unicast')[0]).disabled=false;
(document.getElementsByName('Unicastimeinterval')[0]).disabled=false;
(document.getElementsByName('wparetrycnt')[0]).disabled=false;
(document.getElementsByName('wpatimeout')[0]).disabled=false;
(document.getElementsByName('wiredcli')[0]).disabled=false;
(document.getElementsByName('keyretrycnt')[0]).disabled=false;
(document.getElementsByName('mcauth')[0]).disabled=false;
(document.getElementsByName('mcauthtimeout')[0]).disabled=false;
(document.getElementsByName('mcauthrole')[0]).disabled=false;
(document.getElementsByName('userauthrole')[0]).disabled=false;
}
}
this.macAddress = function()
{
ArciNavList.setActive('AuthMethods');
var modeValue = "";
var roleValue = "";
var modeState = "";
var testValue = "";
var macPri = "";
var macName = "";
var macType = "";
var macIPAddr = "";
var macAuthPort = "";
var macStatus = "";
var macInService = "";
var macApplied = "";
var index = -1;
var tableNode = null;
var q = new JsxwQuery();
var mode = q.getValue("mode");
if(mode && "CP" == mode) {
CpAuth.macAddress();
return;
}
if ( originalMacCount == 0 )
{
this.macOriginalAddress();
originalMacCount++;
}
var myDoc1 = WebUtil.execXml (WebUtil.execCommandContextXml + "?show rights");
var dataNode1 = null;
if (myDoc1 != null)
dataNode1 = WebUtil.getResult(myDoc1);
if (WebUtil.isError (dataNode1))
{
alert("Error accessing the Value Pair: "+WebUtil.isError(dataNode));
WebUtil.stopWait();
return;
}
this.tableNode1 = dataNode1.childNodes[0];
this.htmltext="<div id='status'> </div>";
this.htmltext+="<h2 class='sectiontitle' align='left'><em> Security > Authentication Methods ></em> 802.1x Authentication</h2>";
this.htmltext+=MacAuth.getHeaderHTML("ONEX");
this.htmltext+="<div id='tabcontentscontainer'>";
this.htmltext+="<div class='genericcontainer'>";
this.htmltext+="<table class='datatable' cellspacing=0 cellpadding=0 ><tbody>" ;
if ( auth.others.macMode == "enable" )
modeState = "checked";
this.htmltext+="<tr><td><div><table class='datatable'><tbody>" ;
var remove='';
if(!WebUtil.isLicenseKeyInstalled(WebUtil.WLAN_SGW))
{
remove="style='display:none'";
}
this.htmltext+="<tr align='left' "+remove+"><td width=50% class='labelcell'>Default Role </td><td><SELECT name='macRoleName'";
if(!WebUtil.isLicenseKeyInstalled(WebUtil.WLAN_SGW))
this.htmltext+=" disabled ";
this.htmltext+=">";
for ( n = 1; n < this.tableNode1.childNodes.length; n++)
{
var myRoleValue = this.tableNode1.childNodes[n].childNodes[0].firstChild.nodeValue;
if ( myRoleValue == auth.others.macRole )
{
this.htmltext+="<option value='"+myRoleValue+"' selected>"+myRoleValue+"</option>";
}
else
this.htmltext+="<option value='"+myRoleValue+"'>"+myRoleValue+"</option>";
}
this.htmltext+="</SELECT></td></tr>";
this.htmltext+="</tbody></table></div></td></tr>";
this.htmltext+="<tr><td><div id='authServerDot1x'></div></td></tr>";
this.htmltext+="<tr><td><div id='authServerTable'></div></td></tr>";
this.htmltext+="</tbody>";
this.htmltext+="</table>";
this.htmltext+=WebUtil.showApplyCommandBar("","Dot1xAuth.toggleCommands(this)", "Dot1xAuth.applyMACAddress()", WebUtil.isMaster());
this.htmltext+="</div>";
this.htmltext+="</div>";
var vm = WebUtil.show ('displayArea', true);
vm.innerHTML=this.htmltext;
Dot1xAuth.dot1xConfig();
Dot1xAuth.authServerTable();
Dot1xAuth.cmdStatus();
WebUtil.stopWait();
}
this.addAuthServerFromList = function()
{
var authServer = "";
var serverType = "";
var ipAddr = "";
var displayCombo = "";
var authServerFlag = false;
this.htmltext = "";
this.htmltext += "<br><table>";
this.htmltext+="<tr><td colspan='2'><div class='containerheader' align='left'><h3>Choose an Authentication Server</h3></div></td></tr>";
this.htmltext += "<tr><td><SELECT name=\"authServerName\">";
var myDoc = WebUtil.execXml (WebUtil.execCommandContextXml + "?show aaa auth-server");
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
for ( n = 1; n < tableNode.childNodes.length; n++)
{
authServer = tableNode.childNodes[n].childNodes[1].firstChild.nodeValue;
for ( m = 1; m < auth.mac.length; m++ )
{
if(auth.mac[m]==null) continue;
if ( auth.mac[m].macName == authServer )
{
authServerFlag = true;
break;
}
}
if ( authServerFlag == true )
{
authServerFlag = false;
continue;
}
serverType = tableNode.childNodes[n].childNodes[2].firstChild.nodeValue;
ipAddr = tableNode.childNodes[n].childNodes[3].firstChild.nodeValue;
if (!this.isTerm || !this.isGTC)
if(serverType.indexOf('Ldap')!=-1) continue;
if (!this.isTerm)
if(serverType.indexOf('Local')!=-1) continue;
displayCombo = authServer+"(Server Type:"+serverType+", IP Address:"+ipAddr+")";
this.htmltext += "<option value='"+authServer+"'>"+displayCombo+"</option>";
}
this.htmltext += "</SELECT></td><td>&nbsp;&nbsp;<input type=\"button\" name=\"add\" value=\"Add\" class=\"button\" "+WebUtil.isMaster()+" onclick=\"Dot1xAuth.addAuthServerToMAC()\" align=\"left\">&nbsp;<input type=\"button\" name=\"cancel\" value=\"Cancel\" class=\"button\" onclick=\"Dot1xAuth.cancelAuthServerToMAC()\" align=\"left\"></td></tr></table>";
var x=document.getElementById ('authServerFromList');
x.innerHTML=this.htmltext;
}
this.cancelAuthServerToMAC = function()
{
var x=document.getElementById ('authServerFromList');
if (x!=null)
{
this.htmltext="<table><tr><td colspan=\"6\"><input type=\"button\" name=\"add\" value=\"Add\" "+WebUtil.isMaster()+" class=\"button\" onclick=\"Dot1xAuth.addAuthServerFromList()\" align=\"left\">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</td></tr></table>";
x.innerHTML=this.htmltext;
}
}
this.addAuthServerToMAC = function()
{
var vm;
var authServer;
var authServerName;
var authServerNameFlag = false;
var aCmd = "";
vm = document.getElementsByName('authServerName')[0];
if(vm.value == null)
{
alert("Enter a valid .");
return;
}
authServerName = vm.value;
for ( n = 1; n < auth.mac.length; n++ )
{
if ( auth.mac[n] == null )
continue;
if ( auth.mac[n].macName == authServerName )
{
authServerNameFlag = true;
break;
}
}
if ( authServerNameFlag == true )
{
alert("This authentication Server is part of MAC Authentication.");
return;
}
var myDoc = WebUtil.execXml (WebUtil.execCommandContextXml + "?show aaa auth-server");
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
var m = 0;
for ( m = 1; m < tableNode.childNodes.length; m++)
{
if ( authServerName == tableNode.childNodes[m].childNodes[1].firstChild.nodeValue )
{
break;
}
}
n = auth.mac.length;
auth.mac[n] = new Object();
auth.mac[n].macPri = tableNode.childNodes[m].childNodes[0].firstChild.nodeValue;
auth.mac[n].macName = tableNode.childNodes[m].childNodes[1].firstChild.nodeValue;
auth.mac[n].macType = tableNode.childNodes[m].childNodes[2].firstChild.nodeValue;
auth.mac[n].macIPAddr = tableNode.childNodes[m].childNodes[3].firstChild.nodeValue;
auth.mac[n].macAuthPort = tableNode.childNodes[m].childNodes[4].firstChild.nodeValue;
auth.mac[n].macStatus = tableNode.childNodes[m].childNodes[5].firstChild.nodeValue;
auth.mac[n].macInService = tableNode.childNodes[m].childNodes[6].firstChild.nodeValue;
if (tableNode.childNodes[m].childNodes[7].firstChild)
{
auth.mac[n].macApplied = tableNode.childNodes[m].childNodes[7].firstChild.nodeValue;
}
else
{
auth.mac[n].macApplied = "none";
}
Dot1xAuth.authServerTable();
}
this.moveMac = function (count, upDown)
{
var aCmd = "";
var tempObj = new Object;
var myTemp = 0;
var nullCount = 0;
var myCount = count.valueOf();
tempObj = auth.mac[myCount];
if ( upDown == "UP" )
{
while ( (myCount - ++nullCount) > 0 )
{
if ( auth.mac[myCount - nullCount] == null )
continue;
else
break;
}
if ( myCount - nullCount > 0 )
{
myTemp = myCount - nullCount;
auth.mac[myCount] = auth.mac[myTemp];
}
else
{
alert("This already has the highest Priority.");
return;
}
}
else if ( upDown == "DOWN" )
{
while ( (parseInt(myCount) + ++nullCount) < auth.mac.length )
{
if ( auth.mac[parseInt(myCount) + nullCount] == null )
continue;
else
break;
}
if ( parseInt(myCount) + nullCount < auth.mac.length )
{
myTemp = parseInt(myCount) + nullCount;
auth.mac[myCount] = auth.mac[myTemp];
}
else
{
alert("This already has the lowest Priority.");
return;
}
}
auth.mac[myTemp] = tempObj;
tempObj = null;
Dot1xAuth.authServerTable();
}
this.validate_timeout = function (num,min,max)
{
flag = "FALSE";
if((num > min-1) && (num < max+1))
{
flag = "TRUE";
}
return flag;
}
this.resultstatus=function(colour,msg)
{
this.htmltext="<font color = " + colour + " size ='2' > " + msg ;
var vm=document.getElementById ('result');
vm.innerHTML=this.htmltext;
}
this.applyMACAddress = function ()
{
var vm;
var macMode = "";
var macModeSt = "";
var macRoleName = "";
var myMacRoleNameFlag = false;
var aCmds = new Array();
globalCmds.length=0;
this.commandlistdot1x=new Array();
var count =0;
if ( this.factorydefaultflag == false )
{
var colour="blue";
msg="";
this.resultstatus(colour,msg);
var modeyes=document.getElementsByName('Mode')[0];
if (modeyes.checked ==true)
this.newDot1xObj.mode="enable";
else
this.newDot1xObj.mode="disable";
this.newDot1xObj.authservertimeout=(document.getElementsByName('AuthServertimeout')[0]).value;
this.newDot1xObj.cliresponsetimeout=(document.getElementsByName('CliResponsetimeout')[0]).value;
this.newDot1xObj.failtimeout=(document.getElementsByName('Failtimeout')[0]).value;
this.newDot1xObj.clientretrycount=(document.getElementsByName('CliRetrycount')[0]).value;
this.newDot1xObj.serverretrycount=(document.getElementsByName('SerRetrycount')[0]).value;
this.newDot1xObj.wparetrycnt=(document.getElementsByName('wparetrycnt')[0]).value;
this.newDot1xObj.wpatimeout=(document.getElementsByName('wpatimeout')[0]).value;
this.newDot1xObj.keyretrycnt=(document.getElementsByName('keyretrycnt')[0]).value;
this.newDot1xObj.xsecmtu=(document.getElementsByName('xsecmtu')[0]).value;
if( (!this.newDot1xObj.xsecmtu) || (!isFinite(parseInt(this.newDot1xObj.xsecmtu))) ||
1024 > parseInt(this.newDot1xObj.xsecmtu) || 1500 < parseInt(this.newDot1xObj.xsecmtu)) {
alert("Invalid value for xSec MTU. Value should be between 1024 - 1500");
return;
}
var term=document.getElementsByName('term')[0];
if(term.checked==true)
this.newDot1xObj.term="Enabled";
else
this.newDot1xObj.term="Disabled";
var reauth=document.getElementsByName('Reauth')[0];
if(reauth.checked==true)
this.newDot1xObj.reauth="Enabled";
else
this.newDot1xObj.reauth="Disabled";
var opcache=document.getElementsByName('OpCache')[0];
if(opcache.checked==true)
this.newDot1xObj.opcache="Enabled";
else
this.newDot1xObj.opcache="Disabled";
this.newDot1xObj.eaptype = this.getRadioValue('eap-type');
this.newDot1xObj.innereaptype = this.getRadioValue('inner-eap-type');
this.newDot1xObj.tokencache=auth.others.tokencache;
var vm=document.getElementsByName('enable-token-caching')[0];
if (vm!=null)
this.newDot1xObj.tokencache=(vm.checked)?"Enabled":"Disabled";
this.newDot1xObj.tokencacheperiod=auth.others.tokencacheperiod;
var vm=document.getElementsByName('token-caching-period')[0];
if (vm!=null)
this.newDot1xObj.tokencacheperiod=vm.value;
this.newDot1xObj.reauthtimeinterval=(document.getElementsByName('Reauthtimeinterval')[0]).value;
var multicast=document.getElementsByName('Multicast')[0];
if(multicast.checked==true)
this.newDot1xObj.multicast="Enabled";
else
this.newDot1xObj.multicast="Disabled";
this.newDot1xObj.multicasttimeinterval=(document.getElementsByName('Multicastimeinterval')[0]).value;
var unicast=document.getElementsByName('Unicast')[0];
if(unicast.checked==true)
this.newDot1xObj.unicast="Enabled";
else
this.newDot1xObj.unicast="Disabled";
this.newDot1xObj.unicasttimeinterval=(document.getElementsByName('Unicastimeinterval')[0]).value;
var flag=this.validate_timeout(this.newDot1xObj.authservertimeout,1,65535);
if (flag!="TRUE")
{
var msg="Enter the correct value of authserver time out";
colour="Red";
this.resultstatus(colour,msg);
return;
}
var flag=this.validate_timeout(this.newDot1xObj.cliresponsetimeout,1,65535);
if(flag!="TRUE")
{
var msg="Enter the correct value of Client Response time out";
colour="Red";
this.resultstatus(colour,msg);
return;
}
var flag=this.validate_timeout(this.newDot1xObj.failtimeout,1,65535);
if (flag!="TRUE")
{
var msg="Enter the correct value of fail time out";
colour="Red";
this.resultstatus(colour,msg);
return;
}
var flag=this.validate_timeout(this.newDot1xObj.clientretrycount,1,10);
if (flag!="TRUE")
{
var msg="Enter the correct value of Client Retry Count";
colour="Red";
this.resultstatus(colour,msg);
return;
}
var flag=this.validate_timeout(this.newDot1xObj.serverretrycount,1,3);
if(flag!="TRUE")
{
var msg="Enter the correct value of server Retry Count";
colour="Red";
this.resultstatus(colour,msg);
return;
}
var flag=this.validate_timeout(this.newDot1xObj.wparetrycnt,1,5);
if(flag!="TRUE")
{
var msg="Enter the correct value of WPA Key Retry Count";
colour="Red";
this.resultstatus(colour,msg);
return;
}
var flag=this.validate_timeout(this.newDot1xObj.wpatimeout,1,5);
if(flag!="TRUE")
{
var msg="Enter the correct value of WPA Key Timeout";
colour="Red";
this.resultstatus(colour,msg);
return;
}
var flag=this.validate_timeout(this.newDot1xObj.keyretrycnt,1,3);
if(flag!="TRUE")
{
var msg="Enter the correct value of Key Retry Count";
colour="Red";
this.resultstatus(colour,msg);
return;
}
var flag=this.validate_timeout(this.newDot1xObj.reauthtimeinterval,60,214783647);
if(flag	!="TRUE")
{
var msg="Enter the correct Reauth time interval";
colour="Red";
this.resultstatus(colour,msg);
return;
}
var flag=this.validate_timeout(this.newDot1xObj.multicasttimeinterval,60,214783647);
if(flag!="TRUE")
{
var msg="Enter the correct value for multicasttime interval";
colour="Red";
this.resultstatus(colour,msg);
return;
}
var flag=this.validate_timeout(this.newDot1xObj.unicasttimeinterval,5,4294967295);
if(flag!="TRUE")
{
var msg="Enter the correct value for unicast time interval";
colour="Red";
this.resultstatus(colour,msg);
return;
}
if (this.newDot1xObj.tokencache=="Enabled")
{
var flag=this.validate_timeout(this.newDot1xObj.tokencacheperiod,1,2147483647);
if(flag!="TRUE")
{
var msg="Enter the correct value for token cache timeout(1 - 2147483647)";
colour="Red";
this.resultstatus(colour,msg);
return;
}
}
if (this.newDot1xObj.mode != auth.others.macMode)
{
if (auth.others.macMode=="enable")
{
this.commandlistdot1x[count++]="aaa dot1x mode disable";
}
else
{
this.commandlistdot1x[count++]="aaa dot1x mode enable";
}
}
if(this.newDot1xObj.authservertimeout !=auth.others.authservertimeout)
this.commandlistdot1x[count++]="dot1x server server-timeout " + this.newDot1xObj.authservertimeout;
if(this.newDot1xObj.cliresponsetimeout !=auth.others.cliresponsetimeout)
this.commandlistdot1x[count++]="dot1x timeout idrequest-period " + this.newDot1xObj.cliresponsetimeout;
if(this.newDot1xObj.failtimeout !=auth.others.failtimeout)
this.commandlistdot1x[count++]="dot1x timeout quiet-period " + this.newDot1xObj.failtimeout;
if(this.newDot1xObj.clientretrycount !=auth.others.clientretrycount)
this.commandlistdot1x[count++]="dot1x max-req " + this.newDot1xObj.clientretrycount;
if(this.newDot1xObj.serverretrycount !=auth.others.serverretrycount)
this.commandlistdot1x[count++]="dot1x server server-retry " + this.newDot1xObj.serverretrycount;
if(this.newDot1xObj.keyretrycnt !=auth.others.keyretrycnt)
this.commandlistdot1x[count++]="dot1x key-retries " + this.newDot1xObj.keyretrycnt;
if(this.newDot1xObj.wparetrycnt !=auth.others.wparetrycnt)
this.commandlistdot1x[count++]="dot1x wpa-key-retries " + this.newDot1xObj.wparetrycnt;
if(this.newDot1xObj.wpatimeout !=auth.others.wpatimeout)
this.commandlistdot1x[count++]="dot1x timeout wpa-key-timeout " + this.newDot1xObj.wpatimeout;
if("" != this.newDot1xObj.xsecmtu && this.newDot1xObj.xsecmtu !=auth.others.xsecmtu)
this.commandlistdot1x[count++]="dot1x xSec-MTU " + this.newDot1xObj.xsecmtu;
else if("" == this.newDot1xObj.xsecmtu && this.newDot1xObj.xsecmtu !=auth.others.xsecmtu)
this.commandlistdot1x[count++]="no dot1x xSec-MTU";
if (this.newDot1xObj.term != auth.others.term)
{
if (auth.others.term=="Enabled")
{
this.commandlistdot1x[count++]="no dot1x termination";
}
else
{
this.commandlistdot1x[count++]="dot1x termination";
}
}
if (this.newDot1xObj.eaptype!= null &&
this.newDot1xObj.eaptype != auth.others.eaptype)
{
this.commandlistdot1x[count++]="dot1x termination eap-type " +
this.newDot1xObj.eaptype;
}
if (this.newDot1xObj.innereaptype!=null &&
this.newDot1xObj.innereaptype != auth.others.innereaptype)
{
this.commandlistdot1x[count++]="dot1x termination inner-eap-type " +
this.newDot1xObj.innereaptype;
}
if (this.newDot1xObj.tokencache != auth.others.tokencache)
{
if (auth.others.tokencache=="Enabled")
{
this.commandlistdot1x[count++]="no dot1x termination enable-token-caching";
}
else
{
this.commandlistdot1x[count++]="dot1x termination enable-token-caching";
}
}
if (this.newDot1xObj.tokencache=="Enabled" && this.newDot1xObj.tokencacheperiod != auth.others.tokencacheperiod)
{
this.commandlistdot1x[count++]="dot1x termination enable-token-caching " +
this.newDot1xObj.tokencacheperiod;
}
if (this.newDot1xObj.reauth != auth.others.reauth)
{
if (auth.others.reauth=="Enabled")
{
this.commandlistdot1x[count++]="no dot1x re-authentication";
}
else
{
this.commandlistdot1x[count++]="dot1x re-authentication";
}
}
if (this.newDot1xObj.opcache != auth.others.opcache)
{
if (auth.others.opcache=="Enabled")
{
this.commandlistdot1x[count++]="no dot1x opp-key-caching";
}
else
{
this.commandlistdot1x[count++]="dot1x opp-key-caching";
}
}
if(this.newDot1xObj.reauthtimeinterval !=auth.others.reauthtimeinterval)
this.commandlistdot1x[count++]="dot1x timeout reauthperiod " + this.newDot1xObj.reauthtimeinterval;
if (this.newDot1xObj.multicast != auth.others.multicast)
{
if (auth.others.multicast=="Enabled")
{
this.commandlistdot1x[count++]="no dot1x  multicast-keyrotation";
}
else
{
this.commandlistdot1x[count++]="dot1x  multicast-keyrotation";
}
}
if(this.newDot1xObj.multicasttimeinterval !=auth.others.multicasttimeinterval)
this.commandlistdot1x[count++]="dot1x timeout mcastkey-rotation-period " + this.newDot1xObj.multicasttimeinterval;
if (this.newDot1xObj.unicast != auth.others.unicast)
{
if (auth.others.unicast=="Enabled")
{
this.commandlistdot1x[count++]="no dot1x unicast-keyrotation";
}
else
{
this.commandlistdot1x[count++]="dot1x unicast-keyrotation";
}
}
if(this.newDot1xObj.unicasttimeinterval !=auth.others.unicasttimeinterval)
this.commandlistdot1x[count++]="dot1x timeout ucastkey-rotation-period " + this.newDot1xObj.unicasttimeinterval;
vm = document.getElementsByName('mcauthtimeout')[0];
if(auth.others.mcauthtimeout!=vm.value)
this.commandlistdot1x[count++] = "aaa dot1x enforce-machine-authentication machine-authentication cache-timeout " +vm.value;
vm = document.getElementsByName('mcauthrole')[0];
if(auth.others.mcauthrole!=vm.value)
this.commandlistdot1x[count++] = "aaa dot1x enforce-machine-authentication machine-authentication default-role \"" +vm.value + "\"";
vm = document.getElementsByName('userauthrole')[0];
if(auth.others.userauthrole!=vm.value)
this.commandlistdot1x[count++] = "aaa dot1x enforce-machine-authentication user-authentication default-role \"" +vm.value + "\"";
vm = document.getElementsByName('mcauth')[0];
var enmcauth = (vm.checked)?"Enabled":"Disabled";
if (enmcauth != auth.others.mcauth)
{
if (auth.others.mcauth=="Enabled")
{
this.commandlistdot1x[count++]="aaa dot1x enforce-machine-authentication mode disable";
}
else
{
this.commandlistdot1x[count++]="aaa dot1x enforce-machine-authentication mode enable";
}
}
if (WebUtil.isLicenseKeyInstalled(WebUtil.WIRED_1X))
{
vm = document.getElementsByName('wiredcli')[0];
var enwiredcli = (vm.checked)?"Enabled":"Disabled";
if (enwiredcli != auth.others.wiredcli)
{
if (auth.others.wiredcli=="Enabled")
{
this.commandlistdot1x[count++]="no dot1x wired-clients";
}
else
{
this.commandlistdot1x[count++]="dot1x wired-clients";
}
}
}
}
else
{
this.commandlistdot1x[count++]="dot1x default";
}
vm = document.getElementsByName('failure')[0];
if(auth.others.macfailure!=vm.value)
this.commandlistdot1x[count++] = "aaa dot1x max-authentication-failures "+vm.value;
aCmds =this.commandlistdot1x;
vm = document.getElementsByName('macRoleName')[0];
if(vm.value == null) {
alert("Enter a valid RTS Threshold.");
return; }
macRoleName = vm.value;
if ( auth.others.macRole != macRoleName )
aCmds[aCmds.length] = "aaa dot1x default-role \""+macRoleName+"\"";
for ( n = 1; n < auth.mac.length; n++ )
{
if ( n < oldAuth.mac.length )
{
if ( auth.mac[n] == null )
{
aCmds[aCmds.length] = "no aaa dot1x auth-server \""+oldAuth.mac[n].macName+"\"";
continue;
}
if ( auth.mac[n].macName != oldAuth.mac[n].macName )
{
if ( n < 11 )
aCmds[aCmds.length] = "aaa dot1x auth-server \""+auth.mac[n].macName+"\" position "+n;
else aCmds[aCmds.length] = "aaa dot1x auth-server \""+auth.mac[n].macName+"\"";
}
}
else if ( n >= oldAuth.mac.length )
{
if ( auth.mac[n] != null )
aCmds[aCmds.length] = "aaa dot1x auth-server \""+auth.mac[n].macName+"\"";
}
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
alert("Error adding Authentication MAC policy : " + WebUtil.isError(dataNode));
msgFlag = false;
}
}
if ( msgFlag == "NULL" )
msgFlag = true;
this.msgFlagCount = 1;
originalMacCount = 0;
Dot1xAuth.macAddress();
}
if ( globalCommandsFlag == "TRUE" )
{
globalCmds = aCmds;
globalCommandsFlag = "FALSE";
}
}
this.deleteMac = function (myMacCount)
{
if(!confirm("Are you sure you want to delete the authentication server?"))
return;
auth.mac[myMacCount] = null;
Dot1xAuth.authServerTable();
}
this.addMac = function (myCount)
{
var myCount = 0;
auth.mac[myCount] = new Object();
auth.mac[myCount].macPri = "";
auth.mac[myCount].macName = "";
auth.mac[myCount].macType = "";
auth.mac[myCount].macIPAddr = "";
auth.mac[myCount].macAuthPort = "";
auth.mac[myCount].macStatus = "";
auth.mac[myCount].macInService = "";
auth.mac[myCount].macApplied = "";
this.htmltext="<div id='status'> </div>";
this.htmltext+="<h2 class='sectiontitle' align='left'><em> Security > Authentication Methods > MAC Address > </em>Add New MAC</h2>";
this.htmltext+="<div class='genericcontainer'>";
this.htmltext+="<table class='datatable' cellspacing=0 cellpadding=10 ><tbody>" ;
this.htmltext+="<tr><td class=\"labelcell\">Status </td><td><input type=\"checkbox\"  class=\"radiocheckbox\" name=\"macStatus\" value=\"enable\" align=\"left\" checked></td></tr>";
this.htmltext+="<tr><td class=\"labelcell\">In Service </td><td><input type=\"checkbox\"  class=\"radiocheckbox\" name=\"macInService\" value=\"enable\" align=\"left\" checked></td></tr>";
this.htmltext+="<tr><td class=\"labelcell\">Name </td><td><input type='textbox' size='15' name='macName' value=''></td></tr>";
this.htmltext+="<tr><td class=\"labelcell\">IP Address </td><td><input type='textbox' size='15' name='macIPAddress' value=''></td></tr>";
this.htmltext+="<tr><td class=\"labelcell\">Authentication Port </td><td><input type='textbox' size='15' name='macAuthenticationPort' value=''></td></tr>";
this.htmltext+="<tr><td class=\"labelcell\">Priority </td><td><input type='textbox' size='15' name='macPriority' value=''></td></tr>";
this.htmltext+="<tr align='right'><td colspan='2 align='right'> <input type='button' class='button' value='Apply' "+WebUtil.isMaster()+" onclick=\"Dot1xAuth.addMACAddress(\'"+myCount+"', 'add')\"> <input type='button' value='Ok' class='button' "+WebUtil.isMaster()+" onclick=\"Dot1xAuth.addMACAddress(\'"+myCount+"', 'OK')\"></td></tr>";
this.htmltext+="</tbody></table></div>";
this.htmltext+="<div id='commandStatus'></div>";
this.htmltext+="<div id=\"togglecommands\">";
this.htmltext+="<br><div id=\"commands-container\">";
this.htmltext+="<div class=\"containerheader\"><h3>Commands</h3><a href=\"javascript:void(0);\" onclick=\"Dot1xAuth.toggleCommands(this, 'MAC', \'"+myCount+"');\">View Commands</a></div>";
this.htmltext+="<div id=\"commands\"></div>";
this.htmltext+="</div></div>";
var vm = WebUtil.show ('displayArea', true);
vm.innerHTML=this.htmltext;
Dot1xAuth.cmdStatus();
WebUtil.stopWait();
}
this.editMac = function (myCount)
{
var macStatusSt = "";
var macInServiceSt = "";
macPri = auth.mac[myCount].macPri;
macName = auth.mac[myCount].macName;
macType = auth.mac[myCount].macType;
macIPAddr = auth.mac[myCount].macIPAddr;
macAuthPort = auth.mac[myCount].macAuthPort;
macStatus = auth.mac[myCount].macStatus;
macInService = auth.mac[myCount].macInService;
if ( macStatus == "Enabled" )
macStatusSt = "checked";
if ( macInService == "Yes" )
macInServiceSt = "checked";
this.htmltext="<div id='status'> </div>";
this.htmltext+="<h2 class='sectiontitle' align='left'><em> Security > Authentication Methods > MAC Address > </em>Add New MAC</h2>";
this.htmltext+="<div class='genericcontainer'>";
this.htmltext+="<table class='datatable' cellspacing=0 cellpadding=10 ><tbody>" ;
this.htmltext+="<tr><td class=\"labelcell\">Status </td><td><input type=\"checkbox\"  class=\"radiocheckbox\" name=\"macStatus\" value=\"enable\" align=\"left\" "+macStatusSt+"></td></tr>";
this.htmltext+="<tr><td class=\"labelcell\">In Service </td><td><input type=\"checkbox\"  class=\"radiocheckbox\" name=\"macInService\" value=\"enable\" align=\"left\" "+macInServiceSt+"></td></tr>";
this.htmltext+="<tr><td class=\"labelcell\">Name </td><td><input type='textbox' size='15' name='macName' value=\'"+macName+"'></td></tr>";
this.htmltext+="<tr><td class=\"labelcell\">IP Address </td><td><input type='textbox' size='15' name='macIPAddress' value=\'"+macIPAddr+"'></td></tr>";
this.htmltext+="<tr><td class=\"labelcell\">Authentication Port </td><td><input type='textbox' size='15' name='macAuthenticationPort' value=\'"+macAuthPort+"'></td></tr>";
this.htmltext+="<tr><td class=\"labelcell\">Priority </td><td><input type='textbox' size='15' name='macPriority' value=\'"+macPri+"'></td></tr>";
this.htmltext+="<tr align='right'><td colspan='2 align='right'> <input type='button' class='button' value='Apply' "+WebUtil.isMaster()+" onclick=\"Dot1xAuth.addMACAddress(\'"+myCount+"', 'add')\"> <input type='button' value='Ok' class='button' "+WebUtil.isMaster()+" onclick=\"Dot1xAuth.addMACAddress(\'"+myCount+"', 'OK')\"></td></tr>";
this.htmltext+="</tbody></table></div>";
this.htmltext+="<div id='commandStatus'></div>";
this.htmltext+="<div id=\"togglecommands\">";
this.htmltext+="<br><div id=\"commands-container\">";
this.htmltext+="<div class=\"containerheader\"><h3>Commands</h3><a href=\"javascript:void(0);\" onclick=\"Dot1xAuth.toggleCommands(this, 'MAC', \'"+myCount+"');\">View Commands</a></div>";
this.htmltext+="<div id=\"commands\"></div>";
this.htmltext+="</div></div>";
var vm = WebUtil.show ('displayArea', true);
vm.innerHTML=this.htmltext;
Dot1xAuth.cmdStatus();
WebUtil.stopWait();
}
this.addMACAddress = function (myCount, myFunc)
{
var vm;
var macStatus = "";
var macTempStatus = "";
var macInService = "";
var macTempInService = "";
var macName = "";
var macIPAddress = "";
var macAuthPort = "";
var macApplied = "";
var macPriority = "";
var macServerName = "";
var myServer = "";
var myServerType = "";
var myServerTypeFlag = false;
var aCmds = new Array();
vm = document.getElementsByName('macName')[0];
if(vm.value == null) {
alert("Enter a valid RTS Threshold.");
return; }
macName = vm.value;
vm = document.getElementsByName('macIPAddress')[0];
if(vm.value == null) {
alert("Enter a valid RTS Threshold.");
return; }
macIPAddress = vm.value;
vm = document.getElementsByName('macAuthenticationPort')[0];
if(vm.value == null) {
alert("Enter a valid RTS Threshold.");
return; }
macAuthPort = vm.value;
vm = document.getElementsByName('macPriority')[0];
if(vm.value == null) {
alert("Enter a valid RTS Threshold.");
return; }
macPriority = vm.value;
vm = document.getElementsByName('macStatus')[0];
if( vm.checked )
macStatus = vm.value;
else macStatus = "disable";
vm = document.getElementsByName('macInService')[0];
if( vm.checked )
macInService = vm.value;
else macInService = "disable";
var myDoc = WebUtil.execXml (WebUtil.execCommandContextXml + "?show aaa auth-server");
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
for ( n = 1; n < tableNode.childNodes.length; n++)
{
if ( tableNode.childNodes[n].childNodes[1].firstChild.nodeValue == macName )
{
myServerType = tableNode.childNodes[n].childNodes[2].firstChild.nodeValue;
myServerTypeFlag = true;
break;
}
}
if ( myServerTypeFlag == false )
{
alert("Authentication server specified doesn't exist.");
return;
}
if ( myServerType == "Local" )
myServer = "localdb-server";
else if ( myServerType == "Radius" )
myServer = "radius-server";
else if ( myServerType == "Ldap" )
myServer = "ldap-server";
if (( auth.mac[myCount].macStatus == "Enabled" ) || ( auth.mac[myCount].macStatus == "enable" ))
macTempStatus = "enable";
else if (( auth.mac[myCount].macStatus == "Disabled" ) || ( auth.mac[myCount].macStatus == "disable" ))
macTempStatus = "disable";
if ( auth.mac[myCount].macInService == "Yes" )
macTempInService = "enable";
else if ( auth.mac[myCount].macInService == "No" )
macTempInService = "disable";
if (( myServer == "radius-server" ) || ( myServer == "localdb-server" ) || ( myServer == "ldap-server" ))
{
if ( auth.mac[myCount].macName != macName )
aCmds[aCmds.length] = "aaa dot1x auth-server \""+macName+"\"";
if ( macPriority != "" )
if (auth.mac[myCount].macPri != macPriority)
aCmds[aCmds.length] = "aaa dot1x auth-server \""+macName+"\" position "+macPriority;
if ( macStatus != "" )
if (macTempStatus != macStatus )
aCmds[aCmds.length] = "aaa dot1x mode "+macStatus;
if ( macIPAddress != "" )
if (auth.mac[myCount].macIPAddr != macIPAddress )
aCmds[aCmds.length] = "aaa "+myServer+" "+macName+" host "+macIPAddress;
}
if (( myServer == "radius-server" ) || ( myServer == "ldap-server" ))
{
if ( macInService == "enable" )
if ( macTempInService != macInService )
aCmds[aCmds.length] = "aaa "+myServer+" "+macName+" inservice";
if ( macAuthPort != "" )
if ( auth.mac[myCount].macAuthPort != macAuthPort)
aCmds[aCmds.length] = "aaa "+myServer+" "+macName+" authport "+macAuthPort;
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
alert("Error adding Authentication MAC policy : " + WebUtil.isError(dataNode));
msgFlag = false;
}
}
if ( msgFlag == "NULL" )
msgFlag = true;
this.msgFlagCount = 1;
if ( myFunc == "OK" )
Dot1xAuth.macAddress();
else if ( myFunc == "add" )
Dot1xAuth.cmdStatus();
}
if ( globalCommandsFlag == "TRUE" )
{
globalCmds = aCmds;
globalCommandsFlag = "FALSE";
}
}
this.toggleCommands = function(srcElt)
{
var text = "";
var myTemp = 0;
if ( globalCommandsFlag == "FALSE" )
{       globalCommandsFlag = "TRUE";    }
else {  globalCommandsFlag = "FALSE";   }
if ( globalCommandsFlag == "TRUE" )
{
Dot1xAuth.applyMACAddress();
}
if (globalCmds.length > 0 ) {
for ( myTemp = 0; myTemp < globalCmds.length; myTemp++ )
text += globalCmds[myTemp] + "<br>";
} else { text = WebUtil.noChangeMsg + "<br>"; }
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
this.cmdStatus = function()
{
var Color = "";
var Message = "";
var tableHTML = "";
if ( this.msgFlagCount )
{
if ( msgFlag )
{
Message = posMsg;
Color = "blue"
tableHTML += "<font color="+Color+" size ='2'> "+ Message ;
}
if ( !msgFlag )
{
Message = negMsg;
Color = "red";
tableHTML += "<font color="+Color+" size = '2'> "+Message;
}
}
msgFlag = "NULL";
this.msgFlagCount = 0;
var vm = document.getElementById ('result');
vm.innerHTML = tableHTML;
}
}
Dot1xAuth = new Dot1xAuth();
}
function VpnAuth ()
{
var auth = new Object();
var oldAuth = new Object();
var globalCommandsFlag = "FALSE";
var globalCmds = new Array();
var applyCmds = new Array();
var msgFlag = "NULL";
var posMsg = "Configuration has been changed successfully";
var negMsg = "Configuration changes NOT successful";
var originalCount = 0;
this.macOriginalAddress = function()
{
var modeValue = "";
var roleValue = "";
var modeState = "";
var testValue = "";
var macPri = "";
var macName = "";
var macType = "";
var macIPAddr = "";
var macAuthPort = "";
var macStatus = "";
var macInService = "";
var macApplied = "";
var index = -1;
auth.others = new Object();
auth.mac = new Array();
oldAuth.mac = new Array();
var tableNode = null;
var myDoc = WebUtil.execXml (WebUtil.execCommandContextXml + "?show aaa vpn-authentication");
var dataNode = null;
if (myDoc != null)
dataNode = WebUtil.getResult(myDoc);
if (WebUtil.isError (dataNode))
{
alert("Error accessing the Value Pair: "+WebUtil.isError(dataNode));
WebUtil.stopWait();
return;
}
testValue = dataNode.childNodes[1].firstChild.nodeValue;
if (testValue.indexOf('Enabled')!=-1)
auth.others.macMode = "enable";
else
auth.others.macMode = "disable";
testValue = dataNode.childNodes[2].firstChild.nodeValue;
index = testValue.indexOf("'");
if ( index != -1 )
{
testValue = testValue.substring(index+1);
index = testValue.indexOf("'");
if ( index != -1 )
roleValue =  testValue.substring(0, index);
}
auth.others.macRole = roleValue;
testValue = dataNode.childNodes[4].firstChild.nodeValue;
index = testValue.indexOf("=");
if ( index != -1 )
{
var	val = testValue.substring(index+2,testValue.length);
}
auth.others.macfailure=val;
for ( n = 0; n < dataNode.childNodes.length; n++ )
{
if ( dataNode.childNodes[n].nodeName == 't')
tableNode = dataNode.childNodes[n];
}
if ( tableNode.childNodes.length <= 1 )
{
auth.mac[0] = new Object();
oldAuth.mac[0] = new Object();
auth.mac[0] = null;
oldAuth.mac[0] = null;
}
for ( n = 1; n < tableNode.childNodes.length; n++ )
{
var macTable = tableNode.childNodes[n];
macPri = macTable.childNodes[0].firstChild.nodeValue;
macName = macTable.childNodes[1].firstChild.nodeValue;
macType = macTable.childNodes[2].firstChild.nodeValue;
macIPAddr = macTable.childNodes[3].firstChild.nodeValue;
macAuthPort = macTable.childNodes[4].firstChild.nodeValue;
macStatus = macTable.childNodes[5].firstChild.nodeValue;
macInService = macTable.childNodes[6].firstChild.nodeValue;
if (macTable.childNodes[7].firstChild)
{
macApplied = macTable.childNodes[7].firstChild.nodeValue;
}
else
{
macApplied = "none";
}
auth.mac[n] = new Object();
auth.mac[n].macPri = macPri;
auth.mac[n].macName = macName;
auth.mac[n].macType = macType;
auth.mac[n].macIPAddr = macIPAddr;
auth.mac[n].macAuthPort = macAuthPort;
auth.mac[n].macStatus = macStatus;
auth.mac[n].macInService = macInService;
auth.mac[n].macApplied = macApplied;
oldAuth.mac[n] = new Object();
oldAuth.mac[n].macPri = macPri;
oldAuth.mac[n].macName = macName;
oldAuth.mac[n].macType = macType;
oldAuth.mac[n].macIPAddr = macIPAddr;
oldAuth.mac[n].macAuthPort = macAuthPort;
oldAuth.mac[n].macStatus = macStatus;
oldAuth.mac[n].macInService = macInService;
oldAuth.mac[n].macApplied = macApplied;
}
}
this.authServerTable = function()
{
ArciNavList.setActive('AuthServers');
this.htmltext = "";
this.htmltext+="<tr><table class='datatable'><tbody>";
this.htmltext+="<tr align=\"center\"><td colspan=\"6\"><div class='containerheader' align='left'><h3>Authentication Servers</h3></div>";
this.htmltext+="<tr><th>Name</th><th>Type</th><th>IP Address</th><th>Authentication Port</th><th>Status</th><th>Actions</th></tr>";
for ( n = 1; n < auth.mac.length; n++ )
{
if ( auth.mac[n] == null )
continue;
this.htmltext+="<tr><td>"+auth.mac[n].macName+"</td><td>"+auth.mac[n].macType+"</td><td>"+auth.mac[n].macIPAddr+"</td><td>"+auth.mac[n].macAuthPort+"</td><td>"+auth.mac[n].macStatus+"</td>";
this.htmltext+="<td><input type=\"button\" "+WebUtil.isMaster()+" name=\"delete\" value=\"Delete\" class=\"button\" onclick=\"VpnAuth.deleteMac('"+n+"')\" align=\"left\">&nbsp;<input type=\"button\"  "+WebUtil.isMaster()+" class='button' value='&#9650' OnClick=\"javascript:void(VpnAuth.moveMac('"+n+"', 'UP'))\">&nbsp;<input type='button' class='button' "+WebUtil.isMaster()+" value='&#9660' OnClick=\"javascript:void(VpnAuth.moveMac('"+n+"', 'DOWN'))\"></td></tr>";
}
this.htmltext+="<br><br><tr align=\"right\"><td colspan=\"3\" align=\"left\"><div id='authServerFromList'><input type=\"button\" "+WebUtil.isMaster()+" name=\"add\" value=\"Add\" class=\"button\" onclick=\"VpnAuth.addAuthServerFromList()\" align=\"left\">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div></td><td colspan=\"3\" align=\"right\"></td></tr>";
this.htmltext+="</tbody></table><tr>";
var x=document.getElementById ('authServerTable');
x.innerHTML=this.htmltext;
}
this.macAddress = function()
{
ArciNavList.setActive('AuthMethods');
var modeValue = "";
var roleValue = "";
var modeState = "";
var testValue = "";
var macPri = "";
var macName = "";
var macType = "";
var macIPAddr = "";
var macAuthPort = "";
var macStatus = "";
var macInService = "";
var macApplied = "";
var index = -1;
var tableNode = null;
if ( originalCount == 0 )
{
this.macOriginalAddress();
originalCount++;
}
var myDoc1 = WebUtil.execXml (WebUtil.execCommandContextXml + "?show rights");
var dataNode1 = null;
if (myDoc1 != null)
dataNode1 = WebUtil.getResult(myDoc1);
if (WebUtil.isError (dataNode1))
{
alert("Error accessing the Value Pair: "+WebUtil.isError(dataNode));
WebUtil.stopWait();
return;
}
var tableNode1 = dataNode1.childNodes[0];
this.htmltext="<div id='status'> </div>";
this.htmltext+="<h2 class='sectiontitle' align='left'><em> Security > Authentication Methods ></em> VPN Authentication</h2>";
this.htmltext+=MacAuth.getHeaderHTML("VPN");
this.htmltext+="<div id='tabcontentscontainer'>";
this.htmltext+="<div class='genericcontainer'>";
this.htmltext+="<table class='datatable' cellspacing=0 cellpadding=10 ><tbody>" ;
if ( auth.others.macMode == "enable" )
modeState = "checked";
var remove='';
if (!(WebUtil.isLicenseKeyInstalled(WebUtil.WLAN_SGW)))
{
remove="style='display:none'";
}
var remove2='';
if (!(WebUtil.isLicenseKeyInstalled(WebUtil.WLAN_IDS)))
{
remove2=" style='display:none' ";
}
this.htmltext+="<br>";
this.htmltext+="<tr><table class='datatable' cellspacing=0 cellpadding=10 ><tbody>" ;
this.htmltext+="<tr align='left'><td class='labelcell'>Authentication Enabled</td><td><input class='radiocheckbox' type='checkbox' name=\"macMode\" value=\"enable\" "+modeState+"></td></tr>";
this.htmltext+="<tr align='left' " + remove + "><td class='labelcell'>Default Role </td><td><SELECT name='macRoleName'>";
for ( n = 1; n < tableNode1.childNodes.length; n++)
{
var myRoleValue = tableNode1.childNodes[n].childNodes[0].firstChild.nodeValue;
if ( myRoleValue == auth.others.macRole )
{
this.htmltext+="<option value='"+myRoleValue+"' selected>"+myRoleValue+"</option>";
}
else
this.htmltext+="<option value='"+myRoleValue+"'>"+myRoleValue+"</option>";
}
this.htmltext+="</SELECT>";
this.htmltext+="<tr align='left'" + remove2 + "><td class='labelcell'>Authentication Failure Threshold for Station Blacklisting </td><td> <input type='text' name='failure' value=" + auth.others.macfailure + " size='5'> (0 disables blacklisting) </td></tr>";
this.htmltext+="</tbody></table></tr>";
this.htmltext+="";
this.htmltext+="<tr><div id='authServerTable'></div></tr>";
this.htmltext+="</div>";
this.htmltext+="</table>";
this.htmltext+=WebUtil.showApplyCommandBar("","VpnAuth.toggleCommands(this)", "VpnAuth.applyMACAddress()", WebUtil.isMaster());
this.htmltext+="</div>";
var vm = WebUtil.show ('displayArea', true);
vm.innerHTML=this.htmltext;
VpnAuth.authServerTable();
VpnAuth.cmdStatus();
WebUtil.stopWait();
}
this.addAuthServerFromList = function()
{
var authServer = "";
var serverType = "";
var ipAddr = "";
var displayCombo = "";
var authServerFlag = false;
this.htmltext = "";
this.htmltext += "<br><table>";
this.htmltext+="<tr><td colspan='2'><div class='containerheader' align='left'><h3>Choose an Authentication Server</h3></div></td></tr>";
this.htmltext += "<tr><td><SELECT name=\"authServerName\">";
var myDoc = WebUtil.execXml (WebUtil.execCommandContextXml + "?show aaa auth-server");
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
for ( n = 1; n < tableNode.childNodes.length; n++)
{
authServer = tableNode.childNodes[n].childNodes[1].firstChild.nodeValue;
for ( m = 1; m < auth.mac.length; m++ )
{
if(auth.mac[m]==null) continue;
if ( auth.mac[m].macName == authServer )
{
authServerFlag = true;
break;
}
}
if ( authServerFlag == true )
{
authServerFlag = false;
continue;
}
serverType = tableNode.childNodes[n].childNodes[2].firstChild.nodeValue;
ipAddr = tableNode.childNodes[n].childNodes[3].firstChild.nodeValue;
displayCombo = authServer+"(Server Type:"+serverType+", IP Address:"+ipAddr+")";
this.htmltext += "<option value='"+authServer+"'>"+displayCombo+"</option>";
}
this.htmltext += "</SELECT></td><td>&nbsp;&nbsp;<input type=\"button\" name=\"add\" "+WebUtil.isMaster()+" value=\"Add\" class=\"button\" onclick=\"VpnAuth.addAuthServerToMAC()\" align=\"left\">&nbsp;<input type=\"button\" name=\"cancel\" value=\"Cancel\" class=\"button\" onclick=\"VpnAuth.cancelAuthServerToMAC()\" align=\"left\"></td></tr></table>";
var x=document.getElementById ('authServerFromList');
x.innerHTML=this.htmltext;
}
this.cancelAuthServerToMAC = function()
{
var x=document.getElementById ('authServerFromList');
if (x!=null)
{
this.htmltext="<table><tr><td colspan=\"6\"><input type=\"button\" name=\"add\" "+WebUtil.isMaster()+" value=\"Add\" class=\"button\" onclick=\"VpnAuth.addAuthServerFromList()\" align=\"left\">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</td></tr></table>";
x.innerHTML=this.htmltext;
}
}
this.addAuthServerToMAC = function()
{
var vm;
var authServer;
var authServerName;
var authServerNameFlag = false;
var aCmd = "";
vm = document.getElementsByName('authServerName')[0];
if(vm.value == null)
{
alert("Enter a valid Server Name.");
return;
}
authServerName = vm.value;
for ( n = 1; n < auth.mac.length; n++ )
{
if ( auth.mac[n] == null )
continue;
if ( auth.mac[n].macName == authServerName )
{
authServerNameFlag = true;
break;
}
}
if ( authServerNameFlag == true )
{
alert("This authentication Server is part of MAC Authentication.");
return;
}
var myDoc = WebUtil.execXml (WebUtil.execCommandContextXml + "?show aaa auth-server");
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
var m = 0;
for ( m = 1; m < tableNode.childNodes.length; m++)
{
if ( authServerName == tableNode.childNodes[m].childNodes[1].firstChild.nodeValue )
{
break;
}
}
n = auth.mac.length;
auth.mac[n] = new Object();
auth.mac[n].macPri = tableNode.childNodes[m].childNodes[0].firstChild.nodeValue;
auth.mac[n].macName = tableNode.childNodes[m].childNodes[1].firstChild.nodeValue;
auth.mac[n].macType = tableNode.childNodes[m].childNodes[2].firstChild.nodeValue;
auth.mac[n].macIPAddr = tableNode.childNodes[m].childNodes[3].firstChild.nodeValue;
auth.mac[n].macAuthPort = tableNode.childNodes[m].childNodes[4].firstChild.nodeValue;
auth.mac[n].macStatus = tableNode.childNodes[m].childNodes[5].firstChild.nodeValue;
auth.mac[n].macInService = tableNode.childNodes[m].childNodes[6].firstChild.nodeValue;
if (tableNode.childNodes[m].childNodes[7].firstChild)
{
auth.mac[n].macApplied = tableNode.childNodes[m].childNodes[7].firstChild.nodeValue;
}
else
{
auth.mac[n].macApplied = "none";
}
VpnAuth.authServerTable();
}
this.moveMac = function (count, upDown)
{
var aCmd = "";
var tempObj = new Object;
var myTemp = 0;
var nullCount = 0;
var myCount = count.valueOf();
tempObj = auth.mac[myCount];
if ( upDown == "UP" )
{
while ( (myCount - ++nullCount) > 0 )
{
if ( auth.mac[myCount - nullCount] == null )
continue;
else
break;
}
if ( myCount - nullCount > 0 )
{
myTemp = myCount - nullCount;
auth.mac[myCount] = auth.mac[myTemp];
}
else
{
alert("This already has the highest Priority.");
return;
}
}
else if ( upDown == "DOWN" )
{
while ( (parseInt(myCount) + ++nullCount) < auth.mac.length )
{
if ( auth.mac[parseInt(myCount) + nullCount] == null )
continue;
else
break;
}
if ( parseInt(myCount) + nullCount < auth.mac.length )
{
myTemp = parseInt(myCount) + nullCount;
auth.mac[myCount] = auth.mac[myTemp];
}
else
{
alert("This already has the lowest Priority.");
return;
}
}
auth.mac[myTemp] = tempObj;
tempObj = null;
VpnAuth.authServerTable();
}
this.applyMACAddress = function ()
{
var vm;
var macMode = "";
var macModeSt = "";
var macRoleName = "";
var myMacRoleNameFlag = false;
var aCmds = new Array();
vm = document.getElementsByName('macRoleName')[0];
if(vm.value == null) {
alert("Enter a valid RTS Threshold.");
return; }
macRoleName = vm.value;
vm = document.getElementsByName('macMode')[0];
if( vm.checked )
macMode = vm.value;
else macMode = "disable";
if ( macMode != "" )
if ( auth.others.macMode != macMode )
aCmds[aCmds.length] = "aaa vpn-authentication mode "+macMode;
if ( auth.others.macRole != macRoleName )
aCmds[aCmds.length] = "aaa vpn-authentication default-role \""+macRoleName+"\"";
vm = document.getElementsByName('failure')[0];
if(auth.others.macfailure!=vm.value)
aCmds[aCmds.length] = "aaa vpn-authentication max-authentication-failures "+vm.value;
for ( n = 1; n < auth.mac.length; n++ )
{
if ( n < oldAuth.mac.length )
{
if ( auth.mac[n] == null )
{
aCmds[aCmds.length] = "no aaa vpn-authentication auth-server \""+oldAuth.mac[n].macName+"\"";
continue;
}
if ( auth.mac[n].macName != oldAuth.mac[n].macName )
{
if ( n < 11 )
aCmds[aCmds.length] = "aaa vpn-authentication auth-server \""+auth.mac[n].macName+"\" position "+n;
else aCmds[aCmds.length] = "aaa vpn-authentication auth-server \""+auth.mac[n].macName+"\"";
}
}
else if ( n >= oldAuth.mac.length )
{
if ( auth.mac[n] != null )
aCmds[aCmds.length] = "aaa vpn-authentication auth-server \""+auth.mac[n].macName+"\"";
}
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
alert("Error adding Authentication MAC policy : " + WebUtil.isError(dataNode));
msgFlag = false;
}
}
if ( msgFlag == "NULL" )
msgFlag = true;
this.msgFlagCount = 1;
originalCount = 0;
VpnAuth.macAddress();
}
if ( globalCommandsFlag == "TRUE" )
{
globalCmds = aCmds;
globalCommandsFlag = "FALSE";
}
}
this.deleteMac = function (myMacCount)
{
if(!confirm("Are you sure you want to delete the authentication server?"))
return;
auth.mac[myMacCount] = null;
VpnAuth.authServerTable();
}
this.addMac = function (myCount)
{
var myCount = 0;
auth.mac[myCount] = new Object();
auth.mac[myCount].macPri = "";
auth.mac[myCount].macName = "";
auth.mac[myCount].macType = "";
auth.mac[myCount].macIPAddr = "";
auth.mac[myCount].macAuthPort = "";
auth.mac[myCount].macStatus = "";
auth.mac[myCount].macInService = "";
auth.mac[myCount].macApplied = "";
this.htmltext="<div id='status'> </div>";
this.htmltext+="<h2 class='sectiontitle' align='left'><em> Security > Authentication Methods > MAC Address > </em>Add New MAC</h2>";
this.htmltext+="<div class='genericcontainer'>";
this.htmltext+="<table class='datatable' cellspacing=0 cellpadding=10 ><tbody>" ;
this.htmltext+="<tr><td class=\"labelcell\">Status </td><td><input type=\"checkbox\"  class=\"radiocheckbox\" name=\"macStatus\" value=\"enable\" align=\"left\" checked></td></tr>";
this.htmltext+="<tr><td class=\"labelcell\">In Service </td><td><input type=\"checkbox\"  class=\"radiocheckbox\" name=\"macInService\" value=\"enable\" align=\"left\" checked></td></tr>";
this.htmltext+="<tr><td class=\"labelcell\">Name </td><td><input type='textbox' size='15' name='macName' value=''></td></tr>";
this.htmltext+="<tr><td class=\"labelcell\">IP Address </td><td><input type='textbox' size='15' name='macIPAddress' value=''></td></tr>";
this.htmltext+="<tr><td class=\"labelcell\">Authentication Port </td><td><input type='textbox' size='15' name='macAuthenticationPort' value=''></td></tr>";
this.htmltext+="<tr><td class=\"labelcell\">Priority </td><td><input type='textbox' size='15' name='macPriority' value=''></td></tr>";
this.htmltext+="<tr align='right'><td colspan='2 align='right'> <input type='button' class='button' value='Apply' "+WebUtil.isMaster()+" onclick=\"VpnAuth.addMACAddress(\'"+myCount+"', 'add')\"> <input type='button' value='Ok' class='button' onclick=\"VpnAuth.addMACAddress(\'"+myCount+"', 'OK')\"></td></tr>";
this.htmltext+="</tbody></table></div>";
this.htmltext+="<div id='commandStatus'></div>";
this.htmltext+="<div id=\"togglecommands\">";
this.htmltext+="<br><div id=\"commands-container\">";
this.htmltext+="<div class=\"containerheader\"><h3>Commands</h3><a href=\"javascript:void(0);\" onclick=\"VpnAuth.toggleCommands(this, 'MAC', \'"+myCount+"');\">View Commands</a></div>";
this.htmltext+="<div id=\"commands\"></div>";
this.htmltext+="</div></div>";
var vm = WebUtil.show ('displayArea', true);
vm.innerHTML=this.htmltext;
VpnAuth.cmdStatus();
WebUtil.stopWait();
}
this.editMac = function (myCount)
{
var macStatusSt = "";
var macInServiceSt = "";
macPri = auth.mac[myCount].macPri;
macName = auth.mac[myCount].macName;
macType = auth.mac[myCount].macType;
macIPAddr = auth.mac[myCount].macIPAddr;
macAuthPort = auth.mac[myCount].macAuthPort;
macStatus = auth.mac[myCount].macStatus;
macInService = auth.mac[myCount].macInService;
if ( macStatus == "Enabled" )
macStatusSt = "checked";
if ( macInService == "Yes" )
macInServiceSt = "checked";
this.htmltext="<div id='status'> </div>";
this.htmltext+="<h2 class='sectiontitle' align='left'><em> Security > Authentication Methods > MAC Address > </em>Add New MAC</h2>";
this.htmltext+="<div class='genericcontainer'>";
this.htmltext+="<table class='datatable' cellspacing=0 cellpadding=10 ><tbody>" ;
this.htmltext+="<tr><td class=\"labelcell\">Status </td><td><input type=\"checkbox\"  class=\"radiocheckbox\" name=\"macStatus\" value=\"enable\" align=\"left\" "+macStatusSt+"></td></tr>";
this.htmltext+="<tr><td class=\"labelcell\">In Service </td><td><input type=\"checkbox\"  class=\"radiocheckbox\" name=\"macInService\" value=\"enable\" align=\"left\" "+macInServiceSt+"></td></tr>";
this.htmltext+="<tr><td class=\"labelcell\">Name </td><td><input type='textbox' size='15' name='macName' value=\'"+macName+"'></td></tr>";
this.htmltext+="<tr><td class=\"labelcell\">IP Address </td><td><input type='textbox' size='15' name='macIPAddress' value=\'"+macIPAddr+"'></td></tr>";
this.htmltext+="<tr><td class=\"labelcell\">Authentication Port </td><td><input type='textbox' size='15' name='macAuthenticationPort' value=\'"+macAuthPort+"'></td></tr>";
this.htmltext+="<tr><td class=\"labelcell\">Priority </td><td><input type='textbox' size='15' name='macPriority' value=\'"+macPri+"'></td></tr>";
this.htmltext+="<tr align='right'><td colspan='2 align='right'> <input type='button' class='button' value='Apply' "+WebUtil.isMaster()+" onclick=\"VpnAuth.addMACAddress(\'"+myCount+"', 'add')\"> <input type='button' value='Ok' class='button' onclick=\"VpnAuth.addMACAddress(\'"+myCount+"', 'OK')\"></td></tr>";
this.htmltext+="</tbody></table></div>";
this.htmltext+="<div id='commandStatus'></div>";
this.htmltext+="<div id=\"togglecommands\">";
this.htmltext+="<br><div id=\"commands-container\">";
this.htmltext+="<div class=\"containerheader\"><h3>Commands</h3><a href=\"javascript:void(0);\" onclick=\"VpnAuth.toggleCommands(this, 'MAC', \'"+myCount+"');\">View Commands</a></div>";
this.htmltext+="<div id=\"commands\"></div>";
this.htmltext+="</div></div>";
var vm = WebUtil.show ('displayArea', true);
vm.innerHTML=this.htmltext;
VpnAuth.cmdStatus();
WebUtil.stopWait();
}
this.addMACAddress = function (myCount, myFunc)
{
var vm;
var macStatus = "";
var macTempStatus = "";
var macInService = "";
var macTempInService = "";
var macName = "";
var macIPAddress = "";
var macAuthPort = "";
var macApplied = "";
var macPriority = "";
var macServerName = "";
var myServer = "";
var myServerType = "";
var myServerTypeFlag = false;
var aCmds = new Array();
vm = document.getElementsByName('macName')[0];
if(vm.value == null) {
alert("Enter a valid RTS Threshold.");
return; }
macName = vm.value;
vm = document.getElementsByName('macIPAddress')[0];
if(vm.value == null) {
alert("Enter a valid RTS Threshold.");
return; }
macIPAddress = vm.value;
vm = document.getElementsByName('macAuthenticationPort')[0];
if(vm.value == null) {
alert("Enter a valid RTS Threshold.");
return; }
macAuthPort = vm.value;
vm = document.getElementsByName('macPriority')[0];
if(vm.value == null) {
alert("Enter a valid RTS Threshold.");
return; }
macPriority = vm.value;
vm = document.getElementsByName('macStatus')[0];
if( vm.checked )
macStatus = vm.value;
else macStatus = "disable";
vm = document.getElementsByName('macInService')[0];
if( vm.checked )
macInService = vm.value;
else macInService = "disable";
var myDoc = WebUtil.execXml (WebUtil.execCommandContextXml + "?show aaa auth-server");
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
for ( n = 1; n < tableNode.childNodes.length; n++)
{
if ( tableNode.childNodes[n].childNodes[1].firstChild.nodeValue == macName )
{
myServerType = tableNode.childNodes[n].childNodes[2].firstChild.nodeValue;
myServerTypeFlag = true;
break;
}
}
if ( myServerTypeFlag == false )
{
alert("Authentication server specified doesn't exist.");
return;
}
if ( myServerType == "Local" )
myServer = "localdb-server";
else if ( myServerType == "Radius" )
myServer = "radius-server";
else if ( myServerType == "Ldap" )
myServer = "ldap-server";
if (( auth.mac[myCount].macStatus == "Enabled" ) || ( auth.mac[myCount].macStatus == "enable" ))
macTempStatus = "enable";
else if (( auth.mac[myCount].macStatus == "Disabled" ) || ( auth.mac[myCount].macStatus == "disable" ))
macTempStatus = "disable";
if ( auth.mac[myCount].macInService == "Yes" )
macTempInService = "enable";
else if ( auth.mac[myCount].macInService == "No" )
macTempInService = "disable";
if (( myServer == "radius-server" ) || ( myServer == "localdb-server" ) || ( myServer == "ldap-server" ))
{
if ( auth.mac[myCount].macName != macName )
aCmds[aCmds.length] = "aaa vpn-authentication auth-server \""+macName+"\"";
if ( macPriority != "" )
if (auth.mac[myCount].macPri != macPriority)
aCmds[aCmds.length] = "aaa vpn-authentication auth-server \""+macName+"\" position "+macPriority;
if ( macStatus != "" )
if (macTempStatus != macStatus )
aCmds[aCmds.length] = "aaa vpn-authentication mode "+macStatus;
if ( macIPAddress != "" )
if (auth.mac[myCount].macIPAddr != macIPAddress )
aCmds[aCmds.length] = "aaa "+myServer+" "+macName+" host "+macIPAddress;
}
if (( myServer == "radius-server" ) || ( myServer == "ldap-server" ))
{
if ( macInService == "enable" )
if ( macTempInService != macInService )
aCmds[aCmds.length] = "aaa "+myServer+" "+macName+" inservice";
if ( macAuthPort != "" )
if ( auth.mac[myCount].macAuthPort != macAuthPort)
aCmds[aCmds.length] = "aaa "+myServer+" "+macName+" authport "+macAuthPort;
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
alert("Error adding Authentication MAC policy : " + WebUtil.isError(dataNode));
msgFlag = false;
}
}
if ( msgFlag == "NULL" )
msgFlag = true;
this.msgFlagCount = 1;
if ( myFunc == "OK" )
VpnAuth.macAddress();
else if ( myFunc == "add" )
VpnAuth.cmdStatus();
}
if ( globalCommandsFlag == "TRUE" )
{
globalCmds = aCmds;
globalCommandsFlag = "FALSE";
}
}
this.toggleCommands = function(srcElt)
{
var text = "";
var myTemp = 0;
if ( globalCommandsFlag == "FALSE" )
{       globalCommandsFlag = "TRUE";    }
else {  globalCommandsFlag = "FALSE";   }
if ( globalCommandsFlag == "TRUE" )
{
VpnAuth.applyMACAddress();
}
if (globalCmds.length > 0 ) {
for ( myTemp = 0; myTemp < globalCmds.length; myTemp++ )
text += globalCmds[myTemp] + "<br>";
} else { text += "No Changes Made." + "<br>"; }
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
this.cmdStatus = function()
{
var Color = "";
var Message = "";
var tableHTML = "";
if ( this.msgFlagCount )
{
if ( msgFlag )
{
Message = posMsg;
Color = "blue"
tableHTML += "<font color="+Color+" size ='2'> "+ Message ;
}
if ( !msgFlag )
{
Message = negMsg;
Color = "red";
tableHTML += "<font color="+Color+" size = '2'> "+Message;
}
}
msgFlag = "NULL";
this.msgFlagCount = 0;
var vm = document.getElementById ('result');
vm.innerHTML = tableHTML;
}
}
VpnAuth = new VpnAuth();
function SSIDAuth ()
{
this.condlist=null;
this.globalCount = 0;
this.condOptions=new Array('contains', 'ends-with', 'equals', 'not-equals', 'starts-with','value-of');
this.getData = function()
{
var myDoc = WebUtil.execXml (WebUtil.execCommandContextXml + "?show aaa derivation-rules user");
var dataNode = null;
if (myDoc != null)
dataNode = WebUtil.getResult(myDoc);
if (WebUtil.isError (dataNode))
{
alert("Error accessing the Value Pair: "+WebUtil.isError(dataNode));
WebUtil.stopWait();
return;
}
tableNode = dataNode.childNodes[0];
this.condilist=new Array();
for ( n = 1; n < tableNode.childNodes.length; n++ )
{
var pos=tableNode.childNodes[n].childNodes[0].firstChild;
var attr=tableNode.childNodes[n].childNodes[1].firstChild;
if((attr!=null)
&&(JsspCore.trim(attr.nodeValue)!='essid'))
continue;
var len=this.condlist.length;
this.condlist[len]=new Object();
var cond= JsspCore.trim(tableNode.childNodes[n].childNodes[2].firstChild.nodeValue);
this.condlist[len].cond=cond;
var val='N/A';
if(cond!='value-of')
val= JsspCore.trim(tableNode.childNodes[n].childNodes[3].firstChild.nodeValue);
this.condlist[len].val=val;
var role='N/A';
if(cond!='value-of')
role= JsspCore.trim(tableNode.childNodes[n].childNodes[5].firstChild.nodeValue);
this.condlist[len].role=role;
var stype=JsspCore.trim(tableNode.childNodes[n].childNodes[4].firstChild.nodeValue);
this.condlist[len].stype=stype.replace(/set\ /,"");
this.condlist[len].pos=parseInt(pos.nodeValue);
}
}
this.getConfigHTML = function()
{
this.condlist=new Array();
this.getData();
this.htmltext="<h2 class='sectiontitle' align='left'><em> Security > Authentication Methods ></em> SSID Authentication</h2>";
this.htmltext+=MacAuth.getHeaderHTML("SSID");
this.htmltext+="<div id='tabcontentscontainer'>";
this.htmltext+="<div class='genericcontainer'>";
this.htmltext+="<table class='datatable'><tr>" ;
this.htmltext+="<th>Condition</th><th>Match Value</th><th>Set Object</th><th>Set Value</th><th>Actions</th></tr>";
for ( n = 0; n < this.condlist.length; n++ )
{
this.htmltext+="<tr><td>SSID "+this.condlist[n].cond+
"</td><td>"+this.condlist[n].val+
"</td><td>"+this.condlist[n].stype+
"</td><td>"+this.condlist[n].role+"</td><td><input class='button' type='button' "+WebUtil.isMaster()+" value='Delete' OnClick=\"SSIDAuth.onDeleteCondition("+n+")\">&nbsp;<input type=\"button\"  "+WebUtil.isMaster()+" class='button' value='&#9650' OnClick=\"javascript:void(SSIDAuth.moveMac('"+n+"', 'UP'))\">&nbsp;<input type='button' "+WebUtil.isMaster()+" class='button' value='&#9660' OnClick=\"javascript:void(SSIDAuth.moveMac('"+n+"', 'DOWN'))\"></td></tr>";
}
this.htmltext+="<tr><td colspan='4' align='left'><input class='button' type='button' "+WebUtil.isMaster()+" value='Add' OnClick='SSIDAuth.addCondition()'></td></tr>";
this.htmltext+="</div></div></div>";
var vm = WebUtil.show ('displayArea', true);
vm.innerHTML=this.htmltext;
}
this.addCondition = function()
{
var tableHTML = "<DIV id=titlenbuttons>";
tableHTML+="<h2 class='sectiontitle' align='left'><em> Security > Authentication Methods > SSID Authentication > </em> Add Condition</h2>";
tableHTML += "<DIV id=toppagebuttons><INPUT class=button onclick=\"SSIDAuth.getConfigHTML()\" type=button "+WebUtil.isMaster()+" value=\"&laquo; Back\"></DIV></DIV>";
tableHTML+="<table class='datatable'>";
tableHTML+="<tr><td class='labelcell'>Condition</td>";
tableHTML+="<td><select name='conditions' OnChange='SSIDAuth.onChangeCondition()'>";
for (var i=0; i<this.condOptions.length; i++)
{
tableHTML+="<option value='"+ this.condOptions[i]+ "'>"+
this.condOptions[i]+ "</option>";
}
tableHTML+="</select></td></tr>";
tableHTML+="<tr><td class='labelcell'>Value</td>";
tableHTML+="<td><input class='textbox' type='textbox' maxlength=128 name='condval'></td></tr>";
tableHTML+="<tr><td class='labelcell'>Set Object</td>";
tableHTML+="<td><select name='settype' onchange='SSIDAuth.onChangeSetType(this.selectedIndex)'>";
tableHTML+="<option value='role'>role</options>";
tableHTML+="<option value='vlan'>vlan</options>";
tableHTML+="<select></td></tr>";
tableHTML+="<tr><td class='labelcell'>Role Name</td>";
tableHTML+="<td><select name='rolelist'><select></td></tr>";
tableHTML+="<tr><td class='labelcell'>VLAN</td>";
tableHTML+="<td><input type='textbox' maxlength=10 name='vlan'>";
tableHTML+="</td></tr>";
tableHTML+="</table>";
tableHTML+=WebUtil.showApplyCommandBar("","SSIDAuth.toggleCommands(this)","SSIDAuth.onAddCondition(1)", WebUtil.isMaster());
var vm=WebUtil.show('displayArea',true);
vm.innerHTML=tableHTML;
var myDoc = WebUtil.execXml (WebUtil.execCommandContextXml + "?show rights");
var dataNode = null;
if (myDoc != null)
dataNode = WebUtil.getResult(myDoc);
if (WebUtil.isError (dataNode))
{
alert("Error accessing the Value Pair: "+WebUtil.isError(dataNode));
WebUtil.stopWait();
return;
}
var vm=document.getElementsByName('rolelist')[0];
var tableNode=dataNode.childNodes[0];
for(n=1;n<tableNode.childNodes.length;n++) {
var rowNode=tableNode.childNodes[n];
vm.options[vm.options.length]=
new Option(rowNode.firstChild.firstChild.nodeValue,
rowNode.firstChild.firstChild.nodeValue);
}
this.onChangeSetType(0);
}
this.onChangeSetType= function(index)
{
var vm=document.getElementsByName('settype')[0].options[index];
var tm=document.getElementsByName('vlan')[0];
var sm=document.getElementsByName('rolelist')[0];
var cm=document.getElementsByName('conditions')[0];
if (cm.options[cm.selectedIndex].value=='value-of')
return;
if (vm.value=='role')
{
sm.disabled=false;
tm.value="";
WebUtil.disableTextField(tm);
} else {
sm.selectedIndex=0;
sm.disabled=true;
WebUtil.enableTextField(tm);
}
}
this.onChangeCondition = function()
{
var vm=document.getElementsByName('conditions')[0];
vm2=document.getElementsByName('rolelist')[0];
vm1=document.getElementsByName('condval')[0];
vm3=document.getElementsByName('vlan')[0];
vm4=document.getElementsByName('settype')[0];
if(vm.value=='value-of')
{
vm2.selectedIndex=0;
vm2.disabled=true;
vm3.value="";
WebUtil.disableTextField(vm3);
WebUtil.disableTextField(vm1);
}
else {
WebUtil.enableTextField(vm1);
this.onChangeSetType(vm4.selectedIndex);
}
}
this.onDeleteCondition = function(index)
{
if(!confirm("Are you sure you want to delete this condition?"))
return;
var command="aaa derivation-rules user no set "+this.condlist[index].stype;
command+=" condition essid "+this.condlist[index].cond;
if(this.condlist[index].cond!='value-of') {
command+=" \""+WebUtil.fixpasswdCMD(this.condlist[index].val)+"\" set-value \""+
this.condlist[index].role+"\"";
}
var myDoc = WebUtil.execXml (WebUtil.execCommandContextXml +
"?"+command);
var dataNode = null;
if (myDoc != null)
dataNode = WebUtil.getResult(myDoc);
if (WebUtil.isError (dataNode))
{
alert("Error deleting the SSID Condition:"+WebUtil.isError(dataNode));
}
SSIDAuth.getConfigHTML();
}
this.onAddCondition = function(okflag)
{
var command=this.getCommands();
var myDoc = WebUtil.execXml (WebUtil.execCommandContextXml +
"?"+command);
var dataNode = null;
if (myDoc != null)
dataNode = WebUtil.getResult(myDoc);
if (WebUtil.isError (dataNode))
{
this.msg("<font color='red'>Error Adding the SSID Condition:"+WebUtil.isError(dataNode)+"</font>");
return;
}
if(okflag)
SSIDAuth.getConfigHTML();
else {
this.msg("<font color='blue'>Configuration Successful</font>");
return;
}
}
this.getCommands = function()
{
var vm=document.getElementsByName('conditions')[0];
var vm1=document.getElementsByName('condval')[0];
var vm2=document.getElementsByName('rolelist')[0];
var vm3=document.getElementsByName('settype')[0];
var vm4=document.getElementsByName('vlan')[0];
if(vm.value!='value-of')
{
if(vm1.value.length==0) {
alert("Enter a valid matching value");
vm1.select();
return;
}
}
for(n=0;n<this.condlist.length;n++) {
if((this.condlist[n].val==vm1.value) &&
(this.condlist[n].cond==vm.value))
{
this.msg("<font color='red'>A condition for SSID "+vm1.value+" has already been configured</font>");
return null;
}
}
var commands=new Array();
var setType=vm3.options[vm3.selectedIndex].value;
var command="aaa derivation-rules user set "+setType;
command+=" condition essid "+vm.value;
if(vm.value!='value-of') {
command+=" \""+ WebUtil.fixpasswdCMD(vm1.value)+"\" set-value \"";
if (setType=="role")
command+=vm2.value+"\"";
else
command+=vm4.value+"\"";
}
commands[commands.length]=command;
return commands;
}
this.swapPos= function(pos1, pos2)
{
var obj1=this.condlist[pos1];
var obj2=this.condlist[pos2];
var commands=new Array;
commands[0]="aaa derivation-rules user set " +obj1.stype;
commands[0]+=" condition essid "+obj1.cond;
if(obj1.cond!='value-of')
commands[0]+=" \""+WebUtil.fixpasswdCMD(obj1.val)+"\" set-value \""+obj1.role+"\"";
commands[0]+=" position "+obj2.pos;
commands[1]="aaa derivation-rules user set "+obj2.stype;
commands[1]+=" condition essid "+obj2.cond;
if(obj2.cond!='value-of')
commands[1]+=" \""+WebUtil.fixpasswdCMD(obj2.val)+"\" set-value \""+obj2.role+"\"";
commands[1]+=" position "+obj1.pos;
return commands;
}
this.moveMac = function(count, upDown)
{
var myPosition = parseInt(count);
var commands=null;
if((myPosition==0)&&(upDown=="UP")) return;
if((myPosition==this.condlist.length-1)&&(upDown=="DOWN")) return;
if ( upDown == "UP" )
{
commands=this.swapPos(myPosition-1, myPosition);
}
else
{
commands=this.swapPos(myPosition, myPosition+1);
}
for(n=0;n<commands.length;n++) {
var myDoc = WebUtil.execXml (WebUtil.execCommandContextXml +
"?"+commands[n]);
var dataNode = null;
if (myDoc != null)
dataNode = WebUtil.getResult(myDoc);
if (WebUtil.isError (dataNode))
{
alert("Error Adding the L2 Encryption Condition:"+WebUtil.isError(dataNode));
return;
}
}
SSIDAuth.getConfigHTML();
}
this.toggleCommands = function(srcElt)
{
var text = "";
var myTemp = 0;
elt = document.getElementById('commands');
if (elt.style.display == 'block') {
elt.style.display = 'none';
srcElt.innerHTML = 'View Commands';
} else {
elt.style.display = 'block';
srcElt.innerHTML = 'Hide Commands';
var vm = document.getElementById('commands');
vm.innerHTML = WebUtil.displayCommands(this.getCommands());
}
}
this.msg = function(msg)
{
var vm = document.getElementById ('result');
vm.innerHTML = msg;
}
}
SSIDAuth = new SSIDAuth();
function StatefulDot1xAuth ()
{
var auth = new Object();
var oldAuth = new Object();
var globalCommandsFlag = "FALSE";
var globalCmds = new Array();
var applyCmds = new Array();
var msgFlag = "NULL";
var posMsg = "Configuration has been changed successfully";
var negMsg = "Configuration changes NOT successful";
var originalCount = 0;
this.macOriginalAddress = function()
{
var modeValue = "";
var roleValue = "";
var modeState = "";
var testValue = "";
var macPri = "";
var macName = "";
var macType = "";
var macIPAddr = "";
var macAuthPort = "";
var macStatus = "";
var macInService = "";
var macApplied = "";
var index = -1;
auth.others = new Object();
auth.mac = new Array();
oldAuth.mac = new Array();
auth.macAP = new Array();
oldAuth.macAP = new Array();
var tableNode = null;
var tableNodeOne = null;
var myDoc = WebUtil.execXml (WebUtil.execCommandContextXml + "?show aaa stateful-authentication dot1x");
var dataNode = null;
if (myDoc != null)
dataNode = WebUtil.getResult(myDoc);
if (WebUtil.isError (dataNode))
{
alert("Error accessing the Value Pair: "+WebUtil.isError(dataNode));
WebUtil.stopWait();
return;
}
testValue = dataNode.childNodes[1].firstChild.nodeValue;
if (testValue.indexOf('Enabled')!=-1)
auth.others.macMode = "enable";
else
auth.others.macMode = "disable";
testValue = dataNode.childNodes[2].firstChild.nodeValue;
index = testValue.indexOf("'");
if ( index != -1 )
{
testValue = testValue.substring(index+1);
index = testValue.indexOf("'");
if ( index != -1 )
roleValue =  testValue.substring(0, index);
}
auth.others.macRole = roleValue;
testValue = dataNode.childNodes[3].firstChild.nodeValue;
index = testValue.indexOf(' = ');
if ( index != -1 )
{
testValue = testValue.substring(index+3);
index = testValue.indexOf('Seconds');
if ( index != -1 )
rrTimeout = testValue.substring(0, index);
}
auth.others.rrTimeout = rrTimeout;
for ( n = 0; n < dataNode.childNodes.length; n++ )
{
if ( dataNode.childNodes[n].nodeName == 't')
{
if ( dataNode.childNodes[n].getAttribute("tn").indexOf("Auth Server Table")!=-1)
{
tableNode = dataNode.childNodes[n];
continue;
}
if ( dataNode.childNodes[n].getAttribute("tn").indexOf("AP-Server Configuration List")!=-1)
{
tableNodeOne = dataNode.childNodes[n];
break;
}
}
}
if ( tableNode.childNodes.length <= 1 )
{
auth.mac[0] = new Object();
oldAuth.mac[0] = new Object();
auth.mac[0] = null;
oldAuth.mac[0] = null;
}
for ( n = 1; n < tableNode.childNodes.length; n++ )
{
var macTable = tableNode.childNodes[n];
macPri = macTable.childNodes[0].firstChild.nodeValue;
macName = macTable.childNodes[1].firstChild.nodeValue;
macType = macTable.childNodes[2].firstChild.nodeValue;
macIPAddr = macTable.childNodes[3].firstChild.nodeValue;
macAuthPort = macTable.childNodes[4].firstChild.nodeValue;
macStatus = macTable.childNodes[5].firstChild.nodeValue;
macInService = macTable.childNodes[6].firstChild.nodeValue;
if (macTable.childNodes[7].firstChild)
{
macApplied = macTable.childNodes[7].firstChild.nodeValue;
}
else
{
macApplied = "none";
}
auth.mac[n] = new Object();
auth.mac[n].macPri = macPri;
auth.mac[n].macName = macName;
auth.mac[n].macType = macType;
auth.mac[n].macIPAddr = macIPAddr;
auth.mac[n].macAuthPort = macAuthPort;
auth.mac[n].macStatus = macStatus;
auth.mac[n].macInService = macInService;
auth.mac[n].macApplied = macApplied;
oldAuth.mac[n] = new Object();
oldAuth.mac[n].macPri = macPri;
oldAuth.mac[n].macName = macName;
oldAuth.mac[n].macType = macType;
oldAuth.mac[n].macIPAddr = macIPAddr;
oldAuth.mac[n].macAuthPort = macAuthPort;
oldAuth.mac[n].macStatus = macStatus;
oldAuth.mac[n].macInService = macInService;
oldAuth.mac[n].macApplied = macApplied;
}
if ( tableNodeOne.childNodes.length <= 1 )
{
auth.macAP[0] = new Object();
oldAuth.macAP[0] = new Object();
auth.macAP[0] = null;
oldAuth.macAP[0] = null;
}
for ( n = 1; n < tableNodeOne.childNodes.length; n++ )
{
var macTableAP = tableNodeOne.childNodes[n];
macAPName = macTableAP.childNodes[0].firstChild.nodeValue;
macAPIP = macTableAP.childNodes[1].firstChild.nodeValue;
macAPServer = macTableAP.childNodes[2].firstChild.nodeValue;
macAPss = macTableAP.childNodes[3].firstChild.nodeValue;
auth.macAP[n] = new Object();
auth.macAP[n].macAPName = macAPName;
auth.macAP[n].macAPIP = macAPIP;
auth.macAP[n].macAPServer = macAPServer;
auth.macAP[n].macAPss = macAPss;
oldAuth.macAP[n] = new Object();
oldAuth.macAP[n].macAPName = macAPName;
oldAuth.macAP[n].macAPIP = macAPIP;
oldAuth.macAP[n].macAPServer = macAPServer;
oldAuth.macAP[n].macAPss = macAPss;
}
}
this.apServerConfigList = function()
{
ArciNavList.setActive('AP-ServerConfigList');
this.htmltext = "";
this.htmltext+="<tr><table class='datatable'><tbody>";
this.htmltext+="<tr align=\"center\"><td colspan=\"6\"><div class='containerheader' align='left'><h3>AP Server Configuration List</h3></div>";
this.htmltext+="<tr><th>Cfg-Name</th><th>AP-IP</th><th>Server</th><th>Actions</th></tr>";
for ( n = 1; n < auth.macAP.length; n++ )
{
if ( auth.macAP[n] == null )
continue;
this.htmltext+="<tr><td>"+auth.macAP[n].macAPName+"</td><td>"+auth.macAP[n].macAPIP+"</td><td>"+auth.macAP[n].macAPServer+"</td>";
this.htmltext+="<td><input type=\"button\" "+WebUtil.isMaster()+" name=\"delete\" value=\"Delete\" class=\"button\" onclick=\"StatefulDot1xAuth.deleteMacAP('"+n+"')\" align=\"left\"></td></tr>";
}
this.htmltext+="<br><br><tr align=\"right\"><td colspan=\"4\" align=\"left\"><div id='authServerAPFromList'><input type=\"button\" "+WebUtil.isMaster()+" name=\"add\" value=\"Add\" class=\"button\" onclick=\"StatefulDot1xAuth.addAuthServerAPFromList()\" align=\"left\">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div></td></td></tr>";
this.htmltext+="<br><br><tr align=\"right\"><td colspan=\"4\" align=\"left\" align=\"right\"></td></tr>";
this.htmltext+="</tbody></table><tr>";
var x=document.getElementById ('APServerConfigList');
x.innerHTML=this.htmltext;
}
this.authServerTable = function()
{
ArciNavList.setActive('AuthServers');
this.htmltext = "";
this.htmltext+="<tr><table class='datatable'><tbody>";
this.htmltext+="<tr align=\"center\"><td colspan=\"6\"><div class='containerheader' align='left'><h3>Authentication Servers</h3></div>";
this.htmltext+="<tr><th>Name</th><th>Type</th><th>IP Address</th><th>Authentication Port</th><th>Status</th><th>Actions</th></tr>";
for ( n = 1; n < auth.mac.length; n++ )
{
if ( auth.mac[n] == null )
continue;
this.htmltext+="<tr><td>"+auth.mac[n].macName+"</td><td>"+auth.mac[n].macType+"</td><td>"+auth.mac[n].macIPAddr+"</td><td>"+auth.mac[n].macAuthPort+"</td><td>"+auth.mac[n].macStatus+"</td>";
this.htmltext+="<td><input type=\"button\" "+WebUtil.isMaster()+" name=\"delete\" value=\"Delete\" class=\"button\" onclick=\"StatefulDot1xAuth.deleteMac('"+n+"')\" align=\"left\">&nbsp;<input type=\"button\"  "+WebUtil.isMaster()+" class='button' value='&#9650' OnClick=\"javascript:void(StatefulDot1xAuth.moveMac('"+n+"', 'UP'))\">&nbsp;<input type='button' "+WebUtil.isMaster()+" class='button' value='&#9660' OnClick=\"javascript:void(StatefulDot1xAuth.moveMac('"+n+"', 'DOWN'))\"></td></tr>";
}
this.htmltext+="<br><br><tr align=\"right\"><td colspan=\"5\" align=\"left\"><div id='authServerFromList'><input type=\"button\" "+WebUtil.isMaster()+" name=\"add\" value=\"Add\" class=\"button\" onclick=\"StatefulDot1xAuth.addAuthServerFromList()\" align=\"left\">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div></td></td></tr>";
this.htmltext+="</tbody></table><tr>";
var x=document.getElementById ('authServerTable');
x.innerHTML=this.htmltext;
}
this.macAddress = function()
{
ArciNavList.setActive('AuthMethods');
var modeValue = "";
var roleValue = "";
var modeState = "";
var testValue = "";
var macPri = "";
var macName = "";
var macType = "";
var macIPAddr = "";
var macAuthPort = "";
var macStatus = "";
var macInService = "";
var macApplied = "";
var index = -1;
var tableNode = null;
if ( originalCount == 0 )
{
this.macOriginalAddress();
originalCount++;
}
var myDoc1 = WebUtil.execXml (WebUtil.execCommandContextXml + "?show rights");
var dataNode1 = null;
if (myDoc1 != null)
dataNode1 = WebUtil.getResult(myDoc1);
if (WebUtil.isError (dataNode1))
{
alert("Error accessing the Value Pair: "+WebUtil.isError(dataNode));
WebUtil.stopWait();
return;
}
var tableNode1 = dataNode1.childNodes[0];
this.htmltext="<div id='status'> </div>";
this.htmltext+="<h2 class='sectiontitle' align='left'><em> Security > Authentication Methods ></em> Stateful 802.1x Authentication</h2>";
this.htmltext+=MacAuth.getHeaderHTML("STA");
this.htmltext+="<div id='tabcontentscontainer'>";
this.htmltext+="<div class='genericcontainer'>";
this.htmltext+="<table class='datatable' cellspacing=0 cellpadding=10 ><tbody>" ;
if ( auth.others.macMode == "enable" )
modeState = "checked";
var remove='';
if(!WebUtil.isLicenseKeyInstalled(WebUtil.WLAN_SGW))
{
remove="style='display:none'";
}
this.htmltext+="<br>";
this.htmltext+="<tr><table class='datatable' cellspacing=0 cellpadding=10 ><tbody>" ;
this.htmltext+="<tr align='left'><td class='labelcell'>Authentication Enabled</td><td><input class='radiocheckbox' type='checkbox' name=\"macMode\" value=\"enable\" "+modeState+"></td></tr>";
this.htmltext+="<tr align='left' " + remove + "><td class='labelcell'>Default Role </td><td><SELECT name='macRoleName'>";
for ( n = 1; n < tableNode1.childNodes.length; n++)
{
var myRoleValue = tableNode1.childNodes[n].childNodes[0].firstChild.nodeValue;
if ( myRoleValue == auth.others.macRole )
{
this.htmltext+="<option value='"+myRoleValue+"' selected>"+myRoleValue+"</option>";
}
else
this.htmltext+="<option value='"+myRoleValue+"'>"+myRoleValue+"</option>";
}
this.htmltext+="</SELECT></td></tr>";
this.htmltext+="<tr align='left'><td class='labelcell'>Request/Response timeout</td><td><input type='text' name=\"rrTimeout\" value=\'"+auth.others.rrTimeout+"'></td></tr>";
this.htmltext+="</tbody></table></tr>";
this.htmltext+="";
this.htmltext+="<tr><div id='authServerTable'></div></tr>";
this.htmltext+="<tr><div id='APServerConfigList'></div></tr>";
this.htmltext+="</div>";
this.htmltext+="</table>";
this.htmltext+=WebUtil.showApplyCommandBar("","StatefulDot1xAuth.toggleCommands(this)","StatefulDot1xAuth.applyMACAddress()",WebUtil.isMaster());
this.htmltext+="</div>";
var vm = WebUtil.show ('displayArea', true);
vm.innerHTML=this.htmltext;
StatefulDot1xAuth.authServerTable();
StatefulDot1xAuth.cmdStatus();
WebUtil.stopWait();
}
this.addAuthServerAPFromList = function()
{
var authServer = "";
var serverType = "";
var ipAddr = "";
var displayCombo = "";
var authServerAPFlag = false;
this.htmltext = "";
this.htmltext += "<br><table class=\"datatable\">";
this.htmltext+="<tr align=\"center\"><td colspan=\"2\"><div class='containerheader' align='left'><h3>Add new AP Server</h3></div>";
this.htmltext += "<tr><td class=\"labelcell\">Configuration Name</td><td><input type=\"text\" name=\"cfgName\" value=\"\"></td></tr>";
this.htmltext += "<tr><td class=\"labelcell\">IP Address</td><td><input type=\"text\" name=\"ipAddress\" value=\"\"></td></tr>";
this.htmltext+="<tr><td class=\"labelcell\"><div class='containerheader' align='left'>Choose an Radius Server</h3></td>";
this.htmltext += "<td><SELECT name=\"authAPServerName\">";
var myDoc = WebUtil.execXml (WebUtil.execCommandContextXml + "?show aaa radius-server");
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
for ( n = 1; n < tableNode.childNodes.length; n++)
{
authServerAP = tableNode.childNodes[n].childNodes[1].firstChild.nodeValue;
ipAddr = tableNode.childNodes[n].childNodes[2].firstChild.nodeValue;
displayCombo = authServer+"(Server Type:Radius("+authServerAP+") IP Address:"+ipAddr+")";
this.htmltext += "<option value='"+authServerAP+"'>"+displayCombo+"</option>";
}
this.htmltext += "</SELECT></td></tr>";
this.htmltext += "<tr><td class=\"labelcell\">Key</td><td><input type=\"text\" name=\"secretKey\" value=\"\"></td></tr>";
this.htmltext += "<tr><td class=\"labelcell\"></td><td></td></tr>";
this.htmltext += "<tr><td colspan=\"2\">&nbsp;&nbsp;<input type=\"button\" name=\"add\" value=\"Add\" "+WebUtil.isMaster()+" class=\"button\" onclick=\"StatefulDot1xAuth.addAuthServerAPToMAC()\" align=\"left\">&nbsp;<input type=\"button\" name=\"cancel\" value=\"Cancel\" class=\"button\" onclick=\"StatefulDot1xAuth.cancelAuthServerAPToMAC()\" align=\"left\"></td></tr></table>";
var x=document.getElementById ('authServerAPFromList');
x.innerHTML=this.htmltext;
}
this.cancelAuthServerAPToMAC = function()
{
this.htmltext = "";
this.htmltext+="<table><tr><td colspan=\"6\"><input type=\"button\" name=\"add\" value=\"Add\" "+WebUtil.isMaster()+" class=\"button\" onclick=\"StatefulDot1xAuth.addAuthServerAPFromList()\" align=\"left\">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</td></tr></table>";
var x=document.getElementById ('authServerAPFromList');
x.innerHTML=this.htmltext;
}
this.addAuthServerAPToMAC = function()
{
var vm;
var authServerAP;
var authServerAPName;
var authServerAPNameFlag = false;
var authCfgName;
var authIPAddress;
var authSecretKey;
var aCmd = "";
vm = document.getElementsByName('authAPServerName')[0];
if(vm.value == null)
{
alert("Enter a valid .");
return;
}
authServerAPName = vm.value;
vm = document.getElementsByName('cfgName')[0];
if(vm.value == null)
{
alert("Enter a valid RTS Threshold.");
return;
}
authCfgName = vm.value;
for ( n = 1; n < auth.macAP.length; n++ )
{
if ( auth.macAP[n] == null )
continue;
if ( auth.macAP[n].macAPName == authCfgName )
{
authServerAPNameFlag = true;
break;
}
}
if ( authServerAPNameFlag == true )
{
alert("This configuration name is already part of AP Configuration.");
return;
}
vm = document.getElementsByName('ipAddress')[0];
if(vm.value == null)
{
alert("Enter a valid RTS Threshold.");
return;
}
authIPAddress = vm.value;
vm = document.getElementsByName('secretKey')[0];
if(vm.value == null)
{
alert("Enter a valid RTS Threshold.");
return;
}
authSecretKey = vm.value;
if (( authCfgName == "" ) || ( authIPAddress == "" ) || (authSecretKey == "" ))
{
alert("Enter Valid values for configuring AP.");
return;
}
var n = auth.macAP.length;
auth.macAP[n] = new Object();
auth.macAP[n].macAPName = authCfgName;
auth.macAP[n].macAPIP = authIPAddress;
auth.macAP[n].macAPServer = authServerAPName;
auth.macAP[n].macAPss = authSecretKey;
StatefulDot1xAuth.apServerConfigList();
}
this.addAuthServerFromList = function()
{
var authServer = "";
var serverType = "";
var ipAddr = "";
var displayCombo = "";
var authServerFlag = false;
this.htmltext = "";
this.htmltext += "<br><table>";
this.htmltext+="<tr><td colspan='2'><div class='containerheader' align='left'><h3>Choose an Authentication Server</h3></div></td></tr>";
this.htmltext += "<tr><td><SELECT name=\"authServerName\">";
var myDoc = WebUtil.execXml (WebUtil.execCommandContextXml + "?show aaa auth-server");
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
for ( n = 1; n < tableNode.childNodes.length; n++)
{
authServer = tableNode.childNodes[n].childNodes[1].firstChild.nodeValue;
for ( m = 1; m < auth.mac.length; m++ )
{
if(auth.mac[m]==null) continue;
if ( auth.mac[m].macName == authServer )
{
authServerFlag = true;
break;
}
}
if ( authServerFlag == true )
{
authServerFlag = false;
continue;
}
serverType = tableNode.childNodes[n].childNodes[2].firstChild.nodeValue;
ipAddr = tableNode.childNodes[n].childNodes[3].firstChild.nodeValue;
if(serverType.indexOf('Ldap')!=-1) continue;
if(serverType.indexOf('Local')!=-1) continue;
if(serverType.indexOf('Kerberos')!=-1) continue;
displayCombo = authServer+"(Server Type:"+serverType+", IP Address:"+ipAddr+")";
this.htmltext += "<option value='"+authServer+"'>"+displayCombo+"</option>";
}
this.htmltext += "</SELECT></td><td>&nbsp;&nbsp;<input type=\"button\" name=\"add\" value=\"Add\" "+WebUtil.isMaster()+" class=\"button\" onclick=\"StatefulDot1xAuth.addAuthServerToMAC()\" align=\"left\">&nbsp;<input type=\"button\" name=\"cancel\" value=\"Cancel\" class=\"button\" onclick=\"StatefulDot1xAuth.cancelAuthServerToMAC()\" align=\"left\"></td></tr></table>";
var x=document.getElementById ('authServerFromList');
x.innerHTML=this.htmltext;
}
this.cancelAuthServerToMAC = function()
{
this.htmltext = "";
this.htmltext+="<table><tr><td colspan=\"6\"><input type=\"button\" name=\"add\" value=\"Add\" "+WebUtil.isMaster()+" class=\"button\" onclick=\"StatefulDot1xAuth.addAuthServerFromList()\" align=\"left\">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</td></tr></table>";
var x=document.getElementById ('authServerFromList');
x.innerHTML=this.htmltext;
}
this.addAuthServerToMAC = function()
{
var vm;
var authServer;
var authServerName;
var authServerNameFlag = false;
var aCmd = "";
vm = document.getElementsByName('authServerName')[0];
if(vm.value == null)
{
alert("Enter a valid .");
return;
}
authServerName = vm.value;
for ( n = 1; n < auth.mac.length; n++ )
{
if ( auth.mac[n] == null )
continue;
if ( auth.mac[n].macName == authServerName )
{
authServerNameFlag = true;
break;
}
}
if ( authServerNameFlag == true )
{
alert("This authentication Server is part of MAC Authentication.");
return;
}
var myDoc = WebUtil.execXml (WebUtil.execCommandContextXml + "?show aaa auth-server");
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
var m = 0;
for ( m = 1; m < tableNode.childNodes.length; m++)
{
if ( authServerName == tableNode.childNodes[m].childNodes[1].firstChild.nodeValue )
{
break;
}
}
n = auth.mac.length;
auth.mac[n] = new Object();
auth.mac[n].macPri = tableNode.childNodes[m].childNodes[0].firstChild.nodeValue;
auth.mac[n].macName = tableNode.childNodes[m].childNodes[1].firstChild.nodeValue;
auth.mac[n].macType = tableNode.childNodes[m].childNodes[2].firstChild.nodeValue;
auth.mac[n].macIPAddr = tableNode.childNodes[m].childNodes[3].firstChild.nodeValue;
auth.mac[n].macAuthPort = tableNode.childNodes[m].childNodes[4].firstChild.nodeValue;
auth.mac[n].macStatus = tableNode.childNodes[m].childNodes[5].firstChild.nodeValue;
auth.mac[n].macInService = tableNode.childNodes[m].childNodes[6].firstChild.nodeValue;
if (tableNode.childNodes[m].childNodes[7].firstChild)
{
auth.mac[n].macApplied = tableNode.childNodes[m].childNodes[7].firstChild.nodeValue;
}
else
{
auth.mac[n].macApplied = "none";
}
StatefulDot1xAuth.authServerTable();
}
this.moveMac = function (count, upDown)
{
var aCmd = "";
var tempObj = new Object;
var myTemp = 0;
var nullCount = 0;
var myCount = count.valueOf();
tempObj = auth.mac[myCount];
if ( upDown == "UP" )
{
while ( (myCount - ++nullCount) > 0 )
{
if ( auth.mac[myCount - nullCount] == null )
continue;
else
break;
}
if ( myCount - nullCount > 0 )
{
myTemp = myCount - nullCount;
auth.mac[myCount] = auth.mac[myTemp];
}
else
{
alert("This already has the highest Priority.");
return;
}
}
else if ( upDown == "DOWN" )
{
while ( (parseInt(myCount) + ++nullCount) < auth.mac.length )
{
if ( auth.mac[parseInt(myCount) + nullCount] == null )
continue;
else
break;
}
if ( parseInt(myCount) + nullCount < auth.mac.length )
{
myTemp = parseInt(myCount) + nullCount;
auth.mac[myCount] = auth.mac[myTemp];
}
else
{
alert("This already has the lowest Priority.");
return;
}
}
auth.mac[myTemp] = tempObj;
tempObj = null;
StatefulDot1xAuth.authServerTable();
}
this.applyMACAddress = function ()
{
var vm;
var macMode = "";
var macModeSt = "";
var macRoleName = "";
var myRRTimeout = "";
var myMacRoleNameFlag = false;
var aCmds = new Array();
vm = document.getElementsByName('macRoleName')[0];
if(vm.value == null) {
alert("Enter a valid RTS Threshold.");
return; }
macRoleName = vm.value;
vm = document.getElementsByName('macMode')[0];
if( vm.checked )
macMode = vm.value;
else macMode = "disable";
vm = document.getElementsByName('rrTimeout')[0];
if((vm.value == null) || (vm.value < 0) || (vm.value > 20))
{
alert("Enter a valid Timeout value(Range 0-20).");
return;
}
myRRTimeout = vm.value;
if ( macMode != "" )
if ( auth.others.macMode != macMode )
aCmds[aCmds.length] = "aaa stateful-authentication dot1x mode "+macMode;
if ( auth.others.macRole != macRoleName )
aCmds[aCmds.length] = "aaa stateful-authentication dot1x default-role \""+macRoleName+"\"";
if ( myRRTimeout != "" )
if ( auth.others.rrTimeout != myRRTimeout )
aCmds[aCmds.length] = "aaa stateful-authentication dot1x timeout \""+myRRTimeout+"\"";
for ( n = 1; n < auth.mac.length; n++ )
{
if ( n < oldAuth.mac.length )
{
if ( auth.mac[n] == null )
{
aCmds[aCmds.length] = "no aaa stateful-authentication dot1x auth-server \""+oldAuth.mac[n].macName+"\"";
continue;
}
if ( auth.mac[n].macName != oldAuth.mac[n].macName )
{
if ( n < 11 )
aCmds[aCmds.length] = "aaa stateful-authentication dot1x auth-server \""+auth.mac[n].macName+"\"";
else aCmds[aCmds.length] = "aaa stateful-authentication dot1x auth-server \""+auth.mac[n].macName+"\"";
}
}
else if ( n >= oldAuth.mac.length )
{
if ( auth.mac[n] != null )
aCmds[aCmds.length] = "aaa stateful-authentication dot1x auth-server \""+auth.mac[n].macName+"\"";
}
}
for ( n = 1; n < auth.macAP.length; n++ )
{
if ( n < oldAuth.macAP.length )
{
if ( auth.macAP[n] == null )
{
aCmds[aCmds.length] = "no aaa stateful-authentication dot1x ap-config "+oldAuth.macAP[n].macAPName;
continue;
}
if ( auth.macAP[n].macAPName != oldAuth.macAP[n].macAPName )
{
aCmds[aCmds.length] = "aaa stateful-authentication dot1x ap-config "+auth.macAP[n].macAPName+" ap-ipaddr "+auth.macAP[n].macAPIP+" radius-server-name "+auth.macAP[n].macAPServer+" key "+ auth.macAP[n].macAPss;
}
}
else if ( n >= oldAuth.macAP.length )
{
if ( auth.macAP[n] != null )
aCmds[aCmds.length] = "aaa stateful-authentication dot1x ap-config "+auth.macAP[n].macAPName+" ap-ipaddr "+auth.macAP[n].macAPIP+" radius-server-name "+auth.macAP[n].macAPServer+" key "+ auth.macAP[n].macAPss;
}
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
alert("Error adding Authentication MAC policy : " + WebUtil.isError(dataNode));
msgFlag = false;
}
}
if ( msgFlag == "NULL" )
msgFlag = true;
this.msgFlagCount = 1;
originalCount = 0;
StatefulDot1xAuth.macAddress();
}
if ( globalCommandsFlag == "TRUE" )
{
globalCmds = aCmds;
globalCommandsFlag = "FALSE";
}
}
this.deleteMac = function (myMacCount)
{
if(!confirm("Are you sure you want to delete the authentication server?"))
return;
auth.mac[myMacCount] = null;
StatefulDot1xAuth.authServerTable();
}
this.deleteMacAP = function (myMacAPCount)
{
if(!confirm("Are you sure you want to delete the authentication server?"))
return;
auth.macAP[myMacAPCount] = null;
StatefulDot1xAuth.apServerConfigList();
}
this.addMac = function (myCount)
{
var myCount = 0;
auth.mac[myCount] = new Object();
auth.mac[myCount].macPri = "";
auth.mac[myCount].macName = "";
auth.mac[myCount].macType = "";
auth.mac[myCount].macIPAddr = "";
auth.mac[myCount].macAuthPort = "";
auth.mac[myCount].macStatus = "";
auth.mac[myCount].macInService = "";
auth.mac[myCount].macApplied = "";
this.htmltext="<div id='status'> </div>";
this.htmltext+="<h2 class='sectiontitle' align='left'><em> Security > Authentication Methods > MAC Address > </em>Add New MAC</h2>";
this.htmltext+="<div class='genericcontainer'>";
this.htmltext+="<table class='datatable' cellspacing=0 cellpadding=10 ><tbody>" ;
this.htmltext+="<tr><td class=\"labelcell\">Status </td><td><input type=\"checkbox\"  class=\"radiocheckbox\" name=\"macStatus\" value=\"enable\" align=\"left\" checked></td></tr>";
this.htmltext+="<tr><td class=\"labelcell\">In Service </td><td><input type=\"checkbox\"  class=\"radiocheckbox\" name=\"macInService\" value=\"enable\" align=\"left\" checked></td></tr>";
this.htmltext+="<tr><td class=\"labelcell\">Name </td><td><input type='textbox' size='15' name='macName' value=''></td></tr>";
this.htmltext+="<tr><td class=\"labelcell\">IP Address </td><td><input type='textbox' size='15' name='macIPAddress' value=''></td></tr>";
this.htmltext+="<tr><td class=\"labelcell\">Authentication Port </td><td><input type='textbox' size='15' name='macAuthenticationPort' value=''></td></tr>";
this.htmltext+="<tr><td class=\"labelcell\">Priority </td><td><input type='textbox' size='15' name='macPriority' value=''></td></tr>";
this.htmltext+="<tr align='right'><td colspan='2 align='right'> <input type='button' class='button' value='Apply' "+WebUtil.isMaster()+" onclick=\"StatefulDot1xAuth.addMACAddress(\'"+myCount+"', 'add')\"> <input type='button' value='Ok' class='button' "+WebUtil.isMaster()+" onclick=\"StatefulDot1xAuth.addMACAddress(\'"+myCount+"', 'OK')\"></td></tr>";
this.htmltext+="</tbody></table></div>";
this.htmltext+="<div id='commandStatus'></div>";
this.htmltext+="<div id=\"togglecommands\">";
this.htmltext+="<br><div id=\"commands-container\">";
this.htmltext+="<div class=\"containerheader\"><h3>Commands</h3><a href=\"javascript:void(0);\" onclick=\"StatefulDot1xAuth.toggleCommands(this, 'MAC', \'"+myCount+"');\">View Commands</a></div>";
this.htmltext+="<div id=\"commands\"></div>";
this.htmltext+="</div></div>";
var vm = WebUtil.show ('displayArea', true);
vm.innerHTML=this.htmltext;
StatefulDot1xAuth.cmdStatus();
WebUtil.stopWait();
}
this.editMac = function (myCount)
{
var macStatusSt = "";
var macInServiceSt = "";
macPri = auth.mac[myCount].macPri;
macName = auth.mac[myCount].macName;
macType = auth.mac[myCount].macType;
macIPAddr = auth.mac[myCount].macIPAddr;
macAuthPort = auth.mac[myCount].macAuthPort;
macStatus = auth.mac[myCount].macStatus;
macInService = auth.mac[myCount].macInService;
if ( macStatus == "Enabled" )
macStatusSt = "checked";
if ( macInService == "Yes" )
macInServiceSt = "checked";
this.htmltext="<div id='status'> </div>";
this.htmltext+="<h2 class='sectiontitle' align='left'><em> Security > Authentication Methods > MAC Address > </em>Add New MAC</h2>";
this.htmltext+="<div class='genericcontainer'>";
this.htmltext+="<table class='datatable' cellspacing=0 cellpadding=10 ><tbody>" ;
this.htmltext+="<tr><td class=\"labelcell\">Status </td><td><input type=\"checkbox\"  class=\"radiocheckbox\" name=\"macStatus\" value=\"enable\" align=\"left\" "+macStatusSt+"></td></tr>";
this.htmltext+="<tr><td class=\"labelcell\">In Service </td><td><input type=\"checkbox\"  class=\"radiocheckbox\" name=\"macInService\" value=\"enable\" align=\"left\" "+macInServiceSt+"></td></tr>";
this.htmltext+="<tr><td class=\"labelcell\">Name </td><td><input type='textbox' size='15' name='macName' value=\'"+macName+"'></td></tr>";
this.htmltext+="<tr><td class=\"labelcell\">IP Address </td><td><input type='textbox' size='15' name='macIPAddress' value=\'"+macIPAddr+"'></td></tr>";
this.htmltext+="<tr><td class=\"labelcell\">Authentication Port </td><td><input type='textbox' size='15' name='macAuthenticationPort' value=\'"+macAuthPort+"'></td></tr>";
this.htmltext+="<tr><td class=\"labelcell\">Priority </td><td><input type='textbox' size='15' name='macPriority' value=\'"+macPri+"'></td></tr>";
this.htmltext+="<tr align='right'><td colspan='2 align='right'> <input type='button' class='button' value='Apply' "+WebUtil.isMaster()+" onclick=\"StatefulDot1xAuth.addMACAddress(\'"+myCount+"', 'add')\"> <input type='button' value='Ok' class='button' "+WebUtil.isMaster()+" onclick=\"StatefulDot1xAuth.addMACAddress(\'"+myCount+"', 'OK')\"></td></tr>";
this.htmltext+="</tbody></table></div>";
this.htmltext+="<div id='commandStatus'></div>";
this.htmltext+="<div id=\"togglecommands\">";
this.htmltext+="<br><div id=\"commands-container\">";
this.htmltext+="<div class=\"containerheader\"><h3>Commands</h3><a href=\"javascript:void(0);\" onclick=\"StatefulDot1xAuth.toggleCommands(this, 'MAC', \'"+myCount+"');\">View Commands</a></div>";
this.htmltext+="<div id=\"commands\"></div>";
this.htmltext+="</div></div>";
var vm = WebUtil.show ('displayArea', true);
vm.innerHTML=this.htmltext;
StatefulDot1xAuth.cmdStatus();
WebUtil.stopWait();
}
this.addMACAddress = function (myCount, myFunc)
{
var vm;
var macStatus = "";
var macTempStatus = "";
var macInService = "";
var macTempInService = "";
var macName = "";
var macIPAddress = "";
var macAuthPort = "";
var macApplied = "";
var macPriority = "";
var macServerName = "";
var myServer = "";
var myServerType = "";
var myServerTypeFlag = false;
var aCmds = new Array();
vm = document.getElementsByName('macName')[0];
if(vm.value == null) {
alert("Enter a valid RTS Threshold.");
return; }
macName = vm.value;
vm = document.getElementsByName('macIPAddress')[0];
if(vm.value == null) {
alert("Enter a valid RTS Threshold.");
return; }
macIPAddress = vm.value;
vm = document.getElementsByName('macAuthenticationPort')[0];
if(vm.value == null) {
alert("Enter a valid RTS Threshold.");
return; }
macAuthPort = vm.value;
vm = document.getElementsByName('macPriority')[0];
if(vm.value == null) {
alert("Enter a valid RTS Threshold.");
return; }
macPriority = vm.value;
vm = document.getElementsByName('macStatus')[0];
if( vm.checked )
macStatus = vm.value;
else macStatus = "disable";
vm = document.getElementsByName('macInService')[0];
if( vm.checked )
macInService = vm.value;
else macInService = "disable";
var myDoc = WebUtil.execXml (WebUtil.execCommandContextXml + "?show aaa auth-server");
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
for ( n = 1; n < tableNode.childNodes.length; n++)
{
if ( tableNode.childNodes[n].childNodes[1].firstChild.nodeValue == macName )
{
myServerType = tableNode.childNodes[n].childNodes[2].firstChild.nodeValue;
myServerTypeFlag = true;
break;
}
}
if ( myServerTypeFlag == false )
{
alert("Authentication server specified doesn't exist.");
return;
}
if ( myServerType == "Local" )
myServer = "localdb-server";
else if ( myServerType == "Radius" )
myServer = "radius-server";
else if ( myServerType == "Ldap" )
myServer = "ldap-server";
if (( auth.mac[myCount].macStatus == "Enabled" ) || ( auth.mac[myCount].macStatus == "enable" ))
macTempStatus = "enable";
else if (( auth.mac[myCount].macStatus == "Disabled" ) || ( auth.mac[myCount].macStatus == "disable" ))
macTempStatus = "disable";
if ( auth.mac[myCount].macInService == "Yes" )
macTempInService = "enable";
else if ( auth.mac[myCount].macInService == "No" )
macTempInService = "disable";
if (( myServer == "radius-server" ) || ( myServer == "localdb-server" ) || ( myServer == "ldap-server" ))
{
if ( auth.mac[myCount].macName != macName )
aCmds[aCmds.length] = "aaa stateful-authentication dot1x auth-server \""+macName+"\"";
if ( macPriority != "" )
if (auth.mac[myCount].macPri != macPriority)
aCmds[aCmds.length] = "aaa stateful-authentication dot1x auth-server \""+macName+"\"";
if ( macStatus != "" )
if (macTempStatus != macStatus )
aCmds[aCmds.length] = "aaa stateful-authentication dot1x mode "+macStatus;
if ( macIPAddress != "" )
if (auth.mac[myCount].macIPAddr != macIPAddress )
aCmds[aCmds.length] = "aaa "+myServer+" "+macName+" host "+macIPAddress;
}
if (( myServer == "radius-server" ) || ( myServer == "ldap-server" ))
{
if ( macInService == "enable" )
if ( macTempInService != macInService )
aCmds[aCmds.length] = "aaa "+myServer+" "+macName+" inservice";
if ( macAuthPort != "" )
if ( auth.mac[myCount].macAuthPort != macAuthPort)
aCmds[aCmds.length] = "aaa "+myServer+" "+macName+" authport "+macAuthPort;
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
alert("Error adding Authentication MAC policy : " + WebUtil.isError(dataNode));
msgFlag = false;
}
}
if ( msgFlag == "NULL" )
msgFlag = true;
this.msgFlagCount = 1;
if ( myFunc == "OK" )
StatefulDot1xAuth.macAddress();
else if ( myFunc == "add" )
StatefulDot1xAuth.cmdStatus();
}
if ( globalCommandsFlag == "TRUE" )
{
globalCmds = aCmds;
globalCommandsFlag = "FALSE";
}
}
this.toggleCommands = function(srcElt)
{
var text = "";
var myTemp = 0;
if ( globalCommandsFlag == "FALSE" )
{       globalCommandsFlag = "TRUE";    }
else {  globalCommandsFlag = "FALSE";   }
if ( globalCommandsFlag == "TRUE" )
{
StatefulDot1xAuth.applyMACAddress();
}
if (globalCmds.length > 0 ) {
for ( myTemp = 0; myTemp < globalCmds.length; myTemp++ )
text += globalCmds[myTemp] + "<br>";
} else { text += "No Changes Made." + "<br>"; }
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
this.cmdStatus = function()
{
var Color = "";
var Message = "";
var tableHTML = "";
if ( this.msgFlagCount )
{
if ( msgFlag )
{
Message = posMsg;
Color = "blue"
tableHTML += "<font color="+Color+" size ='2'> "+ Message ;
}
if ( !msgFlag )
{
Message = negMsg;
Color = "red";
tableHTML += "<font color="+Color+" size = '2'> "+Message;
}
}
msgFlag = "NUll";
this.msgFlagCount = 0;
var vm = document.getElementById ('result');
vm.innerHTML = tableHTML;
}
}
StatefulDot1xAuth = new StatefulDot1xAuth();
function L2EncAuth ()
{
this.condlist=null;
this.getConfigHTML = function()
{
this.condlist=new Array();
var myDoc = WebUtil.execXml (WebUtil.execCommandContextXml + "?show aaa derivation-rules user");
var dataNode = null;
if (myDoc != null)
dataNode = WebUtil.getResult(myDoc);
if (WebUtil.isError (dataNode))
{
alert("Error accessing the Value Pair: "+WebUtil.isError(dataNode));
WebUtil.stopWait();
return;
}
tableNode = dataNode.childNodes[0];
for ( n = 1; n < tableNode.childNodes.length; n++ )
{
var pos=tableNode.childNodes[n].childNodes[0].firstChild;
var attr=tableNode.childNodes[n].childNodes[1].firstChild;
if((attr!=null)
&&(JsspCore.trim(attr.nodeValue)!='encryption-type'))
continue;
var len=this.condlist.length;
this.condlist[len]=new Object();
var cond= JsspCore.trim(tableNode.childNodes[n].childNodes[2].firstChild.nodeValue);
this.condlist[len].cond=cond;
this.condlist[len].pos=JsspCore.trim(pos.nodeValue);
var val=JsspCore.trim(tableNode.childNodes[n].childNodes[3].firstChild.nodeValue);
this.condlist[len].val=val;
var role=JsspCore.trim(tableNode.childNodes[n].childNodes[5].firstChild.nodeValue);
this.condlist[len].role=role;
var stype=JsspCore.trim(tableNode.childNodes[n].childNodes[4].firstChild.nodeValue);
this.condlist[len].stype=stype.replace(/set\ /,"");
}
this.htmltext="<h2 class='sectiontitle' align='left'><em> Security > Authentication Methods ></em> L2 Encryption Authentication</h2>";
this.htmltext+=MacAuth.getHeaderHTML("LTWO");
this.htmltext+="<div id='tabcontentscontainer'>";
this.htmltext+="<div class='genericcontainer'>";
this.htmltext+="<table class='datatable'><tr>" ;
this.htmltext+="<th>Condition</th><th>Match Value</th><th>Set Object</th><th>Set Value</th><th>Actions</th></tr>";
for ( n = 0; n < this.condlist.length; n++ )
{
var val=this.condlist[n].val;
var val1=val;
if(val1=='open')
val1='Open System';
else if(val1=='static-wep')
val1='Static WEP';
else if(val1=='dynamic-wep')
val1='Dynamic WEP';
else if(val1=='static-tkip')
val1='PSK TKIP';
else if(val1=='dynamic-tkip')
val1='WPA TKIP';
else if(val1=='static-aes')
val1='PSK AES-CCM';
else if(val1=='dynamic-aes')
val1='WPA2 AES-CCM';
else if(val1=='xsec')
val1='xSec';
this.htmltext+="<tr><td>Encryption Type "+
this.condlist[n].cond+
"</td><td>"+val1+
"</td><td>"+this.condlist[n].stype+
"</td><td>"+this.condlist[n].role+
"</td><td><input class='button' "+WebUtil.isMaster()+" type='button' value='Delete' OnClick=\"L2EncAuth.onDeleteCondition("+n+")\">&nbsp;<input type=\"button\"  "+WebUtil.isMaster()+" class='button' value='&#9650' OnClick=\"javascript:void(L2EncAuth.moveMac('"+n+"', 'UP'))\">&nbsp;<input type='button' "+WebUtil.isMaster()+" class='button' value='&#9660' OnClick=\"javascript:void(L2EncAuth.moveMac('"+n+"', 'DOWN'))\"></td></tr>";
}
this.htmltext+="<tr><td colspan='4' align='left'><input class='button' type='button' "+WebUtil.isMaster()+" value='Add' OnClick='L2EncAuth.addCondition()'></td></tr>";
this.htmltext+="</div></div>";
var vm = WebUtil.show ('displayArea', true);
vm.innerHTML=this.htmltext;
}
this.addCondition = function()
{
var tableHTML = "<DIV id=titlenbuttons>";
tableHTML+="<h2 class='sectiontitle' align='left'><em> Security > Authentication Methods > L2 Encryption Authentication > </em> Add Condition</h2>";
tableHTML += "<DIV id=toppagebuttons><INPUT class=button onclick=\"L2EncAuth.getConfigHTML()\" type=button value=\"&laquo; Back\"></DIV></DIV>";
tableHTML+="<table class='datatable'>";
tableHTML+="<tr><td class='labelcell'>Condition</td>";
tableHTML+="<td><select name='conditions'>";
tableHTML+="<option value='equals'>equals</option>";
tableHTML+="<option value='not-equals'>not-equals</option>";
tableHTML+="</select></td></tr>";
tableHTML+="<tr><td class='labelcell'>Value</td>";
tableHTML+="<td><select name='condval'>";
tableHTML+="<option value='dynamic-aes'>WPA2 AES-CCM</option>";
tableHTML+="<option value='dynamic-tkip'>WPA TKIP</option>";
tableHTML+="<option value='dynamic-wep'>Dynamic WEP</option>";
tableHTML+="<option value='open'>Open System</option>";
tableHTML+="<option value='static-aes'>PSK AES-CCM</option>";
tableHTML+="<option value='static-tkip'>PSK TKIP</option>";
tableHTML+="<option value='static-wep'>Static WEP</option>";
tableHTML+="<option value='xsec'>xSec</option>";
tableHTML+="</select></td></tr>";
tableHTML+="<tr><td class='labelcell'>Set Object</td>";
tableHTML+="<td><select name='settype' onchange='L2EncAuth.onChangeSetType(this.selectedIndex)'>";
tableHTML+="<option value='role'>role</options>";
tableHTML+="<option value='vlan'>vlan</options>";
tableHTML+="<select></td></tr>";
tableHTML+="<tr><td class='labelcell'>Role Name</td>";
tableHTML+="<td><select name='rolelist'><select></td></tr>";
tableHTML+="<tr><td class='labelcell'>VLAN</td>";
tableHTML+="<td><input type='textbox' maxlength=10 name='vlan'>";
tableHTML+="</td></tr>";
tableHTML+="</table>";
tableHTML+=WebUtil.showApplyCommandBar("","L2EncAuth.toggleCommands(this)","L2EncAuth.onAddCondition(1)", WebUtil.isMaster());
var vm=WebUtil.show('displayArea',true);
vm.innerHTML=tableHTML;
var myDoc = WebUtil.execXml (WebUtil.execCommandContextXml + "?show rights");
var dataNode = null;
if (myDoc != null)
dataNode = WebUtil.getResult(myDoc);
if (WebUtil.isError (dataNode))
{
alert("Error accessing the Value Pair: "+WebUtil.isError(dataNode));
WebUtil.stopWait();
return;
}
var vm=document.getElementsByName('rolelist')[0];
var tableNode=dataNode.childNodes[0];
for(n=1;n<tableNode.childNodes.length;n++) {
var rowNode=tableNode.childNodes[n];
vm.options[vm.options.length]=
new Option(rowNode.firstChild.firstChild.nodeValue,
rowNode.firstChild.firstChild.nodeValue);
}
this.onChangeSetType(0);
}
this.onChangeSetType= function(index)
{
var vm=document.getElementsByName('settype')[0].options[index];
var tm=document.getElementsByName('vlan')[0];
var sm=document.getElementsByName('rolelist')[0];
if (vm.value=='role')
{
sm.disabled=false;
tm.value="";
WebUtil.disableTextField(tm);
} else {
sm.selectedIndex=0;
sm.disabled=true;
WebUtil.enableTextField(tm);
}
}
this.onDeleteCondition = function(index)
{
if(!confirm("Are you sure you want to delete this condition?"))
return;
var command="aaa derivation-rules user no set "+this.condlist[index].stype;
command+=" condition encryption-type "+this.condlist[index].cond;
command+=" "+this.condlist[index].val+" set-value \""+
this.condlist[index].role+"\"";
var myDoc = WebUtil.execXml (WebUtil.execCommandContextXml +
"?"+command);
var dataNode = null;
if (myDoc != null)
dataNode = WebUtil.getResult(myDoc);
if (WebUtil.isError (dataNode))
{
alert("Error deleting the L2 Encryption Condition:"+WebUtil.isError(dataNode));
}
L2EncAuth.getConfigHTML();
}
this.onAddCondition = function(okflag)
{
var command=this.getCommands();
if(command==null) return;
var myDoc = WebUtil.execXml (WebUtil.execCommandContextXml +
"?"+command);
var dataNode = null;
if (myDoc != null)
dataNode = WebUtil.getResult(myDoc);
if (WebUtil.isError (dataNode))
{
this.msg("<font color='red'>Error Adding the L2 Encryption Condition:"+WebUtil.isError(dataNode)+"</font>");
return;
}
if(okflag)
L2EncAuth.getConfigHTML();
else {
this.msg("<font color='blue'>Configuration Successful</font>");
return;
}
}
this.getCommands = function()
{
var vm=document.getElementsByName('conditions')[0];
var vm1=document.getElementsByName('condval')[0];
var vm2=document.getElementsByName('rolelist')[0];
var vm3=document.getElementsByName('settype')[0];
var vm4=document.getElementsByName('vlan')[0];
for(n=0;n<this.condlist.length;n++) {
if((this.condlist[n].val==vm1.value) &&
(this.condlist[n].cond==vm.value))
{
this.msg("<font color='red'>A condition for encryption type "+vm1.value+" has already been configured</font>");
return null;
}
}
var commands=new Array();
var setType=vm3.options[vm3.selectedIndex].value;
var command="aaa derivation-rules user set "+setType;
command+=" condition encryption-type "+vm.value;
command+=" "+vm1.value+" set-value \"";
if (setType=="role")
command+=vm2.value+"\"";
else
command+=vm4.value+"\"";
commands[commands.length]=command;
return commands;
}
this.toggleCommands = function(srcElt)
{
var text = "";
var myTemp = 0;
elt = document.getElementById('commands');
if (elt.style.display == 'block') {
elt.style.display = 'none';
srcElt.innerHTML = 'View Commands';
} else {
elt.style.display = 'block';
srcElt.innerHTML = 'Hide Commands';
var vm = document.getElementById('commands');
var iMsg=WebUtil.displayCommands(this.getCommands());
if(iMsg!=null)
vm.innerHTML = iMsg;
}
}
this.swapPos= function(pos1, pos2)
{
var obj1=this.condlist[pos1];
var obj2=this.condlist[pos2];
var commands=new Array();
commands[0]="aaa derivation-rules user set " +obj1.stype;
commands[0]+=" condition encryption-type "+obj1.cond;
if(obj1.cond!='value-of')
commands[0]+=" "+obj1.val+" set-value \""+obj1.role+"\"";
commands[0]+=" position "+obj2.pos;
commands[1]="aaa derivation-rules user set "+obj2.stype;
commands[1]+=" condition encryption-type "+obj2.cond;
if(obj2.cond!='value-of')
commands[1]+=" "+obj2.val+" set-value \""+obj2.role+"\"";
commands[1]+=" position "+obj1.pos;
return commands;
}
this.moveMac = function(count, upDown)
{
var myPosition = parseInt(count);
var commands=null;
if((myPosition==0)&&(upDown=="UP")) return;
if((myPosition==this.condlist.length-1)&&(upDown=="DOWN")) return;
if ( upDown == "UP" )
{
commands=this.swapPos(myPosition-1, myPosition);
}
else
{
commands=this.swapPos(myPosition, myPosition+1);
}
for(n=0;n<commands.length;n++) {
var myDoc = WebUtil.execXml (WebUtil.execCommandContextXml +
"?"+commands[n]);
var dataNode = null;
if (myDoc != null)
dataNode = WebUtil.getResult(myDoc);
if (WebUtil.isError (dataNode))
{
alert("Error Adding the L2 Encryption Condition:"+WebUtil.isError(dataNode));
return;
}
}
L2EncAuth.getConfigHTML();
}
this.msg = function(msg)
{
var vm = document.getElementById ('result');
vm.innerHTML = msg;
}
}
L2EncAuth = new L2EncAuth();
function MacAuth ()
{
var auth = new Object();
var oldAuth = new Object();
var globalCommandsFlag = "FALSE";
var globalCmds = new Array();
var applyCmds = new Array();
var msgFlag = "NULL";
var posMsg = "Configuration has been changed successfully";
var negMsg = "Configuration changes NOT successful";
var originalCount = 0;
this.macOriginalAddress = function()
{
var modeValue = "";
var roleValue = "";
var modeState = "";
var testValue = "";
var macPri = "";
var macName = "";
var macType = "";
var macIPAddr = "";
var macAuthPort = "";
var macStatus = "";
var macInService = "";
var macApplied = "";
var index = -1;
auth.others = new Object();
auth.mac = new Array();
oldAuth.mac = new Array();
var tableNode = null;
var myDoc = WebUtil.execXml (WebUtil.execCommandContextXml + "?show aaa mac-authentication");
var dataNode = null;
if (myDoc != null)
dataNode = WebUtil.getResult(myDoc);
if (WebUtil.isError (dataNode))
{
alert("Error accessing the Value Pair: "+WebUtil.isError(dataNode));
WebUtil.stopWait();
return;
}
testValue = dataNode.childNodes[1].firstChild.nodeValue;
index = testValue.indexOf(" ");
if (index != -1)
{
modeValue = testValue.substring(index+3);
if (modeValue == "Enabled")
auth.others.macMode = "enable";
else if (modeValue == "Disabled")
auth.others.macMode = "disable";
}
testValue = dataNode.childNodes[2].firstChild.nodeValue;
index = testValue.indexOf("'");
if ( index != -1 )
{
testValue = testValue.substring(index+1);
index = testValue.indexOf("'");
if ( index != -1 )
roleValue =  testValue.substring(0, index);
}
auth.others.macRole = roleValue;
testValue = dataNode.childNodes[4].firstChild.nodeValue;
index = testValue.indexOf("=");
if ( index != -1 )
{
var val = testValue.substring(index+2,testValue.length);
}
auth.others.failure=val;
for ( n = 0; n < dataNode.childNodes.length; n++ )
{
if ( dataNode.childNodes[n].nodeName == 't')
tableNode = dataNode.childNodes[n];
}
if ( tableNode.childNodes.length <= 1 )
{
auth.mac[0] = new Object();
oldAuth.mac[0] = new Object();
auth.mac[0] = null;
oldAuth.mac[0] = null;
}
for ( n = 1; n < tableNode.childNodes.length; n++ )
{
var macTable = tableNode.childNodes[n];
macPri = macTable.childNodes[0].firstChild.nodeValue;
macName = macTable.childNodes[1].firstChild.nodeValue;
macType = macTable.childNodes[2].firstChild.nodeValue;
macIPAddr = macTable.childNodes[3].firstChild.nodeValue;
macAuthPort = macTable.childNodes[4].firstChild.nodeValue;
macStatus = macTable.childNodes[5].firstChild.nodeValue;
macInService = macTable.childNodes[6].firstChild.nodeValue;
if (macTable.childNodes[7].firstChild)
{
macApplied = macTable.childNodes[7].firstChild.nodeValue;
}
else
{
macApplied = "none";
}
auth.mac[n] = new Object();
auth.mac[n].macPri = macPri;
auth.mac[n].macName = macName;
auth.mac[n].macType = macType;
auth.mac[n].macIPAddr = macIPAddr;
auth.mac[n].macAuthPort = macAuthPort;
auth.mac[n].macStatus = macStatus;
auth.mac[n].macInService = macInService;
auth.mac[n].macApplied = macApplied;
oldAuth.mac[n] = new Object();
oldAuth.mac[n].macPri = macPri;
oldAuth.mac[n].macName = macName;
oldAuth.mac[n].macType = macType;
oldAuth.mac[n].macIPAddr = macIPAddr;
oldAuth.mac[n].macAuthPort = macAuthPort;
oldAuth.mac[n].macStatus = macStatus;
oldAuth.mac[n].macInService = macInService;
oldAuth.mac[n].macApplied = macApplied;
}
}
this.authServerTable = function()
{
ArciNavList.setActive('AuthServers');
this.htmltext = "";
this.htmltext+="<tr><table class='datatable'><tbody>";
this.htmltext+="<tr align=\"center\"><td colspan=\"6\"><div class='containerheader' align='left'><h3>Authentication Servers</h3></div>";
this.htmltext+="<tr><th>Name</th><th>Type</th><th>IP Address</th><th>Authentication Port</th><th>Status</th><th>Actions</th></tr>";
for ( n = 1; n < auth.mac.length; n++ )
{
if ( auth.mac[n] == null )
continue;
this.htmltext+="<tr><td>"+auth.mac[n].macName+"</td><td>"+auth.mac[n].macType+"</td><td>"+auth.mac[n].macIPAddr+"</td><td>"+auth.mac[n].macAuthPort+"</td><td>"+auth.mac[n].macStatus+"</td>";
this.htmltext+="<td><input type=\"button\" "+WebUtil.isMaster()+" name=\"delete\" value=\"Delete\" class=\"button\" onclick=\"MacAuth.deleteMac('"+n+"')\" align=\"left\">&nbsp;<input type=\"button\"  "+WebUtil.isMaster()+" class='button' value='&#9650' OnClick=\"javascript:void(MacAuth.moveMac('"+n+"', 'UP'))\">&nbsp;<input type='button' class='button' "+WebUtil.isMaster()+" value='&#9660' OnClick=\"javascript:void(MacAuth.moveMac('"+n+"', 'DOWN'))\"></td></tr>";
}
this.htmltext+="<br><br><tr align=\"right\"><td colspan=\"3\" align=\"left\"><div id='authServerFromList'><input type=\"button\" "+WebUtil.isMaster()+" name=\"add\" value=\"Add\" class=\"button\" onclick=\"MacAuth.addAuthServerFromList()\" align=\"left\">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div></td><td colspan=\"3\" align=\"right\"></td></tr>";
this.htmltext+="</tbody></table><tr>";
var x=document.getElementById ('authServerTable');
x.innerHTML=this.htmltext;
}
this.macAddress = function()
{
ArciNavList.setActive('MAC-Address');
var modeValue = "";
var roleValue = "";
var modeState = "";
var testValue = "";
var macPri = "";
var macName = "";
var macType = "";
var macIPAddr = "";
var macAuthPort = "";
var macStatus = "";
var macInService = "";
var macApplied = "";
var index = -1;
var tableNode = null;
if ( originalCount == 0 )
{
this.macOriginalAddress();
originalCount++;
}
var myDoc1 = WebUtil.execXml (WebUtil.execCommandContextXml + "?show rights");
var dataNode1 = null;
if (myDoc1 != null)
dataNode1 = WebUtil.getResult(myDoc1);
if (WebUtil.isError (dataNode1))
{
alert("Error accessing the Value Pair: "+WebUtil.isError(dataNode));
WebUtil.stopWait();
return;
}
var tableNode1 = dataNode1.childNodes[0];
this.htmltext="<div id='status'> </div>";
this.htmltext+="<h2 class='sectiontitle' align='left'><em> Security > Authentication Methods ></em> MAC Authentication</h2>";
this.htmltext+=this.getHeaderHTML("MAC");
this.htmltext+="<div id='tabcontentscontainer'>";
this.htmltext+="<div class='genericcontainer'>";
this.htmltext+="<table class='datatable' cellspacing=0 cellpadding=10 ><tbody>" ;
if ( auth.others.macMode == "enable" )
modeState = "checked";
var remove2='';
if (!(WebUtil.isLicenseKeyInstalled(WebUtil.WLAN_IDS)))
{
remove2=" style='display:none' ";
}
this.htmltext+="<br>";
this.htmltext+="<tr><table class='datatable' cellspacing=0 cellpadding=10 ><tbody>" ;
this.htmltext+="<tr align='left'><td class='labelcell'>Authentication Enabled</td><td><input class='radiocheckbox' type='checkbox' name=\"macMode\" value=\"enable\" "+modeState+"></td></tr>";
var remove='';
if(!WebUtil.isLicenseKeyInstalled(WebUtil.WLAN_SGW))
remove="style='display:none'";
this.htmltext+="<tr align='left' "+remove+"><td class='labelcell'>Default Role </td><td><SELECT name='macRoleName'";
if(!WebUtil.isLicenseKeyInstalled(WebUtil.WLAN_SGW))
this.htmltext+=" disabled ";
this.htmltext+=">";
for ( n = 1; n < tableNode1.childNodes.length; n++)
{
var myRoleValue = tableNode1.childNodes[n].childNodes[0].firstChild.nodeValue;
if ( myRoleValue == auth.others.macRole )
{
this.htmltext+="<option value='"+myRoleValue+"' selected>"+myRoleValue+"</option>";
}
else
this.htmltext+="<option value='"+myRoleValue+"'>"+myRoleValue+"</option>";
}
this.htmltext+="</SELECT>";
this.htmltext+="<tr align='left'" + remove2 +"><td class='labelcell'>Authentication Failure Threshold for Station Blacklisting </td><td> <input type='text' name='failure' value=" + auth.others.failure + " size='5'> (0 disables blacklisting) </td></tr>";
this.htmltext+="</tbody></table></tr>";
this.htmltext+="";
this.htmltext+="<tr><div id='authServerTable'></div></tr>";
this.htmltext+="</div>";
this.htmltext+="</table>";
this.htmltext+=WebUtil.showApplyCommandBar("","MacAuth.toggleCommands(this)","MacAuth.applyMACAddress()",WebUtil.isMaster());
this.htmltext+="</div>";
var vm = WebUtil.show ('displayArea', true);
vm.innerHTML=this.htmltext;
MacAuth.authServerTable();
MacAuth.cmdStatus();
WebUtil.stopWait();
}
this.addAuthServerFromList = function()
{
var authServer = "";
var serverType = "";
var ipAddr = "";
var displayCombo = "";
var authServerFlag = false;
this.htmltext = "";
this.htmltext += "<br><table>";
this.htmltext+="<tr><td colspan='2'><div class='containerheader' align='left'><h3>Choose an Authentication Server</h3></div></td></tr>";
this.htmltext += "<tr><td><SELECT name=\"authServerName\">";
var myDoc = WebUtil.execXml (WebUtil.execCommandContextXml + "?show aaa auth-server");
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
for ( n = 1; n < tableNode.childNodes.length; n++)
{
authServer = tableNode.childNodes[n].childNodes[1].firstChild.nodeValue;
for ( m = 1; m < auth.mac.length; m++ )
{
if(auth.mac[m]==null) continue;
if ( auth.mac[m].macName == authServer )
{
authServerFlag = true;
break;
}
}
if ( authServerFlag == true )
{
authServerFlag = false;
continue;
}
serverType = tableNode.childNodes[n].childNodes[2].firstChild.nodeValue;
ipAddr = tableNode.childNodes[n].childNodes[3].firstChild.nodeValue;
displayCombo = authServer+"(Server Type:"+serverType+", IP Address:"+ipAddr+")";
this.htmltext += "<option value='"+authServer+"'>"+displayCombo+"</option>";
}
this.htmltext += "</SELECT></td><td>&nbsp;&nbsp;<input type=\"button\" name=\"add\" "+WebUtil.isMaster()+" value=\"Add\" class=\"button\" onclick=\"MacAuth.addAuthServerToMAC()\" align=\"left\">&nbsp;<input type=\"button\" name=\"cancel\" value=\"Cancel\" class=\"button\" onclick=\"MacAuth.cancelAuthServerToMAC()\" align=\"left\"></td></tr></table>";
var x=document.getElementById ('authServerFromList');
x.innerHTML=this.htmltext;
}
this.cancelAuthServerToMAC = function()
{
this.htmltext = "";
this.htmltext+="<table><tr><td colspan=\"6\"><input type=\"button\" name=\"add\" "+WebUtil.isMaster()+" value=\"Add\" class=\"button\" onclick=\"MacAuth.addAuthServerFromList()\" align=\"left\">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</td></tr></table>";
var x=document.getElementById ('authServerFromList');
x.innerHTML=this.htmltext;
}
this.addAuthServerToMAC = function()
{
var vm;
var authServer;
var authServerName;
var authServerNameFlag = false;
var aCmd = "";
vm = document.getElementsByName('authServerName')[0];
if(vm.value == null)
{
alert("Enter a valid .");
return;
}
authServerName = vm.value;
for ( n = 1; n < auth.mac.length; n++ )
{
if ( auth.mac[n] == null )
continue;
if ( auth.mac[n].macName == authServerName )
{
authServerNameFlag = true;
break;
}
}
if ( authServerNameFlag == true )
{
alert("This authentication Server is part of MAC Authentication.");
return;
}
var myDoc = WebUtil.execXml (WebUtil.execCommandContextXml + "?show aaa auth-server");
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
var m = 0;
for ( m = 1; m < tableNode.childNodes.length; m++)
{
if ( authServerName == tableNode.childNodes[m].childNodes[1].firstChild.nodeValue )
{
break;
}
}
n = auth.mac.length;
auth.mac[n] = new Object();
auth.mac[n].macPri = tableNode.childNodes[m].childNodes[0].firstChild.nodeValue;
auth.mac[n].macName = tableNode.childNodes[m].childNodes[1].firstChild.nodeValue;
auth.mac[n].macType = tableNode.childNodes[m].childNodes[2].firstChild.nodeValue;
auth.mac[n].macIPAddr = tableNode.childNodes[m].childNodes[3].firstChild.nodeValue;
auth.mac[n].macAuthPort = tableNode.childNodes[m].childNodes[4].firstChild.nodeValue;
auth.mac[n].macStatus = tableNode.childNodes[m].childNodes[5].firstChild.nodeValue;
auth.mac[n].macInService = tableNode.childNodes[m].childNodes[6].firstChild.nodeValue;
if (tableNode.childNodes[m].childNodes[7].firstChild)
{
auth.mac[n].macApplied = tableNode.childNodes[m].childNodes[7].firstChild.nodeValue;
}
else
{
auth.mac[n].macApplied = "none";
}
MacAuth.authServerTable();
}
this.moveMac = function (count, upDown)
{
var aCmd = "";
var tempObj = new Object;
var myTemp = 0;
var nullCount = 0;
var myCount = count.valueOf();
tempObj = auth.mac[myCount];
if ( upDown == "UP" )
{
while ( (myCount - ++nullCount) > 0 )
{
if ( auth.mac[myCount - nullCount] == null )
continue;
else
break;
}
if ( myCount - nullCount > 0 )
{
myTemp = myCount - nullCount;
auth.mac[myCount] = auth.mac[myTemp];
}
else
{
alert("This already has the highest Priority.");
return;
}
}
else if ( upDown == "DOWN" )
{
while ( (parseInt(myCount) + ++nullCount) < auth.mac.length )
{
if ( auth.mac[parseInt(myCount) + nullCount] == null )
continue;
else
break;
}
if ( parseInt(myCount) + nullCount < auth.mac.length )
{
myTemp = parseInt(myCount) + nullCount;
auth.mac[myCount] = auth.mac[myTemp];
}
else
{
alert("This already has the lowest Priority.");
return;
}
}
auth.mac[myTemp] = tempObj;
tempObj = null;
MacAuth.authServerTable();
}
this.applyMACAddress = function ()
{
var vm;
var macMode = "";
var macModeSt = "";
var macRoleName = "";
var myMacRoleNameFlag = false;
var aCmds = new Array();
vm = document.getElementsByName('macRoleName')[0];
if(vm.value == null) {
alert("Enter a valid RTS Threshold.");
return; }
macRoleName = vm.value;
vm = document.getElementsByName('macMode')[0];
if( vm.checked )
macMode = vm.value;
else macMode = "disable";
if ( macMode != "" )
if ( auth.others.macMode != macMode )
aCmds[aCmds.length] = "aaa mac-authentication mode "+macMode;
if ( auth.others.macRole != macRoleName )
aCmds[aCmds.length] = "aaa mac-authentication default-role \""+macRoleName+"\"";
vm = document.getElementsByName('failure')[0];
if(auth.others.failure!=vm.value)
aCmds[aCmds.length] = "aaa mac-authentication max-authentication-failures "+vm.value;
for ( n = 1; n < auth.mac.length; n++ )
{
if ( n < oldAuth.mac.length )
{
if ( auth.mac[n] == null )
{
aCmds[aCmds.length] = "no aaa mac-authentication auth-server \""+oldAuth.mac[n].macName+"\"";
continue;
}
if ( auth.mac[n].macName != oldAuth.mac[n].macName )
{
if ( n < 11 )
aCmds[aCmds.length] = "aaa mac-authentication auth-server \""+auth.mac[n].macName+"\" position "+n;
else aCmds[aCmds.length] = "aaa mac-authentication auth-server \""+auth.mac[n].macName+"\"";
}
}
else if ( n >= oldAuth.mac.length )
{
if ( auth.mac[n] != null )
aCmds[aCmds.length] = "aaa mac-authentication auth-server \""+auth.mac[n].macName+"\"";
}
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
alert("Error adding Authentication MAC policy : " + WebUtil.isError(dataNode));
msgFlag = false;
}
}
if ( msgFlag == "NULL" )
msgFlag = true;
this.msgFlagCount = 1;
originalCount = 0;
MacAuth.macAddress();
}
if ( globalCommandsFlag == "TRUE" )
{
globalCmds = aCmds;
globalCommandsFlag = "FALSE";
}
}
this.deleteMac = function (myMacCount)
{
if(!confirm("Are you sure you want to delete the authentication server?"))
return;
auth.mac[myMacCount] = null;
MacAuth.authServerTable();
}
this.addMac = function (myCount)
{
var myCount = 0;
auth.mac[myCount] = new Object();
auth.mac[myCount].macPri = "";
auth.mac[myCount].macName = "";
auth.mac[myCount].macType = "";
auth.mac[myCount].macIPAddr = "";
auth.mac[myCount].macAuthPort = "";
auth.mac[myCount].macStatus = "";
auth.mac[myCount].macInService = "";
auth.mac[myCount].macApplied = "";
this.htmltext="<div id='status'> </div>";
this.htmltext+="<h2 class='sectiontitle' align='left'><em> Security > Authentication Methods > MAC Address > </em>Add New MAC</h2>";
this.htmltext+="<div class='genericcontainer'>";
this.htmltext+="<table class='datatable' cellspacing=0 cellpadding=10 ><tbody>" ;
this.htmltext+="<tr><td class=\"labelcell\">Status </td><td><input type=\"checkbox\"  class=\"radiocheckbox\" name=\"macStatus\" value=\"enable\" align=\"left\" checked></td></tr>";
this.htmltext+="<tr><td class=\"labelcell\">In Service </td><td><input type=\"checkbox\"  class=\"radiocheckbox\" name=\"macInService\" value=\"enable\" align=\"left\" checked></td></tr>";
this.htmltext+="<tr><td class=\"labelcell\">Name </td><td><input type='textbox' size='15' name='macName' value=''></td></tr>";
this.htmltext+="<tr><td class=\"labelcell\">IP Address </td><td><input type='textbox' size='15' name='macIPAddress' value=''></td></tr>";
this.htmltext+="<tr><td class=\"labelcell\">Authentication Port </td><td><input type='textbox' size='15' name='macAuthenticationPort' value=''></td></tr>";
this.htmltext+="<tr><td class=\"labelcell\">Priority </td><td><input type='textbox' size='15' name='macPriority' value=''></td></tr>";
this.htmltext+="<tr align='right'><td colspan='2 align='right'> <input type='button' class='button' value='Apply' "+WebUtil.isMaster()+" onclick=\"MacAuth.addMACAddress(\'"+myCount+"', 'add')\"> <input type='button' value='Ok' class='button' "+WebUtil.isMaster()+" onclick=\"MacAuth.addMACAddress(\'"+myCount+"', 'OK')\"></td></tr>";
this.htmltext+="</tbody></table></div>";
this.htmltext+="<div id='commandStatus'></div>";
this.htmltext+="<div id=\"togglecommands\">";
this.htmltext+="<br><div id=\"commands-container\">";
this.htmltext+="<div class=\"containerheader\"><h3>Commands</h3><a href=\"javascript:void(0);\" onclick=\"MacAuth.toggleCommands(this, 'MAC', \'"+myCount+"');\">View Commands</a></div>";
this.htmltext+="<div id=\"commands\"></div>";
this.htmltext+="</div></div>";
var vm = WebUtil.show ('displayArea', true);
vm.innerHTML=this.htmltext;
MacAuth.cmdStatus();
WebUtil.stopWait();
}
this.editMac = function (myCount)
{
var macStatusSt = "";
var macInServiceSt = "";
macPri = auth.mac[myCount].macPri;
macName = auth.mac[myCount].macName;
macType = auth.mac[myCount].macType;
macIPAddr = auth.mac[myCount].macIPAddr;
macAuthPort = auth.mac[myCount].macAuthPort;
macStatus = auth.mac[myCount].macStatus;
macInService = auth.mac[myCount].macInService;
if ( macStatus == "Enabled" )
macStatusSt = "checked";
if ( macInService == "Yes" )
macInServiceSt = "checked";
this.htmltext="<div id='status'> </div>";
this.htmltext+="<h2 class='sectiontitle' align='left'><em> Security > Authentication Methods > MAC Address > </em>Add New MAC</h2>";
this.htmltext+="<div class='genericcontainer'>";
this.htmltext+="<table class='datatable' cellspacing=0 cellpadding=10 ><tbody>" ;
this.htmltext+="<tr><td class=\"labelcell\">Status </td><td><input type=\"checkbox\"  class=\"radiocheckbox\" name=\"macStatus\" value=\"enable\" align=\"left\" "+macStatusSt+"></td></tr>";
this.htmltext+="<tr><td class=\"labelcell\">In Service </td><td><input type=\"checkbox\"  class=\"radiocheckbox\" name=\"macInService\" value=\"enable\" align=\"left\" "+macInServiceSt+"></td></tr>";
this.htmltext+="<tr><td class=\"labelcell\">Name </td><td><input type='textbox' size='15' name='macName' value=\'"+macName+"'></td></tr>";
this.htmltext+="<tr><td class=\"labelcell\">IP Address </td><td><input type='textbox' size='15' name='macIPAddress' value=\'"+macIPAddr+"'></td></tr>";
this.htmltext+="<tr><td class=\"labelcell\">Authentication Port </td><td><input type='textbox' size='15' name='macAuthenticationPort' value=\'"+macAuthPort+"'></td></tr>";
this.htmltext+="<tr><td class=\"labelcell\">Priority </td><td><input type='textbox' size='15' name='macPriority' value=\'"+macPri+"'></td></tr>";
this.htmltext+="<tr align='right'><td colspan='2 align='right'> <input type='button' class='button' value='Apply' "+WebUtil.isMaster()+" onclick=\"MacAuth.addMACAddress(\'"+myCount+"', 'add')\"> <input type='button' value='Ok' class='button' "+WebUtil.isMaster()+" onclick=\"MacAuth.addMACAddress(\'"+myCount+"', 'OK')\"></td></tr>";
this.htmltext+="</tbody></table></div>";
this.htmltext+="<div id='commandStatus'></div>";
this.htmltext+="<div id=\"togglecommands\">";
this.htmltext+="<br><div id=\"commands-container\">";
this.htmltext+="<div class=\"containerheader\"><h3>Commands</h3><a href=\"javascript:void(0);\" onclick=\"MacAuth.toggleCommands(this, 'MAC', \'"+myCount+"');\">View Commands</a></div>";
this.htmltext+="<div id=\"commands\"></div>";
this.htmltext+="</div></div>";
var vm = WebUtil.show ('displayArea', true);
vm.innerHTML=this.htmltext;
MacAuth.cmdStatus();
WebUtil.stopWait();
}
this.addMACAddress = function (myCount, myFunc)
{
var vm;
var macStatus = "";
var macTempStatus = "";
var macInService = "";
var macTempInService = "";
var macName = "";
var macIPAddress = "";
var macAuthPort = "";
var macApplied = "";
var macPriority = "";
var macServerName = "";
var myServer = "";
var myServerType = "";
var myServerTypeFlag = false;
var aCmds = new Array();
vm = document.getElementsByName('macName')[0];
if(vm.value == null) {
alert("Enter a valid RTS Threshold.");
return; }
macName = vm.value;
vm = document.getElementsByName('macIPAddress')[0];
if(vm.value == null) {
alert("Enter a valid RTS Threshold.");
return; }
macIPAddress = vm.value;
vm = document.getElementsByName('macAuthenticationPort')[0];
if(vm.value == null) {
alert("Enter a valid RTS Threshold.");
return; }
macAuthPort = vm.value;
vm = document.getElementsByName('macPriority')[0];
if(vm.value == null) {
alert("Enter a valid RTS Threshold.");
return; }
macPriority = vm.value;
vm = document.getElementsByName('macStatus')[0];
if( vm.checked )
macStatus = vm.value;
else macStatus = "disable";
vm = document.getElementsByName('macInService')[0];
if( vm.checked )
macInService = vm.value;
else macInService = "disable";
var myDoc = WebUtil.execXml (WebUtil.execCommandContextXml + "?show aaa auth-server");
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
for ( n = 1; n < tableNode.childNodes.length; n++)
{
if ( tableNode.childNodes[n].childNodes[1].firstChild.nodeValue == macName )
{
myServerType = tableNode.childNodes[n].childNodes[2].firstChild.nodeValue;
myServerTypeFlag = true;
break;
}
}
if ( myServerTypeFlag == false )
{
alert("Authentication server specified doesn't exist.");
return;
}
if ( myServerType == "Local" )
myServer = "localdb-server";
else if ( myServerType == "Radius" )
myServer = "radius-server";
else if ( myServerType == "Ldap" )
myServer = "ldap-server";
if (( auth.mac[myCount].macStatus == "Enabled" ) || ( auth.mac[myCount].macStatus == "enable" ))
macTempStatus = "enable";
else if (( auth.mac[myCount].macStatus == "Disabled" ) || ( auth.mac[myCount].macStatus == "disable" ))
macTempStatus = "disable";
if ( auth.mac[myCount].macInService == "Yes" )
macTempInService = "enable";
else if ( auth.mac[myCount].macInService == "No" )
macTempInService = "disable";
if (( myServer == "radius-server" ) || ( myServer == "localdb-server" ) || ( myServer == "ldap-server" ))
{
if ( auth.mac[myCount].macName != macName )
aCmds[aCmds.length] = "aaa mac-authentication auth-server \""+macName+"\"";
if ( macPriority != "" )
if (auth.mac[myCount].macPri != macPriority)
aCmds[aCmds.length] = "aaa mac-authentication auth-server \""+macName+"\" position "+macPriority;
if ( macStatus != "" )
if (macTempStatus != macStatus )
aCmds[aCmds.length] = "aaa mac-authentication mode "+macStatus;
if ( macIPAddress != "" )
if (auth.mac[myCount].macIPAddr != macIPAddress )
aCmds[aCmds.length] = "aaa "+myServer+" "+macName+" host "+macIPAddress;
}
if (( myServer == "radius-server" ) || ( myServer == "ldap-server" ))
{
if ( macInService == "enable" )
if ( macTempInService != macInService )
aCmds[aCmds.length] = "aaa "+myServer+" "+macName+" inservice";
if ( macAuthPort != "" )
if ( auth.mac[myCount].macAuthPort != macAuthPort)
aCmds[aCmds.length] = "aaa "+myServer+" "+macName+" authport "+macAuthPort;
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
alert("Error adding Authentication MAC policy : " + WebUtil.isError(dataNode));
msgFlag = false;
}
}
if ( msgFlag == "NULL" )
msgFlag = true;
this.msgFlagCount = 1;
if ( myFunc == "OK" )
MacAuth.macAddress();
else if ( myFunc == "add" )
MacAuth.cmdStatus();
}
if ( globalCommandsFlag == "TRUE" )
{
globalCmds = aCmds;
globalCommandsFlag = "FALSE";
}
}
this.getHeaderHTML=function(val)
{
var onex = "";
var vpn = "";
var web = "";
var mac = "";
var sta = "";
var ssid = "";
var ltwo = "";
var ladv = "";
var gen = "";
this.htmltext="<div id='tabscontainer'>";
this.htmltext+="<ul id='tablist'>";
if ( val == 'ONEX' )
onex = " class=active";
else if ( val == 'VPN' )
vpn = " class=active";
else if ( val == 'WEB' )
web = " class=active";
else if ( val == 'MAC' )
mac = " class=active";
else if ( val == 'STA' )
sta = " class=active";
else if ( val == 'SSID' )
ssid = " class=active";
else if ( val == 'LTWO' )
ltwo = " class=active";
else if ( val == 'LADV' )
ladv= " class=active";
else if ( val == 'GEN' )
gen = " class=active";
if (!(WebUtil.isLicenseKeyInstalled(WebUtil.WLAN_SW)))
{
}
else
this.htmltext+="<li id='nav-2'><a"+onex+" href='/screens/switch/config_sec_authmethods.html'>802.1x</a>";
if(WebUtil.isLicenseKeyInstalled(WebUtil.VPN)
|| WebUtil.isLicenseKeyInstalled(WebUtil.WLAN_REMOTE_AP))
{
this.htmltext+="<li id='nav-3'><a"+vpn+" href='javascript:void(VpnAuth.macAddress())'>VPN</a>";
}
this.htmltext+="<li id='nav-4'><a"+web+" href='javascript:void(CpAuth.macAddress())'>Captive Portal</a>";
this.htmltext+="<li id='nav-5'><a"+mac+" href='javascript:void(MacAuth.macAddress())'>MAC Address</a>";
if(WebUtil.isLicenseKeyInstalled(WebUtil.WLAN_SGW))
this.htmltext+="<li id='nav-6'><a"+sta+" href='javascript:void(StatefulDot1xAuth.macAddress())'>Stateful 802.1x</a>";
if(WebUtil.isLicenseKeyInstalled(WebUtil.WLAN_SGW))
this.htmltext+="<li id='nav-7'><a"+ssid+" href='javascript:void(SSIDAuth.getConfigHTML())'>SSID</a>";
if(WebUtil.isLicenseKeyInstalled(WebUtil.WLAN_SGW))
this.htmltext+="<li id='nav-8'><a"+ltwo+" href='javascript:void(L2EncAuth.getConfigHTML())'>L2 Encryption</a>";
if(WebUtil.isLicenseKeyInstalled(WebUtil.WLAN_SGW))
this.htmltext+="<li id='nav-8'><a"+ladv+" href='javascript:void(AdvAuth.getConfigHTML())'>Advanced</a>";
this.htmltext+="</li></ul>";
return this.htmltext;
}
this.toggleCommands = function(srcElt)
{
var text = "";
var myTemp = 0;
if ( globalCommandsFlag == "FALSE" )
{       globalCommandsFlag = "TRUE";    }
else {  globalCommandsFlag = "FALSE";   }
if ( globalCommandsFlag == "TRUE" )
{
MacAuth.applyMACAddress();
}
if (globalCmds.length > 0 ) {
for ( myTemp = 0; myTemp < globalCmds.length; myTemp++ )
text += globalCmds[myTemp] + "<br>";
} else { text += "No Changes Made." + "<br>"; }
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
this.cmdStatus = function()
{
var Color = "";
var Message = "";
var tableHTML = "";
if ( this.msgFlagCount )
{
if ( msgFlag )
{
Message = posMsg;
Color = "blue"
tableHTML += "<font color="+Color+" size ='2'> "+ Message ;
}
if ( !msgFlag )
{
Message = negMsg;
Color = "red";
tableHTML += "<font color="+Color+" size = '2'> "+Message;
}
}
msgFlag = "NULL";
this.msgFlagCount = 0;
var vm = document.getElementById ('result');
vm.innerHTML = tableHTML;
}
}
MacAuth = new MacAuth();
function CpAuth ()
{
var auth = new Object();
var oldAuth = new Object();
var globalCommandsFlag = "FALSE";
var globalCmds = new Array();
var applyCmds = new Array();
var msgFlag = "NULL";
var posMsg = "Configuration has been changed successfully";
var negMsg = "Configuration changes NOT successful";
var originalCount = 0;
this.ecp= new Array();
this.ecpcmds= new Array();
this.ecpdcmds= new Array();
this.macOriginalAddress = function()
{
var modeValue = "";
var roleValue = "";
var modeState = "";
var testValue = "";
var macPri = "";
var macName = "";
var macType = "";
var macIPAddr = "";
var macAuthPort = "";
var macStatus = "";
var macInService = "";
var macApplied = "";
var index = -1;
auth.others = new Object();
auth.mac = new Array();
oldAuth.mac = new Array();
var tableNode = null;
this.rolenode= null;
var myDoc = WebUtil.execXml (WebUtil.execCommandContextXml + "?show aaa captive-portal");
var dataNode = null;
if (myDoc != null)
dataNode = WebUtil.getResult(myDoc);
if (WebUtil.isError (dataNode))
{
alert("Error accessing the Value Pair: "+WebUtil.isError(dataNode));
WebUtil.stopWait();
return;
}
testValue = dataNode.childNodes[0].firstChild.nodeValue;
index = testValue.lastIndexOf(".");
if ( index != -1 )
{
testValue = testValue.substring(index+1);
roleValue =  JsspCore.trim(testValue);
}
auth.others.macRole = roleValue;
var rolevar=dataNode.childNodes[0];
var roleval=rolevar.firstChild.nodeValue;
var index=roleval.lastIndexOf('.');
auth.others.role=JsspCore.trim(roleval.substring(index+1));
var guest_logonvar=dataNode.childNodes[1];
var guest_logonval=guest_logonvar.firstChild.nodeValue;
var index=guest_logonval.lastIndexOf('.');
auth.others.guest_logon=guest_logonval.substring(index+1);
var user_logonvar=dataNode.childNodes[2];
var user_logonval=user_logonvar.firstChild.nodeValue;
var index=user_logonval.lastIndexOf('.');
auth.others.user_logon=user_logonval.substring(index+1);
var delayvar=dataNode.childNodes[3];
var delayval=delayvar.firstChild.nodeValue;
var index=delayval.lastIndexOf('.');
var delayvarint=delayval.substring(index+1);
var index=delayvarint.indexOf('s');
auth.others.delay=delayvarint.substring(1,index-1);
var welcome_pagevar=dataNode.childNodes[4];
var welcome_pageval=welcome_pagevar.firstChild.nodeValue;
var index=welcome_pageval.lastIndexOf('..');
index =index+2;
auth.others.welcome_page=welcome_pageval.substring(index+1);
var logout_windowvar=dataNode.childNodes[5];
var logout_windowval=logout_windowvar.firstChild.nodeValue;
var index=logout_windowval.lastIndexOf('.');
auth.others.logout_window=logout_windowval.substring(index+1);
var authentication_protocolvar=dataNode.childNodes[6];
var authentication_protocolval=authentication_protocolvar.firstChild.nodeValue;
var index=authentication_protocolval.lastIndexOf('.')
auth.others.authentication_protocol=authentication_protocolval.substring(index+1);
var wait_rangevar=dataNode.childNodes[7];
var wait_rangeval=wait_rangevar.firstChild.nodeValue;
var index=wait_rangeval.lastIndexOf('.')
var wait_rangeint=wait_rangeval.substring(index+1);
var index=wait_rangeint.indexOf('s');
var wait_range_final=wait_rangeint.substring(1,index-1);
var index=wait_range_final.indexOf('-');
auth.others.wait_range_min=wait_range_final.substring(0,index);
auth.others.wait_range_max=wait_range_final.substring(index+1,wait_range_final.length);
var cpu_utilizationvar=dataNode.childNodes[8];
var cpu_utilizationval=cpu_utilizationvar.firstChild.nodeValue;
var index=cpu_utilizationval.lastIndexOf('.')
auth.others.cpu_utilization=cpu_utilizationval.substring(index+1);
var failure=dataNode.childNodes[9];
var failureval=failure.firstChild.nodeValue;
var index=failureval.lastIndexOf('.')
auth.others.failure=failureval.substring(index+2,failureval.length);
var dn = dataNode.getElementsByTagName("data");
var showfqdnval=WebUtil.nodeToString(dn[12]);
auth.others.showfqdn=(showfqdnval.match("No"))? false:true;
var login_pageval=WebUtil.nodeToString(dn[13]);
var index=login_pageval.lastIndexOf('..');
index =index+2;
auth.others.login_page=login_pageval.substring(index+1);
var sygateval=WebUtil.nodeToString(dn[14]);
auth.others.sygatesupport=(sygateval.match("No"))? false:true;
var sygateval=WebUtil.nodeToString(dn[15]);
var index=sygateval.lastIndexOf('.')
auth.others.sygaterole=sygateval.substring(index+2);
auth.others.essidlist= new Array();
var essidval=WebUtil.nodeToString(dn[19]);
var u=essidval.indexOf('"');
if(u != -1) {
u -= 1;
var e= essidval.substr(u).split(" ");
for(i= 0; i < e.length; i++) {
if("" != e[i])
auth.others.essidlist[auth.others.essidlist.length]= e[i].slice(1,e[i].length-1);
}
}
auth.others.newessidlist= new Array();
auth.others.delessidlist= new Array();
if (!(WebUtil.isLicenseKeyInstalled(WebUtil.WLAN_SGW)))
{
auth.others.ssidlist= new Array();
var ssidval=WebUtil.nodeToString(dn[21]);
var u=ssidval.indexOf('"');
if(u != -1) {
u -= 1;
var e= ssidval.substr(u).split(" ");
for(i= 0; i < e.length; i++) {
if("" != e[i])
{
buf="";
for (var j=i; j<e.length; j++) {
buf += e[j];
if (e[j].substr(e[j].length-1)=="\"")
break;
buf += " ";
}
i=j;
auth.others.ssidlist[auth.others.ssidlist.length]= buf.slice(1,buf.length-1);
}
}
}
auth.others.newssidlist= new Array();
auth.others.delssidlist= new Array();
var proxyinfo=WebUtil.nodeToString(dn[22]);
var re = new RegExp("Proxy \.*\ (.*):(.*)");
if (proxyinfo.match(re)) {
auth.others.proxy_host_ip = RegExp.$1;
auth.others.proxy_host_port = RegExp.$2;
} else {
auth.others.proxy_host_ip = "";
auth.others.proxy_host_port = "";
}
}
for ( n = 0; n < dataNode.childNodes.length; n++ )
{
if ( dataNode.childNodes[n].nodeName == 't')
tableNode = dataNode.childNodes[n];
}
if ( tableNode.childNodes.length <= 1 )
{
auth.mac[0] = new Object();
oldAuth.mac[0] = new Object();
auth.mac[0] = null;
oldAuth.mac[0] = null;
}
for ( n = 1; n < tableNode.childNodes.length; n++ )
{
var macTable = tableNode.childNodes[n];
macPri = macTable.childNodes[0].firstChild.nodeValue;
macName = macTable.childNodes[1].firstChild.nodeValue;
macType = macTable.childNodes[2].firstChild.nodeValue;
macIPAddr = macTable.childNodes[3].firstChild.nodeValue;
macAuthPort = macTable.childNodes[4].firstChild.nodeValue;
macStatus = macTable.childNodes[5].firstChild.nodeValue;
macInService = macTable.childNodes[6].firstChild.nodeValue;
if (macTable.childNodes[7].firstChild)
{
macApplied = macTable.childNodes[7].firstChild.nodeValue;
}
else
{
macApplied = "none";
}
auth.mac[n] = new Object();
auth.mac[n].macPri = macPri;
auth.mac[n].macName = macName;
auth.mac[n].macType = macType;
auth.mac[n].macIPAddr = macIPAddr;
auth.mac[n].macAuthPort = macAuthPort;
auth.mac[n].macStatus = macStatus;
auth.mac[n].macInService = macInService;
auth.mac[n].macApplied = macApplied;
oldAuth.mac[n] = new Object();
oldAuth.mac[n].macPri = macPri;
oldAuth.mac[n].macName = macName;
oldAuth.mac[n].macType = macType;
oldAuth.mac[n].macIPAddr = macIPAddr;
oldAuth.mac[n].macAuthPort = macAuthPort;
oldAuth.mac[n].macStatus = macStatus;
oldAuth.mac[n].macInService = macInService;
oldAuth.mac[n].macApplied = macApplied;
}
}
this.essidAddDone= function(name)
{
if (name == "essidname") {
essidlist=auth.others.essidlist;
newessidlist=auth.others.newessidlist;
delessidlist=auth.others.delessidlist;
} else if (name == "ssidname") {
essidlist=auth.others.ssidlist;
newessidlist=auth.others.newssidlist;
delessidlist=auth.others.delssidlist;
} else {
return;
}
var e= document.getElementsByName(name)[0].value;
if(!e || "" == e) {
alert("Enter Valid ESSID Name");
return;
}
for(var i= 0; i < essidlist.length; i++) {
if(essidlist[i] == e) {
alert("ESSID has already been configured");
return;
}
}
for(var i= 0; i < newessidlist.length; i++) {
if(newessidlist[i] == e) {
alert("ESSID has already been configured");
return;
}
}
for(var i= 0; i < delessidlist.length; i++) {
if(delessidlist[i] == e) {
delessidlist[i]= null;
break;
}
}
newessidlist[newessidlist.length]= e;
this.macAddress();
}
this.addEssid= function(name, addrowname)
{
var s= "<table class='datatable'><tbody><tr><td class='labelcell'>ESSID</td><td><input type='text' name='"+name+"' value=''></td></tr>";
s += "<tr><td align='right'><input type='button' class='button' name='essidDone' onClick='CpAuth.essidAddDone(\""+name+"\")' value='Done'>&nbsp;<input type='button' class='button' name='essidCancel' onClick='CpAuth.macAddress()' value='Cancel'></td></tr></tbody></table>";
var vm= document.getElementById(addrowname);
vm.innerHTML = s;
vm.display= '';
}
this.delEssid= function(name)
{
if (name == "w2wroam") {
essidlist=auth.others.essidlist;
newessidlist=auth.others.newessidlist;
delessidlist=auth.others.delessidlist;
} else {
essidlist=auth.others.ssidlist;
newessidlist=auth.others.newssidlist;
delessidlist=auth.others.delssidlist;
}
var esel= document.getElementsByName(name)[0];
for(var j= 0; j < esel.options.length; j++) {
if(esel.options[j].selected) {
var found= false;
var e= esel.options[j].value;
for(var i= 0; i < essidlist.length; i++) {
if(essidlist[i] == e) {
essidlist[i]= null;
found= true;
break;
}
}
if(!found) {
for(var i= 0; i < newessidlist.length; i++) {
if(newessidlist[i] == e) {
newessidlist[i]= null;
found= true;
break;
}
}
}
delessidlist[delessidlist.length]= e;
}
}
this.macAddress();
}
this.authServerTable = function()
{
ArciNavList.setActive('AuthServers');
this.htmltext = "";
this.htmltext+="<table class='datatable'><tbody>";
this.htmltext+="<tr align=\"center\"><td colspan=\"6\"><div class='containerheader' align='left'><h3>Authentication Servers</h3></div></td></tr>";
this.htmltext+="<tr><th>Name</th><th>Type</th><th>IP Address</th><th>Authentication Port</th><th>Status</th><th>Actions</th></tr>";
for ( n = 1; n < auth.mac.length; n++ )
{
if ( auth.mac[n] == null )
continue;
this.htmltext+="<tr><td>"+auth.mac[n].macName+"</td><td>"+auth.mac[n].macType+"</td><td>"+auth.mac[n].macIPAddr+"</td><td>"+auth.mac[n].macAuthPort+"</td><td>"+auth.mac[n].macStatus+"</td>";
this.htmltext+="<td><input type=\"button\" "+WebUtil.isMaster()+" name=\"delete\" value=\"Delete\" class=\"button\" onclick=\"CpAuth.deleteMac('"+n+"')\" align=\"left\">&nbsp;<input type=\"button\"  class='button' "+WebUtil.isMaster()+" value='&#9650' OnClick=\"javascript:void(CpAuth.moveMac('"+n+"', 'UP'))\">&nbsp;<input type='button' class='button' value='&#9660' "+WebUtil.isMaster()+" OnClick=\"javascript:void(CpAuth.moveMac('"+n+"', 'DOWN'))\"></td></tr>";
}
this.htmltext+="<br><br><tr align=\"right\"><td colspan=\"3\" align=\"left\"><div id='authServerFromList'><input type=\"button\" name=\"add\" value=\"Add\" "+WebUtil.isMaster()+" class=\"button\" onclick=\"CpAuth.addAuthServerFromList()\" align=\"left\">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div></td></tr>";
this.htmltext+="</tbody></table>";
var x=document.getElementById ('authServerTable');
x.innerHTML=this.htmltext;
}
this.authConfig=function()
{
var remove2='';
if (!(WebUtil.isLicenseKeyInstalled(WebUtil.WLAN_IDS)))
{
remove2=" style='display:none' ";
}
this.htmltext="<table class='datatable' cellspacing=0 cellpadding=10 >" ;
if(auth.others.guest_logon == ' Enabled')
this.htmltext+="<tr align='left'> <td class='labelcell'> Enable Guest Logon</td> <td> <input type = checkbox  "+WebUtil.isMaster()+" class='radiocheckbox'  name='GuestLogon' value='en' checked> </td></tr>" ;
else
this.htmltext+="<tr align='left'> <td class='labelcell'> Enable Guest Logon</td> <td> <input type = checkbox  "+WebUtil.isMaster()+" class='radiocheckbox'  name='GuestLogon' value='en'> </td></tr>" ;
if(auth.others.user_logon== ' Enabled')
this.htmltext+="<tr align='left'> <td class='labelcell'> Enable User Logon</td> <td> <input type = checkbox   "+WebUtil.isMaster()+" class='radiocheckbox' name='UserLogon' value='en' checked> </td></tr>" ;
else
this.htmltext+="<tr align='left'> <td class='labelcell'> Enable User Logon</td> <td> <input type = checkbox   "+WebUtil.isMaster()+" class='radiocheckbox' name='UserLogon' value='en' > </td></tr>" ;
if(auth.others.logout_window == ' Enabled')
this.htmltext+="<tr align='left'> <td class='labelcell'> Enable Logout Popup Window</td> <td> <input type = checkbox class='radiocheckbox'  "+WebUtil.isMaster()+" name='Logout' value='en' checked> </td></tr>" ;
else
this.htmltext+="<tr align='left'> <td class='labelcell'> Enable Logout Popup Window</td> <td> <input type = checkbox class='radiocheckbox' name='Logout'  "+WebUtil.isMaster()+" value='en'> </td></tr>" ;
if(auth.others.authentication_protocol ==' http')
this.htmltext+="<tr align='left'> <td class='labelcell'>  Protocol Type  </td> <td>  <input type = radio class='radiocheckbox' index='1' name='Protocol' value='en'  "+WebUtil.isMaster()+" checked>http  <input type = radio class='radiocheckbox' index='1'  "+WebUtil.isMaster()+" name='Protocol' value='de'>https  </td></tr>" ;
else
this.htmltext+="<tr align='left'> <td class='labelcell'>  Protocol Type  </td> <td>  <input type = radio  "+WebUtil.isMaster()+" class='radiocheckbox' index='1' name='Protocol' value='en'>http <input type = radio  "+WebUtil.isMaster()+" class='radiocheckbox' index='1' name='Protocol' value='de' checked>https  </td></tr>" ;
this.htmltext+="<tr align='left'> <td class='labelcell'>  Redirect Pause Time(secs)  </td> <td>  <input type=text name='Redirect' size='4'  "+WebUtil.isMaster()+" value='" + auth.others.delay +  "' > </td></tr>" ;
this.htmltext+="<tr align='left'> <td class='labelcell'>  Welcome Page Location </td> <td>  <input type=text name='Welcome' size='20' maxlength=128   "+WebUtil.isMaster()+" value='" + auth.others.welcome_page +  "' > </td></tr>" ;
this.htmltext+="<tr align='left'> <td class='labelcell'>  Login Page Location </td> <td>  <input type=text name='Login' size='20' maxlength=128   "+WebUtil.isMaster()+" value='" + auth.others.login_page +  "' > </td></tr>" ;
this.htmltext+="<tr align='left'> <td class='labelcell'>  Logon Wait Interval  </td> <td>  <input type=text name='wait_range_min' size='5'  "+WebUtil.isMaster()+" value='" + auth.others.wait_range_min +  "' > - <input type=text name='wait_range_max'  "+WebUtil.isMaster()+" size='5' value='" + auth.others.wait_range_max +  "' > seconds  </td></tr>" ;
this.htmltext+="<tr align='left'> <td class='labelcell'>  CPU Utilization Threshold  </td> <td>  <input type=text name='cpu_utilization' size='3'  "+WebUtil.isMaster()+" value='" + auth.others.cpu_utilization +  "' > %  </td></tr>" ;
this.htmltext+="<tr align='left'" + remove2 + "><td class='labelcell'>Authentication Failure Threshold for Station Blacklisting </td><td> <input type='text' name='failure' "+WebUtil.isMaster()+" value=" + auth.others.failure + " size='5'> (0 disables blacklisting) </td></tr>";
if(!WebUtil.isLicenseKeyInstalled(WebUtil.WLAN_SGW))
{
this.htmltext+="<tr align='left'><td class='labelcell'>Match ESSID List</td><td><select multiple name='ssids' "+WebUtil.isMaster()+">";
for(var i= 0; i < auth.others.ssidlist.length; i++) {
if(auth.others.ssidlist[i] && "" != auth.others.ssidlist[i])
this.htmltext += "<option value=\""+auth.others.ssidlist[i]+"\">"+WebUtil.sgmlEntityEncode(auth.others.ssidlist[i])+"</option>";
}
for(var i= 0; i < auth.others.newssidlist.length; i++) {
if(auth.others.newssidlist[i] && "" != auth.others.newssidlist[i])
this.htmltext += "<option value=\""+auth.others.newssidlist[i]+"\">"+WebUtil.sgmlEntityEncode(auth.others.newssidlist[i])+"</option>";
}
this.htmltext += "</select>&nbsp;<input type='button' class='button' name='ssidadd' value='Add' onClick='CpAuth.addEssid(\"ssidname\",\"addssidrow\")'"+WebUtil.isMaster()+">&nbsp;<input type='button' class='button' name='ssiddel' value='Delete' onClick='CpAuth.delEssid(\"ssids\")'"+WebUtil.isMaster()+"></td></tr>";
this.htmltext += "<tr><td colspan=2><div id='addssidrow' name='addssidrow' style.display='none'></div></td></tr>";
this.htmltext+="<tr align='left'> <td class='labelcell'>  Proxy Host : Port </td> <td>  <input type=text name='proxy_host_ip' size='15'  "+WebUtil.isMaster()+" value='" + auth.others.proxy_host_ip +  "' > : <input type=text name='proxy_host_port'  "+WebUtil.isMaster()+" size='5' value='" + auth.others.proxy_host_port +  "' > </td></tr>" ;
}
this.htmltext+="<tr align='left'><td class='labelcell'>Wired-to-Wireless Roaming ESSID List</td><td><select multiple name='w2wroam' "+WebUtil.isMaster()+">";
for(var i= 0; i < auth.others.essidlist.length; i++) {
if(auth.others.essidlist[i] && "" != auth.others.essidlist[i])
this.htmltext += "<option value=\""+auth.others.essidlist[i]+"\">"+WebUtil.sgmlEntityEncode(auth.others.essidlist[i])+"</option>";
}
for(var i= 0; i < auth.others.newessidlist.length; i++) {
if(auth.others.newessidlist[i] && "" != auth.others.newessidlist[i])
this.htmltext += "<option value=\""+auth.others.newessidlist[i]+"\">"+WebUtil.sgmlEntityEncode(auth.others.newessidlist[i])+"</option>";
}
this.htmltext += "</select>&nbsp;<input type='button' class='button' name='w2wadd' value='Add' onClick='CpAuth.addEssid(\"essidname\",\"addessidrow\")'"+WebUtil.isMaster()+">&nbsp;<input type='button' class='button' name='w2wdel' value='Delete' onClick='CpAuth.delEssid(\"w2wroam\")'"+WebUtil.isMaster()+"></td></tr>";
this.htmltext += "<tr><td colspan=2><div id='addessidrow' name='addessidrow' style.display='none'></div></td></tr>";
if (WebUtil.isLicenseKeyInstalled(WebUtil.ADV_AAA)) {
this.htmltext+="<tr class='darkrow'><td class=labelcell> Show FQDN List</td>";
this.htmltext+="<td><input type='checkbox' class='radiocheckbox' "+WebUtil.isMaster()+" name='showfqdn' ";
this.htmltext += (auth.others.showfqdn)? ' checked':'';
this.htmltext += "></td></tr>";
}
if (WebUtil.isLicenseKeyInstalled(WebUtil.REMEDIATION)) {
this.htmltext+="<tr><td colspan='2'><div class='genericcontainer'>";
this.htmltext+="<div class='containerheader'><h3>Sygate On-Demand Agent</h3></div>";
this.htmltext+="<table class='datatable'>";
this.htmltext+="<tr class='darkrow'><td class=labelcell> Enable Agent Support</td>";
this.htmltext+="<td><input type='checkbox' class='radiocheckbox' "+WebUtil.isMaster()+" name='sygatesupport' onClick='CpAuth.onSygateSupportMode()'";
this.htmltext += (auth.others.sygatesupport)? ' checked':'';
this.htmltext += "></td> </tr>";
var disabled= (WebUtil.isMaster() && auth.others.sygatesupport)? "" : " disabled";
this.htmltext+="<tr align='left'> <td class='labelcell'> Remediation failure role </td> <td> <select name='sygaterole' "+disabled+">";
if (!WebUtil.isLicenseKeyInstalled(WebUtil.WLAN_SGW)) {
this.htmltext+="<option value='denyall' selected> denyall </option>";
} else {
for ( n = 1; n < this.rolenode.childNodes.length; n++)
{
var myRoleValue = this.rolenode.childNodes[n].childNodes[0].firstChild.nodeValue;
if(myRoleValue == "stateful-dot1x" || myRoleValue== "trusted-ap" || myRoleValue== "ap-role")
continue;
if ( myRoleValue == auth.others.sygaterole )
{
this.htmltext+="<option value='"+myRoleValue+"' selected>"+myRoleValue+"</option>";
}
else
this.htmltext+="<option value='"+myRoleValue+"'>"+myRoleValue+"</option>";
}
}
this.htmltext += "</select></td></tr>" ;
}
this.htmltext+="</table></div></td></tr></table>";
var x=document.getElementById ('authConfig');
x.innerHTML=this.htmltext;
}
this.externalCP= function(query)
{
if(query) {
this.ecp= new Array();
var myDoc= WebUtil.execXml(WebUtil.execCommandContextXml+"?show aaa xml-api clients");
var dataNode = null;
if (myDoc != null)
dataNode = WebUtil.getResult(myDoc);
if (WebUtil.isError (dataNode))
{
alert("Error retrieving External CP clients: "+WebUtil.isError(dataNode));
WebUtil.stopWait();
return;
}
var tableNode = dataNode.childNodes[0];
for ( n = 1; n < tableNode.childNodes.length; n++)
{
var o= this.ecp[this.ecp.length]= new Object();
o.client= WebUtil.nodeToString(tableNode.childNodes[n].childNodes[0]);
o.key=  WebUtil.nodeToString(tableNode.childNodes[n].childNodes[1]);
o.newcl= false;
o.del= false;
}
}
var tableHTML = "<table class='datatable'><tbody>";
tableHTML += "<tr><td colspan='3'><div class='containerheader'><h3>External Captive Portal Clients</h3></div></td></tr>";
tableHTML += "<tr><th>Client IP</th><th>Key</th><th></th></tr>";
for(var n= 0; n < this.ecp.length; n++) {
if(this.ecp[n].del)
continue;
var o= this.ecp[n];
tableHTML += "<tr><td>"+o.client+"</td><td>*********</td><td><input class='button' type='button' name='ecpedit' onClick='CpAuth.ecpEditClient(\""+o.client+"\",\""+o.key+"\")' value= 'Edit' "+WebUtil.isMaster()+"> &nbsp;<input class='button' type='button' name='ecpdel' onClick='CpAuth.ecpDelClient(\""+o.client+"\")' value= 'Delete' "+WebUtil.isMaster()+"></td></tr>";
}
tableHTML += "<tr><td><input class='button' type='button' name='ecpadd' onClick='CpAuth.ecpEditClient(\"\",\"\")' value= 'Add' "+WebUtil.isMaster()+"></td></tr><tr><td></tbody></table><table class='datatable'><tr><td><div id='addeditecp' display.style='none'></div></td></tr></table>";
var div= WebUtil.show("authEcp", true);
div.innerHTML = tableHTML;
}
this.ecpEditClient = function(clip, key)
{
var disabled= ("" != clip)? " disabled":"";
var tableHTML = "<table class='datatable'><tbody>";
tableHTML += "<tr><td>Client IP Address</td><td>";
tableHTML += "<input class='text' type='text' size='10' name='ecpclip' value='"+clip+"' "+disabled+"></td></tr>";
tableHTML += "<tr><td>Key</td><td>";
tableHTML += "<input class='text' type='text' size='15' name='ecpkey' value='"+key+"'></td></tr>";
tableHTML += "<tr><td align='right'><input class='button' type='button' name='ecpDone' onClick='CpAuth.ecpDone(\""+clip+"\",\""+key+"\")' value='Done'>&nbsp;<input class='button' type='button' name='ecpCancel' onClick='WebUtil.show(\"addeditecp\", false)' value='Cancel'></td></tr></tbody></table>";
var div= WebUtil.show("addeditecp", true);
div.innerHTML = tableHTML;
}
this.ecpDone = function(clip, clkey)
{
var clientip= document.getElementsByName('ecpclip')[0].value;
var key= document.getElementsByName('ecpkey')[0].value;
var o= null;
if("" == clip) {
if("" == clientip) {
alert("Client IP is required");
return;
}
if("" != WebUtil.validateIP(clientip)) {
alert("Invalid Client IP");
return;
}
for(var i= 0; i < this.ecp.length; i++) {
if(this.ecp[i].client == clientip) {
if(this.ecp[i].del) {
o= this.ecp[i];
o.del= false;
this.removeEcpCmd(clientip);
break;
}
else {
alert("Client is already configured");
WebUtil.show("addeditecp", false);
return;
}
}
}
if(!o) {
this.ecpcmds[this.ecpcmds.length] = "aaa xml-api client \""+clientip+"\"";
this.ecpdcmds[this.ecpdcmds.length] = "aaa xml-api client \""+clientip+"\"";
var o= this.ecp[this.ecp.length]= new Object();
o.client= clientip;
o.newcl= true;
}
}
else {
for(var i= 0; i < this.ecp.length; i++) {
if(!this.ecp[i].del && this.ecp[i].client == clientip) {
o= this.ecp[i];
break;
}
}
}
if(key != clkey) {
cmd = "aaa xml-api client "+clientip+" key ";
this.ecpdcmds[this.ecpdcmds.length] = cmd +"\""+key+"\"";
var key1= WebUtil.fixpasswdCMD(key);
this.ecpcmds[this.ecpcmds.length] = cmd+"\""+key1+"\""+"@**@"+cmd+"\"****\"";
if(o) {
o.key= "*****";
}
}
if (WebUtil.isLicenseKeyInstalled(WebUtil.ADV_AAA))
{
this.externalCP(false);
}
}
this.removeEcpCmd= function(clip) {
for(var i= 0; i < this.ecpcmds.length; i++) {
if(this.ecpcmds[i] && this.ecpcmds[i].match(clip))
this.ecpcmds[i]= null;
}
for(var i= 0; i < this.ecpdcmds.length; i++) {
if(this.ecpdcmds[i] && this.ecpdcmds[i].match(clip))
this.ecpdcmds[i]= null;
}
}
this.ecpDelClient = function(clip)
{
if(!confirm("Are you sure you want to delete External CP client "+clip+"?"))
return;
this.removeEcpCmd(clip);
for(var i= 0; i < this.ecp.length; i++) {
if(!this.ecp[i].del && clip == this.ecp[i].client) {
if(!this.ecp[i].newcl) {
this.ecpcmds[this.ecpcmds.length] = "no aaa xml-api client \""+clip+"\"";
this.ecpdcmds[this.ecpdcmds.length] = "no aaa xml-api client \""+clip+"\"";
}
this.ecp[i].del= true;
break;
}
}
if (WebUtil.isLicenseKeyInstalled(WebUtil.ADV_AAA))
{
this.externalCP(false);
}
}
this.onSygateSupportMode=function()
{
var vm = document.getElementsByName("sygatesupport")[0];
var vm1 = document.getElementsByName("sygaterole")[0];
vm1.disabled= (vm.checked)? false:true;
}
this.macAddress = function()
{
ArciNavList.setActive('AuthMethods');
var modeValue = "";
var roleValue = "";
var modeState = "";
var testValue = "";
var macPri = "";
var macName = "";
var macType = "";
var macIPAddr = "";
var macAuthPort = "";
var macStatus = "";
var macInService = "";
var macApplied = "";
this.newCpObj=new Object();
var index = -1;
var tableNode = null;
if ( originalCount == 0 )
{
this.macOriginalAddress();
originalCount++;
}
var myDoc1 = WebUtil.execXml (WebUtil.execCommandContextXml + "?show rights");
var dataNode1 = null;
if (myDoc1 != null)
dataNode1 = WebUtil.getResult(myDoc1);
if (WebUtil.isError (dataNode1))
{
alert("Error accessing the Value Pair: "+WebUtil.isError(dataNode));
WebUtil.stopWait();
return;
}
this.rolenode = dataNode1.childNodes[0];
this.htmltext="<div id='status'> </div>";
this.htmltext+="<h2 class='sectiontitle' align='left'><em> Security > Authentication Methods ></em> Captive Portal Authentication</h2>";
this.htmltext+=MacAuth.getHeaderHTML("WEB");
this.htmltext+="<div id='tabcontentscontainer'>";
this.htmltext+="<div class='genericcontainer'>";
this.htmltext+="<table class='datatable' cellspacing=0 cellpadding=10 ><tbody>" ;
this.htmltext+="<br>";
this.htmltext+="<tr><td><table class='datatable' cellspacing=0 cellpadding=10 ><tbody>" ;
this.htmltext+="<tr align='left'><td class='labelcell'>Authentication Enabled</td><td><input class='radiocheckbox' type='checkbox' name=\"macMode\" value=\"enable\" checked disabled></td></tr>";
var remove='';
if(!WebUtil.isLicenseKeyInstalled(WebUtil.WLAN_SGW))
{
remove="style='display:none'";
}
this.htmltext+="<tr align='left' " + remove + "><td class='labelcell'>Default Role </td><td><SELECT name='macRoleName'>";
for ( n = 1; n < this.rolenode.childNodes.length; n++)
{
var myRoleValue = this.rolenode.childNodes[n].childNodes[0].firstChild.nodeValue;
if(myRoleValue == "stateful-dot1x" || myRoleValue== "trusted-ap" || myRoleValue== "ap-role")
continue;
if ( myRoleValue == auth.others.macRole )
{
this.htmltext+="<option value='"+myRoleValue+"' selected>"+myRoleValue+"</option>";
}
else
this.htmltext+="<option value='"+myRoleValue+"'>"+myRoleValue+"</option>";
}
this.htmltext+="</SELECT></td></tr>";
this.htmltext+="</tbody></table></td></tr>";
this.htmltext+="";
this.htmltext+="<tr><td><div id='authConfig'></div></td></tr>";
this.htmltext+="<tr><td><div id='authEcp'></div></td></tr>";
this.htmltext+="<tr><td><div id='authServerTable'></div></td></tr>";
this.htmltext+="</div>";
this.htmltext+="</table>";
this.htmltext+=WebUtil.showApplyCommandBar("","CpAuth.toggleCommands(this)","CpAuth.applyMACAddress()",WebUtil.isMaster());
this.htmltext+="</div>";
var vm = WebUtil.show ('displayArea', true);
vm.innerHTML=this.htmltext;
CpAuth.authServerTable();
CpAuth.authConfig();
if (WebUtil.isLicenseKeyInstalled(WebUtil.ADV_AAA))
{
CpAuth.externalCP(true);
}
CpAuth.cmdStatus();
WebUtil.stopWait();
}
this.addAuthServerFromList = function()
{
var authServer = "";
var serverType = "";
var ipAddr = "";
var displayCombo = "";
var authServerFlag = false;
this.htmltext = "";
this.htmltext += "<br><table>";
this.htmltext+="<tr><td colspan='2'><div class='containerheader' align='left'><h3>Choose an Authentication Server</h3></div></td></tr>";
this.htmltext += "<tr><td><SELECT name=\"authServerName\">";
var myDoc = WebUtil.execXml (WebUtil.execCommandContextXml + "?show aaa auth-server");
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
for ( n = 1; n < tableNode.childNodes.length; n++)
{
authServer = tableNode.childNodes[n].childNodes[1].firstChild.nodeValue;
for ( m = 1; m < auth.mac.length; m++ )
{
if(auth.mac[m]==null) continue;
if ( auth.mac[m].macName == authServer )
{
authServerFlag = true;
break;
}
}
if ( authServerFlag == true )
{
authServerFlag = false;
continue;
}
serverType = tableNode.childNodes[n].childNodes[2].firstChild.nodeValue;
ipAddr = tableNode.childNodes[n].childNodes[3].firstChild.nodeValue;
displayCombo = authServer+"(Server Type:"+serverType+", IP Address:"+ipAddr+")";
this.htmltext += "<option value='"+authServer+"'>"+displayCombo+"</option>";
}
this.htmltext += "</SELECT></td><td>&nbsp;&nbsp;<input type=\"button\" name=\"add\" "+WebUtil.isMaster()+" value=\"Add\" class=\"button\" onclick=\"CpAuth.addAuthServerToMAC()\" align=\"left\">&nbsp;<input type=\"button\" name=\"cancel\" value=\"Cancel\" class=\"button\" onclick=\"CpAuth.cancelAuthServerToMAC()\" align=\"left\"></td></tr></table>";
var x=document.getElementById ('authServerFromList');
x.innerHTML=this.htmltext;
}
this.cancelAuthServerToMAC = function()
{
this.htmltext = "";
this.htmltext+="<table><tr><td colspan=\"6\"><input type=\"button\" name=\"add\" "+WebUtil.isMaster()+" value=\"Add\" class=\"button\" onclick=\"CpAuth.addAuthServerFromList()\" align=\"left\">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</td></tr></table>";
var x=document.getElementById ('authServerFromList');
x.innerHTML=this.htmltext;
}
this.addAuthServerToMAC = function()
{
var vm;
var authServer;
var authServerName;
var authServerNameFlag = false;
var aCmd = "";
vm = document.getElementsByName('authServerName')[0];
if(vm.value == null)
{
alert("Enter a valid .");
return;
}
authServerName = vm.value;
for ( n = 1; n < auth.mac.length; n++ )
{
if ( auth.mac[n] == null )
continue;
if ( auth.mac[n].macName == authServerName )
{
authServerNameFlag = true;
break;
}
}
if ( authServerNameFlag == true )
{
alert("This authentication Server is part of MAC Authentication.");
return;
}
var myDoc = WebUtil.execXml (WebUtil.execCommandContextXml + "?show aaa auth-server");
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
var m = 0;
for ( m = 1; m < tableNode.childNodes.length; m++)
{
if ( authServerName == tableNode.childNodes[m].childNodes[1].firstChild.nodeValue )
{
break;
}
}
n = auth.mac.length;
auth.mac[n] = new Object();
auth.mac[n].macPri = tableNode.childNodes[m].childNodes[0].firstChild.nodeValue;
auth.mac[n].macName = tableNode.childNodes[m].childNodes[1].firstChild.nodeValue;
auth.mac[n].macType = tableNode.childNodes[m].childNodes[2].firstChild.nodeValue;
auth.mac[n].macIPAddr = tableNode.childNodes[m].childNodes[3].firstChild.nodeValue;
auth.mac[n].macAuthPort = tableNode.childNodes[m].childNodes[4].firstChild.nodeValue;
auth.mac[n].macStatus = tableNode.childNodes[m].childNodes[5].firstChild.nodeValue;
auth.mac[n].macInService = tableNode.childNodes[m].childNodes[6].firstChild.nodeValue;
if (tableNode.childNodes[m].childNodes[7].firstChild)
{
auth.mac[n].macApplied = tableNode.childNodes[m].childNodes[7].firstChild.nodeValue;
}
else
{
auth.mac[n].macApplied = "none";
}
CpAuth.authServerTable();
}
this.moveMac = function (count, upDown)
{
var aCmd = "";
var tempObj = new Object;
var myTemp = 0;
var nullCount = 0;
var myCount = count.valueOf();
tempObj = auth.mac[myCount];
if ( upDown == "UP" )
{
while ( (myCount - ++nullCount) > 0 )
{
if ( auth.mac[myCount - nullCount] == null )
continue;
else
break;
}
if ( myCount - nullCount > 0 )
{
myTemp = myCount - nullCount;
auth.mac[myCount] = auth.mac[myTemp];
}
else
{
alert("This already has the highest Priority.");
return;
}
}
else if ( upDown == "DOWN" )
{
while ( (parseInt(myCount) + ++nullCount) < auth.mac.length )
{
if ( auth.mac[parseInt(myCount) + nullCount] == null )
continue;
else
break;
}
if ( parseInt(myCount) + nullCount < auth.mac.length )
{
myTemp = parseInt(myCount) + nullCount;
auth.mac[myCount] = auth.mac[myTemp];
}
else
{
alert("This already has the lowest Priority.");
return;
}
}
auth.mac[myTemp] = tempObj;
tempObj = null;
CpAuth.authServerTable();
}
this.resultstatus=function(colour,msg)
{
this.htmltext="<font color = " + colour + " size ='2' > " + msg;
var vm=document.getElementById ('result');
vm.innerHTML=this.htmltext;
}
this.validate_timeout = function (num,min,max)
{
flag = "FALSE";
if((num > min-1) && (num < max+1))
{
flag = "TRUE";
}
return flag;
}
this.applyMACAddress = function ()
{
var vm;
var macRoleName = "";
var myMacRoleNameFlag = false;
var aCmds = new Array();
this.commandlistcp=new Array();
var count =0;
globalCmds.length=0;
var colour="blue";
msg="";
this.resultstatus(colour,msg);
var guestlogon=document.getElementsByName('GuestLogon')[0];
if(guestlogon.checked==true)
this.newCpObj.guest_logon = ' Enabled';
else
this.newCpObj.guest_logon = ' Disabled';
var userlogon=document.getElementsByName('UserLogon')[0];
if(userlogon.checked==true)
this.newCpObj.user_logon = ' Enabled';
else
this.newCpObj.user_logon = ' Disabled';
var logout=document.getElementsByName('Logout')[0];
if(logout.checked==true)
this.newCpObj.logout_window = ' Enabled';
else
this.newCpObj.logout_window = ' Disabled';
var protocol=document.getElementsByName('Protocol')[0];
if(protocol.checked==true)
this.newCpObj.authentication_protocol = ' http';
else
this.newCpObj.authentication_protocol = ' https';
var redirect=document.getElementsByName('Redirect')[0];
this.newCpObj.delay= redirect.value;
var welcome=document.getElementsByName('Welcome')[0];
this.newCpObj.welcome_page= welcome.value;
var external=document.getElementsByName('Login')[0];
this.newCpObj.login_page= external.value;
var wait_range_min=document.getElementsByName('wait_range_min')[0];
this.newCpObj.wait_range_min= wait_range_min.value;
var wait_range_max=document.getElementsByName('wait_range_max')[0];
this.newCpObj.wait_range_max= wait_range_max.value;
var cpu_utilization=document.getElementsByName('cpu_utilization')[0];
this.newCpObj.cpu_utilization= cpu_utilization.value;
if (WebUtil.isLicenseKeyInstalled(WebUtil.ADV_AAA)) {
var showfqdn=document.getElementsByName('showfqdn')[0];
this.newCpObj.showfqdn= showfqdn.checked;
} else {
this.newCpObj.showfqdn= false;
}
if (WebUtil.isLicenseKeyInstalled(WebUtil.REMEDIATION)) {
var sygatesupport=document.getElementsByName('sygatesupport')[0];
this.newCpObj.sygatesupport= sygatesupport.checked;
var sygaterole=document.getElementsByName('sygaterole')[0].value;
this.newCpObj.sygaterole= sygaterole;
}
var flag=Dot1xAuth.validate_timeout(this.newCpObj.delay,0,60);
if (flag!="TRUE")
{
var msg="Enter the correct value of Redirect Pause";
colour="Red";
this.resultstatus(colour,msg);
return;
}
var flag=Dot1xAuth.validate_timeout(this.newCpObj.wait_range_min,1,99999);
if(flag!="TRUE")
{
var msg="Enter the correct value of Wait Range Min";
colour="Red";
this.resultstatus(colour,msg);
return;
}
var flag=Dot1xAuth.validate_timeout(this.newCpObj.wait_range_max,this.newCpObj.wait_range_min,99999);
if(flag!="TRUE")
{
var msg="Enter the correct value of Wait Range Max";
colour="Red";
this.resultstatus(colour,msg);
return;
}
var flag=Dot1xAuth.validate_timeout(this.newCpObj.cpu_utilization,1,100);
if(flag!="TRUE")
{
var msg="Enter the correct value of CPU utilization";
colour="Red";
this.resultstatus(colour,msg);
return;
}
if (this.newCpObj.guest_logon != auth.others.guest_logon)
{
if (auth.others.guest_logon==' Enabled')
{
this.commandlistcp[count++]="no aaa captive-portal guest-logon";
}
else
{
this.commandlistcp[count++]="aaa captive-portal guest-logon";
}
}
if (this.newCpObj.user_logon != auth.others.user_logon)
{
if (auth.others.user_logon==' Enabled')
{
this.commandlistcp[count++]="no aaa captive-portal user-logon";
}
else
{
this.commandlistcp[count++]="aaa captive-portal user-logon";
}
}
if (this.newCpObj.logout_window != auth.others.logout_window)
{
if (auth.others.logout_window==' Enabled')
{
this.commandlistcp[count++]="no aaa captive-portal logout-popup-window";
}
else
{
this.commandlistcp[count++]="aaa captive-portal logout-popup-window";
}
}
if (WebUtil.isLicenseKeyInstalled(WebUtil.ADV_AAA)) {
if (this.newCpObj.showfqdn != auth.others.showfqdn)
{
if (auth.others.showfqdn)
{
this.commandlistcp[count++]="no aaa captive-portal show-fqdn";
}
else
{
this.commandlistcp[count++]="aaa captive-portal show-fqdn";
}
}
}
if (WebUtil.isLicenseKeyInstalled(WebUtil.REMEDIATION)) {
if (this.newCpObj.sygatesupport != auth.others.sygatesupport)
{
if (auth.others.sygatesupport)
{
this.commandlistcp[count++]="no aaa captive-portal sygate-on-demand sygate_enable";
}
else
{
this.commandlistcp[count++]="aaa captive-portal sygate-on-demand sygate_enable";
}
}
if( this.newCpObj.sygatesupport) {
if(this.newCpObj.sygaterole != auth.others.sygaterole) {
if("" == this.newCpObj.sygaterole && "" != auth.others.sygaterole)
this.commandlistcp[count++]="no aaa captive-portal sygate-on-demand remediation-failure role \""+auth.others.sygaterole+"\"";
else if("" != this.newCpObj.sygaterole)
this.commandlistcp[count++]="aaa captive-portal sygate-on-demand remediation-failure role \""+this.newCpObj.sygaterole+"\"";
}
}
}
if(!WebUtil.isLicenseKeyInstalled(WebUtil.WLAN_SGW))
{
for(var i= 0; i < auth.others.newssidlist.length; i++) {
if(auth.others.newssidlist[i]) {
var e= auth.others.newssidlist[i];
this.commandlistcp[count++]="aaa captive-portal match-essid \""+ WebUtil.fixpasswdCMD(e)+"\"";
}
}
for(var i= 0; i < auth.others.delssidlist.length; i++) {
if(auth.others.delssidlist[i]) {
var e= auth.others.delssidlist[i];
this.commandlistcp[count++]="no aaa captive-portal match-essid \""+ WebUtil.fixpasswdCMD(e)+"\"";
}
}
var deleteflag = false;
var flag = false;
var vm = document.getElementsByName('proxy_host_ip')[0];
this.newCpObj.proxy_host_ip = vm.value;
if (this.newCpObj.proxy_host_ip != auth.others.proxy_host_ip)
{
if (vm.value!="") {
var err = WebUtil.validateIP(vm.value);
if (err.length > 0) {
alert(err);
vm.select();
return;
}
} else {
deleteflag=true;
}
flag=true;
}
var vm = document.getElementsByName('proxy_host_port')[0];
this.newCpObj.proxy_host_port = vm.value;
if (this.newCpObj.proxy_host_port != auth.others.proxy_host_port)
{
if (vm.value < 0 && vm.value > 65535) {
alert("Port number should be between 0 and 65535");
vm.select();
return;
}
flag=true;
}
if (flag)
{
if (deleteflag)
this.commandlistcp[count++]="no aaa captive-portal proxy host \"" + auth.others.proxy_host_ip + "\" port \""  + auth.others.proxy_host_port + "\"";
else
this.commandlistcp[count++]="aaa captive-portal proxy host \"" + this.newCpObj.proxy_host_ip + "\" port \""  + this.newCpObj.proxy_host_port + "\"";
}
}
for(var i= 0; i < auth.others.newessidlist.length; i++) {
if(auth.others.newessidlist[i]) {
var e= auth.others.newessidlist[i];
this.commandlistcp[count++]="aaa captive-portal wired-to-wireless-roaming essid \""+ WebUtil.fixpasswdCMD(e)+"\"";
}
}
for(var i= 0; i < auth.others.delessidlist.length; i++) {
if(auth.others.delessidlist[i]) {
var e= auth.others.delessidlist[i];
this.commandlistcp[count++]="no aaa captive-portal wired-to-wireless-roaming essid \""+ WebUtil.fixpasswdCMD(e)+"\"";
}
}
if (this.newCpObj.authentication_protocol != auth.others.authentication_protocol)
{
if (auth.others.authentication_protocol==' http')
{
this.commandlistcp[count++]="no aaa captive-portal protocol-http";
}
else
{
this.commandlistcp[count++]="aaa captive-portal protocol-http";
}
}
if (this.newCpObj.delay != auth.others.delay)
this.commandlistcp[count++]="aaa captive-portal redirect-pause " + this.newCpObj.delay ;
if (this.newCpObj.welcome_page!=auth.others.welcome_page)
{
this.commandlistcp[count++]="aaa captive-portal welcome-page "+ this.newCpObj.welcome_page;
}
else
if (this.newCpObj.login_page!=auth.others.login_page)
{
this.commandlistcp[count++]="aaa captive-portal login-page "+ this.newCpObj.login_page;
}
if ((this.newCpObj.wait_range_min != auth.others.wait_range_min) || (this.newCpObj.wait_range_max != auth.others.wait_range_max) )
this.commandlistcp[count++]="aaa captive-portal logon-wait range " + this.newCpObj.wait_range_min + " " + this.newCpObj.wait_range_max;
if (this.newCpObj.cpu_utilization != auth.others.cpu_utilization)
this.commandlistcp[count++]="aaa captive-portal logon-wait cpu-utilization " + this.newCpObj.cpu_utilization;
vm = document.getElementsByName('failure')[0];
if(auth.others.failure!=vm.value)
this.commandlistcp[count++] = "aaa captive-portal max-authentication-failures "+vm.value;
aCmds=this.commandlistcp;
vm = document.getElementsByName('macRoleName')[0];
if(vm.value == null) {
alert("Enter a valid RTS Threshold.");
return; }
macRoleName = vm.value;
if ( auth.others.macRole != macRoleName )
aCmds[aCmds.length] = "aaa captive-portal default-role \""+macRoleName+"\"";
for ( n = 1; n < auth.mac.length; n++ )
{
if ( n < oldAuth.mac.length )
{
if ( auth.mac[n] == null )
{
aCmds[aCmds.length] = "no aaa captive-portal auth-server \""+oldAuth.mac[n].macName+"\"";
continue;
}
if ( auth.mac[n].macName != oldAuth.mac[n].macName )
{
if ( n < 11 )
aCmds[aCmds.length] = "aaa captive-portal auth-server \""+auth.mac[n].macName+"\" position "+n;
else aCmds[aCmds.length] = "aaa captive-portal auth-server \""+auth.mac[n].macName+"\"";
}
}
else if ( n >= oldAuth.mac.length )
{
if ( auth.mac[n] != null )
aCmds[aCmds.length] = "aaa captive-portal auth-server \""+auth.mac[n].macName+"\"";
}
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
alert("Error adding Authentication MAC policy : " + WebUtil.isError(dataNode));
msgFlag = false;
}
}
for ( myTemp = 0; myTemp < this.ecpcmds.length; myTemp++)
{
if(!this.ecpcmds[myTemp])
continue;
var myDoc = WebUtil.execXml (WebUtil.execCommandContextXml + "?" + this.ecpcmds[myTemp]);
var dataNode = null;
if(myDoc != null)
dataNode = WebUtil.getResult(myDoc);
if(WebUtil.isError(dataNode))
{
alert("Error adding Authentication MAC policy : " + WebUtil.isError(dataNode));
msgFlag = false;
}
}
this.ecpcmds= new Array();
this.ecpdcmds= new Array();
if ( msgFlag == "NULL" )
msgFlag = true;
this.msgFlagCount = 1;
originalCount = 0;
CpAuth.macAddress();
}
if ( globalCommandsFlag == "TRUE" )
{
globalCmds = aCmds;
globalCommandsFlag = "FALSE";
}
}
this.deleteMac = function (myMacCount)
{
if(!confirm("Are you sure you want to delete the authentication server?"))
return;
auth.mac[myMacCount] = null;
CpAuth.authServerTable();
}
this.addMac = function (myCount)
{
var myCount = 0;
auth.mac[myCount] = new Object();
auth.mac[myCount].macPri = "";
auth.mac[myCount].macName = "";
auth.mac[myCount].macType = "";
auth.mac[myCount].macIPAddr = "";
auth.mac[myCount].macAuthPort = "";
auth.mac[myCount].macStatus = "";
auth.mac[myCount].macInService = "";
auth.mac[myCount].macApplied = "";
this.htmltext="<div id='status'> </div>";
this.htmltext+="<h2 class='sectiontitle' align='left'><em> Security > Authentication Methods > MAC Address > </em>Add New MAC</h2>";
this.htmltext+="<div class='genericcontainer'>";
this.htmltext+="<table class='datatable' cellspacing=0 cellpadding=10 ><tbody>" ;
this.htmltext+="<tr><td class=\"labelcell\">Status </td><td><input type=\"checkbox\"  class=\"radiocheckbox\" name=\"macStatus\" value=\"enable\" align=\"left\" checked></td></tr>";
this.htmltext+="<tr><td class=\"labelcell\">In Service </td><td><input type=\"checkbox\"  class=\"radiocheckbox\" name=\"macInService\" value=\"enable\" align=\"left\" checked></td></tr>";
this.htmltext+="<tr><td class=\"labelcell\">Name </td><td><input type='textbox' size='15' name='macName' value=''></td></tr>";
this.htmltext+="<tr><td class=\"labelcell\">IP Address </td><td><input type='textbox' size='15' name='macIPAddress' value=''></td></tr>";
this.htmltext+="<tr><td class=\"labelcell\">Authentication Port </td><td><input type='textbox' size='15' name='macAuthenticationPort' value=''></td></tr>";
this.htmltext+="<tr><td class=\"labelcell\">Priority </td><td><input type='textbox' size='15' name='macPriority' value=''></td></tr>";
this.htmltext+="<tr align='right'><td colspan='2 align='right'> <input type='button' class='button' value='Apply' "+WebUtil.isMaster()+" onclick=\"CpAuth.addMACAddress(\'"+myCount+"', 'add')\"> <input type='button' value='Ok' class='button' onclick=\"CpAuth.addMACAddress(\'"+myCount+"', 'OK')\"></td></tr>";
this.htmltext+="</tbody></table></div>";
this.htmltext+="<div id='commandStatus'></div>";
this.htmltext+="<div id=\"togglecommands\">";
this.htmltext+="<br><div id=\"commands-container\">";
this.htmltext+="<div class=\"containerheader\"><h3>Commands</h3><a href=\"javascript:void(0);\" onclick=\"CpAuth.toggleCommands(this, 'MAC', \'"+myCount+"');\">View Commands</a></div>";
this.htmltext+="<div id=\"commands\"></div>";
this.htmltext+="</div></div>";
var vm = WebUtil.show ('displayArea', true);
vm.innerHTML=this.htmltext;
CpAuth.cmdStatus();
WebUtil.stopWait();
}
this.editMac = function (myCount)
{
var macStatusSt = "";
var macInServiceSt = "";
macPri = auth.mac[myCount].macPri;
macName = auth.mac[myCount].macName;
macType = auth.mac[myCount].macType;
macIPAddr = auth.mac[myCount].macIPAddr;
macAuthPort = auth.mac[myCount].macAuthPort;
macStatus = auth.mac[myCount].macStatus;
macInService = auth.mac[myCount].macInService;
if ( macStatus == "Enabled" )
macStatusSt = "checked";
if ( macInService == "Yes" )
macInServiceSt = "checked";
this.htmltext="<div id='status'> </div>";
this.htmltext+="<h2 class='sectiontitle' align='left'><em> Security > Authentication Methods > MAC Address > </em>Add New MAC</h2>";
this.htmltext+="<div class='genericcontainer'>";
this.htmltext+="<table class='datatable' cellspacing=0 cellpadding=10 ><tbody>" ;
this.htmltext+="<tr><td class=\"labelcell\">Status </td><td><input type=\"checkbox\"  class=\"radiocheckbox\" name=\"macStatus\" value=\"enable\" align=\"left\" "+macStatusSt+"></td></tr>";
this.htmltext+="<tr><td class=\"labelcell\">In Service </td><td><input type=\"checkbox\"  class=\"radiocheckbox\" name=\"macInService\" value=\"enable\" align=\"left\" "+macInServiceSt+"></td></tr>";
this.htmltext+="<tr><td class=\"labelcell\">Name </td><td><input type='textbox' size='15' name='macName' value=\'"+macName+"'></td></tr>";
this.htmltext+="<tr><td class=\"labelcell\">IP Address </td><td><input type='textbox' size='15' name='macIPAddress' value=\'"+macIPAddr+"'></td></tr>";
this.htmltext+="<tr><td class=\"labelcell\">Authentication Port </td><td><input type='textbox' size='15' name='macAuthenticationPort' value=\'"+macAuthPort+"'></td></tr>";
this.htmltext+="<tr><td class=\"labelcell\">Priority </td><td><input type='textbox' size='15' name='macPriority' value=\'"+macPri+"'></td></tr>";
this.htmltext+="<tr align='right'><td colspan='2 align='right'> <input type='button' "+WebUtil.isMaster()+" class='button' value='Apply' "+WebUtil.isMaster()+" onclick=\"CpAuth.addMACAddress(\'"+myCount+"', 'add')\"> <input type='button' "+WebUtil.isMaster()+" value='Ok' class='button' onclick=\"CpAuth.addMACAddress(\'"+myCount+"', 'OK')\"></td></tr>";
this.htmltext+="</tbody></table></div>";
this.htmltext+="<div id='commandStatus'></div>";
this.htmltext+="<div id=\"togglecommands\">";
this.htmltext+="<br><div id=\"commands-container\">";
this.htmltext+="<div class=\"containerheader\"><h3>Commands</h3><a href=\"javascript:void(0);\" onclick=\"CpAuth.toggleCommands(this, 'MAC', \'"+myCount+"');\">View Commands</a></div>";
this.htmltext+="<div id=\"commands\"></div>";
this.htmltext+="</div></div>";
var vm = WebUtil.show ('displayArea', true);
vm.innerHTML=this.htmltext;
CpAuth.cmdStatus();
WebUtil.stopWait();
}
this.addMACAddress = function (myCount, myFunc)
{
var vm;
var macStatus = "";
var macTempStatus = "";
var macInService = "";
var macTempInService = "";
var macName = "";
var macIPAddress = "";
var macAuthPort = "";
var macApplied = "";
var macPriority = "";
var macServerName = "";
var myServer = "";
var myServerType = "";
var myServerTypeFlag = false;
var aCmds = new Array();
vm = document.getElementsByName('macName')[0];
if(vm.value == null) {
alert("Enter a valid RTS Threshold.");
return; }
macName = vm.value;
vm = document.getElementsByName('macIPAddress')[0];
if(vm.value == null) {
alert("Enter a valid RTS Threshold.");
return; }
macIPAddress = vm.value;
vm = document.getElementsByName('macAuthenticationPort')[0];
if(vm.value == null) {
alert("Enter a valid RTS Threshold.");
return; }
macAuthPort = vm.value;
vm = document.getElementsByName('macPriority')[0];
if(vm.value == null) {
alert("Enter a valid RTS Threshold.");
return; }
macPriority = vm.value;
vm = document.getElementsByName('macStatus')[0];
if( vm.checked )
macStatus = vm.value;
else macStatus = "disable";
vm = document.getElementsByName('macInService')[0];
if( vm.checked )
macInService = vm.value;
else macInService = "disable";
var myDoc = WebUtil.execXml (WebUtil.execCommandContextXml + "?show aaa auth-server");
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
for ( n = 1; n < tableNode.childNodes.length; n++)
{
if ( tableNode.childNodes[n].childNodes[1].firstChild.nodeValue == macName )
{
myServerType = tableNode.childNodes[n].childNodes[2].firstChild.nodeValue;
myServerTypeFlag = true;
break;
}
}
if ( myServerTypeFlag == false )
{
alert("Authentication server specified doesn't exist.");
return;
}
if ( myServerType == "Local" )
myServer = "localdb-server";
else if ( myServerType == "Radius" )
myServer = "radius-server";
else if ( myServerType == "Ldap" )
myServer = "ldap-server";
if (( auth.mac[myCount].macStatus == "Enabled" ) || ( auth.mac[myCount].macStatus == "enable" ))
macTempStatus = "enable";
else if (( auth.mac[myCount].macStatus == "Disabled" ) || ( auth.mac[myCount].macStatus == "disable" ))
macTempStatus = "disable";
if ( auth.mac[myCount].macInService == "Yes" )
macTempInService = "enable";
else if ( auth.mac[myCount].macInService == "No" )
macTempInService = "disable";
if (( myServer == "radius-server" ) || ( myServer == "localdb-server" ) || ( myServer == "ldap-server" ))
{
if ( auth.mac[myCount].macName != macName )
aCmds[aCmds.length] = "aaa captive-portal auth-server \""+macName+"\"";
if ( macPriority != "" )
if (auth.mac[myCount].macPri != macPriority)
aCmds[aCmds.length] = "aaa captive-portal auth-server \""+macName+"\" position "+macPriority;
if ( macIPAddress != "" )
if (auth.mac[myCount].macIPAddr != macIPAddress )
aCmds[aCmds.length] = "aaa \""+myServer+"\" "+macName+" host "+macIPAddress;
}
if (( myServer == "radius-server" ) || ( myServer == "ldap-server" ))
{
if ( macInService == "enable" )
if ( macTempInService != macInService )
aCmds[aCmds.length] = "aaa "+myServer+" "+macName+" inservice";
if ( macAuthPort != "" )
if ( auth.mac[myCount].macAuthPort != macAuthPort)
aCmds[aCmds.length] = "aaa "+myServer+" "+macName+" authport "+macAuthPort;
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
alert("Error adding Authentication MAC policy : " + WebUtil.isError(dataNode));
msgFlag = false;
}
}
if ( msgFlag == "NULL" )
msgFlag = true;
this.msgFlagCount = 1;
if ( myFunc == "OK" )
CpAuth.macAddress();
else if ( myFunc == "add" )
CpAuth.cmdStatus();
}
if ( globalCommandsFlag == "TRUE" )
{
globalCmds = aCmds;
globalCommandsFlag = "FALSE";
}
}
this.toggleCommands = function(srcElt)
{
var text = "";
var myTemp = 0;
if ( globalCommandsFlag == "FALSE" )
{       globalCommandsFlag = "TRUE";    }
else {  globalCommandsFlag = "FALSE";   }
if ( globalCommandsFlag == "TRUE" )
{
CpAuth.applyMACAddress();
}
if (globalCmds.length > 0 ) {
for ( myTemp = 0; myTemp < globalCmds.length; myTemp++ )
text += globalCmds[myTemp] + "<br>";
}
for ( myTemp = 0; myTemp < this.ecpdcmds.length; myTemp++ ) {
if(!this.ecpdcmds[myTemp])
continue;
text += this.ecpdcmds[myTemp] + "<br>";
}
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
this.cmdStatus = function()
{
var Color = "";
var Message = "";
var tableHTML = "";
if ( this.msgFlagCount )
{
if ( msgFlag )
{
Message = posMsg;
Color = "blue"
tableHTML += "<font color="+Color+" size ='2'> "+ Message ;
}
if ( !msgFlag )
{
Message = negMsg;
Color = "red";
tableHTML += "<font color="+Color+" size = '2'> "+Message;
}
}
msgFlag = "NULL";
this.msgFlagCount = 0;
var vm = document.getElementById ('result');
vm.innerHTML = tableHTML;
}
}
CpAuth = new CpAuth();
function AdvAuth ()
{
this.condlist=null;
this.rtypeOptions=new Array('bssid','location','macaddr');
this.rtypeStrOptions=new Array('BSSID','Location','Mac Address');
this.condOptions=new Array(3);
this.condOptions[this.rtypeOptions[0]]=new Array('contains', 'ends-with', 'equals', 'not-equals', 'starts-with');
this.condOptions[this.rtypeOptions[1]]=new Array('equals', 'not-equals');
this.condOptions[this.rtypeOptions[2]]=new Array('contains', 'ends-with', 'equals', 'not-equals', 'starts-with');
this.getConfigHTML = function()
{
this.condlist=new Array();
var myDoc = WebUtil.execXml (WebUtil.execCommandContextXml + "?show aaa derivation-rules user");
var dataNode = null;
if (myDoc != null)
dataNode = WebUtil.getResult(myDoc);
if (WebUtil.isError (dataNode))
{
alert("Error accessing the Value Pair: "+WebUtil.isError(dataNode));
WebUtil.stopWait();
return;
}
tableNode = dataNode.childNodes[0];
for ( n = 1; n < tableNode.childNodes.length; n++ )
{
var pos=tableNode.childNodes[n].childNodes[0].firstChild;
var attr=tableNode.childNodes[n].childNodes[1].firstChild;
if(attr==null) continue;
attr=JsspCore.trim(attr.nodeValue);
if((attr!='location')&&(attr!='macaddr')&&(attr!='bssid'))
continue;
var len=this.condlist.length;
this.condlist[len]=new Object();
var cond= JsspCore.trim(tableNode.childNodes[n].childNodes[2].firstChild.nodeValue);
this.condlist[len].cond=cond;
this.condlist[len].attr=attr;
this.condlist[len].pos=JsspCore.trim(pos.nodeValue);
var val=JsspCore.trim(tableNode.childNodes[n].childNodes[3].firstChild.nodeValue);
this.condlist[len].val=val;
var role=JsspCore.trim(tableNode.childNodes[n].childNodes[5].firstChild.nodeValue);
this.condlist[len].role=role;
var stype=JsspCore.trim(tableNode.childNodes[n].childNodes[4].firstChild.nodeValue);
this.condlist[len].stype=stype.replace(/set\ /,"");
}
this.htmltext="<h2 class='sectiontitle' align='left'><em> Security > Authentication Methods ></em> Advanced Authentication</h2>";
this.htmltext+=MacAuth.getHeaderHTML("LADV");
this.htmltext+="<div id='tabcontentscontainer'>";
this.htmltext+="<div class='genericcontainer'>";
this.htmltext+="<table class='datatable'><tr>" ;
this.htmltext+="<th>Match Object</th><th>Condition</th><th>Match Value</th><th>Set Object</th><th>Set Value</th><th>Actions</th></tr>";
for ( n = 0; n < this.condlist.length; n++ )
{
var val=this.condlist[n].val;
var val1=val;
this.htmltext+="<tr><td>"+this.condlist[n].attr+"</td><td>"+
this.condlist[n].cond+
"</td><td>"+val1+
"</td><td>"+this.condlist[n].stype+
"</td><td>"+this.condlist[n].role+
"</td><td><input class='button' "+WebUtil.isMaster()+" type='button' value='Delete' OnClick=\"AdvAuth.onDeleteCondition("+n+")\">&nbsp;<input type=\"button\"  "+WebUtil.isMaster()+" class='button' value='&#9650' OnClick=\"javascript:void(AdvAuth.moveMac('"+n+"', 'UP'))\">&nbsp;<input type='button' "+WebUtil.isMaster()+" class='button' value='&#9660' OnClick=\"javascript:void(AdvAuth.moveMac('"+n+"', 'DOWN'))\"></td></tr>";
}
this.htmltext+="<tr><td colspan='4' align='left'><input class='button' type='button' "+WebUtil.isMaster()+" value='Add' OnClick='AdvAuth.addCondition()'></td></tr>";
this.htmltext+="</div></div>";
this.htmltext+="</div>";
var vm = WebUtil.show ('displayArea', true);
vm.innerHTML=this.htmltext;
}
this.changeCondition = function()
{
var vm=document.getElementsByName('ruletype')[0];
var vm1=document.getElementsByName('conditions')[0];
for(n=0;n<10;n++)vm1.options[n]=null;
for(n=0;n<this.condOptions[vm.value].length;n++)
vm1.options[n]=new Option(this.condOptions[vm.value][n],
this.condOptions[vm.value][n])
}
this.addCondition = function()
{
var tableHTML = "<DIV id=titlenbuttons>";
tableHTML+="<h2 class='sectiontitle' align='left'><em> Security > Authentication Methods > Advanced Authentication > </em> Add Condition</h2>";
tableHTML += "<DIV id=toppagebuttons><INPUT class=button onclick=\"AdvAuth.getConfigHTML()\" type=button value=\"&laquo; Back\"></DIV></DIV>";
tableHTML+="<table class='datatable'>";
tableHTML+="<tr><td class='labelcell'>Rule Type</td>";
tableHTML+="<td><select name='ruletype' OnChange='AdvAuth.changeCondition()'>";
for (var i=0; i<this.rtypeOptions.length; i++)
{
tableHTML+="<option value='"+this.rtypeOptions[i]+
"'>"+this.rtypeStrOptions[i]+"</option>";
}
tableHTML+="</select></td></tr>";
tableHTML+="<tr><td class='labelcell'>Condition</td>";
tableHTML+="<td><select name='conditions'>";
for (var i=0; i<this.condOptions[this.rtypeOptions[0]].length; i++)
{
tableHTML+="<option value='"+
this.condOptions[this.rtypeOptions[0]][i]+ "'>"+
this.condOptions[this.rtypeOptions[0]][i]+
"</option>";
}
tableHTML+="</select></td></tr>";
tableHTML+="<tr><td class='labelcell'>Match Value</td>";
tableHTML+="<td><input type='textbox' maxlength=128 name='condval'>";
tableHTML+="</td></tr>";
tableHTML+="<tr><td class='labelcell'>Set Object</td>";
tableHTML+="<td><select name='settype' onchange='AdvAuth.onChangeSetType(this.selectedIndex)'>";
tableHTML+="<option value='role'>role</options>";
tableHTML+="<option value='vlan'>vlan</options>";
tableHTML+="<select></td></tr>";
tableHTML+="<tr><td class='labelcell'>Role Name</td>";
tableHTML+="<td><select name='rolelist'><select></td></tr>";
tableHTML+="<tr><td class='labelcell'>VLAN</td>";
tableHTML+="<td><input type='textbox' maxlength=10 name='vlan'>";
tableHTML+="</td></tr>";
tableHTML+="</table>";
tableHTML+=WebUtil.showApplyCommandBar("","AdvAuth.toggleCommands(this)","AdvAuth.onAddCondition(1)",WebUtil.isMaster());
var vm=WebUtil.show('displayArea',true);
vm.innerHTML=tableHTML;
var myDoc = WebUtil.execXml (WebUtil.execCommandContextXml + "?show rights");
var dataNode = null;
if (myDoc != null)
dataNode = WebUtil.getResult(myDoc);
if (WebUtil.isError (dataNode))
{
alert("Error accessing the Value Pair: "+WebUtil.isError(dataNode));
WebUtil.stopWait();
return;
}
var vm=document.getElementsByName('rolelist')[0];
var tableNode=dataNode.childNodes[0];
for(n=1;n<tableNode.childNodes.length;n++) {
var rowNode=tableNode.childNodes[n];
vm.options[vm.options.length]=
new Option(rowNode.firstChild.firstChild.nodeValue,
rowNode.firstChild.firstChild.nodeValue);
}
this.onChangeSetType(0);
}
this.onChangeSetType= function(index)
{
var vm=document.getElementsByName('settype')[0].options[index];
var tm=document.getElementsByName('vlan')[0];
var sm=document.getElementsByName('rolelist')[0];
if (vm.value=='role')
{
sm.disabled=false;
tm.value="";
WebUtil.disableTextField(tm);
} else {
sm.selectedIndex=0;
sm.disabled=true;
WebUtil.enableTextField(tm);
}
}
this.onDeleteCondition = function(index)
{
if(!confirm("Are you sure you want to delete this condition?"))
return;
var command="aaa derivation-rules user no set "+this.condlist[index].stype;
command+=" condition "+this.condlist[index].attr+" "+this.condlist[index].cond;
command+=" \""+this.condlist[index].val+"\" set-value \""+
this.condlist[index].role+"\"";
command = command.replace(/Not set/g,"255.255.65535");
var myDoc = WebUtil.execXml (WebUtil.execCommandContextXml +
"?"+command);
var dataNode = null;
if (myDoc != null)
dataNode = WebUtil.getResult(myDoc);
if (WebUtil.isError (dataNode))
{
alert("Error deleting the Advanced Authentication Condition:"+WebUtil.isError(dataNode));
}
AdvAuth.getConfigHTML();
}
this.onAddCondition = function(okflag)
{
var command=this.getCommands();
if(command==null) return;
var myDoc = WebUtil.execXml (WebUtil.execCommandContextXml +
"?"+command);
var dataNode = null;
if (myDoc != null)
dataNode = WebUtil.getResult(myDoc);
if (WebUtil.isError (dataNode))
{
this.msg("<font color='red'>Error Adding the Advanced Authentication Condition:"+WebUtil.isError(dataNode)+"</font>");
return;
}
if(okflag)
AdvAuth.getConfigHTML();
else {
this.msg("<font color='blue'>Configuration Successful</font>");
return;
}
}
this.getCommands = function()
{
var vm0=document.getElementsByName('ruletype')[0];
var vm=document.getElementsByName('conditions')[0];
var vm1=document.getElementsByName('condval')[0];
var vm2=document.getElementsByName('rolelist')[0];
var vm3=document.getElementsByName('settype')[0];
var vm4=document.getElementsByName('vlan')[0];
if (vm1.value==null || vm1.value.length==0)
{
alert("Enter a valid matching value");
vm1.select();
return null;
}
for(n=0;n<this.condlist.length;n++) {
if((this.condlist[n].val==vm1.value) &&
(this.condlist[n].cond==vm.value))
{
this.msg("<font color='red'>A condition for BSSID/MAC/location value "+vm1.value+" has already been configured</font>");
return null;
}
}
var commands=new Array();
var setType=vm3.options[vm3.selectedIndex].value;
var command="aaa derivation-rules user set "+setType;
command+=" condition "+vm0.value+" "+vm.value;
command+=" "+vm1.value+" set-value \"";
if (setType=="role")
command+=vm2.value+"\"";
else
command+=vm4.value+"\"";
commands[commands.length]=command;
return commands;
}
this.toggleCommands = function(srcElt)
{
var text = "";
var myTemp = 0;
elt = document.getElementById('commands');
if (elt.style.display == 'block') {
elt.style.display = 'none';
srcElt.innerHTML = 'View Commands';
} else {
elt.style.display = 'block';
srcElt.innerHTML = 'Hide Commands';
var vm = document.getElementById('commands');
var iMsg=WebUtil.displayCommands(this.getCommands());
if(iMsg!=null)
vm.innerHTML = iMsg;
}
}
this.swapPos= function(pos1, pos2)
{
var obj1=this.condlist[pos1];
var obj2=this.condlist[pos2];
var commands=new Array();
commands[0]="aaa derivation-rules user set " +obj1.stype;
commands[0]+=" condition "+obj1.attr+" "+obj1.cond;
if(obj1.cond!='value-of')
commands[0]+=" "+obj1.val+" set-value \""+obj1.role+"\"";
commands[0]+=" position "+obj2.pos;
commands[1]="aaa derivation-rules user set "+obj2.stype;
commands[1]+=" condition "+obj2.attr+" "+obj2.cond;
if(obj2.cond!='value-of')
commands[1]+=" "+obj2.val+" set-value \""+obj2.role+"\"";
commands[1]+=" position "+obj1.pos;
return commands;
}
this.moveMac = function(count, upDown)
{
var myPosition = parseInt(count);
var commands=null;
if((myPosition==0)&&(upDown=="UP")) return;
if((myPosition==this.condlist.length-1)&&(upDown=="DOWN")) return;
if ( upDown == "UP" )
{
commands=AdvAuth.swapPos(myPosition-1, myPosition);
}
else
{
commands=AdvAuth.swapPos(myPosition, myPosition+1);
}
for(n=0;n<commands.length;n++) {
commands[n] = commands[n].replace(/Not set/g,"255.255.65535");
var myDoc = WebUtil.execXml (WebUtil.execCommandContextXml +
"?"+commands[n]);
var dataNode = null;
if (myDoc != null)
dataNode = WebUtil.getResult(myDoc);
if (WebUtil.isError (dataNode))
{
alert("Error Adding the Advanced Authentication Condition:"+WebUtil.isError(dataNode));
return;
}
}
AdvAuth.getConfigHTML();
}
this.msg = function(msg)
{
var vm = document.getElementById ('result');
vm.innerHTML = msg;
}
}
AdvAuth = new AdvAuth();
