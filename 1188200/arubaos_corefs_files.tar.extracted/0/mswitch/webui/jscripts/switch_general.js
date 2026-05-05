function swlocation() {
this.getLocNode = function () {
var cmd = "show location";
var xDoc = WebUtil.execXml(WebUtil.execCommandContextXml + "?" + cmd);
var dataNode = (xDoc) ? WebUtil.getResult(xDoc) : null;
var error = "";
if ((error = WebUtil.isError(dataNode))) {
alert(error);
return;
}
return dataNode;
}
this.getLocObj = function () {
this.obj = new Object();
var node = this.getLocNode();
var dataNode = node.getElementsByTagName("data");
for (var i = 0; i < dataNode.length; i++) {
if (dataNode[i].attributes[0].nodeValue == "Location") {
this.obj.loc = dataNode[i].firstChild.nodeValue;
}
}
}
this.showLoc = function () {
this.getLocObj();
var str = "";
str = "<div id='switch-location' class='genericcontainer'>";
str += "<div class='containerheader' align='left'><h3>" + WebUtil.switchKeyword + " Location</h3></div>";
str += "<table class='datatable'><tbody>";
str += "<tr><td width='30%' class='labelcell'>Location</td><td>";
str += "<input type='text' name='swlocation' value='" + this.obj.loc + "' /></td></tr>";
str += "</tbody></table>";
str += "</div>";
return str;
}
this.buildCmd = function (isView) {
var cmd = "";
var nloc = document.getElementsByName("swlocation")[0];
var nlocval = JsspCore.trim(nloc.value);
if (nlocval == null) {
cmd = "no location";
} else {
if (nlocval != this.obj.loc) cmd = "location \"" + (!isView ? WebUtil.fixpasswdCMD(nloc.value) : nloc.value) + "\"";
}
return cmd;
}
}
function switch_uplink() {
this.model = WebUtil.getSwitchModel();
this.uplink = new uplink_mgr();
this.uplinksel = {
"cell": "Cellular",
"wired": "Wired"
};
this.initflag = false, this.uplinkflag = false;
this.init = function(forceinit) {
if (this.init_flag == false && force_init == null) return;
this.uplink.init();
this.init_flag = true;
}
this.showSrcIpAddr = function(vrows, mstr, vdata, read_only, no_none) {
var j = 0,
str = "",
optstr = "",
type = "",
dynamic_vlan = 0;
optstr = WebUtil.isUSBCapable(this.model) ? "" : " (optional)";
if (vdata != null) {
for (j = 0; j < vdata.length; j++) {
if (vdata[j].match(/(.*) is enabled on VLAN (.*)/)) {
type = RegExp.$1;
dynamic_vlan = parseInt(RegExp.$2);
}
}
}
str = "<tr><td class='labelcell' width='30%'>Source IP Address" + optstr + "</td><td>";
if (read_only) {
str += "n/a";
} else {
str += "<select name='src_ipaddr_uplink' " + (mstr && mstr == "Local" ? "" : "disabled");
str += (!WebUtil.isUSBCapable()) ? " onChange='layer23.setIPsecFlag()'" : "";
str += ">";
if(!no_none){
str += "<option value=''>--NONE--</option>";
}
for (var i = 0; i < vrows.length; i++) {
var ipaddr = "",
netmask = "",
label = "",
ipnetmask = vrows[i]["IPAddress"];
var vlanid = vrows[i]["VlanId"];
if (dynamic_vlan > 0 && parseInt(vlanid) == dynamic_vlan) {
label = vlanid + " (" + type + ")";
str += "<option value='" + vlanid + "'>" + label + "</option>";
} else if (!ipnetmask.match(/N\/A/) && !ipnetmask.match(/unassigned\/unassigned/)) {
if (ipnetmask.match(/(.*)\/(.*)/)) {
ipaddr = RegExp.$1;
netmask = RegExp.$2;
}
label = vlanid + " (" + ipaddr + ")";
str += "<option value='" + vlanid + "'>" + label + "</option>";
}
}
str += "</select>";
}
str += "</td></tr>";
return str;
}
this.show = function(mstr, read_only) {
var str = "";
if (WebUtil.isUSBCapable(this.model) == true) {
this.init();
var i = 0,
vrows = this.uplink.vlans["Vlan Status"].row,
vdata = this.uplink.vlans["data"],
uplinkStatusData = this.uplink.val.data[0],
uplinkHealthStatusData = this.uplink.val.data[1],
healthIPFqdnData = this.uplink.val.data[2] ? this.uplink.val.data[2] : "",
healthIPFqdn = "",
ulEnable = '',
ulDisable = 'checked',
hcIPSelect = '',
hcFQDNSelect = '',
ulHealthEnable = '',
ulHealthDisable = 'checked',
cell_prio = this.uplink.val.cell_prio,
wired_prio  = this.uplink.val.wired_prio;
if(uplinkStatusData.match(/Enabled/g)){
ulEnable = 'checked';
ulDisable = '';
}
if(uplinkHealthStatusData.match(/Enabled/g)){
ulHealthEnable = 'checked';
ulHealthDisable = '';
}
if(healthIPFqdnData) {
var RegExphealthIPFqdn = /uplink health-check ip\/fqdn:\s(.*)/;
healthIPFqdn = healthIPFqdnData.toLowerCase().match(new RegExp(RegExphealthIPFqdn))[1].split("(")[0];
healthIPFqdn = healthIPFqdn.trim();
}
if(healthIPFqdn && WebUtil.validateIP(healthIPFqdn) == ""){
hcIPSelect = 'checked';
hcFQDNSelect = '';
} else if( healthIPFqdn ) {
hcIPSelect = '';
hcFQDNSelect = 'checked';
}
str +=  "<div class='containerheader' align='left'><h3>";
str +=  "Uplink</h3></div>";
str +=  "<div class='genericcontainer tablecontainer'>";
str +=  "<table class='datatable'><tbody>";
str +=  "<tr align='left'><td width=30% class='labelcell'>Uplink Enabled</td><td><input type=\"radio\" class='radiocheckbox' name=\"uplink_status\" value=\"Enabled\" "+ ulEnable +">Yes<input type=\"radio\" class='radiocheckbox' name=\"uplink_status\" value=\"Disabled\" "+ulDisable+"> No</td></tr>";
str +=  "<tr><td class=\"labelcell\">Default Wired Priority</td><td><input type=\"text\" name=\"def_wired_priority\"  value=\""+ wired_prio +"\" ></td></tr>";
str +=  "<tr><td class=\"labelcell\">Default Cellular Priority</td><td><input type=\"text\" name=\"def_cell_priority\"  value=\""+ cell_prio +"\" ></td></tr>";
str += "<tr align='left'>";
str += "<td width=30% class='labelcell'>Uplink Health-Check Enabled</td>";
str += "<td><input type=\"radio\" class='radiocheckbox' name=\"uplink_health_status\" value=\"Enabled\" "+ ulHealthEnable +" onclick=\"layer23.healthCheckSettings(this.value)\">Yes";
str += "<input type=\"radio\" class='radiocheckbox' name=\"uplink_health_status\" value=\"Disabled\" "+ulHealthDisable+"  onclick=\"layer23.healthCheckSettings(this.value)\"> No</td>";
str += "</tr>";
str += '<tr><td width="30%" class="labelcell"> IP/FQDN of remote host</td>';
str += '<td><input type="radio" value="ip" name="healthCheckIpOrFqdn" '+hcIPSelect+'> IP&nbsp;&nbsp;&nbsp;';
str += '<input type="radio" value="fqdn" name="healthCheckIpOrFqdn" '+hcFQDNSelect+'> FQDN&nbsp;&nbsp;&nbsp;<br/>';
str += '<input type="text" id="healthChkIpFqdn" value='+healthIPFqdn+'></td></tr>';
str +=  "</tbody></table>";
str +=  "</div>";
str +=  "<div class='genericcontainer tablecontainer' id='uplink-table-cnt'>";
str += this.showUplinkTable();
str +=  "</div>";
var probName="";
var modeOptVal="";
var helthCheckFrequency="";
var helthCheckRetries="";
var helthCheckBurstsize="";
if(WebUtil.getBuildType(this.model)!=="grenache"){
var probName = this.uplink.probe["IP Probe Entries"]["row"][0][this.uplink.probe["IP Probe Entries"]["header"][0]];
var modeOptVal = this.uplink.probe["IP Probe Entries"]["row"][0][this.uplink.probe["IP Probe Entries"]["header"][1]];
var helthCheckFrequency = this.uplink.probe["IP Probe Entries"]["row"][0][this.uplink.probe["IP Probe Entries"]["header"][2]];
var helthCheckRetries = this.uplink.probe["IP Probe Entries"]["row"][0][this.uplink.probe["IP Probe Entries"]["header"][3]];
var helthCheckBurstsize = this.uplink.probe["IP Probe Entries"]["row"][0][this.uplink.probe["IP Probe Entries"]["header"][4]];
}
var modeOptArr = ['ping'];
var modeOpt = "";
for(var m = 0; m < modeOptArr.length; m++){
var modeSelected = modeOptVal.toLowerCase() == modeOptArr[m] ? "selected = 'selected'" : "";
modeOpt += "<option "+modeSelected+" value="+modeOptArr[m]+">"+modeOptArr[m]+"</option>";
}
var hcSettingsShow = (ulHealthEnable && (WebUtil.getBuildType(this.model)!=="grenache")) ? "display:block;" : "display: none;";
str += "<div id='healthCheckSettings' style=\""+hcSettingsShow+"\"><div class='containerheader'><h3>Health Check Settings</h3></div>";
str +=  "<div class='genericcontainer tablecontainer'>";
str += '<table class="datatable"><tbody>';
str += '<tr><td width="30%" class="labelcell">Probe Mode</td>';
str += '<td><select id="probmode">'+modeOpt+'</select></td></tr>';
str += '<tr><td width="30%" class="labelcell">Probe Interval (sec)</td>';
str += '<td><input type="text" id="probInterval" value='+helthCheckFrequency+'></td></tr>';
str += '<tr><td width="30%" class="labelcell">Packet Burst Per Probe</td>';
str += '<td><input type="text" id="probPocketBrust" value='+helthCheckBurstsize+'></td></tr>';
str += '<tr><td width="30%" class="labelcell">Probe Retries</td>';
str += '<td><input type="text" id="wanretries" value='+helthCheckRetries+'></td></tr>';
str += '</tbody></table>';
str += "</div></div>";
} else {
this.uplink.val = {
"row": "",
"header": ""
};
this.uplink.vlans = GrHelper.getData("show vlan status");
vrows = this.uplink.vlans["Vlan Status"].row;
str = this.showSrcIpAddr(vrows, mstr, null, read_only);
}
return str;
}
this.showUplinkTable = function(){
var str = '',
uplinkTable = this.uplink.val["Uplink Management Table"],
hl = uplinkTable.header.length,
rl = uplinkTable.row.length,
m,
n,
key,
id;
str +=  "<table class='datatable zebrastrip' id='uplink-mgmt-table'><tbody>";
str +=  "<tr>";
for(m=0; m<hl; m++){
if( uplinkTable["header"][m] !== 'Id'){
str +=  "<th>" + uplinkTable["header"][m] + "</th>";
}
}
str += '<th>Actions</th>';
str +=  "</tr>";
if(rl > 0){
for(n=0; n<rl; n++){
if(!uplinkTable["row"][n].flag.is_deleted){
str +=  "<tr>";
for(m=0; m<hl; m++){
key =  uplinkTable["header"][m];
if( uplinkTable["header"][m] !== 'Id'){
str +=  "<td>" + uplinkTable["row"][n][key] + "</td>";
}
}
id = uplinkTable["row"][n]["Properties"];
str += "<td valign=\"center\" class=\"actionscell\"> <input type=\"button\" value=\" Delete \" onclick=\"layer23.swUplink.deleteUplink('"+ id +"')\" class=\"button\">  </td>";
str +=  "</tr>";
}
}
} else {
str += '<tr><td colspan="'+ (hl + 1) +'">None found</td></tr>';
}
str += "<tr class=\"datatableplaintr\"><td  colspan=\""+ (hl + 1) +"\">";
str += "<div id=\"addNewUplink\" >"+ this.getAddNewUplinkBtn()+"</div>";
str += "</td></tr>";
str +=  "</tbody></table>";
return str;
}
this.onAddNewUplink = function(){
var ul = document.getElementById('addNewUplink'),
str = ''
i = 0,
vrows = this.uplink.vlans["Vlan Status"].row,
vdata = this.uplink.vlans["data"],
selected = "";
str +=  "<table class='datatable datatableplain'><tbody>";
str += this.showSrcIpAddr(vrows, 'Local', vdata, false, true);
str += "<tr><td class=\"labelcell\" width='30%'>Uplink Priority</td><td><input type=\"text\" name=\"uplink_priority\"  value=\"\" ></td></tr>";
str += "<tr><td>&nbsp;</td><td>";
str += "<input type=\"button\" class=\"button\" value=\" Add \" onclick=\"layer23.swUplink.onAddUplink()\">&nbsp;";
str += "<input type=\"button\" class=\"button\" value=\" Cancel \" onclick=\"layer23.swUplink.onCancelAddUplink()\">";
str += "</td></tr>";
str += "</tbody></table>";
ul.innerHTML = str;
}
this.enableDisableSourceIp = function(){
var pu = document.getElementsByName("pri_uplink")[0];
var sip = document.getElementsByName("src_ipaddr_uplink")[0];
if (pu.options[pu.selectedIndex].value == "wired") {
sip.disabled = false;
sip.style.backgroundColor = WebUtil.enabledColor;
} else {
sip.disabled = true;
sip.style.backgroundColor = WebUtil.disabledColor;
}
}
this.onAddUplink = function(){
var pu = document.getElementsByName("pri_uplink")[0],
ul_type = "wired",
sip = document.getElementsByName("src_ipaddr_uplink")[0],
vlanId,
wired_prio,
uplinkContainer = document.getElementById('uplink-table-cnt');
if(ul_type === 'wired'){
vlanId = sip.options[sip.selectedIndex].value;
wired_prio  = document.getElementsByName("uplink_priority")[0].value;
if(this.validateUplinkPriority(wired_prio).length > 0){
wired_prio = this.uplink.val.wired_prio;
}
this.uplink.val["Uplink Management Table"].row.push({
Id: "",
Priority: wired_prio,
Properties: "vlan "+ vlanId,
Reachability: "",
State: "",
Status: "",
"Uplink Type": "Wired",
flag: {"is_added": true, "is_deleted":false, "is_edited": false}
});
uplinkContainer.innerHTML = this.showUplinkTable();
}
}
this.onCancelAddUplink = function(){
var ul = document.getElementById('addNewUplink');
ul.innerHTML = this.getAddNewUplinkBtn();
}
this.getAddNewUplinkBtn = function(){
return "<input type=\"button\" onclick=\"layer23.swUplink.onAddNewUplink()\" value=\" New \" class=\"button\">";
}
this.deleteUplink = function(id){
if (!confirm("Are you sure you want to delete this Uplink?")) return;
var uplinkTable = this.uplink.val["Uplink Management Table"],
i,
l = 0,
key,
uplinkContainer,
is_added = false;
if(!uplinkTable ||  !uplinkTable.row){
return;
}
l = uplinkTable["row"].length;
for (i=0; i<l; i++){
if(!uplinkTable["row"][i].flag.is_deleted){
if(uplinkTable["row"][i]["Properties"] === id){
is_added = uplinkTable["row"][i].flag.is_added;
uplinkTable["row"][i].flag = {"is_added":is_added, "is_edited":false, "is_deleted":true};
uplinkContainer = document.getElementById('uplink-table-cnt');
uplinkContainer.innerHTML = this.showUplinkTable();
break;
}
}
}
}
this.validateUplinkPriority = function(val){
var msg = "Priority must be between 1 and 255";
if(isNaN(val) || val < 1 || val > 255  ){
return msg;
}
return "";
}
this.post_load = function() {
}
this.post_load_ng = function(vlanid) {
var src_ipaddr = document.getElementsByName("src_ipaddr_uplink")[0];
this.select_helper(src_ipaddr, vlanid, true);
}
this.post_pri_uplink_load = function(pri_uplink, sec_uplink) {
var i = 0,
suo = sec_uplink.options,
prival = pri_uplink.options[pri_uplink.selectedIndex].value;
suo.length = 0;
if (prival == "wired") {
suo[suo.length] = new Option("None", "");
for (i in this.uplinksel) {
if (i == "wired") continue;
suo[suo.length] = new Option(this.uplinksel[i], this.uplinksel[i].toLowerCase());
}
} else if (prival == "cellular") {
for (i in this.uplinksel) {
if (i == "cell") continue;
suo[suo.length] = new Option(this.uplinksel[i], this.uplinksel[i].toLowerCase());
}
}
}
this.onChangeUplinkType = function(is_primary) {
var pu = document.getElementsByName("pri_uplink")[0];
var su = document.getElementsByName("sec_uplink")[0];
var sip = document.getElementsByName("src_ipaddr_uplink")[0];
if (is_primary) {
this.post_pri_uplink_load(pu, su);
}
if (pu.options[pu.selectedIndex].value == "wired" || su.options[su.selectedIndex].value == "wired") {
sip.disabled = false;
sip.style.backgroundColor = WebUtil.enabledColor;
} else {
sip.disabled = true;
sip.style.backgroundColor = WebUtil.disabledColor;
}
}
this.select_helper = function(vm, sval, isint) {
var i = 0;
if (sval == null || sval.length == 0) {
vm.selectedIndex = 0;
vm.options[0].selected = true;
} else {
for (i = 0; i < vm.options.length; i++) {
if (isint) {
if (parseInt(vm.options[i].value) == parseInt(sval)) {
vm.selectedIndex = i;
vm.options[i].selected = true;
}
} else {
if (vm.options[i].value == sval) {
vm.selectedIndex = i;
vm.options[i].selected = true;
}
}
}
}
return;
}
this.getResult = function(res, clr) {
var tableHTML = "";
tableHTML += "<table>"
tableHTML += "<tr><td><font color='" + clr + "'>" + res + "</font>";
tableHTML += "</td></tr>";
tableHTML += "</table>";
var result = WebUtil.show('result', true);
result.innerHTML = tableHTML;
WebUtil.stopWait();
}
this.buildCommand = function(view) {
var pu = document.getElementsByName("pri_uplink")[0],
sip = document.getElementsByName("src_ipaddr_uplink")[0],
new_wired_prio = document.getElementsByName("def_wired_priority")[0].value,
new_cell_prio = document.getElementsByName("def_cell_priority")[0].value,
rcmd = new Array(),
value = this.uplink.val,
uplink_status = document.getElementsByName("uplink_status"),
healthChkIpFqdn_old = value.data[2] ? value.data[2].toLowerCase().match(new RegExp(/uplink health-check ip\/fqdn:\s(.*)/))[1].split("(")[0].trim() : "",
healthCheckIpOrFqdnOpt = document.getElementsByName("healthCheckIpOrFqdn"),
healthChkIpFqdn_new = document.getElementById("healthChkIpFqdn").value,
probmode_old = document.getElementById("probmode").value,
probmode_new = "",
probInterval_new = document.getElementById("probInterval").value,
probPocketBrust_new = document.getElementById("probPocketBrust").value,
wanretries_new = document.getElementById("wanretries").value,
i = 0,
vlanid = "",
tblname = "Uplink Management Table",
tblrow = value[tblname].row,
setprio = "",
tblhdr = value[tblname].header,
wpriocmd = "uplink wired priority ",
wvlancmd = "uplink wired vlan ",
cpriocmd = "uplink cellular priority ",
uplink_status_cmd = {Enabled: "uplink enable",Disabled: "uplink disable"},
uplink_health_status_cmd = {Enabled: "uplink health-check enable",Disabled: "uplink health-check disable"},
uplinkTable = value["Uplink Management Table"],
uplink_status_oldval,
uplink_status_newval,
uplink_health_status_oldval,
uplink_health_status_newval,
i,l,
j,m,
y,z,
ul_type,
sip_val,
old_cell_prio = value.cell_prio,
old_wired_prio = value.wired_prio,
flag;
var probmode_old="",
probInterval_old="",
probPocketBrust_old="",
wanretries_old="";
if(WebUtil.getBuildType(WebUtil.getSwitchModel())!=="grenache"){
probmode_old = this.uplink.probe["IP Probe Entries"]["row"][0][this.uplink.probe["IP Probe Entries"]["header"][1]];
probInterval_old = this.uplink.probe["IP Probe Entries"]["row"][0][this.uplink.probe["IP Probe Entries"]["header"][2]];
probPocketBrust_old = this.uplink.probe["IP Probe Entries"]["row"][0][this.uplink.probe["IP Probe Entries"]["header"][4]];
wanretries_old = this.uplink.probe["IP Probe Entries"]["row"][0][this.uplink.probe["IP Probe Entries"]["header"][3]];
}
var uplink_health_status = document.getElementsByName("uplink_health_status");
if(new_wired_prio != old_wired_prio){
flag = this.validateUplinkPriority(new_wired_prio);
if(new_wired_prio==""){
rcmd.push("no uplink wired priority");
}
else{
if(flag.length>0){
this.getResult("Default Wired Priority: "+ flag, "red");
}
else {
rcmd.push("uplink wired priority " + new_wired_prio);
}
}
}
if(new_cell_prio != old_cell_prio){
flag = this.validateUplinkPriority(new_cell_prio);
if(new_cell_prio == ""){
rcmd.push("no uplink cellular priority");
}
else{
if(flag.length>0){
this.getResult("Default Cellular Priority: "+ flag, "red");
}
else {
rcmd.push("uplink cellular priority " + new_cell_prio);
}
}
}
l = uplink_status.length;
for(i=0; i<l; i++){
if(uplink_status[i].checked){
uplink_status_newval = uplink_status[i].value;
break;
}
}
for(var i = 0; i < healthCheckIpOrFqdnOpt.length; i++) {
if(healthCheckIpOrFqdnOpt[i].checked){
healthCheckIpOrFqdn_new = healthCheckIpOrFqdnOpt[i].value;
break;
}
}
uplink_status_oldval = WebUtil.trimString(value.data[0].split(/Uplink Manager:(.*)/g)[1]);
if(uplink_status_newval && uplink_status_oldval !== uplink_status_newval){
rcmd.push(uplink_status_cmd[uplink_status_newval]);
}
y = uplink_health_status.length;
for(z=0; z<y; z++){
if(uplink_health_status[z].checked){
uplink_health_status_newval = uplink_health_status[z].value;
break;
}
}
uplink_health_status_oldval = WebUtil.trimString(value.data[1].split(/Uplink Health-check:(.*)/g)[1]);
if(uplink_health_status_newval && uplink_health_status_oldval !== uplink_health_status_newval){
rcmd.push(uplink_health_status_cmd[uplink_health_status_newval]);
}
var healthChkIpFqdn = "";
if(healthChkIpFqdn_new !="") {
for(var i = 0; i < healthCheckIpOrFqdnOpt.length; i++) {
if(healthCheckIpOrFqdnOpt[i].checked) {
healthChkIpFqdn = healthCheckIpOrFqdnOpt[i].value;
break;
}
}
}
flag = "";
if(healthChkIpFqdn_new != "" && healthChkIpFqdn == "") {
flag += "Uplink IP/FQDN of remote host: Please select WAN health check IP/FQDN.<br/>";
} else if(healthChkIpFqdn_new != "" && healthChkIpFqdn == "ip") {
var validIp = WebUtil.validateIP(healthChkIpFqdn_new);
if(validIp.length) {
flag += "Uplink IP/FQDN of remote host: "+validIp+"<br/>";
}
}
if(uplink_health_status_newval != "Disabled") {
if(probInterval_new && (isNaN( probInterval_new ) || probInterval_new < 10 || probInterval_new > 3600)){
flag += "Probe Interval (sec): Please enter frequency <10-3600><br/>";
}
if(probPocketBrust_new && (isNaN( probPocketBrust_new ) || probPocketBrust_new < 1 || probPocketBrust_new > 16)){
flag += "Packet Burst Per Probe: Please enter burst-size <1-16><br/>";
}
if(wanretries_new && (isNaN( wanretries_new ) || wanretries_new < 1 || wanretries_new > 255)){
flag += "Probe Retries: Please enter Retry count <1-255><br/>";
}
}
if(flag.length) {
this.getResult(flag, "red");
} else {
if(healthChkIpFqdn_new == "" && healthChkIpFqdn_new != healthChkIpFqdn_old) {
rcmd.push("no uplink health-check ip");
} else if(healthChkIpFqdn_new != "" && healthChkIpFqdn_new != healthChkIpFqdn_old) {
rcmd.push("uplink health-check ip '"+healthChkIpFqdn_new+"'");
}
if(uplink_health_status_newval != "Disabled") {
if(probInterval_new == "" && probInterval_new != probInterval_old) {
rcmd.push("ip probe default no frequency");
} else if(probInterval_new != "" && probInterval_new != probInterval_old) {
rcmd.push("ip probe default frequency "+probInterval_new);
}
if(probPocketBrust_new == "" && probPocketBrust_new != probPocketBrust_old) {
rcmd.push("ip probe default no burst-size");
} else if(probPocketBrust_new != "" && probPocketBrust_new != probPocketBrust_old) {
rcmd.push("ip probe default burst-size "+probPocketBrust_new);
}
if(wanretries_new == "" && wanretries_new != wanretries_old) {
rcmd.push("ip probe default no retries");
} else if(wanretries_new != "" && wanretries_new != wanretries_old) {
rcmd.push("ip probe default retries "+wanretries_new);
}
}
}
m = uplinkTable["row"].length;
for(j=0; j<m; j++){
if(uplinkTable["row"][j].flag.is_deleted && !uplinkTable["row"][j].flag.is_added){
rcmd.push('no uplink '+ uplinkTable["row"][j]["Uplink Type"].toLowerCase() +' ' + uplinkTable["row"][j]["Properties"]);
}
if(!uplinkTable["row"][j].flag.is_deleted && uplinkTable["row"][j].flag.is_added){
rcmd.push('uplink '+ uplinkTable["row"][j]["Uplink Type"].toLowerCase() +' ' + uplinkTable["row"][j]["Properties"]);
rcmd.push('uplink  wired ' + uplinkTable["row"][j]["Properties"] + ' priority '+ uplinkTable["row"][j]["Priority"]);
}
}
return rcmd;
}
}
function ipIfBrief(vlanid, ipaddr, netmask, admin, protocol) {
this.vlanid = vlanid;
this.ipaddr = ipaddr;
this.netmask = netmask;
this.admin = admin;
this.protocol = protocol;
}
function controllerIp() {
this.flag = null;
this.flagipv6 = null;
this.d = {
"ip_addr": "none",
"vlan_if": "none"
};
this.oldipv6 = [];
this.ib = new Array();
this.ipv6 = [];
this.getControllerIp = function (node) {
this.oldipv6['vlan_id'] = 'none';
this.oldipv6["ipv6_addr"] = 'none';
this.getIpInterfaceBrief();
var dataNode = node.getElementsByTagName("data");
for (var i = 0; i < dataNode.length; i++) {
var str = dataNode[i].hasChildNodes() ? dataNode[i].firstChild.nodeValue : "";
if (str.match(new RegExp(/Switch IP is from Vlan Interface: (.*)/))) {
this.d["vlan_if"] = RegExp.$1;
} else if (str.match(new RegExp(/Switch IP is configured to be Vlan Interface: (.*)/))) {
this.d["vlan_if"] = RegExp.$1;
} else if (str.toLowerCase().match(/loopback/)&& !str.toLowerCase().match(/ipv6/)) {
this.d["vlan_if"] = "loopback";
}
if (str.match(new RegExp(/Switch IPv6 address is configured to be Vlan Interface:(.*)/))) {
this.oldipv6["vlan_id"] = WebUtil.trimString(RegExp.$1);
} else if (str.match(new RegExp(/Switch IPv6 address is from Vlan Interface:(.*)/))) {
this.oldipv6["vlan_id"] = WebUtil.trimString(RegExp.$1);
} else if (str.match(new RegExp(/Switch IPv6 Address: (.*)/))) {
this.oldipv6["ipv6_addr"] = RegExp.$1;
} else if (str.toLowerCase().match(/loopback/) && str.toLowerCase().match(/ipv6/)) {
this.oldipv6["vlan_id"] = "loopback";
}
}
this.populate();
}
this.getIbIx = function (id, type) {
var ix = -1;
if (type != null && type != "dhcp" && type != "pppoe") {
return -1;
}
for (ix = 0; ix < this.ib.length; ix++) {
if (this.ib[ix]["vlanid"] == id) {
return ix;
}
}
return -1;
}
this.getIpInterfaceBrief = function () {
var dynd = {},
cmd = "show ip interface brief";
var xDoc = WebUtil.execXml(WebUtil.execCommandContextXml + "?" + cmd);
var dataNode = (xDoc) ? WebUtil.getResult(xDoc) : null;
var ipIntRegex = new RegExp("^(vlan ([0-9.]*)|loopback)[\ ]+([0-9.]*|unassigned) / ([0-9.]*|unassigned)[\ ]+([uUpP]*|[dDoOwWnN]*)\s*(.*)$");
var data = dataNode ? dataNode.getElementsByTagName("data") : new Array();
for (var i = 0; i < data.length; i++) {
var str = data[i].hasChildNodes() ? data[i].firstChild.nodeValue : "";
if (str.match(ipIntRegex)) {
var vlanstr = "",
vlanid = "",
ipaddr = "",
netmask = "",
admin = "",
protocol = "";
vlanstr = RegExp.$1;
vlanid = RegExp.$2;
ipaddr = RegExp.$3;
netmask = RegExp.$4;
admin = RegExp.$5;
protocol = RegExp.$6;
if (ipaddr.length > 0 && !ipaddr.match("unassigned")) {
if (vlanstr.match("vlan")) {
this.ib[this.ib.length] = new ipIfBrief(vlanid, ipaddr, netmask, admin, protocol);
} else {
this.ib[this.ib.length] = new ipIfBrief("loopback", ipaddr, netmask, admin, protocol);
}
}
} else if ((dynd = str.match(/(.*) is enabled on VLAN (.*)/))) {
var dynamic_type = "",
dynamic_vlanid = "",
ix = -1;
dynamic_type = dynd[1];
dynamic_vlanid = dynd[2];
ix = this.getIbIx(dynamic_vlanid, dynamic_type.toLowerCase());
if (ix > 0) {
this.ib.splice(ix, 1);
}
}
}
var cmd = "show ipv6 interface";
var glbipcount = 0;
var xDoc = WebUtil.execXml(WebUtil.execCommandContextXml + "?" + cmd);
var dataNode = (xDoc) ? WebUtil.getResult(xDoc) : null;
var vlanobj = [];
var vlanid = '';
if (xDoc != null) {
DataNode = WebUtil.getResult(xDoc);
for (var i = 0; i < DataNode.childNodes.length; i++) {
var data = DataNode.childNodes[i].firstChild.nodeValue;
if (data.match(/VLAN[0-9]+/i)) {
var vlanstr = data.match(/VLAN[0-9]+/i)[0];
vlanid = vlanstr.split('VLAN')[1];
if (vlanid != vlanobj["VLAN"] && vlanobj["VLAN"] != undefined) {
this.ipv6[this.ipv6.length] = vlanobj;
vlanobj = [];
}
prefixcount = 0;
vlanobj["VLAN"] = vlanid;
} else if (data.match(/subnet/)) {
vlanobj["globalprefix" + ++glbipcount] = WebUtil.trimString(data.split(',')[0]);
vlanobj["glbipcount"] = glbipcount;
} else if (data.match(/loopback/)) {
this.ipv6[this.ipv6.length] = vlanobj;
vlanobj = [];
vlanobj['loopback'] = "loopback";
}
}
this.ipv6[this.ipv6.length] = vlanobj;
}
}
this.populate = function () {
for (var i = 0; i < this.ib.length; i++) {
if (this.ib[i].vlanid == this.d["vlan_if"]) {
this.d["ip_addr"] = this.ib[i].ipaddr;
return;
}
}
}
this.show = function (macaddr, divId) {
var str = "";
str = "<div class='containerheader' align='left'><h3>";
str += WebUtil.switchKeyword + " IP Details</h3></div>";
str += "<table class='datatable'><tbody>";
str += "<tr><td width='30%' class='labelcell'>MAC Address</td><td>" + macaddr + "</td></tr>";
str += "<tr><td class='labelcell'>IPv4 Address</td><td>";
str += "<select name='controller_ip_vlan' onChange='layer23.swIpAddr.setFlag(true,\"ipv4\")'>";
str += "<option value='none'  ";
if(this.d["ip_addr"] == "none")
str +="selected";
str += ">--NONE--</option>";
for (var i = 0; i < this.ib.length; i++) {
var label = ((this.ib[i].vlanid != 'loopback') ? "VLAN ": "") + this.ib[i].vlanid + ": " + this.ib[i].ipaddr + "";
var is_s = this.ib[i].vlanid == this.d["vlan_if"] ? "selected" : "";
str += "<option value='" + this.ib[i].vlanid + "' " + is_s + ">" + label + "</option>";
}
str += "</select></td></tr>";
str += "<tr><td class='labelcell'>IPv6 Address</td><td>";
str += "<select name='controller_ipv6_vlan' onChange='layer23.swIpAddr.setFlag(true,\"ipv6\")'>";
str += "<option value='none' ";
if (this.oldipv6["ipv6_addr"] == 'none')
str += "selected";
str += ">--NONE--</option>";
for (var i = 0; i < this.ipv6.length; i++) {
if (this.ipv6[i]['glbipcount']) {
for (key in this.ipv6[i]) {
if (key.match('globalprefix')) {
var is_s ="";
var temp = "";
var label = "";
if(this.ipv6[i]['VLAN'] == temp)
continue;
if(this.ipv6[i]["VLAN"] == this.oldipv6["vlan_id"])
is_s = "selected"
else if(is_s == "" && this.oldipv6["vlan_id"]  == this.ipv6[i]['loopback'])
is_s ="selected";
label = (this.ipv6[i]['loopback']) ? this.ipv6[i]['loopback'] + " " + this.ipv6[i][key] : "VLAN " + this.ipv6[i]['VLAN'];
temp = (this.ipv6[i]['loopback']) ? "loopback " + this.ipv6[i][key] : this.ipv6[i]["VLAN"];
str += "<option value='" + temp + "' " + is_s + ">" + label + "</option>";
}
}
}
}
str += "</select></td></tr>";
str += "</tbody></table>";
return str;
}
this.buildCmd = function (view) {
var vm = document.getElementsByName("controller_ip_vlan")[0];
var ipv6addr = document.getElementsByName("controller_ipv6_vlan")[0];
var val = vm.options[vm.selectedIndex].value;
var cmd = [];
var temp = "";
if (val != this.d["vlan_if"] && this.flagipv4 == true) {
temp = (view) ? "controller-ip " : "controller-ip-webui ";
if (val.match("loopback")) {
cmd[cmd.length] = temp + val;
} else if(val.match('none')) {
cmd[cmd.length] = 'no '+ temp;
} else {
cmd[cmd.length] = temp + "vlan " + val;
}
}
if (this.flagipv6 == true && this.oldipv6['ipv6_addr'] != ipv6addr.value) {
var temp = (view) ? "controller-ipv6 " : "controller-ipv6-webui ";
if (ipv6addr.value.match("loopback")) {
cmd[cmd.length] = temp + "loopback";
} else if (ipv6addr.value.match('none')) {
cmd[cmd.length] = 'no '+ temp;
} else {
cmd[cmd.length] = temp + "vlan " + ipv6addr.value;
}
}
return cmd;
}
this.getFlag = function () {
return this.flag;
}
this.setFlag = function (flag, ipver) {
this.flag = true;
switch (ipver) {
case 'ipv6':
this.flagipv6 = true;
case 'ipv4':
this.flagipv4 = true;
}
}
}
function chgFipsMode() {
this.en_fips = null;
this.fipsBuild = null;
this.isFipsBuild = function () {
if (this.en_fips == null) {
this.en_fips = WebUtil.getFipsMode();
}
if (this.fipsBuild == null) {
this.build_obj = WebUtil.softwareVersion;
if (this.build_obj.version && this.build_obj.version.match("FIPS")) {
this.fipsBuild = true;
} else {
this.fipsBuild = false;
}
}
return this.fipsBuild;
}
this.showFipsMode = function () {
var str = "";
str = "<div id='fips-mode' class='genericcontainer'>";
str += "<div class='containerheader' align='left'><h3>FIPS Mode</h3></div>";
str += "<table class='datatable'><tbody>";
str += "<tr><td width='30%' class='labelcell'>FIPS Mode for ";
str += (WebUtil.switchKeyword == "Controller" ? "Mobility Controller" : "WLAN Switch");
str += "</td>";
str += "<td><label id='chk_fips_yes'><input type='radio' class='radiocheckbox' ";
str += "name='chk_fips' ";
str += (this.en_fips == "enabled") ? "checked" : "";
str += " />Enable</label>&nbsp;";
str += "<label id='chk_fips_no'><input type='radio' class='radiocheckbox' ";
str += "name='chk_fips' ";
str += (this.en_fips == "disabled") ? "checked" : "";
str += " />Disable</label>";
str += "</td></tr>";
str += "</tbody></table>";
return str;
}
this.buildCmd = function () {
var cmd = "";
var chk_fips = document.getElementsByName("chk_fips")[0];
if (this.en_fips == "enabled" && !chk_fips.checked) {
cmd = "fips disable";
} else if (this.en_fips == "disabled" && chk_fips.checked) {
cmd = "fips enable";
}
return cmd;
}
}
function IpSecObj(swIpAddr, key) {
this.swIpAddr = swIpAddr;
this.swKey = key;
this.nswIpAddr;
this.nswKey;
this.isDeleted = false;
this.isEdited = false;
}
function LocalConfig() {
this.ipSecList = new Array();
this.newIpSecList = new Array();
this.factcert = [];
this.newfactcert = [];
this.custcertvalues= [];
this.id = "Ipsec";
this.getIpSecNode = function () {
var cmd = "show localip";
var xDoc = WebUtil.execXml(WebUtil.execCommandContextXml + "?" + cmd);
var dataNode = (xDoc != null) ? WebUtil.getResult(xDoc) : null;
if (WebUtil.isError(dataNode)) {
alert(WebUtil.isError(dataNode));
return;
}
return dataNode;
}
this.getIpSecObj = function () {
this.ipSecList = new Array();
var node = this.getIpSecNode();
if (node) {
var row = node.getElementsByTagName("r");
if (row) {
for (var i = 0; i < row.length; i++) {
var lsIpAddr = (row[i].childNodes[0].hasChildNodes()) ? row[i].childNodes[0].childNodes[0].nodeValue : "";
var lsKey = (row[i].childNodes[1].hasChildNodes()) ? row[i].childNodes[1].childNodes[0].nodeValue : "";
this.ipSecList[lsIpAddr] = new IpSecObj(lsIpAddr, lsKey);
}
}
}
}
this.getfactcert = function () {
this.factcert = [];
this.newfactcert = [];
this.factcertheader= [];
var cmd = "show local-cert-mac";
var xDoc = WebUtil.execXml(WebUtil.execCommandContextXml + "?" + cmd);
var dataNode = (xDoc != null) ? WebUtil.getResult(xDoc) : null;
if (WebUtil.isError(dataNode)) {
alert(WebUtil.isError(dataNode));
return;
}
tbl = WebUtil.parseCliTable(xDoc);
if(tbl.length == 0) return;
this.factcertheader=tbl[0].th;
for (var i = 0 ; i < tbl[0].rows.length; i ++){
var cert = [];var count = 0;
for(var j =0 ; j <tbl[0].rows[i].length; j++){
cert[tbl[0].th[count]] = tbl[0].rows[i][j];
count++;
}
this.factcert[this.factcert.length]= cert;
this.newfactcert[this.newfactcert.length]= cert;
}
}
this.onDeleteCert= function(index){
if (confirm("Are you sure you want to delete the certificate?")) {
this.newfactcert[index] = null;
this.showFactCert('Cert');
}
}
this.certcommands = function (cmd) {
var command = ""
for (var i = 0; i < this.newfactcert.length; i++) {
if (i < this.factcert.length) {
if (this.newfactcert[i] == null) {
command = "";
if (this.factcert[i]["Cert-Type"] == "Custom")
cmd += "no local-custom-cert local-mac "+this.factcert[i]["MAC address of the Local Certificate"];
else
command = "no local-factory-cert local-mac "+this.factcert[i]["MAC address of the Local Certificate"];;
cmd[cmd.length] = command;
} else {
for(key in this.newfactcert[i]){
var change = false;
if (this.newfactcert[i]["MAC address of the Local Certificate"] != this.factcert[i]["MAC address of the Local Certificate"]){
change = true;
break;
}
}
if (change) {
command = "";
var mac = this.newfactcert[i]["MAC address of the Local Certificate"];
if (this.newfactcert[i]["Cert-Type"] == "Custom"){
for (var count =0 ; count < this.custcertvalues.length; count++){
if(this.custcertvalues[count]["mac"] == mac){
command = "local-custom-cert local-mac "+mac+" ca-cert "+this.custcertvalues[count]['ca-cert'] +
" server-cert " + this.custcertvalues[count]['server-cert'] +
(this.custcertvalues[count]['suite-b'] == "none" ? "" : (" suite-b " +this.custcertvalues[count]['suite-b']));
break;
}
}
}else
command = "local-factory-cert local-mac "+mac;
cmd[cmd.length] = command;
}
}
} else if (i >= this.factcert.length) {
if (this.newfactcert[i] != null) {
var mac = this.newfactcert[i]["MAC address of the Local Certificate"];
if (this.newfactcert[i]["Cert-Type"] == "Custom"){
for (var count =0 ; count < this.custcertvalues.length; count++){
if(this.custcertvalues[count]["mac"] == mac){
command = "local-custom-cert local-mac "+mac+" ca-cert "+this.custcertvalues[count]['ca-cert'] +
" server-cert " + this.custcertvalues[count]['server-cert'] +
(this.custcertvalues[count]['suite-b'] == "none" ? "" : (" suite-b " +this.custcertvalues[count]['suite-b']));
break;
}
}
}else
command = "local-factory-cert local-mac "+mac;
if(command != "")
cmd[cmd.length] = command;
}
}
}
return cmd;
}
this.showcertparams = function(){
var certype = document.getElementsByName('certype');
var custelements = ['server-cert','ca-cert','suite-b'];
for (var i=0 ;i <custelements.length ; i++){
var inputObj = document.getElementsByName(custelements[i])[0];
var labelObj = document.getElementById(custelements[i]+"-td");
if(certype[1].value == 'Factory'){
if(labelObj) labelObj.style.display = 'none';
if(inputObj) inputObj.style.display = 'none';
}else{
if(labelObj) labelObj.style.display = '';
if(inputObj) inputObj.style.display = '';
}
}
}
this.onCancelNewCert = function (key, which) {
var vm = document.getElementById("addNewCert");
var str = "<input type='button' class='button' value=' New ' onClick='LocalConfig.onAddNewCert()' />";
vm.innerHTML = str;
}
this.onAddCert = function(){
var certype = document.getElementsByName('certype');
var custelements = ['server-cert','ca-cert','suite-b'];
var mac = document.getElementsByName('maccert')[0];
var newcert = [];
var custvalue= [];
if (!WebUtil.validateMacAddress(mac.value)) {
alert(mac.value + ": is not a valid Mac Address.");
mac.select();
return false;
}
newcert["Switch IP of the Local"]= "";
newcert["MAC address of the Local Certificate"]=mac.value;
if(certype[1].value == 'Factory'){
newcert["Cert-Type"]="Factory";
newcert["CA Cert"]="Factory-CA-Cert";
}else{
newcert["Cert-Type"]="Custom";
newcert["CA Cert"]="";
custvalue['mac']= mac.value;
for (var i=0 ;i <custelements.length ; i++){
if (custelements[i]==null) continue;
custvalue[custelements[i]]=  document.getElementsByName(custelements[i])[0].value;
}
this.custcertvalues[this.custcertvalues.length] = custvalue;
}
this.newfactcert[this.newfactcert.length] = newcert;
this.showFactCert('Cert');
}
this.onAddNewCert = function(){
var str = "";
var vm = document.getElementById('addNewCert');
str = "<table class='datatable datatableplain'><tbody>";
str += "<tr><td class='labelcell' width='30%'>Ceritficates Type</td>";
str += "<td><select name='certype' onchange='LocalConfig.showcertparams()'>"
str += "<option value='Custom'>Custom</option>";
str += "<option value='Factory' selected>Factory</option>";
str += "</select></td>";
str +="</tr>";
str += "<tr><td class='labelcell'>MAC address of the Local "+WebUtil.switchKeyword+"</td>";
str += "<td><input type='text' name='maccert' value=''/>";
str += " </td></tr>";
str += "<tr id='ca-cert-td' ><td class='labelcell' >CA Certificate Name (Trusted Certificate Store)</td>";
str += "<td><input type='text' name='ca-cert' value= '' ";
str += " /></td></tr>";
str += "<tr id='server-cert-td'><td class='labelcell' >Server Certificate</td>";
str += "<td><input type='text' name='server-cert' value=''";
str += " /></td></tr>";
str += "<tr id='suite-b-td'><td class='labelcell' width='30%' >Suite B Algorithm</td>";
str += "<td><select name='suite-b' >";
str += "<option value='gcm128'>GCM 128</option>";
str += "<option value='gcm256'>GCM 256</option>";
str += "<option value='none'>none</option>";
str += "</select></td></tr>";
str += "<tr><td>&nbsp;</td>";
str += "<td><input type='button' class='button' value='Add' onClick='LocalConfig.onAddCert()'/>";
str += "&nbsp;<input type='button' class='button' value=' Cancel ' onClick='LocalConfig.onCancelNewCert()'/></td></tr>";
str += "</tbody></table>";
vm.innerHTML = str;
this.showcertparams();
}
this.showFactCert = function(divId){
if (!divId) this.getfactcert();
var vm = document.getElementById(divId);
var count = 0;
var str = "";
if (!divId) {
str += "<div id='Cert' class='genericcontainer'>";
}
str += "<div class='containerheader' align='left'><h3>Local " + WebUtil.switchKeyword + " Certificates</h3></div>";
str += "<table class='datatable zebrastrip'><tbody>";
str += "<tr>";
for (var i=0; i<this.factcertheader.length; i++) {
if(this.factcertheader[i] == "MAC address of the Local Certificate")
this.factcertheader[i] = "MAC address of the Local "+WebUtil.switchKeyword+"";
str += "<th >"+this.factcertheader[i]+"</th>";
}
if(this.newfactcert.length > 0){
str += "<th>Action</th></tr>";
for (var i = 0 ; i < this.newfactcert.length; i ++){
if(this.newfactcert[i] == null)
continue;
str +="<tr valign='top'>";
for(key in this.newfactcert[i]){
str += "<td >"+this.newfactcert[i][key]+"</td>";
}
str += "<td><input type='button' class='button' value=' Delete ' onClick='LocalConfig.onDeleteCert(\"" + i + "\")' /></td>";
str +="</tr>";
}
}else
str += "<tr><td colspan='5'>None found</td></tr>";
str += "<tr class='datatableplaintr'><td colspan='5'><div id='addNewCert'>";
str += "<input type='button' class='button' value=' New ' onClick='LocalConfig.onAddNewCert()' />";
str += "</td></tr>";
str += "</tbody></table></div>";
if (!divId) {
str += "</div>";
}
if (vm) vm.innerHTML = str;
else return str;
}
this.setDirtyFlag = function (key, which, isAll) {
if (which == "old") this.ipSecList[key].isEdited = true;
else this.newIpSecList[key].isEdited = true;
if (isAll)
WebUtil.clearPassword("lipsec", "rlipsec")
else WebUtil.clearPassword("", "rlipsec")
}
this.maskPasswd = function (iPasswd) {
var stars = "";
for (var i = 0; i < iPasswd.length; i++)
stars += "*";
return stars;
}
this.onAddNewIpSec = function (mode, key, which) {
var vm = document.getElementById("addNewKey");
var data = (which && which == "old") ? this.ipSecList[key] : this.newIpSecList[key];
var ipaddr = "";
var swkey = "";
if (data) {
ipaddr = (data.nswIpAddr) ? data.nswIpAddr : data.swIpAddr;
swkey = (data.nswKey) ? data.nswKey : data.swKey;
}
var str = "";
str = "<table class='datatable'><tbody>";
str += "<tr class='datatableplaintr'><td class='labelcell' width='30%'>Local " + WebUtil.switchKeyword + " IP Address</td>";
str += "<td><input type='text' name='ipaddr' ";
str += (!mode) ? "" : "value='" + ipaddr + "'";
str += (!mode) ? "" : "onChange='LocalConfig.setDirtyFlag(\"" + key + "\", \"" + which + "\", true)'";
str += " /></td></tr>";
str += "<tr class='datatableplaintr'><td class='labelcell'>IPSec Key</td>";
str += "<td><input type='password' name='lipsec' onClick='WebUtil.clearPassword(\"lipsec\", \"rlipsec\")' ";
str += (!mode) ? "" : "value='" + swkey + "'";
str += (!mode) ? "" : "onChange='LocalConfig.setDirtyFlag(\"" + key + "\", \"" + which + "\", false)'";
str += " /></td></tr>";
str += "<tr class='datatableplaintr'><td class='labelcell'>Retype IPSec Key</td>";
str += "<td><input type='password' name='rlipsec' ";
str += (!mode) ? "" : "value='" + swkey + "'";
str += " /></td></tr>";
str += "<tr class='datatableplaintr'><td>&nbsp;</td>";
str += "<td><input type='button' class='button' value=' ";
str += (!mode) ? "Add" : "Update";
str += " ' onClick='";
str += (!mode) ? "LocalConfig.onAddIpSec()" : "LocalConfig.onAddIpSec(\"" + key + "\", \"" + which + "\")";
str += "' />&nbsp;";
str += "<input type='button' class='button' value=' Cancel ' onClick='LocalConfig.onCancelNewIpSec(\"";
str += (mode && mode.toLowerCase() == "edit") ? key : null;
str += "\", \"" + which + "\")' /></td></tr>";
str += "</tbody></table>";
vm.innerHTML = str;
}
this.onCancelNewIpSec = function (key, which) {
if (!key) {
if (which == "old") this.ipSecList[key].isEdited = false;
else this.newIpSecList[key].isEdited = false;
}
var vm = document.getElementById("addNewKey");
var str = "<input type='button' class='button' value=' New ' onClick='LocalConfig.onAddNewIpSec()' />";
vm.innerHTML = str;
}
this.onAddIpSec = function (key, which) {
var ipaddr = document.getElementsByName("ipaddr")[0];
var ipsec = document.getElementsByName("lipsec")[0];
var ripsec = document.getElementsByName("rlipsec")[0];
if (ipaddr.value != "0.0.0.0" && JsspCore.trim(WebUtil.validateIP(ipaddr.value)) != null) {
alert("Invalid IP Address.");
ipaddr.select();
return;
}
if (ipsec.value.length <= 0) {
alert("IPSec Key cannot be empty.");
ipsec.select();
return;
}
if (ipsec.value.length < 6 || ipsec.value.length > 64) {
alert("IPSec Key must be between 6 - 64 characters.");
ipsec.select();
return;
}
if (WebUtil.checkInvalidPasswd(ipsec)) {
return;
}
if (ipsec.value != ripsec.value) {
alert("IPSec Key do not match.");
ipsec.select();
return;
}
if (!key && !which) this.newIpSecList[ipaddr.value] = new IpSecObj(ipaddr.value, ipsec.value);
else {
var data = (which == "old") ? this.ipSecList[key] : this.newIpSecList[key];
data.nswIpAddr = ipaddr.value;
data.nswKey = ipsec.value;
}
this.Ipsecshow(this.id);
}
this.onDeleteIpSec = function (k) {
if (!confirm("Are you sure you want to delete IPSec Key?")) return;
for (iKey in this.ipSecList) {
if (iKey == k) this.ipSecList[k].isDeleted = true;
}
for (nKey in this.newIpSecList) {
if (nKey == k) this.newIpSecList[k].isDeleted = true;
}
this.Ipsecshow(this.id);
}
this.createCmd = function (ipaddr, key, isDel) {
var str = "";
str = (isDel) ? "no " : "";
str += "localip \"" + ipaddr + "\"";
str += (isDel) ? "" : " ipsec \"" + WebUtil.fixpasswdCMD(key) + "\"";
return str;
}
this.storeCommands = function (isView) {
var oList = this.ipSecList;
var nList = this.newIpSecList;
var cmd = new Array();
var str = "";
for (k in oList) {
var flag = false;
if (oList[k].isDeleted) {
if (isView) cmd[cmd.length] = this.createCmd(oList[k].swIpAddr, "******", oList[k].isDeleted);
else cmd[cmd.length] = this.createCmd(oList[k].swIpAddr, oList[k].swKey, oList[k].isDeleted);
} else if (oList[k].isEdited) {
flag = ((oList[k].swIpAddr != oList[k].nswIpAddr) || (oList[k].swKey != oList[k].nswKey));
var ipaddr = (oList[k].nswIpAddr) ? oList[k].nswIpAddr : oList[k].swIpAddr;
var swkey = (oList[k].nswKey) ? oList[k].nswKey : oList[k].swKey;
if (flag) {
if (isView) {
cmd[cmd.length] = this.createCmd(oList[k].swIpAddr, "******", true);
cmd[cmd.length] = this.createCmd(ipaddr, "******", oList[k].isDeleted);
} else {
cmd[cmd.length] = this.createCmd(oList[k].swIpAddr, "******", true);
cmd[cmd.length] = this.createCmd(ipaddr, swkey, oList[k].isDeleted);
}
}
} else;
}
for (l in nList) {
var ipaddr = (nList[l].nswIpAddr) ? nList[l].nswIpAddr : nList[l].swIpAddr;
var swkey = (nList[l].nswKey) ? nList[l].nswKey : nList[l].swKey;
if (!nList[l].isDeleted) {
if (isView) cmd[cmd.length] = this.createCmd(ipaddr, "******", nList[l].isDeleted);
else cmd[cmd.length] = this.createCmd(ipaddr, swkey, nList[l].isDeleted);
}
}
cmd = this.certcommands(cmd);
return cmd;
}
this.show = function(){
var str = this.Ipsecshow();
str += this.showFactCert();
return str;
}
this.Ipsecshow = function (divId) {
if (!divId) this.getIpSecObj();
var iList = this.ipSecList;
var nList = this.newIpSecList;
var vm = document.getElementById(divId);
var count = 0;
var str = "";
if (!divId) {
str += "<div id='Ipsec' class='genericcontainer'>";
}
str += "<div class='containerheader'align='left'><h3>Local " + WebUtil.switchKeyword + " IPSec Keys</h3></div>";
str += "<table class='datatable zebrastrip'><tbody>";
str += "<th>Local " + WebUtil.switchKeyword + " IP Address</th><th>Key</th><th>Actions</th>";
for (k in iList) {
if (!iList[k].isDeleted) {
var ipaddr = (iList[k].nswIpAddr) ? iList[k].nswIpAddr : iList[k].swIpAddr;
var swkey = (iList[k].nswKey) ? iList[k].nswKey : iList[k].swKey;
var mswkey = this.maskPasswd(swkey);
str += "<tr><td width='30%'>" + ipaddr + "</td><td>" + mswkey + "</td>";
str += "<td><input type='button' class='button' value=' Edit ' onClick='LocalConfig.onAddNewIpSec(\"Edit\", \"" + k + "\", \"old\")' />&nbsp;";
str += "<input type='button' class='button' value=' Delete ' onClick='LocalConfig.onDeleteIpSec(\"" + k + "\")' /></td>";
str += "</tr>";
count++;
}
}
for (l in nList) {
if (!nList[l].isDeleted) {
var ipaddr = (nList[l].nswIpAddr) ? nList[l].nswIpAddr : nList[l].swIpAddr;
var swkey = (nList[l].nswKey) ? nList[l].nswKey : nList[l].swKey;
var mswkey = this.maskPasswd(swkey);
str += "<tr><td width='30%'>" + ipaddr + "</td><td>" + mswkey + "</td>";
str += "<td><input type='button' class='button' value=' Edit ' onClick='LocalConfig.onAddNewIpSec(\"Edit\", \"" + l + "\", \"new\")' />&nbsp;";
str += "<input type='button' class='button' value=' Delete ' onClick='LocalConfig.onDeleteIpSec(\"" + l + "\")' /></td>";
str += "</tr>";
count++;
}
}
if (count == 0) str += "<tr><td colspan='3'>None found</td></tr>";
str += "<tr class='datatableplaintr'><td colspan='3'><div id='addNewKey'>";
str += "<input type='button' class='button' value=' New ' onClick='LocalConfig.onAddNewIpSec()' />";
str += "</td></tr>";
str += "</tbody></table>";
if (!divId) {
str += "</div>";
}
if (vm) vm.innerHTML = str;
else return str;
}
}
LocalConfig = new LocalConfig();
function papiSecurity(){
this.papiSecKeyflag = false;
this.show = function(){
var mode = "",
papiDataDisplay = papiSecurity.papiSecData(),
papiSecModeYes = papiDataDisplay["papiEnhancementOld"]== "disabled"? "":"checked",
papiSecModeNo = papiSecModeYes =="checked"?"":"checked";
papikey = papiDataDisplay["papiKeyVal"];
str = "<div class='containerheader' align='left'><h3>";
str += "PAPI Security</h3></div>";
str += "<div class='genericcontainer tablecontainer'>";
str += '<table class="datatable"><tbody>';
str += "<tr align='left'><td width=30% class='labelcell'>Enhanced Security Mode Enabled</td><td><input type=\"radio\" class='radiocheckbox' name=\"papiEnhanceStatus\" value=\"enabled\" "+papiSecModeYes+">Yes<input type=\"radio\" class='radiocheckbox' name=\"papiEnhanceStatus\" value=\"disabled\" "+papiSecModeNo+"> No</td></tr>";
str += '<tr><td width="30%" class="labelcell">PAPI Key</td>';
str += '<td><input type="password" name="papiKey" onFocus="papiSecurity.setPapiKeyFlag('+true+','+true+')" value="'+papikey+'"></td></tr>';
str += '<tr><td width="30%" class="labelcell">Retype PAPI Key</td>';
str += '<td><input type="password" name="papikeyRe" value="'+papikey+'"></td></tr>';
str += '</tbody></table>';
str += "</div>";
return str;
}
this.papiSecData = function(){
this.papiData={};
this.papiData["papiEnhancementOld"]="disabled";
this.papiData["papiKeyVal"]="";
var myDoc = WebUtil.execXml(WebUtil.execCommandsContextXml + "?show papi-security");
var dataNode = null;
if (myDoc != null) dataNode = WebUtil.getResult(myDoc);
if (WebUtil.isError(dataNode)) {
alert("Error accessing the papi-security information : " + WebUtil.isError(dataNode));
return;
}
this.papiData["papiEnhancementOld"] = (dataNode.childNodes[0]&&dataNode.childNodes[0].childNodes[2]&&dataNode.childNodes[0].childNodes[2].childNodes[1])?dataNode.childNodes[0].childNodes[2].childNodes[1].textContent.toLowerCase() :"";
var papiKeyVal = (dataNode.childNodes[0]&&dataNode.childNodes[0].childNodes[1]&&dataNode.childNodes[0].childNodes[1].childNodes[1])?dataNode.childNodes[0].childNodes[1].childNodes[1].textContent.toLowerCase() :"";
this.papiData["papiKeyVal"] = (papiKeyVal=="n/a")?"":"**********";
return this.papiData;
}
this.setPapiKeyFlag = function(flag, forceinit) {
if (this.papiSecKeyflag == false || forceinit) {
this.papiSecKeyflag = (flag == null) ? true : flag;
WebUtil.clearPassword("papiKey", "papikeyRe");
}
return;
}
this.papiSecCommand = function(viewOnly){
var cmd = [],
key= "",
securityMode="",
securityMode = document.getElementsByName("papiEnhanceStatus"),
papiKey = document.getElementsByName("papiKey")[0].value.trim(),
papiKeyRe = document.getElementsByName("papikeyRe")[0].value.trim(),
securityModeVal="disabled",
l = securityMode.length,
i;
for (i = 0; i < l; i++) {
if (securityMode[i].checked) {
securityModeVal = securityMode[i].value;
break;
}
}
if(securityModeVal !== this.papiData["papiEnhancementOld"]){
cmd[cmd.length] = (securityModeVal=="enabled")?"papi-security enhanced-security":"papi-security no enhanced-security";
}
if(papiKey!=="**********" && this.papiData["papiKeyVal"] !==papiKey){
if(viewOnly){
cmd[cmd.length] = (papiKey=="")?"papi-security no key":"papi-security key **********";
} else{
cmd[cmd.length] = (papiKey=="")?"papi-security no key":"papi-security key \"" + WebUtil.fixpasswdCMD(papiKey) + "\"";
}
}
return cmd;
}
}
papiSecurity = new papiSecurity();
function layer23() {
this.showcommands = "";
this.deletedNTPServers = new Array();
this.viewcommandlist = "";
this.oldswitchip = "";
this.ntpservers = "";
this.newntpservers = "";
this.vs = '';
this.mobility = '';
this.tzs;
this.oldsptree = true;
this.oldpriority = '';
this.oldsyspriority = '';
this.oldpmaxage = '';
this.oldforwarddelay = '';
this.oldhellotime = '';
this.oldPvstMode = '';
this.mobility_ip = "";
this.swLocation = new swlocation();
this.chgFipsMode = new chgFipsMode();
this.swIpAddr = new controllerIp();
this.swUplink = new switch_uplink();
this.mip_o = null;
this.ipsec_f = false;
this.oldv6loopback = "";
this.checkMode = function () {
var q = new JsxwQuery();
this.mip_o = this.getMasterIpCfg();
var errmsg = q.getValue("msg");
layer23.getConfigHTML(errmsg);
}
this.checkedMasterswitchover = function (){
var switchover = confirm("Are you sure you want to switchover the branch "+((oem_shortname == "Alcatel")?"switch":"controller")+" to secondary master?");
if(switchover){
var myDoc = WebUtil.execXml (WebUtil.execCommandContextXml + "?exit $master-l3redundancy switchover");
var dataNode = null;
if (myDoc != null)
dataNode = WebUtil.getResult(myDoc);
if (WebUtil.isError (dataNode))
{
alert("Error happened while switchover: "+WebUtil.isError(dataNode));
return;
} else {
alert("Switchover command executed successfully. Please wait while branch "+((oem_shortname == "Alcatel")?"switch":"controller")+" is reloading.");
return;
}
}
}
this.setIPsecFlag = function (flag, forceinit) {
if (this.ipsec_f == false || forceinit) {
this.ipsec_f = (flag == null) ? true : flag;
WebUtil.clearPassword("masteripseckey", "masterreipseckey");
}
return;
}
this.getHeaderHTML = function () {
var tableHTML = "<h2 class='sectiontitle'><em> Network > " + WebUtil.switchKeyword + " > </em> System Settings </h2>";
return tableHTML;
}
this.getMasterIpCfg = function () {
var str = "",
i = 0,
mo = {
"flag": false,
"masterip": "",
"ipsec": "******",
"vlan": "",
"uplink": "",
"fqdn": ""
};
var xDoc = WebUtil.execXml(WebUtil.getRunningConfigXml + "?8226");
var node = xDoc ? WebUtil.getResult(xDoc) : null;
if (node != null) {
var dataNode = node.getElementsByTagName("cmd");
for (i = 0; i < dataNode.length; i++) {
str = dataNode[i].hasChildNodes() ? dataNode[i].firstChild.nodeValue : "";
if (str.length == 0) {
continue;
} else if (str.match(/masterip (.*) ipsec(.*) fqdn (.*) interface vlan (.*)$/)) {
mo["masterip"] = RegExp.$1;
mo["fqdn"] = RegExp.$3;
mo["vlan"] = RegExp.$4;
mo["flag"] = true;
} else if (str.match(/masterip (.*) ipsec(.*) fqdn (.*) (uplink)/)) {
mo["masterip"] = RegExp.$1;
mo["fqdn"] = RegExp.$3;
mo["uplink"] = RegExp.$4;
mo["flag"] = true;
} else if (str.match(/masterip (.*) ipsec(.*) fqdn (.*)/)) {
mo["masterip"] = RegExp.$1;
mo["fqdn"] = RegExp.$3;
mo["uplink"] = "";
mo["flag"] = true;
} else if (str.match(/masterip (.*) ipsec(.*) interface vlan (.*)$/)) {
mo["masterip"] = RegExp.$1;
mo["vlan"] = RegExp.$3;
mo["flag"] = true;
} else if (str.match(/masterip (.*) ipsec(.*) (uplink)/)) {
mo["masterip"] = RegExp.$1;
mo["uplink"] = RegExp.$3;
mo["flag"] = true;
} else if (str.match(/masterip (.*) ipsec(.*)/)) {
mo["masterip"] = RegExp.$1;
mo["flag"] = true;
}
}
}
return mo;
}
this.valtime = function (tim) {
if (tim.length < 5) {
return false;
}
var tcm = tim.split(":");
if (tcm.length != 2) {
return false;
}
if ((parseInt(tcm[0], 10) < 0) || (parseInt(tcm[0], 10) > 23)) {
return false;
}
if ((parseInt(tcm[1], 10) < 0) || (parseInt(tcm[1], 10) > 59)) {
return false;
}
return true;
}
this.fill_month_select = function (tag, val) {
var vm = document.getElementsByName(tag)[0];
var mons = new Array("January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December");
var monvals = new Array("january", "february", "march", "april", "may", "june", "july", "august", "september", "october", "november", "december");
if (vm) {
var i = 0;
for (i = 0; i < 12; i++) {
vm.options[vm.options.length] = new Option(mons[i], monvals[i]);
if (monvals[i] == val) {
vm.selectedIndex = i;
}
}
}
}
this.fill_week_select = function (tag, val) {
var vm = document.getElementsByName(tag)[0];
var weeks = new Array("First", "Week 1", "Week 2", "Week 3", "Week 4", "Last");
var weekvals = new Array("first", "1", "2", "3", "4", "last");
if (vm) {
var i = 0;
for (i = 0; i < 6; i++) {
vm.options[vm.options.length] = new Option(weeks[i], weekvals[i]);
if (weekvals[i] == val) {
vm.selectedIndex = i;
}
}
}
}
this.fill_day_select = function (tag, val) {
var vm = document.getElementsByName(tag)[0];
var days = new Array("Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat");
var dayvals = new Array("sunday", "monday", "tuesday", "wednesday", "thursday", "friday", "saturday");
if (vm) {
var i = 0;
for (i = 0; i < 7; i++) {
vm.options[vm.options.length] = new Option(days[i], dayvals[i]);
if (dayvals[i] == val) {
vm.selectedIndex = i;
}
}
}
}
this.fill_LACP_config = function () {
var dataNode = null;
if (this.LACPConfigXML) dataNode = WebUtil.getResult(this.LACPConfigXML);
if (WebUtil.isError(dataNode)) {
alert("Error getting information:" + WebUtil.isError(dataNode));
return;
}
var syspriority = dataNode.childNodes[0].firstChild.nodeValue;
syspriority = syspriority.split(",")[0];
document.getElementsByName('syspriority')[0].value = syspriority;
this.oldsyspriority = syspriority;
}
this.fill_Qinq_config = function () {
var dataNode = null;
this.QinqConfigXML = this.getQinqConfig()
if (this.QinqConfigXML) dataNode = WebUtil.getResult(this.QinqConfigXML);
if (WebUtil.isError(dataNode)) {
alert("Error getting information:" + WebUtil.isError(dataNode));
return;
}
var qinq = dataNode.childNodes[0].firstChild.nodeValue;
var select_val;
if (qinq.match(new RegExp('Mixed QinQ')))
select_val = "mixed-q-in-q";
else if (qinq.match(new RegExp('Global QinQ mode')))
select_val = "q-in-q";
else
select_val = "";
this.oldqinqmode = document.getElementsByName('qinqmode')[0].value = select_val;
}
this.fill_spanning_tree = function () {
var isModeRapid = "";
var execCommand = "?show spanning-tree";
var xDoc = WebUtil.execXml(WebUtil.execCommandContextXml + execCommand);
var dataNode = null;
if (xDoc != null) {
dataNode = WebUtil.getResult(xDoc);
}
var errorStr = WebUtil.isError(dataNode)
if (errorStr) {
if (errorStr.indexOf("Spanning-Tree is disabled") == -1) {
alert("Error getting information:" + WebUtil.isError(dataNode));
return;
}
else {
var vm = document.getElementsByName('sptreeon')[0];
vm.checked = false;
vm = document.getElementsByName('sptreeoff')[0];
vm.checked = true;
this.oldsptree = false;
var modeType = document.getElementsByName('modeType');
if(modeType[0].checked == true)
this.oldPvstMode = "rapid";
else
this.oldPvstMode = "rapid-pvst";
return;
}
}
var vm = document.getElementsByName('sptreeon')[0];
vm.checked = true;
vm = document.getElementsByName('sptreeoff')[0];
vm.checked = false;
var modeType = document.getElementsByName('modeType');
if (dataNode.childNodes.length > 0) {
var vlanIdInst = "";
var priority = "";
var hellotime = "";
var maxage = "";
var forwarddelay = "";
var isModeRapid = "";
if (dataNode.childNodes.length > 7) isModeRapid = true;
else isModeRapid = false;
for (var i = 0; i < dataNode.childNodes.length; i++) {
var attribute = dataNode.childNodes[i].attributes[0].nodeValue;
if (attribute == "T1") {
string = dataNode.childNodes[i].firstChild.nodeValue;
if (string.match(new RegExp(/Spanning Tree instance for vlan (.*)/))) {}
} else if (attribute == "T2") {
string = dataNode.childNodes[i].firstChild.nodeValue;
if (string.match(new RegExp(/Bridge Identifier has priority (.*), address/))) priority = RegExp.$1;
} else if (attribute == "T3") {
string = dataNode.childNodes[i].firstChild.nodeValue;
if (string.match(new RegExp(/Configured hello time (.*), max age (.*), forward delay (.*)/))) {
hellotime = RegExp.$1;
maxage = RegExp.$2;
forwarddelay = RegExp.$3;
}
}
}
if (!isModeRapid) {
modeType[0].checked = true;
document.getElementById('add_rapid').style.display = "";
this.oldPvstMode = "rapid";
} else {
modeType[1].checked = true;
document.getElementById('add_rapid').style.display = "none";
this.oldPvstMode = "rapid-pvst";
}
document.getElementsByName('forwardtimetext')[0].value = forwarddelay;
this.oldforwarddelay = forwarddelay;
document.getElementsByName('maxagetext')[0].value = maxage;
this.oldmaxage = maxage;
document.getElementsByName('hellotimetext')[0].value = hellotime;
this.oldhellotime = hellotime;
document.getElementsByName('prioritytext')[0].value = priority;
this.oldpriority = priority;
}
else {
modeType[1].checked = true;
document.getElementById('add_rapid').style.display = "none";
this.oldPvstMode = "rapid-pvst";
}
}
this.fill_amap = function () {
var execCommand = "?show amap";
var xDoc = WebUtil.execXml(WebUtil.execCommandContextXml + execCommand);
var dataNode = null;
if (xDoc != null) {
dataNode = WebUtil.getResult(xDoc);
}
if (WebUtil.isError(dataNode)) {
alert("Error getting information:" + WebUtil.isError(dataNode));
return;
}
var onoff = dataNode.childNodes[0].firstChild.nodeValue;
this.oldamapenabled = (onoff.match("enabled") != null);
if (this.oldamapenabled) {
var vm = document.getElementsByName('amapenabled')[0];
vm.checked = true;
} else {
var vm = document.getElementsByName('amapenabled')[1];
vm.checked = true;
}
}
this.oncheckKeyAuthtype = function() {
document.getElementById("cert1").style.display='none';
document.getElementById("cert2").style.display='none';
document.getElementById("cert3").style.display='none';
document.getElementById("custcert1").style.display="none";
document.getElementById("custcert2").style.display="none";
document.getElementById("custcert3").style.display="none";
document.getElementById("key1").style.display="";
document.getElementById("key2").style.display="";
}
this.oncheckCertAuthtype = function() {
document.getElementById("cert1").style.display="";
document.getElementById("cert2").style.display="";
document.getElementById("cert3").style.display="";
document.getElementById("key1").style.display="none";
document.getElementById("key2").style.display="none";
this.oncheckCertype();
}
this.oncheckCertype = function() {
var vm = document.getElementsByName("certype")[0];
if (vm.options[vm.selectedIndex].value=="factory") {
document.getElementById("custcert1").style.display="none";
document.getElementById("custcert2").style.display="none";
document.getElementById("custcert3").style.display="none";
document.getElementsByName("caCert")[0].value="";
document.getElementsByName("serCert")[0].value="";
document.getElementsByName("pSB")[0].value="";
} else {
document.getElementById("custcert1").style.display="";
document.getElementById("custcert2").style.display="";
document.getElementById("custcert3").style.display="";
}
}
this.getConfigHTML = function (msg) {
ArciNavList.setActive("Controller");
var vlanip = "";
var vlanmask = "";
var vmacaddr = "";
var switchip = "";
var switchmask = "";
var switchmacaddr = "";
var v6loopbck = "";
var xDoc = WebUtil.execXml(WebUtil.execCommandContextXml + "?show switch ip")
var dataNode = null;
if (xDoc != null) {
dataNode = WebUtil.getResult(xDoc);
this.swIpAddr.getControllerIp(dataNode);
}
if (dataNode == null || WebUtil.isError(dataNode)) {
alert("Error getting information:" + WebUtil.isError(dataNode));
return;
}
var vlanId = 1;
if (dataNode.childNodes.length > 0 && dataNode.childNodes[1] != null) {
var vlanIdStr = dataNode.childNodes[1].firstChild.nodeValue;
var vlanIdStrArr = vlanIdStr.split(" ");
vlanId = vlanIdStrArr.pop();
if (isNaN(vlanId)) vlanId = 1;
}
var ttl = "(VLAN " + vlanId + ")";
var xDocAll = WebUtil.execXml(WebUtil.execCommandsContextXml + "?show interface loopback,show vlan status " + vlanId + ",show roleinfo,show ntp servers brief," + "show tunneled-node config,show tunneled-node config,show vlan,show roleinfo");
dataAllNode = xDocAll.getElementsByTagName("result")[0];
var xDoc2 = dataAllNode.childNodes[0];
var dataNode2 = xDoc2;
if (WebUtil.isError(dataNode2) && (WebUtil.isError(dataNode2) == 'Loopback interface is not created')) {
var xDocsvs = dataAllNode.childNodes[1];
var dataNode = xDocsvs;
if (WebUtil.isError(dataNode)) {
alert(WebUtil.isError(dataNode));
return;
}
var vlan1created = false;
if (dataNode.childNodes[1] != null) {
vmacaddr = dataNode.childNodes[1].firstChild.nodeValue;
vmacaddr = vmacaddr.split(" ");
vmacaddr = vmacaddr[7];
vlan1created = true;
}
if (dataNode.childNodes[3] != null && dataNode.childNodes[3].firstChild) {
var vip1 = dataNode.childNodes[3].firstChild.nodeValue;
var vip2 = vip1.split(" ");
vlanip = vip2[3];
vlanmask = vip2[5];
vlan1created = true;
}
if (!vlan1created) {
alert(WebUtil.isError(dataNode2));
}
}
else if (!WebUtil.isError(dataNode2)) {
for(var count = 0; count < dataNode2.childNodes.length; count++){
if(dataNode2.childNodes[count].firstChild.nodeValue.match(new RegExp(/Hardware is Ethernet, address is (.*)/))){
switchmacaddr = RegExp.$1;
} else if (dataNode2.childNodes[count].firstChild.nodeValue.match(new RegExp(/Internet address is/))){
var switchip1 = dataNode2.childNodes[count].firstChild.nodeValue;
var switchip2 = switchip1.split(" ");
switchip = switchip2[3];
switchmask = switchip2[5];
}else if(dataNode2.childNodes[count].firstChild.nodeValue.match(new RegExp(/IPv6 global address is (.*)/))){
v6loopbck = RegExp.$1;
}
}
}
if (vlanip == "" && vlanmask == "") {
ttl = "(Loopback)";
vmacaddr = switchmacaddr;
vlanip = switchip;
vlanmask = switchmask;
}
this.oldmuxvlan = new Array;
this.newmuxvlan = new Array;
this.oldvlist = new Array();
this.newvlist = new Array();
{
var xDoc = dataAllNode.childNodes[2];
var dataNode = xDoc;
if (WebUtil.isError(dataNode)) {
alert("Error getting information:" + WebUtil.isError(dataNode));
}
var switchrole = "";
var mip = "";
if (dataNode.childNodes[0].firstChild != null) switchrole = dataNode.childNodes[0].firstChild.nodeValue;
if (dataNode.childNodes[1] != null) mip = dataNode.childNodes[1].firstChild.nodeValue;
var xDoc3 = dataAllNode.childNodes[3];
var dataNode3 = xDoc3;
if (WebUtil.isError(dataNode3)) {
alert("Error getting information:" + WebUtil.isError(dataNode3));
}
this.ntpservers = new Array();
this.newntpservers = new Array();
for (var k = 0; k < dataNode3.childNodes.length; k++) {
var ntpserver = dataNode3.childNodes[k].firstChild.nodeValue;
if (ntpserver.search("The switch ip is not configured") == -1) {
ntpserver = ntpserver.split(" ");
var iburstMode = ntpserver[2];
ntpserver = ntpserver[1];
var nsLength = this.ntpservers.length;
var newNsLength = this.newntpservers.length;
this.ntpservers[nsLength] = new Object();
this.ntpservers[nsLength].ipaddr = ntpserver;
this.ntpservers[nsLength].iburst = (iburstMode.toLowerCase().match("iburst") != null);
this.newntpservers[newNsLength] = new Object();
this.newntpservers[newNsLength].ipaddr = ntpserver
this.newntpservers[newNsLength].iburst = (iburstMode.toLowerCase().match("iburst") != null);
}
}
var xDoc4 = dataAllNode.childNodes[4];
var dataNode4 = xDoc4;
if (WebUtil.isError(dataNode4)) {
}
this.oldmuxip = "";
var z = dataNode4.childNodes[0].getAttribute("name");
if (z.match("Client")) {
this.oldmuxip = dataNode4.childNodes[1].firstChild.nodeValue;
this.oldmux = "Enabled";
} else {
this.oldmux = "Disabled";
}
this.newmuxip = this.oldmuxip;
this.newmux = this.oldmux;
}
this.oldtz = '';
this.tz = '';
this.oldstime = '';
this.stime = '';
var myDoc = WebUtil.execXml(WebUtil.execFPCliCommandXml + "?show clock timezone");
var dataNode = null;
if (myDoc != null) dataNode = WebUtil.getResult(myDoc);
if (WebUtil.isError(dataNode)) {
alert("Error accessing the time zone information : " + WebUtil.isError(dataNode));
return;
}
for (n = 0; n < dataNode.childNodes.length; n++) {
if (dataNode.childNodes[n].childNodes.length > 0) {
this.oldtz = dataNode.childNodes[n].childNodes[0].firstChild.nodeValue;
this.tz = this.oldtz;
}
}
myDoc = WebUtil.execXml(WebUtil.execFPCliCommandXml + "?show clock summer-time");
if (myDoc != null) dataNode = WebUtil.getResult(myDoc);
if (WebUtil.isError(dataNode)) {
alert("Error accessing summer time information : " + WebUtil.isError(dataNode));
return;
}
for (n = 0; n < dataNode.childNodes.length; n++) {
if (dataNode.childNodes[n].childNodes.length > 0) {
this.oldstime = dataNode.childNodes[n].childNodes[0].firstChild.nodeValue;
this.stime = this.oldstime;
}
}
var tableHTML = "";
tableHTML = layer23.getHeaderHTML();
tableHTML += ConfigSwitchHeader.getControllerHeaderHTML("ss");
tableHTML += "<div id='tabcontentscontainer'>";
var remove = '';
if (WebUtil.isLicenseKeyInstalled(WebUtil.WLAN_SW) && !(WebUtil.isLicenseKeyInstalled(WebUtil.WLAN_SGW) || WebUtil.isLicenseKeyInstalled(WebUtil.WLAN_IDS) || WebUtil.isLicenseKeyInstalled(WebUtil.WLAN_RFD))) remove = "style='display:none'";
if (!WebUtil.isLicenseKeyInstalled(WebUtil.WLAN_SW)) {
remove = "style='display:none'";
}
tableHTML += "<div id='system-settings'>";
tableHTML += "<div id='switch_general' class='genericcontainer'>";
tableHTML += "<table class='datatable' " + remove + "><tbody>";
var arr = new Array();
var gotmac1=false;
this.localipsec="";
this.certype="";
this.caCert="";
this.serCert="";
this.pMac1="";
this.pMac2="";
this.pSB="";
dataNode = layer23.getSwitchInfo();
for(var i=0; i<dataNode.childNodes.length; i++) {
var nodeVal = (dataNode.childNodes[i].hasChildNodes())?dataNode.childNodes[i].firstChild.nodeValue:"";
var attrVal = "";
var attributes = dataNode.childNodes[i].attributes;
for (var n=0; n<attributes.length; n++) {
if (attributes[n].nodeName=="name") {
attrVal = attributes[n].nodeValue;
break;
}
}
var nodeStr = JsspCore.trim(WebUtil.decodeUiValue(nodeVal));
switch (attrVal) {
case "switchrole":
this.role = nodeStr.charAt(0).toUpperCase() + nodeStr.slice(1);
break;
case "masterip":
this.ls = nodeStr;
break;
case "ikepsk":
if (nodeStr.match(new RegExp("IKE PSK: (.*)"))) {
this.localipsec = RegExp.$1;
}
break;
case "Certificate Type":
if (nodeStr.match(new RegExp("(.*) Certificates"))) {
this.certype = RegExp.$1;
}
break;
case "Master MAC":
if (!gotmac1) {
this.pMac1 = nodeStr;
gotmac1=true;
} else {
this.pMac2 = nodeStr;
}
break;
case "CA Certificate":
this.caCert = nodeStr;
break;
case "Server Certificate":
this.serCert = nodeStr;
break;
case "Suite-B":
if (nodeStr.match(new RegExp("IPSEC AES-GCM (.*)"))) {
this.pSB = "gcm"+RegExp.$1;
}
break;
default:
break;
}
}
if (this.role == "Standby") {
tableHTML += "<tr align='left' " + remove + "> <td width=30% class='labelcell'>";
tableHTML += WebUtil.switchKeyword + " Role</td><td>";
tableHTML += this.role;
tableHTML += "<font color='blue'>";
tableHTML += " (To change " + WebUtil.switchKeyword + " role, please remove ";
tableHTML += "Master " + WebUtil.switchKeyword + " redundancy configuration.)";
tableHTML += "</font>";
} else {
var localsel = "",
masterSel = "",
remoteNodeSel = "",
roleSelDis = "",
remoteNodeHTML = "";
if (this.role.toLowerCase() == 'local') {
localsel = "selected='selected'";
} else if (this.role.toLowerCase() == 'master') {
masterSel = "selected='selected'";
} else if (this.role.toLowerCase() == 'branch') {
remoteNodeSel = "selected='selected'";
roleSelDis = "disabled='disabled'";
remoteNodeHTML = "<option value='Branch' "+remoteNodeSel+"> Branch </option>";
}
tableHTML += "<tr align='left' " + remove + "> <td width=30% class='labelcell'>" + WebUtil.switchKeyword + " Role</td><td > <select "+roleSelDis+" name='masteriprole' size='1' onChange='layer23.roleinformation()' > <option value='Local' "+ localsel +"> Local </option> <option value='Master' "+masterSel+"> Master</option>";
tableHTML += remoteNodeHTML;
tableHTML += "</select>";
}
tableHTML += "</td></tr>";
var ls = "";
ls = this.ls
if (ls == '127.0.0.1') {
if (switchip != null) ls = switchip;
else ls = '127.0.0.1';
}
this.localip = ls;
if ((this.localip == '') || (this.localip == null)) {
if (vlanip != null) ls = vlanip;
}
if (this.role == "Standby") {
tableHTML += "<tr align='left'><td class='labelcell'>Master IP Address</td>";
tableHTML += "<td>" + ls + "</td></tr>";
tableHTML += "<tr align='left'><td class='labelcell'>IPSec Key (IKE PSK)</td>";
tableHTML += "<td>n/a</td></tr>";
tableHTML += "<tr align='left'><td class='labelcell'>Retype IPSec Key (IKE PSK)</td>";
tableHTML += "<td>n/a</td></tr>";
tableHTML += "<tr align='left'><td class='labelcell'>FQDN (optional)</td>";
tableHTML += "<td>n/a</td></tr>";
} else {
if (this.role == 'Local') tableHTML += "<tr align='left' " + remove + "><td class='labelcell'>Master IP Address</td><td><input type='text' name='masteripadd' value='" + ls + "' onChange='layer23.setIPsecFlag()' ></td></tr>";
else tableHTML += "<tr align='left' " + remove + "><td class='labelcell'>Master IP Address</td><td><input type='text' name='masteripadd' disabled value='" + ls + "' onChange='layer23.setIPsecFlag()' ></td></tr>";
var secondaryMasterIp = WebUtil.bocConfigDetail();
if((this.role.toLowerCase()=='branch')&&(secondaryMasterIp!=="")){
tableHTML +="<tr align='left' " + remove + "><td class='labelcell'>Secondary Master IP Address</td><td><input type='text' id='secMasteripadd' disabled value='" + secondaryMasterIp+ "'>";
tableHTML +="&nbsp;<a  href='#' onClick='layer23.checkedMasterswitchover()'>Switchover</a></td></tr>";
}
tableHTML += "<tr align='left'><td class='labelcell'>FQDN (optional)</td><td>";
tableHTML += "<input type='text' name='local_fqdn' value='' ";
tableHTML += "onChange='layer23.setIPsecFlag()' ";
tableHTML += (this.role == "Local") ? "" : "disabled";
tableHTML += " /></td></tr>";
var auth="cert";
if (this.role=="Master" || this.localipsec!="") {
auth="key"
}
var dstr = (this.role == "Local")?"":" disabled ";
tableHTML += "<tr><td class='labelcell'>Authentication</td>";
tableHTML += "<td>";
tableHTML += "<input class='radiocheckbox' type='radio' name='auth' " +(auth=="key"?"checked":"");
tableHTML += dstr;
tableHTML += " onClick='layer23.oncheckKeyAuthtype()' >&nbsp;IPSec Key&nbsp;&nbsp;";
tableHTML += "<input class='radiocheckbox' type='radio' name='auth' " +(auth=="cert"?"checked":"");
tableHTML += dstr;
tableHTML += " onClick='layer23.oncheckCertAuthtype()' >&nbsp;Certificate";
tableHTML += "</td></tr>";
tableHTML += "<tr align='left' id='key1' ";
tableHTML += (auth=="cert"?"style='display:none'":remove) + "><td class='labelcell'>IPSec Key (IKE PSK)</td>";
tableHTML += "<td><input type='password' name='masteripseckey' ";
tableHTML += (this.role == "Local") ? "" : "disabled";
tableHTML += " value='" + this.localipsec + "' onClick='layer23.setIPsecFlag(true, true)' /></td></tr>";
tableHTML += "<tr align='left' id='key2' ";
tableHTML += (auth=="cert"?"style='display:none'":remove) + "><td class='labelcell'>Retype IPSec Key (IKE PSK)</td>";
tableHTML += "<td><input type='password' name='masterreipseckey' ";
tableHTML += (this.role == "Local") ? "" : "disabled";
tableHTML += " value='" + this.localipsec + "' /></td></tr>";
tableHTML += "<tr id='cert1' style='display:";
tableHTML += (this.certype==""?"none":"")+"'><td class='labelcell'>Certificate Type</td>";
tableHTML += "<td><select name='certype' onChange='layer23.oncheckCertype()'";
tableHTML += dstr + ">";
tableHTML += "<option value='custom' "+(this.certype=="Custom"?"SELECTED":"")+">Custom</option>";
tableHTML += "<option value='factory' "+(this.certype=="Factory"?"SELECTED":"")+">Factory</option>";
tableHTML += "</select></td></tr>";
tableHTML += "<tr id='cert2' style='display:";
tableHTML += (this.certype==""?"none":"")+"'><td class='labelcell'>Master's MAC Address</td>";
tableHTML += "<td><input type='text' name='pMac1' ";
tableHTML += "value='"+this.pMac1+"'";
tableHTML += dstr;
tableHTML += "></td></tr>";
tableHTML += "<tr id='cert3' style='display:";
tableHTML += (this.certype==""?"none":"")+"'><td class='labelcell'>Redundant Master's MAC Address</td>";
tableHTML += "<td><input type='text' name='pMac2' ";
tableHTML += "value='"+this.pMac2+"'";
tableHTML += dstr;
tableHTML += "></td></tr>";
tableHTML += "<tr id='custcert1' style='display:";
tableHTML += (this.certype=="Custom"?"":"none")+"'><td class='labelcell'>CA Certificate</td>";
tableHTML += "<td><input type='text' name='caCert' ";
tableHTML += "value='"+this.caCert+"'";
tableHTML += dstr;
tableHTML += "></td></tr>";
tableHTML += "<tr id='custcert2' style='display:";
tableHTML += (this.certype=="Custom"?"":"none")+"'><td class='labelcell'>Server Certificate</td>";
tableHTML += "<td><input type='text' name='serCert' ";
tableHTML += "value='"+this.serCert+"'";
tableHTML += dstr;
tableHTML += "></td></tr>";
tableHTML += "<tr id='custcert3' style='display:";
tableHTML += (this.certype=="Custom"?"":"none")+"'><td class='labelcell'>Suite-B Algorithm</td>";
tableHTML += "<td><select name='pSB' ";
tableHTML += dstr + ">";
tableHTML += "<option value='' "+(this.pSB==""?"SELECTED":"")+">--NONE--</option>";
tableHTML += "<option value='gcm128' "+(this.pSB=="gcm128"?"SELECTED":"")+">GCM128</option>";
tableHTML += "<option value='gcm256' "+(this.pSB=="gcm256"?"SELECTED":"")+">GCM256</option>";
tableHTML += "</select></td></tr>";
}
if (!WebUtil.isUSBCapable()) {
tableHTML += this.swUplink.show(this.role, (this.role == "Standby" ? true : false));
}
tableHTML += "</tbody></table></div>";
if (WebUtil.isUSBCapable()) {
tableHTML += "<div id='sel_uplink' class='genericcontainer'>";
tableHTML += this.swUplink.show();
tableHTML += "</div>";
}
if (WebUtil.isMaster("string").toLowerCase().match("master")) {
tableHTML += "<div id='papiSec' class='genericcontainer'>";
tableHTML += papiSecurity.show();
tableHTML += "</div>";
tableHTML += "<div id='localConfig' class='genericcontainer'>";
tableHTML += LocalConfig.show();
tableHTML += "</div>";
}
if (this.chgFipsMode.isFipsBuild()) {
tableHTML += this.chgFipsMode.showFipsMode();
tableHTML += "<br />";
}
tableHTML += "<div id='loopback-ip-interface' class='genericcontainer'>";
tableHTML += "<div class='containerheader' align='left'><h3>Loopback Interface</h3></div>";
tableHTML += "<table class='datatable'>";
tableHTML += "<tr align='left'><td width=30% class='labelcell'>MAC Address</td><td >" + switchmacaddr + "</td></tr>";
tableHTML += "<tr align='left'><td class='labelcell'>IPv4 Address</td><td ><input type=\"text\" name=\"mgmtipaddresstext\"></td></tr>";
tableHTML += "<tr align='left'><td class='labelcell'>IPv6 Address</td><td ><input type=\"text\" name=\"mgmtipv6addresstext\"></td></tr>"
tableHTML += "</table></div>";
tableHTML += this.swLocation.showLoc();
tableHTML += "<div id='switch-ip-interface' class='genericcontainer'>";
tableHTML += this.swIpAddr.show(vmacaddr);
tableHTML += "</div>";
tableHTML += "<div id='other-parameters' class='genericcontainer'>";
if (!WebUtil.isLicenseKeyInstalled(WebUtil.WLAN_SW)) {
tableHTML += "<div class='containerheader' align='left'><h3>MUX Configuration</h3></div>";
tableHTML += "<table class='datatable'>";
tableHTML += "<tr align='left'><td width=30% class='labelcell'>Enable MUX </td><td > <input type = 'checkbox' class='radiocheckbox' name='muxenabledcheck' value='10'" + " onclick='layer23.muxvlanchecked(1)' disabled checked></td></tr>";
tableHTML += "<tr align='left'><td class='labelcell'>MUX Server IP Address</td><td ><input type=\"text\" name=\"muxip2\" value='" + this.newmuxip + "' size ='20'> </td></tr>"
tableHTML += "</table></div>";
this.newmux = "Enabled";
}
tableHTML += "<div id='sptree-config' class='genericcontainer'>";
tableHTML += "<table class='datatable'>";
tableHTML += "<div class='containerheader' align='left'><h3>Spanning Tree Configuration</h3></div>";
tableHTML += "<tr align='left'><td width=30% class='labelcell'>Spanning Tree Enabled</td><td><input type=\"radio\" class='radiocheckbox' name=\"sptreeon\" onclick='layer23.onUpdateSpanningTree(true)'>Yes<input type=\"radio\" class='radiocheckbox' name=\"sptreeoff\" onclick='layer23.onUpdateSpanningTree(false)'> No</td></tr>";
tableHTML += "<tr align='left'><td>Spanning Tree Mode</td><td>&nbsp;&nbsp;<input type=\"radio\" name=\"modeType\" class=\"radiocheckbox\" value=\"rapid\" onClick=\"layer23.onModeOptions(" + true + ")\" checked >&nbsp;Rapid&nbsp;&nbsp;&nbsp;<input type=\"radio\" name=\"modeType\" class=\"radiocheckbox\" value=\"rapid-pvst\" onClick=\"layer23.onModeOptions(" + false + ")\">&nbsp;Rapid-PVST</td></tr>";
tableHTML += "<tr id='add_rapid'><TD colspan=2>";
tableHTML += "<table style=\"width:800px;\"><tbody><tr>";
tableHTML += "<tr align='left'><td class='labelcell'>Forward Time</td><td><input type=\"text\" size=5 name=\"forwardtimetext\" title='Set a Spanning Tree FORWARD Interval <4-30>'></td></tr>";
tableHTML += "<tr align='left'><td class='labelcell'>Hello Time</td><td><input type=\"text\" size=5 name=\"hellotimetext\" title='Set a Spanning Tree Hello Interval <1-10>'></td></tr>";
tableHTML += "<tr align='left'><td class='labelcell'>Max Age</td><td><input type=\"text\" size=5 name=\"maxagetext\" title='Set a Spanning Tree MAX AGE Interval <6-40>'></td></tr>";
tableHTML += "<tr align='left'><td class='labelcell'>Priority</td><td><input type=\"text\" size=5 name=\"prioritytext\" title='Set a Spanning Tree Priority <0-65535>'></td></tr>";
tableHTML += "</tr></tbody></table>";
tableHTML += "</TD></tr>";
tableHTML += "</table></div>";
if (this.isLACPApplicable()) {
tableHTML += "<div id='LACP-config' class='genericcontainer'>";
tableHTML += "<table class='datatable'>";
tableHTML += "<div class='containerheader' align='left'><h3>LACP Configuration</h3></div>";
tableHTML += "<tr align='left'><td width=30% class='labelcell'>System Priority</td><td><input type=\"text\" size=5 name=\"syspriority\" title='Set LACP system priority <1-65535>'></td></tr>";
tableHTML += "</table></div>";
}
if (oem_shortname == "Alcatel") {
tableHTML += "<div id='amap-config' class='genericcontainer'>";
tableHTML += "<table class='datatable'>";
tableHTML += "<div class='containerheader' align='left'><h3>AMAP Configuration</h3></div>";
tableHTML += "<tr align='left'><td width=30% class='labelcell'>AMAP Enabled</td><td><input type=\"radio\" class='radiocheckbox' name=\"amapenabled\" > Yes<input type=\"radio\" class='radiocheckbox' name=\"amapenabled\" > No</td></tr>";
tableHTML += "</table></div>";
}
tableHTML += "</div>";
tableHTML += WebUtil.showApplyCommandBar(msg, "layer23.ToggleCommands(this)", "WebUtil.startWait(\"layer23.onUpdate()\")");
tableHTML += "</div>";
tableHTML += "</div>";
tableHTML += "</div>";
var vm = WebUtil.show('displayArea', true);
vm.innerHTML = tableHTML;
if (this.role != "Standby") {
WebUtil.sortOptions(document.getElementsByName("masteriprole")[0]);
}
document.getElementsByName('mgmtipaddresstext')[0].value = switchip;
document.getElementsByName('mgmtipv6addresstext')[0].value = v6loopbck.split('/')[0];
this.oldswitchip = switchip;
this.oldv6loopback = v6loopbck.split('/')[0];
this.fill_spanning_tree();
if (this.isLACPApplicable()) this.fill_LACP_config();
if (oem_shortname == "Alcatel") {
this.fill_amap();
}
if (WebUtil.isUSBCapable()) {
this.swUplink.post_load();
} else if (this.role == "Local") {
this.swUplink.post_load_ng(this.mip_o["vlan"]);
}
this.popFqdn();
}
this.popFqdn = function () {
var lfqdn = document.getElementsByName("local_fqdn")[0];
if (this.mip_o["fqdn"].length > 0) {
if (lfqdn) {
lfqdn.value = this.mip_o["fqdn"];
}
}
}
this.roleinformation = function () {
var role = document.getElementsByName('masteriprole')[0].value;
var ip = document.getElementsByName('masteripadd')[0];
var ipseckey = document.getElementsByName('masteripseckey')[0];
var reipseckey = document.getElementsByName('masterreipseckey')[0];
var lfqdn = document.getElementsByName("local_fqdn")[0];
var src_ipaddr = document.getElementsByName("src_ipaddr_uplink")[0];
var certype = document.getElementsByName("certype")[0];
var caCert = document.getElementsByName("caCert")[0];
var serCert = document.getElementsByName("serCert")[0];
var pMac1 = document.getElementsByName("pMac1")[0];
var pMac2 = document.getElementsByName("pMac2")[0];
var pSB = document.getElementsByName("pSB")[0];
var authCtrls = document.getElementsByName("auth");
if (role == "Local") {
ip.disabled = false;
if (ipseckey) {
ipseckey.disabled = false;
reipseckey.disabled = false;
}
lfqdn.disabled = false;
if (!WebUtil.isUSBCapable()) {
src_ipaddr.disabled = false;
}
authCtrls[0].disabled = false;
authCtrls[1].disabled = false;
if (certype) {
certype.disabled = false;
}
if (caCert) {
caCert.disabled = false;
}
if (serCert) {
serCert.disabled = false;
}
if (pMac1) {
pMac1.disabled = false;
}
if (pMac2) {
pMac2.disabled = false;
}
if (pSB) {
pSB.disabled = false;
}
} else {
ip.disabled = true;
ip.value="";
if (ipseckey) {
ipseckey.disabled = true;
reipseckey.disabled = true;
}
lfqdn.disabled = true;
lfqdn.value="";
if (!WebUtil.isUSBCapable()) {
src_ipaddr.disabled = true;
}
authCtrls[0].disabled = true;
authCtrls[1].disabled = true;
if (certype) {
certype.disabled = true;
}
if (caCert) {
caCert.value="";
caCert.disabled = true;
}
if (serCert) {
serCert.value="";
serCert.disabled = true;
}
if (pMac1) {
pMac1.value="";
pMac1.disabled = true;
}
if (pMac2) {
pMac2.value="";
pMac2.disabled = true;
}
if (pSB) {
pSB.value="";
pSB.disabled = true;
}
}
}
this.healthCheckSettings = function( status ) {
if(status.toLowerCase() == "enabled") {
document.getElementById("healthCheckSettings").style.display = "block";
} else {
document.getElementById("healthCheckSettings").style.display = "none";
}
}
this.isLACPApplicable = function () {
if (!(WebUtil.isLicenseKeyInstalled(WebUtil.WLAN_SW)))
return false;
if (!this.LACPConfigXML) this.LACPConfigXML = this.getLACPConfig();
var dataNode = null;
if (this.LACPConfigXML != null) dataNode = WebUtil.getResult(this.LACPConfigXML);
if (WebUtil.isError(dataNode)) {
return false;
} else {
return true;
}
}
this.getLACPConfig = function () {
var execCommand = "?show lacp sys-id";
var xDoc = WebUtil.execXml(WebUtil.execCommandContextXml + execCommand);
return xDoc;
}
this.getQinqConfig = function () {
var execCommand = "?show qinq";
var xDoc = WebUtil.execXml(WebUtil.execCommandContextXml + execCommand);
return xDoc;
}
this.addvlan = function () {
var vlist = document.getElementsByName('vlanselect')[0];
for (var i = 0; i < vlist.options.length; i++) {
if (vlist.options[i].selected) {
var vlan = vlist.options[i].value;
if (document.getElementsByName('muxvlantext')[0].value != "") {
document.getElementsByName('muxvlantext')[0].value += "," + vlan;
}
else {
document.getElementsByName('muxvlantext')[0].value = vlan;
}
}
}
}
this.addMuxVlan = function () {
var vlist = document.getElementsByName('vlanselect')[0];
var mvlist = document.getElementsByName('muxvlanselect')[0];
for (var i = 0; i < vlist.options.length; i++) {
if (vlist.options[i].selected) {
var mvlan = vlist.options[i].value;
mvlist.options[mvlist.options.length] = new Option(mvlan, mvlan);
this.newmuxvlan[this.newmuxvlan.length] = mvlan;
}
}
vlist.options.length = 0;
for (var i = 0; i < this.newvlist.length; i++) {
var flag = 0;
for (var j = 0; j < this.newmuxvlan.length; j++) {
if (this.newvlist[i] == this.newmuxvlan[j]) {
flag = 1;
}
}
if (flag == 0) vlist.options[vlist.options.length] = new Option(this.newvlist[i], this.newvlist[i]);
}
}
this.removeMuxVlan = function () {
var vlist = document.getElementsByName('vlanselect')[0];
var mvlist = document.getElementsByName('muxvlanselect')[0];
for (var i = 0; i < mvlist.options.length; i++) {
if (mvlist.options[i].selected) {
var vlan = mvlist.options[i].value;
vlist.options[vlist.options.length] = new Option(vlan, vlan);
this.removeElement(i, this.newmuxvlan);
}
}
mvlist.options.length = 0;
for (var i = 0; i < this.newmuxvlan.length; i++) {
mvlist.options[mvlist.options.length] = new Option(this.newmuxvlan[i], this.newmuxvlan[i]);
}
}
this.muxvlanchecked = function (df) {
if (df == 's') {
var muxenable = document.getElementsByName('servermuxenabledcheck')[0];
if (muxenable.checked) {
var muxenable = document.getElementsByName('muxenabledcheck')[0];
muxenable.checked = false;
} else {
var muxenable = document.getElementsByName('muxenabledcheck')[0];
muxenable.checked = true;
}
} else {
var muxenable = document.getElementsByName('muxenabledcheck')[0];
if (muxenable.checked) {
var muxenable = document.getElementsByName('servermuxenabledcheck')[0];
muxenable.checked = false;
} else {
var muxenable = document.getElementsByName('servermuxenabledcheck')[0];
muxenable.checked = true;
}
}
var muxenable = document.getElementsByName('muxenabledcheck')[0];
var muxip = document.getElementsByName('muxip')[0];
if (muxenable.checked == true) muxip.disabled = false;
else muxip.disabled = true;
}
this.getCountryCode = function () {
var execCommand = "?show country";
var xDoc = WebUtil.execXml(WebUtil.execCommandContextXml + execCommand);
var dataNode = null;
if (xDoc != null) {
dataNode = WebUtil.getResult(xDoc);
}
if (WebUtil.isError(dataNode)) {
alert("Error getting information:" + WebUtil.isError(dataNode));
}
if (dataNode.childNodes[0].childNodes[0].childNodes[0] != null) return dataNode.childNodes[0].childNodes[0].childNodes[0].firstChild.nodeValue;
return "";
}
this.getSwitchRole = function () {
var switchrole = "master",
mip = "0.0.0.0",
ipsec = "";
if (!ArciHelper.bMaster) {
switchrole = ArciHelper.swrole;
if (switchrole == "local") {
ipsec = "***************";
}
mip = ArciHelper.mstip;
}
this.arr_role = new Array(switchrole, mip, ipsec);
return this.arr_role;
}
this.getSwitchRoleInfo = function () {
var execCommand = "?show roleinfo";
var xDoc = WebUtil.execXml(WebUtil.execCommandContextXml + execCommand);
var dataNode = null;
if (xDoc != null) {
dataNode = WebUtil.getResult(xDoc);
}
if (WebUtil.isError(dataNode))
{
alert("Error getting information:" + WebUtil.isError(dataNode));
}
var switchrole = dataNode.childNodes[0].firstChild.nodeValue;
var mip = dataNode.childNodes[1].firstChild.nodeValue;
var role = document.getElementsByName('switchroleoption')[0];
for (var i = 0; i < role.options.length; i++) {
if (role.options[i].selected) {
if (role.options[1].selected) {
document.getElementsByName('masteripaddresstext')[0].value = "N/A";
document.getElementsByName('masteripaddresstext')[0].disabled = true;
}
else {
document.getElementsByName('masteripaddresstext')[0].value = mip;
document.getElementsByName('masteripaddresstext')[0].disabled = false;
}
}
}
}
this.getSwitchInfo = function () {
var execCommand = "?show roleinfo";
var xDoc = WebUtil.execXml(WebUtil.execCommandContextXml + execCommand);
var dataNode = null;
if (xDoc != null) {
dataNode = WebUtil.getResult(xDoc);
}
if (WebUtil.isError(dataNode))
{
alert("Error getting information:" + WebUtil.isError(dataNode));
dataNode = null;
return null;
} else {
return dataNode;
}
}
this.oldcode = '';
this.cancelledNtp = function () {
var vm = document.getElementById('addntp');
vm.innerHTML = layer23.oldcode;
}
this.addedNtp = function () {
var ntpaddr = document.getElementsByName('ntpaddr')[0].value;
var flagip = WebUtil.validateIP(ntpaddr);
if (flagip.length != 0) {
var clrs = "red";
this.getResult("Add NTP Server Address :" + flagip, clrs);
return;
}
var ntpaddr1 = document.getElementsByName('ntpserverselect')[0];
ntpaddr1.options[ntpaddr1.options.length] = new Option(ntpaddr, ntpaddr);
var vm = document.getElementsByName('addntp')[0];
if (vm.value == "" || vm.value == null) return;
for (n = 0; n < vlanselection.helperaddr.length; n++) {
if (vlanselection.helperaddr[n] == vm.value) {
alert(vm.value + " is already added as a NTP Server address");
return;
}
}
this.helperaddr[this.helperaddr.length] = vm.value;
var vm = document.getElementById('addntp');
vm.innerHTML = this.oldcode;
}
this.onAddNTP = function () {
var tableHTML = "";
tableHTML += "<table class='datatable'>";
tableHTML += "<tr><td align='left' class='labelcell' width='30%'>Enter NTP Server</td>";
tableHTML += "<td><input type=\"text\" name=\"ntpaddrtext\"></td></tr>";
tableHTML += "<tr><td align='left' class='labelcell' width='30%'>iburst mode</td>";
tableHTML += "<td><input type=\"checkbox\" name=\"ntpaddrcheck\"></td></tr>";
tableHTML += "<tr><td colspan='2' align='right'><input type=\"button\" name=\"addntpbtn\" value=\"Add\" class=\"button\" onclick=\"layer23.onAddNTPServer()\">   <input type='button' value=' Cancel ' class='button' onClick='layer23.onAddNTPCancel()'></td></tr>";
tableHTML += "</table>";
var ntp = document.getElementById('addntp');
ntp.innerHTML = tableHTML;
}
this.onAddNTPServer = function () {
var ntpaddr = document.getElementsByName('ntpaddrtext')[0].value;
var iburstmode = document.getElementsByName('ntpaddrcheck')[0];
var dispStr = ntpaddr;
dispStr += (iburstmode.checked) ? " (iburst)" : "";
var flagip = WebUtil.validateIP(ntpaddr);
if (flagip.length != 0) {
var clrs = "red";
this.getResult("Add NTP Server Address :" + flagip, clrs);
return;
}
var ntpaddr1 = document.getElementsByName('ntpserverselect')[0];
ntpaddr1.options[ntpaddr1.options.length] = new Option(dispStr, ntpaddr);
var newNsLength = this.newntpservers.length;
this.newntpservers[newNsLength] = new Object();
this.newntpservers[newNsLength].ipaddr = ntpaddr;
this.newntpservers[newNsLength].iburst = (iburstmode.checked);
var ntp = document.getElementById('addntp');
ntp.innerHTML = " ";
}
this.onAddNTPCancel = function () {
var ntp = document.getElementById('addntp');
ntp.innerHTML = " ";
}
this.onDeleteNTP = function () {
if (!confirm("Are you sure you want to delete the NTP Server?")) return;
var ntpaddr = document.getElementsByName('ntpserverselect')[0];
for (var i = 0; i < ntpaddr.options.length; i++) {
if (ntpaddr.options[i].selected) {
this.deletedNTPServers[this.deletedNTPServers.length] = ntpaddr.options[i].value;
this.removeElement(i, this.newntpservers);
ntpaddr.options[i] = null;
}
}
}
this.maskPasswd = function (usrStr) {
var maskedStr = "";
for (var i = 0; i < usrStr.length; i++)
maskedStr += '*';
return maskedStr;
}
this.storeCommands = function (viewOnly) {
var commands = new Array();
var swLoc = "",
fipsModeCmd = "",
cipCmd = "";
var role = document.getElementsByName('masteriprole')[0];
if (role && role.value == "Local") {
var clrs = "red";
var arr = layer23.getSwitchRole();
var ip = document.getElementsByName('masteripadd')[0].value;
var ipseckeyctrl = document.getElementsByName('masteripseckey')[0];
var ipseckey = ipseckeyctrl.value;
var reipseckey = document.getElementsByName('masterreipseckey')[0].value;
var lfqdn = document.getElementsByName("local_fqdn")[0];
var srcip = document.getElementsByName("src_ipaddr_uplink")[0];
var certype = document.getElementsByName("certype")[0];
var caCert = document.getElementsByName("caCert")[0];
var serCert = document.getElementsByName("serCert")[0];
var pMac1 = document.getElementsByName("pMac1")[0];
var pMac2 = document.getElementsByName("pMac2")[0];
var pSB = document.getElementsByName("pSB")[0];
var authCtrls = document.getElementsByName("auth");
var auth = "certificate";
if (authCtrls[0].checked) {
auth = "key";
}
var cmd = "",
t_uplink_cmd = "";
var flag = WebUtil.validateIP(ip);
if (flag.length != 0) {
WebUtil.stopWait();
this.getResult("Master IP address :" + flag, clrs);
return;
}
if (auth == "key") {
if (ipseckey.length <= 0) {
this.getResult("IPSec key cannot be empty.", clrs);
return;
}
if (WebUtil.checkInvalidPasswd(ipseckeyctrl)) {
return;
}
if (ipseckey != reipseckey) {
this.getResult("IPSec Key do not match.", clrs);
return;
}
if (this.role != "Standby" && (this.role != role.value || this.ipsec_f || ip != this.arr_role[1])) {
cmd = "masterip \"" + ip + "\" ";
cmd += (ipseckey != "") ? "ipsec \"" + this.maskPasswd(ipseckey) + "\"" : "";
if (srcip && srcip.options[srcip.selectedIndex].value != "") {
cmd += " interface"
if (!WebUtil.isUSBCapable()) {
cmd += " vlan " + srcip.options[srcip.selectedIndex].value;
} else {
cmd += " uplink";
}
}
if (lfqdn.value.length > 0) {
cmd += " fqdn \"" + lfqdn.value + "\"";
}
}
if (cmd != '') commands[commands.length] = cmd;
} else {
if (pMac1.value.length==0 ) {
this.getResult("Master MAC address cannot be empty.",clr);
pMac1.select();
return;
}
if (!WebUtil.validateMacAddress(pMac1.value)) {
this.getResult("Invalid Master's MAC address.",clr);
pMac1.select();
return;
}
if (pMac2.value.length>0 && !WebUtil.validateMacAddress(pMac2.value)) {
this.getResult("Invalid Redundant Master's MAC address.",clr);
pMac2.select();
return;
}
var isDirty = (this.role != role.value || this.localip != ip || this.ipsec_f || this.pMac1!=pMac1.value || this.pMac2!=pMac2.value || this.caCert!=caCert.value || this.serCert!=serCert.value || this.pSB!=pSB.options[pSB.selectedIndex].value || this.certype.toLowerCase()!=certype.value);
if (certype.options[certype.selectedIndex].value=="factory" ) {
if (isDirty) {
cmd = "masterip '"+ip+"' ipsec-factory-cert master-mac-1 '" + pMac1.value + "'";
if (pMac2.value.length>0) {
cmd += " master-mac-2 '" + pMac2.value + "'";
}
}
} else {
if (caCert.value.length==0) {
this.getResult("CA Certificate value cannot be empty.",clr);
caCert.select();
return;
}
if (serCert.value.length==0) {
this.getResult("Server Certificate value cannot be empty.",clr);
serCert.select();
return;
}
if (isDirty) {
if (pSB.options[pSB.selectedIndex].value=="") {
cmd = "masterip \""+ip+"\" ipsec-custom-cert master-mac-1 \"" + pMac1.value + "\"";
cmd += " ca-cert '" + caCert.value + "' server-cert '" + serCert.value + "'";
if (pMac2.value.length>0) {
cmd += " master-mac-2 \"" + pMac2.value + "\" ";
}
} else {
cmd = "masterip \""+ip+"\" ipsec-custom-cert master-mac-1 \"" + pMac1.value + "\"";
cmd += " ca-cert '" + caCert.value + "' server-cert '" + serCert.value + "'";
if (pMac2.value.length>0) {
cmd += " master-mac-2 \"" + pMac2.value + "\" ";
}
cmd += " suite-b " + pSB.options[pSB.selectedIndex].value;
}
}
}
if (lfqdn.value.length > 0) {
cmd += " fqdn \"" + lfqdn.value + "\"";
}
if (cmd != '') commands[commands.length] = cmd;
}
} else if (role && role.value == "Master" && this.role != role.value) {
commands[commands.length] = "no masterip";
}
if (WebUtil.isUSBCapable()) {
t_uplink_cmd = this.swUplink.buildCommand(viewOnly);
if (t_uplink_cmd.length > 0) {
for (var tuid = 0; tuid < t_uplink_cmd.length; tuid++) {
commands[commands.length] = t_uplink_cmd[tuid];
}
}
}
if (WebUtil.isMaster("string").toLowerCase().match("master")) {
var ipsecCmd = LocalConfig.storeCommands(viewOnly);
if (ipsecCmd.length > 0) commands = commands.concat(ipsecCmd);
var papiKey = document.getElementsByName("papiKey")[0].value.trim(),
papiKeyRe = document.getElementsByName("papikeyRe")[0].value.trim();
if(papiKey!==papiKeyRe){
this.getResult("PAPI key do not match with retyped PAPI key.", 'red');
return;
}
else if(papiKey!=="" && (papiKey.length<10 ||papiKey.length>64)){
this.getResult("PAPI key length must be between 10 and 64 characters.", 'red');
return;
}
var papiSecCmd = papiSecurity.papiSecCommand(viewOnly);
if (papiSecCmd.length > 0) commands = commands.concat(papiSecCmd);
}
var mgmtip = document.getElementsByName('mgmtipaddresstext')[0].value;
if (this.oldswitchip != WebUtil.trimString(mgmtip)) {
if (mgmtip != "") {
var flagmgmtip = WebUtil.validateIP(mgmtip);
if (flagmgmtip.length != 0) {
var clrs = "red";
this.getResult("Loopback IPv4 Address :" + flagmgmtip, clrs);
return;
}
commands[commands.length] = "interface loopback ip address \"" + mgmtip + "\"";
} else {
commands[commands.length] = "interface loopback no ip address";
}
}
var mgmtipv6 = document.getElementsByName('mgmtipv6addresstext')[0].value;
if (this.oldv6loopback != WebUtil.trimString(mgmtipv6)) {
if (mgmtipv6 != "") {
var flagmgmtipv6 = "Enter a valid IPv6 Address";
flagmgmtipv6 = (WebUtil.validateIP(mgmtipv6, "v6").length == 0) ? "" : flagmgmtipv6;
if (flagmgmtipv6.length != 0) {
var clrs = "red";
WebUtil.stopWait();
this.getResult("Loopback IPv6 Address :" + flagmgmtipv6, clrs);
return;
}
commands[commands.length] = "interface loopback ipv6 address \"" + mgmtipv6 + "\"";
} else {
commands[commands.length] = "interface loopback no ipv6 address";
}
}
if (this.chgFipsMode.isFipsBuild()) {
if ((fipsModeCmd = this.chgFipsMode.buildCmd()) != "") {
commands[commands.length] = fipsModeCmd;
}
}
if ((swLoc = this.swLocation.buildCmd(true)) != "") commands[commands.length] = swLoc;
if ((cipCmd = this.swIpAddr.buildCmd()) != "") if (typeof(cipCmd) != 'String') {
for (var k = 0; k < cipCmd.length; k++) {
commands[commands.length] = cipCmd[k];
}
} else commands[commands.length] = cipCmd;
var muxvlan = new Array();
muxvlan = this.newmuxvlan;
for (var i = 0; i < this.oldmuxvlan.length; i++) {
var flag = 0;
for (var j = 0; j < muxvlan.length; j++) {
if (this.oldmuxvlan[i] == muxvlan[j]) flag = 1;
}
if (flag == 0) commands[commands.length] = "no mux-vlan \"" + this.oldmuxvlan[i] + "\"";
}
for (var i = 0; i < muxvlan.length; i++) {
var flag = 0;
for (var j = 0; j < this.oldmuxvlan.length; j++) {
if (this.oldmuxvlan[j] == muxvlan[i]) flag = 1;
}
if (flag == 0) commands[commands.length] = "mux-vlan \"" + muxvlan[i] + "\"";
}
var clr = 'red';
var forwarddelay = document.getElementsByName('forwardtimetext')[0].value;
var maxage = document.getElementsByName('maxagetext')[0].value;
var hellotime = document.getElementsByName('hellotimetext')[0].value;
var priority = document.getElementsByName('prioritytext')[0].value;
var syspriority = "";
if (this.isLACPApplicable()) {
syspriority = document.getElementsByName('syspriority')[0].value;
if (this.validateLACPPriority(syspriority) == false) {
this.getResult("LACP: System Priority must be between 1 and 65535.", clr);
return;
}
}
if (this.validateForwardTime(forwarddelay) == false) {
this.getResult("Spanning Tree Configuration: Forwarding time must be between 4 and 30.", clr);
return;
}
if (this.validateHelloTime(hellotime) == false) {
this.getResult("Spanning Tree Configuration: Hello time must be between 1 and 10.", clr);
return;
}
if (this.validateMaxAge(maxage) == false) {
this.getResult("Spanning Tree Configuration: Maximum age must be between 6 and 40.", clr);
return;
}
if (this.validatePriority(priority) == false) {
this.getResult("Spanning Tree Configuration: Priority must be between 0 and 65535.", clr);
return;
}
var vm = document.getElementsByName('sptreeon')[0];
if (vm.checked != this.oldsptree) {
if (vm.checked) {
commands[commands.length] = "spanning-tree";
}
else {
commands[commands.length] = "no spanning-tree";
}
}
var modetype = document.getElementsByName('modeType');
if (modetype[0].checked && modetype[0].value != this.oldPvstMode)
commands[commands.length] = "spanning-tree mode rapid";
if (modetype[1].checked && modetype[1].value != this.oldPvstMode)
commands[commands.length] = "spanning-tree mode rapid-pvst";
if (forwarddelay != "" && forwarddelay != this.oldforwarddelay) commands[commands.length] = "spanning-tree forward-time " + forwarddelay;
if (maxage != "" && maxage != this.oldmaxage) commands[commands.length] = "spanning-tree max-age " + maxage;
if (hellotime != "" && hellotime != this.oldhellotime) commands[commands.length] = "spanning-tree hello-time " + hellotime;
if (priority != "" && priority != this.oldpriority) commands[commands.length] = "spanning-tree priority " + priority;
if (this.isLACPApplicable()) {
if (syspriority != "" && syspriority != this.oldsyspriority) commands[commands.length] = "lacp system-priority " + syspriority;
}
if (oem_shortname == "Alcatel") {
var vm = document.getElementsByName("amapenabled")[0];
if (vm.checked != this.oldamapenabled) {
if (vm.checked) {
commands[commands.length] = "amap enable";
} else {
commands[commands.length] = "amap disable";
}
}
}
this.viewcommandlist = new Array();
this.viewcommandlist = commands;
}
this.onUpdate = function () {
var clrs = "red";
var commands = new Array();
var errstr = "";
var role = document.getElementsByName('masteriprole')[0];
var value = this.swUplink.uplink.val;
var swLocCmd = "",
fipsModeCmd = "",
cipCmd = "";
if(WebUtil.isUSBCapable()){
var wpriocmd = "uplink wired priority ",
wvlancmd = "uplink wired vlan ",
cpriocmd = "uplink cellular priority ",
uplink_status_cmd = {Enabled: "uplink enable",Disabled: "uplink disable"},
uplink_health_status_cmd = {Enabled: "uplink health-check enable",Disabled: "uplink health-check disable"},
uplinkTable = value["Uplink Management Table"],
uplink_status_oldval,
uplink_status_newval,
new_wired_prio = document.getElementsByName("def_wired_priority")[0].value.trim(),
new_cell_prio = document.getElementsByName("def_cell_priority")[0].value.trim(),
old_wired_prio = value.wired_prio,
old_cell_prio = value.cell_prio,
uplink_health_status_oldval,
uplink_health_status_newval;
}
var i,
l,
j,
m,
y,
z;
if(WebUtil.isUSBCapable()){
var uplink_status = document.getElementsByName("uplink_status"),
uplinkHc_data           = this.swUplink.uplink,
ipProbe_data            = uplinkHc_data.probe["IP Probe Entries"]?uplinkHc_data.probe["IP Probe Entries"]:"",
healthChkIpFqdn_old     = uplinkHc_data.val.data[2] ? uplinkHc_data.val.data[2].toLowerCase().match(new RegExp(/uplink health-check ip\/fqdn:\s(.*)/))[1].split("(")[0].trim() : "",
probmode_old            = ipProbe_data?ipProbe_data["row"][0][ipProbe_data["header"][1]]:"",
probInterval_old        = ipProbe_data?ipProbe_data["row"][0][ipProbe_data["header"][2]]:"",
probPocketBrust_old     = ipProbe_data?ipProbe_data["row"][0][ipProbe_data["header"][4]]:"",
wanretries_old          = ipProbe_data?ipProbe_data["row"][0][ipProbe_data["header"][3]]:"",
healthCheckIpOrFqdnOpt = document.getElementsByName("healthCheckIpOrFqdn"),
healthChkIpFqdn_new = document.getElementById("healthChkIpFqdn").value,
probmode_old = document.getElementById("probmode").value,
probmode_new = "",
probInterval_new = document.getElementById("probInterval").value,
probPocketBrust_new = document.getElementById("probPocketBrust").value,
wanretries_new = document.getElementById("wanretries").value;
var uplink_health_status = document.getElementsByName("uplink_health_status");
}
if ((swLocCmd = this.swLocation.buildCmd()) != "") commands[commands.length] = swLocCmd;
if (this.chgFipsMode.isFipsBuild()) {
if ((fipsModeCmd = this.chgFipsMode.buildCmd()) != "") {
commands[commands.length] = fipsModeCmd;
}
}
if(WebUtil.isUSBCapable()){
m = uplinkTable["row"].length;
for(j=0; j<m; j++){
if(uplinkTable["row"][j].flag.is_deleted && !uplinkTable["row"][j].flag.is_added){
commands.push('no uplink '+ uplinkTable["row"][j]["Uplink Type"].toLowerCase() +' ' + uplinkTable["row"][j]["Properties"]);
}
if(!uplinkTable["row"][j].flag.is_deleted && uplinkTable["row"][j].flag.is_added){
commands.push('uplink '+ uplinkTable["row"][j]["Uplink Type"].toLowerCase() +' ' + uplinkTable["row"][j]["Properties"]);
commands.push('uplink  wired ' + uplinkTable["row"][j]["Properties"] + ' priority '+ uplinkTable["row"][j]["Priority"]);
}
}
}
if (role && role.value == "Local") {
var ip = document.getElementsByName('masteripadd')[0].value;
var flag = WebUtil.validateIP(ip);
if (flag.length != 0) {
WebUtil.stopWait();
this.getResult("Master IP address :" + flag, clrs);
return;
}
}
if (WebUtil.isMaster("string").toLowerCase().match("master")) {
var ipsecCmd = LocalConfig.storeCommands(false);
if (ipsecCmd.length > 0) commands = commands.concat(ipsecCmd);
var papiKey = document.getElementsByName("papiKey")[0].value.trim(),
papiKeyRe = document.getElementsByName("papikeyRe")[0].value.trim();
if(papiKey!==papiKeyRe){
alert("PAPI key do not match with retyped PAPI key.");
return;
}
else if(papiKey!=="" && (papiKey.length<10 ||papiKey.length>64)){
alert("PAPI key length must be between 10 and 64 characters.");
return;
}
var papiSecCmd = papiSecurity.papiSecCommand(false);
if (papiSecCmd.length > 0) commands = commands.concat(papiSecCmd);
}
var muxvlan = new Array();
muxvlan = this.newmuxvlan;
for (var i = 0; i < this.oldmuxvlan.length; i++) {
var flag = 0;
for (var j = 0; j < muxvlan.length; j++) {
if (this.oldmuxvlan[i] == muxvlan[j]) flag = 1;
}
if (flag == 0) commands[commands.length] = "no mux-vlan \"" + this.oldmuxvlan[i] + "\"";
}
for (var i = 0; i < muxvlan.length; i++) {
var flag = 0;
for (var j = 0; j < this.oldmuxvlan.length; j++) {
if (this.oldmuxvlan[j] == muxvlan[i]) flag = 1;
}
if (flag == 0) commands[commands.length] = "mux-vlan \"" + muxvlan[i] + "\"";
}
this.showcommands = commands;
var forwarddelay = document.getElementsByName('forwardtimetext')[0].value;
var maxage = document.getElementsByName('maxagetext')[0].value;
var hellotime = document.getElementsByName('hellotimetext')[0].value;
var priority = document.getElementsByName('prioritytext')[0].value;
var syspriority = "";
if (this.isLACPApplicable()) {
syspriority = document.getElementsByName('syspriority')[0].value;
if (this.validateLACPPriority(syspriority) == false) {
alert("LACP: System Priority must be between 1 and 65535.");
return;
}
}
if (this.validateForwardTime(forwarddelay) == false) {
alert("Forwarding time must be between 4 and 30.");
return;
}
if (this.validateHelloTime(hellotime) == false) {
alert("Hello time must be between 1 and 10.");
return;
}
if (this.validateMaxAge(maxage) == false) {
alert("Maximum age must be between 6 and 40.");
return;
}
if (this.validatePriority(priority) == false) {
alert("Priority must be between 0 and 65535.");
return;
}
var vm = document.getElementsByName('sptreeon')[0];
if (vm.checked != this.oldsptree) {
if (vm.checked) {
commands[commands.length] = "spanning-tree";
} else {
commands[commands.length] = "no spanning-tree";
}
}
var modetype = document.getElementsByName('modeType');
if (modetype[0].checked && modetype[0].value != this.oldPvstMode)
commands[commands.length] = "spanning-tree mode rapid";
if (modetype[1].checked && modetype[1].value != this.oldPvstMode)
commands[commands.length] = "spanning-tree mode rapid-pvst";
if (forwarddelay != "" && forwarddelay != this.oldforwarddelay) commands[commands.length] = "spanning-tree forward-time " + forwarddelay;
if (maxage != "" && maxage != this.oldmaxage) commands[commands.length] = "spanning-tree max-age " + maxage;
if (hellotime != "" && hellotime != this.oldhellotime) commands[commands.length] = "spanning-tree hello-time " + hellotime;
if (priority != "" && priority != this.oldpriority) commands[commands.length] = "spanning-tree priority " + priority;
if (this.isLACPApplicable()) {
if (syspriority != "" && syspriority != this.oldsyspriority) commands[commands.length] = "lacp system-priority " + syspriority;
}
if (oem_shortname == "Alcatel") {
var vm = document.getElementsByName("amapenabled")[0];
if (vm.checked != this.oldamapenabled) {
if (vm.checked) {
commands[commands.length] = "amap enable";
} else {
commands[commands.length] = "amap disable";
}
}
}
if (WebUtil.isUSBCapable()) {
var vlanEl = document.getElementsByName('src_ipaddr_uplink'),
vlanOptValue = (vlanEl.length > 0)? vlanEl[0].value : null;
if (vlanOptValue && vlanOptValue != "") {
t_uplink_cmd = this.swUplink.buildCommand();
if (t_uplink_cmd.length > 0) {
for (var tuid = 0; tuid < t_uplink_cmd.length; tuid++) {
commands[commands.length] = t_uplink_cmd[tuid];
}
}
}
l = uplink_status.length;
for(i=0; i<l; i++){
if(uplink_status[i].checked){
uplink_status_newval = uplink_status[i].value;
break;
}
}
uplink_status_oldval = WebUtil.trimString(this.swUplink.uplink.val.data[0].split(/Uplink Manager:(.*)/g)[1]);
if(uplink_status_oldval !== uplink_status_newval){
commands[commands.length] = uplink_status_cmd[uplink_status_newval];
}
if(new_wired_prio != old_wired_prio){
if(new_wired_prio == ""){
commands[commands.length] ="no uplink wired priority ";
}
else{
if(isNaN( new_wired_prio ) || new_wired_prio < 0 || new_wired_prio > 255){
alert("Priority must be between 1 and 255");
return;
}
else {
commands[commands.length] ="uplink wired priority " + new_wired_prio;
}
}
}
if(new_cell_prio != old_cell_prio){
if( new_cell_prio == ""){
commands[commands.length] ="no uplink cellular priority ";
}
else{
if(isNaN( new_cell_prio ) || new_cell_prio < 0 || new_cell_prio > 255){
alert("Priority must be between 1 and 255");
return;
}
else {
commands[commands.length] ="uplink cellular priority " + new_cell_prio;
}
}
}
y = uplink_health_status.length;
for(z=0; z<y; z++){
if(uplink_health_status[z].checked){
uplink_health_status_newval = uplink_health_status[z].value;
break;
}
}
uplink_health_status_oldval = WebUtil.trimString(this.swUplink.uplink.val.data[1].split(/Uplink Health-check:(.*)/g)[1]);
if(uplink_health_status_oldval !== uplink_health_status_newval){
commands[commands.length] = uplink_health_status_cmd[uplink_health_status_newval];
}
var healthChkIpFqdn = "";
if(healthChkIpFqdn_new !="") {
for(var i = 0; i < healthCheckIpOrFqdnOpt.length; i++) {
if(healthCheckIpOrFqdnOpt[i].checked) {
healthChkIpFqdn = healthCheckIpOrFqdnOpt[i].value;
break;
}
}
}
flag = "";
if(healthChkIpFqdn_new != "" && healthChkIpFqdn == "") {
alert("Uplink IP/FQDN of remote host: Please select WAN health check IP/FQDN");
return;
} else if(healthChkIpFqdn_new != "" && healthChkIpFqdn == "ip") {
var validIp = WebUtil.validateIP(healthChkIpFqdn_new);
if(validIp.length) {
alert("Uplink IP/FQDN of remote host: "+validIp);
return;
}
}
if(healthChkIpFqdn_new == "" && healthChkIpFqdn_new != healthChkIpFqdn_old) {
commands.push("no uplink health-check ip");
} else if(healthChkIpFqdn_new != "" && healthChkIpFqdn_new != healthChkIpFqdn_old) {
commands.push("uplink health-check ip '"+healthChkIpFqdn_new+"'");
}
if(uplink_health_status_newval != "Disabled") {
if(probInterval_new && (isNaN( probInterval_new ) || probInterval_new < 10 || probInterval_new > 3600)){
alert("Probe Interval (sec): Please enter frequency <10-3600>");
return;
}
if(probPocketBrust_new && (isNaN( probPocketBrust_new ) || probPocketBrust_new < 1 || probPocketBrust_new > 16)){
alert("Packet Burst Per Probe: Please enter burst-size <1-16>");
return;
}
if(wanretries_new && (isNaN( wanretries_new ) || wanretries_new < 1 || wanretries_new > 255)){
alert("Probe Retries: Please enter Retry count <1-255>");
return;
}
if(probInterval_new == "" && probInterval_new != probInterval_old) {
commands.push("ip probe default no frequency");
} else if(probInterval_new != "" && probInterval_new != probInterval_old) {
commands.push("ip probe default frequency "+probInterval_new);
}
if(probPocketBrust_new == "" && probPocketBrust_new != probPocketBrust_old) {
commands.push("ip probe default no burst-size");
} else if(probPocketBrust_new != "" && probPocketBrust_new != probPocketBrust_old) {
commands.push("ip probe default burst-size "+probPocketBrust_new);
}
if(wanretries_new == "" && wanretries_new != wanretries_old) {
commands.push("ip probe default no retries");
} else if(wanretries_new != "" && wanretries_new != wanretries_old) {
commands.push("ip probe default retries "+wanretries_new);
}
}
}
for (var n = 0; n < commands.length; n++) {
var xDoc = WebUtil.execXml(WebUtil.execCommandContextXml + "?" + commands[n]);
var dataNode = null;
if (xDoc != null) dataNode = WebUtil.getResult(xDoc);
if (WebUtil.isError(dataNode)) {
WebUtil.stopWait();
var clrs = "red";
this.getResult("Error changing configuration :" + WebUtil.isError(dataNode), clrs);
errstr = WebUtil.isError(dataNode);
var err = 'Error changing configuration :' + WebUtil.isError(dataNode);
location = '/screens/switch/config_switch_general.html?msg={"txt":"'+err+'","color":"red"}';
return;
}
}
this.deletedNTPServers = new Array();
var switchcomm = new Array();
var arr = layer23.getSwitchRole();
var roleCmd = "";
var count1 = 0;
var role = document.getElementsByName('masteriprole')[0];
var sw_warning_msg = "The Switch role";
var fin_warning_msg = " was changed. After doing this, you will need to save the configuration and reload the switch. Do you want to proceed?";
var cip_warning_msg = "he " + WebUtil.switchKeyword + " IP Address ";
var certype = document.getElementsByName("certype")[0];
var caCert = document.getElementsByName("caCert")[0];
var serCert = document.getElementsByName("serCert")[0];
var pMac1 = document.getElementsByName("pMac1")[0];
var pMac2 = document.getElementsByName("pMac2")[0];
var pSB = document.getElementsByName("pSB")[0];
var authCtrls = document.getElementsByName("auth");
var auth = "certificate";
if (authCtrls[0].checked) {
auth = "key";
}
var ipseckey = "";
if (role && role.value == "Local") {
if (auth == "key") {
var ip = document.getElementsByName('masteripadd')[0].value
var ipseckeyctrl = document.getElementsByName('masteripseckey')[0];
var ipseckey = ipseckeyctrl.value;
var reipseckey = document.getElementsByName('masterreipseckey')[0].value;
if (ipseckey.length <= 0) {
WebUtil.stopWait();
this.getResult("IPSec key cannot be empty.", "red");
return;
}
if (WebUtil.checkInvalidPasswd(ipseckeyctrl)) {
WebUtil.stopWait();
return;
}
if (ipseckey != reipseckey) {
WebUtil.stopWait();
this.getResult("IPSec Key do not match.", "red");
return;
}
} else {
if (pMac1.value.length == 0) {
this.getResult("Master MAC address cannot be empty.", clr);
pMac1.select();
return;
}
if (!WebUtil.validateMacAddress(pMac1.value)) {
this.getResult("Invalid Master's MAC address.", clr);
pMac1.select();
return;
}
if (pMac2.value.length > 0 && !WebUtil.validateMacAddress(pMac2.value)) {
this.getResult("Invalid Redundant Master's MAC address.", clr);
pMac2.select();
return;
}
if (certype.options[certype.selectedIndex].value == "custom") {
if (caCert.value.length == 0) {
this.getResult("CA Certificate value cannot be empty.", clr);
caCert.select();
return;
}
if (serCert.value.length == 0) {
this.getResult("Server Certificate value cannot be empty.", clr);
serCert.select();
return;
}
}
}
} else ip = this.localip;
var mgmtip = document.getElementsByName('mgmtipaddresstext')[0].value;
var mgmtipv6 = document.getElementsByName('mgmtipv6addresstext')[0].value;
var isCipChanged = this.swIpAddr.getFlag();
var lfqdn = document.getElementsByName("local_fqdn")[0];
var srcip = document.getElementsByName("src_ipaddr_uplink")[0];
var isRoleChanged = (this.role != role.value || this.localip != ip || this.ipsec_f || this.pMac1 != pMac1.value || this.pMac2 != pMac2.value || this.caCert != caCert.value || this.serCert != serCert.value || this.pSB != pSB.options[pSB.selectedIndex].value || (auth == "cert" && this.certype.toLowerCase() != certype.value));
if (this.role != "Standby" && (isRoleChanged || this.oldswitchip != mgmtip || isCipChanged) || this.oldv6loopback != mgmtipv6) {
var warn_msg = "";
warn_msg = (isRoleChanged) ? sw_warning_msg : "";
if (isCipChanged) {
warn_msg += (warn_msg.length > 0) ? " and t" : "T";
warn_msg += cip_warning_msg;
}
warn_msg += fin_warning_msg;
if (isRoleChanged || isCipChanged) {
if (!confirm(warn_msg)) {
WebUtil.stopWait();
return;
}
}
if (this.oldswitchip != mgmtip) {
var cmdLoopback = "";
if (mgmtip != "") {
var flagmgmtip = WebUtil.validateIP(mgmtip);
if (flagmgmtip.length != 0) {
var clrs = "red";
WebUtil.stopWait();
this.getResult("Loopback IPv4 Address :" + flagmgmtip, clrs);
return;
}
cmdLoopback = "interface loopback ip address \"" + mgmtip + "\"";
} else cmdLoopback = "interface loopback no ip address";
var xDoc = WebUtil.execXml(WebUtil.execCommandContextXml + "?" + cmdLoopback);
}
if (this.oldv6loopback != mgmtipv6) {
var cmdLoopback = "";
var flagmgmtipv6 = "Enter a valid IPv6 Address";
if (mgmtipv6 != "") {
flagmgmtipv6 = (WebUtil.validateIP(mgmtipv6, "v6").length == 0) ? "" : flagmgmtipv6;
if (flagmgmtipv6.length != 0) {
var clrs = "red";
WebUtil.stopWait();
this.getResult("Loopback IPv6 Address :" + flagmgmtipv6, clrs);
return;
}
cmdLoopback = "interface loopback ipv6 address \"" + mgmtipv6 + "\"";
} else cmdLoopback = "interface loopback no ipv6 address";
var xDoc = WebUtil.execXml(WebUtil.execCommandContextXml + "?" + cmdLoopback);
}
if (isCipChanged) {
if ((cipCmd = this.swIpAddr.buildCmd()) != "") {
var xDoc = WebUtil.execXml(WebUtil.execCommandContextXml + "?" + cipCmd);
}
}
if (isRoleChanged) {
if (role && role.value == "Local") {
if (auth == "key") {
roleCmd = "?masterip \"" + ip + "\" ";
if (ipseckey != "") roleCmd += "ipsec \"" + WebUtil.fixpasswdCMD(ipseckey) + "\"";
if (srcip && srcip.options[srcip.selectedIndex].value != "") {
roleCmd += " interface"
if (!WebUtil.isUSBCapable()) {
roleCmd += " vlan " + srcip.options[srcip.selectedIndex].value;
} else {
roleCmd += " uplink";
}
}
if (lfqdn.value.length > 0) {
roleCmd += " fqdn \"" + lfqdn.value + "\"";
}
} else {
if (certype.options[certype.selectedIndex].value == "factory") {
roleCmd = "?masterip \"" + ip + "\" ipsec-factory-cert master-mac-1 \"" + pMac1.value + "\"";
if (pMac2.value.length > 0) {
roleCmd += " master-mac-2 \"" + pMac2.value + "\"";
}
} else {
if (pSB.options[pSB.selectedIndex].value == "") {
roleCmd = "?masterip \"" + ip + "\" ipsec-custom-cert master-mac-1 \"" + pMac1.value + "\"";
roleCmd += " ca-cert \"" + caCert.value + "\" server-cert \"" + serCert.value + "\"";
if (pMac2.value.length > 0) {
roleCmd += " master-mac-2 \"" + pMac2.value + "\" ";
}
} else {
roleCmd = "?masterip \"" + ip + "\" ipsec-custom-cert master-mac-1 \"" + pMac1.value + "\"";
roleCmd += " ca-cert \"" + caCert.value + "\" server-cert \"" + serCert.value + "\"";
if (pMac2.value.length > 0) {
roleCmd += " master-mac-2 \"" + pMac2.value + "\" ";
}
roleCmd += " suite-b " + pSB.options[pSB.selectedIndex].value;
}
}
if (lfqdn.value.length > 0) {
roleCmd += " fqdn \"" + lfqdn.value + "\"";
}
}
var xDoc = WebUtil.execXml(WebUtil.execCommandContextXml + roleCmd);
} else if (role) {
var xDoc = WebUtil.execXml(WebUtil.execCommandContextXml + "?no masterip");
}
}
var dataNode = null;
if (xDoc != null) dataNode = WebUtil.getResult(xDoc);
if (WebUtil.isError(dataNode)) {
var clrs = "red";
this.getResult(WebUtil.isError(dataNode), clrs);
errstr = WebUtil.isError(dataNode);
location = '/screens/switch/config_switch_general.html?msg={"txt":"' + WebUtil.isError(dataNode) + '","color":"red"}';
return;
}
if (isRoleChanged) {
javascript: void(ArciHelper.commitChanges());
WebUtil.execXml("/screens/cmnutil/upgradeImageReboot.xml");
}
}
location = '/screens/switch/config_switch_general.html?msg={"txt":"Configuration Updated successfully","color":"blue"}';
}
this.getResult = function (res, clr) {
var tableHTML = "";
tableHTML += "<table>"
tableHTML += "<tr><td><font color='" + clr + "'>" + res + "</font>";
tableHTML += "</td></tr>";
tableHTML += "</table>";
var result = WebUtil.show('result', true);
result.innerHTML = tableHTML;
WebUtil.stopWait();
}
this.ToggleCommands = function (srcElt) {
elt = document.getElementById('commands');
var res = document.getElementById('result');
res.innerHTML = "<br />";
if (elt.style.display == 'block') {
elt.style.display = 'none';
srcElt.innerHTML = 'View Commands';
}
else {
elt.style.display = 'block';
srcElt.innerHTML = 'Hide Commands';
var commands = "";
var tableHTML = "";
tableHTML += "<table>"
tableHTML += "<tr><td>";
layer23.storeCommands(true);
if (this.viewcommandlist != "") {
for (var n = 0; n < this.viewcommandlist.length; n++) {
tableHTML += JsspCore.sgmlEntityEncode(this.viewcommandlist[n]) + "<br>";
}
} else tableHTML += WebUtil.noChangeMsg;
tableHTML += "</td></tr>";
tableHTML += "</table>";
elt.innerHTML = tableHTML;
}
}
this.onOk = function () {
var ok = document.getElementById('result');
ok.innerHTML = " ";
}
this.removeElement = function (elementnr, array) {
for (var i = elementnr; i < array.length; i++) {
array[i] = array[i + 1];
}
array.length = array.length - 1;
}
this.getDetails = function () {
var details = "";
for (var i = 0; i < this.showcommands.length; i++)
{
details += this.showcommands[i] + "\n";
}
var tableHTML = "";
tableHTML += "<table class=\"datatable\">";
tableHTML += "<tr class=\"lightrow\"><td align='left' colspan=\"3\">command details: </td></tr>";
tableHTML += "<tr class=\"darkrow\"><td colspan=\"3\"><TEXTAREA name=\"descrText\" rows=4 cols=120 title=\"Displays the list of information you entered\" disabled>";
tableHTML += "</TEXTAREA></td></tr>";
tableHTML += "</table>";
var desc = document.getElementById('detailsdesc');
desc.innerHTML = tableHTML;
if (document.getElementsByName('detailsbtn')[0].value == "Commands") {
var desc = document.getElementById('detailsdesc');
desc.innerHTML = tableHTML;
document.getElementsByName('descrText')[0].value = details;
document.getElementsByName('detailsbtn')[0].value = "Close";
}
else {
var desc = document.getElementById('detailsdesc');
desc.innerHTML = "";
document.getElementsByName('detailsbtn')[0].value = "Commands";
}
}
this.onUpdateSpanningTree = function (val) {
var commands = new Array();
if (val == true) {
var vm = document.getElementsByName('sptreeon')[0];
vm.checked = true;
var vm = document.getElementsByName('sptreeoff')[0];
vm.checked = false;
}
else {
var vm = document.getElementsByName('sptreeoff')[0];
vm.checked = true;
var vm = document.getElementsByName('sptreeon')[0];
vm.checked = false;
}
}
this.onModeOptions = function (flag) {
if (flag == true) {
document.getElementById('add_rapid').style.display = "";
} else {
document.getElementById('add_rapid').style.display = "none";
}
}
this.validateForwardTime = function (ft) {
if (ft == "") {
return;
}
ft = parseInt(ft, 10);
if (ft < 4 || ft > 30) {
return false;
}
else {
return true;
}
}
this.validateHelloTime = function (ft) {
if (ft == "") {
return;
}
ft = parseInt(ft, 10);
if (ft < 1 || ft > 10) {
return false;
}
else {
return true;
}
}
this.validateMaxAge = function (ft) {
if (ft == "") {
return;
}
ft = parseInt(ft, 10);
if (ft < 6 || ft > 40) {
return false;
}
else {
return true;
}
}
this.validatePriority = function (ft) {
if (ft == "") {
return;
}
ft = parseInt(ft, 10);
if (ft < 0 || ft > 65535) {
return false;
}
else {
return true;
}
}
this.validateLACPPriority = function (ft) {
if (ft == "") return;
ft = parseInt(ft, 10);
if (ft < 1 || ft > 65535) return false;
else return true;
}
}
layer23 = new layer23();
function MuxConfig() {
this.mObj = new Object();
this.getMuxInfo = function () {
var cmd = "?show tunneled-node config";
var xDoc = WebUtil.execXml(WebUtil.execCommandContextXml + cmd);
var dataNode = null;
if (xDoc != null) dataNode = WebUtil.getResult(xDoc);
if (WebUtil.isError(dataNode)) {
alert(WebUtil.isError(dataNode));
return;
}
this.getMuxObj(dataNode.getElementsByTagName('data'));
}
this.getMuxObj = function (node) {
this.mObj = new Object();
this.mObj.client = false;
this.mObj.server = false;
this.mObj.serverIpAddr = "";
this.mObj.tunnelNodeMTU = "";
for (var i = 0; i < node.length; i++) {
var aVal = node[i].attributes[0].nodeValue;
var nVal = node[i].childNodes[0].nodeValue;
if (aVal.toLowerCase()== "tunneled node" ) this.mObj.client = (nVal.match("Enabled") != null) ? true : false;
else if (aVal.toLowerCase().match("tunneled node server") != null) {
if (WebUtil.validateIP(nVal) != "") this.mObj.server = (nVal.match("Enabled") != null) ? true : false;
else {
this.mObj.client = (this.mObj.server) ? false : this.mObj.client;
this.mObj.serverIpAddr = nVal;
}
} else if (aVal.toLowerCase().match("tunnel loop prevention")) {
this.mObj.loopPrevention = (nVal.match("Disable")) ? false : true;
} else if (aVal.toLowerCase().match("tunnel node mtu")) {
this.mObj.tunnelNodeMTU = nVal;
}
}
}
this.show = function () {
var inputFlag = (this.mObj.client && this.mObj.serverIpAddr != "");
var str = "";
str = "<table class='datatable'><tbody>";
str += "<tr><td class='labelcell' width='30%'>Enable Wired Access Concentrator</td>";
str += "<td width='70%'><input type='checkbox' class='radiocheckbox' name='enableWac' ";
str += (this.mObj.client) ? "checked" : "";
str += " onClick='MuxConfig.onClickMuxEnable(this)' /></td></tr>";
str += "<tr><td class='labelcell'>Wired Access Concentrator Server IP</td>";
str += "<td><input type='text' name='wacServerIpAddr' value='";
str += (inputFlag) ? this.mObj.serverIpAddr : "";
str += "' /></td></tr>";
str += "<tr><td class='labelcell'>Enable Wired Access Concentrator Server</td>";
str += "<td><input type='checkbox' class='radiocheckbox' name='enableWacServer' ";
str += (this.mObj.server) ? "checked" : "";
str += " onClick='MuxConfig.onClickMuxEnable(this)' /></td></tr>";
str += "<tr><td class='labelcell'>Enable Wired Access Concentrator Loop Prevention</td>";
str += "<td><input type='checkbox' clas='radiocheckbox' name='enableLoopPrevention' ";
str += (this.mObj.loopPrevention) ? "checked" : "";
str += " /></td></tr>";
if(this.mObj.serverIpAddr){
str += "<tr id='tnmlabel'><td class='labelcell' width='30%'>Tunnel Node MTU</span></td>";
str += "<td width='70%'><input type='text' name='tunnelnodeMTU' size='5' maxlength='5' value='"+ this.mObj.tunnelNodeMTU +"'/></td></tr>";
str += "</tr>";
}
str += "</tbody></table>";
return str;
}
this.showProfile = function () {
profileHelper.manage();
this.mgmt_prof = profileHelper.getProfileObject("wired_auth")
profileHelper.manage(this.mgmt_prof);
this.mgmt_prof.expctrl.state = 1;
if (this.mgmt_prof != null) {
var buf = "";
for (var i = 0; i < this.mgmt_prof.ctrls.length; i++) {
if (this.mgmt_prof.ctrls[i].ctype == "profile") {
prof = this.mgmt_prof.ctrls[i].val;
prof.getData(prof.sprof, false, false);
this.mgmt_prof.evt.proflist.add(prof);
buf += prof.showDetail(prof.sprof);
}
}
return buf;
}
}
this.getHeaderHTML = function () {
this.getMuxInfo();
var str = "";
str = "<h2 class='sectiontitle'><em>Advanced Services > Wired Access > </em>Wired Access Concentration</h2>";
str += "<div id='tabcontentscontainer'>";
str += "<div class='genericcontainer'>";
str += "<div class='containerheader'><h3>Wired Access Concentration Configuration</h3></div>";
str += this.show();
str += "</div>";
str += "<div class='genericcontainer'>";
str += "<div class='containerheader'><h3>Wired Access AAA Profile</h3></div>";
str += "<div id='spanel2'>";
str += this.showProfile();
str += "</div>";
str += "</div>";
str += "<br />";
str += WebUtil.showApplyCommandBar("&nbsp;", "MuxConfig.toggleCommands( this )", "MuxConfig.applyCmds()");
str += "</div>";
var vm = WebUtil.show("displayArea", true);
vm.innerHTML = str;
ArciNavList.setActive("Wired Access");
var t = (this.mObj.client) ? document.getElementsByName('enableWac')[0] : document.getElementsByName('enableWacServer')[0];
this.onClickMuxEnable(t);
}
this.onClickMuxEnable = function (enChecked) {
var enWac = document.getElementsByName('enableWac')[0];
var wacIpAddr = document.getElementsByName('wacServerIpAddr')[0];
var enWacServer = document.getElementsByName('enableWacServer')[0];
var tnmlabelsts = document.getElementById('tnmlabel');
if ((enChecked.name == "enableWacServer" && enChecked.checked) ||
(enChecked.name == "enableWac" && !enChecked.checked)) {
enWac.checked = false;
enWacServer.checked = true;
if(tnmlabelsts)
tnmlabelsts.style.display="none";
WebUtil.enableTextField(wacIpAddr, false);
} else {
enWac.checked = true;
enWacServer.checked = false;
if(tnmlabelsts)
tnmlabelsts.style.display="";
WebUtil.enableTextField(wacIpAddr, true);
}
}
this.toggleCommands = function (srcElem) {
var cmdDiv = document.getElementById('commands');
if (cmdDiv.style.display == 'block') {
cmdDiv.style.display = 'none';
srcElem.innerHTML = "View Commands";
} else {
var commands = this.buildCmd(true);
var dispCmd = "";
for (var i = 0; i < commands.length; i++)
dispCmd += commands[i] + "<br />";
if (commands.length == 0) dispCmd = WebUtil.noChangeMsg;
var vm = document.getElementById('commands');
vm.innerHTML = dispCmd;
cmdDiv.style.display = 'block';
srcElem.innerHTML = "Hide Commands";
}
}
this.buildCmd = function (isForView) {
var enWac = document.getElementsByName('enableWac')[0];
var wacIpAddr = document.getElementsByName('wacServerIpAddr')[0];
var enWacServer = document.getElementsByName('enableWacServer')[0];
var enLoopPrevention = document.getElementsByName("enableLoopPrevention")[0];
var tunnelnodeMTUVal = document.getElementsByName("tunnelnodeMTU")[0];
var cmd = new Array();
var bCmd = (isForView) ? "&nbsp;&nbsp;" : "";
bCmd += "tunneled-node-address ";
if (enWacServer.checked) {
if (this.mObj.server != enWacServer.checked) {
cmd[cmd.length] = bCmd + "0.0.0.0";
}
}
if (enWac.checked) {
if (WebUtil.validateIP(wacIpAddr.value) != "") {
alert(WebUtil.validateIP(wacIpAddr.value));
wacIpAddr.select();
return false;
}
if (this.mObj.serverIpAddr != wacIpAddr.value) {
cmd[cmd.length] = bCmd + wacIpAddr.value;
}
}
if (enLoopPrevention.checked != this.mObj.loopPrevention) {
var tcmd = "tunnel-loop-prevention";
if (enLoopPrevention.checked) cmd[cmd.length] = tcmd;
else cmd[cmd.length] = "no " + tcmd;
}
if(tunnelnodeMTUVal){
if(tunnelnodeMTUVal.value != "" && (isNaN(tunnelnodeMTUVal.value) || tunnelnodeMTUVal.value < 1 || tunnelnodeMTUVal.value > 65532)){
alert("Tunnel node MTU value should between (1-65532)");
tunnelnodeMTUVal.select();
return false;
}else{
if(tunnelnodeMTUVal.value != "" && (tunnelnodeMTUVal.value != this.mObj.tunnelNodeMTU))
cmd[cmd.length] = "tunnel-node-mtu "+tunnelnodeMTUVal.value;
else if(tunnelnodeMTUVal.value == "" && this.mObj.tunnelNodeMTU !=1400)
cmd[cmd.length] = "no tunnel-node-mtu";
else
tunnelnodeMTUVal.value = 1400;
}
}
var proflist = profileHelper.proflist.getArray();
for (var i = 0; i < proflist.length; i++) {
var cmds = proflist[i].buildCommands(isForView);
if (cmds.length > 0) cmd = cmd.concat(cmds);
}
return cmd;
}
this.applyCmds = function () {
var commands = this.buildCmd();
var errMsg = new Array();
var dispRes = "";
if(commands.length>0){
for (var i = 0; i < commands.length; i++) {
var xDoc = WebUtil.execXml(WebUtil.execCommandContextXml + "?" + commands[i]);
var dataNode = null;
if (xDoc != null) dataNode = WebUtil.getResult(xDoc);
if (WebUtil.isError(dataNode)) errMsg[errMsg.length] = WebUtil.isError(dataNode);
}
var clr = "blue";
if (errMsg.length == 0) dispRes = "<font color='" + clr + "'>Configuration Updated Successfully.</font>";
else {
var str = "";
clr = "red";
dispRes = "<table><tbody>";
for (var j = 0; j < errMsg.length; j++)
dispRes += "<tr><td><font color='" + clr + "'>" + errMsg[j] + "</font></td></tr>";
dispRes += "</tbody></table>";
}
this.getHeaderHTML();
var resDiv = document.getElementById('result');
resDiv.innerHTML = dispRes;
}
}
}
MuxConfig = new MuxConfig();
