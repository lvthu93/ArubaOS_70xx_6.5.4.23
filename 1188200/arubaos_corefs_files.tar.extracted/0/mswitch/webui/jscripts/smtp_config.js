function smtp_config() {
this.smtp_o = {"server":"", "port":"25", "sender":"", "flag":null};
this.vars   = new Array("smtp_server", "smtp_port");
this.cmds   = {"prefix":"guest-access-email",
"smtp_port":"&lt;preefix_cmd&gt; smtp-port &lt;smtp_port&gt;",
"smtp_server":"&lt;prefix_cmd&gt; smtp-server &lt;smtp_server&gt;"};
this.init = function(force_init) {
if(force_init == null && this.smtp_o["flag"] != null) return;
if(force_init) {
this.smtp_o = {"server":"", "port":"25", "sender":"", "flag":null};
}
var xDoc = WebUtil.execXml(WebUtil.getRunningConfigXml+"?8405");
if(xDoc != null) {
var cmds = xDoc.getElementsByTagName("cmd");
var sga_flag = false;
for(var i=0; i<cmds.length; i++) {
var str = cmds[i].hasChildNodes() ? cmds[i].firstChild.nodeValue : "";
if(str.match(/guest-access-email/)) {
sga_flag = true;
} else if(sga_flag && str.match(/smtp-server (.*)/)) {
this.smtp_o["server"] = RegExp.$1;
} else if(sga_flag && str.match(/smtp-port (.*)/)) {
this.smtp_o["port"] = RegExp.$1;
} else if(sga_flag && str.match(/smtp-sender (.*)/)) {
this.smtp_o["sender"] = RegExp.$1;
} else if(sga_flag && str.match(/\!/)) {
sga_flag = false;
}
}
this.smtp_o["flag"] = true;
}
}
this.show = function(rmsg, fi_flag, rflag) {
ArciNavList.setActive("SMTP");
this.init(fi_flag);
var str = "", msg = "";
if(rmsg != null) msg = rmsg;
str = "<h2 class='sectiontitle'><em>Management > </em>SMTP</h2>";
str += "<div id='tabcontentscontainer'>";
str += "<table><tbody>";
str += "<tr><td>IP Address of SMTP server:</td></tr>";
str += "<tr><td><input type='text' name='smtp_server' value='' /></td></tr>";
str += "<tr><td>&nbsp;</td></tr>";
str += "<tr><td>Port:</td></tr>";
str += "<tr><td><input type='text' name='smtp_port' value='' /></td></tr>";
str += "<tr><td>&nbsp;</td></tr>";
str += "</tbody></table>";
str += WebUtil.showApplyCommandBar(msg, "SmtpConfig.toggleCommands(this)", "SmtpConfig.apply()",WebUtil.isMaster());
str += "</div>";
if(rflag == true) {
return str;
} else {
var vm = WebUtil.show("displayArea", true);
if(vm) {
vm.innerHTML = str;
this.populateSmtpVals();
}
}
}
this.populateSmtpVals = function() {
var vm=null, key=null;
for(var i=0; i<this.vars.length; i++) {
vm = document.getElementsByName(this.vars[i])[0];
if(vm) {
key = this.getObjKey(this.vars[i]);
vm.value = this.smtp_o[key];
}
}
}
this.toggleCommands = function(e) {
var cdiv = document.getElementById("commands");
var disp_cmds = "";
if(cdiv.style.display == "block") {
cdiv.style.display = "none";
e.innerHTML = "View Commands";
} else {
var cmds = this.getCmds(true);
for(var i=0; i<cmds.length; i++) {
if(disp_cmds.length > 0) disp_cmds += "<br />";
disp_cmds += cmds[i];
}
cdiv.innerHTML = (cmds.length > 1) ? disp_cmds : WebUtil.noChangeMsg;
cdiv.style.display = "block";
e.innerHTML = "Hide Commands";
}
}
this.getObjKey = function(istr) {
if(istr == null || istr.length == 0) return "";
var rkey = istr.replace("smtp_", "");
return rkey;
}
this.validate = function(key, val) {
var flag=true, msg="";
switch(key) {
case "server":
default:
if(val.length > 0 && WebUtil.validateIP(val) != "")  {
flag = false;
msg = "Please provide a valid SMTP Server IP Address";
}
break;
case "port":
flag = true;
if(val.length > 0 && (!isFinite(val) || !val.match(/[0-9]+/) || parseInt(val)<=0)) {
flag = false;
msg = "Please provide a valid SMTP Server Port Number";
}
break;
}
return new Array(flag, msg);
}
this.getNewVals = function() {
var nsmtp = new Array();
var rdiv = document.getElementById("result");
var vm = null;
nsmtp["error"] = false;
for(var i=0; i < this.vars.length; i++) {
vm = document.getElementsByName(this.vars[i])[0];
var akey = this.getObjKey(this.vars[i]);
var val_res = this.validate(akey, vm.value);
if(!val_res[0]) {
nsmtp["error"] = true;
rdiv.innerHTML = "<font color='red'>"+val_res[1]+"</font>";
rdiv.style.display = "block";
vm.select();
break;
}
nsmtp[akey] = (vm) ? vm.value : "";
}
return nsmtp;
}
this.getCmds = function(view) {
var keys="", tmp="", cmds=new Array();
var tabchars = "&nbsp;&nbsp;&nbsp;&nbsp;";
var prefix = (view) ? tabchars : this.cmds["prefix"];
var ovals = this.smtp_o;
var nvals = this.getNewVals();
if(nvals["error"]) return new Array();
if(view) {
cmds.push(this.cmds["prefix"]);
}
for(keys in nvals) {
tmp = "";
if(nvals[keys] != ovals[keys]) {
if(keys == "error") continue;
var no_cmd = (nvals[keys].length == 0) ? " no" : "";
tmp = prefix + no_cmd + " smtp-"+keys + " " + nvals[keys];
cmds.push(tmp);
}
}
return cmds;
}
this.apply = function() {
var err="", rerr="", xDoc=null, dataNode=null, forceinit_flag=true;
var cmds = this.getCmds(false);
if(cmds.length == 0) {
var rdiv = document.getElementById("commands");
rdiv.innerHTML = WebUtil.noChangeMsg;
rdiv.style.display = "block";
return;
}
for(var i=0; i<cmds.length; i++) {
xDoc = WebUtil.execXml(WebUtil.execCommandContextXml+"?"+cmds[i]);
dataNode = (xDoc) ? WebUtil.getResult(xDoc) : null;
if(dataNode != null) {
if((err = WebUtil.isError(dataNode)) != "") {
break;
}
}
}
if(err.length == 0) {
rerr = "<font color='blue'>Configuration Updated Successfully</font>";
} else {
if(!err.match(WebUtil.noChangeMsg)) {
rerr = "<font color='red'>ERROR: "+err+"</font>";
}
}
this.show(rerr, forceinit_flag);
}
}
var SmtpConfig = new smtp_config();
