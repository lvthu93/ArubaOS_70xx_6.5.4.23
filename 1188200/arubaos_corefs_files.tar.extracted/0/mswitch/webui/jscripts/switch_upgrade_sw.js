var localSwUpgrade = function() {
var initialized = false;
var cfg_changed = false;
var rst_passwd  = true;
var enabled_btn = true;
var data = {"show":new Array(), "cfg":new Array()};
var light_tbl_obj = null;
var _verify_refresher = null;
var vm_id_mapping = {
"Upgrade configuration"    : "upgrade_sw"
, "Upgrade target"         : "upgrade_target"
, "Upgrade image files"    : "upgrade_img_verify"
, "All Controllers"        : "upgrade_status"
, "All Switches"           : "upgrade_status"
, "Reboot History Table"   : "reload_history"
, "No Config"              : "upgrade_en_cfg"
};
var cfg_mapping = {
"Protocol"               : "protocol"
, "Server IP address"    : "serverip"
, "Username"             : "username"
, "Password"             : "userpass"
, "Max downloads"        : "maxdl"
, "Reboot automatically" : "autorbt"
, "File path"            : "filepath"
};
var cmd = {
"show_upgrade_sw":"show upgrade configuration"
, "show_upgrade_prof" : "show upgrade-profile"
, "show_upgrade_st":"show upgrade status"
, "show_reload_history":"show boot history"
, "action_upgrade_purge_target":"upgrade target purge"
, "action_upgrade_target":"upgrade target [[all]@ [host <ipaddr>]@ [net <ipaddr> <netmask>]@]#"
, "cfg_upgrade_sw":"upgrade-profile protocol [[tftp serverip <serverip>]@ [ftp serverip <serverip> username <username> password \"<userpass>\" filepath <filepath>]@ [scp serverip <serverip> username <username> password \"<userpass>\" filepath <filepath>]@]#"
, "cfg_upgrade_sw_prefix"  :"upgrade-profile"
, "cfg_upgrade_sw_protocol":"protocol <protocol>"
, "cfg_upgrade_sw_serverip":"serverip <serverip>"
, "cfg_upgrade_sw_username":"username \"<username>\""
, "cfg_upgrade_sw_userpass":"password \"<userpass>\""
, "cfg_upgrade_sw_filepath":"filepath \"<filepath>\""
, "cfg_prefix":"upgrade-profile"
, "cfg_max_downloads":"max-downloads <maxdl>"
, "cfg_auto_reboot":"auto-reboot"
, "action_verify":"exit $ upgrade verify"
};
function init(reinit, which) {
if(reinit == null && initialized == true) {
return;
}
var xDoc = null, key = "";
var commands = get_commands("show", which);
cfg_changed = false;
rst_passwd  = true;
for(key in commands) {
xDoc = WebUtil.execXml(WebUtil.execCommandContextXml+"?"+commands[key]);
data["show"][key] = null;
if(xDoc != null) {
data["show"][key] = WebUtil.parseCliTable(xDoc);
}
}
if(initialized){
xDoc = WebUtil.execXml(WebUtil.execCommandContextXml + "?" + cmd['show_upgrade_prof']);
var config = jQuery.xml2json(xDoc).t.r,
upgradeData = {},
cliTable = new CliTable(),
rows = [],
th = [],
thixs = [],
i,
dkey;
for(i = 0; i < config.length; i++) {
cliTable.name = 'Upgrade configuration';
dkey = config[i].c[0];
if(dkey == 'Parameter') {
thixs[dkey] = 0;
thixs[config[i].c[1]] = 1;
th = config[i].c;
} else {
rows.push(config[i].c);
}
}
cliTable.rows = rows;
cliTable.th = th;
cliTable.thixs = thixs;
data["show"][key].unshift(cliTable);
}
data["cfg"] = {
"enable":false
, "protocol":""
, "serverip":""
, "username":""
, "userpass":""
, "filepath":"/"
, "maxdl"   :""
, "autorbt" :""
, "target"  :{
"all":false,
"entry":[]
}
};
initialized = true;
return initialized;
}
function gen_display_layout(type) {
var str = "";
if(type == "st") {
str = "<h2 class='sectiontitle'><em>"+WebUtil.switchKeyword+" > </em>Image Management Status for Local "+WebUtil.switchKeywords+"</h2>";
} else {
str = "<h2 class='sectiontitle'><em>"+WebUtil.switchKeyword+" > </em>Image Management for Local "+WebUtil.switchKeywords+"</h2>";
}
str += ConfigSwitchHeader.getLocalImageMgmtHeaderHTML(type);
str += "<div id='tabcontentscontainer'>";
str += "<div class='genericcontainer'>";
str += "<table class='datatable'><tbody>";
if(type == "st") {
str += "<tr><td>Last updated: "+WmsHelper.formatTime((new Date()).getTime()/1000);
str += "&nbsp;<input type='button' class='button' value=' Refresh now ' ";
str += "onClick='localSwUpgrade.show_status();localSwUpgrade.show_reload_status();' />";
str += "</td></tr>";
str += "<tr><td>";
str += "<div id='upgrade_status'></div>";
str += "<div id='reload_history'></div>";
str += "</td></tr>";
} else if(type == "cfg_ro") {
str += "<tr><td><div id='upgrade_en_cfg'></div></td></tr>";
str += "<tr><td><div id='upgrade_sw'></div></td></tr>";
} else {
str += "<tr><td><div id='upgrade_en_cfg'></div></td></tr>";
str += "<tr><td><div id='upgrade_img_verify'></div></td></tr>";
str += "<tr><td><div id='upgrade_sw'></div></td></tr>";
str += "<tr><td><div id='upgrade_target'></div></td></tr>";
str += "<tr><td><div id='upgrade_cfg_status'></div></td></tr>";
str += "<tr><td align='right'><input type='button' class='button' name='ap_btn' value=' Apply ' ";
str += "onClick='localSwUpgrade.apply_cfg()'";
str += "/>&nbsp;";
str += "<input type='button' class='button' name='vy_btn' value=' Verify ' ";
str += "onClick='localSwUpgrade.verify_img()' />";
str += "</td></tr>";
str += "<tr><td>"
str += "<div id='upgrade_cfg_verify_status'></div>";
str += "</td></tr>";
}
str += "</tbody></table>";
str += "</div>";
str += "</div>";
var davm = document.getElementById("displayArea");
if(davm) {
davm.innerHTML = str;
return;
}
return str;
}
function check_init(which) {
if(initialized == false) {
init(null, which);
}
return initialized;
}
function get_commands(type, which) {
var key = "", _match_str = type+"_", rslt = new Array();
for(key in cmd) {
if(key.match(_match_str) == null) continue;
else if(which != null && key != which) continue;
rslt[key] = cmd[key];
}
return rslt;
}
function display_internal(tbl_ptr, div_id, key, read_only) {
if(tbl_ptr == false) {
tbl_ptr = set_dftl_tbl_ptr(key);
}
var ixr = 0, ixh = 0, fl = false, str = "", vm = document.getElementById(div_id);
switch(tbl_ptr.name) {
case "No Config":
str = "<div class='genericcontainer'>";
str += "<table class='datatable'><tbody>";
str += "<tr><td class='labelcell' width='25%'>Enable</td>";
str += "<td><input type='checkbox' class='radiocheckbox' name='cfg_en' ";
str += (read_only != null && read_only == true) ? "disabled " : "";
str += "onClick='localSwUpgrade.cfg_enable_changed()' />";
str += "</td></tr>";
str += "</tbody></table>";
str += "</div>";
break;
case "Upgrade configuration":
str = "<div class='genericcontainer'>";
str += "<div class='containerheader'><h3>"+tbl_ptr.name+"</h3></div>";
str += "<table class='datatable'><tbody>";
if(read_only != null && read_only == true) {
str += "<tr><td class='labelcell' width='25%'>Protocol</td>";
str += "<td><span id='cfg_upg_protocol'>";
str += data["cfg"]["protocol"]+"</span></td></tr>";
str += "<tr><td class='labelcell' width='25%'>Server IP address</td>";
str += "<td><span id='cfg_upg_serverip'>";
str += data["cfg"]["serverip"]+"</span></td></tr>";
str += "<tr><td class='labelcell' width='25%'>Username</td>";
str += "<td><span id='cfg_upg_username'>";
str += data["cfg"]["username"]+"</span></td></tr>";
str += "<tr><td class='labelcell' width='25%'>Password</td>";
str += "<td><span id='cfg_upg_userpass'>";
str += data["cfg"]["userpass"]+"</span></td></tr>";
str += "<tr><td class='labelcell' width='25%'>Relative Filepath</td>";
str += "<td><span id='cfg_upg_filepath'>";
str += data["cfg"]["filepath"]+"</span></td></tr>";
} else {
str += "<tr><td class='labelcell' width='25%'>Protocol</td>";
str += "<td><label id='upg_prot_tftp'>";
str += "<input type='radio' class='radiocheckbox' name='cfg_upg_protocol' ";
str += "onClick='localSwUpgrade.protocol_action()' checked />TFTP";
str += "</label>&nbsp;";
str += "<label id='upg_prot_ftp'>";
str += "<input type='radio' class='radiocheckbox' name='cfg_upg_protocol' ";
str += "onClick='localSwUpgrade.protocol_action()' />FTP</label>&nbsp;";
str += "<label id='upg_prot_scp'>";
str += "<input type='radio' class='radiocheckbox' name='cfg_upg_protocol' ";
str += "onClick='localSwUpgrade.protocol_action()' />SCP</label>";
str += "</td></tr>";
str += "<tr><td class='labelcell' width='25%'>Server IP address</td>";
str += "<td><input type='text' name='cfg_upg_serverip' ";
str += "onchange='localSwUpgrade.cfg_changed(true)' /></td></tr>";
str += "<tr><td class='labelcell' width='25%'>Username</td>";
str += "<td><input type='text' name='cfg_upg_username' ";
str += "onKeyUp='localSwUpgrade.cfg_changed(true)' /></td></tr>";
str += "<tr><td class='labelcell' width='25%'>Password</td>";
str += "<td><input type='password' name='cfg_upg_userpass' id='cfg_upg_userpass'";
str += "onKeyUp='localSwUpgrade.cfg_changed(true)'/></td></tr>";
str += "<tr><td class='labelcell' width='25%'>Retype Password</td>";
str += "<td><input type='password' name='cfg_upg_retype_userpass' id='cfg_upg_retype_userpass' ";
str += "/></td></tr>";
str += "<tr><td class='labelcell' width='25%'>Relative Filepath</td>";
str += "<td><input type='text' name='cfg_upg_filepath' ";
str += "onchange='localSwUpgrade.cfg_changed(true)' /></td></tr>";
str += "<tr><td class='labelcell' width='25%'>Max downloads</td>";
str += "<td><input type='text' name='cfg_upg_maxdl' /></td></tr>";
str += "<tr><td class='labelcell' width='25%'>Reboot automatically</td>";
str += "<td><input type='checkbox' class='radiocheckbox' ";
str += "name='cfg_upg_autorbt' /></td></tr>";
}
str += "</tbody></table>";
str += "</div>";
break;
case "Upgrade image files":
str = "<div class='genericcontainer'>";
str += "<div class='containerheader'><h3>"+tbl_ptr.name+"</h3></div>";
str += "<table class='datatable'><tbody>";
if(tbl_ptr.rows.length == 1) {
ixr = 0;
}
for(ixr=0; ixr<tbl_ptr.rows.length; ixr++) {
if(!fl && tbl_ptr.rows[ixr][0].toLowerCase() == "image file") fl = true;
if(fl == false) continue;
if(tbl_ptr.th.length == 0) enabled_btn = false;
str += "<tr>";
for(ixh=0; ixh<tbl_ptr.th.length; ixh++) {
var _class = (ixh == 0) ? " class='labelcell' width='25%'" : "";
str += "<td"+_class+">"+tbl_ptr.rows[ixr][ixh]+"</td>";
enabled_btn &= tbl_ptr.rows[ixr][ixh].match(/\(not verified\)/) ? 0 : 1;
}
str += "</tr>";
}
str += "</div>";
break;
case "Upgrade target":
str = "<div class='genericcontainer'>";
str += "<div class='containerheader'><h3>"+tbl_ptr.name+"</h3></div>";
str += "<table class='datatable'><tbody>";
str += "<tr><td class='labelcell'>";
str += "<label id='upg_tgt_tb_purge'>";
str += "<input type='checkbox' class='radiocheckbox' name='upg_target_purge' ";
str += "onClick='localSwUpgrade.show_target_entry(false, true)' />Purge the entire target list";
str += "</label>";
str += "</td></tr>";
str += "<tr><td class='labelcell'>";
str += "<label id='upg_tgt_tb_all'>";
str += "<input type='radio' class='radiocheckbox' name='upg_target_rb' ";
str += "onClick='localSwUpgrade.show_target_entry(false)' checked />";
str += "All</label>&nbsp;";
str += "<label id='upg_tgt_tb_net'>";
str += "<input type='radio' class='radiocheckbox' name='upg_target_rb' ";
str += "onClick='localSwUpgrade.show_target_entry(true)' />";
str += "Subnet/IP address</label>&nbsp;";
str += "</td></tr>";
str += "<tr><td colspan='2'>";
str += "<div id='target_container'></div>";
str += "</td></tr>";
str += "</tbody></table>";
str += "</div>";
break;
case "All Controllers":
case "All Switches":
str = "<div class='genericcontainer'>";
str += "<div class='containerheader'><h3>"+tbl_ptr.name+"</h3></div>";
str +="<div style='overflow-y:scroll;height:250px;border:1px solid #E7E7E7;'>";
str += "<table class='datatable zebrastrip'><tbody>";
for(ixh=0; ixh<tbl_ptr.th.length; ixh++) {
str += "<th>"+tbl_ptr.th[ixh]+"</th>";
}
for(ixr=0; ixr<tbl_ptr.rows.length; ixr++) {
str += "<tr>";
for(ixh=0; ixh<tbl_ptr.th.length; ixh++) {
str += "<td>"+tbl_ptr.rows[ixr][ixh]+"</td>";
}
str += "</tr>";
}
if(tbl_ptr.rows.length == 0) {
str += "<tr><td colspan='"+tbl_ptr.th.length+"'>None found</td></tr>";
}
str += "</tbody></table></div>";
str += "</div>";
break;
case "Reboot History Table":
str = "<div class='genericcontainer'>";
str += "<div class='containerheader'><h3>"+tbl_ptr.name+"</h3></div>";
str +="<div style='overflow-y:scroll;height:250px;border:1px solid #E7E7E7;'>";
str += "<table class='datatable zebrastrip'><tbody>";
for(ixh=0; ixh<tbl_ptr.th.length; ixh++) {
str += "<th>"+tbl_ptr.th[ixh]+"</th>";
}
for(ixr=0; ixr<tbl_ptr.rows.length; ixr++) {
str += "<tr>";
for(ixh=0; ixh<tbl_ptr.th.length; ixh++) {
str += "<td>"+tbl_ptr.rows[ixr][ixh]+"</td>";
}
str += "</tr>";
}
if(tbl_ptr.rows.length == 0) {
str += "<tr><td colspan='"+tbl_ptr.th.length+"'>None found</td></tr>";
}
str += "</tbody></table></div>";
str += "</div>";
break;
}
if(vm) {
vm.innerHTML = str;
vm.style.display = "";
enableButtons(is_cfg_enabled(true), ['vy_btn']);
return;
}
return str;
}
function get_tbl_ptr(inkey) {
check_init();
var key = "", ix=0;
for(key in data["show"]) {
for(ix=0; ix<data["show"][key].length; ix++) {
if(data["show"][key][ix].name == inkey) {
return data["show"][key][ix];
}
}
}
return false;
}
function get_hdr_idx(thixs, str) {
var ix=0;
for(ix in thixs) {
if(ix == str) {
return thixs[ix];
}
}
return -1;
}
function ip_to_str(input_ip) {
var output = 0;
input_ip = parseInt(input_ip);
if (!isNaN(input_ip) && (input_ip >= 0 || input_ip <= 4294967295)) {
output = Math.floor(input_ip / Math.pow(256, 3));
output += '.' + Math.floor((input_ip % Math.pow(256, 3)) / Math.pow(256, 2));
output += '.' + Math.floor(((input_ip % Math.pow(256, 3)) % Math.pow(256, 2)) / Math.pow(256, 1));
output += '.' + Math.floor((((input_ip % Math.pow(256, 3)) % Math.pow(256, 2)) % Math.pow(256, 1)) / Math.pow(256, 0));
}
return output;
}
function str_to_ip(input_str) {
var ix=0, mult = 0, ipnum = 0, num = 0, ip_arr = input_str.split(".");
if(ip_arr.length < 4) return -1;
for(ix=0; ix<ip_arr.length; ix++) {
if((num = parseInt(ip_arr[ix])) < 0 || num > 255 || isNaN(num)) {
return 0;
}
var bit_shift = (8*(ip_arr.length-ix-1));
mult = Math.pow(2, (8*(ip_arr.length-ix-1)));
ipnum += (num * mult);
}
return ipnum;
}
function get_tbl_value(obj, default_val) {
return (obj == null ? (default_val == null ? "" : default_val) : obj);
}
function populate_cfg_data() {
check_init();
var ix = 0, tbl_ptr = null;
var hdr_1 = 0, hdr_2 = 0;
if((tbl_ptr = get_tbl_ptr("Upgrade configuration")) != false) {
hdr_1 = get_hdr_idx(tbl_ptr.thixs, "Parameter");
hdr_2 = get_hdr_idx(tbl_ptr.thixs, "Value");
for(ix=0; ix<tbl_ptr.rows.length; ix++) {
var label = get_tbl_value(tbl_ptr.rows[ix][hdr_1]);
var value = get_tbl_value(tbl_ptr.rows[ix][hdr_2]);
value = (value == "N/A") ? "" : value;
data["cfg"][cfg_mapping[label]] = WebUtil.decodeUiValue(value);
}
}
if((tbl_ptr = get_tbl_ptr("Upgrade target")) != false) {
hdr_1 = get_hdr_idx(tbl_ptr.thixs, "IP address");
hdr_2 = get_hdr_idx(tbl_ptr.thixs, "Netmask");
for(ix=0; ix<tbl_ptr.rows.length; ix++) {
var ipaddr  = get_tbl_value(tbl_ptr.rows[ix][hdr_1]);
var netmask = get_tbl_value(tbl_ptr.rows[ix][hdr_2]);
var idx = data["cfg"]["target"]["entry"].push(
{"ipaddr":str_to_ip(ipaddr), "netmask":str_to_ip(netmask)}
);
}
}
try {
if(data["cfg"]["protocol"] != "") {
data["cfg"]["enable"] = true;
}
var header  = ["IP address", "Netmask"];
var flags   = {"add":true, "modify":false, "delete":true};
var addable = [true, true];
var handler = {"modify":"", "delete":"localSwUpgrade.on_del_lt_row",
"add":"", "cancel":""};
var lt_data = set_target_entry_for_lt();
light_tbl_obj = new lightTableObj("upgrade_target_tbl", "master", header,
flags, handler, addable, lt_data);
init_lt_evthandler();
} catch(e) { ; }
}
function get_cfg_values() {
var ix = 0, inp_names = ["cfg_upg_protocol", "cfg_upg_serverip", "cfg_upg_username",
"cfg_upg_userpass", "cfg_upg_filepath",
"cfg_upg_maxdl", "cfg_upg_autorbt"];
var rslt = [];
for(ix=0; ix<inp_names.length; ix++) {
var cfg_key = (inp_names[ix].match(/cfg_upg_(.*)/))[1];
var vm = $("[name='"+inp_names[ix]+"']");
if(vm) {
if(cfg_key == "protocol") {
var ixr=0;
for(ixr=0; ixr<vm.length; ixr++) {
if(vm[ixr].checked) {
break;
}
}
switch(ixr) {
case 0: rslt[cfg_key] = "tftp"; break;
case 1: rslt[cfg_key] = "ftp"; break;
case 2: rslt[cfg_key] = "scp"; break;
default: rslt[cfg_key] = ""; break;
}
} else if(cfg_key == "autorbt") {
var tmp_checked = vm.is(':checked');
rslt[cfg_key] = tmp_checked ? "true" : "false";
} else {
rslt[cfg_key] = vm.val();
}
}
}
var purge_cb = $("[name='upg_target_purge']")[0];
rslt["entry"] = {"added":light_tbl_obj.getInserted(),
"removed":light_tbl_obj.getDeleted(),
"purge":(purge_cb ? purge_cb.checked : false)};
return rslt;
}
function is_cfg_enabled(is_src) {
if(is_src != null && is_src == true) {
return data["cfg"]["enable"];
}
return $("[name='cfg_en']")[0].checked;
}
function set_cfg_values(ro) {
if(is_cfg_enabled() == false) return;
else if(ro != null && ro == true) return;
var ix = 0, inp_names = ["cfg_upg_protocol", "cfg_upg_serverip", "cfg_upg_username",
"cfg_upg_userpass", "cfg_upg_filepath",
"cfg_upg_maxdl", "cfg_upg_autorbt"];
for(ix=0; ix<inp_names.length; ix++) {
var cfg_key = (inp_names[ix].match(/cfg_upg_(.*)/))[1];
var vm = document.getElementsByName(inp_names[ix]);
switch(cfg_key) {
case "protocol":
var idx = 0, _is_checked = false;
for(idx=0; idx<vm.length; idx++) {
vm[idx].checked = false;
if(idx == 0 && data["cfg"][cfg_key] == "tftp") {
vm[idx].checked = true;
} else if(idx == 1 && data["cfg"][cfg_key] == "ftp") {
vm[idx].checked = true;
} else if(idx == 2 && data["cfg"][cfg_key] == "scp") {
vm[idx].checked = true;
}
_is_checked |= vm[idx].checked;
}
if(_is_checked == false) {
vm[0].checked = true;
}
break;
case "autorbt":
if(vm[0]) {
vm[0].checked = eval(data["cfg"][cfg_key]);
}
break;
case "serverip":
case "username":
case "userpass":
case "filepath":
case "maxdl":
if(vm[0]) {
vm[0].value = data["cfg"][cfg_key];
}
break;
}
}
document.getElementById('cfg_upg_retype_userpass').value = data["cfg"]["userpass"];
set_protocol_action();
}
function set_protocol_action() {
var checked_ix = -1, rb_name = "cfg_upg_protocol";
var ix = 0, x = 0, inp_names = ["cfg_upg_userpass","cfg_upg_retype_userpass","cfg_upg_username","cfg_upg_serverip","cfg_upg_filepath"];
var ivm = null, vm = document.getElementsByName(rb_name);
var rb_mapping = [ "tftp", "ftp", "scp" ];
for(ix=0; ix<vm.length; ix++) {
if(vm[ix].checked == true) {
checked_ix = ix;
for(x=0; x<inp_names.length; x++) {
if((ivm = document.getElementsByName(inp_names[x])[0]) != null) {
if(ix == 0 && x < 3) {
WebUtil.enableTextField(ivm, false);
ivm.value = '';
} else {
WebUtil.enableTextField(ivm, true);
}
}
}
}
}
if(cfg_changed == false) {
if(rb_mapping[checked_ix] != data["cfg"]["protocol"]) {
cfg_changed = true;
for(x=0; x<inp_names.length; x++) {
if((ivm = document.getElementsByName(inp_names[x])[0]) != null) {
if(ix > 0) {
if(rst_passwd == true) {
rst_passwd = false;
}
ivm.value = "";
}
}
}
}
}
if(rb_mapping[checked_ix] == data["cfg"]["protocol"] && cfg_changed == true){
init(true, "show_upgrade_sw");
populate_cfg_data();
set_cfg_values();
}
}
function set_target_values() {
var ix = -1, target_rb = document.getElementsByName("upg_target_rb");
var wild_card = false, host_entries = data["cfg"]["target"]["entry"];
for(ix=0; ix<host_entries.length; ix++) {
var _entry = host_entries[ix];
if(_entry["ipaddr"] == 0 && _entry["netmask"] == 0) {
wild_card = true;
break;
}
}
for(ix=0; ix<target_rb.length; ix++) {
if(wild_card == true && ix == 0) {
target_rb[ix].checked = true;
} else {
if(wild_card == false && ix > 0) {
target_rb[ix].checked = true;
} else {
target_rb[ix].checked = false;
}
}
}
set_target_action(!target_rb[0].checked);
}
function set_target_entry_for_lt() {
var idx = 0, _hdr_mapping = {"ipaddr":"IP address", "netmask":"Netmask"};
var rslt = [], key = "", _target_data = data["cfg"]["target"]["entry"];
for(idx=0; idx<_target_data.length; idx++) {
var tmp = {"IP address":"", "Netmask":""};
for(key in _target_data[idx]) {
tmp[_hdr_mapping[key]] = ip_to_str(_target_data[idx][key]);
}
rslt.push(tmp);
}
return rslt;
}
function set_target_value(is_all, is_purge) {
if(is_all != false) return ;
show_verify_message("", true);
var idx = 0, new_row = [], tbl_input = [], hdr = ["IP address", "Netmask"];
var lt_inserted = light_tbl_obj.getInserted();
var light_tbl_data = light_tbl_obj.tableObj.dataArr.concat(lt_inserted);
for(idx=0; idx<light_tbl_data.length; idx++) {
var _saved = {
"int_ipaddr":str_to_ip(light_tbl_data[idx]["IP address"]),
"int_netmask":str_to_ip(light_tbl_data[idx]["Netmask"])
};
if((_saved["int_ipaddr"] == 0) && (_saved["int_netmask"] == 0)) {
return false;
}
}
for(idx=0; idx<hdr.length; idx++) {
tbl_input[hdr[idx]] = "0.0.0.0";
}
lt_inserted.push(tbl_input);
return true;
}
function set_target_action(is_show) {
var vm      = document.getElementById("target_container");
try {
if(is_show == null || is_show == false) {
vm.style.display = "none";
vm.innerHTML     = "";
return ;
}
vm.innerHTML = get_light_tbl_show();
} catch(e) { ; }
}
function init_lt_evthandler() {
light_tbl_obj.evtHandler.postAddNewRow = function() { ; }
light_tbl_obj.evtHandler.addNewRow = function(id) {
var ix=0, vid = "", str = "<table class='datatable' width='100%'><tbody>";
str += "<tr><td width='33%'><input type='text' name='in_cfg_ipaddr' /></td>";
str += "<td><input type='text' name='in_cfg_netmask' /></td>";
str += "<td><input type='button' class='button' value=' Add '";
str += " onClick='localSwUpgrade.on_add_new_target_row()' />&nbsp;";
str += "<input type='button' class='button' value=' Cancel '";
str += " onClick='localSwUpgrade.on_cancel_new_target_row()' />";
str += "</td></tr>";
for(ix=0; ix<light_tbl_obj.tableObj.header.length; ix++) {
vid = "txt_"+light_tbl_obj.tableObj.id+"_";
vid += WebUtil.rSpace(light_tbl_obj.tableObj.header[ix]);
str += "<input type='hidden' name='"+vid+"' value=''/ >";
}
str += "</tbody></table>";
return str;
}
}
function get_light_tbl_show(id) {
var vm = null, tbl_str = light_tbl_obj.show();
if(id != null && id.length > 0) {
if((vm = document.getElementById(id)) != null) {
vm.innerHTML = tbl_str;
return ;
}
}
return tbl_str;
}
function set_cfg_changed(is_self) {
try {
if(!is_self && rst_passwd == true) {
var vm = document.getElementsByName("cfg_upg_userpass")[0];
var repwd = document.getElementsByName("cfg_upg_retype_userpass")[0];
if(vm) {
vm.value = "";
repwd.value = "";
rst_passwd = false;
}
}
cfg_changed = true;
var _vm_status = document.getElementById("upgrade_cfg_status");
_vm_status.innerHTML = "";
} catch(e) { ; }
}
function set_error_msg(str, success) {
if(success != null && success == true) {
show_verify_message("<font color='blue'>"+str+"</font>", false);
} else {
show_verify_message("<font color='red'>"+str+"</font>", false);
}
}
function div_action(div_id, hide) {
var vm = document.getElementById(div_id);
if(vm) {
vm.style.display = (hide == true ? "none" : "");
}
}
function validate_new_target(new_row) {
var int_ipaddr  = str_to_ip(new_row["IP address"]);
var int_netmask = str_to_ip(new_row["Netmask"]);
var curr_data   = light_tbl_obj.tableObj.dataArr;
var ix = 0, flag = true, wild_card = false;
if(new_row["IP address"] == "" || (int_ipaddr == 0 && new_row["IP address"].length == 0)) {
set_error_msg("IP address cannot be empty");
flag = false;
} else if(int_ipaddr == 0 && new_row["IP address"].length > 0) {
set_error_msg("IP address is invalid");
flag = false;
} else if(int_ipaddr !=0 && new_row["Netmask"].length > 0){
var ipadd = WebUtil.validateIPv4(WebUtil.trimString(new_row["IP address"]))
if(ipadd.length)
{set_error_msg("IP address is invalid");
flag = false;}
var netmask = WebUtil.validateNetMask(WebUtil.trimString(new_row["Netmask"]));
if(netmask.length)
{set_error_msg("Netmask address is invalid");
flag = false;}
}else {
var _convert_data = [];
for(ix=0; ix<curr_data.length; ix++) {
var _saved = {
"int_ipaddr":str_to_ip(curr_data[ix]["IP address"]),
"int_netmask":str_to_ip(curr_data[ix]["Netmask"])
};
if((_saved["int_ipaddr"] == 0) && (_saved["int_netmask"] == 0)) {
wild_card = true;
}
_convert_data.push(_saved);
}
for(ix=0; ix<_convert_data.length; ix++) {
_saved = _convert_data[ix];
if(wild_card == true) {
set_error_msg("All IP address are enabled, please remove it first");
flag = false;
break;
} else if(_saved["int_ipaddr"] == int_ipaddr) {
set_error_msg("IP address already exists");
flag = false;
break;
} else if((_saved["int_ipaddr"] == int_ipaddr) &&
(_saved["int_netmask"] == int_netmask)) {
set_error_msg("IP subnet already exists");
flag = false;
break;
} else if((int_ipaddr & int_netmask & _saved["int_netmask"]) == (_saved["int_ipaddr"] & _saved["int_netmask"])) {
var _alert_msg = "IP address belong to a subnet (";
_alert_msg += ip_to_str(_saved["int_ipaddr"]) +"/";
_alert_msg += ip_to_str(_saved["int_netmask"]) + ")";
set_error_msg(_alert_msg);
flag = false;
break;
}
}
}
return flag;
}
function enableRadioButtons(is_enable, rbid) {
var ix=0, radio_btns = document.getElementsByName(rbid);
var enable = (is_enable != null && is_enable == true) ? true : false;
try {
for(ix=0; ix<radio_btns.length; ix++) {
radio_btns[ix].disabled = !enable;
}
} catch(e) { alert(e); }
}
function enableButtons(is_enable, list) {
if(list == null) return ;
var _idx = 0, enable = (is_enable != null && is_enable == true) ? true : false;
for(_idx=0; _idx<list.length; _idx++) {
var btn = $("[name='"+list[_idx]+"']");
try {
if(enable) {
btn.removeAttr("disabled");
} else {
btn.attr("disabled", "disabled");
}
} catch(e) { ; }
}
}
function get_vm_id_mapping(tbl_ptr, def_val) {
if(tbl_ptr == false) {
return vm_id_mapping[def_val];
}
return vm_id_mapping[tbl_ptr.name];
}
function set_dftl_tbl_ptr(key) {
var hdr = [], rows = [];
switch(key) {
case "All Controllers":
case "All Switches":
hdr = ["IP Address", "Hostname", "Type", "Model", "Version", "Upgrade Status"];
break;
case "Upgrade image files":
hdr = ["Parameter", "Value"];
rows = [
["Image file", "N/A"]
];
break;
}
var tbl_ptr = {
"name"   : key
, "rows" : rows
, "th"   : hdr
};
return tbl_ptr;
}
function show_no_cfg(div_id, ro) {
var key   = "No Config";
var vm_id = (div_id == null ? get_vm_id_mapping(false, key) : div_id);
display_internal({"name":key}, vm_id, key);
var _enabled = $("[name='cfg_en']")[0];
_enabled.checked = is_cfg_enabled(true);
_enabled.disabled = (ro == true ? true : false);
}
function show_upgrade_status(div_id) {
var is_alcatel = (oem_shortname.toLowerCase().match("alcatel") ? true : false);
var tbl_key    = (is_alcatel == true ? "All Switches" : "All Controllers");
var tbl_ptr    = get_tbl_ptr(tbl_key);
var vm_id      = (div_id == null ? get_vm_id_mapping(tbl_ptr, tbl_key) : div_id);
display_internal(tbl_ptr, vm_id, tbl_key);
}
function show_reload_history(div_id) {
var tbl_key    = "Reboot History Table";
var tbl_ptr    = get_tbl_ptr(tbl_key);
var vm_id      = (div_id == null ? get_vm_id_mapping(tbl_ptr, tbl_key) : div_id);
display_internal(tbl_ptr, vm_id, tbl_key);
}
function show_cfg_sw(div_id, read_only) {
var key     = "Upgrade configuration";
var tbl_ptr = get_tbl_ptr(key);
var vm_id   = (div_id == null ? get_vm_id_mapping(tbl_ptr, key) : div_id);
display_internal(tbl_ptr, vm_id, key, read_only);
set_cfg_values(read_only);
}
function show_cfg_target(div_id) {
var key     = "Upgrade target";
var tbl_ptr = get_tbl_ptr(key);
var vm_id   = (div_id == null ? get_vm_id_mapping(tbl_ptr, key) : div_id);
display_internal(tbl_ptr, vm_id, key, true);
set_target_values();
}
function show_cfg_image_verify_status(div_id) {
var key     = "Upgrade configuration";
var tbl_ptr = get_tbl_ptr(key);
if(tbl_ptr != false) {
tbl_ptr.name = "Upgrade image files";
} else {
key = "Upgrade image files";
}
var vm_id   = (div_id == null ? get_vm_id_mapping(tbl_ptr, key) : div_id);
display_internal(tbl_ptr, vm_id, key);
}
function show_img_verify_status(is_show, set_refresh) {
var xDoc = $.ajax({
type: 'GET'
, async: false
, url: '/screens/cmnutil/verifyImageStatus.xml'
});
var _msg = "", idx = 0, data_obj = $.xml2json(xDoc.responseXML);
if(data_obj["data"] != null) {
if(data_obj["data"].length > 0) {
_msg = "Status: " + data_obj["data"][data_obj["data"].length-1];
}
if(is_show) {
show_verify_message(_msg, false);
}
}
if(set_refresh == null || set_refresh == false) {
_verify_refresher = setTimeout("localSwUpgrade.get_verify_status()", 5000);
}
}
function is_verification_in_progress() {
var xDoc = $.ajax({
type: 'GET'
, async: false
, url: '/screens/cmnutil/verifyImageInProgress.xml'
});
var _msg = "", idx = 0, data_obj = $.xml2json(xDoc.responseXML);
if(data_obj["status"] == "success") {
return true;
} else {
set_error_msg("Unable to apply configuration; " + data_obj["ERROR"]);
return false;
}
}
function build_upgrade_slprof_cmd(_enabled, new_data) {
var idx = 0, __key = "cfg_upgrade_sw_", __cli = "";
var cmd_key = "", no_data = [], rslt = [], tmp_no_cmd;
var ptr = "", variables = ["username", "userpass", "protocol", "serverip", "filepath"];
var is_no_cmd = ((_enabled == false) && (_enabled != is_cfg_enabled(true)) ?    true : false);
for(idx=0; idx<variables.length; idx++) {
ptr = variables[idx];
no_data[ptr] = "";
if(new_data[ptr] == data["cfg"][ptr] && is_no_cmd == false) continue;
tmp_no_cmd = false;
new_data[ptr] = WebUtil.trimString(new_data[ptr]);
if (new_data[ptr].length == 0) {
tmp_no_cmd = true;
} else {
if(ptr == "username" || ptr == "userpass") {
new_data[ptr] = escape(new_data[ptr]);
}
}
cmd_key = __key + ptr;
if((__cli = WebUtil.generateCmd([cmd[cmd_key]],
((is_no_cmd || tmp_no_cmd) ? no_data : new_data),
(is_no_cmd | tmp_no_cmd))) != "") {
if ((is_no_cmd | tmp_no_cmd) == true) {
__cli = __cli.replace(/\"/g, "");
}
rslt.push(cmd[(__key + "prefix")] + " " + __cli);
}
}
return rslt;
}
function show_verify_message(message, hide) {
if(hide != null && hide == false) {
$("#upgrade_cfg_status").html(message);
} else {
$("#upgrade_cfg_status").html("");
}
}
return {
init: function() {
check_init();
},
show_cfg: function(divId) {
var ix = 0, key = "", commands = get_commands("show", "show_upgrade_sw");
var vm = document.getElementById(divId);
check_init("show_upgrade_sw");
gen_display_layout("cfg");
populate_cfg_data();
show_no_cfg();
var _enabled = $("[name='cfg_en']")[0].checked;
show_cfg_target();
if(_enabled == true) {
show_cfg_sw();
show_cfg_image_verify_status();
}
ArciNavList.setActive('IM');
},
show_cfg_ro: function(divId) {
var ix = 0, key = "", commands = get_commands("show", "show_upgrade_sw");
var vm = document.getElementById(divId);
check_init("show_upgrade_sw");
gen_display_layout("cfg_ro");
populate_cfg_data();
show_no_cfg(null, true);
var _enabled = $("[name='cfg_en']")[0].checked;
if(_enabled == true) {
show_cfg_sw(null, true);
}
ArciNavList.setActive('IM');
},
show_status: function(divId) {
var ix = 0, key = "", commands = get_commands("show", "show_upgrade_st");
var vm = document.getElementById(divId);
init(true, "show_upgrade_st");
gen_display_layout("st");
show_upgrade_status();
ArciNavList.setActive('IM');
setTimeout("localSwUpgrade.show_status();localSwUpgrade.show_reload_status()", 30000);
},
show_reload_status: function(divId) {
var ix = 0, key = "", commands = get_commands("show", "show_reload_history");
var vm = document.getElementById(divId);
init(true, "show_reload_history");
show_reload_history();
ArciNavList.setActive('IM');
},
show_target_entry: function(is_show, is_purge) {
var purge_btn = $("[name='upg_target_purge']")[0];
if(is_purge == true) {
if(purge_btn.checked == true) {
if(!confirm("Are you sure you want to delete the entire target list?")) {
purge_btn.checked = false;
enableRadioButtons(true, "upg_target_rb");
return;
} else {
show_verify_message("", true);
div_action("target_container", !is_show);
enableRadioButtons(false, "upg_target_rb");
return ;
}
}
}
enableRadioButtons(true, "upg_target_rb");
div_action("target_container", !is_show);
set_target_action(is_show);
set_target_value(is_show, is_purge);
},
protocol_action: function() {
set_protocol_action();
},
cfg_changed: function(is_self) {
set_cfg_changed(is_self);
},
on_del_lt_row: function(idx) {
if(!confirm("Are you sure you want to delete?")) return;
light_tbl_obj.delRow(idx);
get_light_tbl_show("target_container");
},
on_add_new_target_row: function() {
show_verify_message("", true);
var idx = 0, new_row = [], hdr = ["IP address", "Netmask"];
var form_id = ["in_cfg_ipaddr", "in_cfg_netmask"];
for(idx=0; idx<hdr.length; idx++) {
var form_input = document.getElementsByName(form_id[idx])[0];
if((hdr[idx] == "Netmask") && (form_input.value == "")) {
form_input.value = "255.255.255.255";
}
var tbl_input  = document.getElementsByName("txt_"+light_tbl_obj.tableObj.id+"_"+WebUtil.rSpace(hdr[idx]))[0];
tbl_input.value = form_input.value;
new_row[hdr[idx]] = form_input.value;
}
if(validate_new_target(new_row) == false) {
return;
}
light_tbl_obj.addRow();
get_light_tbl_show("target_container");
},
on_cancel_new_target_row: function() {
show_verify_message("", true);
get_light_tbl_show("target_container");
},
apply_cfg: function() {
var idx = 0, _vm_status = document.getElementById("upgrade_cfg_status");
var cli_cmd = null, _cli = "", _all_cmds = [];
var new_data = get_cfg_values(), _enabled = false;
var xDoc = null, errmsg = null, flag = true;
show_verify_message("", true);
if(is_verification_in_progress() == false) {
return ;
}
if((_enabled = $("[name='cfg_en']")[0].checked) == false) {
if(is_cfg_enabled(true) == _enabled) {
_vm_status.innerHTML = WebUtil.noChangeMsg;
} else {
_all_cmds.push("upgrade-profile no upgrade-enable");
}
}
if(cfg_changed == true && _enabled == true) {
_all_cmds.push("upgrade-profile upgrade-enable");
var pwd = document.getElementById('cfg_upg_userpass').value;
var repwd = document.getElementById('cfg_upg_retype_userpass').value;
if (pwd != repwd){
set_error_msg("Password does not match");
return ;
}
if(new_data["serverip"].length == 0) {
set_error_msg("Server IP address cannot be empty");
return ;
} else if(($.trim(new_data["serverip"])).length == 0) {
set_error_msg("Server IP address is invalid");
return ;
} else if(new_data["serverip"].length > 0) {
var ipadd = WebUtil.validateIPv4(WebUtil.trimString(new_data["serverip"]))
if(ipadd.length){
set_error_msg("Server IP address is invalid");
return ;
}
}
if(new_data["protocol"] == "ftp" || new_data["protocol"] == "scp") {
if(new_data["username"] == "" || ($.trim(new_data["username"])).length == 0) {
set_error_msg("Username cannot be empty");
return ;
} else if(new_data["userpass"] == "" ||
($.trim(new_data["userpass"])).length == 0) {
set_error_msg("Password cannot be empty");
return ;
} else if(new_data["userpass"].match(new RegExp(/[^\\]+\"/))) {
set_error_msg("Double quote needs to be prefixed with backslash");
return ;
} else if(new_data["userpass"].match(new RegExp(/\\$/))) {
set_error_msg("Trailing backslash is not allowed");
return ;
}
}
var tmp_cli = build_upgrade_slprof_cmd(_enabled, new_data);
if(tmp_cli.length > 0) {
_all_cmds = _all_cmds.concat(tmp_cli);
}
}
var _new_maxdl   = parseInt(new_data["maxdl"]);
var _new_autorbt = new_data["autorbt"];
if(is_cfg_enabled() == true) {
if(_new_maxdl <= 0 || _new_maxdl > 100) {
set_error_msg("Max download value is incorrect, range: 1-100");
return ;
} else if(new_data["maxdl"].length == 0) {
set_error_msg("Max download value is incorrect, range: 1-100");
return ;
} else if(new_data["maxdl"].length > 0 &&
(new_data["maxdl"].match(/^[0-9]+$/) == null)) {
set_error_msg("Max download value is incorrect, range: 1-100");
return ;
} else if(new_data["maxdl"] != _new_maxdl) {
set_error_msg("Max download value is incorrect, range: 1-100");
return ;
}
if((new_data["maxdl"] != data["cfg"]["maxdl"]) && !isNaN(_new_maxdl)) {
_cli = WebUtil.generateCmd([cmd["cfg_max_downloads"]], new_data);
if(_cli.length > 0) {
_all_cmds.push(cmd["cfg_prefix"] + " " + _cli);
}
}
if(_new_autorbt != data["cfg"]["autorbt"]) {
_cli = WebUtil.generateCmd([cmd["cfg_auto_reboot"]]);
if(_new_autorbt == 'false' && _cli.length > 0) {
_cli = "no " + _cli;
}
if(_cli.length > 0) {
_all_cmds.push(cmd["cfg_prefix"] + " " + _cli);
}
}
}
if(new_data["entry"]["purge"] == true) {
cli_cmd = "exit $ " + cmd["action_upgrade_purge_target"];
_all_cmds.push(cli_cmd);
} else {
cli_cmd = WebUtil.tokenizeCLIcmd(cmd["action_upgrade_target"]);
for(idx=0; idx<new_data["entry"]["removed"].length; idx++) {
var _tmp = {"ipaddr":new_data["entry"]["removed"][idx]["IP address"],
"netmask":new_data["entry"]["removed"][idx]["Netmask"]};
var _which = 3;
if(str_to_ip(_tmp["ipaddr"]) == 0 && str_to_ip(_tmp["netmask"]) == 0) {
_which = 1;
} else if(_tmp["netmask"] == "255.255.255.255") {
_which = 2;
}
_cli = "exit $ " + cli_cmd[0] + " del ";
_cli += WebUtil.generateCmd([cli_cmd[_which]], _tmp);
_all_cmds.push(_cli);
}
for(idx=0; idx<new_data["entry"]["added"].length; idx++) {
var _tmp = {"ipaddr":new_data["entry"]["added"][idx]["IP address"],
"netmask":new_data["entry"]["added"][idx]["Netmask"]};
var _which = 3;
if(str_to_ip(_tmp["ipaddr"]) == 0 && str_to_ip(_tmp["netmask"]) == 0) {
_which = 1;
} else if(_tmp["netmask"] == "255.255.255.255") {
_which = 2;
}
_cli = "exit $ " + cli_cmd[0] + " add ";
_cli += WebUtil.generateCmd([cli_cmd[_which]], _tmp);
_all_cmds.push(_cli);
}
}
if(_all_cmds.length == 0) {
_vm_status.innerHTML = WebUtil.noChangeMsg;
return ;
}
for(idx=0; idx<_all_cmds.length; idx++) {
xDoc = WebUtil.execXml(WebUtil.execCommandContextXml+"?"+_all_cmds[idx]);
errmsg = (xDoc) ? WebUtil.isError(xDoc) : null;
if(errmsg != null && errmsg.length > 0) {
_vm_status.innerHTML = "<font color='red'>"+errmsg+"</font>";
break;
}
}
if(errmsg == null || (errmsg != null && errmsg.length == 0)) {
_vm_status.innerHTML = "<font color='blue'>Changes applied successfully.</font>";
}
init(true, "show_upgrade_sw");
populate_cfg_data();
show_cfg_target();
if(_enabled == true) {
show_cfg_sw();
show_cfg_image_verify_status();
}
enableButtons(is_cfg_enabled(true), ['vy_btn']);
},
verify_img: function() {
var warning = "WARNING: Members specified in upgrade target list will be upgraded\n";
warning += "and rebooted (if enabled in the upgrade profile). Do you want to proceed?";
if (confirm(warning) == false) {
return ;
}
if(enabled_btn == 1) {
var _verified_msg = "<font color='blue'>Image is already verified</font>";
show_verify_message(_verified_msg, false);
return ;
}
var _idx, _buttons = ['ap_btn', 'vy_btn'];
var _url = "/screens/cmnutil/verifyImages.xml";
document.body.style.cursor = "wait";
show_img_verify_status(false);
show_verify_message("Image verification in progress, please wait ... ", false);
enableButtons(false, _buttons);
$.ajax({
type: 'GET'
, url: _url
, success: function(jQuerySuccessData) {
var data_obj = $.xml2json(jQuerySuccessData);
if(data_obj["status"] == "success") {
var _msg = "<font color='blue'>Image verified successfully.</font>";
show_img_verify_status(true, true);
show_verify_message(_msg, false);
enabled_btn = 1;
} else if(data_obj["ERROR"]) {
var _msg = "<font color='red'>"+data_obj["ERROR"]+"</font>";
show_verify_message(_msg, false);
}
clearTimeout(_verify_refresher);
init(true, "show_upgrade_sw");
show_cfg_image_verify_status();
enableButtons(true, _buttons);
document.body.style.cursor = "default";
}
});
},
get_verify_status: function() {
show_img_verify_status(true);
},
cfg_enable_changed: function() {
var _enabled = $("[name='cfg_en']")[0].checked;
if(data["cfg"]["enable"] != _enabled) {
set_cfg_changed();
}
if(_enabled == true) {
init(true, "show_upgrade_sw");
cfg_changed = true;
populate_cfg_data();
show_cfg_sw();
cfg_changed = true;
show_cfg_image_verify_status();
} else {
var idx = 0, keys = ["Upgrade image files",
"Upgrade configuration"];
for(idx=0; idx<keys.length; idx++) {
var vm_id = get_vm_id_mapping(false, keys[idx]);
div_action(vm_id, true);
}
}
enableButtons(is_cfg_enabled(true), ['vy_btn']);
}
}
} ();
