function mobility_config() {
this.configType="advanced";
this.switchRole = WebUtil.isMaster( 'String' ).toLowerCase();
this.getConfigHTML = function()
{
ArciNavList.setActive("IP Mobility");
var q = new JsxwQuery();
var mode = q.getValue("mode");
this.oldMobility = new Array();
this.newMobility = new Array();
this.mobObj      = new Object();
this.mobWarning  = false;
this.ipMobilityFlag = false;
this.ipMobilityStatus = false;
if(mode == "global") {
this.getGlobalObj();
this.displayGlobalParams();
} else {
this.constructData();
this.display();
}
}
this.displayTabsHeader = function(which)
{
return ConfigSwitchHeader.getIpMobilityHeaderHTML(which);
}
this.displayMobilityConfig = function( divId ) {
var selected = "";
var tableHTML = "";
tableHTML += "<div class='genericcontainer'>";
tableHTML += "<div class='containerheader'><h3>IP Mobility Configuration</h3></div>";
tableHTML += "<table class='datatable'><tr>";
if(this.ipMobilityFlag)
selected = ((this.ipMobilityStatus)?'checked':'');
tableHTML += "<td class='labelcell'>Enable IP Mobility</td><td><input type='checkbox'"+selected+" class='radiocheckbox' name='enMobChkbox' onchange='mobility_config.ipMobileChange(this)' /></td>";
tableHTML += "</tr></table>";
tableHTML += "</div>";
if( divId == null )
return tableHTML;
else {
var vm = document.getElementById(divId);
if( vm ) vm.innerHTML = tableHTML;
}
}
this.displayAddNewDomain = function( divId )
{
var tableHTML = "";
tableHTML += "<table><tr>";
tableHTML += "<td class='labelcell'>Mobility Domain Name</td>";
tableHTML += "<td><input type='text' name='newMobilityDomainName' /></td>";
tableHTML += "<td class='labelcell'>Description</td>";
tableHTML += "<td><input type='text' name='DomainDesc' /></td>";
tableHTML += "<td><input type='button' value=' Add ' class='button' onClick='mobility_config.addNewDomain();' /></td></tr>";
tableHTML += "<tr><colspan='6'>&nbsp;</td></tr></table>";
if( this.switchRole.match( "master" ) != null ) {
if( divId == null )
return tableHTML;
else {
var vm = document.getElementById(divId);
if(vm) vm.innerHTML = tableHTML;
}
} else
return "";
}
this.displayShowHideAll = function() {
var tableHTML = "";
tableHTML += "<table class='datatable'><tr>";
tableHTML += "<td align='right'><a href='javascript:void(0)' onClick='mobility_config.displayDetail( true )'>Show All</a> &nbsp; ";
tableHTML += "<a href='javascript:void(0)' onClick='mobility_config.displayDetail( false )'>Hide All</a></td>";
tableHTML += "</tr></table>";
return tableHTML;
}
this.displayDetail = function( isShow ) {
var noOfMob = this.newMobility.length;
for( var index = 0; index < noOfMob; index++ ) {
var newMob = this.newMobility[index];
if( newMob != null ) {
if( newMob.expObj.state == 0 && isShow )
mobility_config.populateHat( index );
else if( newMob.expObj.state == 1 && !isShow )
mobility_config.populateHat( index );
else ;
}
}
}
this.displayDomain = function()
{
var tableHTML = "";
for( var index = 0; index < this.newMobility.length; index++)
if( this.newMobility[index] != null ) {
tableHTML += this.newMobility[index].expObj.show();
}
return tableHTML;
}
this.displayAddHat = function( domainId ) {
var mobElem = this.newMobility[domainId];
var divElem = document.getElementById( (this.replaceSpace(WebUtil.decodeUiValue(mobElem.name))+"_div") );
var tableHTML = "";
tableHTML += "<table class='datatable'><tr>";
tableHTML += "<td width ='36%'><input type='text' name='"+this.replaceSpace( mobElem.name )+"_homeAgent' /></td>";
tableHTML += "<td width = '36%'><input type='text' name='"+this.replaceSpace( mobElem.name )+"_desc' /></td>";
tableHTML += "<td ><input type='button' class='button' value=' Add ' onClick='mobility_config.addNewHat(" + domainId + ")'/>&nbsp;";
tableHTML += "<input type='button' class='button' value=' Cancel ' onClick='mobility_config.cancelHat(" + domainId + ")' /></td>";
tableHTML += "</table>";
divElem.innerHTML = tableHTML;
divElem.style.display = 'inline';
divElem.parentNode.colSpan = '2';
}
this.cancelHat = function( domainId ) {
var mobElem = this.newMobility[domainId];
var divElem = document.getElementById( (this.replaceSpace( mobElem.name )+"_div") );
divElem.innerHTML = "<input type='button' class='button' value=' Add ' onClick='mobility_config.displayAddHat("+domainId+")' />";
divElem.style.display = 'block';
}
this.display = function()
{
var vmObj = new Array();
vmObj[0] = new Object();
vmObj[0].id = "spanel1";
vmObj[0].isBorder = false;
vmObj[0].height   = 100;
vmObj[0].width    = 20;
vmObj[1] = new Object();
vmObj[1].id = "spanel2";
vmObj[1].isBorder = true;
vmObj[1].height   = 100;
vmObj[1].width    = 80;
var x = new scrollable( vmObj, null, true );
var tableHTML = "";
tableHTML += "<h2 class='sectiontitle'><em>Advanced Services > IP Mobility > </em>Mobility Domain </h2>";
tableHTML += this.displayTabsHeader("md");
tableHTML += "<div id='tabcontentscontainer'> ";
tableHTML += x.show();
tableHTML += "</div><div id='tabcontentscontainer'>";
tableHTML += WebUtil.showApplyCommandBar( "&nbsp;", "mobility_config.toggleCommand( this )", "mobility_config.applyCmd()" );
tableHTML += "</div>";
var vm = WebUtil.show ('displayArea', true);
vm.innerHTML = tableHTML;
x.setSize();
this.createMobTree();
this.createSummaryTable();
}
this.displayProxyMobileIp = function(obj) {
var str = "";
str = "<div class='genericcontainer'>";
str += "<div class='containerheader'><h3>Proxy Mobile IP</h3></div>";
str += "<table class='datatable'><tbody>";
str += "<tr><td class='labelcell' width='30%'>Trigger Mobility on Station Association</td>";
str += "<td><input type='checkbox' class='radiocheckbox' name='onAssoc' ";
str += (obj.onAssoc) ? "checked" : "";
str += "/></td>";
str += "<td class='labelcell'>Roaming for Authenticated Stations Only</td>";
str += "<td><input type='checkbox' class='radiocheckbox' name='authStaRoamOnly' ";
str += (obj.authStaRoamOnly) ? "checked" : "";
str += "/></td></tr>";
str += "<tr><td class='labelcell'>Mobility Trail Logging</td>";
str += "<td><input type='checkbox' class='radiocheckbox' name='logTrail' ";
str += (obj.logTrail) ? "checked" : "";
str += "/></td>";
str += "<td class='labelcell'>Mobility Host Entry Lifetime</td>";
str += "<td><input type='text' name='noSrvTimeout' value='"+obj.noSrvTimeout+"' /></td>";
str += "</tr>";
str += "<tr><td class='labelcell'>Max. Station Mobility Events per Second</td>";
str += "<td><input type='text' name='eventThreshold' value='"+obj.eventThreshold+"' /></td>"
str += "<td class='labelcell'>Station Trail Timeout</td>";
str += "<td><input type='text' name='trailTimeout' value='"+obj.trailTimeout+"' /></td></tr>";
str += "<tr>";
str += "<td class='labelcell'>Station Trail Max. Entries</td>";
str += "<td><input type='text' name='trailLength' value='"+obj.trailLength+"' /></td>";
str += "<td class='labelcell'>Mobility Host Entry Hold Time</td>";
str += "<td><input type='text' name='staleTimeout' value='"+obj.staleTimeout+"' /></td>";
str += "</tbody></table>";
str += "</div>";
return str;
}
this.displayHomeAgent = function(obj) {
var str = "";
str = "<div class='genericcontainer'>";
str += "<div class='containerheader'><h3>Home Agent</h3></div>";
str += "<table class='datatable'><tbody>";
str += "<tr><td class='labelcell' width='30%'>Replay</td>";
str += "<td><input type='text' name='haReplay' value='"+obj.haReplay+"' /></td>";
str += "<td class='labelcell' width='30%'>Max. Binding Allowed</td>";
str += "<td><input type='text' name='haMaxBinding' value='"+obj.haMaxBinding+"' /></td></tr>";
str += "</tbody></table>";
str += "</div>";
return str;
}
this.displayForeignAgent = function(obj) {
var str = "";
str = "<div class='genericcontainer'>";
str += "<div class='containerheader'><h3>Foreign Agent</h3></div>";
str += "<table class='datatable'><tbody>";
str += "<tr><td class='labelcell' width='30%'>Lifetime</td>";
str += "<td><input type='text' name='faLifetime' value='"+obj.faLifetime+"' /></td>";
str += "<td class='labelcell' width='30%'>Max. Visitors Allowed</td>";
str += "<td><input type='text' name='faMaxVisitors' value='"+obj.faMaxVisitors+"' /></td></tr>";
str += "<tr><td class='labelcell'>Registration Requests Retransmits</td>";
str += "<td><input type='text' name='faRegRetransmits' value='"+obj.faRegRetransmits+"' /></td>";
str += "<td class='labelcell'>Registration Requests Interval</td>";
str += "<td><input type='text' name='faRegInterval' value='"+obj.faRegInterval+"' /></td></tr>";
str += "</tbody></table>";
str += "</div>";
return str;
}
this.displayGeneral = function(obj) {
var str = "";
str = "<div class='genericcontainer'>";
str += "<div class='containerheader'><h3>General</h3></div>";
str += "<table class='datatable'><tbody>";
str += "<tr>"
str += "<td class='labelcell' width='30%'>Encapsulation Supported</td>";
str += "<td>"+obj.encapSupported+"</td>";
str += "<td class='labelcell' width='30%'>Clear Mobility Counters</td>";
str += "<td><input type='checkbox' class='radiocheckbox' name='clearCounters' /></td></tr>";
str += "<tr><td class='labelcell'width='30%'>Clear Trail Entries</td>";
str += "<td><input type='checkbox' class='radiocheckbox' name='clearTrail' /></td></tr>";
str += "</tbody></table>";
str += "</div>";
return str;
}
this.displayRevocation = function(obj) {
var str = "";
str = "<div class='genericcontainer'>";
str += "<div class='containerheader'><h3>Revocation</h3></div>";
str += "<table class='datatable'><tbody>";
str += "<tr><td class='labelcell' width=30% >Retransmits</td>";
str += "<td><input type='text' name='revRetransmit' value='"+obj.revRetransmit+"' /></td>";
str += "<td class='labelcell' width='30%'>Interval</td>";
str += "<td><input type='text' name='revInterval' value='"+obj.revInterval+"' /></td></tr>";
str += "</tbody></table>";
str += "</div>";
return str;
}
this.displayGlobalParams = function() {
var obj = this.mobObj;
var str = "";
str = "<h2 class='sectiontitle'><em>Advanced Services > IP Mobility > </em>Global Parameters </h2>";
str += this.displayTabsHeader("gp");
str += "<div id='tabcontentscontainer'> ";
str += this.displayGeneral(obj);
str += this.displayForeignAgent(obj);
str += this.displayHomeAgent(obj);
str += this.displayProxyMobileIp(obj);
str += this.displayRevocation(obj);
str += WebUtil.showApplyCommandBar("&nbsp;", "mobility_config.toggleGlobalCommands(this)", "mobility_config.applyGlobalCmds()", WebUtil.isMaster());
str += "</div>";
var vm = WebUtil.show("displayArea", true);
vm.innerHTML = str;
}
this.createSummaryTable = function() {
var vm = document.getElementById('spanel2');
var str = "";
str += "<div class='genericcontainer' style='padding:5px'>";
str += this.displayMobilityConfig();
str += this.displayAddNewDomain();
str += "<br />";
str += "<table class='datatable zebrastrip'><tbody>";
str += "<th>Domain Name</th><th>Active Domain</th><th>No. of Home Agent Entry</th><th>Description</th>";
str += (this.switchRole.match( "master" ) != null) ? "<th>Actions</th>" : "";
for( var i=0; i<this.newMobility.length; i++ ) {
var mob = this.newMobility[i];
if( mob != null ) {
str += "<tr><td><a style='cursor:pointer' onClick='mobility_config.populateHat("+i+", \"toDiv\")'>";
str += WebUtil.decodeUiValue(mob.name, false)+"</a></td>";
str += "<td>";
str += (mob.active)?"Yes":"No";
str += "</td>";
str += "<td>"+mob.hat.length+"</td>";
str += "<td>" + (mob.namedesc ? mob.namedesc : "") + "</td>";
if( this.switchRole.match( "master" ) != null )
str += "<td><input type='button' class='button' value='Delete' onClick='mobility_config.deleteDomain("+i+", \""+mob.name+"\")' /></td>";
str += "</tr>";
}
}
str += "</tbody></table>";
str += "</div>";
if(vm) vm.innerHTML = str;
if(!this.ipMobilityFlag)
this.init();
}
this.createMobTree = function() {
this.expObj = new Array();
this.expObj[0] = new TreeExpandable( "ipMobility", "mobility_config.createSummaryTable();", "IP Mobility", false );
this.expObj[4] = new TreeExpandable( "mob", "mobility_config.expObj[4].toggle()", "Domain List", false);
for( var i=0; i<this.newMobility.length; i++ )
if( this.newMobility[i] != null )
this.expObj[4].addLeaf(this.newMobility[i].name, "mobility_config.populateHat("+i+", 'toDiv')");
var leaf4 = this.expObj[4].show();
this.expObj[0].addLeaf( leaf4, "");
this.expObj[0].show( document.getElementById('spanel1') );
this.expObj[0].expand();
this.expObj[4].expand();
}
this.checkForChanges = function( id ) {
this.constructCmd(true);
if( this.cliCmd.length > 0 ) {
if( !confirm( "If you proceed, then the previous changes made will be lost. Continue?" ) )
return;
}
this.populateHat( id, "toDiv" );
}
this.init = function() {
var enMobChkbox = document.getElementsByName('enMobChkbox')[0];
if( this.mobWarning == true )
enMobChkbox.checked = false;
else
enMobChkbox.checked = true;
}
this.ipMobileChange = function(ctrl){
if(ctrl.checked)
this.ipMobilityStatus = true;
else
this.ipMobilityStatus = false;
this.ipMobilityFlag = true;
}
this.constructData = function() {
var activeDomainList = this.getActiveDomain();
var keyword = Array();
keyword['warning'] = " WARNING ";
keyword['noMobilityDomain'] = "Mobility Domains:";
keyword['domainName'] = "Domain name";
keyword['domainDesc'] = "Description:";
keyword['noSubnet'] = "Home Agent Table";
var xDoc = WebUtil.execXml( WebUtil.execCommandContextXml + "?show ip mobile domain" );
var dataNode = null;
var nodeIndex = 0;
if( xDoc != null )
dataNode = WebUtil.getResult( xDoc );
if( WebUtil.isError( dataNode ) ) {
alert( WebUtil.isError( dataNode ) );
return;
}
var dNode = dataNode.getElementsByTagName('data');
var brFlag = false;
var erFlag = false;
var dList = new Array();
var dLength = 0;
var domainList = new Object();
domainList.hatEntry = new Array();
for( var i=0; i<dNode.length; i++ ) {
var resNode = dNode[i].childNodes[0].nodeValue;
if( brFlag && (resNode.match(keyword['domainName'])==null)) {
var re = new RegExp("^[\ ]*([0-9.]+)[\ ]*([0-9.]+)[\ ]*([0-9]+)[\ ]*([0-9.]+)(.*)");
if( JsspCore.trim(resNode).match(re) ) {
var hLength = dList[dLength].hatEntry.length;
dList[dLength].hatEntry[hLength] = new Object();
var newNode= JsspCore.trim(resNode);
newNode = newNode.replace(/\s\s+/g, ' ');
var descIndex = newNode.indexOf(" ");
if(descIndex != -1){
dList[dLength].hatEntry[hLength].ha      = newNode.substring(0,descIndex);
var description = newNode.substring(descIndex,newNode.length);
dList[dLength].hatEntry[hLength].desc    = (description == undefined)?"":description;
}
else{
dList[dLength].hatEntry[hLength].ha = newNode;
dList[dLength].hatEntry[hLength].desc = "";
}
}
} else
brFlag = false;
if( resNode.match( keyword['warning'] ) != null ) this.mobWarning = true;
if (resNode.match(keyword['noMobilityDomain']) != null) {
var noMobDomain = resNode.substring(resNode.indexOf(',') + 2, resNode.lastIndexOf(' domain(s)'));
}
if (resNode.match(keyword['domainName']) != null && !brFlag) {
dLength = dList.length;
brFlag = true;
dList[dLength] = new Object();
dList[dLength].hatEntry = new Array();
dList[dLength].name = resNode.substring(resNode.lastIndexOf(keyword['domainName'])
+ keyword['domainName'].length + 1);
dList[dLength].active = this.isActiveDomain(dList[dLength].name, activeDomainList);
}
if (resNode.match(keyword['domainDesc']) != null) {
dList[dLength].namedesc = resNode.substring(resNode.lastIndexOf(keyword['domainDesc'])
+ keyword['domainDesc'].length + 1);
}
if (resNode.match(keyword['noSubnet']) != null && brFlag) {
dList[dLength].noSubnet = resNode.substring(resNode.indexOf(',')+1, resNode.lastIndexOf("subnet"));
}
}
this.addDomain(dList);
this.clone(dList);
}
this.getGlobalNode = function() {
var cmd = "show ip mobile global";
var xDoc = WebUtil.execXml(WebUtil.execCommandContextXml+"?"+cmd);
var dataNode = (xDoc) ? WebUtil.getResult(xDoc) : null;
if(WebUtil.isError(dataNode)) {
alert(WebUtil.isError(dataNode));
return;
}
return dataNode;
}
this.getGlobalObj = function() {
var node = this.getGlobalNode();
var data = node.getElementsByTagName("data");
var obj = this.mobObj;
for(var i=0; i<data.length; i++) {
var str = (data[i].hasChildNodes()) ? data[i].firstChild.nodeValue : "";
if(str.match(new RegExp("Switch IP: (.*) Master IP: (.*)"))) {
obj.swIpAddr = RegExp.$1;
obj.maIpAddr = RegExp.$2;
} else if(str.match(new RegExp("Maximum (.*) BOOTP Messages per transaction"))) {
var tmp=(RegExp.$1).split(" ");
obj.dhcpMaxReq = tmp[0];
} else if(str.match(new RegExp("Maximum (.*) seconds allowed per DHCP transaction"))) {
var tmp=(RegExp.$1).split(" ");
obj.dhcpTransTimeout = tmp[0];
} else if(str.match(new RegExp("Holds Proxy DHCP state (.*) seconds after transaction completion"))) {
var tmp=(RegExp.$1).split(" ");
obj.dhcpTransHold = tmp[0];
} else if(str.match(new RegExp("Trigger mobility on station association is (.*)"))) {
obj.onAssoc = RegExp.$1.match("enabled") ? true : false;
} else if(str.match(new RegExp("Standalone AP support is (.*)"))) {
obj.standAloneAp = RegExp.$1.match("enabled") ? true : false;
} else if(str.match(new RegExp("Logging of mobility trail is (.*)"))) {
obj.logTrail = RegExp.$1.match("enabled") ? true : false;
} else if(str.match(new RegExp("Station Trail: Maximum (.*) entries, Timeout (.*) seconds"))) {
var tmp=(RegExp.$1).split(" ");
obj.trailLength = tmp[0];
var tmp2=(RegExp.$2).split(" ");
obj.trailTimeout = tmp2[0];
} else if(str.match(new RegExp("Hold host entry after connectivity loss for (.*) seconds"))) {
var tmp=(RegExp.$1).split(" ");
obj.staleTimeout = tmp[0];
} else if(str.match(new RegExp("Maximum (.*) mobility events\/sec"))) {
var tmp=(RegExp.$1).split(" ");
obj.eventThreshold = tmp[0];
} else if(str.match(new RegExp("Roaming for authenticated stations only is (.*)"))) {
obj.authStaRoamOnly = RegExp.$1.match("enabled") ? true : false;
} else if(str.match(new RegExp("Blocking DHCP Release from stations is (.*)"))) {
obj.blockDhcpRelease = RegExp.$1.match("enabled") ? true : false;
} else if(str.match(new RegExp("Sessions with no mobility possible kept for (.*) seconds"))) {
var tmp=(RegExp.$1).split(" ");
obj.noSrvTimeout = tmp[0];
} else if(str.match(new RegExp("Tunnel heart-beat: interval (.*) seconds, (.*) miss allowed before marked down"))) {
var tmp=(RegExp.$1).split(" ");
obj.thbInterval = tmp[0];
var tmp2=(RegExp.$2).split(" ");
obj.thbMaxTransmit = tmp2[0];
} else if(str.match(new RegExp("Timestamps allowed difference (.*) sec"))) {
var tmp=(RegExp.$1).split(" ");
obj.haReplay = tmp[0];
} else if(str.match(new RegExp("^(.*) maximum bindings allowed"))) {
var tmp=(RegExp.$1).split("(");
obj.haMaxBinding = parseInt(tmp[0]);
} else if(str.match(new RegExp("Requested lifetime (.*) sec"))) {
var tmp=(RegExp.$1).split(" ");
obj.faLifetime = tmp[0];
} else if(str.match(new RegExp("Registration requests retransmits (.*) max, interval (.*) msec"))) {
var tmp=(RegExp.$1).split(" ");
obj.faRegRetransmits = tmp[0];
var tmp2=(RegExp.$2).split(" ");
obj.faRegInterval = tmp2[0];
} else if(str.match(new RegExp("^(.*) maximum visitors allowed"))) {
var tmp=(RegExp.$1).split("(");
obj.faMaxVisitors =parseInt(tmp[0]);
} else if(str.match(new RegExp("Registration Revocation retransmits (.*) max, interval (.*) msec"))) {
var tmp=(RegExp.$1).split(" ");
obj.revRetransmit = tmp[0];
var tmp2=(RegExp.$2).split(" ");
obj.revInterval = tmp2[0];
}else if(str.match(new RegExp("Encapsulation supported: (.*)"))) {
var tmp=(RegExp.$1).split(" ");
obj.encapSupported = tmp[0];
}
}
}
this.debugData = function( o ) {
var debugMsg = "DEBUG: [this.debugData]";
for( var i=0; i<o.length; i++ ) {
debugMsg += "\nDomain Name: " + o[i].name;
debugMsg += "\nActive: " + o[i].active;
debugMsg += "\nNo Subnet Entry: " + o[i].noSubnet;
if( o[i].hatEntry != null ) {
for( var j=0; j<o[i].hatEntry.length; j++ ) {
var hat = o[i].hatEntry[j];
debugMsg += "\n["+j+"]: " + hat.subnet + " :: " + hat.netmask + " :: " + hat.vlan + " :: " + hat.ha;
}
}
debugMsg += "\n";
}
alert( debugMsg );
}
this.getActiveDomain = function() {
var result = new Object();
result.activeDom = new Array();
var nodeIndex = 0;
var xDoc = WebUtil.execXml( WebUtil.execCommandContextXml + "?show ip mobile active-domains" );
var keyword = Array();
keyword['warning']	     = " WARNING ";
keyword['activeDomain']  = "Active Mobility Domains:";
keyword['notConfigured'] = "not configured";
var dataNode = null;
var nodeIndex = 0;
if( xDoc != null )
dataNode = WebUtil.getResult( xDoc );
if( WebUtil.isError( dataNode ) ) {
alert( WebUtil.isError( dataNode ) );
return;
}
var dNode = dataNode.getElementsByTagName('data');
var dFlag = false;
var cFlag = false;
for( var i=0; i<dNode.length; i++ ) {
var nodeStr = dNode[i].childNodes[0].nodeValue;
if( dFlag ) {
var dLength = result.activeDom.length;
result.activeDom[dLength] = nodeStr;
}
if( nodeStr.match( keyword['warning'] ) != null && !dFlag)
result.warning = true;
if( nodeStr.match( keyword['activeDomain'] ) != null && !dFlag)
result.noActiveDomain = nodeStr.substring(nodeStr.lastIndexOf(':')+1, nodeStr.lastIndexOf("domain") );
if( nodeStr.match( keyword['notConfigured'] ) != null ) {
var dLength = result.activeDom.length;
result.activeDom[dLength]=nodeStr.substring( ( nodeStr.indexOf( '"' ) + 1 ), nodeStr.lastIndexOf( '"' ) );
cFlag = true;
} else if( nodeStr.match( "Domain name" ) != null )
dFlag = true;
}
return result;
}
this.getBinVisHatNode = function(type) {
var cmd = "show ip mobile " + type;
var xDoc = WebUtil.execXml(WebUtil.execCommandContextXml+"?"+cmd);
var dataNode = (xDoc) ? WebUtil.getResult(xDoc) : null;
if(WebUtil.isError(dataNode)) {
alert(WebUtil.isError(dataNode));
return;
}
return dataNode;
}
this.getBindVisObj = function(type) {
var macRegExp = new RegExp("^([0-9A-Fa-f:]{17})");
var obj = new Object();
obj.data = new Array();
var oLen = 0;
var node = this.getBinVisHatNode(type);
var data = node.getElementsByTagName("data");
for(var i=0; i<data.length; i++) {
var str = (data[i].hasChildNodes()) ? data[i].firstChild.nodeValue : "";
if(str.match(new RegExp("Home Agent Binding list, (.*) host"))) {
obj.nohost = RegExp.$1;
}
if(str.match(macRegExp)) {
oLen = obj.data.length;
obj.data[oLen] = new Object();
obj.data[oLen].cMacAddr = RegExp.$1;
obj.data[oLen].cIpAddr = "NA";
obj.data[oLen].cIp6Addr = "NA";
}
if(str.match(new RegExp("IPv4: (.*)"))){
obj.data[oLen].cIpAddr = RegExp.$1;
}
if(str.match(new RegExp("IPv6: (.*)"))){
obj.data[oLen].cIp6Addr = RegExp.$1;
}
if(str.match(new RegExp("FA Care-of Addr (.*), Src Addr (.*), HAT HA Addr (.*)"))) {
obj.data[oLen].faAddr = RegExp.$1;
obj.data[oLen].srcAddr = RegExp.$2;
obj.data[oLen].cCurrVlan = RegExp.$3;
}
if(str.match(new RegExp(" FA Visiting VLAN (.*)"))) {
obj.data[oLen].cCurrVlan = RegExp.$1;
}
if(str.match(new RegExp("HA Addr (.*), Registration id (.*)"))) {
obj.data[oLen].haAddr = RegExp.$1;
obj.data[oLen].regId = RegExp.$2;
obj.data[oLen].cCurrVlan = "";
}
if(str.match(new RegExp("Lifetime granted (.*) \\\((.*)\\\), remaining (.*)"))) {
obj.data[oLen].lifetime = RegExp.$1;
obj.data[oLen].lifesecs = RegExp.$2;
obj.data[oLen].remaining = RegExp.$3;
}
if(str.match(new RegExp("Flags (.*), Registration id (.*)$"))) {
obj.data[oLen].flags = RegExp.$1;
obj.data[oLen].regId = RegExp.$2;
}
if(str.match("Tunnel id  (.*), src (.*) dest (.*), (.*)")) {
obj.data[oLen].tunnelId = RegExp.$1;
obj.data[oLen].srcMacAddr = RegExp.$2;
obj.data[oLen].desMacAddr = RegExp.$3;
obj.data[oLen].trafficType = RegExp.$4;
}
var testExp = new RegExp("MAC Addr (.*), VLAN (.*), ESSID (.*), AP name (.*), AP Group name (.*), AP BSSID (.*), Phy type (.*), Auth Status (.*), Auth Type (.*), Role (.*)");
if(str.match(testExp)) {
obj.data[oLen].cHomeVlan = RegExp.$2;
obj.data[oLen].Essid = RegExp.$3;
obj.data[oLen].ApName = RegExp.$4;
obj.data[oLen].ApGroup = RegExp.$5;
obj.data[oLen].ApBssid = RegExp.$6;
obj.data[oLen].PhyType = RegExp.$7;
obj.data[oLen].AuthStatus = RegExp.$8;
obj.data[oLen].AuthType = RegExp.$9;
obj.data[oLen].Role = RegExp.$10;
}
}
return obj;
}
this.getHatObj = function() {
var ipPattern = "([0-9]+.[0-9]+.[0-9]+.[0-9]+)";
var node = this.getBinVisHatNode("hat");
var data = node.getElementsByTagName("data");
var obj = new Object();
obj.data = new Array();
for(var i=0; i<data.length; i++) {
var str = WebUtil.trimString((data[i].hasChildNodes()) ? data[i].firstChild.nodeValue : "");
if(!WebUtil.validateIPv4(str)){
var oLen = obj.data.length;
obj.data[oLen] = new Object();
obj.data[oLen].homeAgent = str;
}
}
return obj;
}
this.showBindingVisitor = function(type) {
ApView.createSideTree("IP Mobility");
var o = this.getBindVisObj(type);
var vm = document.getElementById("displayArea");
var title = (type == "binding") ? "Home Agent Bindings" : "Foreign Agent Visitors";
var str = "";
str = "<h2 class='sectiontitle'><em>"+WebUtil.switchKeyword+" > IP Mobility ></em> "+title+"</h2>";
str += this.showIpMobMonTab(type);
str += "<div id='tabcontentscontainer'>";
str += "<div class='containerheader'><h3>"+title+"</h3></div>";
str += "<table class='datatable zebrastrip' width='100%'><tbody>";
str += "<th>Client MAC Address</th><th>Client IPv4 Address</th><th>Client IPv6 Address</th>";
str += (type == "binding") ? "<th>FA Care-of Address</th>" : "<th>HA Care-of Address</th>";
for(var i=0; i<o.data.length; i++) {
str += "<tr><td>"+o.data[i].cMacAddr+"</td>";
str += "<td>"+o.data[i].cIpAddr+"</td>";
str += "<td>"+o.data[i].cIp6Addr+"</td>";
str += (type == "binding") ? "<td>"+o.data[i].faAddr+"</td>" : "<td>"+o.data[i].haAddr+"</td>";
}
if( o.data.length == 0)
str += "<tr><td colspan='6'>None found</td></tr>";
str += "</tbody></table>";
str += "</div>";
if(vm) vm.innerHTML = str;
else return str;
}
this.showIpMobMonTab = function(which) {
var tabArray = new Array("Active HAT", "hat", "Binding", "binding", "Visitor", "visitor");
var str = "";
str = "<ul id='tablist'>";
for(var i=0; i<tabArray.length; i+=2) {
str += "<li id='header-"+tabArray[(i+1)]+"'><a ";
str += (which == tabArray[(i+1)]) ? "class='active'" : "";
str += "href='/screens/switch/switch_mon.html?mode=ipmobility&which=";
str += tabArray[(i+1)]+"'>"+tabArray[i]+"</a>";
}
str += "</ul>";
return str;
}
this.showActiveHatTable = function() {
ApView.createSideTree("IP Mobility");
var o = this.getHatObj();
var vm = document.getElementById("displayArea");
var str = "";
str = "<h2 class='sectiontitle'><em>"+WebUtil.switchKeyword+" > IP Mobility ></em> Active HAT Table</h2>";
str += this.showIpMobMonTab("hat");
str += "<div id='tabcontentscontainer'> ";
str += "<div class='containerheader'><h3>Active HAT Table</h3></div>";
str += "<table class='datatable zebrastrip' width='100%'><tbody>";
str += "<th>Home Agent</th>";
for(var i=0; i<o.data.length; i++) {
str += "<tr>";
str += "<td>"+o.data[i].homeAgent+"</td></tr>";
}
if( o.data.length == 0)
str += "<tr><td colspan='4'>None found</td></tr>";
str += "</tbody></table>";
str += "</div>";
if(vm) vm.innerHTML = str;
else return str;
}
this.isActiveDomain = function( needle, haystack ) {
var activeDomain = new Array();
var flag         = false;
var counter      = 0;
while( (counter < haystack.activeDom.length) &&
(needle != JsspCore.trim(haystack.activeDom[counter])) )
counter+=1;
flag = (needle == JsspCore.trim(haystack.activeDom[counter]));
return flag;
}
this.addNewDomain = function() {
var newMobDomain = document.getElementsByName('newMobilityDomainName')[0];
var domainDesc = JsspCore.trim(document.getElementsByName('DomainDesc')[0].value);
if (JsspCore.trim( newMobDomain.value) == null) {
alert("Please enter a valid mobility domain name.");
newMobDomain.select();
return;
}
if (domainDesc) {
if (domainDesc.length > 30) {
alert("Description can be a maximum of 30 characters.");
document.getElementsByName('DomainDesc')[0].select();
return;
} else if (!domainDesc[0].match(/[a-zA-Z0-9]/)) {
alert("Invalid description. Must begin with alpha-numeric character.");
document.getElementsByName('DomainDesc')[0].select();
return;
} else if (domainDesc.search(" ") > -1 && domainDesc.search("\"") > -1 && domainDesc.search("\'") > -1) {
alert("Please enter a valid mobility domain description.");
document.getElementsByName('DomainDesc')[0].select();
return;
}
}
var localObj = new Array();
var lLength = localObj.length;
localObj[lLength] = new Object();
localObj[lLength].name = newMobDomain.value;
localObj[lLength].namedesc = domainDesc;
localObj[lLength].active = false;
localObj[lLength].noHatEntry = 0;
localObj[lLength].hatEntry = new Array;
this.addDomain( localObj );
this.display();
if(!this.ipMobilityFlag)
this.init();
}
this.addDomain = function( obj ) {
for( var i=0; i<obj.length; i++ ) {
var length = this.newMobility.length;
this.newMobility[length] = new Object();
var newMob = this.newMobility[length];
newMob.name     = obj[i].name;
newMob.namedesc     = obj[i].namedesc;
newMob.active   = obj[i].active;
newMob.noSubnet = obj[i].noSubnet;
newMob.noHatEntry = obj[i].hatEntry.length;
newMob.hat      = new Array();
var domainLabel = "<table class='datatable'>";
domainLabel += "<tr><td width='50%'>" + obj[i].name + "</td>";
domainLabel += "<td><input type='checkbox' class='radiocheckbox' name='" + this.replaceSpace( obj[i].name ) + "Chkbox' ";
domainLabel += ( obj[i].active ) ? 'checked ' : '';
domainLabel += "/>Active</td>";
if( this.switchRole.match( "master" ) != null ) {
domainLabel += "<td><input type='button' class='button' value='Delete Domain' onClick='mobility_config.deleteDomain(" + length + ", \"" + obj[i].name + "\")' ";
if( obj[i].name.toLowerCase() == "default" )
domainLabel += "disabled ";
domainLabel += "/></td>";
} else {
domainLabel += "<td>&nbsp;</td>";
}
domainLabel += "</tr></table>";
newMob.expObj = new Expandable( this.replaceSpace( obj[i].name ), "mobility_config.populateHat("+length+")", domainLabel, false );
if( obj[i].hatEntry.length > 0 ) {
for( var j=0; j<obj[i].hatEntry.length; j++ ) {
var dataObj = obj[i].hatEntry[j];
var hLength = newMob.hat.length;
newMob.hat[hLength] = new Object();
newMob.hat[hLength].homeAgent = dataObj.ha;
newMob.hat[hLength].desc = dataObj.desc;
}
}
}
}
this.replaceSpace = function( inputStr ) {
var tempStr = WebUtil.trimString( inputStr );
var tempStrArray = tempStr.split( ' ' );
var retStr = '';
for( var index = 0; index < tempStrArray.length; index++ ) {
retStr += tempStrArray[index];
if( (index+1) < tempStrArray.length ) retStr += "_";
}
return retStr;
}
this.clone = function( obj ) {
for( var i=0; i<obj.length; i++ ) {
var length = this.oldMobility.length;
var oldMob = this.oldMobility[length] = new Object();
oldMob.name     = obj[i].name;
oldMob.namedesc = obj[i].namedesc;
oldMob.active   = obj[i].active;
oldMob.noSubnet = obj[i].noSubnet;
oldMob.noHatEntry = obj[i].hatEntry.length;
oldMob.hat        = new Array();
if( obj[i].hatEntry.length > 0 ) {
for( var j=0; j<obj[i].hatEntry.length; j++ ) {
var hLength = oldMob.hat.length;
oldMob.hat[hLength] = new Object();
oldMob.hat[hLength].homeAgent = obj[i].hatEntry[j].ha;
oldMob.hat[hLength].desc = obj[i].hatEntry[j].desc;
}
}
}
}
this.addNewHat = function( domainId ) {
var mobElem = this.newMobility[domainId], _mname = WebUtil.decodeUiValue(mobElem.name);
var homeAgent = document.getElementsByName((this.replaceSpace(_mname)+"_homeAgent"))[0];
var desc = document.getElementsByName((this.replaceSpace(_mname)+"_desc"))[0];
if( this.validateNewHat(homeAgent, desc, domainId) == true ) {
var length = mobElem.hat.length;
mobElem.hat[length] = new Object();
mobElem.hat[length].homeAgent = homeAgent.value;
mobElem.hat[length].desc = desc.value;
mobElem.noHatEntry+=1;
this.populateHat( domainId, 'toDiv' );
}
return;
}
this.isDuplicateHomeAgent = function(homeAgentIP,domainId){
var mobElem = this.newMobility[domainId];
for(var i=0;i<mobElem.hat.length;i++){
if(mobElem.hat[i] != null && mobElem.hat[i].homeAgent == homeAgentIP)
return true;
}
return false;
}
this.validateNewHat = function( homeAgent, desc, domainId) {
var retFlag = true;
var homeAgentMsg = WebUtil.validateIP( homeAgent.value );
var descVal = desc.value;
if( homeAgentMsg != "" ) {
alert( homeAgentMsg );
homeAgent.select();
retFlag = false;
return;
}
if(this.isDuplicateHomeAgent(homeAgent.value,domainId)){
alert("Home Agent "+homeAgent.value+" is already exist.");
homeAgent.select();
retFlag = false;
return;
}
if (descVal) {
if(descVal.length > 30) {
alert("Description can be a maximum of 30 characters.");
desc.select();
retFlag = false;
return;
} else if (!descVal[0].match(/[a-zA-Z0-9]/)) {
alert("Invalid description for hat entry. Must begin with alpha-numeric character.");
desc.select();
retFlag = false;
return;
} else if (descVal.search(" ") > -1 && descVal.search("\"") > -1 && descVal.search("\'") > -1) {
alert("Please enter a valid hat entry description.");
desc.select();
retFlag = false;
return;
}
}
return retFlag;
}
this.deleteDomain = function( domainId, domainName ) {
if(!confirm("Are you sure you want to delete the Mobility Domain '" + domainName + "'?"))
return;
this.newMobility[domainId] = null;
this.display();
if(!this.ipMobilityFlag)
this.init();
}
this.deleteHat = function( domainId, hatIndex ) {
if( !confirm( "Are you sure you want to delete HAT?" ) )
return;
var mobElem = this.newMobility[domainId];
mobElem.hat[hatIndex] = null;
this.populateHat( domainId, 'toDiv' );
}
this.getDescriptionStringDelimiter = function(descStr) {
var delimiter = "\"";
if (descStr.search("\"") > -1) {
delimiter = "\'";
} else if (descStr.search("\"") > -1 && descStr.search("\'") > -1) {
delimiter = "";
}
return delimiter;
}
this.constructCmd = function( displayFlag ) {
this.cliCmd = new Array();
var cmdIndex = 0;
var enMobChkbox = document.getElementsByName('enMobChkbox')[0];
if( enMobChkbox != null ) {
if( enMobChkbox.checked ) {
if( this.mobWarning )
this.cliCmd[cmdIndex++] = "router mobile";
} else {
if( !this.mobWarning ){
var r=confirm("IP Mobility is disabled. After doing this, you will need to save the configuration and reload the controller. Do you want to proceed?");
if(r==true)
this.cliCmd[cmdIndex++] = "no router mobile";
}
}
}
for( var oldIndex = 0; oldIndex < this.oldMobility.length; oldIndex++ ) {
var newMob = this.newMobility[oldIndex];
var oldMob = this.oldMobility[oldIndex];
if( newMob != null ) {
var prefixCmd = '';
var baseCmd = "ip mobile domain \"" + oldMob.name + "\" ";
if( !displayFlag )
prefixCmd = baseCmd;
else
prefixCmd = baseCmd;
var activeChkbox = document.getElementsByName( this.replaceSpace( newMob.name ) + "Chkbox" )[0];
if( activeChkbox != null ) {
if( activeChkbox.checked != oldMob.active ) {
var baseActiveCmd = "ip mobile active-domain \"" + newMob.name + "\"";
if( activeChkbox.checked )
this.cliCmd[cmdIndex++] = baseActiveCmd;
else
this.cliCmd[cmdIndex++] = "no " + baseActiveCmd;
}
}
for( var hatIndex = 0; hatIndex < oldMob.noHatEntry; hatIndex++ ) {
if( newMob.hat[hatIndex] == null ) {
this.cliCmd[cmdIndex++] = prefixCmd + "no hat " +
oldMob.hat[hatIndex].homeAgent;
}
}
for( var newHatIndex = oldMob.noHatEntry; newHatIndex < newMob.noHatEntry; newHatIndex++ ) {
if( newMob.hat[newHatIndex] != null ) {
var tmpCmd = "";
if (newMob.hat[newHatIndex].desc != "") {
var delimiter = this.getDescriptionStringDelimiter(newMob.hat[newHatIndex].desc);
tmpCmd = "description " + delimiter + newMob.hat[newHatIndex].desc + delimiter;
}
this.cliCmd[cmdIndex++] =  prefixCmd + "hat " +
newMob.hat[newHatIndex].homeAgent + " " + tmpCmd;
}
}
} else {
this.cliCmd[cmdIndex++] = "no ip mobile domain \"" + oldMob.name + "\"";
var activeDomainList = this.getActiveDomain();
if(this.isActiveDomain(oldMob.name, activeDomainList))
this.cliCmd[cmdIndex++] = "no ip mobile active-domain \"" + oldMob.name + "\"";
}
}
for( var newIndex = this.oldMobility.length; newIndex < this.newMobility.length; newIndex++ ) {
if( this.newMobility[newIndex] != null ) {
var newMob = this.newMobility[newIndex];
var prefixCmd = '';
var baseCmd = "ip mobile domain \"" + newMob.name + "\" ";
var activeChkbox = document.getElementsByName( this.replaceSpace( newMob.name ) + "Chkbox" )[0];
if( !displayFlag )
prefixCmd = baseCmd + "$ " + baseCmd;
else
prefixCmd = WebUtil.getSpaceChar();
this.cliCmd[cmdIndex++] = baseCmd;
if( activeChkbox != null ) {
if( activeChkbox.checked )
this.cliCmd[cmdIndex++] = "ip mobile active-domain \"" + newMob.name + "\"";
}
if (newMob.namedesc && newMob.namedesc != "") {
var delimiter = this.getDescriptionStringDelimiter(newMob.namedesc);
this.cliCmd[cmdIndex++] = prefixCmd + " description " + delimiter + newMob.namedesc + delimiter;
}
for( var hatIndex = 0; hatIndex < newMob.noHatEntry; hatIndex++ ) {
var tmpCmd = "";
if (newMob.hat[hatIndex].desc != "") {
var delimiter = this.getDescriptionStringDelimiter(newMob.hat[hatIndex].desc);
tmpCmd = "description " + delimiter + newMob.hat[hatIndex].desc + delimiter;
}
this.cliCmd[cmdIndex++] = prefixCmd + "hat " +
newMob.hat[hatIndex].homeAgent + " " + tmpCmd;
}
this.cliCmd[cmdIndex++] = "!";
}
}
}
this.toggleCommand = function( srcElem ) {
var cmdDiv = document.getElementById('commands');
if( cmdDiv.style.display == "block" ) {
cmdDiv.style.display = "none";
srcElem.innerHTML = "View Commands";
} else {
this.constructCmd( true );
var dispCliCmds = "";
for( var index = 0; index < this.cliCmd.length; index++ ) {
dispCliCmds += this.cliCmd[index] + "<br />";
}
if( this.cliCmd.length == 0 )
dispCliCmds = WebUtil.noChangeMsg;
var vm = document.getElementById('commands');
vm.innerHTML = dispCliCmds;
cmdDiv.style.display = 'block';
srcElem.innerHTML = "Hide Commands";
}
}
this.toggleGlobalCommands = function( srcElem ) {
this.dispResult("<br />", "");
var cmdDiv = document.getElementById('commands');
if( cmdDiv.style.display == "block" ) {
cmdDiv.style.display = "none";
srcElem.innerHTML = "View Commands";
} else {
var cmds = this.buildGlobalCmds(true);
var dispCliCmds = "";
for(var i=0; i<cmds.length; i++)
dispCliCmds += cmds[i] + "<br />";
if(cmds.length == 0)
dispCliCmds = WebUtil.noChangeMsg;
var vm = document.getElementById('commands');
vm.innerHTML = dispCliCmds;
cmdDiv.style.display = 'block';
srcElem.innerHTML = "Hide Commands";
}
}
this.checkRange = function(num, range) {
var rangeExp = "(.*)-(.*)";
var loLimit = "";
var hiLimit = "";
var numExp=/^\d{1,10}$/;
if(numExp.test(num)==false)
return false;
num = parseInt(num);
if(range.match(rangeExp)) {
loLimit = parseInt(RegExp.$1);
hiLimit = parseInt(RegExp.$2);
}
return (num < loLimit || num > hiLimit) ? false : true;
}
this.buildGlobalCmds = function(isView) {
var cmd = new Array();
var delCmd = "no";
var baseIM = "ip mobile";
var baseFA = "foreign-agent";
var baseHA = "home-agent";
var basePR = "proxy";
var baseRE = "revocation";
var textCollection = new Array("dhcpMaxReq", "0-50", "dhcpTransTimeout", "10-600", "dhcpTransHold", "1-100", "eventThreshold", "1-100", "trailTimeout", "120-3600", "trailLength", "1-30", "noSrvTimeout","30-300", "staleTimeout", "30-3600", "thbInterval", "1-10", "thbMaxTransmit", "2-10", "haReplay", "0-300",  "haMaxBinding", "0-5000", "faLifetime", "40-65534", "faMaxVisitors", "0-5000", "faRegRetransmits", "0-5",  "faRegInterval", "100-10000", "revRetransmit", "0-5", "revInterval", "100-10000");
var checkboxCollection = new Array("onAssoc", "standAloneAp", "logTrail", "authStaRoamOnly", "blockDhcpRelease");
for(var j=0; j<textCollection.length; j+=2) {
var label = textCollection[j];
var range = textCollection[(j+1)];
var addCmd = "";
var txvm = document.getElementsByName(label)[0];
var txobj = eval("this.mobObj."+label);
if(txvm && (txvm.value != txobj)) {
if(!this.checkRange(txvm.value, range)) {
alert("Invalid Input Range ("+range+") ");
txvm.select();
return new Array();
}
if(label.match(new RegExp("faLifetime|faMaxVisitors|faRegRetransmits|faRegInterval"))) {
var faCmd = baseIM + " " + baseFA + " ";
if(label == "faLifetime") faCmd += " lifetime " + txvm.value;
else if(label == "faMaxVisitors" ) faCmd += "  max-visitors " + txvm.value;
else if(label == "faRegRetransmits" ) faCmd += " registrations retransmits " + txvm.value;
else if(label == "faRegInterval") faCmd += " registrations interval " + txvm.value;
else ;
cmd[cmd.length] = faCmd;
} else if(label.match(new RegExp("haReplay|haMaxBinding"))) {
var haCmd = baseIM + " " + baseHA + " ";
if(label == "haMaxBinding") haCmd += " max-bindings " + txvm.value;
else if(label == "haReplay") haCmd += " replay " + txvm.value;
else ;
cmd[cmd.length] = haCmd;
} else if(label.match(new RegExp("revRetransmit|revInterval"))) {
var reCmd = baseIM + " " + baseRE + " ";
if(label == "revRetransmit") reCmd += " retransmits " + txvm.value;
else if(label == "revInterval") reCmd += " interval " + txvm.value;
else ;
cmd[cmd.length] = reCmd;
} else if(label.match(new RegExp("dhcpMaxReq|dhcpTransTimeout|dhcpTransHold|eventThreshold|trailTimeout|trailLength|noSrvTimeout|staleTimeout|thbInterval|thbMaxTransmit"))) {
var prCmd = baseIM + " " + basePR + " ";
if(label == "dhcpMaxReq") prCmd += " dhcp max-requests " + txvm.value;
else if(label == "dhcpTransTimeout") prCmd += " dhcp transaction-timeout " + txvm.value;
else if(label == "dhcpTransHold") prCmd += " dhcp transaction-hold " + txvm.value;
else if(label == "eventThreshold") prCmd += " event-threshold " + txvm.value;
else if(label == "trailTimeout") prCmd += " trail-timeout " + txvm.value;
else if(label == "trailLength") prCmd += " trail-length " + txvm.value;
else if(label == "noSrvTimeout") prCmd += " no-service-timeout " + txvm.value;
else if(label == "staleTimeout") prCmd += " stale-timeout " + txvm.value;
else if(label == "thbInterval") prCmd += " tunnel-heartbeat interval " + txvm.value;
else if(label == "thbMaxTransmit") prCmd += " tunnel-heartbeat max-transmit " + txvm.value;
else ;
cmd[cmd.length] = prCmd;
} else {
return new Array();
}
}
}
for(var i=0; i<checkboxCollection.length; i++) {
var addCmd = "";
var cbvm = document.getElementsByName(checkboxCollection[i])[0];
var cbobj = eval("this.mobObj."+checkboxCollection[i]);
if(cbvm && (cbvm.checked != cbobj)) {
var baseCmd = (cbvm.checked) ? baseIM + " " + basePR : delCmd + " " + baseIM + " " + basePR;
if(checkboxCollection[i] == "onAssoc") addCmd = " on-association";
else if(checkboxCollection[i] == "standAloneAp") addCmd = " stand-alone-AP";
else if(checkboxCollection[i] == "logTrail") addCmd = " log-trail";
else if(checkboxCollection[i] == "authStaRoamOnly") addCmd = " auth-sta-roam-only";
else if(checkboxCollection[i] == "blockDhcpRelease") addCmd = " block-dhcp-release";
else ;
cmd[cmd.length] = baseCmd + addCmd;
}
}
var cCounters = document.getElementsByName("clearCounters")[0];
var cTrail    = document.getElementsByName("clearTrail")[0];
if(cCounters.checked)
cmd[cmd.length] = (isView) ? "clear ip mobile traffic" : "exit $ clear ip mobile traffic";
if(cTrail.checked)
cmd[cmd.length] = (isView) ? "clear ip mobile trail" : "exit $ clear ip mobile trail";
return cmd;
}
this.applyCmd = function() {
this.constructCmd();
var res = "";
for( var index = 0; index < this.cliCmd.length; index++ ) {
if( this.cliCmd[index] != "!" ) {
var xDoc = WebUtil.execXml(WebUtil.execCommandContextXml + "?" + escape(this.cliCmd[index]));
var dataNode = null;
if( xDoc != null )
dataNode = WebUtil.getResult (xDoc);
var errStr = WebUtil.isError( dataNode );
if( errStr != null )
if( errStr.match( " WARNING " ) == null )
res +=  errStr + "<br />";
else {
if( res.match( " WARNING " ) == null )
res += errStr + "<br />";
}
}
}
var errStr = "";
var clr	= "blue";
if( this.cliCmd.length == 0 ) {
errStr = WebUtil.noChangeMsg;
} else {
if( res.length == 0 )
errStr = "Configuration Updated Successfully";
else {
errStr = res;
clr = 'red';
}
}
this.getConfigHTML();
this.dispResult( errStr, clr );
}
this.applyGlobalCmds = function() {
var cmds = this.buildGlobalCmds();
var res = "";
var retMsg = "";
var errStr = "";
if(cmds.length == 0) {
this.dispResult(WebUtil.noChangeMsg, "blue");
return;
}
for(var i=0; i<cmds.length; i++) {
var xDoc = WebUtil.execXml(WebUtil.execCommandContextXml+"?"+cmds[i]);
var dataNode = (xDoc) ? WebUtil.getResult(xDoc) : null;
errStr = WebUtil.isError(dataNode);
if(errStr && !errStr.match("WARNING"))
res += "Error processing command: " + cmds[i] + " >> " + errStr + "<br />";
}
var clr = "blue";
if(res.length == 0)
retMsg = "Configuration Updated Successfully";
else {
retMsg = res;
clr = "red";
}
this.getConfigHTML();
this.dispResult(retMsg, clr);
}
this.dispResult = function( msg, clr ) {
var tableHTML = "";
tableHTML += "<table>";
tableHTML += "<tr><td><font color='"+clr+"'>"+msg+"</font>";
tableHTML += "</td></tr>";
tableHTML +="</table>";
var result = document.getElementById('result');
result.innerHTML = tableHTML;
}
this.changeActive = function (active,domainId){
var domainObj = this.newMobility[domainId];
domainObj.active = active.checked;
}
this.populateHat = function( domainId, mode ) {
var domainObj = this.newMobility[domainId];
var maxLoop = ( this.oldMobility > domainId ) ? this.oldMobility[domainId].noHatEntry : domainObj.noHatEntry;
var noHatEntry = 0;
var tableHTML = "";
tableHTML = "<div class='genericcontainer' style='padding:5px'>";
tableHTML += "<table class='datatable'>";
tableHTML += "<tr><td class='containerheader' colspan='2'>IP Mobility Domain: <b>" + domainObj.name + "</b></td></tr>";
tableHTML += "<tr></td><td class='labelcell'>Active</td><td><input type='checkbox' class='radiocheckbox' onchange ='mobility_config.changeActive(this,"+domainId+")' name='" + this.replaceSpace( domainObj.name ) + "Chkbox' ";
tableHTML += ( domainObj.active ) ? 'checked ' : '';
tableHTML += "/></td></tr>";
tableHTML += "<tr><td colspan='2'>";
tableHTML += "<table class='datatable zebrastrip'><tbody>";
tableHTML += "<th width='18%'>Home Agent</th><th width='18%'>Description</th>";
if( this.switchRole.match( "master" ) != null )
tableHTML += "<th width='14%'>Action</th>";
for(var index = 0; index < maxLoop; index++ ) {
if( domainObj.hat[index] != null ) {
tableHTML += "<tr>";
tableHTML += "<td>" + domainObj.hat[index].homeAgent + "</td>";
tableHTML += "<td>" + domainObj.hat[index].desc + "</td>";
if( this.switchRole.match( "master" ) != null )
tableHTML += "<td><input type='button' class='button' value='Delete' onClick='mobility_config.deleteHat(" + domainId + ", " + index + ")' /></td></tr>";
noHatEntry++;
}
}
if( noHatEntry == 0 )
tableHTML += "<tr><td colspan='6'>none found</td></tr>";
tableHTML += "</tbody></table>";
tableHTML += "<tr><td>";
if( this.switchRole.match( "master" ) != null )
tableHTML += "<div id=\"" + this.replaceSpace( domainObj.name ) + "_div\"><input type='button' class='button' value=' Add ' onClick='mobility_config.displayAddHat(" + domainId + ")' /></div>";
tableHTML += "</td></tr>";
tableHTML += "</td></tr></table>";
tableHTML += "</div>";
if( mode == 'return' )
return tableHTML;
else if( mode == 'toDiv' ) {
var p2 = document.getElementById('spanel2');
if( p2 ) p2.innerHTML = tableHTML;
} else {
if( domainObj.expObj.state == 0 ) {
domainObj.expObj.expand( tableHTML );
} else
domainObj.expObj.collapse();
}
}
}
mobility_config = new mobility_config();
