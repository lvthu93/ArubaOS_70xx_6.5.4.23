if (typeof(__configdb_js_included__) == "undefined")
{
__configdb_js_included__ = true;
function ConfigDB()
{
this.netservice=new Array();
this.sessionacl=new Array();
this.init = function () {
this.init_netservice();
this.init_sessionacl();
}
this.init_netservice = function() {
this.netservice["svc-icmp"] = new Netservice("svc-icmp", "1", null);
this.netservice["svc-esp"] = new Netservice("svc-esp", "50", null);
this.netservice["svc-gre"] = new Netservice("svc-gre", "47", null);
this.netservice["svc-svp"] = new Netservice("svc-svp", "119", null);
this.netservice["svc-ftp"] = new Netservice("svc-ftp", "tcp", new Array("21"));
this.netservice["svc-ssh"] = new Netservice("svc-ssh", "tcp", new Array("22"));
this.netservice["svc-smtp"] = new Netservice("svc-smtp", "tcp", new Array("25"));
this.netservice["svc-telnet"] = new Netservice("svc-telnet", "tcp", new Array("23"));
this.netservice["svc-dns"] = new Netservice("svc-dns", "udp", new Array("53","53"));
this.netservice["svc-dhcp"] = new Netservice("svc-dhcp", "udp", new Array("67","68"));
this.netservice["svc-bootp"] = new Netservice("svc-bootp", "udp", new Array("67","69"));
this.netservice["svc-tftp"] = new Netservice("svc-tftp", "udp", new Array("69"));
this.netservice["svc-http"] = new Netservice("svc-http", "tcp", new Array("80"));
this.netservice["svc-kerberos"] = new Netservice("svc-kerberos", "udp", new Array("88"));
this.netservice["svc-pop3"] = new Netservice("svc-pop3", "tcp", new Array("110"));
this.netservice["svc-ntp"] = new Netservice("svc-ntp", "udp", new Array("123"));
this.netservice["svc-msrpc-udp"] = new Netservice("svc-msrpc-udp", "udp", new Array("135","139"));
this.netservice["svc-msrpc-tcp"] = new Netservice("svc-msrpc-tcp", "tcp", new Array("135","139"));
this.netservice["svc-snmp"] = new Netservice("svc-snmp", "udp", new Array("161"));
this.netservice["svc-snmp-trap"] = new Netservice("svc-snmp-trap", "udp", new Array("162"));
this.netservice["svc-smb-udp"] = new Netservice("svc-smb-udp", "udp", new Array("445"));
this.netservice["svc-smb-tcp"] = new Netservice("svc-smb-tcp", "tcp", new Array("445"));
this.netservice["svc-https"] = new Netservice("svc-https", "tcp", new Array("443"));
this.netservice["svc-ike"] = new Netservice("svc-ike", "udp", new Array("500","500"));
this.netservice["svc-rtsp"] = new Netservice("svc-rtsp", "tcp", new Array("554"));
this.netservice["svc-nterm"] = new Netservice("svc-nterm", "tcp", new Array("1026","1028"));
this.netservice["svc-l2tp"] = new Netservice("svc-l2tp", "udp", new Array("1701"));
this.netservice["svc-pptp"] = new Netservice("svc-pptp", "tcp", new Array("1723"));
this.netservice["svc-sccp"] = new Netservice("svc-sccp", "tcp", new Array("2000"));
this.netservice["svc-natt"] = new Netservice("svc-natt", "udp", new Array("4500"));
this.netservice["svc-vocera"] = new Netservice("svc-vocera", "udp", new Array("5002"));
this.netservice["svc-sip-udp"] = new Netservice("svc-sip-udp", "udp", new Array("5060"));
this.netservice["svc-sip-tcp"] = new Netservice("svc-sip-tcp", "tcp", new Array("5060"));
this.netservice["svc-adp"] = new Netservice("svc-adp", "udp", new Array("8200","8200"));
this.netservice["svc-papi"] = new Netservice("svc-papi", "udp", new Array("8211","8211"));
this.netservice["svc-cfgm-tcp"] = new Netservice("svc-cfgm-tcp", "tcp", new Array("8211","8211"));
this.netservice["svc-syslog"] = new Netservice("svc-syslog", "udp", new Array("514"));
}
this.init_sessionacl = function() {
this.sessionacl["control"] = new SessionAcl("control", new Array(
new SessionRule ("user","any", "udp 68", "deny"),
new SessionRule ("any","any", "svc-icmp", "permit"),
new SessionRule ("any","any", "svc-dns", "permit"),
new SessionRule ("any","any", "svc-papi", "permit"),
new SessionRule ("any","any", "svc-cfgm-tcp", "permit"),
new SessionRule ("any","any", "svc-adp", "permit"),
new SessionRule ("any","any", "svc-tftp", "permit"),
new SessionRule ("any","any", "svc-dhcp", "permit"),
new SessionRule ("any","any", "svc-natt", "permit")
));
this.sessionacl["ap-acl"] = new SessionAcl("ap-acl", new Array(
new SessionRule ("any","any", "svc-gre", "permit"),
new SessionRule ("any","any", "svc-syslog", "permit"),
new SessionRule ("any","user", "svc-snmp", "permit"),
new SessionRule ("user","any", "svc-snmp-trap", "permit"),
new SessionRule ("user","any", "svc-ntp", "permit")
));
this.sessionacl["guest"] = new SessionAcl("guest", new Array(
));
this.sessionacl["allowall"] = new SessionAcl("allowall", new Array(
new SessionRule ("any","any", "any", "permit")
));
this.sessionacl["captiveportal"] = new SessionAcl("captiveportal", new Array(
new SessionRule ("user","alias mswitch", "svc-https", "dst-nat"),
new SessionRule ("user","any", "svc-http", "dst-nat 8080"),
new SessionRule ("user","any", "svc-https", "dst-nat 8081")
));
this.sessionacl["cplogout"] = new SessionAcl("cplogout", new Array(
new SessionRule ("user","alias mswitch", "svc-https", "dst-nat")
));
this.sessionacl["vpnlogon"] = new SessionAcl("vpnlogon", new Array(
new SessionRule ("user","any", "svc-ike", "permit"),
new SessionRule ("user","any", "svc-esp", "permit"),
new SessionRule ("any","any", "svc-l2tp", "permit"),
new SessionRule ("any","any", "svc-pptp", "permit"),
new SessionRule ("any","any", "svc-gre", "permit")
));
this.sessionacl["srcnat"] = new SessionAcl("srcnat", new Array(
new SessionRule ("user","any", "any", "src-nat")
));
this.sessionacl["sip-acl"] = new SessionAcl("sip-acl", new Array(
new SessionRule ("any","any", "svc-sip-udp", "permit queue high"),
new SessionRule ("any","any", "svc-sip-tcp", "permit queue high")
));
this.sessionacl["svp-acl"] = new SessionAcl("svp-acl", new Array(
new SessionRule ("any","any", "svc-svp", "permit queue high"),
new SessionRule ("user","host 224.0.1.116", "any", "permit")
));
this.sessionacl["vocera-acl"] = new SessionAcl("vocera-acl", new Array(
new SessionRule ("any","any", "svc-vocera", "permit queue high")
));
this.sessionacl["skinny-acl"] = new SessionAcl("skinny-acl", new Array(
new SessionRule ("any","any", "svc-sccp", "permit queue high")
));
this.sessionacl["dhcp-acl"] = new SessionAcl("dhcp-acl", new Array(
new SessionRule ("any","any", "svc-dhcp", "permit")
));
this.sessionacl["tftp-acl"] = new SessionAcl("tftp-acl", new Array(
new SessionRule ("any","any", "svc-tftp", "permit")
));
this.sessionacl["dns-acl"] = new SessionAcl("dns-acl", new Array(
new SessionRule ("any","any", "svc-dns", "permit")
));
this.sessionacl["http-acl"] = new SessionAcl("http-acl", new Array(
new SessionRule ("any","any", "svc-http", "permit")
));
this.sessionacl["https-acl"] = new SessionAcl("https-acl", new Array(
new SessionRule ("any","any", "svc-https", "permit")
));
}
this.init();
}
function Netservice(key, protocol, ports)
{
this.command = "netservice";
this.key = key;
this.protocol = protocol;
this.ports = ports;
this.buildCommand = function ()
{
var buf = this.command;
buf += " \""+this.key+"\" "+this.protocol;
if (this.ports != null){
for (var i=0; i<this.ports.length; i++) {
buf += " " + this.ports[i];
}
}
return buf;
}
}
function SessionRule(src, dest, svc, action)
{
this.src = src;
this.dest= dest;
this.svc = svc;
this.action = action;
}
function SessionAcl(key, rules)
{
this.command = "ip access-list session";
this.key = key;
this.rules = rules;
this.buildCommand = function (forDisplay) {
var commands = new Array();
cmd=this.command+" \""+this.key+ "\"";
commands[commands.length]=cmd;
for (var i=0; i<this.rules.length; i++) {
if (forDisplay) {
var ncmd = this.rules[i].src + " " + this.rules[i].dest;
ncmd += " " + this.rules[i].svc + " " + this.rules[i].action;
commands[commands.length]=" " + ncmd;
} else {
var ncmd = "";
if (this.rules[i].src == "any" || this.rules[i].src == "user") {
ncmd += "s";
}
ncmd += this.rules[i].src + " ";
if (this.rules[i].dest == "any" || this.rules[i].dest == "user") {
ncmd += "d";
}
ncmd += this.rules[i].dest + " ";
if (this.rules[i].svc == "any")
ncmd += "service_";
ncmd += this.rules[i].svc + " " + this.rules[i].action;
commands[commands.length]=cmd + " " + ncmd;
}
}
return commands;
}
}
ConfigDB = new ConfigDB();
}
