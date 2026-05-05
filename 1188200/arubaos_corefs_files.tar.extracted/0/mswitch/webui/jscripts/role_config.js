function RoleConfig ()
{
this.roleInfo = new Array ();
this.currentRole=null;
this.oldRole=null;
this.BwContract=new Array("No Limit", "No Limit");
this.OldBwContract=new Array("No Limit", "No Limit");
this.BwContractMode=new Array("per-role", "per-role");
this.OldBwContractMode=new Array("per-role", "per-role");
this.oldvlanId=0;
this.vlanId=0;
this.oldReauth=0;
this.Reauth=0;
this.ReauthInterval='';
this.oldReauthInterval='';
this.oldMaxSession=0;
this.youtubeEdu='';
this.oldYoutubeEdu= '';
this.youtubeEduChk='';
this.oldYoutubeEduChk='';
this.MaxSession=0;
this.oldidpprofile='';
this.idpprofile='';
this.oldl2tppool='';
this.oldpptppool='';
this.olddialer='';
this.oldcp_profile='';
this.oldvia_profile='';
this.dialer='';
this.l2tppool='';
this.pptppool='';
this.cp_profile='';
this.via_profile='';
this.wispr_profile='';
this.oldwispr_profile='';
this.traconpr_profile='';
this.oldtraconpr_profile='';
this.ntlm_profile='';
this.oldntlm_profile='';
this.krb_profile='';
this.oldkrb_profile='';
this.titles=new Array();
this.activeRoleName = '';
this.currentRoleName=null;
this.savedRoleName=null;
this.editRolePage = function()
{
ArciNavList.setActive('AccControl');
var q = new JsxwQuery();
var mode = q.getValue("role");
var type = q.getValue("mode");
type = (type != null)?type:"User";
RoleConfig.getRoleList();
RoleConfig.AddEditRoleCommand(mode, type);
}
this.invalidate = function()
{
this.roleInfo=new Array();
this.currentRole=null;
this.oldRole=null;
this.BwContract=new Array("No Limit", "No Limit");
this.OldBwContract=new Array("No Limit", "No Limit");
this.BwContractMode=new Array("per-role", "per-role");
this.OldBwContractMode=new Array("per-role", "per-role");
this.oldvlanId=0;
this.vlanId=0;
this.oldReauth=false;
this.Reauth=false;
this.oldReauthInterval='';
this.ReauthInterval='';
this.oldMaxSession=false;
this.MaxSession=false;
this.oldl2tppool='';
this.l2tppool='';
this.oldpptppool='';
this.pptppool='';
this.olddialer='';
this.dialer='';
this.oldcp_profile='';
this.cp_profile='';
this.oldvia_profile='';
this.via_profile='';
this.titles=new Array();
}
this.getRoleList = function ()
{
this.roleInfo = new Array ();
var xDoc =
WebUtil.execXml (WebUtil.execCommandContextXml + "?show rights");
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode))
{
alert ("Error getting role information:" +
WebUtil.isError (dataNode));
WebUtil.stopWait();
return;
}
var tableNode = dataNode.childNodes[0];
var bwContractRegExp = new RegExp("Up:(.*),Dn:(.*)");
for (n = 1; n < tableNode.childNodes.length; n++)
{
var bwContract = new Array();
var BwContractMode = new Array();
var roleName =
tableNode.childNodes[n].childNodes[0].firstChild;
if(roleName==null) roleName='Invalid';
else
roleName =roleName.nodeValue;
var bwContractStr =
tableNode.childNodes[n].childNodes[2].firstChild.nodeValue;
var bwContracts = bwContractStr.match(bwContractRegExp);
if (bwContracts!=null) {
bwContract[0] = bwContracts[1];
bwContract[1] = bwContracts[2];
}
var acls = tableNode.childNodes[n].childNodes[3].firstChild;
var type=JsspCore.trim(tableNode.childNodes[n].childNodes[4].firstChild.nodeValue);
if (acls != null)
acls = WebUtil.decodeUiValue(acls.nodeValue);
for (var i=0 ; i<bwContract.length; i++) {
matchstr=bwContract[i].match(/ (.*) \(per (.*)\)/);
BwContractMode[i]="per-role";
if (matchstr!=null) {
bwContract[i]=matchstr[0];
if(matchstr[2].indexOf('user')!=-1)
BwContractMode[i]="per-user";
else if(matchstr[2].indexOf('apgroup')!=-1)
BwContractMode[i]="per-apgroup";
} else {
bwContract[i] = "Not Enforced";
}
}
var length = this.roleInfo.length;
this.roleInfo[length] = new Object ();
this.roleInfo[length].name = roleName;
this.roleInfo[length].contract = bwContract;
this.roleInfo[length].bwmode=BwContractMode;
this.roleInfo[length].dialer = "Not assigned";
this.roleInfo[length].acls = acls;
this.roleInfo[length].type=type;
}
}
this.display = function ()
{
var q = new JsxwQuery();
var mode = q.getValue("mode");
mode = (mode != null ) ? mode : "User";
var isUserMode = (mode.toLowerCase().match("user")!=null);
this.getRoleList();
ArciNavList.setActive('AccControl');
var tableHTML = "";
if( isUserMode ) {
tableHTML = "<h2 class='sectiontitle'><em>Security > Access Control > </em> User Roles</h2>";
tableHTML += ConfigSwitchHeader.getAccessControlsHeaderHTML("ro");
} else {
tableHTML = "<h2 class='sectiontitle'><em>Security > Access Control > </em> System Roles</h2>";
tableHTML += ConfigSwitchHeader.getAccessControlsHeaderHTML("sro");
}
tableHTML += "<div id='tabcontentscontainer'>";
tableHTML += "<div id='spanel3' class='genericcontainer' style='display:none;' >";
tableHTML += "</div>";
tableHTML += "<div id='sectioncontent' class='genericcontainer'><table class='datatable zebrastrip'><tbody><tr>";
tableHTML += "<th>Name</th><th>Firewall Policies</th><th>Bandwidth Contract</th><th>Actions</th></tr>";
var rowOdd = true;
var isfirewallLicensed = WebUtil.isLicenseKeyInstalled(WebUtil.WLAN_SGW);
for (n = 0; n < this.roleInfo.length; n++)
{
if( this.roleInfo[n].type.toLowerCase().match(mode) == null ) continue;
var rowClass = rowOdd ? 'darkrow' : 'lightrow';
tableHTML+="<tr><td>"+JsspCore.sgmlEntityEncode(this.roleInfo[n].name)+"</td>";
var ls='';
if(this.roleInfo[n].acls==null)
{
this.roleInfo[n].acls="Not Configured";
ls="Not Configured";
}
else {
ls=this.roleInfo[n].acls;
}
tableHTML += "<td>" + WebUtil.sgmlEntityEncode(ls) + "</td><td>Up:" + this.roleInfo[n].contract[0];
tableHTML += "&nbsp;&nbsp;Down:" + this.roleInfo[n].contract[1];
tableHTML += "</td><td class='actionscell'><input class='button' type='button' value='Show Reference' OnClick=RoleConfig.showReferences('','"+escape(this.roleInfo[n].name)+"')>";
var editlabel=( isfirewallLicensed && WmsPermissions.canRW("Configuration"))?"Edit":"View";
tableHTML += " <input class='button' type='button' value='"+editlabel+"' OnClick=\"javascript:void(RoleConfig.AddEditRole('"+mode+"', '"+escape(this.roleInfo[n].name)+"'))\"";
if(this.roleInfo[n].type=='System (not editable)')
tableHTML+=" disabled";
tableHTML += ">&nbsp;<input class='button'  "+WebUtil.isMaster()+" type='button' value='Delete'";
tableHTML += " OnClick=\"javascript:void(RoleConfig.DeleteRole('"+mode+"', '";
tableHTML += escape(this.roleInfo[n].name);
tableHTML += "'))\"";
if(this.roleInfo[n].type=='System' || this.roleInfo[n].type=='System (not editable)')
tableHTML+=" disabled";
tableHTML+="></td></tr>";
}
if( isUserMode && ( isfirewallLicensed && WmsPermissions.canRW("Configuration")) ) {
tableHTML += "<tr class='datatableplaintr'><td colspan='4' align='left'><input type='button' value=' Add '  "+WebUtil.isMaster()+" class='button' onClick=\"javascript:void(RoleConfig.AddEditRole('"+mode+"', null))\"";
tableHTML += SwitchMainTree.shouldEnable()+"></td></tr>";
}
tableHTML += "</tbody></table>";
tableHTML += "</table></div><div id='add'></div>";
tableHTML += "</div>";
var vm = WebUtil.show ('displayArea', true);
vm.innerHTML = tableHTML;
WebUtil.stopWait();
}
this.saveRoleName = function()
{
var vm=document.getElementsByName('rolename')[0];
this.savedRoleName=vm.value;
var userRoleName = WebUtil.sgmlEntityEncode(vm.value);
this.savedRoleName= WebUtil.decodeUiValue(userRoleName);
}
this.setBandwidthMode = function(mode) {
var vm1=document.getElementsByName("uppermode")[0];
var vm2=document.getElementsByName("dnpermode")[0];
for (var i=0; i<vm1.options.length; i++)
{
if (vm1.options[i].value == mode[0])
{
vm1.selectedIndex=i;
break;
}
}
for (var i=0; i<vm2.options.length; i++)
{
if (vm2.options[i].value == mode[1])
{
vm2.selectedIndex=i;
break;
}
}
}
this.changeReauthInterval = function(){
var rai = document.getElementsByName("reauthinterval")[0];
if(rai.options[rai.selectedIndex].value == "minutes"){
document.getElementById('rairange').innerHTML = "0-4096";
document.getElementsByName("reauthval")[0].attributes['maxlength'].value = 4;
this.ReauthInterval = 'minutes';
}
else{
document.getElementById('rairange').innerHTML = "0-245760";
document.getElementsByName("reauthval")[0].attributes['maxlength'].value = 6;
this.ReauthInterval = 'seconds';
}
}
this.editRole = function () {
var xDoc =WebUtil.execXml (WebUtil.execCommandContextXml + "?show sso idp-profile");
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode))
{
alert ("Error deleting role:"+WebUtil.isError(dataNode));
return;
}
var idp_profiles = new Array();
var rows = dataNode.getElementsByTagName("r");
var i;
for(i=1;i<rows.length;i++)
{
idp_profiles[i-1]=rows[i].getElementsByTagName("c")[0].childNodes[0].nodeValue;
}
var q = new JsxwQuery();
var type = q.getValue("mode");
type = (type != null)?type:"User";
var roleName=(this.currentRoleName==null)?this.savedRoleName:this.currentRoleName;
var title = "";
var elabelstr=(WebUtil.isLicenseKeyInstalled(WebUtil.WLAN_SGW) && WmsPermissions.canRW("Configuration"))?"Edit":"View";
if( type.toLowerCase().match("user") != null ) {
title="<em>Security > User Roles > </em>";
title+=(this.currentRoleName==null)?"Add Role":(elabelstr+" Role("+roleName+")");
tableHTML = "<h2 class='sectiontitle' align='left'>"+title+"</h2>";
tableHTML += ConfigSwitchHeader.getAccessControlsHeaderHTML("ro");
} else {
title="<em>Security > System Roles > </em>";
title+=(this.currentRoleName==null)?"Add Role":(elabelstr+" Role("+roleName+")");
tableHTML = "<h2 class='sectiontitle' align='left'>"+title+"</h2>";
tableHTML += ConfigSwitchHeader.getAccessControlsHeaderHTML("sro");
}
tableHTML+= "<div class='tabcontentscontainer'>";
tableHTML+="<div align='right'><input type='button' value=\"&laquo; Back\" class='button' onClick=\"RoleConfig.cancel('"+JsspCore.sgmlEntityEncode(type)+"')\"></div><p>";
tableHTML += "<div id='sectioncontent' class='genericcontainer'><table style='background-color:#FFFFFF;'><tbody><tr>";
tableHTML += "<td style='width:50%; background-color:#FFFFFF;' valign='top'><div id='pols'>"+PolicyConfig.getPoliciesHTML(title)+"</td>";
tableHTML += "<td style='width:50%;'><div id='pols_config'>";
tableHTML += "<div class='containerheader'><h3>Misc. Configuration</h3></div>";
tableHTML += "<div class='tabcontentscontainer'>";
tableHTML += "<table><tbody>";
if(this.currentRoleName==null) {
tableHTML += "<tr id='role-name'><td class='labelcell'><b>Role Name</b></td>";
var name=(this.savedRoleName==null)?'':this.savedRoleName;
tableHTML += "<td style='width:65%;'>";
if(this.currentRoleName==null)
tableHTML += "<input type=\"text\" length=\"10\"  "+WebUtil.isMaster()+" maxlength=128 onBlur='RoleConfig.saveRoleName()' value='"+name+"' name='rolename'>";
else
tableHTML += "<b>"+this.currentRoleName+"</b>";
tableHTML += "</td></tr>";
}
tableHTML += "<tr id='reauth'><td class='labelcell'>Re-authentication Interval</td>";
tableHTML += "<td style='width:65%;'><input type='textbox' value='"+this.Reauth+"' class='textbox' maxlength='"+((this.ReauthInterval=='minutes' || this.ReauthInterval=='')?"4":"6")+"' name='reauthval' size='5'"+WebUtil.isMaster()+"> <select name='reauthinterval'  "+WebUtil.isMaster()+" OnChange='RoleConfig.changeReauthInterval()'><option "+((this.ReauthInterval=='minutes')?"selected=selected":"")+">minutes</option><option "+((this.ReauthInterval=='seconds')?"selected=selected":"")+">seconds</option></select> (0 disables re-authentication. A positive value enables authentication <span id='rairange'>"+((this.ReauthInterval=='minutes' || this.ReauthInterval=='')?"0-4096":"0-245760")+"</span>)</td></tr>";
tableHTML += "<tr id='vlan-id'><td class='labelcell'>Role VLAN ID</td>";
tableHTML += "<td><select name='vlanlist'  "+WebUtil.isMaster()+"></select></td></tr>";
if (WebUtil.isLicenseKeyInstalled(WebUtil.VPN)) {
tableHTML += "<tr id='vpndialer'><td class='labelcell'>VPN Dialer</td>";
tableHTML += "<td><select name='vpndlist'  "+WebUtil.isMaster()+"></select></td></tr>";
}
if (WebUtil.isLicenseKeyInstalled(WebUtil.VPN)) {
tableHTML += "<tr id='l2tppool'><td class='labelcell'>L2TP Pool</td>";
tableHTML += "<td><select name='l2tplist'  "+WebUtil.isMaster()+"></select> "+((this.l2tppool=='')?"(default-l2tp-pool)":"") +"</td></tr>";
}
if (WebUtil.isLicenseKeyInstalled(WebUtil.VPN)) {
tableHTML += "<tr id='pptppool'><td class='labelcell'>PPTP Pool</td>";
tableHTML += "<td><select name='pptplist'  "+WebUtil.isMaster()+"></select> "+((this.pptppool=='')?"(default-pptp-pool)":"") +"</td></tr>";
}
tableHTML += "<tr id='cpp'><td class='labelcell'>Captive Portal Profile</td>";
tableHTML += "<td><select name='cplist'  "+WebUtil.isMaster()+"></select></td></tr>";
tableHTML += "<tr id='cpCheck'><td class='labelcell'>Captive Portal Check for Accounting</td>";
tableHTML += "<td><input type = 'checkbox' class = 'radiocheckbox' name ='cpChkBox' "+WebUtil.isMaster()+" "+this.cpChk+"/></td></tr>";
if (WebUtil.isLicenseKeyInstalled(WebUtil.WLAN_SECURITY_VPN)) {
tableHTML += "<tr id='via'><td class='labelcell'>VIA Connection Profile</td>";
tableHTML += "<td><select name='vialist'  "+WebUtil.isMaster()+"></select></td></tr>";
}
tableHTML += "<tr id='maxsess'><td class='labelcell'>Max Sessions</td>";
tableHTML += "<td><input type='textbox' class='textbox' value='"+this.MaxSession+"' name='maxsession' size='5' maxlength='5' "+WebUtil.isMaster()+"> (0 - 65535)</td></tr>";
tableHTML += "<tr id='sso'><td class='labelcell'>idp profile name</td>";
tableHTML += "<td><select id='idprofile' name='idpprofile'  "+WebUtil.isMaster()+"><option value='' >none</option> </select> </td></tr>";
tableHTML += "<tr id='stateful-ntlm'><td class='labelcell'>Stateful NTLM Profile</td>";
tableHTML += "<td><select name='ntlmlist'  "+WebUtil.isMaster()+"></select></td></tr>";
tableHTML += "<tr id='stateful-krb'><td class='labelcell'>Stateful Kerberos Profile</td>";
tableHTML += "<td><select name='krblist'  "+WebUtil.isMaster()+"></select></td></tr>";
tableHTML += "<tr id='WISPr'><td class='labelcell'>WISPr Profile</td>";
tableHTML += "<td><select name='wisprlist'  "+WebUtil.isMaster()+"></select></td></tr>";
tableHTML += "<tr id='dpi'><td class='labelcell'>Enable Deep Packet Inspection</td>";
var defaultChecked = (this.currentRoleName==null)? "checked='checked'":"";
tableHTML += "<td><input "+defaultChecked+" type = 'checkbox' class = 'radiocheckbox' name ='dpi' "+WebUtil.isMaster()+" "+this.oldDpi+"/></td></tr>";
tableHTML += "<tr id='ipClass'><td class='labelcell'>Enable IP Classification</td>";
tableHTML += "<td><input " + defaultChecked + " type = 'checkbox' class = 'radiocheckbox' name ='ipClass' " + WebUtil.isMaster() + " " + this.oldIPClass + "/></td></tr>";
tableHTML += "<tr id='wcc'><td class='labelcell'>Enable Web Content Classification</td>";
tableHTML += "<td><input  type = 'checkbox' "+defaultChecked+" class = 'radiocheckbox' name ='wcc' "+WebUtil.isMaster()+" "+this.oldWcc+"/></td></tr>";
tableHTML += "<tr id='appRFYouTubeChktd'><td class='labelcell'>Enable Youtube Education</td>";
tableHTML += "<td><input  type='checkbox' onchange='RoleConfig.changeStatusYoutubeEdu(this);'  class='radiocheckbox' id='appRFYouTubeChk' "+this.oldYoutubeEduChk+" "+WebUtil.isMaster()+"></td></tr>";
var youtubeEduSt = this.oldYoutubeEduChk == "checked" ? "":"disabled";
tableHTML += "<tr id='appRFYouTube'><td class='labelcell'>Youtube Education Enabled Cookie</td>";
tableHTML += "<td><input  type='text' class='textbox' "+youtubeEduSt+" id='appRFYouTubeTxt' value='"+this.oldYoutubeEdu+"' "+WebUtil.isMaster()+"></td></tr>";
if (WebUtil.isLicenseKeyInstalled(WebUtil.WLAN_SGW)) {
tableHTML += "<tr id='TraConPr'><td class='labelcell'>Traffic Control Profile</td>";
tableHTML += "<td><select name='traconprlist'  "+WebUtil.isMaster()+"></select></td></tr>";
}
tableHTML += "</table>";
tableHTML+="</div></div></td></tr></table>";
tableHTML += "</div>";
var isfirewallLicensed = WebUtil.isLicenseKeyInstalled(WebUtil.WLAN_SGW);
var disableStr = (isfirewallLicensed && WmsPermissions.canRW("Configuration"))?WebUtil.isMaster():" disabled "
tableHTML += WebUtil.showApplyCommandBar("","RoleConfig.ToggleCommands(this)", "RoleConfig.onAddEditRole(\""+type+"\", 0)", disableStr);
tableHTML += "</td></tr>";
tableHTML += "</table>";
tableHTML += "</div>";
var vm = WebUtil.show ('displayArea', true);
vm.innerHTML = tableHTML;
if(this.oldYoutubeEduChk != "checked")
WebUtil.disableTextField(document.getElementById("appRFYouTubeTxt"))
var idprofile_drop_down=document.getElementById('idprofile');
for(i=0;i<idp_profiles.length;i++)
{
var option=document.createElement('option');
option.value=idp_profiles[i];
option.text=idp_profiles[i];
idprofile_drop_down.options.add(option);
}
PolicyConfig.fillApps('appName','bwappName');
PolicyConfig.fillWebCategories('bwwebContName');
PolicyConfig.fillWebReputation('bwwebReptName');
PolicyConfig.fillAppCategories('appCatName','bwappCatName','bwAppCatNameNew','bwAppCatNameNew_exld');
RoleConfig.renderData();
if (isfirewallLicensed) {
BwContract.fillBandwidthList(new Array('upbwlist','dnbwlist','Appupbwlist','Appdnbwlist'));
this.setBandwidthMode(this.BwContractMode);
}
var xDoc = WebUtil.execXml (WebUtil.execCommandContextXml + "?show session-access-list");
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode))
{
alert ("Error getting access list entries ...");
}
if (isfirewallLicensed) {
xDoc = WebUtil.execXml (WebUtil.execCommandContextXml + "?show aaa bandwidth-contracts");
var dataNode = null;
var contracts = new Array ();
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode)) {
alert ("Error getting bandwidth contracts...");
} else {
var tableNode = dataNode.childNodes[0];
if (tableNode.childNodes.length > 1) {
for (n = 1; n < tableNode.childNodes.length; n++) {
contracts[n - 1] = WebUtil.trimString(tableNode.childNodes[n].childNodes[0].firstChild.
nodeValue);
}
}
}
}
var vlanObj = new VlanNameOrNum("tmpvlan");
vlanObj.vlanpool = true;
vlanObj.init();
var vlist = vlanObj.items;
var vm=document.getElementsByName('vlanlist')[0];
vm.options.length=0;
vm.options[vm.options.length]=new Option('Not Assigned','');
for(n=0;n<vlist.length;n++)
vm.options[vm.options.length]=new Option(vlist[n].label,vlist[n].value);
for(var vn=0;vn<vm.options.length;vn++){
if(vm.options[vn].value == RoleConfig.vlanId)
vm.options[vn].selected = true;
}
WebUtil.sortOptions(vm);
if (WebUtil.isLicenseKeyInstalled(WebUtil.VPN)) {
xDoc = WebUtil.execXml (WebUtil.execCommandContextXml + "?show vpn-dialer");
var dataNode = null;
var vlist = new Array ();
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode)) {
alert ("Error getting vpn dialer list ...");
} else {
var vm=document.getElementsByName('vpndlist')[0];
vm.options.length=0;
vm.options[vm.options.length]=new Option('Not Assigned','');
for(n=0;n<dataNode.childNodes.length;n++) {
if(dataNode.childNodes[n].nodeName!='t') continue;
var name=dataNode.childNodes[n].getAttribute('tn');
vm.options[vm.options.length]=new Option(name,name);
}
for(var vn=0;vn<vm.options.length;vn++){
if(vm.options[vn].value == RoleConfig.dialer)
vm.options[vn].selected = true;
}
WebUtil.sortOptions(vm);
}
}
if (WebUtil.isLicenseKeyInstalled(WebUtil.VPN)) {
xDoc = WebUtil.execXml (WebUtil.execCommandContextXml + "?show vpdn l2tp configuration");
var dataNode = null;
var vlist = new Array ();
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode)) {
alert ("Error getting L2TP configuration...");
} else {
var vm=document.getElementsByName('l2tplist')[0];
vm.options.length=0;
vm.options[vm.options.length]=new Option('Not Assigned','');
var index=WebUtil.getDataElementIndex(dataNode,'IP LOCAL POOLS:');
if(index!=-1) {
for(k=index+1;k<dataNode.childNodes.length;k++) {
var pooldata=dataNode.childNodes[k].firstChild.nodeValue;
var pindex=pooldata.indexOf(':');
if(pindex==-1) continue;
var name=JsspCore.trim(pooldata.substring(0,pindex));
vm.options[vm.options.length]=new Option(name,name);
}
}
for(var vn=0;vn<vm.options.length;vn++){
if(vm.options[vn].value == RoleConfig.l2tppool)
vm.options[vn].selected = true;
}
WebUtil.sortOptions(vm);
}
}
if (WebUtil.isLicenseKeyInstalled(WebUtil.VPN)) {
xDoc = WebUtil.execXml (WebUtil.execCommandContextXml + "?show vpdn pptp configuration");
var dataNode = null;
var vlist = new Array ();
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode)) {
alert ("Error getting PPTP configuration...");
} else {
var vm=document.getElementsByName('pptplist')[0];
vm.options.length=0;
vm.options[vm.options.length]=new Option('Not Assigned','');
var index=WebUtil.getDataElementIndex(dataNode,'IP LOCAL POOLS:');
if(index!=-1) {
for(k=index+1;k<dataNode.childNodes.length;k++) {
var pooldata=dataNode.childNodes[k].firstChild.nodeValue;
var pindex=pooldata.indexOf(':');
if(pindex==-1) continue;
var name=JsspCore.trim(pooldata.substring(0,pindex));
vm.options[vm.options.length]=new Option(name,name);
}
}
for(var vn=0;vn<vm.options.length;vn++){
if(vm.options[vn].value == RoleConfig.pptppool)
vm.options[vn].selected = true;
}
WebUtil.sortOptions(vm);
}
}
var cplist = profileHelper.showAll("cp_auth");
var vm=document.getElementsByName('cplist')[0];
vm.options.length=0;
vm.options[vm.options.length]=new Option('Not Assigned','');
for (var i=0; i<cplist.length; i++)
vm.options[vm.options.length]=new Option(cplist[i],cplist[i]);
for(var vn=0;vn<vm.options.length;vn++){
if(vm.options[vn].value == RoleConfig.cp_profile)
vm.options[vn].selected = true;
}
var vm=document.getElementsByName('idpprofile')[0];
for(var vn=0;vn<vm.options.length;vn++){
if(vm.options[vn].value == RoleConfig.idpprofile)
vm.options[vn].selected = true;
}
WebUtil.sortOptions(vm);
if (WebUtil.isLicenseKeyInstalled(WebUtil.WLAN_SECURITY_VPN)) {
var vialist = profileHelper.showAll("via_connection");
var vm=document.getElementsByName('vialist')[0];
vm.options.length=0;
vm.options[vm.options.length]=new Option('Not Assigned','');
for (var i=0; i<vialist.length; i++)
vm.options[vm.options.length]=new Option(vialist[i],vialist[i]);
for(var vn=0;vn<vm.options.length;vn++){
if(vm.options[vn].value == RoleConfig.via_profile)
vm.options[vn].selected = true;
}
WebUtil.sortOptions(vm);
}
var ntlmlist = profileHelper.showAll("ntlm_auth");
var vm=document.getElementsByName('ntlmlist')[0];
vm.options.length=0;
vm.options[vm.options.length]=new Option('Not Assigned','');
for (var i=0; i<ntlmlist.length; i++)
vm.options[vm.options.length]=new Option(ntlmlist[i],ntlmlist[i]);
for(var vn=0;vn<vm.options.length;vn++){
if(vm.options[vn].value == RoleConfig.ntlm_profile)
vm.options[vn].selected = true;
}
WebUtil.sortOptions(vm);
var krblist = profileHelper.showAll("krb_auth");
var vm=document.getElementsByName('krblist')[0];
vm.options.length=0;
vm.options[vm.options.length]=new Option('Not Assigned','');
for (var i=0; i<krblist.length; i++)
vm.options[vm.options.length]=new Option(krblist[i],krblist[i]);
for(var vn=0;vn<vm.options.length;vn++){
if(vm.options[vn].value == RoleConfig.krb_profile)
vm.options[vn].selected = true;
}
WebUtil.sortOptions(vm);
var wisprlist = profileHelper.showAll("wispr_auth");
var vm=document.getElementsByName('wisprlist')[0];
vm.options.length=0;
vm.options[vm.options.length]=new Option('Not Assigned','');
for (var i=0; i<wisprlist.length; i++)
vm.options[vm.options.length]=new Option(wisprlist[i],wisprlist[i]);
for(var vn=0;vn<vm.options.length;vn++){
if(vm.options[vn].value == RoleConfig.wispr_profile)
vm.options[vn].selected = true;
}
WebUtil.sortOptions(vm);
if (WebUtil.isLicenseKeyInstalled(WebUtil.WLAN_SGW)) {
var traconprlist = profileHelper.showAll("traffic_control_prio");
var vm=document.getElementsByName('traconprlist')[0];
vm.options.length=0;
vm.options[vm.options.length]=new Option('Not Assigned','');
for (var i=0; i<traconprlist.length; i++)
vm.options[vm.options.length]=new Option(traconprlist[i],traconprlist[i]);
for(var vn=0;vn<vm.options.length;vn++){
if(vm.options[vn].value == RoleConfig.traconpr_profile)
vm.options[vn].selected = true;
}
WebUtil.sortOptions(vm);
}
}
this.changeStatusYoutubeEdu = function (ele) {
if ( ele.checked ) {
document.getElementById("appRFYouTubeTxt").disabled = false;
WebUtil.enableTextField(document.getElementById("appRFYouTubeTxt"));
} else{
document.getElementById("appRFYouTubeTxt").disabled = true;
WebUtil.disableTextField(document.getElementById("appRFYouTubeTxt"));
}
}
this.renderData = function(){
var bwappListlength = this.oldBWappList.length;
var table = document.getElementById("excludelist");
var rowcount = table.rows.length;
var newRow,index,appName,typevalue ;
for(key in this.oldExcludeList){
var newRow = table.insertRow(rowcount-1);
appName = this.oldExcludeList[key].name;
newRow.id = "ex_"+appName;
newRow.onclick = function(){PolicyConfig.excluderowSelected(this);};
var oCell = newRow.insertCell(0);
oCell.innerHTML = appName;
var oCell1 = newRow.insertCell(1);
typevalue =  this.oldExcludeList[key].type;
oCell1.innerHTML =typevalue;
rowcount++;
}
var table = document.getElementById("appBWList");
var rowcount = table.rows.length;
for(key in this.oldBWappList){
var appName = this.oldBWappList[key].name;
var typevalue = this.oldBWappList[key].type;
var upstreamValue = this.oldBWappList[key].dir['upstream'];
var downstreamValue = this.oldBWappList[key].dir['downstream'];
var newRowApp = table.insertRow(rowcount-1);
newRowApp.id = "bw_"+appName;
newRowApp.onclick = function(){PolicyConfig.bwapprowSelected(this);};
var app = newRowApp.insertCell(0);
app.innerHTML = appName;
var type = newRowApp.insertCell(1);
type.innerHTML = typevalue;
var upstream = newRowApp.insertCell(2);
upstream.innerHTML = (upstreamValue == undefined)?"":upstreamValue;
var downstream = newRowApp.insertCell(3);
downstream.innerHTML = (downstreamValue == undefined)?"":downstreamValue;
}
}
this.ToggleCommands = function(srcElt) {
var q = new JsxwQuery();
var type = q.getValue("mode");
type = (type != null)?type:"User";
elt=document.getElementById('commands');
if(elt.style.display=='block') {
elt.style.display='none';
srcElt.innerHTML='View Commands';
} else {
elt.style.display='block';
srcElt.innerHTML='Hide Commands';
this.checkReauth(type);
this.checkReauthInterval(type);
this.checkVlan(type);
if (WebUtil.isLicenseKeyInstalled(WebUtil.WLAN_SGW)){
BwContract.checkBandwidth("up");
BwContract.checkBandwidth("dn");
}
if (WebUtil.isLicenseKeyInstalled(WebUtil.VPN))
this.checkDialer(type);
if (WebUtil.isLicenseKeyInstalled(WebUtil.VPN) )
this.checkL2tp(type);
if (WebUtil.isLicenseKeyInstalled(WebUtil.VPN))
this.checkPptp(type);
this.checkCP(type);
if (WebUtil.isLicenseKeyInstalled(WebUtil.WLAN_SECURITY_VPN))
this.checkVIA(type);
this.checkMaxSession(type);
this.checkidpprofile(type);
this.checkNTLM(type);
this.checkKRB(type);
this.checkWISPr(type);
this.checkTraConPr(type);
var commands = this.getAddEditRoleCommands (true);
var cmdtext=document.getElementById('commands');
var text = '';
if(commands!=null) {
for (n = 0; n < commands.length; n++)
text += commands[n] + "<br>";
}
cmdtext.innerHTML =text;
}
}
this.checkReauth = function(roleName) {
var vm=document.getElementsByName('reauthval')[0];
var vm1=document.getElementsByName('reauthinterval')[0];
var val=parseInt(vm.value);
var rai = vm1.options[vm1.selectedIndex].value;
if(rai == "minutes" && (val!=vm.value || val>4096 || val <0)) {
alert("Invalid value for reauthentication interval in minutes");
vm.select();
} else if(rai == "seconds" && (val!=vm.value || val>245760 || val <0)){
alert("Invalid value for reauthentication interval in seconds");
vm.select();
} else if (val==0) {
RoleConfig.Reauth=0;
} else {
RoleConfig.Reauth=vm.value;
return;
}
return;
}
this.checkReauthInterval = function(roleName) {
var vm=document.getElementsByName('reauthinterval')[0];
RoleConfig.ReauthInterval = vm.options[vm.selectedIndex].value;
return;
}
this.checkidpprofile = function(roleName) {
var vm=document.getElementsByName('idpprofile')[0];
RoleConfig.idpprofile=vm.value;
return;
}
this.checkMaxSession = function(roleName) {
var vm=document.getElementsByName('maxsession')[0];
var val=parseInt(vm.value);
if(val!=vm.value || val>65535 || val < 0) {
alert("Invalid value for max-session");
vm.select();
} else if (val==0) {
RoleConfig.MaxSession=0;
} else {
RoleConfig.MaxSession=vm.value;
return;
}
return;
}
this.checkVlan = function(roleName) {
var vm=document.getElementsByName('vlanlist')[0];
if(vm.value!=null)
{
if(vm.value=='')
RoleConfig.vlanId=0;
else
RoleConfig.vlanId=vm.value;
return;
}
return;
}
this.DeleteRole = function (mode, roleName)
{
roleName=unescape(roleName);
if(!confirm("Are you sure you want to delete role "+roleName+"?"))
return;
roleName= WebUtil.sgmlEntityEncode(roleName);
roleName= WebUtil.sgmlEntityEncodeII(roleName);
var command = "no user-role \"" + roleName+"\"";
var xDoc =
WebUtil.execXml (WebUtil.execCommandContextXml + "?" + command);
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode))
{
alert ("Error deleting role:"+WebUtil.isError(dataNode));
return;
}
location='/screens/switch/config_sec_roles.html?mode='+mode;
}
this.cancelpopup = function (popup) {
var vm = WebUtil.show(popup, false);
vm.innerHTML ="";
WebUtil.show("sectioncontent", true);
}
this.showReferences = function (mode, roleName) {
this.activeRoleName = roleName;
WebUtil.show("sectioncontent", false);
var vm = WebUtil.show("spanel3", true);
var wframe ="";
wframe += "<table class=datatable cellspacing=0 cellpadding=0 border=0 width=100%>";
wframe += "<tr><td>";
wframe += this.getRoleReference(roleName);
wframe += "</td></tr>";
wframe += "<tr><td>";
wframe += WebUtil.showApplyCancelCommandBar("", "RoleConfig.toggleRefCommands(this)", "RoleConfig.executeRefCommands()", "RoleConfig.cancelpopup(\"spanel3\")", WebUtil.isMaster());
wframe += "</td></tr></table>";
vm.innerHTML = wframe;
}
this.AddEditRole = function( mode, roleName )
{
if(roleName!=null)
location='/screens/switch/config_sec_roleedit.html?mode='+mode+'&role='+roleName;
else
location='/screens/switch/config_sec_roleedit.html?mode='+mode;
}
this.AddEditRoleCommand = function (roleName, type)
{
if(roleName=='null')
roleName=null;
if(roleName==null)
this.currentRoleName=null;
else {
roleName=unescape(roleName);
roleName = WebUtil.decodeUiValue(roleName);
this.currentRoleName=roleName;
}
this.savedRoleName=null;
this.currentRole=null;
this.oldRole=null;
if(roleName!=null) {
for(n=0;n<this.roleInfo.length;n++) {
if(this.roleInfo[n].name==roleName)
{
this.currentRole=this.roleInfo[n];
this.oldRole=this.roleInfo[n];
this.oldRole = new Object ();
this.oldRole.name = roleName;
this.oldRole.bwmode = this.currentRole.bwmode;
this.oldRole.contract = BwContract.formatContract(this.currentRole.contract);
this.OldBwContractMode=this.oldRole.bwmode;
this.BwContractMode=this.oldRole.bwmode;
this.BwContract=this.oldRole.contract;
for (var i=0; i<this.oldRole.contract.length; i++) {
this.OldBwContract[i]=this.oldRole.contract[i];
}
this.oldRole.acls = this.currentRole.acls;
}
}
}
this.titles[0]="Security";
this.titles[1]="User Roles";
if(roleName==null)
{
this.titles[2]="Add Role";
}
else
{
if (WebUtil.isLicenseKeyInstalled(WebUtil.WLAN_SGW) && WmsPermissions.canRW("Configuration")) {
this.titles[2]="Edit Role("+roleName+")";
} else {
this.titles[2]="View Role("+roleName+")";
}
}
RoleConfig.getRoleInformation(roleName);
this.editRole();
WebUtil.stopWait();
}
this.getData = function(xDoc,name)
{
for(n=0;n<xDoc.childNodes.length;n++) {
if((xDoc.childNodes[n].firstChild!=null) &&
(xDoc.childNodes[n].firstChild.nodeValue!=null) &&
(xDoc.childNodes[n].firstChild.nodeValue.indexOf(name)!=-1))
{
var index=xDoc.childNodes[n].firstChild.nodeValue.indexOf(name);
return JsspCore.trim(xDoc.childNodes[n].firstChild.nodeValue.substring(index+name.length));
}
}
return null;
}
this.getRoleReference = function (roleName) {
var refRegExp=new RegExp("^(.*) (&quot;)(.*)(&quot;) (.*)(&#32;)");
var command = "show references user-role ";
var xDoc =
WebUtil.execXml (WebUtil.execCommandContextXml + "?" + command + roleName);
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode))
{
alert ("Error getting role reference:" +
WebUtil.isError (dataNode));
WebUtil.stopWait();
return;
}
var localdict = new Array();
var content = "<table class=datatable width=100%><tbody>";
this.cmdArray=[];
this.ctrlArray= [];
dataNode = dataNode.firstChild;
for (var i=0; i<dataNode.childNodes.length; i++) {
var nodeValue;
if (i==0) {
content += "<tr><td colspan=3><b>"+"References to User Role \""+this.activeRoleName+"\""+"</b></td></tr>";
content += "<th>Profile Type</th><th>Instances</th><th colspan=2>Parameter</th>";
}
else {
nodeValue = dataNode.childNodes[i].firstChild.firstChild.nodeValue;
if (nodeValue != null) {
var row=nodeValue.match(refRegExp);
if (row!=null) {
var profname="";
if (localdict[row[1]]==null) {
for (var key in builders) {
if (builders[key].cmd==row[1]) {
localdict[row[1]] = builders[key];
break;
}
}
}
var profbuilder = localdict[row[1]];
profname = profbuilder.display;
var parm = null;
for (var key1 in profbuilder.params[""]) {
if (profbuilder.params[""][key1].subcmd == JsspCore.trim(row[5])) {
parm = profbuilder.params[""][key1].clone(row[1]+row[3]+row[5]);
parm.val=roleName;
parm.oval=roleName;
break;
}
}
this.cmdArray.push(row[1]+" \""+row[3]+"\" ");
this.ctrlArray.push(parm);
content += "<tr><td>"+profname+"</td><td>"+row[3]+"</td><td>"+parm.label+"</td><td>"+parm.show()+"</td></tr>";
}
}
}
}
content += "</tbody></table>";
return content;
}
this.executeRefCommands = function() {
var res = "";
var failmsg="";
for (var i=0; i<this.cmdArray.length; i++) {
var cmd= this.ctrlArray[i].buildCommands(null, false, true);
if (cmd) {
var command = this.cmdArray[i]+cmd;
var xDoc = WebUtil.execXml (WebUtil.execCommandContextXml +
"?"+ command );
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode))
{
failmsg+="<font color='red'>Error processing command '"+htmltext(command)+"':"+ WebUtil.isError (dataNode)+"</font><br>";
break;
}
}
}
if (failmsg.length>0) {
res = failmsg;
} else {
res = "<font color='blue'>Configuration Updated Successfully</font><br>";
}
RoleConfig.showReferences("",this.activeRoleName);
vm=WebUtil.show('result',true);
vm.innerHTML=res;
}
this.toggleRefCommands = function(srcElt) {
elt=document.getElementById('commands');
if(elt.style.display=='block')
{
elt.style.display='none';
srcElt.innerHTML='View Commands';
}
else
{
elt.innerHTML="";
elt.style.display='block';
srcElt.innerHTML='Hide Commands';
var buf = "";
buf += "<table>"
buf += "<tr><td>";
var sbuf="";
for (var i=0; i<this.cmdArray.length; i++) {
var cmd= this.ctrlArray[i].buildCommands(null, true, true);
if (cmd)
sbuf += this.cmdArray[i]+ cmd + "<br>";
}
if (sbuf.length==0 && cbuf.length==0)
sbuf = WebUtil.noChangeMsg;
buf += sbuf;
buf += "</td></tr>";
buf += "</table>";
elt.innerHTML = buf;
var vm=WebUtil.show('result',true);
vm.innerHTML="&nbsp;";
}
}
this.getRoleInformation = function(roleName)
{
this.oldBWappList = new Array();
this.oldcpChk = "checked";
this.cpChk=this.oldcpChk;
var nIndex=0;
if(roleName!=null) {
var r = WebUtil.sgmlEntityEncode(roleName);
var r = WebUtil.sgmlEntityEncodeII(r);
var cmd="show rights \""+r+"\"";
var xDoc =
WebUtil.execXml (WebUtil.execCommandContextXml +
"?"+cmd);
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode))
{
alert ("Error getting   role information for "+roleName);
return;
}
var dataNode=xDoc.childNodes[xDoc.childNodes.length-1];
this.oldvlanId=0;
this.oldReauth=0;
for(n=0;n<dataNode.childNodes.length;n++) {
var childNode = dataNode.childNodes[n];
var node = childNode;
if((childNode.firstChild!=null) &&
(childNode.firstChild.nodeValue!=null)){
var val=null;
var nval = childNode.firstChild.nodeValue;
if (val=nval.match(new RegExp("L2TP Pool = (.*)"))){
this.l2tppool=JsspCore.trim(val[1]);
if(this.l2tppool == "default-l2tp-pool")
this.l2tppool = '';
}
else if (val=nval.match(new RegExp("PPTP Pool = (.*)"))){
this.pptppool=JsspCore.trim(val[1]);
if(this.pptppool == "default-pptp-pool")
this.pptppool = '';
}
else if (val=nval.match(new RegExp("VPN Dialer = (.*)")))
this.dialer=JsspCore.trim(val[1]);
else if (val=nval.match(new RegExp("Captive Portal profile = (.*)")))
this.cp_profile=JsspCore.trim(val[1]);
else if (val=nval.match(new RegExp("VIA Connection Profile = (.*)")))
this.via_profile=JsspCore.trim(val[1]);
else if (val=nval.match(new RegExp("WISPr profile = (.*)")))
this.wispr_profile=JsspCore.trim(val[1]);
else if (val=nval.match(new RegExp("Skype4B Traffic Prioritization profile = (.*)")))
this.traconpr_profile=JsspCore.trim(val[1]);
else if (val=nval.match(new RegExp("Stateful-NTLM profile = (.*)")))
this.ntlm_profile=JsspCore.trim(val[1]);
else if (val=nval.match(new RegExp("Stateful-Kerberos profile = (.*)")))
this.krb_profile=JsspCore.trim(val[1]);
else if (val=nval.match(new RegExp("Assigned VLAN"))){
if(val = nval.match(new RegExp("Invalid Named VLAN"))){
val=nval.match(new RegExp("Assigned VLAN =.*: (.*)."))
}else{
val=nval.match(new RegExp("Assigned VLAN = (.*)"))
}
this.oldvlanId=JsspCore.trim(val[1]);
}
else if (val=nval.match(new RegExp("Max Sessions = (.*)")))
this.oldMaxSession=JsspCore.trim(val[1]);
else if (val=nval.match(new RegExp("Check CP Profile for Accounting = (.*)")))
{
this.oldcpChk=JsspCore.trim(val[1]);
this.oldcpChk = (this.oldcpChk == "TRUE")?"checked":"unchecked";
}
else if (val=nval.match(new RegExp("SSO IDP Profile = (.*)")))
this.oldidpprofile=JsspCore.trim(val[1]);
else if (val=nval.match(new RegExp("Periodic reauthentication: Enabled, Interval = (.*)")))  {
this.oldReauth=JsspCore.trim(val[1]);
var index=this.oldReauth.lastIndexOf(' ');
if(index!=-1){
this.oldReauth=this.oldReauth.substring(0,index);
this.oldReauthInterval = val[1].split(' ')[1];
}
}
else if(val=nval.match(new RegExp("DPI Classification:(.*)"))){
if(JsspCore.trim(val[1]) == "Enabled")
this.dpi = "checked";
else
this.dpi = "";
} else if (val = nval.match(new RegExp("IP-Classification Enforcement:(.*)"))) {
if (JsspCore.trim(val[1]) == "Enabled")
this.ipClass = "checked";
else
this.ipClass = "";
} else if (val = nval.match(new RegExp("Web Content Classification:(.*)"))) {
if(JsspCore.trim(val[1]) == "Enabled")
this.wcc = "checked";
else
this.wcc = "";
} else if (val=nval.match(new RegExp("Youtube education:(.*)"))) {
if(JsspCore.trim(val[1]) == "Enabled")
this.youtubeEduChk = "checked";
else
this.youtubeEduChk = "";
} else if (val=nval.match(new RegExp("Youtube education enabled cookie = &#39;X-YouTube-Edu-Filter: (.*)"))) {
this.youtubeEdu=JsspCore.trim(val[1]);
}
}
else if(childNode.childNodes.length >0){
if(node.getAttribute('tn') == "Application Exception List"){
this.oldExcludeList = new Array();
var name,typevalue;
for(var i=1;i<childNode.childNodes.length;i++){
rowNode = childNode.childNodes[i];
name  = rowNode.childNodes[0].firstChild.nodeValue;
this.oldExcludeList[name] = new Object();
this.oldExcludeList[name].name = name;
typevalue = rowNode.childNodes[1].firstChild.nodeValue;
typevalue = (typevalue == "app")?"app":"appcategory";
this.oldExcludeList[name].type = typevalue;
}
}
else if(childNode.getAttribute('tn') == "Application BW-Contract List"){
var name,dir,bw,typevalue,dirValue;
for(var i=1;i<childNode.childNodes.length;i++){
rowNode = childNode.childNodes[i];
name  = rowNode.childNodes[0].firstChild.nodeValue;
if(this.oldBWappList[name] == null)
{
this.oldBWappList[name] = new Object();
this.oldBWappList[name].name = name;
typevalue = rowNode.childNodes[1].firstChild.nodeValue;
if(typevalue.match('appcategory'))
typevalue = "appcategory";
else if(typevalue.match('web-cc-category'))
typevalue = "web-cc-category";
else if(typevalue.match('web-cc-reputation'))
typevalue = "web-cc-reputation";
else
typevalue = "app";
this.oldBWappList[name].type = typevalue;
}
dirValue = rowNode.childNodes[4].firstChild.nodeValue;
bw = rowNode.childNodes[2].firstChild.nodeValue;
if(this.oldBWappList[name].dir  == null)
this.oldBWappList[name].dir =  new Array();
this.oldBWappList[name].dir[dirValue] = bw;
}
}
}
}
this.vlanId=this.oldvlanId;
this.Reauth=this.oldReauth;
this.ReauthInterval = this.oldReauthInterval;
this.MaxSession=this.oldMaxSession;
this.cpChk=this.oldcpChk;
this.idpprofile=this.oldidpprofile
this.oldl2tppool=this.l2tppool;
this.oldpptppool=this.pptppool;
this.olddialer=this.dialer;
this.oldntlm_profile=this.ntlm_profile;
this.oldkrb_profile=this.krb_profile;
this.oldwispr_profile=this.wispr_profile;
this.oldDpi = this.dpi;
this.oldIPClass = this.ipClass;
this.oldWcc = this.wcc;
this.oldYoutubeEdu = this.youtubeEdu;
this.oldYoutubeEduChk = this.youtubeEduChk;
this.oldtraconpr_profile=this.traconpr_profile;
this.oldcp_profile=this.cp_profile;
this.oldvia_profile=this.via_profile;
PolicyConfig.displayRolePolicies(roleName,dataNode,this.titles);
var userRuleTable=null;
var serverRuleTable=null;
for(n=0;n<dataNode.childNodes.length;n++)
{
if(dataNode.childNodes[n].nodeName!='t') continue;
if(dataNode.childNodes[n].getAttribute('tn').indexOf('Server')!=-1)
serverRuleTable=dataNode.childNodes[n];
if(dataNode.childNodes[n].getAttribute('tn').indexOf('User')!=-1)
userRuleTable=dataNode.childNodes[n];
}
}
else {
PolicyConfig.displayRolePolicies(roleName,null,this.titles);
}
}
this.cancel = function ( type )
{
location='/screens/switch/config_sec_roles.html?mode='+type;
}
this.displayCommands = function ()
{
var vm = document.getElementById ("commands");
if (vm.style.display == '')
{
vm.style.display = 'none';
return;
}
var commands = this.getAddEditRoleCommands (true);
var text = '';
for (n = 0; n < commands.length; n++)
text += commands[n] + "<br>";
vm = WebUtil.show ('CommandsArea', true);
vm = WebUtil.show ('commands', true);
vm.innerHTML = text;
}
this.getAddEditRoleCommands = function (fordisplay)
{
var commands = new Array ();
var roleName='';
if(this.currentRole!=null)
{
roleName=this.currentRole.name;
}
else
{
var vm = document.getElementsByName ('rolename')[0];
roleName = JsspCore.trim(vm.value);
if (roleName == null || roleName.length <= 0)
{
alert ("Enter a valid role name");
return;
}
if (-1 != roleName.indexOf(" "))
{
alert ("Enter a valid role name without space");
return;
}
}
for(var i=0;i<PolicyConfig.dpiAcls.length;i++){
commands[commands.length] = PolicyConfig.dpiAcls[i];
}
var name=null;
if((this.OldBwContract.toString()!=this.BwContract.toString()))
{
name = new Array();
for (var i=0; i<this.BwContract.length; i++) {
var index=this.BwContract[i].indexOf(' (');
if((index==-1)&&(this.OldBwContract[i]!='No Limit'))
{
}
else if(index==-1)
{
}
else {
name[i]=this.BwContract[i].substring(0,index);
name[i]=WebUtil.sgmlEntityEncode(name[i]);
if(!fordisplay)
name[i]=WebUtil.sgmlEntityEncodeII(name[i]);
if (BwContract.bwContractList[this.BwContract[i]]==null &&
(i!=1 || this.BwContract[1] != this.BwContract[0])) {
var rest=this.BwContract[i].substring(index+2);
index=rest.indexOf('k');
if(index==-1)
index=rest.indexOf('m');
var bw=rest.substring(0,index);
var unit=(rest.indexOf('k')!=-1)?'kbits':'mbits';
commands[commands.length]="aaa bandwidth-contract \""+
name[i]+"\" "+unit+" "+bw;
}
}
}
}
var commands1=PolicyConfig.getNewItemCommands(fordisplay);
for(n=0;n<commands1.length;n++) {
var re = commands.indexOf(commands1[n]);
if(re < 0){
commands[commands.length]=commands1[n];
}
}
for(a=0;a<PolicyConfig.sessionAcls.length;a++)
{
if(PolicyConfig.sessionAcls[a]==null) continue;
if(PolicyConfig.sessionAcls[a].newAcl)
{
var polType = PolicyConfig.sessionAcls[a].type;
if(polType == "eth" || polType == "mac") {
var temp = EthPolicyConfig.buildCommands(fordisplay,WebUtil.decodeUiValue(PolicyConfig.sessionAcls[a].name), polType, true,PolicyConfig.sessionAcls[a].aces,"roles");
if(temp.length)
commands = commands.concat(temp);
} else {
var aclcommands= "";
if(PolicyConfig.sessionAcls[a].type == "route") {
aclcommands = PolicyConfig.getRouterAclDiffCommands(WebUtil.decodeUiValue(PolicyConfig.sessionAcls[a].name),null,PolicyConfig.sessionAcls[a],fordisplay);
}else {
aclcommands = PolicyConfig.getAclDiffCommands(WebUtil.decodeUiValue(PolicyConfig.sessionAcls[a].name),null,PolicyConfig.sessionAcls[a],fordisplay);
}
for(i=0;i<aclcommands.length;i++)
commands[commands.length]=aclcommands[i];
}
}
}
for(a=0;a<PolicyConfig.oldsessionAcls.length;a++)
{
var bFound=false;
if(PolicyConfig.oldsessionAcls[a]==null) continue;
for(b=0;b<PolicyConfig.sessionAcls.length;b++) {
if(PolicyConfig.sessionAcls[b]==null) continue;
if(WebUtil.decodeUiValue(PolicyConfig.sessionAcls[b].name)==
WebUtil.decodeUiValue(PolicyConfig.oldsessionAcls[a].name)) {
bFound=true;
if(PolicyConfig.sessionAcls[a] && PolicyConfig.sessionAcls[b].type && (PolicyConfig.sessionAcls[b].type == "mac" || PolicyConfig.sessionAcls[b].type == "eth")) {
var temp = EthPolicyConfig.buildCommands(fordisplay, WebUtil.decodeUiValue(PolicyConfig.sessionAcls[b].name), PolicyConfig.sessionAcls[b].type,null,PolicyConfig.sessionAcls[a].aces,"roles");
if(temp.length)
commands = commands.concat(temp);
} else {
if(PolicyConfig.sessionAcls[b].location==PolicyConfig.oldsessionAcls[a].location) {
var aclcommands= "";
if(PolicyConfig.sessionAcls[b].type == "route") {
aclcommands = PolicyConfig.getRouterAclDiffCommands(WebUtil.decodeUiValue(PolicyConfig.sessionAcls[b].name),PolicyConfig.oldsessionAcls[a],PolicyConfig.sessionAcls[b],fordisplay);
}else {
aclcommands = PolicyConfig.getAclDiffCommands(WebUtil.decodeUiValue(PolicyConfig.sessionAcls[b].name),PolicyConfig.oldsessionAcls[a],PolicyConfig.sessionAcls[b],fordisplay);
}
for(i=0;i<aclcommands.length;i++)
commands[commands.length]=aclcommands[i];
}
}
}
}
}
var r = WebUtil.sgmlEntityEncode(roleName);
if(!fordisplay)
r = WebUtil.sgmlEntityEncodeII(r);
commands[commands.length] = "user-role \"" + r + "\"";
var roleCommand= "user-role \"" + r + "\"";
for(a=0;a<PolicyConfig.oldsessionAcls.length;a++)
{
var bFound=false;
var pos=-1;
var loc=null;
if(PolicyConfig.oldsessionAcls[a]==null) continue;
for(b=0;b<PolicyConfig.sessionAcls.length;b++) {
if(PolicyConfig.sessionAcls[b]==null) continue;
if(PolicyConfig.sessionAcls[b].prio==null) continue;
if(WebUtil.decodeUiValue(PolicyConfig.sessionAcls[b].name)==
WebUtil.decodeUiValue(PolicyConfig.oldsessionAcls[a].name) &&
PolicyConfig.sessionAcls[b].location==
PolicyConfig.oldsessionAcls[a].location)
{
bFound=true;
if((PolicyConfig.sessionAcls[b].prio!=
PolicyConfig.oldsessionAcls[a].prio) ||
(PolicyConfig.oldsessionAcls[a].justadded)){
pos=PolicyConfig.sessionAcls[b].prio;
loc=PolicyConfig.sessionAcls[b].location;
}
if( (PolicyConfig.sessionAcls[b].location!=
PolicyConfig.oldsessionAcls[a].location)  ||
(PolicyConfig.oldsessionAcls[a].justadded))
loc=PolicyConfig.sessionAcls[b].location;
}
}
if(!bFound)
{
if(!PolicyConfig.oldsessionAcls[a].justadded) {
var polname= WebUtil.decodeUiValue(PolicyConfig.oldsessionAcls[a].name);
var polObj = PolicyConfig.getAclType(polname);
var cmd;
if(fordisplay) {
if (polObj.type=="v6-sess")
cmd="\tno ipv6 session-acl \""+ polname + "\"";
else
cmd="\tno access-list "+polObj.type+" \""+ polname + "\"";
}
else {
polname= WebUtil.sgmlEntityEncodeII(polname);
if (polObj.type=="v6-sess")
cmd = roleCommand+" no ipv6 session-acl \""+ polname + "\"";
else
cmd = roleCommand+" no access-list "+polObj.type+" \""+ polname + "\"";
}
if (PolicyConfig.oldsessionAcls[a].location &&
(PolicyConfig.oldsessionAcls[a].location != "")) {
var str = PolicyConfig.oldsessionAcls[a].location;
var aploc = "";
if(str.match(new RegExp("(.*)\/"))){
aploc = RegExp.$1;
}
if (aploc.length > 0) {
cmd += " ap-group \"" + aploc + "\"";
}
}
commands[commands.length]=cmd;
}
else {
PolicyConfig.oldsessionAcls[a] = null;
}
}
else {
var len=commands.length;
var cmd=null;
var polname= WebUtil.decodeUiValue(PolicyConfig.oldsessionAcls[a].name);
var aclObj = PolicyConfig.getAclType(polname);
if(fordisplay) {
if (aclObj.type=="v6-sess"){
cmd="\tipv6 session-acl \""+polname+"\"";
}else if(aclObj.type == "route"){
cmd="\trouting-policy-map role \""+ r +"\" access-list \""+ polname + "\"";
}else{
cmd="\taccess-list "+aclObj.type+" \""+polname+"\"";
}
}
else {
polname= WebUtil.sgmlEntityEncodeII(polname);
if (aclObj.type=="v6-sess"){
cmd=roleCommand+" ipv6 session-acl \""+polname+"\"";
}else if(aclObj.type == "route"){
cmd="routing-policy-map role \""+ r +"\" access-list \""+ polname + "\"";
}else{
cmd=roleCommand+" access-list "+aclObj.type+" \""+polname+"\"";
}
}
if(loc!=null && loc != ""){
var str = loc;
var aploc = "";
if(str.match(new RegExp("(.*)\/"))){
aploc = RegExp.$1;
cmd+=" ap-group \""+aploc+"\"";
}
else
cmd+=" ap-group \""+loc+"\"";
}
if(pos!=-1 && aclObj.type != "route") {
cmd+=" position " + (parseInt(pos) + (this.currentRoleName ? 0 : 2));
}
if((loc!=null)||(pos!=-1)) {
commands[len] = cmd;
}
}
}
for(n=0;n<PolicyConfig.sessionAcls.length;n++) {
if(PolicyConfig.sessionAcls[n]==null) continue;
var bFound=false;
for(i=0;i<PolicyConfig.oldsessionAcls.length;i++) {
if(PolicyConfig.oldsessionAcls[i]==null) continue;
if(WebUtil.decodeUiValue(PolicyConfig.oldsessionAcls[i].name)== WebUtil.decodeUiValue(PolicyConfig.sessionAcls[n].name) &&
(PolicyConfig.oldsessionAcls[i].location==
PolicyConfig.sessionAcls[n].location)) bFound=true;
}
if(PolicyConfig.sessionAcls[n].newAcl) bFound=false;
if(!bFound) {
var len=commands.length;
var polname= WebUtil.decodeUiValue(PolicyConfig.sessionAcls[n].name);
var polObj = PolicyConfig.getAclType(polname);
var poltype = polObj.type;
if(poltype == "")
poltype = PolicyConfig.sessionAcls[n].type;
if(fordisplay)
commands[len]="\t";
else {
commands[len]=roleCommand+" ";
}
if(poltype == "")
poltype = PolicyConfig.sessionAcls[n].type;
if (poltype=="v6-sess")
commands[len]+="ipv6 session-acl \""+polname+"\"";
else if(PolicyConfig.sessionAcls[n].type == "route") {
commands[len] = "routing-policy-map role \""+r+"\" access-list \""+polname+"\"";
} else
commands[len]+="access-list "+poltype+" \""+polname+"\"";
if((PolicyConfig.sessionAcls[n].location!=null)&&
(PolicyConfig.sessionAcls[n].location!="")){
commands[len]+=" ap-group \""+PolicyConfig.sessionAcls[n].location+"\"";
}
if(PolicyConfig.sessionAcls[n].type != "route") {
commands[len] += " position " + (parseInt(PolicyConfig.sessionAcls[n].prio) + (this.currentRoleName ? 0 : 2));
}
}
}
commands = this.arrangeCmdByPos(commands);
this.newExcludeList = new Array();
this.newExcludeList = this.getDataFromTable('excludelist');
var len=commands.length;
if(fordisplay)
var cmdPrefix = "\t bw-contract exclude ";
else
var cmdPrefix = roleCommand+" bw-contract exclude ";
var cmdType = "";
var type = "";
for(var newkey in this.newExcludeList){
if(this.oldExcludeList == undefined || this.oldExcludeList[newkey] == null){
type = this.newExcludeList[newkey].type;
if(type == "appcategory")
cmdType = "appcategory ";
else if (type == "web-cc-reputation")
cmdType = "web-cc-reputation ";
else if (type == "web-cc-category")
cmdType = "web-cc-category ";
else
cmdType = "app ";
commands[len++]=cmdPrefix+cmdType+"'"+this.newExcludeList[newkey].name+"'";
}
}
var len=commands.length;
if(fordisplay)
var cmdPrefix = "\t no bw-contract exclude ";
else
var cmdPrefix = roleCommand+" no bw-contract exclude ";
var cmdType = "";
var type = "";
for(var oldkey in this.oldExcludeList){
if(this.newExcludeList[oldkey] == null){
type = this.oldExcludeList[oldkey].type;
if(type == "appcategory")
cmdType = "appcategory ";
else if (type == "web-cc-reputation")
cmdType = "web-cc-reputation ";
else if (type == "web-cc-category")
cmdType = "web-cc-category ";
else
cmdType = "app ";
commands[len++]=cmdPrefix+cmdType+"'"+this.oldExcludeList[oldkey].name+"'";
}
}
this.newBWappList = new Array();
this.newBWappList = this.getDataFromTable('appBWList');
var len=commands.length;
if(fordisplay)
var cmdPrefix = "\t bw-contract ";
else
var cmdPrefix = roleCommand+" bw-contract ";
if(fordisplay)
var nocmdPrefix = "\t no bw-contract ";
else
var nocmdPrefix = roleCommand+" no bw-contract ";
var cmdType = "";
var type = "";
var upstreamBW,downstreamBW;
for(var newkey in this.newBWappList){
if(this.oldBWappList != undefined && this.oldBWappList[newkey]!= undefined && this.oldBWappList[newkey].dir['upstream'] == undefined)
this.oldBWappList[newkey].dir['upstream'] = "";
if(this.oldBWappList != undefined && this.oldBWappList[newkey]!= undefined && this.oldBWappList[newkey].dir['downstream'] == undefined)
this.oldBWappList[newkey].dir['downstream'] = "";
if(this.oldBWappList == undefined || this.oldBWappList[newkey] == null|| (this.oldBWappList[newkey] != undefined && (this.oldBWappList[newkey] == null || this.oldBWappList[newkey].dir['upstream'] != this.newBWappList[newkey].dir['upstream']|| this.oldBWappList[newkey].dir['downstream'] != this.newBWappList[newkey].dir['downstream']))){
type = this.newBWappList[newkey].type;
if(type == "appcategory")
cmdType = "appcategory ";
else if(type == "web-cc-category")
cmdType = "web-cc-category ";
else if(type == "web-cc-reputation")
cmdType = "web-cc-reputation ";
else
cmdType = "app ";
upstreamBW = this.newBWappList[newkey].dir['upstream'];
downstreamBW = this.newBWappList[newkey].dir['downstream'];
if(upstreamBW != "" && upstreamBW != 'enforced')
commands[len++]=cmdPrefix+cmdType+"'"+this.newBWappList[newkey].name+"' '"+upstreamBW+"' upstream ";
else if(this.oldBWappList[newkey] != undefined)
commands[len++]=nocmdPrefix+cmdType+"'"+this.newBWappList[newkey].name+"' '"+this.oldBWappList[newkey].dir['upstream']+"' upstream ";
if(downstreamBW != "" && downstreamBW != 'enforced')
commands[len++]=cmdPrefix+cmdType+"'"+this.newBWappList[newkey].name+"' '"+downstreamBW+"' downstream ";
else if(this.oldBWappList[newkey] != undefined)
commands[len++]=nocmdPrefix+cmdType+"'"+this.newBWappList[newkey].name+"' '"+this.oldBWappList[newkey].dir['downstream']+"' downstream ";
}
}
var len=commands.length;
if(fordisplay)
var cmdPrefix = "\t no bw-contract ";
else
var cmdPrefix = roleCommand+" no bw-contract ";
var cmdType = "";
var type = "";
var upstreamBW,downstreamBW;
for(var oldkey in this.oldBWappList){
if(this.newBWappList[oldkey] == null){
type = this.oldBWappList[oldkey].type;
if(type == "appcategory")
cmdType = "appcategory ";
else if(type == "web-cc-category")
cmdType = "web-cc-category ";
else if(type == "web-cc-reputation")
cmdType = "web-cc-reputation ";
else
cmdType = "app ";
upstreamBW = this.oldBWappList[oldkey].dir['upstream'];
downstreamBW = this.oldBWappList[oldkey].dir['downstream'];
if(upstreamBW != "" && upstreamBW != undefined && upstreamBW != 'enforced')
commands[len++]=cmdPrefix+cmdType+"'"+this.oldBWappList[oldkey].name+"' '"+upstreamBW+"' upstream ";
if(downstreamBW != "" && downstreamBW != undefined && downstreamBW != 'enforced')
commands[len++]=cmdPrefix+cmdType+"'"+this.oldBWappList[oldkey].name+"' '"+downstreamBW+"' downstream ";
}
}
var dnpu=document.getElementsByName('dnpermode')[0];
var uppu=document.getElementsByName('uppermode')[0];
if (dnpu && uppu) {
var peruser = new Array(uppu.value, dnpu.value);
if(name!=null || peruser!=this.OldBwContractMode.toString()) {
var len=commands.length;
var cmdprefix = "";
if(fordisplay)
cmfprefix="\t";
else
cmdprefix=roleCommand+" ";
if (name==null) {
name = new Array();
for (var i=0; i<this.OldBwContract.length; i++) {
var index=this.OldBwContract[i].lastIndexOf('(');
name[i]=JsspCore.trim(this.OldBwContract[i].substring(0,index));
}
}
if (name[0]==null) {
var oname=WebUtil.sgmlEntityEncode(this.OldBwContract[0]);
var index=oname.lastIndexOf('(');
oname=JsspCore.trim(oname.substring(0,index));
if (oname)
commands[len]=cmdprefix+"no bw-contract \""+oname+"\" upstream";
} else {
commands[len]=cmdprefix+"bw-contract \""+name[0]+"\"";
if(uppu.value!="per-role") commands[len]+=" "+uppu.value;
commands[len]+=" upstream";
}
len=commands.length;
var cmdprefix = "";
if(fordisplay)
cmfprefix="\t";
else
cmdprefix=roleCommand+" ";
if (name[1]==null) {
var oname=WebUtil.sgmlEntityEncode(this.OldBwContract[1]);
var index=oname.lastIndexOf('(');
oname=JsspCore.trim(oname.substring(0,index));
if (oname)
commands[len]=cmdprefix+"no bw-contract \""+oname+"\" downstream";
} else {
commands[len]=cmdprefix+"bw-contract \""+name[1]+"\"";
if(dnpu.value!="per-role") commands[len]+=" "+dnpu.value;
commands[len]+=" downstream";
}
}
else if((this.OldBwContract.toString()!=this.BwContract.toString()))
{
for (var i=0; i<this.OldBwContract.length; i++) {
var len=commands.length;
if(fordisplay)
commands[len]="\t";
else
commands[len]=roleCommand+" ";
var oname=WebUtil.sgmlEntityEncode(this.OldBwContract[i]);
if(!fordisplay)
oname=WebUtil.sgmlEntityEncodeII(oname);
commands[len]+="no bandwidth-contract \""+oname+"\"";
}
}
}
if(this.Reauth!=this.oldReauth || (this.ReauthInterval!=this.oldReauthInterval && this.oldReauthInterval != "")) {
var len=commands.length;
if(fordisplay)
commands[len]="\t";
else
commands[len]=roleCommand+" ";
if(this.ReauthInterval == "minutes")
commands[len]+="reauthentication-interval "+this.Reauth;
else
commands[len]+="reauthentication-interval "+this.Reauth+" seconds";
}
var bDisplay=fordisplay;
if(this.dialer!=this.olddialer)
{
if(this.dialer=='') {
if(bDisplay)
commands[commands.length]="&nbsp;no dialer \""+this.olddialer+"\"";
else
commands[commands.length]=roleCommand+" no dialer \""+this.olddialer+"\"";
}
else {
if(bDisplay)
commands[commands.length]="&nbsp;dialer \""+this.dialer+"\"";
else
commands[commands.length]=roleCommand+" dialer \""+this.dialer+"\"";
}
}
if(this.oldl2tppool!=this.l2tppool)
{
if(this.l2tppool=='') {
if(bDisplay)
commands[commands.length]="&nbsp;no pool l2tp \""+this.oldl2tppool+"\"";
else
commands[commands.length]=roleCommand+" no pool l2tp \""+this.oldl2tppool+"\"";
}
else {
if(bDisplay)
commands[commands.length]="&nbsp;pool l2tp \""+this.l2tppool+"\"";
else
commands[commands.length]=roleCommand+" pool l2tp \""+this.l2tppool+"\"";
}
}
if(this.oldpptppool!=this.pptppool)
{
if(this.pptppool=='') {
if(bDisplay)
commands[commands.length]="&nbsp;no pool pptp \""+this.oldpptppool+"\"";
else
commands[commands.length]=roleCommand+" no pool pptp \""+this.oldpptppool+"\"";
}
else {
if(bDisplay)
commands[commands.length]="&nbsp;pool pptp \""+this.pptppool+"\"";
else
commands[commands.length]=roleCommand+" pool pptp \""+this.pptppool+"\"";
}
}
if(this.vlanId!=this.oldvlanId) {
if(this.vlanId==0)
{
var len=commands.length;
if(fordisplay)
commands[len]="\t";
else
commands[len]=roleCommand+" ";
commands[len]+="no vlan "+this.oldvlanId;
}
else {
var len=commands.length;
if(fordisplay)
commands[len]="\t";
else
commands[len]=roleCommand+" ";
commands[len]+="vlan "+this.vlanId+"";
}
}
if(this.oldcp_profile!=this.cp_profile)
{
if(this.cp_profile=='') {
if(bDisplay)
commands[commands.length]="&nbsp;no captive-portal \""+this.oldcp_profile+"\"";
else
commands[commands.length]=roleCommand+" no captive-portal \""+this.oldcp_profile+"\"";
}
else {
if(bDisplay)
commands[commands.length]="&nbsp;captive-portal \""+this.cp_profile+"\"";
else
commands[commands.length]=roleCommand+" captive-portal \""+this.cp_profile+"\"";
}
}
if(this.oldvia_profile!=this.via_profile) {
if(this.via_profile=='') {
if(bDisplay)
commands[commands.length]="&nbsp;no via \""+this.oldvia_profile+"\"";
else
commands[commands.length]=roleCommand+" no via \""+this.oldvia_profile+"\"";
}
else {
if(bDisplay)
commands[commands.length]="&nbsp;via \""+this.via_profile+"\"";
else
commands[commands.length]=roleCommand+" via \""+this.via_profile+"\"";
}
}
if(this.oldwispr_profile!=this.wispr_profile)
{
if(this.wispr_profile=='') {
if(bDisplay)
commands[commands.length]="&nbsp;no wispr \""+this.oldwispr_profile+"\"";
else
commands[commands.length]=roleCommand+" no wispr \""+this.oldwispr_profile+"\"";
}
else {
if(bDisplay)
commands[commands.length]="&nbsp;wispr \""+this.wispr_profile+"\"";
else
commands[commands.length]=roleCommand+" wispr \""+this.wispr_profile+"\"";
}
}
var isDpiEnabled = document.getElementsByName("dpi")[0].checked;
this.dpi = (isDpiEnabled)?"checked":"unchecked";
this.oldDpi = (this.oldDpi == "")?"unchecked":this.oldDpi;
if(this.oldDpi != this.dpi){
if(isDpiEnabled == true){
if(bDisplay)
commands[commands.length]="&nbsp;no dpi disable";
else
commands[commands.length]=roleCommand+" no dpi disable";
}
else{
if(bDisplay)
commands[commands.length]="&nbsp;dpi disable";
else
commands[commands.length]=roleCommand+" dpi disable";
}
}
var isIPClassEnabled = document.getElementsByName("ipClass")[0].checked;
this.ipClass = (isIPClassEnabled) ? "checked" : "unchecked";
this.oldIPClass = (this.oldIPClass == "") ? "unchecked" : this.oldIPClass;
if (this.oldIPClass != this.ipClass) {
if (isIPClassEnabled == true) {
if (bDisplay)
commands[commands.length] = "&nbsp;no ip-classification disable";
else
commands[commands.length] = roleCommand + " no ip-classification disable";
} else {
if (bDisplay)
commands[commands.length] = "&nbsp;ip-classification disable";
else
commands[commands.length] = roleCommand + " ip-classification disable";
}
}
var isWccEnabled = document.getElementsByName("wcc")[0].checked;
this.wcc = (isWccEnabled)?"checked":"unchecked";
this.oldWcc = (this.oldWcc == "")?"unchecked":this.oldWcc;
if(this.oldWcc != this.wcc){
if(isWccEnabled == true){
if(bDisplay)
commands[commands.length]="&nbsp;no web-cc disable";
else
commands[commands.length]=roleCommand+" no web-cc disable";
} else{
if(bDisplay)
commands[commands.length]="&nbsp;web-cc disable";
else
commands[commands.length]=roleCommand+" web-cc disable";
}
}
var youtubeEduEleChk = document.getElementById("appRFYouTubeChk").checked;
if (youtubeEduEleChk) {
var youtubeEduEle = document.getElementById("appRFYouTubeTxt");
var youtubeEduEleVla = JsspCore.trim(youtubeEduEle.value);
if ((youtubeEduEleVla === null && this.oldYoutubeEduChk == "") || (this.oldYoutubeEdu && youtubeEduEleVla === null)) {
if(bDisplay)
commands[commands.length]="&nbsp;dpi youtubeedu";
else
commands[commands.length]=roleCommand+" dpi youtubeedu";
} else if (youtubeEduEleVla && youtubeEduEleVla != this.oldYoutubeEdu) {
if(bDisplay)
commands[commands.length]="&nbsp;dpi youtubeedu  \""+youtubeEduEleVla+"\"";
else
commands[commands.length]=roleCommand+" dpi youtubeedu \""+youtubeEduEleVla+"\"";;
}
} else if(this.oldYoutubeEduChk == "checked") {
if(bDisplay)
commands[commands.length]="&nbsp;no dpi youtubeedu";
else
commands[commands.length]=roleCommand+" no dpi youtubeedu";
}
if(this.oldtraconpr_profile!=this.traconpr_profile)
{
if(this.traconpr_profile=='') {
if(bDisplay)
commands[commands.length]="&nbsp;no traffic-control-profile  \""+this.oldtraconpr_profile+"\"";
else
commands[commands.length]=roleCommand+" no traffic-control-profile  \""+this.oldtraconpr_profile+"\"";
}
else {
if(bDisplay)
commands[commands.length]="&nbsp;traffic-control-profile  \""+this.traconpr_profile+"\"";
else
commands[commands.length]=roleCommand+" traffic-control-profile  \""+this.traconpr_profile+"\"";
}
}
if(this.oldntlm_profile!=this.ntlm_profile)
{
if(this.ntlm_profile=='') {
if(bDisplay)
commands[commands.length]="&nbsp;no stateful-ntlm \""+this.oldntlm_profile+"\"";
else
commands[commands.length]=roleCommand+" no stateful-ntlm \""+this.oldntlm_profile+"\"";
}
else {
if(bDisplay)
commands[commands.length]="&nbsp;stateful-ntlm \""+this.ntlm_profile+"\"";
else
commands[commands.length]=roleCommand+" stateful-ntlm \""+this.ntlm_profile+"\"";
}
}
if(this.oldkrb_profile!=this.krb_profile)
{
if(this.krb_profile=='') {
if(bDisplay)
commands[commands.length]="&nbsp;no stateful-kerberos \""+this.oldkrb_profile+"\"";
else
commands[commands.length]=roleCommand+" no stateful-kerberos \""+this.oldkrb_profile+"\"";
}
else {
if(bDisplay)
commands[commands.length]="&nbsp;stateful-kerberos \""+this.krb_profile+"\"";
else
commands[commands.length]=roleCommand+" stateful-kerberos \""+this.krb_profile+"\"";
}
}
if(this.MaxSession!=this.oldMaxSession) {
var len=commands.length;
if(fordisplay)
commands[len]="\t";
else
commands[len]=roleCommand+" ";
commands[len]+="max-sessions "+this.MaxSession;
}
var cpChk = document.getElementsByName("cpChkBox")[0].checked;
this.cpChk = (cpChk)?"checked":"unchecked";
this.oldcpChk = (this.oldcpChk == "")?"unchecked":this.oldcpChk;
if(this.oldcpChk != this.cpChk){
if(cpChk == false){
if(bDisplay)
commands[commands.length]="&nbsp;no captive-portal check-for-accounting";
else
commands[commands.length]=roleCommand+" no captive-portal check-for-accounting";
}
else{
if(bDisplay)
commands[commands.length]="&nbsp; captive-portal check-for-accounting";
else
commands[commands.length]=roleCommand+" captive-portal check-for-accounting";
}
}
if(this.idpprofile!=this.oldidpprofile) {
var len=commands.length;
if(fordisplay)
commands[len]="\t";
else
commands[len]=roleCommand+" ";
if(this.idpprofile=="")
commands[len]+="no sso \""+this.oldidpprofile+"\"";
else
commands[len]+="sso \""+this.idpprofile+"\"";
}
if(fordisplay)
commands[commands.length]="!";
return commands;
}
this.getDataFromTable = function(tableId){
var tempArr = new Array();
var name,upstreamvalue,downstreamvalue;
var table = document.getElementById(tableId);
var rowcount = table.rows.length-1;
for(var i=1;i<rowcount;i++){
if(table.rows[i].childNodes[0].firstChild != null){
name = table.rows[i].childNodes[0].firstChild.nodeValue;
tempArr[name] = new Object();
tempArr[name].name = name;
tempArr[name].type = table.rows[i].childNodes[1].firstChild.nodeValue;
if(tableId == "appBWList")
{
tempArr[name].dir = new Array();
upstreamvalue = (table.rows[i].childNodes[2].firstChild != null)?table.rows[i].childNodes[2].firstChild.nodeValue:"";
downstreamvalue = (table.rows[i].childNodes[3].firstChild)?table.rows[i].childNodes[3].firstChild.nodeValue:"";
tempArr[name].dir['upstream'] = upstreamvalue;
tempArr[name].dir['downstream'] = downstreamvalue;
}
}
}
return tempArr;
}
this.arrangeCmdByPos = function(commands){
var policyPosition,sortStart,polSortNeeded = false,roleSortNeeded = false,index = 0;
var tempArr = new Array();
var otherCmdArr =  new Array();
var exp1 = new RegExp(/position (.*) queue/);
for(var i=0;i<commands.length;i++){
if(commands[i].match(new RegExp(/user-role (.*)/))){
roleSortNeeded = true;
break;
}
else if(commands[i].match(exp1)){
policyPosition = RegExp.$1;
tempArr[policyPosition] = commands[i];
commands[i] = "";
if(polSortNeeded == false){
sortStart = i;
polSortNeeded = true;
}
}
else{
if(polSortNeeded ==  true)
{
commands = this.sortPolicyCommands(polSortNeeded,sortStart,tempArr,commands);
polSortNeeded = false;
tempArr = [];
}
}
}
if(polSortNeeded)
commands = this.sortPolicyCommands(polSortNeeded,sortStart,tempArr,commands);
if(roleSortNeeded)
commands = this.sortRoleCmds(i+1,commands);
return commands;
}
this.sortRoleCmds = function(roleStartPos,commands){
var noCmdArr = new Array();
var tempArr = new Array();
var noIndex =0;
for(var i=roleStartPos;i<commands.length;i++){
if(commands[i].match(new RegExp(/no access-list (.*)/))){
noCmdArr[noIndex++] = commands[i];
}
else if(commands[i].match(new RegExp(/position (.*)/)))
{
tempArr[RegExp.$1] = commands[i];
}
}
i = roleStartPos;
for(j = 0;j<noIndex;j++){
commands[i++] = noCmdArr[j];
}
for(k = 0;k<tempArr.length;k++){
if(tempArr[k])
commands[i++] = tempArr[k];
}
return commands;
}
this.sortPolicyCommands = function(polSortNeeded,sortStart,tempArr,commands){
if(polSortNeeded ==  true){
for(i = 0;i< tempArr.length;i++){
if(tempArr[i])
commands[sortStart++] = tempArr[i];
}
}
return commands;
}
this.onAddEditRole = function (type, okapplyflag)
{
if(this.currentRoleName==null) {
for(n=0;n<this.roleInfo.length;n++) {
if(this.roleInfo[n].name==this.savedRoleName) {
alert("A role with this name already exists");
return;
}
}
}
this.checkReauth(type);
this.checkReauthInterval(type);
this.checkVlan(type);
if (WebUtil.isLicenseKeyInstalled(WebUtil.WLAN_SGW)){
BwContract.checkBandwidth("up");
BwContract.checkBandwidth("dn");
}
if (WebUtil.isLicenseKeyInstalled(WebUtil.VPN))
this.checkDialer(type);
if (WebUtil.isLicenseKeyInstalled(WebUtil.VPN))
this.checkL2tp(type);
if (WebUtil.isLicenseKeyInstalled(WebUtil.VPN))
this.checkPptp(type);
this.checkCP(type);
if (WebUtil.isLicenseKeyInstalled(WebUtil.WLAN_SECURITY_VPN))
this.checkVIA(type);
this.checkMaxSession(type);
this.checkidpprofile(type);
this.checkNTLM(type);
this.checkKRB(type);
this.checkWISPr(type);
this.checkTraConPr(type);
var commands = this.getAddEditRoleCommands(false);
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
alert ("Error adding/editing role:" + WebUtil.isError (dataNode)+"::"+commands[n]);
if(this.currentRoleName != null){
this.getRoleInformation(this.currentRoleName)
this.editRole()
initPTbl();
}
return;
}
}
for(a=0;a<PolicyConfig.sessionAcls.length;a++)
{
if(PolicyConfig.sessionAcls[a]==null) continue;
if(PolicyConfig.sessionAcls[a].newAcl)
{
PolicyConfig.sessionAcls[a].newAcl = false;
}
}
if (this.currentRoleName == null || this.currentRoleName == "")
location='/screens/switch/config_sec_roles.html?mode='+type;
else
this.AddEditRole(type, this.currentRoleName);
}
this.cancelEdit = function(index)
{
var vm = document.getElementById ("Role_"+index);
vm.firstChild.innerHTML = '';
vm.style.display = 'none';
}
this.checkL2tp = function(roleName){
var vm=document.getElementsByName('l2tplist')[0];
if(vm.value!=null){
if(vm.value=='')
this.l2tppool='';
else
this.l2tppool=vm.value;
return;
}
return;
}
this.checkPptp = function(roleName){
var vm=document.getElementsByName('pptplist')[0];
if(vm.value!=null){
if(vm.value=='')
this.pptppool='';
else
this.pptppool=vm.value;
return;
}
return;
}
this.checkDialer = function(roleName){
var vm=document.getElementsByName('vpndlist')[0];
if(vm.value!=null){
if(vm.value=='')
this.dialer='';
else
this.dialer=vm.value;
return;
}
return;
}
this.checkCP = function(roleName){
var vm=document.getElementsByName('cplist')[0];
if(vm.value!=null){
if(vm.value=='')
this.cp_profile='';
else
this.cp_profile=vm.value;
return;
}
return;
}
this.checkVIA = function(roleName){
var vm=document.getElementsByName('vialist')[0];
if(vm.value!=null) {
if(vm.value=='')
this.via_profile='';
else
this.via_profile=vm.value;
return;
}
return;
}
this.checkWISPr = function(roleName) {
var vm=document.getElementsByName('wisprlist')[0];
if(vm.value!=null) {
if(vm.value=='')
this.wispr_profile='';
else
this.wispr_profile=vm.value;
return;
}
return;
}
this.checkTraConPr = function(roleName) {
var vm=document.getElementsByName('traconprlist')[0];
if(vm.value!=null) {
if(vm.value=='')
this.traconpr_profile='';
else
this.traconpr_profile=vm.value;
return;
}
return;
}
this.checkNTLM = function(roleName) {
var vm=document.getElementsByName('ntlmlist')[0];
if(vm.value!=null) {
if(vm.value=='')
this.ntlm_profile='';
else
this.ntlm_profile=vm.value;
return;
}
return;
}
this.checkKRB = function(roleName) {
var vm=document.getElementsByName('krblist')[0];
if(vm.value!=null) {
if(vm.value=='')
this.krb_profile='';
else
this.krb_profile=vm.value;
return;
}
return;
}
}
RoleConfig = new RoleConfig ();
function BwContract() {
this.roleName='';
this.bwContractList=new Array();
this.init=false;
this.populate= function (vm,selectElt)
{
var tableHTML="";
tableHTML+="<div class='containerheader'><h3>New Bandwidth Contract</h3></div>";
tableHTML+="<table class='datatable'> <tbody> ";
tableHTML+="<tr><td><input type='hidden' name='"+vm.id+"bwdir' value=''/></td></tr>";
tableHTML+="<tr> <td class='labelcell'>Name</td>";
tableHTML+="<td><input name='"+vm.id+"contractname' maxlength=128 type='text' /></td></tr><tr>";
tableHTML+="<td class='labelcell'>Bandwidth</td>";
tableHTML+="<td><input name='"+vm.id+"bw' type='text' length='6'/> <select name='"+vm.id+"units'>";
tableHTML+="<option value='kbps'>kbps</option><option value='mbps'>mbps</option>";
tableHTML+="</select></td></tr></tbody></table><div class='formoptions'>";
tableHTML+="<input onclick='BwContract.OnAddNewContract(\""+vm.id+"\",\""+selectElt.name+"\")' value='Done' class='button' type='button' />";
tableHTML+=" <input onclick='BwContract.setNewContractDisplay(\""+vm.id+"\", \"none\",\""+selectElt.name+"\")' value='Cancel' class='button' type='button' /> </div> ";
vm.innerHTML=tableHTML;
}
this.OnSelectBWContract = function(selectEltName,divEltId,direction){
var selectElt = document.getElementsByName(selectEltName)[0];
var divElt = document.getElementById(divEltId);
if(selectElt.value == 'New Contract'){
this.populate(divElt,selectElt);
divElt.style.display='block';
var vm=document.getElementsByName(divEltId+'bwdir')[0];
vm.value=direction;
}
else{
divElt.style.display='none';
}
}
this.onSelect = function(direction) {
var vm=document.getElementsByName(direction+'bwlist')[0];
var dir = "";
if(vm.value=='New Contract') {
if (vm.name=="upbwlist") {
elt=document.getElementById('newcontractup');
dir = "newcontractup"+"bwdir";
} else {
elt=document.getElementById('newcontractdn');
dir = "newcontractdn"+"bwdir";
}
this.populate(elt,vm);
elt.style.display='block';
var vm=document.getElementsByName(dir)[0]
vm.value=direction;
} else {
if (vm.name=="upbwlist") {
elt=document.getElementById('newcontractup');
} else {
elt=document.getElementById('newcontractdn');
}
elt.style.display='none';
}
}
this.setNewContractDisplay = function(eltname, val,selectName,bw)
{
elt=document.getElementById(eltname);
elt.innerHTML="";
elt.style.display=val;
if (eltname=="newcontractup") {
var vm=document.getElementsByName('upbwlist')[0];
for(var vn=0;vn<vm.options.length;vn++){
if(vm.options[vn].value == RoleConfig.BwContract[0])
vm.options[vn].selected = true;
}
} else if(eltname=="newcontractdn"){
var vm=document.getElementsByName('dnbwlist')[0];
for(var vn=0;vn<vm.options.length;vn++){
if(vm.options[vn].value == RoleConfig.BwContract[1])
vm.options[vn].selected = true;
}
}
else{
var vm=document.getElementsByName(selectName)[0];
vm.value = bw;
}
}
this.formatContract = function (contract) {
var nct = new Array();
if (WebUtil.isLicenseKeyInstalled(WebUtil.WLAN_SGW)) {
this.populateBwContracts();
for (var i=0; i<contract.length; i++) {
if (contract[i]==null) continue;
var index=contract[i].lastIndexOf('(');
var ctname=JsspCore.trim(contract[i].substring(0,index));
nct[i]=this.bwContractList[ctname];
if (nct[i]==null) nct[i]=contract[i];
}
}
return nct;
}
this.fillBandwidthList = function(elem)
{
this.populateBwContracts();
for (var i=0; i<elem.length; i++) {
this.buildBandWidthOptions(elem[i]);
}
}
this.populateBwContracts = function () {
if (this.init) return;
var xDoc =
WebUtil.execXml (WebUtil.execCommandContextXml + "? show aaa bandwidth-contracts");
dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode))
{
alert ("Error getting bandwidth contract information:"+WebUtil.isError(dataNode));
return;
}
var tableNode=dataNode.childNodes[0];
for(n=1;n<tableNode.childNodes.length;n++) {
var row=tableNode.childNodes[n];
if (row != null) {
var val=row.childNodes[2].firstChild.nodeValue/1000;
var ctname = WebUtil.trimString(row.childNodes[0].firstChild.nodeValue);
optval = ctname+" ("+val+"kbps)";
this.bwContractList[ctname]=optval;
}
}
this.init=true;
}
this.buildBandWidthOptions = function (elem,currentElem,bw) {
var vm=document.getElementsByName(elem)[0];
var oldValue = vm.value
vm.options.length=0;
vm.options[vm.options.length]=new Option('','',true);
vm.options[vm.options.length]=new Option('Add New...','New Contract');
vm.options[vm.options.length]=new Option('Not Enforced','Not Enforced');
for (key in this.bwContractList) {
vm.options[vm.options.length]= new Option(this.bwContractList[key], this.bwContractList[key]);
}
if(elem == "upbwlist" || elem == "dnbwlist"){
for (var i=0; i<RoleConfig.BwContract.length; i++) {
if (RoleConfig.BwContract[i]!=null && RoleConfig.BwContract[i]!="Not Enforced") {
if (i!=1 || RoleConfig.BwContract[1] != RoleConfig.BwContract[0]) {
var found = false;
for (key in this.bwContractList) {
if (RoleConfig.BwContract[i]==this.bwContractList[key]) {
found = true;
break;
}
}
if (!found)
vm.options[vm.options.length]= new Option(RoleConfig.BwContract[i], RoleConfig.BwContract[i]);
}
}
}
if(elem == "upbwlist"){
for(var vn=0;vn<vm.options.length;vn++){
if(vm.options[vn].value == RoleConfig.BwContract[0])
vm.options[vn].selected = true;
}
}
if(elem == "dnbwlist"){
for(var vn=0;vn<vm.options.length;vn++){
if(vm.options[vn].value == RoleConfig.BwContract[1])
vm.options[vn].selected = true;
}
}
}
else{
for (var i=0; i<RoleConfig.BwContract.length; i++) {
if (RoleConfig.BwContract[i]!=null && RoleConfig.BwContract[i]!="Not Enforced") {
if (i!=1 || RoleConfig.BwContract[1] != RoleConfig.BwContract[0]) {
var found = false;
for (key in this.bwContractList) {
if (RoleConfig.BwContract[i]==this.bwContractList[key]) {
found = true;
break;
}
}
if (!found)
vm.options[vm.options.length]= new Option(RoleConfig.BwContract[i], RoleConfig.BwContract[i]);
}
}
}
}
if(elem == "upbwlist"){
for(var vn=0;vn<vm.options.length;vn++){
if(vm.options[vn].value == RoleConfig.BwContract[0])
vm.options[vn].selected = true;
}
}
else if(elem == "dnbwlist"){
for(var vn=0;vn<vm.options.length;vn++){
if(vm.options[vn].value == RoleConfig.BwContract[1])
vm.options[vn].selected = true;
}
}
else if(currentElem != undefined && bw != undefined && elem == currentElem){
vm.value = bw;
}
else if(currentElem != undefined){
vm.value = oldValue;
}
WebUtil.sortOptions(vm);
}
this.checkBandwidth = function(direction){
var vm=document.getElementsByName(direction+'bwlist')[0];
if(vm.value!=null){
if (direction=="up") {
RoleConfig.BwContract[0]=vm.value;
} else {
RoleConfig.BwContract[1]=vm.value;
}
return;
}
return;
}
this.OnAddNewContract= function(elt,selectName)
{
var vm=document.getElementsByName(elt+'bw')[0];
var bw = parseInt(vm.value);
var vm1=document.getElementsByName(elt+'units')[0];
var units = (vm1.value=="kbps")?1:1000;
if(bw.toString()!=vm.value || (bw*units)<256 || (bw*units)>2000000)
{
alert("Please enter a valid bandwidth value between 256 kbps and 2000 mbps");
vm.select();
return;
}
var vm=document.getElementsByName(elt+'bwdir')[0];
var direction = vm.value;
var vm=document.getElementsByName(elt+'contractname')[0];
var bwcontract = "";
var contractname = vm.value;
bwcontract=vm.value+" (";
var vm=document.getElementsByName(elt+'bw')[0];
bwcontract+=vm.value;
bwcontract+=vm1.value+")";
this.setNewContractDisplay(elt, 'none',selectName,bwcontract);
var odir = null;
if (direction=="up" && selectName == 'upbwlist') {
RoleConfig.BwContract[0]=bwcontract;
if (RoleConfig.BwContract[1]!=null && RoleConfig.BwContract[1].match(new RegExp("^"+contractname+" \(.*\)$")))
{
RoleConfig.BwContract[1]=bwcontract;
odir="dn";
}
} else if(selectName == 'dnbwlist'){
if(selectName == 'dnbwlist')
RoleConfig.BwContract[1]=bwcontract;
if (RoleConfig.BwContract[0]!=null && RoleConfig.BwContract[0].match(new RegExp("^"+contractname+" \(.*\)$")))
{
RoleConfig.BwContract[0]=bwcontract;
odir="up";
}
}
else if(selectName == 'Appupbwlist'){
RoleConfig.BwContract[RoleConfig.BwContract.length] = bwcontract;
RoleConfig.BwContract[RoleConfig.BwContract.length] = document.getElementsByName('Appdnbwlist')[0].value;
}
else if(selectName == 'Appdnbwlist'){
RoleConfig.BwContract[RoleConfig.BwContract.length] = document.getElementsByName('Appupbwlist')[0].value;
RoleConfig.BwContract[RoleConfig.BwContract.length] = bwcontract;
}
if(selectName == "undefined"){
var vm=document.getElementsByName('upbwlist')[0];
var vm1=document.getElementsByName('dnbwlist')[0];
}
else{
var vm=document.getElementsByName(selectName)[0];
var vm1=document.getElementsByName(selectName)[0];
}
if(vm!=null || vm1!=null)
{
this.buildBandWidthOptions('upbwlist',selectName,bwcontract);
this.buildBandWidthOptions('dnbwlist',selectName,bwcontract);
this.buildBandWidthOptions('Appupbwlist',selectName,bwcontract);
this.buildBandWidthOptions('Appdnbwlist',selectName,bwcontract);
}
return;
}
}
BwContract = new BwContract();
if (typeof (Reference) != "undefined") {
roleReference = new Reference("roleReference", "show references user-role", "spanel3");
roleReference.ppanel=new Array("sectioncontent");
}
