function WmsPermissions() {
this.user = null;
this.role = null;
this.pms = new Array();
this.NOACCESS=0;
this.RO=1;
this.RW=2;
this.roles=new Array("root", "read-only", "guest-provisioning", "network-operations");
this.pms[this.roles[0]]=new Array();
this.pms[this.roles[0]]["All"]=this.RW;
this.pms[this.roles[1]]=new Array();
this.pms[this.roles[1]]["All"]=this.RO;
this.pms[this.roles[2]]=new Array();
this.pms[this.roles[2]]["Guest Provisioning"]=this.RW;
this.pms[this.roles[3]]=new Array();
this.pms[this.roles[3]]["Monitoring"]=this.RW;
this.pms[this.roles[3]]["Plan"]=this.RW;
this.pms[this.roles[3]]["Reports"]=this.RW;
this.pms[this.roles[3]]["Events"]=this.RW;
this.init = function() {
var r = WmsHelper.httpGet("opcode=get-permissions");
if (r.status != 200 || !r.ok) {
return;
}
var x = r.dom.getElementsByTagName("aruba");
if (x == null || x.length <= 0) return;
x = x[0];
var n, p;
for (var i = x.firstChild; i != null; i = i.nextSibling) {
switch (i.tagName) {
case "user": this.user = WmsHelper.nodeToString(i); break;
case "role": this.role = WmsHelper.nodeToString(i); break;
}
}
this.pms=this.pms[this.role];
this.initialized= true;
}
this.canDo = function(module, op) {
if(!this.user) {
this.init();
}
if (this.pms["All"]!=null) {
return (this.pms["All"] == op);
}
if (this.pms[module]!=null) {
return (this.pms[module] == op);
} else {
return false;
}
}
this.canRead = function(module) {
return this.canDo(module, this.RO) ||
this.canDo(module, this.RW);
}
this.canWrite = function(module) {
return this.canDo(module, this.RW);
}
this.canRW = function(module) {
return this.canDo(module, this.RW);
}
}
var WmsPermissions = new WmsPermissions();
