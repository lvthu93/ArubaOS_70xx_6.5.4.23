
function getTitleLabel() {
return (WebUtil.isUSBCapable() ? "Uplink": "Cellular");
}
function usb_mgr() {
this.listener = "UsbMgr";
this.show_obj = {"general":"show usb", "cellular":"show usb cellular",
"modeswitch":"show usb modeswitch", "verbose":"show usb verbose",
"uplinkmgr":"show uplink", "storage":"show usb-storage"};
this.tbl_name = "USB Device Table";
this.refresher = null;
this.val = {}, this.init_flag = true;
this.init = function(force_init, general) {
var mode = (general == null) ? "general" : "cellular";
if(this.init_flag == false && force_init == null) return;
this.val = this.retrieveUsbData(mode);
this.init_flag = false;
}
this.retrieveUsbData = function(mode) {
var cmd = this.show_obj[mode];
var data = GrHelper.getData(cmd);
return data;
}
this.getDataByType = function(t) {
var type = (t == null) ? "" : t;
var i=0, rdata = {"USB Device Table":{"header":{}, "row":(new Array())}};
var td = rdata[this.tbl_name]["row"];
if(type.length == 0) {
return this.val[this.tbl_name];
}
for(i=0; i<this.val[this.tbl_name]["row"].length; i++) {
var row = this.val[this.tbl_name]["row"][i];
var header = this.val[this.tbl_name]["header"][5];
if(row[header] == type) {
td.push(row);
}
}
rdata[this.tbl_name]["header"] = this.val[this.tbl_name]["header"];
return rdata[this.tbl_name];
}
this.show = function(divid) {
if(this.init_flag) {
this.init(true);
}
var o = GrHelper.getObjTblByName(this.tbl_name, this.val);
var str = GrHelper.constructTblStr(this.tbl_name, o);
var vm = document.getElementById(divid);
if(vm) {
vm.innerHTML = str;
vm.style.display = "block";
return;
}
return str;
}
this.usbMonTabs = function(which) {
var tabArray = {"USB Devices":"usb", "USB Details":"usbv", "USB Storage":"usbs"};
var key="", str = "";
str = "<ul id='tablist'>";
for(key in tabArray) {
str += "<li id='header-"+tabArray[key]+"'><a ";
str += (tabArray[key] == which) ? "class='active' " : "";
str += "href='/screens/switch/switch_mon.html?mode=";
str += tabArray[key]+"'>"+key+"</a>";
}
str += "</ul>";
return str;
}
this.getTitle = function(key) {
switch(key) {
case "usb": return "USB Devices"; break;
case "usbv": return "USB Details"; break;
case "usbs": return "USB Storage"; break;
case "uplink": return "Uplink Management"; break;
default: return ""; break;
}
return "";
}
this.getUpdateStr = function(o) {
var str = "Last update at: ";
str += o["month"]+"/"+o["date"]+"/"+o["year"];
str += " "+o["hour"]+":"+o["minute"]+":"+o["second"];
return str;
}
this.showToolbar = function(key, tname) {
var str = "", o = null, listener = "UsbMgr", k = "", sp = "&nbsp;&nbsp;";
var toolbarSet = {"uplinkmgr":{"Connection":"showConnection", "Stats":"showStats"},
"general":{"Test All TTY Ports":"showPorts"}};
if((o = toolbarSet[key]) == null) return;
try {
str = "<table align='center'><tbody><tr><td>";
for(k in o) {
str += "<input type='button' class='button' value=' "+k+" ' onClick='";
str += listener+"."+o[k]+"(\""+tname+"\")' />";
str += sp;
}
str += "</td></tr></tbody></table>";
var vm = WebUtil.nonConfigShow("toolbar", true);
vm.innerHTML = str;
} catch(e) { ; }
}
this.getToolbarObj = function(tblname) {
if(this.refresher != null) {
clearTimeout(this.refresher);
}
var ix=GrHelper.getRowIx();
if(ix == -1) {
alert("Please select a valid row.");
return "invalid";
}
var o = GrHelper.getObjTblByName(tblname, this.val);
if(o[0]) {
return o[1].row[ix];
}
return null;
}
this.getSubPageHeader = function(title) {
var str = "<div id='titlenbuttons'>";
str += "<h2 class='sectiontitle'>"+title+"</h2>";
str += "<div id='toppagebuttons'><input type='button' class='button' onClick='ApView.checkMode()' value=' < Back ' /></div>";
str += "</div>";
return str;
}
this.showConnection = function(tblname) {
var cmd = {"connection":"show uplink connection "}, o = this.getToolbarObj(tblname);
if(o == null) {
alert("No data found.");
return;
} else if(o == "invalid") {
return;
}
var str = "", i = 0, d = GrHelper.getData("show uplink connection "+o["Id"]);
var vm = document.getElementById("displayArea");
var subtitle = "Uplink Connection Id: "+o["Id"]+" (Property: "+o["Properties"]+", Type: "+o["Uplink Type"]+")";
if(d["error"] != null) {
alert(d["error"]);
return;
}
str = this.getSubPageHeader(subtitle);
if(d && d.data) {
str += "<div id='tabcontentscontainer'>";
str += "<table class='datatable'><tbody>";
for(i=0; i<d.data.length; i++) {
str += "<tr><td>"+d.data[i]+"</td></tr>";
}
str += "</tbody></table>";
str += "</div>";
if(vm) {
vm.innerHTML = str;
}
}
}
this.showStats = function(tblname) {
var cmd = {"connection":"show uplink connection "}, o = this.getToolbarObj(tblname);
if(o == null) {
alert("No data found.");
return;
} else if(o == "invalid") {
return;
}
var str = "", i = 0, tmp={}, d = GrHelper.getData("show uplink stats "+o["Id"]);
var key = "", sd = new Array(), vm = document.getElementById("displayArea");
var subtitle = "Uplink Stats Id: "+o["Id"]+" (Property: "+o["Properties"]+", Type: "+o["Uplink Type"]+")";
str = this.getSubPageHeader(subtitle);
str += "<div id='tabcontentscontainer'>";
str += "<table class='datatable'><tbody>";
if(o["Uplink Type"] == "Wired") {
if(!d || !d.data) return;
for(i=0; i<d.data.length; i++) {
str += "<tr><td>"+d.data[i]+"</td></tr>";
}
} else {
if(!d || !d.data) return;
for(i=0; i<d.data.length; i++) {
if((tmp = d.data[i].match(/(.*)Link encap:(.*)/))) {
sd["Connection"] = tmp[1];
sd["Link Encap"] = tmp[2];
} else if(tmp = d.data[i].match(/(.*)[\ \t]+MTU:(.*)[\ \t]+Metric:(.*)/)) {
sd["General"] = tmp[1];
sd["MTU"]     = tmp[2];
sd["Metrics"] = tmp[3];
} else if(tmp = d.data[i].match(/RX packets:(.*) errors:(.*) dropped:(.*) overruns:(.*) frame:(.*)/)) {
sd["Rx Packets"]  = tmp[1];
sd["Rx Errors"]   = tmp[2];
sd["Rx Dropped"]  = tmp[3];
sd["Rx Overruns"] = tmp[4];
sd["Rx Frame"]    = tmp[5];
} else if(tmp = d.data[i].match(/TX packets:(.*) errors:(.*) dropped:(.*) overruns:(.*) carrier:(.*)/)) {
sd["Tx Packets"]  = tmp[1];
sd["Tx Errors"]   = tmp[2];
sd["Tx Dropped"]  = tmp[3];
sd["Tx Overruns"] = tmp[4];
sd["Tx Carrier"]  = tmp[5];
} else if(tmp = d.data[i].match(/collisions:(.*) txqueuelen:(.*)/)) {
sd["Collisions"] = tmp[1];
sd["Tx Queue length"] = tmp[2];
} else if(tmp = d.data[i].match(/RX bytes:(.*) TX bytes:(.*)/)) {
sd["Rx Bytes"] = tmp[1];
sd["Tx Bytes"] = tmp[2];
}
}
str += "<th>Label</th><th>Value</th>";
if(sd.length == 0) {
str += "<tr><td colspan='2'>None found</td></tr>";
} else {
for(key in sd) {
str += "<tr><td class='labelcell'>"+key+"</td><td>"+sd[key]+"</td></tr>";
}
}
}
str += "</tbody></table>";
str += "</div>";
if(vm) {
vm.innerHTML = str;
}
}
this.testUsbPort = function(addr, which, divid) {
var cmd = {"test":"show usb test "};
var vm  = document.getElementById(divid);
var i = 0, str = "", d = GrHelper.getData(cmd["test"]+addr+" "+which);
if(d && d.data) {
for(i=0; i<d.data.length; i++) {
if(str.length) str += "<br />";
str += d.data[i];
}
}
if(vm) {
vm.innerHTML = str;
}
return;
}
this.showPorts = function(tblname, address, is_test) {
var addr = "", prod = "", cmd = {"sport":"show usb ports ", "test":"show usb test "};
if(is_test == null) {
var o = this.getToolbarObj(tblname);
if(o == null) {
alert("No data found.");
return;
} else if(o == "invalid") {
return;
}
addr = o["Address"];
prod = o["Product"];
is_test = true;
} else {
addr = address;
}
var str = "", i = 0, d = GrHelper.getData(cmd["sport"]+addr);
var vm = document.getElementById("displayArea"), subtitle = "USB Ports for "+prod;
str = this.getSubPageHeader(subtitle);
if(d && d.data) {
str += "<div id='tabcontentscontainer'>";
str += "<table class='datatable'><tbody>";
str += "<th>Ports</th>";
str += (is_test) ? "<th>Test Result</th>" : "";
for(i=0; i<d.data.length; i++) {
str += "<tr><td>"+d.data[i]+"</td>";
if(is_test) {
str += "<td><div id='div_"+d.data[i]+"'></div></td>";
}
str += "</tr>";
}
str += "</tbody></table>";
str += "</div>";
str += "<div class='containerheader' id='toolbar' align='center'><input type='button' ";
str += "class='button' value='Re-Test All TTY Ports' ";
str += "onClick='UsbMgr.showPorts(\""+tblname+"\", \""+addr+"\", true)' /></div>";
if(vm) {
vm.innerHTML = str;
if(is_test) {
for(i=0; i<d.data.length; i++) {
this.testUsbPort(addr, d.data[i], ("div_"+d.data[i]));
}
}
}
}
}
this.mon_show = function(mode) {
var cdate = new controller_date();
var updatestr = this.getUpdateStr(cdate.getStruct());
if(mode == null) {
mode = "usb";
}
var str = "", tblname="", internal_mode="verbose";
var i=0, vm = document.getElementById("displayArea");
if(mode == "usb") {
tblname = "USB Device Table"
internal_mode = "general";
} else if(mode == "usbs") {
tblname = "USB Disk Table";
internal_mode = "storage";
} else if(mode == "uplink") {
tblname = "Uplink Management Table";
internal_mode = "uplinkmgr";
}
this.val = this.retrieveUsbData(internal_mode);
if(internal_mode == "uplinkmgr") {
ApView.createSideTree("Uplink");
str = "<h2 class='sectiontitle'><em>"+WebUtil.switchKeyword+" > Uplink ></em> "+this.getTitle(mode)+"</h2>";
} else {
ApView.createSideTree("Universal Serial Bus");
str = "<h2 class='sectiontitle'><em>"+WebUtil.switchKeyword+" > Universal Serial Bus ></em> "+this.getTitle(mode)+"</h2>";
str += this.usbMonTabs(mode);
}
str += "<div id='tabcontentscontainer'>";
if(tblname.length > 0) {
var o = GrHelper.getObjTblByName(tblname, this.val);
str += updatestr;
if(internal_mode == "storage" || internal_mode == "general") {
str += GrHelper.constructTblStr(tblname, o);
} else {
str += GrHelper.constructTblStr(tblname, o, null, null, true);
}
} else {
var d = this.val.data;
str += updatestr;
if(d!=null){
str += "<div class='genericcontainer' align='left'>";
str += "<table class='datatable'><tbody>";
for(i=0; i<d.length; i++) {
str += "<tr><td>"+d[i]+"</td></tr>";
}
str += "</tbody></table>";
str += "</div>";
}
}
str += "</div>";
if(vm) {
vm.innerHTML = str;
this.showToolbar(internal_mode, tblname);
if(this.refresher != null) {
clearTimeout(this.refresher);
}
this.refresher = setTimeout("ApView.checkMode()", 15000);
} else {
return str;
}
}
}
var UsbMgr = new usb_mgr();
function dialer_group() {
this.listener = "DialerGroup";
this.show_obj = {"dialergrp":"show dialer group"};
this.cfg_obj  = {"prefix":{"cmd":"dialer group"},
"Name":{"cmd":"", "type":"string", "maxlength":63},
"Init String":{"cmd":"init-string", "type":"string", "maxlength":255},
"Dial String":{"cmd":"dial-string", "type":"string", "maxlength":255}};
this.cfgparam = {"Dialer Group Table":{
"vmid":"dg_div"}};
this.tbl_names = {"Dialer Group Table":"dg_div"};
this.tbl_name = "Dialer Group Table";
this.oval = {}, this.nval = {}, this.init_flag = true;
this.getObject = function(mkey, itype) {
var type = (itype == null) ? "cfg" : itype;
var d    = eval("this."+type+"_obj");
if(d[mkey]) {
return new Array(true, d[mkey]);
} else {
return new Array(false, "invalid key");
}
}
this.init = function(force_init) {
if(this.init_flag == false && force_init == null) return;
this.oval = {}, this.nval = {}, this.init_flag = true;
this.getInitDialerGrpData();
this.init_flag = false;
}
this.getInitDialerGrpData = function() {
var cmd = null, node = "";
cmd = this.getObject("dialergrp", "show");
if(cmd[0]) {
node = GrHelper.execObj(cmd[1]);
if(node["node"] != null && node["error"] == null) {
this.oval = GrHelper.parseOutput(node["node"]);
this.nval = GrHelper.parseOutput(node["node"]);
}
}
}
this.getDataByType = function(t) {
var type = (t == null) ? "" : t;
var i=0, rdata = {"Dialer Group Table":{"header":{}, "row":(new Array())}};
var td = rdata[this.tbl_name]["row"];
if(type.length == 0) {
return this.nval[this.tbl_name];
}
for(i=0; i<this.nval[this.tbl_name]["row"].length; i++) {
var row = this.nval[this.tbl_name]["row"][i];
var header = this.nval[this.tbl_name]["header"][5];
if(row[header] == type) {
td.push(row);
}
}
rdata[this.tbl_name]["header"] = this.nval[this.tbl_name]["header"];
return rdata[this.tbl_name];
}
this.retrieveDialerGrpData = function() {
var cmd = "", data = "";
cmd = this.getObject("dialergrp", "show");
if(cmd[0]) {
data = GrHelper.getData(cmd[1]);
}
return data;
}
this.show = function(emsg, finit) {
this.init(finit);
var str = "", key = "", o = "", vm = document.getElementById("displayArea");
if(emsg == null) {
errmsg = "&nbsp;";
} else if(emsg == "ok") {
errmsg = "<font color='blue'>Configuration Updated Successfully</font>";
} else {
errmsg = "<font color='red'>ERROR: "+emsg+"</font>";
}
ArciNavList.setActive("Uplink");
str = WebUtil.headerWithHelp("<h2 class='sectiontitle'><em>Network > "+getTitleLabel()+" > </em>Dialer Group</h2>");
str += ConfigSwitchHeader.getUplinkHeaderHTML("dialergrp");
str += "<div id='tabcontentscontainer'>";
for(key in this.tbl_names) {
o = GrHelper.getObjTblByName(key, this.nval);
str += GrHelper.constructTblStr(key, o, true, this.cfgparam[key]);
str += "<br /><div id='"+this.tbl_names[key]+"' style='display:none'></div><br />";
}
str += WebUtil.showApplyCommandBar(errmsg, this.listener+".toggleCommands(this)", this.listener+".onApply()");
str += "</div>";
if(vm) {
vm.innerHTML = str;
return;
}
return str;
}
this.getDgForm = function(titlestr, ix, modify, tblid) {
var str = "", key = "", inp = "", i=0, counter=0;
str = "<div class='containerheader'><h3>"+titlestr+" Dialer Group</h3></div>";
str += "<table class='datatable'><tbody>";
for(key in this.cfg_obj) {
if(key == "prefix") continue;
str += "<tr><td class='labelcell'>"+key+"</td><td>";
switch(this.cfg_obj[key]["type"]) {
case "string":
if(modify && key == "Name") {
str += this.nval[tblid].row[ix]["Name"];
} else {
str += "<input type='text' name='dg_"+key+"' />";
}
break;
}
str += "</td></tr>";
}
var btn_submit_str = (modify == false) ? "Add" : "Modify";
str += "<tr><td colspan='2' align='right'>";
str += "<input type='button' class='button' value='"+btn_submit_str;
str += " ' onClick='"+this.listener+".dgFormAction("+modify+", \""+tblid+"\", "+ix;
str += ")' />&nbsp;";
str += "<input type='button' class='button' value=' Cancel ' onClick='";
str += this.listener+".hideDgForm(\""+this.cfgparam[tblid]["vmid"]+"\")' /></td></tr>";
str += "</tbody></table>";
return str;
}
this.showDgForm = function(divid, ismod, ix, tblid) {
var modify = (ismod == null) ? false : true;
var vm = document.getElementById(divid);
var str = this.getDgForm((modify ? "Modify" : "Add New"), ix, modify, tblid);
if(vm) {
vm.innerHTML = str;
vm.style.display = "block";
if(modify) {
this.populateDgForm(ix, tblid);
}
} else {
return str;
}
}
this.hideDgForm = function(divid) {
var vm = document.getElementById(divid);
if(vm) {
vm.innerHTML = "";
vm.style.display = "none";
}
}
this.delDgEntry = function(ix, tblid) {
this.hideDgForm(this.cfgparam[tblid]["vmid"]);
if(ix == null) return;
var data = this.nval[tblid].row[ix];
if(data != null) {
if(!confirm("Are you sure you want to delete dialer group \""+data["Name"]+"\"?")) {
return;
}
if(data["flag"]["is_added"] == true) {
data.splice(ix, 1);
} else {
data["flag"] = {"is_added":false, "is_edited":false, "is_deleted":true};
}
}
this.show();
}
this.dgFormAction = function(modify, tblid, ix) {
var ndata = this.nval[tblid].row, vm=null;
var key = "", idf = "", flag = {}, idata = {};
if(modify) {
flag  = {"is_added":false, "is_edited":true, "is_deleted":false};
idata = ndata[ix];
idf   = ndata[ix]["flag"];
if(idata != null) {
if(idf["is_deleted"] == false && idf["is_added"] == false) {
this.nval[tblid].row[ix]["flag"] = flag;
}
}
} else {
flag = {"is_added":true, "is_edited":false, "is_deleted":false};
idata = new Array();
}
for(key in this.cfg_obj) {
if(key == "prefix" || key == "flag") continue;
else if(modify == true && key == "Name") continue;
vm = document.getElementsByName("dg_"+key);
if(key == "Name" && vm[0].value.length > 0) {
var dupres = this.isDuplicateName(vm, key, tblid);
if(dupres[0] == false) {
alert(dupres[1]);
vm[0].select();
return;
}
}
var res_val = this.validate(vm, this.cfg_obj[key], key, tblid);
if(res_val[0] == false) {
alert(res_val[1]);
if(this.cfg_obj[key]["type"] != "enum" &&
this.cfg_obj[key]["type"] != "enumcustom" &&
this.cfg_obj[key]["type"] != "genumcustom") {
vm[0].select();
}
return;
}
switch(this.cfg_obj[key]["type"]) {
case "string":
if (WebUtil.checkInvalidPasswd_escquote(vm[0])) {
vm[0].select();
return false;
} else {
if (!modify && key == "Name") {
idata[key] = JsspCore.sgmlEntityEncode(vm[0].value);
} else {
idata[key] = vm[0].value;
}
}
break;
}
}
if(modify == false) {
ndata.push(idata);
idata["flag"] = flag;
}
this.hideDgForm(this.tbl_names[tblid]);
this.show();
}
this.isDuplicateName = function(vm, key, tblid) {
var i=0; nval = this.nval[tblid].row;
for(i=0; i<nval.length; i++) {
if(nval[i][key].toLowerCase() == vm[0].value.toLowerCase()) {
return new Array(false, "Dialer Group  "+vm[0].value+" is already exists");
}
}
return new Array(true, "");
}
this.validate = function(vm, cfgobj, key, tblid) {
var minrange=cfgobj["minrange"], maxrange=cfgobj["maxrange"], maxlen=cfgobj["maxlength"];
var errmsg = "", flag = true;
switch(cfgobj["type"]) {
case "string":
if(vm[0].value.length > maxlen) {
flag = false;
errmsg = "Please provide a valid input (max. length: "+maxlen+")";
} else if(key == "Name" && vm[0].value.length == 0) {
flag = false;
errmsg = "Please provide a valid input (max. length: "+maxlen+")";
}
break;
default:
break;
}
return new Array(flag, errmsg);
}
this.populateDgForm = function(ix, tblid) {
var key = "", vm = null, data = this.nval[tblid].row[ix];
for(key in data) {
vm = null;
if(key == "Name" || key == "prefix" || key == "flag") continue;
vm = document.getElementsByName("dg_"+key)[0];
switch(this.cfg_obj[key]["type"]) {
case "string":
if(vm) vm.value = WebUtil.decodeUiValue(data[key]);
break;
default:
break;
}
}
}
this.getModifiedElements = function(nval, oval, tblid) {
var key = "", hmap = "", require = null, added = false, melts = new Array();
for(key in nval) {
if(key == "flag") continue;
if(key == "Name") {
melts[key] = nval[key];
} else if(nval[key] != oval[key]) {
melts[key] = nval[key];
if(added == false) added = true;
}
}
return (added == true) ? melts : new Array();
}
this.constructCmds = function(view, melts, tblid, del, add) {
var i = 0, hmap = "", nocmd = "", cfg = null, vm = null, cmdstr = "", cmd = new Array();
var tabs = "", req = null, tmpcmd = new Array();
var prefix = melts["Name"] ? this.cfg_obj["prefix"]["cmd"] + " \"" + melts["Name"] + "\" " : "";
tabs = (view) ? "&nbsp;&nbsp;&nbsp;" : prefix;
if(view && del == null) {
if(prefix.length > 0)
cmd.push(prefix);
} else if(del == true) {
if(prefix.length > 0)
cmd.push("no " + prefix);
return cmd;
} else if(add == true) {
if(prefix.length > 0)
cmd.push(prefix);
}
for(i in melts) {
if(i === "Name" || i == "flag") continue;
cmdstr = "";
nocmd = (melts[i].length == 0) ? " no " : "";
cfg = this.cfg_obj[i];
cmdstr = tabs + nocmd + cfg["cmd"] + " ";
if (melts[i].length > 0) {
cmdstr += WebUtil.escquote(melts[i])
}
if(cmdstr.length > 0 && !tmpcmd[cmdstr]) {
tmpcmd[cmdstr] = true;
cmd.push((view?cmdstr:WebUtil.decodeUiValue(cmdstr)));
}
}
return cmd;
}
this.buildCommands = function(view) {
var mkey = "", i = 0, tcmd = null, cmd = new Array();
for(mkey in this.nval) {
if(mkey == "data") continue;
var mrow = this.nval[mkey].row;
var omrow = this.oval[mkey].row;
for(i=0; i<mrow.length; i++) {
tcmd = new Array();
if(mrow[i].flag["is_edited"]) {
var modified_elts = this.getModifiedElements(mrow[i], omrow[i], mkey);
tcmd = this.constructCmds(view, modified_elts, mkey);
} else if(mrow[i].flag["is_added"]) {
tcmd = this.constructCmds(view, mrow[i], mkey, null, true);
} else if(mrow[i].flag["is_deleted"]) {
tcmd = this.constructCmds(view, mrow[i], mkey, true);
}
if(tcmd.length > 0) {
cmd.push(tcmd);
}
}
}
return cmd;
}
this.toggleCommands = function(elt) {
var c = document.getElementById("commands");
var r = document.getElementById("result");
if(r.style.display == "block") {
r.style.display = "none";
r.innerHTML = "";
}
if(c.style.display == "block") {
c.style.display = "none";
elt.innerHTML = "View Commands";
} else {
var i = 0, cmd = this.buildCommands(true), dcmd = "";
if(cmd.length > 0) {
for(i=0; i<cmd.length; i++) {
if(dcmd.length > 0) dcmd += "<br />";
dcmd += cmd[i].join("<br />");
}
} else {
dcmd = WebUtil.noChangeMsg;
}
c.style.display = "block";
c.innerHTML = dcmd;
elt.innerHTML = "Hide Commands";
}
}
this.onApply = function() {
var cmd = this.buildCommands(), result = "";
var r = document.getElementById("result");
if(r.style.display == "block") {
r.style.display = "none";
r.innerHTML = "";
}
if(cmd.length == 0) {
r.innerHTML = WebUtil.noChangeMsg;
return;
}
for(var i=0; i<cmd.length; i++) {
for(var j=0; j<cmd[i].length; j++) {
result = GrHelper.execute(cmd[i][j]);
if(result["error"] && (result["error"]).length > 0) {
this.show(result["error"], true);
return;
}
}
}
this.show("ok", true);
}
}
var DialerGroup = new dialer_group();
function cellular_mgr() {
this.listener = "CellularMgr";
this.show_obj = {"cell_prof":"show cellular profile",
"cell_err":"show cellular error",
"uplink_cfg":"show uplink config",
"cell_stat":"show cellular status"};
this.cfg_obj  = {"prefix":{"cmd":"cellular profile"},
"Cellular Profile Name":{"cmd":"", "type":"string", "maxlength":63, "required":true},
"Import":{"cmd":"import", "type":"enumcustom", "customobj":"usb"},
"USB Vendor ID":{"cmd":"vendor", "type":"hex", "require":"USB Product ID", "maxlength":4, "required":true},
"USB Product ID":{"cmd":"product", "type":"hex", "pre_require":"USB Vendor ID", "maxlength":4, "required":true},
"USB Serial No.":{"cmd":"serial", "type":"string", "maxlength":63},
"Dialer Group Setting":{"cmd":"dialer", "type":"genumcustom", "customobj":"dg", "maxlength":63, "required":true},
"Modem TTY port":{"cmd":"tty", "type":"string", "maxlength":31},
"Cellular Modem Driver":{"cmd":"driver", "type":"enum", "opt":(new Array("acm", "hso", "option", "sierra"))},
"Modeswitch":{"cmd":"modeswitch", "type":"radio", "opt":(new Array("none", "eject", "scsi")), "require":"Modeswitch Parameter"},
"Modeswitch Parameter":{"cmd":"", "type":"string", "pre_require":"Modeswitch"},
"Priority":{"cmd":"priority", "type":"int", "minrange":1, "maxrange":255},
"User Name Authentication":{"cmd":"user", "type":"string", "require":"Password Authentication", "maxlength":63},
"Password Authentication":{"cmd":"password", "type":"password", "pre_require":"User Name Authentication", "maxlength":63},
"Retype Password Authentication":{"cmd":"", "type":"password", "maxlength":63}
};
this.cfgparam = {"Cellular Profile Table":{
"vmid":"cpt_div",
"listener":"CellularMgr"},
"Cellular Modeswitch Profile Table":{"add":(this.listener+".showCmptForm"),
"modify":(this.listener+".showCmptForm"),
"delete":(this.listener+".delCmptEntry"),
"vmid":"cmpt_div"}};
this.headermap = {"Cellular Profile Table":{"Name":"Cellular Profile Name",
"Vend":"USB Vendor ID",
"Prod":"USB Product ID",
"Serial":"USB Serial No.",
"Dialer":"Dialer Group Setting",
"User":"User Name Authentication",
"Pass":"Password Authentication",
"Tty":"Modem TTY port",
"Driver":"Cellular Modem Driver",
"Priority":"Priority",
"Modeswitch":"Modeswitch",
"ModeswitchParam":"Modeswitch Parameter",
"Import":"Import"}};
this.tbl_names = {"Cellular Profile Table":"cpt_div"};
this.oval = {}, this.nval = {}, this.init_flag = true, this.default_priority=0;
this.usb = new usb_mgr();
this.dg  = new dialer_group();
this.getObject = function(mkey, itype) {
var type = (itype == null) ? "cfg" : itype;
var d    = eval("this."+type+"_obj");
if(d[mkey]) {
return new Array(true, d[mkey]);
} else {
return new Array(false, "invalid key");
}
}
this.init = function(force_init) {
if(this.init_flag == false && force_init == null) return;
this.oval = {}, this.nval = {}, this.init_flag = true;
this.getInitCellularData("cell_prof");
this.init_flag = false;
this.default_priority = UplinkMgr.retrieveCellDefPriority(this.nval["data"]);
this.usb.init(true);
this.dg.init(true);
}
this.getInitCellularData = function(key) {
var cmd = null, node = "";
cmd = this.getObject(key, "show");
if(cmd[0]) {
node = GrHelper.execObj(cmd[1]);
if(node["node"] != null && node["error"] == null) {
this.oval = GrHelper.parseOutput(node["node"]);
this.nval = GrHelper.parseOutput(node["node"]);
}
}
}
this.getCellularData = function(key) {
var data = {}, cmd = this.getObject(key, "show");
if(cmd[0]) {
data = GrHelper.getData(cmd[1]);
}
return data;
}
this.show = function(emsg, finit) {
this.init(finit);
var str = "", key = "", vm = document.getElementById("displayArea");
if(emsg == null) {
errmsg = "&nbsp;";
} else if(emsg == "ok") {
errmsg = "<font color='blue'>Configuration Updated Successfully</font>";
} else {
errmsg = "<font color='red'>ERROR: "+emsg+"</font>";
}
ArciNavList.setActive("Uplink");
str = WebUtil.headerWithHelp("<h2 class='sectiontitle'><em>Network > "+getTitleLabel()+" > </em>Cellular Profile</h2>");
str += ConfigSwitchHeader.getUplinkHeaderHTML("cellprof");
str += "<div id='tabcontentscontainer'>";
for(key in this.tbl_names) {
if(key == "Cellular Modeswitch Profile Table") {
var o = GrHelper.getObjTblByName(key, this.nval);
str += GrHelper.constructTblStr(key, o);
str += "<br /><div id='"+this.tbl_names[key]+"' style='display:none'></div>";
str += "<br />";
} else {
var o = GrHelper.getObjTblByName(key, this.nval);
str += GrHelper.constructTblStr(key, o, true, this.cfgparam[key]);
str += "<br /><div id='"+this.tbl_names[key]+"' style='display:none'></div>";
str += "<br />";
}
}
str += WebUtil.showApplyCommandBar(errmsg, "CellularMgr.toggleCommands(this)", "CellularMgr.onApply()");
str += "</div>";
if(vm) {
vm.innerHTML = str;
return;
}
return str;
}
this.getCptForm = function(titlestr, ix, modify, tblid) {
function trHelper(tdlabel, tdinput, count, col) {
var noCol = (col == null) ? 2 : col;
var s = "";
if((count % noCol) == 0) {
s = "<tr>";
}
s += "<td class='labelcell' width='30%'>"+tdlabel+"</td>";
s += "<td>"+tdinput+"</td>";
if((count % noCol) > 0) {
s += "</tr>";
}
return s;
}
var str = "", key = "", lbl="", inp="", i=0, counter=0, maxCol=2;
str = "<div class='containerheader'><h3>"+titlestr+" Cellular Profile";
str += " <font color='red'>( * indicates required field )</font></h3></div>";
str += "<table class='datatable'><tbody>";
for(key in this.cfg_obj) {
if(key == "prefix") continue;
lbl = "";
if(this.cfg_obj[key]["required"]) {
lbl = "<font color='red'>*</font> ";
}
lbl += key;
var otype = this.cfg_obj[key]["type"];
switch(otype) {
case "int":
case "hex":
case "string":
if(otype == "int") {
lbl += " (range: "+this.cfg_obj[key]["minrange"]+"-";
lbl += this.cfg_obj[key]["maxrange"]+")";
} else if(otype == "hex") {
lbl += " (hex)";
} else if(otype == "string") {
if(this.cfg_obj[key]["maxlength"]) {
lbl += " (max. length: "+this.cfg_obj[key]["maxlength"]+")";
}
}
if(modify && (key == this.headerMapping("Name", tblid))) {
inp = this.nval[tblid].row[ix]["Name"];
} else {
inp = "<input type='text' name='cpt_"+key+"' />";
}
break;
case "password":
if(otype == "password") {
if(this.cfg_obj[key]["maxlength"]) {
lbl += " (max. length: "+this.cfg_obj[key]["maxlength"]+")";
}
}
inp = "<input type='password' name='cpt_"+key+"' />";
break;
case "enum":
var opts = this.cfg_obj[key]["opt"];
inp = "<select name='cpt_"+key+"' >";
inp += "<option value='' selected>None</option>";
for(i=0; i<opts.length; i++) {
inp += "<option value='"+opts[i]+"'>"+opts[i]+"</option>";
}
inp += "</select>";
break;
case "radio":
inp = "";
var opts = this.cfg_obj[key]["opt"];
for(i=0; i<opts.length; i++) {
if(inp.length > 0) inp += "&nbsp;";
var selected = (i == 0) ? "checked": "";
inp += "<label id='"+key+"_id'><input type='radio' name='cpt_"+key+"' "+selected+" />"+opts[i]+"</label>";
}
break;
case "enumcustom":
inp = "";
var o = eval("this."+this.cfg_obj[key]["customobj"]);
var data = o.getDataByType();
inp = "<select name='cpt_"+key+"' onChange='"+this.listener+".resetFields()'>";
inp += "<option value='' selected>None</option>";
if(data != null) {
for(i=0; i<data.row.length; i++) {
var label = data.row[i][data.header[1]]+" (serial: "+data.row[i][data.header[4]]+")";
var value = data.row[i][data.header[0]]
inp += "<option value='"+value+"'>"+label+"</option>";
}
}
inp += "</select>";
break;
case "genumcustom":
inp = "";
var o = eval("this."+this.cfg_obj[key]["customobj"]);
var data = o.getDataByType();
inp = "<select name='cpt_"+key+"'>";
inp += "<option value='' selected>None</option>";
if(data != null) {
for(i=0; i<data.row.length; i++) {
var value = data.row[i][data.header[0]]
inp += "<option value='"+value+"'>"+value+"</option>";
}
}
inp += "</select>";
break;
}
if(modify && otype == "enumcustom") continue;
str += trHelper(lbl, inp, counter++, maxCol);
}
var btn_submit_str = (modify == false) ? "Add" : "Modify";
str += "<tr><td colspan='"+maxCol+"' align='right'>";
str += "<input type='button' class='button' value=' "+btn_submit_str;
str += " ' onClick='"+this.listener+".cptFormAction("+modify+", \""+tblid+"\", "+ix;
str += ")' />&nbsp;";
str += "<input type='button' class='button' value=' Cancel ' onClick='";
str += this.listener+".hideCptForm(\""+this.cfgparam[tblid]["vmid"]+"\")' /></td></tr>";
str += "</tbody></table>";
return str;
}
this.resetFields = function() {
var key="", vm=null;
var imp = document.getElementsByName("cpt_Import")[0];
var impval = imp.options[imp.selectedIndex].value == "" ? false : true;
for(key in this.cfg_obj) {
if(key == "prefix" || key == "Cellular Profile Name" || key == "Import" ||
key == "Dialer Group Setting") continue;
vm = document.getElementsByName("cpt_"+key);
if(vm) {
var type = this.cfg_obj[key]["type"];
switch(type) {
case "int":
case "hex":
case "password":
case "enum":
case "enumcustom":
case "genumcustom":
case "string":
default:
vm[0].disabled = impval;
vm[0].style.backgroundColor = (impval) ? WebUtil.disabledColor : WebUtil.enabledColor;
if(impval) {
vm[0].value = "";
}
break;
case "radio":
for(var j=0; j<vm.length; j++) {
if(j == 0) vm[j].checked = true;
vm[j].disabled = impval;
vm[j].style.backgroundColor = (impval) ? WebUtil.disabledColor : WebUtil.enabledColor;
}
break;
}
}
}
}
this.hideCptForm = function(divid) {
var vm = document.getElementById(divid);
if(vm) {
vm.innerHTML = "";
vm.style.display = "none";
}
}
this.cptFormAction = function(modify, tblid, ix) {
var hmap = "", key = "", vm = null, ndata = this.nval[tblid].row;
var flag = {}, idata = {};
if(modify) {
flag = {"is_added":false, "is_edited":true, "is_deleted":false};
idata = this.nval[tblid].row[ix];
idf   = idata["flag"];
if(idata != null) {
if(idf["is_deleted"] == false && idf["is_added"] == false) {
this.nval[tblid].row[ix]["flag"] = flag;
}
}
} else {
flag = {"is_added":true, "is_edited":false, "is_deleted":false};
idata = new Array();
}
for(key in this.headermap[tblid]) {
if(modify == true && key == "Name") continue;
hmap = this.headerMapping(key, tblid);
if(hmap.length == 0) continue;
vm = document.getElementsByName("cpt_"+hmap);
if(key == "Name" && vm[0].value.length > 0) {
var dupres = this.isDuplicateName(vm, key, tblid);
if(dupres[0] == false) {
alert(dupres[1]);
vm[0].select();
return;
}
} else if(modify && key == "Import") {
continue;
}
var res_validate = this.validate(vm, this.cfg_obj[hmap], key, tblid);
if(res_validate[0] == false) {
alert(res_validate[1]);
if(this.cfg_obj[hmap]["type"] != "enum" &&
this.cfg_obj[hmap]["type"] != "genumcustom" &&
this.cfg_obj[hmap]["type"] != "enumcustom") {
vm[0].select();
}
return;
}
switch(this.cfg_obj[hmap]["type"]) {
case "int":
case "hex":
case "string":
case "password":
if (!modify && key == "Name") {
idata[key] = JsspCore.sgmlEntityEncode(vm[0].value);
} else {
idata[key] = vm[0].value;
}
break;
case "enum":
case "enumcustom":
case "genumcustom":
idata[key] = vm[0].options[vm[0].selectedIndex].value;
break;
case "radio":
if(key == "Modeswitch") {
var reqvm = document.getElementsByName("cpt_"+this.cfg_obj[key]["require"]);
}
for(var i=0; i<vm.length; i++) {
if(vm[i].checked) {
var vmrstr = vm[i].nextSibling.nodeValue;
if(!vmrstr.match("none")) {
if(vmrstr == "scsi"){
idata[key] = "rezero";
}
else {
if(reqvm[0] && reqvm[0].value == 0) {
alert("Please provide modeswitch parameter value");
reqvm[0].select();
return;
}
idata[key] = vm[i].nextSibling.nodeValue + " " + reqvm[0].value;
}
} else {
idata[key] = "";
}
break;
}
}
break;
default:
break;
}
}
if(modify == false) {
ndata.push(idata);
idata["flag"] = flag;
}
this.hideCptForm(this.cfgparam[tblid]["vmid"]);
this.show();
}
this.isDuplicateName = function(vm, key, tblid) {
var i=0; nval = this.nval[tblid].row;
for(i=0; i<nval.length; i++) {
if(nval[i][key].toLowerCase() == vm[0].value.toLowerCase()) {
return new Array(false, "Cellular Profile "+vm[0].value+" is already exists");
}
}
return new Array(true, "");
}
this.validate = function(vm, cfgobj, key, tblid) {
var minrange=cfgobj["minrange"], maxrange=cfgobj["maxrange"], maxlen=cfgobj["maxlength"];
var errmsg = "", flag = true;
var imp = document.getElementsByName("cpt_Import")[0];
var ival = (imp && imp.options[imp.selectedIndex].value == "") ? true : false;
var req = (cfgobj["required"] && ival);
switch(cfgobj["type"]) {
case "int":
if(key == "Priority") {
if(vm[0].value.length > 0) {
if(vm[0].value.toLowerCase().match("default") == null &&
!vm[0].value.match(/^[0-9]+$/)) {
flag = false;
errmsg = "Please enter a valid integer input (range: "+minrange+"-"+maxrange+")";
} else if(!vm[0].value.toLowerCase().match(/default/) &&
(!vm[0].value.match(/^\d+$/) || parseInt(vm[0].value) < minrange ||
parseInt(vm[0].value) > maxrange)) {
flag = false;
errmsg = "Please enter a valid integer input (range: "+minrange+"-"+maxrange+")";
}
}
} else if(key != "Priority" && vm[0].value.length > 0) {
if(!vm[0].value.match(/^[0-9]+$/) ||
parseInt(vm[0].value) < minrange || parseInt(vm[0].value) > maxrange) {
flag = false;
errmsg = "Please enter a valid integer input (range: "+minrange+"-"+maxrange+")";
}
}
break;
case "string":
if(key == "Name") {
if(WebUtil.trimString(vm[0].value).length == 0 || vm[0].value.length > maxlen) {
flag = false;
errmsg = "Please provide a valid input (max. length: "+maxlen+")";
}
} else if((vm[0].value.length > maxlen)) {
flag = false;
errmsg = "Please provide a valid input (max. length: "+maxlen+")";
}
break;
case "password":
if(vm[0].value.length > maxlen) {
flag = false;
errmsg = "Please provide a valid input (max. length: "+maxlen+")";
} else {
var h = "Retype Password Authentication";
var tvm = document.getElementsByName("cpt_"+h);
if(tvm) {
if(vm[0].value != tvm[0].value) {
flag = false;
errmsg = "Password and Re-type password value does not match";
}
}
}
break;
case "hex":
if(vm[0].value.length > 0) {
if((!vm[0].value.match(/^[0-9a-fA-F]+$/) || vm[0].value.length > maxlen)) {
flag = false;
errmsg = "Please enter a valid hex input (max. length: "+maxlen+")";
}
} else if(req && vm[0].value.length == 0) {
flag = false;
errmsg = "Please enter a valid hex input (max. length: "+maxlen+")";
}
break;
case "genumcustom":
if(req && vm[0].options[vm[0].selectedIndex].value == "") {
flag = false;
errmsg = "Please choose a valid dialer group";
}
break;
default:
break;
}
if (!flag) {
if (!(errmsg == "Please choose a valid dialer group")) {
var elemName = vm[0].name;
if (elemName) {
if (elemName.indexOf("cpt_") == 0) {
elemName = elemName.substr(4);
}
} else {
elemName = "";
}
var errMsgSpecfic = "";
if (elemName.length > 0) {
errMsgSpecfic = " for " + elemName;
}
errmsg = errmsg + errMsgSpecfic;
}
}
return new Array(flag, errmsg);
}
this.populateCptForm = function(ix, tblid) {
var i =0, key = "", data = this.nval[tblid].row[ix];
for(key in data) {
var h = this.headerMapping(key, tblid);
if(h.length == 0) continue;
else if(h.match(/Password Authentication/)) {
var rh = "Retype Password Authentication";
var tvm = document.getElementsByName("cpt_"+rh);
if(tvm) tvm[0].value = data[key];
} else if(h.match(/Modeswitch/)) {
var req_vm = document.getElementsByName("cpt_"+this.cfg_obj[h]["require"]);
if(req_vm) {
if((data[key]).length == 0) continue;
var vars = data[key].match("^(.*) (.*)");
var vm = document.getElementsByName("cpt_"+h);
var i=0, flag = false;
req_vm[0].value = WebUtil.decodeUiValue(vars[2]);
for(i=0; i<vm.length; i++) {
if(vm[i].nextSibling.nodeValue == vars[1]) {
vm[i].checked = true;
flag = true;
} else {
vm[i].checked = false;
}
}
if(flag == false) {
vm[0].checked = true;
}
}
}
var vm = document.getElementsByName("cpt_"+h);
switch(this.cfg_obj[h]["type"]) {
case "int":
case "hex":
case "string":
case "password":
if(key == "Name") continue;
if(vm) vm[0].value = WebUtil.decodeUiValue(data[key]);
break;
case "enum":
case "enumcustom":
case "genumcustom":
if(vm) {
for(i=0; i<vm[0].options.length; i++) {
if(vm[0].options[i].value == data[key]) break;
}
vm[0].selectedIndex = i;
}
break;
default:
break;
}
}
}
this.headerMapping = function(str, tblid, reverse) {
if(reverse == null && this.headermap[tblid] && this.headermap[tblid][str]) {
return this.headermap[tblid][str];
} else if(reverse == true && this.headermap[tblid]) {
var key = "";
for(key in this.headermap[tblid]) {
if(this.headermap[tblid][key] == str)
return key;
}
}
return "";
}
this.getModifiedElements = function(nval, oval, tblid) {
var key = "", hmap = "", require = null, added = false, melts = new Array();
for(key in nval) {
if(key == "flag") continue;
hmap = this.headerMapping(key, tblid);
require = (hmap.length > 0) ? this.cfg_obj[hmap]["require"] : null;
if(require == null) {
require = this.cfg_obj[hmap]["pre_require"];
}
if(key == "Name") {
melts[key] = nval[key];
} else if(nval[key] != oval[key]) {
melts[key] = nval[key];
if(require != null) {
rhmap = this.headerMapping(require, tblid, true);
melts[rhmap] = nval[rhmap];
}
if(added == false) added = true;
}
}
return (added == true) ? melts : new Array();
}
this.constructCmds = function(view, melts, tblid, del, add) {
var i = 0, hmap = "", nocmd = "", cfg = null, vm = null, cmdstr = "", cmd = new Array();
var tabs = "", req = null, tmpcmd = new Array();
var prefix = melts["Name"] ? this.cfg_obj["prefix"]["cmd"] + " \"" + melts["Name"] + "\" " : "";
tabs = (view) ? "&nbsp;&nbsp;&nbsp;" : prefix;
if(view && del == null) {
if(prefix.length > 0)
cmd.push(prefix);
} else if(del == true) {
if(prefix.length > 0)
cmd.push("no " + prefix);
return cmd;
} else if(add == true) {
if(prefix.length > 0)
cmd.push(prefix);
}
for(i in melts) {
if(i == "Name" || i == "ModeswitchParam") continue;
hmap = this.headerMapping(i, tblid);
if(hmap.length == 0) continue;
cfg = this.cfg_obj[hmap];
req = cfg["require"];
nocmd = (melts[i].length > 0) ? "" : "no ";
if(nocmd.length > 0 && add != true) {
cmdstr = tabs + nocmd + cfg["cmd"] + " " + melts[i];
} else if(req == null && cfg["pre_require"] == null) {
if(add == true) {
if(melts[i].length > 0) {
cmdstr = tabs + cfg["cmd"] + " " + melts[i];
}
} else {
cmdstr = tabs + cfg["cmd"] + " " + melts[i];
}
} else if(cfg["pre_require"] == null) {
var rhmap = this.headerMapping(req, tblid, true);
if((melts[i].length > 0 && melts[rhmap].length > 0) || ((melts[i].length > 0 && melts[i] == "rezero"))) {
if(i == "Modeswitch") {
if(melts[i] == "rezero"){
cmdstr = tabs + cfg["cmd"] + " \"" + melts[i] + "\" ";
}else{
var ms = melts[i].match(/(.*) (.*)/);
cmdstr = tabs + cfg["cmd"] + " \"" + ms[1] + "\" ";
}
} else {
cmdstr = tabs + cfg["cmd"] + " \"" + melts[i] + "\" ";
}
if(melts[rhmap])
cmdstr += this.cfg_obj[req]["cmd"] + " \"" + melts[rhmap] + "\"";
}
}
if(cmdstr.length > 0 && !tmpcmd[cmdstr]) {
tmpcmd[cmdstr] = true;
cmd.push(cmdstr);
}
}
return cmd;
}
this.buildCommands = function(view) {
var mkey = "", i = 0, tcmd = null, cmd = new Array();
for(mkey in this.nval) {
if(mkey == "data") continue;
var mrow = this.nval[mkey].row;
var omrow = this.oval[mkey].row;
for(i=0; i<mrow.length; i++) {
tcmd = new Array();
if(mrow[i].flag["is_edited"]) {
var modified_elts = this.getModifiedElements(mrow[i], omrow[i], mkey);
tcmd = this.constructCmds(view, modified_elts, mkey);
} else if(mrow[i].flag["is_added"]) {
tcmd = this.constructCmds(view, mrow[i], mkey, null, true);
} else if(mrow[i].flag["is_deleted"]) {
tcmd = this.constructCmds(view, mrow[i], mkey, true);
}
if(tcmd.length > 0) {
cmd.push(tcmd);
}
}
}
return cmd;
}
this.toggleCommands = function(elt) {
var c = document.getElementById("commands");
var r = document.getElementById("result");
if(r.style.display == "block") {
r.style.display = "none";
r.innerHTML = "";
}
if(c.style.display == "block") {
c.style.display = "none";
elt.innerHTML = "View Commands";
} else {
var i = 0, cmd = this.buildCommands(true), dcmd = "";
if(cmd.length > 0) {
for(i=0; i<cmd.length; i++) {
if(dcmd.length > 0) dcmd += "<br />";
dcmd += cmd[i].join("<br />");
}
} else {
dcmd = WebUtil.noChangeMsg;
}
c.style.display = "block";
c.innerHTML = dcmd;
elt.innerHTML = "Hide Commands";
}
}
this.onApply = function() {
var cmd = this.buildCommands(), result = "";
var r = document.getElementById("result");
var regEx = /\+/gi;
var userStr = "";
if(r.style.display == "block") {
r.style.display = "none";
r.innerHTML = "";
}
if(cmd.length == 0) {
r.innerHTML = WebUtil.noChangeMsg;
return;
}
for(var i=0; i<cmd.length; i++) {
for(var j=0; j<cmd[i].length; j++) {
if(cmd[i][j].match(regEx)) {
userStr = escape(cmd[i][j]).replace(/\+/g, "%2B");
} else {
userStr = escape(cmd[i][j]);
}
result = GrHelper.execute(userStr);
if(result["error"] && (result["error"]).length > 0) {
this.show(result["error"], true);
return;
}
}
}
this.show("ok", true);
}
}
var CellularMgr = new cellular_mgr();
function uplink_mgr() {
this.show_obj = {"upl_mgr_v":"show uplink", "upl_mgr_cfg":"show uplink config"};
this.cfg_obj  = {"prefix":{"cmd":"uplink"},
"uplink":{"cmd":"", "type":"radio", "id":"uplink_status", "opt":(new Array("enable", "disable"))},
"cell_prio":{"cmd":"cellular priority", "id":"cellular_prio", "type":"int", "minrange":1, "maxrange":255, "opt_input":false},
"wired_prio":{"cmd":"wired priority", "id":"wired_prio", "type":"int", "minrange":1, "maxrange":255, "opt_input":false},
"wired_vlan":{"cmd":"wired vlan", "id":"wired_vlan", "type":"enumcustom", "customobj":"vlans"}
};
this.tbl_names = {"Uplink Management Table":"umt_div"};
this.val = {}, this.init_flag = true, this.listener = "UplinkMgr";
this.default_prio = {"wired":0, "cellular":0};
this.idToPop = new Array("uplink", "cell_prio", "wired_prio", "wired_vlan");
this.vlans = {};
this.probe = {};
this.getObject = function(mkey, itype) {
var type = (itype == null) ? "cfg" : itype;
var d    = eval("this."+type+"_obj");
if(d[mkey]) {
return new Array(true, d[mkey]);
} else {
return new Array(false, "invalid key");
}
}
this.init = function(force_init) {
if(this.init_flag == false && force_init == null) return;
var tmp     = this.retrieveUplinkData("upl_mgr_cfg");
var tmp_upl = this.getVal("Uplink Manager:[\t\ ]+(.*)", tmp["data"], "string");
this.val    = this.retrieveUplinkData("upl_mgr_v");
this.val["uplink"]     = tmp_upl.match("Disabled") ? false : true;
this.val["wired_prio"] = this.getVal("Default Wired Priority:[\t\ ]+(.*)", tmp["data"]);
this.val["wired_vlan"] = this.getVal("Wired VLAN:[\t\ ]+(.*)", tmp["data"]);
this.val["cell_prio"]  = this.getVal("Default Cellular Priority:[\t\ ]+(.*)", tmp["data"]);
this.vlans = GrHelper.getData("show vlan status");
this.probe = GrHelper.getData("show ip probe");
this.init_flag = false;
}
this.retrieveUplinkData = function(key) {
var data = {}, cmd = this.getObject(key, "show");
if(cmd[0] == true) {
data = GrHelper.getData(cmd[1]);
}
return data;
}
this.getVal = function(parser, o, rtype) {
var i=0, rval=null;
if(o == null) return rval;
for(i=0; i<o.length; i++) {
if(o[i].match(parser)) {
rval = RegExp.$1;
break;
}
}
if(rval != null) {
switch(rtype) {
case "int":
default:
return parseInt(rval);
break;
case "string":
return rval;
break;
}
}
}
this.retrieveWiredDefValues = function(val) {
var key="", rows=null, header=null, i=0;
var rval = {"priority":0, "vlanid":0};
for(key in val) {
if(key == "data") continue;
header = val[key].header;
rows = val[key].row;
for(i=0; i<rows.length; i++) {
if(rows[i][header[1]] == "Wired") {
rval["priority"] = parseInt(rows[i][header[3]]);
rval["vlanid"] = rows[i][header[2]];
return rval;
}
}
}
return rval;
}
this.retrieveCellDefPriority = function(data) {
var i=0, rval=0;
for(i=0; i<data.length; i++) {
if(data[i].match(/Default cellular priority:[\ \t]+(.*)/)) {
rval = parseInt(RegExp.$1);
return rval;
}
}
return rval;
}
this.getUplinkData = function() {
var i=0, o=this.val["data"], flag = false;
for(i=0; i<o.length; i++) {
if(o[i].match(/Uplink Manager: (.*)/)) {
if(!this.val["uplink"]) {
this.val["uplink"] = RegExp.$1.match("Disabled") ? false : true;
flag = true;
}
}
}
if(flag) {
return this.val;
} else {
return new Array(false, "Internal error: data does not exist!");
}
}
this.show = function(emsg, finit) {
this.init(finit);
var str = "", key = "", errmsg = "", vm = document.getElementById("displayArea");
if(emsg == null) {
errmsg = "&nbsp;";
} else if(emsg == "ok") {
errmsg = "<font color='blue'>Configuration Updated Successfully</font>";
} else {
errmsg = "<font color='red'>ERROR: "+emsg+"</font>";
}
ArciNavList.setActive("Uplink");
str = WebUtil.headerWithHelp("<h2 class='sectiontitle'><em>Network > "+getTitleLabel()+" > </em>Uplink Manager</h2>");
str += ConfigSwitchHeader.getUplinkHeaderHTML("uplink");
str += "<div id='tabcontentscontainer'>";
for(key in this.tbl_names) {
var o = GrHelper.getObjTblByName(key, this.val);
str += GrHelper.constructTblStr(key, o);
str += "<br /><div id='"+this.tbl_names[key]+"' style='display:block'>";
str += this.getForm();
str += "</div><br />";
}
str += WebUtil.showApplyCommandBar(errmsg, "UplinkMgr.toggleCommands(this)", "UplinkMgr.onApply()");
str += "</div>";
if(vm) {
vm.innerHTML = str;
this.populateFormVals();
return;
}
return str;
}
this.getForm = function() {
var co = this.cfg_obj;
var str = "", title = "Uplink Manager Configuration";
str = "<br /><div id='containerheader'><h3>"+title+"</h3></div>";
str += "<table class='datatable'><tbody>";
str += "<tr><td class='labelcell' width='25%'>Uplink Manager</td>";
str += "<td><label id='up_en'><input type='radio' class='radiocheckbox' name='uplink_status' />Enable</label>&nbsp;<label id='up_di'><input type='radio' class='radiocheckbox' name='uplink_status' />Disable</label></td></tr>";
str += "<tr><td class='labelcell'>Default Cellular Uplink Priority (range: "+co["cell_prio"]["minrange"]+"-"+co["cell_prio"]["maxrange"]+")</td><td>";
str += "<input type='text' name='cellular_prio' /></td></tr>";
str += "<tr><td class='labelcell'>Default Wired Uplink Priority (range: "+co["wired_prio"]["minrange"]+"-"+co["wired_prio"]["maxrange"]+")</td><td>";
str += "<input type='text' name='wired_prio' /></td></tr>";
str += "<tr><td class='labelcell'>Default Wired Uplink VLAN ID</td><td>";
str += "<select name='wired_vlan'></select>";
str += "</tbody></table>";
return str;
}
this.populateFormVals = function() {
var d = this.val, enum_id;
for(var i=0; i<this.idToPop.length; i++) {
var cfg = this.cfg_obj[this.idToPop[i]];
var vm = document.getElementsByName(cfg["id"]);
if(cfg["type"] == "radio") {
enum_id = (this.val[this.idToPop[i]] == true) ? 0 : 1;
vm[enum_id].checked = true;
} else if(cfg["type"] == "string" || cfg["type"] == "int") {
vm[0].value = this.val[this.idToPop[i]];
} else if(cfg["type"] == "enumcustom") {
var j=0, rows=this.vlans["Vlan Status"].row, vdata = this.vlans["data"];
var type="", dynamic_vlan=0, x = document.getElementsByName("wired_vlan")[0];
var wvlan = this.val[this.idToPop[i]];
x.options.length = 0;
for(j=0; j<vdata.length; j++) {
if(vdata[j].match(/(.*) is enabled on VLAN (.*)/)) {
type = RegExp.$1;
dynamic_vlan = parseInt(RegExp.$2);
}
}
for(j=0; j<rows.length; j++) {
var ipaddr="", netmask="", olen="", ipnetmask = rows[j]["IPAddress"];
var vlanid = rows[j]["VlanId"];
if(dynamic_vlan > 0 && dynamic_vlan == parseInt(vlanid)) {
label = vlanid+" ("+type+")";
olen = x.options.length;
x.options[olen] = new Option(label, vlanid, wvlan == dynamic_vlan);
x.options[olen].selected = (wvlan == dynamic_vlan) ? true : false;
} else if(!ipnetmask.match(/N\/A/) && !ipnetmask.match(/unassigned\/unassigned/)) {
if(ipnetmask.match(/(.*)\/(.*)/)) {
ipaddr = RegExp.$1;
netmask = RegExp.$2;
}
var label = vlanid + " ("+ipaddr+")";
var value = vlanid;
olen = x.options.length;
x.options[olen] = new Option(label, value, wvlan == parseInt(vlanid));
x.options[olen].selected = (wvlan == parseInt(vlanid)) ? true : false;
}
}
}
}
}
this.buildCommands = function(view) {
var pcmd = this.cfg_obj["prefix"]["cmd"];
var cmd = new Array(), tcmd = new Array(), key = "", vm = null, co = null, i = 0;
var tmp = null, res = document.getElementById("result");
for(key in this.cfg_obj) {
if(key == "prefix") continue;
co = this.cfg_obj[key];
vm = document.getElementsByName(co["id"]);
if(co["type"] == "string" || co["type"] == "int") {
if((tmp = this.validate(key, vm[0], co))[0]) {
if(vm[0].value.length > 0 && this.isValChanged(vm[0], co, this.val[key])) {
cmd.push(pcmd+" "+co["cmd"]+" "+vm[0].value);
}
} else {
res.innerHTML = "<font color='red'>"+tmp[1]+"</font>";
vm[0].select();
return new Array();
}
} else if(co["type"] == "radio") {
for(i=0; i<vm.length; i++) {
if(vm[i].checked) break;
}
if(this.isValChanged(vm, co, this.val[key])) {
cmd.push(pcmd+" "+co["cmd"]+" "+co["opt"][i]);
}
} else if(co["type"] == "enumcustom") {
if(this.isValChanged(vm[0], co, this.val[key])) {
cmd.push(pcmd+" "+co["cmd"]+" "+vm[0].options[vm[0].selectedIndex].value);
}
}
}
return cmd;
}
this.validate = function(k, v, cfgp) {
var flag = true, errstr = "";
var int_errstr = "Please provide a valid integer value";
switch(cfgp["type"]) {
case "int":
if(v.value.length == 0 || !isFinite(parseInt(v.value))
|| !v.value.match(/^\d+$/)) {
flag = false;
errstr = int_errstr;
} else if(cfgp["minrange"] && (parseInt(v.value) < cfgp["minrange"])
|| (parseInt(v.value) > cfgp["maxrange"])) {
flag = false;
errstr = int_errstr+" (range:"+cfgp["minrange"]+"-"+cfgp["maxrange"]+")";
}
if(v.value.length == 0 && cfgp["opt_input"] == true) {
flag = true;
}
break;
case "string":
if(v.value.length == 0) flag = false;
break;
}
return new Array(flag, errstr);
}
this.isValChanged = function(nval, cfgp, oval) {
var flag = false, i = 0, cval = null;
if(cfgp["type"] == "radio") {
for(i=0; i<nval.length; i++) {
if(nval[i].checked) {
cval = (i == 0) ? true : false;
break;
}
}
if(cval != oval) {
flag = true;
}
} else if(cfgp["type"] == "int") {
if(nval.value != oval) {
flag = true;
}
} else if(cfgp["type"] == "enumcustom") {
var sval = "vlan "+nval.options[nval.selectedIndex].value;
if(sval != oval) {
flag = true;
}
}
return flag;
}
this.toggleCommands = function(elt) {
var c = document.getElementById("commands");
var r = document.getElementById("result");
if(r.style.display == "block") {
r.style.display = "none";
r.innerHTML = "";
}
if(c.style.display == "block") {
c.style.display = "none";
elt.innerHTML = "View Commands";
} else {
var cmd = this.buildCommands(true), dcmd = "";
if(cmd.length > 0) {
dcmd = cmd.join("<br />");
} else {
dcmd = WebUtil.noChangeMsg;
}
c.style.display = "block";
c.innerHTML = dcmd;
elt.innerHTML = "Hide Commands";
}
}
this.onApply = function() {
var r = document.getElementById("result");
if(r.style.display == "block") {
r.style.display = "none";
r.innerHTML = "";
}
var flag = true, cmd = this.buildCommands(), result = "";
if(cmd.length == 0) {
return;
}
for(var i=0; i<cmd.length; i++) {
result = GrHelper.execute(cmd[i]);
if(result["error"] && (result["error"]).length > 0) {
flag = false;
break;
}
}
if(flag == false) {
this.show(result["error"], true);
} else {
this.show("ok", true);
}
}
}
var UplinkMgr = new uplink_mgr();
function helper() {
this.getData = function(cmd) {
var data = this.execute(cmd);
return data;
}
this.execObj = function(cmd, m) {
var mode = (m == null) ? "get" : "set";
var xDoc = WebUtil.execXml(WebUtil.execCommandContextXml+"?"+cmd);
var node = xDoc ? WebUtil.getResult(xDoc) : null;
var err  = WebUtil.isError(node);
if(mode == "get") {
return {"node":node, "error":err};
} else if(mode == "set") {
if(err && err.length > 0) {
return new Array(false, err);
} else {
return new Array(true, "");
}
}
}
this.execute = function(cmd, is_post) {
if(is_post == true) {
var r = WmsHelper.httpRequestII(
"/screens/cmnutil/execCommandPostReturnResult.xml", ("cmd="+cmd), true);
return r;
} else {
var node = this.execObj(cmd);
if(node["node"] != null && node["error"] == null) {
var data = this.parseOutput(node["node"]);
return data;
}
return node;
}
}
this.parseOutput = function(node) {
var d = {"data":new Array()}, tmp, i=0;
var tableNodes = node.getElementsByTagName("t");
var dataNodes  = node.getElementsByTagName("data");
for(i=0; i<tableNodes.length; i++) {
tmp = null;
tmp = this.extractData(tableNodes[i]);
if(tmp["status"] == true) {
d[tmp["key"]] = tmp["data"];
}
}
for(i=0; i<dataNodes.length; i++) {
var ddata = d["data"];
tmp = dataNodes[i].hasChildNodes() ? dataNodes[i].firstChild.nodeValue : "";
if(tmp.length > 0) {
ddata[ddata.length] = tmp;
}
}
return d;
}
this.extractData = function(node) {
var i=0, j=0, d={"status":false, "key":"", "data":{"header":new Array(), "row":new Array()}};
var flag = {"is_added":false, "is_edited":false, "is_deleted":false};
if(node == null) return d;
else d["status"] = true;
var headers = node.getElementsByTagName("th");
var dheader = d["data"]["header"];
if(headers[0]) {
for(i=0; i<headers[0].childNodes.length; i++) {
var header = headers[0].childNodes[i].hasChildNodes() ? headers[0].childNodes[i].firstChild.nodeValue : "";
if(header.length > 0) {
dheader[dheader.length] = header;
}
}
}
var rows = node.getElementsByTagName("r");
var drow = d["data"]["row"];
if(rows.length > 0) {
for(i=0; i<rows.length; i++) {
var rcnodes = rows[i].childNodes;
var rlen = drow.length;
drow[rlen] = {};
for(j=0; j<rcnodes.length; j++) {
drow[rlen][dheader[j]] = rcnodes[j].hasChildNodes() ? rcnodes[j].firstChild.nodeValue : "";
}
drow[rlen]["flag"] = flag;
}
}
if((tmp = node.getAttribute("tn")) != null) {
d["key"] = tmp;
}
return d;
}
this.highlightRow = function(x) {
var r = JsxwTableHelper.getTR(x);
if(!r) return;
r.className = (x.checked) ? "row-selected" : "";
}
this.selectedRow = function(x) {
this.highlightRow(x);
if(this.lastSelectedRow && this.lastSelectedRow != x)
this.highlightRow(this.lastSelectedRow);
this.lastSelectedRow = x;
}
this.getRowIx = function() {
var i=0, vm=document.getElementsByName("radiobtn");
for(i=0; i<vm.length; i++) {
if(vm[i].checked) {
return i;
}
}
return -1;
}
this.constructTblStr = function(name, obj, for_cfg, cfgparam, for_mon) {
var str = "", i = 0, j = 0;
var fcfg = (for_cfg != null) ? true : false;
var fmon = (for_mon != null) ? true : false;
if(obj[0] == true) {
var o = obj[1];
str = "<div class='containerheader' align='left'><h3>"+name+"</h3></div>";
str += "<div class='genericcontainer'><table class='datatable zebrastrip'><tbody>";
if(fmon == true) {
str += "<th></th>";
}
for(i=0; i<(o["header"]).length; i++) {
str += "<th>"+o["header"][i];
}
for(i=0; i<(o["row"]).length; i++) {
if(o["row"][i]["flag"]["is_deleted"] == true) continue;
str += "<tr>";
if(fmon == true) {
str += "<td align='center'>";
str += "<input type='radio' class='radiocheckbox' name='radiobtn' ";
str += "onClick='GrHelper.selectedRow(this)'";
str += "/>";
str += "</td>";
}
for(j=0; j<(o["header"]).length; j++) {
if(o["header"][j] == "Vend" || o["header"][j] == "Prod") {
str += "<td>"+(o["row"][i][o["header"][j]]).toUpperCase()+"</td>";
} else if(o["header"][j] == "Priority") {
var tmp = o["row"][i][o["header"][j]];
str += "<td>" + tmp;
str += (tmp == "default") ? " ("+eval(cfgparam["listener"]+".default_priority") + ")" : "";
str += "</td>";
} else {
str += "<td>"+o["row"][i][o["header"][j]]+"</td>";
}
}
str += "</tr>";
}
if((o["row"]).length == 0) {
str += "<tr><td colspan='"+(o["header"]).length+"'>None found</td></tr>";
}
str += "</tbody></table></div>";
if(fmon) {
str += "<div class='containerheader' id='toolbar' align='center'></div>";
}
}
return str;
}
this.getObjTblByName = function(name, d) {
if(d != null && d[name]) {
return new Array(true, d[name]);
} else {
return new Array(false, {});
}
}
this.getAllObjData = function() {
if(d["data"] && (d["data"]).length > 0) {
return new Array(true, d["data"]);
} else {
return new Array(false, {});
}
}
}
var GrHelper = new helper();
