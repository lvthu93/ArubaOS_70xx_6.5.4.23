
function SSI_Config()
{
this.mode = "SLB";
this.tablist = new Array();
this.tablist["SLB"]=new Array("General","/screens/switch/config_ssi.html?mode=SLB", "");
this.tablist["pgroup"]=new Array("Syslog Parser Domains","/screens/switch/config_ssi.html?mode=pgroup", "");
this.tablist["rules"]=new Array("Syslog Parser Rules","/screens/switch/config_ssi.html?mode=rules", "");
this.tablist["ruletest"]=new Array("Syslog Parser Test","/screens/switch/config_ssi.html?mode=ruletest", "");
this.ssi_pgroupstbl=null;
this.ssi_rulestbl=null;
this.pgrp=null;
this.prule=null;
this.tbl = null;
var oldID = "";
this.isRulesChanged = false;
this.rcommands = new Array();
this.getHeaderHTML = function(channel)
{
var choiceL = (channel == 'L') ? "class='active'" : '';
var choiceP = (channel == 'P') ? "class='active'" : '';
var choiceI = (channel == 'I') ? "class='active'" : '';
var choiceT = (channel == 'T') ? "class='active'" : '';
var choiceD = (channel == 'D') ? "class='active'" : '';
var choiceS = (channel == 'S') ? "class='active'" : '';
var choiceE = (channel == 'E') ? "class='active'" : '';
var choiceDi = (channel == 'VPN Dialers') ? "class='active'" : '';
var tableHTML = "<UL id=tablist>";
tableHTML += "<LI id=nav-1><A " + choiceL +
" href=\"javascript:void(SSI_Config.getSSI_ConfigHTML(null,null))\">External Servers</A>";
tableHTML += "</LI></UL>";
return tableHTML;
}
this.old_ssi_object = null;
this.ssi_object = null;
this.getSSI_ConfigData = function()
{
this.old_ssi_object = new Object();
this.old_ssi_object.ssi_groups = new Array();
var xDoc = WebUtil.execXml(WebUtil.execCommandContextXml +
"?show esi groups");
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult(xDoc);
if (WebUtil.isError(dataNode))
{
alert("Error getting ESI group configuration:" + WebUtil.isError
(dataNode));
WebUtil.stopWait();
return ;
}
var tableNode = dataNode.childNodes[0];
for (k = 1; k < tableNode.childNodes.length; k++)
{
var groupname = tableNode.childNodes[k].childNodes[0].firstChild.nodeValue;
var pinger = tableNode.childNodes[k].childNodes[2].firstChild.nodeValue;
var scount = tableNode.childNodes[k].childNodes[4].firstChild.nodeValue;
var len = this.old_ssi_object.ssi_groups.length;
this.old_ssi_object.ssi_groups[len] = new Object();
this.old_ssi_object.ssi_groups[len].name = JsspCore.trim(groupname);
if (pinger != "-")
{
this.old_ssi_object.ssi_groups[len].pinger = JsspCore.trim(pinger);
}
else
{
this.old_ssi_object.ssi_groups[len].pinger = "";
}
this.old_ssi_object.ssi_groups[len].scount = scount;
}
var xDoc = WebUtil.execXml(WebUtil.execCommandContextXml +
"?show esi servers");
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult(xDoc);
if (WebUtil.isError(dataNode))
{
alert("Error getting ESI servers" + WebUtil.isError(dataNode));
WebUtil.stopWait();
return ;
}
this.old_ssi_object.ssi_servers = new Array();
var tableNode = dataNode.childNodes[0];
for (k = 1; k < tableNode.childNodes.length; k++)
{
var servname = tableNode.childNodes[k].childNodes[0].firstChild.nodeValue;
var tip = tableNode.childNodes[k].childNodes[1].firstChild.nodeValue;
var uip = tableNode.childNodes[k].childNodes[2].firstChild.nodeValue;
var tsp = tableNode.childNodes[k].childNodes[3].firstChild.nodeValue;
var usp = tableNode.childNodes[k].childNodes[4].firstChild.nodeValue;
var grp = tableNode.childNodes[k].childNodes[5].firstChild.nodeValue;
var mod = tableNode.childNodes[k].childNodes[6].firstChild.nodeValue;
var dpt = tableNode.childNodes[k].childNodes[7].firstChild.nodeValue;
var flg = tableNode.childNodes[k].childNodes[9].firstChild.nodeValue;
var uhc = false;
var thc = false;
if (flg.match("HT")) {
thc = true;
}
if (flg.match("HU")) {
uhc = true;
}
var len = this.old_ssi_object.ssi_servers.length;
this.old_ssi_object.ssi_servers[len] = new Object();
this.old_ssi_object.ssi_servers[len].servname = JsspCore.trim
(servname);
if (tip == "-")
{
this.old_ssi_object.ssi_servers[len].tip = "";
}
else
{
this.old_ssi_object.ssi_servers[len].tip = JsspCore.trim (tip);
}
if (uip == "-")
{
this.old_ssi_object.ssi_servers[len].uip = "";
}
else
{
this.old_ssi_object.ssi_servers[len].uip = JsspCore.trim (uip);
}
if (tsp == "-/-" || tsp == "-/-/-")
{
this.old_ssi_object.ssi_servers[len].tsp = "";
}
else
{
this.old_ssi_object.ssi_servers[len].tsp = JsspCore.trim (tsp);
}
if (usp == "-/-" || usp == "-/-/-")
{
this.old_ssi_object.ssi_servers[len].usp = "";
}
else
{
this.old_ssi_object.ssi_servers[len].usp = JsspCore.trim (usp);
}
if (grp == "-")
{
this.old_ssi_object.ssi_servers[len].grp = "";
}
else
{
this.old_ssi_object.ssi_servers[len].grp = JsspCore.trim (grp);
}
this.old_ssi_object.ssi_servers[len].mod = JsspCore.trim (mod);
if (dpt == "0")
{
this.old_ssi_object.ssi_servers[len].dpt = "";
}
else
{
this.old_ssi_object.ssi_servers[len].dpt = JsspCore.trim (dpt);
}
this.old_ssi_object.ssi_servers[len].thc = thc;
this.old_ssi_object.ssi_servers[len].uhc = uhc;
}
var xDoc = WebUtil.execXml(WebUtil.execCommandContextXml +
"?show esi ping");
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult(xDoc);
if (WebUtil.isError(dataNode))
{
alert("Error getting ESI health-check information");
return ;
}
this.old_ssi_object.ssi_ping = new Array();
var tableNode = dataNode.childNodes[0];
for (k = 1; k < tableNode.childNodes.length; k++)
{
var pingname = tableNode.childNodes[k].childNodes[0].firstChild.nodeValue;
var freq = tableNode.childNodes[k].childNodes[1].firstChild.nodeValue;
var tmo = tableNode.childNodes[k].childNodes[2].firstChild.nodeValue;
var retry = tableNode.childNodes[k].childNodes[3].firstChild.nodeValue;
var ngrp = tableNode.childNodes[k].childNodes[5].firstChild.nodeValue;
var len = this.old_ssi_object.ssi_ping.length;
this.old_ssi_object.ssi_ping[len] = new Object();
this.old_ssi_object.ssi_ping[len].pingname = JsspCore.trim (pingname);
this.old_ssi_object.ssi_ping[len].freq = JsspCore.trim (freq);
this.old_ssi_object.ssi_ping[len].tmo = JsspCore.trim (tmo);
this.old_ssi_object.ssi_ping[len].retry = JsspCore.trim (retry);
this.old_ssi_object.ssi_ping[len].ngrp = JsspCore.trim (ngrp);
}
this.ssi_object = new Object();
this.ssi_object.ssi_groups = new Array();
for (n = 0; n < this.old_ssi_object.ssi_groups.length; n++)
{
this.ssi_object.ssi_groups[n] = new Object();
this.ssi_object.ssi_groups[n].name =
this.old_ssi_object.ssi_groups[n].name;
this.ssi_object.ssi_groups[n].pinger =
this.old_ssi_object.ssi_groups[n].pinger;
this.ssi_object.ssi_groups[n].scount =
this.old_ssi_object.ssi_groups[n].scount;
}
this.ssi_object.ssi_servers = new Array();
for (n = 0; n < this.old_ssi_object.ssi_servers.length; n++)
{
this.ssi_object.ssi_servers[n] = new Object();
this.ssi_object.ssi_servers[n].servname =
this.old_ssi_object.ssi_servers[n].servname;
this.ssi_object.ssi_servers[n].tip =
this.old_ssi_object.ssi_servers[n].tip;
this.ssi_object.ssi_servers[n].uip =
this.old_ssi_object.ssi_servers[n].uip;
this.ssi_object.ssi_servers[n].tsp =
this.old_ssi_object.ssi_servers[n].tsp;
this.ssi_object.ssi_servers[n].usp =
this.old_ssi_object.ssi_servers[n].usp;
this.ssi_object.ssi_servers[n].grp =
this.old_ssi_object.ssi_servers[n].grp;
this.ssi_object.ssi_servers[n].mod =
this.old_ssi_object.ssi_servers[n].mod;
this.ssi_object.ssi_servers[n].dpt =
this.old_ssi_object.ssi_servers[n].dpt;
this.ssi_object.ssi_servers[n].thc =
this.old_ssi_object.ssi_servers[n].thc;
this.ssi_object.ssi_servers[n].uhc =
this.old_ssi_object.ssi_servers[n].uhc;
}
this.ssi_object.ssi_ping = new Array();
for (n = 0; n < this.old_ssi_object.ssi_ping.length; n++)
{
this.ssi_object.ssi_ping[n] = new Object();
this.ssi_object.ssi_ping[n].pingname =
this.old_ssi_object.ssi_ping[n].pingname;
this.ssi_object.ssi_ping[n].freq =
this.old_ssi_object.ssi_ping[n].freq;
this.ssi_object.ssi_ping[n].tmo =
this.old_ssi_object.ssi_ping[n].tmo;
this.ssi_object.ssi_ping[n].retry =
this.old_ssi_object.ssi_ping[n].retry;
this.ssi_object.ssi_ping[n].ngrp =
this.old_ssi_object.ssi_ping[n].ngrp;
}
}
this.onSSI_GroupDelete = function(name)
{
if (!confirm("Are you sure you want to delete the server group?"))
return ;
for (n = 0; n < this.ssi_object.ssi_servers.length; n++)
{
if (this.ssi_object.ssi_servers[n]!=null &&
this.ssi_object.ssi_servers[n].grp == name) {
alert("Server group \"" + name + "\" cannot be deleted since server exists in that group" );
return;
}
}
for (n = 0; n < this.ssi_object.ssi_groups.length; n++)
{
if (this.ssi_object.ssi_groups[n] == null)
continue;
if (this.ssi_object.ssi_groups[n].name == name)
{
this.ssi_object.ssi_groups[n] = null;
break;
}
}
SSI_Config.getSSI_ConfigHTML(null, false);
}
this.on_ssi_server_delete = function(servname)
{
if (!confirm("Are you sure you want to delete the server?"))
return ;
for (n = 0; n < this.ssi_object.ssi_servers.length; n++)
{
if (this.ssi_object.ssi_servers[n] == null)
continue;
if (this.ssi_object.ssi_servers[n].servname == servname)
{
this.ssi_object.ssi_servers[n] = null;
break;
}
}
SSI_Config.getSSI_ConfigHTML(null, false);
}
this.on_ssi_server_rmfrgrp = function(servname, groupname)
{
alert(servname + " " + groupname);
if (groupname == null
|| groupname == ""
|| groupname == "-"
|| !groupname)
{
alert("Server is not part of a group");
return;
}
if (!confirm("Are you sure you want to remove the server from group " + groupname + "?"))
return ;
for (n = 0; n < this.ssi_object.ssi_servers.length; n++)
{
if (this.ssi_object.ssi_servers[n] == null)
continue;
if (this.ssi_object.ssi_servers[n].servname == servname)
{
this.ssi_object.ssi_servers[n].grp = "";
break;
}
}
SSI_Config.getSSI_ConfigHTML(null, false);
}
this.getSSI_HTML = function(errorstr, refresh)
{
var q = new JsxwQuery();
var mode = q.getValue("mode");
if (mode)
this.mode = mode;
ArciNavList.setActive('External Services');
this.tablist[this.mode][2] = "class=active";
switch (mode) {
case "pgroup":
ArciHelper.setTitle("Advanced Services Parser Group Configuration");
this.showSSI_pgroups(errorstr);
break;
case "rules":
ArciHelper.setTitle("Advanced Services Parser Rule Configuration");
this.showSSI_rules(errorstr);
break;
case "ruletest":
ArciHelper.setTitle("Advanced Services Parser Test");
this.showSSI_ruletest();
break;
default:
ArciHelper.setTitle("Advanced Services External Services Configuration");
this.getSSI_ConfigHTML (errorstr, null);
break;
}
}
this.getTabHeader = function () {
var out = "";
out += "<div id='tabscontainer'>";
out += "<ul id='tablist'>";
for (key in this.tablist) {
out += "<li id='' ><a "+this.tablist[key][2]+" href='"+this.tablist[key][1]+"'>"+this.tablist[key][0]+"</a></li>";
}
out += "</ul>";
out += "</div>";
return out;
}
this.getSSI_pgroups = function () {
var tbl = null;
cmd = "show esi parser domains";
var xDocs = WebUtil.execXml(WebUtil.execCommandContextXml+"?"+cmd);
var dataNode = WebUtil.getResult(xDocs);
if (dataNode != null) {
if (WebUtil.isError (dataNode)) {
alert("Error retrieving esi parser groups");
return;
}
tbl = WebUtil.parseCliTable(xDocs);
}
return tbl;
}
this.getSSI_rules = function (name) {
var tbl = null;
cmd = "show esi parser rules";
if (name) {
cmd += " "+name;
}
var xDocs = WebUtil.execXml(WebUtil.execCommandContextXml+"?"+cmd);
var dataNode = WebUtil.getResult(xDocs);
if (dataNode != null) {
if (WebUtil.isError (dataNode)) {
alert("Error retrieving esi parser groups");
return;
}
tbl = WebUtil.parseCliTable(xDocs);
}
return tbl;
}
this.getSSI_roles = function () {
var tbl = null;
cmd = "show rights";
var xDocs = WebUtil.execXml(WebUtil.execCommandContextXml+"?"+cmd);
var dataNode = WebUtil.getResult(xDocs);
if (dataNode != null) {
if (WebUtil.isError (dataNode)) {
alert("Error retrieving esi parser groups");
return;
}
tbl = WebUtil.parseCliTable(xDocs);
}
return tbl;
}
this.onChangeRuleCtrl = function(vm, val) {
var vm = document.getElementsByName("ruletest_type")[0];
if (vm) {
vm.disabled=(val!=null)?val:true;
}
var vm = document.getElementsByName("ruletest_content")[0];
if (vm) {
vm.disabled=(val!=null)?val:true;
}
var vm = document.getElementsByName("ruletest_btn")[0];
if (vm) {
vm.disabled=(val!=null)?val:true;
}
}
this.displayRuleSetValue = function (stype, sval) {
var out="";
switch (stype) {
case "blacklist":
break;
case "role":
var tbls = this.getSSI_roles();
var tbl=null;
if (tbls && tbls.length>0)
tbl = tbls[0];
var grps = this.xlateGrpList(tbl, "Name");
out += "<select name=rule_setvalue_val>";
for (key in grps) {
out += "<option value=\""+key+"\" ";
if (key==sval)
out += "SELECTED";
out += ">"+key+"</option>";
}
out += "</select>";
break;
}
return out;
}
this.ruleSetChange = function(vm) {
var out="";
area = document.getElementById("rule_setvalue");
out = this.displayRuleSetValue(vm.options[vm.selectedIndex].value);
area.innerHTML = out;
}
this.addEditPRule = function (grp) {
onchangeevtStr = "onChange='SSI_Config.onChangeRuleCtrl(this)' ";
var out = "";
out += "<table width=100% class=datatable cellspacing=0 cellpadding=0>";
out += "<tbody>";
out += "<tr><td class=labelcell>Rule Name</td>";
out += "<td>";
var i=0;
if (grp==null) {
out += "<input type=text maxlength=64 name=rulename value=''>";
} else {
this.prule=grp[i++];
out += "&nbsp;"+this.prule+"</td>";
}
out += "</tr>";
out += "<tr>";
out += "<td class=labelcell>Enable</td>";
out += "<td><input type=checkbox name=rule_enable ";
if (grp && (grp[i++][0].match("y")!=null))
out += "CHECKED";
out += "></td>";
out += "</tr>";
out += "<tr>";
out += "<td class=labelcell>Condition Pattern</td>";
out += "<td><input type=text "+onchangeevtStr+"name=rule_condition maxlength=64 ";
out += "value='";
if (grp)
out += grp[i++][0];
out += "'></td>";
out += "</tr>";
out += "<tr>";
out += "<td class=labelcell>Match</td>";
out += "<td><select name=rule_match "+onchangeevtStr+" >";
var rule_match=(grp)?grp[i++][0]:"";
out += "<option value=ipaddr ";
if (rule_match=="ipaddr")
out += "SELECTED";
out += ">ipaddr</option>";
out += "<option value=mac "
if (rule_match=="mac")
out += "SELECTED";
out += ">mac</option>";
out += "<option value=user ";
if (rule_match=="user")
out += "SELECTED";
out += ">user</option>";
out += "</select>";
out += "</td>";
out += "</tr>";
out += "<tr>";
out += "<td class=labelcell>Match Pattern</td>";
out += "<td><input type=text "+onchangeevtStr+"name=rule_user maxlength=64 ";
out += "value='";
if (grp)
out += grp[i++][0];
out += "'></td>";
out += "</tr>";
out += "<tr>";
out += "<td class=labelcell>Set</td>";
out += "<td><table cellspacing=0 cellpadding=0 ><tr><td>";
out += "<select name=rule_set onchange=SSI_Config.ruleSetChange(this)>";
var rule_set=(grp)?grp[i++][0]:"";
out += "<option value=blacklist ";
if (rule_set=="blacklist")
out += "SELECTED";
out += ">blacklist</option>";
out += "<option value=role ";
if (rule_set=="role")
out += "SELECTED";
out += ">role</option>";
out += "</select></td>";
out += "<td id=rule_setvalue >";
var role=(grp)?grp[i++][0]:"";
out += this.displayRuleSetValue(rule_set, role);
out += "</td></tr></table></td>"
out += "</tr>";
out += "<tr>";
out += "<td class=labelcell>Parser Group</td>";
out += "<td><select name=rule_pgroup>";
out += "<option value=\"\"></option>";
var tbls = this.getSSI_pgroups();
var tbl=null;
if (tbls && tbls.length>0)
tbl = tbls[0];
var grps = this.xlateGrpList(tbl, "Domain");
var pgrp = (grp)?grp[i++][0]:"";
for (key in grps) {
out += "<option value=\""+key+"\" ";
if (key==pgrp)
out += "SELECTED";
out += ">"+key+"</option>";
}
out += "</select>";
out += "</td>";
out += "</tr>";
out += "</tbody></table>";
out += "<br><br>";
if (grp) {
out += "<div class='containerheader' align='left'><h3>Test</h3></div>";
out += "<table width=100% class=datatable cellspacing=0 cellpadding=0>";
out += "<tbody>";
out += this.displayRuleTestContent(true);
out += "</tbody>";
}
out += "</table>";
return out;
}
this.addPRule = function (errorstr) {
var out = "";
out += "<h2 class='sectiontitle' align='left'><em> Advanced Services > External Services > Syslog Parser Rule ></em> New </h2>";
out += "<div id='tabcontentscontainer'>";
out += "<div class='genericontainer'>";
out += this.addEditPRule();
out += "</div>";
out += "<br>";
out += WebUtil.showApplyCancelCommandBar("","SSI_Config.ToggleCommands(this)","SSI_Config.on_apply()", "SSI_Config.cancel()");
out += "<div id='result'></div>";
out += "</div>";
var vm = WebUtil.show('displayArea', true);
vm.innerHTML = out;
if (errorstr != null)
{
var vm = WebUtil.show('result', true);
vm.innerHTML = errorstr;
}
}
this.testPRule = function () {
var vm=document.getElementsByName("ruletest_type")[0];
var vm1=document.getElementsByName("ruletest_content")[0];
if (vm1 && vm1.value=="") {
alert("File/Message cannot be empty");
return;
}
var command = "";
if (this.prule) {
command = "esi parser rule \""+this.prule+"\" $";
command += "esi parser rule \""+this.prule+"\" test ";
} else {
command = "esi parser rule-test ";
}
command += vm.options[vm.selectedIndex].value + " ";
command += "\""+vm1.value+"\"";
var xDocs = WebUtil.execXml(WebUtil.execCommandContextXml+"?"+command);
var dataNode = WebUtil.getResult(xDocs);
var data=null;
if (dataNode != null) {
if (WebUtil.isError (dataNode)) {
alert("Error testing parser rule");
return;
}
data = dataNode.getElementsByTagName('data');
}
if (data) {
out = "<table cellspacing=0 cellpadding=0 border=0 width=100%>";
out += "<tr class='containerheader'><td><h3>Test Results</h3></td>";
out += "<td align=right>";
out += "<input type=button value='X' onclick='SSI_Config.closepopup()'>";
out += "</td></tr>";
out += "<tr><td colspan=2>";
out += "<div style='overflow:auto;height:180px;width:400px'>";
out += "<table cellspacing=0 cellpadding=0 border=0 width=100%>";
out += "<tr>";
for (var i=0; i<data.length; i++) {
if (data[i].firstChild==null)
continue;
var str = WebUtil.decodeUiValue(data[i].firstChild.nodeValue);
str = str.replace("<", "");
str = str.replace(">", "");
out += "<tr><td>"+ str +"</td></tr>";
}
out += "</table>";
out += "</td></tr></div></table>";
var vm = WebUtil.show('testresult', true);
vm.innerHTML = out;
}
}
this.closepopup = function () {
WebUtil.show('testresult', false);
}
this.editPRule = function (prule, errorstr) {
var tbls =  this.getSSI_rules();
if (tbls==null || tbls.length==0) return;
var tbl = tbls[0];
grps = this.xlateGrpList(tbl, "Name");
if (grps[prule]==null) {
alert("Parser Rule "+prule+" not found");
return;
}
this.ssi_rulestbl=grps;
var out = "";
out += "<h2 class='sectiontitle' align='left'><em> Advanced Services > External Services > Syslog Parser Rule ></em> ";
out += "Edit "+prule+"</h2>";
out += "<div id='tabcontentscontainer'>";
out += "<div class='genericontainer'>";
out += this.addEditPRule(grps[prule]);
out += "</div>";
out += "<br>";
out += WebUtil.showApplyCancelCommandBar("","SSI_Config.ToggleCommands(this)","SSI_Config.on_apply()", "SSI_Config.cancel()");
out += "<div id='result'></div>";
out += "</div>";
var vm = WebUtil.show('displayArea', true);
vm.innerHTML = out;
if (errorstr != null)
{
var vm = WebUtil.show('result', true);
vm.innerHTML = errorstr;
}
}
this.moveUpPRule = function (_this,name) {
this.rcommands[this.rcommands.length] = "esi parser rule \""+name+"\" position " + (parseInt(_this.rowIndex) - 1);
_this.parentNode.insertBefore(_this,_this.previousSibling);
this.isRulesChanged = true;
SSI_Config.selectRow(document.getElementById(''+_this.id));
}
this.moveDnPRule = function (_this,name) {
this.rcommands[this.rcommands.length] = "esi parser rule \""+name+"\" position " + (parseInt(_this.rowIndex) + 1);
_this.parentNode.insertBefore(_this.nextSibling,_this);
this.isRulesChanged = true;
SSI_Config.selectRow(document.getElementById(''+_this.id));
}
this.deletePRule = function (rname,index) {
this.rcommands[this.rcommands.length] = "no esi parser rule \"" + rname +"\"";
var totRow = document.getElementById ('rtable').rows.length - 1;
document.getElementById ('rtable').deleteRow(index);
this.isRulesChanged = true;
document.getElementById('deleterules').disabled = true;
document.getElementById('prulesmoveup').disabled = true;
document.getElementById('prulesmovedn').disabled = true;
}
this.selectRow = function (t) {
if(document.getElementById('rtable')){
var totalRows = document.getElementById ('rtable').rows.length - 1;
if(typeof(oldID).style != "undefined"){
oldID.className="";
oldID.style.cssText = "cursor:n-resize";
}
t.className="selectedtr";
document.getElementById('deleterules').disabled = false;
if(t.rowIndex == 1)
document.getElementById('prulesmoveup').disabled = true;
else
document.getElementById('prulesmoveup').disabled = false;
if(t.rowIndex == totalRows)
document.getElementById('prulesmovedn').disabled = true;
else
document.getElementById('prulesmovedn').disabled = false;
var rname = t.cells[0].textContent;
document.getElementById('deleterules').onclick = function() { SSI_Config.deletePRule(rname,t.rowIndex); };
document.getElementById('prulesmoveup').onclick = function() { SSI_Config.moveUpPRule(t,rname); };
document.getElementById('prulesmovedn').onclick = function() { SSI_Config.moveDnPRule(t,rname); };
oldID = t;
}
}
this.addEntry = function (addname, selectname) {
var vm=document.getElementsByName(addname)[0];
if (vm) {
if (vm.value!="") {
flag=WebUtil.validateIP(vm.value);
if (flag.length>0) {
alert(flag);
vm.select();
return;
} else {
var vm2=document.getElementsByName(selectname)[0];
if (vm2) {
for (var i=0; i<vm2.options.length; i++) {
if (vm.value==vm2.options[i].value) {
alert("Entry "+vm.value+" already exists");
return;
}
}
vm2.options[vm2.options.length]=new Option(vm.value, vm.value);
vm.value="";
}
}
}
}
}
this.deleteEntry = function (selectname) {
var vm=document.getElementsByName(selectname)[0];
if (vm) {
var newoptions = new Array();
for (var i=0; i<vm.options.length; i++) {
if (vm.options[i].selected)
continue;
newoptions.push(vm.options[i]);
}
vm.options.length=0;
for (var i=0; i<newoptions.length; i++) {
vm.options[i]=newoptions[i];
}
}
}
this.onSelectEntry = function (vm, btnname) {
btvm = document.getElementsByName(btnname)[0];
if (vm && btvm) {
btvm.disabled=(vm.selectedIndex==-1);
}
}
this.addEditPGroup = function (grp) {
var out = "";
out += "<table width=100% class=datatable cellspacing=0 cellpadding=0>";
out += "<tbody>";
out += "<tr><td class=labelcell>Domain Name</td>";
out += "<td>";
if (grp==null) {
out += "<input type=text name=pgrpname maxlength=64 value=''>";
} else {
out += "&nbsp;"+grp[0]+"</td>";
}
out += "</tr>";
out += "<tr><td class=labelcell>Servers(IP Address)</td>";
out += "<td><table><tr><td rowspan=2>";
out += "<select name=pgrpserver SIZE=5 MULTIPLE onChange='SSI_Config.onSelectEntry(this, \"delserverbtn\")'>";
if (grp!=null) {
for (var i=0; i<grp[1].length; i++) {
if (grp[1][i] && grp[1][i].length>0)
out += "<option value='"+grp[1][i]+"'>"+grp[1][i]+"</option>";
}
}
out += "</select></td>";
out += "<td><input type=button style='width:80px;' class=button value='>>&nbsp;Delete' name='delserverbtn' onclick='SSI_Config.deleteEntry(\"pgrpserver\")' disabled></td><td>&nbsp;</td></tr>"
out += "<tr><td><input type=button style='width:80px;' class=button value='<<&nbsp;Add' onclick='SSI_Config.addEntry(\"addserver\",\"pgrpserver\")'></td><td><input type=text name=addserver value=''></td></tr>";
out += "</table></td></tr>";
out += "<tr><td class=labelcell>Peer "+WebUtil.switchKeywords+"(IP Address)</td>";
out += "<td><table><tr><td rowspan=2>";
out += "<select name=pgrpswitch SIZE=5 MULTIPLE onChange='SSI_Config.onSelectEntry(this, \"delswitchbtn\")'>";
if (grp!=null) {
for (var i=0; i<grp[2].length; i++) {
if (grp[2][i] && grp[2][i].length>0)
out += "<option value='"+grp[2][i]+"'>"+grp[2][i]+"</option>";
}
}
out += "</select></td>";
out += "<td><input type=button style='width:80px;' class=button value='>>&nbsp;Delete' name='delswitchbtn' onclick='SSI_Config.deleteEntry(\"pgrpswitch\")' disabled></td><td>&nbsp;</td></tr>"
out += "<tr><td><input type=button style='width:80px;' class=button value='<<&nbsp;Add' onclick='SSI_Config.addEntry(\"addswitch\",\"pgrpswitch\")'></td><td><input type=text name=addswitch value=''></td></tr>";
out += "</table></td></tr></tbody></table>";
return out;
}
this.addPGroup = function (errorstr) {
var out = "";
out += "<h2 class='sectiontitle' align='left'><em> Advanced Services > External Services > Syslog Parser Domain ></em> New </h2>";
out += "<div id='tabcontentscontainer'>";
out += "<div class='genericontainer'>";
out += this.addEditPGroup();
out += "</div>";
out += WebUtil.showApplyCancelCommandBar("","SSI_Config.ToggleCommands(this)","SSI_Config.on_apply()", "SSI_Config.cancel()");
out += "</div>";
var vm = WebUtil.show('displayArea', true);
vm.innerHTML = out;
if (errorstr != null)
{
var vm = WebUtil.show('result', true);
vm.innerHTML = errorstr;
}
}
this.editPGroup = function (pgrp, errorstr) {
var tbls =  this.getSSI_pgroups();
if (tbls==null || tbls.length==0) return;
var tbl = tbls[0];
grps = this.xlateGrpList(tbl, "Domain");
if (grps[pgrp]==null) {
alert("Parser Domain "+pgrp+" not found");
return;
}
this.ssi_pgroupstbl=grps;
this.pgrp = pgrp;
var out = "";
out += "<h2 class='sectiontitle' align='left'><em> Advanced Services > External Services > Syslog Parser Domain ></em> ";
out += "Edit "+pgrp+"</h2>";
out += "<div id='tabcontentscontainer'>";
out += "<div class='genericontainer'>";
out += this.addEditPGroup(grps[pgrp]);
out += "</div>";
out += WebUtil.showApplyCancelCommandBar("","SSI_Config.ToggleCommands(this)","SSI_Config.on_apply()", "SSI_Config.cancel()");
out += "</div>";
var vm = WebUtil.show('displayArea', true);
vm.innerHTML = out;
if (errorstr != null)
{
var vm = WebUtil.show('result', true);
vm.innerHTML = errorstr;
}
}
this.execCommand = function (command) {
var results="";
var xDoc = WebUtil.execXml(WebUtil.execCommandContextXml + "?"
+ command);
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult(xDoc);
if (WebUtil.isError(dataNode))
{
results += "<font color='red'>Error executing Command " +
command + ":" + WebUtil.isError(dataNode) +
"</font><br>";
}
if (results.length == 0)
results =
"<font color='blue'>Configuration Changes Applied Successfully</font>";
return results;
}
this.deletePGroup = function (id) {
var pgrp = document.getElementById(id).innerText;
var command = "no esi parser domain "+ "\""+pgrp+"\"";
var results = this.execCommand(command);
this.getSSI_HTML(results, null);
}
this.xlateGrpList = function (tbl, indexcol) {
var grps = new Array();
var grpname = null;
var index = 0;
if (indexcol!=null) {
for (var i=0; i<tbl.th.length; i++){
if (tbl.th[i]==indexcol) {
index=i;
break;
}
}
}
for (var i=0; i< tbl.rows.length; i++) {
for (var j=0; j<tbl.rows[i].length; j++) {
if (j==index ) {
if (tbl.rows[i][j]!=null && tbl.rows[i][j]!="") {
grpname = tbl.rows[i][j];
grps[grpname] = new Array();
grps[grpname][0]=grpname;
}
} else {
if (grpname!=null) {
if (grps[grpname][j]==null) {
grps[grpname][j]=new Array();
}
grps[grpname][j].push(tbl.rows[i][j]);
}
}
}
}
return grps;
}
this.showSSI_pgroups = function (errorstr) {
var tbls =  this.getSSI_pgroups();
if (tbls==null || tbls.length==0) return;
var tbl = tbls[0];
var out = "";
out = "<h2 class='sectiontitle' align='left'><em> Advanced Services > External Services > </em> Syslog Parser Domain</h2>";
out += this.getTabHeader();
out += "<div id='tabcontentscontainer'>";
out += "<div class='genericontainer'><table class='datatable zebrastrip' width=100% ><tbody>";
out += "<tr>";
for (var i=0; i<tbl.th.length; i++) {
out += "<th>"+tbl.th[i]+"</th>";
}
out += "<th colspan=3>Actions</th>";
out += "</tr>";
grps = this.xlateGrpList(tbl);
for (key in grps) {
var tout="";
for (var i=1; i<grps[key].length; i++) {
col = grps[key][i];
tout += "<td valign=top><table cellspacing=0 cellpadding=0>";
for (var j=0; j<col.length; j++) {
if (col[j].length==0)
continue;
tout += "<tr><td>"+col[j]+"</td></tr>";
}
tout += "</table></td>";
}
out += "<tr ";
var id = "tdId"+i;
out += "><td valign=top id=\""+id+"\">"+key+"</td>";;
out += tout;
key = key.replace(/&/g, "&amp;").replace(/\\/g, "\\\\");
out += "<td valign=top><input type=button class=button value=Edit onclick='SSI_Config.editPGroup(\""+key+"\")'>&nbsp;";
out += "<input type=button class=button value=Delete onclick='SSI_Config.deletePGroup(\""+id+"\")'></td>";
out += "</tr>";
}
out += "</tbody></table>";
out += "<input type=button class=button value=Add onclick='SSI_Config.addPGroup()'>";
out += "<div id=result></div>";
out += "</div></div>";
var vm = WebUtil.show('displayArea', true);
vm.innerHTML = out;
if (errorstr != null)
{
var vm = WebUtil.show('result', true);
vm.innerHTML = errorstr;
}
}
this.installTableFunc = function (tbl, icolname) {
var index = tbl.thixs[icolname.toLowerCase()];
if (index)
index=0;
tbl.icol = index;
tbl.omap = new Array();
function genOrderMap () {
for (var i=0; i<this.rows.length; i++) {
if (name=this.rows[i][tbl.icol]) {
this.omap[name]=i;
}
}
}
tbl.genOrderMap = genOrderMap;
function swapRow (i, j) {
var tmpRow = this.rows[i];
this.rows[i]=this.rows[j];
this.rows[j]=tmpRow;
}
tbl.swapRow = swapRow;
function findRow (val) {
for (var i=0; i<this.rows.length; i++) {
if (this.rows[i][this.icol]==val) {
return i;
}
}
return null;
}
tbl.findRow = findRow;
function checkOrderChange () {
var changemap = new Array();
var tmap = new Array();
var tflag=false;
for (var i=0; i<this.rows.length; i++) {
col=this.rows[i][this.icol];
if (this.omap[col] != i) {
tflag=true;
changemap[col]=i;
if (tflag) {
for (key in tmap) {
changemap[key]=tmap[key];
}
tmap = new Array();
}
} else {
if (tflag) {
tmap[col]=i;
}
}
}
return changemap;
}
tbl.checkOrderChange = checkOrderChange;
function isOrderChanged () {
for (var i=0; i<this.rows.length; i++) {
col=this.rows[i][this.icol];
if (this.omap[col] != i) {
return true;
}
}
return false;
}
tbl.isOrderChanged = isOrderChanged;
tbl.genOrderMap();
}
this.showSSI_rules = function (errorstr) {
var tbls =  this.getSSI_rules();
if (tbls==null || tbls.length==0) return;
this.tbl = tbls[0];
this.installTableFunc(this.tbl, "Name");
this.showSSI_rulesTable(errorstr);
}
this.showSSI_rulesTable = function (errorstr, orderChangeFlag) {
var tbl = this.tbl;
var index = 0;
var out = "";
this.prule=null;
out = "<h2 class='sectiontitle' align='left'><em> Advanced Services > External Services > </em> Syslog Parser Rules</h2>";
out += this.getTabHeader();
out += "<div id='tabcontentscontainer'>";
out += "<div class='genericontainer'><table class='datatable zebrastrip' width=100% id='rtable'><tbody>";
out += "<tr DontDrag='true' DontDrop='true'>";
for (var i=0; i<tbl.th.length; i++) {
if (tbl.th[i]=="Name") {
index=i;
}
out += "<th>"+tbl.th[i]+"</th>";
}
out += "</tr>";
for (var i=0; i<tbl.rows.length; i++) {
out += "<tr id='sr"+i+"'  onclick='SSI_Config.selectRow(this)' title='Drag Row to change priority'>";
for (var j=0; j<tbl.rows[i].length; j++) {
out += "<td valign=top>"+((j==0)?"<a href='javascript:void(0);' onclick='SSI_Config.editPRule(\""+tbl.rows[i][index]+"\")'>":"")+tbl.rows[i][j]+((j==0)?"</a>":"")+"</td>";
}
out += "</tr>";
}
out += "</tbody></table>";
out += "<input type=button class=button name='radd' value=' Add ' ";
out += " onclick='SSI_Config.addPRule()'> &nbsp; ";
out += "<input type=button class=button value=' &#9650 ' id='prulesmoveup' disabled='disabled'> &nbsp; ";
out += "<input type=button class=button value=' &#9660 ' id='prulesmovedn' disabled='disabled'> &nbsp; ";
out += "<input type='button' class='button' name='rdelete' disabled='disabled' id='deleterules' value=' Delete ' /> &nbsp; ";
out += WebUtil.showApplyCommandBar("","SSI_Config.ToggleCommands(this)","SSI_Config.on_apply()");
out += "<div id=result></div>";
out += "</div></div>";
var vm = WebUtil.show('displayArea', true);
vm.innerHTML = out;
if (errorstr != null)
{
var vm = WebUtil.show('result', true);
vm.innerHTML = errorstr;
}
}
this.changeRuleTextType = function (vm) {
var area = document.getElementById("ruletest_contentlabel");
var vm1 = document.getElementsByName("ruletest_content")[0];
switch (vm.options[vm.selectedIndex].value) {
case "file":
vm1.size = 20;
area.innerHTML = "Filename";
break;
case "msg":
vm1.size = 60;
area.innerHTML = "Message";
break;
}
}
this.displayRuleTestContent = function () {
var out = "";
out += "<tr>";
out += "<td width=30% class=labelcell>Test Type</td>";
out += "<td><select name=ruletest_type onchange='SSI_Config.changeRuleTextType(this)'>";
out += "<option value=file>Syslog file</option>";
out += "<option value=msg>Syslog message</option>";
out += "</select>";
out += "</td>";
out += "</tr><tr>";
out += "<td id=ruletest_contentlabel class=labelcell>Filename</td>";
out += "<td><input type=text name=ruletest_content maxlength=64 size=20></td>";
out += "</tr>";
out += "<tr><td align=center colspan=2>";
out += "<input type=button name=ruletest_btn class=button ";
out += "value=Test onclick='SSI_Config.testPRule()'>";
out += "</tr>";
out += "<tr><td>";
out += "<div id='testresult' style='display:none;z-index:5000;background-color:#fff;position:absolute;border:1px solid black;";
if (this.mode=="rules") {
out += "top:450px;";
} else {
out += "top:250px;";
}
out += "left:200px;height:200px;width:400px'></div>";
out += "</td></tr>";
return out;
}
this.showSSI_ruletest = function (errorstr) {
var tbls =  this.getSSI_rules();
if (tbls==null || tbls.length==0) return;
var tbl = tbls[0];
var index = 0;
var out = "";
out = "<h2 class='sectiontitle' align='left'><em> Advanced Services > External Services > </em> Syslog Parser Rule Test</h2>";
out += this.getTabHeader();
out += "<div id='tabcontentscontainer'>";
out += "<div class='genericontainer'><table class='datatable' width=100% ><tbody>";
out += this.displayRuleTestContent();
out += "</tbody></table>";
out += "</div></div>";
var vm = WebUtil.show('displayArea', true);
vm.innerHTML = out;
}
this.getSSI_ConfigHTML = function(errorstr, refresh) {
var tableHTML = "<h2 class='sectiontitle' align='left'><em> Advanced Services > </em> External Services</h2>";
tableHTML += this.getTabHeader();
if (refresh == null)
this.getSSI_ConfigData();
tableHTML += "<div id='tabcontentscontainer'>";
tableHTML +=
"<div class='containerheader' align='left'><h3>Health-Check Configuration</h3></div>";
tableHTML +=
"<div id='sectioncontent' class='genericcontainer'><table class='datatable zebrastrip'><tbody>";
tableHTML +=
"<tr><th>Profile Name</th><th>Frequency</th><th>Timeout</th><th>Retry</th><th>Group Count</th><th>Actions</th></tr>";
var rowOdd = true;
for (n = 0; n < this.ssi_object.ssi_ping.length; n++)
{
if (this.ssi_object.ssi_ping[n] == null)
continue;
var rowClass = rowOdd ? 'darkrow' : 'lightrow';
rowOdd = !rowOdd;
this.ssi_object.ssi_ping[n].pingname = WebUtil.decodeUiValue(this.ssi_object.ssi_ping[n].pingname);
tableHTML += "<tr class='" + rowClass + "'><td>" +
JsspCore.sgmlEntityEncode(this.ssi_object.ssi_ping[n].pingname) + "</td>";
var freq = this.ssi_object.ssi_ping[n].freq;
var tmo = this.ssi_object.ssi_ping[n].tmo;
var retry = this.ssi_object.ssi_ping[n].retry;
var ngrp = this.ssi_object.ssi_ping[n].ngrp;
tableHTML += "<td>" + freq + "</td>";
tableHTML += "<td>" + tmo + "</td>";
tableHTML += "<td>" + retry + "</td>";
tableHTML += "<td>" + ngrp + "</td>";
tableHTML +=
"<td><input type='button' value=' Edit ' class='button'  "
+ " onClick=\"SSI_Config.on_ssi_ping_edit('" + JsspCore.sgmlEntityEncode(this.ssi_object.ssi_ping[n].pingname) + "')\"" +
"> <input type='button' value=' Delete '  " +
" class='button' onClick=\"SSI_Config.on_ssi_ping_delete('" +
JsspCore.sgmlEntityEncode(this.ssi_object.ssi_ping[n].pingname) + "')\"></td></tr>";
}
tableHTML +=
"<tr class='darkrow datatableplaintr'><td colspan='6'><input type='button' value=' Add '  " + " class='button' onClick='SSI_Config.on_ssi_ping_edit()'" + SwitchMainTree.shouldEnable() + "></td></tr>";
tableHTML += "</table></div><div id='add'></div>";
tableHTML += "<div class='genericcontainer'>";
tableHTML +=
"<table class='datatable' cellspacing=0 cellpadding=10 >";
tableHTML +=
"<tr><td><div class='containerheader' align='left'><h3>Server Groups</h3></div>";
tableHTML +=
"<table class='datatable zebrastrip' cellspacing=0 cellpadding=10 >";
tableHTML +=
"<tr><th>Group Name</th><th>Health-Check Profile</th><th>Server Count</th><th>Actions</th></tr>";
for (n = 0; n < this.ssi_object.ssi_groups.length; n++)
{
if (this.ssi_object.ssi_groups[n] == null)
continue;
tableHTML += "<tr>";
tableHTML += "<td>" + this.ssi_object.ssi_groups[n].name +
"</td>";
tableHTML += "<td>" + this.ssi_object.ssi_groups[n].pinger +
"</td>";
tableHTML += "<td>" + this.ssi_object.ssi_groups[n].scount +
"</td>";
tableHTML +=
"<td><input class='button' type='button' value='Edit'  OnClick=\"SSI_Config.on_ssi_group_add('" + this.ssi_object.ssi_groups[n].name + "')\"> <input class='button' type='button' value='Delete' OnClick=\"SSI_Config.onSSI_GroupDelete('" + this.ssi_object.ssi_groups[n].name + "')\"></td>";
tableHTML += "</tr>";
}
tableHTML +=
"<tr class='datatableplaintr'><td colspan='2' align='left'><input class='button' type='button'  value='Add' OnClick='SSI_Config.on_ssi_group_add()'></td></tr>";
tableHTML += "</table></div></td></tr>";
tableHTML +=
"<tr><td><div class='containerheader' align='left'><h3>External Servers</h3></div>";
tableHTML +=
"<table class='datatable zebrastrip' cellspacing=0 cellpadding=10 >";
tableHTML +=
"<tr><th>Server Name</th><th>Group</th><th>Server<br>Mode</th><th>Trusted IP</th><th>Untrusted IP</th><th>Trusted<br>Port</th><th>Untrusted<br>Port</th><th>NAT Dest.<br>Port</th><th>Actions</th></tr>";
for (n = 0; n < this.ssi_object.ssi_servers.length; n++)
{
if (this.ssi_object.ssi_servers[n] == null)
continue;
tableHTML += "<tr>";
tableHTML += "<td>" + this.ssi_object.ssi_servers[n].servname +
"</td>";
tableHTML += "<td>" +  this.ssi_object.ssi_servers[n].grp + "</td>";
tableHTML += "<td>" + this.ssi_object.ssi_servers[n].mod
+ "</td>";
tableHTML += "<td>" +  this.ssi_object.ssi_servers[n].tip +
(this.ssi_object.ssi_servers[n].thc ? " (HC) " : "") + "</td>";
tableHTML += "<td>" +  this.ssi_object.ssi_servers[n].uip +
(this.ssi_object.ssi_servers[n].uhc ? " (HC) " : "") + "</td>";
tableHTML += "<td>" +  this.ssi_object.ssi_servers[n].tsp + "</td>";
tableHTML += "<td>" +  this.ssi_object.ssi_servers[n].usp + "</td>";
tableHTML += "<td>" +  this.ssi_object.ssi_servers[n].dpt + "</td>";
tableHTML +=
"<td><input class='button' type='button' value='Edit' OnClick=\"SSI_Config.on_ssi_server_add('" + this.ssi_object.ssi_servers[n].servname + "')" + "\"> <input class='button' type='button' value='Delete' OnClick=\"SSI_Config.on_ssi_server_delete('" + this.ssi_object.ssi_servers[n].servname + "')\"></td>";
tableHTML += "</tr>";
}
tableHTML +=
"<tr class='datatableplaintr'><td colspan='9' align='left'><input class='button' type='button'  " + " value='Add' OnClick='SSI_Config.on_ssi_server_add()'></td>";
tableHTML += "</tr>";
tableHTML += "</table></td></tr>";
tableHTML += "<tr><td><div id='hcp'></div>";
tableHTML += "</table></div>";
tableHTML += WebUtil.showApplyCommandBar("","SSI_Config.ToggleCommands(this)","SSI_Config.on_apply()");
tableHTML += "</div>";
tableHTML += "</div>";
var vm = WebUtil.show('displayArea', true);
vm.innerHTML = tableHTML;
if (errorstr != null)
{
var vm = WebUtil.show('result', true);
vm.innerHTML = errorstr;
}
}
this.on_apply = function()
{
var commands = this.getCommands();
if (commands == null)
return ;
if (commands.length == 0)
{
var vm = WebUtil.show('result', true);
vm.innerHTML = 'NO CHANGES WERE MADE';
return ;
}
var results = '';
for (i = 0; i < commands.length; i++)
{
var xDoc = WebUtil.execXml(WebUtil.execCommandContextXml + "?"
+ commands[i]);
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult(xDoc);
if (WebUtil.isError(dataNode))
{
results += "<font color='red'>Error executing Command " +
commands[i] + ":" + WebUtil.isError(dataNode) +
"</font><br>";
}
}
if (results.length == 0) {
results =
"<font color='blue'>Configuration Changes Applied Successfully</font>";
if (this.mode=="rules" && this.prule!=null)  {
var vm = WebUtil.show('result', true);
vm.innerHTML = results;
this.onChangeRuleCtrl(null, false);
} else {
this.getSSI_HTML(results, null);
}
} else {
var vm = WebUtil.show('result', true);
vm.innerHTML = results;
}
if(document.getElementById('rtable'))
initRTbl();
this.rcommands = [];
}
this.getCommands = function(displayflag)
{
var commands = new Array();
var nopinger = new Array();
var nogroup = new Array();
var noserver = new Array();
var modecmd = "";
switch (this.mode) {
case "pgroup":
var vm = document.getElementsByName("pgrpname")[0];
var vm1 = document.getElementsByName("pgrpserver")[0];
var vm2 = document.getElementsByName("pgrpswitch")[0];
var n_srvlist = new Array();
var n_swlist = new Array();
var d_srvlist = new Array();
var d_swlist = new Array();
var gname = "";
if (vm) {
if (vm.value=="") {
alert("Please enter valid parser domain name");
return null;
}
gname = vm.value;
var tbls = this.getSSI_pgroups();
var tbl=null;
if (tbls && tbls.length>0)
tbl = tbls[0];
var grps = this.xlateGrpList(tbl, "Domain");
for (key in grps) {
if (key == gname) {
alert("Domain \""+key+"\" already exists");
return null;
}
}
for (var j=0; j<vm1.options.length; j++) {
n_srvlist.push(vm1.options[j].value);
}
for (var j=0; j<vm2.options.length; j++) {
n_swlist.push(vm2.options[j].value);
}
commands[commands.length] = "esi parser domain \""+WebUtil.fixpasswdCMD(gname) + "\"";
} else {
gname = this.pgrp;
var grp=this.ssi_pgroupstbl[gname];
for (var i=0; i<grp[1].length; i++) {
var found=false;
if (grp[1][i]==null || grp[1][i].length==0) {
continue;
}
for (var j=0; j<vm1.options.length; j++) {
if (vm1.options[j].value==grp[1][i]) {
found=true;
break;
}
}
if (!found)
d_srvlist.push(grp[1][i]);
}
for (var j=0; j<vm1.options.length; j++) {
var found=false;
for (var i=0; i<grp[1].length; i++) {
if (grp[1][i] && grp[1][i].length>0) {
if (vm1.options[j].value==grp[1][i]) {
found=true;
break;
}
}
}
if (!found)
n_srvlist.push(vm1.options[j].value);
}
for (var i=0; i<grp[2].length; i++) {
var found=false;
if (grp[2][i]==null || grp[2][i].length==0) {
continue;
}
for (var j=0; j<vm2.options.length; j++) {
if (vm2.options[j].value==grp[2][i]) {
found=true;
break;
}
}
if (!found)
d_swlist.push(grp[2][i]);
}
for (var j=0; j<vm2.options.length; j++) {
var found=false;
for (var i=0; i<grp[2].length; i++) {
if (grp[2][i] && grp[2][i].length>0) {
if (vm2.options[j].value==grp[2][i]) {
found=true;
break;
}
}
}
if (!found)
n_swlist.push(vm2.options[j].value);
}
}
var encodeTxt = WebUtil.fixpasswdCMD(WebUtil.decodeUiValue(gname));
if (displayflag) {
modecmd = "esi parser domain \"" +  JsspCore.sgmlEntityEncode(WebUtil.decodeUiValue(gname)) + "\" $";
encodeTxt = gname;
}
for (var i=0; i<d_srvlist.length; i++) {
commands[commands.length] = modecmd + "esi parser domain \"" +
encodeTxt    + "\" no server " + d_srvlist[i];
}
for (var i=0; i<n_srvlist.length; i++) {
commands[commands.length] = modecmd + "esi parser domain \"" +
encodeTxt + "\" server " + n_srvlist[i];
}
for (var i=0; i<d_swlist.length; i++) {
commands[commands.length] = modecmd + "esi parser domain \"" +
encodeTxt + "\" no peer " + d_swlist[i];
}
for (var i=0; i<n_swlist.length; i++) {
commands[commands.length] = modecmd + "esi parser domain \"" +
encodeTxt + "\" peer " + n_swlist[i];
}
break;
case "rules":
var rname="";
var editmode=false;
var vm = document.getElementsByName("rule_enable")[0];
if (!vm) {
if (this.tbl) {
if(this.isRulesChanged){
for (var r=0;r<=(this.rcommands.length - 1);r++){
commands[commands.length] = this.rcommands[r];
}
}
}
} else {
var vm = document.getElementsByName("rulename")[0];
var rule = null;
if (vm) {
if (vm.value=="") {
alert("Please enter valid parser rule name");
return null;
}
rname = vm.value;
var tbls = this.getSSI_rules();
var tbl=null;
if (tbls && tbls.length>0)
tbl = tbls[0];
var grps = this.xlateGrpList(tbl, "Name");
for (key in grps) {
if (key == rname) {
alert("Rule \""+key+"\" already exists");
return null;
}
}
commands[commands.length] = "esi parser rule \""+WebUtil.fixpasswdCMD(rname) + "\"";
} else {
rname = this.prule;
editmode=true;
rule=this.ssi_rulestbl[rname];
}
if (displayflag) {
modecmd = "esi parser rule \"" +  WebUtil.fixpasswdCMD(rname) + "\" $";
}
var i=1;
var vm = document.getElementsByName("rule_condition")[0];
if (vm) {
if ((editmode && rule[i++][0]!=vm.value) || !editmode) {
commands[commands.length] = modecmd + "esi parser rule \"" + WebUtil.fixpasswdCMD(rname) + "\" condition \""+WebUtil.fixpasswdCMD(vm.value)+"\"" ;
}
}
var vm = document.getElementsByName("rule_match")[0];
var vm1 = document.getElementsByName("rule_user")[0];
var matchtype = (rule)?rule[i++][0]:"";
var matchpattern = (rule)?rule[i++][0]:"";
if ((editmode && (matchtype!=vm.options[vm.selectedIndex].value ||matchpattern != vm1.value )) || !editmode) {
commands[commands.length] = modecmd + "esi parser rule \"" + WebUtil.fixpasswdCMD(rname) + "\" match "+vm.options[vm.selectedIndex].value+" \""+WebUtil.fixpasswdCMD(vm1.value)+"\"" ;
}
var vm = document.getElementsByName("rule_set")[0];
var vm1 = document.getElementsByName("rule_setvalue_val")[0];
var settype = (rule)?rule[i++][0]:"";
var setvalue = (rule)?rule[i++][0]:"";
if ((editmode && (settype!=vm.options[vm.selectedIndex].value ||
(vm1 && setvalue != vm1.options[vm1.selectedIndex].value ))) || !editmode) {
commands[commands.length] = modecmd + "esi parser rule \"" + WebUtil.fixpasswdCMD(rname) + "\" set "+vm.options[vm.selectedIndex].value;
if (vm1) {
commands[commands.length-1]+=" \""+WebUtil.fixpasswdCMD(vm1.options[vm1.selectedIndex].value)+"\"" ;
}
}
var vm = document.getElementsByName("rule_pgroup")[0];
if (vm) {
if ((editmode && rule[i++][0]!=vm.value) || !editmode) {
commands[commands.length] = modecmd + "esi parser rule \"" + WebUtil.fixpasswdCMD(rname) + "\" ";
if (vm.value.length==0) {
commands[commands.length-1] += "no domain";
} else {
commands[commands.length-1] += "domain \""+WebUtil.fixpasswdCMD(vm.value)+"\"" ;
}
}
}
var vm = document.getElementsByName("rule_enable")[0];
if (vm) {
if ((editmode && (rule[i++][0].match("y")!=null)!=vm.checked) || !editmode) {
var mode = (vm.checked)?"enable":"no enable";
commands[commands.length] = modecmd + "esi parser rule \"" + WebUtil.fixpasswdCMD(rname) + "\" " + mode;
}
}
}
break;
default:
for (i = 0; i < this.old_ssi_object.ssi_ping.length; i++)
{
var oldObj = this.old_ssi_object.ssi_ping[i];
var bFound = false;
for (k = 0; k < this.ssi_object.ssi_ping.length; k++)
{
if (this.ssi_object.ssi_ping[k] == null)
continue;
var newObj = this.ssi_object.ssi_ping[k];
if (oldObj.pingname == newObj.pingname)
{
bFound = true;
if ((oldObj.retry != newObj.retry))
{
commands[commands.length] = "esi ping \"" +
WebUtil.fixpasswdCMD(newObj.pingname) + "\" retry-count " + newObj.retry;
}
if ((oldObj.tmo != newObj.tmo))
{
commands[commands.length] = "esi ping \"" +
WebUtil.fixpasswdCMD(newObj.pingname) + "\" timeout " + newObj.tmo;
}
if ((oldObj.freq != newObj.freq))
{
commands[commands.length] = "esi ping \"" +
WebUtil.fixpasswdCMD(newObj.pingname) + "\" frequency " + newObj.freq;
}
}
}
if (!bFound)
if(displayflag)
nopinger[nopinger.length] = "no esi ping \"" + JsspCore.sgmlEntityEncode(WebUtil.decodeUiValue(oldObj.pingname)) + "\"";
else
nopinger[nopinger.length] = "no esi ping \"" + WebUtil.fixpasswdCMD(oldObj.pingname) + "\"";
}
for (i = 0; i < this.ssi_object.ssi_ping.length; i++)
{
var Obj = this.ssi_object.ssi_ping[i];
if (this.ssi_object.ssi_ping[i] == null)
continue;
if(displayflag)
var modecmd = "esi ping \"" + JsspCore.sgmlEntityEncode(Obj.pingname) +"\"";
else
var modecmd = "esi ping \"" + WebUtil.fixpasswdCMD(Obj.pingname) +"\"";
var bFound = false;
for (k = 0; k < this.old_ssi_object.ssi_ping.length; k++)
{
if (this.old_ssi_object.ssi_ping[k] == null)
continue;
if (this.old_ssi_object.ssi_ping[k].pingname == Obj.pingname)
{
bFound = true;
}
}
if (!bFound)
{
commands[commands.length] = modecmd;
commands[commands.length] = modecmd + "$" + modecmd +
" timeout " + Obj.tmo;
commands[commands.length] = modecmd + "$" + modecmd +
" retry-count " + Obj.retry;
commands[commands.length] = modecmd + "$" + modecmd +
" frequency " + Obj.freq;
}
}
for (i = 0; i < this.old_ssi_object.ssi_groups.length; i++)
{
var oldObj = this.old_ssi_object.ssi_groups[i];
var bFound = false;
for (k = 0; k < this.ssi_object.ssi_groups.length; k++)
{
if (this.ssi_object.ssi_groups[k] == null)
continue;
var newObj = this.ssi_object.ssi_groups[k];
if (oldObj.name == newObj.name)
{
bFound = true;
if ((oldObj.pinger != newObj.pinger))
{
commands[commands.length] = "esi group \"" +
WebUtil.fixpasswdCMD(newObj.name) + "\" ping \"" + WebUtil.fixpasswdCMD(newObj.pinger) + "\"";
}
}
}
if (!bFound)
{
nogroup[nogroup.length] = "no esi group \"" +
WebUtil.fixpasswdCMD(oldObj.name) + "\"";
}
}
for (i = 0; i < this.ssi_object.ssi_groups.length; i++)
{
var newObj = this.ssi_object.ssi_groups[i];
if (newObj == null)
continue;
var bFound = false;
var modecmd = "esi group \"" + WebUtil.fixpasswdCMD(newObj.name) +"\"";
for (k = 0; k < this.old_ssi_object.ssi_groups.length; k++)
{
if (this.old_ssi_object.ssi_groups[k] == null)
continue;
var oldObj = this.old_ssi_object.ssi_groups[k];
if (oldObj.name == newObj.name)
{
bFound = true;
}
}
if (!bFound) {
commands[commands.length] = modecmd;
if (newObj.pinger != "") {
commands[commands.length] = modecmd + "$" + "esi group \"" +
WebUtil.fixpasswdCMD(newObj.name) + "\" ping \"" +
WebUtil.fixpasswdCMD(newObj.pinger) + "\"";
}
}
}
for (i = 0; i < this.old_ssi_object.ssi_servers.length; i++)
{
var oldObj = this.old_ssi_object.ssi_servers[i];
var bFound = false;
for (k = 0; k < this.ssi_object.ssi_servers.length; k++)
{
if (this.ssi_object.ssi_servers[k] == null)
continue;
var newObj = this.ssi_object.ssi_servers[k];
if (oldObj.servname == newObj.servname)
{
bFound = true;
if (oldObj.tsp != newObj.tsp)
{
var nocmd= (newObj.tsp == "")? " no" : "";
var tsp= ("" == nocmd)? newObj.tsp : oldObj.tsp;
commands[commands.length] = "esi server \""
+ WebUtil.fixpasswdCMD(newObj.servname) + "\""+nocmd+" trusted-port " + tsp;
}
if (oldObj.usp != newObj.usp)
{
var nocmd= (newObj.usp == "")? " no" : "";
var usp= ("" == nocmd)? newObj.usp : oldObj.usp;
commands[commands.length] = "esi server \""
+ WebUtil.fixpasswdCMD(newObj.servname) + "\""+nocmd+" untrusted-port " + usp;
}
if (oldObj.thc != newObj.thc)
{
var nocmd= " no";
var tip= oldObj.tip;
commands[commands.length] = "esi server \""
+ WebUtil.fixpasswdCMD(newObj.servname) + "\""+nocmd+" trusted-ip-addr " + tip;
}
if ((oldObj.tip != newObj.tip)
|| (oldObj.thc != newObj.thc))
{
var nocmd= (newObj.tip == "")? " no" : "";
var tip= ("" == nocmd)? newObj.tip : oldObj.tip;
commands[commands.length] = "esi server \""
+ WebUtil.fixpasswdCMD(newObj.servname) + "\""+nocmd+" trusted-ip-addr " +
tip + (newObj.thc ? " health-check"
: "");
}
if (oldObj.uhc != newObj.uhc)
{
var nocmd= " no";
var uip= oldObj.uip;
commands[commands.length] = "esi server \""
+ WebUtil.fixpasswdCMD(newObj.servname) + "\""+nocmd+" untrusted-ip-addr " + uip;
}
if ((oldObj.uip != newObj.uip)
|| oldObj.uhc != newObj.uhc)
{
var nocmd= (newObj.uip == "")? " no" : "";
var uip= ("" == nocmd)? newObj.uip : oldObj.uip;
commands[commands.length] = "esi server \""
+ WebUtil.fixpasswdCMD(newObj.servname) + "\""+nocmd+" untrusted-ip-addr " +
uip + (newObj.uhc ? " health-check" :
"");
}
if (oldObj.mod != newObj.mod)
{
commands[commands.length] = "esi server \""
+ WebUtil.fixpasswdCMD(newObj.servname) + "\" mode " + newObj.mod;
}
if (oldObj.dpt != newObj.dpt)
{
var nocmd= (newObj.dpt == "")? " no" : "";
var dpt= ("" == nocmd)? newObj.dpt : oldObj.dpt;
commands[commands.length] = "esi server \""
+ WebUtil.fixpasswdCMD(newObj.servname) + "\""+nocmd+" dport " + dpt;
}
if (oldObj.grp != newObj.grp)
{
if (oldObj.grp != "")
{
commands[commands.length] = "esi group \""
+ WebUtil.fixpasswdCMD(oldObj.grp) + "\" no server \"" + WebUtil.fixpasswdCMD(oldObj.servname) + "\"";
}
if (newObj.grp != "")
{
commands[commands.length] = "esi group \""
+ WebUtil.fixpasswdCMD(newObj.grp) + "\" server \"" + WebUtil.fixpasswdCMD(newObj.servname) + "\"";
}
}
}
}
if (!bFound)
{
if (oldObj.grp != "")
noserver[noserver.length] = "esi group \"" + oldObj.grp + "\" no server \"" + oldObj.servname + "\"";
noserver[noserver.length] = "no esi server \"" +
oldObj.servname + "\"";
}
}
for (i = 0; i < this.ssi_object.ssi_servers.length; i++)
{
var newObj = this.ssi_object.ssi_servers[i];
if (newObj == null)
continue;
var modecmd = "esi server \"" + WebUtil.fixpasswdCMD(newObj.servname) +"\"";
var bFound = false;
for (k = 0; k < this.old_ssi_object.ssi_servers.length; k++)
{
if (this.old_ssi_object.ssi_servers[k] == null)
continue;
var oldObj = this.old_ssi_object.ssi_servers[k];
if (oldObj.servname == newObj.servname)
{
bFound = true;
}
}
if (!bFound)
{
commands[commands.length] = modecmd;
if (newObj.tsp != "") {
commands[commands.length] = modecmd + "$" + "esi server \""
+ WebUtil.fixpasswdCMD(newObj.servname) + "\" trusted-port " + newObj.tsp;
}
if (newObj.usp != "") {
commands[commands.length] = modecmd + "$" + "esi server \""
+ WebUtil.fixpasswdCMD(newObj.servname) + "\" untrusted-port " + newObj.usp;
}
if (newObj.tip != "") {
commands[commands.length] = modecmd + "$" + "esi server \""
+ WebUtil.fixpasswdCMD(newObj.servname) + "\" trusted-ip-addr " +
newObj.tip + (newObj.thc ? " health-check" : "");
}
if (newObj.uip != "") {
commands[commands.length] = modecmd + "$" + "esi server \""
+ WebUtil.fixpasswdCMD(newObj.servname) + "\" untrusted-ip-addr " +
newObj.uip + (newObj.uhc ? " health-check" : "");
}
if (newObj.dpt != "") {
commands[commands.length] = modecmd + "$" + "esi server \""
+ WebUtil.fixpasswdCMD(newObj.servname) + "\" dport " + newObj.dpt;
}
commands[commands.length] = modecmd + "$" + "esi server \""
+ WebUtil.fixpasswdCMD(newObj.servname) + "\" mode " + newObj.mod;
if (newObj.grp != "")
{
commands[commands.length] = "esi group \""
+ WebUtil.fixpasswdCMD(newObj.grp) + "\" server \"" + WebUtil.fixpasswdCMD(newObj.servname) + "\"";
}
}
}
if(noserver.length) {
for(var i=0; i < noserver.length; i++)
commands[commands.length]= noserver[i];
}
if(nogroup.length) {
for(var i=0; i < nogroup.length; i++)
commands[commands.length]= nogroup[i];
}
if(nopinger.length) {
for(var i=0; i < nopinger.length; i++)
commands[commands.length]= nopinger[i];
}
}
return commands;
}
this.ToggleCommands = function(srcElt)
{
elt = document.getElementById('commands');
if (elt.style.display == 'block')
{
elt.style.display = 'none';
srcElt.innerHTML = 'View Commands';
}
else
{
elt.style.display = 'block';
srcElt.innerHTML = 'Hide Commands';
var commands = SSI_Config.getCommands(true);
var cmdtext = document.getElementById('commands');
var text = '';
if (commands != null && commands.length > 0)
{
text += WebUtil.displayCommands(commands, null);
}
else
{
text += WebUtil.noChangeMsg + "<br>";
}
cmdtext.innerHTML = text;
}
}
this.on_add_ssi_group = function(pname)
{
var vm = document.getElementsByName('pingname')[0];
var pingname = vm.value;
if (pname != null)
{
for (n = 0; n < this.ssi_object.ssi_groups.length; n++)
{
if (this.ssi_object.ssi_groups[n] == null)
continue;
if (this.ssi_object.ssi_groups[n].name == pname)
{
this.ssi_object.ssi_groups[n].pinger = pingname;
SSI_Config.getSSI_ConfigHTML(null, false);
return ;
}
}
}
var vm = document.getElementsByName('groupname')[0];
pname = vm.value;
if (pname == "")
{
alert("Please specify a group name");
return;
}
for (n = 0; n < this.ssi_object.ssi_groups.length; n++)
{
if (this.ssi_object.ssi_groups[n] == null)
continue;
if (this.ssi_object.ssi_groups[n].name == pname)
{
alert("A group with this name already exists");
return ;
}
}
var len = this.ssi_object.ssi_groups.length;
this.ssi_object.ssi_groups[len] = new Object();
var vm = document.getElementsByName('groupname')[0];
this.ssi_object.ssi_groups[len].name = vm.value;
this.ssi_object.ssi_groups[len].pinger = pingname;
this.ssi_object.ssi_groups[len].scount = "0";
SSI_Config.getSSI_ConfigHTML(null, false);
}
this.checkip = function(tag, user)
{
var fl;
var vm = document.getElementsByName(tag)[0];
if (vm.disabled)
{
return true;
}
fl = WebUtil.validateIP(vm.value);
if (fl.length != 0)
{
alert("Please enter a valid " + user + " IP address");
vm.select();
return false;
}
return true;
}
this.validatePort = function(tag)
{
var fl;
var vm = document.getElementsByName(tag)[0];
if (vm.disabled)
{
return true;
}
if (isNaN(vm.value) || vm.value < 10 || vm.value > 65535)
{
alert("Please enter a valid port number [10 - 65535]");
vm.select();
return false;
}
return true;
}
this.checkport = function(tag, user)
{
var fl=true;
var vm = document.getElementsByName(tag)[0];
if (vm.disabled)
{
return true;
}
if (vm.value.length>0)
{
var xDoc = WebUtil.execXml(WebUtil.execCommandContextXml +
"?show port stats " + vm.value);
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult(xDoc);
if (WebUtil.isError(dataNode))
{
fl = true;
}
fl = (dataNode.childNodes[0].childNodes.length < 2) ? true : false;
}
if (fl)
{
alert("Please enter a valid " + user + " port number [slot/port]");
vm.select();
return false;
}
return true;
}
this.on_add_ssi_server = function(pname)
{
var vm = document.getElementsByName('groupsel')[0];
var groupn = vm.value;
vm = document.getElementsByName('modesel')[0];
var mod = vm.value;
var fl;
fl = this.checkip('tip', "Trusted");
if (fl == false)
{
return;
}
fl = this.checkip('uip', "Untrusted");
if (fl == false)
{
return;
}
fl = this.checkport('tsp', "Trusted");
if (fl == false)
{
return;
}
fl = this.checkport('usp', "Untrusted");
if (fl == false)
{
return;
}
if (!this.validatePort('dpt'))
{
return;
}
if (pname != null){
for (n = 0; n < this.ssi_object.ssi_servers.length; n++){
if (this.ssi_object.ssi_servers[n] == null)
continue;
if (this.ssi_object.ssi_servers[n].servname == pname){
this.ssi_object.ssi_servers[n].grp = groupn;
var vm = document.getElementsByName('tsp')[0];
this.ssi_object.ssi_servers[n].tsp = vm.value;
var vm = document.getElementsByName('usp')[0];
this.ssi_object.ssi_servers[n].usp = vm.value;
var vm = document.getElementsByName('tip')[0];
this.ssi_object.ssi_servers[n].tip = vm.value;
var vm = document.getElementsByName('uip')[0];
this.ssi_object.ssi_servers[n].uip = vm.value;
this.ssi_object.ssi_servers[n].mod = mod;
var vm = document.getElementsByName('dpt')[0];
this.ssi_object.ssi_servers[n].dpt = vm.value;
vm = document.getElementsByName('uhc')[0];
this.ssi_object.ssi_servers[n].uhc = vm.checked;
vm = document.getElementsByName('thc')[0];
this.ssi_object.ssi_servers[n].thc = vm.checked;
SSI_Config.getSSI_ConfigHTML(null, false);
return ;
}
}
}
var vm = document.getElementsByName('servname')[0];
pname = vm.value;
if (pname == ""){
alert("Please specify a server name");
return;
}
for (n = 0; n < this.ssi_object.ssi_servers.length; n++){
if (this.ssi_object.ssi_servers[n] == null)
continue;
if (this.ssi_object.ssi_servers[n].servname == pname)
{
alert("A server with this name already exists");
return ;
}
}
var len = this.ssi_object.ssi_servers.length;
this.ssi_object.ssi_servers[len] = new Object();
var vm = document.getElementsByName('servname')[0];
this.ssi_object.ssi_servers[len].servname = vm.value;
this.ssi_object.ssi_servers[len].grp = groupn;
vm = document.getElementsByName('tsp')[0];
this.ssi_object.ssi_servers[len].tsp = vm.value;
vm = document.getElementsByName('usp')[0];
this.ssi_object.ssi_servers[len].usp = vm.value;
vm = document.getElementsByName('tip')[0];
this.ssi_object.ssi_servers[len].tip = vm.value;
vm = document.getElementsByName('uip')[0];
this.ssi_object.ssi_servers[len].uip = vm.value;
this.ssi_object.ssi_servers[len].mod = mod;
vm = document.getElementsByName('dpt')[0];
this.ssi_object.ssi_servers[len].dpt = vm.value;
vm = document.getElementsByName('uhc')[0];
this.ssi_object.ssi_servers[len].uhc = vm.checked;
vm = document.getElementsByName('thc')[0];
this.ssi_object.ssi_servers[len].thc = vm.checked;
SSI_Config.getSSI_ConfigHTML(null, false);
}
this.on_add_ssi_ping = function(pname)
{
var proname = (document.getElementsByName('profname')[0].value);
var retry = (document.getElementsByName('retry')[0].value);
var freq = (document.getElementsByName('freq')[0].value);
var tmo = (document.getElementsByName('tmo')[0].value);
var reexp =/^\d+$/;
if (pname != null){
for (n = 0; n < this.ssi_object.ssi_ping.length; n++){
if (this.ssi_object.ssi_ping[n] == null)
continue;
if (this.ssi_object.ssi_ping[n].pingname == pname){
if (retry == ''){
retry = "2";
}else if(!reexp.test(JsspCore.trim(retry)) ||(retry <1) || (retry> 65535)){
alert("Invalid input range for Retry Count (Range: 1-65535)");
document.getElementsByName('retry')[0].select();
return;
}else{
this.ssi_object.ssi_ping[n].retry = retry;
}
if (freq == ''){
freq = "5";
}else if(!reexp.test(JsspCore.trim(freq)) || (freq<1)||(freq> 65535)){
alert("Invalid input range for frequency (Range: 1-65535)");
document.getElementsByName('freq')[0].select();
return;
}else{
this.ssi_object.ssi_ping[n].freq = freq;
}
if (tmo == ''){
tmo = "2";
}else if(!reexp.test(JsspCore.trim(tmo)) ||(tmo < 1) || (tmo > 65535)){
alert("Invalid input range for Timeout (Range: 1-65535)");
document.getElementsByName('tmo')[0].select();
return;
}else{
this.ssi_object.ssi_ping[n].tmo = tmo;
}
SSI_Config.getSSI_ConfigHTML(null, false);
return ;
}
}
}
var vm = document.getElementsByName('profname')[0];
pname = vm.value;
if (pname == ""){
alert("Please specify a profile name");
return;
}
for (n = 0; n < this.ssi_object.ssi_ping.length; n++){
if (this.ssi_object.ssi_ping[n] == null)
continue;
if (this.ssi_object.ssi_ping[n].pingname == pname){
alert("A profile with this name already exists");
return ;
}
}
var check = true;
if (retry == ''){
retry = "2";
}else if(!reexp.test(JsspCore.trim(retry)) ||(retry <1) || (retry> 65535)){
alert("Invalid input range for Retry Count (Range: 1-65535)");
check = false;
document.getElementsByName('retry')[0].select();
return;
}
if (freq == ''){
freq = "5";
}else if(!reexp.test(JsspCore.trim(freq)) || (freq<1)||(freq> 65535)){
alert("Invalid input range for frequency (Range: 1-65535)");
check = false;
document.getElementsByName('freq')[0].select();
return;
}
if (tmo == ''){
tmo = "2";
}else if(!reexp.test(JsspCore.trim(tmo)) ||(tmo < 1) || (tmo > 65535)){
alert("Invalid input range for Timeout (Range: 1-65535)");
check = false;
document.getElementsByName('tmo')[0].select();
return;
}
if (check == true){
var len = this.ssi_object.ssi_ping.length;
this.ssi_object.ssi_ping[len] = new Object();
this.ssi_object.ssi_ping[len].pingname=proname;
this.ssi_object.ssi_ping[len].retry = retry;
this.ssi_object.ssi_ping[len].freq = freq;
this.ssi_object.ssi_ping[len].tmo = tmo;
this.ssi_object.ssi_ping[len].ngrp = "0";
}
SSI_Config.getSSI_ConfigHTML(null, false);
}
this.fill_ping_select = function(val)
{
var vm = document.getElementsByName('pingname')[0];
for (k = 0; k < this.ssi_object.ssi_ping.length; k++)
{
var pingname = this.ssi_object.ssi_ping[k].pingname;
vm.options[vm.options.length] = new Option(pingname, pingname);
if (pingname == val)
{
vm.selectedIndex = k;
}
}
WebUtil.sortOptions(vm);
}
this.fill_group_select = function(val)
{
var vm = document.getElementsByName('groupsel')[0];
vm.options[vm.options.length] = new Option("", "");
vm.selectedIndex = 0;
for (k = 0; k < this.ssi_object.ssi_groups.length; k++)
{
if (this.ssi_object.ssi_groups[k]==null)
continue;
var groupname = this.ssi_object.ssi_groups[k].name;
vm.options[vm.options.length] = new Option(groupname, groupname);
if (groupname == val)
{
vm.selectedIndex = k + 1;
}
}
WebUtil.sortOptions(vm);
}
this.fill_server_mode_select = function(val)
{
var vm = document.getElementsByName('modesel')[0];
var modes = new Array("bridge", "nat", "route");
var i;
for (i = 0; i < modes.length; i++)
{
vm.options[vm.options.length] = new Option(modes[i], modes[i]);
if (modes[i] == val)
{
vm.selectedIndex = i;
}
}
WebUtil.sortOptions(vm);
this.setModeVals(val);
}
this.setModeVals = function(val)
{
if(null == val || "" == val)
val= document.getElementsByName("modesel")[0].value
var tip= document.getElementsByName("tip")[0];
var uip= document.getElementsByName("uip")[0];
var tsp= document.getElementsByName("tsp")[0];
var usp= document.getElementsByName("usp")[0];
var thc= document.getElementsByName("thc")[0];
var uhc= document.getElementsByName("uhc")[0];
var dpt= document.getElementsByName("dpt")[0];
var pname= document.getElementsByName("servname")[0];
for (n = 0; n < this.ssi_object.ssi_servers.length; n++)
{
if (this.ssi_object.ssi_servers[n] == null)
continue;
if (this.ssi_object.ssi_servers[n].servname == pname.value)
{
tip.value=this.ssi_object.ssi_servers[n].tip;
uip.value=this.ssi_object.ssi_servers[n].uip;
tsp.value=this.ssi_object.ssi_servers[n].tsp;
usp.value=this.ssi_object.ssi_servers[n].usp;
thc.checked=this.ssi_object.ssi_servers[n].thc;
uhc.checked=this.ssi_object.ssi_servers[n].uhc;
dpt.value=this.ssi_object.ssi_servers[n].dpt;
}
}
if(val == "bridge") {
WebUtil.disableTextField(tip);
WebUtil.disableTextField(uip);
WebUtil.enableTextField(tsp);
WebUtil.enableTextField(usp);
WebUtil.disableTextField(dpt);
thc.disabled= true;
uhc.disabled= true;
} else if(val == "route") {
WebUtil.enableTextField(tip);
WebUtil.enableTextField(uip);
WebUtil.disableTextField(tsp);
WebUtil.disableTextField(usp);
WebUtil.disableTextField(dpt);
thc.disabled= false;
uhc.disabled= false;
} else if(val == "nat") {
WebUtil.enableTextField(tip);
WebUtil.disableTextField(uip);
WebUtil.disableTextField(tsp);
WebUtil.disableTextField(usp);
WebUtil.enableTextField(dpt);
thc.disabled= false;
uhc.disabled= true;
}
}
this.on_ssi_group_add = function(pname)
{
var tableHTML = "<DIV id=titlenbuttons>";
if (pname == null)
tableHTML +=
"<H2 class=sectiontitle align=\"left\"><em>Security > External Services Interface > External Servers > </em> Add Server Group</H2>";
else
tableHTML +=
"<H2 class=sectiontitle align=\"left\"><em>Security > External Services Interface > External Servers > </em> Edit Server Group (" + JsspCore.sgmlEntityEncode(pname) + ")</H2>";
tableHTML +=
"<DIV id=toppagebuttons><INPUT class=button onclick=\"SSI_Config.getSSI_ConfigHTML(null,false)\" type=button value=\"&laquo; Back\"></DIV></DIV>";
tableHTML +=
"<div id='sectioncontent' class='genericcontainer'><table class='datatable'><tbody><tr>";
tableHTML +=
"<tr class=\"darkrow\"><td class='labelcell'>Group Name</td>";
var pinger = '';
if (pname != null)
{
for (n = 0; n < this.ssi_object.ssi_groups.length; n++)
{
if (this.ssi_object.ssi_groups[n] == null)
continue;
if (this.ssi_object.ssi_groups[n].name == pname)
{
pinger = this.ssi_object.ssi_groups[n].pinger;
}
}
}
tableHTML +=
"<td><input type=\"text\" length=\"10\" maxlength=128 name=\'groupname\'";
if (pname != null)
tableHTML += " value='" + pname + "' disabled";
tableHTML += "></td> </tr>";
tableHTML +=
"<tr class=\"lightrow\"><td class='labelcell'>Health-Check Profile</td>";
tableHTML += "<td><select name=\'pingname\'></select>";
tableHTML += "</table><p> </p>";
tableHTML +=
"<div align=\"right\"><input type=\"button\" value=\" Done\" class=\"button\" onClick=\"SSI_Config.on_add_ssi_group('" + pname + "')\"></div>";
var vm = WebUtil.show('displayArea', true);
vm.innerHTML = tableHTML;
SSI_Config.fill_ping_select(pinger);
}
this.on_ssi_server_add = function(pname)
{
var tableHTML = "<DIV id=titlenbuttons>";
if (pname == null)
tableHTML +=
"<H2 class=sectiontitle align=\"left\"><em>Security > External Services Interface > External Servers > </em> Add Server </H2>";
else
tableHTML +=
"<H2 class=sectiontitle align=\"left\"><em>Security > External Services Interface > External Servers > </em> Edit Server (" + JsspCore.sgmlEntityEncode(pname) + ")</H2>";
tableHTML +=
"<DIV id=toppagebuttons><INPUT class=button onclick=\"SSI_Config.getSSI_ConfigHTML(null,false)\" type=button value=\"&laquo; Back\"></DIV></DIV>";
tableHTML +=
"<div id='sectioncontent' class='genericcontainer'><table class='datatable'><tbody><tr>";
tableHTML +=
"<tr class=\"darkrow\"><td class='labelcell'>Server Name</td>";
var groupn = '';
var mname = '';
var tip = '';
var uip = '';
var tsp = '';
var usp = '';
var dpt = '';
var uhc = false;
var thc = false;
if (pname != null)
{
for (n = 0; n < this.ssi_object.ssi_servers.length; n++)
{
if (this.ssi_object.ssi_servers[n] == null)
continue;
if (this.ssi_object.ssi_servers[n].servname == pname)
{
groupn = this.ssi_object.ssi_servers[n].grp;
mname = this.ssi_object.ssi_servers[n].mod;
tip = this.ssi_object.ssi_servers[n].tip;
if (tip == "-")
{
tip = '';
}
uip = this.ssi_object.ssi_servers[n].uip;
if (uip == "-")
{
uip = '';
}
tsp = this.ssi_object.ssi_servers[n].tsp;
if (tsp == "-/-" || tsp == "-/-/-")
{
tsp = '';
}
usp = this.ssi_object.ssi_servers[n].usp;
if (usp == "-/-" || usp == "-/-/-")
{
usp = '';
}
dpt = this.ssi_object.ssi_servers[n].dpt;
if (dpt == "0")
{
dpt = '';
}
uhc = this.ssi_object.ssi_servers[n].uhc;
thc = this.ssi_object.ssi_servers[n].thc;
break;
}
}
}
tableHTML += "<td>";
tableHTML += "<input type=\"text\" length=\"10\" maxlength=128 name='servname' ";
if (pname != null) {
tableHTML += "value='" + pname + "'  style='background-color:"+
WebUtil.disabledColor+ "' ";
}
tableHTML += "></td> </tr>";
tableHTML +=
"<tr class=\"lightrow\"><td class='labelcell'>Server Group</td>";
tableHTML += "<td><select name=\'groupsel\'></select>";
tableHTML +=
"<tr class=\"lightrow\"><td class='labelcell'>Server Mode</td>";
tableHTML += "<td><select name=\'modesel\' onChange='SSI_Config.setModeVals()'></select></td></tr>";
tableHTML +=
"<tr class=\"darkrow\"><td class='labelcell'>Trusted IP Address</td>";
tableHTML +=
"<td><input type=\"text\" length=\"18\" maxlength=18 name='tip' value=\"" + tip + "\"></td><td><input type=checkbox class='radiocheckbox' name='thc'>Health-Check</td></tr>";
tableHTML +=
"<tr class=\"darkrow\"><td class='labelcell'>Untrusted IP Address</td>";
tableHTML +=
"<td><input type=\"text\" length=\"18\" maxlength=18 name='uip' value=\"" + uip + "\"></td><td><input type=checkbox class='radiocheckbox' name='uhc'>Health-Check</td></tr>";
tableHTML +=
"<tr class=\"darkrow\"><td class='labelcell'>Trusted Port</td>";
tableHTML +=
"<td><input type=\"text\" length=\"18\" maxlength=18 name='tsp' value=\"" + tsp + "\"></td></tr>";
tableHTML +=
"<tr class=\"darkrow\"><td class='labelcell'>Untrusted Port</td>";
tableHTML +=
"<td><input type=\"text\" length=\"18\" maxlength=18 name='usp' value=\"" + usp + "\"></td></tr>";
tableHTML += "</table><p> </p>";
tableHTML +=
"<tr class=\"darkrow\"><td class='labelcell'>NAT Destination Port</td>";
tableHTML +=
"<td><input type=\"text\" length=\"18\" maxlength=18 name='dpt' value=\"" + dpt + "\"></td></tr>";
tableHTML += "</table><p> </p>";
tableHTML += "<div align=\"right\"><input type=\"button\" value=\" Done\" class=\"button\" onClick=\"SSI_Config.on_add_ssi_server('" + pname + "')\"></div>";
var vm = WebUtil.show('displayArea', true);
vm.innerHTML = tableHTML;
var vm = document.getElementsByName('uhc')[0];
vm.checked = uhc;
vm = document.getElementsByName('thc')[0];
vm.checked = thc;
SSI_Config.fill_group_select(groupn);
if (pname == null)
{
SSI_Config.fill_server_mode_select("");
}
else
{
SSI_Config.fill_server_mode_select(mname);
}
}
this.on_ssi_ping_edit = function(pname)
{
var tableHTML = "<DIV id=titlenbuttons>";
if (pname == null)
tableHTML +=
"<H2 class=sectiontitle align=\"left\"><em>Security > External Services Interface > External Servers > </em> Add Profile </H2>";
else
tableHTML +=
"<H2 class=sectiontitle align=\"left\"><em>Security > External Services Interface > External Servers > </em> Edit Profile (" + JsspCore.sgmlEntityEncode(pname) + ")</H2>";
tableHTML +=
"<DIV id=toppagebuttons><INPUT class=button onclick=\"SSI_Config.getSSI_ConfigHTML(null,false)\" type=button value=\"&laquo; Back\"></DIV></DIV>";
tableHTML +=
"<div id='sectioncontent' class='genericcontainer'><table class='datatable'><tbody><tr>";
tableHTML +=
"<tr class=\"darkrow\"><td class='labelcell'>Profile Name</td>";
var tmo = '';
var retry = '';
var freq = '';
if (pname != null)
{
for (n = 0; n < this.ssi_object.ssi_ping.length; n++)
{
if (this.ssi_object.ssi_ping[n] == null)
continue;
if (this.ssi_object.ssi_ping[n].pingname == pname)
{
tmo = this.ssi_object.ssi_ping[n].tmo;
retry = this.ssi_object.ssi_ping[n].retry;
freq = this.ssi_object.ssi_ping[n].freq;
break;
}
}
}
tableHTML +=
"<td><input type=\"text\" length=\"10\" maxlength=128 name='profname'";
if (pname != null)
tableHTML += " value='" + pname + "' disabled";
tableHTML += "></td> </tr>";
tableHTML +=
"<tr class=\"darkrow\"><td class='labelcell'>Frequency (secs)</td>";
tableHTML +=
"<td><input type=\"text\" length=\"5\" maxlength=5 name='freq' value=\"" + freq + "\"></td></tr>";
tableHTML +=
"<tr class=\"darkrow\"><td class='labelcell'>Timeout (secs)</td>";
tableHTML +=
"<td><input type=\"text\" length=\"5\" maxlength=5 name='tmo' value=\"" + tmo + "\"></td></tr>";
tableHTML +=
"<tr class=\"darkrow\"><td class='labelcell'>Retry Count</td>";
tableHTML +=
"<td><input type=\"text\" length=\"5\" maxlength=5 name='retry' value=\"" + retry + "\"></td></tr>";
tableHTML += "</table><p> </p>";
tableHTML +=
"<div align=\"right\"><input type=\"button\" value=\" Done\" class=\"button\" onClick=\"SSI_Config.on_add_ssi_ping('" + JsspCore.sgmlEntityEncode(pname) + "')\"></div>";
var vm = WebUtil.show('displayArea', true);
vm.innerHTML = tableHTML;
}
this.cancel = function()
{
this.getSSI_HTML();
if(document.getElementById('rtable'))
initRTbl();
this.rcommands = [];
}
this.on_ssi_ping_delete = function(pingname)
{
if (!confirm("Are you sure you want to delete the Health-check profile?"))
{
return;
}
for (n = 0; n < this.ssi_object.ssi_groups.length; n++)
{
if (this.ssi_object.ssi_groups[n] != null &&
this.ssi_object.ssi_groups[n].pinger == pingname)
{
alert("Health-Check Profile \"" + pingname + "\"" +
" cannot be deleted since it is assigned to group \"" +
this.ssi_object.ssi_groups[n].name + "\"");
return;
}
}
for (n = 0; n < this.ssi_object.ssi_ping.length; n++)
{
if (this.ssi_object.ssi_ping[n] == null)
continue;
if (this.ssi_object.ssi_ping[n].pingname == pingname)
{
this.ssi_object.ssi_ping[n] = null;
break;
}
}
SSI_Config.getSSI_ConfigHTML(null, false);
}
}
SSI_Config = new SSI_Config();
