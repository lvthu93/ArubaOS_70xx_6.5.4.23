var isFIPS = WebUtil.getShowVersion().version ? WebUtil.getShowVersion().version.indexOf("FIPS") > -1 : false;
function AuthServersProfile(name) {
this.changedProfiles = new Array();
this.name = name;
this.id1 = "spanel1";
this.id2 = "spanel2";
this.isInternalDb = false;
this.isTacacsSrv = false;
this.isMasterStr = WebUtil.isMaster();
this.isMaster = WebUtil.isMaster('boolean');
this.custDisplayStr = new Array();
this.displayProfileList= new Array("server_group_profile","rad_server_profile","ldap_server_profile","local_db","tacacs_acc_srv","tacacs_server_profile","xml_api_client_profile","rfc3576_client_profile", "windows_server_profile");
this.getHeaderHTML = function(msg) {
var dispMsg = (msg) ? msg : "&nbsp;";
this.isChanged = false;
this.xmlRfcObj = new Object();
this.isLoaded  = false;
this.oldSrv = new Object();
this.oldSrv.groups = new Array();
this.oldSrv.rules  = new Array();
this.newSrv = new Object();
this.newSrv.groups = new Array();
this.newSrv.rules  = new Array();
this.chgSrv = new Object();
this.chgSrv.rules = new Array();
var vObj = new Array();
vObj[0] = new Object();
vObj[0].id = this.id1;
vObj[0].isBorder = false;
vObj[0].height   = 100;
vObj[0].width    = 25;
vObj[1] = new Object();
vObj[1].id = this.id2;
vObj[1].isBorder = true;
vObj[1].height   = 100;
vObj[1].width    = 75;
var spage = new scrollable( vObj, null, true );
var str = "";
str = "<h2 class='sectiontitle'><em>Security > Authentication > </em>Servers</h2>";
str += ConfigSwitchHeader.getAuthenticationHeaderHTML("srv");
str += "<div id='tabcontentscontainer'>";
str += spage.show();
str += "<div id='spanel4' style='display:none;";
str += "'></div>";
str += "</div>";
str += "<div id='tabcontentscontainer'>";
str += WebUtil.showApplyCommandBar( dispMsg, "AuthServersProfile.toggleCommands(this)", "WebUtil.startWait(\"AuthServersProfile.applyCmds()\")", WebUtil.isMaster() );
str += "<div>";
var vm  = WebUtil.show( "displayArea", true );
vm.innerHTML = str;
spage.setSize();
this.constructAuthServerTree( vObj[0].id, vObj[1].id );
ArciNavList.setActive("Authentication");
}
this.constructAuthServerTree = function( divId1, divId2 ) {
var vm = document.getElementById( divId1 );
var i  = 0;
this.treeObj = new Array();
var cObj = new Array();
cObj[0]=new Object();
cObj[0].type = "local_db";
cObj[0].customStr = "AuthServersProfile.showInternalDb()";
cObj[1]=new Object();
cObj[1].type = "tacacs_acc_srv";
cObj[1].customStr = "AuthServersProfile.showTacacsAccSrv()";
this.init(cObj);
var buf = this.showProfile();
vm.innerHTML = buf;
}
this.constructCustomDispStr = function( customObj ) {
for(var i=0; i<customObj.length; i++ ) {
this.custDisplayStr[customObj[i].type] = customObj[i].customStr;
}
}
this.init = function( customObj ) {
this.constructCustomDispStr(customObj);
this.getData();
}
this.getData = function() {
var i=0;
this.manage();
for (var i=0; i<this.displayProfileList.length; i++) {
var pkey = this.displayProfileList[i];
var profbuilder=builders[pkey]
var pObj=null;
if (profbuilder) {
pObj=profbuilder.buildProfileType(this, this,"default");
} else if (pkey == "local_db") {
pObj=new SingleProfileTypeObject(this, this, "local_db", "Internal DB", "", null, null, null, null, null, true);
}
else if (pkey == "tacacs_acc_srv") {
pObj=new SingleProfileTypeObject(this, this, "tacacs_acc_srv", "Tacacs Accounting Server", "", null, null, null, null, null, true);
}
if (pObj)
this.manage(pObj);
}
}
this.disableApplyBtn = function(mode) {
var btn = document.getElementsByName(WebUtil.applyBtnName)[0];
btn.disabled = mode;
}
this.proflist.cb = function () {
var btn = document.getElementsByName(WebUtil.applyBtnName)[0];
btn.disabled = !WebUtil.isMaster('boolean');
}
this.showInternalDb = function () {
InternalDb.display();
this.disableApplyBtn(false);
}
this.showTacacsAccSrv = function () {
TacacsAccountSrv.display();
this.disableApplyBtn(false);
}
this.toggleCommands = function( srcElem ) {
var cmdDiv = document.getElementById('commands');
var resDiv = document.getElementById("result");
if( cmdDiv.style.display == "block" ) {
cmdDiv.style.display = "none";
resDiv.innerHTML = "<font color='red'>&nbsp;</font>";
srcElem.innerHTML = "View Commands";
} else {
var tempCliCmds = new Array();
if(InternalDb.isAddUser == true){
if(InternalDb.isHotel == false)
tempCliCmds[tempCliCmds.length] = InternalDb.onAddUser();
else
tempCliCmds[tempCliCmds.length] = InternalDb.onHotelAddUser();
}else{
tempCliCmds = this.storeCommands(true);
}
var dispCliCmds = "";
for( var x=0; x<tempCliCmds.length; x++ )
dispCliCmds += tempCliCmds[x] + "<br />";
dispCliCmds = ( dispCliCmds.length == 0 ) ? WebUtil.noChangeMsg : dispCliCmds;
var vm = document.getElementById('commands');
vm.innerHTML = dispCliCmds;
cmdDiv.style.display = 'block';
resDiv.innerHTML = "<font color='red'>&nbsp;</font>";
srcElem.innerHTML = "Hide Commands";
}
}
this.storeCommands = function( isView ) {
var cmd = new Array();
var proflist = this.proflist.getArray();
try {
for (var i=0; i<proflist.length; i++)
{
var cmds = proflist[i].buildCommands(isView);
if (cmds.length > 0) {
if (!isView)
this.changedProfiles[this.changedProfiles.length]=proflist[i];
cmd=cmd.concat(cmds);
}
}
var itacCmd = TacacsAccountSrv.getCommands();
if(itacCmd != null){
cmd = cmd.concat(itacCmd);
this.isTacacsSrv = true;
}
var iCmds = InternalDb.getCommands();
if( iCmds && iCmds.length>0 ) {
cmd = cmd.concat(iCmds);
this.isInternalDb = true;
}
} catch (e) {
if (e!="validate failure")
throw(e);
}
return cmd;
}
this.applyCmds = function() {
var errMsg = "";
try {
var cmd = this.storeCommands();
var eVm = document.getElementById('result');
for( var i=0; i<cmd.length; i++ ) {
var xDoc = WebUtil.execXml( WebUtil.execCommandContextXml+"?"+encodeText(cmd[i]));
var dataNode = null;
if( xDoc != null ) dataNode = WebUtil.getResult(xDoc);
if( WebUtil.isError(dataNode) ) {
errMsg += "<font color='red'>"+WebUtil.isError(dataNode)+"</font><br />";
}
}
} catch (e) {
}
WebUtil.stopWait();
var dispMsg = (errMsg.length>0) ? errMsg : "<font color='blue'>Configuration Updated successfully.</font>";
this.executeCommandsCB();
vm=WebUtil.show('result',true);
vm.innerHTML=dispMsg;
if(this.isTacacsSrv) {
this.showTacacsAccSrv();
this.isTacacsSrv = false;
} else {
this.disableApplyBtn(!this.isMaster);
}
if(this.isInternalDb) {
this.showInternalDb();
this.isInternalDb = false;
} else {
this.disableApplyBtn(!this.isMaster);
}
if( errMsg.length == 0 ) {
for (var i=0; i<this.changedProfiles.length; i++) {
if( this.changedProfiles[i].sprof != null )
this.changedProfiles[i].getData(this.changedProfiles[i].sprof);
}
}
}
}
AuthServersProfile.prototype = new ProfileManager;
AuthServersProfile = new AuthServersProfile("AuthServersProfile");
function AuthProfileNames() {
this.isMasterStr = WebUtil.isMaster();
this.pNode   = new Array();
this.gpNode  = new Array();
this.id1     = "spanel1";
this.id2     = "spanel2";
this.keyword = new Array();
this.keyword["mac"]    = "MAC Address";
this.keyword["dot1x"]  = "802.1x";
this.keyword["captive-portal"]    = "Captive Portal";
this.keyword["wired"]  = "Wired";
this.keyword["vpn"]    = "VPN";
this.keyword["via-auth"]    = "VIA Authentication Profile";
this.keyword["via-conn"]    = "VIA Connection Profile";
this.keyword["via-web-auth"]= "VIA Web Authentication";
this.keyword['sdot1x'] = "Statetful 802.1x";
this.getHeaderHTML = function() {
var vObj = new Array();
vObj[0] = new Object();
vObj[0].id = "spanel1";
vObj[0].isBorder = false;
vObj[0].height   = 100;
vObj[0].width    = 25;
vObj[1] = new Object();
vObj[1].id = "spanel2";
vObj[1].isBorder = true;
vObj[1].height   = 100;
vObj[1].width    = 75;
var spage = new scrollable( vObj, null, true );
this.getAuthProfileObj();
this.getUsedByColumn();
var str = "";
str = "<h2 class='sectiontitle'><em>Security > Authentication > </em>Profiles</h2>";
str += ConfigSwitchHeader.getAuthenticationHeaderHTML("prof");
str += "<div id='tabcontentscontainer'>";
str += spage.show();
str += "<div id='spanel4' style='display:none;";
str += "'></div>";
str += "</div>";
str += "<div id='tabcontentscontainer'>";
str += WebUtil.showApplyCommandBar( "&nbsp;", "AuthProfileNames.toggleCommands(this)", "WebUtil.startWait(\"AuthProfiles.executeCommands()\")", WebUtil.isMaster() );
str += "<div>";
var vm  = WebUtil.show( "displayArea", true );
vm.innerHTML = str;
spage.setSize();
this.constructAuthProfileTree( vObj[0].id, vObj[1].id );
ArciNavList.setActive("Authentication");
ArciHelper.setTitle("Authentication Profiles");
}
this.getAuthProfileObj = function() {
this.authProfiles = new Array();
var macProfileNames    = this.getProfileObj("mac");
var dot1xProfileNames  = this.getProfileObj("dot1x");
var cpProfileNames     = this.getProfileObj("captive-portal");
if (WebUtil.isLicenseKeyInstalled(WebUtil.WLAN_SECURITY_VPN)) {
var viaAuthProfileNames= this.getProfileObj("via-auth");
var viaConnProfileNames= this.getProfileObj("via-conn");
var viaWebAuthNames    = this.getProfileObj("via-web-auth");
}
var vpnProfileNames    = this.getProfileObj("vpn");
var sdot1xProfileNames = this.getProfileObj("sdot1x");
var wiredProfileNames  = this.getProfileObj("wired");
var i=0;
for( i=0; i<macProfileNames.plist.length; i++ )
this.addObj( macProfileNames.plist[i], "mac", macProfileNames.feature );
for( i=0; i<dot1xProfileNames.plist.length; i++ )
this.addObj( dot1xProfileNames.plist[i], "dot1x", dot1xProfileNames.feature );
for( i=0; i<cpProfileNames.plist.length; i++ )
this.addObj( cpProfileNames.plist[i], "captive-portal", cpProfileNames.feature );
}
this.addObj = function( profileName, profileType, feature ) {
var length = this.authProfiles.length;
this.authProfiles[length] = new Object();
this.authProfiles[length].name = profileName;
this.authProfiles[length].type = profileType;
this.authProfiles[length].feature = feature;
this.authProfiles[length].usedby = "";
}
this.displayAuthSummaryTable = function(divId, type) {
var addDivLabel = "addNewProfile";
var counter = 0;
var vm = document.getElementById(divId);
var str = "";
str = "<div class='genericcontainer' style='padding:5px'>";
str += "<div class='staticheader'><h3>"+this.keyword[type]+" Authentication</h3></div>";
str += "<table class='datatable'><tbody>";
str += "<th>Name</th><th>Used By</th><th>Actions</th>";
for( var i=0; i<this.authProfiles.length; i++ ) {
var aProfile = this.authProfiles[i];
if( aProfile.type == type ) {
var profId = "";
switch( type ) {
case "mac": profId = "mac_auth_profile"; break;
case "dot1x": profId = "dot1x_auth_profile"; break;
case "captive-portal": profId = "cp_auth_profile"; break;
}
var cmd=null;
for (var key in builders) {
if (builders[key].name==profId) {
cmd = builders[key].cmd;
break;
}
}
allProfileReference.command = "show reference "+cmd;
profId += aProfile.name;
str += "<tr><td width='30%'><a style='cursor:pointer' onClick='AuthProfiles.proflist.expProfile(\""+profId+"\")'>";
str += aProfile.name+"</a></td>";
str += "<td width='30%'>"+aProfile.usedby+"</td>";
str += "<td><input type='button' class='button' value='Show Reference' onClick='allProfileReference.show(\""+aProfile.name+"\")' "+this.isMasterStr+" />";
str += "&nbsp;<input type='button' class='button' value='Delete' onClick='AuthProfileNames.deleteProfile(\""+aProfile.name+"\", \""+aProfile.type+"\")' "+this.isMasterStr+" /></td></tr>";
counter += 1;
}
}
if( counter == 0 )
str += "<tr><td colspan='3'>None found</td></tr>";
str += "<tr><td colspan='2'>";
str += "<div id='"+addDivLabel+"'><input type='button' class='button' value='Add' onClick='AuthProfileNames.displayAddNewProfile(\""+type+"\", \""+addDivLabel+"\")' "+this.isMasterStr+" /></div>";
str += "</td></tr>";
str += "</tbody></table>";
str += "</div>";
if( vm ) vm.innerHTML = str;
else return str;
}
this.displayAddNewProfile = function( profileType, divLabel ) {
var vm = document.getElementById( divLabel );
var str = "";
str = "<table class='datatable' width='100%'><tbody>";
str += "<tr><td width='60%'><input type='text' name='newProfile' /></td>";
str += "<td><input type='button' class='button' value='Add' onClick='AuthProfileNames.profileUtil( document.getElementsByName(\"newProfile\")[0].value, \""+profileType+"\", \"add\")' />&nbsp;";
str += "<input type='button' class='button' value='Cancel' onClick='AuthProfileNames.onCancelAddProfile(\""+profileType+"\", \""+divLabel+"\")' /></td></tr>";
str += "</tbody></table>";
if( vm ) vm.innerHTML = str;
else return str;
}
this.onCancelAddProfile = function(profileType, divLabel) {
var vm = document.getElementById(divLabel);
if( vm ) {
var dispAddBtnStr = "<input type='button' class='button' value='Add' onClick='AuthProfileNames.displayAddNewProfile(\""+profileType+"\", \""+divLabel+"\")' "+this.isMasterStr+" />";
vm.innerHTML = dispAddBtnStr;
vm.style.display = "block";
}
}
this.profileUtil = function( inputValue, type, mode ) {
var cmd = "";
var dispMsg = "";
if( mode == "delete" ) {
cmd += "no ";
}
cmd += "aaa authentication ";
if( type == "mac" ) cmd += type + " ";
else if( type == "dot1x" ) cmd += type + " ";
else if( type == "captive-portal" ) cmd += type + " ";
else if( type == "wired" ) cmd += type + " profile ";
else ;
cmd += inputValue;
var xDoc = WebUtil.execXml( WebUtil.execCommandContextXml+"?"+encodeText(cmd));
var dataNode = null;
if( xDoc != null ) dataNode = WebUtil.getResult(xDoc);
if( WebUtil.isError(dataNode) )
var dispMsg = "<font color='red'>"+WebUtil.isError+"</font>";
else
var dispMsg = "<font color='blue'>Configuration Updated Successfully</font>";
this.getHeaderHTML();
var vm = document.getElementById('result');
if( vm ) vm.innerHTML = dispMsg;
}
this.constructAuthProfileTree = function( divId1, divId2 ) {
var vm = document.getElementById( divId1 );
var i  = 0;
this.treeObj = new Array();
var cObj = new Array();
var maxLoop = 4;
for( var i=0; i<maxLoop; i++ )
cObj[i] = new Object();
cObj[0].type = "aaa_prof";
cObj[0].customStr = "AuthProfileNames.displayAaaMainProfile( '"+divId2+"')";
cObj[1].type = "mac_auth_profile";
cObj[1].customStr = "AuthProfileNames.displayAuthSummaryTable('"+divId2+"', 'mac')";
cObj[2].type = "dot1x_auth_profile";
cObj[2].customStr = "AuthProfileNames.displayAuthSummaryTable('"+divId2+"', 'dot1x')";
cObj[3].type = "cp_auth_profile";
cObj[3].customStr = "AuthProfileNames.displayAuthSummaryTable('"+divId2+"', 'captive-portal')";
AuthProfiles.init(cObj);
var buf = AuthProfiles.showProfile();
vm.innerHTML = buf;
var proflist = AuthProfiles.proflist.getArray();
if (proflist && proflist[0]) {
AuthProfiles.proflist.expProfileMgmt(proflist[0].id);
}
}
this.constructL2AuthProfileTree = function( divId1, divId2 ) {
var vm = document.getElementById( divId1 );
L2AuthProfiles.init();
var buf = L2AuthProfiles.showProfile();
vm.innerHTML = buf;
}
this.constructL3AuthProfileTree = function( divId1, divId2 ) {
var vm = document.getElementById( divId1 );
L3AuthProfiles.init();
var buf = L3AuthProfiles.showProfile();
vm.innerHTML = buf;
}
this.toggleCommands = function(srcElem) {
var cmdDiv = document.getElementById('commands');
var resDiv = document.getElementById('result');
if( cmdDiv.style.display == "block" ) {
cmdDiv.style.display = "none";
resDiv.innerHTML = "<font color='red'>&nbsp;</font>";
srcElem.innerHTML = "View Commands";
} else {
var tempCliCmds = this.storeCommands(true);
var dispCliCmds = "";
for( var x=0; x<tempCliCmds.length; x++ )
dispCliCmds += tempCliCmds[x] + "<br />";
dispCliCmds = ( dispCliCmds.length == 0 ) ? WebUtil.noChangeMsg : dispCliCmds;
var vm = document.getElementById('commands');
vm.innerHTML = dispCliCmds;
cmdDiv.style.display = 'block';
resDiv.innerHTML = "<font color='red'>&nbsp;</font>";
srcElem.innerHTML = "Hide Commands";
}
}
this.storeCommands = function( isView ) {
var cmd = new Array();
try {
var proflist = profileHelper.proflist.getArray();
var tCmd = AuthProfiles.proflist.buildCommands(isView);
if(tCmd.length > 0)
cmd = cmd.concat(tCmd);
} catch (e) {
if (e!="validate failure")
throw(e);
}
return cmd;
}
this.applyCmd = function() {
var cmd = this.storeCommands();
var eVm = document.getElementById('result');
var errMsg = "";
for( var i=0; i<cmd.length; i++ ) {
var xDoc = WebUtil.execXml( WebUtil.execCommandContextXml+"?"+encodeText(cmd[i]));
var dataNode = null;
if( xDoc != null ) dataNode = WebUtil.getResult(xDoc);
if( WebUtil.isError(dataNode) ) {
errMsg += "<font color='red'>"+WebUtil.isError(dataNode)+"</font><br />";
}
}
WebUtil.stopWait();
if( errMsg.length > 0 ) {
if( eVm ) eVm.innerHTML = errMsg;
} else {
if( eVm ) eVm.innerHTML = "<font color='blue'>Configuration Updated successfully.</font>";
}
}
this.getProfileObj = function( keyword ) {
var rObj = null;
switch( keyword ) {
case "aaa":
rObj = profileHelper.getProfileObject("aaa"); break;
case "mac":
rObj = profileHelper.getProfileObject("mac_auth"); break;
case "dot1x":
rObj = profileHelper.getProfileObject("dot1x_auth"); break;
case "captive-portal":
rObj = profileHelper.getProfileObject("cp_auth"); break;
case "vpn":
rObj = profileHelper.getProfileObject("vpn_auth"); break;
case "via-auth":
rObj = profileHelper.getProfileObject("via_auth"); break;
case "via-conn":
rObj = profileHelper.getProfileObject("via_connection"); break;
case "via-web-auth":
rObj = profileHelper.getProfileObject("via_web_auth"); break;
case "sdot1x":
rObj = profileHelper.getProfileObject("stateful_dot1x_auth"); break;
case "wired":
rObj = profileHelper.getProfileObject("wired_auth"); break;
default:
rObj = null;
}
return rObj;
}
this.displayAaaDetail = function( divId, prfName ) {
var vm = document.getElementById(divId);
var obj = this.getProfileObj("aaa", prfName);
if(vm) {
vm.innerHTML = obj.showDetail(prfName);
var pObj = obj.children.get(obj.id+prfName);
} else return obj.showDetail( prfName );
}
this.deleteProfile = function( profileName, profileType ) {
if( confirm("Are you sure you want to delete profile \""+profileName+"\"?") ) {
var cmd = "no aaa authentication "+profileType+ " \"" + profileName + "\"";
var xDoc = WebUtil.execXml( WebUtil.execCommandContextXml+"?"+encodeText(cmd));
var dataNode = null;
if( xDoc != null )
dataNode = WebUtil.getResult( xDoc );
if( WebUtil.isError( dataNode ) ) {
alert( WebUtil.isError( dataNode ) );
return;
}
this.getHeaderHTML();
}
return;
}
this.getUsedByColumn = function() {
var grandParents = "";
for( var i=0; i<this.authProfiles.length; i++ ) {
try {
var pObj = this.getParentNode( this.authProfiles[i] );
grandParents = this.getGrandParentNode( pObj );
this.extractGrandParentObj( grandParents, i );
} catch (e) {
}
}
}
this.getAaaMainProfileNode = function() {
var cmd = "show aaa main-profile summary";
var xDoc = WebUtil.execXml( WebUtil.execCommandContextXml+"?"+encodeText(cmd));
var dataNode = null;
if( xDoc != null )  dataNode = WebUtil.getResult(xDoc);
if( WebUtil.isError(dataNode) ) {
alert( WebUtil.isError(dataNode) );
return;
}
return dataNode;
}
this.getAaaMainProfileObj = function() {
var node = this.getAaaMainProfileNode();
var data = node.getElementsByTagName("r");
var obj  = new Array();
for( var i=0; i<data.length; i++ ) {
var oLength = obj.length;
obj[oLength] = new Object();
obj[oLength].name  = (data[i].childNodes[0].hasChildNodes()) ? data[i].childNodes[0].childNodes[0].nodeValue : "";
obj[oLength].role  = (data[i].childNodes[1].hasChildNodes()) ? data[i].childNodes[1].childNodes[0].nodeValue : "";
obj[oLength].mac   = (data[i].childNodes[2].hasChildNodes()) ? data[i].childNodes[2].childNodes[0].nodeValue : "";
obj[oLength].dot1x = (data[i].childNodes[3].hasChildNodes()) ? data[i].childNodes[3].childNodes[0].nodeValue : "";
obj[oLength].rad   = (data[i].childNodes[4].hasChildNodes()) ? data[i].childNodes[4].childNodes[0].nodeValue : "";
obj[oLength].xml   = (data[i].childNodes[5].hasChildNodes()) ? data[i].childNodes[5].childNodes[0].nodeValue : "";
obj[oLength].rfc   = (data[i].childNodes[6].hasChildNodes()) ? data[i].childNodes[6].childNodes[0].nodeValue : "";
obj[oLength].udr   = (data[i].childNodes[7].hasChildNodes()) ? data[i].childNodes[7].childNodes[0].nodeValue : "";
obj[oLength].roam  = (data[i].childNodes[8].hasChildNodes()) ? data[i].childNodes[8].childNodes[0].nodeValue : "";
}
return obj;
}
this.displayAaaMainProfile = function( divId, o ) {
var obj = (o != null) ? o : this.getAaaMainProfileObj();
var vm  = document.getElementById(divId);
var str = "";
str = "<div class='genericcontainer' style='padding:5px'>";
str += "<div class='staticheader'><h3>AAA Profiles Summary</h3></div>";
str += "<div class='tablecontainer profileTblcontainer'><table class='datatable zebrastrip'><tbody>";
str += "<th>Name</th><th>Role</th><th>MAC Auth.</th><th>802.1x Auth.</th><th>RADIUS Acct.</th>";
str += "<th>XML-API Auth.</th><th>RFC 3576 Auth.</th><th>Actions</th>";
allProfileReference.command = "show reference aaa profile";
for( var i=0; i<obj.length; i++ ) {
var profId = "aaa_prof"+obj[i].name;
str += "<tr><td><a style='cursor:pointer' onClick='AuthProfiles.proflist.expProfile(\""+profId+"\")'>";
str += obj[i].name+"</a></td>";
str += "<td>"+obj[i].role+"</td>";
str += "<td>"+obj[i].mac+"</td>";
str += "<td>"+obj[i].dot1x+"</td>";
str += "<td>"+obj[i].rad+"</td>";
str += "<td>"+obj[i].xml+"</td>";
str += "<td>"+obj[i].rfc+"</td>";
str += "<td><input type='button' class='button' value='Show Reference' onClick='allProfileReference.show(\""+obj[i].name+"\")' "+this.isMasterStr+" />";
str += "&nbsp;<input type='button' class='button' value='Delete' onClick='AuthProfileNames.aaaUtil(\""+obj[i].name+"\", \"delete\")' "+this.isMasterStr+" /></td></tr>";
}
if( obj.length == 0 )
str += "<tr><td colspan='8'>None found</td></tr>";
str += "<tr class='datatableplaintr'><td colspan='8'>";
str += "<div id='addNewAaa'><input type='button' class='button' value='Add' onClick='AuthProfileNames.displayAddNewAaa()' "+this.isMasterStr+" /></div>";
str += "</td></tr>";
str += "</tbody></table>";
str += "</div></div>";
if(vm) vm.innerHTML = str;
else return str;
}
this.displayAddNewAaa = function() {
var vm = document.getElementById( 'addNewAaa' );
var str = "";
str = "<table class='datatable' width='100%'><tbody>";
str += "<tr><td width='60%'><input type='text' name='newAaa' /></td>";
str += "<td><input type='button' class='button' value='Add' onClick='AuthProfileNames.aaaUtil( document.getElementsByName(\"newAaa\")[0].value, \"add\")' />&nbsp;";
str += "<input type='button' class='button' value='Cancel' onClick='AuthProfileNames.onCancelAddAaa()' /></td></tr>";
str += "</tbody></table>";
if( vm ) vm.innerHTML = str;
else return str;
}
this.onCancelAddAaa = function() {
var vm = document.getElementById('addNewAaa');
if( vm ) {
var dispAddBtnStr = "<input type='button' class='button' value='Add' onClick='AuthProfileNames.displayAddNewAaa()' "+this.isMasterStr+" />";
vm.innerHTML = dispAddBtnStr;
vm.style.display = "block";
}
}
this.aaaUtil = function( prfName, action ) {
var cmd = "";
if( action == "delete" ) {
if( !confirm( "Are you sure you want to delete \""+prfName+"\"?" ) ) return;
cmd += "no ";
}
var apgroup_invchars = new RegExp(/[\\\/<>|+$&\(\)\;\?\'\"\*]+/);
if (prfName.match(apgroup_invchars)) {
alert("The following characters are not allowed \\/\"\'<>|+\$&()?*; .");
return;
}
cmd += "aaa profile "+ escquote(prfName);
var xDoc = WebUtil.execXml( WebUtil.execCommandContextXml+"?"+encodeText(cmd));
var dataNode = null;
if( xDoc != null ) dataNode = WebUtil.getResult(xDoc);
if( WebUtil.isError(dataNode) ) {
var errVm = document.getElementById('result');
if(errVm) errVm.innerHTML = "<font color='red'>"+WebUtil.isError(dataNode)+"</font>";
else alert( WebUtil.isError(dataNode) );
return;
}
this.getHeaderHTML();
}
this.debugFunctionGP = function( o ) {
var debugMsg = "DEBUG: [debugFunctionGP]";
function dump (arr,level) {
var dumped_text = "";
if(!level) level = 0;
var level_padding = "";
for(var j=0;j<level+1;j++) level_padding += "    ";
if(typeof(arr) == 'object') {
for(var item in arr) {
var value = arr[item];
if(typeof(value) == 'object') {
dumped_text += level_padding + "'" + item + "' ...\n";
dumped_text += dump(value,level+1);
} else {
dumped_text += level_padding + "'" + item + "' => \"" + value + "\"\n";
}
}
} else {
dumped_text = "===>"+arr+"<===("+typeof(arr)+")";
}
return dumped_text;
}
for( var x=0; x<o.length; x++ ) {
debugMsg += "\n\n"+dump(o[x]);
}
alert( debugMsg );
}
this.extractGrandParentObj = function( o, id ) {
var container = new Array();
for( var i=0; i<o.length; i++ ) {
for( var j=0; j<o[i].row.length; j++ ) {
var data = o[i].row[j];
container[container.length] = data.pName;
}
}
var nCont = container;
var tStr  = "";
for( var k=0; k<nCont.length; k++ ) {
tStr += nCont[k];
if( k != (nCont.length-1) )
tStr += ", ";
}
this.authProfiles[id].usedby = tStr;
}
this.getParentNode = function( obj ) {
if (obj.feature!=null &&
!WebUtil.isLicenseKeysInstalled(obj.feature)) {
throw "no license";
}
var cmd = "show references aaa authentication ";
cmd += obj.type + " \""+obj.name+"\"";
var xDoc = WebUtil.execXml( WebUtil.execCommandContextXml+"?"+encodeText(cmd));
var dataNode = null;
if( xDoc != null )
dataNode = WebUtil.getResult( xDoc );
if( WebUtil.isError( dataNode ) ) {
alert( WebUtil.isError( dataNode ) );
return;
}
var pNode = this.getParentObj( dataNode );
return pNode;
}
this.getParentObj = function( node ) {
var data = node.getElementsByTagName('r');
var tRef = node.getElementsByTagName('data');
var obj  = new Object();
obj.row  = new Array();
var oLength = "";
for( var i=0; i<data.length; i++ ) {
oLength = obj.row.length;
obj.row[oLength] = new Object();
obj.row[oLength].pType  = (data[i].childNodes[0].hasChildNodes() ) ? data[i].childNodes[0].childNodes[0].nodeValue : "";
obj.row[oLength].pName  = (data[i].childNodes[1].hasChildNodes() ) ? data[i].childNodes[1].childNodes[0].nodeValue : "";
obj.row[oLength].pParam = (data[i].childNodes[2].hasChildNodes() ) ? data[i].childNodes[2].childNodes[0].nodeValue : "";
obj.row[oLength].pCount = (data[i].childNodes[3].hasChildNodes() ) ? data[i].childNodes[3].childNodes[0].nodeValue : "";
}
for( var j=0; j<tRef.length; j++ )
if( tRef[j].attributes[0].nodeValue.match("Total References") != null )
obj.tRef = tRef[j].childNodes[0].nodeValue;
return obj;
}
this.getGrandParentNode = function( obj ) {
var gpData = new Array()
for( var i=0; i<obj.row.length; i++ ) {
var cmd = "show references aaa profile " + obj.row[i].pName;
var xDoc = WebUtil.execXml( WebUtil.execCommandContextXml+"?"+encodeText(cmd));
if( xDoc != null )
dataNode = WebUtil.getResult( xDoc );
if( WebUtil.isError( dataNode ) ) {
alert( WebUtil.isError( dataNode ) );
return;
}
gpData[gpData.length] = this.getParentObj( dataNode );
}
return gpData;
}
}
L2AuthProfileNames = new AuthProfileNames();
L3AuthProfileNames = new AuthProfileNames();
AuthProfileNames = new AuthProfileNames();
L2AuthProfileNames.getHeaderHTML = function() {
var vObj = new Array();
vObj[0] = new Object();
vObj[0].id = "spanel1";
vObj[0].isBorder = false;
vObj[0].height   = 100;
vObj[0].width    = 25;
vObj[1] = new Object();
vObj[1].id = "spanel2";
vObj[1].isBorder = true;
vObj[1].height   = 100;
vObj[1].width    = 75;
var spage = new scrollable( vObj, null, true );
var str = "";
str = "<h2 class='sectiontitle'><em>Security > Authentication > </em>L2 Authentication</h2>";
str += ConfigSwitchHeader.getAuthenticationHeaderHTML("l2prof");
str += "<div id='tabcontentscontainer'>";
str += spage.show();
str += "<div id='spanel4' style='display:none;";
str += "'></div>";
str += "</div>";
str += "<div id='tabcontentscontainer'>";
str += WebUtil.showApplyCommandBar( "&nbsp;", "L2AuthProfileNames.toggleCommands(this)", "WebUtil.startWait(\"L2AuthProfiles.executeCommands()\")", WebUtil.isMaster() );
str += "<div>";
var vm  = WebUtil.show( "displayArea", true );
vm.innerHTML = str;
spage.setSize();
this.constructL2AuthProfileTree( vObj[0].id, vObj[1].id );
ArciNavList.setActive("Authentication");
ArciHelper.setTitle("L2 Authentication");
}
L3AuthProfileNames.getHeaderHTML = function() {
var vObj = new Array();
vObj[0] = new Object();
vObj[0].id = "spanel1";
vObj[0].isBorder = false;
vObj[0].height   = 100;
vObj[0].width    = 25;
vObj[1] = new Object();
vObj[1].id = "spanel2";
vObj[1].isBorder = true;
vObj[1].height   = 100;
vObj[1].width    = 75;
var spage = new scrollable( vObj, null, true );
var str = "";
str = "<h2 class='sectiontitle'><em>Security > Authentication > </em>L3 Authentication</h2>";
str += ConfigSwitchHeader.getAuthenticationHeaderHTML("l3prof");
str += "<div id='tabcontentscontainer'>";
str += spage.show();
str += "<div id='spanel4' style='display:none;";
str += "'></div>";
str += "</div>";
str += "<div id='tabcontentscontainer'>";
str += WebUtil.showApplyCommandBar( "&nbsp;", "L3AuthProfileNames.toggleCommands(this)", "WebUtil.startWait(\"L3AuthProfiles.executeCommands()\")", WebUtil.isMaster() );
str += "<div>";
var vm  = WebUtil.show( "displayArea", true );
vm.innerHTML = str;
spage.setSize();
this.constructL3AuthProfileTree( vObj[0].id, vObj[1].id );
ArciNavList.setActive("Authentication");
ArciHelper.setTitle("L3 Authentication");
}
function authProfMgr( name ) {
this.name = name;
this.custDisplayStr = new Array();
this.init = function( customObj ) {
if (customObj) {
this.constructCustomDispStr(customObj);
}
this.getData();
}
this.getData = function() {
var i=0;
this.manage();
for (pkey in builders) {
if (builders[pkey].name == "ap_group" ||
builders[pkey].name == "ap_name" )
continue;
if(builders[pkey].name == "aaa_prof") {
pObj=builders[pkey].buildProfileType(this, this,"default");
this.manage(pObj);
}
}
}
this.constructCustomDispStr = function( customObj ) {
for(var i=0; i<customObj.length; i++ ) {
this.custDisplayStr[customObj[i].type] = customObj[i].customStr;
}
}
}
authProfMgr.prototype = new ProfileManager;
AuthProfiles = new authProfMgr("AuthProfiles");
L2AuthProfiles = new authProfMgr("L2AuthProfiles");
L2AuthProfiles.getData = function() {
var i=0;
this.manage();
for (pkey in builders) {
if (builders[pkey].name == "ap_group" ||
builders[pkey].name == "ap_name" )
continue;
if (builders[pkey].name == "mac_auth_profile" ||
builders[pkey].name == "dot1x_auth_profile" ||
builders[pkey].name == "stateful_dot1x_auth_profile") {
pObj=builders[pkey].buildProfileType(this, this,"default");
this.manage(pObj);
}
}
}
L3AuthProfiles = new authProfMgr("L3AuthProfiles");
L3AuthProfiles.getData = function() {
var i=0;
this.manage();
for (pkey in builders) {
if (builders[pkey].name == "ap_group" ||
builders[pkey].name == "ap_name" )
continue;
if (builders[pkey].name == "cp_auth_profile" ||
builders[pkey].name == "vpn_auth_profile" ||
builders[pkey].name == "ntlm_auth_profile" ||
builders[pkey].name == "krb_auth_profile" ||
builders[pkey].name == "wispr_auth_profile" ||
(WebUtil.isLicenseKeyInstalled(WebUtil.WLAN_SECURITY_VPN) && (builders[pkey].name == "via_auth_profile" ||
builders[pkey].name == "via_connection_profile" ||
builders[pkey].name == "via_web_authentication"))) {
pObj=builders[pkey].buildProfileType(this, this,"default");
this.manage(pObj);
}
}
}
function AuthAdvanced() {
this.radClient = new Object();
this.aaaTimers = new Object();
this.dnsQueryInterval = new Object();
this.aaaTimers.luid  = "uit";
this.aaaTimers.lasdt = "asdt";
this.aaaTimers.llul  = "lul";
this.aaaTimers.statsid  = "ustatsid";
this.dnsQueryInterval.ldqi = "dqi";
this.build_type = WebUtil.getBuildType(WebUtil.getSwitchModel());
this.getAaaTimersNode = function() {
var cmd = "";
cmd = "show aaa timers";
var xDoc = WebUtil.execXml( WebUtil.execCommandContextXml+"?"+encodeText(cmd));
var dataNode = (xDoc != null) ? WebUtil.getResult(xDoc) : null;
return dataNode;
}
if(WebUtil.in_array(this.build_type, "porfidio, grappa, grozdova, ouzo, palinka, amarula")){
this.survivabilityNodes = function(){
var cmd = "show aaa auth-survivability ";
var xDoc = WebUtil.execXml( WebUtil.execCommandContextXml+"?"+encodeText(cmd));
var dataNode = (xDoc != null) ? WebUtil.getResult(xDoc) : null;
return dataNode;
}
this.survivabilityObj = function() {
var node = this.survivabilityNodes();
var data = node.getElementsByTagName("data");
if (data){
if(data[0].childNodes[0].nodeValue.match(new RegExp(/Auth-Survivability:\s(.*)\s\(/))){
this.oldAuthSEnable = (RegExp.$1=="Disabled" ?"":"Checked");
}
if(data[1].childNodes[0].nodeValue.match(new RegExp(/Survival-Server Server-Cert: (.*)/))){
this.oldServerCert = RegExp.$1 == "N/A" ? "": RegExp.$1;
}
if(data[2].childNodes[0].nodeValue.match(new RegExp(/Survival-Server Cache lifetime: (.*) hours/))){
this.oldCacheLifeTime = RegExp.$1;
}
}
}
}
this.getAaaTimersObj = function() {
var node = this.getAaaTimersNode();
var data = node.getElementsByTagName('data');
for(var i=0; i<data.length; i++) {
var str = data[i].childNodes[0].nodeValue.split("=");
if( str[0].toLowerCase().match("user idle timeout") != null ) {
var tuit = JsspCore.trim(str[1]).split( " " );
var tvalue=parseInt(tuit[0]);
var tunit=tuit[1];
if(tunit=="minutes")
{
this.aaaTimers.unit="min";
this.aaaTimers.uit =tvalue;
}
else
{
this.aaaTimers.uit =tvalue;
this.aaaTimers.unit="sec";
}
} else if( str[0].toLowerCase().match("auth server dead time") != null ) {
var tasdt = JsspCore.trim(str[1]).split( " " );
this.aaaTimers.asdt = parseInt(tasdt[0]);
} else if( str[0].toLowerCase().match("logon user lifetime") != null ) {
var tlul = JsspCore.trim(str[1]).split( " " );
this.aaaTimers.lul = parseInt(tlul[0]);
} else if( str[0].toLowerCase().match("user interim stats frequency") != null ) {
var tustats = JsspCore.trim(str[1]).split( " " );
var tvalue=parseInt(tustats[0]);
var tunit=tustats[1];
if(tunit=="minutes")
{
this.aaaTimers.ustatsunit = "min";
this.aaaTimers.ustats = tvalue;
}
else
{
this.aaaTimers.ustats = tvalue;
this.aaaTimers.ustatsunit = "sec";
}
}
}
}
this.displayAaaTimers = function() {
var isMasterStr = WebUtil.isMaster();
var str = "";
str = "<div class='genericcontainer'>";
str += "<div class='staticheader'><h3>Authentication Timers</h3></div>";
str += "<table class='datatable'><tbody>";
str += "<tr><td class='labelcell' width='40%'>User Idle Timeout</td>";
str += "<td><input type='text' name='"+this.aaaTimers.luid+"' "+isMasterStr+"/>" ;
str += "<select name='timeunit' "+isMasterStr+">";
if(this.aaaTimers.unit=="min")
{
str += "<option value='min' selected='selected'>min</option>";
str += "<option value='sec'>sec</option>";
}
else
{
str += "<option value='min'>min</option>";
str += "<option value='sec' selected='selected'>sec</option>";
}
str += "</select>";
str +="</td></tr>";
str += "<tr><td class='labelcell'>Authentication Server Dead Time (min)</td>";
str += "<td><input type='text' name='"+this.aaaTimers.lasdt+"' "+isMasterStr+" /></td></tr>";
str += "<tr><td class='labelcell'>Logon User Lifetime (min) </td>";
str += "<td><input type='text' name='"+this.aaaTimers.llul+"' "+isMasterStr+" /></td></tr>";
str += "<tr><td class='labelcell' width='40%'>User Interim stats frequency</td>";
str += "<td><input type='text' name='"+this.aaaTimers.statsid+"' "+isMasterStr+"/>" ;
str += "<select name='ustats_unit' "+isMasterStr+">";
if(this.aaaTimers.ustatsuntit=="min")
{
str += "<option value='min' selected='selected'>min</option>";
str += "<option value='sec'>sec</option>";
}
else
{
str += "<option value='min'>min</option>";
str += "<option value='sec' selected='selected'>sec</option>";
}
str += "</select>";
str +="</td></tr>";
str += "</tbody></table>";
str += "</div>";
return str;
}
this.getDNSQueryIntervalNode = function() {
var cmd = "";
cmd = "show aaa dns-query-interval";
var xDoc = WebUtil.execXml( WebUtil.execCommandContextXml+"?"+encodeText(cmd));
var dataNode = (xDoc != null) ? WebUtil.getResult(xDoc) : null;
return dataNode;
}
this.getDNSQueryIntervalObj = function() {
var node = this.getDNSQueryIntervalNode();
var data = node.getElementsByTagName('data');
for(var i=0; i<data.length; i++) {
var str = data[i].childNodes[0].nodeValue.split("=");
if( str[0].toLowerCase().match("dns query interval") != null ) {
var tdqi = JsspCore.trim(str[1]).split( " " );
this.dnsQueryInterval.dqi = parseInt(tdqi[0]);
} else ;
}
}
this.displayDNSQueryInterval = function() {
var isMasterStr = WebUtil.isMaster();
var str = "";
str = "<div class='genericcontainer'>";
str += "<div class='staticheader'><h3>DNS Query Interval</h3></div>";
str += "<table class='datatable'><tbody>";
str += "<tr><td class='labelcell' width='40%'>DNS Query Interval (min)</td>";
str += "<td><input type='text' name='"+this.dnsQueryInterval.ldqi+"' "+isMasterStr+" /></td></tr>";
str += "</tbody></table>";
str += "</div>";
return str;
}
this.displayAuthSurvivability = function(){
var serverCertArr = this.getServerCert();
var str = "";
str = "<div class='genericcontainer'>";
str += "<div class='staticheader'><h3>Survivability</h3></div>";
str += "<table class='datatable'><tbody>";
str += "<tr><td class='labelcell' width='40%'>Enable Auth Survivability </td>";
str += "<td><input type='checkbox' name='AuthSEnable' "+this.oldAuthSEnable+"/></td></tr>";
str += "<tr><td class='labelcell' width='40%'>Server Certificate </td>";
str += "<td><select name='serverCertSelect'>";
str += "<option value=''>N/A</option>";
for( var i=0; i<serverCertArr.length; i++ ) {
str += "<option value='"+serverCertArr[i]+"' ";
str += (this.oldServerCert == serverCertArr[i]) ? "selected" : "";
str += ">"+serverCertArr[i]+"</option>";
}
str += "</select></td></tr>";
str += "<tr><td class='labelcell' width='40%'>Cache Lifetime (hrs)</td>";
str += "<td><input type='text' size = '10' name='cacheLifetime' value = "+this.oldCacheLifeTime+"></td></tr>";
str += "</tbody></table>";
str += "</div>";
return str;
}
this.getServerCert = function() {
var execCommand =  "?show crypto-local pki serverCert";
var dataNode =  WebUtil.execXml(WebUtil.execCommandContextXml + execCommand);
var arr = WebUtil.parseCliTable(dataNode);
arr     = arr[0] ;
var serverCertsName = [];
for (var i = 0;i<arr.rows.length;i++){
serverCertsName.push(arr.rows[i][0]);
}
return serverCertsName;
}
this.popValues = function() {
var uit = document.getElementsByName(this.aaaTimers.luid)[0];
var asdt = document.getElementsByName(this.aaaTimers.lasdt)[0];
var lul  = document.getElementsByName(this.aaaTimers.llul)[0];
var ustats  = document.getElementsByName(this.aaaTimers.statsid)[0];
var nasipaddr = document.getElementsByName("nasipaddr")[0];
var srcinterface = document.getElementsByName("srcinterface")[0];
var nasipaddrv6 = document.getElementsByName("nasipaddrv6")[0];
var srcinterfacev6 = document.getElementsByName("srcinterfacev6")[0];
var srcInterface_ipaddrv6 = document.getElementsByName("srcinterface_ipaddrv6")[0];
var dqi = document.getElementsByName(this.dnsQueryInterval.ldqi)[0];
var tacacsSource = document.getElementsByName('selsrcinterfaceTac')[0];
var tacacsSourcev6 = document.getElementsByName('tacacs_srcinterfacev6')[0];
var tacacsSourceIPv6 = document.getElementsByName('tacacs_srcinterface_ipaddrv6')[0];
uit.value  = this.aaaTimers.uit;
asdt.value = this.aaaTimers.asdt;
lul.value  = this.aaaTimers.lul;
ustats.value = this.aaaTimers.ustats;
nasipaddr.value = this.radClient.nasip;
if(this.radClient.vlanid=="vlan 0" && this.radClient.srcint !="0.0.0.0")
srcinterface.value ="loopback";
else
srcinterface.value = this.searchVlan( this.radClient.srcint);
nasipaddrv6.value = this.radClient.nasipv6;
if(this.radClient.ipv6vlanid=="vlan 0" && this.radClient.srcintv6 !="::")
srcinterfacev6.value="loopback";
else
srcinterfacev6.value = this.searchVlan( this.radClient.srcintv6, true);
srcInterface_ipaddrv6.value = this.radClient.srcintv6
dqi.value = this.dnsQueryInterval.dqi;
tacacsSource.value = this.tacacsSource;
tacacsSourcev6.value = this.tacacsSourcev6;
tacacsSourceIPv6.value = this.tacacsSourceIPv6;
}
this.searchVlan = function( pIpAddr, ipv6) {
if (ipv6) {
var rClient = this.radClient.ipInterfacev6;
for(var vlanid in this.radClient.ipInterfacev6) {
for(var a = 0; a < this.radClient.ipInterfacev6[vlanid].addrs.length;  a++) {
if (this.radClient.ipInterfacev6[vlanid].addrs[a].ipaddr == pIpAddr)
return vlanid
}
}
return "";
} else {
var rClient = this.radClient.ipInterface;
var counter = 0;
while( counter < rClient.length && rClient[counter].ipaddr != pIpAddr )
counter++;
if( rClient[counter] )
return rClient[counter].vlanid;
else
return "";
}
}
this.getRadClientNode = function(key) {
var cmd = "";
switch(key) {
case "nasip": cmd = "show ip radius nas-ip"; break;
case "srcint": cmd = "show ip radius source-interface"; break;
case "ipint": cmd = "show ip interface brief"; break;
case "ipintv6": cmd = "show ipv6 interface brief"; break;
case "iptacacs": cmd = "show ip tacacs source-interface";break;
}
var xDoc = WebUtil.execXml( WebUtil.execCommandContextXml+"?"+encodeText(cmd));
var dataNode = (xDoc != null) ? WebUtil.getResult(xDoc) : null;
return dataNode;
}
this.getRadClientObj = function() {
var node = null;
var data = null;
var ipintRegex = new RegExp(/^\s*.*\s+IP\s+address\s+=\s+([0-9.]*)/);
var ipintRegexv6 = new RegExp(/^\s*.*\s+IPv6\s+address\s+=\s+([0-9abcdefABCDEF:]*)/);
node = this.getRadClientNode("nasip");
data = node.getElementsByTagName("data");
for( var i=0; i<data.length; i++) {
var str = data[i].childNodes[0].nodeValue;
if( str.match(ipintRegex) != null )
this.radClient.nasip = RegExp.$1;
else if( str.match(ipintRegexv6) != null )
this.radClient.nasipv6 = RegExp.$1;
}
node = this.getRadClientNode("srcint");
data = node.getElementsByTagName("data");
for( var i=0; i<data.length; i++) {
var str = data[i].childNodes[0].nodeValue;
if ((str.match(new RegExp(/Global radius client source IP address = (.*)/)))){
var srcip = RegExp.$1.split(',');
this.radClient.srcint = WebUtil.trimString(srcip[0]);
this.radClient.vlanid = WebUtil.trimString(srcip[1]);
}else if((str.match(new RegExp(/Global radius client source IPv6 address = (.*)/))) )
{  var srcip = RegExp.$1.split(',');
this.radClient.srcintv6 = WebUtil.trimString(srcip[0]);
this.radClient.ipv6vlanid = WebUtil.trimString(srcip[1]);}
}
var ipIntRegex = new RegExp("^(vlan ([0-9.]*)|loopback)[\ ]+([0-9.]*|unassigned) / ([0-9.]*|unassigned)[\ ]+([uUpP]*|[dDoOwWnN]*)\s*(.*)$");
this.radClient.ipInterface = new Array();
node = this.getRadClientNode("ipint");
data = node.getElementsByTagName("data");
for( var i=1; i<data.length; i++) {
var rLength = this.radClient.ipInterface.length;
var rClient = this.radClient.ipInterface;
var str = data[i].childNodes[0].nodeValue;
if( str.match(ipIntRegex) != null ) {
rClient[rLength] = new Object();
var vlanstr = RegExp.$1;
var vlanid  = RegExp.$2;
var ipaddr  = RegExp.$3;
var netmask = RegExp.$4;
var admin   = RegExp.$5;
var protocol= RegExp.$6;
if( vlanstr.toLowerCase().match("vlan") != null ){
rClient[rLength].vlanid = vlanid;
this.interfaceVlan.push(vlanid);
}
else
rClient[rLength].vlanid = "loopback";
rClient[rLength].ipaddr   = ipaddr;
rClient[rLength].netmask  = netmask;
rClient[rLength].admin    = admin;
rClient[rLength].protocol = protocol;
}
}
var ipIntRegexv6 = new RegExp(/^(vlan\s+([0-9]+)|loopback)\s+\[\s*((?:[uU][pP])|(?:[dD][oO][wW][nN]))\/((?:[uU][pP])|(?:[dD][oO][wW][nN]))\s*\]/);
var ipv6addRegexv6 = new RegExp(/^\s*([0-9:a-fA-F]+)\/([0-9]+)\s*/);
this.radClient.ipInterfacev6 = {};
node = this.getRadClientNode("ipintv6");
data = node.getElementsByTagName("data");
for( var i=1; i<data.length; i++) {
if (data[i].childNodes[0].nodeValue.match(ipIntRegexv6)) {
var vlanstr = RegExp.$1;
var vlanid  = RegExp.$2;
var admin   = RegExp.$3;
var protocol= RegExp.$4;
if( vlanstr.toLowerCase().match("vlan") == null )
vlanid = "loopback"
this.radClient.ipInterfacev6[vlanid] = {};
this.radClient.ipInterfacev6[vlanid].admin    = admin;
this.radClient.ipInterfacev6[vlanid].protocol = protocol;
this.radClient.ipInterfacev6[vlanid].addrs = new Array();
for(i++; i < data.length &&
!data[i].childNodes[0].nodeValue.match(ipIntRegexv6) &&
data[i].childNodes[0].nodeValue.match(ipv6addRegexv6); i++) {
var plist = {}
plist.ipaddr   = RegExp.$1;
plist.netmask  = RegExp.$2;
this.radClient.ipInterfacev6[vlanid].addrs[this.radClient.ipInterfacev6[vlanid].addrs.length] = plist;
}
i--;
}
}
this.tacacsSource = "";
this.tacacsSourcev6 = "";
this.tacacsSourceIPv6 = "";
node = this.getRadClientNode("iptacacs");
data = node.getElementsByTagName("data");
for( var i=0; i<data.length; i++){
var str = data[i].childNodes[0].nodeValue;
if ((str.match(new RegExp(/Global tacacs client source IP address = (.*)/)))){
if(str.indexOf('vlan')!==-1){
var tacacsSrcip = str.split(',');
this.tacacsSource = WebUtil.trimString(tacacsSrcip[1]);
if(this.tacacsSource == "vlan 0"){
this.tacacsSource = (tacacsSrcip[0].indexOf("0.0.0.0")==-1)?"loopback":"";
}
}
}
if ((str.match(new RegExp(/Global tacacs client source IPv6 address = (.*)/)))){
if(str.indexOf('vlan')!==-1){
var tacacsSrcipv6 = RegExp.$1.split(',');
this.tacacsSourcev6 = WebUtil.trimString(tacacsSrcipv6[1]);
this.tacacsSourceIPv6 = WebUtil.trimString(tacacsSrcipv6[0]);
if(this.tacacsSourcev6 == "vlan 0"){
this.tacacsSourcev6 = (tacacsSrcipv6[0]!=="::")?"loopback":"";
}
}
}
}
}
this.displayRadClient = function() {
var str = "";
str = "<div class='genericcontainer'>";
str += "<div class='staticheader'><h3>RADIUS Client</h3></div>";
str += "<table class='datatable'><tbody>";
str += "<tr><td class='labelcell' width='40%'>NAS IPv4 Address</td>";
str += "<td><input type='text' name='nasipaddr' /></td></tr>";
str += "<tr><td class='labelcell'>Source Interface v4</td>";
str += "<td><input type='text' name='srcinterface' size='10' />&nbsp;";
str += "<input type='button' class='button' value=' <-- ' onClick='AuthAdvanced.copyEntry(4)' />&nbsp;";
str += "<select name='selsrcinterface'>";
str += "<option value='none'>None</option>";
for( var i=0; i<this.radClient.ipInterface.length; i++ ) {
str += "<option value='"+this.radClient.ipInterface[i].vlanid+"'>"+this.radClient.ipInterface[i].vlanid+"</option>";
}
str += "</select>";
str += "</td>";
str += "</tr>";
str += "<tr><td class='labelcell' width='40%'>NAS IPv6 Address</td>";
str += "<td><input type='text' name='nasipaddrv6' /></td></tr>";
str += "<tr><td class='labelcell'>Source Interface v6</td>";
str += "<td><input type='text' name='srcinterfacev6' size='10' />&nbsp;";
str += "<input type='text' name='srcinterface_ipaddrv6' size='30' />&nbsp;";
str += "<input type='button' class='button' value=' <-- ' onClick='AuthAdvanced.copyEntry(6)' />&nbsp;";
str += "<select name='selsrcinterfacev6'>";
str += "<option value='none'>None</option>";
for( var vlanid in this.radClient.ipInterfacev6 ) {
str += '<optgroup label="' + vlanid + '">'
for(var a = 0;  a < this.radClient.ipInterfacev6[vlanid].addrs.length; a++) {
str += "<option value='"+vlanid + "," + this.radClient.ipInterfacev6[vlanid].addrs[a].ipaddr + "," + this.radClient.ipInterfacev6[vlanid].addrs[a].netmask +"'>" +
this.radClient.ipInterfacev6[vlanid].addrs[a].ipaddr + "/" +this.radClient.ipInterfacev6[vlanid].addrs[a].netmask +
"</option>";
}
str += '</optgroup>'
}
str += "</select>";
str += "</td>"
str += "</tr>"
str += "</tbody></table>";
str += "</div>";
return str;
}
this.displayTACACS = function() {
var str = "";
str = "<div class='genericcontainer'>";
str += "<div class='staticheader'><h3>TACACS Setup</h3></div>";
str += "<table class='datatable'><tbody>";
str += "<tr><td class='labelcell'>Source Address v4</td>";
str += "<td><select name='selsrcinterfaceTac'>";
str += "<option value=''>None</option>";
if(this.interfaceVlan){
for( var i=0; i<this.interfaceVlan.length; i++ ) {
str += "<option value='vlan "+this.interfaceVlan[i]+"'>Vlan "+this.interfaceVlan[i]+"</option>";
}
str += "<option value='loopback'>Loopback</option>";
}
str += "</select>";
str += "</td>"
str += "</tr>"
str += "<tr><td class='labelcell' width='40%'>Source Address v6</td>";
str += "<td><input type='text' name='tacacs_srcinterfacev6' size='10' />&nbsp;";
str += "<input type='text' name='tacacs_srcinterface_ipaddrv6' size='30' />&nbsp;";
str += "<input type='button' class='button' value=' <-- ' onClick='AuthAdvanced.copyEntry(6, 1)' />&nbsp;";
str += "<select name='selsrcinterfaceTac'>";
str += "<option value='none'>None</option>";
for( var vlanid in this.radClient.ipInterfacev6 ) {
str += '<optgroup label="' + vlanid + '">'
for(var a = 0;  a < this.radClient.ipInterfacev6[vlanid].addrs.length; a++) {
str += "<option value='"+vlanid + "," + this.radClient.ipInterfacev6[vlanid].addrs[a].ipaddr + "," + this.radClient.ipInterfacev6[vlanid].addrs[a].netmask +"'>" +
this.radClient.ipInterfacev6[vlanid].addrs[a].ipaddr + "/" +this.radClient.ipInterfacev6[vlanid].addrs[a].netmask +
"</option>";
}
str += '</optgroup>'
}
str += "</select>";
str += "</td>"
str += "</tr>"
str += "</tbody></table>";
str += "</div>";
return str;
}
this.copyEntry = function(version, tacacs) {
if (4 == version) {
var selValue = document.getElementsByName("selsrcinterface")[0].value;
var srcInterface = document.getElementsByName("srcinterface")[0];
srcInterface.value = selValue;
} else if (6 == version && tacacs == null) {
var selValue = document.getElementsByName("selsrcinterfacev6")[0].value.split(/,/);
var srcInterface = document.getElementsByName("srcinterfacev6")[0];
var srcInterface_ipaddrv6 = document.getElementsByName("srcinterface_ipaddrv6")[0];
srcInterface.value = selValue[0];
srcInterface_ipaddrv6.value = (selValue[1])?selValue[1]:"";
} else if (6 == version && tacacs == 1) {
var selValue = document.getElementsByName("selsrcinterfaceTac")[1].value.split(/,/);
var srcInterface = document.getElementsByName("tacacs_srcinterfacev6")[0];
var srcInterface_ipaddrv6 = document.getElementsByName("tacacs_srcinterface_ipaddrv6")[0];
srcInterface.value = (selValue[0]=="loopback"||selValue[0]=="none")?selValue[0]:"vlan "+selValue[0];
srcInterface_ipaddrv6.value = (selValue[1])?selValue[1]:"";
}
}
this.toggleCommands = function( srcElem ) {
var cmdDiv = document.getElementById('commands');
var resDiv = document.getElementById("result");
resDiv.innerHTML = "&nbsp;";
if( cmdDiv.style.display == "block" ) {
cmdDiv.style.display = "none";
srcElem.innerHTML = "View Commands";
} else {
var cmd = this.storeCommands( true );
var cmdStr = "";
if (!cmd || !cmd.length) {
cmd = [];
}
for( var i=0; i<cmd.length; i++ )
cmdStr += cmd[i] + "<br />";
if( cmd.length == 0 )
cmdDiv.innerHTML = WebUtil.noChangeMsg;
else
cmdDiv.innerHTML = cmdStr;
cmdDiv.style.display = 'block';
srcElem.innerHTML = "Hide Commands";
}
}
this.checkTimeRange=function(v, unit)
{
if(v==0)
return true;
if(unit=="min")
{
if(v<1 || v>255)
return false;
}
else
{
if(v<30 || v>15300)
return false;
}
return true;
}
this.checkStatsTimeRange=function(v, unit)
{
if(unit=="min")
{
if(v<5 || v>10)
return false;
}
else
{
if(v<300 || v>600)
return false;
}
return true;
}
this.storeCommands = function( isView ) {
var cmd = new Array();
var tab = "&nbsp;&nbsp;&nbsp;";
var err = new Array();
var uit = document.getElementsByName(this.aaaTimers.luid)[0];
var sel=document.getElementsByName("timeunit")[0];
var unit=sel.options[sel.selectedIndex].value;
var asdt = document.getElementsByName(this.aaaTimers.lasdt)[0];
var lul  = document.getElementsByName(this.aaaTimers.llul)[0];
var ustats  = document.getElementsByName(this.aaaTimers.statsid)[0];
var statssel=document.getElementsByName("ustats_unit")[0];
var statsunit = statssel.options[statssel.selectedIndex].value;
if(WebUtil.in_array(this.build_type, "porfidio, grappa, grozdova, ouzo, palinka, amarula") && !isFIPS){
var nauthSenable = (document.getElementsByName("AuthSEnable")[0].checked ? "Checked": "") ;
var nserverCert = document.getElementsByName("serverCertSelect")[0].value;
var ncacheLifeTime = document.getElementsByName("cacheLifetime")[0];
if( !this.validateInt( ncacheLifeTime.value ) || !this.checkRange( ncacheLifeTime.value, 1, 168 ) ) {
alert("Enter a valid lifetime value (1-168 hours) for cached credential.");
ncacheLifeTime.select();
return;
}
}
if( !this.validateInt( uit.value ) || !this.checkTimeRange( uit.value, unit ) )
{
alert("Enter a valid Idle Timeout value (1-255 minutes) or (30-15300 seconds). 0 minute means there is no timeout. ");
uit.select();
return;
}
if( !this.validateInt( asdt.value ) || !this.checkRange( asdt.value, 0, 60 ) ) {
alert("Enter a valid Auth. Server Dead Time value(0-60 minutes).");
asdt.select();
return;
}
if( !this.validateInt( lul.value ) || !this.checkRange( lul.value, 0, 255 ) ) {
alert("Enter a valid Auth. Server User Lifetime value(0-255 minutes).");
lul.select();
return;
}
if( !this.validateInt( ustats.value ) || !this.checkStatsTimeRange( ustats.value, statsunit ) )
{
alert("Enter a valid User Interim Stats Timeout value (5-10 minutes) or (300-600 seconds). ");
ustats.select();
return;
}
if(WebUtil.in_array(this.build_type, "porfidio, grappa, grozdova, ouzo, palinka, amarula") && !isFIPS){
if(this.oldAuthSEnable != nauthSenable) {
if ( nauthSenable == "Checked"){
cmd[cmd.length] = "aaa auth-survivability enable ";
}else {
cmd[cmd.length] = "no aaa auth-survivability enable ";
}
}
if(this.oldServerCert != nserverCert) {
if(nserverCert == "") {
cmd[cmd.length] = "no aaa auth-survivability server-cert ";
} else {
cmd[cmd.length] = "aaa auth-survivability server-cert "+nserverCert ;
}
}
if(this.oldCacheLifeTime != ncacheLifeTime.value){
if(ncacheLifeTime.value == ""){
cmd[cmd.length] = "no aaa auth-survivability cache-lifetime ";
} else {
cmd[cmd.length] = "aaa auth-survivability cache-lifetime "+ncacheLifeTime.value;
}
}
}
if( this.aaaTimers.uit != uit.value || this.aaaTimers.unit!=unit)
{
if(unit !="sec" || uit.value=="0")
cmd[cmd.length] = "aaa timers idle-timeout "+uit.value;
else
cmd[cmd.length] = "aaa timers idle-timeout "+uit.value+" seconds";
}
if( this.aaaTimers.asdt != asdt.value )
cmd[cmd.length] = "aaa timers dead-time "+asdt.value;
if( this.aaaTimers.lul != lul.value )
cmd[cmd.length] = "aaa timers logon-lifetime "+lul.value;
if( this.aaaTimers.ustats != ustats.value || this.aaaTimers.ustatsunit!=statsunit)
{
if(statsunit !="sec" || ustats.value=="0")
cmd[cmd.length] = "aaa timers stats-timeout "+ustats.value;
else
cmd[cmd.length] = "aaa timers stats-timeout "+ustats.value+" seconds";
}
var nasip = document.getElementsByName("nasipaddr")[0];
var srcinterface = document.getElementsByName("srcinterface")[0];
if (nasip.value.length > 0 && WebUtil.validateIP(JsspCore.trim(nasip.value)) != "") {
alert( "Enter a valid NAS IPv4 Address." );
nasip.select();
return;
}
if( nasip.value == "" )
cmd[cmd.length] = "no ip radius nas-ip " + this.radClient.nasip;
else if( this.radClient.nasip != nasip.value )
cmd[cmd.length] = "ip radius nas-ip "+nasip.value;
var sVlan = this.searchVlan(this.radClient.srcint);
if (this.radClient.vlanid=="vlan 0" && this.radClient.srcint !="0.0.0.0")
sVlan = "loopback";
if( sVlan != srcinterface.value) {
if( srcinterface.value.toLowerCase().match("loopback") != null )
cmd[cmd.length] = "ip radius source-interface loopback";
else if( srcinterface.value.toLowerCase().match("none") != null ) {
var tCmd = "no ip radius source-interface ";
if( sVlan == "loopback") tCmd += "loopback";
else tCmd += "vlan " + sVlan;
cmd[cmd.length] = tCmd;
} else
cmd[cmd.length] = "ip radius source-interface vlan "+srcinterface.value;
}
var nasipv6 = document.getElementsByName("nasipaddrv6")[0];
var srcinterfacev6 = document.getElementsByName("srcinterfacev6")[0];
var srcInterface_ipaddrv6 = document.getElementsByName("srcinterface_ipaddrv6")[0];
if (nasipv6.value.length > 0 && WebUtil.validateIPv6(JsspCore.trim(nasipv6.value)) != "") {
alert( "Enter a valid NAS IPv6 Address." );
nasipv6.select();
return;
}
if ((srcInterface_ipaddrv6.value.length == 0 || WebUtil.validateIPv6(JsspCore.trim(srcInterface_ipaddrv6.value)) != "") && srcinterfacev6.value != "none") {
alert( "Enter a valid Source Interface IPv6 Address." );
srcInterface_ipaddrv6.select();
return;
}
if( nasipv6.value == "" )
cmd[cmd.length] = "no ipv6 radius nas-ip6 " + this.radClient.nasipv6;
else if( this.radClient.nasipv6 != nasipv6.value )
cmd[cmd.length] = "ipv6 radius nas-ip6 "+nasipv6.value;
var sVlan = this.searchVlan(this.radClient.srcintv6, true);
if (this.radClient.ipv6vlanid=="vlan 0" && this.radClient.srcintv6 !="::")
sVlan = "loopback";
if(sVlan != srcinterfacev6.value || this.radClient.srcintv6 != srcInterface_ipaddrv6.value) {
if( srcinterfacev6.value.toLowerCase().match("loopback") != null ) {
cmd[cmd.length] = "ipv6 radius source-interface loopback";
} else if( srcinterfacev6.value.toLowerCase().match("none") != null ) {
var tCmd = "no ipv6 radius source-interface ";
if( sVlan == "loopback")
tCmd += "loopback";
else tCmd += "vlan " + sVlan + " " + this.radClient.srcintv6;
cmd[cmd.length] = tCmd;
} else {
cmd[cmd.length] = "ipv6 radius source-interface vlan "+srcinterfacev6.value + " " + srcInterface_ipaddrv6.value;
}
}
var tacacsSource = document.getElementsByName('selsrcinterfaceTac')[0];
if(this.tacacsSource !== tacacsSource.value){
if(tacacsSource.value!==""){
cmd[cmd.length] = "ip tacacs source-interface "+ tacacsSource.value;
} else {
cmd[cmd.length] = "no ip tacacs source-interface "+ this.tacacsSource;
}
}
var tacacsSourcev6 = document.getElementsByName('tacacs_srcinterfacev6')[0];
if(this.tacacsSourcev6 !== tacacsSourcev6.value){
if(tacacsSourcev6.value!=="none"){
if(tacacsSourcev6.value=="loopback")
cmd[cmd.length] = "ipv6 tacacs source-interface "+ tacacsSourcev6.value;
else
cmd[cmd.length] = "ipv6 tacacs source-interface "+ tacacsSourcev6.value+" "+document.getElementsByName("tacacs_srcinterface_ipaddrv6")[0].value;
} else {
cmd[cmd.length] = "no ipv6 tacacs source-interface "+ this.tacacsSourcev6+" "+((this.tacacsSourcev6=="loopback")?"":this.tacacsSourceIPv6);
}
}
var dqi = document.getElementsByName(this.dnsQueryInterval.ldqi)[0];
if( !this.validateInt( dqi.value ) || !this.checkRange( dqi.value, 1, 1440 ) ) {
alert("Enter a valid DNS Query Interval value(1-1440 minutes).");
dqi.select();
return;
}
if( this.dnsQueryInterval.dqi != dqi.value )
cmd[cmd.length] = "aaa dns-query-interval "+dqi.value;
return  cmd;
}
this.validateInt = function( value ) {
var intRegex = "^[0-9]*$";
if( value.match(intRegex) != null )
return true;
return false;
}
this.checkRange = function( val, loRange, hiRange ) {
if( val >= loRange && val <= hiRange )
return true;
return false;
}
this.applyCommands = function() {
var cmd = this.storeCommands(false);
if (!cmd || cmd.length==0) {
WebUtil.stopWait();
return;
}
var errStr = "";
for( var i=0; i<cmd.length; i++ ) {
var xDoc = WebUtil.execXml( WebUtil.execCommandContextXml+"?"+encodeText(cmd[i]));
var dataNode = (xDoc != null) ? WebUtil.getResult(xDoc) : null;
if( WebUtil.isError(dataNode) ) {
errStr += "<font color='red'>"+WebUtil.isError(dataNode)+"</font><br />";
}
}
var res = document.getElementById('result');
if( errStr != "" ) {
res.innerHTML = errStr;
WebUtil.stopWait();
} else {
var msg = "<font color='blue'>Configuration Updated Successfully.</font>";
this.getHeaderHTML(msg);
}
}
this.getHeaderHTML = function(msg) {
var vm = WebUtil.show("displayArea", true);
var dispMsg = (msg == null) ? "&nbsp;" : msg;
var str = "";
this.interfaceVlan = [];
this.getAaaTimersObj();
this.getRadClientObj();
if(WebUtil.in_array(this.build_type, "porfidio, grappa, grozdova, ouzo, palinka, amarula") && !isFIPS){
this.survivabilityObj();
}
this.getDNSQueryIntervalObj();
str = "<h2 class='sectiontitle'><em>Security > Authentication > </em>Advanced</h2>";
str += ConfigSwitchHeader.getAuthenticationHeaderHTML("adv");
str += "<div id='tabcontentscontainer'>";
str += this.displayAaaTimers();
str += this.displayRadClient();
str += this.displayTACACS();
str += this.displayDNSQueryInterval();
if(WebUtil.in_array(this.build_type, "porfidio, grappa, grozdova, ouzo, palinka, amarula") && !isFIPS){
str += this.displayAuthSurvivability();
}
str += WebUtil.showApplyCommandBar(dispMsg, "AuthAdvanced.toggleCommands(this)", "WebUtil.startWait(\"AuthAdvanced.applyCommands()\")" );
str += "</div>";
if(vm) {
vm.innerHTML = str;
WebUtil.sortOptions(document.getElementsByName("selsrcinterface")[0]);
}
else return str;
ArciNavList.setActive("Authentication");
ArciHelper.setTitle("Authentication Advanced");
this.popValues();
}
}
AuthAdvanced = new AuthAdvanced();
function AuthUserRules() {
this.selRules = "";
this.id1 = "spanel1";
this.id2 = "spanel2";
this.isMaster = WebUtil.isMaster('boolean');
this.getRulesNode = function( ruleName ) {
var cmd = "show aaa derivation-rules user";
if( ruleName )
cmd += " \""+ruleName +"\"";
var xDoc = WebUtil.execXml( WebUtil.execCommandContextXml+"?"+encodeText(cmd));
var dataNode = (xDoc != null ) ? WebUtil.getResult(xDoc) : null;
var err = "";
if( err = WebUtil.isError(dataNode) ) {
alert( err );
return;
}
return dataNode;
}
this.getRulesListObj = function() {
var node = this.getRulesNode();
var data = node.getElementsByTagName('r');
var uRules = this.newRules;
for(var i=0; i<data.length; i++ ) {
var uLength = uRules.length;
uRules[uLength] = new Object();
uRules[uLength].name    = ( data[i].childNodes[0].hasChildNodes() ) ?data[i].childNodes[0].firstChild.nodeValue : "";
uRules[uLength].ref     = ( data[i].childNodes[1].hasChildNodes() ) ?data[i].childNodes[1].firstChild.nodeValue : "";
uRules[uLength].norules = ( data[i].childNodes[2].hasChildNodes() ) ?data[i].childNodes[2].firstChild.nodeValue : "";
uRules[uLength].hits    = ( data[i].childNodes[3].hasChildNodes() ) ?data[i].childNodes[3].firstChild.nodeValue : "";
uRules[uLength].row     = new Array();
this.getRulesDetailObj(uRules[uLength].name);
}
}
this.getRulesDetailObj = function(ruleName) {
if( ruleName == null ) return;
var uRules = this.newRules;
var node = this.getRulesNode(ruleName);
var data = node.getElementsByTagName("r");
var id   = this.getRuleSetIndex(ruleName);
for( var k=0; k<data.length; k++ ) {
var rLength = uRules[id].row.length;
uRules[id].row[rLength] = new Object();
uRules[id].row[rLength].priority  = (data[k].childNodes[0].hasChildNodes())?data[k].childNodes[0].childNodes[0].nodeValue : "";
uRules[id].row[rLength].attr      = (data[k].childNodes[1].hasChildNodes())?data[k].childNodes[1].childNodes[0].nodeValue : "";
uRules[id].row[rLength].operation = (data[k].childNodes[2].hasChildNodes())?data[k].childNodes[2].childNodes[0].nodeValue : "";
uRules[id].row[rLength].operand   = (data[k].childNodes[3].hasChildNodes())?data[k].childNodes[3].childNodes[0].nodeValue : "";
uRules[id].row[rLength].action    = (data[k].childNodes[4].hasChildNodes())?data[k].childNodes[4].childNodes[0].nodeValue : "";
uRules[id].row[rLength].value     = (data[k].childNodes[5].hasChildNodes())?data[k].childNodes[5].childNodes[0].nodeValue : "";
uRules[id].row[rLength].totalhit  = (data[k].childNodes[6].hasChildNodes())?data[k].childNodes[6].childNodes[0].nodeValue : "";
uRules[id].row[rLength].newhit    = (data[k].childNodes[7].hasChildNodes())?data[k].childNodes[7].childNodes[0].nodeValue : "";
uRules[id].row[rLength].description =(data[k].childNodes[8].hasChildNodes())?data[k].childNodes[8].childNodes[0].nodeValue : "";
}
}
this.copyRules = function() {
this.isCopied = true;
var oRules = this.oldRules;
var nRules = this.newRules;
for( var i=0; i<nRules.length; i++ ) {
oRules[i] = new Object();
oRules[i].name    = nRules[i].name;
oRules[i].ref     = nRules[i].ref;
oRules[i].norules = nRules[i].norules;
oRules[i].hits    = nRules[i].hits;
oRules[i].row     = new Array();
for( var j=0; j<nRules[i].row.length; j++ ) {
oRules[i].row[j] = new Object();
oRules[i].row[j].priority  = nRules[i].row[j].priority;
oRules[i].row[j].attr      = nRules[i].row[j].attr;
oRules[i].row[j].operation = nRules[i].row[j].operation;
oRules[i].row[j].operand   = nRules[i].row[j].operand;
oRules[i].row[j].action    = nRules[i].row[j].action;
oRules[i].row[j].value     = nRules[i].row[j].value;
oRules[i].row[j].totalhit  = nRules[i].row[j].totalhit;
oRules[i].row[j].newhit    = nRules[i].row[j].newhit;
oRules[i].row[j].description = nRules[i].row[j].description;
}
}
}
this.getRuleSetIndex = function( ruleName ) {
var counter = 0;
var nRules  = this.newRules;
while( counter < nRules.length &&
(WebUtil.decodeUiValue(nRules[counter].name) != WebUtil.decodeUiValue(ruleName)) )
counter++;
if( nRules[counter] )
return counter;
else
return -1;
}
this.getRuleIndex = function( id1, value, mode ) {
var counter = 0;
var nRules = this.newRules[id1];
while( counter < nRules.row.length) {
if(nRules.row[counter] && nRules.row[counter].priority == value) break;
counter++;
}
if( nRules.row[counter] )
return counter;
else
return -1;
}
this.swPriority = function( id1, id2, mId ) {
var nRules = this.newRules[mId];
var temp   = nRules.row[id1];
var p1 = nRules.row[id1].priority;
var p2 = nRules.row[id2].priority;
nRules.row[id1] = nRules.row[id2];
nRules.row[id2] = temp;
nRules.row[id1].priority = p1;
nRules.row[id2].priority = p2;
}
this.displayRulesSummary = function() {
var vm = document.getElementById(this.id2);
var uRules = this.newRules;
var str = "";
str = "<div class='genericcontainer' style='padding:5px'>";
str += "<table class='datatable zebrastrip'><tbody>";
str += "<th width='50%'>Name</th><th>No. of Rules</th>";
str += (this.isMaster) ? "<th>Actions</th>" : "";
for( var i=0; i<uRules.length; i++ ) {
str += "<tr><td><a onClick='AuthUserRules.displayRuleDetail(\""+uRules[i].name+"\")' style='cursor:pointer'>"+uRules[i].name+"</a></td>";
str += "<td>"+uRules[i].norules+"</td>";
if( this.isMaster ) {
str += "<td><input type='button' class='button' value='Delete' onClick='AuthUserRules.onDeleteRules(\""+uRules[i].name+"\")' /></td>";
}
str += "</tr>";
}
if( this.isMaster ) {
str += "<tr class='datatableplaintr'> <td colspan='3'>";
str += "<div id='addNewRules'><input type='button' class='button' value='Add' onClick='AuthUserRules.addNewUserRules();' /></div>";
str += "</td></tr>";
}
str += "</tbody></table>";
str += "</div>";
if(vm) vm.innerHTML = str;
else return str;
}
this.onDeleteRules = function( ruleName ) {
if( !confirm( "Are you sure you want to delete the rule-set: \""+ruleName+"\"?") ) return;
var msg = "";
var res = document.getElementById('result');
var cmd = "no aaa derivation-rules user \""+ruleName+"\"";
var xDoc = WebUtil.execXml( WebUtil.execCommandContextXml+"?"+encodeText(cmd) );
var dataNode = (xDoc != null) ? WebUtil.getResult(xDoc) : null;
if( WebUtil.isError(dataNode) ) {
if(res) res.innerHTML = "<font color='red'>"+WebUtil.isError(dataNode)+"</font>";
return;
} else
msg = "<font color='blue'>Configuration Updated Successfully.</font>";
this.getHeaderHTML(msg);
}
this.addNewUserRules = function() {
var str = "";
var vm  = document.getElementById('addNewRules');
str = "<table class='datatable'><tbody>";
str += "<tr><td width='50%'><input type='text' name='newRuleName' /></td>";
str += "<td><input type='button' class='button' value='Add' onClick='AuthUserRules.onAddNewRules()' />&nbsp;";
str += "<input type='button' class='button' value='Cancel' onClick='AuthUserRules.onCancelNewRules()' /></td></tr>";
str += "</tbody></table>";
if(vm) vm.innerHTML = str;
else return str;
}
this.onAddNewRules = function() {
var newRuleName = document.getElementsByName("newRuleName")[0];
var res = document.getElementById('result');
var msg = "";
if( JsspCore.trim(newRuleName.value) ) {
var cmd = "aaa derivation-rules user \""+newRuleName.value+"\"";
var xDoc = WebUtil.execXml(WebUtil.execCommandContextXml+"?"+encodeText(cmd));
var dataNode = (xDoc != null)?WebUtil.getResult(xDoc) : null;
var err;
if( err = WebUtil.isError(dataNode) ) {
if(res) res.innerHTML = "<font color='red'>"+err+"</font>";
return;
} else
msg = "<font color='blue'>Configuration Updated Successfully.</font>";
} else {
if(res) res.innerHTML = "<font color='red'>Enter a rule name</font>";
return;
}
this.getHeaderHTML(msg);
}
this.onCancelNewRules = function() {
var vm = document.getElementById('addNewRules');
var str = "<input type='button' class='button' value='Add' onClick='AuthUserRules.addNewRules()' />";
if(vm) vm.innerHTML = str;
else return str;
}
this.popCondition = function() {
var ruleType = document.getElementsByName("ruletype")[0];
var ruleVal  = ruleType.value.toLowerCase();
var operation = document.getElementsByName("operation")[0];
var opDiv    = document.getElementById('opDiv');
var str      = "";
operation.options.length = 0;
var counter = 0;
if( ruleVal.match("bssid") != null ||  ruleVal.match("essid") != null ||
ruleVal.match("macaddr") != null || ruleVal.match("user-vlan")) {
operation.options[counter++] = new Option("contains", "contains");
operation.options[counter++] = new Option("ends-with", "ends-with");
}
operation.options[counter++] = new Option("equals", "equals");
if( ruleVal.match("dhcp-option-77") == null && ruleVal.match("dhcp-option") == null )
operation.options[counter++] = new Option("not-equals", "not-equals");
if( ruleVal.match("bssid") != null || ruleVal.match("macaddr") != null ||
ruleVal.match("user-vlan") || (ruleVal.match("dhcp-option") != null && ruleVal.match("dhcp-option-77") == null) )
operation.options[counter++] = new Option("starts-with", "starts-with");
if( ruleVal.match("essid") != null )
operation.options[counter++] = new Option("value-of", "value-of");
if(ruleVal.match("encryption-type") != null ) {
str = "<select name='operand'>";
str += "<option value='dynamic-wep'>Dynamic WEP</option>";
str += "<option value='dynamic-wpa-aes'>Dynamic WPA AES</option>";
str += "<option value='dynamic-wpa-tkip'>Dynamic WPA TKIP</option>";
str += "<option value='dynamic-wpa2-aes'>Dynamic WPA2 AES</option>";
str += "<option value='dynamic-wpa2-tkip'>Dynamic WPA2 TKIP</option>";
str += "<option value='open'>Open System</option>";
str += "<option value='static-wep'>Static WEP</option>";
str += "<option value='static-wpa-aes'>Static WPA AES</option>";
str += "<option value='static-wpa-tkip'>Static WPA TKIP</option>";
str += "<option value='static-wpa2-aes'>Static WPA2 AES</option>";
str += "<option value='static-wpa2-tkip'>Static WPA2 TKIP</option>";
str += "<option value='xsec'>XSec</option>";
str += "</select>";
}
else {
str = "<input type='text' name='operand' />";
}
opDiv.innerHTML = str;
var vm = document.getElementsByName("operand")[0];
if(vm.type != "text")
WebUtil.sortOptions(vm);
}
this.popActionType = function() {
var aType = document.getElementsByName("setType")[0];
var oLabel = document.getElementById("opDivLabel");
var oValue = document.getElementById("opDivValue");
var rType = document.getElementsByName("ruletype")[0];
var desc = document.getElementsByName("description")[0];
switch( aType.value ) {
case "aaa-profile":
var strLabel = "AAA Profile";
var aaaObj = this.getAAAListObj();
var str = "";
str = "<select name='setvalue_sel'>";
for( var j=0; j<aaaObj.length; j++ )
str += "<option value='"+aaaObj[j].name+"'>"+aaaObj[j].name+"</option>";
str += "</select>";
rType.options.length=0;
rType.options[0]=new Option("User VLAN", "user-vlan");
if(!desc.disabled)
desc.value = "";
desc.disabled = true;
break;
case "role":
var strLabel = "Roles";
var roleObj = this.getRolesListObj();
var str = "";
str = "<select name='setvalue_sel'>";
for( var j=0; j<roleObj.length; j++ )
str += "<option value='"+roleObj[j].name+"'>"+roleObj[j].name+"</option>";
str += "</select>";
rType.options.length=0;
rType.options[0]=new Option("BSSID", "bssid");
rType.options[1]=new Option("DHCP-Option-77", "dhcp-option-77");
rType.options[2]=new Option("Encryption Type", "encryption-type");
rType.options[3]=new Option("ESSID", "essid");
rType.options[4]=new Option("Location", "location");
rType.options[5]=new Option("MAC Address", "macaddr");
rType.options[6]=new Option("DHCP-Option", "dhcp-option");
desc.disabled = "";
break;
case "vlan":
var vlanObj = new VlanNameOrNum("setvalue");
vlanObj.vlanpool = true;
var strLabel = "VLAN";
var str = vlanObj.show();
rType.options.length=0;
rType.options[0]=new Option("BSSID", "bssid");
rType.options[1]=new Option("DHCP-Option-77", "dhcp-option-77");
rType.options[2]=new Option("Encryption Type", "encryption-type");
rType.options[3]=new Option("ESSID", "essid");
rType.options[4]=new Option("Location", "location");
rType.options[5]=new Option("MAC Address", "macaddr");
rType.options[6]=new Option("DHCP-Option", "dhcp-option");
desc.disabled = "";
break;
}
oLabel.innerHTML = strLabel;
oValue.innerHTML = str;
if(aType.value == "role")
WebUtil.sortOptions(document.getElementsByName("setvalue_sel")[0]);
this.popCondition();
}
this.popVlanValue = function() {
var selValue = document.getElementsByName("setvalueSelect")[0];
var txtValue = document.getElementsByName("setvalue_sel")[0];
txtValue.value = selValue.options[selValue.selectedIndex].value;
}
this.displayRuleDetail = function( ruleName, isDel ) {
this.selRules = ruleName;
var uRules = this.newRules;
var counter = this.getRuleSetIndex(ruleName);
if(counter ==-1)
return;
if( !this.isChanged) {
uRules[counter].row.length = 0;
this.getRulesDetailObj(ruleName);
}
var vm = document.getElementById(this.id2);
var nocol = 0;
var str = "";
var rulesIndex = 1;
str = "<div class='genericcontainer' style='padding:5px'>";
str += "<div class='staticheader'><h3>Rules-set: "+JsspCore.sgmlEntityEncode(ruleName)+"</h3></div>";
str += "<table class='datatable zebrastrip'><tbody>";
str += "<th>Priority</th><th>Attribute</th><th>Operation</th><th>Operand</th>";
str += "<th>Action</th><th>Value</th><th>Total Hit</th><th>New Hit</th><th>Description</th>";
str += (this.isMaster) ? "<th>Actions</th>" : "";
for( var i=0; i< uRules[counter].row.length; i++ ) {
if( uRules[counter].row[i] ) {
if( isDel )
uRules[counter].row[i].priority = rulesIndex++;
str += "<tr><td>"+uRules[counter].row[i].priority+"</td>";
str += "<td>"+uRules[counter].row[i].attr+"</td>";
str += "<td>"+uRules[counter].row[i].operation+"</td>";
str += "<td>"+uRules[counter].row[i].operand+"</td>";
str += "<td>"+uRules[counter].row[i].action+"</td>";
str += "<td>"+uRules[counter].row[i].value+"</td>";
str += "<td>"+uRules[counter].row[i].totalhit+"</td>";
str += "<td>"+uRules[counter].row[i].newhit+"</td>";
if(uRules[counter].row[i].description !=null)
{
if(uRules[counter].row[i].description.length >16)
{
str += "<td onMouseover = 'overlib(\""+uRules[counter].row[i].description+"\",\"Description\")' onMouseout ='nd()'>";
str += this.truncDesc(uRules[counter].row[i].description,12) +"</td>";
}
else
str += "<td>"+uRules[counter].row[i].description+"</td>";
}
if( this.isMaster ) {
str += "<td><input type='button' class='button' value=' &#9650 ' onClick='AuthUserRules.chgPriority(\"up\", "+uRules[counter].row[i].priority+", "+counter+")' />&nbsp;";
str += "<input type='button' class='button' value=' &#9660 ' onClick='AuthUserRules.chgPriority(\"down\", "+uRules[counter].row[i].priority+", "+counter+")' />&nbsp;";
str += "<input type='button' class='button' value='Delete' onClick='AuthUserRules.onDeleteRulesAttr("+counter+", "+i+")' /></td>";
}
str += "</tr>";
}
}
if( uRules[counter].row.length == 0) {
if( this.isMaster) nocol = uRules[counter].row.length;
else nocol = (uRules[counter].row.length-1);
str += "<tr><td colspan='"+nocol+"'>None found</td></tr>";
}
str += "</tbody></table>";
str += "<br /><br />";
if( this.isMaster )
str += "<div id='addNewRulesAttr'><input type='button' class='button' value='Add' onClick='AuthUserRules.addNewUserRulesAttr("+counter+");' /></div>";
str += "</div>";
if(vm) vm.innerHTML = str;
else return str;
}
this.sortObj = function( obj1, obj2 ) {
if( !obj1.deleted && !obj2.deleted ) {
if( parseInt(obj1.priority) < parseInt(obj2.priority) ) return -1;
else if( obj1.priority == obj2.priority ) return 0;
else return 1;
}
}
this.chgPriority = function( dir, cPriority, id1 ) {
this.isChanged = true;
var nPriority = -1;
var nIndex = -1;
var cIndex = -1;
switch(dir) {
case "down":
nPriority = (this.newRules[id1].row.length > (cPriority+1))? (cPriority+1) : this.newRules[id1].row.length;
break;
case "up":
nPriority = ((cPriority-1)>0)? (cPriority-1) : 1;
break;
}
nIndex = this.getRuleIndex(id1, nPriority, "priority");
cIndex = this.getRuleIndex(id1, cPriority, "priority");
this.swPriority(cIndex, nIndex, id1);
this.newRules[id1].row.sort(this.sortObj);
this.displayRuleDetail(this.newRules[id1].name);
}
this.onDeleteRulesAttr = function( id1, id2 ) {
var uRules = this.newRules;
var rStr = uRules[id1].row[id2];
var dispWarning = "If "+rStr.attr+" "+rStr.operation+" "+rStr.operand+" then "+rStr.action+" to "+rStr.value;
if( !confirm( "Are you sure you want to delete rule: \n\""+dispWarning+"\"") ) return;
uRules[id1].row[id2] = null;
var temp    = new Array();
for(var i=0; i<uRules[id1].row.length; i++ ) {
if(uRules[id1].row[i]) {
var tLength = temp.length;
temp[tLength] = uRules[id1].row[i];
temp[tLength].priority = (tLength+1);
}
}
uRules[id1].row.length=0;
uRules[id1].row = temp;
uRules[id1].row.sort(this.sortObj);
this.isChanged = true;
this.displayRuleDetail( uRules[id1].name );
}
this.addNewUserRulesAttr = function( id1 ) {
var vm = document.getElementById("addNewRulesAttr");
var str = "";
str = "<div class='staticheader'><h3>Add new rules</h3></div>";
str += "<table class='datatable'><tbody>";
str += "<tr><td class='labelcell' width='30%'>Set Type</td>";
str += "<td><select name='setType' onChange='AuthUserRules.popActionType();'>"
if( WebUtil.isLicenseKeyInstalled( WebUtil.WLAN_PWA ) )
str += "<option value='aaa-profile'>AAA Profile</option>";
if( WebUtil.isLicenseKeyInstalled( WebUtil.WLAN_SGW ) )
str += "<option value='role'>Role</option>";
str += "<option value='vlan'>VLAN</option>";
str += "</select></td></tr>";
str += "<tr><td class='labelcell' width='30%'>Rule Type</td>";
str += "<td><select name='ruletype' onChange='AuthUserRules.popCondition();'>";
str += "<option value='bssid'>BSSID</option>";
str += "<option value='dhcp-option-77'>DHCP-Option-77</option>";
str += "<option value='encryption-type'>Encryption Type</option>";
str += "<option value='essid'>ESSID</option>";
str += "<option value='location'>Location</option>";
str += "<option value='macaddr'>MAC Address</option>";
str += "<option value='dhcp-option'>DHCP Option</option>";
str += "</option></td></tr>";
str += "<tr><td class='labelcell'>Condition</td>";
str += "<td><select name='operation'>";
str += "</select></td></tr>";
str += "<tr><td class='labelcell'>Value</td>";
str += "<td><div id='opDiv'></div></td></tr>";
str += "<tr><td class='labelcell'><div id='opDivLabel'></div></td>";
str += "<td><div id='opDivValue'></div></td></tr>";
str += "<tr><td class='labelcell'>Description</td>";
str += "<td><input type ='text' name='description'</td></tr>";
str += "<tr><td colspan='2'><input type='button' class='button' value='Add' onClick='AuthUserRules.onAddNewUserRulesAttr("+id1+")' />&nbsp;";
str += "<input type='button' class='button' value='Cancel' onClick='AuthUserRules.onCancelNewUserRulesAttr()' /></td></tr>";
str += "</tbody></table>";
if(vm) {
vm.innerHTML = str;
WebUtil.sortOptions(document.getElementsByName("setType")[0]);
WebUtil.sortOptions(document.getElementsByName("ruletype")[0]);
WebUtil.sortOptions(document.getElementsByName("operation")[0]);
}
else return str;
this.popActionType();
}
this.validatePartialMacAddr = function( usrMac ) {
var macRegExp = new RegExp("^([0-9A-Fa-f]{2}:)+$");
var macRegExpII = new RegExp("^([0-9A-Fa-f]{1,2})$");
if( usrMac.match(macRegExp) == null ) {
var usrMacArr = usrMac.split(":");
var counter = 0;
while( counter < usrMacArr.length ) {
if( usrMacArr[counter].match(macRegExpII) == null) return false;
counter++;
}
}
return true;
}
this.truncDesc =function( usrdesc,num )
{
if(usrdesc != null)
{
if( usrdesc.length >16)
{
var truncdesc = usrdesc.substr(0,num);
var showdesc = truncdesc + " " + "..." ;
return showdesc;
}
else
return usrdesc;
}
}
this.onAddNewUserRulesAttr = function( id1 ) {
var temp2 =new Array();
var temp3 =new Array();
var type = document.getElementsByName("setType")[0];
var attr = document.getElementsByName("ruletype")[0];
var operation = document.getElementsByName("operation")[0];
var operand = document.getElementsByName("operand")[0];
var setvalue  = document.getElementsByName("setvalue_sel")[0];
var description = document.getElementsByName("description")[0];
if(description.value.length >128) {
alert ("Description cannot be more than 128 characters");
return;
}
if( attr.value.match("bssid") != null ) {
if( !this.validatePartialMacAddr( operand.value ) ) {
alert( "Enter a valid BSSID value." );
operand.select();
return;
}
}
if(attr.value.match("dhcp-option-77") && (operand.value.length == 0)) {
alert("Enter a valid DHCP Option 77 value.");
operand.select();
return;
}
if(attr.value.match("dhcp-option") && (operand.value.length == 0)) {
alert("Enter a valid DHCP Option value.");
operand.select();
return;
}
if(attr.value.match("essid") && (operand.value.length == 0)) {
alert("Enter a valid ESSID value.");
operand.select();
return;
}
if(attr.value.match("location") && (operand.value.length == 0)) {
alert("Enter a valid Location value.");
operand.select();
return;
}
if( attr.value.match("macaddr") != null ) {
if( !this.validatePartialMacAddr( operand.value ) ) {
alert( "Enter a valid MAC Address value." );
operand.select();
return;
}
}
if(type.value.match("vlan")) {
var val = setvalue.options[setvalue.selectedIndex].value;
if(val == "") {
alert("Enter a valid VLAN value.");
setvalue.focus();
return;
}
}
this.isChanged = true;
var nRules = this.newRules[id1];
var rLength = nRules.row.length;
nRules.row[rLength] = new Object();
nRules.row[rLength].priority  = (rLength+1);
nRules.row[rLength].attr      = attr.value;
nRules.row[rLength].operation = operation.value;
nRules.row[rLength].operand   = operand.value;
nRules.row[rLength].action    = "set "+type.value;
nRules.row[rLength].value     = setvalue.value;
nRules.row[rLength].totalhit  = 0;
nRules.row[rLength].newhit    = 0;
nRules.row[rLength].description = description.value;
this.displayRuleDetail( nRules.name );
}
this.onCancelNewUserRulesAttr = function() {
var vm = document.getElementById("addNewRulesAttr");
var str = "<input type='button' class='button' value='Add' onClick='AuthUserRules.addNewUserRulesAttr();' />";
if(vm) vm.innerHTML = str;
else return str;
}
this.getVlanListNode = function() {
var cmd = "show vlan status";
var xDoc = WebUtil.execXml(WebUtil.execCommandContextXml+"?"+encodeText(cmd));
var dataNode = (xDoc != null) ? WebUtil.getResult(xDoc) : null;
var err;
if(err = WebUtil.isError(dataNode) ) {
alert( err );
return;
}
return dataNode;
}
this.getVlanListObj = function() {
var vObj = new Array();
var ipnetmask = new RegExp("^([0-9.]+|unassigned)/([0-9.]+|unassigned)$");
var node = this.getVlanListNode();
var data = node.getElementsByTagName("r");
for( var i=0; i<data.length; i++ ) {
var vLength = vObj.length;
vObj[vLength] = new Object();
vObj[vLength].vlanid = (data[i].childNodes[0].hasChildNodes())?data[i].childNodes[0].childNodes[0].nodeValue : "";
var str = (data[i].childNodes[1].hasChildNodes())?data[i].childNodes[1].childNodes[0].nodeValue : "";
if(str.match(ipnetmask) != null ) {
vObj[vLength].ipaddr = RegExp.$1;
vObj[vLength].netmask = RegExp.$2;
}
vObj[vLength].adminstate = (data[i].childNodes[2].hasChildNodes())?data[i].childNodes[2].childNodes[0].nodeValue : "";
vObj[vLength].operstate  = (data[i].childNodes[3].hasChildNodes())?data[i].childNodes[3].childNodes[0].nodeValue : "";
vObj[vLength].portcount  = (data[i].childNodes[4].hasChildNodes())?data[i].childNodes[4].childNodes[0].nodeValue : "";
vObj[vLength].natinside  = (data[i].childNodes[5].hasChildNodes())?data[i].childNodes[5].childNodes[0].nodeValue : "";
}
return vObj;
}
this.getRolesListNode = function() {
var cmd = "show rights";
var xDoc = WebUtil.execXml( WebUtil.execCommandContextXml+"?"+encodeText(cmd) );
var dataNode = (xDoc != null) ? WebUtil.getResult(xDoc) : null;
var err;
if( err = WebUtil.isError(dataNode) ) {
alert( err );
return;
}
return dataNode;
}
this.getRolesListObj = function() {
var rObj = new Array();
var node = this.getRolesListNode();
var row  = node.getElementsByTagName("r");
for( var i=0; i<row.length; i++ ) {
var rLen = rObj.length;
rObj[rLen] = new Object();
rObj[rLen].name = (row[i].childNodes[0].hasChildNodes()) ? row[i].childNodes[0].childNodes[0].nodeValue : "";
rObj[rLen].acl  = (row[i].childNodes[1].hasChildNodes()) ? row[i].childNodes[1].childNodes[0].nodeValue : "";
rObj[rLen].bw   = (row[i].childNodes[2].hasChildNodes()) ? row[i].childNodes[2].childNodes[0].nodeValue : "";
rObj[rLen].acllist = (row[i].childNodes[3].hasChildNodes()) ? row[i].childNodes[3].childNodes[0].nodeValue : "";
rObj[rLen].type = (row[i].childNodes[4].hasChildNodes()) ? row[i].childNodes[4].childNodes[0].nodeValue : "";
}
return rObj;
}
this.getAAAListNode = function() {
var cmd = "show aaa profile";
var xDoc = WebUtil.execXml( WebUtil.execCommandContextXml+"?"+encodeText(cmd) );
var dataNode = (xDoc != null) ? WebUtil.getResult(xDoc) : null;
var err;
if( err = WebUtil.isError(dataNode) ) {
alert( err );
return;
}
return dataNode;
}
this.getAAAListObj = function() {
var rObj = new Array();
var node = this.getAAAListNode();
var row  = node.getElementsByTagName("r");
for( var i=1; i<row.length; i++ ) {
var rLen = rObj.length;
rObj[rLen] = new Object();
rObj[rLen].name = (row[i].childNodes[0].hasChildNodes()) ? row[i].childNodes[0].childNodes[0].nodeValue : "";
}
return rObj;
}
this.chkChg = function( ruleName ) {
var cmd = this.storeCommands(true);
if( cmd.length ) {
if( !confirm( "The changes made so far will be lost if you proceed. Continue?" ) ) return;
this.isChanged = false;
}
if( ruleName )
this.displayRuleDetail(ruleName);
else
this.displayRulesSummary();
}
this.constructRulesTree = function() {
this.getRulesListObj();
var uRules = this.newRules;
var vm     = document.getElementById(this.id1);
this.tObj = new Array();
this.tObj[0] = new TreeExpandable( "main", "AuthUserRules.chkChg();AuthUserRules.tObj[0].toggle();", "User Rules Summary", false );
for( var i=0; i<uRules.length; i++ )
this.tObj[0].addLeaf(uRules[i].name, "AuthUserRules.chkChg('"+uRules[i].name+"')");
if(vm) {
var str = this.tObj[0].show();
vm.innerHTML = str;
this.tObj[0].expand();
}
}
this.storeCommands = function( isView ) {
var tabChr = "&nbsp;&nbsp;&nbsp;";
var cmd    = new Array();
var id1    = this.getRuleSetIndex(this.selRules);
if( this.isChanged ) {
var oRules = this.oldRules[id1].row;
var nRules = this.newRules[id1].row;
var baseCmd  = "aaa derivation-rules user \""+this.selRules+"\"";
if( isView )
cmd[cmd.length] = baseCmd;
for( var oi=0; oi<oRules.length; oi++ ) {
var oeFlag = this.isRuleExists( oRules[oi], true, id1 );
var baseRCmd = oRules[oi].action + " condition ";
if( !oeFlag[0] ) {
var tCmd = (isView) ? tabChr : baseCmd + " ";
tCmd += "no " + baseRCmd + oRules[oi].attr + " ";
tCmd += oRules[oi].operation + " \"" + oRules[oi].operand + "\" ";
tCmd += "set-value \"" + oRules[oi].value + "\"";
cmd[cmd.length] = tCmd;
}
}
for( var ni=0; ni<nRules.length; ni++ ) {
var baseRCmd = nRules[ni].action + " condition ";
var neFlag = this.isRuleExists( nRules[ni], false, id1 );
if( neFlag[0] ) {
if( nRules[ni].priority != oRules[neFlag[1]].priority ) {
var deCmd = (isView) ? tabChr : baseCmd + " ";
deCmd += baseRCmd + nRules[ni].attr + " ";
deCmd += nRules[ni].operation + " \"" + nRules[ni].operand + "\" ";
deCmd += "set-value \"" + nRules[ni].value + "\" position \"" + nRules[ni].priority + "\" ";
if(nRules[ni].description.length !=0 && (nRules[ni].action.match(/role/) || nRules[ni].action.match(/vlan/)))
deCmd += "description \"" + nRules[ni].description+ "\"";
cmd[cmd.length] =deCmd;
}
} else {
var teCmd = (isView) ? tabChr : baseCmd + " ";
teCmd += baseRCmd + nRules[ni].attr + " ";
teCmd += nRules[ni].operation + " \"" + nRules[ni].operand + "\" ";
teCmd += "set-value \"" + nRules[ni].value + "\" position \"" + nRules[ni].priority + "\" ";
if(nRules[ni].description.length !=0 && (nRules[ni].action.match(/role/) || nRules[ni].action.match(/vlan/)))
teCmd += "description \"" + nRules[ni].description+ "\" ";
cmd[cmd.length] = teCmd;
}
}
}
return cmd;
}
this.isRuleExists = function( rObj, isOldToNew, id ) {
var ruleArray = (isOldToNew) ? this.newRules[id].row : this.oldRules[id].row;
var counter   = 0;
while( counter < ruleArray.length ) {
if( ruleArray[counter].attr == rObj.attr &&
ruleArray[counter].operation == rObj.operation &&
ruleArray[counter].operand   == rObj.operand &&
ruleArray[counter].value     == rObj.value ) break;
counter++;
}
if( ruleArray[counter] )
return new Array(true, counter );
else
return new Array(false, -1 );
}
this.toggleCommands = function( srcElem ) {
var cmdDiv = document.getElementById('commands');
var resDiv = document.getElementById("result");
if( cmdDiv.style.display == "block" ) {
cmdDiv.style.display = "none";
resDiv.innerHTML = "<font color='red'>&nbsp;</font>";
srcElem.innerHTML = "View Commands";
} else {
var tempCliCmds = this.storeCommands(true);
var dispCliCmds = "";
for( var x=0; x<tempCliCmds.length; x++ )
dispCliCmds += tempCliCmds[x] + "<br />";
dispCliCmds = ( dispCliCmds.length == 0 ) ? WebUtil.noChangeMsg : dispCliCmds;
var vm = document.getElementById('commands');
vm.innerHTML = dispCliCmds;
cmdDiv.style.display = 'block';
resDiv.innerHTML = "<font color='red'>&nbsp;</font>";
srcElem.innerHTML = "Hide Commands";
}
}
this.applyCmds = function() {
var cmd = this.storeCommands(false);
var errMsg = new Array();
var dispMsg = "";
for( var i=0; i<cmd.length; i++ ) {
var xDoc = WebUtil.execXml( WebUtil.execCommandContextXml+"?"+encodeText(cmd[i]));
var dataNode = (xDoc != null) ? WebUtil.getResult(xDoc) : null;
if( WebUtil.isError(dataNode) ) {
errMsg[errMsg.length] = WebUtil.isError(dataNode);
}
}
dispMsg = "<font color='red'>";
for( var e=0; e<errMsg.length; e++ )
dispMsg += errMsg[e] + "<br />";
dispMsg += "</font>";
if( errMsg.length == 0 )
dispMsg = "<font color='blue'>Configuration Updated Successfully.</font>";
WebUtil.stopWait();
this.getHeaderHTML(dispMsg);
this.tObj[0].expand();
this.displayRuleDetail(this.selRules);
}
this.init = function() {
this.constructRulesTree();
this.displayRulesSummary();
if( !this.isCopied )
this.copyRules();
ArciNavList.setActive("Authentication");
ArciHelper.setTitle("Authentication User Rules");
}
this.getHeaderHTML = function(msg) {
this.newRules = new Array();
this.oldRules = new Array();
var dispMsg = (msg == null) ? "&nbsp;" : msg;
this.isChanged = false;
this.isCopied  = false;
this.newRules.length = 0;
this.oldRules.length = 0;
var vObj = new Array();
vObj[0] = new Object();
vObj[0].id = this.id1;
vObj[0].isBorder = false;
vObj[0].height   = 100;
vObj[0].width    = 20;
vObj[1] = new Object();
vObj[1].id = this.id2;
vObj[1].isBorder = true;
vObj[1].height   = 100;
vObj[1].width    = 80;
var spage = new scrollable( vObj, null, true );
var str = "";
str = "<h2 class='sectiontitle'><em>Security > Authentication > </em>User Rules</h2>";
str += ConfigSwitchHeader.getAuthenticationHeaderHTML("usr");
str += "<div id='tabcontentscontainer'>";
str += spage.show();
str += "</div>";
str += "<div id='tabcontentscontainer'>";
str += WebUtil.showApplyCommandBar( dispMsg, "AuthUserRules.toggleCommands(this)", "WebUtil.startWait(\"AuthUserRules.applyCmds()\")", WebUtil.isMaster() );
str += "<div>";
var vm  = WebUtil.show( "displayArea", true );
vm.innerHTML = str;
spage.setSize();
this.init();
}
}
AuthUserRules = new AuthUserRules();
